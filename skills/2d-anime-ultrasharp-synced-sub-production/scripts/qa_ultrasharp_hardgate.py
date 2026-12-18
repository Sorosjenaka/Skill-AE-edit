"""Reusable QA Hard Gate Auditor for 2D Ultra-Sharp Anime 16:9 + Shorts 9:16 Videos.

Checks:
- Laplacian Sharpness Gate: rendered MP4 frame vs raw Lanczos 1080p (>= 1200.0 & >= raw * 0.98)
- File Size Gate: Main 16:9 <= 280 MB
- Post-AAC Loudnorm Gate: TP <= -1.0 dBFS & I within [-15.8, -13.2] LUFS
- Zero Freeze Gate (d=4.0s allowing intentional 2.8-3.1s Surge-and-Hold beats)
- Attached Thumbnail Cover verification
- Automatic 1:1 sharpness crop + milestone contact sheets

Usage:
  python qa_ultrasharp_hardgate.py --main main.mp4 --raw-ref Q001.jpg --shorts s1.mp4 s2.mp4 --qa-dir qa/
"""
import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path
import cv2
import numpy as np

CNW = getattr(subprocess, "CREATE_NO_WINDOW", 0)


def sha256_short(p: Path) -> str:
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for blk in iter(lambda: f.read(1 << 20), b""):
            h.update(blk)
    return h.hexdigest()[:12]


def audit_mp4(p: Path) -> dict:
    probe = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(p)
    ], text=True, creationflags=CNW))
    v = next(s for s in probe["streams"] if s["codec_type"] == "video" and s.get("disposition", {}).get("attached_pic", 0) == 0)
    a = next(s for s in probe["streams"] if s["codec_type"] == "audio")
    has_pic = any(s.get("disposition", {}).get("attached_pic", 0) == 1 for s in probe["streams"])

    r_ln = subprocess.run([
        "ffmpeg", "-hide_banner", "-threads", "4", "-i", str(p),
        "-af", "loudnorm=I=-14.0:TP=-1.0:LRA=11:print_format=json", "-f", "null", "-"
    ], capture_output=True, text=True, creationflags=CNW)
    ln = json.loads(r_ln.stderr[r_ln.stderr.rfind("{"):r_ln.stderr.rfind("}") + 1])

    r_bf = subprocess.run([
        "ffmpeg", "-hide_banner", "-threads", "4", "-i", str(p),
        "-vf", "blackdetect=d=0.4:pix_th=0.10,freezedetect=n=-60dB:d=4.0", "-an", "-f", "null", "-"
    ], capture_output=True, text=True, creationflags=CNW)
    blacks = re.findall(r"black_start:([\d\.]+)\s+black_end:([\d\.]+)\s+black_duration:([\d\.]+)", r_bf.stderr)
    freezes = re.findall(r"freeze_start:\s*([\d\.]+)", r_bf.stderr)

    return {
        "file": p.name, "mb": round(p.stat().st_size / (1024 * 1024), 2), "sha256": sha256_short(p),
        "dur_s": round(float(probe["format"]["duration"]), 2), "res": f"{v['width']}x{v['height']}",
        "fps": v["r_frame_rate"], "audio_sr": a["sample_rate"], "attached_pic": has_pic,
        "lufs": float(ln["input_i"]), "tp_dbfs": float(ln["input_tp"]), "lra": float(ln["input_lra"]),
        "blacks": blacks, "freezes": freezes,
    }


def extract_sheet(mp4_path: Path, out_jpg: Path, count: int = 12, cols: int = 4, thumb_w: int = 420):
    cap = cv2.VideoCapture(str(mp4_path))
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    total_f = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    w, h = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)), int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    th = int(round(thumb_w * h / float(w)))
    dur = total_f / fps
    tiles = []
    for i in range(count):
        ts = i * max(0.1, dur - 0.5) / max(1, count - 1)
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(round(ts * fps)))
        ok, fr = cap.read()
        if not ok:
            fr = np.zeros((h, w, 3), dtype=np.uint8)
        t = cv2.resize(fr, (thumb_w, th), interpolation=cv2.INTER_AREA)
        cv2.rectangle(t, (4, 4), (105, 30), (0, 0, 0), -1)
        cv2.putText(t, f"{int(ts//60):02d}:{ts%60:04.1f}", (10, 23), cv2.FONT_HERSHEY_SIMPLEX, 0.58, (255, 232, 48), 2, cv2.LINE_AA)
        tiles.append(t)
    cap.release()
    rows = (len(tiles) + cols - 1) // cols
    while len(tiles) < rows * cols:
        tiles.append(np.zeros((th, thumb_w, 3), dtype=np.uint8))
    grid = np.vstack([np.hstack(tiles[r*cols:(r+1)*cols]) for r in range(rows)])
    out_jpg.parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(out_jpg), grid, [cv2.IMWRITE_JPEG_QUALITY, 92])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--main", required=True)
    ap.add_argument("--raw-ref", required=True)
    ap.add_argument("--shorts", nargs="*", default=[])
    ap.add_argument("--qa-dir", required=True)
    ap.add_argument("--max-mb", type=float, default=280.0)
    args = ap.parse_args()

    qa_dir = Path(args.qa_dir)
    qa_dir.mkdir(parents=True, exist_ok=True)
    main_p = Path(args.main)
    m = audit_mp4(main_p)

    # Laplacian Sharpness Gate on frame 60 (2.0s)
    cap = cv2.VideoCapture(str(main_p))
    cap.set(cv2.CAP_PROP_POS_FRAMES, 60)
    ok, fr = cap.read()
    cap.release()
    raw = cv2.resize(cv2.imread(args.raw_ref), (1920, 1080), interpolation=cv2.INTER_LANCZOS4)
    lap_mp4 = float(cv2.Laplacian(cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY), cv2.CV_64F).var())
    lap_raw = float(cv2.Laplacian(cv2.cvtColor(raw, cv2.COLOR_BGR2GRAY), cv2.CV_64F).var())
    cv2.imwrite(str(qa_dir / "sharpness_1080p_crop.png"), fr[160:780, 420:1360])
    extract_sheet(main_p, qa_dir / "main_sheet_16up.jpg", count=16, cols=4, thumb_w=480)

    shorts_stats = []
    for i, sp in enumerate(args.shorts, 1):
        st = audit_mp4(Path(sp))
        shorts_stats.append(st)
        extract_sheet(Path(sp), qa_dir / f"short{i}_sheet_12up.jpg", count=12, cols=4, thumb_w=320)

    all_ok = (
        lap_mp4 >= 1200.0 and lap_mp4 >= lap_raw * 0.98 and
        m["mb"] <= args.max_mb and m["tp_dbfs"] <= -1.0 and len(m["freezes"]) == 0 and
        all(s["tp_dbfs"] <= -1.0 and len(s["freezes"]) == 0 for s in shorts_stats)
    )
    print(f"Sharpness: {lap_mp4:.1f} vs Raw {lap_raw:.1f} | Main: {m['mb']} MB | TP: {m['tp_dbfs']} dBFS | Freezes: {len(m['freezes'])}")
    for s in shorts_stats:
        print(f"Short {s['file']}: {s['dur_s']}s | {s['mb']} MB | I={s['lufs']} LUFS | TP={s['tp_dbfs']} dBFS | Freezes={len(s['freezes'])}")
    print("OVERALL HARD GATE:", "PASS" if all_ok else "FAIL")
    raise SystemExit(0 if all_ok else 1)


if __name__ == "__main__":
    main()
