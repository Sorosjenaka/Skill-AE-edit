# SonduckFilm — Deep Forensic AE 2026 Study Dossier (5 Tutorials)

- **Channel**: `SonduckFilm` (`https://www.youtube.com/@SonduckFilm/videos`)
- **Mode**: Local Video Study Only (ZERO After Effects MCP calls, ZERO `.jsx`/`SKILL.md` edits)
- **GPU CUDA Audit**: **0 occurrences of banned `ADBE Fractal Noise`** across all 5 tutorials (**100% CUDA-safe workflows**). Zero required 3rd-party plugins! Two heavy/optional items (`ADBE Add Grain` CPU bottleneck & optional `MotionDuck` snow/ink overlays) are mapped below to **100% GPU-safe native AE 2026 16-bit equivalents** (`ADBE Noise2`, `CC Ball Action`, `ADBE Roughen Edges`).

---

## Core SonduckFilm DNA Principles (Cross-Video Synthesis)

1. **Dual-Polarity `CC Radial Fast Blur` Mastery (`2xXl_vFoRcM`, `8oVLS0ZlKC4`, `qe8_xGizSF0`)**
   - **`Zoom = Brightest` (`2`)** at Amount **`90–96.4`**: Used on dark backgrounds to generate dramatic volumetric light cones, box beams, and rim-lit eclipse spill (placed on a mid-stack Adjustment Layer underneath foreground silhouettes OR directly on white stroke beams).
   - **`Zoom = Darkest` (`3`)** at Amount **`90–95`**: Used on bright/light-gray backgrounds to carve liquid horizon contrast slits (`8oVLS0ZlKC4`) and project ultra-smooth directional Neumorphic & Liquid Glass cast shadows from a black duplicate shape underneath (`qe8_xGizSF0`).
2. **Non-Pure-White Light-Mode Law (`qe8_xGizSF0`, `DJAR4m4l_PY`)**
   - **NEVER use `#FFFFFF`** as a light-mode studio background when running Glow or Apple 3D specular lighting — always use cool light-gray (**`#ECEEF1`** / **`#EBECEF`**). That allows **`ADBE Glo2` at `Glow Threshold = 100.0%` (`255/255` in AE 2026!)** to bloom ONLY the super-bright specular highlights and rim edges without overexposing the canvas.
3. **Zero-Fractal-Noise Floating 3D Dust (`2xXl_vFoRcM`, `Br_BS5I4E9Y`)**
   - White Solid + **`CC Ball Action`**: `Grid Spacing = 33`, `Ball Size = 4–8`, `Shading = -75.0`, `Scatter = 800–1000` (maxed), `Scatter Motion` expression = **`time * 20;`**. Replaces Trapcode Particular AND banned `ADBE Fractal Noise` with 100% GPU-safe floating dust/snow.
4. **Native Gooey Metaball Fusion (`8oVLS0ZlKC4`)**
   - Precomp animated stroked shapes + top Adjustment Layer with **`ADBE Gaussian Blur 2` (`Blurriness = 100.0` exact)** + **`ADBE Simple Choker`** (`Choke Matte ~35–50`) until blur snaps back into sharp organic liquid bridges.
5. **Living Light Expressions & Graph Editor Curves (`60 fps` ExtendScript Math)**
   - **Documentary Silky Fly-Through (`sonduck_silky_flythrough`)**: Key 1 Out `KeyframeEase(0, 68)`, Key 2 In `KeyframeEase(0, 78)` (`75–135f` dives paired with continuous Z-drift Parent Null so 1.0s story pauses never freeze).
   - **SaaS Blueprint / Card Snap-Settle (`sonduck_saas_snap_settle`)**: Key 1 Out `KeyframeEase(0, 35)`, Key 2 In `KeyframeEase(0, 88)` (`24–50f`).
   - **Organic Light & Spin Expressions**: Point Light Intensity `wiggle(2, 1);`, Glow Radius `wiggle(1.2, 35);`, Radial Fast Blur Amount `wiggle(1.5, 4);`, Projector Brightness `wiggle(6, 4);`, Apple Master Null Z-Rotation & Ball Action Scatter Motion `time * 20;`, Puppet Pin `loopOut("pingpong");`.

---

## Video-by-Video Forensic Breakdown

