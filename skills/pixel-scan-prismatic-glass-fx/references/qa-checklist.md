# Zero-Defect QA Hard Gate Checklist (`pixel-scan-prismatic-glass-fx`)

Never declare a Pixel Scan video or transition clip complete until EVERY gate passes:

## Checkpoint 1 — Assets, Cutouts & Brand Purity
- [ ] **16:9 `1920×1080` Canvas & `30fps` Locked:** Source UI plates, 3D renders, and character PNGs sized cleanly (`>= 1080p`) so scaling/tilting never blurs.
- [ ] **ZERO Optimum Leakage:** Verify `0` Optimum characters, logos, filenames, or template copy anywhere in scenes, scripts, or titles.
- [ ] **Pose Variety (`0%` Static Reuse):** Any mascot/character appearing in `>1` Pixel Scan reveal uses a distinct pose/expression (`birefnet-general-lite` clean alpha matte, `0%` white/dark halo via `qc_frame_crosscheck.py --cutouts-dir`).

## Checkpoint 2 — Frontier Shader & Typography Visual Spot-Check
- [ ] **No Dead Frame 0:** Confirm opening white chromatic flash (`0.07–0.17s`) or immediate moving scan frontier (`uProgress >= 0.10` by `0.20s`).
- [ ] **True Stair-Stepped Pixel Frontier:** Confirm quantized `Mosaic` cells (`64×36` or `50×28`) and distinct `11px` `Minimax` leading-edge ribbon — NOT a blurry feather gradient.
- [ ] **Prismatic Color Progression:** Confirm `Colorama` hue visibly shifts across the frontier (Cyan `#00F2FF` → Blue/Violet → Magenta `#FF3EDB`/Gold) with true multi-pass additive HDR bloom (`0.40–0.60` surround halo) and no flat gray clamping.
- [ ] **Dual-Font Legibility:** White sans setup line + glowing `#FFEE22` italic serif punchline remain 100% readable even when the bright scan frontier sweeps directly underneath (use subtle radial dark scrim behind text if needed).

## Checkpoint 3 — Final Render & Audio Hard Gate (CPU-Safe Windows)
- [ ] **Exact Stream Contract (`ffprobe`):** `1920×1080`, `30/1 fps`, `h264`, `yuv420p`, `aac 48000 Hz stereo`, `+faststart`.
- [ ] **Zero Frame Defects (`ffmpeg -threads 4` + `qc_frame_crosscheck.py`):**
  - `blackdetect` = `0` unintended black drops (only intentional 1-frame `0.00s` pre-flash if designed).
  - `freezedetect` = `0` frozen runs (continuous subtle 2.5D camera drift/parallax on all holds).
- [ ] **Dense Contact Sheets Audited by Eye:** Inspect `0.25s` full video contact sheet + `0.10s` dense strip across EVERY Pixel Scan transition sweep (`rea-video tiles --every 0.10`).
- [ ] **Audio Loudness & Sync (`volumedetect` / `ebur128`):** Integrated `-14.0 ± 0.5 LUFS`, `True Peak <= -1.0 dBTP` (`0` clipping), scan whoosh peak locked within `±1 frame` of scan ignition.
- [ ] **Direct Playback Review:** Watch and listen to the final `.mp4` via `read_file` before reporting done.
