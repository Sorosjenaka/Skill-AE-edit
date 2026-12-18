---
name: cartoon-audio-short-3d-fx
description: >-
  End-to-end 9:16 Vertical 3D Code-Rendered Pill-Body Stickman Viral Story Short System
  ("ReachMora / Ricks Clips / Mr. Omni reel-kit + Moodreel + Three.js Local Super-Pipeline")
  dual-forensically reverse-engineered via rea-video (16/16 shots eye-reviewed, 100% cg_3d,
  conf 0.858) AND Moodreel (origin 100% render_3d -> three/three+assets, dossier, sync) from
  video_2026-11-28_22-44-20.mp4 ("The Man Who Sold the Eiffel Tower Twice", 34.40s / 1,032 frames
  @ 30fps, 117.5 BPM F major). Combines the 5-step interactive cartoon-audio-short workflow
  (10 fact-checked story ideas -> 96-word / 150-word script + visual plan -> ElevenLabs VO @ 1.12x
  -> deterministic Three.js + BackSide ink-outlined 3D world & pill stickmen -> procedural BGM &
  Foley SFX at half voice level) with local Windows animation skills (`3d-pill-stickman-cinematic-fx`,
  `viral-short-story-3d-stickman-fx`, `stick-figure`, `moodreel`) to render native 1080x1920 in
  ~60 seconds instead of Claude cloud's 41-minute 75%-res upscale.
---

# Cartoon Audio Short 3D FX (`cartoon-audio-short-3d-fx`)

Make a vertical `9:16` (`1080x1920 @ 30fps`) code-rendered 3D cartoon story short identical in visual look, narrative pacing, diegetic prop comedy, and sound design to viral channels like **Ricks Clips** (`14M–31M views`) and the **ReachMora / Mr. Omni `reel-kit` / `cartoon-audio-short`** workflow — upgraded with **Moodreel** mathematical verification and our local Windows **Three.js + Playwright + ElevenLabs + Python Foley** pipeline.

---

## 1. Forensic DNA Verified by `rea-video` + `Moodreel`

Every number below is measured directly from the isolated 34.40s (`1,032` frames) reference clip `eiffel_demo_pure_crop.mp4` extracted from `video_2026-11-28_22-44-20.mp4`:

| Parameter | Verified Measurement | Tool Source |
|---|---|---|
| **Production Engine** | **100% Real-Time Code-Rendered 3D (`Three.js`)** — zero AI video, zero Blender GUI, zero CapCut | `rea-video` (`cg_3d 100%`, conf `0.858`) + `moodreel origin` (`render_3d 100% -> three / three+assets`) |
| **Canvas & Framerate** | `9:16` Vertical (`1080x1920`, native `30.0 fps`; Claude cloud compromised at `810x1440` upscaled, local renders native `1080x1920`) | `ffprobe` + tutorial build log (`1,032 frames`) |
| **Clock / Motion Cadence** | Camera on **ones** (`30fps` smooth), Subject on **ones** (`0–3%` holds); **surge-based motion** (`peaks 2.25x–6.80x median`: snappy moves landing on story beats, crisp holds between) | `moodreel origin` + `moodreel dossier` |
| **3D Perspective Proof** | Perspective fit beats flat 2D layers by **`+10% to +20%`** across shots (`shot_001 +11%`, `shot_006 +15%`, `shot_007 +16%`, `shot_015 +20%`) -> **MUST be Three.js 3D**, never flat 2D pan/zoom | `moodreel dossier` |
| **Shot Pacing** | **16 shots in 34.40s** (`26.2 cuts/min`, **`2.15s` avg shot**, range `0.60s–4.27s`), punctuated by **2 crisp white flash cuts** (`3.17s` & `30.13s`, `-11 ms` median beat offset) | `rea-video` + `moodreel sync` |
| **Outline & Cel Shading** | Crisp dark ink **inverted-hull (`THREE.BackSide`) outlines** (`~5.3–11.5 px @ 404w` -> `~1.4–2.8%` of frame width; `scale 1.055` heads/torsos, `[1.28, 1.02, 1.28]` stick limbs) + hard directional cast shadows + soft highlight bloom (`0.38–0.71`) + subtle film grain (`2.1–4.4`) | `moodreel dossier` + visual inspection |
| **Voiceover Spec** | **ElevenLabs `Eleven Multilingual v2`** (or `eleven_v4`), **Speed `1.12x`**, Stability `~50%`, Similarity `~75%`, Style `0%`, Speaker Boost `ON`, active **`71%`** of runtime, warm male storyteller (`~115 Hz`), `-14.8 dBFS` integrated / `-1.6 dBFS` peak | Tutorial screenshot (`04:30`) + `rea-video sound.md` |
| **BGM & SFX Mix** | Thematic instrumental bed (`117.5 BPM`, `F major`, playful Parisian accordion/pizzicato) mixed at **half the voice level (~`-10 to -12 dB` below VO)**, **tactically dropped out** before twists/punchlines + **`13` Foley SFX hits** synced to props & cuts | `SKILL.md` preview + `rea-video sound.md` |
| **Diegetic Text vs Captions** | **All story text lives INSIDE the 3D world** as `CanvasTexture` meshes (`SOLD`, `THE PARIS DAILY`, `OFFICIAL`, `GRAND HOTEL`, `7000 TONS`, `POLICE`). Optional viral captions (`1–2` words, bold white `#FFFFFF` + thick `#000000` outline, `y = 75–78%`, zero AI punctuation) toggled per channel preference | `rea-video` + `3d-pill-stickman-cinematic-fx` |

