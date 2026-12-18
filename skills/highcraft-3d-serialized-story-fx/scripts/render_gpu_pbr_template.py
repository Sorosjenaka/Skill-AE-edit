"""Hardware GPU Accelerated Headless Chromium PBR Renderer for EP012 (AMD Radeon Direct3D11 + 2 Workers)."""

from __future__ import annotations

import argparse
import base64
from concurrent.futures import ThreadPoolExecutor
from functools import partial
import http.server
import json
from pathlib import Path
import shutil
import socketserver
import subprocess
import threading
import time

from playwright.sync_api import sync_playwright

W, H = 1080, 1920


def find_chromium_exe() -> str | None:
    for cand in [
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    ]:
        if Path(cand).exists():
            return cand
    return None


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_static_server(root_dir: Path):
    handler = partial(QuietHandler, directory=str(root_dir))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    th = threading.Thread(target=httpd.serve_forever, daemon=True)
    th.start()
    return httpd, port


def open_gpu_page(pw, url: str, timeline: dict, chrome_path: str | None):
    launch_args = [
        "--use-gl=angle",
        "--use-angle=d3d11",
        "--enable-webgl",
        "--ignore-gpu-blocklist",
        "--enable-accelerated-2d-canvas",
        "--no-sandbox",
        "--disable-dev-shm-usage",
    ]
    kwargs = {"headless": True, "args": launch_args}
    if chrome_path:
        kwargs["executable_path"] = chrome_path
    browser = pw.chromium.launch(**kwargs)
    page = browser.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
    errors: list[str] = []
    page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))
    page.on("console", lambda m: errors.append(f"CONSOLE_{m.type}: {m.text}") if m.type == "error" else None)
    page.goto(url, wait_until="domcontentloaded", timeout=30000)
    page.wait_for_function("() => window.__SCENE_MODULE_READY__ === true", timeout=20000)
    gl_info = page.evaluate("() => window.__GL_RENDERER__ || 'unknown'")
    page.evaluate("(tl) => window.initSceneWithTimeline(tl)", timeline)
    return browser, page, errors, gl_info


