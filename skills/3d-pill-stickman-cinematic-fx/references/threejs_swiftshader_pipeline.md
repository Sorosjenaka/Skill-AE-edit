# Production-Hardened Three.js + Playwright SwiftShader Pipeline (`V2`)

Battle-tested across the 97.30s (`2,919` frames, `720x1280 @ 30fps`) EP003 production (*Misteri Fisi Berantai Nuklir*) on a 4-core CPU Windows laptop (`Ryzen 5 7520U`, `0` dedicated GPU load, `~215 ms/frame` per worker, `~2.6 min` full 4-worker render).

---

## 1. Standard Episode Directory Layout

```text
<episode_dir>/
  web3d/
    package.json                 # { "dependencies": { "three": "..." } }
    node_modules/three/build/three.module.js
    index.html                   # 720x1280 WebGLRenderer + <link rel="icon" href="data:,">
    stickman3d.js                # copied from scripts/stickman3d_template.js
    scenes.js                    # scene builders, keyframes, lip-sync & camera choreography
  assets/
    audio/
      clips/*.mp3                # ElevenLabs voice clips (eleven_v4 @ 1.0x)
      master.wav                 # 48 kHz stereo master (-17 dBFS mean, -1.6 dBFS peak)
      subtitles.ass              # 1-2 word pure white Arial Black dark-stroked ASS
      timeline.json              # Master sync contract shared by audio + Three.js
  scripts/
    generate_voices.mjs          # adapted from scripts/generate_voices_template.mjs
    build_master_audio.py        # concatenates clips + BGM + procedural SFX -> WAV/ASS/JSON
    render_3d.py                 # adapted from scripts/render_3d_template.py
    qa.py                        # adapted from scripts/qa_video_template.py
  out/
    spot_check/*.png             # Mandatory pre-render checkpoint (16 keyframes)
    chunks/chunk_*.mp4           # Worker segments encoded via lossless PNG -> image2pipe
    qa/*.jpg                     # 0.5s full grid + 0.15s transition sheets
    <EpisodeName>.mp4
```

**Import Rule:** Serve `<episode_dir>` via ephemeral `127.0.0.1:0` HTTP server and import Three.js via relative module URL `./node_modules/three/build/three.module.js` inside `<script type="module">` (avoids bare-specifier importmap errors completely). Always include `<link rel="icon" href="data:," />` in `index.html` so Chromium logs `0` console 404 errors.

---

## 2. Master Sync Schema (`timeline.json`)

Every script reads one single source of truth generated after voice clips are synthesized:

```json
{
  "total_duration": 97.31,
  "total_frames": 2919,
  "fps": 30,
  "act_bounds": {
    "s1_lab": { "start": 0.0, "end": 23.809 },
    "s2_cutaway": { "start": 23.809, "end": 45.795 },
    "s3_fission": { "start": 45.795, "end": 74.638 },
    "s4_desert": { "start": 74.638, "end": 97.31 }
  },
  "vo_clips": [
    { "id": "c01_nar", "speaker": "nar", "start": 0.18, "end": 7.402, "duration": 7.222, "text": "..." }
  ],
  "sfx_events": {
    "metal_knock_1": 12.39,
    "shell_split": 26.009,
    "flash_white": 79.545
  },
  "lip_windows": {
    "scientist": [[18.785, 23.719]],
    "general": [[13.41, 18.525]],
    "narrator": [[0.18, 7.402]]
  },
  "subtitles": [
    { "start": 0.18, "end": 0.68, "text": "Dia menaruh" }
  ]
}
```

---

## 3. Verified Voice & Audio Engineering Targets

- **ElevenLabs Multi-Speaker Cast (`eleven_v4`, `language_code: "id"`, `speed: 1.0`)**:
  - `nar` (Narrator): **Eric** (`cjVigY5qzO86Huf0OWal`) — `stability: 0.42`, `similarity_boost: 0.78`, `style: 0.35`.
  - `gen` (Gruff Skeptic / Foil): **Brian** (`nPczCjzI2devNBz1zQrb`) — `stability: 0.35`.
  - `sci` (Calm Authority): **Daniel** (`onwK4e9ZLuTAKqWW03F9`) — `stability: 0.35`.
- **Loudness & Delivery**: Target **`-17.2 dB` `mean_volume`**, peak **`<= -1.5 dB` (`-1.6 dB`)** via `AAC 192 kbps @ 48 kHz`, zero clipping, and `0` conversational speed-ups (`1.0x` natural inflection).
- **Security Rule**: Read `ELEVENLABS_API_KEY` from `.env.local` / environment variables only. Never hardcode or print keys in code, JSON, or logs.

---

## 4. Six Hard-Won Engineering Rules (From EP003 Production)

