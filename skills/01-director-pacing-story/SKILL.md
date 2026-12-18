---
name: 01-director-pacing-story
description: >-
  Department 01 of the AE Studio 10-Department Architecture (DNA: jayd3nfx, Bart_VFX, SonduckFilm, Bricks).
  Decomposes reference videos into `adaptation_plan.json`, enforces asymmetric pacing (fast hooks 0.8s-1.5s,
  UI/data beats 2.6s-4.0s), 1 Focal Point per shot, 4-6 word headlines, infinite 3D scene chaining,
  modular swappable UI shells, and optional 15fps documentary posterization. Activate immediately after
  analyzing any reference video before writing AE scene code.
---

# Department 01 — Director, Pacing & Story (`director_pacing.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** pada setiap awal proyek adaptasi/remake video referensi sebelum menyusun layer di AE — petakan semua beat ke `adaptation_plan.json` lalu validasi dengan `AEStudio.Director.validatePlan(plan)`.
- Gunakan `buildMographBeatTemplate(comp, "mograph_fast" | "saas_bento" | "documentary_3d")` saat membangun struktur pacing asimetris cepat lengkap dengan penanda `24%` velocity-apex untuk sinkronisasi reveal teks.
- Gunakan `chainInfinite3DScenes()` saat video referensi berupa **storytelling dokumenter 3D berkelanjutan** (kamera menyelam menembus scene demi scene tanpa cut keras, DNA `SonduckFilm Br_BS5I4E9Y`).
- Gunakan `buildModularUIPrecompShell()` saat membuat **video edukasi / SaaS / Iman Gadzhi UI zoom** dengan screenshot bertingkat & sudut membulat non-destruktif (DNA `Bricks hr5DR3LClrM`).
- Gunakan `applyDocumentaryPosterize()` **HANYA** jika video target bergaya **dokumenter arsip / editorial 15fps** dengan irisan poster tajam (DNA `Bart_VFX PbBBClzQDUE`).

### KAPAN DILARANG
- **DILARANG** memotong scene secara metronom/seragam (mis. `3.0s, 3.0s, 3.0s` berturut-turut — ditolak `validatePlan()`).
- **DILARANG** membiarkan layar statis `> 3.0s` tanpa dorongan kamera `Null_Continuous_Drift`, counter berjalan, atau sub-beat UI.
- **DILARANG** memakai `applyDocumentaryPosterize(15fps)` pada komersial SaaS/Apple Liquid Glass modern (wajib tetap silky `60 fps`!).
- **DILARANG** memasukkan lebih dari 1 Focal Point utama per shot atau headline `> 6` kata.

---

## Parameter & Fungsi `.jsx` (`director_pacing.jsx`)

| Fungsi | Parameter Kunci | DNA Sumber |
| :--- | :--- | :--- |
| `AEStudio.Director.validatePlan(plan)` | `{ beats: [{ id, role, startSec, endSec, headline, focalPoint, cameraEnergy }] }` | Hukum Besi #6 & #9 |
| `AEStudio.Director.applyBeatMarkers(comp, plan)` | `comp, plan` | Menulis chapter marker tervalidasi ke timeline AE |
| `AEStudio.Director.buildMographBeatTemplate(comp, stylePreset, opts)` | `"mograph_fast" \| "saas_bento" \| "documentary_3d"`, `{ startSec, markApexCues }` | `jayd3nfx` (`XLOwAihsftE` — `24%` apex trigger) |
| `AEStudio.Director.applyDocumentaryPosterize(comp, opts)` | `{ posterizeFps: 15, disableSliceMotionBlur: true }` | `Bart_VFX` (`PbBBClzQDUE` — `15fps` archival) |
| `AEStudio.Director.chainInfinite3DScenes(masterComp, scenePrecomps, opts)` | `[pre1, pre2, ...]`, `{ zStep: 2600, diveSec: 1.45, holdSec: 1.0, aperture: 139 }` | `SonduckFilm` (`Br_BS5I4E9Y` — 50mm Octagon DOF + Z-drift) |
| `AEStudio.Director.buildModularUIPrecompShell(comp, sourcePrecomp, maskRects, opts)` | `sourcePrecomp, [{ name, x, y, w, h, offsetY }], { startScale: 51, endScale: 102 }` | `Bricks` (`hr5DR3LClrM` — Iman Gadzhi modular UI zoom) |

```javascript
AEStudio.loadDept("01");

// 1. Terapkan template pacing asimetris + marker puncak kecepatan 24%
var beats = AEStudio.Director.buildMographBeatTemplate(comp, "saas_bento", { markApexCues: true });

// 2. Atau rangkai 3 scene dokumenter 3D tak berujung (50mm Octagon DOF + continuous Z-drift)
var chain = AEStudio.Director.chainInfinite3DScenes(comp, [scene1Comp, scene2Comp, scene3Comp], {
    zStep: 2600, diveSec: 1.45, holdSec: 1.00, aperture: 139, blurLevel: 144
});
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **jayd3nfx** | *Mastering The Mograph Edit Style* (`https://www.youtube.com/watch?v=XLOwAihsftE`) | `00:06.0` | Pacing asimetris (`1.2s` hook -> `1.1s` burst -> `2.6s` hero hold) & `24%` velocity-apex trigger | [jayd3nfx_XLOwAihsftE_t00m06s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/01-director-pacing-story/references/jayd3nfx_XLOwAihsftE_t00m06s.png) |
| **Bart_VFX** | *How to actually edit in Documentary Style* (`https://www.youtube.com/watch?v=PbBBClzQDUE`) | `15:10.0` | Ritme dokumenter `15fps` tanpa motion blur + 5-slice reveal asimetris (`1.2s -> 4.8s -> 3.2s`) | [bartvfx_PbBBClzQDUE_t15m10s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/01-director-pacing-story/references/bartvfx_PbBBClzQDUE_t15m10s.png) |
| **SonduckFilm** | *Make Documentary Style Motion Graphic Stories* (`https://www.youtube.com/watch?v=Br_BS5I4E9Y`) | `00:09.5` (Peak `04:08`) | Infinite 3D scene chaining (`Collapse Transformations`) + `50mm` Octagon DOF + continuous Z-drift | [sonduck_Br_BS5I4E9Y_t00m09s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/01-director-pacing-story/references/sonduck_Br_BS5I4E9Y_t00m09s.png) |
| **Bricks** | *Edit Like Iman Gadzhi in After Effects 2025* (`https://www.youtube.com/watch?v=hr5DR3LClrM`) | `00:11.3` | Modular 7-slice swappable UI precomp + `51% -> 102%` overshoot zoom (`46.22%` S-curve) | [bricks_hr5DR3LClrM_t00m11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/01-director-pacing-story/references/bricks_hr5DR3LClrM_t00m11s.png) |
