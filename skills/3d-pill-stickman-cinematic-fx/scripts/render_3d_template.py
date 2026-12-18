import argparse
import base64
from concurrent.futures import ProcessPoolExecutor
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import shutil
import subprocess
import sys
import threading
import time

from playwright.sync_api import sync_playwright

DEFAULT_CHROME_PATH = r"C:\Users\Refalia\AppData\Local\ms-playwright\chromium-1228\chrome-win64\chrome.exe"


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_http_server(root_dir: Path):
    """Serve the project directory ephemerally on localhost for Chromium."""
    handler = functools.partial(QuietHandler, directory=str(root_dir))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, port


def find_chrome_executable(explicit_path: str = "") -> str:
    """Resolve explicit Chromium path or first installed Playwright Chromium binary."""
    if explicit_path and Path(explicit_path).exists():
        return explicit_path
    if Path(DEFAULT_CHROME_PATH).exists():
        return DEFAULT_CHROME_PATH
    base = Path.home() / "AppData" / "Local" / "ms-playwright"
    if base.exists():
        candidates = sorted(base.glob("chromium-*/chrome-win64/chrome.exe"), reverse=True)
        if candidates:
            return str(candidates[0])
    return ""


def open_webgl_page(pw, url: str, timeline: dict, chrome_path: str):
    """Launch CPU-safe headless SwiftShader Chromium and initialize Three.js timeline."""
    launch_kwargs = {
        "headless": True,
        "args": [
            "--use-gl=angle",
            "--use-angle=swiftshader",
            "--enable-unsafe-swiftshader",
            "--ignore-gpu-blocklist",
            "--disable-dev-shm-usage",
        ],
    }
    if chrome_path:
        launch_kwargs["executable_path"] = chrome_path

    browser = pw.chromium.launch(**launch_kwargs)
    page = browser.new_page(viewport={"width": 720, "height": 1280})
    errors = []
    page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))
    page.on("console", lambda m: errors.append(f"CONSOLE_{m.type}: {m.text}") if m.type == "error" else None)

    page.goto(url, wait_until="networkidle")
    page.wait_for_function("() => window.__APP_READY === true", timeout=15000)
    page.evaluate("(tl) => window.initSceneWithTimeline(tl)", timeline)
    return browser, page, errors


def build_default_spots(timeline: dict, count: int = 16):
    """Build diagnostic timestamps across acts, SFX peaks, and finale hold."""
    dur = float(timeline["total_duration"])
    sfx = timeline.get("sfx_events", {})
    bounds = timeline.get("act_bounds", {})
    raw = []

    for name, b in bounds.items():
        s, e = float(b["start"]), float(b["end"])
        raw.append((f"{name}_open", min(dur - 0.1, s + 0.5)))
        raw.append((f"{name}_mid", min(dur - 0.1, (s + e) * 0.5)))

    for k, ts in sfx.items():
        raw.append((f"sfx_{k}", min(dur - 0.1, float(ts) + 0.15)))

    # Deduplicate close timestamps & top up evenly up to `count`
    selected = []
    seen = []
    for label, ts in raw:
        if all(abs(ts - st) > 1.8 for st in seen):
            selected.append((label, ts))
            seen.append(ts)
        if len(selected) >= count:
            break

    while len(selected) < count:
        ts = dur * (len(selected) + 0.5) / count
        selected.append((f"even_{len(selected) + 1:02d}", min(dur - 0.05, ts)))

    selected.sort(key=lambda item: item[1])
    return [(f"{i + 1:02d}_{lbl}", ts) for i, (lbl, ts) in enumerate(selected)]


def run_spot_check(port: int, timeline: dict, out_dir: Path, chrome_path: str):
    """Render 16 PNG spot-check frames across acts and benchmark CPU throughput."""
    spot_dir = out_dir / "spot_check"
    spot_dir.mkdir(parents=True, exist_ok=True)
    spots = build_default_spots(timeline, 16)

    with sync_playwright() as pw:
        browser, page, errors = open_webgl_page(pw, f"http://127.0.0.1:{port}/web3d/index.html", timeline, chrome_path)
        times = []
        for idx, (label, ts) in enumerate(spots, 1):
            fs = time.perf_counter()
            b64 = page.evaluate("(t) => window.renderAtTime(t)", float(ts))
            raw = base64.b64decode(b64)
            out_png = spot_dir / f"{label}_t{ts:05.2f}.png"
            out_png.write_bytes(raw)
            dt_ms = (time.perf_counter() - fs) * 1000.0
            times.append(dt_ms)
            print(f"[{idx:02d}/16] {label} @ {ts:.2f}s -> {out_png.name} ({dt_ms:.1f} ms)")
        browser.close()

    if errors:
        print("BROWSER_ERRORS:", errors, file=sys.stderr)
    avg_ms = sum(times[1:]) / max(1, len(times) - 1)
    est_4w_sec = (timeline["total_frames"] * (avg_ms / 1000.0)) / 4.0
    print(f"SPOT_CHECK_DONE avg={avg_ms:.1f}ms/frame est_4workers={est_4w_sec:.1f}s errors={len(errors)}")


