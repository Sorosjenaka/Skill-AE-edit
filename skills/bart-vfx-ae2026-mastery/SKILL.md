---
name: bart-vfx-ae2026-mastery
description: >-
  Complete native Adobe After Effects 2026 motion-craft, SaaS/Apple UI animation, 3D camera choreography, stylization, and ExtendScript ES3 expression toolkit distilled from 12 @Bart_VFX masterclasses (~4+ hours: Viral SaaS/Stripe, Trending Apple UI, Apple Motion Graphics, Anti-Cheap Motion, Stylize/Poster-to-3D, 5 Movement Ideas, 3D Camera, Match-Cut, 2026 Luxury Transitions). Activate whenever building or upgrading any After Effects 2026 composition, kinetic UI, 3D parallax scene, or ExtendScript builder via aftereffects MCP.
---

# `bart-vfx-ae2026-mastery` — Legacy Reference (Consolidated into AE Studio 10-Department SDK)

> **ARCHITECTURAL ROUTING NOTICE**: All production AE 2026 code MUST now call the deterministic **10-Department Studio SDK** (`00-core-sdk-and-linter` through `09-audio-sync-sfx-design`, specifically `02-camera-rig-transitions`, `04-liquid-glass-ui-cards`, and `05-3d-spatial-compositing`) rather than standalone helpers here. Retain this folder strictly as historical masterclass reference notes (`references/bart_vfx_ae2026_pro_cookbook.md`).

## 1. When to Activate
Activate alongside `after-effects-optimum-mcp` on **every** Adobe After Effects 2026 project whenever you need:
- **Apple / Stripe / Viral SaaS UI Motion**: Zero-distance ambient elevation shadows (`Opacity 20%, Dist 0, Softness 150`), real native Glassmorphism cards (Adjustment-Layer rounded shape + `Gaussian Blur 15–20`), cursor-proximity glowing borders (`Fast Box Blur 50–70` Track Matte), procedural `Repeater + Mask Path` bar charts, curved-path UI morphs, and tactile click presses.
- **Anti-Cheap Kinetic Polish**: Bart_VFX's exact verbatim Inertial Bounce (`amp=0.06, freq=1.8, decay=5`) & Keyframe-Free Kinetic Text `Expression Selector` (`delay=0.03..0.05, a=150, f=1.8..2.1, d=6..8`), `valueAtTime(time - 0.1)` follow lag, `1–2f` staggers, pulling/dragging choreography, pre-trimmed instant motion blur, and `all one` global micro-tilt stitcher.
- **3D Camera & Overlapping Momentum**: Chained `Null 1 -> 2 -> 3...` controllers with overlapping keyframes (turning straight moves into curved arcs), 4-plane 3D Z-parallax, `Shift-Parent` anchor snap (preventing curved-path hold drift), and 3D match-cuts.
- **Poster-to-3D Stylization & Cinema Finishing**: Anti-pitch-black BG (`Tint + Exposure -4.75`), fake glow (`CC Radial Fast Blur 99 Brightest` + blurred `Add 23%` duplicate), 2D CRT micro-grid (`Grid Width 6, Border 1, Soft Light`), dual Paper/Grunge texture cohesion, and Inverted-Ellipse Prime-Lens `Radial Blur (2.5–3.0)`.
- **2026 Native Micro-Transitions (`1–6f`)**: `3f` Split-Invert Snap, `6f` Tech-Grid + `Directional Blur` Shake, `4f` Luxury `Wave Warp + Venetian Blinds + Horizontal Turbulent + ADD Curves` flash, and `Fast Box Blur` Rack Focus.

## 2. Included Assets & References
1. **`references/bart_vfx_ae2026_pro_cookbook.md`** — Full 12-masterclass technical bible with exact numeric values, graph shapes, track-matte fixes (including the Track Matte + Drop Shadow bleed fix), and verbatim expressions.
2. **`scripts/bart_vfx_ae2026_helpers.jsx`** — Drop-in ES3 ExtendScript helper library ready for `aftereffects` MCP (`ae_do` `eval.run`):
   - `applyInertialBounce(prop, amp, freq, decay)`
   - `setSpeedEase(prop, inInf, outInf)`
   - `addKineticTextBounce(textLayer, offsetXY, basedOn, delaySec, amp, freq, decay)`
   - `addTextRampReveal(textLayer, offsetX, blurAmt, tStart, tEnd, isDisappear)`
   - `addAppleSoftShadow(layer, opacityPct, softness, rgbColor)`
   - `buildChainedNullRig(comp, prefix, count, is3D, duration)`
   - `addGlobalTiltStitcher(comp, beatTimes, tiltDeg, excludeLayerNames)`
   - `addSliderWiggleRig(layer, freq, posAmp, rotAmp, tStart, tEnd)`
   - `addFrostedGlassCard(comp, name, w, h, roundness, blurAmt, fillOpacity)`
   - `addFakeRadialBacklight(comp, name, rgbColor, diameter, posXY)`
   - `addSubjectBloomDuplicate(srcLayer, blurAmt, opacityPct)`
   - `addCRTMicroGrid(comp, widthPx, borderPx, opacityPct)`
   - `addPrimeLensEdgeBlur(comp, blurAmt, featherPx, inPt, outPt)`

## 3. Non-Negotiable AE 2026 Engineering Laws
1. **Zero Third-Party Plugins**: 100% native AE 2026 effects (`CC Radial Fast Blur`, `Gaussian Blur 2`, `Fast Box Blur`, `Drop Shadow`, `CC Light Sweep`, `Grid`, `Turbulent Displace`, `Wave Warp`, `Venetian Blinds`, `Radial Blur`, `Directional Blur`, `Optics Compensation`, `Lumetri Color`).
2. **Parent Before Keyframing**: Always parent layers to Null controllers on a stationary frame at default Null identity (`scale=[100,100,100], rot=[0,0,0]`) before adding keyframes.
3. **Separate Drop Shadow from Track Mattes**: Never apply `Drop Shadow` onto a Track Matte shape — duplicate a visible shadow layer underneath so matted imagery never bleeds into the shadow's alpha.
4. **Keep Base BG & Finishing Stack 2D**: Prevents 1-frame black void leaks on extreme 3D camera whip-pans.
5. **Always Open Master Comp in Viewer**: End every AE ExtendScript build with `main.openInViewer();` before `app.project.save()`.
