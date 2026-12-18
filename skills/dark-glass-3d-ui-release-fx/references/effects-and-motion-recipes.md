# Multi-Engine Effects & Motion Recipes — `dark-glass-3d-ui-release-fx`

Concrete, copy-pasteable local recipes for **HyperFrames / HTML-CSS3D / GSAP 3.15**, **WebGL2 GLSL**, **Blender 5.3 GPU (EEVEE Vulkan) + Forma**, and **Effekseer 1.80.8**. All default to **Lumora Solid Glass (`1920x1080 @ 30fps`)** tokens while remaining trivially theme-swappable via CSS custom properties.

---

## 1. Master Theme Tokens (`tokens.css`)

```css
:root {
  /* === LUMORA SOLID GLASS DEFAULT === */
  --bg-void: #090B22;
  --bg-horizon-1: #12154A;
  --bg-horizon-2: #1E1C5A;
  --ink-primary: #F2F5FF;
  --ink-dim: rgba(242, 245, 255, 0.42);
  --accent-main: #60BEFF;
  --accent-grad: linear-gradient(90deg, #6EFFD6 0%, #60BEFF 52%, #966EFF 100%);
  --accent-glow: rgba(96, 190, 255, 0.55);
  --accent-warm: #FF78B4;
  --glass-bg: rgba(255, 255, 255, 0.055);     /* #FFFFFF0E */
  --glass-border: rgba(255, 255, 255, 0.13);  /* #FFFFFF21 */
  --glass-rim: rgba(255, 255, 255, 0.72);
  --font-display: 'Poppins', system-ui, sans-serif;
  --font-editorial: 'Playfair Display', Georgia, serif;

  /* === ORIGINAL REF #3 OBSIDIAN-CRIMSON PRESET (Swap when desired) ===
  --bg-void: #0d0b0e;
  --bg-horizon-1: #1c0b0b;
  --bg-horizon-2: #491212;
  --ink-primary: #e8e4e5;
  --ink-dim: rgba(232, 228, 229, 0.40);
  --accent-main: #d62d29;
  --accent-grad: linear-gradient(90deg, #b62421 0%, #d62d29 60%, #d1514f 100%);
  --accent-glow: rgba(214, 45, 41, 0.58);
  */
}

.stage-1080p {
  position: relative;
  width: 1920px;
  height: 1080px;
  overflow: hidden;
  background:
    radial-gradient(ellipse 68% 36% at 50% 106%, var(--bg-horizon-2) 0%, var(--bg-horizon-1) 42%, transparent 74%),
    radial-gradient(ellipse 100% 100% at 50% 50%, transparent 48%, rgba(0, 0, 0, 0.72) 100%),
    var(--bg-void);
}
```

---

## 2. Recipe #1 — Point-to-Anamorphic-Flare Wordmark Opener (`Shot #01`, `0.00–1.70s`)

Reproduces exact frame timing verified on `trans_01_flare_010s_1..3.jpg`:
- `0.10–0.40s` (`@3–@12`): white point bead ignites at `(50%, 44%)` with soft ambient halo
- `0.50–0.90s` (`@15–@27`): symmetric exponential horizontal laser stretch to `~39%` frame width (`748px` @ 1920px)
- `1.00–1.10s` (`@30–@33`): laser dims into crisp `1.5px` hairline
- `1.10–1.60s` (`@33–@48`): soft feathered gradient mask wipes wordmark left-to-right across hairline; accent suffix sweeps right behind
- `1.70s` (`@51`): subtle eyebrow pill `[icon] Release` fades in above center

```html
<div class="flare-opener">
  <div class="eyebrow-pill"><span class="dot"></span> LUMORA 2.0</div>
  <div class="laser-line"></div>
  <div class="wordmark-mask">
    <span class="wm-brand">Lumora</span>
    <span class="wm-accent">Focus</span>
  </div>
</div>
```

```js
// Deterministic GSAP 3.15 timeline (driven by frame t = frame / 30 inside HyperFrames)
const tl = gsap.timeline({ paused: true });
tl.fromTo('.laser-line',
  { width: 0, height: 14, opacity: 0, borderRadius: 99, boxShadow: '0 0 0px var(--accent-glow)' },
  { width: 14, height: 14, opacity: 1, duration: 0.20, ease: 'power2.out',
    boxShadow: '0 0 48px 16px var(--accent-glow)' }, 0.10)
  .to('.laser-line',
    { width: 748, height: 4, duration: 0.45, ease: 'expo.out',
      boxShadow: '0 0 56px 10px var(--accent-glow)' }, 0.45)
  .to('.laser-line',
    { height: 1.5, opacity: 0.35, duration: 0.25, ease: 'power1.inOut' }, 0.98)
  .fromTo('.wordmark-mask',
    { '--wipe': '-18%', filter: 'blur(6px)' },
    { '--wipe': '118%', filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }, 1.08)
  .to('.laser-line', { opacity: 0, duration: 0.25 }, 1.50)
  .fromTo('.eyebrow-pill',
    { opacity: 0, y: 8 }, { opacity: 0.72, y: 0, duration: 0.28, ease: 'power2.out' }, 1.65);
```

