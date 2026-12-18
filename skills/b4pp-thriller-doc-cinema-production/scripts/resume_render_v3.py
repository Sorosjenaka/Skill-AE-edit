"""Resume EP_REBRAND01 V3 16:9 render after server restart.
Keeps verified complete chunks (chunk_v3_0 = 3996 fr, chunk_v3_1 = 4676 fr), re-renders ONLY the interrupted
chunks 2 & 3, each split in half across 4 CPU-safe workers, then concat + mux with V3 master audio + cover.
"""
import json
import math
import subprocess
import time
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import render_video_rebrand01_v3_1080p as r

PROJ = r.PROJ_DIR
TEMP = PROJ / "temp_v3"
CNW = r.CNW


def frames_of(p: Path) -> int:
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=nb_frames",
                          "-of", "csv=p=0", str(p)], capture_output=True, text=True, creationflags=CNW).stdout.strip()
    try:
        return int(out)
    except ValueError:
        return -1


def main():
    t0 = time.time()
    rt = json.loads((PROJ / "retime_rebrand01.json").read_text(encoding="utf-8"))
    sd_meta = json.loads((PROJ / "audio" / "silence_drops.json").read_text(encoding="utf-8"))
    shots = rt["shots"]
    chunk_sz = math.ceil(len(shots) / 4)
    groups = [shots[i * chunk_sz:(i + 1) * chunk_sz] for i in range(4)]

    ordered = []
    tasks = []
    for gi, g in enumerate(groups):
        exp = sum(max(1, int(round(s["end"] * r.FPS)) - int(round(s["start"] * r.FPS))) for s in g)
        full = TEMP / f"chunk_v3_{gi}.mp4"
        if full.exists() and frames_of(full) == exp:
            print(f"[KEEP] chunk_v3_{gi} ({exp} frames verified)", flush=True)
            ordered.append(full)
            continue
        half = math.ceil(len(g) / 2)
        for hi, sub in enumerate((g[:half], g[half:])):
            out = TEMP / f"chunk_v3_{gi}{'ab'[hi]}.mp4"
            ordered.append(out)
            tasks.append((gi * 10 + hi, sub, sd_meta, 23, str(out)))
            print(f"[RENDER] {out.name}: {sub[0]['id']}..{sub[-1]['id']}", flush=True)

    if tasks:
        with ProcessPoolExecutor(max_workers=min(4, len(tasks))) as ex:
            for ci, nf, mp4 in ex.map(r.render_chunk, tasks):
                print(f"  [Done] {Path(mp4).name}: {nf} frames ({(time.time() - t0) / 60:.1f} min)", flush=True)

    concat_txt = TEMP / "concat_list_v3_resume.txt"
    concat_txt.write_text("\n".join(f"file '{p}'" for p in ordered), encoding="utf-8")
    video_only = TEMP / "video_only_v3_1080p.mp4"
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "warning", "-threads", "4", "-f", "concat", "-safe", "0",
                    "-i", str(concat_txt), "-c", "copy", str(video_only)], check=True, creationflags=CNW)

    final_mp4 = PROJ / "review" / "EP_REBRAND01_hotel_new_world_1986_16x9_1080p_30fps.mp4"
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "warning", "-threads", "4",
        "-i", str(video_only), "-i", str(PROJ / "audio" / "master_rebrand01_v3_final.wav"), "-i", str(r.THUMB_LOCK),
        "-map", "0:v:0", "-map", "1:a:0", "-map", "2:v:0", "-c:v:0", "copy",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
        "-c:v:1", "png", "-disposition:v:1", "attached_pic", "-movflags", "+faststart", str(final_mp4)
    ], check=True, creationflags=CNW)
    print(f"[RENDER 16:9 V3 DONE] {final_mp4.name} | {final_mp4.stat().st_size / 1048576:.2f} MB | frames={frames_of(video_only)} | {(time.time() - t0) / 60:.1f} min", flush=True)


if __name__ == "__main__":
    main()
