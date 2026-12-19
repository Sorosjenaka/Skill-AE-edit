---
name: 03-typography-kinetic-text
description: >-
  Department 03 of the AE Studio 10-Department Architecture (DNA: jayd3nfx, Bricks, SonduckFilm, STUDIO.X).
  Builds kinetic typography strictly via native AE Text Animators (per-word/char Position Y + Opacity + Blur,
  Bricks Dual-Animator Style 4 Bonus, Tracking Swirl Style 3, Char Pop-Rise Style 2, jayd3nfx Mixed Editorial
  Lockup & 3D Circular Orbit Ring, STUDIO.X Prismatic Hollow Outline Reveal, SonduckFilm 3D Scene-Integrated Title).
  ZERO crude layer-scale pops, ZERO emojis, strict 2-font Design Tokens (`Poppins` + `Segoe UI Variable`).
---

# Department 03 — Typography & Kinetic Text (`typography_kinetic_text.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk seluruh headline, hook title, eyebrow label, callout, dan 3D text tunnel.
- Pakai `createKineticTitle()` untuk **headline utama bersih** (`Poppins-Bold`, tracking `-40`, optical center `Y = 47%`, single-accent keyword highlight, optional `CC Light Sweep`).
- Pakai `createDualAnimatorBlurReveal()` (**Bricks Style 4 Bonus**) untuk **hero statement SaaS / Apple / high-retention** — Opacity tuntas dalam `0.67s` sementara Scale/Rot/Blur meluncur lembut hingga `1.00s` sehingga teks sudah 100% terbaca saat masih bergerak!
- Pakai `createCharPopRise({ compactUI: true })` (`riseY: 40`) untuk **teks di dalam kartu UI / search bar / pesan**, atau `compactUI: false` (`riseY: 140`) untuk display besar.
- Pakai `createTrackingSwirlUnpack()` untuk transisi judul editorial modern/stylish.
- Pakai `createMixedEditorialLockup()` untuk **mograph editorial kontras tinggi** (Filled Bold + `-90°` Vertical Connector + Hollow Stroke + pruned opacity flicker saat keluar dari motion blur kamera `jayd3nfx`).
- Pakai `create3DCircularOrbitRing()` untuk **aksen 3D orbit badge / logo halo** (`threeDPerChar = true` + `CC Wide Time` trail).
- Pakai `createPrismaticOutlineReveal()` untuk **opening title / brand reveal gelap mewah** (`STUDIO.X` glowing beveled outline slit `4f` di depan solid fill).
- Pakai `apply3DSceneIntegratedTitle()` untuk **judul dokumenter yang tertanam di balik objek 3D** (`Z = 427`, `Orient Towards Camera`, vertical gradient blend).

### KAPAN DILARANG
- **DILARANG** menganimasikan teks hanya dengan `Transform -> Scale` 0% -> 100% kasar tanpa Text Animator!
- **DILARANG** memakai emoji, lebih dari 2 keluarga font (`Poppins` + `Segoe UI Variable`), atau headline lebih dari `4–6` kata.
- **DILARANG** memasang teks sebelum mengukur `sourceRectAtTime(t, false)` untuk center anchor & fit `85%` safe width.

---

## Parameter & Fungsi `.jsx` (`typography_kinetic_text.jsx`)

