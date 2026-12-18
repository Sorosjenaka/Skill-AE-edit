import argparse
import base64
from concurrent.futures import ProcessPoolExecutor
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import shutil
import subprocess
import threading
import time

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

PROJ = Path(r"D:\Video Experiment\VIDEO ANIMASI\sample_eiffel_30s")
CHROME_PATH = r"C:\Users\Refalia\AppData\Local\ms-playwright\chromium-1228\chrome-win64\chrome.exe"
DELIVERY_MP4 = Path(r"D:\Video Experiment\VIDEO ANIMASI\Sample_Eiffel_Tower_Twice_30s_9x16_30fps.mp4")


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_server(root: Path):
    handler = functools.partial(QuietHandler, directory=str(root))
    srv = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = srv.server_address[1]
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    return srv, port


def open_page(pw, url: str, timeline: dict):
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
    if Path(CHROME_PATH).exists():
        launch_kwargs["executable_path"] = CHROME_PATH
    browser = pw.chromium.launch(**launch_kwargs)
    page = browser.new_page(viewport={"width": 720, "height": 1280})
    errors = []
    page.on("pageerror", lambda e: errors.append(f"PAGEERROR: {e}"))
    page.on("console", lambda m: errors.append(f"CONSOLE_{m.type}: {m.text}") if m.type == "error" else None)
    page.goto(url, wait_until="networkidle")
    page.wait_for_function("() => window.__APP_READY === true", timeout=20000)
    page.evaluate("(tl) => window.initSceneWithTimeline(tl)", timeline)
    return browser, page, errors


def run_spot_check(port: int, timeline: dict):
    spot_dir = PROJ / "out" / "spot_check"
    spot_dir.mkdir(parents=True, exist_ok=True)
    shots = timeline["shots"]
    sfx = timeline["sfx_events"]
    # Pick 16 key diagnostic moments covering EVERY single shot + key SFX payoffs!
    spots = [
        ("01_s01_hero", shots[0]["start"] + 1.2),
        ("02_s02_paris_wide", shots[1]["start"] + 1.0),
        ("03_s03_cafe_med", shots[2]["start"] + 0.5),
        ("04_s03_paper_cu", shots[2]["end"] - 0.35),
        ("05_s04_stamp_hit", sfx["stamp_slam"] + 0.55),
        ("06_s05_hotel_ext", shots[4]["start"] + 1.5),
        ("07_s06_banquet", shots[5]["start"] + 1.2),
        ("08_s07_tag7000", shots[6]["start"] + 0.9),
        ("09_s08_shush", shots[7]["start"] + 0.65),
        ("10_s09_bribe", shots[8]["end"] - 0.45),
        ("11_s10_smoke_poof", sfx["smoke_poof"] + 0.38),
        ("12_s11_police", shots[10]["start"] + 1.4),
        ("13_s12_sunset_shrug", shots[11]["start"] + 1.2),
        ("14_s13_arch_pull", shots[12]["start"] + 0.65),
        ("15_s14_stroll", shots[13]["start"] + 1.15),
        ("16_s14_wink_sold2", shots[13]["end"] - 0.15),
    ]

    imgs = []
    with sync_playwright() as pw:
        browser, page, errors = open_page(pw, f"http://127.0.0.1:{port}/web3d/index.html", timeline)
        t0 = time.perf_counter()
        for label, ts in spots:
            fs = time.perf_counter()
            b64 = page.evaluate("(t) => window.renderAtTime(t)", float(ts))
            raw = base64.b64decode(b64)
            p = spot_dir / f"{label}.png"
            p.write_bytes(raw)
            ms = (time.perf_counter() - fs) * 1000
            print(f"SPOT {label:20s} t={ts:6.2f}s ({ms:5.0f}ms)")
            imgs.append((label, ts, p))
        browser.close()
        total = time.perf_counter() - t0
        print(f"SPOT_CHECK_DONE 16 frames in {total:.1f}s (avg {total/16*1000:.0f}ms/frame) errors={len(errors)}")
        if errors:
            for e in errors:
                print("ERR:", e)

    # Stitch 4x4 contact sheet for instant visual inspection
    cw, ch = 360, 640
    sheet = Image.new("RGB", (cw * 4, ch * 4), (15, 15, 20))
    draw = ImageDraw.Draw(sheet)
    for idx, (label, ts, p) in enumerate(imgs):
        im = Image.open(p).convert("RGB").resize((cw, ch), Image.Resampling.LANCZOS)
        r, c = divmod(idx, 4)
        sheet.paste(im, (c * cw, r * ch))
        draw.rectangle([c * cw, r * ch, c * cw + 225, r * ch + 26], fill=(0, 0, 0))
        draw.text((c * cw + 8, r * ch + 6), f"{label} ({ts:.2f}s)", fill=(255, 255, 100))
    sheet_path = spot_dir / "spot_grid_4x4.jpg"
    sheet.save(sheet_path, quality=90)
    print(f"SPOT_GRID_SAVED: {sheet_path}")


