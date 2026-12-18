# Measured Style & Camera DNA — `dark-glass-3d-ui-release-fx`

All quantitative values below come directly from **`moodreel`** (`intake` + `measure` on `8` representative hero PNG stills `img01–img08`, `origin`, `camera`, `sync`, and `dossier`) and **`rea-video`** (`look.md`, `VIDEO.md` post-review) on `source.mp4` (`1024x576`, `16:9`, `30.00 fps`, `60.533s`).

---

## 1. Observed Reference Palette (`moodreel measure` — 8 Hero Stills)

- **Summary:** Ground **`#0d0b0e`** (`dark`, `L* 3.2`); Primary ink **`#e8e4e5`** (`contrast 15.55:1`); Primary accent **`#d62d29`** (`contrast 3.98:1`).
- **Chromatic Discipline:** **`2` hue families**, **`5` chromatic colours**, **mean chroma `6.3`**, **saturated area `7%`**, **neutral area `86%`**.

| Swatch HEX | Area % | L\* | Chroma | Refs Present | Structural Role | Lumora Solid Glass Swap |
|---|---|---|---|---|---|---|
| **`#0d0b0e`** | **`73.6%`** | `3.2` | `1.6` | `8 / 8` | Pure obsidian studio void | **`#090B22`** *(Deep Midnight Void)* |
| **`#1c0b0b`** | `7.5%` | `4.6` | `7.8` | `6 / 8` | Outer bottom horizon glow | **`#0E1138`** |
| **`#2b0d0e`** | `7.1%` | `7.5` | `16.7` | `7 / 8` | Mid bottom horizon glow | **`#12154A`** *(Official Secondary)* |
| **`#491212`** | `2.9%` | `15.0` | `30.2` | `6 / 8` | Peak horizon bounce / dark tint | **`#1E1C5A`** *(Violet-Indigo Glow)* |
| **`#3a363a`** | `1.7%` | `23.3` | `2.8` | `5 / 8` | Dark glass card body / inset panel | **`#FFFFFF0E`** *(`.glass` fill)* |
| **`#595659`** | `1.5%` | `37.0` | `2.2` | `4 / 8` | Hairline UI border / secondary chrome | **`#FFFFFF21`** *(`.glass` border)* |
| **`#b62421`** | `1.2%` | `40.1` | `68.9` | `3 / 8` | Solid UI badge / desktop card fill | **`#966EFF`** *(Aurora Violet)* |
| **`#882624`** | `1.1%` | `31.2` | `48.7` | `5 / 8` | Dimmed accent glow / blurred bokeh pill | **`#3B5BDB` / `rgba(96,190,255,0.45)`** |
| **`#e8e4e5`** | `1.0%` | `91.0` | `1.6` | `4 / 8` | Crisp headlines, active captions, UI icons | **`#F2F5FF`** *(>15:1 contrast)* |
| **`#d62d29`** | `0.8%` | `47.4` | `77.7` | `3 / 8` | Neon focus outline, laser bloom, hero CTA | **`#60BEFF`** *(Cyan)* / **`#6EFFD6 → #60BEFF → #966EFF`** |
| **`#aba6a8`** | `0.5%` | `68.6` | `2.3` | `2 / 8` | Dimmed top rolling caption & metadata | **`rgba(242,245,255,0.42)`** |
| **`#d1514f`** | `0.5%` | `51.9` | `57.5` | `2 / 8` | Highlight gradient specular accent | **`#6EFFD6`** *(Mint)* / **`#FF78B4`** *(Pink micro)* |

> **Why It Works:** Because `#0d0b0e` + its three subtle dark horizon rings absorb **`91.1%`** of screen area, even a **`0.8%` area** neon stroke (`#d62d29` → `#60BEFF`/`#6EFFD6`) instantly drags the viewer's eye straight to the exact button or metric without clutter!

---

## 2. Surface, Optical Finish, Layout & Typography Metrics (`MEASURE.md`)

- **Surface & Texture:**
  - Film grain: **`none` (`0.28` levels)** — keep pure digital glass razor-clean (max optional `0.015` dither strictly to kill 8-bit gradient banding on dark radial horizon glow!).
  - Mottle: `2.92` (smooth radial falloff)
  - Vignette: **`strong` (`0.36`)** — deep edge darkening framing centered UI cards
  - Edges: **`crisp` (`sharpness 0.384`)** on focal plane vs heavy shallow-DOF bokeh on peripheral UI
  - Halftone: **`no`** · Scanlines: **`no`**
