---
name: 08-color-grade-finishing-vfx
description: >-
  Department 08 (Anti-AI-Slop Finishing Department) of the AE Studio 10-Department Architecture (DNA: SonduckFilm,
  Bart_VFX, Bricks, STUDIO.X, jayd3nfx). Builds the mandatory Layer #1 `STUDIO_MASTER_FINISH_2D` (16-bit, Deep Glow
  auto-probe -> 3-Stack Procedural Exponential `ADBE Glo2` Radius 18/75/220 Screen, `ADBE Unsharp Mask2`, 3% Mono
  `ADBE Noise2`, `CS Vignette` Pin Highlights=100), plus Bart_VFX Peripheral Optical Edge FX & 7-Effect Anti-Flat
  Tactile Stack, Bricks Iman Gadzhi Optical Lens Wrap & Non-Destructive Rounded Corners, Archival CRT Documentary
  Grade, Native Liquid Metaball Precomp, and jayd3nfx Selective Depth Polish.
---

# Department 08 — Color Grade & Finishing VFX (`color_grade_finishing.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB MUTLAK** memanggil `AEStudio.Finishing.applyMasterFinishing(comp)` (otomatis dipanggil oleh `AEStudio.autoPolishAndFinish(comp)`) sebagai **Layer #1 paling atas** di **100% komposisi** untuk membunuh kesan plastik digital 8-bit.
- Pakai `applyBricksOpticalLensWrap()` (**DNA Bricks `hr5DR3LClrM`**) pada **UI showcase / SaaS / Iman Gadzhi style** untuk menambahkan kedalaman optik sudut (`Peripheral Box Blur 5` + `Optics Compensation FOV 10 Reverse` + `Vignette`).
- Pakai `applyNonDestructiveRoundedCorners(layer, 25)` setiap kali membulatkan sudut video/screen-recording tanpa mask manual (`ADBE Roughen Edges`, `Fractal Influence = 0` — 100% CUDA-safe!).
- Pakai `applyPeripheralOpticalEdgeFX()` (**DNA Bart_VFX `I5_TTAhPrxI`**) pada **adegan 3D sinematik/diorama** (`Inverted Feathered Ellipse` + `Radial Blur Spin 2.0` + native `ADBE VR Chromatic Aberrations ±3px`).
- Pakai `applyAntiFlatTactileStack()` (**DNA Bart_VFX `nLrhFft-lS8`**) untuk mengubah tipografi/ikon datar menjadi permukaan taktil mewah (7-efek: `Mosaic 250 -> Box Blur 1.0 -> Glow R40 -> Light Sweep W200 -> Dual Shadow -> Mono Noise 10% -> Displacement Boil`).
- Pakai `applyArchivalDocumentaryGrade()` untuk **dokumenter arsip / retro CRT** (`Dual 90° Venetian Blinds` 3×3 mesh + `Posterize 13` + `Brightness wiggle(6,4)`).
- Pakai `createOrganicMetaballMorphPrecomp()` untuk **fusi bentuk cair organik native** (`Gaussian Blur 100 + Simple Choker 42`, DNA `SonduckFilm 8oVLS0ZlKC4`).
- Pakai `applySelectiveDepthPolish(layer, zDist)` untuk **depth-of-field bebas kamera** ala `jayd3nfx XLOwAihsftE` (`16%` airy Drop Shadow + `Gaussian Blur 2 Repeat Edge`).

### KAPAN DILARANG
- **DILARANG** merender tanpa `bitsPerChannel = 16` (glow eksponensial akan banding kasar di 8-bit!).
- **DILARANG** memakai `ADBE Noise` lawas (`_Obsolete`) atau `ADBE Add Grain` berat di CPU — **wajib `ADBE Noise2` (`Noise Type = 0` Mono)**.
- **DILARANG** memanggil `ADBE Unsharp Mask2` pakai indeks `1` (di AE 2026 indeks 1 = `Color Mode`!) — selalu pakai matchName `-0001` (`Amount`) & `-0002` (`Radius`).
- **DILARANG** menumpuk `applyBricksOpticalLensWrap()` bersamaan dengan `applyPeripheralOpticalEdgeFX()` (pilih salah satu agar pinggir layar tidak terlalu buram!).

---

## Parameter & Fungsi `.jsx` (`color_grade_finishing.jsx`)

