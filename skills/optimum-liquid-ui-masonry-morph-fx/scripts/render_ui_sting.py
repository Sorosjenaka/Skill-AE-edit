import os, sys, time, subprocess, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

PROD = r"c:\Users\Refalia\Downloads\Video Motion\optimum_signal_ui_prod"
WEB_DIR = os.path.join(PROD, "web")
AUDIO_WAV = os.path.join(PROD, "audio", "orig_audio_48k.wav")
OUT_MP4 = r"c:\Users\Refalia\Downloads\Video Motion\Optimum_Signal_LiquidUI_10s_1080p_30fps.mp4"
QC_DIR = os.path.join(PROD, "qc_preview")
FFMPEG = r"C:\Users\Refalia\.local\bin\ffmpeg.exe"

W, H = 1920, 1080
FPS = 30
DUR = 10.00
TOTAL_FRAMES = int(round(DUR * FPS))  # 300 frames @ 30fps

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
                "--use-angle=d3d11",
                "--enable-webgl",
                "--enable-gpu-rasterization",
                "--ignore-gpu-blocklist",
                "--no-sandbox",
                "--disable-dev-shm-usage",
            ],
        )
        page = browser.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
        page.on("pageerror", lambda e: print("[PAGEERROR]", e, flush=True))
        page.on("console", lambda m: print("[CONSOLE]", m.type, m.text, flush=True) if m.type in ("error", "warning") else None)
        page.goto(url, wait_until="networkidle")
        page.wait_for_function("window.__READY === true", timeout=30000)
        gl_info = page.evaluate("window.__GL_INFO || 'unknown'")
        print(f"[GPU WEBGL] {gl_info}", flush=True)

        if mode == "preview":
            stamps = [0.45, 0.75, 1.45, 1.75, 2.00, 2.25, 2.85, 3.55, 4.10, 4.60, 5.15, 5.55, 6.25, 6.60, 7.15, 7.60, 8.15, 8.80]
            for i, ts in enumerate(stamps):
                page.evaluate(f"window.renderAt({ts:.4f})")
                page.screenshot(path=os.path.join(QC_DIR, f"key_{i:02d}_{ts:05.2f}s.png"), type="png")
            print(f"PREVIEW DONE: {len(stamps)} frames in {time.time() - t0:.1f}s -> {QC_DIR}")
            browser.close()
            srv.shutdown()
            return

        cmd = [
            FFMPEG, "-y",
            "-f", "image2pipe", "-vcodec", "png", "-r", str(FPS), "-i", "-",
            "-i", AUDIO_WAV,
            "-map", "0:v:0", "-map", "1:a:0",
            "-c:v", "libx264", "-preset", "medium", "-crf", "18",
            "-pix_fmt", "yuv420p", "-r", str(FPS), "-threads", "6",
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
            proc.stdin.write(page.screenshot(type="png"))
            if fidx % 50 == 0 or fidx == TOTAL_FRAMES - 1:
                el = time.time() - t0
                print(f"Frame {fidx+1}/{TOTAL_FRAMES} ({ts:.2f}s) | {(fidx+1)/max(el,0.01):.2f} fps | elapsed {el:.1f}s", flush=True)
        proc.stdin.close()
        ret = proc.wait()
        browser.close()
        srv.shutdown()
        if ret != 0:
            raise RuntimeError(f"FFmpeg exited with code {ret}")
        print(f"RENDER COMPLETE: {OUT_MP4} in {time.time() - t0:.1f}s")

if __name__ == "__main__":
    run(sys.argv[1] if len(sys.argv) > 1 else "full")
