---
name: highcraft-3d-serialized-story-fx
description: High-Craft 9:16 3D PBR Serialized Short-Story Production & Channel Growth System ("Museng Growth Playbook + Studio-Grade Three.js GPU PBR Pipeline"). Combines AMD Radeon/WebGL Direct3D11 Hardware GPU rendering, PMREM HDR reflections, multi-strand tapered Bezier 3D hair, tailored 3D clothing/props, bump-mapped architectural environments, and Zero-Defect QA Hard-Gates WITH the data-backed 3-Part Serialized Mystery Format (Frame-0 Giant Hook Title + "BAGIAN X/3" badge matching thumbnail 100%, zero-delay narration from 0.0s, mandatory 3-second recap on Parts 2 & 3, 10-second micro-hook/twist cadence, mid-video comment-bait engagement prompt, cliffhanger/emotional-payoff endings, and 3-platform TikTok/Shorts/Reels distribution). Use whenever producing serialized 3-part vertical 3D story shorts for channel growth, building recurring-character mystery/drama series, or creating studio-grade 3D PBR short stories on Windows.
---

# High-Craft 3D PBR Serialized Short-Story & Growth System (`highcraft-3d-serialized-story-fx`)

Battle-tested across **EP012** (*"Jam Tangan 10 Detik yang Menghapus Kenangan"*, `BLACKDETECT=0`, `FREEZEDETECT=0`, 28-part geared brass watch + multi-story brick café + 15-18 strand sculpted 3D hair) and fused with the **Museng Channel Analytics Growth Playbook** (benchmarking `@museng36` / `@museng_28` vs `@kubikelu`'s 236k-view 24-hour breakout).

---

## 1. Mandatory Channel Growth Format (ZERO-EXCEPTION RULES)

Every series produced with this skill MUST follow the **3-Part Serialized Relatable Mystery Formula** (see full analytics & benchmark in `references/museng-growth-playbook.md`):

1. **One Niche, Fixed Recurring Cast, Fixed Setting:**
   - NEVER publish disconnected random-fact videos. Build recognizable IP with a **recurring protagonist** (e.g., **Raka**, anak kos / pekerja muda Indonesia at **Kos Gang Melati**) and consistent visual style across every series so algorithms immediately know who to serve it to.
   - Topics MUST center on **relatable everyday Indonesian conflict** (kos/kontrakan, uang, kantor, tetangga, keluarga, sekolah) wrapped in **mystery or deep emotion**. Unique facts are seasoning only, never the main dish.
2. **3-Part Serialized Mystery Architecture (`60s–95s` max per episode):**
   - **`0.0s–2.4s` (Frame-0 Thumb-Stop = Thumbnail 100%):**
     - Giant high-contrast **Hook Title** on screen at frame `0` matching the thumbnail verbatim (never open on a blank object without text!).
     - Crisp **`BAGIAN 1/3`** / **`BAGIAN 2/3`** / **`BAGIAN 3/3`** badge visible **ONLY during `0.0s–2.65s` (Frame-0 hook)** and then hidden completely for the rest of the video (NEVER pin the part badge across the whole video!).
     - Voice narration starts at `0.06s` with ZERO silent intro or logo bumper.
   - **Mandatory 3-Second Recap on Parts 2 & 3 (`0.0s–4.5s`):**
     - Solves the Kubikelu sequel drop-off (`71k -> 12k -> 3.4k`) so cold-feed viewers entering on Part 2 or Part 3 understand the mystery instantly: *"Kemarin, aku nemu [konflik inti]..."*
   - **10-Second Micro-Hook / Twist Cadence:**
     - Every ~10 seconds MUST introduce a new visual reveal, question, clue, or *"tapi ternyata..."* twist. Zero flat mid-section valleys.
   - **Mid-Video Comment Bait (`~30s–42s`, Hottest Tension Peak):**
     - NEVER place comment CTAs at the dead last second. Trigger a polarizing, relatable choice question RIGHT at the midpoint peak (e.g., *"Kalau kamu nemu amplop 2 juta tiap bulan tanpa nama, diambil atau dicari tahu? Tulis di komen!"*) paired with a clean 3D/HUD visual choice overlay.
   - **Ending Grammar:**
     - **Parts 1 & 2:** Sharp **cliffhanger** freeze/reveal with verbal hook to the next part + smooth visual loop bridge.
     - **Part 3 (Tamat):** Deep **emotional payoff**, full mystery resolution, AND a subtle teaser + follow CTA for the next serialized mystery.

---

## 2. Studio-Grade 3D PBR Visual Craft Standard (Anti-Slop Rules)

Never fall back to flat primitives, helmet-cap hair, or plain boxes (see full checklist in `references/highcraft-3d-pbr-checklist.md`):

1. **Multi-Strand Tapered Bezier 3D Hair (`addHairStrand`):**
   - 12–18 individual `QuadraticBezierCurve3` tapered `TubeGeometry` strands per character (feathered forehead bangs completely hiding any skullcap hairline seam, sideburns/wavy cheek locks, layered back hair, plus signature accessory such as a hairpin, hoodie hood, or reading glasses).
2. **3D Tailored Clothing & Hero Props:**
   - Real 3D collars, draped knit scarves with fringe tassels, flared trench hems, pockets/drawstrings, wristwatches, padlocks, envelopes with banknotes, smartphones, framed photos, and multi-rib curved umbrellas.
   - Every hero prop (watch, door padlock, envelope, CCTV monitor, wall clock, vehicle) MUST consist of **15–30+ articulated PBR sub-parts** with real bevels/details and animated motion.
3. **Architectural PBR Worlds + PMREM HDR Reflections:**
   - Always assign `scene.environment = buildNightCityEnvMap(renderer)` (or warm indoor PMREM) so metallic brass, chrome, wet floors, ceramic tiles, and glass reflect rich light.
   - Procedural 512x512 canvas albedo + bump textures for brick/plaster/wood/tile/asphalt; recessed glowing interiors; layered foreground/midground/background depth.
   - **Zero Clipping & Clean Camera Corridors:** Keep characters strictly clear of furniture/doors; exclude foreground rain/particles from a `0.7m` corridor around hero eyes during close-ups.
4. **Pixar-Balanced Character Rig (`CurvedLimb` + `EmotionalFaceSheet`):**
   - Always instantiate a fresh `new THREE.QuadraticBezierCurve3(...)` inside `CurvedLimb.update()` (never mutate existing curve vectors due to Three.js `cacheArcLengths`).
   - Eye spacing `sep = 45` on a `512x512` face sheet so eyes sit naturally front-centered in both front and 3/4 views, with expressive states (`warm`, `curious`, `worried`, `shock`, `terrified`, `determined`, `crying`, `empty_hollow`).
5. **9:16 Vertical Framing (`FOV = 38–42`):**
   - Macro prop shots: `D = 2.8m–4.0m` (full prop + key detail cleanly inside frame).
   - Single-character close-up: `D = 2.3m–2.8m`.
   - Two-shot / hallway wide: `D = 4.5m–6.8m`.

---

## 3. Hardware GPU Rendering & Zero-Defect QA Hard-Gate

1. **Headless AMD Radeon / D3D11 GPU Renderer (`scripts/render_gpu_pbr_template.py`):**
   - Uses Playwright Chromium (`headless=True`, ZERO desktop GUI windows) with `--use-gl=angle --use-angle=d3d11 --enable-webgl --ignore-gpu-blocklist`.
   - Always run `--spot-times` (12–16 key frames stitched into a 4x4 contact sheet) and inspect visually BEFORE launching `--workers 2` full render.
   - Burn crisp bold white/yellow ASS subtitles (`max_words <= 2`, `bad_punct = []`) + Frame-0 giant Hook Title + `BAGIAN X/3` badge + mid-video comment-bait card cleanly via FFmpeg (`-threads 4`).
2. **Mandatory Hard-Gate QA Before Delivery:**
   - Run `qa_video_template.py` verifying: `BLACKDETECT count=0`, `FREEZEDETECT lines=0`, `bad_punct=[]`, audio mean `-16 to -20 dB` with peak `<= -1.5 dB`, identical `SHA-256` between `out/` and root copy.
   - Inspect ALL contact sheets AND watch/listen directly to the final `.mp4` via `read_file`. Fix ANY defect and re-render before declaring done.

---

## 4. Three-Platform Distribution & Iteration SOP

Always deliver alongside each episode:
- **Exact Upload Titles** (curiosity style: *"Ternyata..."*, *"Kok ada orang yang..."*).
- **Thumbnail Frame-0 Spec** (100% identical to `0.0s` text + `BAGIAN X/3` badge).
- **Ready-to-Paste Caption** (`1 hook percakapan + emoji + Bagian X/3 + ajakan follow + 5 hashtag: 1 brand #Museng, 2 niche, 2 episode`).
- **Simultaneous 3-Platform Posting Window:** YouTube Shorts + TikTok + Instagram Reels on the same day (`11.00–13.00` or `19.00–21.00 WIB`, 1 episode/day, reply to every comment in hour 1; target Stay Rate `>50%`, never delete & reupload on YouTube).
