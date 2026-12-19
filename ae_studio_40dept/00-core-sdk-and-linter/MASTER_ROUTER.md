# AE Studio 85-Department 2-Stage Hierarchical Router (`MASTER_ROUTER.md`)

**Engine Version:** `5.0.0-85dept` (`45` SDK `.jsx` modules `00–39` + `80–84`, `40` Markdown SOP/QA/VFX guides `40–79`)  
**Trained DNA:** `jayd3nfx`, `Bart_VFX`, `SonduckFilm`, `Bricks (@bricksdept)`, `STUDIO.X`, **Amin Ameri (`@aminamery`)**, **Prince Tutorials (`FSSn4qT_Rog`)** — **103 verified tutorials**  
**Host Target:** Adobe After Effects 2026 (`16 bpc` default; pertahankan project `32 bpc`; **30 fps master default**, **60 fps hanya opt-in `studio60`**). Timing artistik tetap pada layer/precomp, bukan master.

---

## 0. Tiga Mode Estetika Resmi (`AEStudio.setAestheticMode(...)`)

Pilih **1 mode** sebelum menjalankan `AEStudio.autoPolishAndFinish(comp)` / `AEStudio.QA.run(comp)`. Mode mengatur gaya, **bukan** preset fps output:

| Mode | Kapan Dipakai | Timing internal layer/precomp | Motion Blur & Finish | `ADBE Fractal Noise` |
| :--- | :--- | :--- | :--- | :--- |
| **`MODE_SLEEK_SAAS_GLASS`** *(default)* | SaaS, Apple/Linear glass UI, node circuits, dark obsidian launch film | Tanpa posterize gaya tactile/grunge | `motionBlur = true`, Layer #1 Glow + 3% grain + vignette | **DILARANG** (CUDA safe!) |
| **`MODE_TACTILE_VECTOR_CRAFT`** | Vector character rigs, halftone/hatching comic text, one-line ink boil, paper collage | Boil opsional `12 fps` dipertahankan | `motionBlur = false` (crisp ink!), custom paper finish | **DILARANG** (pakai `CC Ball Action`/`ADBE Grid`) |
| **`MODE_ANALOG_GRUNGE_FILM`** | Distressed xerox/film titles, brushed ink, dust/grain/flicker/gate jitter | **`8–12 fps` `Posterize Time` dipertahankan** | `motionBlur = false`, analog grain 12% + sharpen 20 + vignette | **Diizinkan HANYA di isolated precomp `createProceduralGrungeMapComp()`** (fallback: `gpu_safe_vector`) |

---

## 1. Stage 1 — Pilih CLUSTER Besar (`1–8`) Terlebih Dahulu!

Saat menerima video referensi atau brief, **JANGAN langsung menyapu 85 folder**. Pilih **Cluster 1–8** dulu, lalu lompat ke tabel **Stage 2**:

| Cluster | Nama Cluster | Cakupan SDK (`.jsx`) | Cakupan SOP/QA (`.md`) | Pemicu Utama |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Core & Pacing** | `00`, `01` | `47–54`, `63`, `65–68` | Inisialisasi SDK, pacing asimetris, QA, warna SDR, relink aset, handoff |
| **2** | **3D Camera & Transitions** | `02`, `10`, `11`, `12`, `13`, `14` | `41`, `55–58`, `61–62`, `73` | 3-tier camera rig, orbit gimbal-free, Z-portal, whip/morph cut, tracking live-action |
| **3** | **Typography & 3D/Grunge Titles** | `03`, `15–18`, `33`, **`83`**, **`84`** | `43–46`, `64` | Text Animator, editorial serif, extruded 3D title/morph, captions, distressed grunge title |
| **4** | **Logo & 2D-to-3D/Fake-3D Rigging** | `19–23`, **`80`**, **`82`** | `40` | Trim-Paths reveal, 2D→3D logo, Fake-3D 360° spin rig, value-graph walk/bounce logo |
| **5** | **SaaS Glass UI & Mockups** | `04–06`, `24–25`, `31–32`, `35` | `70`, `74–76` | Liquid Glass UI, bento, browser/iPhone mockup, Vox map, node circuit, data charts |
| **6** | **Handcrafted Vector, Halftone & Shaders** | `34`, `37`, **`80`**, **`81`**, **`82`**, **`83`** | `42` | Bezier shape/merge, ±45° halftone & hatching shader, ink boil, physics expressions |
| **7** | **Atmospheric/Optical VFX & Grade** | `07`, `08`, `26–28`, `36`, **`84`** | `59–60`, `71–72`, `77–78` | BG, 16-bit multi-glow, god-rays, particles, optics warp, glitch/CRT, analog dust/grain |
| **8** | **Audio/SFX & Format Cloning** | `09`, `29`, `30`, `38`, `39` | `69`, `79` | Beat sync, 3-band SFX stack, 9:16 safe-zone, cold hooks, autopsy cloner, J/L-cut |

