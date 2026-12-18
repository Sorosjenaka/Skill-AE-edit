---
name: 64-timed-caption-sidecar-qa
description: "Gunakan untuk menguji aksesibilitas, timing, dan keterbacaan file caption SRT terpisah terhadap video final tanpa membakar teks dari After Effects."
---

# 64 · QC aksesibilitas sidecar caption

**Pemicu:** Video memerlukan caption yang dapat diaktifkan atau satu file per bahasa. **Hasil:** caption sidecar yang lolos putar ulang terhadap file final. Bukan animasi caption burn-in (33) atau tata huruf layar (44–46).

## Alur
1. Gunakan file gambar dan audio yang benar-benar akan diterima penonton. Catat bahasa, format yang diminta, dan frame nol file ekspor. Timecode yang terlihat di comp bisa mulai 01:00:00:00, tetapi SRT untuk file mandiri biasanya relatif ke awal file. Pada 30.000 fps, frame lokal 120 = 00:00:04,000; gunakan milidetik sesuai format dan jangan salin angka frame mentah.
2. Di Premiere, buat atau impor track caption, dengarkan dialog, dan benarkan ejaan nama, pemisahan frasa, identitas pembicara saat tidak jelas, serta bunyi penting yang membantu pemahaman. Jangan mengarang dialog yang tidak terdengar. Saat ekspor, pilih pembuatan sidecar SRT pada pengaturan Captions dan pisahkan file per track bahasa yang diminta. Ini workflow Premiere atau alat caption yang disetujui, bukan eksportir caption native AE.
3. Buka file final dan SRT sebagai pasangan di player/uji penerima yang mendukung format itu. Periksa seluruh cue untuk video pendek. Jika panjang, cek semua titik perubahan dan cue yang terdeteksi bermasalah, plus awal, tengah dan akhir; tulis cakupan uji, jangan klaim penayangan yang tidak dilakukan. Pastikan cue bisa dimatikan tanpa menyembunyikan gambar yang memang dibakar ke video.

## Lulus / perbaiki dan uji ulang
Tidak ada cue dengan waktu terbalik, di luar materi, atau tumpang tindih tak disengaja; tidak ada dialog/bunyi bermakna yang hilang pada bagian ditinjau. Gunakan batas kontrak penerima jika ada. Jika tidak ada, gejala untuk ditinjau, bukan standar kelulusan, adalah lebih dari dua baris atau lebih dari 20 karakter per detik. Offset tetap: cek awal ekspor; drift: cek revisi edit dan basis waktu sebelum menyelaraskan ulang. Ulangi gate format dan cek awal–tengah–akhir setelah perbaikan.

**Latihan:** Dua orang bicara dalam clip sintetis 12 detik dengan satu bel di luar layar. Siapkan SRT dengan tiga cue uji; buktikan bel dan speaker terbaca serta cue pertama jatuh di posisi yang benar meski comp mulai pada jam 01.

**Rujukan:** [Adobe Premiere: export caption tracks](https://helpx.adobe.com/premiere/desktop/render-and-export/export-files/export-caption-tracks.html), [Adobe Premiere: pengaturan ekspor](https://helpx.adobe.com/premiere/desktop/render-and-export/export-files/overview-of-export-settings.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
