---
name: 39-style-autopsy-cloner-engine
description: Estimate visual cut times, motion and palette from a local reference video and optionally create a 30 fps AE scaffold.
---

# 39 · Pengukuran referensi

Gunakan saat informasi dari video bisa membantu menentukan titik potong atau palet. Tonton dulu dengan suara jika memungkinkan. Periksa perkiraan marker dengan mata karena perubahan cahaya atau gerakan juga bisa terdeteksi sebagai cut. Pengukuran visual tidak menjelaskan motivasi, emosi atau sumber bunyi.

Jalankan skrip Python di folder scripts pada file lokal yang boleh dianalisis. Gunakan JSON buatan sendiri. Kamera diam adalah titik awal. Untuk adegan yang benar-benar memerlukan rig, berikan argumen ketiga `{cameraRig: true}`. Konversi timestamp ke master 30 fps meskipun sumber atau JSON lama berbeda. Gunakan daftar modul sebagai saran. Untuk analisis saja, berhenti sebelum membuat komposisi.

## Parameter & Fungsi (Python + ExtendScript)

| Komponen | Perintah / Fungsi | Output | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `scripts/autopsy_style_fingerprint.py` | `python autopsy_style_fingerprint.py ref.mp4 out.json` | `style_fingerprint.json` (CPM, camera aggressiveness, polarity, accent hex, genre, `recommended_departments`) | `jayd3nfx` (`F-G2HFDimgY`) + `Bart_VFX` (`6NzEuOXCS10`) |
| `AEStudio.AutopsyCloner.scaffoldCompFromFingerprint(fpPath, compName)` | Auto-loads routed depts, builds 16:9 or 9:16 comp, drops cut markers, optional camera rig | `{ comp, rig, markerNull, accentToken, loadedDepartments }` | `Bart_VFX` (`ERzbAhSttC4`) |

```javascript
AEStudio.loadDept("39");

var session = AEStudio.AutopsyCloner.scaffoldCompFromFingerprint(
    new File(new File($.fileName).parent.fsName + "/ref.style_fingerprint.json").fsName,
    "ADAPTED_MASTER_16x9"
);
// session.rig bernilai null bila kamera tidak diminta.
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **jayd3nfx** | *How 2: REMAKE Any TRANSITION Edit* (`https://www.youtube.com/watch?v=F-G2HFDimgY`) | `00:03`, `00:11` | Metode dekonstruksi cut-by-cut, analisis tempo & agresivitas kamera, pemetaan ulang transisi | [F-G2HFDimgY_ref1_3s.png](references/F-G2HFDimgY_ref1_3s.png), [F-G2HFDimgY_ref2_11s.png](references/F-G2HFDimgY_ref2_11s.png) |
| **Bart_VFX** | *Your Edits Look CHEAP? Watch This* (`https://www.youtube.com/watch?v=6NzEuOXCS10`) | `00:03`, `00:11` | Audit kualitas anti-amatir: kurva speed graph, kontras warna, pencahayaan, dan tekstur finishing | [6NzEuOXCS10_ref1_3s.png](references/6NzEuOXCS10_ref1_3s.png), [6NzEuOXCS10_ref2_11s.png](references/6NzEuOXCS10_ref2_11s.png) |
| **Bart_VFX** | *This animation opens Iman Gadzhi's most popular video* (`https://www.youtube.com/watch?v=ERzbAhSttC4`) | `00:00–00:25` | Reverse-engineering struktur opening viral menjadi blok modular reusable | *Dossier studied (`_training_dossiers/ERzbAhSttC4.json`)* |
