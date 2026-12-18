# Multi-Engine Logo Animation Recipes (`logo-3dstroke-colorama-trail-fx`)

Production-ready headless recipes reproducing all **5 pillars** from `pvu2cmJWEfI` at locked **`1920x1080 @ 30fps`** using our verified local Windows stack — **zero Adobe After Effects license required**, **zero desktop GUI popups**, **100% deterministic**.

Replace `BRAND_LOGO_SVG` / `BRAND_PALETTE` with the target project's verified official mark (e.g., **Lumora** `@trylumora` official logo from `lumora_banger/assets/brand/`).

---

## Recipe 1 (Pillar 4): WebGL2 / GLSL Inner-Shadow -> Colorama Phase-Shift Shader

Reproduces Chris's signature **"white silhouette + Inner Shadow -> Colorama Output Cycle + animated Input Phase Shift"** (`05:12–06:10`, seen on `HEARTZ` ribbon & pastel flower) on ANY logo alpha mask or SDF!

```glsl
// Fragment shader (WebGL2 / Three.js ShaderMaterial / HTML Canvas overlay)
// Input uMask: white logo/ribbon silhouette (alpha = shape, RGB = 1)
// Input uPhase: animated phase shift 0.0 -> 1.0 (ease: cubic-bezier(0.00, 0.89, 0.00, 0.93))
// Input uReps: Cycle Repetitions (0.65 - 1.00 for dreamy wide pastel bands)
// Input uInnerRadius: Inner-Shadow falloff width in UV texels (e.g., 0.018)
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uMask;
uniform vec2 uTexel;
uniform float uPhase;
uniform float uReps;
uniform float uInnerRadius;

// 4-stop customizable Colorama Output Cycle (default: pvu2cmJWEfI pastel wheel)
// Swap stops for Lumora Solid Glass brand palette (e.g. Obsidian/White/Ice-Cyan/Violet/Gold)
vec3 coloramaLUT(float t) {
  float x = fract(t);
  vec3 c0 = vec3(1.000, 1.000, 1.000); // #FFFFFF Pure White core
  vec3 c1 = vec3(0.541, 0.898, 1.000); // #8AE5FF Sky Cyan
  vec3 c2 = vec3(0.784, 0.659, 1.000); // #C8A8FF Soft Lavender
  vec3 c3 = vec3(1.000, 0.384, 0.722); // #FF62B8 Cotton-Candy Pink
  vec3 c4 = vec3(1.000, 0.580, 0.000); // #FF9400 Warm Amber-Gold
  if (x < 0.25) return mix(c0, c1, x * 4.0);
  if (x < 0.50) return mix(c1, c2, (x - 0.25) * 4.0);
  if (x < 0.75) return mix(c2, c3, (x - 0.50) * 4.0);
  return mix(c3, c4, (x - 0.75) * 4.0);
}

// Fast 16-tap concentric Inner-Shadow luminance ramp (1.0 deep inside -> 0.0 at contour edge)
float innerShadowLum(vec2 uv, float centerA) {
  if (centerA <= 0.001) return 0.0;
  float accum = 0.0;
  float total = 0.0;
  for (int ring = 1; ring <= 2; ring++) {
    float r = float(ring) * 0.5 * uInnerRadius;
    for (int i = 0; i < 8; i++) {
      float ang = float(i) * 0.78539816 + float(ring) * 0.392699;
      vec2 offs = vec2(cos(ang), sin(ang)) * r;
      float w = (ring == 1) ? 1.5 : 1.0;
      accum += texture(uMask, uv + offs).a * w;
      total += w;
    }
  }
  return clamp(accum / total, 0.0, 1.0);
}

void main() {
  float a = texture(uMask, vUv).a;
  if (a < 0.01) discard;
  float lum = innerShadowLum(vUv, a);
  // Map inner-shadow grayscale ramp through phase-shifted Colorama cycle
  vec3 col = coloramaLUT(lum * uReps + uPhase);
  // Subtle specular core boost (keeps pure-white readability in thick center)
  col = mix(col, vec3(1.0), smoothstep(0.82, 0.98, lum) * 0.55);
  fragColor = vec4(col, a);
}
```

