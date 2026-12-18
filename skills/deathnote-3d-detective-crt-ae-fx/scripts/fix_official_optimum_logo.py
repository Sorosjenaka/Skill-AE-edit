import os
import math
import random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

BASE = r"c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio"
RAW_DIR = os.path.join(BASE, "assets_noir")
OUT_DIR = os.path.join(BASE, "assets_clean")
PREV_DIR = os.path.join(BASE, "previews")

OFFICIAL_WHITE = r"c:\Users\Refalia\Downloads\Video Motion\03_ASET_OPTIMUM_SQUAD_LAMBO_KARDUS\02_Optimum_Mascot_Solo\optimum_peanut_white.png"
OFFICIAL_3D = r"c:\Users\Refalia\Downloads\Video Motion\03_ASET_OPTIMUM_SQUAD_LAMBO_KARDUS\02_Optimum_Mascot_Solo\optimum_logo_3d_clean.png"
OFFICIAL_WM = r"c:\Users\Refalia\Downloads\Video Motion\03_ASET_OPTIMUM_SQUAD_LAMBO_KARDUS\04_Optimum_Founders_Brand_Web\optimum_wordmark_white_v2.png"

random.seed(77)
np.random.seed(77)

def extract_white_logo_rgba(src_path, out_name):
    im = Image.open(src_path).convert("RGBA")
    arr = np.array(im, dtype=np.float32)
    if np.min(arr[:, :, 3]) > 250:
        lum = 0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]
        alpha = np.clip((lum - 16.0) / 220.0, 0.0, 1.0) * 255.0
        rgba = np.zeros_like(arr, dtype=np.uint8)
        rgba[:, :, 0] = 255
        rgba[:, :, 1] = 255
        rgba[:, :, 2] = 255
        rgba[:, :, 3] = alpha.astype(np.uint8)
        res = Image.fromarray(rgba, "RGBA")
    else:
        res = im
    bbox = res.getbbox()
    if bbox:
        res = res.crop(bbox)
    res.save(os.path.join(OUT_DIR, out_name))
    return res

official_logo = extract_white_logo_rgba(OFFICIAL_WHITE, "official_optimum_peanut_white.png")
official_wm = extract_white_logo_rgba(OFFICIAL_WM, "official_optimum_wordmark_white.png")
im3d = Image.open(OFFICIAL_3D).convert("RGBA")
b3 = im3d.getbbox()
if b3:
    im3d = im3d.crop(b3)
im3d.save(os.path.join(OUT_DIR, "official_optimum_logo_3d.png"))
print("Official assets ready:", official_logo.size, im3d.size, official_wm.size)


