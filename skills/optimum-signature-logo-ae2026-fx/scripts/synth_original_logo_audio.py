import math
import os
import wave
import numpy as np

OUT_WAV = r"c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio\logo_creative_v2\assets\optimum_creative_score_48k.wav"
os.makedirs(os.path.dirname(OUT_WAV), exist_ok=True)

SR = 48000
DUR = 14.50
N = int(SR * DUR)

L = np.zeros(N, dtype=np.float64)
R = np.zeros(N, dtype=np.float64)

def add_stereo(sig_l, sig_r, t0, gain=1.0):
    i0 = int(round(t0 * SR))
    if i0 >= N:
        return
    ln = min(len(sig_l), N - i0)
    if ln <= 0:
        return
    L[i0:i0 + ln] += sig_l[:ln] * gain
    R[i0:i0 + ln] += sig_r[:ln] * gain

def add_mono(sig, t0, gain=1.0, pan=0.0):
    # pan in [-1, 1]
    gl = math.cos((pan + 1.0) * math.pi / 4.0) * gain
    gr = math.sin((pan + 1.0) * math.pi / 4.0) * gain
    add_stereo(sig, sig, t0, 0.0)  # no-op guard
    i0 = int(round(t0 * SR))
    if i0 >= N:
        return
    ln = min(len(sig), N - i0)
    if ln <= 0:
        return
    L[i0:i0 + ln] += sig[:ln] * gl
    R[i0:i0 + ln] += sig[:ln] * gr

def env_exp(t, attack=0.004, decay=0.18):
    a = np.clip(t / max(attack, 1e-5), 0.0, 1.0)
    return a * np.exp(-t / max(decay, 1e-4))

def synth_tick(freq=2400.0, dur=0.045):
    t = np.arange(int(SR * dur)) / SR
    click = np.sin(2 * np.pi * freq * t) * env_exp(t, 0.0008, 0.009)
    click += 0.4 * np.sin(2 * np.pi * (freq * 1.97) * t) * env_exp(t, 0.0005, 0.005)
    return click

def synth_sub_drop(f_start=118.0, f_end=38.0, dur=1.25):
    t = np.arange(int(SR * dur)) / SR
    # Smooth exponential pitch drop
    freqs = f_end + (f_start - f_end) * np.exp(-t / 0.14)
    phase = 2 * np.pi * np.cumsum(freqs) / SR
    sig = np.sin(phase) * env_exp(t, 0.006, 0.42)
    # Add crisp transient punch
    punch = np.sin(2 * np.pi * 220 * t) * env_exp(t, 0.001, 0.025) * 0.45
    return sig + punch

def synth_whoosh(dur=0.45, f0=220.0, f1=1600.0):
    rng = np.random.default_rng(42)
    t = np.arange(int(SR * dur)) / SR
    noise = rng.standard_normal(len(t))
    # Simple resonant band sweep via AM/sine carrier blend + smooth bell envelope
    bell = np.sin(np.pi * (t / dur)) ** 1.7
    # Low-pass smooth via moving average windows for airy cinematic sweep
    k = 18
    smooth = np.convolve(noise, np.ones(k) / k, mode="same")
    freqs = np.linspace(f0, f1, len(t))
    tone = np.sin(2 * np.pi * np.cumsum(freqs) / SR) * 0.18
    return (smooth * 0.85 + tone) * bell

def synth_glass_chime(freqs, dur=1.4):
    t = np.arange(int(SR * dur)) / SR
    out_l = np.zeros_like(t)
    out_r = np.zeros_like(t)
    for idx, f in enumerate(freqs):
        # Slight stereo detune for lush Apple/Linear shimmer!
        sl = np.sin(2 * np.pi * (f * 0.9985) * t) * env_exp(t, 0.005, 0.48 + idx * 0.08)
        sr = np.sin(2 * np.pi * (f * 1.0015) * t) * env_exp(t, 0.005, 0.48 + idx * 0.08)
        # Soft harmonic overtone
        sl += 0.22 * np.sin(2 * np.pi * (f * 2.0) * t) * env_exp(t, 0.003, 0.20)
        sr += 0.22 * np.sin(2 * np.pi * (f * 2.0) * t) * env_exp(t, 0.003, 0.20)
        out_l += sl
        out_r += sr
    return out_l / len(freqs), out_r / len(freqs)

