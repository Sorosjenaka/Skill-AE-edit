# Forensic Blueprint — `crimson-cinema-p5-hallway-dare-fx`

- **Source File**: `ref_dare_original.mp4` (`document_6107141477106725624.mp4`)
- **Specs**: `1080×1068` (`~1:1`), `30.00 fps` (`30/1`), `899 frames`, `29.967s` video / `30.000s` audio (AAC 44.1 kHz stereo)
- **Remake Target**: `1080×1080` (`1:1`), **`30.00 fps` CFR (`900 frames`)**, `48 kHz` stereo audio (`True Peak <= -1.0 dBFS`)

## 1. Exact Beat & Downbeat Grid (`moodreel music`, `119.085 BPM`)

- **15 Downbeats (Bar Starts, s)**:
  `[0.7506, 2.7660, 4.7814, 6.7967, 8.8121, 10.8275, 12.8429, 14.8582, 16.8736, 18.8890, 20.9044, 22.9197, 24.9351, 26.9505, 28.9659]`
- **Bar Duration**: `~2.0154s` (`4 beats` × `0.5038s` / beat)
- **Total Rhythmic Events**: `60` beats, `44` kicks, `19` snares, `103` hi-hats (`139` cuts measured by `moodreel sync`).

## 2. `rea-video` Reviewed 29-Shot Breakdown (`apply-review --by Antigravity`)

- **Act 1 (`0.00–3.43s`)**: `#01–#02` (`0.00–2.83s`) 3D crimson-velvet theater auditorium push-in → ransom-note title → white calling-card flash → crimson ink vortex; `#03` (`2.83–3.43s`) Persona 5 JRPG dialogue box intro.
- **Act 2 (`3.43–6.40s`)**: `#04–#05` (`3.43–4.77s`) Noir silhouette pull + white impact frame; `#06` (`4.77–5.30s`) B&W manga cutout over crimson + P5 stars + `DARE`; `#07–#08` (`5.30–6.40s`) Toxic-emerald (`#00E070`) paint rip + action burst.
- **Act 3 (`6.40–10.30s`)**: `#09` (`6.40–7.77s`) 3D red subway corridor dolly; `#10` (`7.77–8.30s`) 3D brutalist red/black skyscrapers + orange target rings + whip-blur; `#11` (`8.30–9.30s`) White hero silhouette vs giant full moon; `#12` (`9.30–10.30s`) Yellow concentric spiral + magenta rim-lit hero.
- **Act 4 (`10.30–13.83s`)**: `#13` (`10.30–11.77s`) P5 `CRITICAL` crimson shatter; `#14` (`11.77–12.97s`) Red/white diagonal stripe + stars → blood-red portrait; `#15` (`12.97–13.83s`) Hands finger-frame viewfinder over glowing core.
- **Act 5 (`13.83–21.73s`)**: `#16` (`13.83–19.40s`) 3D-camera B&W manga collage + selective crimson halo/blood + split-screen eyes + red cityscape + vertical character typography; `#17–#19` (`19.40–21.73s`) High-contrast ink slashes + balcony full-moon silhouette.
- **Act 6 (`21.73–27.90s`)**: `#20` (`21.73–22.20s`) RGB VHS glitch transition; `#21` (`22.20–23.23s`) 3D dark hallway push-in (`+66%/s`) under green `DARE` EXIT sign; `#22–#24` (`23.23–27.10s`) 3D gallery corridor orbit/dolly past illuminated marquee movie posters, velvet rope stanchions, 2.5D cutouts, and giant white 3D wall type (`IT'S COMING UP`); `#25` (`27.10–27.90s`) Warm cameo dissolve.
- **Act 7 (`27.90–29.97s`)**: `#26–#28` (`27.90–29.43s`) Vintage lit cinema marquee exterior (`NOW SHOWING`) + monochrome squad cutouts + poster box + speech bubble; `#29` (`29.43–29.97s`) 2.39:1 letterbox shutter closing over red dot-matrix LED text.

## 3. Key `moodreel measure` + `dossier` Metrics

- **Observed Palette (`MEASURE.md`)**: Ground `#030102` (59.3%), Deep Velvet `#180302` (14.0%), Dark Crimson `#380d0b` (7.5%), Blood Crimson `#600a04` (4.5%), Signal Crimson `#870904` (3.7%), Ink White `#cdc7c2` (12.43:1 contrast), Warm Gold Accent `#a9835e` (0.8%).
- **Origin Mix**: `93%` Three.js 3D (`three+assets`) + `7%` Canvas2D (`canvas`), `100%` animated **on ones** at `30 fps`.
- **Technique Share**: `bloom 83%`, `pan 43%`, `push-in 39%`, `3D camera 35%`, `surges 22%`, `chromatic fringe 22%`, `pull-out 17%`.
- **Motion & Physics**: Median speed `547.7 px/s` (@1920w), motion density `0.618`, median hold `0.20s`, overshoot `50–59%` (`median 10–17%`), signature curve `bezier(0.456, 0.041, 0.882, 0.131)`.
- **Atmospheric Particles**: `~350` fine dust/ember specks (`radius 1.6 px`) drifting upward at `-98.6°` (`83–299 px/s`).
- **Peak Camera Moves**: Act 1 Theater (`+14.9%/s` → `+22.1%/s`), Act 2 Paint Rip (`+41.2%/s`), Act 5 Manga Zoom (`+30.1%/s`), Act 6 3D Corridor (`+66.0%/s`, `+44.1%/s`), Act 6 Gallery Lateral Pan (`-910.3 px/s`).
- **Optical Finish & Type**: Bloom `0.518` (up to `0.82`), corner chromatic aberration `0.38–0.97 px`, grain `1.15`, ink linework `6.15 px` (`4.8–8.6 px`), Title `13.7%` H / Body `4.0%` H (ratio `3.38`).
