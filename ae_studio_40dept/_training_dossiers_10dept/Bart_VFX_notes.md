# Bart_VFX — Deep Forensic AE 2026 Study Dossier (5 Tutorials)

- **Channel**: `Bart_VFX` (`https://www.youtube.com/@Bart_VFX/videos`)
- **Mode**: Local Video Study Only (ZERO After Effects MCP calls, ZERO `.jsx`/`SKILL.md` edits)
- **GPU CUDA Audit**: **0 occurrences of banned `ADBE Fractal Noise`** across all 5 tutorials (100% CUDA-safe workflows!). All 3rd-party tools (`Quick Chromatic Aberration 3`, `Shadow Studio 3`, `Flow`, `Motion Essence`) are mapped below to **100% native AE 2026 16-bit equivalents**.

---

## Core Bart_VFX DNA Principles (Cross-Video Synthesis)

1. **Two-Node 35mm Camera + Point-of-Interest Organic Breathing (`I5_TTAhPrxI`, `psfFQX9HIFk`)**
   - Always creates a **Two-Node 35mm Camera** (`Zoom = 1777.78 px` on 1080p) specifically so `Point of Interest` exists.
   - Adds **`wiggle(0.5, 8)`** (calm parallax) or **`wiggle(1, 8)`** (energetic documentary/3D) on `Camera -> Transform -> Point of Interest` (or master `Controller` Position in 2D documentary comps) so zero frames ever feel dead.
2. **Stacked Overlapping Momentum Nulls (`I5_TTAhPrxI`, `PbBBClzQDUE`)**
   - Never chains two directional moves on the same null (causes a dead stop at the shared keyframe).
   - Instead duplicates/parents `Cam Control 1 -> Cam Control 2` (or `Controller -> Controller 2`) and starts Move 2 at **60%–70%** through Move 1's deceleration tail -> **continuous unbroken momentum**.
3. **Selective Per-Plane Depth Blur > Global Camera DOF (`I5_TTAhPrxI`, `psfFQX9HIFk`)**
   - Explicitly turns **Camera DOF OFF** in multi-plane scenes containing crisp 3D text/icons/sky, replacing it with:
     - **Mid-Stack Horizon Masked Adjustment Layer** (`ADBE Box Blur2` Radius `4.0`, Iterations `3`, Rectangle Mask Feather `200px`) inserted directly above the meadow/city backdrop.
     - **Graduated Per-Layer `ADBE Box Blur2` Depth Map**: Extreme FG Car = `5.0`, Horizon Mask = `4.0`, Mid-BG Palm = `2.0`, Near-MG Road = `1.7`, Detailed Mid-BG Bridge = `0.5`, Focal Hero = `0.0`.
   - Uses true shallow Camera DOF ONLY when extreme angled 3D rack focus is the deliberate focal device (e.g., `PbBBClzQDUE` intro angled portrait slices).
4. **Universal Unifying Color Law (`I5_TTAhPrxI`, `psfFQX9HIFk`, `PbBBClzQDUE`)**
   - Every 3D/documentary composite finishes with a top `Color` Adjustment Layer running **`ADBE Lumetri`**: push **Color Wheels -> Shadows toward Blue/Cyan** + subtle **S-Curve** (unifies disparate cut-out assets into one believable light environment).
5. **Exact Graph Editor Curves (`60 fps` ExtendScript Math)**
   - **Left-Peak Fast Launch -> Long Settle (`bart_left_peak`)**: Key 1 Out `KeyframeEase(0, 32)`, Key 2 In `KeyframeEase(0, 88)` — peaks at ~20% of move, silky tail. Used for camera pans/pullbacks, panel Y-slides, scale punches (`72–150f` camera, `24–38f` slices).
   - **Symmetric Aggressive S-Whip (`bart_mid_whip`)**: Matches Bart's Flow panel (`0.74–0.78, 0.00, 0.18–0.28, 1.00`): Key 1 Out `KeyframeEase(0, 76)`, Key 2 In `KeyframeEase(0, 82)` (`32–54f`). Used for mask curtain reveals & overlapping Null #2 handoffs.
   - **Seamless Ambient Loop (`bart_loop_pingpong`)**: `KeyframeEase(0, 45)` + `loopOut("pingpong");` (`90–240f`).

---

## Video-by-Video Forensic Breakdown

