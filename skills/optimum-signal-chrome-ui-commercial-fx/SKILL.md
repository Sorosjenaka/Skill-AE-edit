---
name: optimum-signal-chrome-ui-commercial-fx
description: High-key 16:9 (1920x1080 @ 30fps, 23.70s, 11-beat SaaS/Product Launch Commercial) Official Optimum X Obsidian-Slate (#232731), Satin Liquid-Chrome 3D Raymarched Metaballs, Liquid Wave Wipe, Interactive App UI Morph, 3D Character Acting Vignettes, and Mirror-Flipped iPhone Mockup System reverse-engineered via rea-video + moodreel from Bolt mobility commercial and upgraded for Optimum Signal (getoptimum.xyz/traders & /pricing).
---

# Optimum Signal Liquid-Chrome & Interactive SaaS Commercial FX (`16:9` · `1920×1080` · `30 fps`)

## 1. Visual Identity & Official Optimum X Palette
- **Primary Brand Slate**: `#232731` (Official `@get_optimum` X Avatar background & `op_webclip.png`)
- **Deep Headline Ink**: `#14171F`
- **Quiet Secondary Slate**: `#5B6475`
- **Studio Backdrop**: Cool Alabaster Mist gradient (`#DDE4EC` → `#FBFDFE`, matching `@get_optimum` X banner)
- **Ambient Motion Signature**: Real-time WebGL GLSL **3D Raymarched Satin Liquid-Chrome Metaballs** (`smin` polynomial SDF union morphing smoothly across `1-sphere`, `2-lobe peanut ∞`, `3-lobe triangle`, and `4-lobe cross` formations around clean text-safe corner zones, culminating in a 4-stage symmetrical finale lockup).
- **Performance Architecture**: WebGL metaball canvas renders at `640×360` internal buffer (`36` raymarch steps) smoothly CSS-upscaled behind crisp native `1920×1080` Canvas 2D UI, typography, and matted 3D characters for fast CPU-safe Windows rendering (`~3.1 fps` on SwiftShader, zero GPU load).

## 2. 11-Beat Commercial Choreography (`23.70s` / `711 frames @ 30 fps`)
1. **Beat 1 (`0.00s–0.82s`)**: Full-bleed `#232731` Obsidian Voronoi Mesh + `"Are you"` → vertical organic **liquid white wave wipe** sweeping right-to-left (`0.48s–0.82s`) revealing alabaster studio + `"Still"`.
2. **Beat 2 (`0.94s–1.63s`)**: Tilted letter-staggered metallic `"Waiting"` settling cleanly to horizontal.
3. **Beat 3 (`1.63s–3.83s`)**: Clean watermark-free live traffic footage (`20` frames) shrinking into a rounded obsidian-framed card with progressive Gaussian DOF blur + 3D Traffic Light (red → luminous silver go) splitting `"On-Chain"` + bouncing flat-white Optimum `∞` shuttle van.
4. **Beat 4 (`3.83s–8.45s`)**: Rolling obsidian hill wave + bouncing van beneath **3 frosted satin-chrome tilted cards**:
   - Card 1 (`3.92s–5.58s`): `Atomic DEX Arbitrage` (3D faceted obsidian-silver crystal)
   - Card 2 (`5.58s–6.74s`): `Hyperliquid · 99.86% First` (**Trio Squad**: Flash + Soros + Baster, 100% unobstructed)
   - Card 3 (`6.74s–8.38s`): `Robinhood · ~37ms Lead` (3D ringing chrome stopwatch)
5. **Beat 5 (`8.45s–10.65s`)**: `"Hearing first"` → `"Shouldn't be a struggle"` opposite custom 3D acting pose **Sunday** (`sunday_frustrated_silver.png`, clean magenta-matted & recolored to Optimum Slate).
6. **Beat 6 (`10.65s–11.58s`)**: Real official `@get_optimum` X Avatar (`x_avatar.jpg`) popping to center and morphing horizontally into the Signal Console UI.
7. **Beat 7 (`11.58s–13.08s`)**: 3 crisp service tiles (`Hyperliquid ~100ms · $189/wk`, `Robinhood ~37ms · $168/wk`, `24h Trial Start for $1`) + live typewriter search bar (`Optimum Console · Signal Feeds`).
8. **Beat 8 (`13.08s–14.15s`)**: Obsidian-bordered Recommended selection card (`Optimum Signal · ~100ms median lead · 99.86% first · 24H TRIAL · $1 First 24 hours`).
9. **Beat 9 (`14.15s–16.15s`)**: Satin-chrome framed card sliding from left featuring **Optimum Mascot** driving calmly in a bright sunlit futuristic white cabin (`optimum_driver_cabin_silver.jpg`) + `"Let Signal / Deliver First"`.
10. **Beat 10 (`16.15s–19.65s`)**: Mirror-flipped iPhone 15 Pro mockups with live scrolling RLNC global node map + feed sheet opposite `"No Feed Lag"` (`16.15s`) and `"No Missed Fills"` (`17.92s`).
11. **Beat 11 (`19.65s–23.70s`)**: Scale-contrast CTA `"One Key. Plug and Trade"` → staggered reveal of official `#232731` **`optimum`** wordmark + **`SIGNAL`** pill + `"Speed is money. 24h trial for $1."` framed by the 4 animated 3D Liquid-Chrome Metaballs.

## 3. Audio Pipeline (`48 kHz` Stereo, Post-AAC `True Peak <= -1.2 dBFS`)
- Beat-segmented neural female voiceover (`edge-tts`, `en-US-AvaNeural`, 9 non-overlapping segments locked to exact beat boundaries) mixed over sidechain-ducked separated ambient bed (`stems/music.wav`) + 23 frame-locked tactile UI SFX (`whoosh_fast`, `notify_pop`, `key_tap`, `orb_click`, `logo_hit`).
- Mastered via `highpass=f=38,lowpass=f=15500,loudnorm=I=-14.2:TP=-2.0:LRA=7,alimiter=limit=0.72:attack=0.5:release=30:level=false` and muxed with `-c:a aac -b:a 256k -ar 48000`.

## 4. Bundled Production Scripts (`scripts/`)
- `scripts/index.html` & `scripts/engine.js`: WebGL GLSL 3D liquid-chrome metaball shader + deterministic `window.renderAt(t)` 11-beat 1080p Canvas engine.
- `scripts/render_signal.py`: CPU-safe headless Playwright Chromium (`--use-angle=swiftshader`) → `ffmpeg -threads 4` (`preview` 18-keyframe mode + `full` 711-frame 30fps master mode).
- `scripts/build_master_audio.py`: Beat-locked 9-segment `edge-tts` VO generator + sidechain bed + 23 tactile UI SFX mixer.
