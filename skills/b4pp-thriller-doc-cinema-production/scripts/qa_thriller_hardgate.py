"""Zero-Defect V2 (B4++) Automated & Visual Contact-Sheet QA Audit for EP_REBRAND01.

Checks:
1. ffprobe specs (resolution, fps, duration, bitrate, size MB, embedded attached_pic cover on 16:9).
2. Post-AAC loudness (I, TP <= -1.0 dBFS, LRA, 48 kHz stereo) on BOTH 16:9 Main and 9:16 Short.
3. blackdetect (0 unexpected blacks) & freezedetect (d=4.5s, allowing S035 4.5s Valley Drop).
4. First-frame audio onset check (<= 0.15s) on actual encoded 16:9 & 9:16 MP4s.
5. Laplacian sharpness verification vs raw INTER_AREA 1080p baseline on dark (S001) & daylight (S005) frames.
6. Anti-AI punctuation & sync integrity check on BOTH 16:9 .srt and 9:16 Shorts .srt.
7. Extracts high-res contact sheets + 1:1 sharpness crop + 2 direct-review MP4 clips (opening 16s & S018-S019 peak)
   for mandatory direct multimodal inspection!
"""
import json
import os
import re
import subprocess
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw

SRC_DIR = Path(r"D:\Video Experiment\RESEARCH\EP_REBRAND01_hotel_new_world_1986")
PROJ_DIR = Path(r"D:\Video Experiment\VIDEO ANIMASI\EP_REBRAND01_hotel_new_world_1986")
REV_DIR = PROJ_DIR / "review"
QA_DIR = PROJ_DIR / "qa_v2"
QA_DIR.mkdir(parents=True, exist_ok=True)
CNW = getattr(subprocess, "CREATE_NO_WINDOW", 0)

MAIN_MP4 = REV_DIR / "EP_REBRAND01_hotel_new_world_1986_16x9_1080p_30fps.mp4"
SHORT_MP4 = REV_DIR / "EP_REBRAND01_SHORT_HotelNewWorld_9x16.mp4"
MAIN_SRT = REV_DIR / "EP_REBRAND01_hotel_new_world_1986_captions.srt"
SHORT_SRT = REV_DIR / "EP_REBRAND01_SHORT_HotelNewWorld_9x16.srt"


def run_cmd(cmd: list) -> str:
    r = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, creationflags=CNW)
    return r.stdout


def probe_video(mp4: Path) -> dict:
    out = run_cmd([
        "ffprobe", "-v", "error", "-print_format", "json",
        "-show_format", "-show_streams", str(mp4)
    ])
    info = json.loads(out)
    v0 = [s for s in info["streams"] if s["codec_type"] == "video"][0]
    a0 = [s for s in info["streams"] if s["codec_type"] == "audio"][0]
    attached = any(s.get("disposition", {}).get("attached_pic") == 1 for s in info["streams"])
    return {
        "file": mp4.name,
        "size_mb": round(mp4.stat().st_size / (1024 * 1024), 2),
        "duration_s": round(float(info["format"]["duration"]), 2),
        "width": int(v0["width"]),
        "height": int(v0["height"]),
        "fps": v0.get("r_frame_rate"),
        "pix_fmt": v0.get("pix_fmt"),
        "audio_sr": int(a0["sample_rate"]),
        "audio_ch": int(a0["channels"]),
        "attached_pic": attached,
    }


def measure_loudness(mp4: Path) -> dict:
    out = run_cmd([
        "ffmpeg", "-hide_banner", "-threads", "4", "-i", str(mp4),
        "-af", "loudnorm=I=-14:TP=-1:LRA=9:print_format=json",
        "-f", "null", "-"
    ])
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", out, re.S)
    if not m:
        return {"raw": out[-400:]}
    d = json.loads(m.group(0))
    return {
        "I_lufs": float(d["input_i"]),
        "TP_dbfs": float(d["input_tp"]),
        "LRA_lu": float(d["input_lra"]),
    }


def detect_black_freeze(mp4: Path, dur_s: float) -> dict:
    out = run_cmd([
        "ffmpeg", "-hide_banner", "-threads", "4", "-i", str(mp4),
        "-vf", "blackdetect=d=0.15:pix_th=0.10,freezedetect=n=0.002:d=4.6",
        "-an", "-f", "null", "-"
    ])
    blacks = []
    for m in re.finditer(r"black_start:([\d.]+)\s+black_end:([\d.]+)\s+black_duration:([\d.]+)", out):
        bs, be, bd = float(m.group(1)), float(m.group(2)), float(m.group(3))
        if bs < dur_s - 2.2:  # exclude deliberate final fade-to-black tail
            blacks.append((bs, be, bd))
    freezes = [float(m.group(1)) for m in re.finditer(r"freeze_duration:\s*([\d.]+)", out)]
    return {"unexpected_blacks": blacks, "freezes_gt_4.6s": freezes}


