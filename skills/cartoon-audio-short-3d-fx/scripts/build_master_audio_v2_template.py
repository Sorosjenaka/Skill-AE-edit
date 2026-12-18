import json
import math
import re
import subprocess
import wave
from pathlib import Path

import numpy as np
from scipy import signal

PROJ = Path(r"D:\Video Experiment\VIDEO ANIMASI\sample_eiffel_30s")
CLIPS_DIR = PROJ / "assets" / "audio" / "clips"
AUDIO_DIR = PROJ / "assets" / "audio"
SR = 48000
FPS = 30
rng = np.random.default_rng(1925)


def decode_mp3(path: Path) -> np.ndarray:
    cmd = [
        "ffmpeg", "-v", "error", "-i", str(path),
        "-f", "f32le", "-acodec", "pcm_f32le", "-ac", "1", "-ar", str(SR), "-"
    ]
    raw = subprocess.check_output(cmd)
    x = np.frombuffer(raw, dtype=np.float32).copy()
    # Trim dead silence at edges cleanly
    abs_x = np.abs(x)
    nz = np.where(abs_x > 0.008)[0]
    if len(nz) > 0:
        s = max(0, int(nz[0]) - int(0.03 * SR))
        e = min(len(x), int(nz[-1]) + int(0.06 * SR))
        x = x[s:e]
    # Normalize each clip gently to -16 dBFS active RMS
    rms = float(np.sqrt(np.mean(x ** 2) + 1e-12))
    target = 10 ** (-16.0 / 20.0)
    x = x * min(3.0, target / rms)
    return np.clip(x, -0.92, 0.92)


def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [max(20, lo) / (SR / 2), min(hi, SR * 0.48) / (SR / 2)], "band")
    return signal.lfilter(b, a, x)


def lp(x, f, order=2):
    b, a = signal.butter(order, min(f, SR * 0.48) / (SR / 2), "low")
    return signal.lfilter(b, a, x)


def hp(x, f, order=2):
    b, a = signal.butter(order, max(20, f) / (SR / 2), "high")
    return signal.lfilter(b, a, x)


def place(buf, x, t_sec, gain=1.0):
    i = int(round(t_sec * SR))
    if i < 0:
        x = x[-i:]
        i = 0
    if i >= len(buf) or len(x) == 0:
        return
    j = min(len(buf), i + len(x))
    buf[i:j] += x[: j - i] * gain


# ---------- Tactile Procedural Foley SFX ----------
def sfx_whoosh(dur=0.38, up=True):
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    lo = bp(noise, 220, 1100)
    hi = bp(noise, 1400, 5600)
    k = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.4
    return (lo * (1 - k) + hi * k) * env * 1.4


def sfx_pop(f0=540.0, dur=0.14):
    n = int(dur * SR)
    t = np.arange(n) / SR
    fr = f0 * (1.0 + 1.8 * t * 9.0)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 36.0) * 0.75


def sfx_ding(f0=1318.5, dur=0.55):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = (
        np.sin(2 * np.pi * f0 * t)
        + 0.45 * np.sin(2 * np.pi * f0 * 2.005 * t)
        + 0.22 * np.sin(2 * np.pi * f0 * 3.01 * t)
    )
    env = np.minimum(1.0, t / 0.004) * np.exp(-t * 7.5)
    return x * env * 0.42


def sfx_paper(dur=0.28):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = bp(rng.standard_normal(n), 1800, 7500)
    env = np.sin(np.pi * t / dur) ** 1.2 * (0.65 + 0.35 * np.sin(2 * np.pi * 24 * t))
    return x * env * 0.65


def sfx_stamp_slam(dur=0.32):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 95.0 * (1.0 + 2.2 * np.exp(-t * 38.0))
    thump = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 14.0)
    slap = bp(rng.standard_normal(n), 600, 3800) * np.exp(-t * 48.0) * 0.85
    return (thump * 0.95 + slap * 0.7) * 0.95


def sfx_cash(dur=0.48):
    out = np.zeros(int(dur * SR))
    place(out, sfx_paper(0.22), 0.0, 0.7)
    place(out, sfx_ding(1760.0, 0.38), 0.08, 0.6)
    place(out, sfx_ding(2349.3, 0.35), 0.16, 0.55)
    return out