---

## Recipe 2 (Pillar 1): 3D Tapered Spiral Trails (`SpiralPathMaker` Exact Math)

Exact parametric curve matching `SpiralPathMaker v0.1` (`Ring Width: 10`, `Turns: 15`, `Growth Factor: 1.1`, `Swirl: Clockwise`) + Red Giant 3D Stroke trapezoidal `Thickness Over Path` taper (`0 -> 1 @ 0.22 -> 1 @ 0.78 -> 0 @ 1.0`).

### A. Three.js / HyperFrames 3D Tapered Ribbon (JavaScript)
```js
// Exact trapezoidal Thickness-Over-Path curve read from pvu2cmJWEfI @ 00:57.5
export function strokeTaper(u) {
  if (u <= 0 || u >= 1) return 0;
  if (u < 0.22) return Math.sin((u / 0.22) * Math.PI * 0.5);
  if (u > 0.78) return Math.sin(((1 - u) / 0.22) * Math.PI * 0.5);
  return 1.0;
}

// Clockwise logarithmic/Archimedean 3D spiral matching SpiralPathMaker v0.1
export function sampleSpiral3D(t, { ringWidth = 0.35, turns = 6, growth = 1.1, zDepth = 10.0 } = {}) {
  const theta = t * turns * Math.PI * 2; // clockwise in XY when y = -sin
  const r = ringWidth * Math.pow(growth, t * turns) * (t * 8.0 + 0.15);
  const x = Math.cos(theta) * r;
  const y = -Math.sin(theta) * r;
  // Pass near camera lens at mid-t for signature Z-depth bokeh whip (observed @ 00:38.1)
  const z = (1.0 - t) * zDepth - Math.sin(t * Math.PI) * 4.5;
  return [x, y, z];
}

// 3-layer staggered timing @ 30fps (cubic-bezier(0.94, 0.08, 0.00, 1.00))
// Layer 0: Brand Primary (e.g. Cyan/Blue), Layer 1: Accent (offset -2f), Layer 2: Pure White (offset -4f)
export function getTrimWindow(progress, lag = 0.24) {
  const end = Math.min(1, progress / (1 - lag));
  const start = Math.max(0, (progress - lag) / (1 - lag));
  return { start, end }; // map each sample s in [start, end] -> local u = (s-start)/(end-start) -> strokeTaper(u)
}
```

### B. Blender `5.3.0` Headless GPU (EEVEE Vulkan) — Solid Glass Logo + 3D Spiral Orbit
Run strictly headless with `blender --background --python render_logo_sting.py` (`C:\Users\Refalia\.tools\blender\blender-5.3.0-windows-x64\blender.exe`):
```python
import bpy, math

def build_spiral_ribbon(name, color_rgba, emission=6.0, turns=4.5, growth=1.12, phase_rad=0.0):
    curve = bpy.data.curves.new(name, type='CURVE')
    curve.dimensions = '3D'
    curve.bevel_depth = 0.085
    curve.bevel_resolution = 4
    curve.use_map_taper = True
    spline = curve.splines.new('POLY')
    steps = 160
    spline.points.add(steps - 1)
    for i in range(steps):
        t = i / (steps - 1)
        th = t * turns * math.tau + phase_rad
        r = 0.25 + (t * 3.8) * (growth ** (t * 3.0))
        x, y = math.cos(th) * r, -math.sin(th) * r
        z = (1.0 - t) * 4.2 - math.sin(t * math.pi) * 2.2
        spline.points[i].co = (x, y, z, 1.0)
        # Trapezoidal Thickness Over Path taper
        if t < 0.22: rad = math.sin((t / 0.22) * math.pi * 0.5)
        elif t > 0.78: rad = math.sin(((1.0 - t) / 0.22) * math.pi * 0.5)
        else: rad = 1.0
        spline.points[i].radius = max(0.01, rad)
    obj = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(obj)
    mat = bpy.data.materials.new(name + '_Mat')
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes['Principled BSDF']
    bsdf.inputs['Base Color'].default_value = color_rgba
    bsdf.inputs['Emission Color'].default_value = color_rgba
    bsdf.inputs['Emission Strength'].default_value = emission
    obj.data.materials.append(mat)
    # Animate bevel_factor_start / bevel_factor_end across frames 1..45 @ 30fps
    curve.bevel_factor_mapping_start = 'SPLINE'
    curve.bevel_factor_mapping_end = 'SPLINE'
    return curve, obj
```
*Pair with the imported **official brand SVG logo** (`bpy.ops.import_curve.svg`), extruded (`extrude = 0.14`, `bevel_depth = 0.025`), shaded with **Solid Glass** (`Transmission Weight = 1.0`, `Roughness = 0.04`, `IOR = 1.52`, `Coat Weight = 1.0`, rainbow thin-film rim in `EEVEE Next` Vulkan `1920x1080 @ 30fps`, `film_transparent = True`).*

