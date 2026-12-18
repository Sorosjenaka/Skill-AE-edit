import os
import glob
import math
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter

BRAIN = r"C:\Users\Refalia\.gemini\antigravity\brain\a26bbedd-66df-4043-ac9b-0bb631529cf0"
CLEAN = r"c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio\kinetic_v2\clean"
ASSETS_OLD = r"c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio\assets_clean"
os.makedirs(CLEAN, exist_ok=True)


def latest(pattern):
    matches = sorted(glob.glob(os.path.join(BRAIN, pattern)), key=os.path.getmtime, reverse=True)
    return matches[0] if matches else None


def matte_solid_bg(src_path, out_path, mode="magenta", keep_inner_holes=False, pad=20):
    """Surgical solid-color matting with closed-pocket removal + RGB edge decontamination."""
    bgr = cv2.imread(src_path, cv2.IMREAD_COLOR)
    if bgr is None:
        raise RuntimeError(f"Failed to read {src_path}")
    b, g, r = cv2.split(bgr.astype(np.float32))

    if mode == "magenta":
        # Pure magenta: R high, B high, G low
        chroma_score = np.minimum(r, b) - g
        bg_mask = (chroma_score > 75) & (r > 150) & (b > 150) & (g < 140)
        soft_edge = np.clip((chroma_score - 35) / 65.0, 0.0, 1.0)
    elif mode == "green":
        # Pure green: G high, R low, B low
        chroma_score = g - np.maximum(r, b)
        bg_mask = (chroma_score > 60) & (g > 140) & (r < 140) & (b < 140)
        soft_edge = np.clip((chroma_score - 25) / 55.0, 0.0, 1.0)
    else:
        raise ValueError(mode)

    # Also remove enclosed background pockets (essential for arms/handles/magnifying lens!)
    if keep_inner_holes:
        # Remove ALL chroma-matched pixels (including inside hollow magnifying glass ring or suitcase handle)
        alpha = (1.0 - soft_edge) * 255.0
    else:
        # Remove border-connected + large enclosed chroma pockets (>= 40px)
        num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(bg_mask.astype(np.uint8), connectivity=8)
        remove = np.zeros_like(bg_mask, dtype=bool)
        h, w = bg_mask.shape
        border_labels = set(labels[0, :]) | set(labels[h - 1, :]) | set(labels[:, 0]) | set(labels[:, w - 1])
        for lbl in range(1, num_labels):
            area = stats[lbl, cv2.CC_STAT_AREA]
            if lbl in border_labels or area >= 35:
                remove |= (labels == lbl)
        # Smooth alpha transition only near removed regions
        dist_removed = cv2.dilate(remove.astype(np.uint8), np.ones((5, 5), np.uint8), iterations=1).astype(bool)
        alpha = np.where(remove, 0.0, np.where(dist_removed, (1.0 - soft_edge) * 255.0, 255.0))

    # Clean tiny specs & crisp anti-aliased edge
    alpha_u8 = np.clip(alpha, 0, 255).astype(np.uint8)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    alpha_u8 = cv2.morphologyEx(alpha_u8, cv2.MORPH_OPEN, kernel)
    alpha_u8 = cv2.GaussianBlur(alpha_u8, (3, 3), 0.65)
    alpha_u8 = np.where(alpha_u8 < 22, 0, np.where(alpha_u8 > 235, 255, alpha_u8)).astype(np.uint8)

    # RGB spill decontamination along semi-transparent fringes
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB).astype(np.float32)
    fringe = (alpha_u8 > 0) & (alpha_u8 < 252)
    if mode == "magenta":
        # Clamp excess magenta spill on dark outlines
        spill = np.maximum(0.0, np.minimum(rgb[:, :, 0], rgb[:, :, 2]) - rgb[:, :, 1])
        rgb[:, :, 0] = np.where(fringe, np.maximum(0, rgb[:, :, 0] - spill * 0.85), rgb[:, :, 0])
        rgb[:, :, 2] = np.where(fringe, np.maximum(0, rgb[:, :, 2] - spill * 0.85), rgb[:, :, 2])
    elif mode == "green":
        spill = np.maximum(0.0, rgb[:, :, 1] - np.maximum(rgb[:, :, 0], rgb[:, :, 2]))
        rgb[:, :, 1] = np.where(fringe, np.maximum(0, rgb[:, :, 1] - spill * 0.90), rgb[:, :, 1])

    rgba = np.dstack([np.clip(rgb, 0, 255).astype(np.uint8), alpha_u8])
    img = Image.fromarray(rgba, "RGBA")

    # Tight autocrop with clean padding
    bbox = img.getbbox()
    if bbox:
        x0 = max(0, bbox[0] - pad)
        y0 = max(0, bbox[1] - pad)
        x1 = min(img.width, bbox[2] + pad)
        y1 = min(img.height, bbox[3] + pad)
        img = img.crop((x0, y0, x1, y1))
    img.save(out_path)
    print(f"MATTED {os.path.basename(out_path)}: {img.size}")
    return out_path