---

## 2. Stage 2 — Routing Sub-Folder Spesifik (`00` s/d `84`)

### Cluster 1 — Core & Pacing
- **`00-core-sdk-and-linter`** (`AEStudio` + `AEStudio.QA`): SDK `v5.0`, `design_tokens.json`, 3 Aesthetic Modes, `auto_polish_qa.jsx` (default `30 fps`, pertahankan opt-in `studio60` dan timing artistik `8–12 fps` yang terisolasi).
- **`01-director-pacing-story`** (`AEStudio.Director`): Beat sheet asimetris, validate plan, 15fps doc slices.
- **SOP/QA (`47–54`, `63`, `65–68`)**: `47` mascot identity lock, `48` raster scale budget, `49` alpha interpret, `50` PSD/AI relink, `51` source profile, `52` linear-light A/B, `53` SDR proof, `54` Collect Files, `63` client revision closure, `65` handle/timecode conform, `66` proxy workflow, `67` image-sequence recovery, `68` GPU/encoder proof.

### Cluster 2 — 3D Camera & Transitions
- **`02-camera-rig-transitions`** (`AEStudio.Camera`): 3-Tier Camera Rig & `Null_Continuous_Drift`.
- **`10-3d-rotation-orbit-gimbal`** (`AEStudio.Orbit3D`): Nested Yaw→Pitch→Roll gimbal-free rig, 3D flips, carousels.
- **`11-camera-flythrough-portals`** (`AEStudio.CameraPortals`): Z-Portal fly-through, Dolly-Zoom, DOF rack focus.
- **`12-transitions-whip-zoom-spin`** (`AEStudio.TransitionsWhip`): Edge-safe `ADBE Tile 260` whip/zoom/spin cuts.
- **`13-transitions-morph-mask-luma`** (`AEStudio.TransitionsMatte`): Shape expand, luma wipe, match-cut bridge.
- **`14-velocity-speedramp-timeremap`** (`AEStudio.VelocityRamp`): Speed-ramps, reverse bounce, Echo trails.
- **SOP/Live-Action (`41`, `55–58`, `61–62`, `73`)**: `41` eyeline relay, `55` point track, `56` stabilize, `57` Mocha planar corner pin, `58` Roto Brush occluder, `61` rolling shutter repair, `62` 3D camera solve, `73` hidden cut occluder.

### Cluster 3 — Typography & 3D/Grunge Titles
- **`03-typography-kinetic-text`** (`AEStudio.Typography`): Per-word/char animator, Bricks Styles 2–4, Prismatic Outline, + **Amin Ameri Smart-Merge** (`createSquareMaskTextReveal`, `createLineRampTextReveal`, `createWigglyHangingLetters`, `createExpressionSelectorWave`, `createCrispTextOnPath`).
- **`15-font-styling-editorial-pairing`** (`AEStudio.FontStyling`): Sans + Serif Italic pairing, metallic gradient fill.
- **`16-3d-extruded-text-titles`** (`AEStudio.Text3D`): Precomp-isolated `ADBE Advanced 3d` extruded titles.
- **`17-text-liquid-blur-stretch`** (`AEStudio.TextLiquid`): Liquid choker morph, wide tracking pull-in, elastic stretch.
- **`18-text-mask-matte-callout`** (`AEStudio.TextMatteCallout`): Invisible floor matte, HUD leader callouts.
- **`33-dynamic-spoken-captions`** (`AEStudio.DynamicCaptions`): Reels/Shorts audio-synced captions (NOT burned onto 16:9 docs!).
- **`83-handdrawn-line-boil-text-morph`** *(NEW)* (`AEStudio.LineBoilMorph`): Fake-3D letter flip-morph (`Extrusion 120`, X-Rot `0→360→720` vel `35`, 1f `Source Text` swap, `Extrusion=0` shine matte + 4-pt rounded Polystar gleam).
- **`84-analog-grunge-film-titles`** *(NEW)* (`AEStudio.AnalogGrunge`): Full distressed analog title stack (`createProceduralGrungeMapComp()`, 258px roughened brush stroke, Typewriter + Wiggly jitter, Luma Matte + `ADBE Displacement Map`, `Posterize Time 8–12fps`, gate jitter, exposure flicker, dust/grain/vignette/lens blur pop).
- **SOP/QA (`43–46`, `64`)**: `43` Essential Properties lockup variants, `44` word-beat rhythm, `45` font license/glyph audit, `46` small-screen encode QA, `64` SRT sidecar QA.

