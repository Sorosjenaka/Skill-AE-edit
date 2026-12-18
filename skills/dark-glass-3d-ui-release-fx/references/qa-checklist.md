# Zero-Defect QA & Hard Gate Checklist — `dark-glass-3d-ui-release-fx`

Do **NOT** declare a render complete until **every single check** below is verified with real tool outputs and direct multimodal visual inspection (`read_file`).

---

## 1. Brand, Copy & Asset Hygiene (Hard Blockers)
- [ ] **Zero reference brand leaks:** No `TryDesk`, `1.4.0`, Bahasa Indonesia devlog text, `"Rina"`, or fake IP/ID numbers from the reference video.
- [ ] **Zero legacy/forbidden brand leaks:** **ZERO** Optimum characters, logos, colors, copy, or filenames (`grep` scripts, HTML, subtitles, metadata).
- [ ] **Correct Lumora identity (when targeting Lumora):** Official `@trylumora` ↔ `https://www.trylumora.space/` (*"Your day, beautifully planned."* — AI daily planner/focus app). **ZERO** unrelated `trylumora.co` skincare references.
- [ ] **Language lock:** 100% natural English (`EN`) UI copy, rolling captions, headers, and CTA (run `deslop` check if narrated).
- [ ] **Zero secret leaks:** Never print or embed API keys from `D:\Video Experiment\.env.local`.

---

## 2. Spec, Resolution & Hardware Safety (Windows)
- [ ] **Container & dimensions:** `1920x1080` (`16:9`), exact **`30.00 fps`**, `yuv420p`, H.264 `+faststart` (`ffprobe` verified).
- [ ] **Target palette balance:** Neutral/obsidian ground occupies **`~70–86%`** of frame; surgical chromatic accent occupies **`~5–12%`** (no muddy neon washing out UI readability!).
- [ ] **Contrast ratio:** Primary typography vs dark glass background **`>= 10:1`** (reference benchmark: **`15.55:1`**).
- [ ] **CPU-safe headless pipeline:**
  - Headless Chrome / HyperFrames: `PRODUCER_BROWSER_GPU_MODE="software"` using full Puppeteer `chrome.exe` (NEVER `chrome-headless-shell.exe`).
  - FFmpeg: **`-threads 4`**.
  - EffectCraft CLI: **NO `--gpu`**.
  - FilmCraft CLI: **`--gpu-rendering off`**.
  - Blender 5.3 GPU: allowed **headless only (`-b`)** with AMD Radeon EEVEE Vulkan / HIP when explicitly rendering 3D glass plates.
  - **Zero desktop GUI window popups** during automated runs.

---

## 3. Character & Cutout Integrity (Only if Cameo Mascot Added)
- [ ] **`0%` static pose reuse:** Every mascot appearance uses a distinct pose/angle PNG (`_editorial`, `_action`, `_portrait`, `_outro`).
- [ ] **Clean alpha matting:** Isolated via `birefnet-general-lite` ONNX (`C:\Users\Refalia\.rembg\models\...`) with RGB edge decontamination — **0%** dark fringe/halo against `#090B22` or bright aurora glow, **0%** clipped hands/helmets/ears, **0%** internal alpha holes.
- [ ] **Visual UI deference:** Mascot never covers glowing neon focus outlines, active CTA buttons, or the two-tier rolling caption safe band (`bottom 180px`).

---

## 4. Motion, Transition & Frame-by-Frame Contact Sheet Audit
- [ ] **Full `0.25s` contact sheet:** Extract via `rea-video tiles final.mp4 --every 0.25 -o qc/tiles_025s.jpg` and inspect **every tile visually**.
- [ ] **Dense `0.10s` transition strips:** Inspect at least 3 dense windows:
  1. Anamorphic point-to-flare opener (`0.0–1.8s`) — smooth monotonic laser expansion, zero harsh rectangular mask clipping on wordmark.
  2. `18°` feature-pill bokeh wall — center hero pill razor-sharp, background rows blurred cleanly with zero z-fighting/jitter.
  3. Staccato 9-cut recap montage + bokeh zoom-plunge outro — alternating `rotateY(±10–14°)` angles crisp, `1px` specular edge rim visible, smooth collapse into squircle emblem.
- [ ] **Two-tier rolling captions:** Zero opaque boxes/pills; previous line visibly dims to `~40%` while active line is `100%` crisp; zero line overlap or bottom-edge clipping.
- [ ] **No dead frames or hangs:**
  - `ffmpeg -threads 4 -i final.mp4 -vf blackdetect=d=0.15:pix_th=0.05 -an -f null -` → **`0` unintended mid-video black gaps** (only intentional `t=0.00s` ignition and final fade-out).
  - `ffmpeg -threads 4 -i final.mp4 -vf freezedetect=n=0.001:d=1.2 -an -f null -` → **`0` unintended freezes**.

---

## 5. Audio, Beat Sync & Loudness Gate
- [ ] **No clipping / distortion:** Post-AAC `ebur128` verification:
  - Integrated loudness: **`-14.0 ± 0.5 LUFS`** (web/YouTube standard) or matching brief.
  - True Peak: **`<= -1.0 dBTP`** (hard gate! Apply `highpass=f=35,lowpass=f=16000,alimiter=limit=0.80:attack=0.5:release=30:level=false` prior to AAC `192k / 48kHz`).
- [ ] **Tactile SFX precision:** Every UI click, neon-box snap, checklist row drop, whip-whoosh, and recap montage cut pop hits within **`±1 frame (±33 ms)`** of its visual transient.
- [ ] **Clean bed separation:** If music-driven (no VO, like Ref #3), BGM owns `-15 to -14 LUFS` with SFX layered delicately (`-10 to -16 dB` peak delta). If English VO added, duck BGM `-12 to -16 dB` cleanly beneath VO phrases.
- [ ] **Final watch-through:** Watch & listen to rendered `final.mp4` directly via `read_file` before signing off.
