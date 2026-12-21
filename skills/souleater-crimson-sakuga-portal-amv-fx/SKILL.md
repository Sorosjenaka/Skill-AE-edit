---
name: souleater-crimson-sakuga-portal-amv-fx
description: >-
  Production-verified & user-ACC'd 16:9 (1920x1080 @ 30fps ALWAYS, 16-bit, 11.533s seamless infinite CRT loop,
  114.5 CPM, ~178/89 BPM Hip-Hop) Gothic-Crimson Anime Sakuga, 2.5D/3D Three.js r187 Multi-Plane Parallax,
  Iris-Pupil & Mouth Portal Match-Cuts, Bold Kinetic Brand Typography, Zero-Hole Matted 5-Cast Seinen Cutouts,
  Yellow DANGER-Tape Barrel Gunshot Finale & CRT Horizontal Slit Loop system for Adobe After Effects 2026 + AE Studio 40-Dept SDK v4.0.
---

> **AE Studio · 30 fps** — Perlakukan timing asli di bawah sebagai referensi. Konversi waktu ke frame master dengan pembulatan dari detik × 30. Untuk skrip lama, periksa FPS, jumlah frame, cue audio dan durasi ekspor pada salinan sebelum render.

# Soul Eater Crimson Sakuga Portal AMV System (`souleater-crimson-sakuga-portal-amv-fx`)

Reverse-engineered via `rea-video` + `39-style-autopsy-cloner-engine` (`style_fingerprint.json`) and **production-verified through full Optimum V3 Clean ACC** (`Optimum_SoulEater_Banger_AE2026_1080p_30fps.mp4`, `1920×1080 @ 30fps`, `16-bit`, `11.533s`, `105 AE layers`, `BLACKDETECT=0`, `FREEZEDETECT=0`, `I=-14.6 LUFS`, `TP=-2.9 dBFS`).

## 1. Core DNA & Production-Locked Specs
- **Mandatory Spec**: `1920×1080 @ 30fps` (**PERMANENT 30 FPS LOCK — NEVER 60 FPS!**), `16-bit` Adobe After Effects 2026, `11.533s` (`346 frames`) seamless infinite CRT slit loop, **ZERO `ADBE Fractal Noise`**.
- **Pacing**: `17` core shots (`114.5 CPM`, average shot `0.33s–0.70s`, plus 1 centerpiece `1.66s` continuous match-cut chain at `4.37–6.03s`).
- **Audio Lock**: Exact original hip-hop track (`48 kHz` stereo) layered cleanly with explicit `earshot` SFX IDs (`sound=slam/title`, `sound=whoosh/blade`, `sound=whoosh_fast/crisp`, `sound=shutter/film`, `sound=shot/heavy` at `10.73s`). Broadcast limiter: `-af "highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false"`.
- **Palette Polarity (`dark_obsidian` + Curated Per-Beat Chromatic Shifts)**:
  - Deep Obsidian Base: `#0A0B0E`
  - Signal Crimson Core: `#C81E1E` / `#EF4444`
  - Moon / Acid Gold: `#E6B81A` / `#F5A623`
  - Nocturnal Gothic Indigo: `#262D56`
  - Neon Magenta Flash: `#D926A9`
  - Xerographic Paper / Ink Impact: `#EAE5D9` / `#0C0C0E`

## 2. Hard Production Lessons & Pitfalls (NEVER REPEAT!)
1. **NO Unsolicited Extended Outro Act**: Keep the tight `11.533s` seamless CRT infinite loop (`0.00s <-> 11.533s`). Adding a separate slow SaaS outro kills the AMV loop energy.
2. **NO Cheap Procedural 2D Cel PNG Overlays**: Never overlay Python-drawn cartoon slash arcs or pink bubble clouds (`cel_01..cel_04`) over high-craft dark-seinen art — they clash horribly and cause double `BANG!` artifacts on the finale gunshot. Stick to native AE 16-bit vector `PRECOMP_SAKUGA_SPEEDLINES` (`posterizeTime(15)`), AE 16-bit `ADBE Glo2` muzzle flashes (`FX_GUNSHOT_WHITE_CORE` + `FX_GUNSHOT_ORANGE_SHOCK`), `ADBE Wave Warp` wind flutter, `ADBE Echo` speed trails, and Three.js r187 3D worlds.
3. **NO Forced Corner Logo on the Cannon Finale (`10.27–11.533s`)**: Keep Shot `#16–#17` pure cannon recoil + `bg_05_danger_tape_finale.mp4` + CRT close. Put the official uniform-scaled brand wordmark cleanly in the Opening Split Title Banner (`0.13–0.49s`), plus bold legible kinetic headlines on impact beats (`Arial-Black` 94px + 7px obsidian stroke + crimson/cyan/gold vertical bar + `SegoeUI-Bold` 28px sub-label — `RLNC`, `ZERO REDUNDANCY`, `MUMP2P · 60X`, `SUB-MS`).
4. **Zero-Hole Cutout Matting (`scripts/matte_and_qc.py`)**:
   - Exterior white-background floodfill must be tight (`min_ch >= 243 & s <= 10`) so glowing pink/white blade edges are never chewed.
   - Protect white character dome heads (`Optimum`, `Sunday`) and small glowing eyes (`Flash` area `< 900`) with explicit bounding-box + dark-ring checks (`ring_mean_v < 158`), while clearing ALL trapped interior white pockets inside lightning/arm/scarf loops.
   - Verify every cutout zoomed-in on a dark obsidian test grid before AE import.
