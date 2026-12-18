# Architecture, Physics & Optical-Glass Tokens Reference

## 1. Damped Harmonic Spring (`~8%` Overshoot — `moodreel` DNA)

```js
function spring(dt, zeta = 0.62, omega = 13.5) {
  if (dt <= 0) return 0;
  const wd = omega * Math.sqrt(1 - zeta * zeta);
  const e = Math.exp(-zeta * omega * dt);
  return 1 - e * (Math.cos(wd * dt) + (zeta * omega / wd) * Math.sin(wd * dt));
}
```
- `zeta = 0.54–0.62`, `omega = 11.5–15.0` delivers crisp `7–10%` natural spring bounce without floaty wobble.

## 2. True Optical Liquid-Glass CSS Recipe (Chromium SwiftShader Safe)

```css
.optical-glass {
  background: linear-gradient(160deg, rgba(22, 24, 32, 0.72) 0%, rgba(14, 16, 22, 0.82) 100%);
  backdrop-filter: blur(28px) saturate(190%);
  -webkit-backdrop-filter: blur(28px) saturate(190%);
  border: 1.5px solid rgba(255, 255, 255, 0.26);
  box-shadow:
    0 34px 86px rgba(0, 0, 0, 0.60),
    inset 0 2px 1px rgba(255, 255, 255, 0.34),
    inset 0 -2px 10px rgba(0, 0, 0, 0.32);
}
```

## 3. Sculpted 3D Obsidian-Glass Brand Icon Recipe

```css
.brand-glass-icon {
  position: relative;
  background: radial-gradient(circle at 32% 24%, #1C2344 0%, #0D1126 56%, #070915 100%);
  border: 1px solid rgba(255, 255, 255, 0.20);
  box-shadow:
    0 14px 32px rgba(5, 8, 22, 0.45),
    0 0 24px rgba(110, 255, 214, 0.16),
    inset 0 1.5px 1px rgba(255, 255, 255, 0.34),
    inset 0 -4px 10px rgba(0, 0, 0, 0.55);
  overflow: hidden;
}
.brand-glass-icon::before {
  content: '';
  position: absolute;
  top: -32%; left: -18%; width: 136%; height: 70%;
  border-radius: 50%;
  background: linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.02) 100%);
}
```

## 4. Photographic White-Bloom Outro Wordmark Recipe

```css
.outro-wordmark {
  font-weight: 600;
  letter-spacing: -0.03em;
  color: #FFFFFF;
  text-shadow:
    0 0 11px rgba(255, 255, 255, 0.78),
    0 0 28px rgba(255, 255, 255, 0.42),
    0 0 64px rgba(255, 255, 255, 0.20);
}
```

## 5. Pre-Baked Fast Micro-Grain (100× Speedup vs Live SVG `feTurbulence`)

Generate once in Python:
```python
rng = np.random.default_rng(42)
g = np.clip(128 + rng.normal(0, 26, (256, 256)), 0, 255).astype(np.uint8)
Image.fromarray(np.stack([g, g, g], axis=2)).save("assets/grain_256.png")
```
Apply via `<div id="grain-overlay"></div>` (`opacity: 0.048; mix-blend-mode: overlay; background: url(...) repeat;`).

## 6. FFmpeg TV-Range Color Lock

Always encode headless Chromium captures with:
```text
-vf "scale=in_range=full:out_range=tv:in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p"
-color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709
```
