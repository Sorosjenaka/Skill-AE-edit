# Production Code Recipes (`obsidian-glass-ai-agent-launch-fx`)

All recipes are **100% deterministic**, zero-popup headless (`1920x1080 @ 30fps`), compliant with **HyperFrames** (`window.__timelines[...] = tl`), and pre-themed with **CSS custom properties** ready for **Lumora (`@trylumora`)** Solid Glass tokens.

---

## Recipe 1 (M1 + M3): Bottom-Edge Aurora Horizon + Ghost-Echo Luminance Headline

```html
<style>
  :root {
    --bg-void: #090B22;
    --aurora-1: #6EFFD6;
    --aurora-2: #60BEFF;
    --aurora-3: #966EFF;
  }
  .stage {
    position: relative; width: 1920px; height: 1080px;
    background: var(--bg-void); overflow: hidden;
    font-family: 'Poppins', 'Inter', sans-serif;
  }
  /* M3: Luminous bottom-edge Aurora horizon wash (lower 25% backlight) */
  .aurora-horizon {
    position: absolute; left: -15%; right: -15%; bottom: -260px; height: 560px;
    background:
      radial-gradient(ellipse 52% 65% at 32% 72%, rgba(110, 255, 214, 0.34), transparent 70%),
      radial-gradient(ellipse 60% 70% at 54% 78%, rgba(96, 190, 255, 0.42), transparent 72%),
      radial-gradient(ellipse 48% 65% at 74% 72%, rgba(150, 110, 255, 0.48), transparent 70%);
    filter: blur(56px); pointer-events: none;
  }
  /* M1: 3.5x Ghost-blurred duplicate echo behind primary crisp headline */
  .ghost-echo {
    position: absolute; inset: 0; display: grid; place-items: center;
    font-size: 320px; font-weight: 700; letter-spacing: -0.04em;
    color: rgba(255, 255, 255, 0.08); filter: blur(26px);
    user-select: none; pointer-events: none;
  }
  .hero-wipe {
    position: relative; font-size: 96px; font-weight: 600; letter-spacing: -0.03em;
    background: linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 48%, rgba(255,255,255,0.28) 54%, rgba(255,255,255,0.28) 100%);
    background-size: 240% 100%; background-position: 100% 0%;
    -webkit-background-clip: text; color: transparent;
  }
</style>
```
```js
// GSAP paused timeline sweep (0.0 -> 0.85s)
tl.to('.hero-wipe', { backgroundPosition: '0% 0%', duration: 0.85, ease: 'power3.inOut' }, 0.0)
  .fromTo('.ghost-echo', { scale: 1.08, opacity: 0 }, { scale: 1.0, opacity: 1, duration: 0.7, ease: 'power2.out' }, 0.0);
```

---

## Recipe 2 (M2): Orbital Frosted App-Icon Ring with Tilt-DOF Blur & Ping-Dot Implosion

```js
// Pure function of progress t (0..1) — deterministic for HyperFrames random seeking!
// Orbit ring (t: 0..0.55) -> Tighten & Z-cross implode (t: 0.55..0.78) -> Recoil settle w/ ping dots (t: 0.78..1.0)
export function layoutOrbitalTile(index, total, t, cx = 960, cy = 540) {
  const baseAngle = (index / total) * Math.PI * 2 + t * Math.PI * 1.15;
  const rx = t < 0.55 ? 430 : (t < 0.78 ? 430 - ((t - 0.55) / 0.23) * 320 : 110 + ((t - 0.78) / 0.22) * 140);
  const ry = rx * 0.58;
  const x = cx + Math.cos(baseAngle) * rx;
  const y = cy + Math.sin(baseAngle) * ry;
  const depth = Math.sin(baseAngle); // -1 = top/far, +1 = bottom/near (invert for front focus)
  // Upper row crisp (0px blur), bottom ellipse softly tilt-blurred (up to 9px)
  const blurPx = Math.max(0, (depth + 0.25) * 7.5);
  const scale = 0.88 + (1 - Math.abs(depth)) * 0.16;
  const zIndex = (index % 2 === 0 && t > 0.58) ? 30 : 10; // Alternate over/under centered headline during implode!
  const pingScale = t > 0.62 ? Math.min(1, (t - 0.62) / 0.10) : 0;
  return { x, y, scale, blurPx, zIndex, pingScale };
}
```

