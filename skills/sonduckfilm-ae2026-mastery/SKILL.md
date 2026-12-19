---
name: sonduckfilm-ae2026-mastery
description: >-
  Production-ready Adobe After Effects 2026 motion-design cookbook and ExtendScript helper library distilled from @SonduckFilm's top 2024-2026 masterclasses (150-video catalog + 8 full transcripts: 10 AE Skills 2026, Cinematic Motion Graphic Stories, Hyper Visuals & Physics, Hyper Cinematic MG, Best 3D MG 2026, Morph Logos & Objects, Animation-Style Stories, Secrets to High-End Motion Design). Covers GPU-CUDA-safe volumetric god rays, Grow Bounds + CC Radial Fast Blur long shadows, Satin + Inner Glow anime rim-lighting, seam-free pinned Wave Warp cloth/hair wind, 3D floor reflections, CC Particle World & CC Ball Action 3D fields, breathing Glow halation stacks, Auto-Trace logo morphs, and Advanced 3D ground-plane/shadow-catcher math. Activate whenever building or upgrading After Effects 2026 motion graphics, anime/character showcases, or Optimum/SaaS launch films.
---

# SonduckFilm After Effects 2026 Mastery — Legacy Reference (Consolidated into AE Studio 10-Department SDK)

> **ARCHITECTURAL ROUTING NOTICE**: Do NOT call the legacy `scripts/sonduckfilm_ae2026_helpers.jsx` directly (had obsolete `ADBE Noise` & 0..100 glow threshold bugs). All production AE 2026 builds MUST call the verified **10-Department Studio SDK** (`00-core-sdk-and-linter` through `09-audio-sync-sfx-design`, specifically `03-typography-kinetic-text`, `06-data-charts-infographics`, `07-backgrounds-textures-lighting`, and `08-color-grade-finishing-vfx`).

Synthesized directly from `@SonduckFilm`'s top After Effects masterclasses (`8ZA55fWl0dU`, `f3O1aWNTKNQ`, `WMwtXo29VQ8`, `dY1efLexexo`, `2bi5YcnOGkA`, `xvCTlEIvC8U`, `3i5ll5p5bus`, `C6eHFmtKS7U`), hardened for **Windows AE 2026 Mercury GPU CUDA** (**ZERO `ADBE Fractal Noise`**).

Use alongside `bart-vfx-ae2026-mastery` and `after-effects-optimum-mcp` for maximum agency-grade visual impact.

---

## 1. Signature Visual Impact & Lighting Stacks (100% GPU CUDA Safe)

### A. Volumetric Anime God Rays (`CC Radial Fast Blur + Curves`)
1. Place bright light-source shape or radial spotlight mask behind hero.
2. Apply **`ADBE Grow Bounds`** (prevents bounding-box clip) -> **`CC Radial Fast Blur`** (`Amount = 95`, `Zoom = Brightest`, `Center` anchored at light source).
3. Set layer Blending Mode to **`Soft Light`** (subtle anime cinema) or **`Screen`** (electric hype).
4. Add **`ADBE CurvesCustom`** (`Curves`) to sculpt ray punch and clean blacks.

### B. Cinematic Long Drop Shadows (`Grow Bounds + CC Radial Fast Blur`)
1. Duplicate hero/graphic below original -> apply **`ADBE Fill`** (`#000000` or deep world accent like `#002266` / `#550008`).
2. Apply in exact order:
   - **`ADBE Grow Bounds`** (`Pixels = 300+` so shadow never clips at layer bounds)
   - **`CC Radial Fast Blur`** (`Amount = 90–95`, drag `Center` opposite light direction)
   - **`ADBE Gaussian Blur 2`** (`Blurriness = 18–35`)
3. Set `Opacity = 35–65%` (or `Multiply`).

### C. Anime Rim-Light & Color Bounce (`Satin` + `Inner Glow`)
- Add **`Satin`** Layer Style tinted to scene key light (`Opacity 80–100%`, tuned `Distance/Size`) to wrap bounced ambient shadow into flat 2D shapes.
- Add **`Inner Glow`** Layer Style set to **`Blend Mode = Normal`**, `Opacity = 100%`, warm/accent color (e.g., electric cyan `#38D9FF`, amber `#FFE14D`, crimson `#FF2A3C`) for crisp anime cel edge-lighting.

### D. Breathing Cinematic Halation & Grit Finishing Stack (Multi-Adjustment Layer)
Never leave AE comps flat and sterile. Stack 2–3 **2D** Adjustment Layers at top of comp (zero `ADBE Fractal Noise`):
1. **Film Grit**: `ADBE Noise` (`Amount = 8%–12%`, `Use Color Noise = Off`).
2. **Dual Breathing Halation Glow**:
   - `ADBE Glo2` #1: `Threshold = 85–100%`, `Radius = 180–220`, `Intensity = 0.6–1.4`, optional `Radius` expression `wiggle(4, 60)`.
   - `ADBE Glo2` #2 (wide lens bloom): `Threshold = 90%`, `Radius = 450–500`, `Intensity = 0.35–0.65`.
3. **Optional Anime Posterize / Vignette**: `CC Vignette` (`Amount = 25–45`) + subtle `Brightness & Contrast` (`wiggle(6, 4)` during high-voltage beats).

