---
name: pixel-scan-prismatic-glass-fx
description: >-
  Holographic Pixel Scan & Prismatic Liquid-Glass Sweep Reveal VFX System reverse-engineered frame-by-frame
  via rea-video + moodreel from an After Effects 30fps Pixel Scan showcase/tutorial (`video_2026-12-07_12-22-38.mp4`).
  Encodes the exact 7-effect frontier pipeline (Turbulent Displace 200/80/10 + Mosaic 50x25 + Minimax Minimum
  11px Inverted-Alpha Strip + CC Glass Alpha Height -50 / Disp 200 / Metal 100 + Dual Opposing Horizontal
  Displacement Maps +100/-200 + Colorama Intensity-Wrap 223deg Rainbow Prism + 3-Stage Additive Glow), paired
  with 0.10s white-flash openers, 2.5D tilted perspective tracking pans, and dual-font white-sans + glowing
  yellow italic-serif titles. Adapted for 16:9 1920x1080 @ 30fps English production across WebGL2/GLSL
  (HyperFrames/Three.js CPU-Safe SwiftShader), Blender 5.3 GPU Compositor + Forma 3D props, Effekseer 1.80.8
  alpha accents, and SoundCraft/earshot beat-locked SFX. Use whenever adding holographic scan transitions,
  UI/character/logo materialization reveals, or cyber-prism wipe effects to motion graphics or meme videos.
---

# Pixel Scan Prismatic Glass VFX (`pixel-scan-prismatic-glass-fx`)

Reusable holographic **Pixel Scan & Prismatic Liquid-Glass Reveal** VFX system reverse-engineered via `rea-video` (`38` shots, `0.25s` + `0.10s` dense tiles, eye-reviewed `--by Antigravity`) and `moodreel` (`origin`, `sync`, `camera`, `dossier`, `measure`) from `video_2026-12-07_12-22-38.mp4` (`45.27s @ 30fps`, `95.108 BPM`, `49.0 cuts/min`).

> **Target Production Contract:** `16:9` (`1920×1080`) @ `30fps`, English (`EN`), **ZERO** Optimum assets/copy, **100% CPU-Safe Headless Windows** (or explicit Blender 5.3 AMD GPU for 3D passes), **ZERO** desktop GUI popups.

---

## 1. Signature Visual Grammar (What Makes It Pop)

1. **Frame-3 High-Key Flash Opener (`0.00 → 0.10 → 0.25s`):** Opens on pure obsidian black (`#000000`), detonates a 2–3 frame overexposed white chromatic-split flash (`#FFFFFF` + coral/cyan ghosting), then snaps directly into the dark tilted canvas already mid-sweep — zero static first second.
2. **Stair-Stepped Holographic Frontier Strip:** Rather than a soft linear wipe, the reveal mask runs through **`Turbulent Displace` (`Amount 200`, `Size 80`, `Complexity 10`) → `Mosaic` (`50×25`, soft alpha)**, then isolates a jagged **11px-wide leading-edge ribbon** via `Minimax (Minimum, Radius 11)` subtracted with an Inverted Alpha Track Matte.
3. **Prismatic Liquid-Glass Refraction & Dual-Stretch Smear:** The isolated 11px pixelated ribbon drives three stacked optical distortions simultaneously:
   - **`CC Glass`** (`Bump: Alpha`, `Softness 1.0`, `Height -50`, `Displacement 200`, `Roughness 0.025`, `Metal 100`) — glossy crystalline bevels on every mosaic cell.
   - **Dual Opposing `Displacement Map` (`+100px` Red then `-200px` Red, `Vertical 0`, `Expand Output`)** — smears luminous horizontal data streaks forward and backward across the scan edge.
   - **`Colorama`** (`Add Phase: Logo Scan Intensity`, `Wrap`, `Phase Shift +223°`, 6-stop RGBCMY rainbow wheel with soft left alpha fade) — automatically shifts the glowing frontier from **Electric Cyan (`#00F2FF`)** over dark pixels into **Hot Magenta (`#FF3EDB`) / Solar Gold (`#FF9F1C`)** over bright highlights.
4. **3-Stage Exponential HDR Additive Bloom (`Glow 1/2/3`):** Measured bloom ratio **`0.44–0.59`** (6–24px surround vs highlight) — requires true HDR (>1.0) multi-radius additive bloom (`Radius 50 → 160 → 420`, `Threshold 60%`, `Add`), never flat CSS drop-shadow.
5. **2.5D Tilted Tracking Camera & Dual-Font Editorial Typography:** The scanned plane sits tilted in 2.5D perspective with shallow DOF and tracks horizontally opposite the sweep (`-519px` to `-1139px` across `1.7–2.8s`), overlaid with **crisp white geometric sans-serif** (`Inter`/`Archivo`) paired with **glowing electric-yellow italic serif (`#FFEE22`)** on key punchline words.

---

## 2. Exact Locked Parameter Reference (Verified from Reference Frame Stills)

