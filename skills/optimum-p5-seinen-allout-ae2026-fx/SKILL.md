---
name: optimum-p5-seinen-allout-ae2026-fx
description: Production-verified 1:1 (1080x1080 @ 30fps, 17.3333s, 520 frames, 28 exact shots) Persona 5 Royal "All-Out Attack" Dark Seinen Manga Noir x Shigenori Soejima 2D Anime clone system for Adobe After Effects 2026 (16-bit) + AE Studio 40-Dept SDK + Three.js r187 + Google Flow 2K reference-locked cast.
---

# Optimum Persona 5 Royal — Dark Seinen All-Out Attack (`1080×1080 @ 30fps`, `17.3333s`, 28 Shots)

Production-proven, ACC-approved After Effects 2026 16-bit motion-graphics & character-cast architecture cloned 100% frame-for-frame from the Persona 5 Royal All-Out Attack edit (`17.3333s`, `520` frames, `28` shots, original 48 kHz audio), upgraded with **Dark Seinen Manga Noir × Shigenori Soejima 7-head adult/teen proportions** and official `@get_optimum` branding.

## 1. Visual Identity & Hard Character Locks
- **Art Style**: Dark Seinen Manga Noir heavy black ink cross-hatching + Shigenori Soejima Persona 5 Royal 2D cel-shaded anime.
- **Strict Body Proportions**: **7-head-tall lean adult/teen proportions** — ZERO chibi/bobblehead inheritance, ZERO real photographs of human founders (always stylize Prof. Muriel Médard & Kent Lin into sharp 2D Soejima anime portraits/full-bodies), ZERO generic human faces on masked/stylized characters (Flash stays pitch-black void + 2 glowing ice-blue eyes; Optimum keeps clean lavender peanut-infinity visor + crisp tapered black-ink anime smirk; Jultoshi keeps matte black/purple Phantom mask; Sunday matches cold stoic narrowed eyes, deadpan mouth, zero blush, chunky red-white striped scarf, dark leather tactical jacket, aviator goggles).
- **Cast Roster Policy**: 7 characters (Optimum Leader, Flash, Sunday, Jultoshi, Soros, Muriel, Kent) — **ZERO Dikzy, ZERO Baster**.
- **Official Logo Finale Lock**: NEVER synthesize a custom 3D balloon/tube Optimum logo. Always composite pixel-accurate `official_optimum_logo_3d.png` + `official_optimum_wordmark_white.png` with clean vertical spacing (zero `'p'` descender collision).

## 2. Google Flow `2K` Reference-Locked Asset Pipeline
1. Upload all 7 canonical character originals once into Google Flow (`Nano Banana 3`, `1:1`, `2K Ukuran asli` — never `1K`).
2. Attach **only 1 character reference chip per prompt** (2 chips only for the Velvet Room Duo card) and include explicit `STRICTLY TALL, LEAN, 7-HEAD-TALL ADULT/TEEN ANIME BODY PROPORTIONS` + `ZERO TEXT, ZERO WATERMARKS` constraints.
3. Produce:
   - **12 Finishing Splash Cards** (`2048×2048` `2K`, matching the 12 iconic P5R palettes: Joker Crimson, Ryuji Yellow/Cyan Punk, Ann Hot Magenta, Morgana Monochrome Film-Strip, Yusuke Sumi-e Ink, Makoto Cracked Concrete, Futaba Neon Green Cyber Glitch, Haru Rose Baroque, Akechi Gold/Crimson Chessboard, Kasumi Crimson Rose Petals, Black Mask Monochrome Gothic, Velvet Cobalt Duo).
   - **7 Full-Body Stage Cutouts** (`2K` on pure `#FFFFFF` studio background) extracted via OpenCV exterior floodfill + enclosed-pocket removal + RGB edge white-halo decontamination (`matte_stage_cast.py`).

## 3. AE 2026 16-Bit 40-Department Architecture (`ae_studio_sdk.jsx`)
- **Modules Loaded**: `AEStudio.loadDepartments(["02", "08", "12", "18", "26", "34", "00-qa"])`.
- **Comp Spec**: `1080×1080`, `30 fps`, `16-bit`, `17.3333s`, ZERO `ADBE Fractal Noise` (CUDA-safe).
- **Opening Glass Shatter**: Three.js r187 pre-rendered `vfx_01_glass_shatter.mp4` (`Screen` / `Add` composite on Shot #01).
- **3D Persona Battle Stages**: Tilted black 3D floor + `#D90014` Crimson / `#0B18B8` Velvet Cobalt radial backdrop + 3 wobbling enemy silhouettes + full-body 7-head stage cutouts + perspective-compensated 3D headlines (`X = 84` at `Z = -120` with `camDist = 1500` projects safely inside left border).
- **Critical AE Bug Workarounds (Verified)**:
  1. **NO `ADBE Geometry2` Whip Zoom**: `AEStudio.TransitionsWhip.addZoomPunchTransition` overshoots 1-frame scale jumps to ~`1%` (causing `0.267s` black gaps). Replace with smooth 3D Camera Z-Punch keyframes directly on `CAM_02_Z_PUSH` (`Z: 0 -> -280/-310 -> +140/+150 -> 0`).
  2. **NO Adjustment-Layer Shake Blackouts**: Move damped-sine beat shake expressions directly onto `Null_Continuous_Drift` (Dept 02 3D Camera Rig).
  3. **Controlled Bloom & Specular**: Keep card `CC Light Sweep` intensity at `13` (width `65`), `Studio_Bloom_Tight/Wide` at `0.14 / 0.08`, and master `2.8%` monochromatic film grain.
  4. **ExtendScript Footage Reload**: Always use `it.mainSource.reload()`, not `it.reload()`.

## 4. Render & Hard-Gate QC Standards
- Render via `aerender.exe` (`H.264 - Match Render Settings - 15 Mbps` inside PowerShell `try { ... } finally { ... }` auto-cleanup) -> mux with `48 kHz` stereo original audio (`-af "highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false"`).
- Hard-Gate Verification: `BLACKDETECT = 0`, `FREEZEDETECT = 0`, `I ≈ -13.5..-14.0 LUFS`, `True Peak <= -1.2 dBFS`, `10-up` opening 1s strip, `24-up` full contact sheet, and full `.mp4` direct watch-through via `read_file`.

## 5. Reusable Production Scripts
- `scripts/build_optimum_p5_signal_40dept_ae2026.jsx` — Master 184-layer 28-shot AE 2026 builder.
- `scripts/render_and_mux_p5_signal.ps1` — `try/finally` auto-cleanup `aerender` + `ffmpeg` muxer & QC runner.
- `scripts/matte_stage_cast.py` — OpenCV white-BG exterior floodfill + enclosed gap + RGB edge despill cutout extractor.
