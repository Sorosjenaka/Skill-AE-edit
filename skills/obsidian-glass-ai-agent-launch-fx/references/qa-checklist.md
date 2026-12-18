# Zero-Defect QC Checklist (`obsidian-glass-ai-agent-launch-fx`)

Verify EVERY item before marking any video built with this style complete:

## 1. Visual Craft & Glass Discipline
- [ ] **True 1080p Upscale:** Output is **`1920x1080 @ 30fps`** (`16:9`) — crisp vector typography, zero raster softness from scaling UI screenshots.
- [ ] **Aurora Horizon Restraint:** Bottom aurora wash stays softly feathered (`blur >= 48px`, lower `22–30%` of frame) — upper obsidian void stays deep (`L* <= 8`) for effortless readability.
- [ ] **1px Glass Rim Integrity:** All frosted cards have subtle specular top/outer `1px` border (`rgba(255,255,255,0.12–0.21)`) — no thick clumsy outlines, no muddy gray rectangles.
- [ ] **Ghost-Echo Subtlety:** Background `3.5×` blurred echo typography stays **`<= 10%` opacity** so it adds depth without competing with the crisp foreground word/number.
- [ ] **Macro Zoom Vector Crispness:** During `B6–B8` extreme macro zooms (`3×–8×` scale), render text/buttons as native live DOM/SVG vectors (NOT pre-rasterized small PNGs that pixelate!).
- [ ] **Emerald/Mint State Sweep Smoothness:** `✓ Approve` / CTA pill fill sweeps cleanly inside `border-radius` clip (`overflow: hidden`) with **zero rectangular corner bleed** during `B11`.
- [ ] **Brand Purity:** Zero Linear logos/URLs, zero placeholder typos (note ref source had tiny mockup typos like `"sentri · andriod"` — always spellcheck all English UI mockups 100%!), zero restricted legacy brand assets.

## 2. Motion, Contact Sheets & Technical Gates
- [ ] Extract `0.25s` full contact sheet + `0.10s` strips on orbital implode (`B3`), macro send click (`B8`), and emerald pill morph (`B11`); visually audit every frame via `read_file`.
- [ ] `blackdetect=d=0.4:pix_th=0.05` -> `0` unintended black dropouts.
- [ ] `freezedetect` -> `0` unintended dead static holds (continuous micro drift/spinner/shimmer).
- [ ] Audio loudness: **`-14.0 ± 0.5 LUFS`**, **True Peak `<= -1.0 dBTP`** (do NOT leave clipped at `0.0 dBFS` like the raw reference!).
- [ ] Cursor clicks, typewriter thocks, and `Approve` wave align within **`±1 frame` (`±33ms`)** of their visual frames.
- [ ] Zero GUI desktop windows opened during render; FFmpeg `-threads 4`.
