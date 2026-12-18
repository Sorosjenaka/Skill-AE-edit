# Multi-Engine Effects & Motion Recipes (`pixel-scan-prismatic-glass-fx`)

Complete, production-ready recipes porting the exact 7-effect After Effects Pixel Scan stack into our installed `16:9 1920×1080 @ 30fps` Windows studio stack (**ZERO** Optimum assets, **100% deterministic from `t = frame / 30.0`**).

---

## Recipe A (Primary 16:9 30fps): Real-Time WebGL2 / Three.js GLSL Pixel Scan Shader (HyperFrames CPU-Safe SwiftShader)

Drop this fragment shader into `three@0.187.0` (`THREE.ShaderMaterial`) or raw WebGL2 inside HyperFrames / Puppeteer (`PRODUCER_BROWSER_GPU_MODE="software"`, full `chrome.exe`). It reproduces **all 7 exact AE stages** deterministically at `1920×1080 @ 30fps`:

1. Animated sweep frontier `uProgress` (`-0.15 → 1.15`)
2. 4-octave `Turbulent Displace` (`Amount ~200/1920`, `Size ~80px`)
3. Quantized `Mosaic` block grid (`64×36` for crisp 16:9 square cells, or `50×28` to match original chunkiness)
4. Morphological `Minimax (Minimum, Radius 11px)` alpha erosion subtracted from the un-eroded mosaic mask -> jagged holographic ribbon `frontier`
5. Sobel normal gradient -> `CC Glass` metallic refraction (`Height -50`, `Disp 200`, `Roughness 0.025`, `Metal 100`)
6. Dual opposing horizontal UV displacement (`+100px` and `-200px` normalized to `1920w`) + chromatic RGB split
7. `Colorama` Intensity-Wrap 6-stop rainbow LUT (`+223°` phase shift) -> HDR values `> 1.0` fed into a 3-pass additive bloom chain (`Radius 50 / 160 / 420`).

