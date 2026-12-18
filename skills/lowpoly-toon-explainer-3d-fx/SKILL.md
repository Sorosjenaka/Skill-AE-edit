---
name: lowpoly-toon-explainer-3d-fx
description: Vertical 9:16 3D Cel-Shaded Low-Poly World + Articulated Ink-Outlined Stickman Explainer system reverse-engineered via rea-video from jadi_ceritanya_video_no_watermark.mp4 (576x1024 @ 30fps, 78 shots in 174.1s, 2.15s avg shot cadence, 132.5 BPM). Use whenever building 3D cel-shaded low-poly diorama/architectural explainers with articulated stick-limb characters, blinking eyes, lip-synced mouths, giant diegetic 3D props/cards, brisk camera cuts, voice-first BGM/SFX mix, and 1-2 word white+yellow stroked lower-third captions.
---

# Low-Poly Toon 3D Stickman Explainer (`lowpoly-toon-explainer-3d-fx`)

Reusable production specification extracted forensically via `rea-video` (`slice45` + stem analysis) and visual shot review.

## 1. Visual Identity & 3D Architecture
- **Canvas & Aspect Ratio:** Vertical portrait `9:16` (`720x1280` or `1080x1920` @ `30.0 fps`).
- **3D Rendering Engine (100% CPU-Safe Headless):** Three.js `WebGLRenderer` via Playwright Chromium SwiftShader (`--use-gl=angle --use-angle=swiftshader`, `PCFSoftShadowMap` shadows, ACES filmic tone mapping).
- **Surface Shading & Ink Lines:** Flat/stepped `MeshToonMaterial` + crisp dark charcoal/ink perimeter edges (`#1A1822` inverted hull / `EdgesGeometry`) across characters, buildings, props, and signage. Never use static flat "paste-on" AI stickers for recurring characters.
- **Color Palette Grammar (Warm/Cool Alternating Beats):**
  - Night / Suspense / Formal: `#1A2B48` indigo sky, `#222938` cool shadow, `#E8C56E` warm lamp/moon glow.
  - Dawn / Pasar / Village: `#2B233D` dusk purple shadow, `#EEDAB2` warm plaster walls, `#8F2330` crimson awnings, `#5A8546` foliage green, `#E3A94B` golden sunrise key.
  - Accent Colors: `#FFD43B` highlight gold/yellow, `#E85A34` vermilion marker, `#3869A6` slate blue.

## 2. Articulated 3D Stickman Character Grammar
- **Proportions:** Spherical head (`r ~ 0.24`), sleek dark cap/hair dome, trapezoidal torso block/vest (`h ~ 0.38`), thin ink-black stick arms & legs (`CylinderGeometry` + spherical elbow/knee joints) casting clear dark ground contact shadows.
- **Live 2D Face Canvas (`CanvasTexture`):**
  - Dynamic **eye blinking** (deterministic periodic blink curve).
  - Expressive **eyebrows & eyelids** (`calm`, `sleepy`, `wide_awake`, `smug`, `shock`, `tense`, `sad`, `happy`, `laugh`).
  - **Phoneme Lip-Sync Mouth** driven directly by ElevenLabs character/word timestamps (`closed` -> `small_open` -> `wide_open` -> `smile`).
- **Purposeful Acting:** Walking strides, panic scrambling, bed jump, raising phone/bowls, lifting net, and physically bending fishing rods connected by taut line segments to water floats.

## 3. Brisk Pacing, Diegetic Props & Captions
- **Shot Cadence:** ~`26.6 cuts/min` (`~2.15s–2.23s` average shot length; avoid static holds > `2.5s` without local animation or camera push).
- **Camera Grammar:** Mix high-angle bird's-eye establishing tilts, tracking walks, close-up reaction inserts, left-right rally cuts, and orthographic/top-down desk layouts for gear specs & document reveals.
- **Diegetic 3D Signage:** Render large, high-contrast in-world signs (`DESA AMBASING`, phone `05.00`, equipment cards, scoreboards, `IKAN: CUMA TESTER` popups, spinning scale numbers) directly on clean 3D geometric plates inside the safe mobile zone.
- **Lower-Third Word Captions:** Centered `~76–80%` Y, `1–2 words` per cue driven by word timestamps, bold sans-serif white `#FFFFFF` with thick `#111118` dark stroke and `#FFD43B` active yellow emphasis word, **zero heavy background card box**.

## 4. Voice-First Sound & ElevenLabs Workflow
- **Loudness Targets (verified from reference stems):**
  - Voice track dominant & warm: `mean ~ -16.1 dB`, `peak <= -1.6 dB`
  - Rhythmic acoustic/marimba/pluck BGM (~`125–133 BPM`): ducked smoothly at `~ -22 dB` under speech, lifted slightly in musical transitions, plus hard `AUDIO CUT` silence on comedic shocks/heartbeats.
  - Crisp contextual foley/SFX: `mean ~ -30 to -37 dB`, `peak <= -9.8 dB` (`plip`, heartbeat `dum-dum`, water splash, comic pop, drumroll, win chime).
- **References:** See `references/forensic_breakdown.md` for shot metrics and stem loudness measurements.
