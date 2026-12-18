---
name: 28-vfx-optics-chromatic-distortion
description: >-
  Department 28 of the AE Studio 40-Department Architecture (Division F — VFX, Expressions, Textures & Audio;
  DNA: Bart_VFX, jayd3nfx, STUDIO.X). Builds mathematically damped Sine-Wave Impact Camera Shakes (with mandatory
  `ADBE Tile 260/260 Mirror Edges` — ZERO cheap random wiggle!), `ADBE Optics Compensation` zoom-edge lens warps,
  100% native RGB Chromatic Aberration splits (`ADBE Shift Channels`, zero Sapphire!), and Tilt-Shift depth bands.
---

# Department 28 — Optics Warp, RGB Chromatic & Impact Shake (`scripts/vfx_optics_chromatic.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** memakai `addDampedSineImpactShake()` pada setiap momen **benturan / beat drop / title slam** (gelombang sinus teredam eksponensial dengan `Motion Tile 260/260 Mirror` — rapi, terkendali, dan bebas tepi hitam!).
- Pakai `addOpticsZoomEdgeWarp()` (`ADBE Optics Compensation` Reverse Lens Distortion) tepat pada frame transisi zoom cepat untuk memberi kesan lensa anamorphic/wide-angle mahal.
- Pakai `addSubtleRGBChromaticSplit()` untuk efek aberasi kromatik optik halus (`±0.55%`) **100% native AE tanpa Sapphire** (`ADBE Shift Channels` R/G/B).
- Pakai `addTiltShiftMiniatureBlur()` untuk memfokuskan mata penonton ke satu pita horizontal tajam sementara tepi atas & bawah kabur seperti lensa *tilt-shift*.

### KAPAN DILARANG
- **DILARANG KERAS** memakai `wiggle(15, 40)` acak sebagai *impact shake* (terlihat amatir, goyang tak terarah, dan bergetar terus!). Selalu pakai *Damped Sine-Wave Shake* di modul ini.
- **DILARANG** memasang `scaleOffsetPct > 1.4%` pada Chromatic Aberration (membuat teks buram dan pusing dilihat).

---

## Parameter & Fungsi `.jsx` (`scripts/vfx_optics_chromatic.jsx`)

| Fungsi | Parameter Kunci | Rumus / Efek Native | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.OpticsDistort.addDampedSineImpactShake(comp, tImpact, opts)` | `{ duration: 0.48, ampX: 28, ampY: 44, ampRot: 2.2, freq: 14, decay: 7.5 }` | `ADBE Tile 260 Mirror` + `sin(t*f*2PI)*exp(-decay*t)` | `Bart_VFX` (`qRYWElNNQfc`) + `jayd3nfx` (`G9FtfI_XM-A`) |
| `AEStudio.OpticsDistort.addOpticsZoomEdgeWarp(comp, tPeak, opts)` | `{ peakFov: 58, leadSec: 0.22, tailSec: 0.28 }` | `ADBE Optics Compensation` (`Reverse Lens = 1`) | `Bart_VFX` (`qRYWElNNQfc`) |
| `AEStudio.OpticsDistort.addSubtleRGBChromaticSplit(comp, srcLyr, opts)` | `{ scaleOffsetPct: 0.55, tPeak?, burstDuration: 0.28 }` | Native 3-pass `ADBE Shift Channels` + `ADD` | Studio Native Optical |
| `AEStudio.OpticsDistort.addTiltShiftMiniatureBlur(comp, opts)` | `{ sharpBandHeightPx, blurAmount: 18, featherY: 180 }` | Inverted horizontal feathered mask + `Gaussian Blur 2` | `STUDIO.X` (`Nig7YUIACtc`) |

```javascript
AEStudio.loadDept("28");

AEStudio.OpticsDistort.addDampedSineImpactShake(comp, 2.40, { ampY: 48, freq: 14, decay: 7.8 });
AEStudio.OpticsDistort.addOpticsZoomEdgeWarp(comp, 2.40, { peakFov: 60 });
AEStudio.OpticsDistort.addTiltShiftMiniatureBlur(comp, { blurAmount: 16 });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bart_VFX** | *That Shake Effect is the Sauce for Transitions* (`https://www.youtube.com/watch?v=qRYWElNNQfc`) | `00:03`, `00:11` | Damped transition impact shake + Motion Tile edge protection + optics punch | [qRYWElNNQfc_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/28-vfx-optics-chromatic-distortion/references/qRYWElNNQfc_ref1_3s.png), [qRYWElNNQfc_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/28-vfx-optics-chromatic-distortion/references/qRYWElNNQfc_ref2_11s.png) |
| **jayd3nfx** | *How to Make Shakes Tutorial* (`https://www.youtube.com/watch?v=G9FtfI_XM-A`) | `00:03`, `00:11` | Multi-axis Y/X/Rotation decay curves synced to transition hit frames | [G9FtfI_XM-A_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/28-vfx-optics-chromatic-distortion/references/G9FtfI_XM-A_ref1_3s.png), [G9FtfI_XM-A_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/28-vfx-optics-chromatic-distortion/references/G9FtfI_XM-A_ref2_11s.png) |
| **STUDIO.X** | *Tilt-Shift Effect in After Effects* (`https://www.youtube.com/watch?v=Nig7YUIACtc`) | `00:03`, `00:11` | Feathered inverted focus strip + depth blur miniature optical framing | [Nig7YUIACtc_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/28-vfx-optics-chromatic-distortion/references/Nig7YUIACtc_ref1_3s.png), [Nig7YUIACtc_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/28-vfx-optics-chromatic-distortion/references/Nig7YUIACtc_ref2_11s.png) |