### E. Hard-Edged Multi-Layer Cinematic Gradients (`Gaussian Blur` + `Set Matte`)
1. Bottom: crisp white matte shape defining silhouette.
2. Middle: 2–4 offset colorful shapes.
3. Top shape: fill = exact background color to carve soft interior rim.
4. Adjustment Layer above: **`Gaussian Blur`** (very high `Blurriness`) -> **`Set Matte`** (`Take Matte From Layer = Bottom White Shape`) -> restores razor-sharp hard silhouette edge with silky interior multi-tone gradient!

---

## 2. Dynamic Character & Object Motion (Anti-Static Lifelike Polish)

### A. Seam-Free Pinned Cloth / Hair / Scarf Wind (`Transform` + `Wave Warp` Trick)
Bring 2D anime cutouts alive (hair, coats, straps, scarves):
1. Pre-compose character at **exact image dimensions** (mandatory for edge pinning).
2. Mask wind-blown area with a straight seam edge (`Subtract` on static body layer, `Add` on moving cloth duplicate).
3. On moving cloth layer, stack in **EXACT order**:
   - **`ADBE Geometry2` (`Transform`)** FIRST: shift `Position` so straight seam touches right edge of precomp.
   - **`ADBE Wave Warp`** SECOND: `Pinning = Right Edge`, tune `Wave Height` (`8–22`) & `Wave Width` (`80–160`).
4. Offset native layer `Transform > Position` back by the exact opposite delta so seam locks seamlessly to body!

### B. Repeated Staggered Graphic Cascade (Hero Impact Echo)
1. Duplicate hero or UI precomp 2× below original.
2. Step down `Scale` (`-6%` per copy), nudge `Position` along motion vector, apply **`ADBE Fill`** tinted progressively darker/accented (e.g., `#38D9FF` -> `#0044E8` in Cobalt World; `#FFE14D` -> `#D97706` in Amber World; `#FF2A3C` -> `#0A0A0D` in Crimson World).
3. Offset start time by **`2–3 frames`** per copy so trailing chromatic silhouettes slam in behind the hero on beat hits!

### C. 3D Textured Floor Reflection (`Compound Blur + Linear Wipe`)
1. Pre-compose hero -> add reflection copy in main comp (`3D`, `Continuously Rasterize`).
2. Set `Z Rotation = 180°`, `Scale X = -100%` (un-mirrors flip), position below feet.
3. Apply **`ADBE Linear Wipe`** (`Wipe Angle = 0°` / upward, high `Feather`, `Transition Completion = 45–65%`) + subtle `Gaussian Blur` (`6–14`) and `Opacity = 25–40%`.

### D. 3D Atmospheric Particles & Energy Fields
- **`CC Particle World`** (`Textured QuadPolygon`, custom shard/ember/petal precomp as `Texture Layer`, `Animation = Jet Sideways`, `Gravity = -0.05` subtle upward float, large `Producer Radius X/Y/Z`) -> real 3D camera-aware floating embers, cyan data shards, golden dust, crimson sparks!
- **`CC Ball Action`** on a 2D solid (`Scatter` raised, small `Ball Size`) -> instant 3D camera fly-through particle starfield!

---

## 3. 3D Stage, Morphing & Kinetic Typography Tricks

### A. Advanced 3D Ground-Plane & 2-Layer Shadow Catcher Math
- Floor plane: `3D`, `X Rotation = 90°`, `Y Position = 1080` (for 1080p), `Roughness = 100%`, `Metallic = 0%`.
- Flat 2D floor decals/grids: `X Rotation = 90°`, `Y Position = 1079` (`CompH - 1px`, zero Z-fighting!), `Cast Shadows = Off`.
- **2-Layer Shadow Catcher**: Top floor duplicate `Accept Shadows = Only` over bottom floor `Accept Shadows = Off` -> rich directional shadows without tinting floor color.
- **Shadow Casting Box**: Keep tight around scene center for razor-sharp shadow maps without maxing Render Quality.

### B. 3D Extruded Animated Data Pathways (`Trim Paths`)
- Shape layer -> `3D` -> `X Rotation = 90°` -> Pen stroke path -> `Extrusion Depth` -> `Add > Trim Paths` -> animate `Start/End` for 3D glowing ribbons weaving around characters.

### C. Universal Official Logo / Shape Morph (`Auto-Trace Tolerance = 4`)
- Convert official logo (`optimum_official_mark_exact.png`) via `Layer > Auto-Trace (Tolerance = 4)` -> copy `Mask Path` keyframes into Shape Layer `Path` -> morph to destination Bezier path (`Convert to Bezier Path`).
- Always start from the graphic with **MORE paths**; shrink surplus paths into a corner to prevent stroke doubling.
- **Mandatory Polish**: `F9` Easy Ease -> pull **both Speed Graph handles tightly to center** (explosive snap morph) + enable **Motion Blur**.

### D. Mathematically Locked Infinite Highlighted Text List
- Stack text lines at exact `±ΔY` intervals -> parent to Null -> keyframe 1-frame step + hold -> `loopOut("offset")` on Null `Position` + synchronized `ADBE Fill` highlight when each line crosses center guides.

---

## 4. Reusable ExtendScript Helper Library
Import or inline helpers from `scripts/sonduckfilm_ae2026_helpers.jsx` inside any AE 2026 builder script.