```css
.wordmark-mask {
  font: 700 132px/1 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--ink-primary);
  /* Soft left-to-right gradient wipe mask */
  -webkit-mask-image: linear-gradient(90deg, #000 calc(var(--wipe) - 18%), transparent var(--wipe));
          mask-image: linear-gradient(90deg, #000 calc(var(--wipe) - 18%), transparent var(--wipe));
}
.wm-accent {
  background: var(--accent-grad);
  -webkit-background-clip: text;
  color: transparent;
}
```

---

## 3. Recipe #2 — `18°` Angled Bokeh Feature-Pill Wall + `0.20s` Hero Pill Swapper (`Shot #03`)

- Background plane: `5` staggered rows × `6` pills, rotated `rotateZ(-18deg) rotateX(16deg)` with `filter: blur(5.5px); opacity: 0.48;` scrolling smoothly diagonally along local X.
- Foreground Hero Pill: dead center, razor-sharp, `backdrop-filter: blur(14px)`, swaps feature label every **`6` frames (`0.20s` @ 30fps)** with a tiny `scale(0.94 → 1.0)` spring pop.

```js
const HERO_PILLS = [
  'AI Day Planner', 'Deep Focus Mode', 'Smart Time Blocks',
  'Zero Tab Chaos', 'Priority Inbox', 'Energy Tracking',
  'Habit Streaks', 'Instant Reschedule', 'Cloud Sync'
];
function renderPillWall(localFrame) {
  const idx = Math.min(HERO_PILLS.length - 1, Math.floor(localFrame / 6));
  const sub = (localFrame % 6) / 6;
  const pop = 0.94 + 0.06 * (1 - Math.pow(1 - sub, 3));
  heroPillEl.textContent = HERO_PILLS[idx];
  heroPillEl.style.transform = `translate(-50%, -50%) scale(${pop.toFixed(4)})`;
  bgMatrixEl.style.transform =
    `perspective(1200px) rotateX(16deg) rotateZ(-18deg) translate3d(${(-localFrame * 4.2).toFixed(1)}px, 0, -180px)`;
}
```

---

## 4. Recipe #3 — Glowing Neon Focus Outline Box (`Shots #02, #06, #08, #11, #12, #13`)

Instead of cheesy red arrows or circles, snap a crisp rounded rectangle with multi-layer outer bloom directly onto the exact bounding rect of the active UI element:

```css
.neon-focus-box {
  position: absolute;
  border: 2.5px solid var(--accent-main);
  border-radius: 14px;
  pointer-events: none;
  box-shadow:
    0 0 12px 1px var(--accent-glow),
    0 0 32px 4px color-mix(in srgb, var(--accent-main) 32%, transparent),
    inset 0 0 14px color-mix(in srgb, var(--accent-main) 18%, transparent);
}
```
Animate snapping between two UI targets using GSAP FLIP / interpolated `{ x, y, width, height }` in `0.22s` with `expo.out`, holding solid for `0.60–1.20s`.

---

## 5. Recipe #4 — Two-Tier Rolling Lower-Third Captions (Zero Pill Box!)

Signature across **24/26 shots** of Ref #3. Never use opaque rounded caption pills on the 16:9 dark glass stage:

```css
.caption-stage {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 220px;
  display: flex; flex-direction: column;
  align-items: center; justify-content: flex-end;
  padding-bottom: 48px;
  background: linear-gradient(0deg, rgba(9,11,34,0.92) 0%, rgba(9,11,34,0.45) 58%, transparent 100%);
  pointer-events: none;
}
.cap-prev {
  font: 500 32px/1.25 var(--font-display);
  color: var(--ink-dim);            /* ~40-42% greyed upward memory */
  transform: translateY(-4px);
}
.cap-curr {
  font: 700 40px/1.22 var(--font-display);
  color: var(--ink-primary);        /* 100% crisp ink */
  letter-spacing: -0.015em;
}
.cap-curr .kw {
  color: var(--accent-main);        /* 1-2 keyword accent only */
}
```
Reveal active line words via progressive opacity/blur ramp (`blur(4px) → 0px`, `opacity 0 → 1`, staggered `0.07s` per word).

---

## 6. Recipe #5 — 1-Frame RGB Chromatic Glitch Flash (`24.50s` & `48.27s`) + Whip-Blur Transitions

- **Horizontal / Vertical Whip-Blur (`2–4 frames` at cut boundary):**
  Use an inline SVG `<feGaussianBlur stdDeviation="28 0" />` (horizontal) or `stdDeviation="0 28"` (vertical) — true directional blur, NOT isotropic `blur()`!
- **1-Frame RGB Chromatic Aberration Split (`1–2 frames` pre-cut accent):**
  Render WebGL2 post-pass or duplicate overlay layer with `mix-blend-mode: screen` offset `±5px` horizontally (cyan `#6EFFD6` left, crimson/magenta `#FF78B4` right).

