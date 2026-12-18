---
name: logo-3dstroke-colorama-trail-fx
description: >-
  High-craft 16:9 (1920x1080 @ 30fps) Advanced Logo Animation & Trail Stylization System reverse-engineered via
  yt-dlp + rea-video (15/15 eye-reviewed) + moodreel from Chris's viral After Effects tutorial pvu2cmJWEfI
  ("This One Trick Makes Logo Animations 10x Better", 5.92x outlier, 408.79s / 48.0s showcase reel, 112.3 BPM F major).
  Covers 5 modular logo-animation pillars ported 100% to local headless tools (HyperFrames/GSAP/SVG/WebGL2 GLSL,
  Blender 5.3 GPU + Forma, Effekseer 1.80.8 dual-pass alpha VFX, VectorCraft SVG, earshot/SoundCraft SFX):
  (1) 3D Stroke tapered spiral trails & multi-color staggered repeaters (SpiralPathMaker Ring 10 / Turns 15 / Growth 1.1),
  (2) Organic liquid curved lead-in stroke with Thickness-over-Path surge & Roughen Edges border-to-zero dissolution,
  (3) Per-letter centered-anchor elastic bounce stagger + offset color-echo liquid drip mask reveal,
  (4) Inner-Shadow luminance ramp -> Colorama phase-shift holographic pastel rim trails & radial petal repeaters,
  (5) Staccato 1-6 frame rectangular block glitch, checkerboard micro-flash, & LED dot-matrix (Ball Action) accents.
  Use whenever designing opening/closing brand logo stings, glassmorphic wordmark reveals, or meme/promo intro/outro marks.
---

# `logo-3dstroke-colorama-trail-fx` — 5-Pillar 3D-Stroke, Colorama-Trail & Glitch Logo Animation System

> **Source Reference:** YouTube `pvu2cmJWEfI` — *"This One Trick Makes Logo Animations 10x Better | After Effects"* by Chris (`5,110` subs, `30,272` views = **`5.92x` outlier**, `2026-02-25`, `1920x1080 @ 30fps`, `408.79s` full / `48.00s` showcase reel, `112.3 BPM`, `F major`).
> **Grammar, Not Content:** Reuse the **5 motion/shader techniques, exact cubic-bezier curves, taper curves, and luminance-to-gradient mechanics** — NEVER reuse the reference's demo logos (`Instagram`, `TOMATO SAUCE`, `HEARTZ`) or any restricted legacy brand assets.

---

## 1. The 5 Core Logo Animation Pillars (AE Original -> Local Headless Stack)

