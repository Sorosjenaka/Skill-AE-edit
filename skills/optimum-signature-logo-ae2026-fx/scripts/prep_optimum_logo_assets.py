import json
import math
import os
import cv2
import numpy as np
from PIL import Image

OUT_DIR = r"c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio\logo_anim_v1\assets"
os.makedirs(OUT_DIR, exist_ok=True)

PEANUT_SRC = r"c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio\assets_clean\official_optimum_peanut_white.png"
LOGO3D_SRC = r"c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio\assets_clean\official_optimum_logo_3d.png"
WORDMARK_SRC = r"c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio\assets_clean\official_optimum_wordmark_white.png"

# 1. Slice official_optimum_wordmark_white.png into 7 exact glyphs: [peanut], p, t, i, m, u, m
wm_pil = Image.open(WORDMARK_SRC).convert("RGBA")
wm_np = np.array(wm_pil)
alpha = wm_np[:, :, 3]
H, W = alpha.shape

# Connected components on alpha > 32
bin_mask = (alpha > 32).astype(np.uint8)
num_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(bin_mask, connectivity=8)

# Collect components (ignore tiny noise < 50 px), note 'i' has stem + dot!
comps = []
for i in range(1, num_labels):
    x, y, w, h, area = stats[i]
    if area < 50:
        continue
    comps.append({"id": i, "x": int(x), "y": int(y), "w": int(w), "h": int(h), "cx": float(centroids[i][0]), "cy": float(centroids[i][1]), "area": int(area)})

# Sort left-to-right by x
comps.sort(key=lambda c: c["x"])

# Merge vertically stacked components with overlapping X (specifically the dot and stem of 'i')
merged = []
for c in comps:
    if merged:
        prev = merged[-1]
        x_overlap = min(prev["x"] + prev["w"], c["x"] + c["w"]) - max(prev["x"], c["x"])
        if x_overlap > min(prev["w"], c["w"]) * 0.4:
            prev["ids"].append(c["id"])
            x1 = min(prev["x"], c["x"])
            y1 = min(prev["y"], c["y"])
            x2 = max(prev["x"] + prev["w"], c["x"] + c["w"])
            y2 = max(prev["y"] + prev["h"], c["y"] + c["h"])
            prev["x"], prev["y"], prev["w"], prev["h"] = x1, y1, x2 - x1, y2 - y1
            continue
    merged.append({"ids": [c["id"]], "x": c["x"], "y": c["y"], "w": c["w"], "h": c["h"]})

names = ["peanut", "p", "t", "i", "m1", "u", "m2"]
assert len(merged) == 7, f"Expected 7 glyphs in wordmark, got {len(merged)}"

glyph_meta = []
pad = 12
for idx, g in enumerate(merged):
    g_mask = np.isin(labels, g["ids"]).astype(np.uint8)
    x0 = max(0, g["x"] - pad)
    y0 = max(0, g["y"] - pad)
    x1 = min(W, g["x"] + g["w"] + pad)
    y1 = min(H, g["y"] + g["h"] + pad)
    crop = np.zeros((y1 - y0, x1 - x0, 4), dtype=np.uint8)
    sub_m = g_mask[y0:y1, x0:x1]
    crop[:, :, 0] = 255
    crop[:, :, 1] = 255
    crop[:, :, 2] = 255
    crop[:, :, 3] = np.where(sub_m > 0, alpha[y0:y1, x0:x1], 0)
    # Upscale 2x with Lanczos for razor sharp AE 3D zoom!
    c_img = Image.fromarray(crop, "RGBA")
    c_img_2x = c_img.resize((c_img.width * 2, c_img.height * 2), Image.Resampling.LANCZOS)
    fname = f"glyph_{idx}_{names[idx]}.png"
    c_img_2x.save(os.path.join(OUT_DIR, fname))
    # Center of this crop in original wordmark coordinates (centered at W/2, H/2)
    cx_orig = (x0 + x1) / 2.0 - W / 2.0
    cy_orig = (y0 + y1) / 2.0 - H / 2.0
    glyph_meta.append({
        "index": idx,
        "name": names[idx],
        "file": fname,
        "cx_rel": round(cx_orig, 2),
        "cy_rel": round(cy_orig, 2),
        "w_orig": x1 - x0,
        "h_orig": y1 - y0,
    })

print("Sliced 7 official wordmark glyphs:", [g["file"] for g in glyph_meta])

# 2. Trace exact centerline closed Bezier path of official_optimum_peanut_white.png
p_pil = Image.open(PEANUT_SRC).convert("RGBA")
p_np = np.array(p_pil)
pa = p_np[:, :, 3]
pH, pW = pa.shape

# Upscale 4x for sub-pixel contour precision
scale = 4
pa_hi = cv2.resize(pa, (pW * scale, pH * scale), interpolation=cv2.INTER_CUBIC)
_, pbin = cv2.threshold(pa_hi, 127, 255, cv2.THRESH_BINARY)

# Compute true Euclidean Distance Transform ridge (exact medial axis of the peanut band!)
dist = cv2.distanceTransform(pbin, cv2.DIST_L2, 5)
cx0, cy0 = (pW * scale) / 2.0, (pH * scale) / 2.0

