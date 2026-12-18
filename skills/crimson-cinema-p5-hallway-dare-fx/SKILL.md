---
name: crimson-cinema-p5-hallway-dare-fx
description: >-
  High-impact 1:1 (1080x1080 @ 30fps, 30.00s, 119.09 BPM, 15 bars, 7 acts) Crimson Cinema x Persona 5 Calling-Card x
  3D Subway & Gallery Hallway x Monochrome Manga Crimson-Splatter x Vintage Theater Marquee Showcase System
  reverse-engineered via rea-video (29 shots, multimodal reviewed) + moodreel (origin, dossier, sync, music) from
  document_6107141477106725624.mp4 ("DARE"). Features a 3D dark crimson-velvet theater auditorium push-in with ransom-note
  cutout title and JRPG dialogue box, emerald-green paint slash, 3D red-lit subway car dolly, brutalist crimson skyscraper
  city with target rings, white full-moon silhouette, neon-yellow hypnotic spiral, Persona 5 CRITICAL shatter & candy-stripe
  star wipe, 7.9s B&W ink manga sequence with selective signal-crimson highlights, RGB glitch into a 3D Three.js dark cinema
  gallery hallway with glowing EXIT sign, marquee light-bulb movie posters, velvet rope stanchions, giant 3D wall typography,
  vintage theater exterior marquee finale, and 2.39:1 letterbox LED shutter close.
---

# Crimson Cinema × Persona 5 × 3D Gallery Hallway Showcase (`crimson-cinema-p5-hallway-dare-fx`)

Reverse-engineered via **`rea-video`** (`decompose` 29 shots + multimodal visual review + `apply-review`) and **`moodreel`** (`origin` + `dossier` + `sync` + `music`) from `ref_dare_original.mp4` (`1080×1068` → crisp **`1080×1080`**, **`30.00 fps`**, **`900 frames`**, `30.00s`, **`119.085 BPM`**, 15 bars / 60 beats).

---

## 1. Visual DNA & Measured Physics (`moodreel` + `rea-video`)

- **Canvas & Cadence**: `1080×1080` (`1:1`), **`30.00 fps` CFR**, animated **on ones** (`camera=ones`, `subject=ones`), 15 strict 4-beat bars (`~2.015s`/bar @ `119.085 BPM`).
- **Render Architecture (`moodreel origin`)**: **93% Three.js 3D (`three+assets`) + 7% Canvas2D (`canvas`)** — build as a deterministic `window.renderAtTime(t)` Three.js + Canvas2D hybrid driven by `music-data.js`, rendered headlessly on Windows (`Playwright --use-angle=swiftshader`, `ffmpeg -threads 4`).
- **Surface, Post-Processing & Camera Physics (`moodreel dossier`)**:
  - **Bloom / Halation**: Strong glow (`0.38–0.82`) on bright highlights, marquee light bulbs, neon EXIT sign, yellow spiral, and white moon silhouettes — render true additive bloom pass, not flat CSS shadows.
  - **Chromatic Aberration**: Corner RGB fringe (`0.38–0.97 px`) on cinema theater push-in, manga collage zoom, 3D hallway push-in, and marquee exterior.
  - **Ink & Grain**: Crisp comic/manga ink linework (`4.8–8.6 px`), subtle film/print grain (`0.6–2.1`).
  - **Camera Surges**: Median speed `450–764 px/s` with punchy `1.6x–4.9x` motion surges locked to kicks/snares; dramatic 3D push-ins (`+15%/s` in theater, `+30%/s` in manga climax, **`+66%/s`** down the 3D gallery corridor, **`-910 px/s`** lateral camera sweep across illuminated posters!).
- **Locked Palette (HEX)**:
  - Void Obsidian `#08080A` · Theater Velvet `#4A0D12` · Signal Crimson `#D91424` / `#E60012`
  - Chalk Manga White `#F5F3EE` · Ink Black `#0E0E12`
  - Toxic Emerald Slash `#00E070` · Hypnotic Sun Yellow `#F7D61E` · Hot Magenta Rim `#F222A8`
  - Exit Sign Neon Green `#18F078` · Marquee Warm Bulb Gold `#FFCF6E`

---

## 2. Exact 7-Act Beat-Locked Architecture (`119.085 BPM`, 30.00s @ 30fps)