### 1. `I5_TTAhPrxI` — *How to actually make eye-catching 3D Scenes | After Effects* (14m58s, 330K views)
- **Primary Depts**: `05-3d-spatial-compositing`, `02-camera-rig-transitions`, `07-backgrounds-textures-lighting`
- **Verified Reference Frames**:
  - [bartvfx_I5_TTAhPrxI_t00m09s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/bartvfx_I5_TTAhPrxI_t00m09s.png) (`00:09.2` — full layered 3D "MOTION DESIGN" statue, foreground trees, 12 floating icons, optical edge FX)
  - [bartvfx_I5_TTAhPrxI_t00m19s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/bartvfx_I5_TTAhPrxI_t00m19s.png) (`00:18.8` — flat/dull vs crisp graded 3D depth comparison)
- **AE Layer Stack (Top -> Bottom)**:
  1. `Color` (Adj Layer): `ADBE Lumetri` (Color Wheels Shadows -> Blue/Cyan, subtle S-Curve)
  2. `Effects` (Adj Layer, **Inverted Ellipse Mask Feather `151–260px`**): `ADBE Radial Blur` (`Spin`, Amount `2.0`, Center `[960,540]`) + `Quick Chromatic Aberration 3` (`3–5`) -> **Native AE 2026 replacement**: `ADBE VR Chromatic Aberrations` (`±3px` R/B shift)
  3. `Icons 1..12` (3D near-FG row distributed evenly on X via AE 2026 `Ctrl+Alt+Drag`)
  4. `Tree_R`, `Tree_L` (2× 3D extreme-FG corner foliage at asymmetric Z depths)
  5. `Figure` (3D Greek statue hero at `Z=0`)
  6. `Blur` (2D Adj Layer directly above `Meadow`): `ADBE Box Blur2` (`Radius 4.0`, `Iterations 3`, `Repeat Edge OFF`) + Center Horizon Rectangle Mask (`Feather 200px`)
  7. `Meadow` (3D mid-back ground plane, shifted slightly lower so typography emerges over horizon)
  8. `MOTION DESIGN` (3D left-aligned display text sandwiched between `Meadow` and `Sky`, scaled up to compensate Z-depth)
  9. `Sky` (3D far backdrop, scaled up for camera pullback margin)
  10. `Cam Control 2` (3D Null, Cyan) <- `Cam Control 1` (3D Null, Cyan) <- `Camera 1` (Two-Node 35mm, DOF OFF, POI `wiggle(1, 8)`)
- **Pacing / Quantitative (`rea-video` + `moodreel`)**: 30.0 cpm, avg shot `1.82s`, 132.5 BPM, 3D perspective dominance `7%–34%`, surge velocity peaks `3.2x–33.1x`, highlight bloom `0.45–0.72`.

---

### 2. `psfFQX9HIFk` — *Master 3D Camera Under 15 Minutes | After Effects* (14m29s, 39.9K views)
- **Primary Depts**: `02-camera-rig-transitions`, `05-3d-spatial-compositing`
- **Verified Reference Frames**:
  - [bartvfx_psfFQX9HIFk_t00m02s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/bartvfx_psfFQX9HIFk_t00m02s.png) (`00:02.0` — full-bleed GTA VI 3D parallax diorama with graduated per-layer blur & localized sun god rays)
  - [bartvfx_psfFQX9HIFk_t00m15s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/bartvfx_psfFQX9HIFk_t00m15s.png) (`00:15.0` — 3D title integration, 8fps stop-motion texture overlay, Lumetri grade)
