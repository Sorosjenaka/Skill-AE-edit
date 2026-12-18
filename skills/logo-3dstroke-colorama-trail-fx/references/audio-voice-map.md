# Audio, Tempo & SFX Cue Architecture (`logo-3dstroke-colorama-trail-fx`)

## 1. Measured Reference Audio DNA (`rea-video` UVR Stem Separation on `showcase_48s.mp4`)

| Metric | Measured Value | Notes |
|---|---|---|
| **Sample Rate / Channels** | `44,100 Hz` Stereo AAC (upsample to `48,000 Hz` in production!) | Source `pvu2cmJWEfI` format `140` |
| **Integrated Loudness** | `-21.9 dBFS` | Tutorial VO + chill BGM mix (deliver final contest video at **`-14.0 LUFS`**, **`TP <= -1.0 dBTP`**) |
| **Peak Level** | `-5.0 dBFS` | Headroom-safe |
| **BGM Tempo & Key** | **`112.3 BPM`** (half `56.2` / double `224.7`), **`F major`** (confidence `0.785`) | Runs `84%` of clip (`3.0–47.5s`); section shifts at `22.5s`, `30.0s`, `35.0s` |
| **Voiceover Activity** | `84.4%`, median pitch **`140.4 Hz`** (male English tutorial VO) | Clean separated `stems/vocals.wav` & `stems/music.wav` (note: detector marked 64% TTS prior, actual creator VO confirmed human casual speech with `"um/like"` phrasing & chuckle at `03:09`) |
| **Detected Discrete SFX** | `1` hard pop (`10.7s` on overview cut into `TOMATO SAUCE`) | Tutorial voice dominates; light UI clicks under voice |
| **Cuts vs Beat Grid** | `21%` on beat (tutorial voice-led pacing) | For pure **contest logo stings**, lock **100%** of impacts/glitches directly to the BGM beat grid (`112–128 BPM`)! |

---

## 2. Production Logo Sting SFX Cue Map (`3.5s` / `105 frames` @ `30fps` — `earshot` + `SoundCraft`)

Synthesize offline with `C:\Users\Refalia\.tools\earshot\.venv\Scripts\earshot.exe` (and mix/normalize to `-14.0 LUFS` / `TP <= -1.0 dBTP` via `soundcraft-cli.exe` or FFmpeg `-threads 4`):

| Time (`30fps` frame) | Visual Logo Event | Pillar | SFX Layer Recipe | Target Relative Level |
|---|---|---|---|---|
| `0.00s` (`f0`) | 2-frame LED dot glitch wake-up | P5 | Crisp digital micro-click + filtered white-noise static tick (`40ms`) | `-14 dBFS` |
| `0.07s–0.47s` (`f2–f14`) | 3D Spiral comet ribbons accelerate into vortex | P1 | Rising stereo-panned air whoosh + harmonic pitch swell (`180 Hz -> 1.8 kHz`) | `-10 dBFS` |
| `0.40s` (`f12`) | Foreground bokeh ribbon lens whip-pass | P1 | Fast Doppler whip-swish panned L->R (`160ms`) | `-8 dBFS` |
| `0.65s` (`f20`) | Optional `3–6f` micro silence pocket (`0.10–0.20s` BGM duck) | — | Clean tension air-gap before emblem slam! | `-inf` (duck BGM `-18 dB`) |
| `0.80s` (`f24`) | Solid Glass emblem locks in + `Roughen Edges -> 0` snap | P2 | Deep sub-bass drop (`55 Hz -> 32 Hz`) + crystalline glass chime impact | **`-3 dBFS` peak** |
| `0.90s–1.30s` (`f27–f39`) | Per-letter elastic overshoot stagger (`5–7` glyphs) | P3 | Pitch-ascending tactile bubble/glass pops (`+1 semitone` per glyph, `55ms` spacing) | `-12 dBFS` |
| `1.35s` (`f40`) | Liquid-drip + color-echo tagline slide | P3 | Soft velvety silk/liquid sweep (`250ms`, low-pass `3.5 kHz`) | `-15 dBFS` |
| `1.50s–2.60s` (`f45–f78`) | Inner-Shadow -> Colorama holographic phase wave | P4 | Ethereal F-major / tonic crystalline shimmer pad + tiny stardust sparkle pings | `-16 dBFS` |
| `3.20s` (`f96`) | Clean transition out into Act 1 (or hold tail) | P5 | Subtle reverse breath into Act 1 downbeat hit | `-12 dBFS` |

### FFmpeg Post-AAC True-Peak Limiter (Mandatory Before Delivery)
```powershell
ffmpeg -y -threads 4 -i video_only.mp4 -i master_mix_48k.wav `
  -c:v copy -c:a aac -ar 48000 -ac 2 -b:a 192k `
  -af "highpass=f=38,lowpass=f=15500,alimiter=limit=0.78:attack=0.5:release=30:level=false" `
  -movflags +faststart final_logo_sting_1080p30.mp4
```