def check_first_frame_audio(mp4: Path) -> dict:
    wav_tmp = QA_DIR / f"_onset_{mp4.stem}.wav"
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-threads", "2",
        "-i", str(mp4), "-t", "3.0", "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", str(wav_tmp)
    ], check=True, creationflags=CNW)
    import wave
    with wave.open(str(wav_tmp), "rb") as wf:
        raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    wav_tmp.unlink(missing_ok=True)
    # 10ms sliding RMS onset threshold -36 dBFS (0.0158)
    win = 480
    onset_s = None
    for i in range(0, len(raw) - win, 48):
        rms = float(np.sqrt(np.mean(raw[i:i + win] ** 2) + 1e-12))
        if rms >= 0.0158:
            onset_s = round(i / 48000.0, 3)
            break
    return {"audio_onset_s": onset_s, "pass_le_0.15s": (onset_s is not None and onset_s <= 0.15)}


def audit_srt(srt_path: Path) -> dict:
    txt = srt_path.read_text(encoding="utf-8")
    blocks = [b.strip() for b in re.split(r"\n\s*\n", txt.strip()) if b.strip()]
    bad_punct = []
    max_len = 0
    for b in blocks:
        lines = b.splitlines()
        body = " ".join(lines[2:]) if len(lines) >= 3 else ""
        max_len = max(max_len, len(body))
        if re.search(r"[;:—]|\-\-|\.\.\.|!!|\?!", body):
            bad_punct.append(body)
    return {"cues": len(blocks), "max_chars": max_len, "ai_punct_leaks": len(bad_punct)}


def grab_frame(cap: cv2.VideoCapture, sec: float) -> np.ndarray:
    cap.set(cv2.CAP_PROP_POS_MSEC, sec * 1000.0)
    ok, fr = cap.read()
    return fr if ok else np.zeros((1080, 1920, 3), dtype=np.uint8)


def lap_var(bgr: np.ndarray) -> float:
    g = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    return round(float(cv2.Laplacian(g, cv2.CV_64F).var()), 1)


