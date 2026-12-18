# Quantitative Style DNA — `obsidian-glass-ai-agent-launch-fx`

> **Source measured:** `_refs\ref04_122233\source.mp4` (`video_2026-12-07_12-22-33.mp4`, `1024x576` `16:9`, `30.00 fps`, `810` frames, `27.00s`, SHA-256 `834651f6d28c1e012fab3647110e67713f31fde0d9510fe3b6e916819e738e4b`).
> **Measurement tools:** `moodreel measure` (12 hero PNG stills across beats 1–12), `moodreel origin`, `moodreel sync`, `moodreel camera`, `moodreel dossier`, Pillow 6-color MEDIANCUT quantization, and targeted peak-chroma NumPy pixel sampling.

---

## 1. Master Color System (`moodreel measure`, 12 Hero Stills)

- **Polarity:** Ultra-deep obsidian void (**`87%` neutral area**, **`7%` saturated area**, mean chroma **`4.6`**).
- **Hue discipline:** Strictly **`2` hue families** (`indigo-violet` + `neon mint-emerald`), **`5` chromatic colors** total — never introduce rainbow clutter.
- **Primary ground:** `#040404` (`L* 1.1`, chroma `0.2`, **`84.9%` area**, present in **`12 / 12`** sampled stills; pure `#000000` in unlit upper canvas regions).
- **Primary ink:** `#EFF1EE` (`L* 94.9`, chroma `1.3`, **contrast `18.05:1`** vs ground).
- **Peak climax accent:** **`#7CF374`** (`L* 86.9`, chroma **`77.1`**, **contrast `14.58:1`** vs ground).

| HEX | Area (%) | `L*` | Chroma | Refs | Functional Role |
|---|---:|---:|---:|---|---|
| `#040404` | `84.9%` | `1.1` | `0.2` | `12 / 12` | Primary obsidian void canvas |
| `#18182D` | `4.0%` | `9.2` | `15.7` | `3 / 12` | Deep bottom-edge horizon falloff |
| `#3C3E90` | `3.0%` | `30.3` | `52.4` | `3 / 12` | Mid bottom-edge indigo aurora wash |
| `#26265C` | `2.6%` | `18.3` | `36.5` | `3 / 12` | Secondary indigo aurora gradient stop |
| `#1C311B` | `1.2%` | `18.1` | `18.4` | `2 / 12` | Code-diff added line background band |
| `#5559B5` | `0.6%` | `42.0` | `54.8` | `1 / 12` | Bright aurora core / violet UI highlight |
| `#454448` | `0.6%` | `29.2` | `2.6` | `3 / 12` | Glass card elevated border / secondary grey |
| `#EFF1EE` | `0.3%` | `94.9` | `1.3` | `1 / 12` | Crisp hero typography & icon strokes |
| `#7CF374` | `0.3%` | `86.9` | `77.1` | `1 / 12` | Emerald Approve sweep & metric burst |
| `#8D8D90` | `0.3%` | `58.6` | `2.1` | `1 / 12` | Muted metadata, labels, inactive UI copy |
| `#2E2E2F` | `0.3%` | `18.9` | `1.0` | `1 / 12` | Dark frosted-glass panel body fill |
| `#3B6736` | `0.2%` | `39.6` | `35.2` | `1 / 12` | Emerald glow mid-falloff halo |

### Per-Keyframe 6-Color Quantization & Peak-Chroma Sampling

