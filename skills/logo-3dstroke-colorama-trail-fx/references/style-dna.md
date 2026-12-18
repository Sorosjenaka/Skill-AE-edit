# Measured Style, Palette, Curve & Motion DNA (`logo-3dstroke-colorama-trail-fx`)

Every number below is traced directly to `moodreel` (`origin`, `sync`, `camera`, `dossier`, `measure`), `rea-video` (`15/15` eye-reviewed), quantized `1080p` reference PNG sampling, or direct pixel reading of Chris's After Effects UI in `pvu2cmJWEfI`.

---

## 1. Dual-Polarity Stage Palettes (Quantized from `1080p` Key Frames)

### Palette A — High-Key Pastel Blush Dot-Grid Stage (`01_hero_instagram_spiral.png`, `luma 211.37`)
| Role | Measured HEX | Share / Notes |
|---|---|---|
| Primary Canvas Blush | `#F5CEE1` / `#F7D6E5` | `55%` combined airy rose-paper base |
| Highlight Bloom Core | `#FBEAF2` / `#FFFFFF` | Additive spiral glow center (`glow = 0.7815`!) |
| Midtone Grid Blend | `#F9DBE9` / `#F7CFE2` | Soft outer glow wash |
| Grid Hairlines & Node Dots | `#DEB6C8` / `#E0679F` | Crisp `1px` architectural hairlines + `4px` square intersection dots |
| Swiss Headline Ink | `#222024` | High-contrast dark charcoal display sans |

### Palette B — Matte Charcoal Holographic 3D Stage (`06_hero_colorama_trail_logo.png`, `luma 57.47`)
| Role | Measured HEX | Notes |
|---|---|---|
| Studio Vignette Backdrop | `#524E54` -> `#4B484D` -> `#454347` | Subtle radial gradient, zero busy clutter |
| Wordmark Front Face | `#FFFFFF` | Pure crisp white (`3D extruded italic display`) |
| Wordmark 3D Bevel Extrusion | `#2D8BFF` | Vivid cobalt blue bevel |
| Colorama Ribbon Highlights | `#FFF03A` (canary star), `#FF55B8` (neon pink heart), `#2962FF` (outer rim) | Soft rainbow chromatic rim (`fringe = +0.238 px`) |

### Palette C — Obsidian Neon Slash & Glitch Stage (`09_twin_slash_trails.png`, `luma 73.62`)
| Role | Measured HEX | Notes |
|---|---|---|
| Deep Void Canvas | `#0D100E` / `#141715` / `#191B19` | Near-black with very slight cool olive lift |
| Calligraphic Slash Core | `#FFFFFF` -> `#FFD8E8` | Razor-tapered white/blush curved stroke |
| Secondary Accent Sparks | `#20C95A` (emerald bar), `#FFE033` (gold hairline & checkerboard), `#F1184C` (hot magenta LED glitch) | High-saturation (`17.37%` saturated area) |

### Palette D — Signature Multi-Stop Ramps (Direct UI Reads)
- **3D Spiral Comet Ramp (`00:37.8–38.3` & `02:25.5`):** `#FFEE00` (yellow head) -> `#FF2A3B` (crimson) -> `#EC1C7A` (magenta) -> `#7B2CFF` (violet tail) + pure `#FFFFFF` bokeh flares.
- **3-Layer Staggered Spiral Vortex (`00:57.5`):** Layer 1 `#007BFF` (electric blue) + Layer 2 `#FFE033` (canary gold) + Layer 3 `#FFFFFF` (white).
- **Colorama 4-Stop Pastel Output Cycle (`05:42.0`):** `#FFFFFF` -> `#8AE5FF` (sky cyan) -> `#C8A8FF` (soft lavender) -> `#FF62B8` (cotton-candy pink) -> `#FF9400` (warm amber-orange; verified exact picker readout `H:35° S:100% B:100% R:255 G:148 B:0 #FF9400`!).
- **Solid Glass Adaptation Tip (e.g. Lumora):** Swap the pastel ramp stops directly to the target brand's verified HEX tokens while keeping pure `#FFFFFF` at `t=0` so the thick core remains luminous and legible inside glass bevels!

---

## 2. Exact Flow Easing Curves (After Effects UI Readouts)

