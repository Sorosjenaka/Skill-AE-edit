# Forensic Blueprint — `jpop-popbrutalist-rubik-totem-uno-fx`

- **Source File**: `ref_original.mp4` (`document_6107141477106725623.mp4`)
- **Specs**: `576×576` (`1:1`), `23.976 fps` (`24000/1001`), `367 frames`, `15.307s` video / `15.372s` audio (HE-AACv2 44.1 kHz stereo)
- **Remake Target**: `1080×1080` (`1:1`), `23.976 fps` (or `24 fps`), `48 kHz` stereo audio (`-14 LUFS`, `TP <= -1.0 dB`)

## 1. Exact Beat & Downbeat Grid (`moodreel music`, `139.976 BPM`)

- **Downbeats (Bar Starts)**:
  - Bar 1: `0.3207s`
  - Bar 2: `2.0353s`
  - Bar 3: `3.7499s`
  - Bar 4: `5.4645s`
  - Bar 5: `7.1791s`
  - Bar 6: `8.8936s`
  - Bar 7: `10.6082s`
  - Bar 8: `12.3228s`
  - Out-Hit: `14.0374s`
- **All 36 Beats (s)**:
  `[0.3207, 0.7494, 1.1780, 1.6067, 2.0353, 2.4639, 2.8926, 3.3212, 3.7499, 4.1785, 4.6072, 5.0358, 5.4645, 5.8931, 6.3218, 6.7504, 7.1791, 7.6077, 8.0363, 8.4650, 8.8936, 9.3223, 9.7509, 10.1796, 10.6082, 11.0369, 11.4655, 11.8942, 12.3228, 12.7514, 13.1801, 13.6087, 14.0374, 14.4660, 14.8947, 15.3233]`
- **Strong Kick Onsets (s)**:
  `0.325, 0.766, 1.173, 2.020, 3.750, 5.457, 7.175, 8.034, 8.452, 8.882, 10.600, 12.307, 14.037, 14.466`
- **Strong Snare Onsets (s)**:
  `0.743, 3.309, 4.180, 5.027, 6.745, 8.441, 9.323, 10.170, 11.877, 12.748, 13.607`

## 2. `rea-video` Reviewed Shot Table (11 Shots, `apply-review` Merged)

| Shot | Timecode (s) | Frames (@23.976) | Reviewed Type | Visual Content |
| :--- | :--- | :--- | :--- | :--- |
| `#01` | `0.000–0.751` | `0–17` | `code_render` (0.94) | Purple `#B062F4` flash → Orange `#E88A24` grid + 3D flipping `大` + white impact frame |
| `#02` | `0.751–1.168` | `18–27` | `code_render` (0.94) | Purple `#B062F4` grid + `大` shifts left, 3D flipping `丈` + white impact frame |
| `#03` | `1.168–1.960` | `28–46` | `code_render` (0.92) | Orange `#E88A24` grid + full 3D extruded `大丈夫` (Red/Yellow/Red) + wireframe boxes |
| `#04` | `1.960–5.255` | `47–125` | `code_render`+`cg_3d` (split @ `3.46s`) | Dark grid flash → Cream grid + `もう/って` + 3D Rubik's cube + pixel bubbles → Continuous vertical pole-pan onto Yellow diagonal grid + Street-Sign Totem |
| `#05` | `5.255–6.924` | `126–165` | `code_render`+`photo` (0.88) | 3-band curtain wipe (yellow/red/white) → Windows XP Bliss hill + 3 stacked cards + pixel `[X]`/lightbulb/`!` → Whip-zoom blur exit |
| `#06` | `6.924–8.383` | `166–200` | `cg_3d` (0.89) | Dark charcoal checkerboard + 4 curved UNO ribbons + 3D spinning UNO Wild Card stack + extruded yellow `なんかない` |
| `#07` | `8.383–10.302` | `201–246` | `cg_3d` (0.92) | Grayscale UNO Reverse Card (`⇄`) spin-flip → Dark grid flash (`8.88s`) → Cycle 2 Cream grid + 3D Rubik's cube + pixel bubbles |
| `#08` | `10.302–11.428` | `247–273` | `code_render` (0.88) | Cycle 2 continuous vertical pole-pan down onto Mustard-Yellow Street-Sign Totem |
| `#09` | `11.428–12.387` | `274–296` | `code_render` (0.88) | Cycle 2 Street-Sign Totem zoom/parallax → 3-band yellow/red/white curtain wipe upward (`12.30s`) |
| `#10` | `12.387–13.764` | `297–329` | `code_render`+`photo` (0.86) | Cycle 2 Windows XP Bliss hill + 3 stacked cards + pixel stickers → Rotational whip-zoom blur exit (`13.72s`) |
| `#11` | `13.764–15.307` | `330–366` | `code_render` (0.87) | Hard cut to pure black `#000000` hold (`1.54s` audio resolve tail) |

## 3. `moodreel measure` Metrics

- **Observed Palette**: Ground `#d3cac0`, Ink `#232020` (9.99:1), Accent `#e303ce`, Blue `#5476ea`, Green `#2dac54` / `#709928`, Yellow `#e7ec38`, Purple `#7520c9`.
- **Surface**: Grain `0.42` (none), edges crisp (`0.388`), line width `8.34px` @ 1920w (`4.7px` @ 1080w), glow `0.52`, pixel-art ratio `25%` (`288px` native width, `0%` dither).
- **Layout**: Content fill `79%`, centroid `[0.496, 0.498]`, symmetry `0.793`, centered alignment.
- **Type Scale**: Title `20.5%` H, body `12.7%` H (ratio `1.61`), micro `5.0%` H.
- **Motion**: `85%` Three.js 3D + `15%` Canvas 2D (`origin`), `on ones`, median speed `335.1 px/s` @ 1920w, surges `58%`, 3D camera `33%`, push-in `17%`, pan `8%`.
