# AE Studio 10-Department Anti-AI-Slop Architecture (`v3.0.0-master5` Always-On Rule)

Setiap kali membuat, merombak, atau mengadaptasi video motion graphics di Adobe After Effects 2026:

1. **SOP Adaptasi Video Otomatis**:
   - **ANALISIS DNA (`read_file` + `rea-video` + `moodreel`)**: Bedah video input ke `adaptation_plan.json` (beat timestamps, layout type, camera energy & easing curve, audio/SFX cues, 1 curated scene accent).
   - **ROUTING DEPARTEMEN (`00`–`09`) VIA TRIGGER RULES**: Baca Trigger Rules (`KAPAN DIPAKAI` & `KAPAN DILARANG`) di `SKILL.md` Dept `01`–`09`, WAJIB load `c:\Users\Refalia\Downloads\Video Motion\ae_studio_10dept\00-core-sdk-and-linter\ae_studio_sdk.jsx` (`AEStudio.loadAllDepartments()`) dan panggil fungsi modular Dept `01`–`09` (terlatih dari 25 video `jayd3nfx`, `Bart_VFX`, `SonduckFilm`, `Bricks`, `STUDIO.X`). **DILARANG KERAS** menulis kode efek/animasi AE mentah dari nol di luar SDK!
   - **EKSEKUSI & AUTO-LINTER**: Wajib jalankan `AEStudio.autoPolishAndFinish(comp)` / `AEStudio.QA.run(comp)` (`00-core-sdk-and-linter/auto_polish_qa.jsx`) sebelum render.
   - **VISUAL ANTI-SLOP QA LOOP**: Render preview MP4 + frame screenshots, tonton langsung dengan `read_file`, dan lakukan minimal 2× iterasi perbaikan visual mandiri bila ditemukan 1 saja cacat/kesan AI Slop sebelum lapor selesai.

2. **10 Hukum Besi Anti-AI-Slop (Locked in SDK & Linter)**:
   - Haram `#000000`, `#FFFFFF` untuk kanvas light-mode berglow (pakai `#ECEEF1`/`#EBECEF`), & warna RGB programmer (`#00FF00`, `#00FFFF`, `#FF00FF`); gunakan `#08090E`/`#0C0E14`, `#F4F6FA`, max 1 aksen terkurasi/scene.
   - Haram emoji & ikon murahan.
   - Haram dead frame (`Null_Continuous_Drift` + Overlapping Momentum Nulls).
   - Haram muncul serentak (stagger 3–5 frames atau Spatial-Distance Stagger `100%` in-inf).
   - Haram linear keyframe (`applyStudioEase()` dengan 15 preset Speed Graph empiris + `motionBlur = true`, kecuali counter angka & 15fps doc slices).
   - Haram clutter (max 1 Focal Point/shot, headline 4–6 kata, negative space >= 35%, Safe Margin 85%).
   - Haram teks tabrakan/keluar layar (`sourceRectAtTime(time, false)`).
   - Haram 8-bit banding (`bitsPerChannel = 16`, `frameRate = 60`, ZERO `ADBE Fractal Noise` on GPU CUDA).
   - Haram pacing metronom (asymmetric beats).
   - Max 2 font families terverifikasi terinstal per comp (`Poppins` + `Segoe UI Variable`).