| Still (`key_frames/`) | Time | Top Quantized HEX Distribution (MEDIANCUT) | Targeted Peak-Chroma / Semantic Sample |
|---|---:|---|---|
| `01_orbit_carousel.png` | `1.50s` | `#000000(79%) \| #0E0D0E(7%) \| #010001(7%) \| #020202(4%) \| #5C5C60(4%)` | Pure monochrome ring + `#FFFFFF` hero text |
| `02_aurora_toast_stack.png` | `6.00s` | `#000000(37%) \| #09080D(19%) \| #252548(15%) \| #14141E(15%) \| #454687(12%) \| #010003(2%)` | Aurora peak-sat median: **`#4A4EBE`** |
| `03_glass_prompt_box.png` | `11.20s` | `#000000(36%) \| #141425(22%) \| #3D3E8A(14%) \| #25255C(14%) \| #08070D(11%) \| #010003(3%)` | Prompt/aurora peak-sat median: **`#464AB7`** |
| `10_send_btn_macro.png` | `12.80s` | Macro violet orb crop (`130,768` violet px) | `p50 = #494DA1` \| **`p90 = #8384E2`** |
| `04_agent_shimmer_card.png` | `15.00s` | `#000000(84%) \| #121113(6%) \| #565559(3%) \| #201F21(3%) \| #000002(3%) \| #080708(1%)` | Muted obsidian glass shimmer card |
| `05_code_diff_split.png` | `17.00s` | `#040404(42%) \| #212A1D(24%) \| #070405(15%) \| #010101(14%) \| #040403(3%)` | Green band **`#1D341C`** \| Red band **`#432223`** \| Syntax peak **`#AC616D`** |
| `08_approve_emerald_wave.png` | `21.95s` | Full emerald wave (`34,139` green px) | **`p50 = #7BF273`** \| **`p90 = #8DFF86`** |
| `06_emerald_metric_bars.png` | `23.10s` | `#000000(59%) \| #101010(18%) \| #020001(10%) \| #030303(10%) \| #474747(3%)` | Specular bloom core **`#E9FFEC`** (`#E8FADF` highlight) |
| `09_metric_bars_peak.png` | `23.80s` | Settled emerald bar (`6,061` green px) | **`p50 = #66C060`** \| **`p90 = #72D66D`** |
| `07_logo_watermark.png` | `26.20s` | `#000000(94%) \| #020202(2%) \| #080808(1%) \| #929292(1%) \| #010000(1%)` | Crisp white mark + `~4%` giant ghost outline watermark |

---

## 2. Surface Finish & Glass Optical Spec

- **`moodreel measure` surface readings:**
  - **Grain:** `none` (`0.17` levels) on stills (note: `dossier` reads `0.8233–0.995` temporal compression noise in compressed `576p` H.264 gradients — always apply subtle `0.5–1.0%` 8-bit anti-banding dither in `1080p` radial aurora gradients!).
  - **Mottle:** `3.50` ("blotchy") — driven intentionally by **soft radial aurora washes** and **`3.5×` Gaussian-blurred ghost echoes** (`blur(24px)`).
  - **Vignette:** `none` (`0.00`) — outer edges are already pure `#000000` obsidian void.
  - **Edge sharpness:** `crisp` (`0.399`), **zero halftone**, **zero scanlines**.
  - **UI line cadence:** horizontal edge spacing `27.50 px` (at `1280px` width), running `0.60°` (strictly horizontal code/list UI rows).
- **Frosted glass stack (1080p production):**
  - Fill: `rgba(22, 23, 28, 0.85)` (Lumora: `#FFFFFF0E` over `#090B22` / `#12154A`).
  - Hairline rim: `1px solid rgba(255, 255, 255, 0.12)` (Lumora: `#FFFFFF21`), optional top specular highlight `inset 0 1px 0 rgba(255, 255, 255, 0.18)`.
  - Backdrop blur: `backdrop-filter: blur(14px) saturate(140%)`.
  - Corner radius ladder: `4px` inline pills / code badges -> `10px` icon tiles -> `16px` toast/prompt cards -> `999px` Approve pill & Send orb.

---

## 3. Layout & Negative-Space Geometry

From `moodreel measure` (medians across 12 stills):
- **Active content coverage:** **`5%`** of frame — extreme Silicon Valley negative-space discipline (`95%` breathing room / glow!).
- **Margins:** Left `16%`, Right `18%`, Top `39%`, Bottom `20%` (smallest margin `9%`).
- **Optical centroid:** **`[0.486, 0.530]`** (horizontally centered, slight `3%` downward pull balanced against the bottom-edge aurora wash).
- **Symmetry:** `0.546` | **Median visual blocks:** `3.0` | **Dominant alignment:** `left` inside cards, `center` on full-canvas headlines.

