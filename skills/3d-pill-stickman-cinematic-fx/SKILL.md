---
name: 3d-pill-stickman-cinematic-fx
description: >-
  Vertical 9:16 Real-Time 3D Stylized-PBR World + 2.5D Ink-Outlined Pill-Body Stickman
  Cinematic Storytelling & Explainer System V2 (Production-Hardened) reverse-engineered via
  rea-video across 4 viral 59-67s Shorts and battle-tested through full 97.3s EP003 Windows
  production (`Three.js + Playwright Headless SwiftShader + ElevenLabs eleven_v4 + FFmpeg`).
  Use whenever building, writing, storyboarding, rigging, or rendering 3D stickman shorts in
  Three.js / Playwright SwiftShader or Blender 4.5 featuring curved spherical heads with
  swappable 512x512 2D face sheets, textured capsule torsos with thin BackSide black outlines,
  articulated cylindrical limbs, dynamic 3D camera swoops & first-person POVs, C-section
  3D exploded mechanical cutaways, exaggerated shockwave slapstick, 5-beat In-Medias-Res
  curiosity narrative arcs, ElevenLabs multi-speaker narration + SFX punctuation, and clean
  1-2 word bold white dark-stroked captions.
---

# 3D Pill-Body Stickman Cinematic Storytelling System V2 (`3d-pill-stickman-cinematic-fx`)

This V2 production-hardened skill combines the visual, mechanical, narrative, audio, and subtitle DNA reverse-engineered from 4 viral 9:16 reference Shorts (`v1_flying_thunder`, `v2_target_fixation`, `v3_salting_mine`, `v4_hwacha_rockets`) with the reusable **Windows CPU-Safe Three.js + Playwright SwiftShader + ElevenLabs + FFmpeg** production pipeline proven on EP003 (*Misteri Fisi Berantai Nuklir*, 97.30s @ 720x1280 30fps).

## 1. Core Aesthetic Identity: 3D World x 2.5D Ink-Outlined Pill Stickman

Unlike flat 2D stickman explainers placed on static illustrated backdrops, this style derives its cinematic retention from **contrast between two coherent layers inside one real-time 3D scene**:

1. **Rich Stylized-PBR 3D World**:
   - Full depth, real 3D terrain mesh with grass cards, wood grain, cobblestone, asphalt, or mine walls.
   - Real scene lights (directional sun/moon key + practical warm torches, campfires, lanterns, neon marquees, vehicle headlights, dashboard glow) that **physically illuminate** characters' curved white spheres and painted clothing capsules.
   - Real cast shadows anchoring every foot and prop cleanly to the ground plus 3D FX (raindrops, dust clouds, fire plumes, sparks, cracks, lens bloom, mushroom blasts).
2. **Simple, High-Readability 2.5D Pill-Body Stickman**:
   - Instant visual readability even in chaotic crowd battlefields (`v1`, `v4`) or small mobile viewports (`9:16`): clean white spherical heads + patterned capsule torsos + thin black bendy-cylinder limbs wrapped in a crisp dark inverted-hull silhouette outline (`~4-5px @ 1080p`).

---

## 2. Character Design & Modular Rig Bible

See full Blender implementation details in `references/blender_rig_and_shader_spec.md`.

### Proportions & Mesh Anatomy (Strict Rules)
- **Head-to-Body Ratio**: Oversized cartoon head (`~32-36%` of total character height) for instant facial expression legibility across medium/wide shots.
- **Head Mesh**: UV Sphere (`#FFFFFF` / soft warm-shaded white under scene lights) + clean dark Solidify inverted-hull outline (`#111116`). Notice head stays spherical/slightly ovular (`scale Z ~ 0.95-1.08`), NEVER paper-flat.
- **Torso Mesh**: Tapered capsule / pill (`~36-40%` height) mapped with stylized hand-painted fabric/armor textures (striped tunics, jade vertical pleating, khaki Sheriff shirt + badge, white buttoned tuxedo vest, studded brigandine, lamellar Samurai plates) so outfits communicate era/role cleanly.
- **Limbs**: Thin matte-black or near-black cylindrical bendy tubes (`~3-4px` screen width on 360px / `~9-12px` on 1080p) using smooth IK/bendy-bone arcs with tiny spherical glove/foot tips. **No bulky human calves/forearms**: ultra-thin dark stick limbs keep classic "stickman comedy" lightness against realistic 3D props and tanks/cars/mines!
- **3D Accessories & Crowd Economy**: Swap only headwear (`gat` hat, `kabuto`, Stetson + gold aviators, bowler hat, white top hat, miner lamp helmet, plumed helmet) + clothing wrap texture + mustache/beard planes to spawn 100+ background soldiers or villagers from **1 single master armature**.