def resample_medial_axis(dist_map, cx, cy, n_samples=48):
    H_d, W_d = dist_map.shape
    mid_pts = []
    thicknesses = []
    max_r = int(math.hypot(W_d, H_d) * 0.6)
    radii = np.linspace(10.0, max_r, max_r * 2)
    for k in range(n_samples):
        theta = (2.0 * math.pi * k) / n_samples
        xs = np.round(cx + radii * math.cos(theta)).astype(np.int32)
        ys = np.round(cy + radii * math.sin(theta)).astype(np.int32)
        valid = (xs >= 0) & (xs < W_d) & (ys >= 0) & (ys < H_d)
        xs, ys, rr = xs[valid], ys[valid], radii[valid]
        vals = dist_map[ys, xs]
        peak_val = float(np.max(vals))
        # Take weighted centroid of pixels within 96% of peak ridge value along this ray
        peak_idx = np.where(vals >= peak_val * 0.96)[0]
        r_mid = float(np.mean(rr[peak_idx]))
        thicknesses.append(peak_val * 2.0)
        x = (r_mid * math.cos(theta)) / scale
        y = (r_mid * math.sin(theta)) / scale
        mid_pts.append((x, y))
    return mid_pts, float(np.median(thicknesses) / scale)

raw_pts, mean_stroke = resample_medial_axis(dist, cx0, cy0, n_samples=48)

# Enforce exact 4-way symmetry (left-right and top-bottom) for mathematical perfection!
# raw_pts[0] is theta=0 (right), raw_pts[8] is bottom, raw_pts[16] is left, raw_pts[24] is top
sym_pts = []
N = len(raw_pts)
for i in range(N):
    # Average 4 symmetric quadrants: i, (N-i)%N mirrored Y, (N//2 - i)%N mirrored X, (N//2 + i)%N mirrored XY
    p0 = raw_pts[i]
    p1 = raw_pts[(N - i) % N]
    p2 = raw_pts[(N // 2 - i) % N]
    p3 = raw_pts[(N // 2 + i) % N]
    sx = 0.25 * (p0[0] + p1[0] - p2[0] - p3[0])
    sy = 0.25 * (p0[1] - p1[1] + p2[1] - p3[1])
    sym_pts.append([round(sx, 2), round(sy, 2)])

# Convert closed smooth polygon to Catmull-Rom -> Cubic Bezier AE Shape format (vertices, inTangents, outTangents)
# Note: in AE, inTangents and outTangents are RELATIVE to vertex!
in_tans = []
out_tans = []
tension = 6.0  # standard Catmull-Rom divisor (1/6)
for i in range(N):
    p_prev = sym_pts[(i - 1) % N]
    p_next = sym_pts[(i + 1) % N]
    tx = (p_next[0] - p_prev[0]) / tension
    ty = (p_next[1] - p_prev[1]) / tension
    out_tans.append([round(tx, 2), round(ty, 2)])
    in_tans.append([round(-tx, 2), round(-ty, 2)])

# Visual QC overlay: draw traced stroke in bright cyan at 50% opacity on top of official_optimum_peanut_white.png!
qc_canvas = np.zeros((pH, pW, 3), dtype=np.uint8)
qc_canvas[pa > 127] = (255, 255, 255)  # Official white peanut
poly_px = np.array([[int(round(pt[0] + pW / 2.0)), int(round(pt[1] + pH / 2.0))] for pt in sym_pts], dtype=np.int32)
overlay = qc_canvas.copy()
cv2.polylines(overlay, [poly_px], isClosed=True, color=(255, 160, 0), thickness=int(round(mean_stroke)), lineType=cv2.LINE_AA)
blended = cv2.addWeighted(qc_canvas, 0.55, overlay, 0.45, 0)
cv2.polylines(blended, [poly_px], isClosed=True, color=(0, 255, 255), thickness=2, lineType=cv2.LINE_AA)
cv2.imwrite(os.path.join(OUT_DIR, "qc_peanut_bezier_overlay.png"), blended)

# Save upscaled crisp 2x official peanut & 3D logo & full wordmark
for src, out_name in [(PEANUT_SRC, "official_peanut_white_2x.png"), (LOGO3D_SRC, "official_logo_3d_2x.png"), (WORDMARK_SRC, "official_wordmark_white_2x.png")]:
    im = Image.open(src).convert("RGBA")
    im2 = im.resize((im.width * 2, im.height * 2), Image.Resampling.LANCZOS)
    im2.save(os.path.join(OUT_DIR, out_name))

# Save JSON bundle for AE ExtendScript
bundle = {
    "wordmark_orig_w": W,
    "wordmark_orig_h": H,
    "glyphs": glyph_meta,
    "peanut_orig_w": pW,
    "peanut_orig_h": pH,
    "peanut_stroke_width": round(mean_stroke, 2),
    "peanut_vertices": sym_pts,
    "peanut_inTangents": in_tans,
    "peanut_outTangents": out_tans,
}
with open(os.path.join(OUT_DIR, "optimum_logo_geometry.json"), "w", encoding="utf-8") as f:
    json.dump(bundle, f, indent=2)

print(f"Peanut traced cleanly! Orig={pW}x{pH}, StrokeWidth={mean_stroke:.2f}px, Vertices={len(sym_pts)}")
