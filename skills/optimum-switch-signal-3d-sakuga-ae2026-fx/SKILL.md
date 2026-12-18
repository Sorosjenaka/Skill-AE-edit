---
name: optimum-switch-signal-3d-sakuga-ae2026-fx
description: Production-verified 3:2 (1620x1080 @ 30fps, 16-bit, 19.13s, 15 exact shots, 318 AE layers) TRUE-3D Dark Seinen Manga Noir "SWITCH SIGNAL / 2026" dual-cycle Crimson-vs-Cobalt sakuga AMV edit powered by Adobe After Effects 2026 + AE Studio 40-Dept SDK v4.0 + Three.js r187 + Google Flow 2K reference-locked cast + Google Music beat-locked Cyber-Phonk soundtrack.
---

# Optimum Switch Signal 3D Sakuga AE 2026 System (`optimum-switch-signal-3d-sakuga-ae2026-fx`)

Production-locked & user-ACC'd blueprint for building a full **TRUE-3D 40-Department After Effects 2026 (16-bit)** dual-cycle anime sakuga showcase (`1620×1080 @ 30fps`, `19.1333s`, `318` layers) combining:
- **Google Flow `2K` (`2752×1536`)** reference-locked 7-head Dark Seinen Manga Noir cast (`ZERO` chibi, `ZERO` pose recycling, exterior-floodfill matte preservation).
- **AE Studio 40-Department SDK v4.0** (`02, 08, 10, 12, 16, 20, 21, 23, 26, 27, 28, 34, 00-qa`):
  - **Dept 20 (`Logo3D`)**: 18-slice 2.5D Extruded Metallic Optimum Monument (`Shot #01` & `Shot #15`) — NEVER flat 2D clipart.
  - **Dept 16 (`Text3D`)**: 3 True `ADBE Advanced 3d` Extruded Title Pre-Comps (`2026`, `SWITCH SIGNAL`, `SWITCH SPEED`) isolated inside Advanced 3D pre-comps dropped into a Classic 3D 16-bit master comp.
  - **Dept 10 (`Orbit3D`) & Dept 23 (`Parallax3D`)**: Gimbal-free 3-Axis 3D Orbiting Camera + 2.5D depth-extruded heroes (6–8 Z-slices) + 3D tilted architectural rooftop grid floors.
  - **Dept 26 (`LightingVFX`) & Dept 27 (`Particles3D`)**: 3-Point 3D lighting, Volumetric God-Rays, `CC Light Sweep`, and camera-aware native `CC Particle World` Dust/Embers/Bokeh (ZERO `ADBE Fractal Noise`).
- **Three.js r187 VFX Passes** (`1620×1080 @ 30fps`): Crimson Tunnel (`vfx_02`), Ink Vortex (`vfx_03`), Cobalt X-Slash (`vfx_04`).
- **Google Music Beat-Locked Soundtrack**: Instrumental Cyber-Phonk (`MIDNIGHT VELOCITY`, `120.00 BPM` tempo-locked via `atempo=0.986` -> `118.2 BPM`) hitting:
  - Drop 1 at `t = 0.83s` (`Shot #02` Loop 1 slam)
  - Drop 2 at `t = 9.05s` (`Shot #09` Loop 2 slam)
  - Anthemic Outro Slam at `t = 16.10s` (`Shot #15` 3D Finale ignition)
  - Broadcast `I = -14.6 LUFS`, `True Peak = -2.4 dBFS`.