def synth_warm_pad(freqs, dur, attack=0.6, release=1.0):
    t = np.arange(int(SR * dur)) / SR
    env = np.clip(t / attack, 0.0, 1.0) * np.clip((dur - t) / release, 0.0, 1.0)
    out_l = np.zeros_like(t)
    out_r = np.zeros_like(t)
    for i, f in enumerate(freqs):
        lfo = 1.0 + 0.002 * np.sin(2 * np.pi * (0.6 + i * 0.17) * t)
        ph_l = 2 * np.pi * np.cumsum(f * 0.997 * lfo) / SR
        ph_r = 2 * np.pi * np.cumsum(f * 1.003 * lfo) / SR
        out_l += (np.sin(ph_l) + 0.25 * np.sin(2 * ph_l))
        out_r += (np.sin(ph_r) + 0.25 * np.sin(2 * ph_r))
    return (out_l / len(freqs)) * env, (out_r / len(freqs)) * env

# ----------------------------------------------------------------------------
# MUSICAL TIMELINE (D minor / F major9 modern minimalist tech cinema — 120 BPM!)
# ----------------------------------------------------------------------------
# Continuous subtle evolving architectural bed (low warmth, zero mud)
pl, pr = synth_warm_pad([146.83, 220.00, 293.66, 349.23], 3.50, attack=0.35, release=0.55) # Dm7
add_stereo(pl, pr, 0.00, 0.14)

pl2, pr2 = synth_warm_pad([174.61, 220.00, 261.63, 329.63], 3.55, attack=0.25, release=0.55) # Fmaj7
add_stereo(pl2, pr2, 3.35, 0.16)

pl3, pr3 = synth_warm_pad([116.54, 174.61, 220.00, 293.66], 3.70, attack=0.18, release=0.60) # Bbmaj7 (dark polarity flip!)
add_stereo(pl3, pr3, 6.80, 0.20)

pl4, pr4 = synth_warm_pad([146.83, 220.00, 293.66, 440.00, 587.33], 4.15, attack=0.15, release=1.35) # Open D5/D9 monumental finale!
add_stereo(pl4, pr4, 10.35, 0.24)

# ACT 1 (0.00 - 3.40s): Swiss drafting ticks & packet shard snaps -> magnetic lock at 1.95s!
for i in range(12):
    t_tick = 0.12 + i * 0.14
    add_mono(synth_tick(2200 + (i % 4) * 380), t_tick, gain=0.26, pan=(i % 3 - 1) * 0.45)

add_mono(synth_whoosh(0.42, 260, 1400), 1.58, gain=0.28, pan=0.0)
add_mono(synth_sub_drop(125, 44, 0.95), 1.95, gain=0.52, pan=0.0)
cl, cr = synth_glass_chime([587.33, 880.00, 1174.66], 1.1)
add_stereo(cl, cr, 1.96, 0.34)

# Transition 1 -> 2 (3.40s): Airy glass slide
add_mono(synth_whoosh(0.38, 300, 1800), 3.16, gain=0.34, pan=-0.2)
add_mono(synth_sub_drop(95, 48, 0.65), 3.40, gain=0.38, pan=0.0)

# ACT 2 (3.40 - 6.80s): Tactile Apple/Stripe UI bars + cursor click at 5.05s + confirmation chime at 5.18s!
for bi in range(6):
    add_mono(synth_tick(1800 + bi * 240, 0.035), 3.72 + bi * 0.08, gain=0.22, pan=-0.3 + bi * 0.12)

