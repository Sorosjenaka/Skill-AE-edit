---
name: crimson-cyberhud-moltendrip-ae-fx
description: >-
  Production-proven 16:9 (1920x1080 @ 30fps/60fps, 16-bit, ~21.25s, 128.8 BPM) Solo-Leveling Dark-Crimson Cyber-HUD,
  True 3D Glass Hero Tile + Dual-Core Electric Saber Click -> Radial Tech Specs HUD, Diagonal Cream-Gold Checkerboard
  3-Card Showcase Wall, Two-Layer Handoff Native 3D Glass Shatter (`APC Shatter`), Molten Calligraphy Blood/Bronze Drip
  (`Chiller-Regular` + `CC Smear <= 96` + `CC Glass` + `CC Light Sweep`), and Pitch-Black Metallic Crimson Glass Pill +
  Wave-Warp Arched CTA system reverse-engineered via rea-video + moodreel and hardened in live After Effects 2026 V2.2
  production (ZERO ADBE Fractal Noise, ZERO paid 3rd-party plugins, ZERO salmon wash).
---

> **AE Studio · 30 fps** — Perlakukan timing asli di bawah sebagai referensi. Konversi waktu ke frame master dengan pembulatan dari detik × 30. Untuk skrip lama, periksa FPS, jumlah frame, cue audio dan durasi ekspor pada salinan sebelum render.

# Crimson Cyber-HUD & Molten Liquid-Drip AE 2026 System (`crimson-cyberhud-moltendrip-ae-fx` v2.2)

Reverse-engineered via `rea-video` (`confidence 0.879`, 10/10 visual review) + `moodreel` (`origin`, `dossier`, `camera`, `sync`) from `document_6116264803687211757.mp4` (`21.25s`, `128.8 BPM`, by `@r7anied`) and battle-tested in live Adobe After Effects 2026 (`26.0x67`) production (`Optimum_Crimson_CyberHUD_21s_V2_1080p_30fps.mp4`).

---

## 1. Trigger Rules (KAPAN DIPAKAI & KAPAN DILARANG)

### KAPAN DIPAKAI
- Promo launch / feature showcase / Web3 & protocol hype edit berenergi gelap & agresif (`Solo-Leveling Cyber-HUD`, dark anime/character showcase, molten calligraphy reveal).
- Saat butuh **value-drop hook** yang memicu *saves* (3D glass icon diklik kursor -> meledak jadi diagram radial 45° specs/fitur) disusul **8x luma shock** (void gelap -> dinding checkerboard krem-emas 3-card -> ledakan kaca 3D `APC Shatter`).
- Saat ingin memamerkan **contextual-to-isolated proof** (judul molten menempel di atas footage/artwork dulu, lalu cut lewat 8-frame blackout ke pitch void untuk memamerkan *shader* tetesan cair & kilau chrome berjalan).

### KAPAN DILARANG
- **DILARANG** dipakai untuk brand corporate/medis/minimalis terang.
- **DILARANG** memakai `ADBE Fractal Noise` (CUDA red scanline VRAM corruption) atau plugin berbayar (`Saber`, `Optical Flares`, `Deep Glow`) — wajib pakai substitusi 100% native AE 2026 di bawah.
- **DILARANG** memakai glow original salmon-pink (`#EF4444` pada `ADBE Glo2` original mode) atau bokeh bulat isi (*polka-dot confetti*) — wajib **True Blood-Crimson A&B Glow** (`ADBE Glo2-0007 = 2`) dan **Hollow Glowing Ring Bokeh (`0%` fill)**.
- **DILARANG** menyisipkan ikon YouTube Play segitiga atau teks `"link in bio."` di outro kecuali user secara eksplisit meminta tautan kanal YouTube — default outro selalu **wordmark brand rata tengah** di dalam glass pill hitam-crimson + domain CTA bersih.
- **FPS Rule**: Hormati FPS pilihan user (default **`30 fps`** memakai `AEStudio.autoPolishAndFinish(comp, { allowPosterize: true })`, atau `60 fps` jika diminta eksplisit).

---

## 2. Measured DNA & Production-Hardened Beat Map (`30fps` / `60fps`)

