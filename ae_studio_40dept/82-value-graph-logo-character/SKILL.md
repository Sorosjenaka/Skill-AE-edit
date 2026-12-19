---
name: 82-value-graph-logo-character
description: >-
  Department 82 of the AE Studio 85-Department Architecture (Cluster 4 & 6; DNA: Amin Ameri t32WFFNXpqE & QWTlI79dtXI).
  Characterful playful logo & wordmark motion powered by 5-point cycle markers (Step 1/Middle/Step 2/Middle/Loop),
  80/20 bounce Value-Graph timing, seamless timeline frame OFFSET staggering cascades, volume-preserving squash & stretch
  ([s, 200-s]) + CC Bend It secondary whip, and a dual-leg Bezier walking cycle rig.
---

# Department 82 — Characterful Value-Graph Logo Motion (`scripts/value_graph_logo_character.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- Saat **logo mark / wordmark** butuh gerak hidup berkarakter (memantul luwes, berjalan santai, menggelombang berurutan) dengan **loop mulus** — bukan sekadar fade/scale kaku!
- Saat menganimasikan huruf-huruf logo yang sudah dipisah menjadi layer individu menggunakan **1-frame `OFFSET` cascade** (`W → A → L → K`).
- Untuk merancang **konsep arah gerak resmi** tetap konsisten dengan `40-logo-motion-signature` (jangan merusak geometri permanen logo resmi pada frame akhir/hold!).

---

## Fungsi `.jsx` (`AEStudio.LogoCharacter.*`)

| Fungsi | Kegunaan | Parameter Kunci |
| :--- | :--- | :--- |
| `offsetLayerTiming(layers, frameDelay)` | Stagger `startTime` berurutan (`0, 1, 2, 3f`) | `layers[]`, `frameDelay` |
| `addCycleMarkers(layer, startSec, stepFrames)` | Marker `Step 1 / Middle / Step 2 / Middle / Loop` | `layer`, `startSec`, `stepFrames` |
| `applyBounce8020ValueGraph(prop, tStart, stepFrames, highVal, lowVal)` | Value Graph `80%` melayang di puncak / `20%` pantul cepat di tanah + `loopOut("cycle")` | `prop`, `tStart`, `stepFrames`, `highVal`, `lowVal` |
| `applySquashStretchWave(layer, tStart, opts)` | Area/volume-preserving `[s, 200 - s]` + `CC Bend It` (`+3f` follow-through) | `{ squashPct: 112, stretchPct: 88, bendDeg: 4, bendOffsetFrames: 3 }` |
| `buildSeamlessLetterOffsetWave(comp, letterLayers, opts)` | Cascade bounce + tilt `±4°` + squash/stretch + `1f` offset | `{ stepFrames, hopPx: 34, tiltDeg: 4, frameDelay: 1 }` |
| `buildWalkingLegCycleRig(comp, opts)` | 2 kaki Bezier (kaki belakang lebih gelap, geser fase setengah siklus) + body tilt `±4°` | `{ x, y, legLength: 96, stridePx: 44, liftPx: 24, strokeWidth: 16 }` |

```javascript
AEStudio.setAestheticMode("MODE_TACTILE_VECTOR_CRAFT");
AEStudio.loadDepartments(["82"]);

var walk = AEStudio.LogoCharacter.buildWalkingLegCycleRig(comp, { x: 960, y: 660, stridePx: 48 });
AEStudio.LogoCharacter.buildSeamlessLetterOffsetWave(comp, letterLayers, { hopPx: 36, frameDelay: 1 });
```

---

## Bukti Studi & Timestamp (`references/`)

| Sumber & URL | Timestamp | Teknik Terbukti | File Bukti |
| :--- | :--- | :--- | :--- |
| **Amin Ameri** — *Make Your Logo MOVE* (`https://www.youtube.com/watch?v=t32WFFNXpqE`, `83K` views) | `00:08` | Overview `WALK` logo + grafik offset/legs | `references/A06_01_intro_walk_logo_00m08.png` |
| idem | `01:16` | 5 marker siklus (`Step 1` .. `Loop`) | `references/A06_02_markers_step_loop_01m16.png` |
| idem | `03:35` | Value Graph bounce `80%` atas / `20%` bawah | `references/A06_03_graph_bounce_80_20_03m35.png` |
| idem | `04:55` | Cascade `OFFSET` `1f` antar huruf | `references/A06_04_offset_cascade_04m55.png` |
| idem | `07:20` | Morph Bezier kaki berjalan | `references/A06_05_legs_path_morph_07m20.png` |
| idem | `12:00` | `CC Bend It` sekunder `-4°→+4°` (+3f) | `references/A06_06_cc_bend_it_offset_12m00.png` |
| **Amin Ameri** — *Motion Of Logos* (`https://www.youtube.com/watch?v=QWTlI79dtXI`, `6.5K` views) | `00:00.5–00:01.5` | Demo elastic wordmark (`digikala`) | `references/A10_01_t05_00m00p5.png`, `references/A10_02_t15_00m01p5.png` |