## 15-Shot Structure (`0.000s -> 19.1333s`)
1. **Shot #01 (`0.000–0.833s`)**: 18-Slice 3D Extruded Optimum Monument + twin 3D neon orbital rings + God-Rays -> 2-frame electric-blue 3D silhouette slam bridge.
2. **Shot #02 (`0.833–1.944s`)**: Loop 1 Crimson Rooftop 3D Sprint (Hero 1: Optimum Leader).
3. **Shot #03 (`1.944–2.889s`)**: Crimson Tunnel -> Bullseye electric-blue silhouette impact.
4. **Shot #04 (`2.889–4.056s`)**: Ink Vortex (`2.889–3.356s`) -> 3D Tilted Hero 2 Eyes Macro (`3.356–4.056s`) + full-color RGB fringe burst.
5. **Shot #05 (`4.056–5.889s`)**: Hero 2 Pose -> White Lunge -> Adv3D `SWITCH SIGNAL` + cyan/red neon arrows.
6. **Shot #06 (`5.889–7.056s`)**: Cobalt X-Slash -> Hero 3 Dive (`6.48s`) -> Hero 3 Heterochromia Eyes Macro (`99.86% FIRST`).
7. **Shot #07 (`7.056–8.056s`)**: Hero 3 soaring over Adv3D `2026` + Z-staggered starbursts.
8. **Shot #08 (`8.056–9.056s`)**: Overhead White Crowd Dive in 3D tilt + chromatic burst.
9. **Shot #09 (`9.056–10.056s`)**: Loop 2 Cobalt Rooftop 3D Sprint (Hero 4: Flash) synced to Drop 2.
10. **Shot #10 (`10.056–11.000s`)**: Tunnel -> Bullseye silhouette impact (Hero 4).
11. **Shot #11 (`11.000–12.056s`)**: Ink Vortex -> 3D Tilted Hero 5 Mask Eyes Macro.
12. **Shot #12 (`12.056–13.889s`)**: Hero 5 Pose -> White Lunge -> Adv3D `SWITCH SPEED`.
13. **Shot #13 (`13.889–15.056s`)**: Cobalt X-Slash -> Hero 1 Pose #2 Dive (`+45px` Y headroom) -> Clean Visor Macro (`0%` flare pollution).
14. **Shot #14 (`15.056–16.111s`)**: Hero 1 Pose #2 soaring over Adv3D `2026` -> plunge to dark.
15. **Shot #15 (`16.111–19.1333s`)**: 16-Slice 3D Glyph Flip -> 18-Slice Brushed-Metallic 3D Extruded Official Optimum Mark + twin 3D orbital rings + 3D Cyber-Grid Floor + RGB Chromatic Split Official Wordmark + `SIGNAL · DC · LONDON · TOKYO · OHIO` + `getoptimum.xyz/traders`.

## Critical Production Gotchas (Battle-Tested Fixes)
1. **3D Z-Plane Separation Law (Anti-Chest-Slicing)**:
   - NEVER tilt 3D backdrop shapes (`xRotation != 0`) near orbiting 2.5D heroes. Lock strict Z hierarchy:
     `BG (+480) -> Stripes (+380) -> Seal (+260, xRot=0) -> Backdrop Arrow (+160) -> Hero (-30..-95) -> Foreground 3D Titles (-85) -> Foreground Neon Arrows (-135)`.
2. **RGB Chromatic Split Green-Bug Workaround**:
   - Do NOT use `AEStudio.OpticsDistort.addSubtleRGBChromaticSplit` directly on AE 2026 Classic 3D plates (causes pure-green render). Keep the base layer 100% normal full-color RGB and add two `28%` opacity `ADD` Red (`Z-4`) & Cyan (`Z-3`) offset duplicates during the `0.28s` impact window.
3. **Post-`AEStudio.QA.run(comp)` Mandatory Cleanup**:
   - Delete injected duplicate `STUDIO_MASTER_FINISH_2D`, disable `motionBlur` on sharp `2K` hero/macro plates, and explicitly re-lock `comp.frameRate = 30; app.project.bitsPerChannel = 16;`.
4. **White-Background Cutout Matting**:
   - Use **exterior floodfill ONLY** on characters with white teeth, white mask/visor highlights, white katana blades, or striped scarves so interior white details stay 100% solid.
5. **GPU CUDA Safety & Disk Hygiene**:
   - ZERO `ADBE Fractal Noise`, ZERO ProRes/AVI intermediates (`H.264 - Match Render Settings - 15 Mbps` temp), and ALWAYS wrap `aerender.exe` in a PowerShell `try { ... } finally { ... }` cleanup block.

## Bundled Scripts & References
- `scripts/build_optimum_switch_signal_3D_40dept_ae2026.jsx` — Complete 318-layer 16-bit AE 2026 builder.
- `scripts/render_and_mux_switch_signal.ps1` — `aerender.exe` + FFmpeg `-crf 17` + broadcast `alimiter=limit=0.72` + Hard-Gate QC + auto-cleanup.
- `references/adaptation_plan.json`, `references/style_fingerprint.json`, `references/final_mp4_24up.jpg`.
