import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

BASE = r"c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio"
OUT_DIR = os.path.join(BASE, "assets_clean")
PREV_DIR = os.path.join(BASE, "previews")

EYE_SRC = os.path.join(OUT_DIR, "noir_crimson_eye_fixed.png")
im = Image.open(EYE_SRC).convert("RGBA")
w, h = im.size
arr = np.array(im, dtype=np.float32)

cx, cy = 682.0, 432.0
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)

# ---------------------------------------------------------------------------
# 1. Exact anatomical eyelid opening contour matching noir_crimson_eye_center.jpg
#    Tightly follows the dark graphite inner upper & lower lid rims (0% lid clipping!)
# ---------------------------------------------------------------------------
upper_pts = [
    (368, 502), (398, 438), (448, 372), (518, 314),
    (598, 276), (682, 266), (766, 278), (848, 312),
    (918, 360), (966, 405), (986, 428)
]
lower_pts = [
    (986, 428), (944, 476), (882, 520), (802, 552),
    (712, 569), (620, 566), (528, 548), (444, 526),
    (392, 514), (368, 502)
]

# Smooth mask of the eye opening cavity
mask_img = Image.new("L", (w, h), 0)
md = ImageDraw.Draw(mask_img)
md.polygon(upper_pts + lower_pts[1:], fill=255)
open_mask_hard = np.array(mask_img, dtype=np.float32) / 255.0
open_mask = np.array(mask_img.filter(ImageFilter.GaussianBlur(3.2)), dtype=np.float32) / 255.0

# Compute distance below upper eyelid curve for realistic organic cast shadow across ENTIRE sclera!
# Interpolate upper lid Y for every column X
ux = np.array([p[0] for p in upper_pts], dtype=np.float32)
uy = np.array([p[1] for p in upper_pts], dtype=np.float32)
lx = np.array([p[0] for p in reversed(lower_pts)], dtype=np.float32)
ly = np.array([p[1] for p in reversed(lower_pts)], dtype=np.float32)
upper_y_col = np.interp(np.arange(w, dtype=np.float32), ux, uy)
lower_y_col = np.interp(np.arange(w, dtype=np.float32), lx, ly)
dist_from_upper = yy - upper_y_col[None, :]
dist_from_lower = lower_y_col[None, :] - yy

# ---------------------------------------------------------------------------
# 2. LAYER 1: eye_sclera_bg.png — 100% SEAMLESS FULL-CAVITY MANGA SCLERA!
#    Replaces the ENTIRE eye cavity uniformly (ZERO old circular iris ghost/edge!)
# ---------------------------------------------------------------------------
np.random.seed(101)
# Sample natural warm-ivory paper sclera tone matching original white-of-eye (#DDD8CE)
# Spherical eyeball ambient curvature (brightest at center-lower sclera, gently shaded toward left/right corners)
nx = (xx - 680.0) / 315.0
ny = (yy - 438.0) / 170.0
sphere_shade = np.clip(1.0 - 0.24 * (nx * nx) - 0.14 * (ny * ny), 0.64, 1.0)
# Realistic upper-eyelid shadow band curving smoothly along the entire upper lid
top_shadow = np.clip((dist_from_upper - 6.0) / 58.0, 0.42, 1.0)
# Delicate lower-lid wet-line rim shading
bot_shadow = np.clip((dist_from_lower + 4.0) / 32.0, 0.72, 1.0)

# Authentic graphite paper tooth + very subtle crosshatch grain matching the drawing
paper_grain = np.random.normal(0.0, 4.8, (h, w))
hatch = np.sin((xx + yy * 0.55) * 0.55) * 2.2 * np.clip(1.0 - top_shadow, 0.0, 1.0) * 3.5

base_shade = sphere_shade * top_shadow * bot_shadow
sc_r = np.clip(226.0 * base_shade + paper_grain - hatch, 0, 255)
sc_g = np.clip(221.0 * base_shade + paper_grain - hatch, 0, 255)
sc_b = np.clip(212.0 * base_shade + paper_grain - hatch, 0, 255)

# Dilate open_mask by 14px so the clean sclera extends safely behind the eyelid edges (zero seam!)
cavity_pad = np.array(mask_img.filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.GaussianBlur(8)), dtype=np.float32) / 255.0
sclera = arr.copy()
sclera[:, :, 0] = sclera[:, :, 0] * (1.0 - cavity_pad) + sc_r * cavity_pad
sclera[:, :, 1] = sclera[:, :, 1] * (1.0 - cavity_pad) + sc_g * cavity_pad
sclera[:, :, 2] = sclera[:, :, 2] * (1.0 - cavity_pad) + sc_b * cavity_pad
sclera_img = Image.fromarray(np.clip(sclera, 0, 255).astype(np.uint8), "RGBA")

sclera_img.save(os.path.join(OUT_DIR, "eye_sclera_bg.png"))
print("Saved seamless full-cavity eye_sclera_bg.png")

# ---------------------------------------------------------------------------
# 3. LAYER 2: eye_iris_movable.png — HAND-INKED MANGA BLOOD-CRIMSON IRIS
#    Soft organic hand-drawn outer limbal ring + graphite crosshatch integration!
# ---------------------------------------------------------------------------
S = 420
iy, ix = np.mgrid[0:S, 0:S].astype(np.float32)
icx, icy = S * 0.5, S * 0.5
idx = ix - icx
idy = iy - icy
irad = np.sqrt(idx * idx + idy * idy)
iang = np.arctan2(idy, idx)
R_IRIS = 152.0

