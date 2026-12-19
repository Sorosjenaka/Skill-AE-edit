---
trigger: always_on
---

# Post-ACC Skill Packaging & Mandatory SSD Disk Hygiene Law

Setiap kali memproduksi video, motion graphics, proyek After Effects 2026, Remotion, atau aset media besar di Windows laptop user (`C:` SSD):

## 1. Low-Storage Production Standard (Wajib Saat Produksi)
1. **Kunci Cap After Effects Disk Cache (`<= 5 GB`)**:
   - Jangan pernah biarkan Disk Cache AE 2026 membengkak puluhan GB. Pastikan `"Max Size 3" = "5"` di `<workspace>/AppData\Roaming\Adobe\After Effects\26.0\Adobe After Effects 26.0 Prefs.txt`.
2. **Dilarang Meninggalkan Render Mentah Ber-Gigabyte (`.avi` / ProRes `.mov`)**:
   - Gunakan Output Module AE `H.264 - Match Render Settings - 15 Mbps` (`~200 MB` temp) sebagai pengganti ProRes 422 / uncompressed AVI (`2–4+ GB`), kecuali benar-benar wajib alpha channel.
   - Setiap skrip PowerShell render (`render_and_mux_*.ps1`) **WAJIB** membungkus eksekusi di dalam blok `try { ... } finally { ... }` yang **otomatis menghapus file render intermediate & mengosongkan `%LOCALAPPDATA%\Temp\Adobe\After Effects\26.0\*` baik saat render selesai maupun saat di-cancel**.
3. **Glitch-Free GPU CUDA Rendering (Anti-VRAM Corruption)**:
   - Jangan gunakan `ADBE Fractal Noise` di proyek AE berakselerasi GPU CUDA (penyebab garis scanline merah korup VRAM). Ganti kabut/asap/tekstur bergerak dengan pre-baked seamless looping PNG/WebM strip (`Screen` blend + `Wave Warp`).
4. **Default master/ekspor `30 fps` (hemat disk dan waktu render)**:
   - Gunakan `30 fps` secara default untuk After Effects 2026, Three.js, HyperFrames, dan render final. Pada pipeline AE Studio, `60 fps` hanya dengan opt-in eksplisit `studio60`; pertahankan preset itu sampai QA/ekspor, tanpa re-lock paksa ke 30 fps. Default project `16 bpc`, pertahankan `32 bpc` bila sudah aktif. Lihat [kebijakan output repo](../AGENTS.md#output-dan-timing).

## 2. Mandatory Post-ACC Closure Pipeline (Otomatis Setelah User ACC!)
Begitu user menyatakan **ACC / setuju / suka** pada hasil akhir sebuah video atau proyek:
1. **Step 1 — Jadikan Skill Permanen & Simpan Preferensi**:
   - Kemas seluruh temuan, resep VFX, struktur layer/animasi, tipografi/palet, skrip reusable, dan aturan teknis baru menjadi **Skill permanen** dan sinkronkan ke KEDUA root global:
     - `<workspace>/.gemini\config\skills\<skill-name>\`
     - `<workspace>/.claude\skills\<skill-name>\`
   - Jika ada preferensi permanen baru dari user, perbarui juga file rules/preferences yang relevan.
2. **Step 2 — Wajib Bersih-Bersih Cache & Sampah Produksi Otomatis**:
   - Jalankan `app.purge(PurgeTarget.ALL_CACHES)` di After Effects + hapus sisa isi `%LOCALAPPDATA%\Temp\Adobe\After Effects\26.0\*`.
   - Hapus seluruh file temp intermediate (`.mov`, `.avi`, `*_tmp.mp4`, `temp_*`) dan PNG debug pre-render (`pre_qc_*`, `gpu_qc_*`, `fb_qc_*`, `mp_qc_*`, `feathers_qc_*`) — **pertahankan 100%** file final `.mp4`, `.srt`, `.aep`, skrip utama, dan aset plate bersih.
   - Laporkan angka sisa ruang kosong (`FreeGB`) drive `C:` di akhir laporan penutup agar user yakin storage laptopnya tetap lega dan aman.