### 1. `2xXl_vFoRcM` — *Make Cinematic Motion Graphics With Light in After Effects* (9m05s, 25.5K views)
- **Primary Depts**: `07-backgrounds-textures-lighting`, `08-color-grade-finishing-vfx`, `03-typography-kinetic-text`
- **Verified Reference Frames**:
  - [sonduck_2xXl_vFoRcM_t00m09s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/sonduck_2xXl_vFoRcM_t00m09s.png) (`00:09.5` — 3D cardboard box volumetric upward light cone, `CC Ball Action` dust particles, floating zero-gravity pill UI badges)
  - [sonduck_2xXl_vFoRcM_t00m11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/03-typography-kinetic-text/references/sonduck_2xXl_vFoRcM_t00m11s.png) (`00:11.2` — "Explore The Future" tapered Trim-Paths glowing horizon crescent + editorial serif/sans typography)
- **All 5 Lighting Techniques + Verified AE 2026 Parameters**:
  1. **T1 — 3D Point Light Rim Eclipse (`MAIN-1`, Classic 3D)**:
     - Foreground dark circles: 3D ON, **Material Options -> `Accepts Lights = OFF`**.
     - `White Background` solid pushed back in Z & scaled up (`Accepts Lights = ON`).
     - **`Point Light 1` (Key Rim)**: Intensity **`>200%` (~250%)**, Falloff = `Smooth`, Radius **`536`**, Falloff Distance **`1840`**, Casts Shadows = `OFF`, positioned behind shapes & in front of backdrop at circle rim edge; Intensity: `wiggle(2, 1);`.
     - **`Point Light 2` (Ambient Fill)**: Intensity **`9%`**, Falloff = `Smooth`, wide Falloff Distance; Intensity: `wiggle(2, 1);`.
     - **Mid-Stack Adjustment Layer (UNDER shapes!)**: `CC Radial Fast Blur` (`Amount = 95.6–96.4`, `Zoom = Brightest [2]`, Center shifted toward light rim) + optional `ADBE CurvesCustom`.
     - **Top Adjustment Layer**: `ADBE Add Grain` (`Kodak Vision 500T 5279`, Final Output, Mono -> **Studio GPU-safe**: `ADBE Noise2` `3%` Mono) + Dual `ADBE Glo2` (tight + wide radius) + `ADBE CurvesCustom`.
  2. **T2 — Controlled Stroke Light Beam (`MAIN-2`)**:
     - White stroke-only line (`Width = 5px`) + `Trim Paths` + `CC Radial Fast Blur` (`Center = [960.0, -551.4]`, `Amount = 95.6`, `Zoom = Brightest`) + reversed shorter duplicate (`Overlay` blend + `ADBE Linear Wipe`).
  3. **T3 — Ultimate Stacked Volumetric Box Cone + `CC Ball Action` Particles (`MAIN-3`)**:
     - `Middle Beam`: short white stroke, Opacity `100%` (`wiggle`), **ZERO Gaussian Blur**, `CC Radial Fast Blur` (`Brightest`, `96.4`) duplicated multiple times for solid white core streak.
     - `Haze 1..4`: progressively wider `Trim Paths` beam duplicates with **stronger `ADBE Gaussian Blur 2` near center (`57.7+`)** and **lower Opacity outward (`24%`, `17%`, ...)** + `CC Radial Fast Blur` (`Center = [952.4, 1086.6]`, `Amount = 96.4`, `Zoom = Brightest`).
     - **`Particles` (GPU-Safe Zero-Fractal-Noise Dust)**: White Solid + `CC Ball Action` (`Grid Spacing = 33`, `Ball Size = 8.0` [4–8], `Shading = -75.0`, `Scatter = 800–1000`, `Scatter Motion = time * 20;`).
     - Floating UI pills under light/box: Position rise + `wiggle(0.8, 12);`.
  4. **T4 — Parented 3D Moving Point Light (`MAIN-4`)**: Parent Smooth-falloff 3D Point Light to glowing hero node; set nearby orbital labels/nodes to 3D `Accepts Lights = ON`.
  5. **T5 — Tapered Horizon Glow Arc (`MAIN-5` — "Explore The Future")**:
     - White stroke-only circle + `Trim Paths` top arc + **Stroke `Taper`: `Start Length = 100%`, `End Length = 100%`** + `ADBE Gaussian Blur 2` (`Blurriness = 9.4`, Repeat Edge ON) + `CC Radial Fast Blur` (`Center = [960.0, 663.4]`, `Amount = 70.0`, `Zoom = Brightest`) + Dual `ADBE Glo2` (Pass 1 `Threshold = 60.0% [153]`, `Radius = 91.0`, `Intensity = 1.0`, `Behind / Add` -> Studio `Screen`; Pass 2 wide `~240`) + Top Adjustment Layer **`ADBE Tritone`** (`Midtones = #D9381E` or curated Studio accent) + Glow + Mono Grain.