| Fungsi | Parameter Kunci | Native AE 2026 Verified MatchNames | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.Finishing.applyMasterFinishing(comp, opts)` | `{ grainPct: 3.0, vignetteAmount: 22, unsharpAmount: 14 }` | `ADBE Glo2` (18/75/220 Screen, `pctTo255`), `ADBE Unsharp Mask2`, `ADBE Noise2` (Mono), `CS Vignette` | Core Anti-AI-Slop |
| `AEStudio.Finishing.applyPeripheralOpticalEdgeFX(comp, opts)` | `{ spinAmount: 2.0, caPx: 3.0, feather: 210 }` | `ADBE Radial Blur`, `ADBE VR Chromatic Aberrations` | `Bart_VFX` (`I5_TTAhPrxI`) |
| `AEStudio.Finishing.applyBricksOpticalLensWrap(comp, opts)` | `{ blurRadius: 5.0, fov: 10.0, vignetteAmount: 36 }` | `ADBE Box Blur2` (Subtract F400), `ADBE Optics Compensation` (Reverse), `CS Vignette` | `Bricks` (`hr5DR3LClrM`) |
| `AEStudio.Finishing.applyNonDestructiveRoundedCorners(lyr, r)` | `radiusPx: 25` (`Fractal Influence = 0`) | `ADBE Roughen Edges` (100% CUDA-safe) | `Bricks` (`hr5DR3LClrM`) |
| `AEStudio.Finishing.applyAntiFlatTactileStack(lyr, tex, opts)` | `{ mosaicBlocks: 250, grainPct: 10, boilPx: 3.0 }` | `ADBE Mosaic`, `Box Blur2`, `Glo2`, `CC Light Sweep`, 2× `Drop Shadow`, `Noise2`, `Displacement Map` | `Bart_VFX` (`nLrhFft-lS8`) |
| `AEStudio.Finishing.applyArchivalDocumentaryGrade(comp, opts)` | `{ crtMesh: true, posterizeLevel: 13 }` | Dual `ADBE Venetian Blinds` (`0°/90°`, W3), `ADBE Posterize`, `ADBE Brightness & Contrast 2` | `Bart_VFX` + `SonduckFilm` |
| `AEStudio.Finishing.createOrganicMetaballMorphPrecomp(comp, idx)` | `{ blurriness: 100, choke: 42 }` | `ADBE Gaussian Blur 2` + `ADBE Simple Choker` | `SonduckFilm` (`8oVLS0ZlKC4`) |
| `AEStudio.Finishing.applySelectiveDepthPolish(lyr, zDist, opts)` | `{ shadowOpacityPct: 16, distance: 30, softness: 12 }` | `ADBE Drop Shadow` (`pctTo255`), `ADBE Gaussian Blur 2` (`Repeat Edge ON`) | `jayd3nfx` (`XLOwAihsftE`) |

```javascript
AEStudio.loadDept("08");

// 1. Tambahkan Optical Lens Wrap untuk UI/SaaS sebelum Master Finishing Layer #1
AEStudio.Finishing.applyBricksOpticalLensWrap(comp, { blurRadius: 5.0, fov: 10.0, vignetteAmount: 32 });

// 2. Wajib selalu tutup dengan Master Finishing Layer #1 + QA Linter (Dept 00)
AEStudio.autoPolishAndFinish(comp);
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bart_VFX** | *Stop Making Flat Edits* (`https://www.youtube.com/watch?v=nLrhFft-lS8`) | `00:29.0` | 7-efek anti-flat tactile stack (`Mosaic 250 -> Box Blur 1 -> Glow R40 -> Light Sweep -> Dual Shadow -> Noise 10% -> Disp Boil`) | [bartvfx_nLrhFft-lS8_t00m29s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/08-color-grade-finishing-vfx/references/bartvfx_nLrhFft-lS8_t00m29s.png) |
| **Bricks** | *Apple Liquid Glass UI* (`https://www.youtube.com/watch?v=n0g4HXxx03s`) | `00:15.9` | Dark-mode obsidian Apple Liquid Glass finish + Alpha-Inverted zero-bleed shadow | [bricks_n0g4HXxx03s_t00m15s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/08-color-grade-finishing-vfx/references/bricks_n0g4HXxx03s_t00m15s.png) |
| **SonduckFilm** | *5 Hyper-Cinematic Effects* (`https://www.youtube.com/watch?v=8oVLS0ZlKC4`) | `00:10.4` | Posterized noise + wide glow + fluted refraction halo + native Metaball (`Blur 100 + Choker 42`) | [sonduck_8oVLS0ZlKC4_t00m10s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/08-color-grade-finishing-vfx/references/sonduck_8oVLS0ZlKC4_t00m10s.png) |
| **STUDIO.X** | *Liquid Glass* & *Glow Text Reveal* (`71_onM_Fgfs`, `8re2JUCv_dA`) | `00:06.8`, `00:05.0` | Dual-orthogonal `CC Light Sweep` rim (`62°/152°`, `Sweep Int=0`) & native 3-Stack `ADBE Glo2` (pengganti `Deep Glow 2`!) | [studiox_71_onM_Fgfs_t00m06s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/08-color-grade-finishing-vfx/references/studiox_71_onM_Fgfs_t00m06s.png), [studiox_8re2JUCv_dA_t00m05s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/08-color-grade-finishing-vfx/references/studiox_8re2JUCv_dA_t00m05s.png) |
| **jayd3nfx** | *Mastering The Mograph Edit Style* (`https://www.youtube.com/watch?v=XLOwAihsftE`) | `00:08.4` | Airy `14%` Drop Shadow (`Dist 22-48, Soft 12`) + camera-less `Gaussian Blur 2 Repeat Edge` depth polish | [jayd3nfx_XLOwAihsftE_t00m08s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/08-color-grade-finishing-vfx/references/jayd3nfx_XLOwAihsftE_t00m08s.png) |
