# Bricks (@bricksdept) — Deep Forensic AE 2026 Study Dossier (5 Tutorials)

- **Channel**: `Bricks (@bricksdept)` (`https://www.youtube.com/@bricksdept/videos`)
- **Mode**: Local Video Study Only (**ZERO After Effects MCP calls**, **ZERO `.jsx`/`SKILL.md` edits**)
- **GPU CUDA Audit**: **0 occurrences of banned `ADBE Fractal Noise`** across all 5 tutorials (**100% CUDA-safe workflows**). **ZERO paid 3rd-party plugins required!** Every signature effect is 100% native AE 2026 (`CC Glass`, `CC Light Sweep`, `ADBE Gaussian Blur 2`, `ADBE Box Blur2`, `ADBE Brightness & Contrast 2`, `ADBE Fill`, `ADBE Geometry2`, `ADBE 4ColorGradient`, `ADBE Roughen Edges` with `Fractal Influence = 0.0`, `ADBE Optics Compensation`, `CS Vignette` [UI: `CC Vignette`], `ADBE Angle Control`, and native `ADBE Text Animators`).
- **Studio Token Normalization**: All tutorials were built at `30 fps / 8 bpc` using macOS fonts (`SF Pro` / `Inter`) and pure `#000000`/`#FFFFFF` fills; every Studio `.jsx` spec below automatically upgrades to **`60 fps / 16 bpc`** (`f_60 = 2 * f_30`), Rich Obsidian `#08090E`, Off-White `#F4F6FA`, cool light-gray `#ECEEF1`, and verified Windows fonts **`Poppins` + `Segoe UI Variable`** (Laws #1, #8, #10).

---

## Core Bricks (@bricksdept) DNA Principles (Cross-Video Synthesis)

1. **True Optical Apple Liquid Glass Stack (`n0g4HXxx03s`)**
   - Unlike flat blurred cards, Bricks achieves genuine optical Apple Liquid Glass refraction natively via a **5-layer Property-Linked Stack + Single `200%` Ambient Light**:
     - `Main Shape` (3D, `Eye = OFF`, `Accepts Lights = ON`) acts as master controller, Alpha Track Matte, AND `CC Glass` Bump Map (`Lightness`, `Softness 20–35`, `Height 40–60`, `Displacement 100–180`, **`Light Type = AE Lights`**).
     - **Critical Lighting Isolation**: Put **ONE** 3D White `Ambient Light` (`Intensity = 200%`) at the bottom of the comp and set `Material Options -> Accepts Lights = OFF` (`0`) on EVERY non-glass 3D layer so icons/text/backgrounds stay unaffected.
     - **Rim & Shimmer**: `Stroke` duplicate (`2px` white, **`Overlay @ 50%`**) adapts dynamically to bright & dark pixels underneath; optional `Edge Glow` duplicate uses **`CC Light Sweep`** with **`Sweep Intensity = 0`**, **`Edge Intensity = 60`**, **`Edge Thickness = 3`**, **`Light Reception = Cutout`**, animating `Direction` `0x-30° -> 1x0°`.
     - **Zero-Bleed Shadow**: `Drop Shadow` duplicate placed UNDER `Main Shape` uses **`ADBE Fill` + `ADBE Box Blur2 (40)` + `ADBE Geometry2 (+Y, Opacity 35%)`** with **Alpha INVERTED Track Matte -> `Main Shape`** so shadow never muddies the translucent glass interior!
     - **Live Morph Sync**: Pick-whip `Size`, `Position`, `Roundness` (or `Path`) of `Stroke`, `Drop Shadow`, and `Edge Glow` to `Main Shape` + parent all 3 to `Main Shape`.

2. **Cascaded Overlapping 3D Null Camera Rig (`PdHYC0gqIPA`)**
   - Dedicate **1 separate 3D Null per discrete camera move** (parenting each new Null above the previous one) instead of crowding keyframes onto a single Two-Node Camera.
   - **Golden Rule (Top YouTube Retention Peak `value = 1.0` @ `05:48`)**: Start Null `N+1`'s first keyframe **30–50% BEFORE Null `N` finishes settling**. Overlapping deceleration tails with incoming acceleration ramps eliminates zero-velocity dead pauses and produces liquid Apple commercial continuity.

3. **Matched-Momentum J-to-L Hard Cut Transitions (`PdHYC0gqIPA`, `n0g4HXxx03s`)**
   - **Outgoing Exit (`J-Curve`)**: `Key 1 Out = 95%`, `Key 2 In = 5%` (`AEStudio.applyStudioEase(prop, 5, 95)`). Velocity starts near zero and spikes to **`22,000–33,000 px/sec`** on the exact cut frame (trim outgoing layers `1 frame` early via `Alt+]`).
   - **Incoming Entry (`L-Curve`)**: `Key 1 Out = 5%`, `Key 2 In = 95%` (`AEStudio.applyStudioEase(prop, 95, 5)`). Continues in the **exact same spin / Z-zoom / slide direction** out of the cut and coasts silently to zero.

4. **Parametric Single-Shape-Layer Morphing + Eased Bounce (`XJIr419bY9E`)**
   - Keep UI morph containers as native parametric **`ADBE Vector Shape - Rect`** (NEVER convert to Bezier paths!) to seamlessly transition `Video Card -> IG Square -> Circle (W=H, r=H/2) -> Hold -> Horizontal Pill` via `Size`, `Position`, `Roundness`, and `Fill Color`.
   - Drive rubbery Apple Dynamic Island snap with Bricks's **Ease-Out Damped Inertial Bounce Expression** (verbatim @ `09:40`): `amp = 0.04`, `freq = 1.8`, `decay = 3`, `time_max = 3`, multiplied by **`easeFactor = easeOut(t, 0, time_max, 1, 0)`** so oscillations vanish smoothly with zero hard cutoff snap!

5. **Dual-Animator Decoupled Typography (`MpaGgpw9Qys` Style 4)**
   - Split **Opacity reveal** (`Animator 1`, `Ramp Up`, `0.67s`, explosive `18.44%` out / `92%` in) from **Optical/Geometric settle** (`Animator 2`: `Scale 60%`, `Rot +15°`, `Blur 15px`, `Ramp Up`, `1.00s`) so words are **100% legible BEFORE** they finish gliding into focus.

6. **Iman Gadzhi Modular UI & Optical Lens Wrap (`hr5DR3LClrM`)**
   - Use **`ADBE Roughen Edges`** (`Border = 25`, `Edge Sharpness = 10`, **`Fractal Influence = 0`** — 100% CUDA-safe!) for non-destructive rounded corners on video/footage, overshoot full-bleed zoom to **`102%`** to clear corners, use **Spatial-Distance Stagger** (same `0->0.67s` keys, progressive Y start distances, `100%` in-influence), and finish with **Subtract-Feathered Peripheral Box Blur (`Radius 5`, `Feather 400px`)** + **`ADBE Optics Compensation` (`FOV 10`, `Reverse = ON`)** + **`CS Vignette` (`Amount 70`)**.

---

## Video-by-Video Forensic Breakdown

### 1. `n0g4HXxx03s` — *How to Animate Like Apple in After Effects (Liquid Glass UI Animation)* (49m32s, 811K views)
- **Primary Depts**: `04-liquid-glass-ui-cards`, `08-color-grade-finishing-vfx`
- **Verified Proof Frames**:
  - [bricks_n0g4HXxx03s_t00m10s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/bricks_n0g4HXxx03s_t00m10s.png) (`00:10.0` — iOS 26 Liquid Glass tab bar with refractive magnifying pill over `Create`)
  - [bricks_n0g4HXxx03s_t00m15s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/08-color-grade-finishing-vfx/references/bricks_n0g4HXxx03s_t00m15s.png) (`00:15.9` — Dark-mode Apple Liquid Glass widgets: Weather, Audio Player, `Edit` pill over obsidian dunes)
- **Exact Layer Hierarchy & Effect Parameters (Verified from AE UI frames `02:28`, `09:15`, `35:54`)**:
  1. `Edge Glow` (3D Shape duplicate, Parent=`Main Shape`, Property-linked): `CC Light Sweep` -> `Shape = Smooth (3)`, `Width = 100.0`, **`Sweep Intensity = 0.0`**, **`Edge Intensity = 60.0`**, **`Edge Thickness = 3.0`**, `Color = #FFFFFF`, **`Light Reception = Cutout (3)`**, `Direction = 0x-30° -> 1x0°`.
  2. `Stroke` (3D Shape duplicate, Parent=`Main Shape`, Property-linked): Fill OFF, White Stroke `Width = 2.0 px` outside vector groups, **Mode = `Overlay`**, **Opacity = `50%`**.
  3. `Glass` (2D Adjustment Layer, **Alpha Track Matte = `Main Shape`**):
     - **`CC Glass`**: `Bump Map = Main Shape [Source]`, `Property = Lightness`, **`Light Type = AE Lights`**.
       - Standard Card / Music Player: `Softness = 25.0`, `Height = 60.0`, `Displacement = 100.0`.
       - High-Refraction iOS Call Pill: `Softness = 35.0`, `Height = 60.0`, `Displacement = 180.0`.
       - Small Circular Buttons: `Softness = 20.0`, `Height = 40.0`, `Displacement = 100.0`.
     - **`ADBE Gaussian Blur 2`**: `25.0–28.0` (frosted card), `15.0` (semi-clear slider), `0.0` (crystal clear lens).
     - **`ADBE Brightness & Contrast 2`**: `Brightness = -20` (smoked dark Camera UI), OR `Brightness = +30`, `Contrast = -10` (bright active selection pill).
  4. `Main Shape` (3D Shape Layer, Eye OFF, `Continuously Rasterize = ON`, `Accepts Lights = ON`): Master controller (`Size`, `Position`, `Roundness`, or `Path`).
  5. `Drop Shadow` (3D Shape duplicate, **Alpha INVERTED Track Matte = `Main Shape`**, Parent=`Main Shape`, Property-linked): `ADBE Fill` (`#08090E`) + `ADBE Box Blur2` (`Radius = 40.0`) + `ADBE Geometry2` (`+Y offset`, `Opacity = 35%`).
  6. Background (`Z = +620.0 px` for parallax; Scene 3 uses GPU-safe **`ADBE 4ColorGradient`**: Corners 1 & 4 Off-White, Corners 2 & 3 Light Blue-Violet).
  7. `Ambient Light 1` (Bottom of comp): 3D Ambient Light, White, **`Intensity = 200%`** (all non-glass 3D layers set `Accepts Lights = OFF`).
- **Pacing & Quantitative**: 23.3 cpm, 1.53s avg shot, 152.0 BPM, 12 SFX (3 cut hits), 3f@30fps stagger (`4–5f@60fps` Studio), extreme `33,000 px/sec` L-curve arrival on `Call Slider Null`.

---

### 2. `PdHYC0gqIPA` — *Smooth Camera Movement in After Effects (Tutorial)* (23m02s, 1.13M views)
- **Primary Depts**: `02-camera-rig-transitions`, `05-3d-spatial-compositing`
- **Verified Proof Frames**:
  - [bricks_PdHYC0gqIPA_t00m04s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/bricks_PdHYC0gqIPA_t00m04s.png) (`00:04.2` — Multi-plane 3D floating macOS Video Player zoom-out parallax)
  - [bricks_PdHYC0gqIPA_t00m02s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/bricks_PdHYC0gqIPA_t00m02s.png) (`00:02.4` — Foreground 3D Spotlight Search floating over shallow-DOF blurred Notes window)
- **Exact Cascaded 3D Null Rig (`Notes -> Spotlight -> Video Players -> XUI`)**:
  - Every move gets its own 3D Null parented above the previous Null (`Notes Null -> Null 2 [Z-zoom] -> Null 3 [X-pan] -> Null 5 [Spotlight zoom] -> Null 6 [Spotlight pan] -> Null 7 [Y slide-down]`).
  - **Overlapping Velocity Law**: Keyframe Null `N+1` **30–50% before** Null `N` settles (`Key 1 Out ~60%`, `Key 2 In ~65%`, bell peak `~2,550 px/sec` verified at `06:32`).
  - **Z-Space Physical Occlusion & Parallax**: Sliding desktop down via `Null 7` reveals `Video Players` sitting deeper in `+Z` without masks. Surrounding player cards (`Video Player 1/2/3`) sit closer in `-Z` (outside initial camera FOV) so zooming out in `+Z` sweeps them in from the edges with authentic 3D parallax (`22%` 3D perspective fit measured by `moodreel`!).
  - **Matched-Momentum Spin Cut (`18:38` & `20:46` verified)**:
    - `Null 9` (Exit): `Position Z -> -1795`, `Orientation Z -> +26°`, **J-Curve (`95% out / 5% in`, `22,000+ px/sec`)** -> split & delete at peak keyframe.
    - `Null 11` (Entry): Continues exact same spin & zoom-in direction with mirror **L-Curve (`5% out / 95% in`)**.
- **Pacing & Quantitative**: 26.7 cpm, 2.0s avg shot, 143.6 BPM, 9 SFX (3 cut hits), Safari list stagger `2–3f@30fps` (`4–6f@60fps`), Text Style 2 `Position Y` tightened to `40 px` for inline UI copy.

---

### 3. `XJIr419bY9E` — *How To Shape Morph Like Apple in After Effects* (37m34s, 277.6K views)
- **Primary Depts**: `04-liquid-glass-ui-cards`, `06-data-charts-infographics`
- **Verified Proof Frames**:
  - [bricks_XJIr419bY9E_t00m13s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/bricks_XJIr419bY9E_t00m13s.png) (`00:13.1` — Dark-mode Apple morphed pill `is a mix of` + circular bounced badges `Bouncy Expressions`, `Shape Morphing`)
  - [bricks_XJIr419bY9E_t00m16s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/06-data-charts-infographics/references/bricks_XJIr419bY9E_t00m16s.png) (`00:16.0` — Apple iMessage blue shape-morphed audio waveform pill `To transition`)
- **Key Techniques & Verbatim Expressions**:
  1. **Parametric Single-Shape-Layer Morph**: Keep `ADBE Vector Shape - Rect` intact (never convert to Bezier path); animate `Size`, `Position`, `Roundness`, and `Fill Color` across `Video Card -> IG Square (r=0, W=H) -> Circle (W=H=pillH, r=pillH/2) -> Hold -> Pill (W=pillW)`. Swap `Fill Color` BEFORE track-matted video fades out.
  2. **Verbatim Bricks Inertial Ease-Out Bounce Expression (Verified @ `09:40` — Top Retention Peak `1.0`)**:
     ```javascript
     amp = .04; freq = 1.8; decay = 3; n = 0; time_max = 3;
     if (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) { n--; } }
     t = (n == 0) ? 0 : time - key(n).time;
     if (n > 0 && t < time_max) {
       v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);
       easeFactor = easeOut(t, 0, time_max, 1, 0);
       value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t) * easeFactor;
     } else { value; }
     ```
  3. **`ADBE Angle Control` Metric Counters (Verified @ `26:52`)**: Bypasses `Slider Control`'s 1,000,000 UI clamp (`2x + 352.0°` = `1,072`):
     ```javascript
     n = effect("Angle Control")("Angle");
     Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
     ```
  4. **Exact-Math Video Switcher & Micro-Details**: Place Holder 2 at `+1000 px` X, parent both to `Video Switcher Null`, slide `-1000 px` X for 0px error; Instagram top/bottom bars placed UNDER `Shape Layer` so they spring out from behind the post (`1f@30fps` -> `3f@60fps` Studio stagger); Clock hands (`Minute = 2x [720°]`, `Hour = +60°`) aligned on Proportional Grid; Pill label revealed via Feathered Solid Rectangle Track Matte.
- **Pacing & Quantitative**: 16.7 cpm, 3.0s avg shot, 136.0 BPM, 12 SFX (4 cut hits), surge ratios `3.67x–12.99x`, bloom `0.39–0.60`.

---

### 4. `MpaGgpw9Qys` — *How to Animate Text in After Effects (Free Presets)* (7m02s, 588.9K views)
- **Primary Dept**: `03-typography-kinetic-text`
- **Verified Proof Frames**:
  - [bricks_MpaGgpw9Qys_t00m04s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/03-typography-kinetic-text/references/bricks_MpaGgpw9Qys_t00m04s.png) (`00:04.2` — Dark architectural grid editorial title `an [Ae] After Effects Pro` pairing bold geometric sans + condensed serif + glowing lavender curved underline)
  - [bricks_MpaGgpw9Qys_t00m09s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/03-typography-kinetic-text/references/bricks_MpaGgpw9Qys_t00m09s.png) (`00:09.4` — 2x2 Dark Obsidian Bento comparison of all 4 native AE Text Animator presets with highlighted `Bonus` Style 4 card)
- **All 4 Native AE Text Animator Presets (Exact UI-Verified Values, Motion Blur = ON)**:
  | Style | Animator Properties | Range Selector Advanced | Keyframes (`60fps`) | Verified Graph Editor Ease |
  | :--- | :--- | :--- | :--- | :--- |
  | **Style 1** (Word Rise) | `Pos Y = +80`, `Op = 0%` | `Words (3)`, `Square (1)`, `Ease High = 20%`, `Ease Low = 100%` | `Offset: 0->100%` (`30f` / `0.50s`) | Subtle Studio Bezier (Law #5: zero linear!) |
  | **Style 2** (Char Pop-Rise) | `Pos Y = +140` (`+40` compact UI), `Scale = 20%`, `Op = 0%` | `Chars Excl Spaces (2)`, `Square (1)`, `Ease High = 0%`, `Ease Low = 100%` | `Start: 0->100%` (`60f` / `1.00s`) | **Key 1 Out `33.33%` / Key 2 In `74.19%`** (tooltip verified!) |
  | **Style 3** (Tracking Swirl) | `Tracking = -45` (`Before & After`), `Scale = 40%`, `Rot = +30°`, `Op = 0%` | `Chars Excl Spaces (2)` | `Start: 0->100%` (`40f` / `0.67s`) | Key 1 Out `33%` / Key 2 In `~75%` |
  | **Style 4 BONUS** (Dual-Animator Split) | **Anim 1**: `Op = 0%` ONLY<br>**Anim 2**: `Scale = 60%`, `Rot = +15°`, `Blur = [15,15]` | Both: `Chars Excl Spaces (2)`, **`Shape = Ramp Up (2)`** | **Anim 1**: `Start 0->100%` + `Offset -100->0%` (`40f` / `0.67s`)<br>**Anim 2**: `Start 0->100%` + `Offset -100->+100%` (`60f` / `1.00s`) | **Anim 1 Key 1 Out `18.44%` / Key 2 In `~92%`** (tooltip verified, `600%/s` peak!) |

---

### 5. `hr5DR3LClrM` — *Edit Like Iman Gadzhi in After Effects 2025 (YouTube UI Animation)* (14m13s, 33K views)
- **Primary Depts**: `01-director-pacing-story`, `04-liquid-glass-ui-cards`, `06-data-charts-infographics`, `09-audio-sync-sfx-design`
- **Verified Proof Frames**:
  - [bricks_hr5DR3LClrM_t00m04s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/06-data-charts-infographics/references/bricks_hr5DR3LClrM_t00m04s.png) (`00:04.2` — Iman Gadzhi 3D tilted dual-polarity metric cards: `5,460,000 Subscribers` dark obsidian + crimson glow vs `2,000,000 Followers` bright white card on dark grid)
  - [bricks_hr5DR3LClrM_t00m11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/01-director-pacing-story/references/bricks_hr5DR3LClrM_t00m11s.png) (`00:11.3` — Clean Iman Gadzhi YouTube UI zoom with rounded corners, peripheral blur, Optics Compensation barrel corner wrap, and soft vignette)
- **Exact Verified Parameters (`07:12`, `09:18`, `10:43`, `11:28`)**:
  - **Non-Destructive Rounded Corners**: `ADBE Roughen Edges` on `[Video]` -> `Border = 25.00`, `Edge Sharpness = 10.00`, **`Fractal Influence = 0.00`**, `Scale = 100.0`, `Complexity = 2` (100% CUDA-safe!).
  - **7-Component Swappable Precomp + Spatial-Distance Stagger**: Single `[Screenshot]` precomp duplicated 7× (`Mic`, `Search Bar`, `YouTube`, `Menu`, `Title`, `Channel Info`, `Description`), all parented to `[Video]`. All 7 share identical `00:00f -> 00:20f@30fps` (`40f@60fps`) keys with progressive off-screen Y start distances (`168/250/313/384` top; `1428/1530/1679` bottom) and **`Influence = 100.00%` incoming** (`33%` outgoing)!
  - **Overshoot Full-Bleed Zoom**: `[Video]` scales `51% -> 102%` (`20f -> 03:00f@30fps`, `140f@60fps`, **verified `46.22%` symmetrical S-curve**) so rounded corners disappear completely off-screen.
  - **Iman Gadzhi 2-Layer Optical Finish**:
    1. `Blur` Adjustment Layer: `ADBE Box Blur2` (`Blur Radius = 5.0`, `Iterations = 3`, `Repeat Edge = ON`) + Ellipse Mask (`Subtract`, **`Mask Feather = [400.0, 400.0] px`**).
    2. `FX` Top Adjustment Layer: **`ADBE Optics Compensation`** (`FOV = 10.0`, **`Reverse Lens Distortion = ON`**) + **`CS Vignette`** (UI: `CC Vignette`, **`Amount = 70.0`**, `Angle of View = 45.0`, `Pin Highlights = 0.0` light-mode / `100.0` dark-mode Studio).
- **Pacing & Quantitative**: 20.0 cpm, 2.57s avg shot, 114.8 BPM, 5 SFX (2 cut hits), surge ratios `4.41x–8.38x`, bloom `0.28–0.47`.

---

## Proposed New Reusable ES3 `.jsx` Functions per Department (Matching `ae_studio_sdk.jsx` Standard)

| Dept | Proposed Function | Source Video(s) | Core Capability |
| :--- | :--- | :--- | :--- |
| **01** | `AEStudio.Director.buildModularUIPrecompShell(comp, sourcePrecomp, maskRects, opts)` | `hr5DR3LClrM` | 7-slice swappable UI precomp parented to `ADBE Roughen Edges` video hero with spatial stagger + `102%` full-bleed zoom |
| **02** | `AEStudio.Camera.addOverlappingNullMove(comp, parentTargetNull, moveSpec)` | `PdHYC0gqIPA` | Cascaded 3D Null generator starting Move `N+1` 30–50% before Move `N` settles (zero velocity dead-stops) |
| **02** | `AEStudio.Camera.addMatchedMomentumSpinCut(exitNull, entryNull, tCut, opts)` | `PdHYC0gqIPA`, `n0g4HXxx03s` | Paired `95/5` J-curve exit + mirror `5/95` L-curve entry matching spin & Z-zoom direction across a hard cut |
| **03** | `AEStudio.Typography.createDualAnimatorBlurReveal(comp, opts)` | `MpaGgpw9Qys` | Bricks Style 4 Bonus: decoupled fast `Opacity` (`18.44%/92%`, `0.67s`) + extended `Scale/Rot/Blur` (`1.00s`) Ramp-Up animators |
| **03** | `AEStudio.Typography.createTrackingSwirlUnpack(comp, opts)` | `MpaGgpw9Qys` | Bricks Style 3: `Tracking -45` + `Scale 40%` + `Rot +30°` + `Op 0%` Chars-Excl-Spaces swirl unpack (`75%` in-inf) |
| **03** | `AEStudio.Typography.createCharPopRise(comp, opts)` | `MpaGgpw9Qys`, `PdHYC0gqIPA` | Bricks Style 2: `Pos Y=140` (`40` compact UI) + `Scale 20%` + `Op 0%` with verified `33.33%/74.19%` curve |
| **04** | `AEStudio.GlassUI.createRefractiveLiquidGlassRig(comp, opts)` | `n0g4HXxx03s` | Full 5-layer optical `CC Glass` (`AE Lights` + 1× `200%` Ambient Light) + `Overlay 50%` 2px Stroke + `CC Light Sweep` Cutout Rim + Alpha-Inverted Box-Blur Drop Shadow, all Property-Linked |
| **04** | `AEStudio.GlassUI.createParametricShapeMorph(comp, statesArray, opts)` | `XJIr419bY9E` | Parametric `Rect` morph engine (`Card -> Square -> Circle -> Hold -> Pill`) with `Fill Color` sync + eased bounce + feathered pill text matte |
| **04** | `AEStudio.GlassUI.applySpatialDistanceStagger(layers, tStart, tEnd, axis, stepPx, opts)` | `hr5DR3LClrM` | Shared-timing UI cascade staggered via progressive off-screen start distances on verified `100%` in-influence curve |
| **04** | `AEStudio.GlassUI.applyBricksDynamicBounce(prop, amp, freq, decay, timeMax)` | `XJIr419bY9E` | Verbatim Sutoxoriginals/Apple bounce expression with `easeOut(t, 0, time_max, 1, 0)` zero-snap decay (`0.04 / 1.8 / 3 / 3`) |
| **05** | `AEStudio.Spatial3D.arrangeParallaxShowcaseCards(comp, heroLayer, satelliteLayers, bgLayer, opts)` | `PdHYC0gqIPA`, `n0g4HXxx03s` | Multi-plane Z staging (satellites `-250..-600px`, backdrop `+620px` `Accepts Lights=OFF`) for edge-sweep parallax zoom-outs |
| **06** | `AEStudio.DataViz.createAngleControlCounter(comp, opts)` | `XJIr419bY9E` | High-capacity `ADBE Angle Control` counter (no 1M Slider cap) with thousands-comma formatting & `motionBlur=false` |
| **06** | `AEStudio.DataViz.createTiltedMetricComparisonPair(comp, darkOpts, lightOpts, opts)` | `hr5DR3LClrM` | Dual-polarity 3D tilted Iman Gadzhi subscriber/KPI metric cards (Rich Obsidian corner-glow vs Off-White) |
| **08** | `AEStudio.Finishing.applyBricksOpticalLensWrap(comp, opts)` | `hr5DR3LClrM` | 2-layer Iman Gadzhi optical wrap: Subtract-Feathered Peripheral Box Blur (`Radius 5`, `Feather 400px`) + `ADBE Optics Compensation` (`FOV 10`, Reverse ON) + `CS Vignette` |
| **08** | `AEStudio.Finishing.applyNonDestructiveRoundedCorners(layer, radiusPx)` | `hr5DR3LClrM` | CUDA-safe `ADBE Roughen Edges` (`Sharpness 10`, `Fractal Influence 0`, `Border = radiusPx`) maskless rounded video corners |
| **09** | `AEStudio.Audio.buildBricksUISfxCueMap(events, fps)` | All 5 videos | Velocity-peak SFX marker generator: soft tactile UI pop (`0f`), bounce peak thump (`+2f@60fps`), J->L cut whoosh (riser `-14f@60fps`) |
