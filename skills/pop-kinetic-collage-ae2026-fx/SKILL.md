---
name: pop-kinetic-collage-ae2026-fx
description: High-velocity 1:1 (1080x1080 @ 30fps, 18.70s / 561 frames, 117.5 BPM) High-Key Pop-Editorial 3D Kinetic Typography & Die-Cut Sticker Collage system built 100% natively in Adobe After Effects 2026 via MCP, fused from @kuzix7 lyric edit forensics (rea-video) and Bart_VFX pro AE 2026 craft (Inertial Bounce, 2026 Split-Invert / Directional Blur / Horizontal Turbulent / ADD-Curves micro-transitions, Echo Ghost Pulse, Paper Overlay + Inverted-Ellipse Radial Blur finishing).
---

# `pop-kinetic-collage-ae2026-fx` — High-Key 1:1 Native AE 2026 Kinetic Collage & Bart_VFX Pro System

## 1. Visual Identity & Core Spec
- **Canvas & Timing**: `1080×1080` (`1:1` Square, `30fps`, `18.70s` / `561 frames`), locked to `117.5 BPM` F major melodic rap beat.
- **Color Architecture**:
  - Primary Stage: Matte High-Key Studio Grey `#E4E4E4` (with subtle `15%` `Overlay` editorial print paper grain).
  - Accent Pop Palette: Signal Red `#D63324` (`HELLO` sticker + tape slams), Hazard Yellow `#F4C210` (3D Caution Tape + rotating arrow disc), Powder Sky-Blue `#89B0D9` (luggage), Neon Pastel Ribbons (cyan `#2FD5B8`, orange `#F07C2E`, purple `#8A4FF5`, lime `#A8E82C`, magenta `#E82E6B`), Jet Ink `#0D0D0F`.
  - Outro Contrast: Pure `#000000` OLED black void (`16.85s–18.70s`) with 3D Liquid-Chrome Official Brand Mark + Echo Ghost Pulse + `Trim Paths` Wordmark Reveal.
- **Structure (2 Escalated 8s Cycles + Minimal Black Outro)**:
  - **Cycle 1 (`0.00s–8.80s`)**: Hook & Speed Flex (`HELLO MY NAME IS` scrambling sticker + luggage whip-in → 3D X/Twitter live typing → `THE DAILY` folding newspaper + real optical `ADBE Bulge` Magnifying Glass → Bold `LOOK` + `Trim Paths` golden brush `average` + 4 yellow squiggles → 10-doodle grid + weaving neon ribbons + 3D DOF rack-focus slam → 3D Z-layered Caution Tape + rotating arrow + blue suitcase).
  - **Cycle 2 (`8.80s–16.85s`)**: Data Proof & Offer Escalation (seamless **Split-Invert + Directional Blur Shake** loop seam → `99.86% FIRST` + `$1 / 24H` → Live Proof Tweet → `$1 / 24H. Zero lag.` Magnifying Glass → `FEELS instant` + lime squiggles → 5 Metric/Brand Badges + 5 Moods + DOF rack `NO RATE LIMIT / ZERO LAG` → Caution Tape `GETOPTIMUM.XYZ` + Squad Action Cutout).
  - **Outro (`16.85s–18.70s`)**: Luxury flash snap to `#000000` → Official 3D Peanut + Echo Ghost Pulse + `Trim Paths` Wordmark + `CC Light Sweep`.

---

## 2. Native AE 2026 Techniques Used (Zero Third-Party Plugins)
1. **Motion Blur & Speed Graphs**: `comp.motionBlur = true`, `shutterAngle = 210`, `samples = 24`, asymmetric Speed Graph influence `86–92%` + Spatial Bezier curved motion paths on luggage & whip-pans.
2. **Inertial Bounce Expression (Bart_VFX / Apple style)**: Applied on `Scale` pop-ins (`amp=0.042, freq=2.4, decay=6.2`) with steep left-peak approach velocity.
3. **Text Animator `Character Offset` + Live Typing Expression**: Scrambling red-sticker header (`22 → 0`) + real blinking-cursor `|` live typing on tilted 3D X/Twitter UI.
4. **Real Optical Magnifying Glass**: Hollow chrome glass ring PNG (`#00FF00` keyed interior + subtle specular arc) paired with an Adjustment Layer underneath running `ADBE Bulge` (`Radius 225`, `Height 0.68`) whose `Bulge Center` expression tracks `MAGNIFYING_GLASS_PROP.transform.position`.
5. **3D Camera Depth of Field Rack Focus**: Background 10-badge grid at `Z = +240`, foreground bold typography at `Z = -300`, camera `Aperture` ramping `10 → 165` while `Focus Distance` racks `1390 → 720`.
6. **Bart_VFX 2026 Micro-Transition Stacks**:
   - `3f` `Directional Blur` Shake (`125–165px`, `Angle 90° → 0°` + `Scale 114%`) on sticker → UI cuts.
   - `4f` `Horizontal Turbulent Displace (0 → 72 → 0)` + `ADD` light-flash on DOF → Caution Tape & Outro cuts.
   - `5f` **Split-Half Masked `Invert`** (`Left-Half 1f → Right-Half 1f`) + Directional Shake right on the `8.80s` Cycle 1 → Cycle 2 loop seam!
7. **Cinema Finishing Stack (`0.00s–16.84s`)**: `paper_grain_overlay.png` (`Overlay`, `15%`) + Inverted-Ellipse Feathered `Radial Blur` (`Amount 2.5`, `Feather 190px`) keeping center tack-sharp with prime-lens corner depth.

---

## 3. Battle-Tested AE 2026 Production Gotchas
- **Parent BEFORE Keyframing Parent Null**: Always parent all sticker/rig children while the parent Null is at default identity (`scale=[100,100,100], rot=[0,0,0]`), then apply parent keyframes afterward — otherwise AE counter-scales and counter-rotates children!
- **Infinite 2D `STUDIO_BG` Anti-Black-Edge Rule**: Keep the base `#E4E4E4` studio background solid as a **2D layer** (NOT 3D) so extreme 3D camera whip-pans never expose 1-frame black void edges on the frame perimeter.
- **Live AE Viewport Open Rule**: Always end the ExtendScript with `main.openInViewer(); main.time = 1.38;` before `app.project.save()` so the master comp opens immediately in the user's live After Effects 2026 viewer & timeline.
- **Canonical Brand & Character Discipline**:
  - Use **exact official brand PNGs** (`official_optimum_peanut_white.png`, `official_optimum_logo_3d.png`, `official_optimum_wordmark_white.png`) — NEVER let AI draw `∞` infinity symbols!
  - Wrap fresh pop-fashion character poses in uniform `13px` matte-white die-cut magazine sticker rims (`add_diecut_sticker_border`) so all characters cohere visually on the bright `#E4E4E4` stage.
- **Newspaper Safe Zone**: Keep newspaper headline typography centered strictly inside the center `1020px` core of the `1800px` plate so `1080×1080` square framing never clips outer letters.

---

## 4. Bundled Reusable Scripts (`scripts/`)
- `scripts/prep_kinetic_assets.py` — Surgical solid-bg matting + enclosed-pocket removal + die-cut magazine sticker rim generator + `2×` editorial plates (X/Twitter UI, Newspaper + Masthead, Caution Tapes, Yellow Arrow Disc, Brush Script, 10 Doodle Emojis, 5 Metric Badges).
- `scripts/build_optimum_kinetic_ae.jsx` — Complete 14-comp native AE 2026 ExtendScript builder with Bart_VFX transitions, Inertial Bounce, Echo Ghost Pulse, and Cinema Finishing Stack (`warnings: []`).