1. **`SphereGeometry` Front Face-Plate Alignment (Zero Z-Fighting):**
   In Three.js `SphereGeometry`, `phi = Math.PI * 0.5` points straight along `+Z`. Center the curved `512x512` `FaceSheet` canvas texture directly with:
   ```js
   new THREE.SphereGeometry(0.252, 24, 18, Math.PI * 0.5 - 0.62, 1.24, Math.PI * 0.24, Math.PI * 0.52)
   ```
   Use `transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4` so eyes/brows/mouths stay sharp across extreme zooms without Z-fighting.
2. **Three.js Right-Hand-Rule Limb Conventions (Zero Torso Clipping):**
   For a character standing upright facing `+Z`:
   - Left shoulder (`armL` at `-X`): **`rz < 0` spreads OUTWARD**, `rz > 0` penetrates torso!
   - Right shoulder (`armR` at `+X`): **`rz > 0` spreads OUTWARD**, `rz < 0` penetrates torso!
   - Forward arm raise: **`rx < 0` swings toward `+Z`**.
   - Elbow upward/forward curl: **`elbow.rx < 0`**.
   - Folding forearms horizontally inward across chest: **`armL.ry > 0`**, **`armR.ry < 0`**.
   - Inverted-hull outlines on thin cylinder limbs need radial-only thickness (`addOutline(mesh, 1.28, 1.02, 1.28)`) so endcaps stay neat while spherical heads/torsos use uniform scale (`1.055`).
3. **Clamp Normalized `u` Before Cubic Easing Math:**
   Never evaluate `clamp(t) < 0.5 ? 4 * t * t * t : ...` using unclamped `t`. A negative `t` (such as before an upcoming SFX event) explodes polynomially (e.g. `coreScale = +209`) and flips `BackSide` outlines across the viewport. Always write:
   ```js
   const u = clamp(t);
   return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
   ```
4. **Open-Face C-Section Mechanical Cutaways:**
   Never let rotating opaque explosive/armor blocks spin blindly over the front interior hero element during exploded cutaways. Restrict rotation sway (`±0.24 rad`) and peel/hide the camera-facing front sector (`dir.z > 0.20 && Math.abs(dir.y) < 0.78`) outward into a persistent C-section window through implosion/activation.
5. **Screen-Space WebGL Whiteout & Flash Pass (`canvas.toDataURL` Safe):**
   Do **not** layer HTML DOM `<div>` white-flash overlays over `<canvas>` when capturing frames via `canvas.toDataURL('image/png')` — DOM overlays are ignored by canvas readback. Also never scale a `FrontSide` 3D white plasma sphere past camera `z` (entering the sphere culls faces and turns the whiteout dark right before a cut). Instead, clamp 3D glow radius ahead of the camera and composite a dedicated orthographic WebGL flash plane (`renderer.autoClear = false; renderer.clearDepth(); renderer.render(flashScene, flashCam);`).
6. **Subtitle Safe-Zone Camera Framing (`720x1280`):**
   Pure white `Arial Black` subtitles (`size 44`, `Outline 4.8`, `Shadow 1.2`, `Alignment 2`, **`MarginV=285`**) occupy `y ~ 73%..84%`. Compose faces, cutaway cores, knock sparks, and clouds inside the upper-middle **`y = 20%..68%`** band and run **zero AI punctuation** (`—`, `–`, `--`, `...`, `,`, `:`, `;`), max `1–2` words per cue.

---

## 5. Two-Stage CPU-Safe Verification & Partial Re-Render Workflow

1. **Stage 1 (`--spot-check` Gate):** Render 16 PNGs across all acts, facial expressions, cutaway reveals, cascade bursts, and final duo pose. Visually inspect every PNG (`read_file`) before launching multi-minute batch rendering.
2. **Stage 2 (`--workers 4` Headless SwiftShader Render):** Launch Chromium with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` (CPU software WebGL — laptop GPU remains idle) piping PNG bytes straight into `ffmpeg -f image2pipe -threads 2` (`crf 17`, `yuv420p`), then concatenate, burn ASS subtitles, and mux master WAV (`-threads 4`).
3. **Fast Tail Iteration (`--reuse-first-half`):** If QA finds a late-act defect while earlier chunks already passed visual review, use `--spot-times t1,t2,...` to verify fixes on single frames, then run `--reuse-first-half --workers 4` to re-render only the remaining frames (`~50%` compute time).
4. **Stage 3 (Mandatory Pre-Completion QA Gate):** Run `scripts/qa_video_template.py` (`blackdetect count=0`, `freezedetect lines=0`, `bad_punct=[]`, `-17 dB` loudness, identical SHA-256) and inspect extracted `0.5s` / `0.15s` contact sheets plus the final `.mp4` directly before delivery.
