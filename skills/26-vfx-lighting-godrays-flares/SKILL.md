---
name: 26-vfx-lighting-godrays-flares
description: >-
  Department 26 of the AE Studio 40-Department Architecture (Division F — VFX, Expressions, Textures & Audio;
  DNA: STUDIO.X, SonduckFilm). Builds 3-Point 3D Spotlight rigs with soft shadow diffusion, Volumetric God-Rays
  via `CC Radial Fast Blur` (Zoom = Brightest), unclipped Screen-blend Light Leak washes, specular `CC Light Sweep`,
  and backlit radial rim-glows — 100% GPU CUDA safe with ZERO `ADBE Fractal Noise`.
---

# Department 26 — VFX Lighting, God-Rays & Atmospheric Flares (`scripts/vfx_lighting_godrays.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** pada setiap adegan 3D hero, logo reveal, atau SaaS dark-obsidian yang perlu **kedalaman cahaya sinematik & kontras atmosfer**.
- Pakai `build3DThreePointSpotlightRig()` untuk pencahayaan 3D terarah (`Key Spot 145%`, `Accent Rim Point 165%`, `Ambient 28%`).
- Pakai `applyVolumetricGodRays()` (`CC Radial Fast Blur`, mode `Brightest`) untuk sorot cahaya volumetrik memancar dari belakang judul/logo.
- Pakai `addLightLeakWash()` pada titik transisi cut atau beat emosional untuk sapuan cahaya lembut bebas-clipping.

### KAPAN DILARANG
- **DILARANG** memberi `peakOpacity > 48%` pada `addLightLeakWash()` — cahaya terlalu terang bikin sakit mata dan menghancurkan kontras!
- **DILARANG** memakai `ADBE Fractal Noise` untuk kabut cahaya — gunakan feathered elliptical mask solid (`Feather >= 260px`) seperti di modul ini.

---

## Parameter & Fungsi `.jsx` (`scripts/vfx_lighting_godrays.jsx`)

| Fungsi | Parameter Kunci | Efek Native AE 2026 | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.LightingVFX.build3DThreePointSpotlightRig(comp, opts)` | `{ targetX, targetY, accentColor, keyIntensity: 145, rimIntensity: 165, castShadows: true }` | Native AE Spot + Point + Ambient 3D Lights | `SonduckFilm` (`sjsYJDMXM9M`) |
| `AEStudio.LightingVFX.applyVolumetricGodRays(comp, srcLyr, opts)` | `{ accentColor, amount: 76, opacity: 68 }` | Duplicate ADD + `ADBE Tint` + `CC Radial Fast Blur (Brightest)` | `SonduckFilm` (`q7QuuXNBIzg`) |
| `AEStudio.LightingVFX.addLightLeakWash(comp, tPeak, opts)` | `{ duration: 1.1, accentColor: "amber", peakOpacity: 38 }` | Comp-sized Feathered Mask Screen Wash | `STUDIO.X` (`pQ5I_JCK_b4`) |
| `AEStudio.LightingVFX.applySpecularLightSweep(lyr, tStart, opts)` | `{ duration: 1.0, direction: -28, sweepIntensity: 48 }` | `CC Light Sweep` | `STUDIO.X` (`pQ5I_JCK_b4`) |
| `AEStudio.LightingVFX.addBacklitRimGlow(comp, heroLyr, opts)` | `{ accentColor, opacity: 28, radiusX: 480, radiusY: 320 }` | Comp-sized Feathered Mask Screen Rim | `SonduckFilm` (`sjsYJDMXM9M`) |

```javascript
AEStudio.loadDept("26");

AEStudio.LightingVFX.build3DThreePointSpotlightRig(comp, { accentColor: "iceCyan", castShadows: true });
AEStudio.LightingVFX.applyVolumetricGodRays(comp, logoLayer, { accentColor: "cobalt", amount: 78 });
AEStudio.LightingVFX.addLightLeakWash(comp, 2.40, { accentColor: "amber", peakOpacity: 34 });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **STUDIO.X** | *Create Stunning Light Effects for SaaS Videos* (`https://www.youtube.com/watch?v=pQ5I_JCK_b4`) | `00:03`, `00:11` | Backlit rim-glow, diagonal specular sweeps, dan light leak wash elegan | [pQ5I_JCK_b4_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/26-vfx-lighting-godrays-flares/references/pQ5I_JCK_b4_ref1_3s.png), [pQ5I_JCK_b4_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/26-vfx-lighting-godrays-flares/references/pQ5I_JCK_b4_ref2_11s.png) |
| **SonduckFilm** | *Create Visual Motion Graphic Stories With Light* (`https://www.youtube.com/watch?v=sjsYJDMXM9M`) | `00:03`, `03:50` (`230s`) | 2D, 2.5D, dan 3D spotlight lighting + `CC Radial Fast Blur` + Curves contrast | [sjsYJDMXM9M_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/26-vfx-lighting-godrays-flares/references/sjsYJDMXM9M_ref1_3s.png), [sjsYJDMXM9M_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/26-vfx-lighting-godrays-flares/references/sjsYJDMXM9M_ref2_11s.png) |
| **SonduckFilm** | *Create Cinematic Motion Graphics with Gradients* (`https://www.youtube.com/watch?v=q7QuuXNBIzg`) | `00:03`, `02:43` (`163s`) | `CC Radial Fast Blur` volumetric god-rays (`9x` refs) + multi-glow gradient washes | [q7QuuXNBIzg_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/26-vfx-lighting-godrays-flares/references/q7QuuXNBIzg_ref1_3s.png), [q7QuuXNBIzg_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/26-vfx-lighting-godrays-flares/references/q7QuuXNBIzg_ref2_11s.png) |
