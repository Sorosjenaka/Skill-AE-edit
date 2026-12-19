---
name: 00-core-sdk-and-linter
description: >-
  Department 00 of the AE Studio 10-Department Anti-AI-Slop Architecture (v3.0.0-master5, trained on 25 tutorials
  across jayd3nfx, Bart_VFX, SonduckFilm, Bricks, and STUDIO.X). Provides the unified IIFE ExtendScript SDK
  (`ae_studio_sdk.jsx` with 15 empirically measured Speed Graph presets & Bricks Eased Bounce), verified Windows/AE 2026
  `design_tokens.json` (`Poppins` + `Segoe UI Variable`, Rich Obsidian `#08090E`, Light Studio `#ECEEF1`), and mandatory
  pre-render validator (`auto_polish_qa.jsx`). Activate FIRST on every Adobe After Effects 2026 task before Departments 01-09.
---

# Department 00 — Core SDK, Design Tokens & Mandatory Auto-Polish Linter (`v3.0.0-master5`)

## Trigger Rules

### KAPAN DIPAKAI (WAJIB)
- **SELALU** diaktifkan sebagai modul pertama (`$.evalFile(".../00-core-sdk-and-linter/ae_studio_sdk.jsx")`) pada **100% tugas produksi, remake, atau adaptasi After Effects 2026**.
- **SELALU** panggil `AEStudio.QA.run(comp)` (atau `AEStudio.autoPolishAndFinish(comp)`) **sebelum merender 1 frame pun** untuk memeriksa minimum 16 bpc, profil fps output, motion blur sesuai mode, dan mengubah keyframe linear yang memenuhi syarat ke Bezier, safe margin 85%, deteksi tabrakan teks, dan Layer #1 Master Finishing.

### KAPAN DILARANG
- **DILARANG** menulis kode animasi/efek AE mentah dari nol di luar `AEStudio.*`.
- **DILARANG** memanggil `ADBE Fractal Noise` (diblokir keras di dalam `AEStudio.addEffect()` karena memicu scanline merah VRAM CUDA pada Windows).
- **DILARANG** memakai `#000000` murni, `#FFFFFF` sebagai kanvas light-mode berglow (pakai `#ECEEF1`/`#EBECEF`), warna RGB programmer (`#00FF00`/`#00FFFF`/`#FF00FF`), atau emoji.

---

## 10 Hukum Besi Anti-AI-Slop (Dikunci di Kode SDK)
1. **Haram `#000000` & RGB programmer** -> `AEStudio.safeColor()` otomatis meremap ke `#08090E` & aksen terkurasi.
2. **Haram emoji** -> `AEStudio.sanitizeStudioText()` menghapus karakter emoji sebelum dirender.
3. **Haram Dead Frame** -> `Null_Continuous_Drift` selalu aktif (`wiggle` + Z-drift ekspresi, diaudit `auto_polish_qa.jsx`).
4. **Haram muncul serentak** -> `AEStudio.staggerTime(comp, t0, idx, 4)` (`3–5f` stagger).
5. **Haram linear keyframe** -> `AEStudio.applyStudioEase()` (15 preset kurva Speed Graph terukur dari 5 channel master) + `auto_polish_qa.jsx` hanya mengubah key yang kedua sisinya linear pada properti yang diperiksa. HOLD, Bézier, key campuran, dan key roving dipertahankan.
6. **Haram clutter** -> 1 Focal Point/shot, max 4–6 kata, negative space `>= 35%`, safe margin `85%`.
7. **Haram teks menabrak/keluar layar** -> `AEStudio.measureLayerRect()` (`sourceRectAtTime`) + auto-scale & auto-separate di `auto_polish_qa.jsx`.
8. **Haram glow kasar 8-bit** -> minimal 16 bpc dan tidak menurunkan proyek 32 bpc. FPS output terpisah dari efek Posterize Time.
9. **Haram pacing metronom** -> divalidasi `AEStudio.Director.validatePlan()`.
10. **Konsistensi Design Tokens** -> max 2 keluarga font terverifikasi di Windows AE 2026 (`Poppins` + `Segoe UI Variable`).

---

### Cakupan QA geometri teks

Koreksi otomatis hanya untuk teks 2D statis yang kotaknya dapat dihitung dari transform posisi dan skala positif, termasuk parent yang memenuhi batasan yang sama. QA memeriksa hasil koreksi dan hanya memisahkan tabrakan jika teks tetap dalam safe area dan tidak menabrak teks lain. Kasus seperti teks animasi, 3D, rotasi, refleksi, mask, dan efek dilaporkan di `textGeometry`; hasil `needs_manual_review` membuat `passed` bernilai `false`. Ini bukan pemeriksaan piksel render atau jaminan bebas tabrakan untuk animasi.

## Parameter & Fungsi `.jsx` Utama (`ae_studio_sdk.jsx` & `auto_polish_qa.jsx`)