- **Pacing / Quantitative**: 30.0 cpm, avg shot `1.82s`, highlight bloom `0.21–0.43`, surge peaks `20.16x` on beam ignition, 3D perspective `14%–24%`.

---

### 2. `8oVLS0ZlKC4` — *5 Hyper-Cinematic Effects You Should Know in After Effects* (6m43s, 89.8K views, Native 60fps!)
- **Primary Depts**: `08-color-grade-finishing-vfx`, `07-backgrounds-textures-lighting`
- **Verified Reference Frames**:
  - [sonduck_8oVLS0ZlKC4_t00m05s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/sonduck_8oVLS0ZlKC4_t00m05s.png) (`00:05.2` — "Fueling growth with every click" interactive motion-splitting liquid ice-cyan/white light funnel)
  - [sonduck_8oVLS0ZlKC4_t00m10s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/08-color-grade-finishing-vfx/references/sonduck_8oVLS0ZlKC4_t00m10s.png) (`00:10.4` — "REGISTER" posterized noise + glow + fluted refraction circular halo)
- **All 5 Hyper-Cinematic Techniques (Exact UI Values)**:
  1. **T1 — Make Anything Cinematic (`MAIN-1`)**:
     - Light ice-blue/white BG (`#EFF6FF`) + 2 large dark navy (`#040B1A`) ellipses with bright ice-cyan (`#7CC4FF`) Stroke (creates chromatic fringe when blurred!).
     - On shapes: **`ADBE Gaussian Blur 2`**: `Blurriness = 103.6`, **`Blur Dimensions = Vertical [3]`** (or Horizontal), **`Repeat Edge Pixels = OFF`**.
     - `Adjustment Layer 11`: **Dual `ADBE Glo2`** (`Threshold = 100.0% [255/255]`, `Radius = 331.0` + `wiggle(1.2, 35);`, `Intensity = 0.4`, `Behind / Add` -> Studio `Screen`).
     - `Adjustment Layer 12`: **`CC Radial Fast Blur`** (`Amount = ~95`, **`Zoom = Darkest [3]`**, `wiggle(1.5, 4);`) + **`ADBE Noise2`** (mono grit).
  2. **T2 — Side Light Contrast Pockets**: Secondary lighter shapes along left/right borders with directional `Gaussian Blur` + `wiggle`.
  3. **T3 — Organic Liquid Metaball Morph (`MAIN-2`)**:
     - Inside `Morph` Precomp: animated stroked shapes + Adjustment Layer with **`ADBE Gaussian Blur 2` (`100.0` exact)** + **`ADBE Simple Choker`** (`Choke Matte ~35–50`), animating stroke opacity/width off on full fusion.
     - Outer Comp: light BG + subtle outer Gaussian Blur on precomp + identical T1 Dual Glow + Radial Fast Blur (`Darkest`) + Noise!
  4. **T4 — Interactive Motion Splitting (`MAIN-3` — "Fueling growth with every click")**: Pen-tool sweeping occluders (Shift curves + Alt/Option sharp cusp center break-handle) animated opening behind a moving white beacon dot, wrapped in T1 optical stack.
  5. **T5 — Make Bad Design Look Cinematic (`MAIN-4` — "REGISTER")**:
     - 2 concentric B&W linear gradient circles (inner rotated `180°` and scaled down) + **`ADBE Gaussian Blur 2` (`76.5`, H&V, Repeat Edge ON)** on dark obsidian BG (`#08090E`).
     - Top Adjustment Stack (`Adj 17` + `Adj 18`): cranked **`ADBE Noise2`** + high-radius **`ADBE Glo2`** + **`ADBE Posterize`** + low-amount **`CC Radial Fast Blur`** (+ optional ribbed glass displacement).
