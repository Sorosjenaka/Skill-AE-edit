---
name: after-effects-optimum-mcp
description: Control local Windows Adobe After Effects 2026 via the installed `@kumoproductions/mcp-aftereffects` MCP server (`aftereffects`) to build, edit, inspect, visually QC (`ae_render_frame`), and CPU-safely render Optimum motion-graphics videos inside `c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio\`. Activate whenever editing `.aep` projects, automating After Effects layers/keyframes/effects/expressions, or producing Optimum videos in After Effects 2026.
---

# After Effects 2026 MCP Production Workflow (Optimum Studio)

## 1. Installed Environment (Verified on Windows 11)
- **After Effects**: `Adobe After Effects 2026` (`C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\AfterFX.exe` & `aerender.exe`)
- **MCP Server**: `aftereffects` (`@kumoproductions/mcp-aftereffects v0.3.2`) registered globally in `C:\Users\Refalia\.gemini\config\mcp_config.json` with `AE_MCP_EXE` locked to AE 2026 and `AE_MCP_ENABLE_EVAL=1`.
- **Resident Startup Agent**: `C:\Users\Refalia\AppData\Roaming\Adobe\After Effects\26.0\Scripts\Startup\mcp-aftereffects-agent.jsx` (silent mailbox at `%TEMP%\mcp-aftereffects\runtime` — active automatically after restarting AE 2026 with **Allow Scripts to Write Files and Access Network** enabled).
- **Studio Root**: `c:\Users\Refalia\Downloads\Video Motion\optimum_ae_studio\` (see `OPTIMUM_AE_STUDIO_MANIFEST.json`).

## 2. Session Start Checklist (Always Run First)
1. Call `ae_version_info` and `ae_context` (or `ae_project_info`) to confirm AE 2026 responds cleanly and inspect the open project/compositions.
2. Call `ae_catalog` before calling `ae_do` so every atomic operation name and argument schema is exact.
3. Always save a clean backup / `.aep` inside `optimum_ae_studio\projects\` via `ae_save_project` before major destructive edits.

## 3. Strict Optimum Brand & Asset Discipline
- **STRICT ISOLATION**: NEVER import Pvium assets into Optimum AE projects.
- **Asset Library**: Pull footage, character poses, props, and SFX from:
  - `c:\Users\Refalia\Downloads\Video Motion\03_ASET_OPTIMUM_SQUAD_LAMBO_KARDUS\` (`01_Lambo_Kardus...` through `06_Audio_SFX_Dan_BGM_Bank`)
  - `c:\Users\Refalia\Downloads\Video Motion\opt_film_prod\refs\` (including official Legendary Gold TurboCard `05_gold_turbo_card_official.png`)
  - `c:\Users\Refalia\Downloads\Video Motion\opt_film_prod\remotion_inserts\` (`insert_08_web_activate.mp4`, `insert_10_ending_speed_is_money.mp4`)
- **Banned Static Poses (NEVER IMPORT)**: `opt_clean_v2.png`, `optimum_clean.png`, `optimum.png`, `optimum_clean_sticker.png`, `soros_clean_v2.png`, `soros_clean.png`, `soros_chad.png`, `soros_chad_v2.png`, `soros_chad_v3.png`. Use dynamic action/editorial poses or fresh generated styles.
- **Brand Tokens**: Obsidian-Slate `#232731`, Satin Liquid-Chrome `#E2E8F0`, Electric Cobalt `#1D4ED8`, Canary Yellow `#FACC15` (for pop-brutalist/Persona styles). Official Optimum Signal stats: `-110ms` lead, `99.86%` first, `24H Trial for $1` (`getoptimum.xyz/pricing`).

## 4. Pro AE 2026 Motion-Craft Standards (`references/bart_vfx_ae2026_pro_cookbook.md` & `bart-vfx-ae2026-mastery`)
Read `references/bart_vfx_ae2026_pro_cookbook.md` (v2.0 — 12 `@Bart_VFX` masterclasses synthesized) and reuse `bart-vfx-ae2026-mastery/scripts/bart_vfx_ae2026_helpers.jsx` before designing any 3D camera rig, SaaS/Apple UI build, stylization pass, or micro-transition:
- **Verbatim Bart_VFX Expressions**: Exact Inertial Bounce (`amp=0.06, freq=1.8, decay=5`), Keyframe-Free Kinetic Text `Expression Selector` (`delay=0.03..0.05, a=150, f=1.8..2.1, d=6..8`), `.valueAtTime(time - 0.1)` follow lag, and Slider-Ramped Wiggle.
- **Chained Multi-Null Momentum & `all one` Stitcher**: Overlapping chained Nulls (`all controller 1 -> N` / `CAM_CTRL_1 -> N`) + global alternating `±tilt` micro-rotation stitcher + `Shift-Parent` anchor snap (eliminates curved-path hold drift).
- **Viral SaaS & Apple Interactive UI**: Zero-distance ambient shadow (`Opacity 20%, Dist 0, Softness 150`), Track Matte + Drop Shadow separation fix, native Glassmorphism (`Adjustment Layer ON + Gaussian Blur 15–20` rounded rect), cursor-proximity glowing border (`Fast Box Blur 50–70` Track Matte), procedural `Repeater + Mask Path` charts, and `Horizontal Ramp-Up` text wipes.
- **Poster-to-3D Stylization & Fake Glow**: Anti-pitch-black BG (`Tint + Exposure -4.75`), `CC Radial Fast Blur (99, Brightest)` + blurred `Add 23%` bloom (zero native Glow), 4-plane Z-parallax, 2D CRT micro-grid (`Width 6, Border 1, Soft Light`), and Inverted-Ellipse Prime-Lens `Radial Blur (2.5–3.0)`.
- **3 Native 2026 Luxury Micro-Transition Stacks**: Split-Invert `3f` Snap, Tech-Grid + `Directional Blur` Shake `6f`, `Wave Warp + Venetian Blinds + Horizontal Turbulent + ADD Curves` `4f` flash, and `Fast Box Blur` Rack Focus.
- **Live Viewport & Void-Safe Laws**: Keep `STUDIO_BG` and top finishing stack **2D** (zero 1-frame black edges on whip-pans) and ALWAYS call `main.openInViewer();` before `app.project.save()`.

## 5. Mandatory Zero-Defect Visual QC & CPU-Safe Render Gate
1. **Per-Beat Visual Check (`ae_render_frame`)**: After creating or modifying each scene/cut in AE, call `ae_render_frame` at key timestamps (start, action peak, transition, end) and inspect the PNG directly via `read_file` to verify zero overlap, clean alpha/matting, readable typography, and accurate pose/logo placement.
2. **CPU-Safe Final Export**: Never overload the laptop GPU. Export final comps via `optimum_ae_studio\scripts\ae_render_cpusafe.ps1` (`aerender.exe -mem_usage 40 65` + FFmpeg `-threads 4`, `libx264 CRF 18 yuv420p +faststart`, `AAC 192k`, `-14.0 LUFS / TP <= -1.8 dBFS`).
3. **Final Contact Sheet & Playback**: Extract full contact sheet + directly watch/listen to the `.mp4` via `read_file` before reporting completion.