| Act | Timecode | Downbeats | Set Piece & Mechanics | Camera & Transitions |
| :--- | :--- | :--- | :--- | :--- |
| **Act 1** | `0.00–3.43s` | `0.75s`, `2.77s` | **3D Cinema Theater + P5 Ransom Title + JRPG Dialogue Box** | 3D auditorium (crimson seats + pin-spot ceiling + seated hero back) pushes into screen → ransom-note brand title + emblem → white paper calling-card flash (`1.45s`) → crimson concentric vortex + skewed Persona 5 JRPG dialogue box introducing lead hero + mascot (`1.95–3.43s`). |
| **Act 2** | `3.43–6.40s` | `4.78s` | **Noir Pull-Flash → B&W Manga Star Cutout → Emerald Paint Slash** | Obsidian noir silhouette → white impact flash (`4.5s`) → B&W manga hero over signal crimson + P5 stars + angled headline (`4.8–5.3s`) → explosive toxic-emerald (`#00E070`) paint rip into full-color action burst (`5.3–6.4s`). |
| **Act 3** | `6.40–10.30s` | `6.80s`, `8.81s` | **3D Red Subway + Brutalist City + Full-Moon Silhouette + Yellow Spiral** | 3D crimson-lit subway car corridor with white doors & glowing yellow emblem (`6.4–7.3s`) → 3D brutalist red/black skyscrapers w/ orange target rings + bold white brand word (`7.3–8.3s`) → white hero silhouette against full moon (`8.3–9.3s`) → neon-yellow concentric spiral + magenta rim-lit hero (`9.3–10.3s`). |
| **Act 4** | `10.30–13.83s` | `10.83s`, `12.84s` | **P5 `CRITICAL` Shatter + Candy-Stripe Star Wipe + Finger Viewfinder** | Crimson shattered-glass `CRITICAL` burst (`10.3–11.3s`) → white/red diagonal stripe wipe + P5 stars → blood-red tinted hero portrait (`11.3–12.3s`) → psychedelic RGB energy framed inside two hands forming a cinema viewfinder (`12.3–13.8s`). |
| **Act 5** | `13.83–21.73s` | `14.86s`, `16.87s`, `18.89s`, `20.90s` | **Monochrome Ink Manga + Selective Crimson Centerpiece** | 7.9s rapid beat-synced B&W ink manga panels in 3D camera space with selective Signal-Crimson halos, vertical split-screen close-up eyes (`15.0s`), red city skyline (`16.5s`), vertical character name typography (`17.5s`), action slashes (`19.5s`), and balcony hero before glowing white full moon (`21.0s`) → **RGB Glitch / VHS Tear (`21.5s`)**. |
| **Act 6** | `21.73–27.90s` | `22.92s`, `24.94s`, `26.95s` | **3D Dark Cinema Gallery Hallway Fly-Through (Showstopper!)** | Real Three.js 3D corridor push-in (`+66%/s`) under glowing green EXIT sign (`22.0s`) → sweeping 3D dolly/orbit past illuminated Hollywood marquee light-bulb movie posters, gold stanchions & red velvet ropes with 2.5D character cutouts standing beside their own posters (`23.2–25.0s`) → giant bold white 3D wall typography (`IT'S COMING UP` / brand tagline, `25.0–26.9s`) → warm cameo dissolve (`27.1–27.9s`). |
| **Act 7** | `27.90–30.00s` | `28.97s` | **Vintage Cinema Marquee Exterior + 2.39:1 Letterbox Shutter Close** | Glowing red/amber bulb theater marquee (`NOW SHOWING / BRAND × SQUAD`) over monochrome squad cutouts + poster box + comic speech bubble (`27.9–29.4s`) → cinematic letterbox shutter closing down to a horizontal slit over red dot-matrix LED brand title + hero silhouette (`29.4–30.0s`). |

---

## 3. Character & Brand Integration Guidelines

- **Diegetic Brand Lock**: Embed the client's logo & wordmark natively on: (1) Cinema screen ransom-note opener + calling card (Act 1), (2) Subway overhead emblem & brutalist skyscraper typography (Act 3), (3) Illuminated marquee posters inside the 3D gallery corridor (Act 6), (4) Vintage theater marquee (`NOW SHOWING / OPTIMUM × SQUAD`) & closing LED dot-matrix slit (Act 7).
- **Character Variety & Zero Static Pose Recycling**:
  - Ideal cast size: **4–6 characters** (each appearing across distinct thematic acts with **unique poses** and **zero boring front-standing default poses**).
  - Automatically stylize character cutouts per act (full-color vibrant in Acts 1/3/6, high-contrast B&W ink halftone + crimson rim in Acts 2/5/7, magenta rim-lit in Act 3 spiral, red-tinted in Act 4) so characters look 100% native to every visual world.

See `references/forensic_blueprint.md` for complete 119.085 BPM beat grid, onset timestamps, and 29-shot reviewed timeline.
