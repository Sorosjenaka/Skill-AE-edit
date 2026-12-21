---
name: 00-core-sdk-and-linter
description: Load the AE Studio ExtendScript SDK for 30 fps compositions, design tokens and optional finishing checks.
---

# 00 · SDK dan pemeriksaan teknis

Pilih modul ini saat butuh komposisi, preset atau pemeriksaan teknis di After Effects. Untuk naskah dan rough cut, mulai dari human-video-edit. Gunakan 30 fps untuk master, preview dan ekspor. Gunakan 16 bpc pada proyek studio baru. Jangan mengubah kedalaman warna proyek bersama tanpa memeriksa dampaknya.

## Sebelum memakai SDK

1. Cari direktori SDK yang berisi 00–39 dan 80–84. Muat ae_studio_sdk.jsx dari 00. Panggil loadDept hanya untuk modul yang diperlukan. Modul 40–79 berupa panduan Markdown.
2. Periksa font, ukuran teks, area aman dan kontras pada ukuran tayang. Gunakan sourceRectAtTime pada kondisi terlebar. Hindari efek berat pada GPU yang bermasalah.
3. Gunakan gerak linear untuk objek berkecepatan tetap. Pertahankan jeda reaksi, angka yang harus dibaca dan pola berulang yang bermakna. Beri easing pada perubahan kecepatan yang membutuhkannya.
4. Untuk resep lama, opsi fixLinearKeys dan requireDrift pada QA.run harus diaktifkan secara eksplisit. QA.run dan autoPolishAndFinish dapat memodifikasi komposisi, layer, keyframe dan pengaturan proyek. Coba pada versi proyek terpisah. Bandingkan dengan rough cut dan kembalikan perubahan yang mengganggu timing, warna atau keterbacaan. Untuk audit saja, jangan jalankan operasi pengubah proyek.

## Parameter & Fungsi `.jsx` Utama (`ae_studio_sdk.jsx` & `auto_polish_qa.jsx`)

| Fungsi | Parameter Kunci | Kegunaan |
| :--- | :--- | :--- |
| `AEStudio.initProComp(name, w, h, dur, fps)` | `1920, 1080, dur, 30` | Membuat comp `16-bit`, `30fps`, `#08090E`, Motion Blur `180°` |
| `AEStudio.loadAllDepartments()` | — | Memuat semua modul JSX + `00-qa` otomatis |
| `AEStudio.applyStudioEase(prop, presetOrIn, outOpt)` | `"studio"`, `"whip"`, `"fastOut"`, `"bart_left_peak"`, `"bart_mid_whip"`, `"mographGlide"`, `"tunnelReveal"`, `"sonduck_fly"`, `"jCutExit"`, `"lCutEntry"`, `"snapIn"`, `"bricksCharPop"`, `"bricksOpacityBurst"`, `"gentle"`, `"pingpong"` | Mengunci temporal Bezier adaptif dimensi (`1D`/`2D`/`3D`/Spatial) sesuai kurva empiris 5 channel |
| `AEStudio.applyInertialBounce(prop, amp, freq, decay, timeMax)` | `0.04, 1.8, 3.0, 3.0` | Ekspresi bounce Apple/Bricks dengan `easeOut()` anti-snap di akhir decay |
| `AEStudio.safeColor(hexOrName)` / `safeColorRGBA(...)` | `"obsidianDeep"`, `"offWhite"`, `"lightStudioGray"`, `"cobalt"`, `"iceCyan"`, `"amber"`, `"emerald"`, `"violet"`, `"crimson"` | Sanitasi warna anti-slop |
| `AEStudio.pctTo255(pct)` | `0..100` | Konversi wajib untuk skala `0..255` AE 2026 (`ADBE Glo2-0002`, `ADBE Drop Shadow-0002`) |
| `AEStudio.autoPolishAndFinish(comp, opts)` | `{ allowPosterize?, reportPath? }` | Memasang Layer #1 Master Finishing (Dept 08) + menjalankan full QA linter (`AEStudio.QA.run`) |

```javascript
// Contoh pemanggilan standar di setiap proyek AE Studio:
// Letakkan skrip ini tepat di dalam folder ae_studio_40dept.
var root = new File($.fileName).parent;
$.evalFile(new File(root.fsName + "/00-core-sdk-and-linter/ae_studio_sdk.jsx"));
AEStudio.loadDept("01");

var comp = AEStudio.initProComp("Client_Hero_30fps", 1920, 1080, 10.0, 30);
AEStudio.Director.buildMographBeatTemplate(comp, "saas_bento", {});
```

---

## Referensi Bukti Studi (Kurikulum Master 5 Channel)
- Lihat [peta modul](MASTER_ROUTER.md) untuk menentukan alat yang relevan.
- Preset kurva Speed Graph empiris:
  - `mographGlide` (`in=81.36%, out=33%`): tooltip AE asli `jayd3nfx` — `https://www.youtube.com/watch?v=XLOwAihsftE` (`t = 04:00`)
  - `jCutExit` / `lCutEntry` (`95/5` & `5/95`): `Bricks` — `https://www.youtube.com/watch?v=PdHYC0gqIPA` (`t = 18:38`, `20:46`)
  - `applyInertialBounce` (`easeOut` decay): `Bricks` — `https://www.youtube.com/watch?v=XJIr419bY9E` (`t = 09:40`)
  - `bricksCharPop` (`33.33% / 74.19%`) & `bricksOpacityBurst` (`18.44% / 92%`): `Bricks` — `https://www.youtube.com/watch?v=MpaGgpw9Qys`
  - `bart_left_peak` (`88/32`) & `bart_mid_whip` (`82/76`): `Bart_VFX` — `https://www.youtube.com/watch?v=I5_TTAhPrxI`, `PbBBClzQDUE`
  - `snapIn` (`35/88`): `STUDIO.X` — `https://www.youtube.com/watch?v=K6LuM95MtJw`
  - Non-pure-white light canvas `#ECEEF1` + `Glow Threshold 100%`: `SonduckFilm` — `https://www.youtube.com/watch?v=qe8_xGizSF0`, `DJAR4m4l_PY`

---

## Upgrade `v5.0.0-85dept` (Amin Ameri + Prince Tutorials)
- **Default Frame Rate**: **`30 fps`** (`design_tokens.json` & `auto_polish_qa.jsx`).
- **3 Mode Estetika Resmi (`AEStudio.setAestheticMode(...)`)**: `MODE_SLEEK_SAAS_GLASS`, `MODE_TACTILE_VECTOR_CRAFT`, `MODE_ANALOG_GRUNGE_FILM` — `auto_polish_qa.jsx` **mempertahankan `ADBE Posterize Time` (`8–12 fps`)** dan melewati paksaan smooth motion blur saat mode Tactile/Grunge aktif.
- **5 Modul Baru (`80`–`84`)**: `80-fake3d-shape-spin-rig`, `81-halftone-hatching-shaders`, `82-value-graph-logo-character`, `83-handdrawn-line-boil-text-morph`, `84-analog-grunge-film-titles`.
- **2-Stage Hierarchical Router**: [`MASTER_ROUTER.md`](MASTER_ROUTER.md) (8 Cluster → 85 folder `00–84`) + helper `AEStudio.offsetLayerTiming(layers, frameDelay)`.
- **Guarded `ADBE Fractal Noise`**: Tetap diblokir default di `AEStudio.addEffect()`; hanya diizinkan eksplisit dengan `{ allowFractalNoiseInIsolatedPrecomp: true }` di dalam `Dept 84` `createProceduralGrungeMapComp()`.