---

## 4. Typography Hierarchy (`78` Measured Text Lines)

- **Extreme display-to-body ratio:** **`10.28×`** (`29.3%` macro title line height vs `2.9%` micro UI body height!).
- **Size tiers (% of frame height — translate directly to `1080px` height):**
  - **Tier 1 (Macro Typewriter / Hero Countdown):** `29.3%` (`~316px` @ 1080p) `×1` — e.g., `"Merge al|"` at `10.80s`.
  - **Tier 2 (Mega Climax Metric):** `24.0%` (`~259px` @ 1080p) `×1` — e.g., `"0.8s"` countdown roll.
  - **Tier 3 (Section Hero Headline):** `13.2%` (`~143px` @ 1080p) `×1` — e.g., `"Feedback"`, `"One fix. Shipped."`.
  - **Tier 4 (Card Titles / Metric Callouts):** `7.8%` (`~84px` @ 1080p) `×12` — e.g., `"Connected."`, `"18x faster"`, `"✓ Approve"`.
  - **Tier 5 (UI Micro-Copy / Code Diff):** `2.9%` (`~31px` @ 1080p) `×63` — crisp regular weight, zero sub-`14px` blur!
- **Ghost-echo backing layer:** Clone Tier 3 / Tier 2 headline at **`scale(3.5)`**, `filter: blur(24px)`, `opacity: 0.08`, centered behind primary white text (`M1` opener `0.0–1.0s` & `M8` countdown `22.5–23.0s`).
- **Tracking:** `-0.035em` on Tier 1–3 display sans; `0` on UI body; `font-variant-numeric: tabular-nums` mandatory on `14.6s -> 0.8s` countdown!

---

## 5. Motion, Cadence & Beat-Sync Forensics (`moodreel origin / sync / camera / dossier`)

### A. Production Route & Animation Cadence (`moodreel origin`)
`6 shots, 27.0s: graphics 90%, render_3d 10%` — **100% animated on ONES (`30 fps`, zero twos stutter!)**:

| Shot | Window (s) | Kind | Holds | Camera On | Subject On | Flat / Shading Note | Recommended Route |
|---:|---|---|---:|---|---|---|---|
| `0` | `0.00–9.13` | `graphics` | `0%` | `ones` | `ones` | Flat fills `78%`, `13` colors | `canvas` / HyperFrames |
| `1` | `9.13–10.90` | `graphics` | `6%` | `ones` | `ones` | Flat fills `69%`, `28` colors | `canvas` / HyperFrames |
| `2` | `10.90–13.50` | `render_3d` | `1%` | `ones` | `ones` | Smooth shading `69%`, `49` colors (aurora + glowing 3D Send orb) | `three` / Blender EEVEE / CSS 3D |
| `3` | `13.50–15.37` | `graphics` | `36%` | `-` (locked) | `ones` | Flat fills `86%`, `3` colors (`"Working..."` calm shimmer hold!) | `canvas` / HyperFrames |
| `4` | `15.37–21.07` | `graphics` | `11%` | `ones` | `ones` | Flat fills `68%`, `26` colors (code diff + split chat) | `canvas` / HyperFrames |
| `5` | `21.07–27.00` | `graphics` | `20%` | `ones` | `ones` | Flat fills `96%`, `1` dominant color (Approve -> bars -> logo) | `canvas` / HyperFrames |