| Stage | Effect / Operator | Exact Reference Parameters | 16:9 `1920×1080` Scaling Note |
|---|---|---|---|
| **1. Base Wipe** | Animated White Solid/Shape Matte | 2 linear/eased `Position` keyframes sweeping `-977,540 → +960,540` across `1.5–2.2s` | Sweep `x: -960 → +2880` (`easeOutCubic` or constant tracking speed) |
| **2. Organic Edge** | `Turbulent Displace` | Type `Turbulent`, **Amount `200.0`**, **Size `80.0`**, Offset `960,540`, **Complexity `10.0`**, Evolution `0°`, Pin `Pin All`, AA `Low` | Keep `Amount 200`, `Size 80`, `Complexity 8–10` (3–4 FBM octaves in GLSL) |
| **3. Block Quantize** | `Mosaic` | **Horizontal Blocks `50`**, **Vertical Blocks `25`**, `Sharp Colors: OFF` | At 16:9 (`1920×1080`), use **`64×36`** (exact 16:9 square cells `30×30px`) or **`50×28`** for chunky retro look |
| **4. Frontier Isolate** | Duplicate Precomp + `Fill` `#FFFFFF` + `Minimax` + Inverted Alpha Matte | Top: `Fill #FFFFFF`; Bottom: Inverted Alpha Matte of Top + `Fill #FFFFFF` + `Minimax` (`Operation: Minimum`, **Radius `11`**, `Channel: Alpha and Color`, `Direction: H & V`) | In GLSL/Canvas: compute `frontier = clamp(mask(uv) - min_box_erode(mask, r=11px), 0, 1)` |
| **5. Glass Bevel** | `CC Glass` | Bump Map `ScanStrip` (`Alpha`), **Softness `1.0`**, **Height `-50.0`**, **Displacement `200.0`**, Amb `50`, Diff `50`, Spec `50`, **Roughness `0.025`**, **Metal `100.0`** | In GLSL: Sobel gradient normal of `frontier` -> Blinn-Phong metallic specular (`pow(N·H, 40)`) + UV refract |
| **6. Dual Stretch** | `Displacement Map 1` + `Displacement Map 2` | Pass 1: Horiz `Red` **`+100.0`**, Vert `0.0`; Pass 2: Horiz `Red` **`-200.0`**, Vert `0.0`; `Center Map`, `Expand Output: ON` | In GLSL: sample scene at `uv.x + 0.052*f` and `uv.x - 0.104*f` + chromatic R/G/B split `±0.006*f` |
| **7. Prism + Bloom** | `Colorama` + `Glow` ×3 | `Colorama`: `Input=Intensity`, `Add Phase=ScanStrip Intensity`, `Wrap`, **Phase Shift `+223.0°`**, 6-stop RGBCMY wheel (`Interpolate: ON`, `Reps 1.00`); `Glow 1`: `Thresh 60%`, `Radius 50`, `Intensity 1.0`, `Behind / Add` + `Glow 2/3` wide halos | In GLSL: `hue = fract(luma + frontier_luma + 223.0/360.0)` -> HSV-to-RGB masked by `frontier` -> 3-pass separable Gaussian additive bloom |

---

## 3. Multi-Engine Production Router (`16:9 1920×1080 @ 30fps EN`)

Pick the best local engine per shot (full code & node recipes in [`references/effects-and-motion-recipes.md`](references/effects-and-motion-recipes.md)):

1. **Primary Motion Graphics / Meme UI & Character Reveal — HyperFrames + Three.js WebGL2 GLSL Shader (CPU-Safe SwiftShader):**
   - Renders the complete 7-effect Pixel Scan pipeline deterministically from `t = frame / 30.0` in a single custom GLSL shader + 3-pass ping-pong bloom FBO!
   - Works on **any** source texture: original meme UI mockups, transparent character cutouts (with pose variety!), kinetic typography cards, or Blender/Forma 3D prop renders.
   - Always run with `$env:PRODUCER_BROWSER_GPU_MODE="software"` + full `PUPPETEER_EXECUTABLE_PATH` `chrome.exe`.
2. **3D Hero Props & Deep Perspective Scenes — Blender 5.3.0 GPU (`EEVEE` Vulkan / `Cycles` AMD HIP) + `wrong-nebula/forma`:**
   - Build clean watertight 3D props/logos in `forma.exe --strict --scene --out prop.blend`, animate a 3D world-space Z/X scanning volume (`Noise Texture` -> `Snap/Mosaic` -> `ColorRamp` 6-stop prism -> `Glass BSDF` + `Emission` shader mix), and render headless (`blender --background --gpu-backend vulkan` + `CREATE_NO_WINDOW`) with Glare Fog Glow compositor pass!
3. **High-Impact Spark / Energy Trail Layering — Effekseer `1.80.8` Headless Alpha VFX:**
   - Composite deterministic `1920×1080 @ 30fps` alpha WebM/PNG-sequence digital spark bursts or cyber slashes (`render_efk_headless.mjs`) right along the moving Pixel Scan frontier `x(t)` for extra meme punch!
4. **Beat-Locked Audio & Scan Foley — `earshot` + `SoundCraft CLI` + `FFmpeg -threads 4`:**
   - Synthesize metallic crystalline scan sweeps + sub-bass impact thumps + crisp UI clicks locked within `±1 frame` (`+8 ms` median) of visual punch peaks; master to `-14.0 LUFS`, `TP <= -1.0 dBTP`.

---

## 4. Reference Files (Load On-Demand)

- [`references/shot-map.md`](references/shot-map.md) — Complete 38-shot timeline, 4-act structural arc, and `0.10s` reveal frame chronology.
- [`references/style-dna.md`](references/style-dna.md) — Measured `moodreel` palette HEX, camera motion curves, bloom/fringe metrics, and dual-font hook typography rules.
- [`references/effects-and-motion-recipes.md`](references/effects-and-motion-recipes.md) — Copy-pasteable GLSL Pixel Scan fragment shader, Blender 5.3 GPU node graph, Effekseer 1.80.8 frontier accent recipe, and FFmpeg/EffectCraft compositing commands.
- [`references/audio-voice-map.md`](references/audio-voice-map.md) — Stem measurements, `95.108 BPM` rhythm map, 8 SFX timings, and `earshot` / `SoundCraft` recreation commands.
- [`references/qa-checklist.md`](references/qa-checklist.md) — Mandatory Zero-Defect Hard Gate checklist before delivery.
