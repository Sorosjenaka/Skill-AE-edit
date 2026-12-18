# Zero-Defect QC Checklist (`logo-3dstroke-colorama-trail-fx`)

Run EVERY check below before approving any opening/closing logo animation for `16:9` (`1920x1080`) @ `30fps` delivery:

## 1. Asset & Brand Integrity Gate
- [ ] **Authentic Official Logo:** Emblem & wordmark use the exact verified target brand SVG/PNG (e.g., official **Lumora** `@trylumora` mark), NOT tutorial demo logos (`Instagram`, `TOMATO SAUCE`, `HEARTZ`) and ZERO restricted legacy brand assets.
- [ ] **Clean Alpha & Zero Halos:** Every transparent PNG/WebM overlay (Blender glass plate, Effekseer `dual-pass` WebM) has `alpha == 0` at empty corners, **0 black quad boxes**, **0 dark/gray halo edges**.
- [ ] **Title/Action Safe Framing:** Final settled logo lockup sits comfortably inside the central `80%` title-safe rectangle (`x: 192..1728`, `y: 108..972`) with balanced horizontal margins.

## 2. Motion & Technique Fidelity Gate (Extract `0.10s` Strip!)
Run:
```powershell
rea-video tiles out_logo_sting.mp4 --start 0 --end 3.5 --every 0.10 -o qc/logo_tiles_010s.jpg
```
Inspect visually via `read_file`:
- [ ] **P1 Spiral Taper:** Comet tips taper smoothly to pointed ends (`strokeTaper` bell curve) — no blunt flat rectangular stroke caps during orbit.
- [ ] **P1 Depth Hierarchy:** At least one foreground ribbon pass sweeps smoothly across Z-depth without popping through the flat logo abruptly.
- [ ] **P2 Roughen Dissolution:** If `Roughen Edges` displacement is used during liquid inflow, confirm **`scale / border == 0`** once the final crisp logo locks in (zero fuzzy/jagged residue on final hold!).
- [ ] **P3 Glyph Stagger & Color-Echo:** Every letter scales from its **own center anchor** (never bottom-left corner drift!), and color-echo drip leads main fill cleanly by `3–5` frames (`0.10–0.17s`).
- [ ] **P4 Colorama Phase Continuity:** Holographic inner-shadow gradient wraps smoothly (`fract()`) with zero harsh stepping/banding or ugly rainbow clipping unless deliberately stylized; wordmark contrast remains instantly legible (`>= 4.5:1` face vs backdrop).
- [ ] **P5 Glitch Restraint:** Glitch bars / checkerboard strips / LED dot flashes stay crisp and brief (`1–6 frames` = `33–200ms`) — never linger and obscure readability of the final brand name!
- [ ] **No Dead Hold Frames:** Final lockup maintains subtle motion (`scale 1.00 -> 1.045` drift, soft Colorama sheen glide, or floating stardust motes) so `freezedetect` triggers `0` accidental stalls.

## 3. Technical & Audio Gate
- [ ] `ffprobe`: `1920x1080`, `30/1 fps`, `h264`, `yuv420p`, `aac 48000 Hz stereo 192k`, `faststart`.
- [ ] `ffmpeg -vf blackdetect=d=0.4:pix_th=0.05` -> `0` unintended black dropouts (intentional `<=0.2s` pre-slam breath pocket allowed if designed).
- [ ] `ffmpeg -af volumedetect` / `ebur128` -> Integrated `-14.0 ± 0.5 LUFS`, **True Peak `<= -1.0 dBTP`**.
- [ ] Peak sub-bass impact SFX transient aligns within **`±1 frame` (`±33ms`)** of the exact visual logo slam frame.
- [ ] Zero GUI desktop windows spawned during render.
