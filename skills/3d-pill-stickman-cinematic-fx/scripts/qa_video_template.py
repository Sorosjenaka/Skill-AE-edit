import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import sys


def sha256_file(p: Path) -> str:
    """Compute SHA-256 hex digest in 1 MB streaming chunks."""
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def run_ffmpeg_filter(path: Path, vf_or_af: str, audio: bool = False) -> str:
    """Run an FFmpeg null-sink video/audio analysis filter and return stderr diagnostics."""
    cmd = ["ffmpeg", "-hide_banner", "-i", str(path), "-threads", "4"]
    if audio:
        cmd += ["-vn", "-af", vf_or_af, "-f", "null", "-"]
    else:
        cmd += ["-an", "-vf", vf_or_af, "-f", "null", "-"]
    res = subprocess.run(cmd, capture_output=True, text=True)
    return res.stderr


def parse_transitions(spec: str):
    """Parse 'label:start:end,label2:s2:e2' CLI string into transition tuples."""
    out = []
    for item in spec.split(","):
        item = item.strip()
        if not item:
            continue
        parts = item.split(":")
        if len(parts) != 3:
            raise ValueError(f"Invalid transition spec '{item}', expected label:start:end")
        out.append((parts[0], float(parts[1]), float(parts[2])))
    return out


def main():
    parser = argparse.ArgumentParser(description="Hard-gate QA checker & contact-sheet extractor for 3D Stickman Shorts")
    parser.add_argument("--mp4", required=True, help="Final rendered MP4 path")
    parser.add_argument("--ass", default="", help="Optional ASS subtitle path for text cleanliness check")
    parser.add_argument("--qa-dir", default="", help="Output directory for JPEG contact sheets")
    parser.add_argument("--root-copy", default="", help="Optional mirrored MP4 copy to assert identical SHA-256")
    parser.add_argument("--transitions", default="", help="Optional 'name:start:end,...' ranges for 0.15s sheets")
    args = parser.parse_args()

    mp4_out = Path(args.mp4).resolve()
    if not mp4_out.exists():
        print(f"MISSING_MP4: {mp4_out}", file=sys.stderr)
        sys.exit(1)

    qa_dir = Path(args.qa_dir).resolve() if args.qa_dir else mp4_out.parent / "qa"
    qa_dir.mkdir(parents=True, exist_ok=True)
    for old in qa_dir.glob("*.jpg"):
        old.unlink()

    h_out = sha256_file(mp4_out)
    if args.root_copy:
        mp4_root = Path(args.root_copy).resolve()
        if not mp4_root.exists():
            print(f"MISSING_ROOT_COPY: {mp4_root}", file=sys.stderr)
            sys.exit(1)
        h_root = sha256_file(mp4_root)
        assert h_out == h_root, f"HASH_MISMATCH out={h_out} root={h_root}"

    # 1. Stream & format verification
    probe_raw = subprocess.check_output([
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_format", "-show_streams", str(mp4_out),
    ], text=True)
    probe = json.loads(probe_raw)
    vstream = next(s for s in probe["streams"] if s["codec_type"] == "video")
    astream = next(s for s in probe["streams"] if s["codec_type"] == "audio")
    dur = float(probe["format"]["duration"])
    print(
        f"FFPROBE width={vstream['width']} height={vstream['height']} "
        f"fps={vstream['r_frame_rate']} vcodec={vstream['codec_name']} "
        f"acodec={astream['codec_name']} sr={astream['sample_rate']} "
        f"dur={dur:.3f}s size_mb={mp4_out.stat().st_size / 1048576:.2f} sha256={h_out[:12]}"
    )

    # 2. Subtitle text cleanliness check (zero AI punctuation, concise 1-2 words)
    if args.ass:
        ass_path = Path(args.ass).resolve()
        ass_lines = ass_path.read_text(encoding="utf-8").splitlines()
        dialogues = [ln for ln in ass_lines if ln.startswith("Dialogue:")]
        bad_punct = []
        word_counts = []
        banned = ["—", "–", "--", "...", ",", ":", ";"]
        for idx, ln in enumerate(dialogues, 1):
            txt = ln.split(",", 9)[-1]
            for b in banned:
                if b in txt:
                    bad_punct.append((idx, b, txt))
            word_counts.append(len(txt.split()))
        max_w = max(word_counts) if word_counts else 0
        print(f"SUBTITLES cues={len(dialogues)} max_words={max_w} bad_punct={bad_punct}")
        assert not bad_punct, f"BAD_SUBTITLE_PUNCT: {bad_punct}"

    # 3. Audio loudness check
    vol_log = run_ffmpeg_filter(mp4_out, "volumedetect", audio=True)
    vol_lines = [l.strip() for l in vol_log.splitlines() if "mean_volume" in l or "max_volume" in l]
    print("AUDIO_VOL:", " | ".join(vol_lines))

    # 4. Black frame & freeze detect
    blk_log = run_ffmpeg_filter(mp4_out, "blackdetect=d=0.15:pix_th=0.10", audio=False)
    black_hits = [l.strip() for l in blk_log.splitlines() if "blackdetect" in l]
    print(f"BLACKDETECT count={len(black_hits)} hits={black_hits}")

    frz_log = run_ffmpeg_filter(mp4_out, "freezedetect=n=0.0005:d=0.8", audio=False)
    freeze_hits = [l.strip() for l in frz_log.splitlines() if "freezedetect" in l]
    print(f"FREEZEDETECT lines={len(freeze_hits)}")
    for ln in freeze_hits:
        print("  ", ln)

    # 5. Full 0.5s tiled contact sheets (5x5 @ 240x426 per tile, 8px gutter so frames stay separated)
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(mp4_out),
        "-vf", "fps=2,scale=240:426,drawtext=text='%{pts\\:hms}':x=8:y=8:fontsize=18:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=5x5:padding=8:color=black",
        "-threads", "4",
        str(qa_dir / "sheet_%02d.jpg"),
    ], check=True)

    # 6. Fine 0.15s transition contact sheets
    for name, ts, te in parse_transitions(args.transitions):
        subprocess.run([
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-ss", f"{ts:.2f}", "-to", f"{te:.2f}",
            "-i", str(mp4_out),
            "-vf", "fps=6.67,scale=240:426,drawtext=text='%{pts\\:hms}':x=6:y=6:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=6x2:padding=8:color=black",
            "-threads", "4",
            str(qa_dir / f"trans_{name}.jpg"),
        ], check=True)

    sheets = sorted(qa_dir.glob("*.jpg"))
    print(f"QA_SHEETS_OK total={len(sheets)}: {[s.name for s in sheets]}")


if __name__ == "__main__":
    main()