- **AE Layer Stack (Top -> Bottom)**:
  1. `Lumetri Color` (Adj Layer): Basic `Exposure +0.5`, subtle S-Curve, Shadows -> Blue
  2. `Grand Theft Auto` (3D text positioned just in front of Bridge)
  3. `TextureLabs_Grunge_349.jpg` (3D plane placed **IN FRONT OF CAR** so foreground gets grain too; `Overlay 30%`, Position: `posterizeTime(8); wiggle(10, 100);`)
  4. `Car.png` (3D extreme FG, `ADBE Box Blur2` Radius **`5.0`**)
  5. `Jason.png` (3D hero focal plane `Z=0`, Blur **`0.0`**)
  6. `Road.png` (3D near-MG, `ADBE Box Blur2` Radius **`1.7`**)
  7. `Palm.png` (3D mid-BG, **`CC Bend It`** Bend `-2..+2` + `loopOut("pingpong")`, `ADBE Box Blur2` Radius **`2.0`**)
  8. `Bridge + Trains` (3D Precomp: 2 trains sliding opposite X + `F9` + `loopOut("pingpong")`; `ADBE Box Blur2` Radius **`0.5`**, Repeat Edge ON)
  9. `Bridge + Trains + Radial` (3D silhouette copy below Bridge: **`CC Radial Fast Blur`** `Zoom=Brightest`, Center at sun, Amount `~80`, feathered Ellipse Mask)
  10. `Fast Box Blur Mask` (2D Adj Layer above Background: `ADBE Box Blur2` Radius **`4.0`**, lower-half Rectangle Mask + Feather -> blurs city/water while keeping sky sharp!)
  11. `Background.png` (3D far sunset/city, heavily scaled up for parallax margin)
  12. `Cam Control 1` (3D Null, Cyan: X pan `~1000` + `F9` + `loopOut("pingpong")`) <- `Camera 1` (Two-Node 35mm, DOF OFF, POI `wiggle(0.5, 8)`)
- **Pacing / Quantitative**: 21.0 cpm, 87.6 BPM, steady pull-out/pan `6.5%–8.9%/s`, subtle corner CA `0.30–0.42px`, bloom `0.55–0.83`.

---

### 3. `nLrhFft-lS8` — *Stop Making Flat Edits | After Effects* (11m23s, 14.5K views)
- **Primary Depts**: `05-3d-spatial-compositing`, `07-backgrounds-textures-lighting`, `08-color-grade-finishing-vfx`
- **Verified Reference Frames**:
  - [bartvfx_nLrhFft-lS8_t00m29s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/08-color-grade-finishing-vfx/references/bartvfx_nLrhFft-lS8_t00m29s.png) (`00:29.0` — full-screen anti-flat "Creative Design" tactile text + deep soft shadow + vignette)
  - [bartvfx_nLrhFft-lS8_t10m50s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/bartvfx_nLrhFft-lS8_t10m50s.png) (`10:50.0` — complete AE 2026 Effect Controls + Track Matte stack on "Creative")
- **Exact 7-Effect Anti-Flat Tactile Surface Stack (Verified from AE UI)**:
  - Font: Heavy geometric sans (`280px`, Tracking `-40`; tutorial uses `#9AFF33` -> sanitize via `AEStudio.safeColor()` to curated `#10B981`/`#38BDF8`/`#EF4444`).
  1. `ADBE Mosaic`: Horizontal Blocks = **`250`**, Vertical Blocks = `effect("Mosaic")("Horizontal Blocks")`, Sharp Colors = OFF.
  2. `ADBE Box Blur2`: Blur Radius = **`1.0`**, Iterations = `3`, Repeat Edge = ON (melts Mosaic edges cleanly into Glow/Sweep).
  3. `ADBE Glo2`: Threshold = `60%` (`153/255`), Radius = **`40.0`**, Intensity = **`0.6`**, Composite = `Behind` (`Screen` in 16-bit dark Studio).
  4. `CC Light Sweep`: Direction = **`-30°`**, Shape = **`Smooth`** (`3`), Width = **`200`**, Sweep Intensity = **`60`**, Edge Intensity = `50`, Edge Thickness = `4.0`, Center animated left->right over **`1.5s`** + `loopOut("pingpong")`.
  5. `ADBE Drop Shadow`: Opacity = **`100%` (`255`)**, Direction = **`135°`**, Distance = **`17`**, Softness = **`0`** (crisp); OR paid `Shadow Studio 3` (`Directional 135°`, Softness `20%`, Length `200`) -> **Native 16-bit replacement**: 2-stack `ADBE Drop Shadow` (`Dist 10 / Soft 12 / Op 190` + `Dist 28 / Soft 44 / Op 115`, Color `#08090E`).
  6. `ADBE Noise2`: Amount = **`10%`**, Use Color Noise = **OFF (Monochrome)**, Clip Result = ON.
  7. `ADBE Displacement Map`: Layer = `TextureLabs_Grunge_340.jpg` (Alpha Track Matte to Text, `Overlay 100%` or `Hard Light 20%`, Texture Position: `posterizeTime(5); wiggle(3, 20);`), Max H & V Displacement base `0` + expression:
     ```js
     posterizeTime(10);
     wiggle(5, effect("Slider Control")("Slider")); // Slider = 3.0 (5-8 for heavy ink boil)
     ```
  - **Living Per-Letter Text Animator**: Position `[0, 5]`, Rotation `3.0°`, **`ADBE Text Wiggly Selector`**.
  - **Backdrop**: Solid (`#F4F6FA` or `#08090E`) + `CS Vignette` (`22`, Pin Highlights `100`).