| Fungsi | Parameter Kunci | Kurva (`60fps`) | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.Typography.createKineticTitle(comp, opts)` | `{ text, fontSize, inPoint, outPoint, byChar, highlightWord, accentColor, lightSweep }` | `studio` (`85/85`), Ramp Up | Core + `jayd3nfx` + `SonduckFilm` |
| `AEStudio.Typography.createDualAnimatorBlurReveal(comp, opts)` | `{ text, opacitySec: 0.67, settleSec: 1.00, rotDeg: 15 }` | Anim1 `bricksOpacityBurst` (`92/18.44`), Anim2 `studio` | `Bricks` (`MpaGgpw9Qys` Style 4) |
| `AEStudio.Typography.createTrackingSwirlUnpack(comp, opts)` | `{ text, revealSec: 0.67 }` | `bricksCharPop` (`74.19/33.33`) | `Bricks` (`MpaGgpw9Qys` Style 3) |
| `AEStudio.Typography.createCharPopRise(comp, opts)` | `{ text, compactUI: true\|false, revealSec: 1.00 }` | `bricksCharPop` (`74.19/33.33`) | `Bricks` (`MpaGgpw9Qys` Style 2) |
| `AEStudio.Typography.createMixedEditorialLockup(comp, opts)` | `{ topWord, connectorWord, bottomWord, fontSize, accentColor }` | Hold 3-pulse pruned flicker | `jayd3nfx` (`XLOwAihsftE`) |
| `AEStudio.Typography.create3DCircularOrbitRing(comp, opts)` | `{ text, diameter: 520, spinDegPerSec: 55, accentColor }` | Continuous `time * spin` + `CC Wide Time` | `jayd3nfx` (`-R5cvp8NBsY`) |
| `AEStudio.Typography.createPrismaticOutlineReveal(comp, opts)` | `{ text, fontSize: 136, sweepSec: 1.35 }` | `86/42` mask slit + `+4f` solid lag | `STUDIO.X` (`8re2JUCv_dA`) |
| `AEStudio.Typography.apply3DSceneIntegratedTitle(textLyr, opts)` | `{ z: 427, topColor, bottomTint }` | `Orient Towards Camera` + `ADBE Ramp` | `SonduckFilm` (`Br_BS5I4E9Y`) |
| `AEStudio.Typography.createEyebrowLabel(comp, opts)` | `{ text, color, tracking: 160..195 }` | `studio` (`85/85`) | `SonduckFilm` (`DJAR4m4l_PY`) |

```javascript
AEStudio.loadDept("03");

// Hero SaaS statement dengan Bricks Style 4 Dual-Animator
AEStudio.Typography.createDualAnimatorBlurReveal(comp, {
    text: "ZERO LATENCY INFRASTRUCTURE",
    inPoint: 0.15, outPoint: 2.80, fontSize: 96
});

// Atau Prismatic Hollow Outline Reveal ala STUDIO.X (100% Native ES3, zero 3rd-party!)
AEStudio.Typography.createPrismaticOutlineReveal(comp, {
    text: "OPTIMUM SIGNAL",
    inPoint: 3.00, outPoint: 5.80, fontSize: 132, sweepSec: 1.25
});
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bricks** | *How to Animate Text in After Effects (Free Presets)* (`https://www.youtube.com/watch?v=MpaGgpw9Qys`) | `00:04.2`, `00:09.4` | 4 preset AE Text Animator (Style 2 `33.33%/74.19%`, Style 3 Tracking Swirl, Style 4 Dual-Animator `18.44%/92%`) | [bricks_MpaGgpw9Qys_t00m04s.png](references/bricks_MpaGgpw9Qys_t00m04s.png), [bricks_MpaGgpw9Qys_t00m09s.png](references/bricks_MpaGgpw9Qys_t00m09s.png) |
| **jayd3nfx** | *3D Camera Typography Tunnel* (`https://www.youtube.com/watch?v=dQhMNN2Ku0Q`) | `00:03.5` | Dual-font offset twin (`+15,+3`) di atas diagonal Trim-Paths rail + `+119px` Text Animator rise | [jayd3nfx_dQhMNN2Ku0Q_t00m03s.png](references/jayd3nfx_dQhMNN2Ku0Q_t00m03s.png) |
| **jayd3nfx** | *Mastering The Basics of Typography* (`https://www.youtube.com/watch?v=-R5cvp8NBsY`) | `00:05.0`, `00:07.3` | Wave Path Ribbon + Hard-Edge Drop Shadow `59px`, 3D Per-Char Orbit Ring (`+90° / -98°`) + `CC Wide Time` | [jayd3nfx_R5cvp8NBsY_t00m05s.png](references/jayd3nfx_R5cvp8NBsY_t00m05s.png), [jayd3nfx_R5cvp8NBsY_t00m07s.png](references/jayd3nfx_R5cvp8NBsY_t00m07s.png) |
| **STUDIO.X** | *EPIC Glow Text Reveal in After Effects* (`https://www.youtube.com/watch?v=8re2JUCv_dA`) | `00:02.1` | `CC Radial Blur (-21)` + `Levels2` Alpha step + Alpha Inverted Matte + dual `ADD` 4-Color Glow sweep | [studiox_8re2JUCv_dA_t00m02s.png](references/studiox_8re2JUCv_dA_t00m02s.png) |
| **SonduckFilm** | *Light / Apple / Documentary Motion Graphics* (`2xXl_vFoRcM`, `DJAR4m4l_PY`, `Br_BS5I4E9Y`) | `00:11.2`, `00:08.9`, `00:16.8` | Horizon-arc editorial type, Apple wide-tracked eyebrows (`+195`), occluded 3D title (`Z=427`, `Orient Towards Camera`) | [sonduck_2xXl_vFoRcM_t00m11s.png](references/sonduck_2xXl_vFoRcM_t00m11s.png), [sonduck_DJAR4m4l_PY_t00m08s.png](references/sonduck_DJAR4m4l_PY_t00m08s.png), [sonduck_Br_BS5I4E9Y_t00m16s.png](references/sonduck_Br_BS5I4E9Y_t00m16s.png) |

