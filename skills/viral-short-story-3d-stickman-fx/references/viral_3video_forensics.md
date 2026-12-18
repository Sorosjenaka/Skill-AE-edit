# Forensic Breakdown of 3 Million-View 3D Short-Story Shorts (`rea-video` + Multimodal Review)

All 3 reference Shorts were decomposed via `rea-video` (`decompose` + `summary` + `review` + `apply-review --by Antigravity`) and verified frame-by-frame. Because the Stylized-PBR 3D lighting and volumetric bloom are so rich, deterministic heuristics initially mistook 61–92% of shots for `ai_video` or `live_action`; direct multimodal review confirmed **100% (`57/57` shots)** are real-time 3D PBR environments paired with 2.5D ink-outlined pill-body stickman characters (`cg_3d`).

## Comparative Metrics Table

| Metric | V1: *Flying Thunder Bomb* | V2: *Lonely Tree / Target Fixation* | V3: *Salting the Gold Mine* | Target Standard |
| :--- | :--- | :--- | :--- | :--- |
| **Duration** | `59.07s` | `59.43s` | `61.07s` | `58–62s` |
| **Format** | `9:16` @ `30fps` | `9:16` @ `30fps` | `9:16` @ `30fps` | `1080x1920` @ `30fps` |
| **Detected Shots** | `13 shots` (`12.2 cuts/min`) | `20 shots` (`19.2 cuts/min`) | `24 shots` (`22.6 cuts/min`) | `14–24 shots` (`2.5–4.2s` avg) |
| **Voice Coverage** | `58%` | `61%` | `72%` | `58–72%` |
| **Audio Loudness / Peak** | `-17.2 dBFS` / `-2.7 dBFS` | `-17.1 dBFS` / `-2.2 dBFS` | `-16.8 dBFS` / `-2.5 dBFS` | `-16.8 dBFS` / `-2.5 dBFS` |
| **SFX Hits** | `26 hits` (`14` distinct) | `32 hits` (`16` distinct) | `31 hits` (`17` distinct) | `26–35` crisp hits/min |
| **Subtitles** | `1–2` words white+black stroke | `1–2` words white+black stroke | `1–2` words white+black stroke | `1–2` words clean lower-third |
| **Story Genre** | Historical comedy + clever twist | Absurd comedy escalation + mini-psychology reveal | Pure con-man irony + instant karma twist | Pure entertainment short story |
| **Main Cast Size** | `3` archetypes + camp crowd | `2` leads (`Tow Guy` + `Sheriff`) + worker | `4` distinct roles (`Miner`, `Buddy`, `Rich Guy`, `Expert`) | `2–4` distinct characters |

## Signature Craft Techniques Observed Across All 3 Videos

### 1. Hook Craft (`0.0–4.0s`)
- Never starts with a question ("Pernahkah kamu...?"). Always starts with a **concrete absurd action in motion**:
  - V1: Rolling a black iron bomb toward laughing Samurai around a moonlit campfire.
  - V2: Planting a seed -> instant giant tree -> white SUV immediately swerves off straight road and crashes.
  - V3: Loading shiny gold nuggets into a double-barrel shotgun and blasting them into a cave wall.

### 2. Comedic Escalation & Visual Gags
- **V1:** Captain violently tosses bomb back -> guards leap into wooden barrels -> swords snap and bend like rubber -> entire army lines up placing gold bets -> massive horned-helmet boss raises hammer -> spiral fuse hits powder -> mushroom cloud.
- **V2:** Flip counter resets `7 -> 0` -> town nails carnival-style flashing red arrow `"DON'T HIT THIS TREE"` -> crashes double -> tow truck guy chills in lawn chair buried in green bills -> Sheriff drives `15 mph` and STILL crashes -> glowing red anime rage eyes -> axe chop splits sky clouds with shockwave ring -> drives back happily and **flips straight over the tree stump**.
- **V3:** Rich buyer arrives in white tux + vintage car -> bonks head on `"SURE THING MINE"` timber -> monocle expert pans flattened shotgun flakes -> rich buyer laughs off fraud -> nervous scammers bolt with cash -> clueless buyer lights dynamite off cigar -> dust clears to reveal solid gold vein + yellow tape measure reading **`10 FT`**.

### 3. Lighting & Atmospheric Contrast
- **V1:** Cool indigo moonlit night (`~6500K`) contrasted against warm orange campfires, lantern glow, golden sparks, and blazing final explosion.
- **V2:** Bright crisp rural daylight (`~5500K`) flipping via eyeball-pupil transition into dark stormy blue-black rainy night POV (`~7000K`) with volumetric headlights and warm neon red arrow glow.
- **V3:** Rich warm amber underground lantern lighting (`~3200K`) with dusty volumetric ceiling spotlights, high-saturation gold sparkles, contrasted with sunny canyon exterior.