---

### 4. `hHrHLDZt5aE` — *How to Create Expensive Looking Transitions | After Effects* (10m37s, 36K views)
- **Primary Depts**: `02-camera-rig-transitions`, `09-audio-sync-sfx-design`
- **Verified Reference Frames**:
  - [bartvfx_hHrHLDZt5aE_t00m19s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/bartvfx_hHrHLDZt5aE_t00m19s.png) (`00:18.8` — full-bleed 50/50 Vertical Split-Invert + Monochrome Tint flash on cut)
  - [bartvfx_hHrHLDZt5aE_t09m52s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/bartvfx_hHrHLDZt5aE_t09m52s.png) (`09:52.0` — Transition 3 full AE stack: Horizontal Turbulent Displace `75` + `Curves` S-Curve in `ADD` blend mode)
- **All 3 Exact Native AE 2026 Micro-Transitions (30fps source -> 60fps Studio scaled 2×)**:
  - **T1 — Snappy Zoom-Warp + Left->Right Split-Invert (`3f@30fps` = `6f@60fps`)**:
    - `[-2f..0f]` Adj: `ADBE Geometry2` Scale `115%` + `ADBE Wave Warp` Dir `0°`
    - `[0f..+2f]` Adj (Left 50% Rect Mask): `ADBE Invert` (RGB) + `ADBE Tint`
    - `[+2f..+4f]` Adj (Right 50% Rect Mask): `ADBE Invert` (RGB) + `ADBE Tint`
  - **T2 — Grid-Flicker + TV Scanlines + 2-Axis DirBlur Shake + Top->Bottom Split-Invert (`7f@30fps` = `14f@60fps`)**:
    - `[-10f..-8f]` Solid (`Overlay`): `ADBE Grid` (`Width Slider`, Width `16`, Border `7`, Invert ON)
    - `[-8f..-4f]` Adj: `ADBE Noise2` `75%` Mono
    - `[-4f..0f]` Solid (`Overlay`): `ADBE Grid` (`W&H Sliders`, Width maxed / Anchor X left offscreen, Height `22`, Border `7`, Invert ON) + `ADBE Noise2` `80%`
    - `[-2f..+2f]` Adj: `ADBE Geometry2` Scale `117%` + `ADBE Motion Blur` (Directional Blur Length `155`, Direction keyframed `90° -> 0°`)
    - `[0f..+2f]` & `[+2f..+4f]` Adj: `ADBE Invert` + `ADBE Tint` Top 50% -> Bottom 50% mask!
  - **T3 — Noise Wave Warp + Venetian Blinds + Horizontal Turbulent Displace + ADD Curves Exposure Flash (`5f@30fps` = `10f@60fps`)**:
    - `[-6f..-4f]` Adj: `ADBE Geometry2` Scale `110%` + `ADBE Wave Warp` (`Noise`, Wave Height `30`, Dir `0°`)
    - `[-4f..0f]` Adj (**Opacity `25%`**): `ADBE Venetian Blinds` (`Dir 90°`, Width `90`, Feather `17`, Completion `18% -> 65%`)
    - `[-4f..+2f]` Adj: `ADBE Turbulent Displace` (`Horizontal Displacement`, Complexity `10`, Amount `0 -> 75`) — **CUDA-SAFE!**
    - `[0f..+4f]` Adj (**Blending Mode `ADD`**): `ADBE CurvesCustom` deep S-Curve (filmic halation flash!)
- **Pacing / SFX Sync**: 39.0 cpm, avg shot `1.43s`, 105.5 BPM, 31% cuts on beat. Align static/riser buildup at `-10f..-6f @ 60fps`; whoosh peak & sub-hit dead-on cut `0f`.

---

### 5. `PbBBClzQDUE` — *How to actually edit in Documentary Style | After Effects Tutorial* (15m19s, 34K views)
- **Primary Depts**: `01-director-pacing-story`, `05-3d-spatial-compositing`, `06-data-charts-infographics`
- **Verified Reference Frames**:
  - [bartvfx_PbBBClzQDUE_t00m16s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/bartvfx_PbBBClzQDUE_t00m16s.png) (`00:16.5` — full-screen 3D angled documentary portrait slices + shallow DOF + 3×3 CRT mesh)
  - [bartvfx_PbBBClzQDUE_t15m10s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/01-director-pacing-story/references/bartvfx_PbBBClzQDUE_t15m10s.png) (`15:10.0` — 15fps zero-motion-blur 5-slice editorial reveal + flickering Exposure `-4.5` logo + archival Teal-Amber grade)
