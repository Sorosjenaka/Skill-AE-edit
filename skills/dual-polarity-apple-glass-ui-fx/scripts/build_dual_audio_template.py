import os
import re
import json
import subprocess
from math import gcd
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly

OUT_DIR = r"D:\Video Experiment\Video Meme Contest\lumora_dual_27s\audio"
os.makedirs(OUT_DIR, exist_ok=True)

REF05_ORIG = r"D:\Video Experiment\Video Meme Contest\_refs\ref05_202136\rea_out\stems\original.wav"
REF05_MUS = r"D:\Video Experiment\Video Meme Contest\_refs\ref05_202136\rea_out\stems\music.wav"
REF06_ORIG = r"D:\Video Experiment\Video Meme Contest\_refs\ref06_202144\rea_out\stems\original.wav"
SFX_DIR = r"D:\Video Experiment\Video Meme Contest\lumora_banger\assets\audio\sfx_bank"

SR = 48000
DUR = 27.000
N_SAMPLES = int(round(SR * DUR))


def load_wav_48k_stereo(path):
    sr, data = wavfile.read(path)
    if data.dtype == np.int16:
        x = data.astype(np.float32) / 32768.0
    elif data.dtype == np.int32:
        x = data.astype(np.float32) / 2147483648.0
    else:
        x = data.astype(np.float32)
    if x.ndim == 1:
        x = np.stack([x, x], axis=1)
    elif x.shape[1] > 2:
        x = x[:, :2]
    if sr != SR:
        g = gcd(sr, SR)
        up, down = SR // g, sr // g
        left = resample_poly(x[:, 0], up, down)
        right = resample_poly(x[:, 1], up, down)
        x = np.stack([left, right], axis=1).astype(np.float32)
    return x


