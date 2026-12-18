---
name: 42-matte-and-finish-proof
description: "Diagnosis kotak latar, halo transparansi, lubang visor atau logo, dan grain yang pecah setelah kompresi; pakai sebelum menyetujui composite atau preview."
---

# Buktikan cutout bersih sebelum menambah tekstur

**Keluaran:** daftar per aset: `gejala | latar uji | frame | perubahan pada salinan | hasil`. Pertahankan frame rate dan bit depth yang disetujui; contoh latihan memakai 30 fps dan 16 bpc. Bit depth tidak dapat menciptakan alpha yang tidak ada.

1. **Tiga latar, satu potongan.** Di comp uji, tempatkan cutout yang sama di atas hitam, putih, lalu warna latar final. Cek kanal alpha: hitam transparan, putih opak, abu-abu transisi. Kotak abu-abu opak sampai tepi gambar berarti plate ikut di dalam gambar, bukan sekadar halo tepi. Cari cutout resmi ber-alpha lebih dahulu. Bila tidak ada, usulkan masking pada salinan atau framing yang jujur. Jangan menghapus seluruh warna abu-abu; visor dan bayangan dapat ikut hilang.
2. **Bedakan fringe dari blur desain.** Jika garis gelap/terang muncul hanya pada latar kontras, cek apakah interpretasi alpha sumber cocok (straight atau premultiplied dan warna matte sumber bila diketahui). Uji pada *impor uji terpisah*, bukan mengubah interpretasi footage yang dipakai shot lain. Jangan langsung mengikis tepi rambut atau kain agar fringe lenyap.
3. **Pisahkan tanda dari teksturnya.** Buat A tanpa grain dan B dengan grain halus pada bagian latar yang memang memerlukannya; huruf kecil, logo, dan detail mata boleh tetap bersih. Jangan menambahkan goresan, flicker, atau grain global hanya karena ada di tutorial.
4. **Lihat hasil yang akan dilihat penonton.** Bandingkan comp 100% dan salinan encode target, dengan warna latar final, ukuran tampil sama, pada kecepatan normal. Nilai tepi saat gerak, blok pada bidang warna, dan apakah noise menarik perhatian ketika logo seharusnya diam. Untuk MP4 opak, kompositkan pada latar yang dituju, jangan menilai alpha dari MP4.

**Latihan | cari sebab kotak abu-abu.** Periksa satu cutout maskot latihan dan satu copy tempat alpha sengaja belum dipakai, masing-masing di tiga latar. Tandai mana yang tetap berbentuk persegi. Bandingkan sambungan gelap aksesori dengan latar terang, bukan hanya tepi luar. Uji A/B grain pada 10 frame akhir saat mark diam.

**QA.** Lulus jika tidak ada sudut plate, mata/visor tidak berlubang, bidang logo tidak berdenyut, dan teks tetap terbaca setelah diperkecil. Tinjau satu frame sebelum/sesudah pergantian matte: satu frame gelap total sering luput di contact sheet. Jika hanya proyek terlihat bersih tetapi salinan encode belum ditonton, tandai **preview belum diverifikasi**.
