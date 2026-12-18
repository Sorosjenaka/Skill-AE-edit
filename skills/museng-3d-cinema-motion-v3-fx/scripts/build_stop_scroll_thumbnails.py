"""Generate Stop-Scroll Thumbnails (9:16 Shorts/TikTok Cover + 16:9 YouTube Thumbnail + 3-Panel Squint Check)
AND capture full verification frames for Dimas's fixed 3/4 eye + all new Motion Graphics & VFX overlays!
Follows MUSENG_THUMBNAIL_STOP_SCROLL_GUIDE.md (3-element rule, 0% plot spoiler, 180px Mobile Squint Test).
"""
import http.server
import socketserver
import threading
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from playwright.sync_api import sync_playwright

PROJ = Path(r"D:\Video Experiment\VIDEO ANIMASI\ep018_kursi_kosong_bully_id")
ROOT_OUT = Path(r"D:\Video Experiment\VIDEO ANIMASI")
SPOT_OUT = PROJ / "out" / "spot_check"
SPOT_OUT.mkdir(parents=True, exist_ok=True)


def load_font(size, bold=True):
    candidates = [
        r"C:\Windows\Fonts\ariblk.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\impact.ttf",
    ] if bold else [
        r"C:\Windows\Fonts\arial.ttf",
        r"C:\Windows\Fonts\segoeui.ttf",
    ]
    for p in candidates:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def draw_stroked_text(draw, xy, text, font, fill, stroke_fill=(14, 14, 22), stroke_w=12, shadow=True, anchor="mm"):
    x, y = xy
    if shadow:
        draw.text((x + 6, y + 10), text, font=font, fill=(0, 0, 0, 185), anchor=anchor)
    draw.text((x, y), text, font=font, fill=fill, stroke_width=stroke_w, stroke_fill=stroke_fill, anchor=anchor)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=str(PROJ), **kw)
    def log_message(self, *a):
        pass