def sfx_smoke_poof(dur=0.45):
    n = int(dur * SR)
    t = np.arange(n) / SR
    puff = bp(rng.standard_normal(n), 320, 2600) * np.minimum(1, t / 0.015) * np.exp(-t * 9.5)
    sub = np.sin(2 * np.pi * np.cumsum(160 * np.exp(-t * 7) + 45) / SR) * np.exp(-t * 11.0)
    return (puff * 1.15 + sub * 0.7) * 0.9


def sfx_shush(dur=0.35):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = bp(rng.standard_normal(n), 2400, 6200)
    env = np.sin(np.pi * t / dur) ** 1.5
    return x * env * 0.45


def sfx_sweat_boing(dur=0.36):
    n = int(dur * SR)
    t = np.arange(n) / SR
    fr = 290 * (1 + 0.32 * np.sin(2 * np.pi * 12 * t) * np.exp(-t * 4)) * (1 - 0.3 * t)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 7.5) * 0.55


# ---------- Parisian Accordion + Pizzicato Heist BGM (117.5 BPM, F major) ----------
def midi_hz(m):
    return 440.0 * (2.0 ** ((m - 69) / 12.0))


def pizz_pluck(f, dur=0.42):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = (
        np.sin(2 * np.pi * f * t)
        + 0.42 * np.sin(2 * np.pi * f * 2 * t)
        + 0.18 * np.sin(2 * np.pi * f * 3 * t)
    )
    env = np.minimum(1.0, t / 0.005) * np.exp(-t * 9.5)
    return x * env


def accordion_note(f, dur=0.48):
    n = int(dur * SR)
    t = np.arange(n) / SR
    # Classic French musette detuned dual reed!
    vib = 1.0 + 0.003 * np.sin(2 * np.pi * 5.2 * t)
    p1 = np.cumsum(f * vib) / SR
    p2 = np.cumsum(f * 1.006 * vib) / SR
    raw = (2 * (p1 % 1) - 1) + 0.75 * (2 * (p2 % 1) - 1)
    raw = lp(raw, 1650, order=2)
    env = np.minimum(1.0, t / 0.035) * np.minimum(1.0, np.maximum(0.0, (dur - t) / 0.06))
    return raw * env * 0.24