- **Pacing / Quantitative**: Native 60fps, 33.0 cpm, avg shot `1.67s`, 117.5 BPM, bloom `0.30–0.49`, surge peaks `2.9x–5.96x`.

---

### 3. `qe8_xGizSF0` — *5 Trendy SaaS Motion Graphics You Should Know in After Effects* (7m46s, 104.7K views)
- **Primary Depts**: `04-liquid-glass-ui-cards`, `06-data-charts-infographics`, `07-backgrounds-textures-lighting`
- **Verified Reference Frames**:
  - [sonduck_qe8_xGizSF0_t00m11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/sonduck_qe8_xGizSF0_t00m11s.png) (`00:11.8` — 3-Card Light-Mode Frosted Liquid Glass Bento UI Row: `75%` battery progress, `Time` clock, `TARGET DATE 2023–2030` bar chart)
  - [sonduck_qe8_xGizSF0_t00m08s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/06-data-charts-infographics/references/sonduck_qe8_xGizSF0_t00m08s.png) (`00:08.2` — "SaaS" Blueprint Repeater Grid + Neumorphic Cast Shadows + Multi-Color Track-Matted Stroke Reveal)
- **All 5 Trendy SaaS Techniques (Exact UI Values)**:
  1. **T1 — Neumorphic Volumetric Cast Shadow & White Rim Hack (`MAIN-1`)**:
     - Same-as-BG shape (`#ECEEF1`) + black duplicate underneath with **`CC Radial Fast Blur` (`Amount = 90–95`)** + offset Anchor Point to project crisp directional shadow.
     - Top layer Layer Styles: **`Bevel and Emboss`** (`Size = 1.0`, lowered Depth, Highlight Opacity `100%`, white rim opposite shadow) + **`Drop Shadow` HACK** (`Color = #FFFFFF`, `Blend Mode = Normal`, `Opacity = 75%`, `Use Global Light = Off`, angled toward light -> instant specular white glow!).
  2. **T2 — Blueprint Vector Repeater Grid**: Medium-gray stroke lines + **`Repeater`** + **`Trim Paths`** (`Trim Multiple Paths = Individually [2]` so copies draw sequentially) parented to a Master Null animating `Scale` & `Rotation`.
  3. **T3 — Multi-Color Track-Matted Stroke Reveal + Leading Block**: Per-letter colored text + wide overlapping pen-tool stroke **Alpha Track Matted** to text (`Trim Paths` 0->100% or 50%) + duplicated short-window `Trim Paths` leading block with T1 bevel & cast shadow.
  4. **T4 — Light-Mode Frosted Liquid Glass Card (`MAIN-2`, BG `#ECEEF1` — NEVER `#FFFFFF`!)**:
     - Shadow plate underneath: black duplicate + `CC Radial Fast Blur` (`90–95`) at lowered opacity.
     - Top Glass Rim Layer: **Advanced Blending `Fill Opacity = 0%`** + Layer Styles: **`Bevel and Emboss`** (`Inner Bevel`, `Smooth`, `Depth = 60.0%`, `Direction = Up`, `Size = 3.0`, `Soften = 0.0`, `Use Global Light = Off`) + **`Outer Glow` (White)** + **`Inner Glow` (White)**.
     - Frost Adjustment Layer (Alpha Track Matted to clean duplicate shape): **`ADBE Gaussian Blur 2`** + **`ADBE CurvesCustom`** (slight lift) + optional **`ADBE Compound Blur`** driven by a texture layer for tactile frosted glass!
  5. **T5 — 3D Floor Shadow Catcher (`MAIN-3`)**: 3D Floor duplicate solid set to **Material Options -> `Accepts Shadows = Only`** + 3D `Point Light` (`Casts Shadows = ON`, `Falloff = Smooth`, high Falloff Distance + high Shadow Diffusion).
- **Pacing / Quantitative**: 15.0 cpm, deliberate `3.4s–3.7s` UI showcase beats (77.1 BPM), light-mode bloom `0.79–0.86`, Bento surge `4.76x`.

---

