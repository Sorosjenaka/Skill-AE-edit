# Audio, Voice & Beat-Sync Map (`pixel-scan-prismatic-glass-fx`)

Measured directly from `rea-video` stem separation (`original.wav`, `vocals.wav`, `music.wav`, `effects.wav`) and `moodreel sync` on `source.mp4` (`45.27s @ 30fps`).

---

## 1. Measured Reference Audio & Rhythm DNA

| Metric | Measured Value | Production Target (`16:9 30fps EN`) |
|---|---|---|
| **Tempo (`moodreel sync`)** | **`95.108 BPM`** (`0.631s / beat`, `2.523s / bar`) | Lock scan sweeps to `2–4` beats (`1.26–2.52s`) at `95–128 BPM` |
| **Kick-to-Visual Punch Sync** | **`33%` within ±1 frame** (vs `5%` chance), median offset **`+8 ms`** | Place scan ignition & title pops within `±1 frame` (`±33ms`) of kick/snare downbeats |
| **Original Full Mix** | `-20.0 dBFS` RMS / `-1.0 dBFS` Peak (`44.1 kHz` stereo) | Master to **`-14.0 ± 0.5 LUFS`**, **`True Peak <= -1.0 dBTP`** (`48 kHz` stereo AAC `192k`) |
| **Separated Voice Stem (`vocals.wav`)** | `-20.7 dBFS` RMS / `-2.0 dBFS` Peak (`85%` speech duty cycle, pitch ~`167 Hz`) | Voice-first narration (ElevenLabs EN or clean human VO) ducking BGM `-4 to -6 dB` |
| **Separated Music Stem (`music.wav`)** | `-29.1 dBFS` RMS / `-3.4 dBFS` Peak (subtle electronic pulse bed, `~8.4 dB` below VO) | Clean electronic / tech-pop / synthwave underscore sitting `-8 to -11 dB` under VO |
| **Separated SFX Stem (`effects.wav`)** | `-34.4 dBFS` RMS / `-4.7 dBFS` Peak (`8` distinct transient peaks) | Crisp layered digital scan whoosh + crystal chime + UI clicks at `-6 to -10 dBFS` peak |

---

## 2. Exact SFX Cue Map (Observed + Stem-Verified)

| Cue Time | Visual Event | Sound Character | Local Recreation Tool (`earshot` / `uisfx` / `SoundCraft`) |
|---:|---|---|---|
| `0.10–0.30s` | White chromatic flash -> Pixel Scan #1 ignition | Sharp crystalline digital data-chirp + airy filtered whoosh | `earshot make "glassy sci-fi scanner sweep whoosh"` + high-passed noise riser |
| `2.90s` | AE workspace pull-back (`"After Effects"`) | Snappy soft UI pop / woody click | `real-sfx` `uisfx` `studio/pop` or `glass/tap` |
| `3.60s` | Motion-blur whip cut (`"In just"`) | Short tight air-whip whoosh (`0.22s`) | `earshot make "fast short whip pan whoosh"` |
| `4.90s` | Pixel Scan #2 ignition (`"Follow me"`) | Shimmering prismatic scan sweep + resonant chime | `earshot make "bright digital scan shimmer sweep"` |
| `9.30s`, `15.20s`, `18.60s` | AE keyframe/dropdown clicks | Subtle crisp mechanical UI click / ding | `real-sfx` `uisfx` `mechanical/click` + `minimal/select` |
| `42.40–43.70s` | Final Climax Pixel Scan (`"That's the whole effect."`) | Rising glassy cyber-sweep peaking into warm sub-bass bloom thud at magenta burst (`43.55s`) | `earshot make "futuristic holographic scan riser"` layered with `SoundCraft` `60 Hz` sub hit |

---

## 3. CPU-Safe Windows Audio Mastering Recipe (`48 kHz`)

```powershell
# 1. Generate bespoke scan SFX offline with earshot (no network, no GUI)
& "C:\Users\Refalia\.tools\earshot\.venv\Scripts\earshot.exe" make "glassy holographic digital scanner whoosh sweep" --out "audio/sfx_pixel_scan.wav"
& "C:\Users\Refalia\.tools\earshot\.venv\Scripts\earshot.exe" make "tight snappy whip pan air whoosh" --out "audio/sfx_whip.wav"

# 2. Mix VO + BGM + beat-locked SFX with real-sfx/mix.py or SoundCraft CLI, then master with FFmpeg (-threads 4)
ffmpeg -y -threads 4 -i "audio/premix_48k.wav" `
  -af "highpass=f=38,loudnorm=I=-14.0:TP=-1.2:LRA=10,alimiter=limit=0.88:attack=0.5:release=30:level=false" `
  -ar 48000 -ac 2 -c:a aac -b:a 192k "audio/master_48k.m4a"
```
