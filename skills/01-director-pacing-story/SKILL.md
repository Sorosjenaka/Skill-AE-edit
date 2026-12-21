---
name: 01-director-pacing-story
description: Build an AE beat sheet and markers from story, reaction, movement and read time. Use for shot timing and pacing revisions.
---

# 01 · Cerita dan tempo

Mulai dari perubahan yang harus ditangkap penonton. Tentukan mengapa setiap shot berakhir. Tulis apa yang mengantar mata atau telinga ke shot berikutnya. Pilih waktu dalam frame 30 fps lalu bagi 30 untuk startSec dan endSec. Hindari pembulatan detik per shot yang membuat durasi bergeser.

Untuk penanda AE, susun adaptation_plan.json sesuai skema di folder ini. Waktu berurutan dan berada dalam durasi komposisi. Gunakan role, focalPoint, departments dan bila perlu sfxCues. Sertakan holdReason untuk jeda yang disengaja atau rhythmReason untuk pola ritmis. Validasi dengan Director.validatePlan sebelum applyBeatMarkers. Bedakan kesalahan waktu dari peringatan editorial.

- **Dialog** — tahan napas atau tatapan bila memang mengubah arti. Periksa sinkron bibir dan gunakan 79 bila bunyi melintas.
- **Produk** — mulai saat masalah terlihat, potong ke tindakan dan beri hasil waktu untuk dibaca. Durasi template hanya titik awal.
- **Judul atau musik** — letakkan kejadian visual pada aksen, lalu cari titik masuknya. Pola durasi seragam bisa dipakai untuk membangun ekspektasi atau mematahkan lelucon.
- **Kamera** — mulai dengan gambar tenang. Uji gerak hanya jika membawa informasi, mengarahkan mata atau membangun emosi.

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
| **jayd3nfx** | *Mastering The Mograph Edit Style* (`https://www.youtube.com/watch?v=XLOwAihsftE`) | `00:06.0` | Pacing asimetris (`1.2s` hook -> `1.1s` burst -> `2.6s` hero hold) & `24%` velocity-apex trigger | [jayd3nfx_XLOwAihsftE_t00m06s.png](references/jayd3nfx_XLOwAihsftE_t00m06s.png) |
| **Bart_VFX** | *How to actually edit in Documentary Style* (`https://www.youtube.com/watch?v=PbBBClzQDUE`) | `15:10.0` | Ritme dokumenter `15fps` tanpa motion blur + 5-slice reveal asimetris (`1.2s -> 4.8s -> 3.2s`) | [bartvfx_PbBBClzQDUE_t15m10s.png](references/bartvfx_PbBBClzQDUE_t15m10s.png) |
| **SonduckFilm** | *Make Documentary Style Motion Graphic Stories* (`https://www.youtube.com/watch?v=Br_BS5I4E9Y`) | `00:09.5` (Peak `04:08`) | Infinite 3D scene chaining (`Collapse Transformations`) + `50mm` Octagon DOF + continuous Z-drift | [sonduck_Br_BS5I4E9Y_t00m09s.png](references/sonduck_Br_BS5I4E9Y_t00m09s.png) |
| **Bricks** | *Edit Like Iman Gadzhi in After Effects 2025* (`https://www.youtube.com/watch?v=hr5DR3LClrM`) | `00:11.3` | Modular 7-slice swappable UI precomp + `51% -> 102%` overshoot zoom (`46.22%` S-curve) | [bricks_hr5DR3LClrM_t00m11s.png](references/bricks_hr5DR3LClrM_t00m11s.png) |