def main():
    srv = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()

    # Key verification frames (including exact t=91.50s Dimas 3/4 missing-eye repro + new motion FX beats!)
    verify_shots = [
        ("v3_s01_intro_fx", 1.80),
        ("v3_s02_slam_burst", 8.80),
        ("v3_s05_chalk_mid", 44.80),
        ("v3_s05_chalk_11", 48.20),
        ("v3_s06_day_paper", 54.15),
        ("v3_s07_glass_chat", 63.40),
        ("v3_s09_dimas_lines", 82.80),
        ("v3_s10_shock_fx", 87.35),
        ("v3_s10_dimas_eye_91s", 91.50),
        ("v3_s11_strike_pill", 95.80),
        ("v3_thumb_hero_88s", 88.35),
        ("v3_thumb_s02_bully", 14.00),
    ]

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=["--use-angle=d3d11", "--enable-webgl", "--ignore-gpu-blocklist"])
        page = browser.new_page(viewport={"width": 1080, "height": 1920})
        page.goto(f"http://127.0.0.1:{port}/web3d/index.html", wait_until="networkidle")
        page.wait_for_function("() => !!window.render", timeout=25000)

        for name, ts in verify_shots:
            page.evaluate(f"window.render({ts})")
            page.screenshot(path=str(SPOT_OUT / f"{name}.png"))
        browser.close()
    srv.shutdown()

    # 1. Build 3x3 Verification Contact Sheet for all new Motion FX + Dimas 3/4 Fixed Eye!
    grid_keys = [
        "v3_s01_intro_fx", "v3_s02_slam_burst", "v3_s05_chalk_mid",
        "v3_s05_chalk_11", "v3_s06_day_paper", "v3_s07_glass_chat",
        "v3_s09_dimas_lines", "v3_s10_shock_fx", "v3_s11_strike_pill",
    ]
    cw, ch = 360, 640
    mgrid = Image.new("RGB", (cw * 3, ch * 3), (16, 16, 20))
    mdraw = ImageDraw.Draw(mgrid)
    f_lbl = load_font(22)
    for i, k in enumerate(grid_keys):
        im = Image.open(SPOT_OUT / f"{k}.png").resize((cw, ch), Image.LANCZOS)
        x, y = (i % 3) * cw, (i // 3) * ch
        mgrid.paste(im, (x, y))
        mdraw.rectangle([x + 6, y + 6, x + 280, y + 38], fill=(0, 0, 0))
        mdraw.text((x + 14, y + 10), k, font=f_lbl, fill=(255, 224, 90))
    mgrid.save(SPOT_OUT / "v3_motion_fx_grid.jpg", quality=93)

    # 2. Full Face Crop of Dimas's 3/4 Eyes at t=91.50s (centered directly on his glasses!)
    im_eye = Image.open(SPOT_OUT / "v3_s10_dimas_eye_91s.png")
    eye_zoom = im_eye.crop((0, 320, 620, 940)).resize((620, 620), Image.LANCZOS)
    eye_zoom.save(SPOT_OUT / "dimas_eye_91s_fixed_zoom.jpg", quality=95)

    # 3. BUILD STANDALONE 9:16 STOP-SCROLL THUMBNAIL (1080x1920) — Zero Spoiler, 3-Element Rule!
    # Shift Tania SHOCK_O downward +140px so her ENTIRE eyebrows, wide eyes & shocked mouth sit 100% CLEAR below text!
    raw_shock = Image.open(SPOT_OUT / "v3_thumb_hero_88s.png").convert("RGBA")
    base_916 = Image.new("RGBA", (1080, 1920), (34, 46, 40, 255))
    # Fill top background smoothly from upper strip of frame, then place hero face slightly lower (+145px)
    top_bg = raw_shock.crop((0, 0, 1080, 320)).resize((1080, 480), Image.LANCZOS)
    base_916.paste(top_bg, (0, 0))
    base_916.paste(raw_shock.crop((0, 0, 1080, 1775)), (0, 145))

    overlay = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    for y in range(0, 600):
        a = int(185 * (1 - y / 600.0) ** 1.35)
        od.line([(0, y), (1080, y)], fill=(12, 14, 24, a))
    for y in range(1380, 1920):
        a = int(155 * ((y - 1380) / 540.0) ** 1.3)
        od.line([(0, y), (1080, y)], fill=(12, 14, 24, a))
    thumb_916 = Image.alpha_composite(base_916, overlay)
    td = ImageDraw.Draw(thumb_916)

    # Top curiosity pill & giant 2-line punchy text (y=13%..26% — 100% ABOVE Tania's eyebrows!)
    f_tag = load_font(36)
    f_big1 = load_font(94)
    f_big2 = load_font(104)
    td.rounded_rectangle([320, 245, 760, 308], radius=18, fill=(224, 52, 68, 245), outline=(255, 224, 102, 255), width=4)
    td.text((540, 277), "KURSI POJOK KELAS", font=f_tag, fill=(255, 255, 255, 255), anchor="mm")
    draw_stroked_text(td, (540, 382), '"CUMA', f_big1, fill=(255, 255, 255, 255), stroke_w=15)
    draw_stroked_text(td, (540, 488), 'BERCANDA?!"', f_big2, fill=(255, 218, 64, 255), stroke_w=16)

    # Bottom clean 3D paradox inset badge (glowing yellow star + flower on empty desk, safe inside 3:4 center!)
    star_src = Image.open(SPOT_OUT / "v3_s01_intro_fx.png").crop((160, 860, 920, 1300)).resize((460, 266), Image.LANCZOS).convert("RGBA")
    mask = Image.new("L", (460, 266), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, 460, 266], radius=28, fill=255)
    inset_x, inset_y = 310, 1375
    td.rounded_rectangle([inset_x - 8, inset_y - 8, inset_x + 468, inset_y + 274], radius=34, fill=(255, 212, 59, 255))
    thumb_916.paste(star_src, (inset_x, inset_y), mask)

    out_916_proj = PROJ / "out" / "EP018_Thumbnail_9x16_Shorts.png"
    out_916_root = ROOT_OUT / "EP018_Thumbnail_9x16_Shorts.png"
    thumb_916.convert("RGB").save(out_916_proj, quality=96)
    thumb_916.convert("RGB").save(out_916_root, quality=96)

    # 4. BUILD STANDALONE 16:9 YOUTUBE THUMBNAIL (1280x720) — Zero Text Clipping & Star/Flower 100% Visible!
    t16 = Image.new("RGBA", (1280, 720), (18, 22, 34, 255))
    left_shock = Image.open(SPOT_OUT / "v3_thumb_hero_88s.png").crop((60, 320, 1020, 1360)).resize((660, 720), Image.LANCZOS).convert("RGBA")
    # Crop desk higher so glowing yellow star & white flower land cleanly in lower-right half (y=360..640)!
    right_desk = Image.open(SPOT_OUT / "v3_s01_intro_fx.png").crop((60, 440, 1040, 1460)).resize((660, 720), Image.LANCZOS).convert("RGBA")
    t16.paste(left_shock, (0, 0))
    t16.paste(right_desk, (620, 0))

    d16 = ImageDraw.Draw(t16)
    d16.polygon([(635, 0), (660, 0), (605, 720), (580, 720)], fill=(255, 214, 62, 255))
    d16.polygon([(630, 0), (638, 0), (583, 720), (575, 720)], fill=(18, 16, 26, 255))

    scrim = Image.new("RGBA", (1280, 720), (0, 0, 0, 0))
    sd = ImageDraw.Draw(scrim)
    for y in range(0, 325):
        a = int(190 * (1 - y / 325.0) ** 1.2)
        sd.line([(610, y), (1280, y)], fill=(10, 12, 22, a))
    t16 = Image.alpha_composite(t16, scrim)
    d16 = ImageDraw.Draw(t16)

    f16_1 = load_font(76)
    f16_2 = load_font(78)
    f16_tag = load_font(30)
    d16.rounded_rectangle([740, 32, 1180, 86], radius=16, fill=(224, 52, 68, 245), outline=(255, 224, 102, 255), width=3)
    d16.text((960, 59), "1 + 10 = 11 MELUKAI", font=f16_tag, fill=(255, 255, 255, 255), anchor="mm")
    draw_stroked_text(d16, (950, 152), '"CUMA', f16_1, fill=(255, 255, 255, 255), stroke_w=13)
    draw_stroked_text(d16, (950, 240), 'BERCANDA?!"', f16_2, fill=(255, 218, 64, 255), stroke_w=14)

    out_169_proj = PROJ / "out" / "EP018_Thumbnail_16x9_YouTube.png"
    out_169_root = ROOT_OUT / "EP018_Thumbnail_16x9_YouTube.png"
    t16.convert("RGB").save(out_169_proj, quality=96)
    t16.convert("RGB").save(out_169_root, quality=96)

    # 5. BUILD 3-PANEL THUMBNAIL_CHECK.JPG (Full 9:16 + 3:4 Profile Grid Crop + 180px Mobile Squint Test!)
    t9_rgb = thumb_916.convert("RGB")
    panel1 = t9_rgb.resize((360, 640), Image.LANCZOS)
    # 3:4 center crop (1080x1440 centered vertically: y=240..1680)
    panel2 = t9_rgb.crop((0, 240, 1080, 1680)).resize((360, 480), Image.LANCZOS)
    # 180px Mobile Squint Test
    panel3 = t9_rgb.resize((180, 320), Image.LANCZOS)

    chk = Image.new("RGB", (1020, 720), (22, 24, 32))
    cd = ImageDraw.Draw(chk)
    f_h = load_font(22)
    chk.paste(panel1, (20, 56))
    cd.text((200, 28), "1. FULL 9:16 FEED", font=f_h, fill=(255, 224, 90), anchor="mm")
    chk.paste(panel2, (410, 136))
    cd.text((590, 28), "2. PROFILE GRID 3:4", font=f_h, fill=(140, 210, 255), anchor="mm")
    chk.paste(panel3, (810, 216))
    cd.text((900, 28), "3. 180px SQUINT", font=f_h, fill=(255, 160, 140), anchor="mm")
    chk.save(PROJ / "out" / "thumbnail_check.jpg", quality=94)

    print("THUMBNAILS_AND_V3_SPOTS_OK")


if __name__ == "__main__":
    main()