| Pillar | After Effects Technique (`pvu2cmJWEfI`) | Exact Key Parameters Read from Reference | Local Headless Implementation Stack (`16:9 1080p30`) |
|---|---|---|---|
| **P1: 3D Tapered Spiral Trails** | Red Giant **3D Stroke** + **SpiralPathMaker v0.1** + **Repeater** + 3D Transform X/Y/Z | `Ring Width: 10`, `Turns: 15`, `Growth: 1.1`, `Swirl: CW`; `Thickness: 31.9`; `Thickness Over Path`: trapezoidal bell (`0% -> 100% @ 0.22 -> 100% @ 0.78 -> 0% @ 1.0`); `Start`/`End` `0% -> 100%` with `4-6f` start lag; 3 staggered color layers (`#007BFF` / `#FFE033` / `#FFFFFF`) or comet ramp (`#FFEE00 -> #FF2A3B -> #EC1C7A -> #7B2CFF`) | **Three.js / WebGL2** `TubeGeometry` with tapered radius + UV trim shader, **OR Blender 5.3 GPU (EEVEE Vulkan)** Bevel Curve + `start/end` factor + `Curve Radius` ramp, **OR Effekseer 1.80.8** ribbon/aura presets (`Simple_Ribbon_Sword.efkefc`, `Aura01.efkefc`) |
| **P2: Liquid Lead-In + Roughen Dissolution** | Curved mask lead-in path + **3D Stroke** thickness surge + **Roughen Edges** | Start stroke outside/curved into final logo stroke; spike `Thickness Over Path` mid-inflow then settle to exact logo width; animate **`Roughen Edges Border: 26.45 -> 0`** over `~17f` (`0.57s` @ `30fps`) so organic splatter snaps razor-crisp on lockup | **SVG `<feTurbulence>` + `<feDisplacementMap>`** (animate `scale` `26 -> 0`) driven by GSAP paused timeline inside **HyperFrames**, or **GLSL fBm UV displacement** decaying to `0` at lock frame |
| **P3: Letter Overshoot + Color-Echo Drip** | Per-letter masked precomps (centered anchor) + Scale bounce + **Mask Path top-down drip** + duplicated bottom **Fill** layer time-offset earlier | Split glyphs cleanly, center anchor on each glyph, stagger Scale `0% -> 100%` synchronized to incoming stroke tip (`0.05–0.08s` per glyph); for secondary wordmark, mask-drip top->bottom + duplicate underneath tinted to hero accent color offset **`3–5 frames` earlier** (`0.10–0.17s`) + subtle global precomp scale push (`1.00 -> 1.05`) | **VectorCraft SVG** separated glyph paths + **HyperFrames + GSAP** staggered `scale` with custom bounce/overshoot ease + dual-layer SVG `<clipPath>` wave with `3–5f` delay offset |
| **P4: Inner-Shadow -> Colorama Holographic Trails** | White logo/shape + **Layer Style: Inner Shadow** -> Precomp -> **Colorama** (`Output Cycle` custom pastel palette, animated `Input Cycle Phase Shift`) | **The core "10x better" trick:** white core + deep black edge falloff (signed-distance luminance ramp `0..1`) remapped through a smooth 4-stop gradient wheel (`Cycle Repetitions <= 1.00`, `Interpolate Palette: ON`, phase shift `0° -> 360°`). Example pastel wheel: `#FFFFFF -> #8AE5FF -> #C8A8FF -> #FF62B8 -> #FF9400`. Also works on 6-petal radial repeater with bend warp | **WebGL2 / GLSL 2D Signed-Distance / Blurred-Alpha Inner-Shadow -> 1D Palette LUT (`fract(lum * reps + phase)`) shader** — works identically on solid glass refraction rims, orbiting star/heart ribbons, & vector emblems! |
| **P5: Staccato Block + Checkerboard + LED Glitch** | Trimmed solid (`1–6 frames` = `33–200ms`) + multi-rect masks + **CC Ball Action / Live Dots** LED screen matrix | Hot-magenta (`#F1184C`) / gold (`#FFE033`) rectangular mask bars lasting `1–2f` (Layer 3) & `6f` (Layer 2) right before/across impact cut; `1–3f` checkerboard micro-strip; `0.7s` optional pure-black silence beat before sharp slash-reveal | **HyperFrames CSS/Canvas** discrete frame-stepped rects + radial-gradient LED dot grid (`background-size: 14px 14px`) + **Effekseer 1.80.8** `actionLines_radial` / `ToonHit` 2-frame impact overlay |

---

## 2. Exact Flow Easing Curves (Extracted Directly from Reference UI)

Always use these measured curves instead of flat linear or generic `ease-in-out`:

| Curve Name | Exact `cubic-bezier(...)` | Where Seen in `pvu2cmJWEfI` | Motion Feel |
|---|---|---|---|
| **Snap S-Whip** | `cubic-bezier(0.94, 0.08, 0.00, 1.00)` | Tomato Sauce 3D stroke trim, letter scale entrance, 3-layer spiral reveal | Extreme anticipation dwell -> explosive whip surge -> silky long lock settle |
| **Exponential Snap-Out** | `cubic-bezier(0.00, 0.89, 0.00, 0.93)` | Colorama phase surge, Inner-Shadow glow bloom, post-impact drift | Instant punch out of frame 0 -> velvety exponential glide |
| **Whip In-Out** | `cubic-bezier(0.47, 0.09, 0.00, 0.93)` | Spiral burst comet orbits (`0.47, 0.09, 0.00, 0.50` / `0.93`), glitch block whip | Rapid acceleration past camera lens -> clean deceleration |
| **Global Drift** | `linear` (`scale 1.00 -> 1.05` over `1.5–2.5s`) | Final precomp lockup hold (`05:06–05:11`) | Prevents dead static hold frames after logo settles |