def load_font(name, size):
    paths = [
        os.path.join(r"C:\Windows\Fonts", name),
        os.path.join(os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\Windows\Fonts"), name),
    ]
    for p in paths:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def build_hello_sticker():
    W, H = 960, 580
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # Soft subtle sticker shadow border
    d.rounded_rectangle([14, 14, W - 14, H - 14], radius=34, fill=(198, 22, 22, 255))
    # Crisp white inner body
    d.rounded_rectangle([32, 168, W - 32, H - 44], radius=16, fill=(247, 246, 244, 255))
    # Top header text ("MY NAME IS" static; "HELLO" will scramble live in AE!)
    f_sub = load_font("Poppins-Bold.ttf", 38)
    txt = "MY NAME IS"
    tw = d.textlength(txt, font=f_sub)
    d.text(((W - tw) / 2, 114), txt, font=f_sub, fill=(252, 252, 252, 255))
    # Subtle bottom red rim highlight
    d.rounded_rectangle([14, 14, W - 14, H - 14], radius=34, outline=(150, 12, 12, 255), width=5)
    out = os.path.join(CLEAN, "hello_sticker_plate.png")
    img.save(out)
    print("BUILT hello_sticker_plate.png")


def build_magnifying_glass_with_gloss(src_path):
    raw_alpha = os.path.join(CLEAN, "chrome_magnifying_glass_alpha.png")
    matte_solid_bg(src_path, raw_alpha, mode="green", keep_inner_holes=True, pad=24)
    # Add ultra-subtle semi-transparent optical glass specular highlight arc inside lens hole
    im = Image.open(raw_alpha).convert("RGBA")
    W, H = im.size
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    # Find upper circle center roughly (lens sits in upper ~56% of cropped height)
    cx = W // 2
    cy = int(W * 0.495)
    rad = int(W * 0.415)
    # Very faint cool-white glass tint + curved specular streak
    d.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=(235, 245, 255, 24))
    d.arc([cx - int(rad * 0.84), cy - int(rad * 0.84), cx + int(rad * 0.84), cy + int(rad * 0.84)],
          start=205, end=255, fill=(255, 255, 255, 130), width=14)
    d.arc([cx - int(rad * 0.88), cy - int(rad * 0.88), cx + int(rad * 0.88), cy + int(rad * 0.88)],
          start=35, end=65, fill=(255, 255, 255, 60), width=8)
    overlay = overlay.filter(ImageFilter.GaussianBlur(2.0))
    # Composite overlay behind the solid chrome rim
    out_im = Image.alpha_composite(overlay, im)
    out_im.save(raw_alpha)
    print("ENHANCED chrome_magnifying_glass_alpha.png with optical gloss")