| Fungsi | Parameter Kunci | Kegunaan |
| :--- | :--- | :--- |
| `AEStudio.initProComp(name, w, h, dur, fps)` | `1920, 1080, dur, fps` | Default 30 fps; nilai fps eksplisit disimpan agar QA tidak mengubahnya |
| `AEStudio.createStudioComp(name, dur, opts)` | `{ outputPreset: "studio60" }` | Pilih 60 fps secara eksplisit; gunakan `studio30` untuk profil 30 fps |
| `AEStudio.loadAllDepartments()` | — | Memuat modul Dept `01` s/d `09` + `00-qa` otomatis |
| `AEStudio.applyStudioEase(prop, presetOrIn, outOpt)` | `"studio"`, `"whip"`, `"fastOut"`, `"bart_left_peak"`, `"bart_mid_whip"`, `"mographGlide"`, `"tunnelReveal"`, `"sonduck_fly"`, `"jCutExit"`, `"lCutEntry"`, `"snapIn"`, `"bricksCharPop"`, `"bricksOpacityBurst"`, `"gentle"`, `"pingpong"` | Mengunci temporal Bezier adaptif dimensi (`1D`/`2D`/`3D`/Spatial) sesuai kurva empiris 5 channel |
| `AEStudio.applyInertialBounce(prop, amp, freq, decay, timeMax)` | `0.04, 1.8, 3.0, 3.0` | Ekspresi bounce Apple/Bricks dengan `easeOut()` anti-snap di akhir decay |
| `AEStudio.safeColor(hexOrName)` / `safeColorRGBA(...)` | `"obsidianDeep"`, `"offWhite"`, `"lightStudioGray"`, `"cobalt"`, `"iceCyan"`, `"amber"`, `"emerald"`, `"violet"`, `"crimson"` | Sanitasi warna anti-slop |
| `AEStudio.pctTo255(pct)` | `0..100` | Konversi wajib untuk skala `0..255` AE 2026 (`ADBE Glo2-0002`, `ADBE Drop Shadow-0002`) |
| `AEStudio.autoPolishAndFinish(comp, opts)` | `{ outputPreset?, allowCustomFps?, allowPosterize?, easeLinear?, reportPath? }` | Menjalankan QA dan memasang master finishing bila mode membutuhkannya; tidak menghapus layer lama |

```javascript
// Contoh pemanggilan standar di setiap proyek AE Studio:
$.evalFile("<workspace>/ae_studio_10dept/00-core-sdk-and-linter/ae_studio_sdk.jsx");
AEStudio.loadAllDepartments();

var comp = AEStudio.createStudioComp("Client_Hero", 10.0); // default 30 fps
// Pilih { outputPreset: "studio60" } sebagai argumen ketiga untuk 60 fps.
var rig  = AEStudio.create3DCameraRig(comp, { poiWiggle: true });
// ... bangun scene lewat Dept 01-07 ...
var qaReport = AEStudio.autoPolishAndFinish(comp);
```

---

## Referensi Bukti Studi (Kurikulum Master 5 Channel)
- Kurikulum lengkap 25 video terverifikasi: \_training\_curriculum.json (legacy local evidence, not bundled)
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
- **Default Frame Rate**: **30 fps**. Preset `studio60` atau fps numerik eksplisit saat pembuatan tersimpan di komentar comp; jangan hapus tag `[[AEStudio:output-fps=...]]` jika ingin QA mempertahankannya. Untuk comp lama yang tidak punya tag, `allowCustomFps: true` mempertahankan fps saat ini, atau `outputPreset: "studio60"` menetapkan dan menyimpan profil 60 fps.
- **3 Mode Estetika Resmi (`AEStudio.setAestheticMode(...)`)**: `MODE_SLEEK_SAAS_GLASS`, `MODE_TACTILE_VECTOR_CRAFT`, `MODE_ANALOG_GRUNGE_FILM` — `auto_polish_qa.jsx` **mempertahankan `ADBE Posterize Time` (`8–12 fps`)** dan melewati paksaan smooth motion blur saat mode Tactile/Grunge aktif.
- **5 Modul Baru (`80`–`84`)**: `80-fake3d-shape-spin-rig`, `81-halftone-hatching-shaders`, `82-value-graph-logo-character`, `83-handdrawn-line-boil-text-morph`, `84-analog-grunge-film-titles`.
- **2-Stage Hierarchical Router**: [`MASTER_ROUTER.md`](MASTER_ROUTER.md) (8 Cluster → 85 folder `00–84`) + helper `AEStudio.offsetLayerTiming(layers, frameDelay)`.
- **Guarded `ADBE Fractal Noise`**: Tetap diblokir default di `AEStudio.addEffect()`; hanya diizinkan eksplisit dengan `{ allowFractalNoiseInIsolatedPrecomp: true }` di dalam `Dept 84` `createProceduralGrungeMapComp()`.