# Perfectly smooth natural round iris (zero scalloped wobble!) with soft feathered limbal transition
eff_r = R_IRIS
ialpha = np.clip((eff_r + 3.0 - irad) / 7.5, 0.0, 1.0)

# Detailed manga pen-ink iris striations + outer dark crosshatch border
fib = (
    0.72
    + 0.18 * np.sin(iang * 52.0 + 0.2)
    + 0.12 * np.cos(iang * 97.0 - 0.6)
    + 0.08 * np.sin(irad * 0.22 + iang * 19.0)
)
# Deep charcoal-ink outer limbal ring (~26px wide with soft inner fade, matching anime manga ink!)
limbal = np.clip((eff_r - irad) / 28.0, 0.08, 1.0) ** 0.85
# Luminous blood-crimson mid-iris ring
mid = np.exp(-((irad - R_IRIS * 0.48) / (R_IRIS * 0.34)) ** 2)
# Soft organic jet-black pupil (radius ~42px with tiny serrated collarette edge)
pup_wob = 2.2 * np.sin(iang * 17.0)
pup = np.clip((irad - (41.0 + pup_wob)) / 9.0, 0.0, 1.0)
# Paper tooth + fine radial ink texture
igrain = np.random.normal(0.0, 6.0, (S, S))

ir = np.clip((10.0 * (1.0 - pup) + (98.0 + 132.0 * mid) * fib * limbal * pup) + igrain, 0, 255)
ig = np.clip((3.0 * (1.0 - pup) + (6.0 + 16.0 * mid) * fib * limbal * pup) + igrain * 0.25, 0, 255)
ib = np.clip((5.0 * (1.0 - pup) + (9.0 + 20.0 * mid) * fib * limbal * pup) + igrain * 0.25, 0, 255)

iris_rgba = np.stack([ir, ig, ib, ialpha * 255.0], axis=-1).astype(np.uint8)
iris_img = Image.fromarray(iris_rgba, "RGBA")

# Subtle organic anime wet catchlights
sp = Image.new("RGBA", (S, S), (0, 0, 0, 0))
spd = ImageDraw.Draw(sp)
spd.ellipse([icx - 56, icy - 46, icx - 26, icy - 24], fill=(255, 248, 248, 235))
spd.ellipse([icx + 34, icy + 30, icx + 46, icy + 42], fill=(255, 220, 220, 160))
sp = sp.filter(ImageFilter.GaussianBlur(1.5))
iris_img = Image.alpha_composite(iris_img, sp)
iris_img.save(os.path.join(OUT_DIR, "eye_iris_movable.png"))
print("Saved manga-inked eye_iris_movable.png")

# ---------------------------------------------------------------------------
# 4. LAYER 3: eye_eyelid_cutout.png (Eyelids + Real Cast Shadow Overlay Over Iris!)
#    Note: Upper lid cast shadow sits ON TOP of the moving iris so when the iris
#    glances left/right, the upper eyelid ALWAYS casts natural shadow across its top!
# ---------------------------------------------------------------------------
lid_arr = arr.copy()
lid_arr[:, :, 3] = np.clip((1.0 - open_mask) * 255.0, 0, 255)
lid_img = Image.fromarray(lid_arr.astype(np.uint8), "RGBA")

# Realistic soft curved upper-eyelid shadow falling ONTO the eyeball inside open_mask!
sh_alpha = np.clip((48.0 - dist_from_upper) / 48.0, 0.0, 1.0) ** 1.6
sh_alpha = sh_alpha * open_mask * 175.0
sh_rgba = np.zeros((h, w, 4), dtype=np.uint8)
sh_rgba[:, :, 0] = 10
sh_rgba[:, :, 1] = 6
sh_rgba[:, :, 2] = 10
sh_rgba[:, :, 3] = np.clip(sh_alpha, 0, 255).astype(np.uint8)
sh_img = Image.fromarray(sh_rgba, "RGBA")

# Composite shadow layer UNDER the opaque eyelid skin/lashes so it casts cleanly onto the eyeball!
lid_final = Image.alpha_composite(sh_img, lid_img)
lid_final.save(os.path.join(OUT_DIR, "eye_eyelid_cutout.png"))
print("Saved eye_eyelid_cutout.png with dynamic upper-lid cast shadow")

# ---------------------------------------------------------------------------
# 5. Visual QC Proof: High-Res Zoomed 3-Pose Strip (Look Left -> Center -> Look Right!)
# ---------------------------------------------------------------------------
poses = [
    ("1. LOOK LEFT (ZERO GHOST!)", -66, 8),
    ("2. LOCK CENTER", 0, -6),
    ("3. LOOK RIGHT (ZERO GHOST!)", 68, 6),
]
sheet = Image.new("RGB", (1920, 440), (14, 14, 18))
sd_qc = ImageDraw.Draw(sheet)
for idx_p, (lbl, ox, oy) in enumerate(poses):
    frame = sclera_img.copy()
    px = int(cx + ox - S // 2)
    py = int(cy + oy - S // 2)
    frame.alpha_composite(iris_img, (px, py))
    frame.alpha_composite(lid_final)
    # Tight zoomed crop directly around eyeball & upper/lower lashes for strict inspection!
    crop = frame.convert("RGB").crop((320, 200, 1040, 610)).resize((620, 354), Image.LANCZOS)
    x0 = 15 + idx_p * 635
    sheet.paste(crop, (x0, 52))
    sd_qc.text((x0 + 8, 18), lbl, fill=(130, 255, 150))

out_qc = os.path.join(PREV_DIR, "qc_eye_rig_3poses.jpg")
sheet.save(out_qc, quality=95)
print("Saved zoomed eye rig QC proof:", out_qc)