| Beat | Window | Visual Structure & Focal Point | Camera & Speed Graph | Palette & Typography | AE Studio 10-Dept Routing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **B01** | `0.00–1.35s` | Solo-Leveling Crimson Cyber-HUD (flared trapezoid light-rails + crackling lightning veins + notched side brackets + bordered `[NOTIFICATION]` + left-aligned serif copy) + glossy floor reflection + 38 hollow ring bokeh across 3 Z-planes | Pull-out, `fastOut` (`88/32`), DOF blur `22 -> 0 -> 13px` | `#040102` void + `#FF060E`/`#FFF2F2` A&B glow; `LEMONMILK-Regular` + `Georgia` | Dept `02`, `04`, `05`, `07`, `08` |
| **B02** | `1.18–3.62s` | Jagged calligraphy blood-drip title (`Chiller-Regular` + `CC Glass` + attached `CC Smear <= 96`) rising over receding blurred HUD + hairline-flanked serif eyebrow + glowing `Georgia` promise line -> radial zoom burst (`3.34–3.76s`) | Pull-out -> `jCutExit` Z-dive into `3.62s` | Arterial crimson `#AD0D14` -> `#1F0305` + chrome sweep | Dept `02`, `03`, `05`, `08`, `09` |
| **B03** | `3.62–5.50s` | **3D Optical Glass / Extruded Hero Tile** + **Dual-Core Electric Saber Perimeter** (`WhiteHotCore` + `CrimsonPlasma`) + rotating pitch-obsidian shadow cones + razor blood-red anamorphic flare + 14-segment `LOADING` bar + bold white cursor slam (`5.30s`) | `lCutEntry` -> `bart_mid_whip`, Y-orbit `-30° -> +18° -> 0°` | Glossy dark ruby/glass + `#FF0810` laser + `OCRAExtended` | Dept `02`, `04`, `05`, `06`, `07`, `09` |
| **B04** | `5.48–6.89s` | 2D screen-locked Radial 45° Tech HUD (prevents Z-push edge clipping): hollow-stroke `CORE SPECS` (`LEMONMILK-Bold` stroke-only), left/right left-aligned `OCRAExtended` callouts + crisp white 45° elbow lines + wide crimson title + italic editorial blurb | Snappy pullback settle (`bart_mid_whip`) | Hollow `#FFE8E8` stroke + `#FF141C` + `Georgia-Italic` | Dept `02`, `03`, `06`, `07`, `09` |
| **B05** | `6.87–9.42s` | Dark matte wall + feathered top-right amber rim + dark tilted slab (`outPoint = 0.72` local) -> blinding exposure flash -> **Diagonal Warm-Cream Checkerboard Wall** + 3D liquid-bronze `Chiller-Regular` header + 3-card layered echo stack (3 hero plates) | `fastOut` -> `jCutExit` (`4.5x` surge into shatter) | Solid `#FFF5EB` base + blush-champagne `ADBE Checkerboard` + golden veil | Dept `02`, `03`, `05`, `07`, `08`, `09` |
| **B06** | `9.42–11.27s` | Two-layer handoff **Native 3D Radial Glass Shatter (`APC Shatter`, `Pattern=6`, `Force 1 Depth=0.0`)** exploding outward around tall condensed fiery `AgencyFB-Bold` kinetic words (`LET'S / SEE / THE / RESULT`) over moody shadow-profile plate | Impact cut -> relentless Z-push (`gentle`) | Deep black `#050204` shard walls + fiery `#FFA442`/`#FF4508` A&B glow | Dept `02`, `03`, `05`, `08`, `09` |
| **B07** | `11.27–14.50s` | `MODE 01`: Massive jagged `Chiller-Regular` wordmark (`375px`) over moody squad mirror plate (`11.27–13.00s`) -> hard 8-frame blackout dip -> isolated on pitch void (`13.16–14.48s`) with **ONE continuous glowing lava stream (`CC Smear Reach <= 96`)** pouring off bottom edge | Continuous Z-drift + subtle roll (`+3.2°`) | `#040102` pitch void + vermilion `#FF5C1E` + `Bahnschrift-SemiBold` badge | Dept `02`, `03`, `05`, `08`, `09` |
| **B08** | `14.50–18.30s` | `MODE 02`: Ultra-dark charred bronze `Chiller-Regular` calligraphy (`#5C1E0A -> #170602`) lit selectively by slow travelling **Liquid-Chrome `CC Light Sweep`** (`Width 130, Intensity 155`) + 1 delicate long thin bronze drop | Slow relentless 3D drift (`Null_Continuous_Drift`) | Dark bronze-obsidian + blinding silver-chrome sweep | Dept `02`, `03`, `07`, `08`, `09` |
| **B09** | `18.30–21.25s` | Glowing circular brand-mark portal (`18.30–18.92s`) morphs via `createParametricShapeMorph` into **pitch-black metallic crimson glass pill (`500x118`)** with centered official brand wordmark + **Wave-Warp arched unfolding CTA (`getoptimum.xyz`)** | Pull-out settle (`mographGlide`) | `#050102` glossy black pill + `#C81E26` rim gleam + `AgencyFB-Bold` | Dept `02`, `04`, `03`, `08`, `09` |

