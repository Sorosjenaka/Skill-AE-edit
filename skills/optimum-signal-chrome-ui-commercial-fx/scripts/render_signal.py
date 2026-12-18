import os, sys, time, subprocess, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

PROD = r"c:\Users\Refalia\Downloads\Video Motion\optimum_signal_prod"
WEB_DIR = os.path.join(PROD, "web")
AUDIO_WAV = os.path.join(PROD, "audio", "master_audio_48k.wav")
OUT_MP4 = r"c:\Users\Refalia\Downloads\Video Motion\Optimum_Signal_30fps_1080p_MASTER.mp4"
QC_DIR = os.path.join(PROD, "qc_preview")
FFMPEG = r"C:\Users\Refalia\.local\bin\ffmpeg.exe"

W, H = 1920, 1080
FPS = 30
DUR = 23.70
TOTAL_FRAMES = int(round(DUR * FPS))  # 711 frames @ 30fps

class QuietHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=WEB_DIR, **kwargs)
    def log_message(self, format, *args):
        pass

def start_server():
    srv = ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler)
    port = srv.server_address[1]
    th = threading.Thread(target=srv.serve_forever, daemon=True)
    th.start()
    return srv, port

def run(mode="full"):
    os.makedirs(QC_DIR, exist_ok=True)
    srv, port = start_server()
    url = f"http://127.0.0.1:{port}/index.html"
    t0 = time.time()

    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            args=[
                "--use-gl=angle",
                "--use-angle=swiftshader",
                "--enable-webgl",
                "--ignore-gpu-blocklist",
                "--no-sandbox",
                "--disable-dev-shm-usage",
            ],
        )
        page = browser.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
        page.on("pageerror", lambda e: print("[PAGEERROR]", e, flush=True))
        page.on("console", lambda m: print("[CONSOLE]", m.type, m.text, flush=True) if m.type == "error" else None)
        page.goto(url, wait_until="networkidle")
        page.wait_for_function("window.__READY === true", timeout=30000)

        if mode == "preview":
            # Render 16 key milestone frames for Checkpoint 2 visual audit before full render
            stamps = [0.25, 0.65, 1.30, 1.95, 2.95, 4.70, 6.15, 7.45, 8.80, 9.85, 11.00, 12.35, 13.55, 15.10, 17.10, 18.75, 20.60, 22.60]
            for i, ts in enumerate(stamps):
                page.evaluate(f"window.renderAt({ts:.4f})")
                out_p = os.path.join(QC_DIR, f"key_{i:02d}_{ts:05.2f}s.png")
                page.screenshot(path=out_p, type="png")
            print(f"PREVIEW DONE: {len(stamps)} frames in {time.time() - t0:.1f}s -> {QC_DIR}")
            browser.close()
            srv.shutdown()
            return

        # Full deterministic 1080p 30fps pipe -> FFmpeg CPU-safe libx264 + 48kHz broadcast AAC
        cmd = [
            FFMPEG, "-y",
            "-f", "image2pipe", "-vcodec", "png", "-r", str(FPS), "-i", "-",
            "-i", AUDIO_WAV,
            "-map", "0:v:0", "-map", "1:a:0",
            "-c:v", "libx264", "-preset", "medium", "-crf", "19",
            "-pix_fmt", "yuv420p", "-r", str(FPS), "-threads", "4",
            "-c:a", "aac", "-b:a", "256k", "-ar", "48000",
            "-af", "highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false",
            "-movflags", "+faststart",
            "-t", f"{DUR:.3f}",
            OUT_MP4,
        ]
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        for fidx in range(TOTAL_FRAMES):
            ts = fidx / FPS
            page.evaluate(f"window.renderAt({ts:.6f})")
            png_bytes = page.screenshot(type="png")
            proc.stdin.write(png_bytes)
            if fidx % 60 == 0 or fidx == TOTAL_FRAMES - 1:
                el = time.time() - t0
                fps_rate = (fidx + 1) / max(el, 0.01)
                print(f"Frame {fidx+1}/{TOTAL_FRAMES} ({ts:.2f}s) | {fps_rate:.2f} fps | elapsed {el:.1f}s", flush=True)
        proc.stdin.close()
        ret = proc.wait()
        browser.close()
        srv.shutdown()
        if ret != 0:
            raise RuntimeError(f"FFmpeg exited with code {ret}")
        print(f"RENDER COMPLETE: {OUT_MP4} in {time.time() - t0:.1f}s")

if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "full"
    run(mode)