# Tactile UI Click (5.05s) + Glass Confirmation Chord (5.12s)!
add_mono(synth_tick(3400, 0.025), 5.05, gain=0.45, pan=0.05)
add_mono(synth_tick(1450, 0.030), 5.08, gain=0.35, pan=0.05)
cl2, cr2 = synth_glass_chime([523.25, 659.25, 783.99, 1046.50], 1.25) # Cmaj7 crisp confirmation!
add_stereo(cl2, cr2, 5.12, 0.38)

# Transition 2 -> 3 (6.80s): Sharp Polarity-Flip Slam!
add_mono(synth_whoosh(0.32, 420, 2400), 6.55, gain=0.44, pan=0.0)
add_mono(synth_sub_drop(148, 38, 1.20), 6.80, gain=0.72, pan=0.0)

# ACT 3 (6.80 - 10.40s): Cascading 7-peanut Swiss mechanical pulse + editorial hits ("FASTER" 7.45s, "SMARTER" 8.40s, "FIRST" 9.35s)!
arp_notes = [293.66, 349.23, 440.00, 523.25, 587.33, 659.25, 880.00]
for ai, f_note in enumerate(arp_notes):
    tl, tr = synth_glass_chime([f_note, f_note * 2.0], 0.45)
    add_stereo(tl, tr, 6.95 + ai * 0.11, 0.24)

# Heavy rhythmic editorial punches in Act 3
for hit_t, freq_h in [(7.45, 110), (8.40, 122), (9.35, 138)]:
    add_mono(synth_sub_drop(freq_h, 42, 0.65), hit_t, gain=0.55, pan=0.0)
    add_mono(synth_tick(2800, 0.04), hit_t, gain=0.32, pan=0.0)

# Transition 3 -> 4 (10.40s): Deep Cinematic Collapse -> Monumental Platinum Lockup!
add_mono(synth_whoosh(0.48, 220, 2600), 10.02, gain=0.48, pan=0.0)
add_mono(synth_sub_drop(135, 36, 1.65), 10.40, gain=0.78, pan=0.0)

# ACT 4 (10.40 - 14.50s): Platinum Harmonic Shimmer + Clean Wordmark Stagger Chimes!
cl3, cr3 = synth_glass_chime([293.66, 440.00, 587.33, 880.00, 1174.66], 2.80)
add_stereo(cl3, cr3, 10.42, 0.42)
# Subtle shimmer sparkle accents during wordmark sweep (11.20s - 12.20s)
for si, f_sp in enumerate([880.0, 1046.5, 1174.66, 1318.5, 1760.0]):
    sl, sr = synth_glass_chime([f_sp], 0.65)
    add_stereo(sl, sr, 11.15 + si * 0.12, 0.15)

# Clean soft fade-out tail on last 0.45s
fade_n = int(0.45 * SR)
fade_curve = np.linspace(1.0, 0.0, fade_n) ** 1.5
L[-fade_n:] *= fade_curve
R[-fade_n:] *= fade_curve

# Normalize cleanly to -2.5 dBFS peak (before FFmpeg loudnorm to -14 LUFS)
peak = max(np.max(np.abs(L)), np.max(np.abs(R)), 1e-6)
target_peak = 0.75
L = np.tanh((L / peak) * 1.15) * target_peak
R = np.tanh((R / peak) * 1.15) * target_peak

interleaved = np.empty(N * 2, dtype=np.int16)
interleaved[0::2] = np.clip(L * 32767.0, -32768, 32767).astype(np.int16)
interleaved[1::2] = np.clip(R * 32767.0, -32768, 32767).astype(np.int16)

with wave.open(OUT_WAV, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(interleaved.tobytes())

print(f"Synthesized original cinema score: {OUT_WAV} ({DUR:.2f}s, 48kHz stereo)")