def run_spot_times(port: int, timeline: dict, out_dir: Path, chrome_path: str, times_csv: str):
    """Render arbitrary comma-separated timestamps into out/spot_check for quick inspection."""
    spot_dir = out_dir / "spot_check"
    spot_dir.mkdir(parents=True, exist_ok=True)
    timestamps = [float(x.strip()) for x in times_csv.split(",") if x.strip()]
    with sync_playwright() as pw:
        browser, page, errors = open_webgl_page(pw, f"http://127.0.0.1:{port}/web3d/index.html", timeline, chrome_path)
        for idx, ts in enumerate(timestamps, 1):
            b64 = page.evaluate("(t) => window.renderAtTime(t)", ts)
            out_png = spot_dir / f"verify_{idx:02d}_t{ts:05.2f}.png"
            out_png.write_bytes(base64.b64decode(b64))
            print(f"VERIFY_{idx:02d} @ {ts:.2f}s -> {out_png.name}")
        browser.close()
    if errors:
        print("BROWSER_ERRORS:", errors, file=sys.stderr)


def render_chunk_worker(args):
    """Render a contiguous frame range inside an isolated headless SwiftShader worker."""
    worker_id, start_frame, end_frame, port, timeline, chunk_path, chrome_path = args
    fps = timeline["fps"]
    url = f"http://127.0.0.1:{port}/web3d/index.html"

    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-f", "image2pipe", "-vcodec", "png", "-r", str(fps), "-i", "-",
        "-c:v", "libx264", "-preset", "medium", "-crf", "17",
        "-pix_fmt", "yuv420p", "-threads", "2",
        str(chunk_path),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    t0 = time.perf_counter()
    errors = []

    with sync_playwright() as pw:
        browser, page, errs = open_webgl_page(pw, url, timeline, chrome_path)
        errors.extend(errs)
        total = end_frame - start_frame
        for idx, f in enumerate(range(start_frame, end_frame)):
            t = f / float(fps)
            b64 = page.evaluate("(t) => window.renderAtTime(t)", t)
            proc.stdin.write(base64.b64decode(b64))
            if (idx + 1) % 120 == 0 or (idx + 1) == total:
                elapsed = time.perf_counter() - t0
                rate = (idx + 1) / max(0.01, elapsed)
                print(f"W{worker_id}: {idx + 1}/{total} frames ({rate:.2f} fps)", flush=True)
        browser.close()

    proc.stdin.close()
    rc = proc.wait()
    if rc != 0 or errors:
        raise RuntimeError(f"Worker {worker_id} failed rc={rc} errors={errors}")
    return str(chunk_path)


def count_chunk_frames(mp4_path: Path) -> int:
    """Count exact encoded frames in an existing MP4 chunk via ffprobe."""
    out = subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-count_packets", "-show_entries", "stream=nb_read_packets",
        "-of", "csv=p=0", str(mp4_path),
    ], text=True).strip()
    return int(out)