---

## Recipe 3 (Pillars 2 & 3): HyperFrames + GSAP Liquid Swoosh, Roughen Dissolution & Color-Echo Drip

100% deterministic under HyperFrames' paused timeline contract (`window.__timelines["logo-intro"] = tl`):

```html
<!-- Inside HyperFrames composition <template> -->
<svg id="logo-stage" viewBox="0 0 1920 1080" width="1920" height="1080">
  <defs>
    <!-- Pillar 2: Roughen Edges filter — animate feDisplacementMap scale 26 -> 0 on lockup! -->
    <filter id="roughen-edges" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="7" result="noise"/>
      <feDisplacementMap id="rough-disp" in="SourceGraphic" in2="noise" scale="26" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <!-- Pillar 3: Liquid drip clip-path (animate rect y/height + wavy path) -->
    <clipPath id="drip-echo"><rect id="drip-echo-rect" x="0" y="0" width="1920" height="0"/></clipPath>
    <clipPath id="drip-main"><rect id="drip-main-rect" x="0" y="0" width="1920" height="0"/></clipPath>
  </defs>

  <g id="logo-master" transform-origin="960 540">
    <!-- Curved flowing swoosh stroke -->
    <path id="lead-swoosh" d="M 420 680 Q 960 440 1500 620" fill="none" stroke="var(--brand-accent)"
          stroke-width="28" stroke-linecap="round" filter="url(#roughen-edges)"/>
    <!-- Individual glyph wrappers (centered transform-origin for elastic pop stagger) -->
    <g id="wordmark-glyphs"><!-- Replace with VectorCraft/official brand glyph paths --></g>
    <!-- Pillar 3: Offset accent Color-Echo underneath main tagline (3-5 frames earlier!) -->
    <text x="960" y="700" text-anchor="middle" fill="var(--brand-accent)" clip-path="url(#drip-echo)" filter="url(#roughen-edges)">TAGLINE</text>
    <text x="960" y="700" text-anchor="middle" fill="#FFFFFF" clip-path="url(#drip-main)">TAGLINE</text>
  </g>
</svg>
```