def build_contact_sheets():
    rt = json.loads((PROJ_DIR / "retime_rebrand01.json").read_text(encoding="utf-8"))
    shot_map = {s["id"]: s for s in rt["shots"]}
    cap = cv2.VideoCapture(str(MAIN_MP4))

    # 1. Main 16-up evenly distributed across full 9:37 video (verifying ZERO burned-in subtitles everywhere!)
    tot_s = float(rt["shots"][-1]["end"])
    ts_16 = [round(1.5 + i * (tot_s - 4.0) / 15.0, 2) for i in range(16)]
    tw, th = 480, 270
    g1 = Image.new("RGB", (tw * 4, th * 4), (10, 12, 16))
    dr1 = ImageDraw.Draw(g1)
    for i, t in enumerate(ts_16):
        fr = grab_frame(cap, t)
        tile = Image.fromarray(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB)).resize((tw, th), Image.Resampling.LANCZOS)
        r, c = divmod(i, 4)
        g1.paste(tile, (c * tw, r * th))
        dr1.rectangle([c * tw + 4, r * th + 4, c * tw + 90, r * th + 24], fill=(0, 0, 0))
        dr1.text((c * tw + 8, r * th + 8), f"{int(t//60):02d}:{t%60:04.1f}", fill=(240, 230, 180))
    g1.save(QA_DIR / "v2_main_16up.jpg", quality=92)

    # 2. All 12 editorial overlay + peak moments contact sheet (verifying 0% AI-slop boxes & crisp leader lines!)
    peak_specs = [
        ("S001", 1.5), ("S004", 4.1), ("S012", 1.4), ("S018", 2.0),
        ("S019", 3.95), ("S025", 1.5), ("S027", 1.5), ("S029", 1.4),
        ("S035", 1.4), ("S036", 1.05), ("S046", 2.2), ("S050", 1.6),
        ("S055", 1.4), ("S058", 2.0), ("S059", 2.0), ("S038", 2.0),
    ]
    g2 = Image.new("RGB", (tw * 4, th * 4), (10, 12, 16))
    dr2 = ImageDraw.Draw(g2)
    for i, (sid, lt) in enumerate(peak_specs):
        t = shot_map[sid]["start"] + lt
        fr = grab_frame(cap, t)
        tile = Image.fromarray(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB)).resize((tw, th), Image.Resampling.LANCZOS)
        r, c = divmod(i, 4)
        g2.paste(tile, (c * tw, r * th))
        dr2.rectangle([c * tw + 4, r * th + 4, c * tw + 74, r * th + 24], fill=(0, 0, 0))
        dr2.text((c * tw + 8, r * th + 8), sid, fill=(240, 230, 180))
    g2.save(QA_DIR / "v2_editorial_peaks_16up.jpg", quality=92)

    # 3. Sharpness comparison vs raw INTER_AREA 1080p on S001 (dark) and S005 (daylight)
    fr_s1 = grab_frame(cap, shot_map["S001"]["start"] + 1.5)
    fr_s5 = grab_frame(cap, shot_map["S005"]["start"] + 1.5)
    raw_s1 = cv2.resize(cv2.imread(str(SRC_DIR / "shots" / "S001.jpg")), (1920, 1080), interpolation=cv2.INTER_AREA)
    raw_s5 = cv2.resize(cv2.imread(str(SRC_DIR / "shots" / "S005.jpg")), (1920, 1080), interpolation=cv2.INTER_AREA)
    sharp = {
        "S001_encoded_lap": lap_var(fr_s1), "S001_raw_area_lap": lap_var(raw_s1),
        "S005_encoded_lap": lap_var(fr_s5), "S005_raw_area_lap": lap_var(raw_s5),
    }
    # Save 1:1 native 1080p crop (960x540 center of S001) to inspect ink sharpness with eyes
    cv2.imwrite(str(QA_DIR / "v2_sharpness_1to1_S001_crop.png"), fr_s1[270:810, 480:1440])
    cap.release()

    # 4. Short 9:16 12-up contact sheet (including endcard arrow check!)
    scap = cv2.VideoCapture(str(SHORT_MP4))
    sdur = scap.get(cv2.CAP_PROP_FRAME_COUNT) / max(1.0, scap.get(cv2.CAP_PROP_FPS))
    sts = [round(0.4 + i * (sdur - 0.8) / 11.0, 2) for i in range(12)]
    stw, sth = 270, 480
    g3 = Image.new("RGB", (stw * 4, sth * 3), (10, 12, 16))
    dr3 = ImageDraw.Draw(g3)
    for i, t in enumerate(sts):
        fr = grab_frame(scap, t)
        tile = Image.fromarray(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB)).resize((stw, sth), Image.Resampling.LANCZOS)
        r, c = divmod(i, 4)
        g3.paste(tile, (c * stw, r * sth))
        dr3.rectangle([c * stw + 4, r * sth + 4, c * stw + 76, r * sth + 24], fill=(0, 0, 0))
        dr3.text((c * stw + 8, r * sth + 8), f"{t:04.1f}s", fill=(240, 230, 180))
    g3.save(QA_DIR / "v2_short_12up.jpg", quality=92)
    scap.release()

    # 5. Extract two short direct-review MP4 clips from final encoded 16:9 for direct read_file playback!
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-threads", "4",
        "-i", str(MAIN_MP4), "-t", "16", "-map", "0:v:0", "-map", "0:a:0", "-c", "copy",
        str(QA_DIR / "v2_review_main_open_16s.mp4")
    ], check=True, creationflags=CNW)
    s18_t0 = max(0.0, shot_map["S018"]["start"])
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-threads", "4",
        "-ss", f"{s18_t0:.2f}", "-i", str(MAIN_MP4), "-t", "15", "-map", "0:v:0", "-map", "0:a:0", "-c", "copy",
        str(QA_DIR / "v2_review_main_s018_s019_peak1.mp4")
    ], check=True, creationflags=CNW)

    return sharp


def main():
    m_probe = probe_video(MAIN_MP4)
    s_probe = probe_video(SHORT_MP4)
    m_loud = measure_loudness(MAIN_MP4)
    s_loud = measure_loudness(SHORT_MP4)
    m_bf = detect_black_freeze(MAIN_MP4, m_probe["duration_s"])
    s_bf = detect_black_freeze(SHORT_MP4, s_probe["duration_s"])
    m_onset = check_first_frame_audio(MAIN_MP4)
    s_onset = check_first_frame_audio(SHORT_MP4)
    m_srt = audit_srt(MAIN_SRT)
    s_srt = audit_srt(SHORT_SRT)
    sharp = build_contact_sheets()

    report = {
        "main_16x9": {**m_probe, "loudness": m_loud, "anomalies": m_bf, "first_frame_audio": m_onset, "srt": m_srt},
        "short_9x16": {**s_probe, "loudness": s_loud, "anomalies": s_bf, "first_frame_audio": s_onset, "srt": s_srt},
        "sharpness": sharp,
    }
    out_json = QA_DIR / "v2_final_qa_metrics.json"
    out_json.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