- **Documentary Architecture**:
  - **Stylized Frame Rate + Zero Motion Blur**: `15 fps` (`ADBE Posterize Time = 15` inside 60fps master) + **Motion Blur OFF** (prevents smearing crisp mask-slice edges).
  - **Flickering Dark Archival Background**: Obsidian BG solid + Hero Key-Art/Logo with **`ADBE Exposure2` = `-4.5`** + expression **`wiggle(10, 1)`**.
  - **5-Slice Staggered Evidence Reveal**: 5 vertical masked copies (`Scale 33%`), stepped Mask Path heights (`bart_mid_whip`), opposing odd-up / even-down Y-slides (`bart_left_peak`), `2f@15fps` = **`8f@60fps` (`0.133s`)** domino cascade exit.
  - **Interactive Play Button + Documentary Evidence Card**: Center play button scale-press (`100% -> 86% -> 100%`) triggers reveal; dark rounded Evidence Note Card (`STRANGER THINGS / #SEASON5 / November 3rd, 1987`) uses native AE **`Typewriter` Text Animator** (`Smoothness 0%`).
  - **Overlapping 2-Null Momentum Camera**: `Controller` (`Scale 75% -> 100%`, time-reversed pullback, Position `wiggle(1, 8)`) parented to `Controller 2` (overlaps tail to push into Evidence Note Card!).
  - **3-Layer Archival Finishing Stack**:
    1. `Color` (Top Adj): `ADBE Lumetri` -> **`Temperature +60`**, **`Saturation 60`**, **S-Curve**, **Shadows Color Wheel -> Blues/Teal** (cancels warmth in darks -> Netflix/Vox documentary Teal-Amber split!).
    2. `Blinds` (Adj): **Dual 90° Orthogonal `ADBE Venetian Blinds`** (`Pass 1: 0°, 10%, Width 3, Feather 0`; `Pass 2: 90°, 10%, Width 3, Feather 0`) -> 3×3px vintage CRT mesh!
    3. `Scratches/Dust` (below `Blinds` & `Color`): `Screen 50%`.
- **Pacing / Quantitative**: 24.0 cpm, avg shot `2.22s`, 166.7 BPM, 50% cuts on beat. Asymmetric documentary cadence: `1.2s` hook -> `4.8s` evidence slice build -> `3.2s` 3D roll/pull-out -> `1.0s` whip to typewriter card -> `2.3s` 3D rack focus.

---

## Proposed New Reusable ES3 ExtendScript `.jsx` Functions (AEStudio SDK Standard)