def paste_logo_clean(canvas_rgba, logo_rgba, cx, cy, target_w, glow_color=(220, 35, 42), glow_radius=5, opacity=0.92, flip_v=False):
    aspect = logo_rgba.height / logo_rgba.width
    tw = int(target_w)
    th = max(2, int(round(tw * aspect)))
    lg = logo_rgba.resize((tw, th), Image.LANCZOS)
    if flip_v:
        lg = lg.transpose(Image.FLIP_TOP_BOTTOM)

    pad = glow_radius * 3 + 4
    layer = Image.new("RGBA", (tw + pad * 2, th + pad * 2), (0, 0, 0, 0))
    if glow_radius > 0:
        ga = lg.split()[3]
        colored = Image.new("RGBA", lg.size, glow_color + (255,))
        colored.putalpha(ga)
        gl = Image.new("RGBA", layer.size, (0, 0, 0, 0))
        gl.paste(colored, (pad, pad), colored)
        gl = gl.filter(ImageFilter.GaussianBlur(glow_radius))
        layer = Image.alpha_composite(layer, gl)

    core = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    core.paste(lg, (pad, pad), lg)
    merged = Image.alpha_composite(layer, core)
    if opacity < 1.0:
        a = np.array(merged)
        a[:, :, 3] = (a[:, :, 3].astype(np.float32) * opacity).astype(np.uint8)
        merged = Image.fromarray(a, "RGBA")

    canvas_rgba.alpha_composite(merged, (int(cx - merged.width // 2), int(cy - merged.height // 2)))


# ---------------------------------------------------------------------------
# 1. FLASH ARMCHAIR ORB FIX (ZERO infinity symbol -> EXACT official Optimum peanut!)
# ---------------------------------------------------------------------------
def fix_flash_armchair():
    im = Image.open(os.path.join(RAW_DIR, "flash_armchair_cold.jpg")).convert("RGBA")
    w, h = im.size
    arr = np.array(im, dtype=np.float32)

    sub = arr[int(h * 0.62):int(h * 0.85), int(w * 0.43):int(w * 0.57)]
    red_score = sub[:, :, 0] - 0.5 * (sub[:, :, 1] + sub[:, :, 2])
    ys, xs = np.where(red_score > 95)
    orb_cx = int(w * 0.43 + np.median(xs))
    orb_cy = int(h * 0.62 + np.median(ys))

    sub_core = arr[orb_cy - 36:orb_cy + 36, orb_cx - 48:orb_cx + 48]
    bright = (sub_core[:, :, 0] > 210) & (sub_core[:, :, 1] > 140) & (sub_core[:, :, 2] > 140)
    bys, bxs = np.where(bright)
    logo_cx = orb_cx - 48 + int(np.mean(bxs)) if len(bxs) > 10 else orb_cx
    logo_cy = orb_cy - 36 + int(np.mean(bys)) if len(bys) > 10 else orb_cy

    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    dist = np.sqrt((xx - logo_cx) ** 2 + (yy - logo_cy) ** 2)
    mask = np.clip((48.0 - dist) / 14.0, 0.0, 1.0)
    dy_n = (yy - (logo_cy - 8)) / 52.0
    dx_n = (xx - (logo_cx - 6)) / 52.0
    rad_g = np.clip(1.0 - np.sqrt(dx_n * dx_n + dy_n * dy_n) * 0.72, 0.22, 1.0)
    arr[:, :, 0] = arr[:, :, 0] * (1.0 - mask) + (200.0 * rad_g + 18.0) * mask
    arr[:, :, 1] = arr[:, :, 1] * (1.0 - mask) + (18.0 * rad_g + 3.0) * mask
    arr[:, :, 2] = arr[:, :, 2] * (1.0 - mask) + (20.0 * rad_g + 6.0) * mask

    refl_cy = min(h - 24, logo_cy + 106)
    dist_r = np.sqrt(((xx - logo_cx) / 48.0) ** 2 + ((yy - refl_cy) / 34.0) ** 2)
    mask_r = np.clip((1.0 - dist_r) / 0.35, 0.0, 1.0)
    arr[:, :, 0] = arr[:, :, 0] * (1.0 - mask_r * 0.85) + 88.0 * (mask_r * 0.85)
    arr[:, :, 1] = arr[:, :, 1] * (1.0 - mask_r * 0.85) + 16.0 * (mask_r * 0.85)
    arr[:, :, 2] = arr[:, :, 2] * (1.0 - mask_r * 0.85) + 18.0 * (mask_r * 0.85)

    fixed = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGBA")
    paste_logo_clean(fixed, official_logo, logo_cx, logo_cy, target_w=64, glow_color=(240, 40, 45), glow_radius=4, opacity=0.92)
    paste_logo_clean(fixed, official_logo, logo_cx, refl_cy, target_w=58, glow_color=(200, 25, 30), glow_radius=6, opacity=0.30, flip_v=True)

    out_path = os.path.join(OUT_DIR, "flash_armchair_fixed.png")
    fixed.convert("RGB").save(out_path)
    return fixed, (logo_cx, logo_cy)


# ---------------------------------------------------------------------------
# 2. CRIMSON EYE FIX — ZERO LOGO IN EYE! PURE NATURAL DARK PUPIL + BLOOD IRIS!
#    Matches Death Note shot_002.jpg authentic manga eye with zero fake mark!
# ---------------------------------------------------------------------------
def fix_crimson_eye_natural():
    im = Image.open(os.path.join(RAW_DIR, "noir_crimson_eye_center.jpg")).convert("RGBA")
    w, h = im.size
    arr = np.array(im, dtype=np.float32)

    # Locate the central crimson iris center
    sub = arr[int(h * 0.25):int(h * 0.78), int(w * 0.34):int(w * 0.66)]
    red_iris = (sub[:, :, 0] > 110) & ((sub[:, :, 0] - sub[:, :, 1]) > 45)
    rys, rxs = np.where(red_iris)
    iris_cx = int(w * 0.34 + np.median(rxs))
    iris_cy = int(h * 0.25 + np.median(rys))
    iris_r = int(max(np.percentile(rxs, 97) - np.percentile(rxs, 3), np.percentile(rys, 97) - np.percentile(rys, 3)) * 0.5)
    print(f"Iris center: ({iris_cx}, {iris_cy}), approx radius: {iris_r}")

    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    dx = xx - iris_cx
    dy = yy - iris_cy
    rad = np.sqrt(dx * dx + dy * dy)
    ang = np.arctan2(dy, dx)

    # True iris radius in 1344x756 eye image is ~162px; reconstruct entire inner 154px cleanly so 0% of upper-iris infinity mark survives!
    inner_r = max(152.0, iris_r * 1.24)
    patch_mask = np.clip((inner_r - rad) / 18.0, 0.0, 1.0)
    # Keep dark upper eyelashes untouched above dy = -138
    lid_keep = np.clip((dy - (-138.0)) / 14.0, 0.0, 1.0)
    patch_mask = patch_mask * lid_keep

    # Rich Death-Note manga radial blood-crimson iris fibers + pure jet-black central pupil
    fibers = (
        0.78
        + 0.16 * np.sin(ang * 44.0 + 0.3)
        + 0.10 * np.cos(ang * 91.0 - 0.7)
        + 0.08 * np.sin(rad * 0.18 + ang * 15.0)
    )
    # Radial brightness gradient: bright ruby mid-iris, darker near limbal edge, jet-black pupil center
    mid_ring = np.exp(-((rad - inner_r * 0.54) / (inner_r * 0.36)) ** 2)
    pupil_t = np.clip((rad - 36.0) / 14.0, 0.0, 1.0)
    edge_dark = np.clip(1.0 - np.maximum(0.0, (rad - inner_r * 0.70) / (inner_r * 0.35)), 0.38, 1.0)
    # Realistic upper eyelid cast shadow across top 30% of iris
    lid_shadow = np.clip((dy + inner_r * 0.68) / (inner_r * 0.58), 0.32, 1.0)

    ir_r = (10.0 * (1.0 - pupil_t) + (115.0 + 105.0 * mid_ring) * fibers * edge_dark * lid_shadow * pupil_t)
    ir_g = (3.0 * (1.0 - pupil_t) + (8.0 + 16.0 * mid_ring) * fibers * edge_dark * lid_shadow * pupil_t)
    ir_b = (5.0 * (1.0 - pupil_t) + (12.0 + 18.0 * mid_ring) * fibers * edge_dark * lid_shadow * pupil_t)

    # Fine manga ink grain inside reconstructed iris
    grain = np.random.normal(0.0, 6.0, (h, w))
    arr[:, :, 0] = arr[:, :, 0] * (1.0 - patch_mask) + np.clip(ir_r + grain, 0, 255) * patch_mask
    arr[:, :, 1] = arr[:, :, 1] * (1.0 - patch_mask) + np.clip(ir_g + grain * 0.3, 0, 255) * patch_mask
    arr[:, :, 2] = arr[:, :, 2] * (1.0 - patch_mask) + np.clip(ir_b + grain * 0.3, 0, 255) * patch_mask

    fixed = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGBA")
    # Crisp natural anime eye specular catchlights (NO logo, NO infinity!)
    spec = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    sd = ImageDraw.Draw(spec)
    hx, hy = iris_cx - 42, iris_cy - 34
    sd.ellipse([hx - 15, hy - 11, hx + 15, hy + 11], fill=(255, 246, 246, 240))
    sd.ellipse([iris_cx + 32, iris_cy + 28, iris_cx + 42, iris_cy + 38], fill=(255, 215, 215, 165))
    spec = spec.filter(ImageFilter.GaussianBlur(1.4))
    fixed = Image.alpha_composite(fixed, spec)

    out_path = os.path.join(OUT_DIR, "noir_crimson_eye_fixed.png")
    fixed.convert("RGB").save(out_path)
    return fixed, (iris_cx, iris_cy)


# ---------------------------------------------------------------------------
# 3. SHOT 1 FALLING PROP — SHARP, DARK RUBY-CRIMSON OPTIMUM CORE (NO WHITE BLOB!)
#    Matches the crisp dark red apple weight in shot_001.jpg!
# ---------------------------------------------------------------------------
def build_sharp_ruby_core():
    s = 700
    yy, xx = np.mgrid[0:s, 0:s].astype(np.float32)
    cx, cy = s * 0.5, s * 0.5
    rad = s * 0.38
    dx = (xx - cx) / rad
    dy = (yy - cy) / rad
    r2 = dx * dx + dy * dy
    inside = r2 <= 1.0
    nz = np.sqrt(np.clip(1.0 - r2, 0.0, 1.0))

    # Deep moody noir studio lighting (rich dark crimson shadow side, crisp glass highlight — NO blown-out white!)
    lx, ly, lz = -0.45, -0.50, 0.74
    diff = np.clip(dx * lx + dy * ly + nz * lz, 0.0, 1.0)
    hx, hy, hz = -0.32, -0.38, 0.86
    spec = np.clip(dx * hx + dy * hy + nz * hz, 0.0, 1.0) ** 48
    rim = ((1.0 - nz) ** 3.2) * np.clip(0.5 + 0.5 * dx, 0.0, 1.0)

    cr = np.clip(22 + 165 * (diff ** 0.85) + 95 * rim + 225 * spec, 0, 255)
    cg = np.clip(2 + 10 * (diff ** 1.8) + 8 * rim + 195 * spec, 0, 255)
    cb = np.clip(4 + 12 * (diff ** 1.8) + 12 * rim + 205 * spec, 0, 255)

    # Crisp dark anti-aliased sphere edge + very subtle tight dark-red rim (zero huge glow cloud!)
    dist = np.sqrt(r2)
    alpha = np.clip((1.015 - dist) / 0.025, 0.0, 1.0) * 255.0
    rgba = np.stack([cr, cg, cb, alpha], axis=-1).astype(np.uint8)
    orb = Image.fromarray(rgba, "RGBA")

    # Subtle recessed metallic-silver official Optimum peanut mark inside the dark ruby sphere (sharp & controlled!)
    paste_logo_clean(orb, official_logo, cx, cy, target_w=275, glow_color=(120, 8, 16), glow_radius=4, opacity=0.88)

    out_path = os.path.join(OUT_DIR, "crimson_core_orb.png")
    orb.save(out_path)
    return orb


# ---------------------------------------------------------------------------
# 4. SHOT 3 ORGANIC BLOOD-SPLATTER & FLOATING DARK BILLS/DOSSIER BORDER FRAME
#    Replaces the cheap flat pink vector oval with authentic dark crimson ink splatter,
#    blood droplets, and swirling monochrome $1 / Optimum bills around the pit edge!
# ---------------------------------------------------------------------------
def build_shot3_blood_money_frame():
    """Gritty dark crimson watercolor blood-wash + fine organic ink splatter + subtle weathered bills in deep corners (matches shot_003!)."""
    w, h = 1920, 1080
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    cx, cy = w * 0.5, h * 0.5
    nx = (xx - cx) / (w * 0.46)
    ny = (yy - cy) / (h * 0.45)
    ang = np.arctan2(ny, nx)
    rad = np.sqrt(nx * nx + ny * ny)

    # Organic turbulent blood-wash perimeter (irregular hand-brushed crimson mist + torn edge, ZERO polka dots!)
    wobble = 0.08 * np.sin(ang * 7.0) + 0.05 * np.cos(ang * 13.0 + 1.1) + 0.03 * np.sin(ang * 23.0 - 0.5)
    ring_d = np.abs(rad - (0.96 + wobble))
    # Subtle soft crimson smoke/blood aura only near the extreme outer frame edge
    blood_wash = np.exp(-((ring_d / 0.14) ** 2)) * 0.68
    # Add gritty dry-brush texture modulation
    tex = 0.62 + 0.38 * np.sin(xx * 0.04 + np.sin(yy * 0.03) * 3.0) * np.cos(yy * 0.05)
    grain = np.random.uniform(0.75, 1.15, (h, w))
    alpha_wash = np.clip(blood_wash * tex * grain * 255.0, 0, 210)

    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[:, :, 0] = np.clip(148 * tex + 28, 0, 210).astype(np.uint8)
    rgba[:, :, 1] = 6
    rgba[:, :, 2] = 14
    rgba[:, :, 3] = alpha_wash.astype(np.uint8)
    canvas = Image.fromarray(rgba, "RGBA").filter(ImageFilter.GaussianBlur(2.0))

    # Fine sharp dry-brush blood splatter streaks ONLY near the outer dark border (never chunky circles!)
    d = ImageDraw.Draw(canvas, "RGBA")
    for _ in range(220):
        a = random.uniform(0, 2 * math.pi)
        r_mult = random.uniform(0.84, 1.12)
        px = cx + math.cos(a) * (w * 0.46 * r_mult)
        py = cy + math.sin(a) * (h * 0.46 * r_mult)
        dr = random.uniform(1.5, 6.5)
        col = (random.randint(135, 205), random.randint(2, 10), random.randint(12, 24), random.randint(120, 235))
        d.ellipse([px - dr, py - dr, px + dr, py + dr], fill=col)
        if random.random() < 0.55:
            slen = random.uniform(18, 72)
            x2 = px + math.cos(a + random.uniform(-0.22, 0.22)) * slen
            y2 = py + math.sin(a + random.uniform(-0.22, 0.22)) * slen
            d.line([(px, py), (x2, y2)], fill=col, width=max(1, int(dr * 0.45)))

    # A few dark, shadowy, crumpled monochrome dollar/telemetry bills tucked naturally in the 4 outer corners (deep shadow blend)
    try:
        f_b = ImageFont.truetype(r"C:\Windows\Fonts\georgiab.ttf", 24)
        f_s = ImageFont.truetype(r"C:\Windows\Fonts\courbd.ttf", 13)
    except Exception:
        f_b = ImageFont.load_default()
        f_s = f_b

    corner_spots = [
        (165, 135, -28), (310, 88, 16), (1740, 145, 32), (1605, 85, -18),
        (155, 945, 24), (325, 990, -14), (1755, 935, -31), (1585, 995, 19),
        (95, 510, 74), (1825, 520, -78), (960, 62, 6), (960, 1018, -7)
    ]
    for bx, by, ang_deg in corner_spots:
        bw, bh = random.randint(155, 195), random.randint(72, 86)
        bill = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
        bd = ImageDraw.Draw(bill, "RGBA")
        # Moody dark charcoal-ash monochrome bill (blends into noir shadows — never bright cartoonish white!)
        t = random.randint(85, 122)
        bd.rectangle([2, 2, bw - 3, bh - 3], fill=(t, t - 3, t - 6, 175), outline=(18, 15, 18, 220), width=2)
        bd.rectangle([8, 8, bw - 9, bh - 9], outline=(32, 28, 30, 180), width=1)
        bd.text((14, 12), "$1", fill=(16, 14, 16, 210), font=f_b)
        bd.text((bw - 42, bh - 34), "$1", fill=(16, 14, 16, 210), font=f_b)
        bd.text((48, 30), "OPTIMUM", fill=(165, 14, 24, 195), font=f_s)
        rot_bill = bill.rotate(ang_deg, resample=Image.BICUBIC, expand=True)
        canvas.alpha_composite(rot_bill, (max(0, min(w - rot_bill.width, bx - rot_bill.width // 2)),
                                          max(0, min(h - rot_bill.height, by - rot_bill.height // 2))))

    out_path = os.path.join(OUT_DIR, "pit_blood_money_ring.png")
    canvas.save(out_path)
    return canvas


arm_fixed, (acx, acy) = fix_flash_armchair()
eye_fixed, (ecx, ecy) = fix_crimson_eye_natural()
orb_fixed = build_sharp_ruby_core()
ring_fixed = build_shot3_blood_money_frame()

# Rebuild polaroid_flash_rlnc.png using fixed armchair (ZERO infinity!)
import sys
sys.path.insert(0, os.path.join(BASE, "scripts"))
import build_noir_props_and_mattes as m
m.build_polaroid(os.path.join(OUT_DIR, "flash_armchair_fixed.png"),
                 "polaroid_flash_rlnc.png", "FLASH // #02", "RLNC MESH", False,
                 crop_box_frac=(0.24, 0.06, 0.76, 0.94))

# Build crisp visual QC sheet of ALL 4 fixes!
sheet = Image.new("RGB", (1920, 1080), (14, 14, 18))
dr = ImageDraw.Draw(sheet)

# 1. Zoomed Flash Armchair Orb
t1 = arm_fixed.convert("RGB").crop((acx - 150, acy - 110, acx + 150, acy + 170)).resize((440, 410), Image.LANCZOS)
sheet.paste(t1, (20, 50))
dr.text((25, 18), "1. FLASH ORB (OFFICIAL OPTIMUM LOGO - NO INFINITY)", fill=(120, 255, 140))

# 2. Zoomed Crimson Eye (PURE NATURAL PUPIL - ZERO LOGO!)
t2 = eye_fixed.convert("RGB").crop((ecx - 260, ecy - 180, ecx + 260, ecy + 180)).resize((460, 320), Image.LANCZOS)
sheet.paste(t2, (485, 95))
dr.text((490, 18), "2. CRIMSON EYE (PURE NATURAL PUPIL - ZERO LOGO)", fill=(120, 255, 140))

# 3. Sharp Dark Ruby Shot 1 Falling Core (NO WHITE BLOB!)
orb_bg = Image.new("RGBA", (700, 700), (16, 15, 22, 255))
orb_bg.alpha_composite(orb_fixed)
sheet.paste(orb_bg.convert("RGB").resize((420, 420), Image.LANCZOS), (970, 45))
dr.text((975, 18), "3. SHOT 1 FALLING RUBY CORE (SHARP, NO BLOB)", fill=(120, 255, 140))

# 4. Official 3D Satin Logo + Wordmark (for AE smooth logo anim)
lg_bg = Image.new("RGBA", (480, 420), (14, 14, 18, 255))
im3d_r = im3d.resize((360, int(360 * im3d.height / im3d.width)), Image.LANCZOS)
lg_bg.alpha_composite(im3d_r, (60, 70))
wm_r = official_wm.resize((380, int(380 * official_wm.height / official_wm.width)), Image.LANCZOS)
lg_bg.alpha_composite(wm_r, (50, 295))
sheet.paste(lg_bg.convert("RGB"), (1420, 45))
dr.text((1425, 18), "4. OFFICIAL OPTIMUM 3D + WORDMARK FOR AE", fill=(255, 220, 100))

# Bottom Left: Shot 3 Blood & $1 Bills Organic Frame Preview (composited over dark pit!)
ring_bg = Image.new("RGBA", (1920, 1080), (12, 12, 16, 255))
ring_bg.alpha_composite(ring_fixed)
sheet.paste(ring_bg.convert("RGB").resize((860, 484), Image.LANCZOS), (20, 560))
dr.text((25, 528), "5. SHOT 3 ORGANIC BLOOD SPLATTER & $1 BILLS FRAME (REPLACES PINK OVAL!)", fill=(120, 255, 140))

# Bottom Right: Full Armchair & Full Eye
sheet.paste(arm_fixed.convert("RGB").resize((480, 270), Image.LANCZOS), (910, 560))
dr.text((915, 528), "FULL: flash_armchair_fixed.png", fill=(220, 220, 230))
sheet.paste(eye_fixed.convert("RGB").resize((480, 270), Image.LANCZOS), (1415, 560))
dr.text((1420, 528), "FULL: noir_crimson_eye_fixed.png", fill=(220, 220, 230))

out_qc = os.path.join(PREV_DIR, "qc_all_fixes_before_ae.jpg")
sheet.save(out_qc, quality=94)
print("ALL 5 FIXES QC SHEET SAVED:", out_qc)