def render_worker(args):
    idx, start_f, end_f, port, timeline = args
    chunk_mp4 = PROJ / "out" / "chunks" / f"chunk_{idx:02d}.mp4"
    fps = int(timeline["fps"])
    ff = subprocess.Popen(
        [
            "ffmpeg", "-y", "-loglevel", "error",
            "-f", "image2pipe", "-vcodec", "png", "-r", str(fps), "-i", "-",
            "-c:v", "libx264", "-preset", "medium", "-crf", "17",
            "-pix_fmt", "yuv420p", "-threads", "2", str(chunk_mp4),
        ],
        stdin=subprocess.PIPE,
    )
    t0 = time.perf_counter()
    errors = []
    with sync_playwright() as pw:
        browser, page, errors = open_page(pw, f"http://127.0.0.1:{port}/web3d/index.html", timeline)
        for f in range(start_f, end_f):
            t_sec = f / float(fps)
            b64 = page.evaluate("(t) => window.renderAtTime(t)", t_sec)
            ff.stdin.write(base64.b64decode(b64))
        browser.close()
    ff.stdin.close()
    ff.wait()
    elapsed = time.perf_counter() - t0
    return idx, end_f - start_f, elapsed, str(chunk_mp4), errors


def run_full_render(port: int, timeline: dict, workers: int):
    total_frames = int(timeline["total_frames"])
    chunks_dir = PROJ / "out" / "chunks"
    chunks_dir.mkdir(parents=True, exist_ok=True)
    for old in chunks_dir.glob("chunk_*.mp4"):
        old.unlink()

    step = (total_frames + workers - 1) // workers
    tasks = []
    for i in range(workers):
        sf = i * step
        ef = min(total_frames, (i + 1) * step)
        if sf < ef:
            tasks.append((i, sf, ef, port, timeline))

    t0 = time.perf_counter()
    results = []
    with ProcessPoolExecutor(max_workers=len(tasks)) as ex:
        for res in ex.map(render_worker, tasks):
            results.append(res)
            print(f"CHUNK_{res[0]:02d} frames={res[1]} time={res[2]:.1f}s errs={len(res[4])}")
    results.sort(key=lambda r: r[0])

    concat_txt = chunks_dir / "concat.txt"
    concat_txt.write_text(
        "\n".join(f"file '{Path(r[3]).as_posix()}'" for r in results) + "\n",
        encoding="utf-8",
    )
    raw_mp4 = PROJ / "out" / "video_raw.mp4"
    subprocess.check_call(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(concat_txt), "-c", "copy", str(raw_mp4)]
    )

    # Burn viral ASS captions + upscale cleanly to 1080x1920 + mux 48kHz master WAV
    ass_path = (PROJ / "assets" / "audio" / "subtitles.ass").as_posix().replace(":", r"\:")
    wav_path = PROJ / "assets" / "audio" / "master.wav"
    out_mp4 = PROJ / "out" / "Sample_Eiffel_Tower_Twice_30s_9x16_30fps.mp4"

    subprocess.check_call([
        "ffmpeg", "-y", "-loglevel", "error", "-threads", "4",
        "-i", str(raw_mp4), "-i", str(wav_path),
        "-vf", f"ass='{ass_path}',scale=1080:1920:flags=lanczos",
        "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-movflags", "+faststart", "-shortest", str(out_mp4),
    ])
    shutil.copy2(out_mp4, DELIVERY_MP4)
    print(f"FULL_RENDER_DONE in {time.perf_counter() - t0:.1f}s -> {DELIVERY_MP4}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--spot-check", action="store_true")
    ap.add_argument("--workers", type=int, default=4)
    args = ap.parse_args()

    timeline = json.loads((PROJ / "assets" / "audio" / "timeline.json").read_text(encoding="utf-8"))
    srv, port = start_server(PROJ)
    try:
        if args.spot_check:
            run_spot_check(port, timeline)
        else:
            run_full_render(port, timeline, args.workers)
    finally:
        srv.shutdown()


if __name__ == "__main__":
    main()
