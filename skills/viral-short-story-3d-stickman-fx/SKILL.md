---
name: viral-short-story-3d-stickman-fx
description: >-
  Vertical 9:16 58-62s Viral Short-Story Entertainment & Plot-Twist Comedy System ("Stylized-PBR 3D World + 2.5D Ink-Outlined Pill-Body Stickman Cinema") reverse-engineered via rea-video + multimodal inspection across 3 million-view Shorts ("Flying Thunder Bomb" 59.1s / 13 shots / 26 SFX, "Lonely Tree / Target Fixation" 59.5s / 20 shots / 32 SFX, and "Salting the Gold Mine" 61.1s / 24 shots / 31 SFX) and paired with AMD Radeon D3D11 Hardware GPU Three.js PBR rendering. Use whenever creating high-retention, pure-entertainment faceless short stories (comedy, karma twist, absurd escalation, horror/thriller, slice-of-life, historical mischief) designed for maximum Shorts/Reels/TikTok impressions, subscribers, and watch-through loops—strictly avoiding saturated "fakta unik / edukasi" textbook lectures.
---

# Viral Short-Story 3D Pill-Body Stickman Cinema (`viral-short-story-3d-stickman-fx`)

## 1. Core Strategic Philosophy (Why Story Crushes Education)
Reverse-engineered from 3 consistently million-view 59–61s Shorts:
- **Entertainment First, Zero Lecture Tone:** Social media audiences scroll to unwind, laugh, or feel suspense—NOT to attend a classroom lecture. Even when a clever mechanic or real historical quirk exists (e.g., coiled delayed fuse, target fixation, gold-mine salting), **80–90% of the runtime is character-driven conflict, comedic escalation, and ironic karma**, NEVER a textbook explainer.
- **58–62s Sweet Spot (`30fps`, `9:16` Vertical):** Tight enough for >100% average view duration and seamless re-watches, long enough for a full 4-act narrative arc with a jaw-dropping final-second twist.
- **Character Conflict Over Abstract Facts:** Every single viral short pits at least 2–3 distinct personality archetypes against each other (e.g., *Clever Underdog vs Skeptical Boss*, *Opportunist Entrepreneur vs Furious Authority*, *Cunning Scammer vs Oblivious Lucky Billionaire + Ignored Expert*).

## 2. The 4-Act Viral Short-Story Narrative Blueprint (58–62s)
Follow this exact pacing structure (measured across all 3 reference videos):

| Act | Time Window | Purpose | Reference Benchmarks |
| :--- | :--- | :--- | :--- |
| **Act 1: Instant Absurd In-Medias-Res Hook** | `0.0–4.0s` | Open directly mid-action on an impossible or bizarre visual paradox. **Zero greeting, zero "Tahukah kamu", zero channel intro.** | *"He rolled the bomb into camp, but made sure it wouldn't go off."* / *"Plant a tree beside an empty road and cars steer right into it."* / *"He loaded a shotgun with gold and fired it into a gold mine."* |
| **Act 2: Stakes + Deadpan Dialogue Interruption** | `4.0–16.0s` | Establish the crazy goal/problem in 2 punchy sentences, then break narrator flow with **1 short acted character dialogue line** + visual slapstick recoil. | Captain tosses bomb back: *"A bomb that doesn't even explode?! Get out of my tent!"* / Buddy sipping coffee: *"So we're shooting gold... INTO a gold mine?"* |
| **Act 3: Rule-of-Three Absurd Escalation** | `16.0–42.0s` | Escalate the chaos in 3 rapid steps using **diegetic 3D comedy props** and rising stakes (crowds gathering, betting, greedy opportunist cashing in, authority losing their mind). | Guards dive -> dud shake -> swords snap -> whole camp bets gold. / Crash counter `7->0` -> giant flashing neon arrow doubles crashes -> tow truck guy buried in cash -> Sheriff goes anime-rage! |
| **Act 4: Visual Reveal / Karma Plot-Twist Climax** | `42.0–60.0s` | Deliver either (A) a **5-second 3D cutaway / eyeball-portal visual twist** that clicks everything into place, OR (B) a **brutal ironic karma punchline** in the final 3 seconds that makes viewers immediately comment or replay. | Coiled spiral fuse burns right as giant Samurai lifts hammer -> **BOOM!** / Sheriff chops tree -> **plows straight into the stump!** / Rich fool lights dynamite -> **exposes massive solid gold vein `10 FT` past where scammers quit!** |