| Name | Exact `cubic-bezier` | GSAP Equivalent | Use Case |
|---|---|---|---|
| **Snap S-Whip** | `cubic-bezier(0.94, 0.08, 0.00, 1.00)` | `CustomEase` / `power4.inOut` | 3D stroke trim (`Start`/`End`), 3-layer spiral vortex, hero swoosh inflow |
| **Exponential Snap-Out** | `cubic-bezier(0.00, 0.89, 0.00, 0.93)` | `expo.out` | Colorama `Input Phase Shift`, Inner-Shadow bloom, glitch bar retract |
| **Whip In-Out** | `cubic-bezier(0.47, 0.09, 0.00, 0.93)` | `power3.inOut` / `power4.out` | Spiral burst comet orbits passing camera lens (`0.47,0.09,0.00,0.50` variant seen @ `02:25.5`) |
| **Overshoot Letter Pop** | Spring / `back.out(2.1)` | `back.out(2.1)` | Per-letter centered-anchor `Scale 0% -> 100%` staggered `50–80ms` apart |

---

## 3. Quantitative `moodreel` Measurements (`showcase_48s.mp4`, `30.00 fps`)

### A. `moodreel origin` (Production Route & Cadence)
- **Overall split:** `render_3d` **`64%`** (recommended route: `three` / Blender) + `graphics` **`36%`** (recommended route: `canvas` / SVG).
- **Hero Logo Showcase Cadence:** Animated strictly **ON ONES** (`camera on: ones`, `subject on: ones`) at `30fps` for silky spiral orbits and continuous Colorama waves (never stutter logo spirals on twos!).

### B. `moodreel sync` (Rhythm Fingerprint)
- Measured: `13 cuts at 30 fps`, **`61.949 BPM`** (visual half-time cadence vs `rea-video` UVR audio bed **`112.3 BPM`**, `F major`).

### C. `moodreel camera` (Per-Window Virtual Camera Track)
| Window (`s`) | Travel X / Y (`px`) | Push (`%`) | Roll (`deg`) | Turn / Tilt (`deg`) | Shape | Visual Match |
|---|---:|---:|---:|---:|---|---|
| `0.00–2.27` | `+8 / +401` | `+3.8%` | `+0.5°` | `-0.3° / +13.6°` | `slows down` | Kinetic text vertical rise into overview |
| `2.27–10.70` | `-2 / 0` | `-0.2%` | `-0.1°` | `+0.1° / 0.0°` | `still` | Locked stage; 3D spiral comets carry all motion |
| `10.70–34.57` | `0 / 0` | `-0.4%` | `0.0°` | `0.0° / 0.0°` | `still` | Locked framed AE tutorial windows |
| `34.57–42.00` | `-80 / -27` | **`-10.6%`** | **`+1.8°`** | **`+2.8° / -0.9°`** | `still` | **`HEARTZ` 3D pull-back & tilt reveal!** |
| `42.00–47.90` | `0 / 0` | `0.0%` | `0.0°` | `0.0° / 0.0°` | `still` | Locked dark glitch & slash reveal viewport |

### D. `moodreel dossier` (Surge Ratio, Bloom & Linework Finish)
| Window (`s`) | Speed (`px/s`) | Surge Ratio (peak/median) | Perspective Fit | Glow (`6–24px` halo) | Fringe (`px`) | Grain | Mean Luma |
|---|---:|---:|---:|---:|---:|---:|---:|
| `0.0–2.27` (Title) | `303.5` | **`4.41×`** | `0.073` | `0.0068` | `-0.020` | `2.00` | `12.25` |
| `2.27–10.70` (3D Spiral) | `113.1` | **`6.64×`** | `0.030` | **`0.7815`** | `-0.062` | `8.81` | `211.37` |
| `10.70–14.10` (Tomato UI) | `19.0` | `18.68×` | `0.036` | `0.1872` | `+0.082` | `3.83` | `79.77` |
| `14.10–34.57` (Spiral UI) | `29.2` | `35.40×` | `0.031` | `0.3358` | `-0.017` | `4.86` | `101.35` |
| `34.57–42.00` (`HEARTZ` 3D) | `135.7` | **`6.16×`** | **`0.053`** | **`0.3302`** | **`+0.238`** | `4.99` | `57.47` |
| `42.00–47.90` (Slash/Glitch) | `38.9` | **`4.73×`** | `0.046` | **`0.4685`** | `+0.015` | `3.32` | `73.62` |

> **Key Takeaway from `moodreel dossier`:** Every single pure logo showcase window exhibits **high Surge Ratios (`4.7×–6.6×` peak over median)** AND **strong HDR optical bloom (`0.33–0.78` glow ratio at `6–24px`)**. Never animate a logo at constant linear speed or fake glow with a tiny CSS `box-shadow` — always pair **extreme Surge-and-Hold curves** with **true HDR emission + multi-radius bloom pass**!