### Cluster 4 — Logo & 2D-to-3D/Fake-3D Rigging
- **`19-logo-stroke-draw-reveal`** (`AEStudio.LogoStroke`): 3-stage Trim Paths draw→fill→sweep, Echo comet ribbon, + **Smart-Merge** `staggerLogoLayersOffset()`.
- **`20-logo-2d-to-3d-extrusion`** (`AEStudio.Logo3D`): Vector `Advanced 3D` & PNG raster 2.5D Z-Stack.
- **`21-logo-morph-glow-energy`** (`AEStudio.LogoEnergy`): Shape morph, native Saber contour, Apple minimal outro.
- **`22-2d-to-3d-ui-perspective`** (`AEStudio.UIPerspective3D`): 3D Floating UI Decks with detached Z-pop.
- **`23-2d-to-3d-parallax-faux3d`** (`AEStudio.ParallaxFaux3D`): Scale-compensated parallax, `CC Cylinder`/`CC Sphere`.
- **`80-fake3d-shape-spin-rig`** *(NEW)* (`AEStudio.Fake3DRig`): Fake-3D 360° cylinder/can spin (`ADBE Tile` + `ALPHA` Track Matte + `Fast Box Blur 15` wrap + `R/L` corner pivot nulls + Master Slider `Spinning` + dashed ring offset sync + dynamic contact shadow + `CC Bend It 0.1` anti-bug!).
- **`82-value-graph-logo-character`** *(NEW)* (`AEStudio.LogoCharacter`): Cycle markers (`Step 1/Middle/Step 2/Middle/Loop`), `80/20` bounce graph, `offsetLayerTiming()` 1f cascade, volume-preserving squash & stretch `[s, 200-s]` + `CC Bend It`, Bezier walking-leg rig!
- **SOP (`40`)**: `40-logo-motion-signature` (concept & official geometry protection).

### Cluster 5 — SaaS Glass UI & Mockups
- **`04-liquid-glass-ui-cards`** (`AEStudio.GlassUI`): Frosted obsidian/light glass cards & borders.
- **`05-3d-spatial-compositing`** (`AEStudio.Spatial3D`): Ground grids, depth shadows, spatial card stacks.
- **`06-data-charts-infographics`** (`AEStudio.DataViz`): Animated counters, spline charts, progress bars.
- **`24-ui-hud-bento-interactions`** (`AEStudio.UIInteractions`): Bento grids, glowing toggles, search/cursor clicks.
- **`25-documentary-collage-map-vfx`** (`AEStudio.DocCollageMap`): Vox 3D GPS maps, multiply highlighters, archival collage.
- **`31-3d-device-browser-mockups`** (`AEStudio.DeviceMockups`): Dark browser & titanium iPhone bezel mockups.
- **`32-talking-head-framing-splitscreen`** (`AEStudio.TalkingHead`): PiP, split-screen, rim backlight framing.
- **`35-glowing-node-circuit-flows`** (`AEStudio.NodeCircuits`): AI/SaaS hub-and-satellite Bezier energy wires.
- **SOP/Live-Action (`70`, `74–76`)**: `70` live screen occlusion, `74` window reflection, `75` lens response match, `76` prop-to-surface contact.

