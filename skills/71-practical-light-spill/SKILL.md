---
name: 71-practical-light-spill
description: Cocokkan perubahan cahaya lampu properti dengan respons pipi, tangan, atau dinding dalam satu shot live action. Untuk nyala yang punya sumber jelas, bukan flare atau lampu panggung 3D.
---

# Lampu di gambar harus menerangi sesuatu

**Pakai saat** tombol lampu dinyalakan, layar menyala, atau lampu meja berubah kekuatan dan adegan terasa seperti hanya menambah glow di bohlam. **Masukan:** plate yang berhak dipakai, frame awal serta akhir perubahan sumber, dua permukaan penerima, satu area yang seharusnya tetap gelap, dan acuan warna sumber. **Keluaran:** comp shot versi baru dengan cahaya sumber dan respons benda yang dapat disetel terpisah. Jangan menyalakan sumber kedua tanpa alasan cerita.

1. Pada frame sebelum dan sesudah kejadian, catat posisi sumber, sisi permukaan yang menghadapnya dan penghalang. Jika sumber dan spill sudah terekam, bandingkan keduanya dulu: tambah hanya selisih yang memang kurang. Jangan mendobel pencahayaan.
2. Biarkan plate utuh di bawah. Buat adjustment layer terpisah untuk dinding dan pipi. Pada masing-masing, buat mask Add dengan feather; cocokkan lebar penumbra ke bayangan asli, bukan ukuran tetap. Mask dinding berhenti di tepi objek; mask pipi mengikuti kepala, bukan bingkai. Saat profil berputar, bentuk ulang Mask Path pada pose ekstrem terlebih dulu.
3. Coba Curves atau Exposure untuk meningkatkan midtone secara lokal; jika lampunya hangat, geser kanal perlahan sambil memeriksa tekstur dan kanal yang terpotong. Jauhkan mask dari sisi belakang wajah. Jika saturation jadi palsu, kurangi koreksi warna terpisah dari intensitas. Glow pada sumber hanyalah hasil sampingan; efek itu tidak menggantikan spill pada penerima.
4. Buat keyframe opacity masing-masing adjustment layer: nol sebelum sumber menyala, naik pada frame sumber yang sama, lalu ikuti perubahan yang memang terlihat. Pantulan pada dua permukaan tidak memiliki jeda beberapa frame karena jarak dalam ruangan; perbedaan utama ialah intensitas, bentuk dan arah. Untuk sumber dengan fade elektronik, ukur envelope sumber dan tiru responsnya, jangan tambahkan flicker acak.
5. Solo setiap perubahan. Lihat cut sebelum/sesudah pada ukuran penayangan, lalu periksa frame puncak pada 100%. Jika wajah melayang akibat mask tertinggal, perbaiki mask/track pada frame gagal, jangan menutupi masalah dengan feather yang lebih lebar.

**Drill asli:** gunakan shot pendek yang boleh dipakai, lampu di kiri dan dinding di belakang subjek. Buat satu nyala pelan, bukan kedipan cepat. Tandai 3 area di frame yang sama: pipi dekat lampu, dinding dalam jangkauan, dan sisi terlindung. Simpan still OFF/ON serta perubahan RGB dari Info panel di area itu (hindari sampling tepi berisik; pakai area tekstur dalam yang sama). Nyatakan sumber dan transform tampilan yang dipakai.

**Lulus latihan bila:** awal respons pipi/dinding berada dalam satu frame dari perubahan lampu; kedua penerima berubah; saat comp dibandingkan dengan versi tanpa efek, area terlindung tetap sama sampai galat pembulatan satu tingkat pada pembacaan 8-bit; detail pipi masih terbaca pada puncak. Periksa tiap frame di sekitar trigger, lalu awal/tengah/akhir gerak kepala. Nilai ini pagar latihan, bukan aturan untuk semua shot. Jika highlight sumber sudah putih tanpa detail, pakai frame lain sebagai referensi warna dan laporkan keterbatasan; jangan tebak Kelvin.

**Batas:** 26 mengatur flare/god rays, 32 mengatur framing/rim talking-head; skill ini menyinkronkan penerima fisik dan sumber pada plate. Tracking generik dilakukan terpisah bila diperlukan. Tidak mengubah fps, exposure kamera global, atau proyek induk.

**Dasar bukti:** [Adobe: adjustment layers](https://helpx.adobe.com/after-effects/desktop/work-with-layers/create-layers/creating-layers.html), [Adobe: Curves dan Exposure](https://helpx.adobe.com/after-effects/desktop/adjust-colors/work-with-color-correction-effects/color-correction-effects.html), serta [pelajaran effect mask Brian Maffitt](https://www.adobe.com/learn/after-effects/web/apply-effects-masks). Dokumentasi dan transkrip dirujuk; tidak ada klaim memutar seluruh video relighting ini. Resep adegan dan tes di atas merupakan adaptasi asli, belum dijalankan di AE.

Referensi motivasi lampu di lokasi: [Aputure — Shooting with Practicals](https://www.youtube.com/watch?v=FYJeBMwOtz0). Deskripsi kreator diperiksa: lampu di frame memberi alasan arah cahaya yang jatuh pada subjek. Ini bukan bukti menonton videonya atau resep AE dari Aputure.
