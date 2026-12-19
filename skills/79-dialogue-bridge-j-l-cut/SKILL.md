---
name: 79-dialogue-bridge-j-l-cut
description: Geser batas dengar terhadap batas gambar untuk memperkenalkan ruang atau mempertahankan reaksi antarshot, tanpa menggeser sinkron bibir.
---

# 79 · Suara mendahului atau menyusul potongan gambar

**Pilih motif dahulu.** Jika penonton perlu mendengar ruang/ucapan berikut sebelum melihatnya, buat **J-cut** (audio B masuk lebih dulu). Jika wajah penerima penting saat suara A berakhir, buat **L-cut** (audio A tetap terdengar di gambar B). Jika benturan hard cut justru maksud sutradara, pertahankan.

**Bahan:** dua shot dan track sinkron yang sah, pegangan sebelum/sesudah batas editorial, transcript singkat bila berdialog, potongan gambar yang disetujui. Jangan menciptakan kata yang tidak ada di sumber. Catat fps asli serta timecode pada titik potong gambar `C`.

## Kerjakan di comp tes AE
1. Susun gambar `V_A/V_B` pada batas C. Duplikat masing-masing pada koordinat waktu yang sama sebagai `A_A/A_B`: matikan speaker pada V, matikan eyeball pada A. Pastikan tiap mikrofon hanya berbunyi satu kali; duplikat aktif merusak level atau menimbulkan phasing.
2. Tekan **LL** pada lapisan audio untuk melihat waveform. Pilih bunyi/napas/kata yang ingin dipertahankan, bukan sekadar puncak paling keras. Atur In atau Out point di handle sumber **tanpa menggeser posisi layer atau mengubah kecepatannya**. Pada J, buka awal A_B ke kiri C; pada L, buka akhir A_A ke kanan C. Pertahankan gerakan bibir sinkron jika B atau A kembali terlihat.
3. Untuk suara yang tumpang tindih, prioritaskan kalimat yang harus dipahami. Pangkas overlap ke jeda, atau pendekkan tail. Jika muncul klik, pilih titik senyap alami atau fade pendek memakai **Audio Levels**. Jangan menambahkan whoosh atau musik sekadar untuk menyembunyikan kesalahan.
4. Putar tiga cara: gambar tanpa suara, suara saja, lalu gabungan. Pada adegan dialog, cek kata pertama/terakhir, ruang yang terasa berpindah dan reaksi yang perlu ditahan. Jika tak bisa mendengar, laporkan timing visual saja; jangan memberi nilai lulus pada kualitas audio.
5. Handoff ke editor/mixer: ID sumber, C, batas audio bertanda ±frame, fps, alasan pilihan, versi hard-cut pembanding. Timeline panjang lebih nyaman dipotong di NLE; AE cukup untuk adegan pendek atau transisi VFX.

**Latihan dua versi:** pada comp latihan **30 fps** sepanjang 4 detik (120 frame; `24 fps` hanya bila master film secara eksplisit mengunci `24 fps`), tentukan C=frame 60. A: seorang menunggu; B: pintu terbuka. Buat J dengan derit B masuk frame 54 (lead 6 frame); buat L terpisah dengan kalimat A tetap berjalan sampai batas frame 68 (tail 8 frame). Gunakan suara berizin milik sendiri; jika tak ada suara atau handle itu, ubah latihan, jangan meregangkan kata.

**Lulus:** frame gambar pertama B tetap 60 di kedua versi; batas audio latihan berbeda tepat −6f dan +8f dengan konvensi akhir eksklusif; tidak ada frame kosong, bunyi ganda, klik baru, atau kata terpotong dibanding sumber. Saat bibir dan suara dari take yang sama terlihat kembali, selisih sinkron tidak berubah dari sumber. Kriteria dengar wajib diuji dari preview ber-audio; kirim catatan jika belum bisa dilakukan.

**Batas:** bukan desain/penumpukan SFX pada hit (09/29), miks/master level, subtitle, atau ekspor stem (69). Bukan memajukan suara relatif terhadap take; yang berubah hanya **batas klip**.

**Asal & bukti:** prinsip [Adobe: J/L cuts](https://helpx.adobe.com/premiere/desktop/edit-projects/trim-clips/perform-j-cuts-and-l-cuts.html), [properti audio AE](https://helpx.adobe.com/after-effects/desktop/work-with-layers/layer-properties/layer-properties.html) dan [shortcut AE](https://helpx.adobe.com/after-effects/desktop/get-started/keyboard-shortcuts/keyboard-shortcuts-reference.html), dokumentasi tertulis. Adaptasi layer AE, latihan dan QA asli, belum dijalankan di AE.

**Bukti visual:** dua *contoh hasil* di [Adobe: J cut pottery dan L cut pantai](https://www.adobe.com/id_id/creativecloud/video/discover/j-cut-and-l-cut.html) diputar pada 1× dari awal sampai akhir tanpa seek. J: 0–14,489 detik; tangan di atas roda (00:04–00:07) berganti ke framing rapat (00:10–00:13). L: 0–17,090 detik; matahari di balik tebing (00:00–00:03), lalu sosok di garis pantai (00:10). Itu demo visual, bukan tutorial AE. Laman mengidentifikasi tipe edit; frame suara persis dan kualitas crossfade **tidak** bisa diverifikasi dari pemeriksaan visual ini. Uji dengar mandiri tetap wajib.