### B. Music-Cut Synchronization (`moodreel sync`)
- **Detected impulse/cut transitions:** **`49` micro-cuts/impulses at `30 fps`**, **`120.601 BPM`** (corroborates `rea-video` `120.2 BPM`, `F major`, `15 frames/beat`).
- **Snare-lock law:** **`25%` of visual punches land within `±1 frame` (`±33ms`) of the snare (random chance = `2%`), median offset `-3 ms`!**
- **Production rule:** Snap **scale match-cuts** (e.g., `10.80s -> 10.90s` `~6×` pullback from `"Merge al|"` into full prompt card), **Approve press/wave (`21.8s–21.9s`)**, and **metric countdown impacts** to **snare beats `-3 ms` (0 to -1 frame early)** for razor-tight tactile feel!

### C. Camera Trajectory & Surge Ratio (`moodreel camera` + `moodreel dossier`)

| Window | Travel `(x, y)` | Push % | Roll (`°`) | Turn / Tilt (`°`) | Speed (`px/s`) | **Surges (`×` median)** | Perspective | Glow | Fringe (`px`) | Luma | Highlights | Saturated |
|---|---|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `0.00–10.63s` | `(-894, -1319)` | `-40.0%` | `+3.0°` | `+28.3° / -38.4°` | `338.8` | **`2.23×`** | `0.051` | `0.1204` | `-0.0183` | `15.00` | `0.0092` | `0.0754` |
| `10.63–27.07s` | `(-1604, -1022)` | `-57.8%` | `-19.5°` | `+44.0° / -31.6°` | `264.6` | **`4.26×`** | `0.035` | `0.0833` | `-0.2220` | `12.75` | `0.0120` | `0.0281` |

- **Surge-and-Hold Signature:** Motion peaks at **`2.23×`** median in Act 1 (continuous fluid orbit/toast glide) and spikes to **`4.26×`** median in Act 2 (*"moves start and land on events, hold between"* — snappy UI state transitions followed by crisp readable holds so viewers actually read `"247 duplicate reports"`, `sync.ts` diff, `"✓ Approve"`, and `"18x faster"`!).
- **Subtle optical fringe:** Virtually zero in Act 1 (`-0.018 px`), micro chromatic fringe **`-0.222 px`** during high-contrast emerald/white Act 2 snaps — keep chromatic aberration ultra-restrained (`<= 0.5 px` @ 1080p!).
- **Dark-room exposure discipline:** Mean frame luma stays **`12.75–15.00 / 255`** (`5–6%` brightness!), letting small specular highlights (`0.9%–1.2%` of pixels) punch like OLED cinema!

---

## 6. Direct Adaptation Mapping -> **Lumora (`@trylumora`) Solid Glass**

| Measured Axis | Reference (`ref04_122233`) | **Lumora Solid Glass (`1920x1080 @ 30fps`)** |
|---|---|---|
| Ground (`~85%` area) | `#040404` / `#000000` | `#090B22` (deep space obsidian) + `#040512` edges |
| Aurora horizon (`~10%` area) | `#18182D -> #26265C -> #3C3E90 -> #5559B5` | `#12154A -> #966EFF -> #60BEFF -> #6EFFD6` |
| Glass surface | `#2E2E2F` / `rgba(22,23,28,0.85)`, `1px #FFFFFF1F` | `#FFFFFF0E`, `blur(14px)`, `1px #FFFFFF21` + Blender 5.3 subtle bevel slab |
| Climax sweep accent (`0.3%` area) | `#7CF374` (`L* 86.9`, chroma `77.1`) | **`#6EFFD6`** (Lumora Aurora Mint — identical OLED pop!) |
| Secondary warm alert | `#432223` / `#AC616D` | `#FF78B4` (Rose) / `#FFC86E` (Amber) |
| Primary ink (`18:1` contrast) | `#EFF1EE` / `#FFFFFF` | `#FFFFFF` |
| Type stack (`10.3×` tier contrast) | Inter / Geist (`-0.035em`) | **`Poppins` (`400–700`)** + **`Playfair Display` (`600–700` italic hero keyword)** |
| Audio mastering target | Source clipped `0.0 dBFS` / `-10.5 dBFS` | **`-14.0 LUFS` integrated, `TP <= -1.0 dBTP`**, `48 kHz / 192k AAC` |
