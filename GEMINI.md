# Skill-AE-edit — Repo Routing Instructions (`GEMINI.md`)

Ikuti [instruksi kerja dan SOP repo](AGENTS.md). Ekosistem ini berisi **85 folder skill bernomor (`00`–`84`)**: **45 modul SDK ExtendScript** (`00–39`, `80–84`, dimirror di `skills/`) dan **40 panduan SOP/QA/VFX** (`40–79`, Markdown-only di `skills/`).

## Routing 2 tahap

1. **Stage 1:** Catat brief dan bukti frame/beat, lalu pilih satu cluster utama dari [MASTER_ROUTER.md](ae_studio_40dept/00-core-sdk-and-linter/MASTER_ROUTER.md); tambah cluster lain hanya untuk kebutuhan yang dicatat.
2. **Stage 2:** Baca Dept 00 dan folder yang dipilih router, muat modul spesifik, dan set satu mode dengan `AEStudio.setAestheticMode(...)`:
   - `MODE_SLEEK_SAAS_GLASS`: UI/SaaS bersih, motion blur halus, GPU-safe.
   - `MODE_TACTILE_VECTOR_CRAFT`: vector rig, halftone/hatching, line boil opsional **12 fps** pada layer/precomp.
   - `MODE_ANALOG_GRUNGE_FILM`: analog xerox/grunge, `Posterize Time` **8–12 fps** pada layer/precomp; peta tekstur Dept 84 terisolasi dan opt-in.

## Batas teknis dan verifikasi

- Master dan ekspor **30 fps** secara default; **60 fps hanya opt-in `studio60`**, terpisah dari mode estetika. Gunakan preset yang sama sampai QA/ekspor; jangan mengunci kembali output `studio60` ke 30 fps. **16 bpc** default; jangan turunkan project yang sudah **32 bpc**.
- Jaga modul dan aset lama. Pekerjaan baru memakai helper yang sudah ada dan ExtendScript **ES3** orisinal. Default ZERO `ADBE Fractal Noise` di `AEStudio.addEffect()`; hanya pengecualian opt-in dalam precomp terisolasi Dept 84.
- Jangan mengunduh video publik tanpa izin/lisensi yang jelas. Jangan commit cache, raw training media, atau kredensial. Ikuti [SOP QA dan rilis](AGENTS.md#sop-produksi): audit, tes, review diff, visual QC saat ada render, dan otorisasi publikasi.