```glsl
// Fragment shader: directional whip-blur + optional 1-frame RGB split
uniform sampler2D uTex;
uniform vec2 uBlurDir;    // e.g. (0.025, 0.0) for H-whip, (0.0, 0.025) for V-whip
uniform float uRgbSplit;  // 0.0 normally, 0.0045 on 1-frame pre-cut punch
varying vec2 vUv;

void main() {
  vec3 acc = vec3(0.0);
  const int SAMPLES = 9;
  for (int i = -4; i <= 4; i++) {
    float t = float(i) / 4.0;
    vec2 uv = clamp(vUv + uBlurDir * t, 0.001, 0.999);
    float r = texture2D(uTex, clamp(uv + vec2(uRgbSplit, 0.0), 0.0, 1.0)).r;
    float g = texture2D(uTex, uv).g;
    float b = texture2D(uTex, clamp(uv - vec2(uRgbSplit, 0.0), 0.0, 1.0)).b;
    acc += vec3(r, g, b);
  }
  gl_FragColor = vec4(acc / float(SAMPLES), 1.0);
}
```

---

## 7. Recipe #6 — 7-Row Beat-Locked Checklist + 9-Cut Alternating-Yaw Recap Montage (`Shots #15–#24`)

- **7-Row Checklist (`Shot #15`, `5.10s`):** Drop 1 frosted dark glass pill (`width: 940px; height: 66px; border-radius: 14px;`) every **`~18–20 frames` (`0.60–0.67s`)** starting right on beat downbeats. On entry, briefly flash `border-color: var(--accent-main)` for `8 frames` then settle to `var(--glass-border)`.
- **9-Cut Staccato Recap Montage (`Shots #16–#24`, `10–11 frames` = `0.33–0.37s` per card):**
  - Even shots (`#16, #18, #20, #22, #24`): `perspective(1400px) rotateY(+11deg) rotateX(2deg) scale(1.0 → 1.03)` + **`border-right: 1.5px solid var(--glass-rim)`**.
  - Odd shots (`#17, #19, #21, #23`): `perspective(1400px) rotateY(-11deg) rotateX(2deg) scale(1.0 → 1.03)` + **`border-left: 1.5px solid var(--glass-rim)`**.
  - Entry frame `0` of `#16`: `scale(1.06)` + `blur(8px)` + subtle cyan/magenta drop shadow snapping crisp by frame `2`.
- **Bokeh Zoom-Plunge Bridge (`Shot #25`, `19f = 0.63s`):** Frames `0–8` hold angled card → frames `9–12` `scale(1.03 → 2.65)` + `blur(0 → 38px)` → frames `13–18` cross-fade through radial white-cyan bloom directly into `lumora_logo_official.svg` squircle lockup → frame `19` (`Shot #26`) snaps icon crisp and replays **Recipe #1's left-to-right gradient mask wipe** on the wordmark!

---

## 8. Recipe #7 — Blender 5.3 GPU (EEVEE Vulkan) + Forma Solid Glass Upgrade

For **hero 3D beats** (specifically **Dual Floating 3D Smartphones** in `#04`, thick beveled **Lumora Solid Glass UI Slab** in `#02`, or the **Outro Emblem** in `#26`), elevate CSS3D planes into physically refracting beveled glass plates using the verified Windows AMD GPU stack (`blender.exe -b --engine BLENDER_EEVEE_NEXT` Vulkan headless, `~22.7s` warm 1080p still):

- **Slab Geometry (`forma` / Python bpy):** Rounded rectangle `1.92 × 1.08 × 0.045 m`, bevel `0.018 m` (`6` segments), smooth shading + weighted normals.
- **Solid Glass Shader:** `Principled BSDF` with `Transmission Weight = 0.92`, `IOR = 1.48`, `Roughness = 0.06` (frosted border `0.18`), `Coat Weight = 1.0`, `Coat Roughness = 0.02`, subtle emissive front UI texture plane recessed `0.004 m` behind front glass face so specular rim highlights sweep across live UI pixels.
- **World Lighting:** Dark obsidian `#090B22` world + 3 rectangular `Area` rim lights matching Lumora Aurora (`#6EFFD6` top-left, `#60BEFF` bottom horizon bounce, `#966EFF` right bevel kicker).
- **Camera Depth of Field:** Focal length `65–85 mm`, `f/2.4`, Focus Empty tracking the active glowing UI widget for authentic optical bokeh.

---

## 9. Recipe #8 — Effekseer 1.80.8 Subtle Alpha Accents (Optional Restraint)

Because this aesthetic is **86% neutral void / 7% saturated accent**, keep particles microscopic and disciplined:
- Render **`1920x1080` straight-alpha PNG sequence** (`effekseer` headless CLI or baked sheet) only on 3 punctuation moments:
  1. `Shot #01` (`0.45–0.90s`): whisper-fine anamorphic spark streak along the expanding laser flare.
  2. `Shot #14` (`42.80s`): subtle micro-glint burst when the progress bar hits `100%`.
  3. `Shot #25–#26` (`52.00–52.40s`): delicate floating glass dust motes blooming outward behind the squircle app icon.
- Composite at `opacity: 0.28–0.45; mix-blend-mode: screen;` — **never** spam loud anime explosions over minimalist glass UI.
