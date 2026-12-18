---
name: coastal-disaster-3d-survival-explainer-fx
description: >-
  Vertical 9:16 Stylized 3D Tropical Coastal Disaster, Tsunami Physics & Survival-Architecture Explainer System
  reverse-engineered via rea-video + 45-shot visual review from videoplayback_8.mp4 (82.50s, 45 shots, 32.0 cuts/min,
  1.83s avg shot, 99.4 BPM F major, 25 SFX). Use whenever creating high-retention vertical 3D tsunami, earthquake,
  flood, volcano, or disaster-mitigation explainers featuring bright tropical coastal daylight (#4F86C6 sky, #D8C7A0
  sand, #5B8749 lush hills), stark muddy-brown debris-carrying surge (#8C6F4A + white foam), iterative failure-to-solution
  3D simulations, oceanic/underground cross-section cutaways (tectonic subduction, shoaling wave compression, deep bedrock
  piles), diegetic 3D height/metric plaques (RAMALAN / +30% / +1 LANTAI), real-world regional proof (Aceh / Japan /
  coastal harbors), receding-sea warning visuals with stranded fish, clean lowercase/bold white center-lower captions,
  and CPU-safe headless Three.js + Playwright + ElevenLabs + FFmpeg rendering.
---

# Coastal Disaster 3D Survival & Tsunami Physics Explainer System

Reverse-engineered via `rea-video` + 45/45-shot multimodal visual audit from `videoplayback_8.mp4` ("Menara Tsunami", `360x640` upscaled to `720x1280 @ 30fps`, `82.50s`, `45 shots`, `32.0 cuts/min`, `99.4 BPM F major`, `100% 3D CGI` coastal diorama).

## 1. Core Visual Signature & Palette

| Element | Hex / Lighting | Usage Rule |
|---|---|---|
| Tropical Midday Sky | `#4F86C6` -> `#93C5FD` + soft clouds | Bright 5500K sunny coastal clarity (maximizes danger contrast against muddy surge) |
| Coastal Sand & Village Lawn | `#D8C7A0` (sand), `#5B8749` (grass) | Flat-shaded low-poly tropical shoreline with wooden stilt houses & coconut palms |
| Deep Ocean vs Shallow Coastal Water | `#0C4A6E` (deep trench) -> `#0EA5E9` (shallows) | Used in oceanic tectonic & shoaling cutaways to show depth compression |
| Destructive Tsunami Surge | `#8C6F4A` (muddy brown) + `#F1F5F9` (foam crest) | Always carries floating debris (boats, timber logs, cars) to visualize kinetic impact |
| Safety / Evacuation Architecture | `#CBD5E1` (concrete) + `#1D6FD1` (cobalt trim) + `#FFFFFF` (rails) | Instant visual distinction between fragile wooden huts and engineered concrete shelters |
| Diegetic 3D Measurement Plaques | `#EA580C` / `#FACC15` boards on yellow ruler pole | World-space floating boards (`RAMALAN`, `+30%`, `+1 LANTAI`, `800 KM/JAM`, `30 METER`) |

## 2. Signature Storytelling Grammar (5-Act Disaster Explainer Arc)

1. **Act 1 — Instant In-Medias-Res Coastal Danger Hook (0-12%):** Open right on a tropical beach or coastal port as the ocean behaves strangely or a massive wave rushes in. Pose an urgent curiosity/survival question in the first 3 seconds.
2. **Act 2 — Macro Cross-Section Science & "Why It's So Huge" (12-40%):** Dive underwater and underground with translucent 3D cross-sections (`depthWrite: false`):
   - **Tectonic Subduction Snap**: Oceanic plate locking and snapping upward under the continental plate like a bent plastic ruler suddenly released -> displacing billions of tons of water from seafloor to surface (unlike wind waves that only ripple the surface).
   - **Shoaling Physics (*Pendangkalan*)**: Deep ocean speed `~800 km/jam` (jet airplane!) with low height (`~1 m`), then hitting shallow coastal seabed -> front slows down dramatically while rear water piles up into a towering `10-30 m` wall of solid water!
3. **Act 3 — Why Tsunami Destroys Almost Everything (40-62%):** Iterative 3D impact demonstration (borrowing the reference's signature problem -> crash -> physics proof rhythm):
   - Show why a tsunami is NOT a single surf wave that breaks and retreats, but a continuous **battering ram of dense water (`1 m³ = 1 ton`) + debris** (boats, logs, cars, mud) slamming inland for minutes, PLUS the **deadly backwash (*arus balik*)** dragging everything back out to sea.
   - Contrast fragile walls/wooden stilts shattering vs open concrete pilotis anchored to bedrock.
4. **Act 4 — Life-Saving Survival Protocol ("Apa Yang Harus Dilakukan?", 62-88%):** Crystal-clear, actionable 3D checklist using the reference's visual cues:
   - **20-20-20 Natural Warning Rule**: Feel strong earthquake `> 20 seconds` -> you may have only `~20 minutes` -> evacuate immediately to height `> 20 meters`!
   - **Receding Sea Warning**: Exposed wet rippled beach with flopping stranded fish & grounded boat -> *"Jangan ditonton atau ambil ikan! Langsung lari!"*
   - **Evacuation Route**: Wide upward road/hill or wide spiral ramp of a Tsunami Escape Tower (`TES`), NEVER stay in a car trapped in traffic, NEVER return after the first wave (waves 2 & 3 can be larger!).
5. **Act 5 — High-Ground Relief & Interactive Finale (88-100%):** Crane-out hero shot over high ground / evacuation rooftop safe above the surging water, celebrating survival via science & preparedness, closing with an interactive viewer question.

## 3. Pacing, Audio & Caption Rules

- **Shot Cadence**: Brisk `26-34 cuts/min` (`1.6s-2.3s` avg shot; dynamic tracking pans, low-angle impact close-ups, side cross-section cutaways, and aerial diorama glides). Every shot MUST have continuous camera motion or animated water/debris so FFmpeg `freezedetect = 0`.
- **Audio Architecture (`48 kHz`, `-15.5 dB` mean, zero hiss)**:
  - Conversational Indonesian voiceover (or multi-character cast with 30fps PCM RMS `lip_tracks` where `talk_closed` / `talk_o` / `talk_open` / `talk_wide` override resting expressions).
  - Clean `~100 BPM F major` urgent-yet-hopeful documentary pulse bed + crisp tactile SFX (deep tectonic rumble/thud, water rush whoosh, timber snap, alert siren chime, pop/ding on 3D plaques). Zero white-noise hiss.
- **Captions**: Clean 1-2 word center-lower white bold dark-stroked ASS captions with warm yellow (`#FACC15`) keyword highlights and ZERO forbidden punctuation (`bad_punct=[]`, no em-dash `—`).

## 4. CPU-Safe Windows Production Pipeline

- Reuse `C:\Users\Refalia\.gemini\config\skills\3d-pill-stickman-cinematic-fx\scripts\render_3d_template.py` (`--workers 4`, Playwright Chromium SwiftShader, `ffmpeg -threads 4`, zero GUI windows).
- Verify ALL 3D translucent meshes (ocean cross-section walls, mist/spray, shockwave halos) set `depthWrite: false`.
- Enforce **Zero Static Pose Recycling** (4+ unique animated pose rigs per hero character) and **Hard-Gate QA** (`qa_video_template.py`: `BLACKDETECT count=0`, `FREEZEDETECT lines=0`, visual inspection of all QA contact sheets + direct MP4 review via `read_file`).

See [references/breakdown-and-blueprint.md](references/breakdown-and-blueprint.md) for the full 45-shot `rea-video` breakdown and the EP007 Tsunami adaptation blueprint.
