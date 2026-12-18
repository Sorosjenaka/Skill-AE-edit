import argparse
import http.server
import socketserver
import subprocess
import threading
import time
from pathlib import Path
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

BASE_DIR = Path(r"c:\Users\Refalia\Downloads\Video Motion\optimum_clone_prod")
REF_VIDEO = Path(r"c:\Users\Refalia\Downloads\Video Motion\optimum_clone_ref\ref_original.mp4")
AUDIO_WAV = BASE_DIR / "audio_original_48k.wav"
OUT_MP4 = Path(r"c:\Users\Refalia\Downloads\Video Motion\Optimum_PopBrutalist_Clone_1x1_1080p_24fps.mp4")
FFMPEG = r"C:\Users\Refalia\.local\bin\ffmpeg.exe"

WIDTH = 1080
HEIGHT = 1080
FPS_NUM = 24000
FPS_DEN = 1001
FPS = FPS_NUM / FPS_DEN  # Exact 23.976023976 fps matching ref_original.mp4!
TOTAL_FRAMES = 367       # Exact 367 frames (15.306958s) matching ref_original.mp4!

# 16 diagnostic timestamps covering every bar, transition, Cycle 2, and the 1-beat Optimum logo sting!
PREVIEW_TIMES = [
    0.40, 0.90, 1.45, 1.98,
    2.50, 3.15, 3.68, 4.45,
    5.34, 5.90, 6.65, 7.55,
    8.55, 10.60, 13.45, 14.32,
]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def log_message(self, format, *args):
        pass


def start_server():
    httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port


def extract_ref_frame(ts, out_png):
    cmd = [
        FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-threads", "4",
        "-ss", f"{ts:.3f}", "-i", str(REF_VIDEO),
        "-frames:v", "1", "-vf", "scale=420:420:flags=lanczos",
        str(out_png),
    ]
    subprocess.run(cmd, check=True)


def run_preview(page, tag):
    out_dir = BASE_DIR / f"qc_preview_{tag}"
    out_dir.mkdir(parents=True, exist_ok=True)
    pairs = []
    loc = page.locator("#stage")
    for idx, ts in enumerate(PREVIEW_TIMES):
        page.evaluate(f"window.renderAtTime({ts:.4f})")
        opt_png = out_dir / f"opt_{idx:02d}_{ts:.2f}s.png"
        ref_png = out_dir / f"ref_{idx:02d}_{ts:.2f}s.png"
        loc.screenshot(path=str(opt_png))
        extract_ref_frame(ts, ref_png)

        im_ref = Image.open(ref_png).convert("RGB").resize((420, 420), Image.Resampling.LANCZOS)
        im_opt = Image.open(opt_png).convert("RGB").resize((420, 420), Image.Resampling.LANCZOS)

        pair = Image.new("RGB", (848, 452), (16, 16, 20))
        pair.paste(im_ref, (0, 32))
        pair.paste(im_opt, (428, 32))
        d = ImageDraw.Draw(pair)
        d.text((10, 9), f"ORIG @ t={ts:.2f}s", fill=(255, 225, 110))
        d.text((438, 9), f"OPTIMUM ({tag}) @ t={ts:.2f}s", fill=(110, 245, 255))
        pairs.append(pair)

    for s in range(2):
        sheet = Image.new("RGB", (1696, 1808), (10, 10, 14))
        for k in range(8):
            p = pairs[s * 8 + k]
            gx = (k % 2) * 848
            gy = (k // 2) * 452
            sheet.paste(p, (gx, gy))
        sheet_path = out_dir / f"side_by_side_{s + 1:02d}.jpg"
        sheet.save(sheet_path, quality=92)
        print(f"[PREVIEW] Saved {sheet_path}")


def run_master(page):
    assert AUDIO_WAV.exists(), f"Missing audio: {AUDIO_WAV}"
    raw_mp4 = BASE_DIR / "optimum_clone_tmp.mp4"

    # CPU-safe headless ffmpeg encode (-threads 4, exact 24000/1001 fps, loudnorm/limiter on original audio)
    cmd = [
        FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-threads", "4",
        "-f", "image2pipe", "-vcodec", "png", "-framerate", f"{FPS_NUM}/{FPS_DEN}", "-i", "-",
        "-i", str(AUDIO_WAV),
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
        "-r", f"{FPS_NUM}/{FPS_DEN}",
        "-c:a", "aac", "-b:a", "256k", "-ar", "48000",
        "-af", "alimiter=limit=0.89:attack=0.5:release=30:level=false",
        "-shortest",
        "-movflags", "+faststart",
        str(raw_mp4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    t0 = time.time()
    loc = page.locator("#stage")

    try:
        for f in range(TOTAL_FRAMES):
            ts = f / FPS
            page.evaluate(f"window.renderAtTime({ts:.6f})")
            png_bytes = loc.screenshot(type="png")
            proc.stdin.write(png_bytes)
            if (f + 1) % 60 == 0 or f == TOTAL_FRAMES - 1:
                elapsed = time.time() - t0
                print(f"[RENDER] {f + 1}/{TOTAL_FRAMES} frames ({elapsed:.1f}s)")
    finally:
        proc.stdin.close()
        ret = proc.wait()
        if ret != 0:
            raise RuntimeError(f"ffmpeg failed with exit code {ret}")

    if OUT_MP4.exists():
        OUT_MP4.unlink()
    raw_mp4.replace(OUT_MP4)
    print(f"[DONE] Saved master video: {OUT_MP4} ({OUT_MP4.stat().st_size / (1024*1024):.2f} MB)")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--mode", choices=["preview", "master"], default="preview")
    parser.add_argument("--tag", default="v1")
    args = parser.parse_args()

    httpd, port = start_server()
    url = f"http://127.0.0.1:{port}/web/index.html"
    try:
        with sync_playwright() as p:
            # 100% CPU-Safe Headless Chromium (SwiftShader WebGL, zero GPU load, zero desktop popups!)
            browser = p.chromium.launch(
                headless=True,
                args=[
                    "--use-gl=angle",
                    "--use-angle=swiftshader",
                    "--enable-webgl",
                    "--ignore-gpu-blocklist",
                    "--no-sandbox",
                ],
            )
            page = browser.new_page(viewport={"width": WIDTH, "height": HEIGHT}, device_scale_factor=1)
            page.on("console", lambda msg: print(f"[BROWSER:{msg.type}] {msg.text}"))
            page.on("pageerror", lambda err: print(f"[PAGEERROR] {err}"))
            page.goto(url, wait_until="networkidle")
            page.wait_for_function("window.__READY__ === true", timeout=30000)
            if args.mode == "preview":
                run_preview(page, args.tag)
            else:
                run_master(page)
            browser.close()
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
