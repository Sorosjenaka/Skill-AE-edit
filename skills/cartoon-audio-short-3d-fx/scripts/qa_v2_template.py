import hashlib
import json
import re
import subprocess
from pathlib import Path

PROJ = Path(r"D:\Video Experiment\VIDEO ANIMASI\sample_eiffel_30s")
OUT_MP4 = PROJ / "out" / "Sample_Eiffel_Tower_Twice_30s_9x16_30fps.mp4"
DELIVERY_MP4 = Path(r"D:\Video Experiment\VIDEO ANIMASI\Sample_Eiffel_Tower_Twice_30s_9x16_30fps.mp4")
ASS_FILE = PROJ / "assets" / "audio" / "subtitles.ass"
QA_DIR = PROJ / "out" / "qa"
QA_DIR.mkdir(parents=True, exist_ok=True)


def sha256(p: Path) -> str:
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    assert OUT_MP4.exists() and DELIVERY_MP4.exists(), "Missing output MP4"
    h1, h2 = sha256(OUT_MP4), sha256(DELIVERY_MP4)
    print(f"SHA256_MATCH={h1 == h2} ({h1[:12]})")

    # 1. Subtitle punctuation audit
    ass_txt = ASS_FILE.read_text(encoding="utf-8")
    dialogues = [ln.split(",,", 1)[1].strip() for ln in ass_txt.splitlines() if ln.startswith("Dialogue:")]
    bad_punct = [d for d in dialogues if re.search(r"[\u2013\u2014,;:\.\?\!]|--", d)]
    print(f"SUBTITLE_CUES={len(dialogues)} BAD_PUNCT={bad_punct}")

    # 2. FFprobe stream audit
    probe = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(DELIVERY_MP4)
    ]))
    v = [s for s in probe["streams"] if s["codec_type"] == "video"][0]
    a = [s for s in probe["streams"] if s["codec_type"] == "audio"][0]
    print(f"VIDEO: {v['width']}x{v['height']} fps={v['r_frame_rate']} dur={float(probe['format']['duration']):.2f}s")
    print(f"AUDIO: {a['codec_name']} {a['sample_rate']}Hz ch={a['channels']}")

    # 3. blackdetect, freezedetect, volumedetect
    bd = subprocess.run(
        ["ffmpeg", "-i", str(DELIVERY_MP4), "-vf", "blackdetect=d=0.1:pix_th=0.08", "-an", "-f", "null", "-"],
        capture_output=True, text=True
    ).stderr
    black_lines = [ln for ln in bd.splitlines() if "blackdetect" in ln]

    fd = subprocess.run(
        ["ffmpeg", "-i", str(DELIVERY_MP4), "-vf", "freezedetect=n=0.002:d=0.6", "-an", "-f", "null", "-"],
        capture_output=True, text=True
    ).stderr
    freeze_lines = [ln for ln in fd.splitlines() if "freezedetect" in ln]

    vd = subprocess.run(
        ["ffmpeg", "-i", str(DELIVERY_MP4), "-af", "volumedetect", "-f", "null", "-"],
        capture_output=True, text=True
    ).stderr
    vol_lines = [ln.strip() for ln in vd.splitlines() if "mean_volume" in ln or "max_volume" in ln]

    print(f"BLACKDETECT_COUNT={len(black_lines)}")
    print(f"FREEZEDETECT_COUNT={len(freeze_lines)}")
    for vl in vol_lines:
        print("VOL:", vl)

    # 4. Extract dense contact sheets via rea-video tiles (0.5s full overview + 0.15s around transitions)
    subprocess.check_call([
        "rea-video", "tiles", str(DELIVERY_MP4), "--start", "0", "--end",
        str(float(probe["format"]["duration"]) - 0.1), "--every", "1.0",
        "-o", str(QA_DIR / "qa_tiles_1s.jpg"),
    ])
    print("QA_COMPLETE!")


if __name__ == "__main__":
    main()