---

## 3. Recommended Application: Opening & Closing Logo Stings (`16:9 1080p30 EN`)

### A. Opening Hero Sting (`3.5s` / `105 frames` @ `30fps` — e.g. Solid Glass Brand Intro)
1. **`0.00–0.40s` (`f0–f12`)**: Deep obsidian/glass backdrop + 2-frame staccato LED dot-matrix micro-flash (P5) launching a clockwise Z-depth 3D tapered spiral comet vortex (`3` staggered layers in brand accent + white + glass-cyan, `Ring 10 / Turns 15 / Growth 1.1`, `Whip In-Out`) (P1).
2. **`0.40–1.10s` (`f12–f33`)**: Foreground comet ribbon sweeps past camera with shallow DOF bokeh (`38.1s` signature move!) while ribbons collapse inward into the extruded **Blender 5.3 EEVEE Vulkan Solid Glass brand emblem** + `Roughen Edges` border dissolves `26 -> 0` on contact (P1 + P2).
3. **`1.10–1.80s` (`f33–f54`)**: Brand wordmark glyphs pop in sequentially (`0.06s` stagger, centered anchors, `Snap S-Whip` overshoot) synced to an arcing hero ribbon; tagline reveals top-to-bottom via **liquid drip mask + `4f` offset accent color-echo** (P3).
4. **`1.80–3.50s` (`f54–f105`)**: **Inner-Shadow -> Colorama Phase-Shift** iridescent holographic sheen sweeps smoothly across the emblem rim (`Cycle Repetitions: 0.85`, phase `0 -> 360°`, `Exponential Snap-Out`) + subtle Effekseer stardust glints + continuous `1.00 -> 1.04` global camera push (P4).

### B. Closing Outro Sting (`4.0s` / `120 frames` @ `30fps`)
- Reverse `0.25s` RGB/LED-dot micro-glitch transition -> twin calligraphic tapered slash sweep -> crisp centered Solid Glass emblem + URL/CTA handle + `Colorama` slow shimmer loop + final `0.3s` sub-bass bloom settle.

---

## 4. Reference Files in This Skill

- [shot-map.md](references/shot-map.md) — Full `408.79s` chapter index + `15/15` eye-reviewed `showcase_48s.mp4` shots (`0.10s` transition logs & pixel-detector dispute notes).
- [style-dna.md](references/style-dna.md) — Measured HEX palettes, typography polarity, exact AE curves, and `moodreel` quantitative measurements (`camera`, `origin`, `sync`, `dossier`, `measure`).
- [logo-animation-recipes.md](references/logo-animation-recipes.md) — Production code recipes for **HyperFrames/GSAP/SVG**, **WebGL2 GLSL Colorama shader**, **Blender 5.3 GPU EEVEE Vulkan**, **Effekseer 1.80.8 dual-pass alpha**, and **VectorCraft SVG**.
- [audio-voice-map.md](references/audio-voice-map.md) — `112.3 BPM` / `F major` audio breakdown + `earshot`/`SoundCraft` SFX cue map for logo stings.
- [qa-checklist.md](references/qa-checklist.md) — Zero-Defect pre-delivery frame-by-frame logo QC gate.

---

## 5. Locked Windows Production Guardrails

- **Output Spec:** `16:9` (`1920x1080`) @ `30fps`, `libx264 -pix_fmt yuv420p -movflags +faststart`, FFmpeg `-threads 4`.
- **Zero Desktop GUI Popups:** Always run `blender --background`, `Effekseer.exe -cui`, Puppeteer `--headless=new --use-angle=swiftshader --enable-unsafe-swiftshader`, `CREATE_NO_WINDOW`.
- **Brand Purity:** Always supply the target project's real verified logo (e.g., official **Lumora** mark from `lumora_banger/assets/brand/`). ZERO demo tutorial logos and ZERO restricted legacy brand assets.
- **Sequential Heavy Renders (`7.2 GB` RAM host):** Pre-bake Blender EEVEE Vulkan glass plates and Effekseer VP9 alpha WebM clips sequentially before compositing in HyperFrames/FFmpeg.