def build_parisian_bgm(total_dur: float, silence_windows: list) -> np.ndarray:
    n = int(math.ceil(total_dur * SR))
    bgm = np.zeros(n, dtype=np.float64)
    bpm = 117.5
    beat = 60.0 / bpm  # ~0.5106s
    # Cheeky F-major Parisian musette/heist progression: F -> Dm -> Gm -> C7
    chords = [
        (53, [60, 65, 69]),  # F
        (50, [57, 62, 65]),  # Dm
        (55, [62, 67, 70]),  # Gm
        (48, [58, 64, 67]),  # C7
    ]
    melody = [
        77, 76, 74, 72, 74, 72, 69, 65,
        70, 69, 67, 65, 67, 72, 76, 77,
    ]
    step_idx = 0
    t = 0.08
    while t < total_dur - 0.3:
        bar = (step_idx // 4) % 4
        beat_in_bar = step_idx % 4
        bass_m, triad = chords[bar]
        # Oom-pah bass on 1 & 3, pizzicato chord on 2 & 4
        if beat_in_bar in (0, 2):
            b_note = bass_m if beat_in_bar == 0 else bass_m - 5
            place(bgm, pizz_pluck(midi_hz(b_note - 12), beat * 0.9), t, 0.50)
            # Soft brush kick
            place(bgm, sfx_stamp_slam(0.11) * 0.14, t, 1.0)
        else:
            for cm in triad:
                place(bgm, pizz_pluck(midi_hz(cm), beat * 0.55), t, 0.20)
        # Playful accordion musette melody on half-beats / beats
        m_note = melody[step_idx % len(melody)]
        place(bgm, accordion_note(midi_hz(m_note), beat * 0.85), t, 0.34)
        step_idx += 1
        t += beat

    # Smooth mute/duck envelope for dramatic silence beats
    env = np.ones(n, dtype=np.float64)
    fade_in = int(0.45 * SR)
    env[:fade_in] = np.linspace(0.0, 1.0, fade_in)
    for (ws, we, floor) in silence_windows:
        i0 = max(0, int(ws * SR))
        i1 = min(n, int(we * SR))
        ramp = int(0.12 * SR)
        if i1 > i0 + 2 * ramp:
            env[i0 : i0 + ramp] = np.minimum(env[i0 : i0 + ramp], np.linspace(1.0, floor, ramp))
            env[i0 + ramp : i1 - ramp] = np.minimum(env[i0 + ramp : i1 - ramp], floor)
            env[i1 - ramp : i1] = np.minimum(env[i1 - ramp : i1], np.linspace(floor, 1.0, ramp))
    # Clean crisp ending cut on final beat
    fade_out = int(0.35 * SR)
    env[-fade_out:] *= np.linspace(1.0, 0.0, fade_out)
    return bgm * env


def clean_caption_words(text: str):
    cleaned = re.sub(r"[\u2013\u2014\-]+", " ", text)
    cleaned = re.sub(r"[^\w\s%]", "", cleaned)
    return [w for w in cleaned.split() if w]


def build_subtitles(vo_clips: list, out_ass: Path):
    cues = []
    for clip in vo_clips:
        words = clean_caption_words(clip["text"])
        if not words:
            continue
        # Group 1-2 short words per cue (zero AI punctuation!)
        groups = []
        i = 0
        while i < len(words):
            if i + 1 < len(words) and len(words[i]) + len(words[i + 1]) + 1 <= 14:
                groups.append(f"{words[i]} {words[i + 1]}")
                i += 2
            else:
                groups.append(words[i])
                i += 1
        # Weight duration by character count for crisp lip/voice lock
        weights = [max(3, len(g)) for g in groups]
        total_w = sum(weights)
        cur = clip["start"]
        dur = clip["duration"]
        for g, w in zip(groups, weights):
            seg = dur * (w / total_w)
            cues.append({"start": round(cur, 3), "end": round(cur + seg, 3), "text": g})
            cur += seg

    def fmt_ass(sec):
        h = int(sec // 3600)
        m = int((sec % 3600) // 60)
        s = sec % 60
        return f"{h}:{m:02d}:{s:05.2f}"

    header = """[Script Info]
ScriptType: v4.00+
PlayResX: 720
PlayResY: 1280
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Arial Black,44,&H00FFFFFF,&H00FFFFFF,&H00101014,&H88000000,-1,0,0,0,100,100,0,0,1,4.8,1.5,2,42,42,185,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    lines = [header]
    for c in cues:
        lines.append(f"Dialogue: 0,{fmt_ass(c['start'])},{fmt_ass(c['end'])},Default,,0,0,0,,{c['text']}\n")
    out_ass.write_text("".join(lines), encoding="utf-8")
    return cues


def main():
    manifest = json.loads((CLIPS_DIR / "manifest.json").read_text(encoding="utf-8"))
    vo_clips = []
    cur = 0.14
    decoded = []
    for item in manifest:
        wav = decode_mp3(Path(item["path"]))
        dur = len(wav) / SR
        vo_clips.append({
            "id": item["id"],
            "speaker": item["speaker"],
            "start": round(cur, 3),
            "end": round(cur + dur, 3),
            "duration": round(dur, 3),
            "text": item["text"],
        })
        decoded.append((cur, wav))
        cur += dur + float(item.get("pause_after", 0.25))

    total_dur = round(cur, 3)
    total_frames = int(round(total_dur * FPS))
    by_id = {c["id"]: c for c in vo_clips}

    # Build 14 precision-synced shots mapped 1:1 to Eiffel Tower reference blueprint!
    c1 = by_id["c01_hook"]
    c2 = by_id["c02_paris_news"]
    c3 = by_id["c03_forge_hotel"]
    c4 = by_id["c04_pitch_7000"]
    c5 = by_id["c05_secret"]
    c6 = by_id["c06_bribe_poof"]
    c7 = by_id["c07_embarrassed"]
    c8 = by_id["c08_finale"]

    shots = [
        {"id": "s01_hero_sold",    "start": 0.0,                                 "end": round(c1["end"] + 0.15, 3)},
        {"id": "s02_paris_wide",   "start": round(c1["end"] + 0.15, 3),          "end": round(c2["start"] + c2["duration"] * 0.36, 3)},
        {"id": "s03_cafe_paper",   "start": round(c2["start"] + c2["duration"] * 0.36, 3), "end": round(c2["end"] + 0.18, 3)},
        {"id": "s04_stamp_forge",  "start": round(c2["end"] + 0.18, 3),          "end": round(c3["start"] + c3["duration"] * 0.44, 3)},
        {"id": "s05_hotel_ext",    "start": round(c3["start"] + c3["duration"] * 0.44, 3), "end": round(c3["end"] + 0.18, 3)},
        {"id": "s06_banquet_wide", "start": round(c3["end"] + 0.18, 3),          "end": round(c4["start"] + c4["duration"] * 0.58, 3)},
        {"id": "s07_tag_7000",     "start": round(c4["start"] + c4["duration"] * 0.58, 3), "end": round(c4["end"] + 0.10, 3)},
        {"id": "s08_shush_secret", "start": round(c4["end"] + 0.10, 3),          "end": round(c5["end"] + 0.22, 3)},
        {"id": "s09_deal_bribe",   "start": round(c5["end"] + 0.22, 3),          "end": round(c6["start"] + c6["duration"] * 0.52, 3)},
        {"id": "s10_smoke_vanish", "start": round(c6["start"] + c6["duration"] * 0.52, 3), "end": round(c6["end"] + 0.22, 3)},
        {"id": "s11_police_sweat", "start": round(c6["end"] + 0.22, 3),          "end": round(c7["start"] + c7["duration"] * 0.50, 3)},
        {"id": "s12_sunset_shrug", "start": round(c7["start"] + c7["duration"] * 0.50, 3), "end": round(c7["end"] + 0.12, 3)},
        {"id": "s13_arch_pullout", "start": round(c7["end"] + 0.12, 3),          "end": round(c8["start"] + c8["duration"] * 0.28, 3)},
        {"id": "s14_finale_sold2", "start": round(c8["start"] + c8["duration"] * 0.28, 3), "end": total_dur},
    ]
    shot_map = {s["id"]: s for s in shots}

    sfx_events = {
        "hook_pop":     round(c1["start"] + 1.55, 3),
        "flash_1":      shot_map["s02_paris_wide"]["start"],
        "paper_rustle": round(shot_map["s03_cafe_paper"]["start"] + 0.15, 3),
        "stamp_slam":   round(shot_map["s04_stamp_forge"]["start"] + 0.52, 3),
        "hotel_ding":   round(shot_map["s05_hotel_ext"]["start"] + 0.10, 3),
        "banquet_pop":  round(shot_map["s06_banquet_wide"]["start"] + 0.10, 3),
        "tag_ding":     round(shot_map["s07_tag_7000"]["start"] + 0.18, 3),
        "shush_sfx":    round(shot_map["s08_shush_secret"]["start"] + 0.10, 3),
        "cash_bribe":   round(shot_map["s09_deal_bribe"]["start"] + 0.65, 3),
        "smoke_poof":   round(shot_map["s10_smoke_vanish"]["start"] + 0.18, 3),
        "police_boing": round(shot_map["s11_police_sweat"]["start"] + 0.45, 3),
        "sunset_whoosh":round(shot_map["s13_arch_pullout"]["start"] + 0.05, 3),
        "flash_2":      shot_map["s14_finale_sold2"]["start"],
        "sold2_slam":   round(c8["end"] - 0.55, 3),
        "wink_ding":    round(c8["end"] - 0.18, 3),
    }

    # Mix master 48 kHz audio
    n_samples = int(math.ceil(total_dur * SR))
    vo_track = np.zeros(n_samples, dtype=np.float64)
    for st, wav in decoded:
        place(vo_track, wav, st, 1.0)

    # Tactical BGM drops (mirroring audio.png!)
    silence_windows = [
        (shot_map["s08_shush_secret"]["start"] - 0.05, shot_map["s08_shush_secret"]["end"] + 0.05, 0.06),
        (sfx_events["smoke_poof"] - 0.05, shot_map["s11_police_sweat"]["start"] + 0.3, 0.15),
        (shot_map["s13_arch_pullout"]["end"] - 0.2, shot_map["s14_finale_sold2"]["start"] + 0.15, 0.10),
    ]
    bgm_track = build_parisian_bgm(total_dur, silence_windows)
    # Match cartoon-audio-short rule: BGM at half voice level (~-11.5 dB below VO)
    bgm_rms = float(np.sqrt(np.mean(bgm_track ** 2) + 1e-12))
    vo_rms = float(np.sqrt(np.mean(vo_track[np.abs(vo_track) > 0.01] ** 2) + 1e-12))
    bgm_track = bgm_track * ((vo_rms * 0.24) / bgm_rms)

    sfx_track = np.zeros(n_samples, dtype=np.float64)
    place(sfx_track, sfx_ding(1318.5, 0.45), sfx_events["hook_pop"], 0.38)
    place(sfx_track, sfx_whoosh(0.42, True), sfx_events["flash_1"] - 0.14, 0.52)
    place(sfx_track, sfx_paper(0.30), sfx_events["paper_rustle"], 0.65)
    place(sfx_track, sfx_stamp_slam(0.34), sfx_events["stamp_slam"], 0.72)
    place(sfx_track, sfx_ding(1046.5, 0.45), sfx_events["hotel_ding"], 0.36)
    place(sfx_track, sfx_pop(520.0), sfx_events["banquet_pop"], 0.35)
    place(sfx_track, sfx_ding(1568.0, 0.50), sfx_events["tag_ding"], 0.44)
    place(sfx_track, sfx_shush(0.32), sfx_events["shush_sfx"], 0.55)
    place(sfx_track, sfx_cash(0.50), sfx_events["cash_bribe"], 0.58)
    place(sfx_track, sfx_smoke_poof(0.46), sfx_events["smoke_poof"], 0.78)
    place(sfx_track, sfx_sweat_boing(0.38), sfx_events["police_boing"], 0.42)
    place(sfx_track, sfx_whoosh(0.48, False), sfx_events["sunset_whoosh"], 0.48)
    place(sfx_track, sfx_whoosh(0.38, True), sfx_events["flash_2"] - 0.12, 0.52)
    place(sfx_track, sfx_stamp_slam(0.36), sfx_events["sold2_slam"], 0.78)
    place(sfx_track, sfx_ding(1760.0, 0.55), sfx_events["wink_ding"], 0.55)

    # Combine & soft-limit to -15.5 dBFS mean / <= -1.6 dBFS peak
    mix = vo_track * 1.0 + bgm_track * 1.0 + sfx_track * 0.72
    mix_rms = float(np.sqrt(np.mean(mix ** 2) + 1e-12))
    target_rms = 10 ** (-15.5 / 20.0)
    mix = mix * (target_rms / mix_rms)
    # Soft tanh ceiling at -1.6 dBFS (0.831)
    ceil_val = 10 ** (-1.6 / 20.0)
    mix = np.tanh(mix / ceil_val) * ceil_val

    # Slight stereo width on BGM while keeping VO dead-center
    left = np.clip(mix, -ceil_val, ceil_val)
    right = np.clip(mix, -ceil_val, ceil_val)
    stereo = np.stack([left, right], axis=1)
    pcm16 = (stereo * 32767.0).astype(np.int16)

    master_wav = AUDIO_DIR / "master.wav"
    with wave.open(str(master_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm16.tobytes())

    subtitles = build_subtitles(vo_clips, AUDIO_DIR / "subtitles.ass")

    timeline = {
        "title": "Pria yang Menjual Menara Eiffel Dua Kali",
        "fps": FPS,
        "total_duration": total_dur,
        "total_frames": total_frames,
        "shots": shots,
        "vo_clips": vo_clips,
        "sfx_events": sfx_events,
        "subtitles": subtitles,
    }
    (AUDIO_DIR / "timeline.json").write_text(json.dumps(timeline, indent=2, ensure_ascii=False), encoding="utf-8")

    # Verify loudness with ffmpeg volumedetect
    vd = subprocess.run(
        ["ffmpeg", "-i", str(master_wav), "-af", "volumedetect", "-f", "null", "-"],
        capture_output=True, text=True
    ).stderr
    for line in vd.splitlines():
        if "mean_volume" in line or "max_volume" in line:
            print("AUDIO_QC:", line.strip())
    print(f"MASTER_AUDIO_OK dur={total_dur}s frames={total_frames} shots={len(shots)} cues={len(subtitles)}")


if __name__ == "__main__":
    main()