### Cluster 6 — Handcrafted Vector, Halftone & Shaders
- **`34-ae-expressions-physics-engine`** (`AEStudio.Expressions`): Inertial bounce, elastic spring, `valueAtTime`, counters, hover drift, + **Smart-Merge** (`offsetLayerTiming`, `injectVolumePreservingSquashStretch`, `injectPosterizedBoilExpr`, `injectPosterizedRandomExpr`, `injectDashOffsetSyncExpr`, `injectSliderSpinRig`, `injectGateJitterWiggle`).
- **`37-liquid-wave-turbulent-morphs`** (`AEStudio.LiquidWaves`): Silk ribbons, turbulent transitions, aurora mesh.
- **`80-fake3d-shape-spin-rig`** *(NEW)*: `createBezierShape()`, `addBooleanShapeOps()` (`Merge/Offset/Round Corners`), modular cylinder body with Wave stroke taper.
- **`81-halftone-hatching-shaders`** *(NEW)* (`AEStudio.HalftoneShader`): 100% no-plugin ±45° `CC Ball Action` Halftone Stack (+ 4K scaler!), ±45° `ADBE Grid` Cross-Hatching (`Color Burn 25%`), Face/Side `Color Key` separation.
- **`82-value-graph-logo-character`** *(NEW)*: Tactile characterful logo motion & walking Bezier cycle.
- **`83-handdrawn-line-boil-text-morph`** *(NEW)*: Continuous one-line `Trim Paths` (`Velocity 10` mid) + camera follow, offset speed lines, staggered paint blobs, `Roughen Edges + Simple Choker` ink boil, `Motion Tile` paper overlay.
- **SOP (`42`)**: `42-matte-and-finish-proof` (halo/hole/grain encode proof).

### Cluster 7 — Atmospheric/Optical VFX & Grade
- **`07-backgrounds-textures-lighting`** (`AEStudio.Backdrop`): GPU-safe dot-matrix, ambient dust, radial studio BGs.
- **`08-color-grade-finishing-vfx`** (`AEStudio.Finishing`): Layer #1 16-bit Multi-Glow, 3% grain, vignette, metaball morph.
- **`26-vfx-lighting-godrays-flares`** (`AEStudio.LightingVFX`): Volumetric god-rays & subtle optical flares.
- **`27-vfx-particles-atmosphere`** (`AEStudio.Particles3D`): Native `CC Particle World` embers/dust/bokeh.
- **`28-vfx-optics-chromatic-distortion`** (`AEStudio.OpticsDistort`): Optics warp, CA, damped sine impact shake.
- **`36-cyber-glitch-hud-displacement`** (`AEStudio.CyberGlitch`): Vector displacement burst, CRT scanlines, Mosaic reveal, HUD reticle, + **Smart-Merge** `addAnalogGrungeDisplacement()` bridge to Dept `84`.
- **`84-analog-grunge-film-titles`** *(NEW)*: Analog film dust/grain/flicker/vignette/gate-jitter finishing stack.
- **SOP/Live-Action (`59–60`, `71–72`, `77–78`)**: `59` Keylight chroma cleanup, `60` clean plate removal, `71` practical light spill, `72` day-for-night, `77` shot-to-shot color continuity, `78` edge halation.

### Cluster 8 — Audio/SFX & Format Cloning
- **`09-audio-sync-sfx-design`** (`AEStudio.AudioSFX`): Audio markers & beat alignment.
- **`29-sfx-layering-acoustic-transitions`** (`AEStudio.AudioStack`): 3-band SFX stacking, micro-ticks, low-pass underwater.
- **`30-vertical-shorts-reels-9x16`** (`AEStudio.Vertical9x16`): `1080×1920` safe-zone enforcement (ban bottom 22% / right 14%).
- **`38-viral-hooks-cta-endscreens`** (`AEStudio.ViralHooks`): Cold pattern-interrupt hooks & CTA endscreens.
- **`39-style-autopsy-cloner-engine`** (`AEStudio.AutopsyCloner`): Deterministic `style_fingerprint.json` extraction & comp scaffolding.
- **SOP/QA (`69`, `79`)**: `69` audio stem delivery QA, `79` J-cut / L-cut dialogue bridge.

---

> Ikuti [SOP brief → bukti → modul → QA](../../AGENTS.md#sop-produksi) dan [contoh bukti tutorial publik](../../docs/ae-studio/reference-evidence.md).

> Arsip router lama tetap utuh di [MASTER_ROUTER_40.md](MASTER_ROUTER_40.md). Manifest batas tugas `40–79` ada di [docs/ae-studio/audit-40-79.md](../../docs/ae-studio/audit-40-79.md).
