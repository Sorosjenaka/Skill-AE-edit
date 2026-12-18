---
name: 37-liquid-wave-turbulent-morphs
description: >-
  Department 37 of the AE Studio 40-Department Architecture (Division F — VFX, Expressions, Textures & Audio;
  DNA: STUDIO.X, Bart_VFX). Builds 100% GPU CUDA-safe organic liquid silk ribbons (`ADBE Wave Warp` + `ADBE
  Turbulent Displace`), liquid cut morph distortions, elastic `CC Bend It` whip-peel curves, and living
  4-Color SaaS Aurora Gradient Meshes — ZERO `ADBE Fractal Noise`.
---

# Department 37 — Liquid Waves, Ribbons & Turbulent Morphs (`scripts/liquid_wave_turbulent.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk **latar aurora cair SaaS 2026/2027**, pita cahaya mengalir organik (`createOrganicLiquidRibbon`), distorsi transisi cair (`applyTurbulentLiquidTransition`), dan lengkungan elastis objek/kartu (`applyElasticRibbonBend` menggunakan `CC Bend It`).
- Semua fungsi 100% aman GPU CUDA (menggunakan `4-Color Gradient` + `Wave Warp` + `Turbulent Displace`, **ZERO `ADBE Fractal Noise`**!).

### KAPAN DILARANG
- **DILARANG** membiarkan `createModernSaaSAuroraMesh()` pada `opacity = 100%` (warna terlalu terang mengalahkan teks!) — selalu jaga di `28%–40%` di atas Rich Obsidian `#08090E`.
- **DILARANG** memakai `CC Bend It` tanpa `Render Prestart = Extended` (ujung layer akan terpotong kotak!).

---

## Parameter & Fungsi `.jsx` (`scripts/liquid_wave_turbulent.jsx`)

| Fungsi | Parameter Kunci | Efek Native AE 2026 | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.LiquidWaves.createOrganicLiquidRibbon(comp, opts)` | `{ accentColor, waveHeight: 52, waveWidth: 420, waveSpeed: 0.65, blurPx: 42 }` | `ADBE Wave Warp` + `ADBE Turbulent Displace` + `Gaussian Blur 2` | `Bart_VFX` (`VUbcW_Y2dKM`) |
| `AEStudio.LiquidWaves.applyTurbulentLiquidTransition(comp, tCut, opts)` | `{ peakAmount: 85, size: 95, leadSec: 0.28, tailSec: 0.34 }` | `ADBE Tile 220` + `ADBE Turbulent Displace` | `STUDIO.X` (`pwLOUTf503o`) |
| `AEStudio.LiquidWaves.applyElasticRibbonBend(layer, tStart, opts)` | `{ startBend: 65, overshootBend: 14, duration: 0.72 }` | `CC Bend It` (Extended) | `STUDIO.X` (`pwLOUTf503o`) |
| `AEStudio.LiquidWaves.createModernSaaSAuroraMesh(comp, opts)` | `{ accentColor, secondaryColor: "violet", opacity: 34 }` | Orbiting `ADBE 4ColorGradient` + slow `ADBE Turbulent Displace` | `STUDIO.X` (`V7_qKJ9onM0`) |

```javascript
AEStudio.loadDept("37");

AEStudio.LiquidWaves.createModernSaaSAuroraMesh(comp, { accentColor: "iceCyan", secondaryColor: "violet", opacity: 32 });
AEStudio.LiquidWaves.createOrganicLiquidRibbon(comp, { accentColor: "cobalt", y: 620 });
AEStudio.LiquidWaves.applyElasticRibbonBend(bannerCardLayer, 1.1, { startBend: 55 });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **STUDIO.X** | *2027 Modern Gradient Backgrounds for SaaS* (`https://www.youtube.com/watch?v=V7_qKJ9onM0`) | `00:03`, `00:11` | Orbiting 4-color gradient mesh + slow liquid turbulent flow on obsidian canvas | [V7_qKJ9onM0_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/37-liquid-wave-turbulent-morphs/references/V7_qKJ9onM0_ref1_3s.png), [V7_qKJ9onM0_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/37-liquid-wave-turbulent-morphs/references/V7_qKJ9onM0_ref2_11s.png) |
| **Bart_VFX** | *You need this Premium Effect from Apple* (`https://www.youtube.com/watch?v=VUbcW_Y2dKM`) | `00:03`, `00:11` | Apple-style flowing liquid silk wave ribbons & smooth specular displacement | [VUbcW_Y2dKM_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/37-liquid-wave-turbulent-morphs/references/VUbcW_Y2dKM_ref1_3s.png), [VUbcW_Y2dKM_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/37-liquid-wave-turbulent-morphs/references/VUbcW_Y2dKM_ref2_11s.png) |
| **STUDIO.X** | *Create This Viral Paper Transition in AE* (`https://www.youtube.com/watch?v=pwLOUTf503o`) | `00:00–00:25` | `CC Bend It` + organic turbulent curl transition morph | *Dossier studied (`_training_dossiers/pwLOUTf503o.json`)* |
