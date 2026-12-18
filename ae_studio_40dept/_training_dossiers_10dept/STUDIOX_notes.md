# STUDIO.X (`@STUDIOXEDITING`) — AE Studio 10-Department Forensic Study Notes

- **Channel**: [STUDIO.X (@STUDIOXEDITING)](https://www.youtube.com/@STUDIOXEDITING/videos)
- **Study Date**: 2026-12-12
- **Mode**: 100% Local Video Study + AE UI Panel Extraction (**ZERO After Effects MCP calls**)
- **Videos Analyzed**: 5 / 5 (`71_onM_Fgfs`, `fzyCIXpdScU`, `8re2JUCv_dA`, `K6LuM95MtJw`, `zmADBEcBbgA`)
- **Primary Target Departments**: `02`, `03`, `04`, `05`, `07`, `08`

---

## 1. Executive GPU CUDA, 3rd-Party Plugin & Anti-AI-Slop Audit

| Check | Result | Details & Mandatory Native AE 2026 16-Bit Replacement |
| :--- | :--- | :--- |
| **`ADBE Fractal Noise` Audit** | **0 / 5 (100% PASS)** | Zero `ADBE Fractal Noise` across all 5 tutorials — 100% Windows CUDA GPU-safe. |
| **3rd-Party Plugins Caught** | **2× `Deep Glow 2`** (Plugin Everything) | Caught via high-res AE Effect Controls inspection in **`71_onM_Fgfs`** (on background light orbs: `Exponential, Screen, Radius=1000, Exposure=1.0, Unmult=ON`) and **`zmADBEcBbgA`** (on interactive dot-matrix spotlight: `Exponential, Screen, Radius=2000, Exposure=1.12` — *despite the video description claiming "without plugins"*!). **Native AE 2026 16-Bit Replacement**: 3-Stack Procedural Exponential `ADBE Glo2` (`Radius=24/115/340`, `Threshold=AEStudio.pctTo255(52/66/78)`, `Intensity=0.60/0.40/0.25`, `Composite=On Top`, `Operation=Screen`) + soft radial `ADBE Ramp`/`ADBE Box Blur2` aura solid. |
| **Bit Depth Audit** | **Flagged (`8 bpc`)** in `71_onM_Fgfs` & `zmADBEcBbgA` | `8 bpc` creates stair-stepped displacement bevel edges and radial bloom banding. **Studio Law #8 Fix**: Always enforce `app.project.bitsPerChannel = 16` (`60 fps`). |
| **Color Palette Audit** | **Flagged (`#000000` & Raw RGB)** | Pure `#000000` voids and raw RGB `4-Color Gradient` presets seen in `8re2JUCv_dA` and `K6LuM95MtJw`. **Studio Law #1 Fix**: Route every color through `AEStudio.safeColor()` (`#08090E` Rich Obsidian + curated accents `#3B82F6` cobalt, `#38BDF8` iceCyan, `#F59E0B` amber, `#8B5CF6` violet). |
| **ES3 Scriptability Gotchas** | **2 GUI-Only Shortcuts Replaced** | (1) `Layer Styles -> Inner Glow` on `Glass displacement source` (`71_onM_Fgfs`) -> replace with pure ES3 precomp: white inner stroke (`52px`) + `ADBE Box Blur2` (`Radius=26, Iter=3`) alpha-clipped over black. (2) `ADBE CurvesCustom` Alpha step crush (`8re2JUCv_dA`) -> replace with pure ES3 `ADBE Levels2` (`Channel=Alpha [5]`, `Input Black=0.02`, `Input White=0.14`). |

---

## 2. Per-Video Deep Breakdown

### Video 1: `71_onM_Fgfs` — *Create this EPIC Saas style | liquid glass animation in After Effects* (10m 45s)
- **Primary Depts**: `04-liquid-glass-ui-cards`, `08-color-grade-finishing-vfx`
- **Verified Reference PNGs**:
  - [studiox_71_onM_Fgfs_t00m03s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/studiox_71_onM_Fgfs_t00m03s.png) (`t = 3.0s` — Full refractive SaaS Liquid Glass card with cyan/amber orbs & `"UI/UX Design"` label)
  - [studiox_71_onM_Fgfs_t00m06s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/08-color-grade-finishing-vfx/references/studiox_71_onM_Fgfs_t00m06s.png) (`t = 6.8s` — Dual-orb chromatic refraction wrapping around orthogonal rim highlights)
- **Comp Specs**: `1920×1080`, `59.972 fps` (Studio: `60 fps`, `16 bpc`).
- **Exact 11-Layer Hierarchy (Top -> Bottom)**:
  1. `[Null 2]` — Master Transform Controller Null (`[910.0, 540.0]`, parents `Glass base` + all UI text layers).
  2. `UI/UX Glass Morphing` (Text, staggered `@ 03:45`, parented to `Null 2`).
  3. `SAAS Video animation` (Text, staggered `@ 03:00`, parented to `Null 2`).
  4. `Smooth Liquid Glass Animation` (Text, staggered `@ 02:15`, parented to `Null 2`).
  5. `Glass outline` — Shape Layer (`BlendingMode.ADD`, parented to `Glass base`, `Size`/`Roundness` expression-linked to `Glass base`, 1–2px crisp outer rim).
  6. `Glass rim light` — Shape Layer (`BlendingMode.ADD`, `Opacity = 21%`, parented to `Glass base`, expression-linked `Size`/`Roundness`):
     - `CC Light Sweep` #1: `Center=[960, 270]`, `Direction=62.0°`, `Shape=Sharp (2)`, `Width=127.0`, **`Sweep Intensity=0.0`**, **`Edge Intensity=82.0`**, **`Edge Thickness=4.90`**, `Color=#F4F6FA`, `Light Reception=Add (1)`.
     - `CC Light Sweep` #2: `Direction=152.0°` (`+90°` orthogonal!), `Width=128.0`, **`Sweep Intensity=0.0`**, **`Edge Intensity=82.0`**, **`Edge Thickness=4.90`**, `Light Reception=Add (1)`.
     - `ADBE Box Blur2`: `Blur Radius=3.0`, `Iterations=3`, `Repeat Edge Pixels=1`.
  7. `Glass displacement` — **Shape Layer with Adjustment Layer switch ON** (parented & expression-linked to `Glass base`):
     - `ADBE Box Blur2`: `Blur Radius=48.0`, `Iterations=3`, `Repeat Edge Pixels=1` (frosted glass blur).
     - `ADBE Geometry2` (`Transform`): `Scale ~104–108%` (subtle convex glass lens magnification).
     - `ADBE Displacement Map`: `Map Layer = Glass displacement source (Effects & Masks)`, `Horiz/Vert = Luminance (5)`, **`Max Horiz = 35.0`**, **`Max Vert = 35.0`**, `Center Map`, `Expand Output = ON`.
  8. `Glass displacement source` — Hidden Shape Layer (Eye OFF, parented & expression-linked to `Glass base`): black fill + soft white edge gradient bevel (`Layer Style Inner Glow`: `Screen, 75%, White, Softer, Edge, Size=50, Range=50%` -> **Studio Pure ES3**: clipped white inner stroke `52px` + `ADBE Box Blur2` `Radius=26, Iter=3`).
  9. `Glass base` — Master Rounded Rectangle Shape Layer (animated `Rectangle Path 1 -> Size` morph `[140,140] -> [280,223] -> [399,223] -> [460.8,310] -> [787.1,329.1]`, `Roundness=41..69`).
  10. `Glow 2` (Cyan `#38BDF8` orb, `Opacity=81%`) & 11. `Glow` (Amber `#F5B83D` orb, `Opacity=81%`): `ADBE Box Blur2` (`Radius=21.0, Iterations=3`) + flagged `Deep Glow 2` (`Radius=1000, Exp=1.0`) -> replace with native 3-Stack `ADBE Glo2`.
- **Graph Editor @ 60fps**: Smooth symmetric/slightly weighted S-curve (`in=85%, out=80%` -> `AEStudio.applyStudioEase(prop, 85, 80)`), morph durations `36–54 frames`.

---

### Video 2: `fzyCIXpdScU` — *Crazy 3D Camera Text Animation in after effects - Tutorial* (7m 10s)
- **Primary Depts**: `02-camera-rig-transitions`, `03-typography-kinetic-text`, `05-3d-spatial-compositing`
- **Verified Reference PNGs**:
  - [studiox_fzyCIXpdScU_t00m02s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/studiox_fzyCIXpdScU_t00m02s.png) (`t = 2.0s` — 3D Camera pull-out from blue `Roughen Edges` anchor card revealing `"CAMERA [This] 3D"`)
  - [studiox_fzyCIXpdScU_t00m07s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/studiox_fzyCIXpdScU_t00m07s.png) (`t = 7.0s` — Dark-mode 3D Z-cascade `"LEARN THIS / 3D / TEXT"` with shallow 35mm DOF blur)
- **Comp Specs**: `1920×1080`, `29.97 fps`, `Classic 3D` (Studio: `60 fps`, `16 bpc`).
- **Exact Layer Hierarchy & Z-Space Coordinates**:
  1. `Camera 1` — Two-Node `35mm` (`Zoom=1866.7 px`, `Focus Distance=1866.7 px`, **`Depth of Field=ON`**, **`Aperture=300 px`**, `Blur Level=100%`). Camera `Position Z` pulls back: `-1866.7 -> -3555.2 -> -5054.7` while `Point of Interest` swings to frame each word. (*Studio upgrade*: route via `Null_Continuous_Drift -> Null_XY_Pan -> Null_Z_Zoom_Orbit -> STUDIO_CAM_3D` + dynamic `Focus Distance` expression!).
  2. `CRAZY` (`Z ≈ -3200, Y ≈ 2100`), `is` (`Z ≈ -2650, Y ≈ 1450`), `Animation` (`[941.5, 1.2, -2170.8]`, Orientation `[0°, 355.7°, 0°]`), `CAMERA` (`[200.8, 531.2, -1463.2]`), `3D` (`[1710.3, 579.8, -834.5]`), `This` (`[960, 540, -2]`).
  3. `Royal Blue Solid 1` (`#3B8CF8`, `Scale=59%`, `Z=0`, 3D ON) with **`ADBE Roughen Edges`** (`Edge Type=Roughen [1]`, `Border=8.0`, `Sharpness=1.0`, `Fractal Influence=1.0`, `Scale=100.0`, `Complexity=2`).
  4. `Dark Gray Solid 1` backdrop (`#3C3C3C` / `#121214` -> Studio Rich Obsidian `#08090E`).
- **Typography & Rhythm**: Tutorial uses `Montserrat ExtraBold` (`177px`, Leading `153px`, Tracking `+48`) -> Studio `Poppins-Black` / `Poppins-Bold`. Keyframes spaced every `42–48 frames @ 60fps` (`~0.75s`).
- **Graph Editor @ 60fps**: Verified visually in `f_365.jpg` — classic **pointed Speed Graph mountain peaks** (`in=85%, out=85%` -> `AEStudio.applyStudioEase(prop, 85, 85)`). Moodreel measured real perspective motion (`0.13–0.21` perspective score, `473–655 px/s`, `-9%` to `-16%/s` pullback followed by `+16.9%/s` punch-in).

---

### Video 3: `8re2JUCv_dA` — *EPIC Glow Text Reveal in After Effects | Easy Tutorial* (7m 37s)
- **Primary Depts**: `03-typography-kinetic-text`, `08-color-grade-finishing-vfx`
- **Verified Reference PNGs**:
  - [studiox_8re2JUCv_dA_t00m02s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/03-typography-kinetic-text/references/studiox_8re2JUCv_dA_t00m02s.png) (`t = 2.1s` — `"STUDIO X"` prismatic hollow rim reveal transitioning into crisp white fill)
  - [studiox_8re2JUCv_dA_t00m05s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/08-color-grade-finishing-vfx/references/studiox_8re2JUCv_dA_t00m05s.png) (`t = 5.0s` — `"GLOW TEXT"` cyan-gold chromatic glowing edge sweep)
- **Comp Specs**: `1920×1080`, `60.00 fps` (literally recorded in **Adobe After Effects 2026**!).
- **Exact Precomp & Layer Hierarchy**:
  - **`text` Precomp**: Bold sans-serif `"STUDIO X"` centered on transparent.
  - **`ooutline` Precomp (Sculpted Beveled Outline Trick — ZERO Stroke Paths!)**:
    1. `text` (Eye OFF — Alpha Inverted Track Matte source).
    2. `text` (Duplicate, Track Matte = `1. text` **Alpha Inverted**):
       - **`CC Radial Blur`**: `Type=Fading Zoom (2)`, **`Amount=-21.0`**, `Quality=50.0`, **`Center=[1258.0, 646.0]`** (offset center creates gorgeous directional variable-thickness rim bevel!).
       - **`ADBE CurvesCustom` (`Channel=Alpha`)** crushes soft blur alpha into a crisp solid expanded edge -> **Studio Pure ES3 Equivalent**: `ADBE Levels2` (`Channel=Alpha [5]`, `Input Black=0.02`, `Input White=0.14`).
  - **`main` Comp**:
    1. `ooutline` (Pass 1, `BlendingMode.ADD`) — Tall rectangular sweeping `Mask 1` (`Add`, **`Mask Feather=[73.0, 73.0]`**, sweeps `0:00f -> 2:20f`), `ADBE 4ColorGradient` (`P1=[426,282], P2=[1408,282], P3=[477,860], P4=[1460,848], Blend=100`, sanitized to curated cobalt/amber/iceCyan/violet) + **`ADBE Glo2`** (`Color Channels [2]`, `Threshold=60% [pctTo255(60)=153]`, `Radius=33.0`, `Intensity=1.0`, `Composite=Behind`, `Operation=Add` -> Studio Pass 2 `Screen` `Radius=95, Int=0.45`).
    2. `ooutline` (Pass 2 Duplicate, `BlendingMode.ADD`, sweeps `0:00f -> 2:18f` — doubles chromatic rim intensity).
    3. `text` (`BlendingMode.NORMAL`, staggered `+4f` behind outline slit) — Trailing `Mask 1` sweeps solid white typography directly in the wake of the glowing outline slit.
- **Graph Editor @ 60fps**: Smooth decelerating glide (`in=86%, out=42%` -> `AEStudio.applyStudioEase(prop, 86, 42)`).

---

### Video 4: `K6LuM95MtJw` — *How to Turn ANY Shape, Text & Logo Into 3D in After Effects* (6m 27s)
- **Primary Depts**: `05-3d-spatial-compositing`, `04-liquid-glass-ui-cards`, `07-backgrounds-textures-lighting`
- **Verified Reference PNGs**:
  - [studiox_K6LuM95MtJw_t00m04s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/studiox_K6LuM95MtJw_t00m04s.png) (`t = 4.0s` — Side-by-side 2D flat vs 3D extruded ring & `"TEXT"` with cobalt rim lighting)
  - [studiox_K6LuM95MtJw_t00m11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/studiox_K6LuM95MtJw_t00m11s.png) (`t = 11.0s` — Hero `"STUDIO X"` 3D extruded text inside 3D extruded ring over violet-obsidian-cobalt `4-Color Gradient`)
- **Comp Specs**: `1920×1080`, `59.958 fps`, `9s`, Renderer: **`Cinema 4D`** (AE 2026 GPU equivalent: **`Advanced 3D`**).
- **Exact Layer Hierarchy & Lighting Coordinates**:
  1. `Spot Light 2` — Top-Right Rim Spot (`Off-White #F4F6FA`, `Intensity=180–250%`, `Cone=90°`, `Feather=50%`, `Falloff=Smooth`).
  2. `Spot Light 1` — Front-Left Key Spot (`Cobalt #3B82F6`, **`Intensity=365%`**, `Cone Angle=90.0°`, `Cone Feather=50%`, `Falloff=Smooth`, `Radius=500.0`, `Falloff Distance=500.0`, `Casts Shadows=ON`, `Shadow Darkness=100%`).
  3. `Spot Light 3` — Back-Right Grazing Spot (`Cobalt #3B82F6`, `Intensity=250–350%`, placed at `Z > 0` via `2 Views [Top + Active Camera]` so inner extruded walls glow).
  4. `STUDIO X` — 3D Extruded Text (`Extrusion Depth=50.0`, Z-aligned with ring center in Top View, `Scale 0% -> 72%` + `Opacity 0% -> 100%` staggered `+30–45f`).
  5. `Shape Layer 1` — 3D Extruded Ring (`Ellipse Size=[381.2, 381.2]`, `Fill=None`, `Stroke=#F4F6FA Width=15px`, **`Extrusion Depth=50.0`**, `Orientation=[0°, 30°, 0°]`, `Scale 0% -> 100%` & `X/Y Rotation 0° -> +184° / +182°` over `90 frames @ 60fps`).
  6. `Black Solid 1` — 2D Backdrop with **`ADBE 4ColorGradient`** (`TL [192,108]` Deep Violet `#5B1A8A`, `TR [1728,108]` Rich Obsidian `#08090E`, `BL [192,972]` Rich Obsidian `#08090E`, `BR [1728,972]` Deep Cobalt `#1A2E8F`, `Blend=100`).
- **Graph Editor @ 60fps**: Verified directly in `f_232.jpg` & `f_275.jpg` — **Exponential Late-Accelerating Snap-In Value Graph** (`AEStudio.applyStudioEase(prop, "snapIn")` -> `in=35%, out=88%`), Moodreel surges `18.11×` median!

---

### Video 5: `zmADBEcBbgA` — *Create High-End Interactive Backgrounds & 3D Glass Cursors in After Effects* (4m 14s)
- **Primary Depts**: `07-backgrounds-textures-lighting`, `04-liquid-glass-ui-cards`
- **Verified Reference PNGs**:
  - [studiox_zmADBEcBbgA_t00m02s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/studiox_zmADBEcBbgA_t00m02s.png) (`t = 2.0s` — Cobalt interactive `CC Ball Action` dot-matrix grid illuminated around beveled 3D cursor)
  - [studiox_zmADBEcBbgA_t00m05s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/studiox_zmADBEcBbgA_t00m05s.png) (`t = 5.5s` — Violet color-shifted interactive dot-matrix with 3D extruded pointer cursor highlight)
- **Comp Specs**: `1920×1080`, `29.97 fps`, Renderer: **`Advanced 3D`** (Studio: `60 fps`, `16 bpc`).
- **Exact Layer Hierarchy & Parameters**:
  1. `Shape Layer 1` — **3D Extruded Glass/Metallic Pointer Cursor** (3D ON, Advanced 3D):
     - Sleek 4-vertex chevron arrow (`Fill=#4072FF -> curated Cobalt #3B82F6`, `Stroke=None`, `Scale=[56%, 56%, 56%]`, **`Orientation=[310.9°, 358.5°, 335.0°]`**, `Z=-28.0`).
     - **Geometry Options**: **`Extrusion Depth=32.0`**, **`Bevel Depth=10.0`**, `Hole Bevel Depth=61.0%`.
     - **Material Options**: `Casts Shadows=ON`, `Accepts Shadows=OFF`, `Accepts Lights=ON`, **`Ambient=100%`**, **`Diffuse=50%`**, **`Specular Intensity=50%`**, **`Specular Shininess=42%`**, **`Metal=100%`**.
  2. `Blue Solid 1` (Illuminated Interactive Dot-Matrix Duplicate):
     - **`CC Ball Action`**: **`Grid Spacing=4`**, **`Ball Size=31.0`**, `Coloring=Medium`, **`Shading=-75.0`**, `Scatter=0`, `Displace=0`.
     - Circular `Mask 1` (`Add`, **`Mask Feather=[21.0, 21.0]`**, **`Mask Expansion=11.0 px`**) tracking the cursor (*Studio Upgrade*: replace manual Mask Path keyframes with a 2D circular Track Matte shape linked via `thisComp.layer("UI_CURSOR_3D").toComp([0,0,0])`!).
     - Flagged **`Deep Glow 2`** (`Exponential, Screen, Radius=2000, Exposure=1.12`) -> replace with native 16-bit 3-Stack `ADBE Glo2` + soft feathered radial spotlight solid (`Opacity=36%, Screen`).
  3. `Blue Solid 1` (Base Ambient Dot-Matrix):
     - Identical `CC Ball Action` (`Grid Spacing=4`, `Ball Size=31.0`, `Shading=-75.0`), **`Opacity=26%`** (creates crisp ambient dot depth so cursor spotlight pops cleanly).
- **Graph Editor @ 60fps**: Smooth fast-out, silky-settle glide (`in=88%, out=38%` -> `AEStudio.applyStudioEase(prop, 88, 38)`), `50–82 frames` per cursor hop.

---

## 3. Proposed Reusable ES3 `.jsx` Functions per Department (Ready for SDK Upgrade)

All proposed functions strictly conform to `ae_studio_sdk.jsx` (Carbon IIFE ES3 standard, 16-bit, 60fps, `applyStudioEase()`, zero linear keyframes, zero `ADBE Fractal Noise`, zero 3rd-party plugin dependencies):

| Dept | Proposed Function | Source Video | Key Engineering Upgrade |
| :--- | :--- | :--- | :--- |
| **02** | `AEStudio.Camera.flyThrough3DWordCascade(rig, wordLayers, opts)` | `fzyCIXpdScU` | Pointed 85% speed-graph camera cascade via 3-Tier Null Rig + auto live `Focus Distance` expression at `Aperture=240`. |
| **03** | `AEStudio.Typography.createPrismaticOutlineReveal(comp, opts)` | `8re2JUCv_dA` | Pure-ES3 `CC Radial Blur (-21)` + `ADBE Levels2` Alpha step + Alpha Inverted Matte + dual `Add` 4-Color Gradient Glow slit sweep. |
| **03** | `AEStudio.Typography.create3DWordCascadeScene(comp, words, opts)` | `fzyCIXpdScU` | `ADBE Roughen Edges` anchor card (`Z=0`) + Z-staggered (`-720px`) 3D words with `sourceRectAtTime` centering. |
| **04** | `AEStudio.GlassUI.createRefractiveLiquidGlassCard(comp, opts)` | `71_onM_Fgfs` | Master-driven morphable optical Liquid Glass (`Fast Box Blur 48` + `Transform 105%` + `ADBE Displacement Map 35px` + pure-ES3 procedural bevel matte + Dual Orthogonal `CC Light Sweep` rim). |
| **04** | `AEStudio.GlassUI.create3DGlassCursor(comp, opts)` | `zmADBEcBbgA` | Advanced 3D extruded pointer (`Depth=32`, `Bevel=10`, `Metal=100%`, `Orientation=[311,359,335]`) with waypoint glide + `toComp()` target hook. |
| **05** | `AEStudio.Spatial3D.createExtruded3DHeroObject(comp, opts)` | `K6LuM95MtJw` | Native AE 2026 Advanced 3D/C4D `Extrusion Depth=50` shape/text/logo + 3-Point Cobalt/White Spotlight stage + `snapIn` ease. |
| **07** | `AEStudio.Backdrop.createInteractiveDotMatrix(comp, opts)` | `zmADBEcBbgA` | GPU-safe `CC Ball Action` (`Spacing=4, Size=31, Shading=-75`, `26%` base) + `toComp()` cursor-locked Track Matte spotlight + native 3-Stack `ADBE Glo2`. |
| **07** | `AEStudio.Backdrop.createOrbitingGlassLightOrbs(comp, opts)` | `71_onM_Fgfs` | Dual contrasting orbiting gradient orbs (`iceCyan` + `amber`) with trig drift + `ADBE Box Blur2` + native 3-Stack `ADBE Glo2` for refractive glass backgrounds. |
| **08** | `AEStudio.Finishing.applyDualOrthogonalEdgeRim(layer, opts)` | `71_onM_Fgfs` | Edge-only orthogonal `CC Light Sweep` (`62°` & `152°`, `Sweep Int=0`, `Edge Int=82`, `Edge Thick=4.9`, `Add @ 21%`) + `Fast Box Blur 3.0`. |