### 2D Swappable Face-Sheet System
- Do **not** model 3D mouth cavities/eyeballs for baseline faces. Wrap a UV-mapped transparent **2D Expression & Lip-Sync Sprite Atlas** flush onto the front face curvature of the sphere head (`Shrinkwrap / UV Warp driver`):
  - **Baseline / Deadpan / Half-Lidded Smirk** (`calm`, `smug`, `skeptic`): Thick horizontal dark upper eyelids slightly lowered over half-moon irises + flat line brow.
  - **Shock / Panic (`O` eyes + open oval teeth mouth + single blue sweat drop on temple)**: Massive eye pop on twists (`tosses bomb back`, `sword snaps`, `slapped hand`, `saw flat gold`).
  - **Angry Rage / Emissive Overdrive**: V-shaped thick brows + optional additive glowing red eye texture (`#FF2A1A` + bloom) + crackling black/red aura tendrils (`v2` Sheriff, `v1` giant warlord).
  - **Happy Squint / Laugh (`^ ^` crescents + wide curved teeth smile)**: Used when scamming, laughing off warnings, or dreaming of wealth.
  - **Spoken Lip Sync**: 4-5 stepped mouth shapes driven on spoken lines (`open smile with upper teeth`, `tall oval oh`, `clenched teeth grimace`) — crisp cartoon snap rather than mushy micro-morphs.

---

## 3. Animation, Camera Grammar & Signature Visual Set-Pieces

### Motion Feel
- **30fps Smooth Splines + Snappy 2-4 Frame Accent Overshoots**: Body motion glides smoothly via 3D keyframes, but reactions (head turn, jumping into/out of cars, flinching when struck by thrown bomb, grabbing coat lapels open to show dynamite) snap cleanly with 10-15% overshoot and brief comedic holds (`0.2-0.4s`) so gags register cleanly.
- **Weight & Physics Contrast**: Serious heavy 3D cars/mallets/rock fragments obey rigid-body or fast-impact physics while stickmen react with rubber-hose flings (`v1` guards diving into barrels, `v2` tow-truck guy flipping in lawn chair, `v4` horizontal rigid "human umbrella" floating atop cart!).

### Camera Choreography (Continuous Energy Without Chaotic Jump-Cuts)
Even when `rea-video` shows `9-22.6 cuts/min`, many single shots contain **multiple seamless virtual camera swoops** (`dolly -> tilt -> aerial crane` in `0.83-12.43s` of `v1`, `courtyard sweep -> rain -> slap` inside `v4`):
1. **Low Hero Tracking / Push-In**: Track beside moving protagonist or rolling bomb/cart at hip-to-knee level.
2. **Aerial Scale Reveal**: Crane rapidly UP (`v1` revealing 10,000 Samurai tents; `v2` pulling skyward over miles of dead-straight highway; `v4` rising high above fort walls onto tightly packed yellow army).
3. **First-Person POV Immersion**: Direct camera inside action (`v2` rainy cruiser cockpit with sweeping wipers & self-turning wheel; `v3` prospector water-panning swirl & magnifying loupe inspection; `v4` rocket cart launch shake).
4. **Bullet-Time / Mechanical Exploded Cutaway (Mandatory Signature Beat around ~40-55s)**:
   - Isolate mechanism in 3D space: axially split an iron sphere open to show the coiled hemp fuse (`v1`), dissolve rock strata to reveal flattened shotgun-fired gold splats (`v3`), or ride the racing fuse spark down the cord into 82 branching arrow tubes ending in an X-ray gunpowder tube cross-section (`v4`).
