import os
import sys
import time
import subprocess
import argparse
from io import BytesIO
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

BASE = r"D:\Video Experiment\Video Meme Contest\lumora_dual_27s"
SCENE_URL = "file:///" + os.path.join(BASE, "scene.html").replace("\\", "/").replace(" ", "%20")
AUDIO_WAV = os.path.join(BASE, "audio", "master_27s.wav")
PREV_DIR = os.path.join(BASE, "previews")
DELIVER_DIR = os.path.join(BASE, "deliver")
MASTER_MP4 = os.path.join(DELIVER_DIR, "Lumora_DualPolarity_Fusion_27s_16x9_1080p30_MASTER.mp4")

FPS = 30
TOTAL_FRAMES = 810  # 27.000s exact

PREVIEW_TIMES = [
    (1.40,  "S1 Squircle 1.40s"),
    (5.20,  "S2 3-Cards 5.20s"),
    (8.10,  "S3 Pocket+Cards 8.10s"),
    (10.10, "S4 Mint Pill 10.10s"),
    (10.48, "S4 Fluid Morph 10.48s"),
    (11.55, "S4 Today CTA 11.55s"),
    (13.55, "S5A 3D iPhone+Dolomites"),
    (14.75, "S5B 3D MacBook Glass"),
    (16.95, "S6 3D iPhone Shimmer"),
    (19.25, "S7 Glass Micro-LED"),
    (22.10, "S8 3D iPad Glass Grid"),
    (25.80, "S9 Lumora Outro 25.80s"),
]


def launch_browser(p):
    # Single CPU-safe headless Chromium process, zero GUI windows
    return p.chromium.launch(
        headless=True,
        args=[
            "--no-sandbox",
            "--disable-dev-shm-usage",
            "--use-angle=swiftshader",
            "--enable-unsafe-swiftshader",
            "--disable-gpu-sandbox",
            "--force-color-profile=srgb",
            "--hide-scrollbars",
            "--mute-audio",
        ],
    )


def run_preview():
    os.makedirs(PREV_DIR, exist_ok=True)
    with sync_playwright() as p:
        browser = launch_browser(p)
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page.goto(SCENE_URL, wait_until="load")
        page.evaluate("() => document.fonts.ready")
        # Warmup frame
        page.evaluate("window.__renderAt(0.5)")
        time.sleep(0.15)

        tiles = []
        for t, label in PREVIEW_TIMES:
            page.evaluate(f"window.__renderAt({t:.4f})")
            png_bytes = page.screenshot(type="png")
            im = Image.open(BytesIO(png_bytes)).convert("RGB")
            if abs(t - 13.55) < 0.01:
                im.save(os.path.join(PREV_DIR, "v2_iphone_dock.png"))
            elif abs(t - 14.75) < 0.01:
                im.save(os.path.join(PREV_DIR, "v2_macbook_glass.png"))
            elif abs(t - 22.10) < 0.01:
                im.save(os.path.join(PREV_DIR, "v2_ipad_grid.png"))
            elif abs(t - 10.48) < 0.01:
                im.save(os.path.join(PREV_DIR, "v2_fluid_morph.png"))
            tiles.append((im, label))
            print(f"Captured preview: {label}")

        # Also capture mid logo draw-on at 24.35s for inspection
        page.evaluate("window.__renderAt(24.35)")
        page.screenshot(path=os.path.join(PREV_DIR, "preview_outro_drawon_24p35.png"), type="png")

        browser.close()

    # Build 4x3 contact sheet (1920x810 -> 480x270 per tile)
    tw, th = 480, 270
    sheet = Image.new("RGB", (tw * 4, th * 3), (12, 12, 14))
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype(r"C:\Windows\Fonts\segoeuib.ttf", 16)
    except Exception:
        font = ImageFont.load_default()

    for idx, (im, label) in enumerate(tiles):
        r, c = divmod(idx, 4)
        thumb = im.resize((tw, th), Image.Resampling.LANCZOS)
        sheet.paste(thumb, (c * tw, r * th))
        draw.rectangle([c * tw + 6, r * th + 6, c * tw + 230, r * th + 30], fill=(10, 10, 12))
        draw.text((c * tw + 12, r * th + 9), label, fill=(110, 255, 214), font=font)

    out_sheet = os.path.join(PREV_DIR, "CHECKPOINT2_27S_PREVIEWS.jpg")
    sheet.save(out_sheet, quality=93)
    print("CHECKPOINT 2 SHEET SAVED:", out_sheet)


def run_full():
    os.makedirs(DELIVER_DIR, exist_ok=True)
    cmd = [
        "ffmpeg", "-y", "-threads", "4",
        "-f", "image2pipe", "-vcodec", "mjpeg", "-framerate", str(FPS), "-i", "pipe:0",
        "-i", AUDIO_WAV,
        "-map", "0:v:0", "-map", "1:a:0",
        "-vf", "scale=in_range=full:out_range=tv:in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p",
        "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-pix_fmt", "yuv420p", "-color_range", "tv",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
        "-r", str(FPS),
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
        "-af", "highpass=f=36,lowpass=f=16000,alimiter=limit=0.82:attack=0.5:release=30:level=false",
        "-t", f"{TOTAL_FRAMES / FPS:.3f}",
        "-movflags", "+faststart",
        MASTER_MP4,
    ]

    creationflags = subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0
    proc = subprocess.Popen(
        cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
        creationflags=creationflags,
    )

    t0 = time.time()
    with sync_playwright() as p:
        browser = launch_browser(p)
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page.goto(SCENE_URL, wait_until="load")
        page.evaluate("() => document.fonts.ready")
        page.evaluate("window.__renderAt(0)")
        time.sleep(0.15)

        for f in range(TOTAL_FRAMES):
            t = f / FPS
            page.evaluate(f"window.__renderAt({t:.6f})")
            jpg = page.screenshot(type="jpeg", quality=96)
            proc.stdin.write(jpg)
            if (f + 1) % 90 == 0 or f == TOTAL_FRAMES - 1:
                elapsed = time.time() - t0
                fps_rate = (f + 1) / max(elapsed, 0.001)
                eta = (TOTAL_FRAMES - f - 1) / max(fps_rate, 0.001)
                print(f"Frame {f+1:3d}/{TOTAL_FRAMES} ({100*(f+1)/TOTAL_FRAMES:5.1f}%) | {fps_rate:.2f} fps | ETA {eta:.1f}s", flush=True)

        browser.close()

    proc.stdin.close()
    out, err = proc.communicate()
    if proc.returncode != 0:
        print("FFMPEG ERROR:", err.decode("utf-8", errors="replace")[-1500:])
        sys.exit(1)

    sz = os.path.getsize(MASTER_MP4) / (1024 * 1024)
    print(f"RENDER COMPLETE: {MASTER_MP4} ({sz:.2f} MB) in {time.time() - t0:.1f}s")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--preview", action="store_true")
    ap.add_argument("--full", action="store_true")
    args = ap.parse_args()
    if args.preview:
        run_preview()
    if args.full:
        run_full()