---

## 2. The 5-Step Interactive & Autonomous Workflow (`cartoon-audio-short`)

Always start in `D:\Video Experiment\VIDEO ANIMASI\` (or the user's designated animation folder):

### Step 1 — Intake (One Round of Questions)
Ask the user once (unless already provided):
1. **Starting point**:
   - `1. Voiceover ready` — user supplies `.mp3`/`.wav` (+ optional script)
   - `2. Have a script` — tighten script, give recording/ElevenLabs tips, then build
   - `3. Need ideas + script` — pitch 10 original fact-checked viral story ideas
2. **Target length**:
   - `20–30s` (`~85–105 words`, ~900–1,050 frames — *Recommended for rapid 1-prompt production*)
   - `55–62s` (`~155–180 words`, ~1,650–1,860 frames — *Ricks Clips maximum Shorts retention sweet spot*)
3. **Captions**: Off (pure cinematic 3D like the Eiffel demo) OR Viral 1–2 word white black-stroked lower-third captions (like Ricks Clips).

### Step 2 — Pitch 10 Fact-Checked Story Ideas
When `Need ideas + script` is chosen, research/verify facts first and pitch **10 ideas** in this exact 4-bullet structure:
```markdown
1. **<Punchy Viral Title>**
   - **Hook:** "<Impossible 1-sentence paradox opener>"
   - **Twist:** <The ironic escalation or unexpected real-life turn>
   - **Why it animates well:** <3 concrete diegetic 3D props/visual gags>
   - **True or legend:** <Verified historical/scientific basis + nuance>
```

### Step 3 — Write Narration Script + Fact Note + Visual Plan
Once the user picks an idea, deliver:
1. **Spoken Script** (short punchy sentences, spoken-number spelling like `nineteen twenty-five`, `seven thousand`, zero em-dashes, active verbs, immediate Frame-0 paradox hook -> Escalation -> Humiliation/Twist -> Understated Mic-Drop Punchline).
2. **Word Count & Estimated Runtime** (e.g., `96 words, about 26–34 seconds` @ `1.12x` with dramatic pauses).
3. **Fact-Accuracy Note** (if historians disagree on the punchline, offer a strictly-accurate alternative line).
4. **Visual Plan** (concise paragraph mapping every sentence to its 3D set, diegetic text prop, camera move, and character reaction).

### Step 4 — Voiceover Generation & Word Alignment
- **ElevenLabs** (`Eleven Multilingual v2` or `eleven_v4`, `speed: 1.12`, `stability: 0.50`, `similarity_boost: 0.75`, `style: 0.0`, `speaker_boost: true`) via `3d-pill-stickman-cinematic-fx/scripts/generate_voices_template.mjs` or user-uploaded MP3.
- Align word timestamps (`words.json` / `timeline.json`) so every cut, prop slam, smoke puff, and wink hits on the exact spoken syllable (`±1 frame`).

### Step 5 — Hybrid Local Three.js V2 (Bezier IK + Bright Cel-Shading) + Moodreel Render & Mix
Instead of waiting 41+ minutes at 75% resolution in a cloud sandbox, use the V2 production-hardened scripts bundled in `scripts/` (battle-tested on `Sample_Eiffel_Tower_Twice_30s_9x16_30fps.mp4`, `0` black frames, `0` freezes, `4.6 min` CPU-safe full render):

#### Mandatory V2 Quality & Anatomy Hard Rules (Never Violate!)
1. **True 3D Bezier Bendy-Tube Limbs (`QuadraticBezierCurve3` + `TubeGeometry`, `scripts/stickman3d_v2_template.js`)**:
   - **NEVER** use stiff straight Euler cylinders for hands/arms. Every arm & leg is a continuous smooth 12-segment curved tube from shoulder (`+-0.21, 0.18, 0.02`) through an elbow control point directly into a round black **hand ball socket (`armL.endGroup` / `armR.endGroup`)**.
2. **100% Hand-Socket-Bound Props (ZERO Detached Floating Props!)**:
   - Every held prop (`shushIndexFinger`, `envMesh`, `cashMesh`, `deedMesh`, `briefcase`) MUST be **parented directly inside `armL.endGroup` / `armR.endGroup`** (or gripped at exact edge coordinates like `newspaperMesh`), so props physically travel inside the hand ball with zero gap and zero clipping.
   - **Zero Table/Surface Clipping**: Always verify bottom clearance (`prop_bottom_y > table_top_y + 0.08`) on seated props such as newspapers or letters.
3. **Bright 3-Band Cartoon Cel-Shading + Authentic Cartoon Eyes (`NoToneMapping`)**:
   - **NEVER** render character heads with raw muddy `MeshStandardMaterial`. Use `MeshToonMaterial` with a bright 3-band `NearestFilter` `DataTexture` ramp (`208 / 238 / 255`) + warm cream `#FFF5DF` (`emissiveIntensity: 0.32`) and `renderer.toneMapping = THREE.NoToneMapping`.
   - Use **solid black vertical oval dot eyes** (normal/happy), **solid black half-moons under thick flat upper lids** (smug/shush/reading), **`^ ^` curved arcs** (grin), and **white shock circles ONLY on wide-eyed shock**.
