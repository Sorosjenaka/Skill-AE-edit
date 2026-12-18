---
name: dark-saas-chromium-ae2026-fx
description: High-craft 16:9 (1920x1080 @ 30fps) Dark-Mode Obsidian SaaS Launch Commercial system fused via rea-video from Winning Hunter (3D tilted dark web-app macro pushes, pixel-mosaic checkerboard wipes, 5-card fanned stack, giant glowing toggle switch, clean logo lockup) and Codex (matte #08090D obsidian + restrained radial bottom horizon glow, floating command bar, 3D beveled keycaps, floating dark vault tablet + sweeping Trim Paths energy arc). Eliminates AI slop by rendering genuine 2x Retina HTML/CSS/SVG dark UI plates via headless Chromium with 100% authentic third-party app brand colors (X, Discord, Telegram, GitHub, Gmail) and animating them natively in Adobe After Effects 2026 with Bart_VFX 3D Camera, Optical DOF, and Motion Blur.
---

# Dark SaaS Launch Commercial — Chromium Retina UI + Native AE 2026 (`dark-saas-chromium-ae2026-fx`)

## Core Anti-Slop Laws (Non-Negotiable)
1. **ZERO Pillow/Canvas Boxes**: Never draw SaaS UI cards or dashboards with Python Pillow `ImageDraw` or generic neon borders. Always render UI plates as **real HTML/CSS/SVG at `--force-device-scale-factor=2`** via headless Chromium (`--headless=new --disable-gpu --default-background-color=00000000`) with `1px solid rgba(255,255,255,0.08)` hairlines and neutral `#111318`/`#161820` surfaces.
2. **100% Authentic Third-Party Brand Colors**: Never tint external app icons monochrome cyan/teal! Always use real squircle brand colors on neutral obsidian cards:
   - **X**: `#000000` squircle + `#FFFFFF` mark (`1px rgba(255,255,255,0.22)` rim)
   - **Discord**: `#5865F2` Blurple squircle + `#FFFFFF` Clyde
   - **Telegram**: `#2AABEE -> #229ED9` Sky Blue squircle + `#FFFFFF` paper plane
   - **GitHub**: `#24292F` Charcoal squircle + `#FFFFFF` Octocat
   - **Gmail**: `#FFFFFF` squircle + authentic 4-color `M` (`#4285F4`, `#EA4335`, `#FBBC05`, `#34A853`, `#C5221F`)
3. **Disciplined 92% Neutral Restraint**: Reserve the hero brand accent (e.g., Pvium Teal `#14B8A6`) strictly for the brand logo, primary CTA, active escrow toggle, and verified checks. Keep backgrounds matte `#08090D` with ONE soft bottom radial horizon glow (2D locked layer — zero 3D camera edge gaps!).
4. **Native AE 2026 3D Camera + 2D Razor-Sharp Cursors**:
   - Parent `MAIN_3D_CAM` (`35mm`, `zoom 1777.78`, `DOF ON`, `aperture 52`) -> `CAM_CTRL_MOVE` (animated in local `[0, 0, Z]` space!) -> `CAM_CTRL_BASE` (`[960, 540, 0]`).
   - Keep animated macOS pointer cursors and corner speaker badges as **2D layers** (`threeDLayer = false`) so they stay 100% crisp and immune to 3D DOF blur, clicking dead-center on target CTA buttons.
5. **CPU-Safe Windows Render Pipeline & Mercury Software Anti-VRAM-Glitch Law**:
   - **MANDATORY**: Set `proj.gpuAccelType = GpuAccelType.SOFTWARE;` inside every AE ExtendScript before building layers! On Windows laptops, Mercury GPU Acceleration (`CUDA`/`OpenCL`/`DirectX`) corrupts VRAM buffers inside GPU-accelerated `ADBE Fractal Noise`, causing repeating corrupted red texture tiles / horizontal scanlines across renders.
   - **Exact AE Property Safety**:
     - `ADBE Fractal Noise`: Offset Turbulence is **`ADBE Fractal Noise-0013`** (NEVER `-0008`, which is 1D `Rotation`!) and set `Overflow` (`property(6)`) to `2` (`Soft Clamp`) with strictly in-bounds masks (`0..W`, `0..H`).
     - **Seamless Overhead Spotlight**: Use `ADBE Ramp` (Radial Ramp fading to pure `[0,0,0,1]` with `Ramp Scatter = 35`) instead of `CC Light Rays` on a masked solid (which clips to a visible rectangular bounding box). On hero plates, keep `CC Light Rays` `Color from Source = 1` and `Center` inside frame.
     - `CC Particle Systems II`: `Max Opacity` (`property(23)`) uses **`0.0..1.0`** float scale (e.g. `0.55`, NEVER `55` — throwing aborts setting `Birth Color` and leaves yellow default sparks!).
   - Render mezzanine via `aerender.exe -RStemplate "Best Settings" -OMtemplate "High Quality" -mem_usage 40 65` (Apple ProRes 422 `.mov`).
   - Mux final MP4 via `ffmpeg -threads 4 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart -af "highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false" -c:a aac -b:a 192k -ar 48000` (`I ≈ -14.0 LUFS`, `TP <= -1.8 dBFS`).

## Proven Production Reference Scripts
- `scripts/render_ui_plates.py` — 2× Retina Chromium headless transparent PNG generator.
- `scripts/upgrade_brand_icons.py` — Authentic third-party brand squircle icon library (X, Discord, Telegram, GitHub, Gmail).
- `scripts/build_pvium_kol_dark_v2.jsx` — Native AE 2026 3D Camera + Optical DOF + Trim Paths Energy Arc + Winning Hunter Pixel-Mosaic + Codex Keycap composition builder.
- `scripts/render_and_mux_v2.ps1` — CPU-safe ProRes -> H.264/AAC mux & contact-sheet QC pipeline.
