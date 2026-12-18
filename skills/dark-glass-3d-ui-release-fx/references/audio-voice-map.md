# Audio, Rhythm & Tactile SFX Map — `dark-glass-3d-ui-release-fx`

Measured from reference release reel (`source.mp4`, `60.533s`, AAC stereo `44.1 kHz`) via **FFmpeg `volumedetect`**, **`rea-video` UVR MDX-Net + BandIt v2 stem separation**, and **`moodreel sync`**.

---

## 1. Master Audio Profile & Measured Stems

| Stem File | Sample Rate | Channels | Duration | RMS (dBFS) | Peak (dBFS) | Delta vs Music | Role |
|---|---|---|---|---|---|---|---|
| **`original.wav`** (full mix) | `44,100 Hz` | `2` (stereo) | `60.51s` | **`-15.1 dBFS`** | **`-2.1 dBFS`** | — | Complete wall-to-wall mix |
| **`music.wav`** (instrumental bed) | `44,100 Hz` | `2` (stereo) | `60.51s` | **`-15.3 dBFS`** | **`-2.2 dBFS`** | `0.0 dB` | Upbeat brass-funk / Brazilian-phonk-bounce groove |
| **`vocals.wav`** (chopped hook) | `44,100 Hz` | `2` (stereo) | `60.51s` | **`-31.4 dBFS`** | **`-10.4 dBFS`** | **`-16.1 dB`** | **NO spoken VO!** Rhythmic chopped vocal hook baked inside the BGM (`~400.9 Hz`, `26.4%` active) |
| **`effects.wav`** (UI SFX layer) | `48,000 Hz` | `1` (mono) | `60.51s` | **`-41.9 dBFS`** | **`-14.2 dBFS`** | **`-26.6 dB` RMS / `-12.0 dB` pk** | Sparse, surgical tactile UI hits (`10` hits / `8` distinct assets) |

> **Important False-Positive Correction (`rea-video`):** Automated audio heuristics flagged `voice: True (26.4%, TTS 64%)`. Direct multimodal listening + stem RMS proves **`vocals.wav` sits `-16.1 dB` below `music.wav`** and contains only a melodic chopped Portuguese vocal hook inside the track — **ZERO spoken narration / ZERO TTS voiceover**. All verbal information is carried by the **two-tier rolling lower-third captions**.

---

## 2. Tempo, Key & Musical Structure

- **Tempo (Cross-Tool Verified):**
  - `rea-video`: **`105.5 BPM`** (`F major`, key confidence `0.778`, `89%` music duration `4.0–60.0s`)
  - `moodreel sync`: **`105.287 BPM`** (`37` optical cut/impulse peaks detected at `30.00 fps` — within **`0.2%`** agreement!; `107` beats, `27` downbeats, `60` kicks, `44` snares, `108` hi-hats; `aligned.cut.beat` `8%` vs `12%` chance; `aligned.surge.hat` `15%` vs `12%` at `+1.0 ms` offset; `snare` energy `z=1.6`, `kick` micro-impulse `z=2.0`, `kit_music.shake_px: null` — proving cuts are **narrative UI-phrase choreographed** without jittery constant camera shake!).
  - **Beat Grid @ `30.00 fps`:** `1 quarter-note beat ≈ 0.570s (17.1 frames)` · `half-beat ≈ 0.285s (8.55 frames)` · `4-beat bar ≈ 2.28s (68.4 frames)`.
  - Note: Average walkthrough shot (`#05–#10`) is **`2.13–2.30s` = exact `1-bar` musical phrase!** Staccato recap cuts (`#16–#24`) run **`10–11 frames` (`0.33–0.37s`)** — slightly tighter than a dotted eighth-note, delivering crisp forward momentum.
- **Section Changes (`rea-video`):**
  - `0.0–4.0s`: Sparse atmospheric build (lets laser flare breathe before main groove drops)
  - **`8.5s`**: Groove drop enters right on Shot `#04` (multi-device fleet dashboard)
  - **`18.0s`**: Mid-groove texture lift on Shot `#06` (monitor map & glowing focus boxes)
  - **`38.0s`**: Late-groove shift on Shot `#14` (22-language matrix → auto-updater card)
  - **`45.5s`**: Pre-climax drive during Shot `#15` (7-row checklist stacking into `48.3s` 9-cut montage)
  - `52.2–60.5s`: Calm musical ring-out & clean ending aligned with `ends_with_video` fade-to-black.

---

## 3. Exact 10 Measured UI SFX Cues (`rea-video/video/sound.md`)

Instead of loud trailer booms on every frame, this grammar uses **restraint**: subtle UI dings, clicks, a single whip-whoosh, and staccato montage pops sitting **`-12 dB` below music peak** (`effects.wav` peak `-14.2 dBFS` vs music `-2.2 dBFS`).