def build_twitter_ui(cycle=1, avatar_path=None):
    W, H = 1480, 1280
    img = Image.new("RGBA", (W, H), (242, 243, 245, 255))
    d = ImageDraw.Draw(img)

    f_nav = load_font("segoeuib.ttf", 34)
    f_nav_reg = load_font("segoeui.ttf", 32)
    f_head = load_font("segoeuib.ttf", 36)
    f_ph = load_font("segoeui.ttf", 34)
    f_name = load_font("segoeuib.ttf", 33)
    f_handle = load_font("segoeui.ttf", 30)
    f_meta = load_font("segoeui.ttf", 26)

    # Sidebar divider & main feed panel
    side_x = 410
    d.line([(side_x, 0), (side_x, H)], fill=(214, 218, 224, 255), width=3)

    # Left sidebar nav items
    nav_items = [
        ("Home", True),
        ("Explore", False),
        ("Notifications", False),
        ("Messages", False),
        ("Bookmarks", False),
        ("Lists", False),
    ]
    y = 145
    for label, active in nav_items:
        col = (29, 155, 240, 255) if active else (36, 40, 48, 255)
        # Clean icon badge
        d.rounded_rectangle([85, y + 6, 118, y + 38], radius=8, outline=col, width=4)
        d.text((146, y), label, font=f_nav if active else f_nav_reg, fill=col)
        y += 84

    # Blue Post pill button on sidebar
    d.rounded_rectangle([76, 680, 340, 756], radius=38, fill=(29, 155, 240, 255))
    d.text((168, 696), "Post", font=f_nav, fill=(255, 255, 255, 255))

    # Top "Home" header
    d.text((side_x + 42, 72), "Home", font=f_head, fill=(20, 23, 28, 255))
    d.line([(side_x, 142), (W, 142)], fill=(214, 218, 224, 255), width=3)

    # Composer box ("What's happening?")
    d.ellipse([side_x + 40, 178, side_x + 124, 262], fill=(24, 27, 34, 255))
    # Tiny official peanut icon in composer avatar
    peanut_p = os.path.join(ASSETS_OLD, "official_optimum_peanut_white.png")
    if os.path.exists(peanut_p):
        pn = Image.open(peanut_p).convert("RGBA")
        pn.thumbnail((56, 56), Image.LANCZOS)
        img.alpha_composite(pn, (side_x + 82 - pn.width // 2, 220 - pn.height // 2))
    d.text((side_x + 150, 196), "What's happening?", font=f_ph, fill=(138, 146, 156, 255))

    # 4 mini composer icons (media, gif, poll, emoji)
    ix = side_x + 152
    for _ in range(4):
        d.rounded_rectangle([ix, 268, ix + 34, 300], radius=7, outline=(29, 155, 240, 255), width=3)
        ix += 54
    d.line([(side_x, 344), (W, 344)], fill=(210, 214, 220, 255), width=14)

    # Main Featured Tweet Card (body text intentionally left clean for LIVE AE typing!)
    ty = 392
    av_cx, av_cy, av_r = side_x + 82, ty + 44, 44
    d.ellipse([av_cx - av_r, av_cy - av_r, av_cx + av_r, av_cy + av_r], fill=(20, 24, 30, 255))
    if avatar_path and os.path.exists(avatar_path):
        av = Image.open(avatar_path).convert("RGBA")
        av.thumbnail((av_r * 2, av_r * 2), Image.LANCZOS)
        mask = Image.new("L", (av_r * 2, av_r * 2), 0)
        ImageDraw.Draw(mask).ellipse([0, 0, av_r * 2, av_r * 2], fill=255)
        canvas_av = Image.new("RGBA", (av_r * 2, av_r * 2), (24, 28, 36, 255))
        canvas_av.alpha_composite(av, ((av_r * 2 - av.width) // 2, (av_r * 2 - av.height) // 2))
        img.paste(canvas_av, (av_cx - av_r, av_cy - av_r), mask)
    elif os.path.exists(peanut_p):
        pn = Image.open(peanut_p).convert("RGBA")
        pn.thumbnail((60, 60), Image.LANCZOS)
        img.alpha_composite(pn, (av_cx - pn.width // 2, av_cy - pn.height // 2))

    if cycle == 1:
        disp, hdl, stats = "Optimum", "@get_optimum · 1m", [("110", "ms"), ("99.8%", ""), ("4.2K", ""), ("", "")]
    else:
        disp, hdl, stats = "Optimum Signal", "@get_optimum · now", [("24H", ""), ("99.86%", ""), ("8.9K", ""), ("", "")]

    d.text((side_x + 150, ty + 4), disp, font=f_name, fill=(18, 20, 24, 255))
    nw = d.textlength(disp, font=f_name)
    # Verified check badge
    vx = int(side_x + 158 + nw)
    d.ellipse([vx, ty + 12, vx + 26, ty + 38], fill=(29, 155, 240, 255))
    d.line([(vx + 7, ty + 25), (vx + 11, ty + 30), (vx + 19, ty + 19)], fill=(255, 255, 255, 255), width=3)
    d.text((vx + 36, ty + 7), hdl, font=f_handle, fill=(112, 120, 130, 255))

    # Engagement row beneath live typing zone (y = ty + 145)
    ey = ty + 148
    ex = side_x + 152
    for val, suf in stats:
        d.ellipse([ex, ey + 4, ex + 24, ey + 28], outline=(112, 120, 130, 255), width=3)
        if val:
            d.text((ex + 34, ey), val + suf, font=f_meta, fill=(112, 120, 130, 255))
        ex += 210

    d.line([(side_x, ey + 64), (W, ey + 64)], fill=(214, 218, 224, 255), width=3)

    # Subtle second muted feed divider below
    d.line([(side_x, ey + 260), (W, ey + 260)], fill=(224, 228, 232, 255), width=2)

    out = os.path.join(CLEAN, f"twitter_ui_base_c{cycle}.png")
    img.save(out)
    print(f"BUILT {os.path.basename(out)}")


def build_newspaper_pages():
    # Masthead plate (folds away in 3D!)
    MW, MH = 1600, 340
    mh = Image.new("RGBA", (MW, MH), (235, 232, 225, 255))
    md = ImageDraw.Draw(mh)
    f_mast = load_font("timesbd.ttf", 190)
    f_sub = load_font("times.ttf", 34)
    md.line([(40, 28), (MW - 40, 28)], fill=(28, 26, 24, 255), width=8)
    md.line([(40, 44), (MW - 40, 44)], fill=(28, 26, 24, 255), width=3)
    txt = "THE DAILY"
    tw = md.textlength(txt, font=f_mast)
    md.text(((MW - tw) / 2, 54), txt, font=f_mast, fill=(18, 18, 18, 255))
    md.line([(40, 272), (MW - 40, 272)], fill=(28, 26, 24, 255), width=4)
    md.text((60, 286), "VOL. CCXXVI  ·  OPTIMUM DISPATCH", font=f_sub, fill=(48, 45, 42, 255))
    md.text((MW - 420, 286), "SPEED IS MONEY", font=f_sub, fill=(48, 45, 42, 255))
    mh.save(os.path.join(CLEAN, "newspaper_masthead.png"))
    print("BUILT newspaper_masthead.png")

    configs = [
        (
            1,
            latest("news_gothic_server_*.jpg"),
            "Making slow chains look",
            [
                "Legacy RPC endpoints continue to bleed milliseconds across global validator hops while traders lose fills on volatile pairs. Benchmarks confirm old routing falls behind.",
                "Network-coded RLNC propagation slashes end-to-end delivery latency by -110ms across major venues, arriving first on 99.86% of tracked market updates worldwide.",
                "Institutional desks and high-frequency wallets now bypass crowded public relays altogether, locking direct signal streams before retail feeds even refresh."
            ]
        ),
        (
            2,
            latest("news_city_lightning_*.jpg"),
            "$1 / 24H. Zero lag.",
            [
                "Optimum Signal opens full institutional-grade RLNC data routing for a single $1 24-hour trial, letting independent traders benchmark raw speed immediately.",
                "Real-time Binance, Coinbase, and Bybit feeds arrive -110ms ahead of baseline relays with 99.86% first-arrival reliability and zero rate-limit throttling.",
                "Plug in one API key at getoptimum.xyz to experience sub-millisecond market clarity. When order books move in ticks, speed is literally money."
            ]
        ),
    ]

    f_hl = load_font("georgiab.ttf", 88)
    f_body = load_font("times.ttf", 29)

    for idx, photo_path, headline, cols in configs:
        W, H = 1800, 1400
        page = Image.new("RGBA", (W, H), (235, 232, 226, 255))
        # Subtle newsprint paper grain
        rng = np.random.default_rng(100 + idx)
        noise = rng.integers(-7, 8, (H, W, 1), dtype=np.int16)
        arr = np.array(page, dtype=np.int16)
        arr[:, :, :3] = np.clip(arr[:, :, :3] + noise, 0, 255)
        page = Image.fromarray(arr.astype(np.uint8), "RGBA")
        d = ImageDraw.Draw(page)

        # Top dramatic editorial photo (0..690)
        if photo_path and os.path.exists(photo_path):
            ph = Image.open(photo_path).convert("RGB")
            scale = max(W / ph.width, 690 / ph.height)
            ph = ph.resize((int(ph.width * scale), int(ph.height * scale)), Image.LANCZOS)
            cx = (ph.width - W) // 2
            cy = (ph.height - 690) // 2
            ph = ph.crop((cx, cy, cx + W, cy + 690))
            page.paste(ph, (0, 0))

        # Strong newspaper rule
        d.rectangle([0, 690, W, 706], fill=(22, 22, 22, 255))

        # Giant bold serif headline centered strictly inside 1080px safe reading core
        tw = d.textlength(headline, font=f_hl)
        hx = (W - tw) / 2
        d.text((hx, 748), headline, font=f_hl, fill=(14, 14, 14, 255))

        d.line([(260, 868), (W - 260, 868)], fill=(48, 46, 44, 255), width=3)

        # 3 crisp newsprint body columns packed inside center 1280px editorial zone
        col_w = 385
        gap = 55
        start_x = (W - (3 * col_w + 2 * gap)) // 2
        for c_i, text in enumerate(cols):
            cx0 = start_x + c_i * (col_w + gap)
            words = text.split()
            lines = []
            cur = ""
            for w in words:
                test = (cur + " " + w).strip()
                if d.textlength(test, font=f_body) <= col_w:
                    cur = test
                else:
                    lines.append(cur)
                    cur = w
            if cur:
                lines.append(cur)
            cy0 = 918
            for ln in lines[:10]:
                d.text((cx0, cy0), ln, font=f_body, fill=(36, 35, 34, 255))
                cy0 += 42
            if c_i < 2:
                d.line([(cx0 + col_w + gap // 2, 912), (cx0 + col_w + gap // 2, H - 55)], fill=(140, 136, 130, 255), width=2)

        out = os.path.join(CLEAN, f"newspaper_page_c{idx}.png")
        page.save(out)
        print(f"BUILT {os.path.basename(out)}")


def build_caution_tapes_and_arrow():
    f_tape = load_font("impact.ttf", 72)
    tapes = [
        ("caution_tape_c1.png", "OPTIMUM   //   -110MS LEAD   //   RLNC ENGINE   //   "),
        ("caution_tape_c2.png", "GETOPTIMUM.XYZ   //   $1 24H TRIAL   //   SPEED IS MONEY   //   "),
    ]
    for fname, phrase in tapes:
        W, H = 3800, 128
        img = Image.new("RGBA", (W, H), (244, 194, 16, 255))
        d = ImageDraw.Draw(img)
        # Top & bottom thin hazard black borders
        d.rectangle([0, 0, W, 11], fill=(16, 16, 16, 255))
        d.rectangle([0, H - 11, W, H], fill=(16, 16, 16, 255))
        # Subtle crumpled tape shading bands
        for x in range(0, W, 240):
            d.polygon([(x, 11), (x + 90, 11), (x + 35, H - 11), (x - 55, H - 11)], fill=(255, 220, 75, 45))
        # Repeating text across full width
        pw = d.textlength(phrase, font=f_tape)
        x = 20
        while x < W:
            d.text((x, 22), phrase, font=f_tape, fill=(14, 14, 14, 255))
            x += pw
        img.save(os.path.join(CLEAN, fname))
        print(f"BUILT {fname}")

    # Crisp Yellow Arrow Disc
    S = 900
    disc = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    dd = ImageDraw.Draw(disc)
    dd.ellipse([30, 30, S - 30, S - 30], fill=(238, 184, 12, 255))
    # Bold right-pointing white arrow
    cx, cy = S // 2, S // 2
    dd.rectangle([cx - 230, cy - 58, cx + 100, cy + 58], fill=(255, 255, 255, 255))
    dd.polygon([
        (cx + 45, cy - 195),
        (cx + 255, cy),
        (cx + 45, cy + 195),
        (cx - 25, cy + 125),
        (cx + 110, cy),
        (cx - 25, cy - 125),
    ], fill=(255, 255, 255, 255))
    disc.save(os.path.join(CLEAN, "yellow_arrow_disc.png"))
    print("BUILT yellow_arrow_disc.png")


def build_brush_words():
    # Golden-amber outlined cursive brush script ("average" in Cycle 1, "instant" in Cycle 2)
    f_script = load_font("BRUSHSCI.TTF", 230)
    words = [("brush_average.png", "average"), ("brush_instant.png", "instant")]
    for fname, word in words:
        W, H = 1080, 340
        img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        tw = d.textlength(word, font=f_script)
        x = (W - tw) / 2
        y = 42
        # Thick black ink outline (matching @kuzix7 Beat 4!)
        for ox in range(-10, 11, 2):
            for oy in range(-10, 11, 2):
                if ox * ox + oy * oy <= 105:
                    d.text((x + ox, y + oy), word, font=f_script, fill=(14, 14, 14, 255))
        # Warm golden-amber fill
        d.text((x, y), word, font=f_script, fill=(232, 152, 24, 255))
        img.save(os.path.join(CLEAN, fname))
        print(f"BUILT {fname}")


def build_10_doodle_emojis():
    """Build 10 individual hand-inked pop-doodle circles matching @kuzix7 Beat 5 (3-4-3 grid)."""
    specs = [
        # (filename, bg_rgb, expr_type)
        ("doodle_01.png", (218, 92, 92), "squiggly"),
        ("doodle_02.png", (222, 214, 72), "grin_teeth"),
        ("doodle_03.png", (152, 98, 212), "smug_wink"),
        ("doodle_04.png", (202, 214, 62), "happy_smile"),
        ("doodle_05.png", (216, 224, 68), "laugh_xd"),
        ("doodle_06.png", (104, 178, 98), "dizzy_meh"),
        ("doodle_07.png", (108, 134, 206), "shock_sweat"),
        ("doodle_08.png", (212, 218, 78), "wow_star"),
        ("doodle_09.png", (218, 108, 52), "angry_fast"),
        ("doodle_10.png", (196, 216, 48), "tongue_out"),
    ]
    S = 360
    ink = (18, 18, 18, 255)
    for fname, rgb, expr in specs:
        im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        # Slightly imperfect hand-drawn outer circle
        d.ellipse([28, 30, S - 28, S - 26], fill=(*rgb, 255), outline=ink, width=13)
        # Inner subtle top highlight crescent
        d.arc([54, 54, S - 54, S - 54], start=210, end=275, fill=(255, 255, 255, 95), width=8)

        cx, cy = S // 2, S // 2
        if expr == "squiggly":
            d.ellipse([112, 128, 138, 154], fill=ink)
            d.ellipse([222, 128, 248, 154], fill=ink)
            pts = [(105, 225), (132, 204), (156, 232), (180, 202), (206, 232), (232, 204), (255, 225)]
            d.line(pts, fill=ink, width=11, joint="curve")
        elif expr == "grin_teeth":
            d.ellipse([114, 118, 140, 148], fill=ink)
            d.ellipse([220, 118, 246, 148], fill=ink)
            d.rounded_rectangle([96, 184, 264, 252], radius=24, fill=(252, 252, 252, 255), outline=ink, width=10)
            for tx in [136, 180, 224]:
                d.line([(tx, 186), (tx, 250)], fill=ink, width=7)
            d.line([(98, 218), (262, 218)], fill=ink, width=7)
        elif expr == "smug_wink":
            d.ellipse([112, 128, 138, 154], fill=ink)
            d.line([(212, 140), (252, 134)], fill=ink, width=11)
            d.arc([108, 165, 252, 255], start=10, end=170, fill=ink, width=11)
        elif expr == "happy_smile":
            d.ellipse([118, 122, 142, 158], fill=ink)
            d.ellipse([218, 122, 242, 158], fill=ink)
            d.arc([95, 145, 265, 265], start=15, end=165, fill=ink, width=12)
        elif expr == "laugh_xd":
            d.line([(104, 120), (144, 140), (104, 160)], fill=ink, width=11)
            d.line([(256, 120), (216, 140), (256, 160)], fill=ink, width=11)
            d.pieslice([104, 156, 256, 272], start=0, end=180, fill=(255, 255, 255, 255), outline=ink, width=10)
            d.pieslice([134, 206, 226, 270], start=0, end=180, fill=(232, 92, 92, 255), outline=ink, width=7)
        elif expr == "dizzy_meh":
            d.ellipse([114, 134, 140, 160], fill=ink)
            d.ellipse([216, 122, 244, 150], fill=ink)
            d.line([(114, 224), (242, 204)], fill=ink, width=11)
            d.rounded_rectangle([146, 216, 184, 252], radius=12, fill=(255, 255, 255, 255), outline=ink, width=8)
        elif expr == "shock_sweat":
            d.ellipse([112, 128, 140, 156], fill=ink)
            d.ellipse([220, 128, 248, 156], fill=ink)
            d.arc([120, 204, 240, 272], start=195, end=345, fill=ink, width=11)
        elif expr == "wow_star":
            d.line([(106, 124), (146, 142), (106, 158)], fill=ink, width=10)
            d.line([(254, 124), (214, 142), (254, 158)], fill=ink, width=10)
            d.ellipse([156, 198, 204, 254], fill=(224, 78, 78, 255), outline=ink, width=10)
        elif expr == "angry_fast":
            d.line([(102, 114), (150, 134)], fill=ink, width=11)
            d.line([(258, 114), (210, 134)], fill=ink, width=11)
            d.ellipse([118, 138, 142, 162], fill=ink)
            d.ellipse([218, 138, 242, 162], fill=ink)
            d.arc([126, 208, 234, 268], start=195, end=345, fill=ink, width=11)
        elif expr == "tongue_out":
            d.ellipse([116, 128, 142, 154], fill=ink)
            d.ellipse([218, 128, 244, 154], fill=ink)
            d.line([(106, 212), (254, 212)], fill=ink, width=11)
            d.rounded_rectangle([196, 212, 238, 264], radius=18, fill=(238, 110, 132, 255), outline=ink, width=9)

        im.save(os.path.join(CLEAN, fname))
    print("BUILT 10 pop-doodle emojis (doodle_01..10.png)")


def build_cycle2_squad_badges():
    """Build 4 Cycle 2 Optimum metric/brand doodle badges + circular avatar badges for Grid 2."""
    S = 360
    ink = (18, 18, 18, 255)
    f_big = load_font("impact.ttf", 88)
    f_med = load_font("impact.ttf", 72)

    badges = [
        ("badge_110ms.png", (184, 242, 62), "-110ms", f_med),
        ("badge_1usd.png", (246, 194, 24), "$1", load_font("impact.ttf", 142)),
        ("badge_rlnc.png", (128, 224, 246), "RLNC", f_big),
        ("badge_first.png", (242, 108, 92), "99.8%", f_med),
    ]
    for fname, rgb, txt, fnt in badges:
        im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        d.ellipse([26, 26, S - 26, S - 26], fill=(*rgb, 255), outline=ink, width=13)
        bbox = d.textbbox((0, 0), txt, font=fnt)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        d.text(((S - tw) / 2, (S - th) / 2 - bbox[1]), txt, font=fnt, fill=ink)
        im.save(os.path.join(CLEAN, fname))

    # Official Peanut Circle Badge (ZERO infinity!)
    peanut_p = os.path.join(ASSETS_OLD, "official_optimum_peanut_white.png")
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.ellipse([26, 26, S - 26, S - 26], fill=(22, 24, 30, 255), outline=ink, width=13)
    if os.path.exists(peanut_p):
        pn = Image.open(peanut_p).convert("RGBA")
        pn.thumbnail((220, 160), Image.LANCZOS)
        im.alpha_composite(pn, ((S - pn.width) // 2, (S - pn.height) // 2))
    im.save(os.path.join(CLEAN, "badge_optimum_peanut.png"))
    print("BUILT 5 Cycle-2 Optimum metric/brand badges")


def add_diecut_sticker_border(src_rgba_path, out_path, border_px=12, pad=22):
    """Wrap any clean RGBA character in a crisp pop-editorial matte-white die-cut magazine sticker rim."""
    im = Image.open(src_rgba_path).convert("RGBA")
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    # Normalize height to ~960px for crisp consistent border thickness across all 5 characters
    scale = 960.0 / max(im.width, im.height)
    im = im.resize((int(im.width * scale), int(im.height * scale)), Image.LANCZOS)
    canvas = Image.new("RGBA", (im.width + pad * 2, im.height + pad * 2), (0, 0, 0, 0))
    canvas.paste(im, (pad, pad), im)

    arr = np.array(canvas)
    alpha = arr[:, :, 3]
    k = border_px * 2 + 1
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k))
    dilated = cv2.dilate((alpha > 30).astype(np.uint8) * 255, kernel, iterations=1)
    dilated = cv2.GaussianBlur(dilated, (3, 3), 0.7)

    # Crisp matte-white sticker backing + ultra-thin dark ink outer hairline
    k_out = (border_px + 2) * 2 + 1
    kernel_out = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k_out, k_out))
    outer = cv2.dilate((alpha > 30).astype(np.uint8) * 255, kernel_out, iterations=1)
    outer = cv2.GaussianBlur(outer, (3, 3), 0.6)

    out_arr = np.zeros_like(arr)
    # Thin charcoal edge behind white sticker
    out_arr[:, :, 0] = 28
    out_arr[:, :, 1] = 28
    out_arr[:, :, 2] = 32
    out_arr[:, :, 3] = outer
    out_im = Image.fromarray(out_arr, "RGBA")

    white_arr = np.zeros_like(arr)
    white_arr[:, :, 0] = 250
    white_arr[:, :, 1] = 250
    white_arr[:, :, 2] = 248
    white_arr[:, :, 3] = dilated
    white_im = Image.fromarray(white_arr, "RGBA")

    res = Image.alpha_composite(out_im, white_im)
    res = Image.alpha_composite(res, canvas)
    res.save(out_path)
    print(f"STICKERIZED {os.path.basename(out_path)}: {res.size}")
    return out_path


def main():
    SQUAD = r"c:\Users\Refalia\Downloads\Video Motion\03_ASET_OPTIMUM_SQUAD_LAMBO_KARDUS"
    # 1. Fresh Pop-Editorial Fashion Squad Assets (0% boring old outfits, 100% canonical faces & exact peanut goggles!)
    fresh_squad = [
        (os.path.join(SQUAD, r"02_Optimum_Mascot_Solo\v4_p1_opt.png"), "opt_sticker_peek_alpha.png"),
        (os.path.join(SQUAD, r"02_Optimum_Mascot_Solo\v4_p2_opt.png"), "opt_hype_leap_alpha.png"),
        (os.path.join(SQUAD, r"03_Optimum_Squad_Full_Lineup\Sunday\sunday_popbrutalist_skate_leap.png"), "sunday_hyped_trader_alpha.png"),
        (os.path.join(SQUAD, r"03_Optimum_Squad_Full_Lineup\Flash\flash_cyber_streetwear_lightning.png"), "flash_streetwear_alpha.png"),
        (os.path.join(SQUAD, r"03_Optimum_Squad_Full_Lineup\Soros\p3_soros_comic.png"), "soros_pop_action_alpha.png"),
    ]
    for src, outname in fresh_squad:
        add_diecut_sticker_border(src, os.path.join(CLEAN, outname), border_px=13, pad=24)

    # 2. Matte 3D Props (Suitcases + Hollow Chrome Magnifying Glass)
    prop_jobs = [
        ("red_suitcase_shades_*.jpg", "red_suitcase_shades_alpha.png", "green", True),
        ("blue_suitcase_hat_*.jpg", "blue_suitcase_hat_alpha.png", "magenta", True),
    ]
    for pat, outname, mode, keep_holes in prop_jobs:
        src = latest(pat)
        if src:
            matte_solid_bg(src, os.path.join(CLEAN, outname), mode=mode, keep_inner_holes=keep_holes)

    mag_src = latest("chrome_magnifying_glass_*.jpg")
    if mag_src:
        build_magnifying_glass_with_gloss(mag_src)

    # 2. Build ultra-crisp 2x procedural graphics
    build_hello_sticker()
    build_twitter_ui(cycle=1, avatar_path=os.path.join(CLEAN, "opt_sticker_peek_alpha.png"))
    build_twitter_ui(cycle=2, avatar_path=os.path.join(CLEAN, "sunday_hyped_trader_alpha.png"))
    build_newspaper_pages()
    build_caution_tapes_and_arrow()
    build_brush_words()
    build_10_doodle_emojis()
    build_cycle2_squad_badges()

    # 3. Copy official Optimum brand PNGs into clean folder for self-contained AE project
    for fname in ["official_optimum_peanut_white.png", "official_optimum_logo_3d.png", "official_optimum_wordmark_white.png"]:
        src = os.path.join(ASSETS_OLD, fname)
        if os.path.exists(src):
            Image.open(src).save(os.path.join(CLEAN, fname))
            print(f"COPIED {fname}")


if __name__ == "__main__":
    main()