---

## Smart-Merge Upgrade `v5.0` — Amin Ameri `Master Text Animator` & `Text on Path`

| Fungsi Baru (`AEStudio.Typography.*`) | Kegunaan | Sumber & Bukti (`references/`) |
| :--- | :--- | :--- |
| `createSquareMaskTextReveal(comp, opts)` | Square intro (`Start`) / outro (`End`) anti-reverse + `Tracking -70` mask slide | `_v4DlWdhPFg` (`02:18`, `09:20`) — `A05_01_square_animator_02m18.png` |
| `createLineRampTextReveal(comp, opts)` | `Ramp Up/Down`, `Ease High 25` / `Ease Low 80`, `Based On = Line` (**`Offset -50..50`**) | `_v4DlWdhPFg` (`06:24`, `09:20`) — `A05_02_ramp_up_ease_06m24.png`, `A05_03_mask_ramp_line_09m20.png` |
| `createWigglyHangingLetters(comp, opts)` | `Grouping Alignment Y` lifted + `Rotation 5°` + `Wiggly Selector` (`Corr 25`) + optional `Posterize Time 12` | `_v4DlWdhPFg` (`11:55`) — `A05_04_wiggly_hanging_11m55.png` |
| `createExpressionSelectorWave(comp, opts)` | Expression Selector di ATAS Range Selector: elastic reveal atau wave + `Fill Hue` loop | `_v4DlWdhPFg` (`13:35`, `16:48`) — `A05_05_expr_selector_13m35.png`, `A05_06_wave_hue_loop_16m48.png` |
| `createCrispTextOnPath(comp, bezierShape, opts)` | `Mask 1`, `First Margin`, opacity `Smoothness = 0%` crisp snap | `RRHtzgGwe9Q` (`43:35`) — `A07_06_text_on_path_43m35.png` |

*(Cross-link: Fake-3D letter flip-morph → **`83-handdrawn-line-boil-text-morph`**; distressed grunge title → **`84-analog-grunge-film-titles`**.)*


## Numeric motion: rolling strips with mechanical carry

```jsx
AEStudio.loadDept("03");
var meter = AEStudio.Typography.createRollingDigits(comp, {
    from: 98, to: 101, places: 3, inPoint: 0.25, outPoint: 2.5, rollSec: 1.2,
    fonts: ["Consolas", "Menlo-Regular"], fontSize: 92, columnGapPx: 4
});
```

This produces **098 → 099 → 100 → 101**. Source Text does not switch between numbers: each column is one editable vertical strip moving through a stationary rectangular precomp aperture. At 99.5 the outgoing and incoming numerals are halfway through the 099→100 carry in all three columns. A descending count retraces the same path. Hold frames after the roll so the final value can be read. Edit the two **Count progress** slider keys in the precomp’s Graph Editor to change timing; keep strip order and line leading intact. Rebuild to change the range or typeface so digits can be remeasured. The precomp inherits frame rate and pixel aspect; the helper does not change project bpc, render settings, or cadence.

Supports unsigned integers 0–99,999,999, 1–8 places, at most 120 counts apart; explicit places retain leading zeros. For long/high-speed totals, use a numeric counter instead of forcing unreadably fast mechanical wheels. Requires AE 24+ inventory (Dept 15 loads on demand); pass exact installed PostScript names. Studio tutorials demonstrate a [rectangular reveal, Y keys and eased velocity](https://www.youtube.com/watch?v=Fe_ZNd_ADB8&t=89s) (1:29, 1:51, 2:22); digit carry, per-face measurement and a clipped precomp are this implementation, not a transcription. For a separate traveling-matte treatment, see [Adobe’s matte guide](https://helpx.adobe.com/after-effects/desktop/work-with-transparency-and-compositing/work-with-alpha-channels-and-masks/alpha-channels-masks-mattes.html).