### 4. `DJAR4m4l_PY` — *How Apple Makes Motion Graphics Look So Good (After Effects)* (7m51s, 25.1K views)
- **Primary Depts**: `03-typography-kinetic-text`, `04-liquid-glass-ui-cards`, `07-backgrounds-textures-lighting`, `08-color-grade-finishing-vfx`
- **Verified Reference Frames**:
  - [sonduck_DJAR4m4l_PY_t00m08s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/03-typography-kinetic-text/references/sonduck_DJAR4m4l_PY_t00m08s.png) (`00:08.9` — "REAL Modern Motion Design." Apple stepped 3D Terrazzo metallic slabs + mixed-weight editorial type)
  - [sonduck_DJAR4m4l_PY_t00m11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/sonduck_DJAR4m4l_PY_t00m11s.png) (`00:11.1` — "LOOP" Apple industrial perforated metallic fan + glossy dark beveled edges + wide-tracked eyebrows)
- **Exact AE 2026 Advanced 3D Apple Commercial Stack**:
  - **Renderer**: **`Advanced 3D`**, Renderer Options -> Shadows -> **`Fit to Scene`**.
  - **Loopable Radial/Helix 3D Array**: Precomposed 3D Cylinder disk (`X Rot = 90°`, thin `Height ~10`, Terrazzo material with `Displacement = 0%`, Light Gray BG, Dark Gray accent) + **3D Rim Stroke Workaround** (stroke-only circle `10–15px` Light Gray, 3D Extrusion Depth > disk, **`Bevel Style = Convex`**, high **`Specular Shininess`**). Enable **`Collapse Transformations`**, shift Anchor Point up, duplicate `19–100×`, proportionally distribute Z Orientation (`Ctrl+Alt+Drag`), set `Y Rot = 45°`, parent to 3D `Null 1` spinning via **`time * 20;`**.
  - **Apple Studio 3-Light Rig**:
    1. **`Environment Light 1`**: Driven by bright flat studio HDR/EXR (`Winter_PatchySnow.exr` `8192×4096` or `Studio_Softboxes_And_Lamp.hdr`), rotated to sculpt soft directional shadows.
    2. **`Spot Light 1`**: Behind object in Z edging out from center for back-wrap silhouette halo.
    3. **`Spot Light 2`**: Side + behind in Z, `Falloff = Smooth`, Radius constrained to graze ONLY outer edges.
  - **Why Light-Gray BG (`#EBECEF`)**: Top Adjustment Layer runs **`ADBE Glo2` (`Threshold = 100.0% [255/255]`, `Radius = 10–50`, `Intensity = 1.0`)** + **`ADBE Noise2` (`2%` Mono)** — blooms ONLY specular highlights cleanly into the light-gray studio void.
  - **Typography & Pacing**: Wide minimalist Apple eyebrows (`Montserrat`, tracking `+210` -> Studio `Segoe UI Variable` `+180..+210`), 42.0 cpm montage, 137.8 BPM, steady `24.5 deg/s` rotation roll, bright highlight bloom `0.56–0.66`.

---

### 5. `Br_BS5I4E9Y` — *Make Documentary Style Motion Graphic Stories in After Effects* (8m37s, 142.2K views)
- **Primary Depts**: `01-director-pacing-story`, `06-data-charts-infographics`, `03-typography-kinetic-text`
- **Verified Reference Frames**:
  - [sonduck_Br_BS5I4E9Y_t00m09s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/01-director-pacing-story/references/sonduck_Br_BS5I4E9Y_t00m09s.png) (`00:09.5` — "THE ROMANS" multi-plane 3D documentary diorama + occluded Gradient-Ramped title + 50mm Octagon DOF + Posterize 13)
  - [sonduck_Br_BS5I4E9Y_t00m16s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/03-typography-kinetic-text/references/sonduck_Br_BS5I4E9Y_t00m16s.png) (`00:16.8` — "THE PROPHETS" multi-plane 3D crowd parallax + blurred foreground silhouettes + shallow DOF)
