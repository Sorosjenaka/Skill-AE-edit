# Skill-AE-edit — Repo Routing Instructions (`GEMINI.md`)

Ekosistem ini berisi **85 folder skill bernomor (`00`–`84`)**:
- **`45` modul SDK ExtendScript (`.jsx`)**: `00–39` + **`80–84`** (`ae_studio_40dept/` + mirror di `skills/`)
- **`40` panduan SOP/QA/Live-Action VFX (Markdown-only)**: `40–79` (`skills/`)

## Aturan Routing 2-Tahap (WAJIB!)
Setiap kali user memberi video referensi atau brief After Effects 2026:
1. **Stage 1 — Pilih CLUSTER (`1–8`) dulu** di [`ae_studio_40dept/00-core-sdk-and-linter/MASTER_ROUTER.md`](ae_studio_40dept/00-core-sdk-and-linter/MASTER_ROUTER.md):
   - Cluster 1: Core & Pacing (`00`, `01`, `47–54`, `63`, `65–68`)
   - Cluster 2: 3D Camera & Transitions (`02`, `10–14`, `41`, `55–58`, `61–62`, `73`)
   - Cluster 3: Typography & 3D/Grunge Titles (`03`, `15–18`, `33`, `83`, `84`, `43–46`, `64`)
   - Cluster 4: Logo & 2D-to-3D/Fake-3D Rigging (`19–23`, `80`, `82`, `40`)
   - Cluster 5: SaaS Glass UI & Mockups (`04–06`, `24–25`, `31–32`, `35`, `70`, `74–76`)
   - Cluster 6: Handcrafted Vector, Halftone & Shaders (`34`, `37`, `80–83`, `42`)
   - Cluster 7: Atmospheric/Optical VFX & Grade (`07–08`, `26–28`, `36`, `84`, `59–60`, `71–72`, `77–78`)
   - Cluster 8: Audio/SFX & Format Cloning (`09`, `29–30`, `38–39`, `69`, `79`)
2. **Stage 2 — Muat Sub-Folder Spesifik + Set Mode Estetika Resmi:**
   - `AEStudio.setAestheticMode("MODE_SLEEK_SAAS_GLASS")` — UI/SaaS bersih, `30 fps`, CUDA safe (ZERO `ADBE Fractal Noise`).
   - `AEStudio.setAestheticMode("MODE_TACTILE_VECTOR_CRAFT")` — vector rig, halftone/hatching, line boil, `30 fps` master + optional `12 fps` boil.
   - `AEStudio.setAestheticMode("MODE_ANALOG_GRUNGE_FILM")` — analog xerox/grunge, `30 fps` master + **`8–12 fps` `Posterize Time` dipertahankan** oleh `auto_polish_qa.jsx`, isolated `createProceduralGrungeMapComp()` opt-in.

## Aturan Teknis Anti-Regresi
- **30 FPS Default**: Semua komposisi memakai `30 fps` (`16-bit`), kecuali efek `ADBE Posterize Time` `8–12 fps` yang disengaja di mode Tactile/Grunge.
- **Anti-Overwrite**: Jangan pernah menghapus/menimpa folder bernomor lama (`00–79`). Fitur baru selalu lanjut ke nomor tertinggi (`85+`).
- **ES3 Strict `.jsx`**: Haram `let`, `const`, arrow function (`=>`), template literal, atau stub `// TODO`.
- **Zero `ADBE Fractal Noise` Default**: Diblokir di `AEStudio.addEffect()`, kecuali dipanggil secara eksplisit dengan `{ allowFractalNoiseInIsolatedPrecomp: true }` di dalam precomp terisolasi `Dept 84`.
- **Cache Hygiene**: Jangan commit `_training_cache/` (raw MP4 training).