5. **No Solid White 3D Torus Behind Cutouts**: In `bg_04_fisheye_night_city.mp4`, use translucent additive cyan/crimson energy ribbons — never an opaque white ring that looks like an un-matted white cutout hole behind a character's arm.
6. **Re-Lock `30 FPS` After `AEStudio.QA.run(comp)`**: Always execute `comp.frameRate = 30; comp.duration = 11.5333; app.project.bitsPerChannel = 16;` right before `app.project.save()` and `comp.openInViewer();`.

## 3. Signature Visual Mechanics (V3 Verified)
1. **CRT Horizontal Slit Infinite Loop (`0.00–0.16s` & `11.40–11.533s`)**: Top/bottom eyelids snap open/shut around a glowing 4px white horizontal scanline (`ADBE Glo2`), opening into the uniform-scaled Official Wordmark Split Title (`0.13–0.49s`).
2. **Dead-Center Eye-Pupil Portal Zoom-Out (`5.15–5.66s`)**: `PRECOMP_MURIEL_EYE_PORTAL` masks the live spinning 3D gothic moon city strictly inside Muriel's black circular iris (`[1085, 530]`, `sr=340`, `34%` scale, `SCREEN` blend) and pulls camera out `440% -> 100%`.
3. **Negative-Space Contrast Resets (`6.03–6.14s` & `9.91–10.27s`)**:
   - `6.03s`: Cream paper flash with a single black crescent ink arc (`Trim Paths`) before Flash's 3D crimson/cobalt vortex dive.
   - `9.91s`: Stark B&W manga impact panel -> blood-red mouth portal zoom (`10.16–10.27s`).
4. **3D Fisheye Curved Night City + Aerial Spin (`8.37–9.10s`)** & **Acid-Gold Sprint + `ADBE Echo` (`7.70–8.37s`)**.
5. **Criss-Crossing 3D `DANGER` Tape + Barrel-to-Lens Gunshot (`10.27–11.533s`)**: Three.js r187 `bg_05_danger_tape_finale.mp4` + 3D recoil kickback + 16-bit white/orange additive gunshot flash synced to `10.73s` -> seamless CRT shutter close.

## 4. AE Studio 40-Department Routing
- **Core**: `00` (SDK & QA Linter, locked `30fps` / `16-bit`), `02` (3-Tier Camera Rig + Beat-Locked Damped Shake), `08` (16-bit Multi-Glow + `2.8%` Mono Film Grain Layer #1 + Vignette), `12` (`ADBE Tile 260 Mirror Edges` Whip-Pan), `18` (Bold Kinetic Headlines), `26` (`CC Light Sweep` Rim Lighting), `34` (15fps Posterized Speedlines & Damped Camera Expressions).

## 5. Bundled Production Scripts
- `scripts/build_optimum_souleater_banger_v3_clean.jsx` — Complete production-verified `105-layer` AE 2026 builder (`11.533s @ 30fps`, 16-bit).
- `scripts/render_and_mux_banger.ps1` — `aerender.exe` (`H.264 15 Mbps` intermediate) -> FFmpeg broadcast mux (`CRF 17`, `48 kHz`, `alimiter=0.72`) -> Hard-Gate QC (`ffprobe`, `blackdetect`, `freezedetect`, `ebur128`, 3 contact sheets + loop GIF) -> automatic `try/finally` temp & AE cache cleanup.
- `scripts/matte_and_qc.py` — Tight floodfill + dark-ring enclosed-hole removal + head/eye guard matting script.