- **Exact Documentary Multi-Scene Infinite Camera & Finishing Stack (Classic 3D)**:
  - **Vector Prep**: Adobe Illustrator `1920×1080` -> `Ungroup` -> `Release to Layers (Sequence)` -> drag out of parent layer -> import `.ai` as Composition.
  - **3D Z-Space Layout**: Foreground Master layers at **`Z = 0`** (animated subtly via **Puppet Pin + `loopOut("pingpong")`**); 3D Occluded Title at **`[960, 290, 427]`** with **`Auto-Orient -> Orient Towards Camera`** + vertical **`ADBE Ramp`** blending title into scene color; Far Background hills pushed to **`Z = 5000`** and scaled up proportionally + **`ADBE Tile` (Motion Tile, `Mirror Edges = ON`, expanded Output Width/Height)** to erase edge cutoffs!
  - **Infinite Scene Chaining (YouTube Most-Replayed Heatmap Peak `04:08–04:18`!)**:
    - Nest each 3D scene precomp (`Scene-1`, `Scene-2`) into `MAIN` with **3D ON + `Continuously Rasterize / Collapse Transformations = ON`**, pushing `Scene-2` forward in Z past camera start.
    - **Two-Node 50mm Camera**: `Zoom = 2666.7 px (39.6° H)`, **`Depth of Field = ON`**, **`Focus Distance = 2500.0 px`** (keyframed across dives), **`Aperture = 139.0 px`**, **`Blur Level = 144%`**, **`Iris Shape = Octagon`**.
    - Parent Camera to **`Null 1` (Continuous Z-Drift Null)** so the camera NEVER freezes even during the `1.0s` story pauses between scene dives (`F9` + smoothed Speed Graph `78/68`).
  - **Top Documentary Finishing Adjustment Layer**:
    1. `ADBE Add Grain` (`Kodak Vision 500T`, Final Output, Mono, lowered size) -> **Studio GPU-safe**: `ADBE Noise2` (`3.5%` Mono)
    2. **`ADBE Posterize`**: **`Level = 13`** (unifies all illustration planes into cohesive painterly bands!)
    3. **`ADBE Brightness & Contrast 2`**: `Brightness` expression **`wiggle(6, 4);`** (subtle archival projector flicker)
    4. **`CS Vignette`** (focuses eye onto centered documentary title)
- **Pacing / Quantitative**: 33.0 cpm, avg shot `1.67s`, 92.3 BPM, dramatic pull-outs `-7.8%/s` to `-65.3%/s`, surge peaks `4.16x–5.25x`, warm bloom `0.44–0.64`.

---

## Proposed New ES3 ExtendScript `.jsx` Functions (AE Studio SDK Standard)

All proposed functions enforce **16-bit**, **`AEStudio.applyStudioEase()`** (zero linear keyframes), **`AEStudio.safeColor()`**, **`AEStudio.pctTo255()`**, and **ZERO `ADBE Fractal Noise`**:

