---
name: persona30th-relay-mask-amv-fx
description: >-
  Forensically analyzed & production-verified 16:9 (1920x1080 @ 30fps, 16-bit, 24.06s, 20 shots, 132.5 BPM F major, no voice)
  Persona 30th Anniversary tribute AMV blueprint with TRUE 2D anime sakuga motion: Google Flow Nano Banana 3 (2K, 0-credit chroma #00C840)
  pose-locked portraits + Omni 1.2 Flash I2V animated clips + AE 2026 Keylight 906 (1.2) + AE Studio v5.0 (cured ADBE Geometry2 matchNames).
---

# Persona 30th Relay Mask AMV Blueprint — v4 True 2D Anime Sakuga (`persona30th-relay-mask-amv-fx`)

Verified via `rea-video` + multimodal visual review (`20/20` shots) + **production-verified v4 render (`Optimum_P30_Relay_24s_v4_ANIME_FINAL.mp4`, `27.8 MB`, `722 frames`, `30 fps`, `16-bit`, `I=-16.5 LUFS`, `TP=-2.9 dBFS`, `black=0`, `freeze=0`)**:
- **Format:** `16:9` (`1920×1080 @ 30 fps`, `16-bit` AE 2026!)
- **Duration:** `24.06s` (`722` frames @ `30 fps`), `20` shots (`47.4–69.8 CPM`, avg cut ~`0.5–1.5s`)
- **Mix (eye-verified):** `51%` true frame-by-frame 2D anime animation (`Omni 1.2 Flash` I2V) + `35%` knockout masks/motion graphics/kinetic type + `14%` planar zoom/pan
- **Audio:** `132.5 BPM`, `F major`, **music bed only (zero voice)** — keep exact extracted `48 kHz` stereo track!

## Shot-by-Shot Beat Map (`0.00s – 24.06s`)

| Beat | Time | Color Polarity | Slots | Exact Pose & Visual Mechanic |
| :--- | :--- | :--- | :--- | :--- |
| **Opening Mask** | `0.00–2.47s` | Ivory `#F3F1EC` → Charcoal `#0E1015` | **5 live animated slices** | Giant bold `OPTIMUM` knockout mask (`TrackMatteType.ALPHA`) packing **live looping `Keylight` clips** side-by-side; cobalt datamosh glitch polarity flip light→dark at `1.20s` |
| **Portal Text Wipe** | `2.47–2.83s` | Mint Dark → Mint White | Transition | Giant `OPTIMUM` Z-portal zoom punch (`Dept 12` edge-safe) |
| **Solo #1 (Mint Cyan)** | `2.83–4.40s` | Mint Cyan `#6ECEC6` | **1** hero (`Optimum`) | Tight 3/4 bust, gloved fingers touching lower rim of infinity visor → widens grin (`shot_004_first` pose) + god-rays + ambient dust + diagonal ticker tapes |
| **Impact + Splash** | `4.40–5.30s` | Dark reset → Cyan/Ivory ink | Transition | `0.37s` dark impact reset with glowing white diagonal slash + pixel-mosaic `OPTIMUM` torn by `Roughen Edges` cyan/ivory ink burst |
| **Solo #2 (Crimson)** | `5.30–7.01s` | Signal Crimson `#D01E24` | **1** hero (`Soros`) | `#07` strict 90° LEFT profile blinking → blazing red eye (`timeRemap [0.0→0.72, 0.47→1.95]`) → `#08` right-weighted turn-back smirk pulling straw hat strap + golden lightning + embers + spinning vinyl badge |
| **Solo #3 (Gold)** | `7.01–9.34s` | Electric Gold `#E8C420` | **1** hero (`Flash`) | `#09` low-angle visor pull-down revealing golden eyes (`cobalt solarize flash @ 7.37–7.52s`) → `#10–#11` sharp LEFT profile + diagonal crimson slash behind neck + lightning + vinyl badge |
| **Duo #1 (Coral × Teal)** | `9.34–11.98s` | Coral `#C4383A` × Teal `#1C8094` | **2** heroes (`Sunday × Muriel`) | Tight P3 Portable side-by-side split: L faces right-upward (scarf whipping), R composed stare over glasses (wavy hair swaying); jump-cut zoom-out at `10.54s` |
| **Duo #2 (Crimson Noir)** | `11.98–14.35s` | Deep Crimson `#380A0E` | **2** heroes (`Muriel × Soros`) | Exact P2 faceoff: L fierce crimson glare through glasses (hair billowing), R WILD manic toothy grin tilted up (hair & talismans whipping) + vertical splitting lightning + CRT scanlines + embers |
| **Solo #4 (Violet Bookend)** | `14.35–17.75s` | Violet `#2A2258` | **1** hero (`Optimum`) | Mirror of Solo #1 (`shot_018_last`): gloved fingers tapping visor rim → BOTH golden eyes ignite → RIGHT golden-fire eye flares + mint solarize flash (`14.88–15.05s`) + red ECG card + giant white `OPTIMUM` slab slam (`17.49–17.75s`) |
| **Reverse Mask** | `17.75–20.50s` | Ivory → Dark Silhouette | **5 live animated slices** | Snap zoom-out into white knockout group mask revealing full live lineup dimming into dark watermark |
| **Kinetic Finale** | `20.50–24.06s` | Dark Obsidian + Amber box | `0` (Type + official mark) | Official `optimum_official_mark.png` + scattered per-character Wiggly Selector letter-slam `"WE ARE THE SIGNAL..." / "THE [OPTIMUM] LAYER."` |

## True 2D Anime Production Pipeline (Zero Static Stickers!)
1. **Pose-Locked 2K Key Art (`0 kredit` on Google Flow PRO)**:
   - Upload reference cutouts ONCE into a dedicated Flow project (e.g., `Optimum P30 Anime`).
   - Generate exact reference-matched tight shoulder-up poses with **`Gambar` → `Nano Banana 3` → `2k` (`2720×1530`) → `16:9` → `x1`** attaching each character PNG via `+` (`Bahan`).
   - Lock background prompt: `Pure flat solid chroma green #00C840 background with zero gradients, zero particles, zero wind streaks, zero text, zero cast shadows on background.`
   - Inspect all generated portraits visually before animating.
2. **True 2D Sakuga I2V (`Omni 1.2 Flash` — `12 kredit / 720p · 4 dtk · x1`)**:
   - Mode: `Video` → `Frame` (`Awal` = approved 2K portrait), `16:9`, `x1`, `Agen Flow` OFF.
   - **Mandatory clean-key prompt clause**: `static locked-off camera, strictly untouched solid flat chroma green #00C840 background, NO wind streaks, NO speed lines, NO air trails, NO smoke, NO particles, NO glow bleeding onto green background, NO shadows on background, NO text.`
   - Verified cleaner & sharper than `Veo 3.1 - Lite` (no drawn white wind streaks across green screen!).
3. **Precision Chroma Key in AE 2026 (`Keylight 906`)**:
   - Sample median corner RGB per `.mp4` via `ffmpeg` + Python (typical H.264 output: `RGB ≈ (6, 198, 70)`).
   - Verified `Keylight 906` matchNames:
     - `Keylight 906-0004` Screen Colour (per-clip sampled RGB `[r/255, g/255, b/255]`)
     - `Keylight 906-0005` Screen Gain (`101–102`, preserves chartreuse/white/cream!)
     - `Keylight 906-0006` Screen Balance (`50`)
     - `Keylight 906-0012` Clip Black (`14`)
     - `Keylight 906-0013` Clip White (`86`)
     - `Keylight 906-0015` Screen Shrink/Grow (`-0.8`)
     - `Keylight 906-0016` Screen Softness (`0.55`)
   - Measure opaque centroid `cx` per clip and anchor bottom edge (`anchorPoint = [cx, 720]`, `position = [targetX, 1094..1108]`) so bottoms never float during zoom/shake.
4. **AE 2026 Pitfalls Verified & Fixed**:
   - **`ADBE Geometry2` exact AE 2026 matchNames** (previously off-by-one in `Dept 04/12/28/81` — caused `VFX_IMPACT_DAMPED_SHAKE` to animate `Opacity` to `0%`!):
     - `-0001` Anchor Point, `-0002` Position, `-0011` Uniform Scale, `-0003` Scale Height, `-0004` Scale Width, `-0005` Skew, `-0006` Skew Axis, `-0007` Rotation, **`-0008` Opacity**, `-0009` Use Comp Shutter Angle, `-0010` Shutter Angle, `-0012` Sampling.
   - **`timeRemapEnabled = true` rule**: ALWAYS add target keys (`setValueAtTime`) **before** deleting default `0/dur` keys — deleting all keys hides/disables `Time Remapping`.
   - **Wiggly Selector rule**: Set `ADBE Text Temporal Freq = 0`, `Character Correlation = 0`, and animate BOTH `Max Amount (100→0)` & `Min Amount (-100→0)` **before** adding `ADBE Text Selector` (which invalidates earlier `ws` refs).
   - **Dept 02 3-tier camera rig**: `nPan` & `nZoom` are parented to `nDrift` (`[960,540,0]`), so local coords are `[0, 0, 0]`.
   - **30 FPS Law**: Always re-lock `master.frameRate = 30; app.project.bitsPerChannel = 16;` after `S.QA.run()`.

## Reference Script
- `scripts/build_optimum_p30_v4_anime.jsx` — complete production-verified build script.
- `scripts/render_and_mux_p30.ps1` — headless `aerender` (`H.264 15 Mbps` temp) → FFmpeg (`CRF 18`, `30 fps`, `AAC 192k 48kHz alimiter=0.72`) with `try/finally` temp wipe.

## Mandatory Brand Rules
- **Official Logo Only**: Never hand-code the Optimum `o`/peanut-infinity SVG; always use `optimum_official_mark.png`.
- **No Meta/HUD Junk**: Zero `"SCENE 01"`, `"RELEASE v4.0"`, etc.
- **Audio Default**: Keep exact original extracted `48 kHz` stereo track unless requested otherwise.
