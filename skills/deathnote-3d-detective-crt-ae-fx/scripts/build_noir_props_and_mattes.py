import os
import math
import random
from collections import deque
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops

BASE = r"c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio"
RAW_DIR = os.path.join(BASE, "assets_noir")
OUT_DIR = os.path.join(BASE, "assets_clean")
PREV_DIR = os.path.join(BASE, "previews")
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(PREV_DIR, exist_ok=True)

random.seed(42)
np.random.seed(42)

# ---------------------------------------------------------------------------
# Font loader with reliable Windows + local fallback
# ---------------------------------------------------------------------------
FONT_CANDIDATES = {
    "condensed": [
        r"c:\Users\Refalia\Downloads\Video Motion\pipeline-templates\fonts\Anton.ttf",
        r"C:\Windows\Fonts\impact.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
    ],
    "heavy": [
        r"c:\Users\Refalia\Downloads\Video Motion\pipeline-templates\fonts\ArchivoBlack.ttf",
        r"C:\Windows\Fonts\ariblk.ttf",
        r"C:\Windows\Fonts\impact.ttf",
    ],
    "mono": [
        r"C:\Windows\Fonts\courbd.ttf",
        r"C:\Windows\Fonts\consolab.ttf",
        r"C:\Windows\Fonts\cour.ttf",
    ],
    "serif_bold": [
        r"C:\Windows\Fonts\georgiab.ttf",
        r"C:\Windows\Fonts\timesbd.ttf",
    ],
    "script": [
        r"C:\Windows\Fonts\segoesc.ttf",
        r"C:\Windows\Fonts\inkfree.ttf",
        r"C:\Windows\Fonts\courbd.ttf",
    ],
}

def load_font(style, size):
    for p in FONT_CANDIDATES.get(style, []):
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()


# ---------------------------------------------------------------------------
# 1. Surgical Chroma Key (#00FF00) + Enclosed Pocket Removal + Edge Despill
#    Preserves canonical lime-green accents on Optimum Mascot's headphones/zipper
# ---------------------------------------------------------------------------
def chroma_key_surgical(img_path, out_path, is_card=False, preserve_lime_interior=False):
    im = Image.open(img_path).convert("RGBA")
    arr = np.array(im, dtype=np.float32)
    h, w, _ = arr.shape
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    # Pure chroma green score: high green dominance over red and blue
    max_rb = np.maximum(r, b)
    green_excess = g - max_rb

    # Outer flood-fill mask from image border (captures all exterior green + soft border fringe)
    is_bg_cand = (green_excess > 42.0) & (g > 110.0)
    visited = np.zeros((h, w), dtype=bool)
    q = deque()
    for x in range(w):
        if is_bg_cand[0, x]:
            visited[0, x] = True; q.append((0, x))
        if is_bg_cand[h - 1, x]:
            visited[h - 1, x] = True; q.append((h - 1, x))
    for y in range(h):
        if is_bg_cand[y, 0]:
            visited[y, 0] = True; q.append((y, 0))
        if is_bg_cand[y, w - 1]:
            visited[y, w - 1] = True; q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and is_bg_cand[ny, nx]:
                visited[ny, nx] = True
                q.append((ny, nx))

    bg_mask = visited.copy()

    # Enclosed pure-#00FF00 pockets (between arms, legs, talismans) — strict threshold so lime accents survive!
    if not is_card:
        if preserve_lime_interior:
            # Strict neon #00FF00 only (Optimum's lime trim has higher R~140-180 or darker G<180)
            pure_chroma = (g > 210.0) & (r < 68.0) & (b < 68.0) & (green_excess > 155.0)
        else:
            pure_chroma = (g > 185.0) & (r < 95.0) & (b < 95.0) & (green_excess > 115.0)
        # Grow enclosed pockets slightly into their anti-aliased green fringe
        pocket_seeds = pure_chroma & (~bg_mask)
        if np.any(pocket_seeds):
            pq = deque(zip(*np.where(pocket_seeds)))
            pvis = pocket_seeds.copy()
            p_cand = (green_excess > 55.0) & (g > 125.0) & (r < 115.0) & (b < 115.0)
            while pq:
                cy, cx = pq.popleft()
                for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                    if 0 <= ny < h and 0 <= nx < w and not pvis[ny, nx] and p_cand[ny, nx]:
                        pvis[ny, nx] = True
                        pq.append((ny, nx))
            bg_mask |= pvis

    # Build soft alpha channel from bg_mask
    alpha = np.where(bg_mask, 0.0, 255.0).astype(np.float32)

    # Identify boundary pixels (within 3px of bg_mask) for anti-aliased edge ramp & green despill
    bg_img = Image.fromarray((bg_mask.astype(np.uint8) * 255))
    dilated_3 = np.array(bg_img.filter(ImageFilter.MaxFilter(7))) > 0
    dilated_1 = np.array(bg_img.filter(ImageFilter.MaxFilter(3))) > 0
    edge_band = dilated_3 & (~bg_mask)
    tight_edge = dilated_1 & (~bg_mask)

    # Soften residual green-fringed edge pixels
    fringe_alpha = np.clip(1.0 - (green_excess - 18.0) / 52.0, 0.0, 1.0) * 255.0
    alpha = np.where(tight_edge & (green_excess > 22.0), np.minimum(alpha, fringe_alpha), alpha)

    # Despill RGB ONLY in edge_band (prevents ANY green halo while preserving interior colors!)
    out_r = r.copy()
    out_g = g.copy()
    out_b = b.copy()
    spill_mask = edge_band & (g > max_rb)
    # Clamp green channel down to avg/max of R & B in the 3px edge band
    neutral_g = np.maximum(max_rb, 0.5 * (r + b))
    out_g = np.where(spill_mask, neutral_g, out_g)

    # Slight 0.6px anti-alias on alpha
    alpha_pil = Image.fromarray(np.clip(alpha, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.5))
    alpha_clean = np.array(alpha_pil, dtype=np.uint8)
    # Hard zero truly transparent background so zero noise lingers
    alpha_clean = np.where(alpha_clean < 14, 0, alpha_clean)

    rgba = np.stack([
        np.clip(out_r, 0, 255).astype(np.uint8),
        np.clip(out_g, 0, 255).astype(np.uint8),
        np.clip(out_b, 0, 255).astype(np.uint8),
        alpha_clean
    ], axis=-1)
    res = Image.fromarray(rgba, "RGBA")

    # Tight crop to non-transparent bounding box + small clean padding
    bbox = res.getbbox()
    if bbox:
        pad = 16
        x0 = max(0, bbox[0] - pad)
        y0 = max(0, bbox[1] - pad)
        x1 = min(w, bbox[2] + pad)
        y1 = min(h, bbox[3] + pad)
        res = res.crop((x0, y0, x1, y1))

    res.save(out_path)
    print(f"Matted: {os.path.basename(out_path)} -> {res.size}")
    return res