def run_full_render(
    port: int,
    timeline: dict,
    out_dir: Path,
    subs_path: Path,
    audio_wav: Path,
    out_name: str,
    root_copy: Path | None,
    chrome_path: str,
    workers: int,
    reuse_first_half: bool = False,
):
    """Render all frames (or second half when reusing verified first chunks), burn ASS, mux WAV."""
    chunks_dir = out_dir / "chunks"
    chunks_dir.mkdir(parents=True, exist_ok=True)
    total_frames = timeline["total_frames"]

    ranges = []
    pre_chunks = []
    start_from = 0
    if reuse_first_half:
        c0 = chunks_dir / "chunk_00.mp4"
        c1 = chunks_dir / "chunk_01.mp4"
        if not (c0.exists() and c1.exists()):
            raise FileNotFoundError("Missing chunk_00.mp4 / chunk_01.mp4 for --reuse-first-half")
        pre_chunks = [str(c0), str(c1)]
        start_from = count_chunk_frames(c0) + count_chunk_frames(c1)

    rem = total_frames - start_from
    step = (rem + workers - 1) // workers
    for w in range(workers):
        sf = start_from + w * step
        ef = min(total_frames, start_from + (w + 1) * step)
        if sf < ef:
            cname = f"chunk_02{chr(97 + w)}.mp4" if reuse_first_half else f"chunk_{w:02d}.mp4"
            cpath = chunks_dir / cname
            ranges.append((w, sf, ef, port, timeline, str(cpath), chrome_path))

    print(f"FULL_RENDER_START frames={start_from}..{total_frames} workers={len(ranges)} reuse_first_half={reuse_first_half}")
    t0 = time.perf_counter()
    with ProcessPoolExecutor(max_workers=len(ranges)) as ex:
        chunk_paths = pre_chunks + list(ex.map(render_chunk_worker, ranges))

    concat_list = chunks_dir / "concat.txt"
    concat_list.write_text(
        "\n".join(f"file '{Path(p).name}'" for p in chunk_paths),
        encoding="utf-8",
    )

    raw_video = out_dir / "raw_video_only.mp4"
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-f", "concat", "-safe", "0", "-i", str(concat_list),
        "-c", "copy", str(raw_video),
    ], check=True)

    final_mp4 = out_dir / out_name
    ass_escaped = str(subs_path).replace("\\", "/").replace(":", "\\:")
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(raw_video),
        "-i", str(audio_wav),
        "-vf", f"ass='{ass_escaped}'",
        "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-map", "0:v:0", "-map", "1:a:0",
        "-shortest", "-movflags", "+faststart", "-threads", "4",
        str(final_mp4),
    ], check=True)

    if root_copy:
        root_copy.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(final_mp4, root_copy)
    total_sec = time.perf_counter() - t0
    print(f"FULL_RENDER_OK elapsed={total_sec:.1f}s -> {final_mp4}")


def main():
    parser = argparse.ArgumentParser(description="CPU-safe Three.js Playwright SwiftShader 3D video renderer")
    parser.add_argument("--proj-dir", required=True, help="Episode root containing web3d/ and assets/audio/")
    parser.add_argument("--timeline", default="", help="Path to timeline JSON (default: <proj>/assets/audio/timeline.json)")
    parser.add_argument("--ass", default="", help="Path to ASS subtitles (default: <proj>/assets/audio/subtitles.ass)")
    parser.add_argument("--audio", default="", help="Path to master WAV (default: <proj>/assets/audio/master.wav)")
    parser.add_argument("--out-name", default="final_3d_9x16_30fps.mp4", help="Output MP4 filename inside <proj>/out/")
    parser.add_argument("--root-copy", default="", help="Optional path for second mirror copy of final MP4")
    parser.add_argument("--chrome-path", default="", help="Optional Chromium binary path")
    parser.add_argument("--spot-check", action="store_true")
    parser.add_argument("--spot-times", type=str, default="")
    parser.add_argument("--reuse-first-half", action="store_true")
    parser.add_argument("--workers", type=int, default=4)
    args = parser.parse_args()

    proj_dir = Path(args.proj_dir).resolve()
    out_dir = proj_dir / "out"
    out_dir.mkdir(parents=True, exist_ok=True)

    timeline_path = Path(args.timeline) if args.timeline else proj_dir / "assets" / "audio" / "timeline.json"
    subs_path = Path(args.ass) if args.ass else proj_dir / "assets" / "audio" / "subtitles.ass"
    audio_wav = Path(args.audio) if args.audio else proj_dir / "assets" / "audio" / "master.wav"
    root_copy = Path(args.root_copy).resolve() if args.root_copy else None
    chrome_path = find_chrome_executable(args.chrome_path)

    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))
    server, port = start_http_server(proj_dir)
    try:
        if args.spot_check:
            run_spot_check(port, timeline, out_dir, chrome_path)
        elif args.spot_times:
            run_spot_times(port, timeline, out_dir, chrome_path, args.spot_times)
        else:
            run_full_render(
                port=port,
                timeline=timeline,
                out_dir=out_dir,
                subs_path=subs_path,
                audio_wav=audio_wav,
                out_name=args.out_name,
                root_copy=root_copy,
                chrome_path=chrome_path,
                workers=args.workers,
                reuse_first_half=args.reuse_first_half,
            )
    finally:
        server.shutdown()


if __name__ == "__main__":
    main()