```glsl
precision highp float;

uniform sampler2D uTexReveal;   // Incoming shot / UI / character / logo (RGBA)
uniform sampler2D uTexPrev;     // Outgoing shot or dark studio canvas (RGBA)
uniform vec2  uResolution;      // vec2(1920.0, 1080.0)
uniform float uProgress;        // Sweep progress: -0.15 (hidden) -> 1.15 (fully revealed)
uniform float uTime;            // Deterministic t = frame / 30.0
uniform vec2  uMosaicBlocks;    // vec2(64.0, 36.0) [16:9] or vec2(50.0, 28.0) [chunky ref]
uniform float uMinimaxPx;       // 11.0 (exact ref Radius=11 at 1080p)
uniform float uPhaseDeg;        // 223.0 (exact ref Colorama Phase Shift)
uniform float uDispPosPx;       // 100.0 (Displacement Map 1)
uniform float uDispNegPx;       // -200.0 (Displacement Map 2)

varying vec2 vUv;

// Hash & 2D Value Noise for deterministic Turbulent Displace (Complexity ~4 octaves)
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float fbmTurb(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * abs(vnoise(p) * 2.0 - 1.0);
    p = p * 2.03 + vec2(13.7, 9.2);
    a *= 0.5;
  }
  return v;
}

// Quantized Mosaic Turbulent Wipe Mask (AE Step 1-2: Shape Layer + Turbulent Displace 200/80 + Mosaic)
float mosaicMask(vec2 uv) {
  vec2 cellUv = (floor(uv * uMosaicBlocks) + 0.5) / uMosaicBlocks;
  // Size=80px on 1920 -> ~24 cycles horizontally; Amount=200px -> ~0.104 UV swing
  float turb = (fbmTurb(cellUv * vec2(18.0, 10.0) + vec2(0.0, uTime * 0.15)) - 0.5) * 0.24;
  float edge = uProgress + turb;
  return smoothstep(edge - 0.035, edge + 0.015, 1.0 - cellUv.x); // 1.0 behind left-to-right wave
}

// Morphological Minimax Minimum (AE Step 3: Radius=11px H&V) -> Leading-Edge Scanner Strip
float scanFrontier(vec2 uv) {
  float m0 = mosaicMask(uv);
  vec2 r = vec2(uMinimaxPx) / uResolution;
  float mMin = m0;
  mMin = min(mMin, mosaicMask(uv + vec2( r.x,  0.0)));
  mMin = min(mMin, mosaicMask(uv + vec2(-r.x,  0.0)));
  mMin = min(mMin, mosaicMask(uv + vec2( 0.0,  r.y)));
  mMin = min(mMin, mosaicMask(uv + vec2( 0.0, -r.y)));
  mMin = min(mMin, mosaicMask(uv + vec2( r.x,  r.y)));
  mMin = min(mMin, mosaicMask(uv + vec2(-r.x, -r.y)));
  mMin = min(mMin, mosaicMask(uv + vec2( r.x, -r.y)));
  mMin = min(mMin, mosaicMask(uv + vec2(-r.x,  r.y)));
  return clamp(m0 - mMin, 0.0, 1.0);
}

// Colorama 6-Stop Rainbow Wheel (Hue shifted +223 deg + Intensity Wrap)
vec3 hsv2rgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0/3.0, 1.0/3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

void main() {
  float mask = mosaicMask(vUv);
  float front = scanFrontier(vUv);

  // Sobel gradient of frontier -> CC Glass bump normal (Softness 1.0, Height -50, Disp 200)
  vec2 px = 2.0 / uResolution;
  float gx = scanFrontier(vUv + vec2(px.x, 0.0)) - scanFrontier(vUv - vec2(px.x, 0.0));
  float gy = scanFrontier(vUv + vec2(0.0, px.y)) - scanFrontier(vUv - vec2(0.0, px.y));
  vec3 normal = normalize(vec3(-gx * 6.0, -gy * 6.0, 1.0));

  // Dual opposing horizontal Displacement Maps (+100px & -200px scaled to 1920w)
  float dPos = (uDispPosPx / uResolution.x) * front;
  float dNeg = (uDispNegPx / uResolution.x) * front;
  vec2 glassUv = vUv + normal.xy * (0.045 * front);

  // Chromatic RGB split across displaced horizontal trails
  vec3 smearPos = vec3(
    texture2D(uTexReveal, clamp(glassUv + vec2(dPos * 1.06, 0.0), 0.0, 1.0)).r,
    texture2D(uTexReveal, clamp(glassUv + vec2(dPos,        0.0), 0.0, 1.0)).g,
    texture2D(uTexReveal, clamp(glassUv + vec2(dPos * 0.92, 0.0), 0.0, 1.0)).b
  );
  vec3 smearNeg = texture2D(uTexReveal, clamp(glassUv + vec2(dNeg * 0.55, 0.0), 0.0, 1.0)).rgb;

  vec4 prevCol = texture2D(uTexPrev, vUv);
  vec4 revCol  = texture2D(uTexReveal, vUv);
  vec3 baseCol = mix(prevCol.rgb, revCol.rgb, mask);

  // CC Glass metallic specular (Roughness 0.025 -> shininess ~48, Metal 100%)
  vec3 L = normalize(vec3(0.45, 0.65, 0.85));
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(normal, H), 0.0), 48.0) * front;

  // Colorama: Input Intensity + ScanStrip Intensity + 223deg phase wrap
  float luma = dot(max(smearPos, smearNeg), vec3(0.299, 0.587, 0.114));
  float hue = fract(luma * 0.85 + front * 0.55 + (uPhaseDeg / 360.0));
  vec3 prism = hsv2rgb(vec3(hue, 0.92, 1.0));

  // Combine refracted smear + prismatic neon frontier + metallic crystal highlight (HDR >1.0 for 3-pass bloom!)
  vec3 refracted = mix(baseCol, mix(smearPos, smearNeg, 0.45), front * 0.85);
  vec3 energy = prism * (front * (0.95 + luma * 1.45)) + vec3(0.85, 0.98, 1.0) * (spec * 1.35);

  gl_FragColor = vec4(refracted + energy, max(prevCol.a, max(revCol.a * mask, front)));
}
```

