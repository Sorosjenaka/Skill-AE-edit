---
name: persona-zine-cutout-p2id-fx
description: >-
  High-craft 16:9 (1920x1080 @ 30fps, ~80s) Persona 5 Confidant Dialogue + Japanese Print-Zine MV (PdNoZN) +
  CUTOUT UI Peeking-Eyes Interactive Explainer system. Features strict 5-color harmony (#111113 Ink, #F7F1E1 Cream,
  #E01E2B Crimson, #F6C82A Gold, #18B8D8 Ocean Teal), authentic Shigenori Soejima / Atlus slanted HUD & jagged
  dialogue/choice/shop menus, Light-to-Dark mode flips, 116 BPM Acid-Jazz BGM, 0.68s Dead Silence Drop, earshot foley,
  and Gemini 2.5 Flash multi-character dialogue VO.
---

# Persona 5 × Print-Zine × CUTOUT UI Explainer System

## 1. Trigger Rules
- **Use when:** User asks for a Persona 5 style storytelling explainer, visual-novel dialogue video, anime/zine product launch, or Pvium/Web3/SaaS story video with crisp 2D character acting, jagged dialogue/choice/shop UI, and high-retention pacing (`65–85s` sweet spot).
- **Do NOT use when:** User requests photoreal live-action, minimalist monochrome line art, or 3D clay/stickman styles.

## 2. Locked 5-Color Harmony (Zero Weird Colors / Zero AI Slop)
1. **Ink Black (`#111113`):** Manga linework, jagged speech boxes, Dark Mode canvas (NEVER `#000000`).
2. **Warm Cream Paper (`#F7F1E1`):** Light Mode print-zine canvas with subtle Ben-Day dot halftone (`11px` spacing, `9.5%` opacity).
3. **Signal Crimson (`#E01E2B`):** Danger/problem beats only (typos, scams, warning stamps).
4. **Acid Gold (`#F6C82A`):** Monetary values, emphasis headers, Step 1 halftone block.
5. **Brand Solution Accent (`#18B8D8` Pvium Ocean Teal + `#0B6E8A` Deep Teal):** Solution reveal, Takemi-style Shop/Payment Menu, and Connected Finale.

## 3. Character Art & Chroma-Key Matting Rules
- Generate all characters with one strict Japanese manga ink style bible (bold `#111113` outlines, crisp 2-tone cel shading, subtle halftone shadows, ZERO 3D plastic blur).
- **Smart Chroma Key Selection:**
  - Use solid `#00FF00` pure green for crimson-jacket characters (`Ren`) so red sleeves suffer 0% despill damage.
  - Use solid `#FF00FF` pure magenta for navy/teal-accented characters (`Sora`) so teal trims suffer 0% despill damage.
- Always clean BOTH outer background and enclosed pockets, apply 1px inward edge trim + RGB spill decontamination, and derive the Persona 5 Shop Menu pure-white silhouette directly from the matted character portrait alpha.
- **Zero Static Pose Recycling:** Provide 4–5 distinct poses/plates for the lead (`desk`, `phone closeup`, `macro eye cut-in`, `panic dialogue bust`, `celebration leap`, `pointing hype`) and 2–3 for the confidant (`dialogue bust`, `phone profile`, `white silhouette`).

## 4. Visual Modules & Motion Grammar
- **Opening & Outro Bookends:** Concentric pulsing radar rings + 64-bar live waveform + vector phone icon (Crimson incoming -> Ocean Teal Connected Brand Logo with radial backlight).
- **Persona 5 Dialogue System:** Slanted top-left Date/Time HUD, jagged black-and-white speech trapezoid with skewed name plate, auto-centered when no bust portrait is shown, right-side diagonal B&W shard Choice Menu.
- **CUTOUT Peeking-Eyes Card:** Cropped macro eye strip peeking above a live-typing input box, flipping cleanly from Cream Light Mode to Ink Dark Mode at the solution reveal.
- **Persona 5 Shop/Payment Menu:** Ocean Teal diagonal shard backdrop, right-side pure-white character silhouette, left tilted white paper ledger with sliding jagged black cursor ribbon, top-right skewed balance box (never overlapping bottom dialogue!), skewed black confirmation popup, and pure-vector warning stamps (ZERO emojis, ZERO em-dashes `—`, ZERO hashtags inside video).

## 5. Audio & Production Pipeline
- **VO:** Dual-character Gemini 2.5 Flash TTS (`Kore` + `Puck`, `atempo=1.18–1.22` for crisp anime pacing, explicit phonetic spelling for brand names like `"Pee-vee-um"`).
- **BGM:** 116 BPM Acid-Jazz / Funk (`Fm9->Bb13->DbMaj9->C7alt` tension -> mandatory `0.68s` Dead Silence Drop after `earshot` `downlifter/tape` -> `EbMaj9->Fm9->Gm7->AbMaj9` uplifting Persona 5 groove) with `-5.6 dB` VO auto-ducking.
- **Loudness & QC Hard Gate:** `I = -14.0 ± 0.5 LUFS`, `True Peak <= -2.0 dBFS` (`alimiter=limit=0.72`), `blackdetect=0`, `freezedetect=0`, `data-duration` matched to exact measured master WAV duration, and both `window.__timelines[compId]` and `window.__timelines.root` registered.
- **Reference Implementation:** `c:/Users/Refalia/Downloads/Video Motion/pvium_persona_lastcall/` (`engine_persona.js`, `build_audio_persona.py`, `matte_cutouts.py`, `build_ae2026_finish_persona.jsx`).