# ---------------------------------------------------------------------------
# 2. Procedural Noise / Texture Helpers
# ---------------------------------------------------------------------------
def add_grain(img_rgb, amount=14):
    arr = np.array(img_rgb, dtype=np.int16)
    noise = np.random.randint(-amount, amount + 1, arr.shape[:2], dtype=np.int16)
    arr[:, :, 0] = np.clip(arr[:, :, 0] + noise, 0, 255)
    arr[:, :, 1] = np.clip(arr[:, :, 1] + noise, 0, 255)
    arr[:, :, 2] = np.clip(arr[:, :, 2] + noise, 0, 255)
    return Image.fromarray(arr.astype(np.uint8), "RGB")


def draw_optimum_double_loop(draw, cx, cy, scale=1.0, fill=None, outline=None, width=10):
    """Draw the exact official Optimum horizontal connected double-loop peanut silhouette (deep center waist pinch)."""
    pts = []
    n = 180
    # True Cassini oval / peanut contour (a=1.0, b=1.06 -> distinct smooth twin lobes + clear center waist pinch)
    a = 1.0
    b = 1.09
    for i in range(n):
        t = 2.0 * math.pi * i / n
        c2 = math.cos(2.0 * t)
        s2 = math.sin(2.0 * t)
        inner = max(0.0, (b ** 4) - (a ** 4) * (s2 ** 2))
        r2 = (a ** 2) * c2 + math.sqrt(inner)
        r = math.sqrt(max(0.0, r2))
        pts.append((cx + r * scale * 1.15 * math.cos(t), cy + r * scale * 1.08 * math.sin(t)))
    if fill:
        draw.polygon(pts, fill=fill)
    if outline:
        pts_closed = pts + [pts[0]]
        draw.line(pts_closed, fill=outline, width=int(width), joint="curve")


# ---------------------------------------------------------------------------
# 3. Evidence Board 4K Base (Shot 1)
# ---------------------------------------------------------------------------
def build_board_bg_4k():
    w, h = 2560, 1440
    # Dark obsidian-indigo forensic wall with subtle radial light center
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nx = (xx - w * 0.5) / (w * 0.55)
    ny = (yy - h * 0.48) / (h * 0.55)
    dist = np.sqrt(nx * nx + ny * ny)
    vig = np.clip(1.0 - 0.58 * (dist ** 1.45), 0.12, 1.0)

    base_r = (26 * vig).astype(np.uint8)
    base_g = (24 * vig).astype(np.uint8)
    base_b = (38 * vig).astype(np.uint8)
    bg = Image.fromarray(np.stack([base_r, base_g, base_b], axis=-1), "RGB")
    bg = add_grain(bg, amount=10)
    draw = ImageDraw.Draw(bg, "RGBA")

    # Subtle forensic slate/architectural grid
    for x in range(0, w, 96):
        draw.line([(x, 0), (x, h)], fill=(180, 185, 220, 14), width=1)
    for y in range(0, h, 96):
        draw.line([(0, y), (w, y)], fill=(180, 185, 220, 14), width=1)

    # Faint pinned archival background documents / telemetry charts (low contrast so foreground 3D cards pop!)
    f_tiny = load_font("mono", 18)
    f_sub = load_font("condensed", 34)
    doc_rects = [
        (140, 140, 580, 480, "CASE FILE #01 // OPTIMUM"),
        (1920, 130, 2420, 520, "LATENCY BENCHMARK: -110ms"),
        (180, 960, 680, 1320, "RLNC MESH PROPAGATION"),
        (1880, 920, 2400, 1310, "99.86% FIRST ARRIVAL"),
        (980, 90, 1580, 320, "SURVEILLANCE LOG // 00:01:42"),
    ]
    for x0, y0, x1, y1, title in doc_rects:
        draw.rectangle([x0, y0, x1, y1], fill=(225, 220, 208, 22), outline=(225, 220, 208, 42), width=2)
        draw.text((x0 + 20, y0 + 18), title, fill=(235, 230, 220, 55), font=f_sub)
        for ln in range(6):
            ly = y0 + 72 + ln * 36
            if ly < y1 - 24:
                lw = random.randint(int((x1 - x0) * 0.45), int((x1 - x0) * 0.85))
                draw.rectangle([x0 + 20, ly, x0 + 20 + lw, ly + 8], fill=(215, 210, 200, 26))
        # Red pushpin at top center
        px, py = (x0 + x1) // 2, y0 + 8
        draw.ellipse([px - 9, py - 9, px + 9, py + 9], fill=(195, 18, 28, 210), outline=(40, 5, 8, 220), width=2)

    # Faint background red investigation strings crossing the wall
    pins = [(360, 148), (1280, 98), (2170, 138), (430, 968), (2140, 928), (1280, 720)]
    edges = [(0, 1), (1, 2), (0, 5), (2, 5), (3, 5), (4, 5), (0, 3), (2, 4)]
    for a, b in edges:
        draw.line([pins[a], pins[b]], fill=(190, 12, 24, 95), width=3)

    # Faint atmospheric blood-crimson stains in outer corners
    for cx, cy, rad in [(260, 260, 240), (2320, 1180, 280), (1280, 720, 320)]:
        ov = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        od = ImageDraw.Draw(ov)
        od.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=(165, 6, 18, 28))
        ov = ov.filter(ImageFilter.GaussianBlur(85))
        bg = Image.alpha_composite(bg.convert("RGBA"), ov).convert("RGB")

    out = os.path.join(OUT_DIR, "board_bg_4k.png")
    bg.save(out)
    print("Saved:", out)