- **Lighting & Grade (`rea-video/video/look.md`):**
  - Low-light ambient void, cool-white self-illuminated UI plane (`key ratio ~1.4:1`, `0.5 stops`) over warm/tinted bottom horizon fill (mixed temperature tension: crisp cool white UI vs rich aurora/crimson floor glow).
  - Shot size split: `medium close-up 51%` / `medium shot 49%` (macro UI detail alternating with full card framing).
- **Spatial Layout (Medians across `8` hero stills):**
  - Active focal content covers **`16%`** of frame (generous negative space!)
  - Margins: **L `16%` · R `12%` · T `9%` · B `0%`** (bottom `0%` because the rolling lower-third caption + bottom horizon glow anchors the floor edge)
  - Centroid: **`[0.493, 0.601]`** (horizontally dead-center, subtly weighted below equator for grounded balance)
  - Symmetry: **`0.451`** (intentional 3D card yaw breaks rigid flat symmetry)
  - Median blocks per frame: **`5.5`**
- **Typography Scale (`88` detected text lines):**
  - **2 Strict Size Tiers** (never create a messy 6-font salad!):
    - **Title tier:** **`12.3%`** frame height (`~133 px` @ `1080p`, `8` occurrences) — bold/heavy display (`Poppins 700` or `Playfair Display 700` italic accent)
    - **Body / Caption / UI tier:** **`3.7%`** frame height (`~40 px` @ `1080p`, `80` occurrences) — crisp geometric sans (`Poppins 500–700`)
    - **Title-to-Body Ratio:** **`3.32×`**
  - Reference `packaging.md` subtitle lower-third height: **`5.2%`** (`~56 px` bounding line box @ `1080p` including ascenders/descenders).

---

## 3. Production Technique Split (`moodreel origin` vs `rea-video` Post-Review)

- **`moodreel origin` (`19` optical segments):** **`graphics 38%` / `render_3d 62%`**, **`100%` animated on ONES (`30 fps`)** during every moving segment (`0–9%` holds in UI flyovers; `55–80%` holds in opener, checklist, staccato recap cards, and outro).
  - Note why `moodreel origin` assigns `render_3d` (`three` route) to smooth-shaded tilted macro panes (`3.67–43.23s`): smooth radial bokeh + soft drop shadows produce `41–164` shaded tones per frame resembling 3D renders.
- **`rea-video` Post-Review (`--by Antigravity`, `26/26` shots eye-verified):** **`code / template render 100%`** (confidence jumped **`0.666 → 0.929`**, `9` shots reclassified `cg_3d → code_render`). For **Lumora Solid Glass**, combine `HyperFrames/CSS3D` (for crisp live text/UI) + **Blender 5.3 GPU EEVEE Vulkan** on the `2–3` flagship beveled-glass phone/slab hero beats (`#02`, `#04`, `#26`) to surpass Ref #3's flat 2.5D planes with real specular refraction!

---

## 4. Measured Virtual Camera Travel Table (`moodreel camera`)

Across `10` macro camera windows (`0.00–60.53s`), notice two decisive rules:
1. **Horizon Roll Stability:** Roll stays locked between **`-0.9°` and `+0.9°`** throughout all UI walkthroughs and montage shots (`0.00–50.10s`) — **ZERO seasick Dutch tilt**.
2. **Velocity Curve Contrast:** Feature walkthroughs glide with **`slows down` (ease-out)** or **`one pace` (linear dolly)**; checklist & climax recap shift to **`speeds up` (accelerating energy)** before settling gracefully in the outro.

| Window (s) | Travel `X` (px) | Travel `Y` (px) | Push % | Roll (°) | Turn / Yaw (°) | Tilt / Pitch (°) | Motion Shape | Dominant Action |
|---|---|---|---|---|---|---|---|---|
| `0.00–8.67` | `-300` | `-250` | **`+67.6%`** | `+0.4°` | `+10.2°` | `-8.6°` | `in and out` | Opener flare → web hero push-in → pill wall |
| `8.67–15.87` | `-744` | `-450` | **`-33.7%`** | `+0.3°` | `+24.1°` | `-15.2°` | `slows down` | 8-card grid pan → pullback to dual 3D smartphones |
| `15.87–18.07` | `-531` | `-19` | `-6.2%` | `-0.9°` | `+17.7°` | `-0.7°` | `one pace` | Pure horizontal glide across dual monitors |
| `18.07–24.53` | `+367` | `-866` | **`-49.4%`** | `-0.7°` | `-12.5°` | `-27.5°` | `one pace` | Monitor drawer → `09:41` lock screen → key matrix |
| `24.53–26.70` | `-23` | `-121` | **`+51.4%`** | `-0.1°` | `+0.8°` | `-4.2°` | `one pace` | Tight centered push-in onto admin toast CTA |
| `26.70–28.83` | `-698` | `-306` | `-32.4%` | `-0.1°` | `+22.8°` | `-10.4°` | `slows down` | Confirmation modal click → horizontal whip exit |
| `28.83–43.23` | `-1860` | `-2836` | **`-57.1%`** | `+0.3°` | **`+48.2°`** | **`-59.6°`** | `slows down` | Long continuous vertical/diagonal scroll tour (shortcuts → audio → quality → 22 languages) |
| `43.23–49.00` | `-7` | `+7` | `-8.8%` | `+0.9°` | `+0.2°` | `+0.2°` | **`speeds up`** | Locked 7-row checklist stacking into montage |
| `49.00–50.10` | `+4` | `-11` | `-15.6%` | `-0.7°` | `-0.1°` | `-0.4°` | **`speeds up`** | Locked centered staccato recap flash barrage |
| `50.10–60.53` | `+66` | `-52` | `-12.2%` | `-8.8°` | `-2.3°` | `-1.8°` | `slows down` | Final recap cards → bokeh zoom-plunge → calm CTA settle |