| Dept | Proposed Function | Source Video(s) | Core Technical Spec |
| :--- | :--- | :--- | :--- |
| **01** | `AEStudio.Director.chainInfinite3DScenes(masterComp, scenePrecomps, opts)` | `Br_BS5I4E9Y` | Nests 3D precomps (`collapseTransformation=true`), chains Z-offsets, builds 50mm Octagon-DOF Camera (`Aperture 139`, `Blur 144%`) parented to continuous Z-drift Null with `sonduck_silky_flythrough` (`78/68`) dives & story pauses. |
| **03** | `AEStudio.Typography.createTrackMattedStrokeReveal(comp, opts)` | `qe8_xGizSF0` | Alpha Track-Matted wide vector stroke (`Trim Paths`, `88/35`) revealing multi-accent typography + synchronized short leading block with directional cast shadow. |
| **03** | `AEStudio.Typography.apply3DSceneIntegratedTitle(textLayer, opts)` | `Br_BS5I4E9Y`, `2xXl_vFoRcM` | Places 3D title in midground Z (`427`), enables `AutoOrientType.CAMERA_OR_POINT_OF_INTEREST`, and applies subtle vertical `ADBE Ramp` bottom color blend. |
| **04** | `AEStudio.GlassUI.createLightModeFrostedCard(comp, opts)` | `qe8_xGizSF0` | Light-mode `#ECEEF1` frosted glass card: directional `CC Radial Fast Blur` cast shadow + Track-Matted `Gaussian Blur`/`Curves`/`Compound Blur` frost + Fill Opacity `0%` Bevel (`Depth 60%`, `Size 3`) & White Outer/Inner Glow rim. |
| **04** | `AEStudio.GlassUI.createNeumorphicCastShadowPlate(comp, opts)` | `qe8_xGizSF0` | Same-as-BG elevated UI plate + opposing white specular rim + black directional `CC Radial Fast Blur` (`90–95`) cast shadow. |
| **04** | `AEStudio.GlassUI.createAppleRadial3DArray(comp, unitPrecomp, count, opts)` | `DJAR4m4l_PY` | Instantiates `N` (`19+`) 3D Collapse-Transformations copies around shifted Anchor Point radius, distributes Z-Orientation evenly (`360°`/arc), sets `Y Rot = 45°`, parents to 3D Null spinning via `time * 20`. |
| **05** | `AEStudio.Spatial3D.addShadowCatcherFloor(comp, opts)` | `qe8_xGizSF0` | 3D floor solid with `Accepts Shadows = Only` + Smooth-falloff shadow-casting 3D Point Light for crisp clean floor shadows. |
| **05** | `AEStudio.Spatial3D.extendLayerWithMotionTile(layer, outW, outH)` | `Br_BS5I4E9Y` | Applies `ADBE Tile` (`Mirror Edges = 1`, expanded Output W/H) to eliminate hard edge cutoffs on wide 3D parallax planes. |
| **06** | `AEStudio.DataViz.createBlueprintRepeaterGrid(comp, opts)` | `qe8_xGizSF0` | Animated SaaS architectural blueprint grid via Shape `Repeater` + `Trim Paths` (`Individually [2]`) parented to eased Scale+Rotation roll-in Null (`88/35`). |
| **07** | `AEStudio.Backdrop.createPointLightRimEclipse(comp, opts)` | `2xXl_vFoRcM` | Classic 3D eclipse lighting rig: `Accepts Lights = OFF` dark silhouettes, pushed-back White Solid, Dual Smooth Point Lights (`250%` key + `9%` ambient, `wiggle(2,1)`), mid-stack `CC Radial Fast Blur` (`Brightest`, `96`). |
| **07** | `AEStudio.Backdrop.createTaperedHorizonGlowArc(comp, opts)` | `2xXl_vFoRcM` | White stroke circle + `Trim Paths` arc + `Taper 100%/100%` + `Gaussian Blur 9.4` + `CC Radial Fast Blur Brightest 70` + Dual `ADBE Glo2` (`Radius 91 / 240`) + `ADBE Tritone` curated midtone. |
| **07** | `AEStudio.Backdrop.createStackedVolumetricCone(comp, opts)` | `2xXl_vFoRcM` | Multi-layer volumetric light beam (unblurred core with stacked `CC Radial Fast Blur Brightest 96.4` + progressive `Gaussian Blur 58` / decreasing opacity Haze duplicates). |
| **07** | `AEStudio.Backdrop.createGPUAmbientParticles(comp, opts)` | `2xXl_vFoRcM`, `Br_BS5I4E9Y` | 100% CUDA-safe floating dust/snow via White Solid + `CC Ball Action` (`Grid 33`, `Ball 4–8`, `Scatter 900`, `Scatter Motion = time * 20;`). |
| **07** | `AEStudio.Backdrop.createLiquidContrastSlit(comp, opts)` | `8oVLS0ZlKC4` | Light-BG liquid contrast slit: dark stroked occluders + directional `Gaussian Blur` (`103.6`, Vertical, Repeat Edge OFF) + Dual `ADBE Glo2` (`Threshold 100% [255]`, `Radius 331` + `wiggle`) + `CC Radial Fast Blur` (`Darkest`, `95`). |
| **07** | `AEStudio.Backdrop.createAppleIBLStudioRig(comp, hdrLayer, opts)` | `DJAR4m4l_PY` | Advanced 3D Apple studio lighting on `#EBECEF`: `Environment Light` (bright flat IBL) + Back-Wrap & Side-Grazing Spotlights + `Glow Threshold 100%` + `ADBE Noise2 2% Mono`. |
| **08** | `AEStudio.Finishing.createOrganicMetaballMorphPrecomp(comp, shapes, opts)` | `8oVLS0ZlKC4` | Precomps animated shapes with top Adjustment Layer running `ADBE Gaussian Blur 2` (`100.0`) + `ADBE Simple Choker` (`~42`) for native liquid metaball fusion. |
| **08** | `AEStudio.Finishing.applyPosterizedGlowSculpt(comp, opts)` | `8oVLS0ZlKC4`, `Br_BS5I4E9Y` | Stylized tonal-band finishing Adjustment Layer: `ADBE Noise2` Mono + optional high-radius `ADBE Glo2` + `ADBE Posterize` (`Level 13` doc / `8–12` ring) + optional `Brightness & Contrast` `wiggle(6,4)` + `CS Vignette`. |