def render_chunk_gpu(worker_id: int, f_start: int, f_end: int, fps: int, url: str, timeline: dict, out_seg: Path, chrome_path: str | None) -> Path:
    cmd = [
        "ffmpeg", "-y", "-v", "error",
        "-f", "image2pipe", "-vcodec", "mjpeg", "-r", str(fps), "-i", "pipe:0",
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p",
        "-threads", "2", str(out_seg),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    assert proc.stdin is not None
    t0 = time.time()
    try:
        with sync_playwright() as pw:
            browser, page, errors, gl_info = open_gpu_page(pw, url, timeline, chrome_path)
            if worker_id == 0:
                print(f"GPU_WEBGL_RENDERER: {gl_info}", flush=True)
            cdp = page.context.new_cdp_session(page)
            total = f_end - f_start
            for idx, fi in enumerate(range(f_start, f_end), 1):
                t = fi / float(fps)
                page.evaluate("(ts) => window.renderAtTime(ts)", t)
                res = cdp.send("Page.captureScreenshot", {"format": "jpeg", "quality": 93})
                proc.stdin.write(base64.b64decode(res["data"]))
                if idx % 150 == 0 or idx == total:
                    el = max(0.01, time.time() - t0)
                    print(f"W{worker_id}: {idx}/{total} frames ({idx / el:.2f} fps)", flush=True)
            if errors:
                print(f"W{worker_id} ERRORS:", errors[:4], flush=True)
            browser.close()
    finally:
        proc.stdin.close()
        rc = proc.wait()
        if rc != 0:
            raise RuntimeError(f"FFmpeg worker {worker_id} exited {rc}")
    return out_seg


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--proj-dir", required=True)
    ap.add_argument("--out-name", default="EP012_TimeLoop_Jam_Tangan_3D_9x16_30fps.mp4")
    ap.add_argument("--root-copy", default="")
    ap.add_argument("--workers", type=int, default=2)
    ap.add_argument("--spot-times", default="")
    args = ap.parse_args()

    proj = Path(args.proj_dir)
    out_dir = proj / "out"
    out_dir.mkdir(parents=True, exist_ok=True)
    timeline = json.loads((proj / "assets" / "audio" / "timeline.json").read_text(encoding="utf-8"))
    fps = int(timeline["fps"])
    total_frames = int(timeline["total_frames"])

    httpd, port = start_static_server(proj)
    url = f"http://127.0.0.1:{port}/web3d/index.html"
    chrome_path = find_chromium_exe()

    try:
        if args.spot_times:
            spot_dir = out_dir / "spot_check"
            if spot_dir.exists():
                shutil.rmtree(spot_dir)
            spot_dir.mkdir(parents=True, exist_ok=True)
            times = [float(x.strip()) for x in args.spot_times.split(",") if x.strip()]
            with sync_playwright() as pw:
                browser, page, errors, gl_info = open_gpu_page(pw, url, timeline, chrome_path)
                print(f"GPU_WEBGL_RENDERER: {gl_info}", flush=True)
                for idx, ts in enumerate(times, 1):
                    page.evaluate("(t) => window.renderAtTime(t)", ts)
                    out_png = spot_dir / f"verify_{idx:02d}_t{ts:05.2f}.png"
                    page.screenshot(path=str(out_png), type="png")
                    print(f"VERIFY_{idx:02d} @ {ts:.2f}s -> {out_png.name}", flush=True)
                if errors:
                    print("CONSOLE_ERRORS:", errors, flush=True)
                browser.close()
            return

        t_start = time.time()
        print(f"GPU_FULL_RENDER_START frames=0..{total_frames} workers={args.workers}", flush=True)
        seg_dir = out_dir / "_gpu_segs"
        if seg_dir.exists():
            shutil.rmtree(seg_dir)
        seg_dir.mkdir(parents=True, exist_ok=True)

        chunk = (total_frames + args.workers - 1) // args.workers
        ranges = [(w, w * chunk, min(total_frames, (w + 1) * chunk)) for w in range(args.workers) if w * chunk < total_frames]
        with ThreadPoolExecutor(max_workers=args.workers) as ex:
            futs = [
                ex.submit(render_chunk_gpu, w, fs, fe, fps, url, timeline, seg_dir / f"seg_{w:02d}.mp4", chrome_path)
                for w, fs, fe in ranges
            ]
            segs = [f.result() for f in futs]

        concat_txt = seg_dir / "concat.txt"
        concat_txt.write_text("\n".join(f"file '{s.as_posix()}'" for s in segs) + "\n", encoding="utf-8")
        raw_mp4 = seg_dir / "raw_video.mp4"
        subprocess.check_call([
            "ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(concat_txt),
            "-c", "copy", str(raw_mp4),
        ])

        final_mp4 = out_dir / args.out_name
        master_wav = proj / "assets" / "audio" / "master.wav"
        ass_path = proj / "assets" / "audio" / "subtitles.ass"
        ass_esc = ass_path.as_posix().replace(":", r"\:")

        subprocess.check_call([
            "ffmpeg", "-y", "-v", "error",
            "-i", str(raw_mp4), "-i", str(master_wav),
            "-vf", f"scale=720:1280:flags=lanczos,ass='{ass_esc}'",
            "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
            "-movflags", "+faststart", "-shortest", "-threads", "4",
            str(final_mp4),
        ])
        if args.root_copy:
            shutil.copy2(final_mp4, Path(args.root_copy))
        shutil.rmtree(seg_dir, ignore_errors=True)
        print(f"GPU_FULL_RENDER_OK elapsed={time.time() - t_start:.1f}s -> {final_mp4}", flush=True)
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