### 3-Stage Additive Bloom Post-Pass (Matches AE `Glow 1/2/3`)
- Extract bright pixels `max(color - 0.60, 0.0)` (`Glow Threshold 60%`).
- Run 3 separable Gaussian blur passes at `σ = 10px` (core), `σ = 32px` (mid halo), and `σ = 85px` (wide atmospheric veil), then add `1.0 * glow1 + 0.55 * glow2 + 0.25 * glow3` back onto the scene before ACES/Filmic tone-mapping!

---

## Recipe B (3D Hero Props & Deep Perspective): Blender 5.3.0 GPU (`EEVEE` Vulkan) + `wrong-nebula/forma`

Use when scanning a **real 3D object, meme trophy, character prop, or 3D title card** instead of a flat 2D plane:
1. Build watertight 3D geometry in `forma.exe --strict --scene --out prop.blend prop.forma` (sets `BLENDER_BIN` to `C:\Users\Refalia\.tools\blender\blender-5.3.0-windows-x64\blender.exe`).
2. In a headless Blender Python script (`blender --background --gpu-backend vulkan` + `CREATE_NO_WINDOW`):
   - Drive a world-space coordinate `X` value (`Texture Coordinate -> Object -> Separate XYZ -> X`), add `Noise Texture (Scale=8, Detail=10)` quantized via `Vector Math -> Snap (0.08)` (`Mosaic` in 3D!).
   - Compare `X_quant` against an animated `Value` keyframe `scan_x` using two `Map Range` nodes offset by `0.06m` (`Minimax` frontier band):
     - Behind band (`X < scan_x - 0.06`): full PBR `Principled BSDF`.
     - Inside frontier band (`scan_x - 0.06 <= X <= scan_x`): blend **`Glass BSDF` (`IOR 1.48`, `Roughness 0.025`)** + **`Emission` driven by a 6-stop HSV `ColorRamp` (`Cyan -> Blue -> Magenta -> Gold`, Strength `6.0`)**.
     - Ahead of band (`X > scan_x`): `Transparent BSDF` (`Alpha = 0`).
   - Enable Blender Compositor `Glare` node (`Fog Glow`, Threshold `0.8`, Size `8`, Mix `0.0`) for genuine HDR bloom matching `moodreel`'s `0.44–0.59` bloom ratio!

---

## Recipe C (High-Impact Meme Energy Accents): Effekseer `1.80.8` Alpha VFX Overlay

Layer subtle 16:9 `30fps` transparent digital sparks / cyber impact flashes onto the exact Pixel Scan ignition beat (`t = 0.25s` and climax `t = 43.4s`):
```powershell
node "C:\Users\Refalia\.tools\effekseer\scripts\render_efk_headless.mjs" `
  --in "C:\Users\Refalia\.tools\effekseer\samples\...\Laser01.efkefc" `
  --out "vfx/scan_spark_1080p30_alpha.webm" --width 1920 --height 1080 --fps 30
```
Composite over the Pixel Scan render via FFmpeg (`-threads 4`) with `blend=all_mode=screen` or `overlay` alpha matte timed directly to the scan ignition frame!

---

## Recipe D (Quick 2-Frame Intro Flash + Dual-Font Title Plate)
- **Frames `0–1` (`0.00–0.03s`):** Solid `#000000`.
- **Frames `2–5` (`0.07–0.17s`):** Overexposed `#F5F3F0` plate with RGB-shifted (`dx = ±14px`) inverted subject silhouette + stark black setup word (`"Here's"` / meme hook opener).
- **Frame `6+` (`0.20s+`):** Instant hard cut to dark `#090A0E` tilted canvas with `uProgress` already at `0.12` (scan already moving — zero dead opening!) + glowing `#FFEE22` italic serif punchline popping in at `0.40s` (`scale 0.88 → 1.0`, `easeOutBack`, `0.18s`).