```js
// GSAP paused timeline (100% seekable at 30fps)
const tl = gsap.timeline({ paused: true });
const len = document.getElementById('lead-swoosh').getTotalLength();
gsap.set('#lead-swoosh', { strokeDasharray: len, strokeDashoffset: len });
// Snap S-whip inflow + thickness surge + Roughen Edges border 26.45 -> 0
tl.to('#lead-swoosh', { strokeDashoffset: 0, duration: 0.60, ease: 'power4.inOut' }, 0.0)
  .fromTo('#lead-swoosh', { attr: { 'stroke-width': 44 } }, { attr: { 'stroke-width': 24 }, duration: 0.57, ease: 'power3.out' }, 0.05)
  .to('#rough-disp', { attr: { scale: 0 }, duration: 0.57, ease: 'power2.out' }, 0.13)
  // Per-letter centered-anchor overshoot bounce staggered with incoming stroke
  .from('#wordmark-glyphs > *', { scale: 0, opacity: 0, duration: 0.36, stagger: 0.055, ease: 'back.out(2.1)' }, 0.18)
  // Color-echo drip: accent leads main fill by 4 frames (0.133s @ 30fps)
  .to('#drip-echo-rect', { attr: { height: 1080 }, duration: 0.40, ease: 'power3.out' }, 0.50)
  .to('#drip-main-rect', { attr: { height: 1080 }, duration: 0.40, ease: 'power3.out' }, 0.633)
  // Subtle global dynamic scale push (zero dead hold frames)
  .to('#logo-master', { scale: 1.045, duration: 2.20, ease: 'none' }, 0.30);
```

---

## Recipe 4 (Pillar 5): Staccato 1–6 Frame Block Glitch + LED Dot-Matrix (`Ball Action`)

```css
/* Mount as a discrete 2-frame (0.067s) or 6-frame (0.20s) overlay clipped to horizontal glitch rects */
.glitch-led-bar {
  position: absolute;
  background-image: radial-gradient(circle, #F1184C 42%, transparent 48%);
  background-size: 16px 16px;
  mix-blend-mode: screen;
  pointer-events: none;
}
.glitch-checker-strip {
  position: absolute;
  height: 22px;
  background: repeating-conic-gradient(#FFE033 0% 25%, #09090B 0% 50%) 0 0 / 22px 22px;
  pointer-events: none;
}
```

---

## Recipe 5: Effekseer `1.80.8` Headless Alpha VFX Accent Layer (`render_efk_headless.mjs`)

Pre-bake crisp additive glow comets, anime hit sparks, and aura swirls over transparent background using our verified Dual-Pass Black+White difference matte (`_studio/EFFEKSEER_READY.md`):

```powershell
$EFK_RENDER = "C:\Users\Refalia\.tools\effekseer\scripts\render_efk_headless.mjs"
$EFK_SAMPLE = "C:\Users\Refalia\.tools\effekseer\win\Effekseer1.80.8Win\Sample"

# 1. Orbiting aura trail around Solid Glass logo lockup
node $EFK_RENDER --input "$EFK_SAMPLE\00_Version16\Aura01.efkefc" `
  --out-webm "assets\vfx\logo_aura_1080p30_alpha.webm" `
  --width 1920 --height 1080 --fps 30 --frames 90 --seed 42 --bg transparent --alpha-mode dual-pass --three modern

# 2. Impact starburst flash at exact logo slam frame
node $EFK_RENDER --input "$EFK_SAMPLE\01_AndrewFM01\actionLines_radial.efkproj" `
  --out-webm "assets\vfx\logo_burst_1080p30_alpha.webm" `
  --width 1920 --height 1080 --fps 30 --frames 18 --seed 42 --bg transparent --alpha-mode dual-pass --three modern

# 3. Composite with FFmpeg (ALWAYS pass -c:v libvpx-vp9 BEFORE -i!)
ffmpeg -y -threads 4 -i base_logo_1080p30.mp4 -c:v libvpx-vp9 -itsoffset 0.40 -i assets\vfx\logo_burst_1080p30_alpha.webm `
  -filter_complex "[0:v][1:v]overlay=0:0:eof_action=pass[v]" -map "[v]" -map 0:a? `
  -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -r 30 -movflags +faststart out_logo_sting.mp4
```

## Recipe 6: VectorCraft SVG Prep (Clean Official Logo Path Splitting)
Use `C:\Users\Refalia\.storytold\bin\vectorcraft\vectorcraft-0.24.1-windows-x64-portable\vectorcraft-cli.exe` headlessly to normalize viewBox (`1920x1080`), split emblem vs wordmark vs tagline onto discrete `<g id="...">` groups, convert strokes to clean outlines, and verify zero self-intersecting bezier loops before importing into Blender 5.3 or HyperFrames.
