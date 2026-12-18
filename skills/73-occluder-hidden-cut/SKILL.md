---
name: 73-occluder-hidden-cut
description: "Menyatukan dua shot melalui objek foreground yang melintas; keluaran berupa potongan kontinuitas, bukan preset wipe atau mask roto umum."
---

# Potongan tersembunyi di balik foreground
**Pakai saat**: pada akhir shot A ada tiang, kusen, atau bahu lewat dekat kamera; shot B dapat meneruskan dorongan gerak. Jangan pakai kalau transisi menutupi informasi cerita yang justru perlu dibaca.

**Masukan & keluaran.** Dua take dengan handle, fps dan framing master; foreground serta arahnya jelas. Hasil: comp overlap dan tiga marker (mulai tertutup, titik pergantian, selesai tersapu). Jaga durasi, fps dan sumber asli.

## Prosedur
1. Di comp uji, taruh A di atas B. Cari titik visual pada kedua klip yang membantu mata meneruskan gerak. Tandai arah, kecepatan tepian dan tingkat gelap/terangnya: “ke kanan” belum berarti kecepatannya sama.
2. Jika foreground benar-benar menutup layar dan warna/teksturnya menyambung di B, coba hard cut di bawah tutupan penuh dahulu. Tidak perlu mask kalau cut sudah tak terlihat. Bila foreground sempit, perlakukan sebagai sapuan tepi: di area yang telah dilewati tepian tampilkan B, di area yang belum dilewati tetap A.
3. Pada A, gambar mask tertutup mengikuti **tepi belakang** foreground, lalu tarik sisi lainnya keluar dari bingkai di sisi area A yang masih harus terlihat. Aktifkan stopwatch **Mask Path** sebelum berpindah frame. Pertahankan jumlah dan urutan titik; kunci posisi ekstrem baru tambah koreksi di tengah. Mask bukan outline objek terpisah yang hanya memperlihatkan foreground.
4. Bandingkan profil tepian pada plate dan matte di Full Resolution. Ukur lebar blur yang sudah terekam sebelum memberi feather: masker terlalu keras memotong smear; feather berlebihan membuat dua latar tembus. Pada frame keluar A, periksa semua sudut agar tidak ada satu piksel strip tertinggal.
5. Jika latar B terasa meloncat setelah mask benar, ubah in-point B dan arah/ukuran gambar, jangan tambah blur dulu. Jaga audio cut di track terpisah supaya ambience tidak putus karena mask. Inspeksi maju, mundur, lalu preview pada fps asli.

## Latihan dan kriteria lulus (target latihan, bukan aturan universal)
Bangun dua shot berbeda dari shape/teks buatan sendiri: koridor biru dan ruang amber. Buat tiang pada A bergerak melintasi frame selama 12 frame dengan lebar kira-kira sepertiga layar. Lakukan cut tanpa memakai preset. Pada frame 1, 6, 12: cek B hanya di belakang tepian yang sudah berlalu; tepi matte meleset maksimal 2 px pada master 1080p; tidak ada frame kosong atau pita tersisa. Untuk versi kedua balik gerakan pada B; jelaskan kenapa cut terasa tersendat walaupun mask masih lulus. Bila sumber tidak punya handle atau arah yang cocok, jadikan cut terlihat secara sengaja.

**Batas.** Fokus pergantian take, bukan pembuatan track (#55–57), matte rambut (#58) atau audit matte/finish (#42). Gunakan matte hasil departemen tersebut jika sudah ada.

**Sumber.** [Adobe: animasi mask](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/animate-shape-paths-and-masks/animating-shape-paths-masks.html); [Adobe: Custom transitions with masks](https://www.adobe.com/learn/after-effects/web/create-custom-transitions). Sumber Adobe mendemonstrasikan teknik mask pada solid warna; implementasi kusen, kontinuitas dan tes latihan adalah adaptasi asli, bukan demonstrasi yang ditampilkan Adobe. Belum dijalankan di AE.

**Batas terhadap paket inti.** Router 00–39: #12/#13 menangani whip atau wipe grafis; modul ini memerlukan occluder yang sudah terekam dan kontinuitas antar-take.

**Jejak playback: satu pelajaran, bukan seluruh seri.** [Player Adobe: Custom transitions with masks](https://video.tv.adobe.com/v/20100/) diputar dari 00:00 hingga 04:56 pada 1×; rentang player utuh tanpa seek. Yang diperiksa berupa frame visual berkala dan takarir, bukan klaim menyimak semua audio. 00:55: solid ungu dipilih dan Rectangle tool disiapkan. 01:45: rectangle di luar batas kanan, stopwatch Mask Path aktif. 03:16: bounding box melampaui tepi kiri/kanan dan frame terisi ungu. 03:54: tiga keyframe pada solid ungu disalin; 04:24: panel Info memperlihatkan tiga keyframe ditempel pada solid cyan, timeline bergeser relatif ke solid ungu. Latihan film ini mengambil prinsip penempatan mask dan uji cakupan; bukan menyalin adegan tutorial.
