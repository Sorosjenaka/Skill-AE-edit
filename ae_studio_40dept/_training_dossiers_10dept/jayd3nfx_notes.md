# Channel Study Dossier: `jayd3nfx` (5 Core Tutorials)

- **Channel**: [@jayd3nfx](https://www.youtube.com/@jayd3nfx/videos)
- **Study Date**: 2026-12-12
- **Mode**: Local video study + frame/UI forensic extraction (**ZERO After Effects MCP calls; zero `.jsx`/`SKILL.md` edits**)
- **Primary Target Departments**: `01-director-pacing-story`, `02-camera-rig-transitions`, `03-typography-kinetic-text`, `05-3d-spatial-compositing`, `08-color-grade-finishing-vfx`, `09-audio-sync-sfx-design`
- **GPU/CUDA & Anti-Slop Audit**: **0 uses of `ADBE Fractal Noise`** across all 5 tutorials. Two 3rd-party plugins (`Sapphire S_Hotspots` and `Deep Glow`) are flagged with verified **100% native AE 2026 16-bit equivalents** below. Pure `#FFFFFF`/`#000000` light-mode defaults from creator tutorials must be remapped to AE Studio's Rich Obsidian (`#08090E` / `#0C0E14`) + Off-White (`#F4F6FA`) + single curated accent per scene (Ironclad Law #1).

---

## Executive DNA Summary (`jayd3nfx` Motion Signature)

1. **Overlapping Chained 3D Nulls ("LARPing Method" — Zero Dead Frames)**:
   - Never animate all 3D moves on a single null or stop-and-go between keyframes. Chain `Null_Move_1 -> Null_Move_2 -> Null_Move_3` (either parenting the 3D world to `Null 1` while keeping `Camera 1` unparented on top, OR parenting `Camera 1 -> Null 1 -> Null 2`).
   - Start Move `N+1`'s first keyframe at the **exact midpoint (`45%–50%`) of Move `N`'s Speed Graph** so momentum carries continuously with zero stiff frames.
   - Creator's explicit law: *"Always make sure your edit is moving — if there's a stiff frame, add a linear graph on top of your existing graph"* -> directly validates `AEStudio`'s expression-driven `Null_Continuous_Drift`.
2. **Exact Captured Speed Graph Signatures (Translated to 60fps ES3 `KeyframeEase`)**:
   - **Symmetric Bell-Spike Whip (`fdGzWXM_UPY`)**: Peak `~1700 px/s` centered/slightly front-loaded -> `out = KeyframeEase(0, 86)`, `in = KeyframeEase(0, 92)`.
   - **Front-Loaded Mograph Glide (`XLOwAihsftE` — exact tooltip captured: `Speed: 0.00 px/sec | Influence: 81.36%`)**: Explosive launch peaking at `24%` of duration (`>1000 px/s`), ultra-long buttery landing tail -> `out = KeyframeEase(0, 33)`, `in = KeyframeEase(0, 81.36)`.
   - **Peak-on-Reveal Tunnel Roll (`dQhMNN2Ku0Q`)**: Velocity apex pulled directly onto the playhead where the destination word appears (`~30%` into span) -> `out = KeyframeEase(0, 38)`, `in = KeyframeEase(0, 90)`.
   - **Flow Hyperslide Separate-Dimensions Value Graph (`Z9OMtdIO3PY`)**: Lead-in accelerates straight into cut with zero braking (`8f @ 60fps`: `outInf 82%`, steep vertical entry into cut); Exit blasts out of Minimax bridge into long glide (`14f @ 60fps`: `outInf 22%`, `inInf 88%`).
3. **Ultra-Wide Low-F-Stop 3D Optical Depth (`20–22 mm`, `f/0.3–f/0.4`)**:
   - Wide-angle `84°–95°` FOV exaggerates Z-parallax immediately; `Blur Level 100%–142%` + `Focus Lock to Zoom` turns multi-plane text & shapes into cinema-grade bokeh depth.
4. **3rd-Party Plugin Replacements (AE 2026 Native 16-bit)**:
   - **`S_Hotspots` (Sapphire)** -> `ADBE Levels2` (Input Black `0.0 -> 0.28 -> 0.0`, Gamma `0.84`) + `ADBE Glo2` (Screen blend highlight bloom).
   - **`Deep Glow` (Plugin Everything)** -> `AEStudio.applyStudioGlow()` (3-stack exponential `ADBE Glo2`, Radius `18 / 75 / 220`, `pctTo255` thresholds, Screen blend, 16-bit).
   - **`PrimeTools` UI panel** -> 100% native `AEStudio` SDK methods (`centerAnchorToRect`, `addNull`, `addEffect`, `safeColor`).

---

## Video 1: `fdGzWXM_UPY` — *Professional 3D CAMERA Movement (larping method)*
- **URL**: https://www.youtube.com/watch?v=fdGzWXM_UPY | **Duration**: `14:16` (`856s`) | **Views**: `205,828`
- **Primary Depts**: `02-camera-rig-transitions`, `05-3d-spatial-compositing`
- **Verified Proof Frames**:
  - `02-camera-rig-transitions/references/jayd3nfx_fdGzWXM_UPY_t00m05s.png` (`t = 4.90s` — 3D Camera Movement title over wide-angle perspective grid & chromatic edge fringe)
  - `05-3d-spatial-compositing/references/jayd3nfx_fdGzWXM_UPY_t00m14s.png` (`t = 13.50s` — f/0.3 shallow 3D DOF multi-plane text & grid floor)

### (a) Exact AE Layer Hierarchy
1. `Camera 1` — Two-Node 3D Camera, **UNPARENTED** at Layer #1 (world-pivot pattern)
2. `Null 5` — 3D Null (Move 3), `Parent: None`
3. `Null 4` — 3D Null (Move 2), `Parent: 2. Null 5`
4. `Null 3` — 3D Null (Move 1 world root), `Parent: 3. Null 4`
5. `i`, `like`, `to` (3D Text layers, Motion Blur ON, `Parent: 4. Null 3`)
6. `Null 1` (3D helper null for cloned circle shape, `Parent: 4. Null 3`)
7. `Shape Layer 4`, `Shape Layer 3` (3D animated bouncing circles, `Parent: 4. Null 3`)
8. `Shape Layer 2` (3D 5-point Star, continuous Z rotation, `Parent: 4. Null 3`)
9. `Shape Layer 1` (3D dashed Trim-Paths Bezier line tilted along floor, `Parent: 4. Null 3`)
10. `larp` (3D Text, deepest Z plane, `Parent: 4. Null 3`)
11. `Grid Floor` (3D tilted `-64.0°` to `-78.0°` on X, `Parent: 4. Null 3`)
12. `White Solid 1` — **2D locked**, `Parent: None` (stationary backdrop)

### (b) Verified AE 2026 MatchNames & Exact Parameters
- **Camera (`ADBE Camera Options Group`)** (captured directly from AE Camera Settings dialog @ `95s`):
  - Two-Node Camera, Film Size `48.00 mm`, Focal Length `22.00 mm`, Angle of View `94.98°`, Zoom `174.63 mm` (`~495 px` @ 1080sq / `~880 px` @ 1920w).
  - `ADBE Camera Depth of Field = 1`, `Focus Distance` locked to Zoom, `Aperture = 73.33 mm` (**`f/0.3`**), `ADBE Camera Blur Level = 142.0%`.
  - Project bit depth: **`32 bpc`**, Classic 3D, Motion Blur ON on all 3D visual layers (OFF on nulls).
- **3D Dashed Guide Ribbon (`ADBE Vector Filter - Trim`)**:
  - Fill OFF, Stroke `3 px`, Dashes enabled, `End`: `0% -> 100%`, Dash `Offset`: `0 -> negative` (e.g. `-6.5` to `-120`) so dashes visibly travel forward into depth.
- **Anti-Clipping Occlusion Rule**: When Z travel passes straight through an intermediate 3D word (`like`), animate `ADBE Opacity` `100% -> 0%` over `6–10f @ 60fps` immediately prior to lens intersection.

### (c) Colors, Typography & Z-Depth
- Palette: `#FFFFFF`, Amber `#F59E0B`, Crimson `#E11D2E`, Deep Grid Navy `#243054`, Frame Cobalt `#3B62E6`.
- Keyframe coordinates captured from timeline:
  - Floor `X Rotation`: `-64.0°`
  - `Null 3` Move 1: `[540.0, 563.0, -395.0]`, `XRot -18.0°`, `YRot +31.0°`
  - `Null 4` Move 2: `[472.0, 493.0, -233.9]`, `YRot -25.0°` (child offset `[0, -23, -299]`)
  - Foreground circles: `[-98, -4.5, +156]`

### (d) Graph Editor Curves -> 60fps ES3 Math
- Captured Speed Graph (`f_680.jpg`): `0:00f -> 01:18f @ 30fps` (`96f @ 60fps`), peak velocity **`~1700 px/sec`** at `18f`:
  - `Key 1 out = new KeyframeEase(0, 86)` | `Key 2 in = new KeyframeEase(0, 92)`.
  - Overlapping Null Rule: Start `Null N+1` Key 1 at `48%` of `Null N`'s duration.

### (e) Pacing & SFX Sync
- Intro showcase: `127.6 BPM`, `21.0 cuts/min`, `2.5s` avg shot; moodreel surge ratio `3.42x–18.91x` median speed; 6 SFX hits in 20s (4 dings, 1 pop, 1 cut hit). Place Riser `-14f` before Z-dive and Whoosh peak on the `1700 px/s` speed apex.

### (f) Proposed Reusable `.jsx` Functions
- `AEStudio.Camera.addOverlappingNullChain(comp, worldLayers, waypoints, opts)` (`02-camera-rig-transitions`)
- `AEStudio.Spatial3D.create3DFloorStage(comp, opts)` (`05-3d-spatial-compositing`)

---

## Video 2: `dQhMNN2Ku0Q` — *3D Camera Typography Tunnel | After Effects Tutorial*
- **URL**: https://www.youtube.com/watch?v=dQhMNN2Ku0Q | **Duration**: `14:41` (`881s`) | **Views**: `218,512`
- **Primary Depts**: `02-camera-rig-transitions`, `03-typography-kinetic-text`, `05-3d-spatial-compositing`
- **Verified Proof Frames**:
  - `03-typography-kinetic-text/references/jayd3nfx_dQhMNN2Ku0Q_t00m03s.png` (`t = 3.55s` — Dual-font `typography` on tilted Trim-Paths rail + foreground red star bokeh)
  - `05-3d-spatial-compositing/references/jayd3nfx_dQhMNN2Ku0Q_t00m05s.png` (`t = 5.45s` — Multi-station 3D Z-tunnel `TUNNEL` + green rounded square + out-of-focus deep `TUTORIAL` station)

### (a) Exact AE Layer Hierarchy
1. `[Null 2]` (3D Camera Null Stage 2, `Parent: None`)
2. `Null` (3D Camera Null Stage 1, `Parent: 1. [Null 2]`)
3. `Camera 1` (One-Node 20mm Camera, `Parent: 2. Null`)
4. **5 Paired 3D Tunnel Stations** (front-to-back in Z, all 3D + Motion Blur ON):
   - Station 1 (closest): `jayd3nfx` (+18.0°), `[Medium Red Solid 1]` (`ADBE Linear Wipe`), `jayd3nfx line`
   - Station 2: `3D 2`, `3D`, `3d line`
   - Station 3: `typography 2` (teal offset twin), `typography` (script), `typography line`
   - Station 4: `tunnel`, `tunnel 2` (yellow script overlay), `tunnel line`
   - Station 5 (deepest `Z = +1039.0`): `TUTORIAL 2`, `TUTORIAL`, `tutorial line`
5. Floating 3D Geometric Shapes (stars, rounded squares, rounded triangles continuously rotating across foreground/midground Z planes)
6. `White Solid 2` (pushed far back in Z and scaled up)

### (b) Verified AE 2026 MatchNames & Exact Parameters
- **Camera (`ADBE Camera Options Group`)** (captured @ `835s`):
  - One-Node Camera, Film Size `42.00 mm`, Focal Length `20.00 mm`, Angle of View `92.79°`, Zoom `1066.67 px` (`1920x1080`), Focus Distance `322.54 mm` (`Lock to Zoom` ON).
  - `ADBE Camera Depth of Field = 1`, `Aperture = 51.00 mm` (**`f/0.4`**), `Blur Level = 100.0%`, `Iris Roundness = 0%`.
- **Native Text Animator (`ADBE Text Animator`)** (captured @ `170s`):
  - `ADBE Text Position 3D = [0.0, +119.0, 0.0]` (emerges from beneath diagonal rail line) + `ADBE Text Opacity = 0%`.
  - `ADBE Text Percent Start`: `0% -> 100%` (Easy Ease + smooth Value Graph S-curve).
- **Rail Lines (`ADBE Vector Filter - Trim`)**:
  - Stroke `28 px` on foreground rails tapering down to `15 px` on background rails for reinforced depth; overscanned wider than comp so extreme Z-roll (`-140°`) never reveals clipped ends; `End: 0% -> 100%` Easy Ease.
- **Highlight Bar (`ADBE Linear Wipe`)**: `ADBE Linear Wipe-0001` (`Transition Completion`) `100% -> 0%` behind Station 1 text.

### (c) Colors, Typography & Z-Depth
- Palette: High-contrast Ink `#111318` on `#FFFFFF`, accents Crimson `#E63946`, Amber `#F5B700`, Forest Emerald `#1F6E3D`, Sky Cyan `#38BDF8`.
- Dual-Font Twin Formula: Heavy condensed sans (`Brunson` / `Poppins-Bold`) paired with contrasting script/outline twin offset by `~15 px X, ~3 px Y`.
- Captured Z Coordinates (`f_560.jpg`):
  - `Camera 1`: `[181.0, -78.0, -920.7]`, `Z Rotation = -140.0°`
  - `Null`: `[822.0, 508.0, +441.0]`, `Z Rotation = 0.0°`
  - `TUTORIAL` / `TUTORIAL 2`: `[1503.1, 636.3, +1039.0]` / `[1488.1, 633.3, +1039.0]` (`~1960 px` total Z tunnel span!)

### (d) Graph Editor Curves -> 60fps ES3 Math
- Captured Camera Speed Graphs (`g_518.jpg`, `g_660.jpg`):
  - `Camera 1` (`0:00f -> 03:13f`), `Null` (`01:15f -> 04:10f`), `Null 2` (`01:23f -> 05:06f` @ 30fps).
  - Creator explicitly drags the Speed Graph peak directly to the playhead timestamp where the incoming word reveals (`~30%–35%` into span):
    - `Key 1 out = new KeyframeEase(0, 38)` | `Key 2 in = new KeyframeEase(0, 90)`.
- Text Animator `Range Selector Start` Value Graph: `out = KeyframeEase(0, 62)` | `in = KeyframeEase(0, 78)` over `24–36f @ 60fps`.

### (e) Pacing & SFX Sync
- Showcase: `101.3 BPM`, peak velocity **`1105.1 px/s`**, **`+110.6%/s` Z-push**, **`+71.3 deg/s` CW roll** (`2.4–3.9s`); 9 SFX hits in 20s (click on cut @ `1.4s`, ding accents on word landings).

### (f) Proposed Reusable `.jsx` Functions
- `AEStudio.Typography.createRailTitleStation(comp, opts)` (`03-typography-kinetic-text`)
- `AEStudio.Camera.addTunnelRollDive(rig, stations, opts)` (`02-camera-rig-transitions`)

---

## Video 3: `Z9OMtdIO3PY` — *Flow HYPERSLIDE Transition | After Effects Tutorial*
- **URL**: https://www.youtube.com/watch?v=Z9OMtdIO3PY | **Duration**: `8:51` (`531s`) | **Views**: `50,044`
- **Primary Depts**: `02-camera-rig-transitions`, `09-audio-sync-sfx-design`
- **Verified Proof Frame**:
  - `02-camera-rig-transitions/references/jayd3nfx_Z9OMtdIO3PY_t00m01s.png` (`t = 0.48s` — Peak Flow Hyperslide horizontal Minimax + dark hotspot shutter smear)

### (a) Exact AE Layer Hierarchy
1. `clip 2` (Pre-comp incoming clip — `Motion Tile` Width `200`, **Separate Dimensions `X Position`** only, Motion Blur ON)
2. `Adjustment Layer 1 [exit copy]` (short overlap over start of `clip 2` — black-threshold hotspot ramps `0.30 -> 0.00`, Minimax & DirBlur deleted)
3. `Adjustment Layer 1 [bridge]` (`6f @ 30fps` = **`12f @ 60fps`** — `Minimax` + Hotspot/Levels2 + `Directional Blur`)
4. `clip 1 [bridge copy]` (trimmed to bridge span — `Motion Tile` Width `400`, rapid horizontal `Position` slide + Easy Ease + Motion Blur ON)
5. `clip 1 [lead-in split]` (`4f @ 30fps` = **`8f @ 60fps`** before bridge — `Motion Tile` Width `200`, **Separate Dimensions `X Position`** exponential whip-out, Motion Blur ON)
6. `clip 1 [main body]` (unaffected pre-cut clip)

### (b) Verified AE 2026 MatchNames & Exact Parameters
- **`ADBE Tile` (Motion Tile)**:
  - Bridge copy: `ADBE Tile-0004 (Output Width) = 400.0` (or `300.0`), `Output Height = 100.0`.
  - Lead-in & Exit clips: `ADBE Tile-0004 = 200.0`; enable `ADBE Tile-0006 (Mirror Edges) = 1` for UI/single-frame cards to prevent visible seams.
- **`ADBE Minimax` (Minimax)** (captured @ `225s`):
  - `ADBE Minimax-0001 (Operation) = 1 (Maximum)`
  - `ADBE Minimax-0002 (Radius) = 40` on `963w` comp -> **`72–80 px` on `1920x1080`!**
  - `ADBE Minimax-0003 (Channel) = 1 (Color)`
  - `ADBE Minimax-0004 (Direction) = 2 (Just Horizontal)`
  - `ADBE Minimax-0005 (Don't Shrink Edges) = 0`
- **3RD-PARTY FLAG — `Sapphire S_Hotspots` -> Native AE 2026 16-bit Equivalent**:
  - Creator used `S_Hotspots` (`Threshold`: `0.0 -> 0.30 -> 0.0`, `Blur Mask`: `12.0`, black add-color).
  - **Native AE 2026 16-bit Replacement**: **`ADBE Levels2`** (`ADBE Levels2-0004 Input Black`: `0.0 -> 0.28 -> 0.0`, `ADBE Levels2-0006 Gamma`: `1.0 -> 0.84 -> 1.0`) + **`ADBE Glo2`** (Threshold `pctTo255(68)`, Radius `28`, Intensity `0.65`, Screen `2`).
- **`ADBE Motion Blur` (Directional Blur)** (captured @ `295s`):
  - `ADBE Motion Blur-0001 (Direction) = 90.0°`
  - `ADBE Motion Blur-0002 (Blur Length) = 22.6` on `963w` -> **`42–48` on `1920x1080`!**

### (c) Colors, Typography & Space
- Pure 2D pre-comp + Adjustment Layer architecture; showcase framed inside rounded dark card over deep obsidian `#0A0D14`. **Critical workflow step**: ALWAYS enable `Separate Dimensions` (`position.dimensionsSeparated = true`) BEFORE Easy Easing and delete Y Position keyframes so only `ADBE Position_0` (X Position) animates!

### (d) Graph Editor Curves -> 60fps ES3 Math
- **Lead-in Whip (`f_395.jpg`, `8f @ 60fps`)**: Flat slow departure accelerating exponentially straight into bridge with ZERO braking -> `Key 1 out = KeyframeEase(0, 82)`, `Key 2 in = KeyframeEase(highExitVel, 18)` (or `outInf = 85`, `inInf = 15`).
- **Bridge Slide (`12f @ 60fps`)**: `Key 1 out = KeyframeEase(0, 55)`, `Key 2 in = KeyframeEase(0, 55)`.
- **Exit Land (`f_445.jpg`, `12–18f @ 60fps`)**: Blasts out of bridge into silky long glide -> `Key 1 out = KeyframeEase(0, 22)`, `Key 2 in = KeyframeEase(0, 88)`.

### (e) Pacing & SFX Sync
- Showcase: `60 fps`, `48 cuts/min`, `1.18s` avg shot; full Hyperslide transition lasts `30–38f @ 60fps` (`0.50–0.63s`).
- SFX 3-layer stack: Riser (`tCut - 14f`), low-shutter Whoosh (peak locked dead-center on 12f Minimax bridge), Landing Sub-Hit/Click (`tCut + 6f` on Clip 2 lock).

### (f) Proposed Reusable `.jsx` Functions
- `AEStudio.Camera.addHyperslideTransition(comp, outLayer, inLayer, tCut, opts)` (`02-camera-rig-transitions`)
- `AEStudio.AudioSFX.syncTransitionBundle(comp, tCut, bundleOpts)` (`09-audio-sync-sfx-design`)

---

## Video 4: `-R5cvp8NBsY` — *Mastering The Basics of Typography | After Effects Tutorial*
- **URL**: https://www.youtube.com/watch?v=-R5cvp8NBsY | **Duration**: `9:14` (`554s`) | **Views**: `52,040`
- **Primary Dept**: `03-typography-kinetic-text`
- **Verified Proof Frames**:
  - `03-typography-kinetic-text/references/jayd3nfx_R5cvp8NBsY_t00m05s.png` (`t = 5.05s` — Curved wave text on Mask 1 Path + cascading multi-blue hard-edge Drop Shadow ribbon)
  - `03-typography-kinetic-text/references/jayd3nfx_R5cvp8NBsY_t00m07s.png` (`t = 7.35s` — 3D Per-Character circular spinning text ring + CC Wide Time cyan ghost trail + glow)

### (a) Exact AE Layer Hierarchies (3 Distinct Typography Systems)
1. **Wave Path Ribbon + Cascading Drop Shadow**:
   - `Text Layer` (curved `Mask 1` matching shape path -> `Path Options -> Mask 1` -> `First Margin` 3-keyframe pause-in-middle, Motion Blur ON) over `Shape Layer` (thick cobalt stroke + stacked multi-tone `ADBE Drop Shadow` effects).
2. **Chromatic Echo Handwritten Stroke Reveal**:
   - Pre-comp (`Text Layer` + Pen-traced `Mask 1` + `ADBE Stroke` Reveal Original Image) -> duplicated `3x` in Main Comp staggered `4–6f @ 60fps` with `ADBE Fill` accent colors on trailing copies.
3. **3D Per-Character Circular Orbiting Text Ring + Wide-Time Trail**:
   - Pre-comp (`Text Layer` repeated 1–5× + perfect circle `Ellipse Mask 1` -> `Path Options -> Mask 1` -> `Enable Per-Character 3D` -> Animator `Tracking` + Animator `X Rotation = +90°` -> Center Anchor -> Layer `X Rotation = -98.0°` + `Z Rotation` continuous spin).
   - Main Comp duplicates Pre-comp: Top copy crisp; Bottom copy carries `CC Wide Time` + `ADBE Tint` + Glow.

### (b) Verified AE 2026 MatchNames & Exact Parameters
- **`ADBE Linear Wipe`**: `ADBE Linear Wipe-0001` (`100% -> 0%`) on masked solid bar beneath text.
- **`ADBE Text Path Options`**: `ADBE Text Path = Mask 1`, `Perpendicular To Path = 1`, `Reverse Path = 0`, `Force Alignment = 0`, `First Margin` animated offscreen -> center pause -> offscreen.
- **`ADBE Drop Shadow`**: `Opacity = pctTo255(50..100)`, `Direction = 135.0°`, `Distance = 59.0 px` (stepped `59, 118, 177, 236` across duplicates), `Softness = 0.0` (crisp hard-edge editorial ribbon!).
- **`ADBE Stroke`** (captured @ `348s`): `Path = Mask 1`, `Brush Size = 46.5`, `Brush Hardness = 74%` (crisp) or `0%` (soft fade), `Opacity = 100%`, `Start = 0%`, `End = 0% -> 100%`, `Spacing = 17.0%`, `Paint Style = 3 (Reveal Original Image)`.
- **`CC Wide Time` + `ADBE Tint` + 3rd-Party `Deep Glow` Replacement**:
  - `CC Wide Time-0001 (Forward Steps) = 0`, `CC Wide Time-0002 (Backward Steps) = 6`, `CC Wide Time-0003 (Native Motion Blur) = 1`.
  - `ADBE Tint-0001 (Map Black To) = #1E9CE6` (electric cyan/blue).
  - **FLAG**: Creator uses 3rd-party **`Deep Glow`** -> **MUST replace** with `AEStudio.applyStudioGlow()` (3-stack exponential `ADBE Glo2` Screen blend, 16-bit).
- **Native Text Animators Covered**: All Transform (`Anchor Point`, `Position`, `Scale`, `Skew`, `Skew Axis`, `Rotation`), `Tracking`, `Fill Color`, `Stroke Width`, `Character Offset` (glitch cipher), `Character Value`, plus `Wiggly Selector` and `Expression Selector`.

### (c) Colors, Typography & 3D Orientation
- Palette: Cobalt `#155EEF`, Deep Teal `#0B4F6C`, Sky `#4A90E2`, Electric Cyan `#1E9CE6`, Obsidian Ink `#0D1117` (Studio remapped from `#000000`).
- Creator fonts: `Great Rebellion`, `CCPhatBoi` (`100px`, leading `120px`), `Coolvetica Regular Italic` (`100px`, leading `120px`) -> substitute `Poppins-Bold` / `SegoeUIVariable-SemiboldText` per Law #10.
- 3D Ring Orientation (`f_480.jpg`): Per-Char Animator `X Rotation = +90.0°` stands letters perpendicular to circle; Layer `X Rotation = -98.0°` creates clean `8°` perspective tilt; `Z Rotation` spins continuously.

### (d) Graph Editor Curves -> 60fps ES3 Math
- Captured inverted V-spike Speed Graph (`tutorial_overview_4x3.jpg` Tile 4):
  - Enter to center pause (`45–60f @ 60fps`): `out = KeyframeEase(0, 88)`, `in = KeyframeEase(0, 90)`.
  - Exit from center pause (`45–60f @ 60fps`): `out = KeyframeEase(0, 90)`, `in = KeyframeEase(0, 88)`.

### (e) Pacing & SFX Sync
- Showcase: `99.4 BPM`, `45.0 cuts/min`, `1.25s` avg shot; 8 SFX hits in 20s (5 locked on cuts: pop @ `1.4s`, whoosh @ `2.8s/8.3s/11.8s`, click @ `17.3s`). Chromatic echo pre-comp stagger `4–6f @ 60fps`.

### (f) Proposed Reusable `.jsx` Functions
- `AEStudio.Typography.create3DCircularOrbitRing(comp, opts)` (`03-typography-kinetic-text`)
- `AEStudio.Typography.createWavePathRibbonTitle(comp, opts)` (`03-typography-kinetic-text`)
- `AEStudio.Typography.createWigglyGlitchReveal(comp, opts)` (`03-typography-kinetic-text`)

---

## Video 5: `XLOwAihsftE` — *Mastering The Mograph Edit Style (Easy) | After Effects Tutorial*
- **URL**: https://www.youtube.com/watch?v=XLOwAihsftE | **Duration**: `8:12` (`492s`) | **Views**: `809,790` *(Flagship viral tutorial)*
- **Primary Depts**: `01-director-pacing-story`, `02-camera-rig-transitions`, `03-typography-kinetic-text`, `08-color-grade-finishing-vfx`, `09-audio-sync-sfx-design`
- **Verified Proof Frames**:
  - `01-director-pacing-story/references/jayd3nfx_XLOwAihsftE_t00m06s.png` (`t = 6.05s` — 3D floating-card mograph gallery fly-through with glowing `'mograph tutorial'`)
  - `08-color-grade-finishing-vfx/references/jayd3nfx_XLOwAihsftE_t00m08s.png` (`t = 8.40s` — Finished `'TIME TO TRAVEL'` composition: hollow/vertical type contrast, Trim-Paths waves, rotating star, selective Gaussian depth blur, 14%-opacity drop shadows)

### (a) Exact AE Layer Hierarchy
1. `Null 1` — 3D Master World Push/Pull Null (`Position: [435, 540, -485] -> [435, 540, +905]`, `Parent: None`)
2. `Null 2` — 3D Secondary Text Group Null (`Parent: 1. Null 1`)
3. `TIME` (3D bold filled sans, pruned Opacity Flicker synced to peak motion blur, `Parent: 2. Null 2`)
4. `TO` (3D rotated **`-90.0°`** vertical connector, `Parent: 2. Null 2`)
5. `TRAVEL` (3D **Hollow Outline** — `applyFill = false`, `applyStroke = true`, `Parent: 2. Null 2`)
6. `Shape Layer` (wavy Trim-Paths accent lines in Yellow `#F5B700` & Sky `#8CD3EE`, `Parent: 1. Null 1`)
7. Foreground 3D Cutout (`Yellow suitcase`, soft Drop Shadow, `Parent: 1. Null 1`)
8. `Shape Layer 1` (Crimson `#D11D47` rotating star tucked behind foreground, `Parent: 1. Null 1`)
9. Midground 3D Cutout (`Red suitcase`, Drop Shadow Opacity `14%`, `Parent: 1. Null 1`)
10. Background 3D Cutout (`Blue suitcase`, `Z = -408`, Drop Shadow + **`ADBE Gaussian Blur 2` with Repeat Edge Pixels ON**, `Parent: 1. Null 1`)
11. `Solid Layer` (2D locked background, `Parent: None`)

### (b) Verified AE 2026 MatchNames & Exact Parameters
- **`ADBE Drop Shadow`** (captured @ `195s` & `445s`):
  - `ADBE Drop Shadow-0002 (Opacity)`: **`pctTo255(14)`** (dropped from 50% default to airy `14%–22%` modern studio shadow!).
  - `ADBE Drop Shadow-0003 (Direction)`: **`135.0°`**.
  - `ADBE Drop Shadow-0004 (Distance)`: **`22.0` to `48.0 px`** (deeper distance for elevated layers).
  - `ADBE Drop Shadow-0005 (Softness)`: **`12.0 px`**.
- **`ADBE Gaussian Blur 2`** (Camera-Less Selective DOF, captured @ `445s`):
  - Applied per-layer on far/near Z cutouts (`Blurriness: 8–22 px`), `Blur Dimensions = 1 (H&V)`, **`ADBE Gaussian Blur 2-0003 (Repeat Edge Pixels) = 1 (ON)`**.
- **Pruned Opacity Flicker (`f_365.jpg`)**:
  - 4–6 hold/step opacity toggles (`0% / 100%`) spaced `2–3f @ 30fps` (`4–5f @ 60fps`), trimmed manually so the word locks cleanly right as the Master Null exits peak motion blur.
- **Zero 3rd-Party Required**: `PrimeTools` was used purely as a shortcut launcher for native AE operations (`DSH`, `BLUR`, `NUL`, `SOL`, `SHA`, Center Anchor).

### (c) Colors, Typography & Z-Depth
- Cohesive 3-color aesthetic palette: Crimson `#D11D47` + Sky Blue `#58B2DC` + Signal Amber `#F5B700` against clean neutral canvas (`#FFFFFF` light / `#08090E` Obsidian dark remap).
- Editorial Mixed-Contrast Lockup: Filled Bold Hero (`TIME`) + `-90°` Vertical Connector (`TO`) + Hollow Stroke-Only Second Line (`TRAVEL`).
- Master World Z-Travel: `1390 px` (`-485 -> +905`) across 3 staggered cutout planes.

### (d) Graph Editor Curves -> 60fps ES3 Math *(EXACT TOOLTIP VERIFIED!)*
- Captured directly from AE Speed Graph tooltip (`f_240.jpg` — heatmap peak #1 & #2):
  - **`Speed: 0.00 px/sec | Influence: 81.36%`** (landing keyframe)!
  - Move span: `00:00f -> 02:02f @ 30fps` (`124f @ 60fps`), peaking `>1000 px/s` at `00:15f` (`24%` into move):
    - `Key 1 out = new KeyframeEase(0, 33)`
    - `Key 2 in = new KeyframeEase(0, 81.36)`
  - **Motion-Blur Sync Rule**: Trigger text entrance & opacity flicker during the `20%–35%` velocity peak so typography resolves cleanly out of camera motion blur.

### (e) Pacing & SFX Sync
- Showcase: `101.3 BPM`, `33.0 cuts/min`, `1.67s` avg shot; asymmetric rhythm (`1.2s` hook -> `1.1s–1.2s` 3D card bursts -> `2.6s` hero focal hold -> `1.4s` sign-off); 6 SFX hits in 20s (whoosh @ `12.8s`, cut dings @ `3.5s` & `17.9s`).

### (f) Proposed Reusable `.jsx` Functions
- `AEStudio.Director.buildMographBeatTemplate(comp, stylePreset, opts)` (`01-director-pacing-story`)
- `AEStudio.Typography.createMixedEditorialLockup(comp, opts)` (`03-typography-kinetic-text`)
- `AEStudio.Finishing.applySelectiveDepthPolish(layer, zDistancePx, opts)` (`08-color-grade-finishing-vfx`)

---

## Consolidated `.jsx` Upgrade Roadmap (Carbon `AEStudio` ES3 Standard)

| Department | Proposed Function Signature | Source Video(s) | Core AE 2026 Native Implementation |
| :--- | :--- | :--- | :--- |
| **01 Director** | `AEStudio.Director.buildMographBeatTemplate(comp, stylePreset, opts)` | `XLOwAihsftE` | Asymmetric beat markers (`1.1–1.25s` hooks -> `2.0–2.6s` hero settle) + `24%`-apex motion-blur trigger cues |
| **02 Camera** | `AEStudio.Camera.addOverlappingNullChain(comp, worldLayers, waypoints, opts)` | `fdGzWXM_UPY` | Chained World-Pivot 3D Nulls overlapping at `48%`, bell-spike `KeyframeEase(0, 86/92)`, near-plane opacity occlusion fade |
| **02 Camera** | `AEStudio.Camera.addTunnelRollDive(rig, stations, opts)` | `dQhMNN2Ku0Q` | Chained Z-dive + counter-Z-roll (`-140°` to `+88°`), front-loaded peak-on-reveal `KeyframeEase(0, 38/90)` |
| **02 Camera** | `AEStudio.Camera.addHyperslideTransition(comp, outLayer, inLayer, tCut, opts)` | `Z9OMtdIO3PY` | `ADBE Tile` (`200/400`) + Separate Dimensions X-Pos (`8f` outInf `82%` / `14f` inInf `88%`) + `12f` `ADBE Minimax` (Max/Horiz `76px`) + `ADBE Levels2` Hotspot Crush (`0->0.28->0`) + `ADBE Motion Blur` (`90°`, `44`) |
| **03 Typography** | `AEStudio.Typography.createRailTitleStation(comp, opts)` | `dQhMNN2Ku0Q` | Overscanned Trim-Paths diagonal rail (`28->15px`) + native Range Selector `+119px` rise + dual-font offset twin (`+15, +3`) |
| **03 Typography** | `AEStudio.Typography.create3DCircularOrbitRing(comp, opts)` | `-R5cvp8NBsY` | Ellipse `Mask 1` + `threeDPerChar = true` + Animator XRot `+90°` + Layer XRot `-98°` + `CC Wide Time` (Fwd `0`, Bwd `6`) + `ADBE Tint` + `AEStudio.applyStudioGlow()` |
| **03 Typography** | `AEStudio.Typography.createWavePathRibbonTitle(comp, opts)` | `-R5cvp8NBsY` | Curved wave Shape + stacked hard-edge `ADBE Drop Shadow` (`Dist 59px`, `Soft 0`) + `First Margin` 3-key center-pause whip (`88/90%`) |
| **03 Typography** | `AEStudio.Typography.createMixedEditorialLockup(comp, opts)` | `XLOwAihsftE` | Filled Bold + `-90°` Vertical Connector + Hollow Stroke-Only line under 3D Text Null + pruned 3-pulse Opacity Flicker |
| **03 Typography** | `AEStudio.Typography.createWigglyGlitchReveal(comp, opts)` | `-R5cvp8NBsY` | Native `ADBE Text Character Offset` + `ADBE Text Wiggly Selector` kinetic reveal |
| **05 Spatial 3D** | `AEStudio.Spatial3D.create3DFloorStage(comp, opts)` | `fdGzWXM_UPY`, `dQhMNN2Ku0Q` | Tilted `-64°..-78°` GPU-safe `ADBE Grid` floor + ultra-wide `20–22mm` `f/0.3–0.4` DOF camera preset (`Blur Level 100–142%`) + 3D dashed Trim-Paths guide |
| **08 Finishing** | `AEStudio.Finishing.applySelectiveDepthPolish(layer, zDistancePx, opts)` | `XLOwAihsftE` | Airy `ADBE Drop Shadow` (`pctTo255(14)`, `135°`, `Dist 22–48`, `Soft 12`) + `ADBE Gaussian Blur 2` (`Repeat Edge Pixels ON`) proportional to Z distance |
| **09 Audio SFX** | `AEStudio.AudioSFX.syncTransitionBundle(comp, tCut, bundleOpts)` | `Z9OMtdIO3PY`, `XLOwAihsftE` | 3-layer transition stack: Riser (`-14f`), Shutter-Whoosh (peak @ Minimax bridge / `24%` Speed Graph apex), Landing Click/Sub-Hit (`+6f`) |
