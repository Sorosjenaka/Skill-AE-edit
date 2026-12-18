import asyncio, json, os, subprocess
import numpy as np
from scipy.io import wavfile
import edge_tts

VOICE = "en-US-AvaNeural"
OUT_DIR = r"c:\Users\Refalia\Downloads\Video Motion\optimum_signal_prod\audio"
SFX_DIR = r"c:\Users\Refalia\Downloads\Video Motion\03_ASET_OPTIMUM_SQUAD_LAMBO_KARDUS\06_Audio_SFX_Dan_BGM_Bank\ui_sfx_bank_48k"
ORIG_BED = r"c:\Users\Refalia\Downloads\Video Motion\optimum_ref_03\rea_out\stems\music.wav"
FFMPEG = r"C:\Users\Refalia\.local\bin\ffmpeg.exe"
FFPROBE = r"C:\Users\Refalia\.local\bin\ffprobe.exe"
SR = 48000
DUR = 23.70

SEGMENTS = [
    ("seg01_hook",     0.06, "+10%", "Are you still waiting on public feeds just to catch a move?"),
    ("seg02_cards",    3.62, "+18%", "Whether you're running atomic arbitrage, trading Hyperliquid, or racing blocks on Robinhood Chain,"),
    ("seg03_struggle", 8.50, "+10%", "hearing the chain first shouldn't be a struggle."),
    ("seg04_ui",      10.68, "+14%", "Just open Optimum Console, pick your feed, start a one dollar trial,"),
    ("seg05_driver",  14.18, "+8%",  "and let Signal deliver it first."),
    ("seg06a_coloc",  16.26, "+8%",  "No public feed lag."),
    ("seg06b_fiber",  17.98, "+8%",  "No missed hedges or fills."),
    ("seg07_cta",     19.74, "+6%",  "One key. Plug and trade."),
    ("seg08_finale",  21.48, "+11%", "Optimum Signal. Speed is money."),
]

def load_wav_48k(path):
    tmp = path + ".48k.wav"
    subprocess.run([FFMPEG, "-y", "-i", path, "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", tmp], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    sr, data = wavfile.read(tmp)
    os.remove(tmp)
    return data.astype(np.float32) / 32768.0

def add_clip(buf, clip, start_s, gain=1.0):
    i0 = int(round(start_s * SR))
    if i0 < 0: i0 = 0
    n = min(len(clip), len(buf) - i0)
    if n > 0:
        buf[i0:i0+n] += clip[:n] * gain

async def main():
    meta = []
    vo_bus = np.zeros((int(round(DUR * SR)), 2), dtype=np.float32)
    for name, target_t, rate, text in SEGMENTS:
        mp3 = os.path.join(OUT_DIR, f"{name}.mp3")
        wav = os.path.join(OUT_DIR, f"{name}.wav")
        comm = edge_tts.Communicate(text, VOICE, rate=rate)
        await comm.save(mp3)
        subprocess.run([
            FFMPEG, "-y", "-i", mp3,
            "-af", "silenceremove=start_periods=1:start_threshold=-42dB:stop_periods=-1:stop_duration=0.05:stop_threshold=-42dB,highpass=f=85,equalizer=f=3200:t=q:w=1.2:g=2.0,acompressor=threshold=-18dB:ratio=2.5:attack=5:release=60",
            "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", wav
        ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        dur = float(subprocess.check_output([FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", wav]).decode().strip())
        sr, arr = wavfile.read(wav)
        clip = arr.astype(np.float32) / 32768.0
        rms = np.sqrt(np.mean(clip**2) + 1e-9)
        clip = clip * (0.19 / max(rms, 0.01))
        add_clip(vo_bus, clip, target_t, 1.0)
        meta.append({"name": name, "target_t": target_t, "dur": round(dur, 3), "end_t": round(target_t + dur, 3), "text": text})

    with open(os.path.join(OUT_DIR, "vo_meta.json"), "w") as f:
        json.dump(meta, f, indent=2)
    print(json.dumps(meta, indent=2))

    bed_bus = np.zeros_like(vo_bus)
    if os.path.exists(ORIG_BED):
        orig_bed = load_wav_48k(ORIG_BED)
        add_clip(bed_bus, orig_bed, 0.0, 0.52)

    sfx_bus = np.zeros_like(vo_bus)
    sfx_events = [
        ("whoosh_fast.wav",     0.48, 0.34),
        ("notify_pop_1.wav",    0.95, 0.28),
        ("whoosh_sweep.wav",    1.62, 0.30),
        ("orb_click_1.wav",     2.38, 0.32),
        ("notify_pop_2.wav",    3.95, 0.30),
        ("notify_pop_1.wav",    5.62, 0.32),
        ("notify_pop_3.wav",    6.62, 0.32),
        ("whoosh_fast.wav",     8.45, 0.28),
        ("notify_bubble_1.wav", 9.18, 0.30),
        ("orb_click_2.wav",    10.72, 0.36),
        ("notify_pop_1.wav",   11.62, 0.28),
        ("key_tap_1.wav",      11.82, 0.22),
        ("key_tap_2.wav",      11.96, 0.22),
        ("key_tap_3.wav",      12.10, 0.22),
        ("key_tap_4.wav",      12.24, 0.22),
        ("key_tap_1.wav",      12.38, 0.22),
        ("key_tap_2.wav",      12.52, 0.22),
        ("notify_bubble_2.wav",13.12, 0.36),
        ("whoosh_sweep.wav",   14.15, 0.32),
        ("slide_paper.wav",    16.20, 0.30),
        ("whoosh_fast.wav",    17.92, 0.32),
        ("notify_pop_2.wav",   19.70, 0.34),
        ("logo_hit.wav",       21.46, 0.42),
    ]
    cache = {}
    for fname, t, g in sfx_events:
        p = os.path.join(SFX_DIR, fname)
        if os.path.exists(p):
            if fname not in cache:
                cache[fname] = load_wav_48k(p)
            add_clip(sfx_bus, cache[fname], t, g)

    vo_env = np.mean(np.abs(vo_bus), axis=1)
    win = int(0.08 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    vo_smooth = np.convolve(vo_env, kernel, mode="same")
    duck = np.clip(1.0 - vo_smooth * 3.5, 0.42, 1.0)[:, None]

    mix = vo_bus + bed_bus * duck + sfx_bus
    peak = np.max(np.abs(mix))
    if peak > 0.88:
        mix = mix * (0.88 / peak)
    raw_wav = os.path.join(OUT_DIR, "master_raw.wav")
    master_wav = os.path.join(OUT_DIR, "master_audio_48k.wav")
    wavfile.write(raw_wav, SR, np.clip(mix * 32767.0, -32768, 32767).astype(np.int16))
    subprocess.run([
        FFMPEG, "-y", "-i", raw_wav,
        "-af", "highpass=f=38,lowpass=f=15500,loudnorm=I=-14.2:TP=-2.0:LRA=7,alimiter=limit=0.72:attack=0.5:release=30:level=false",
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", master_wav
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print("MASTER AUDIO V2 READY:", master_wav)

asyncio.run(main())