5. **Exaggerated Anime-Scale Impact Gags**:
   - Crater-shattering earth cracks + flying gravel chunks (`v1` lightning cracks, `v2` Sheriff's rage + axe shockwave ring blowing clouds back, `v4` slapping soldier's hand cracking courtyard flagstones).

---

## 4. Narrative & Retention Architecture (The 5-Beat Formula)

All 4 Shorts follow the exact same psychological retention blueprint across `59-67 seconds`:

| Beat | Window | Narrative Job | Psychological Hook & Rule |
|---|---|---|---|
| **1. In Medias Res Action Paradox** | `0.0 - 4.5s` | `hook` | **Zero greeting or trivia intro.** Begin mid-action with an irrational paradox using `"He..."` or `"If you..."` (*"He rolled the bomb... but made sure it wouldn't go off"*; *"He loaded the shotgun with gold..."*; *"He drilled 82 holes into the wood..."*; *"If you plant a tree... cars steer right into it"*). Viewer brain instantly asks **"WHY?"** |
| **2. Immediate Context + Skeptic Foil** | `4.5 - 15.0s` | `context` + `info` | Reveal the immediate threat/goal (*10,000 Samurai at sunrise*; *empty highway*; *10 yrs barren mine + rich buyer tomorrow*; *invading army marching on fort*), then have a **second character voice the viewer's skepticism** aloud (*"A bomb that doesn't explode?"*, *"Shooting gold into a gold mine?"*, *"Are we fighting them or grading cheese?"*). |
| **3. Escalating Comical Stakes** | `15.0 - 40.0s` | `proof` + `turn` | Stack absurd escalating beats: sneaks back out, whole camp gambles gold coins & snaps swords, tow-truck guy catches flying money while Sheriff crashes at 15 mph, slap shakes the fort, human umbrella in pouring rain. Every ~6-8s flips the comedic expectation upward. |
| **4. The Mechanism / Truth Reveal** | `40.0 - 55.0s` | `info` / `proof` | Drop ambient chaos slightly (e.g., moody cockpit rain or isolated 3D exploded cutaway) to deliver the crisp **"Aha!" explanation** (*helical coiled spool delay*, *Target Fixation psychology*, *flat molten shotgun flakes*, *82-way split rocket fuse*). Viewers feel rewarded for staying. |
| **5. Explosive / Ironic Mic-Drop** | `55.0 - 67.0s` | `payoff` | Deliver sudden, visually huge poetic justice + one calm understated closing punchline (*mushroom cloud while duo watches calmly*; *Sheriff hits bare stump at night*; *buyer blasts real arm-thick gold vein 10 FT past last guy*; *smug arms-crossed hero: "Not a single one misses."*). **NO filler CTA ("like/comment/follow")** — instant high-satisfaction finish for 100%+ loop retention. |

---

## 5. Audio, Voiceover, BGM & Subtitle Specification

Verified measurements across all 4 `rea-video` analyses:

