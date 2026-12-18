---
name: deathnote-3d-detective-crt-ae-fx
description: Production-proven 16:9 (1920x1080 @ 30fps, 18.63s / 559 frames, 126.0 BPM A-minor) Noir Detective 3D Evidence Corkboard Tunnel -> Falling Ruby Core -> 3-Layer Rigged Moving Crimson Eye & Playing-Card Pit -> Seamless 3-CRT Checkered Surveillance Room -> Spotlight Armchair Cold-to-Crimson Flip & CRT Shutdown -> 5-Target Pitch-Black CC Lens Spotlight Tease -> Blood-Mirror Monument & Crime-Scene Tape Finale built 100% natively in Adobe After Effects 2026 via MCP (zero third-party plugins). Battle-tested through full V4 Optimum Squad production.
---

# Death Note Noir 3D Detective · Rigged Eye · 3-CRT · CC Lens (AE 2026 Native System)

Reverse-engineered via `rea-video` + frame-by-frame multimodal review (`18.633s`, `30fps`, `16:9`, `126.0 BPM A minor`, `8` seamless camera-bridged shots) and battle-hardened through full **Adobe After Effects 2026 (`26.0x67`)** MCP production (`Optimum_Noir_Detective_AE2026.aep`) with **ZERO third-party plugins**.

---

## 1. Visual Color & Lighting Architecture
- **Midnight Noir Base**: `#090A10` (void), `#161428` (forensic evidence wall), `#1A1D24` (CRT surveillance room)
- **Monochrome Print & Cards**: `#EAE7DF` (weathered Polaroids & playing cards), `#141418` (manga ink crosshatch)
- **Cold CRT Spotlight**: `#D8E8EE` (overhead volumetric cone in Shot 6 before `10.30s`)
- **Blood-Crimson Accent (Signature Flip)**: `#D90416` / `#E6001E` (red yarn, dark-ruby core, crimson eye, organic blood-wash, Shot 6 lighting flip, Shot 8 reflective mirror floor & dripping wall lettering)
- **Caution Tape Accent**: `#E6B422` + `#111111` (`CRIME SCENE · SPEED IS MONEY · $1 24H TRIAL · DO NOT CROSS`)

---

## 2. Exact 8-Shot Frame-Accurate Timeline & Native AE 2026 Stack

| Shot | Time (`30fps` Frames) | Visual Choreography | Native AE 2026 Implementation (Zero Plugins) |
| :--- | :--- | :--- | :--- |
| **#01** | `0.00–2.40s` (`0–72`) | 3D Evidence Board Dive + Sharp Dark-Ruby Core -> Opening Crimson Portal | 3D Camera (`35mm`) diving along Z past 3D Polaroids, 3D evidence notes, 3D red `Shape Layer` strings, yellow crime tape, sharp dark-ruby falling prop (NO overblown white glow), `CC Rainfall`/`CC Rain` (`Speed 0.1–10`, `Opacity 0–1`), inverted circular `PORTAL_HOLE_MATTE` revealing live `COMP_02_03_CARD_PIT` (start `1.90s` so 0% black portal gap!). |
| **#02** | `2.40–4.00s` (`72–120`) | Blood-Splatter Burst -> 16 Fanned Squad Playing Cards -> **3-Layer Animated Moving Crimson Eye** | 16 custom monochrome squad cards (`JOKER`, `K♠`, `A♣`, `Q♦`) fanning outward around **`COMP_EYE_RIG`** (3-layer anatomical rig: full-cavity seamless manga sclera BG -> standalone round crimson iris+pupil keyframed with darting glances + subtle micro-saccade + pupil shock contraction -> eyelid/lashes cutout with dynamic upper-lid cast shadow). ZERO logo/symbol inside eye. `Tint` snaps `100%->0%` monochrome->crimson at `3.15s` with controlled `Glow` (`Intensity: 0.34`, `Threshold: 48`) so radial manga striations stay razor sharp. |
| **#03** | `4.00–6.43s` (`120–193`) | 3D Crane Pull-Out -> Two Crouched Figures Flanking Pit + Organic Blood-Wash & `$1` Bills | `Position Z` pull-out revealing crouched Flash (left) & Soros (right) while the rigged eye visibly darts **LEFT at Flash (`4.55s`) -> RIGHT at Soros (`5.55s`) -> LOCK CENTER (`6.25s`)**. Outer frame uses organic gritty dark crimson blood-wash + splatter + shadowy `$1` banknotes (`pit_blood_money_ring.png`) behind characters — NEVER a flat neon-pink oval vector stroke. |
| **#04–#05** | `6.43–9.23s` (`193–277`) | Match-Pull Out of Center CRT -> 3-CRT Checkered Surveillance Room + **Official 3D Smooth AE Logo** -> Glide Into Right CRT | 3D X-rotated `Checkerboard` floor + blurred vertically flipped monitor reflections, 3 retro CRT chassis (`crt_bezel_frame.png`) each with **solid opaque dark tube backing behind screen** (`Venetian Blinds: 18%`, zero wall bleed-through!). Left CRT: CCTV trading desk; Center CRT: live Shot 3; Right CRT: Cold Spotlight Armchair (stays cold until Shot 6!). Official 3D chrome logo (`COMP_LOGO_WALL`) sits HIGH & CLEAR above all monitors (`Y=48, Z=535`). Camera `pointOfInterest` (`cam.transform.pointOfInterest`) tracks smoothly straight into Right CRT! |
| **#06** | `9.23–12.00s` (`277–345+`) | Armchair Cold Spotlight -> **Blood-Crimson Snap (`10.30s`)** -> **CRT TV Shutdown (`11.30–12.00s`)** | Inside curved CRT glass (`Optics Compensation` + `Venetian Blinds`), Flash crouched under cold spotlight with official brand logo inside desk orb + desk reflection. At `10.30s` Adjustment Layer snaps `Tint` + `Glow` + `Exposure` blood-crimson. At `11.30–12.00s` CRT collapses `Scale Y 100->1.8%` -> `Scale X 100->1.4%` + bright white phosphor dot fading to pure black. |
| **#07** | `12.00–16.20s` (`360–486`) | Pitch-Black 5-Target Roving Circular **`CC Lens`** Spotlight Tease | Nested `COMP_08_MONUMENT` masked by `SPOTLIGHT_MATTE` circular Alpha Track Matte + native **`CC Lens`** (`Size: 185`, `Convergence: -34`) with `Center` expression-linked directly to `SPOTLIGHT_MATTE.transform.position`. Snaps across 5 targets: boots/blood mirror (`12.25s`) -> Left Polaroid (`13.32s`) -> Right Polaroid (`14.00s`) -> scattered data sheets (`14.56s`) -> hero visor (`15.18s`) -> blasts open seamlessly at `16.04–16.23s`. |
| **#08** | `16.20–18.63s` (`486–559`) | Full Blood-Mirror Monument Reveal + Crime Tape Parallax -> Dead-Center `SUSPECT #1` Polaroid Push -> Black | Blood-red reflective floor (flipped hero + paper mound duplicates with `Tint` + `Gaussian Blur` + `Linear Wipe`), Hero standing on Optimum data paper mound, dripping crimson `OPTIMUM` wall title, Official 3D AE Logo animating cleanly at top crest (`Y=106`, zero overlap with hero head), 2 red-string swaying Polaroids, foreground yellow crime tape. `17.00–18.18s`: 3D camera pushes dead-center into Right `SUSPECT #1` Polaroid (`cam.transform.pointOfInterest` locked to `[1525, 455, 110]`) -> fade to black at `18.36–18.60s`. |

