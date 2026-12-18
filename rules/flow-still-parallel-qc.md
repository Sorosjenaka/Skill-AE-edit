---
trigger: always_on
description: Parallel shot preparation and mandatory pixel review before a Flow stickman still enters production.
---

Pada semua model, untuk pekerjaan konten, naskah, dan aset media: tugas tunggal langsung dikerjakan. Untuk banyak shot/dokumen independen, mulai 2–4 subagent asli secara paralel bila didukung. Beri ID dan keluaran pendek per worker; teruskan hasil saat siap, jangan menunggu seluruh batch. Satu penulis per file akhir, pakai kembali keluaran yang sudah diverifikasi, dan rangkum sekali per batch.

Untuk produksi, perbaikan, atau audit gambar stickman Google Flow, gunakan skill `flow-stickman-qc`. Satu operator per UI proyek Flow. Periksa piksel preview dengan `flow-pixel-review` begitu kartu siap, sebelum unduh 2K. Hanya file `PUBLISHED` boleh masuk hasil akhir; perbaiki hanya shot yang gagal. Hormati mode audit, brief, batas workspace, dan kapasitas layanan.