## 3. Signature Visual Style & Hardware GPU PBR Pipeline
Never render flat unshaded cartoon boxes (`MeshToonMaterial` on environments looks cheap and triggers "AI slop" rejection). Always combine:
1. **Rich Stylized-PBR 3D World (Hardware GPU WebGL Direct3D11):**
   - `THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })` with `ACESFilmicToneMapping` (`exposure: 1.05–1.12`) and `PCFSoftShadowMap`.
   - Detailed environment storytelling: volumetric spotlight shafts / moonlight / sunset sky domes, grass blades, dusty dirt roads, flickering campfires/lanterns, wood grain, rock bump maps, glass reflections, dust motes, and **grounded dark contact/cast shadows under every character and prop**.
   - **GPU Render Command Pattern (AMD Radeon / NVIDIA / Intel Direct3D11 headless):**
     - Chromium flags: `--use-gl=angle --use-angle=d3d11 --enable-webgl --ignore-gpu-blocklist`, `headless=True`, `--workers 2` (fast `~25–28 fps` combined on Radeon 610M iGPU, safe thermals, zero desktop pop-ups).
2. **2.5D Ink-Outlined Pill-Body Stickman Cast:**
   - Curved white/warm-cream spherical head (`SphereGeometry`) + thin dark ink outline (`BackSide`) + crisp 512x512 swappable 2D facial expression sheet (`smug`, `deadpan`, `shock`, `sweat_panic`, `anime_rage_glow`, `greedy_grin`, `laughing_closed`, `grimace_teeth`).
   - Patterned capsule/pill torso with distinctive outfit silhouettes & hats/props so every character is recognizable in 0.2 seconds (miner hat + headlamp, top hat + monocle/mustache, ranger hat + badge, trucker cap, kimono/armor).
   - Thin articulated black stick limbs (`CylinderGeometry`) with expressive silhouette posing—**ZERO meaningless constant idle bobbing/swaying**; hold clean stillness before snapping into punchy comedic gestures.
3. **High-Impact Anime / Slapstick VFX & Diegetic Comedy Props:**
   - **Diegetic 3D Props Replace Ugly Floating Banners:** Put text *inside the 3D world*—flip counters (`DAYS SINCE LAST CRASH: 7 -> 0`), giant glowing neon signs (`DON'T HIT THIS TREE`), newspapers (`MILLIONAIRE DUE TOMORROW`), mine beams (`SURE THING MINE`), highway signs (`TARGET FIXATION`), and floor tape measures (`10 FT`). **NEVER use bulky dark-yellow rounded AI-slop banners!**
   - **Signature Transitions & Impact FX:** Eyeball-pupil zoom portals (dive into character's pupil -> interior POV), anime red glowing eyes, sky-splitting white shockwave rings on heavy strikes, ground crack lightning/sparks, bent-sword noodle physics, flying cash bills, mushroom-cloud explosion + white flash cut (`0.3–0.4s`), macro lens zooms (magnifying glass / coin pan / burning spiral fuse).
4. **Camera & Editing Cadence:**
   - `13–24 shots` per 60s (`12–23 cuts/min`, average `2.5–4.5s/shot` with `0.5–1.0s` rapid comedic reaction inserts).
   - Smooth continuous camera push-ins, orbital swoops, POV chases, and snappy cut-on-action timing (`41–62%` of cuts land on breath pauses or punchline beats).

## 4. Audio, Narration & Subtitle Standards
- **Voice Mix (85% Brisk Narrator + 15% Acted Character Interjections):**
  - Voice active `58–72%` of duration; loudness `-16.5 to -17.2 dBFS`, peak `-2.2 to -2.7 dBFS` (`48 kHz`).
  - Use a punchy, conversational, slightly mischievous storytelling narrator voice (ElevenLabs `eleven_v3` / `eleven_multilingual_v2`) punctuated by 1–3 distinct acted character voices for comedic dialogue lines.
- **Dense Comedic Foley SFX (`26–35` distinct hits per 60s):**
  - Every micro-action gets a crisp, tactile SFX synced to the exact frame: rolling thud, sword *TWANG/SNAP*, cash *CHA-CHING*, car tire screech + crunch, anime rage bass rumble, axe *WHOOSH* + shockwave boom, shotgun blast, wood bonk, match strike, dynamite hiss + explosion.
- **Mischievous Storytelling BGM:**
  - Light rhythmic pizzicato / acoustic mischief bed during setup & escalation, dropping out for `0.2–0.4s` of dead silence right before a punchline or explosion, then shifting to suspenseful/cinematic swell during twist reveals.
- **Minimalist Viral Subtitles:**
  - Clean `1–2 words` per cue (`max_words=2`), bold white rounded sans-serif (`Segoe UI` / `Montserrat ExtraBold`), crisp black outline + soft drop shadow, centered lower-third (`~78–83%` height), zero noisy background boxes.

## 5. Pre-Completion Zero-Defect Hard Gate
Never ship a Short before verifying:
1. 12-frame GPU PBR spot-check covering every act, prop, character clearance, and diegetic text readability.
2. Full QA script (`BLACKDETECT=0`, `FREEZEDETECT=0`, `bad_punct=[]`, `-16.5 ± 1.0 dBFS`, zero subtitle/prop collision).
3. Direct multimodal watch-through (`read_file`) of the final MP4 from `00:00` to end.