---

## 3. Battle-Tested AE 2026 Gotchas & Mandatory Rules (Read Before Building!)
1. **Official Brand Logo Lock (NEVER Approximate or Accept AI `∞` Hallucinations)**:
   - Always inspect every AI-generated image containing a logo/orb/mark BEFORE AE import. Replace any hallucinated `∞` infinity mark directly with official transparent brand PNGs (`optimum_peanut_white.png`, `optimum_logo_3d_clean.png`, `optimum_wordmark_white_v2.png`).
   - Animate the **actual official PNG** in AE via thick `Trim Paths` Vector Alpha Track Matte draw-on -> 3D brushed chrome cross-materialize + 3D Y-turn + `CC Light Sweep` + Easy Ease overshoot.
2. **AE ExtendScript Camera Point of Interest Gotcha**:
   - `"ADBE Point of Interest"` returns `null` in AE 2026! Always use `cam.transform.pointOfInterest` (or `"ADBE Anchor Point"`).
3. **Zero CRT Scanline Bleed**:
   - Whenever applying `Venetian Blinds` to a 3D CRT screen, place a solid dark `#050609` backing layer `3px` behind the screen inside the CRT rig so background walls never bleed through scanline gaps.
4. **Upgrade AE Animation Density on Next Projects (User Feedback Priority)**:
   - Enable **native AE Motion Blur** (`comp.motionBlur = true` + `layer.motionBlur = true` on every fast-moving 3D card/camera/tape/prop layer).
   - Add **beat-synced micro camera impulse/shake**, **RGB split / chromatic aberration transition hits**, **3D card spin/flutter**, **Puppet Pin / subtle secondary breathing on character cutouts**, and **AE Text Animator Range Selectors** (tracking/opacity/blur/slide) so the AE motion feels unmistakably handcrafted and kinetic.
5. **Clean 2-Stream Broadcast Render (CPU-Safe)**:
   - Render via `aerender.exe -RStemplate "Best Settings" -OMtemplate "High Quality" -mem_usage 40 65 -sound OFF` -> transcode via FFmpeg `-threads 4 -map 0:v:0 -map 1:a:0 -dn -map_metadata -1 -c:v libx264 -crf 18 -pix_fmt yuv420p -color_primaries bt709 -movflags +faststart -af "loudnorm=I=-14.0:TP=-1.8:LRA=7:linear=true,alimiter=limit=0.78:attack=0.5:release=30:level=false"`.
   - Always audit full `0.25s` contact sheet + direct `.mp4` playback via `read_file` before delivering.

---

## 4. Bundled Reusable Scripts & References
- `scripts/build_optimum_noir_ae.jsx` — Full 9-comp native AE 2026 ES3 builder (zero third-party plugins, zero warnings).
- `scripts/build_noir_props_and_mattes.py` — Surgical `#00FF00` chroma-key (preserving interior lime trim + enclosed pockets + edge despill) + diegetic Polaroids, evidence notes, crime tape, CRT bezel, dripping title, paper mound.
- `scripts/fix_official_optimum_logo.py` — Official brand logo RGBA extraction + orb/desk-reflection stamping + organic Shot 3 blood-wash & `$1` bill perimeter generator.
- `scripts/build_rigged_eye_layers.py` — Full-cavity seamless manga sclera + smooth round crimson iris + dynamic upper-lid cast shadow 3-layer anatomical AE eye rig generator.
- `references/ae_2026_motion_craft_playbook.md` — Next-level AE 2026 motion-density upgrade recipes (Motion Blur, Puppet Pin secondary motion, RGB Split beat hits, Speed Graph presets, Camera Impulse expressions).
