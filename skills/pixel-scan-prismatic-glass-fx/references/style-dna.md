# Measured Style DNA (`pixel-scan-prismatic-glass-fx`)

All metrics below are directly measured by `moodreel` (`origin`, `sync`, `camera`, `dossier`, `measure`) and `rea-video` on `source.mp4` (`768×576 @ 30fps`, `45.27s`), then normalized cleanly for `16:9` (`1920×1080 @ 30fps`).

---

## 1. Color Palette & Polarity Grammar (Directly Measured via `moodreel measure`)

`moodreel measure` (`6` hero stills, `MEASURE.md`) confirmed a **2-polarity split** (`img01` flash opener vs `img02–img06` dark obsidian scan canvas), `61%` neutral dark ground, `17%` high-chroma accent area, `15.26:1` ink contrast, **strong vignette (`0.73`)**, zero grain (`0.38`), crisp edges (`0.328`), and `179.20°` horizontal streak periodicity (`16.20 px` at `1280w`, directly matching horizontal `Displacement Map +100/-200`):

| Role | Measured HEX (`moodreel`) | L* / Chroma / Area | Usage & Optical Function |
|---|---|---|---|
| **Obsidian Void Ground** | **`#121315`** (shadows `#090A0E`) | `L* 5.7`, `C 1.4`, `43.8%` | Dark-mode background canvas maximizing additive bloom contrast |
| **Dark Teal / Violet Shadow Bleed** | **`#15262B`** / **`#211A2F`** | `L* 11–14`, `C 7.7–15.1`, `13.2%` | Ambient glow spill wrapping dark UI edges near scan wave |
| **Flash Polarity Spike & White Ink** | **`#EEE7E9`** + **`#E9D2D4`** | `L* 86–92`, `15.26:1` contrast | 2–3 frame intro flash (`0.10–0.25s`, coral ghosting) + white sans setup copy |
| **Primary Scan Frontier (Cyan)** | **`#65E0E1`** / **`#49A5A5`** (`#00F2FF` HDR core) | `L* 62–83`, `C 28–35` | Leading-edge holographic glow over dark/cool zones (`Colorama` phase base) |
| **Mid-Prism Shift (Violet → Magenta)** | **`#5626DE`** → **`#823E96`** → **`#A661B7`** (`#FF3EDB` HDR) | `L* 39–52`, **`C 54–56`** | Peak chroma prismatic refraction through beveled `CC Glass` mosaic blocks |
| **High-Luma Climax & Hook Accent** | **`#FFEE22`** / **`#FF9F1C`** | HDR bloom core | Glowing italic serif punchline keywords + hot-luma `Colorama` wrap peak |

---

## 2. Measured Finish, Bloom & Motion Curves (`moodreel dossier` + `camera`)

| Shot Window | Role | Speed (px/s) | Pan Travel (px) | Zoom / Push | Surges (vs median) | Bloom Ratio (6–24px) | Chromatic Fringe | Motion Easing Shape |
|---|---|---:|---:|---:|---:|---:|---:|---|
| `0.10–2.13s` | Hero Scan #1 | `290.6` | `-519, -3` | `+6.7%/s` (`-6.5%` net) | `3.54×` | **`0.522`** | `0.063 px` | `slows down` (`ease-out`) |
| `2.13–3.53s` | AE Pull-Back | `312.1` | `-31, -21` | `-23.3%` pull | `6.97×` | `0.422` | `0.002 px` | `slows down` (`ease-out`) |
| `4.83–6.57s` | Hero Scan #2 | `551.9` | **`-1058, -5`** | `-1.1%` | `1.42×` | **`0.569`** | `0.073 px` | `one pace` (linear glide) |
| `6.57–7.60s` | Hero Scan #2 End | `232.9` | `-33, +12` | `-15.8%` | `2.78×` | **`0.586`** | **`0.132 px`** | `slows down` (`ease-out`) |
| `42.50–45.33s` | Hero Scan #3 Climax | `422.3` | **`-1139, +10`** | **`+16.6%` push** | `3.68×` | **`0.438`** | `0.010 px` | `slows down` (`ease-out`) |

### Key Takeaways for `1920×1080 @ 30fps` Adaptation
- **True HDR Bloom is Non-Negotiable:** `moodreel dossier` explicitly flagged every hero scan shot (`0.44–0.59` bloom level): *"colour past 1 and a bloom pass, not a canvas shadow."* Always render bloom in linear floating-point / 3-pass additive Gaussian buffers (`σ = 8px, 24px, 64px` at 1080p).
- **Camera Tracks Opposite the Sweep:** As the Pixel Scan wave moves **left → right**, the 2.5D tilted canvas smoothly pans **right → left** (`-519px` to `-1139px` at 768w -> scale `2.5×` to `-1300px`..`-2850px` pan or parallax drift at `1920w`) with a gentle `+10% to +16%` push-in on climax reveals so the frontier stays dynamically framed near screen center!
- **Shallow 2.5D Perspective Tilt:** Tilt the scanned plane `rotateY(-8° to -14°)` + `rotateX(4° to 7°)` with subtle edge DOF blur (top/bottom edges `2–4px` Gaussian falloff) so UI mockups, meme cards, or logos feel like physical glowing holograms in dark studio air rather than flat 2D slides.

---

## 3. Dual-Font Editorial Typography System (Measured Tiers: `17.5%` / `11.3%` / `3.5%`, Ratio `4.93×`)

1. **Setup Line (Mid Tier `~11.3%` or `40–46px` at 1080p):** Clean geometric sans-serif (`Inter SemiBold` / `Space Grotesk Medium`), `#EEE7E9`/`#FFFFFF` (`15.26:1` contrast on `#121315`), subtle dark shadow (`0 4px 16px rgba(0,0,0,0.8)`), zero pill/box.
2. **Hero Keyword Line (Top Tier `~17.5%` or `84–108px` at 1080p):** High-contrast editorial **italic serif** (`Playfair Display SemiBold Italic` / `Fraunces Italic` / `Georgia Italic`), electric yellow (`#FFEE22`) with dual-layer warm bloom (`0 0 18px rgba(255,220,0,0.85), 0 0 42px rgba(255,170,0,0.45)`).
3. **Lower-Third Narration Captions (Body Tier `3.5%` = `~38–44px` at 1080p, Safe Zone `y = 88–92%`):** Clean `Inter Medium`, `2–4` words per beat, white `#FFFFFF` with crisp dark shadow, hard/pop entrance synced to spoken stress.
4. **Rule for Meme Contest `16:9`:** Keep hero titles centered or balanced opposite the incoming scan frontier (`x = 50%`), never let typography collide with dense glowing white-hot bloom peaks (add a subtle radial dark scrim `rgba(18,19,21,0.50)` directly behind white setup words when crossing bright cyan/magenta bursts!).