| Dept | Proposed Function (`AEStudio.*`) | Source Video(s) | Core Technical Spec |
| :--- | :--- | :--- | :--- |
| **01** | `Director.applyDocumentaryPosterize(comp, opts)` | `PbBBClzQDUE` | 15fps `ADBE Posterize Time` cadence + disables motion blur on crisp documentary slices (logs Law #8 stylized exception). |
| **02** | `Camera.addOverlappingMomentumNull(rig, tOverlapStart, tEnd, deltaOpts)` | `I5_TTAhPrxI`, `PbBBClzQDUE` | Stacks parent null (`Null_N -> Null_N+1`) overlapping at 60%–70% of prior move tail with `bart_left_peak` (88/32) or `bart_mid_whip` (82/76). |
| **02** | `Camera.applyTwoNodePOIWiggle(rig, freqHz, ampPx)` | `I5_TTAhPrxI`, `psfFQX9HIFk` | Enforces Two-Node 35mm camera and attaches `wiggle(0.5..1.0, 8)` strictly onto `Point of Interest`. |
| **02** | `Camera.addBart2026Transition(comp, preset, tCut, opts)` | `hHrHLDZt5aE` | Exact fps-scaled native stacks for `"split_invert_zoom"` (6f@60fps), `"grid_scanline_dirblur_invert"` (14f@60fps), and `"blinds_turbulent_addcurves"` (10f@60fps). |
| **05** | `Spatial3D.distributeZPlanes(layers, zNear, zFar, opts)` | `I5_TTAhPrxI`, `psfFQX9HIFk` | Programmatic `Ctrl+Alt+Drag` proportional Z/X distribution with automatic `(focalZoom + z)/focalZoom` perspective scale compensation. |
| **05** | `Spatial3D.applyGraduatedDepthBlurMap(planeSpecs)` | `psfFQX9HIFk` | Per-layer `ADBE Box Blur2` graduated depth blur (`FG 5.0 / MidBG 2.0 / NearMG 1.7 / Arch 0.5 / Hero 0.0`) keeping 3D text & sky razor sharp. |
| **05** | `Spatial3D.addHorizonMaskedBlur(comp, targetBelowLayer, opts)` | `I5_TTAhPrxI`, `psfFQX9HIFk` | Inserts mid-stack 2D Adj Layer (`ADBE Box Blur2` R4.0, Iter 3, horizontal Rect Mask Feather `200px`) directly above horizon/meadow plane. |
| **05** | `Spatial3D.createDocumentarySlicePanels(comp, sourceLayer, sliceCount, opts)` | `PbBBClzQDUE` | 5-column vertical masked slice generator with stepped mask-height reveal, alternating odd-up/even-down Y-slides, and `8f@60fps` domino stagger. |
| **06** | `DataViz.createDocumentaryEvidenceCard(comp, opts)` | `PbBBClzQDUE` | Obsidian archival note card (`title`, `#tag`, `date`) with native `Typewriter` Text Animator (`Smoothness 0%`) + Play-button scale-press cue (`100->86->100`). |
| **07** | `Backdrop.addBacklitGodRays(comp, silhouetteLayer, sunXY, opts)` | `psfFQX9HIFk` | Duplicates silhouette underneath, adds `CC Radial Fast Blur` (`Zoom=Brightest`, `Amount=80`, `Center=sunXY`) + feathered Ellipse Mask. |
| **07** | `Backdrop.applyStopMotionTextureOverlay(comp, textureLayer, opts)` | `psfFQX9HIFk`, `nLrhFft-lS8` | 3D FG grunge (`Overlay 30%`, `posterizeTime(8); wiggle(10,100)`) OR Track-Matted surface (`Overlay 100%` / `Hard Light 20%`, `posterizeTime(5); wiggle(3,20)`). |
| **07** | `Backdrop.applyFlickeringArchivalBackdrop(layer, opts)` | `PbBBClzQDUE` | `ADBE Exposure2` (`-4.5` stops) + `wiggle(10, 1)` vintage flickering documentary backdrop. |
| **07** | `Backdrop.applyWindSwayBendIt(layer, opts)` | `psfFQX9HIFk` | `CC Bend It` (`-2..+2`, Easy Ease, `loopOut("pingpong")`) for subtle living foliage/elements. |
| **08** | `Finishing.applyPeripheralOpticalEdgeFX(comp, opts)` | `I5_TTAhPrxI` | Inverted Ellipse Mask (`Feather 151–260px`) Adj Layer with `ADBE Radial Blur` (`Spin 2.0`) + native `ADBE VR Chromatic Aberrations` (`±3px` R/B). |
| **08** | `Finishing.applyAntiFlatTactileStack(layer, textureLayer, opts)` | `nLrhFft-lS8` | Full 7-effect anti-flat tactile recipe (Mosaic 250 + BoxBlur 1.0 + Glow R40/I0.6 + LightSweep W200/I60 pingpong + dual-stack Drop Shadow + Noise 10% mono + Displacement Map `posterizeTime(10); wiggle(5, slider)` + Wiggly Text Animator). |
| **08** | `Finishing.applyArchivalDocumentaryGrade(comp, opts)` | `I5_TTAhPrxI`, `psfFQX9HIFk`, `PbBBClzQDUE` | Unifying `ADBE Lumetri` (Blue-shadow Color Wheel + S-Curve + optional `Temp +60 / Sat 60`) + optional Dual 90° `ADBE Venetian Blinds` (`10%, W=3`) CRT mesh. |
| **09** | `AudioSFX.syncMicroTransitionSFX(comp, tCut, preset, sfxMap)` | `hHrHLDZt5aE`, `PbBBClzQDUE` | Aligns pre-cut glitch/riser (`-10f..-6f @ 60fps`), cut peak whoosh/sub-hit (`0f`), and Play-button click nadir directly onto Bart transition/documentary beats. |