| ID | Type | Time (s) | Frame (`@30fps`) | Visual Anchor in Reference | Lumora Solid Glass Recreation Target |
|---|---|---|---|---|---|
| `F1` | `ding` | `6.4s` | `@192` | `18°` feature-pill bokeh wall entry (`#03`) | Soft crystalline glass chime (`earshot` / `uisfx`) |
| `F2` | `click` | `17.7s` | `@531` | Workspace / drawer focus lock (`#05`) | Crisp mechanical micro-click |
| `F3` | `ding` | `19.9s` | `@597` | Lock/focus clock `09:41` bloom dissolve (`#06→#07`) | Subtle harmonic glass ping |
| `F4` | `whoosh` | `41.7s` | `@1251` | Auto-updater progress card sweep (`#14`) | Filtered airy silk-glass whoosh (HPF `300 Hz`) |
| `F5a` | `pop` | `44.2s` | `@1326` | 7-row checklist cascade drop (`#15`) | Soft warm bubble-glass pop (`-14 dBFS`) |
| `F5b` | `pop` | `48.6s` | `@1458` | Recap montage cut `#16 → #17` | Staccato UI tick/pop (`±1f` locked!) |
| `F6a` | `pop` | `49.2s` | `@1476` | Recap montage cut `#18` | Staccato UI tick/pop (pitched `+1–2 st` for lift) |
| `F6b` | `pop` | `50.0s` | `@1500` | Recap montage cut `#20 → #21` | Staccato UI tick/pop |
| `F7` | `ding` | `50.6s` | `@1518` | Recap montage cut `#22` | Bright aurora glass bell ping |
| `F8` | `ding` | `52.8s` | `@1584` | Outro emblem + wordmark lockup (`#26`) | Warm resonant crystalline resolution chord/chime |

---

## 4. Local Windows Audio Pipeline (Zero Raw License Violations)

### A. Dual Production Modes
1. **Pure Kinetic Music Mode (Ref #3 Native — Zero VO):**
   - Best for crisp `45–70s` release reels or sleek UI showcase sections inside a `90–105s` banger.
   - BGM drives the entire track at **`-14.5 LUFS`**, SFX hits layer cleanly at **`-12 to -16 dBFS`** peaks.
2. **Hybrid English VO + Music-Driven Montage Mode (Recommended for `90–105s` Lumora Banger):**
   - Use **ElevenLabs v3 expressive English (`EN`) VO** (via `ELEVENLABS_API_KEY` from `D:\Video Experiment\.env.local` — never print key!) during narrative/meme contrast acts, sidechain-ducking BGM **`-12 to -15 dB`**, then release BGM to full punch during the **7-row stack (`#15`)**, **9-cut staccato montage (`#16–#24`)**, and **outro lockup (`#26`)**.

### B. Verified Local SFX & Mastering Tools
- **`earshot`** (`C:\Users\Refalia\.tools\earshot\.venv\Scripts\earshot.exe`): Generate clean crystalline glass dings, soft switch clicks, filtered silk whooshes, and subtle laser hums (**zero harsh horns/alarms**).
- **`real-sfx` / `uisfx` (`0.4.0`)**: Synthesize crisp micro-tactile software clicks, slider ticks, toggle snaps, and pop cascades (`mix.py`).
- **`openverse-media-sfx`** (`openverse_media.py`): Optional CC0 ambient texture / foley (auto-logs `openverse_credits.json`).
- **`soundcraft-cli.exe`** (`C:\Users\Refalia\.storytold\bin\soundcraft\...`): Headless multi-track beat-locked mixing & LUFS normalization.

### C. Mandatory CPU-Safe Post-AAC True Peak Limiter (`FFmpeg -threads 4`)
Always finalize AAC `192k / 48 kHz` with brickwall ceiling protection so post-codec inter-sample peaks NEVER exceed **`-1.0 dBTP`**:

```powershell
ffmpeg -y -threads 4 -i video_silent.mp4 -i master_mix_48k.wav `
  -map 0:v:0 -map 1:a:0 -c:v copy `
  -af "highpass=f=35,lowpass=f=16000,loudnorm=I=-14.0:TP=-1.5:LRA=7,alimiter=limit=0.80:attack=0.5:release=30:level=false" `
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart final_1080p30.mp4
```

Verify loudness immediately after export:
```powershell
ffmpeg -threads 4 -i final_1080p30.mp4 -af ebur128=peak=true -f null - 2>&1 | Select-String "I:|LRA:|Peak:"
```
Target: **`I = -14.0 ± 0.5 LUFS`**, **`True Peak <= -1.0 dBTP`**.
