---
name: pvium-midnight-drama-optimum-ae2026-fx
description: "Production-proven 16:9 (1920x1080 @ 30fps, 16-bit) Pixar/Sony-style Multi-Character 3D Cinema Drama x Optimum AE 2026 Dark-Glass UI system built for Pvium P2ID (\"2:14 AM: Paid by Email — $528\"). Features 12 custom multi-character 3D plates (10+ cast members across 5 locations), Zero-Box 1024x1024 padded 3D Glass Emblem with safe Grow Bounds, eye-comfort 16-bit Multi-Glow (242/246/250), Bart_VFX all-3 edge-safe micro-transitions, 3-Tier 3D Camera Rig with damped sine impact shake, and audio-first 48kHz multi-voice storytelling."
---

# Pvium Midnight Drama × Optimum AE 2026 FX

## When to Use
- High-craft `16:9` (`1920×1080 @ 30fps`, `16-bit`) storytelling product films where **real-life human drama (ensemble cast, stakes, emotional sunrise resolution)** is fused with **Optimum-grade Dark-Obsidian Frosted Glass 3D UI** in Adobe After Effects 2026.
- Ideal for fintech/payments/consumer apps (`Pvium P2ID`, Base USDC, email/social-ID onboarding) where cold empty dark-grid SaaS videos fail to hook viewers or judges.

## Locked Architecture & Non-Negotiable Technical Rules
1. **Multi-Character 12-Plate Cinema Cast (Never Recycle 2 Characters)**:
   - Generate 12 cohesive `16:9` matte-3D film stills (Pixar/Sony Imageworks realism, zero baked text/logos, intentional dark negative space left/right for UI compositing) spanning protagonist, client + colleague, deadline antagonist (landlord/mechanic), bureaucracy/friction crowd scenes, global creator cast, and golden sunrise payoff.
   - For `1344×756` plates in `1920×1080` AE 3D space (`camDist = 2666.7`, `z = 200..230`), lock `scale = 168% -> 182%` so camera shake never reveals black borders.
2. **Zero-Box 3D Glass Emblem Law**:
   - NEVER apply `CC Radial Fast Blur` directly to a tightly cropped icon PNG.
   - Pre-render the squircle-masked emblem centered on a **`1024×1024` transparent canvas** (`~334px` padding per side) and guard `Grow Bounds` via `if (eff.canAddProperty("Grow Bounds"))` before `CC Radial Fast Blur` (`Amount 68`, `Zoom = Brightest`, `ADD` blend).
3. **AE 3D Camera Parenting & Prime-Lens Sharpness**:
   - ALWAYS execute `cam.parent = camZoom;` BEFORE `cam.transform.position.setValue([0, 0, -camDist]);`.
   - Keep `MASTER_02_PRIME_LENS_OPTICS` inverted ellipse wide (`[-25..1945, -25..1105]`, feather `175`, blur `4.5`) so top headlines (`Y = 148`) and bottom bars (`Y = 855`) remain 100% razor-sharp.
4. **Eye-Comfort 16-Bit Finishing & GPU CUDA Safety**:
   - Lock `comp.frameRate = 30`, `app.project.bitsPerChannel = 16`, **ZERO `ADBE Fractal Noise`**.
   - Master Layer #1 `ADBE Glo2` 3-stack thresholds `242 / 246 / 250` (`intensity 0.16 / 0.10 / 0.06`) + `Mono_Film_Grain_3pct` (`3.0%`).
   - Dark-Obsidian Frosted Glass UI cards eliminate white-card glare completely.
5. **Audio-First 48 kHz + Low-Storage `aerender.exe` Pipeline**:
   - Build multi-voice Gemini TTS (`Aoede`, `Kore`, `Puck`) + `earshot` foley + 2 Mandatory Dead Silence Drops (`0.60–0.65s` `-inf`) -> `I = -14.3 LUFS`, `TP = -1.9 dBFS`.
   - Render via `aerender.exe` (`H.264 - Match Render Settings - 15 Mbps`) inside a PowerShell `try/finally` block that muxes CRF 19 + AAC 192k 48kHz (`alimiter=limit=0.72`) and auto-wipes temp MP4 + `%LOCALAPPDATA%\Temp\Adobe\After Effects\26.0\*`.

## Reference Production Files
- Builder JSX: `c:/Users/Refalia/Downloads/Video Motion/pvium_ae_studio/midnight_email_drama_74s/build_midnight_email_drama_ae2026.jsx`
- Dark-Glass UI Plate Generator: `c:/Users/Refalia/Downloads/Video Motion/pvium_ae_studio/midnight_email_drama_74s/render_deadline_ui_plates.py`
- Audio Master Generator: `c:/Users/Refalia/Downloads/Video Motion/pvium_ae_studio/midnight_email_drama_74s/generate_deadline_audio.py`
- Render & Auto-Cleanup Script: `c:/Users/Refalia/Downloads/Video Motion/pvium_ae_studio/midnight_email_drama_74s/render_and_mux_midnight_drama.ps1`