---

## Recipe 3 (M4 + M5): 3D-Tilted Frosted Toast Stack + Macro-to-Micro Camera Rig

```css
.toast-viewport {
  perspective: 1200px; transform-style: preserve-3d;
}
.toast-card {
  width: 780px; padding: 26px 32px; border-radius: 18px;
  background: rgba(255, 255, 255, 0.055);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 24px 60px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(14px);
  transform: rotateX(10deg);
}
/* Aurora-shimmer progress card (M6) */
.shimmer-card::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(105deg, transparent 20%, rgba(110, 255, 214, 0.18) 45%, rgba(150, 110, 255, 0.28) 55%, transparent 80%);
  transform: translateX(var(--sheen-x, -120%));
}
```

---

## Recipe 4 (M7): Left-to-Right Emerald/Mint Sweep `✓ Approve` Pill -> Glowing Seed

Reproduces the exact `21.4s -> 22.3s` state machine seen in `tiles_010s_approve_logo_2.jpg`:

```css
.approve-pill {
  position: relative; width: 290px; height: 84px; border-radius: 16px;
  border: 1.5px solid rgba(255, 255, 255, 0.28);
  background: rgba(14, 18, 30, 0.9); color: #FFFFFF;
  overflow: hidden; display: flex; align-items: center; justify-content: center;
  font-size: 32px; font-weight: 500;
}
.approve-pill .sweep-fill {
  position: absolute; inset: 0;
  background: linear-gradient(90deg, #6EFFD6 0%, #23C882 65%, rgba(35, 200, 130, 0) 100%);
  transform: scaleX(0); transform-origin: left center;
}
```
```js
// Press dip -> L->R emerald wave -> full bloom -> collapse to glowing 20x20 pixel seed
tl.to('.approve-pill', { scale: 0.94, duration: 0.10, ease: 'power2.in' }, 0.40)
  .to('.approve-pill .sweep-fill', { scaleX: 1.35, duration: 0.28, ease: 'expo.out' }, 0.48)
  .to('.approve-pill', {
    scale: 1.04, borderColor: '#6EFFD6',
    boxShadow: '0 0 64px rgba(110, 255, 214, 0.65)', duration: 0.22
  }, 0.48)
  .to('.approve-pill .label', { opacity: 0, duration: 0.12 }, 0.85)
  .to('.approve-pill', { width: 22, height: 22, borderRadius: 4, background: '#6EFFD6', duration: 0.28, ease: 'power4.inOut' }, 0.88);
```

---

## Recipe 5 (M8): Blender `5.3.0` GPU + Effekseer `1.80.8` Upgrade for Solid Glass Version
- **Blender 5.3 EEVEE Vulkan (`--background`):** Elevate key hero beats (`B4` toast cards, `B8` AI prompt slab, `B12` logo watermark) into **true refractive Solid Glass slabs** (`Transmission Weight = 1.0`, `Roughness = 0.045`, `IOR = 1.48`, `Coat Weight = 1.0`, extruded beveled frame, bottom emission plane tinted `#6EFFD6/#60BEFF/#966EFF`, `film_transparent = True`).
- **Effekseer `1.80.8` (`render_efk_headless.mjs --alpha-mode dual-pass`):** Layer subtle `00_Basic\Simple_Turbulence_Particles.efkefc` (micro floating stardust) over `B3` implosion and `00_Version16\Aura01.efkefc` (soft low-opacity `18%` `screen` blend) on `B11` emerald pixel seed expansion!
