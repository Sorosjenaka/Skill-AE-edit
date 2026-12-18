---
name: 65-shot-handle-timecode-conform
description: "Gunakan untuk menyelaraskan shot VFX pulang-pergi antara edit dan After Effects dengan handle, source/record timecode, dan verifikasi batas frame."
---

# 65 · Handle dan timecode conform shot

**Pemicu:** Editor mengirim shot VFX dan membutuhkan frame ekstra untuk trim atau dissolve. **Hasil:** manifest shot dan conform yang bisa dilacak sampai frame; bukan speed-ramp (14) atau paket Collect Files (54).

## Alur
1. Kunci versi edit dan identifikasi shot. Tulis ID shot/reel, fps, definisi in/out, source timecode dan record timecode sebagai bidang berbeda, media pembanding edit, handle diminta dan handle yang benar-benar tersedia. Tandai retime, freeze, atau dissolve sebagai kondisi khusus; jika pemetaan source-ke-record tidak 1:1, minta plate yang sudah dirender sesuai edit atau peta frame yang eksplisit.
2. Gunakan time display AE untuk membaca frame dan timecode dengan konvensi yang dicatat. Untuk contoh hitungan ini, gunakan 30.000 fps non-drop, bukan 29.97. Pertahankan timebase proyek yang disetujui. Contoh record [01:00:10:00, 01:00:12:00) punya 60 frame, terakhir 01:00:11:29. Dengan delapan handle yang tersedia di sisi masing-masing, rentang paket [01:00:09:22, 01:00:12:08), 76 frame. Bila plate belum punya frame tambahan, jangan ulangi frame tepi seolah itu handle asli. Laporkan jumlah sisi yang kurang, minta media atau persetujuan trim.
3. Siapkan rentang AE melalui time span/work area yang diperiksa di Render Queue serta bukti frame pertama, terakhir, dan frame potong aktual. Serahkan pemetaan sidecar bila format tidak membawa timecode seperti yang dibutuhkan. Jika penerima memakai Premiere Render and Replace, opsi Include Handles menangani frame ekstra yang tersedia di workflow Premiere; jangan menganggap itu tombol di AE atau jaminan bahwa setiap shot/format memenuhi syarat.
4. Impor kembali ke salinan sequence edit di NLE penerima, posisikan pada record in dan trim handle, lalu bandingkan frame pertama dan terakhir yang masuk edit serta frame tetangganya dengan reference cut.

## Lulus / perbaiki dan uji ulang
Selisih batas cut 0 frame; jumlah frame output = jumlah frame editorial + handle aktual kiri + kanan untuk shot 1:1. Jika selisih satu frame, cek dulu konvensi out inklusif/eksklusif, fps, dan titik awal lalu ulangi roundtrip dengan manifest yang sama. Jangan meretiming shot untuk menutupi error conform.

**Latihan:** Gunakan shot sintetis berlabel frame, 60 frame edit, head delapan frame, tail hanya tiga. Handoff mencatat panjang 71 frame dan batas edit 60 frame, bukan menjanjikan tail delapan.

**Rujukan:** [Adobe AE: timecode dan time display](https://helpx.adobe.com/in/after-effects/desktop/animate-in-after-effects/add-timecode-and-time-display-units/timecode-time-display-units.html), [Adobe Premiere: Render and Replace/Include Handles](https://helpx.adobe.com/premiere/desktop/render-and-export/render-sequences-for-playback/render-and-replace-media-in-a-sequence.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