# ---------------------------------------------------------------------------
# 4. Distressed Noir Polaroids (with real Optimum data!)
# ---------------------------------------------------------------------------
def build_polaroid(photo_path, out_name, line1, line2, line2_crimson=True, crop_box_frac=None, monochrome_grade=False):
    pw, ph = 720, 880
    card = Image.new("RGBA", (pw, ph), (0, 0, 0, 0))
    # Slight inner paper margin so drop shadow fits cleanly
    m = 30
    x0, y0, x1, y1 = m, m + 16, pw - m, ph - m

    # Soft shadow
    sh = Image.new("RGBA", (pw, ph), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    sd.rounded_rectangle([x0 + 8, y0 + 14, x1 + 8, y1 + 14], radius=6, fill=(0, 0, 0, 165))
    sh = sh.filter(ImageFilter.GaussianBlur(14))
    card = Image.alpha_composite(card, sh)

    # Distressed warm newsprint Polaroid stock (#EAE5DA)
    paper = Image.new("RGB", (x1 - x0, y1 - y0), (235, 230, 218))
    paper = add_grain(paper, amount=9)
    pdraw = ImageDraw.Draw(paper, "RGBA")
    # Subtle aged border darkening
    pdraw.rectangle([0, 0, x1 - x0 - 1, y1 - y0 - 1], outline=(165, 158, 145, 255), width=3)
    # Faint smudge / ink speckle
    for _ in range(35):
        sx = random.randint(10, x1 - x0 - 10)
        sy = random.randint(10, y1 - y0 - 10)
        sr = random.randint(1, 3)
        pdraw.ellipse([sx - sr, sy - sr, sx + sr, sy + sr], fill=(40, 35, 32, random.randint(18, 45)))

    # Load and prepare photo inside inner frame
    im = Image.open(photo_path).convert("RGBA")
    if crop_box_frac:
        iw, ih = im.size
        im = im.crop((int(iw * crop_box_frac[0]), int(ih * crop_box_frac[1]),
                      int(iw * crop_box_frac[2]), int(ih * crop_box_frac[3])))
    # Composite onto dark crimson-charcoal background if photo has alpha
    photo_bg = Image.new("RGBA", im.size, (18, 14, 20, 255))
    photo_bg.alpha_composite(im)
    photo = photo_bg.convert("RGB")
    if monochrome_grade:
        gray = photo.convert("L")
        gray = ImageEnhance.Contrast(gray).enhance(1.38)
        # Subtle noir crimson shadow tint
        g_arr = np.array(gray, dtype=np.float32)
        pr = np.clip(g_arr * 1.04 + 12, 0, 255).astype(np.uint8)
        pg = np.clip(g_arr * 0.94, 0, 255).astype(np.uint8)
        pb = np.clip(g_arr * 0.96, 0, 255).astype(np.uint8)
        photo = Image.fromarray(np.stack([pr, pg, pb], axis=-1), "RGB")

    # Center-crop square 592x592
    frame_s = (x1 - x0) - 68
    iw, ih = photo.size
    side = min(iw, ih)
    cx, cy = iw // 2, ih // 2
    photo = photo.crop((cx - side // 2, cy - side // 2, cx + side // 2, cy + side // 2))
    photo = photo.resize((frame_s, frame_s), Image.LANCZOS)
    photo = ImageEnhance.Contrast(photo).enhance(1.12)
    paper.paste(photo, (34, 38))
    pdraw.rectangle([34, 38, 34 + frame_s, 38 + frame_s], outline=(24, 22, 26, 230), width=4)

    # Chin typography (gritty noir forensic marker + crimson data stamp)
    f_l1 = load_font("condensed", 54)
    f_l2 = load_font("mono", 30)
    chin_y = 38 + frame_s + 22
    bbox1 = pdraw.textbbox((0, 0), line1, font=f_l1)
    tw1 = bbox1[2] - bbox1[0]
    pdraw.text(((x1 - x0 - tw1) // 2, chin_y), line1, fill=(20, 18, 22, 245), font=f_l1)

    bbox2 = pdraw.textbbox((0, 0), line2, font=f_l2)
    tw2 = bbox2[2] - bbox2[0]
    col2 = (192, 12, 24, 245) if line2_crimson else (48, 46, 52, 235)
    pdraw.text(((x1 - x0 - tw2) // 2, chin_y + 66), line2, fill=col2, font=f_l2)

    # Subtle crimson ink slash under line2 if crimson
    if line2_crimson:
        ux0 = (x1 - x0 - tw2) // 2 - 8
        ux1 = ux0 + tw2 + 16
        pdraw.line([(ux0, chin_y + 104), (ux1, chin_y + 101)], fill=(192, 12, 24, 190), width=4)

    card.paste(paper.convert("RGBA"), (x0, y0))

    # Red translucent masking tape / pushpin at top center
    cdraw = ImageDraw.Draw(card, "RGBA")
    cdraw.polygon([(pw // 2 - 70, 8), (pw // 2 + 72, 14), (pw // 2 + 64, 58), (pw // 2 - 76, 52)],
                  fill=(188, 16, 26, 205), outline=(120, 8, 14, 220))
    # Glossy red pushpin head
    cdraw.ellipse([pw // 2 - 14, 24, pw // 2 + 14, 52], fill=(220, 20, 32, 255), outline=(45, 4, 8, 255), width=3)
    cdraw.ellipse([pw // 2 - 6, 30, pw // 2 + 2, 38], fill=(255, 190, 195, 220))

    out = os.path.join(OUT_DIR, out_name)
    card.save(out)
    print("Saved:", out)


# ---------------------------------------------------------------------------
# 5. Forensic Evidence Sticky Notes & Dossier Cards (with real Optimum data)
# ---------------------------------------------------------------------------
def build_evidence_note(out_name, headline, subline, style="cream"):
    w, h = 680, 400
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    pad = 28
    # Shadow
    sh = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rectangle([pad + 8, pad + 10, w - pad + 8, h - pad + 10], fill=(0, 0, 0, 150))
    im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(10)))

    if style == "cream":
        bg_col = (232, 224, 204)
        fg_col = (20, 18, 22)
        acc_col = (195, 14, 26)
    elif style == "crimson":
        bg_col = (158, 12, 22)
        fg_col = (246, 242, 236)
        acc_col = (246, 242, 236)
    else:  # dark obsidian dossier
        bg_col = (24, 22, 30)
        fg_col = (240, 236, 228)
        acc_col = (224, 18, 32)

    paper = Image.new("RGB", (w - 2 * pad, h - 2 * pad), bg_col)
    paper = add_grain(paper, amount=10)
    pd = ImageDraw.Draw(paper, "RGBA")
    pw, ph = paper.size
    # Ruled notebook lines for cream
    if style == "cream":
        for ly in range(56, ph - 20, 42):
            pd.line([(20, ly), (pw - 20, ly)], fill=(150, 144, 130, 85), width=2)
    pd.rectangle([0, 0, pw - 1, ph - 1], outline=(110, 100, 90, 180) if style == "cream" else (210, 22, 34, 180), width=3)

    # Top classification header
    f_tag = load_font("mono", 22)
    f_head = load_font("condensed", 68 if len(headline) <= 15 else 54)
    f_sub = load_font("mono", 28)
    pd.text((28, 18), "EVIDENCE // OPTIMUM CASE FILE", fill=acc_col + (210,), font=f_tag)
    pd.line([(28, 48), (pw - 28, 48)], fill=acc_col + (150,), width=2)

    bb = pd.textbbox((0, 0), headline, font=f_head)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    pd.text(((pw - tw) // 2, 92), headline, fill=fg_col + (250,), font=f_head)

    # Crimson underline brush
    pd.line([(48, 186), (pw - 48, 182)], fill=acc_col + (220,), width=5)

    bb2 = pd.textbbox((0, 0), subline, font=f_sub)
    tw2 = bb2[2] - bb2[0]
    pd.text(((pw - tw2) // 2, 220), subline, fill=acc_col + (245,), font=f_sub)

    im.paste(paper.convert("RGBA"), (pad, pad))
    # Red pin
    d = ImageDraw.Draw(im, "RGBA")
    d.ellipse([w // 2 - 12, pad - 8, w // 2 + 12, pad + 16], fill=(215, 16, 28, 255), outline=(45, 5, 8, 255), width=3)
    out = os.path.join(OUT_DIR, out_name)
    im.save(out)
    print("Saved:", out)


# ---------------------------------------------------------------------------
# 6. Yellow Crime Scene Caution Tape (Shot 1 & Shot 8)
# ---------------------------------------------------------------------------
def build_crime_tape():
    w, h = 3600, 220
    # Industrial weathered caution yellow
    tape = Image.new("RGB", (w, h), (234, 182, 22))
    tape = add_grain(tape, amount=14)
    d = ImageDraw.Draw(tape, "RGBA")

    # Subtle grime / crease shadows along tape length
    for x in range(0, w, 140):
        alpha_c = random.randint(15, 42)
        d.polygon([(x, 0), (x + 28, 0), (x + 5, h), (x - 20, h)], fill=(65, 48, 8, alpha_c))
    # Top and bottom dark borders
    d.rectangle([0, 0, w, 16], fill=(18, 16, 14, 245))
    d.rectangle([0, h - 16, w, h], fill=(18, 16, 14, 245))

    f_tape = load_font("condensed", 118)
    phrase = "CRIME SCENE   •   SPEED IS MONEY   •   $1 24H TRIAL   •   DO NOT CROSS   •   "
    bb = d.textbbox((0, 0), phrase, font=f_tape)
    pw = bb[2] - bb[0]
    x = 20
    while x < w:
        d.text((x, 42), phrase, fill=(16, 15, 14, 245), font=f_tape)
        x += pw + 24

    # Add subtle distressed scratch lines over text
    for _ in range(90):
        sx = random.randint(0, w)
        sy = random.randint(16, h - 16)
        sl = random.randint(20, 90)
        d.line([(sx, sy), (sx + sl, sy + random.randint(-4, 4))], fill=(234, 182, 22, 120), width=2)

    out = os.path.join(OUT_DIR, "crime_tape_strip.png")
    tape.convert("RGBA").save(out)
    print("Saved:", out)


# ---------------------------------------------------------------------------
# 7. Glossy Crimson Optimum Core Orb (Shot 1 tumbling focal prop)
# ---------------------------------------------------------------------------
def build_crimson_core_orb():
    s = 700
    yy, xx = np.mgrid[0:s, 0:s].astype(np.float32)
    cx, cy = s * 0.5, s * 0.5
    rad = s * 0.40
    dx = (xx - cx) / rad
    dy = (yy - cy) / rad
    r2 = dx * dx + dy * dy
    inside = r2 <= 1.0
    nz = np.sqrt(np.clip(1.0 - r2, 0.0, 1.0))

    # Directional studio specular + deep blood-ruby subsurface glow
    lx, ly, lz = -0.38, -0.45, 0.80
    diff = np.clip(dx * lx + dy * ly + nz * lz, 0.0, 1.0)
    # Specular highlight
    hx, hy, hz = -0.25, -0.32, 0.91
    spec = np.clip(dx * hx + dy * hy + nz * hz, 0.0, 1.0) ** 28
    # Rim fresnel glow
    rim = (1.0 - nz) ** 2.6

    cr = np.clip(48 + 205 * (diff ** 0.7) + 120 * rim + 255 * spec, 0, 255)
    cg = np.clip(4 + 18 * (diff ** 1.6) + 18 * rim + 220 * spec, 0, 255)
    cb = np.clip(10 + 22 * (diff ** 1.6) + 24 * rim + 225 * spec, 0, 255)

    # Outer crimson aura glow
    aura = np.exp(-np.maximum(0.0, np.sqrt(r2) - 0.95) * 4.2) * 165
    alpha = np.where(inside, 255.0, aura)
    cr = np.where(inside, cr, 230.0)
    cg = np.where(inside, cg, 12.0)
    cb = np.where(inside, cb, 28.0)

    rgba = np.stack([cr, cg, cb, np.clip(alpha, 0, 255)], axis=-1).astype(np.uint8)
    orb = Image.fromarray(rgba, "RGBA")

    # Crisp glowing white official Optimum double-loop etched inside via smooth SDF (0% miter cracks)
    scale_sdf = 128.0
    ux = (xx - cx) / scale_sdf
    uy = (yy - cy) / scale_sdf
    a_c = 0.82
    b_c = 0.90
    d1 = (ux - a_c) ** 2 + uy ** 2
    d2 = (ux + a_c) ** 2 + uy ** 2
    f_val = d1 * d2 - (b_c ** 4)
    dfx = 2.0 * (ux - a_c) * d2 + 2.0 * (ux + a_c) * d1
    dfy = 2.0 * uy * (d1 + d2)
    grad = np.sqrt(dfx * dfx + dfy * dfy) + 1e-6
    sdf_px = np.abs(f_val / grad) * scale_sdf
    half_stroke = 15.0
    ring_a = np.clip((half_stroke + 1.5 - sdf_px) / 2.5, 0.0, 1.0) * 255.0
    ring_rgba = np.zeros((s, s, 4), dtype=np.uint8)
    ring_rgba[:, :, 0] = 255
    ring_rgba[:, :, 1] = 250
    ring_rgba[:, :, 2] = 250
    ring_rgba[:, :, 3] = ring_a.astype(np.uint8)
    glow_layer = Image.fromarray(ring_rgba, "RGBA")
    orb = Image.alpha_composite(orb, glow_layer.filter(ImageFilter.GaussianBlur(13)))
    orb = Image.alpha_composite(orb, glow_layer)

    out = os.path.join(OUT_DIR, "crimson_core_orb.png")
    orb.save(out)
    print("Saved:", out)


# ---------------------------------------------------------------------------
# 8. Crimson Portal Hole & Ink Splatter Burst (Shot 1 -> Shot 2)
# ---------------------------------------------------------------------------
def build_portal_and_splatter():
    # A. Jagged torn crimson portal ring (Shot 1 end)
    s = 1080
    portal = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    cx, cy = s // 2, s // 2
    pts_outer = []
    pts_inner = []
    for i in range(140):
        ang = 2 * math.pi * i / 140
        jag = 1.0 + 0.055 * math.sin(ang * 13) + 0.035 * math.cos(ang * 29) + random.uniform(-0.02, 0.02)
        ro = 365 * jag
        ri = 315 * jag
        pts_outer.append((cx + ro * math.cos(ang), cy + ro * math.sin(ang)))
        pts_inner.append((cx + ri * math.cos(ang), cy + ri * math.sin(ang)))

    # Glowing crimson rim
    rim_l = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    rd = ImageDraw.Draw(rim_l)
    rd.polygon(pts_outer, fill=(215, 8, 24, 240))
    rd.polygon(pts_inner, fill=(0, 0, 0, 0))
    portal = Image.alpha_composite(portal, rim_l.filter(ImageFilter.GaussianBlur(18)))
    portal = Image.alpha_composite(portal, rim_l)
    # Dark charred torn paper outer bevel
    d = ImageDraw.Draw(portal)
    d.line(pts_outer + [pts_outer[0]], fill=(255, 50, 62, 235), width=6)
    d.line(pts_inner + [pts_inner[0]], fill=(12, 2, 6, 255), width=8)
    out_p = os.path.join(OUT_DIR, "portal_ring_crimson.png")
    portal.save(out_p)
    print("Saved:", out_p)

    # B. Organic Blood-Crimson Ink Splatter Burst (Shot 2)
    sb = 1400
    splat = Image.new("RGBA", (sb, sb), (0, 0, 0, 0))
    sd = ImageDraw.Draw(splat)
    scx, scy = sb // 2, sb // 2
    # Central jagged splash
    sp_pts = []
    for i in range(180):
        ang = 2 * math.pi * i / 180
        spike = 1.0 + 0.45 * (abs(math.sin(ang * 7)) ** 3) + 0.35 * (abs(math.cos(ang * 11 + 0.6)) ** 4) + random.uniform(-0.08, 0.14)
        rad = 220 * spike
        sp_pts.append((scx + rad * math.cos(ang), scy + rad * math.sin(ang)))
    sd.polygon(sp_pts, fill=(198, 6, 22, 245))
    # Radial velocity droplets
    for _ in range(160):
        ang = random.uniform(0, 2 * math.pi)
        dist = random.uniform(220, 640)
        dx = scx + dist * math.cos(ang)
        dy = scy + dist * math.sin(ang)
        r_drop = random.uniform(4, 24) * (1.1 - dist / 760)
        col = (random.randint(165, 230), random.randint(2, 16), random.randint(14, 30), random.randint(185, 250))
        sd.ellipse([dx - r_drop, dy - r_drop, dx + r_drop, dy + r_drop], fill=col)
        # Occasional directional streak
        if random.random() < 0.35:
            x2 = scx + (dist + random.uniform(25, 85)) * math.cos(ang)
            y2 = scy + (dist + random.uniform(25, 85)) * math.sin(ang)
            sd.line([(dx, dy), (x2, y2)], fill=col, width=max(2, int(r_drop * 0.65)))
    out_s = os.path.join(OUT_DIR, "blood_splatter_burst.png")
    splat.save(out_s)
    print("Saved:", out_s)


# ---------------------------------------------------------------------------
# 9. Retro 1990s CRT Surveillance Monitor Bezel Chassis (Shots 4-5)
# ---------------------------------------------------------------------------
def build_crt_bezel():
    w, h = 1400, 1120
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)

    # Outer chunky retro CRT cabinet (#181B22)
    d.rounded_rectangle([30, 30, w - 30, h - 30], radius=48, fill=(24, 27, 34, 255), outline=(58, 64, 78, 255), width=6)
    # Inner chamfered top highlight + bottom shadow
    d.rounded_rectangle([48, 48, w - 48, h - 48], radius=38, fill=(18, 20, 26, 255), outline=(38, 42, 52, 255), width=4)
    # Recessed dark bezel slope
    d.rounded_rectangle([118, 96, w - 118, h - 166], radius=44, fill=(10, 11, 15, 255), outline=(44, 48, 60, 255), width=5)

    # Bottom control strip + vents + glowing red power LED + subtle OPTIMUM PVM-01 badge
    for vx in range(140, 480, 22):
        d.rectangle([vx, h - 122, vx + 8, h - 78], fill=(8, 9, 12, 255))
    # Tiny glowing red power indicator LED
    d.ellipse([w - 210, h - 112, w - 186, h - 88], fill=(235, 18, 32, 255), outline=(90, 8, 14, 255), width=2)
    # Control buttons
    for bx in range(w - 360, w - 230, 36):
        d.rounded_rectangle([bx, h - 114, bx + 22, h - 86], radius=4, fill=(32, 36, 44, 255), outline=(60, 66, 78, 255), width=2)
    f_pvm = load_font("mono", 22)
    d.text((w // 2 - 115, h - 112), "OPT-PVM // 1998", fill=(120, 126, 142, 210), font=f_pvm)

    # Punch out clean curved transparent screen aperture
    mask = Image.new("L", (w, h), 255)
    md = ImageDraw.Draw(mask)
    md.rounded_rectangle([156, 130, w - 156, h - 200], radius=52, fill=0)
    arr = np.array(im)
    m_arr = np.array(mask)
    arr[:, :, 3] = np.minimum(arr[:, :, 3], m_arr)
    im = Image.fromarray(arr, "RGBA")

    # Subtle curved glass corner reflection inside the screen cutout
    glare = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glare)
    gd.polygon([(195, 158), (540, 158), (340, 355), (195, 420)], fill=(215, 232, 245, 24))
    glare = glare.filter(ImageFilter.GaussianBlur(14))
    im = Image.alpha_composite(im, glare)

    out = os.path.join(OUT_DIR, "crt_bezel_frame.png")
    im.save(out)
    print("Saved:", out)


# ---------------------------------------------------------------------------
# 10. Dripping Blood-Crimson 'OPTIMUM' Calligraphy Wall Plate (Shot 8)
# ---------------------------------------------------------------------------
def build_title_optimum_drip():
    w, h = 2400, 760
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))

    # Draw massive condensed blood-crimson OPTIMUM letters with vertical ink drips
    f_title = load_font("condensed", 430)
    txt = "OPTIMUM"
    txt_l = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    td = ImageDraw.Draw(txt_l)
    bb = td.textbbox((0, 0), txt, font=f_title)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    tx0 = (w - tw) // 2
    ty0 = 60

    # Deep dark crimson shadow stroke + bright blood crimson fill
    td.text((tx0 + 8, ty0 + 10), txt, fill=(65, 2, 10, 230), font=f_title)
    td.text((tx0, ty0), txt, fill=(212, 8, 24, 255), font=f_title)

    # Organic vertical crimson ink drips hanging from the letter bottoms
    arr = np.array(txt_l)
    alpha_mask = arr[:, :, 3] > 180
    # Find bottom-most pixel of each column where text exists
    drip_l = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    dd = ImageDraw.Draw(drip_l)
    for x in range(tx0 + 18, tx0 + tw - 18, 26):
        ys = np.where(alpha_mask[:, x])[0]
        if len(ys) > 0 and random.random() < 0.62:
            y_bot = int(ys[-1])
            drip_len = random.randint(45, 215)
            drip_w = random.randint(5, 14)
            col = (random.randint(175, 222), random.randint(4, 14), random.randint(16, 28), 245)
            dd.line([(x, y_bot - 10), (x, y_bot + drip_len)], fill=col, width=drip_w)
            # Bulbous droplet tip
            br = drip_w * 0.85
            dd.ellipse([x - br, y_bot + drip_len - br, x + br, y_bot + drip_len + br], fill=col)

    # Dry-brush grunge distress mask over the letters
    merged = Image.alpha_composite(txt_l, drip_l)
    m_arr = np.array(merged, dtype=np.float32)
    # Horizontal dry-brush streaks & weathered grain
    yy, xx = np.mgrid[0:h, 0:w]
    streak = 0.82 + 0.18 * np.sin(yy * 0.45) * np.cos(xx * 0.03)
    grit = np.random.uniform(0.75, 1.05, (h, w))
    # Subtle dark top-to-bottom blood gradient
    vgrad = np.clip(1.12 - (yy / h) * 0.42, 0.55, 1.12)
    m_arr[:, :, 0] = np.clip(m_arr[:, :, 0] * vgrad * streak, 0, 255)
    m_arr[:, :, 1] = np.clip(m_arr[:, :, 1] * vgrad, 0, 255)
    m_arr[:, :, 2] = np.clip(m_arr[:, :, 2] * vgrad, 0, 255)
    # Slight distressed alpha scratches near edges
    m_arr[:, :, 3] = np.clip(m_arr[:, :, 3] * np.clip(grit + 0.14, 0, 1), 0, 255)

    # Outer crimson atmospheric bloom behind lettering
    res = Image.fromarray(m_arr.astype(np.uint8), "RGBA")
    bloom = res.filter(ImageFilter.GaussianBlur(22))
    ba = np.array(bloom)
    ba[:, :, 3] = (ba[:, :, 3].astype(np.float32) * 0.48).astype(np.uint8)
    final = Image.alpha_composite(Image.fromarray(ba, "RGBA"), res)

    out = os.path.join(OUT_DIR, "title_optimum_drip.png")
    final.save(out)
    print("Saved:", out)


# ---------------------------------------------------------------------------
# 11. Scattered Monochrome Optimum Data Paper Mound (Shot 8)
# ---------------------------------------------------------------------------
def build_paper_mound_monument():
    w, h = 2200, 820
    canvas = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    f_h = load_font("condensed", 28)
    f_m = load_font("mono", 16)

    snippets = [
        ("OPTIMUM SIGNAL", "-110ms LATENCY LEAD", "99.86% FIRST ARRIVAL"),
        ("RLNC MESH NODE", "ZERO BOTTLENECK", "getoptimum.xyz"),
        ("SPEED IS MONEY", "$1 / 24H TRIAL", "VERIFIED ORDERFLOW"),
        ("CASE FILE #01", "SUSPECT #1: OPTIMUM", "SUB-MS PROPAGATION"),
        ("BENCHMARK LOG", "RPC LAG: ELIMINATED", "DIRECT MEMPOOL EDGE"),
    ]

    # Build a dense organic mound of ~55 tilted monochrome manga-ink sheets centered near bottom
    for i in range(58):
        # Mound bell-curve distribution (taller in center, tapering out left/right)
        t = random.uniform(-1.0, 1.0)
        cx = int(w * 0.5 + t * 760)
        mound_h = 340 * math.exp(-2.4 * t * t) + 120
        cy = int(h - 90 - random.uniform(0, mound_h))

        sw, sh = random.randint(210, 310), random.randint(150, 230)
        sheet = Image.new("RGBA", (sw, sh), (0, 0, 0, 0))
        # Tone darker near bottom/back of mound, brighter near top/front
        shade = int(175 + 65 * (1.0 - (cy / h))) + random.randint(-18, 12)
        shade = max(125, min(238, shade))
        # Subtle crimson stain on a few sheets
        sd = ImageDraw.Draw(sheet)
        sd.rectangle([4, 4, sw - 5, sh - 5], fill=(shade, shade - 4, shade - 10, 255), outline=(22, 20, 24, 245), width=3)

        h1, h2, h3 = random.choice(snippets)
        sd.text((16, 14), h1, fill=(18, 16, 20, 230), font=f_h)
        sd.line([(16, 48), (sw - 18, 48)], fill=(185, 16, 26, 210) if i % 3 == 0 else (35, 32, 36, 180), width=3)
        sd.text((16, 58), h2, fill=(185, 16, 26, 230) if i % 4 == 0 else (28, 26, 30, 220), font=f_m)
        sd.text((16, 82), h3, fill=(38, 36, 42, 200), font=f_m)
        # Simulated chart bars / text lines
        for row in range(4):
            ry = 112 + row * 20
            if ry < sh - 18:
                rw = random.randint(int(sw * 0.4), int(sw * 0.8))
                sd.rectangle([16, ry, 16 + rw, ry + 6], fill=(45, 42, 48, 165))

        ang = random.uniform(-42, 42)
        rot = sheet.rotate(ang, resample=Image.BICUBIC, expand=True)
        # Drop shadow under each sheet
        sh_a = rot.split()[3]
        sh_im = Image.new("RGBA", rot.size, (0, 0, 0, 125))
        sh_im.putalpha(sh_a.point(lambda p: int(p * 0.45)))
        px = cx - rot.width // 2
        py = cy - rot.height // 2
        canvas.alpha_composite(sh_im, (max(0, px + 5), max(0, py + 7)))
        canvas.alpha_composite(rot, (max(0, px), max(0, py)))

    # Bottom crimson rim tint reflecting the blood-mirror floor!
    arr = np.array(canvas, dtype=np.float32)
    yy = np.linspace(0, 1, h)[:, None]
    red_ref = np.clip((yy - 0.65) / 0.35, 0.0, 1.0) * 0.48
    arr[:, :, 0] = np.clip(arr[:, :, 0] * (1.0 + red_ref * 0.65) + 45 * red_ref, 0, 255)
    arr[:, :, 1] = np.clip(arr[:, :, 1] * (1.0 - red_ref * 0.72), 0, 255)
    arr[:, :, 2] = np.clip(arr[:, :, 2] * (1.0 - red_ref * 0.68), 0, 255)
    canvas = Image.fromarray(arr.astype(np.uint8), "RGBA")

    out = os.path.join(OUT_DIR, "paper_mound_monument.png")
    canvas.save(out)
    print("Saved:", out)


# ---------------------------------------------------------------------------
# 12. Visual Audit Contact Sheets (Cutouts on Checkerboard + Diegetic Props)
# ---------------------------------------------------------------------------
def build_checkerboard(w, h, tile=24):
    yy, xx = np.mgrid[0:h, 0:w]
    chk = ((xx // tile) + (yy // tile)) % 2
    col = np.where(chk[:, :, None] == 0, [36, 38, 44], [62, 66, 76]).astype(np.uint8)
    return Image.fromarray(col, "RGB")


def build_audit_sheets():
    # Sheet A: All 7 alpha-matted cutouts on dark/medium checkerboard (verifies 0% green halo!)
    cutouts = [
        "opt_monument_hero_alpha.png",
        "flash_pit_cutout_alpha.png",
        "soros_pit_cutout_alpha.png",
        "opt_king_card_alpha.png",
        "flash_ace_card_alpha.png",
        "soros_joker_card_alpha.png",
        "sunday_queen_card_alpha.png",
    ]
    cw, ch = 2200, 1100
    sheet_a = build_checkerboard(cw, ch, tile=28)
    da = ImageDraw.Draw(sheet_a)
    cols = 4
    cell_w, cell_h = 520, 500
    f_lbl = load_font("mono", 22)
    for idx, fn in enumerate(cutouts):
        p = os.path.join(OUT_DIR, fn)
        if not os.path.exists(p):
            continue
        im = Image.open(p).convert("RGBA")
        r = idx // cols
        c = idx % cols
        x0 = 30 + c * 540
        y0 = 20 + r * 540
        scale = min((cell_w - 20) / im.width, (cell_h - 55) / im.height)
        nw, nh = int(im.width * scale), int(im.height * scale)
        im_r = im.resize((nw, nh), Image.LANCZOS)
        sheet_a.paste(im_r, (x0 + (cell_w - nw) // 2, y0 + 45 + (cell_h - 55 - nh) // 2), im_r)
        da.rectangle([x0, y0, x0 + cell_w, y0 + 38], fill=(15, 16, 22))
        da.text((x0 + 10, y0 + 8), fn, fill=(130, 255, 150), font=f_lbl)
    out_a = os.path.join(PREV_DIR, "audit_clean_cutouts.jpg")
    sheet_a.save(out_a, quality=92)
    print("Saved audit sheet A:", out_a)

    # Sheet B: All generated diegetic noir & Optimum data props
    props = [
        "board_bg_4k.png",
        "polaroid_opt_suspect1.png",
        "polaroid_opt_110ms.png",
        "polaroid_flash_rlnc.png",
        "polaroid_soros_joker.png",
        "polaroid_sunday_trial.png",
        "note_110ms.png",
        "note_9986.png",
        "note_trial.png",
        "crime_tape_strip.png",
        "crimson_core_orb.png",
        "portal_ring_crimson.png",
        "blood_splatter_burst.png",
        "crt_bezel_frame.png",
        "title_optimum_drip.png",
        "paper_mound_monument.png",
    ]
    pw, ph = 2400, 1600
    sheet_b = Image.new("RGB", (pw, ph), (22, 22, 28))
    db = ImageDraw.Draw(sheet_b)
    for idx, fn in enumerate(props):
        p = os.path.join(OUT_DIR, fn)
        if not os.path.exists(p):
            continue
        im = Image.open(p).convert("RGBA")
        r = idx // 4
        c = idx % 4
        x0 = 20 + c * 595
        y0 = 15 + r * 395
        cell_w2, cell_h2 = 575, 380
        scale = min((cell_w2 - 16) / im.width, (cell_h2 - 44) / im.height)
        nw, nh = max(1, int(im.width * scale)), max(1, int(im.height * scale))
        im_r = im.resize((nw, nh), Image.LANCZOS)
        sheet_b.paste(im_r, (x0 + (cell_w2 - nw) // 2, y0 + 38 + (cell_h2 - 44 - nh) // 2), im_r)
        db.rectangle([x0, y0, x0 + cell_w2, y0 + 34], fill=(35, 35, 46))
        db.text((x0 + 8, y0 + 6), fn, fill=(255, 220, 120), font=f_lbl)
    out_b = os.path.join(PREV_DIR, "audit_diegetic_props.jpg")
    sheet_b.save(out_b, quality=92)
    print("Saved audit sheet B:", out_b)


if __name__ == "__main__":
    # 1. Surgical alpha mattes
    chroma_key_surgical(os.path.join(RAW_DIR, "opt_monument_hero.jpg"),
                        os.path.join(OUT_DIR, "opt_monument_hero_alpha.png"),
                        is_card=False, preserve_lime_interior=True)
    chroma_key_surgical(os.path.join(RAW_DIR, "flash_pit_cutout.jpg"),
                        os.path.join(OUT_DIR, "flash_pit_cutout_alpha.png"), is_card=False)
    chroma_key_surgical(os.path.join(RAW_DIR, "soros_pit_cutout.jpg"),
                        os.path.join(OUT_DIR, "soros_pit_cutout_alpha.png"), is_card=False)
    for card_name in ["opt_king_card", "flash_ace_card", "soros_joker_card", "sunday_queen_card"]:
        chroma_key_surgical(os.path.join(RAW_DIR, card_name + ".jpg"),
                            os.path.join(OUT_DIR, card_name + "_alpha.png"), is_card=True)

    # 2. Evidence board base
    build_board_bg_4k()

    # 3. 5 Weathered Noir Polaroids (with real Optimum metrics)
    build_polaroid(os.path.join(RAW_DIR, "opt_polaroid_suspect.jpg"),
                   "polaroid_opt_suspect1.png", "SUSPECT #1", "99.86% FIRST", True)
    build_polaroid(os.path.join(OUT_DIR, "opt_monument_hero_alpha.png"),
                   "polaroid_opt_110ms.png", "OPTIMUM", "-110ms LEAD", True,
                   crop_box_frac=(0.05, 0.0, 0.95, 0.60), monochrome_grade=True)
    build_polaroid(os.path.join(RAW_DIR, "flash_armchair_cold.jpg"),
                   "polaroid_flash_rlnc.png", "FLASH // #02", "RLNC MESH", False,
                   crop_box_frac=(0.24, 0.06, 0.76, 0.94))
    build_polaroid(os.path.join(OUT_DIR, "soros_pit_cutout_alpha.png"),
                   "polaroid_soros_joker.png", "SOROS // JOKER", "ZERO DELAY", True,
                   crop_box_frac=(0.05, 0.0, 0.95, 0.68), monochrome_grade=True)
    build_polaroid(os.path.join(RAW_DIR, "sunday_crt_left.jpg"),
                   "polaroid_sunday_trial.png", "SUNDAY // #04", "$1 / 24H TRIAL", True,
                   crop_box_frac=(0.12, 0.04, 0.82, 0.96), monochrome_grade=False)

    # 4. 6 Forensic Notes with Optimum real data
    build_evidence_note("note_110ms.png", "-110ms FASTER", "WHO OWNS THE EDGE?", "cream")
    build_evidence_note("note_9986.png", "99.86% FIRST", "VERIFIED PROPAGATION", "dark")
    build_evidence_note("note_rpc.png", "NO SLOW RPC", "RLNC MESH ACTIVE", "cream")
    build_evidence_note("note_trial.png", "$1 / 24H TRIAL", "getoptimum.xyz/pricing", "crimson")
    build_evidence_note("note_speed.png", "SPEED IS MONEY", "OPTIMUM SIGNAL", "dark")
    build_evidence_note("note_rlnc.png", "CASE #01: OPT", "SUB-MS EXECUTION", "cream")

    # 5. Crime tape, Crimson Core, Portal, Splatter, CRT Bezel, Dripping Title, Paper Mound
    build_crime_tape()
    build_crimson_core_orb()
    build_portal_and_splatter()
    build_crt_bezel()
    build_title_optimum_drip()
    build_paper_mound_monument()

    # 6. Build visual audit sheets
    build_audit_sheets()
    print("ALL MATTES & NOIR PROPS COMPLETE.")