*(Travel coordinates normalized by `moodreel camera` over optical reference tracking; raw data stored in `moodreel_out/camera.json` and reusable JS curves in `moodreel_out/camera-data.js`.)*

---

## 5. Optical Bloom, Motion Surge & Perspective Metrics (`moodreel dossier`)

Direct measurements from `moodreel_out/dossier/DOSSIER.md` across all `10` tracked dossier windows (`glow` = highlight bloom intensity `6–24 px` outside bright edges; `surges` = peak ÷ median motion velocity; `perspective` = extra variance explained by 3D perspective fit vs flat 2D affine):

| Window (s) | Speed (`px/s`) | Surge (`×` med) | 3D Persp | Bloom (`glow`) | Chrom. Fringe (`px`) | Grain | Mean Luma (`0–255`) | Sat. Area |
|---|---|---|---|---|---|---|---|---|
| `0.00–8.67` | `148.1` | **`4.66×`** | `0.024` | **`0.328`** | `+0.022` | `0.61` | `19.1` | `2.4%` |
| `8.67–15.87` | **`396.0`** | `2.81×` | **`0.093`** | **`0.414`** | `-0.007` | `1.05` | `39.0` | `15.6%` |
| `15.87–18.07` | `339.5` | `1.50×` | `0.060` | **`0.397`** | `-0.202` | `0.66` | **`68.1`** | **`36.9%`** |
| `18.07–24.53` | `245.3` | `1.74×` | `0.026` | `0.328` | `+0.037` | `0.88` | `42.7` | `36.0%` |
| `24.53–26.70` | `141.0` | `1.80×` | `0.003` | `0.324` | `-0.038` | `1.65` | `51.9` | `30.3%` |
| `26.70–28.83` | `311.0` | `1.71×` | `0.050` | `0.279` | `-0.067` | `0.83` | `26.2` | `5.2%` |
| `28.83–43.23` | `322.1` | `2.05×` | `0.042` | **`0.440`** | `-0.002` | `0.66` | `31.7` | `4.2%` |
| `43.23–49.00` | `38.8` | **`30.81×`** | `0.054` | `0.142` | `+0.050` | `0.91` | `25.6` | `4.1%` |
| `49.00–50.10` | `140.6` | **`2595.17×`** | `0.062` | `0.190` | **`-0.245`** | `0.95` | `31.0` | `19.9%` |
| `50.10–60.53` | `40.7` | **`17.35×`** | **`0.074`** | `0.247` | **`+0.258`** | `0.71` | **`15.4`** | `2.4%` |

**Actionable Shader Takeaways:**
- **Real HDR Bloom (`0.28–0.44`):** Use multi-radius additive blur (`6px` tight core + `24px` wide aura) or WebGL2/EEVEE `Glare (FOG_GLOW)` pushing highlight values past `1.0` — avoid weak muddy single-radius drop shadows.
- **Dynamic Velocity Polarity:** Keep feature flyovers smooth (`surge 1.5–2.8×`, `140–396 px/s`), then snap abruptly to crisp hold-and-hit mechanics during the checklist (`30.81×`) and staccato montage (`2595.17×`) so the climax feels explosive by contrast!
- **Peak Chromatic Fringe (`±0.25 px` avg / `±5 px` peak 1-frame hit):** Save RGB cyan/magenta edge splits exclusively for sharp montage cuts (`48.27–50.1s` and `24.50s`), keeping calm UI windows at `<0.05 px` for effortless text legibility.

