---
name: 39-style-autopsy-cloner-engine
description: >-
  Department 39 of the AE Studio 40-Department Architecture (Division G — Multi-Format, Hooks & Autopsy Cloner;
  DNA: jayd3nfx, Bart_VFX). Reference Video Autopsy & Automatic Cloner Engine: extracts a deterministic
  `style_fingerprint.json` (aspect ratio, Cuts-Per-Minute, Camera Aggressiveness 0–100, polarity, sampled &
  curated accent hex, and genre classification) via `autopsy_style_fingerprint.py`, then auto-routes and
  scaffolds the exact AE 2026 module set (`00`–`38`) through `MASTER_ROUTER_40.md`.
---

# Department 39 — Style Autopsy & Automatic Cloner Engine (`scripts/autopsy_style_fingerprint.py` + `scripts/style_autopsy_cloner.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB MENJADI LANGKAH PERTAMA (#1)** setiap kali user melempar **file video atau link referensi apa pun** untuk dirombak, direkonstruksi, atau diadaptasi ke After Effects 2026!
- Jalankan `autopsy_style_fingerprint.py <video.mp4> <out.style_fingerprint.json>` berpasangan dengan `rea-video` untuk mendapatkan angka objektif:
  - **Cuts-Per-Minute (CPM)** & daftar timestamp cut nyata
  - **Skor Agresivitas Kamera (`0–100`)**
  - **Polaritas Latar (`dark_obsidian` vs `light_studio`)** & **1 Aksen Terkurasi** (snap otomatis ke palet Anti-AI-Slop!)
  - **Klasifikasi Genre** + **Daftar Departemen Otomatis (`00`–`38`)** dari `MASTER_ROUTER_40.md`.
- Lalu panggil `AEStudio.AutopsyCloner.scaffoldCompFromFingerprint(fpPath, compName)` di dalam script AE 2026 agar komposisi, marker cut referensi, 3-Tier Camera Rig, dan seluruh modul departemen langsung terpasang deterministik!

### KAPAN DILARANG
- **DILARANG** melompat langsung menulis kode AE mentah sebelum menjalankan Autopsy (`style_fingerprint.json`) + membaca `00-core-sdk-and-linter/MASTER_ROUTER_40.md`.
- **DILARANG** menyalin mentah warna RGB programmer (`#00FF00`/`#FF00FF`) dari video referensi — selalu gunakan `curated_accent_token` yang sudah disanitasi ke palet studio!

---

## Parameter & Fungsi (Python + ExtendScript)

| Komponen | Perintah / Fungsi | Output | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `scripts/autopsy_style_fingerprint.py` | `python autopsy_style_fingerprint.py ref.mp4 out.json` | `style_fingerprint.json` (CPM, camera aggressiveness, polarity, accent hex, genre, `recommended_departments`) | `jayd3nfx` (`F-G2HFDimgY`) + `Bart_VFX` (`6NzEuOXCS10`) |
| `AEStudio.AutopsyCloner.scaffoldCompFromFingerprint(fpPath, compName)` | Auto-loads routed depts, builds 16:9 or 9:16 comp, drops cut markers, installs calibrated Camera Rig | `{ comp, rig, markerNull, accentToken, loadedDepartments }` | `Bart_VFX` (`ERzbAhSttC4`) |

```javascript
AEStudio.loadDept("39");

var session = AEStudio.AutopsyCloner.scaffoldCompFromFingerprint(
    "c:/Users/Refalia/Downloads/Video Motion/project/ref.style_fingerprint.json",
    "ADAPTED_MASTER_16x9"
);
// session.comp, session.rig, session.accentToken, and all routed Dept 01-38 modules are ready!
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **jayd3nfx** | *How 2: REMAKE Any TRANSITION Edit* (`https://www.youtube.com/watch?v=F-G2HFDimgY`) | `00:03`, `00:11` | Metode dekonstruksi cut-by-cut, analisis tempo & agresivitas kamera, pemetaan ulang transisi | [F-G2HFDimgY_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/39-style-autopsy-cloner-engine/references/F-G2HFDimgY_ref1_3s.png), [F-G2HFDimgY_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/39-style-autopsy-cloner-engine/references/F-G2HFDimgY_ref2_11s.png) |
| **Bart_VFX** | *Your Edits Look CHEAP? Watch This* (`https://www.youtube.com/watch?v=6NzEuOXCS10`) | `00:03`, `00:11` | Audit kualitas anti-amatir: kurva speed graph, kontras warna, pencahayaan, dan tekstur finishing | [6NzEuOXCS10_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/39-style-autopsy-cloner-engine/references/6NzEuOXCS10_ref1_3s.png), [6NzEuOXCS10_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/39-style-autopsy-cloner-engine/references/6NzEuOXCS10_ref2_11s.png) |
| **Bart_VFX** | *This animation opens Iman Gadzhi's most popular video* (`https://www.youtube.com/watch?v=ERzbAhSttC4`) | `00:00–00:25` | Reverse-engineering struktur opening viral menjadi blok modular reusable | *Dossier studied (`_training_dossiers/ERzbAhSttC4.json`)* |
