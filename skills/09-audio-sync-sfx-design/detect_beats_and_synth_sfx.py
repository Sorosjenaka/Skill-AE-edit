"""
AE_STUDIO_10DEPT — 09 Audio Sync & Procedural Studio SFX Engine
100% CPU-safe Python (NumPy + SciPy + FFmpeg -threads 4).
1) Detects beat/transient onsets from any audio/video file -> exports beats.json
2) Synthesizes ultra-clean Apple/Linear minimalist 48kHz stereo SFX bank:
   - sfx_riser_clean.wav     (peaks right at end; align 12-15f before cut)
   - sfx_whoosh_silky.wav    (peakOffsetSec = 0.22s; align to camera velocity peak)
   - sfx_ui_click_soft.wav   (crisp Apple/tactile mechanical micro-click)
   - sfx_sub_thump.wav       (clean deep sub-drop impact, zero clipping)
   - sfx_ambient_pad_6s.wav  (warm subtle obsidian synth bed with smooth fade-out)
"""
import argparse
import json
import os
import subprocess
import wave
import numpy as np

SR = 48000


def write_wav_stereo(path, left, right):
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    L = np.clip(left, -0.96, 0.96)
    R = np.clip(right, -0.96, 0.96)
    interleaved = np.empty((L.size + R.size,), dtype=np.int16)
    interleaved[0::2] = (L * 32767.0).astype(np.int16)
    interleaved[1::2] = (R * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(interleaved.tobytes())


def butter_band(sig, lo, hi, btype="band"):
    # Zero-phase smooth FFT filter (pure NumPy, zero scipy dependency)
    n = sig.size
    freqs = np.fft.rfftfreq(n, d=1.0 / SR)
    spec = np.fft.rfft(sig)
    if btype == "low":
        mask = 1.0 / (1.0 + (freqs / max(1.0, lo)) ** 6)
    elif btype == "high":
        mask = 1.0 / (1.0 + (max(1.0, lo) / np.maximum(freqs, 1e-6)) ** 6)
    else:
        hp = 1.0 / (1.0 + (max(1.0, lo) / np.maximum(freqs, 1e-6)) ** 4)
        lp = 1.0 / (1.0 + (freqs / max(1.0, hi)) ** 4)
        mask = hp * lp
    return np.fft.irfft(spec * mask, n=n)


def find_local_peaks(arr, height, distance):
    peaks = []
    last = -distance - 1
    for i in range(1, arr.size - 1):
        if arr[i] >= height and arr[i] >= arr[i - 1] and arr[i] >= arr[i + 1]:
            if i - last >= distance:
                peaks.append((i, float(arr[i])))
                last = i
    return peaks


def synth_studio_sfx_bank(out_dir):
    os.makedirs(out_dir, exist_ok=True)
    rng = np.random.default_rng(2026)
    manifest = {}

    # 1. Clean Riser (0.40s — peaks right at end so 14f @ 60fps = 0.233s sits on steepest swell!)
    dur = 0.42
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = (t / dur) ** 2.6 * np.exp(-np.maximum(0, (t - (dur - 0.02)) / 0.015))
    noise = rng.standard_normal(t.size)
    # Time-varying airy shimmer sweep + sub harmonic rise
    sweep_f = 180.0 * (12.0 ** (t / dur))
    phase = 2.0 * np.pi * np.cumsum(sweep_f) / SR
    tone = 0.22 * np.sin(phase) + 0.12 * np.sin(phase * 1.5)
    air = butter_band(noise, 900, 7200) * 0.35
    sig = (tone + air) * env
    sig /= (np.max(np.abs(sig)) + 1e-6)
    sig *= 0.68
    p_riser = os.path.join(out_dir, "sfx_riser_clean.wav")
    write_wav_stereo(p_riser, sig, np.roll(sig, 18))
    manifest["riser"] = {"path": p_riser, "duration": dur, "peakOffsetSec": dur - 0.02}

    # 2. Silky Camera Whoosh (0.50s — smooth peak at 0.22s!)
    dur = 0.50
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    peak_t = 0.22
    env = np.exp(-0.5 * ((t - peak_t) / 0.085) ** 2)
    n_l = butter_band(rng.standard_normal(t.size), 220, 2600)
    n_r = butter_band(rng.standard_normal(t.size), 240, 2800)
    sub = np.sin(2.0 * np.pi * (95.0 - 45.0 * (t / dur)) * t) * 0.32
    L = (n_l * 0.72 + sub) * env
    R = (n_r * 0.72 + sub) * env
    pk = max(np.max(np.abs(L)), np.max(np.abs(R))) + 1e-6
    p_whoosh = os.path.join(out_dir, "sfx_whoosh_silky.wav")
    write_wav_stereo(p_whoosh, (L / pk) * 0.72, (R / pk) * 0.72)
    manifest["whoosh"] = {"path": p_whoosh, "duration": dur, "peakOffsetSec": peak_t}

    # 3. Soft Tactile Mechanical UI Click (0.12s — immediate 2ms transient!)
    dur = 0.12
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    click_core = (
        0.55 * np.sin(2.0 * np.pi * 1650 * t) * np.exp(-t / 0.006)
        + 0.35 * np.sin(2.0 * np.pi * 3200 * t) * np.exp(-t / 0.003)
        + 0.30 * np.sin(2.0 * np.pi * 420 * t) * np.exp(-t / 0.014)
    )
    click_air = butter_band(rng.standard_normal(t.size), 1800, 6500) * np.exp(-t / 0.004) * 0.22
    sig = click_core + click_air
    sig /= (np.max(np.abs(sig)) + 1e-6)
    sig *= 0.62
    p_click = os.path.join(out_dir, "sfx_ui_click_soft.wav")
    write_wav_stereo(p_click, sig, sig)
    manifest["click"] = {"path": p_click, "duration": dur, "peakOffsetSec": 0.002}

    # 4. Clean Deep Sub-Drop Thump (0.55s — zero mud, crisp 120Hz->42Hz drop)
    dur = 0.55
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    freq = 42.0 + 78.0 * np.exp(-t / 0.065)
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    env = (1.0 - np.exp(-t / 0.006)) * np.exp(-t / 0.16)
    punch = 0.18 * np.sin(2.0 * np.pi * 180 * t) * np.exp(-t / 0.018)
    sig = (np.sin(phase) * 0.85 + punch) * env
    sig /= (np.max(np.abs(sig)) + 1e-6)
    sig *= 0.78
    p_sub = os.path.join(out_dir, "sfx_sub_thump.wav")
    write_wav_stereo(p_sub, sig, sig)
    manifest["sub_hit"] = {"path": p_sub, "duration": dur, "peakOffsetSec": 0.01}

    # 5. Minimalist Obsidian Atmospheric Bed (6.00s, D minor9 airy chord + subtle pulse)
    dur = 6.00
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Soft warm sub + glassy fifth/ninth pad (D2, A2, F3, C4, E4)
    freqs = [73.42, 110.00, 174.61, 261.63, 329.63]
    amps = [0.34, 0.24, 0.18, 0.12, 0.09]
    L = np.zeros_like(t)
    R = np.zeros_like(t)
    for idx, (f0, a0) in enumerate(zip(freqs, amps)):
        det = 0.18 * (idx - 2)
        mod = 1.0 + 0.08 * np.sin(2.0 * np.pi * (0.45 + idx * 0.11) * t)
        L += a0 * mod * np.sin(2.0 * np.pi * (f0 - det) * t)
        R += a0 * mod * np.sin(2.0 * np.pi * (f0 + det) * t)
    # Gentle lowpass warmth + smooth fade in/out
    L = butter_band(L, 1400, 0, btype="low")
    R = butter_band(R, 1400, 0, btype="low")
    fade_in = np.minimum(1.0, t / 0.45)
    fade_out = np.minimum(1.0, np.maximum(0.0, (dur - t) / 0.75))
    env = fade_in * fade_out
    L = L * env
    R = R * env
    pk = max(np.max(np.abs(L)), np.max(np.abs(R))) + 1e-6
    p_bed = os.path.join(out_dir, "sfx_ambient_pad_6s.wav")
    write_wav_stereo(p_bed, (L / pk) * 0.26, (R / pk) * 0.26)
    manifest["bed"] = {"path": p_bed, "duration": dur, "peakOffsetSec": 0.0}

    manifest_path = os.path.join(out_dir, "sfx_bank_manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as mf:
        json.dump(manifest, mf, indent=2)
    return manifest_path


def detect_beats_ffmpeg(input_media, out_json, min_gap_sec=0.25):
    tmp_wav = out_json + ".tmp_mono.wav"
    cmd = [
        "ffmpeg", "-y", "-threads", "4", "-i", input_media,
        "-ac", "1", "-ar", "22050", "-vn", tmp_wav
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    with wave.open(tmp_wav, "rb") as wf:
        sr = wf.getframerate()
        raw = wf.readframes(wf.getnframes())
    os.remove(tmp_wav)
    sig = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    hop = 256
    frames = len(sig) // hop
    rms = np.sqrt(np.mean(sig[:frames * hop].reshape(frames, hop) ** 2, axis=1) + 1e-10)
    onset = np.maximum(0.0, np.diff(rms, prepend=rms[0]))
    thresh = np.mean(onset) + 1.45 * np.std(onset)
    dist = max(1, int(min_gap_sec * sr / hop))
    pks = find_local_peaks(onset, height=thresh, distance=dist)
    beats = [{"time": round(float(p * hop / sr), 3), "strength": round(float(h), 4)} for p, h in pks]
    os.makedirs(os.path.dirname(os.path.abspath(out_json)), exist_ok=True)
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump({"source": input_media, "beatCount": len(beats), "beats": beats}, f, indent=2)
    return out_json


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--synth-bank", help="Output folder to synthesize clean studio SFX bank WAVs")
    ap.add_argument("--detect-beats", help="Input audio/video file for FFmpeg onset beat extraction")
    ap.add_argument("--out-json", help="Output JSON path for detected beats")
    args = ap.parse_args()
    if args.synth_bank:
        mp = synth_studio_sfx_bank(args.synth_bank)
        print("SFX_BANK_READY:", mp)
    if args.detect_beats and args.out_json:
        jp = detect_beats_ffmpeg(args.detect_beats, args.out_json)
        print("BEATS_JSON_READY:", jp)