4. **Zero-Freeze Smooth Layered Motion (`Moodreel` Determinism)**:
   - Drive every frame purely from `t` (`window.renderAtTime(t)`), layering subtle breathing, smooth `easeInOut3`/`backOut` S-curve camera moves, real knee-bending walk cycles (`walkPose`), cheek-rub/shrug acting, and orthographic WebGL white-flash transitions (`autoClear = false`) -> guarantees **`FREEZEDETECT = 0`** and **`BLACKDETECT = 0`**.
5. **Audio & Foley (`scripts/generate_voices_v2_template.mjs` + `scripts/build_master_audio_v2_template.py`)**:
   - ElevenLabs `eleven_multilingual_v2` / `eleven_v4` (`speed: 1.08–1.12`) + thematic acoustic/musette/pizzicato BGM (`~117.5 BPM`, F major) mixed at **half voice level (`~-11.5 dB` below VO)** with tactical silence drops on whispers/twists + exact-frame Foley SFX -> normalized to **`-16.0 dBFS` mean / `<= -1.6 dBFS` peak** (`48 kHz stereo`).
6. **Two-Stage Render & Zero-Defect QC (`scripts/render_3d_v2_template.py` + `scripts/qa_v2_template.py`)**:
   - Run `--spot-check` first (16 keyframes stitched to `spot_grid_4x4.jpg` in ~7s) -> inspect visually via `read_file` and fix ANY prop grip, framing, or clipping issue before `--workers 4` full CPU-safe SwiftShader render (`1080×1920 @ 30fps`, `crf 17`).
   - Run `qa_v2_template.py` + `rea-video tiles` + watch final `.mp4` directly via `read_file` before delivery.

---

## 3. Bundled Files (V2 Production-Hardened)
- `references/eiffel_forensic_blueprint.md` — Complete 16-shot `rea-video` + `moodreel` dual-forensic timeline, 11-scene HEX palette table, camera motion & surge telemetry, and 13-hit SFX map.
- `references/narration_and_script_bible.md` — Verbatim 96-word Eiffel Tower script, Bahasa Indonesia adaptation template, viral 4-act Ricks Clips script formula, and verbatim 7m20s ReachMora tutorial breakdown.
- `scripts/stickman3d_v2_template.js` — V2 3D Bezier bendy-limb IK rig, `armL/armR.endGroup` hand sockets, bright 3-band cel shader, and authentic cartoon `FaceSheet`.
- `scripts/generate_voices_v2_template.mjs` — ElevenLabs multi-speaker voice generator (`eleven_multilingual_v2` + `eleven_v4` fallback).
- `scripts/build_master_audio_v2_template.py` — 48 kHz master audio mixer, procedural Parisian musette BGM with tactical drops, Foley SFX synthesizer, `timeline.json`, and zero-punctuation ASS caption builder.
- `scripts/render_3d_v2_template.py` — CPU-safe headless SwiftShader 16-frame `--spot-check` + 4-worker parallel `1080×1920` FFmpeg renderer.
- `scripts/qa_v2_template.py` — Hard-gate QA verifier (`SHA-256`, `blackdetect`, `freezedetect`, `volumedetect`, subtitle punctuation audit).