---

## 3. Empirically Verified AE 2026 Production Laws & Gotchas (MANDATORY!)

1. **True Blood-Crimson A&B Optical Glow (`CrimsonDripFX.addOpticalABGlow`)**:
   - Always set `ADBE Glo2-0007 = 2` (`A & B Colors`), `ADBE Glo2-0012 = [1.0, 0.90, 0.90, 1.0]` (hot core), `ADBE Glo2-0013 = [1.0, 0.015, 0.035, 1.0]` (pure saturated blood crimson). Original color glow on `#EF4444` produces cheap salmon pink!
2. **3D Glass Hero Tile Upgrade Requirement (User Permanent Preference — Beat B03)**:
   - Always build the Beat B03 Hero Icon (`PRE_B03_OPTIMUM_APP_TILE`) as a **TRUE 3D Optical Glass / Liquid-Glass Beveled Cube** (glossy refractive glass shell + `CC Glass` specular + Fresnel rim + 7+ stacked 3D bevel slices) — NOT a flat dark matte square!
   - **Critical Parenting Trap**: When parenting 3D extruded bevel slices (`bSlice.parent = optTileLyr`) to a rotated parent in AE, AE auto-compensates child rotation, causing slices to slice diagonally through the hero face! **ALWAYS explicitly zero child rotation immediately after parenting**: `ADBE Orientation = [0,0,0]`, `ADBE Rotate X/Y/Z = 0`, `ADBE Scale = [100,100,100]`.
3. **Continuous Unbroken Molten Drip Law (`CC Smear`)**:
   - Verified matchNames: `From`=`-0001`, `To`=`-0002`, `Reach`=`-0003`, `Radius`=`-0004`.
   - **`Reach` MUST stay `<= 98` (`0 -> 95/96`)!** Setting `Reach > 100` detaches the smeared streak away from the letter stroke leaving a visible gap! Anchor `From` dynamically inside the letter body (`Y ≈ 535`, using measured `hero.rect.width`) and `To` at `Y = 1080` so the stream stays 100% attached.
4. **Two-Layer Handoff Glass Shatter Law (`APC Shatter`)**:
   - MatchName is **`"APC Shatter"`** (NOT `"ADBE Shatter"`). Verified Glass pattern is **`APC Shatter-0006 = 6`** (`3` is Bricks!), **`Force 1 Depth` (`APC Shatter-0026`) MUST be `0.0`**.
   - **Never put `APC Shatter` on the clean 3-card showcase layer** (`6.87–9.42s`) — Bezier ease or default force cracks the center shard prematurely! Always keep a clean layer (`6.87–9.42s`, zero shatter) and hand off on the exact frame (`9.42–10.15s`) to a duplicate shatter layer.
5. **Diagonal Cream-Gold Checkerboard Wall (`B05`)**:
   - `ADBE Checkerboard` makes alternating squares **transparent**! Always place a solid warm-cream backing layer (`#FFF5EB`) directly underneath `checkerWall` so dark background solids never bleed through as black tiles.
6. **Zero-Clip Arched CTA (`B09`)**:
   - Do NOT use vertical `CC Bend It` on wide horizontal text (clips left/right ends). Use **`ADBE Wave Warp`** (`Wave Type = 1` Sine, `Wave Width = 1100`, `Direction = 90°`, `Phase = 90°`, `Wave Speed = 0`, `Pinning = 1` None, animating `Wave Height: 82 -> 0`) inside a wide `1400×420` precomp for a 100% clip-free symmetric arch!
7. **Screen-Locked 2D Radial HUD (`B04`)**:
   - Keep `PRE_B04_RADIAL_TECH_HUD` as **`threeDLayer = false`** (2D overlay) so camera Z-push never pushes left/right `OCRAExtended` callouts off screen edges.

---

## 4. Reference Assets & Reusable Scripts

- `references/01_crimson_hud_notification.png` through `references/10_crimson_pill_outro_cta.png` — 10 ground-truth reference beats
- `references/rea_audio_beatmap.png` & `references/adaptation_plan.json` & `references/moodreel_camera_and_dossier.md`
- `scripts/crimson_hud_moltendrip_recipe.jsx` — ES3 modular AE Studio SDK extension (`addOpticalABGlow`, `createElectricPerimeterTrace`, `createRadialCalloutBranch`, `applyGlassShatterExplosion`, `applyMoltenLiquidMetalShader`)