- **Voice & Pacing**: Bright, articulate conversational storytelling cadence (**~165–185 WPM**, active speech `58–72%` of duration, **natural speech pauses kept cleanly at cuts** rather than breathless compressed speed). Pair primary narrator with **1–2 expressive acted character lines** (`2–4s` snappy vocal contrast: grumpy general, skeptical buddy, scoffing rich guy).
- **Audio Mix & Ducking**: Loudness target **`-17.2 to -16.8 dBFS`** integrated, peak **`-2.7 to -2.2 dBFS`** (`AAC 48 kHz stereo`).
- **Thematic BGM Layering**: Do **not** blast loud continuous pop music. Tuck playful/regional acoustic tracks softly underneath (`plucked strings/koto` + wooden percussion for Joseon, `ragtime saloon piano/banjo` for 1899 Gold Rush, `quirky marimba -> suspenseful dark drone & rain` for Target Fixation), **dropping music cleanly** right before comedic slams, spoken punchlines, or mechanical tension swells.
- **Dense Layering of Tactile SFX (`27–35` distinct hits/min)**: Match micro-actions (`wood/stone tap, coin clink, sword metallic ping/snap, thunder zap, water swirl, spark fizzle, match strike, cartoon slap boom, fuse whoosh, nuke sub-boom`).
- **Minimal Clean Subtitles (ONLY Post Overlay Layer)**:
  - **1–2 short spoken words per cue**, never long full-sentence blocks.
  - Font: Clean bold geometric sans-serif (**Montserrat ExtraBold / Inter Black / Arial Black**).
  - Style: **Pure White `#FFFFFF`** fill + **thick `#000000` outline (`~3-4px @ 360p` -> `~8-10px @ 1080p`)** + soft shadow.
  - Placement: Centered horizontally, **`y = 75–78%`** of frame height (`4.2–5.3%` line height).
  - **Strict Negative Rules**: **NO colored top banners/pills**, **NO yellow/gold highlight coloring** cluttering words, **NO AI punctuation** (`—`, `–`, `--`, `...`), keep natural spoken phrasing crisp.

---

## 6. Windows CPU-Safe Production Route (Three.js + Playwright SwiftShader V2)

Pure 2D vector compositors cannot reproduce true 3D orbital cameras, real-time spot shadows across spherical heads, dynamic exploded weapon C-sections, or 3D multi-stage cascades. On Windows laptops **without requiring a heavy GPU or full Blender GUI install**, use the battle-tested **Three.js + Headless Playwright Chromium SwiftShader** architecture (`~215 ms/frame` per CPU worker, `4` parallel workers, zero desktop window popups):

1. **Multi-Speaker Natural Audio First (`1.0x`)**: Generate conversational narrator + contrasting character voices with `scripts/generate_voices_template.mjs` (`eleven_v4`, reading `ELEVENLABS_API_KEY` from `.env.local`), then build `timeline.json`, `-17 dB` master WAV, and zero-punctuation 1–2 word `subtitles.ass` (`MarginV=285`).
2. **Modular Rig & Face Atlas (`scripts/stickman3d_template.js`)**: Instantiate articulated pill stickmen with procedural PBR textures, `BackSide` outlines (`1.055` body / `[1.28, 1.02, 1.28]` cylinder limbs), `512x512` curved front `FaceSheet` (`7` expressions, `5` lip-sync mouths, smooth blinking), and role props (glasses, lab coat, tie, military helmet, mustache, 3D sweat drop).
3. **Spot-Check Before Full Render (`scripts/render_3d_template.py --spot-check`)**: Render 16 diagnostic frames + inspect every PNG visually (`read_file`) to catch shoulder/torso clipping, C-section blockage, or flash/subtitle overlap before launching `--workers 4`. Use `--spot-times` and `--reuse-first-half` for fast second-half iteration when fixing tail scenes.
4. **Hard-Gate QA (`scripts/qa_video_template.py`)**: Assert identical SHA-256 mirror copy, zero banned subtitle punctuation, `-17 dB` integrated audio without clipping, `blackdetect count=0`, `freezedetect lines=0`, and visually inspect extracted `0.5s` / `0.15s` contact sheets plus final `.mp4` playback before reporting done.

*Alternative Route:* When full desktop Blender 4.5 (`blender.exe`) is installed on a workstation, `references/blender_rig_and_shader_spec.md` provides equivalent EEVEE Next node trees and UV Warp drivers.

See:
- `references/threejs_swiftshader_pipeline.md` — full Three.js + SwiftShader pipeline, `timeline.json` contract, and **6 Hard-Won EP003 Engineering Rules**.
- `references/forensic_4video_breakdown.md` — full verified dataset & comparison across all 4 analyzed reference Shorts.
- `references/blender_rig_and_shader_spec.md` — Blender 4.5 rig hierarchy, Solidify outline node tree, 2D face-sheet UV driver, and EEVEE cutaway/particle recipes.
- `scripts/` — ready-to-adapt templates: `stickman3d_template.js`, `render_3d_template.py`, `qa_video_template.py`, `generate_voices_template.mjs`.
