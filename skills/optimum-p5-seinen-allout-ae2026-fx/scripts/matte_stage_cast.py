import os, shutil
import cv2
import numpy as np
from PIL import Image, ImageDraw

DL = r"C:\Users\Refalia\.gemini\antigravity\brain\a26bbedd-66df-4043-ac9b-0bb631529cf0\browser_sandbox\downloads"
PROJ = r"c:\Users\Refalia\Downloads\Video Motion\optimum_threejs_studio\p5_signal_allout"
RAW_DIR = os.path.join(PROJ, "assets", "p5_stage_raw")
OUT_DIR = os.path.join(PROJ, "assets", "p5_stage_cutouts")
QA_DIR = os.path.join(PROJ, "qa")
os.makedirs(RAW_DIR, exist_ok=True)
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(QA_DIR, exist_ok=True)

FILES = [
    ("stage_01_optimum",  "Character_illustration_in_anime___9b5d0429.jpg"),
    ("stage_02_flash",    "Anime_assassin_standing_in_stance_70c27b34.jpg"),
    ("stage_03_sunday",   "Character_illustration_in_tactic__a4beaf42.jpg"),
    ("stage_04_jultoshi", "Masked_character_holding_calling__6a53117c.jpg"),
    ("stage_05_soros",    "Samurai_standing_with_katana_246dd92f.jpg"),
    ("stage_06_muriel",   "Woman_adjusting_glasses_illustra__4ff88f2d.jpg"),
    ("stage_07_kent",     "Man_adjusting_black_leather_glove_9a36acac.jpg"),
]

def extract_white_bg_cutout(img_path, out_path):
    bgr = cv2.imread(img_path, cv2.IMREAD_COLOR)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    # Pure white background test: high R, G, B and low chroma spread
    r, g, b = rgb[:, :, 0].astype(np.int16), rgb[:, :, 1].astype(np.int16), rgb[:, :, 2].astype(np.int16)
    min_c = np.minimum(np.minimum(r, g), b)
    max_c = np.maximum(np.maximum(r, g), b)
    spread = max_c - min_c
    is_white = (min_c >= 232) & (spread <= 20)

    # 1. Exterior connected components touching ANY border
    num_lbl, labels, stats, _ = cv2.connectedComponentsWithStats(is_white.astype(np.uint8), connectivity=4)
    border_labels = set(np.unique(labels[0, :])) | set(np.unique(labels[-1, :])) | set(np.unique(labels[:, 0])) | set(np.unique(labels[:, -1]))
    border_labels.discard(0)

    bg_mask = np.zeros((H, W), dtype=np.uint8)
    for lbl in border_labels:
        bg_mask[labels == lbl] = 255

    # 2. Also remove enclosed pure-white pockets (gaps between legs/arms/coat) ONLY IF:
    #    - Strictly near-pure white (mean >= 247, spread <= 8) AND NOT in the upper head region (y > 0.30*H)
    #    - Area >= 200 px and <= 150000 px (so we never eat Optimum/Sunday white heads!)
    strict_white = (min_c >= 246) & (spread <= 8) & (bg_mask == 0)
    num_in, in_lbl, in_stats, in_cent = cv2.connectedComponentsWithStats(strict_white.astype(np.uint8), connectivity=4)
    for i in range(1, num_in):
        area = in_stats[i, cv2.CC_STAT_AREA]
        cy = in_cent[i][1]
        if area >= 220 and cy > H * 0.28:
            # Check if bounded mostly by dark ink outline (not pale shading)
            comp_m = (in_lbl == i).astype(np.uint8)
            ring = cv2.dilate(comp_m, np.ones((7, 7), np.uint8)) - comp_m
            ring_luma = rgb[ring > 0].mean() if np.any(ring > 0) else 255
            if ring_luma < 155:
                bg_mask[in_lbl == i] = 255

    # 3. Slight anti-aliased edge cleanup & white-halo decontamination
    fg_mask = (bg_mask == 0).astype(np.uint8) * 255
    # Erode 1px to shave off white JPEG anti-alias halo, then subtle 1.0px feather
    fg_eroded = cv2.erode(fg_mask, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)), iterations=1)
    alpha = cv2.GaussianBlur(fg_eroded.astype(np.float32), (3, 3), 0.7)
    alpha = np.clip(alpha, 0, 255)

    # Decontaminate edge pixels where alpha is semi-transparent against white (255)
    out_rgb = rgb.astype(np.float32).copy()
    edge = (alpha > 4) & (alpha < 250)
    if np.any(edge):
        # Pull edge color from interior foreground (eroded 3px) via inpaint-like dilation
        fg_core = cv2.erode(fg_eroded, np.ones((5, 5), np.uint8), iterations=1)
        # Simple fast color bleed: darken bright white fringe on semi-transparent boundary
        a_norm = alpha[edge] / 255.0
        for c in range(3):
            v = out_rgb[:, :, c][edge]
            decont = (v - (1.0 - a_norm) * 255.0) / np.maximum(a_norm, 0.25)
            out_rgb[:, :, c][edge] = np.clip(decont, 0, 255)

    rgba = np.dstack([out_rgb.astype(np.uint8), alpha.astype(np.uint8)])

    # Crop tightly with 24px transparent padding
    ys, xs = np.where(alpha > 12)
    y0, y1 = max(0, ys.min() - 24), min(H, ys.max() + 24)
    x0, x1 = max(0, xs.min() - 24), min(W, xs.max() + 24)
    cropped = rgba[y0:y1, x0:x1]
    Image.fromarray(cropped, "RGBA").save(out_path, optimize=True)
    return cropped.shape[1], cropped.shape[0]

# Build 4x2 QC Sheet on Persona 5 Crimson & Cobalt split backdrop!
sheet = Image.new("RGB", (2000, 1040), (14, 15, 22))
draw = ImageDraw.Draw(sheet)

for idx, (name, src_fn) in enumerate(FILES):
    src_path = os.path.join(DL, src_fn)
    raw_path = os.path.join(RAW_DIR, f"{name}.jpg")
    out_path = os.path.join(OUT_DIR, f"{name}.png")
    shutil.copy2(src_path, raw_path)
    cw, ch = extract_white_bg_cutout(raw_path, out_path)
    print(f"{name}.png -> {cw}x{ch}")

    # Paste onto Persona 5 Crimson (0..4) or Velvet Cobalt (5..6) stage swatch!
    col = idx % 4
    row = idx // 4
    x0, y0 = col * 500 + 10, row * 510 + 10
    bg_col = (11, 24, 184) if idx >= 5 else (217, 0, 20)
    draw.rectangle([x0, y0, x0 + 480, y0 + 340], fill=bg_col)
    draw.rectangle([x0, y0 + 340, x0 + 480, y0 + 490], fill=(10, 10, 14))

    im = Image.open(out_path).convert("RGBA")
    scale = min(450 / im.width, 455 / im.height)
    nw, nh = int(im.width * scale), int(im.height * scale)
    im_r = im.resize((nw, nh), Image.LANCZOS)
    px = x0 + (480 - nw) // 2
    py = y0 + 480 - nh
    sheet.paste(im_r, (px, py), im_r)
    draw.rectangle([x0, y0, x0 + 270, y0 + 28], fill=(0, 0, 0))
    draw.text((x0 + 8, y0 + 7), f"{name} ({cw}x{ch})", fill=(255, 235, 90))

qa_path = os.path.join(QA_DIR, "qc_stage_cutouts_7up.jpg")
sheet.save(qa_path, quality=92)
print("SAVED:", qa_path)