def xfade_concat(a, b, xfade_sec=0.045):
    xf = int(round(xfade_sec * SR))
    xf = min(xf, len(a) // 4, len(b) // 4)
    if xf <= 0:
        return np.vstack([a, b])
    t = np.linspace(0.0, np.pi * 0.5, xf, dtype=np.float32)
    fa = np.cos(t)[:, None]
    fb = np.sin(t)[:, None]
    mid = a[-xf:] * fa + b[:xf] * fb
    return np.vstack([a[:-xf], mid, b[xf:]])


def place_sfx(mix, fname, t_sec, gain_db=-12.0, pan=0.0, max_dur=None):
    p = os.path.join(SFX_DIR, fname)
    if not os.path.exists(p):
        return
    sfx = load_wav_48k_stereo(p)
    if max_dur is not None:
        m = int(max_dur * SR)
        if len(sfx) > m:
            sfx = sfx[:m].copy()
            fade = min(int(0.06 * SR), m // 4)
            sfx[-fade:] *= np.linspace(1.0, 0.0, fade)[:, None]
    pk = float(np.max(np.abs(sfx)))
    if pk > 1e-6:
        sfx = sfx * (0.85 / pk)
    g = 10.0 ** (gain_db / 20.0)
    sfx[:, 0] *= g * np.sqrt(0.5 * (1.0 - pan))
    sfx[:, 1] *= g * np.sqrt(0.5 * (1.0 + pan))
    idx = int(round(t_sec * SR))
    if idx < 0 or idx >= N_SAMPLES:
        return
    end = min(N_SAMPLES, idx + len(sfx))
    mix[idx:end] += sfx[: end - idx]


def main():
    # Act 1 (0.000 - 13.000s): ref05 soulful warm-ivory groove ("Good Morning" F major)
    # Use clean original until 11.95s, then crossfade cleanly to vocal-free ref05_mus (11.95..13.05s)
    # so the final cut-off syllable "Goo-" at 12.8s never leaks!
    r5_orig = load_wav_48k_stereo(REF05_ORIG)
    r5_mus = load_wav_48k_stereo(REF05_MUS)
    n5 = min(len(r5_orig), len(r5_mus))
    r5 = r5_orig[:n5].copy()
    t_blend0, t_blend1 = int(11.80 * SR), int(12.25 * SR)
    w = np.linspace(0.0, 1.0, t_blend1 - t_blend0, dtype=np.float32)[:, None]
    r5[t_blend0:t_blend1] = r5_orig[t_blend0:t_blend1] * (1.0 - w) + r5_mus[t_blend0:t_blend1] * w * 1.18
    r5[t_blend1:] = r5_mus[t_blend1:n5] * 1.18

    r5_rms = float(np.sqrt(np.mean(r5[: int(12.0 * SR)] ** 2)))

    # Act 2 (13.000 - 27.000s): ref06 melodic UK-Garage showcase (F major, 139.94 BPM -> 2 bars = 3.430s)
    r6 = load_wav_48k_stereo(REF06_ORIG)
    r6_rms = float(np.sqrt(np.mean(r6[int(1.6 * SR) : int(8.5 * SR)] ** 2)))
    if r6_rms > 1e-6:
        # Boost Act 2 slightly (+1.2 dB) so the dark-mode drop feels punchy & cohesive
        r6 = r6 * ((r5_rms / r6_rms) * 1.14)

    # Exact bar-locked 2-bar extension in ref06:
    # Part A: 0.000s -> 8.4688s (intro whoosh + full UK-Garage groove)
    # Part B: 5.0388s -> 8.4688s (exact 3.4300s 2-bar groove repeat, phase-locked to kick!)
    # Part C: 8.4688s -> end (natural ambient melodic resolve tail!)
    s_loop_start = int(round(5.0388 * SR))
    s_loop_end = int(round(8.4688 * SR))
    r6_a = r6[:s_loop_end]
    r6_b = r6[s_loop_start:s_loop_end]
    r6_c = r6[s_loop_end:]

    r6_ext = xfade_concat(r6_a, r6_b, xfade_sec=0.024)
    r6_ext = xfade_concat(r6_ext, r6_c, xfade_sec=0.024)

    # Trim r5 cleanly to 13.10s and r6_ext to 14.10s, then crossfade right on the 13.00s polarity flip!
    # Start r6_ext slightly past its 0.10s lead-in silence so its opening synth whoosh hits right at 12.90s!
    r5_cut = r5[: int(round(13.05 * SR))]
    r6_start = int(round(0.08 * SR))
    r6_cut = r6_ext[r6_start:]

    # Smooth 0.18s equal-power crossfade centered at 12.96s (Right as dark portal swallows the screen!)
    fused = xfade_concat(r5_cut, r6_cut, xfade_sec=0.18)

    if len(fused) < N_SAMPLES:
        pad = np.zeros((N_SAMPLES - len(fused), 2), dtype=np.float32)
        fused = np.vstack([fused, pad])
    else:
        fused = fused[:N_SAMPLES].copy()

    # Smooth 30ms fade-in and luxury 0.85s musical tail fade-out (26.15 -> 27.00s)
    fi = int(0.03 * SR)
    fused[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
    fo_start = int(26.15 * SR)
    fo_len = N_SAMPLES - fo_start
    fused[fo_start:] *= (0.5 * (1.0 + np.cos(np.linspace(0.0, np.pi, fo_len))))[:, None]

    mix = fused * (10.0 ** (-1.8 / 20.0))

    # Ultra-clean, subtle tactile UI SFX ONLY where visual touchpoints need crispness
    # (ref05 & ref06 already have great groove/shimmer, so keep our extra SFX surgical & refined!)
    cues = [
        # Act 1 (ref05 beats: 0.38, 1.12, 1.82, 2.51, 3.24, 3.94, 4.64, 5.35, 6.07, 6.77, 7.47, 8.17, 8.88, 9.59, 10.29, 11.00, 11.71, 12.41)
        ("card_pop_1.wav",       0.12, -14.5,  0.00, 0.35),
        ("card_pop_1.wav",       3.24, -13.5, -0.12, 0.35),
        ("card_pop_2.wav",       3.94, -13.5,  0.00, 0.35),
        ("notify_pop_1.wav",     4.64, -14.0,  0.12, 0.35),
        ("card_thump_1.wav",     6.77, -12.0,  0.00, 0.40),
        ("slide_paper.wav",      7.02, -15.0,  0.10, 0.35),
        ("card_pop_2.wav",       9.59, -13.5,  0.00, 0.35),
        ("orb_click_1.wav",     10.29, -12.5,  0.00, 0.25),
        ("orb_click_2.wav",     11.71, -11.5,  0.05, 0.25),
        ("whoosh_sweep.wav",    12.55, -13.5,  0.00, 0.55),
        # Act 2 (ref06 kicks after 12.87s offset: 14.05, 14.48, 14.91, 15.34, 15.77, ..., 21.34, ..., 24.48)
        ("toggle_up.wav",       13.48, -13.0,  0.00, 0.28),
        ("notify_bubble_1.wav", 14.22, -12.0,  0.10, 0.45),
        ("toggle_up.wav",       16.20, -12.0,  0.00, 0.28),
        ("scan_shine.wav",      16.28, -11.5,  0.00, 1.25),
        ("approve_glass.wav",   17.75, -13.5,  0.00, 0.55),
        ("hit_drop.wav",        20.15, -12.5,  0.00, 0.50),
        ("whoosh_sweep.wav",    23.45, -13.5,  0.00, 0.65),
        ("logo_hit.wav",        24.20, -11.5,  0.00, 0.85),
        ("approve_f_major.wav", 24.28, -12.5,  0.00, 2.20),
    ]
    for fname, t_sec, gain_db, pan, max_dur in cues:
        place_sfx(mix, fname, t_sec, gain_db, pan, max_dur)

    pk = float(np.max(np.abs(mix)))
    if pk > 0.94:
        mix = mix * (0.94 / pk)

    raw_wav = os.path.join(OUT_DIR, "raw_mix_27s_v2.wav")
    master_wav = os.path.join(OUT_DIR, "master_27s.wav")
    wavfile.write(raw_wav, SR, (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16))

    cmd_p1 = [
        "ffmpeg", "-y", "-threads", "4", "-i", raw_wav,
        "-af", "loudnorm=I=-14.0:TP=-1.8:LRA=7.0:print_format=json",
        "-f", "null", "-"
    ]
    p1 = subprocess.run(cmd_p1, capture_output=True, text=True, check=True)
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    stats = json.loads(m.group(0))
    af = (
        f"loudnorm=I=-14.0:TP=-1.8:LRA=7.0:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true,"
        f"alimiter=limit=0.81:attack=0.5:release=30:level=false"
    )
    subprocess.run([
        "ffmpeg", "-y", "-threads", "4", "-i", raw_wav,
        "-af", af, "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le",
        "-t", f"{DUR:.3f}", master_wav
    ], capture_output=True, text=True, check=True)

    # Also save audition MP3 so we listen directly to verify seamless splice & catchiness!
    aud_mp3 = os.path.join(OUT_DIR, "audition", "master_27s_v2_audition.mp3")
    subprocess.run([
        "ffmpeg", "-y", "-threads", "4", "-i", master_wav, "-b:a", "128k", aud_mp3
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

    eb = subprocess.run([
        "ffmpeg", "-threads", "4", "-i", master_wav, "-af", "ebur128=peak=true", "-f", "null", "-"
    ], capture_output=True, text=True)
    for line in eb.stderr.splitlines()[-15:]:
        if any(k in line for k in ["I:", "LRA:", "Peak:"]):
            print("EBUR128:", line.strip())
    print("V2 MASTER AUDIO READY:", master_wav)


if __name__ == "__main__":
    main()
