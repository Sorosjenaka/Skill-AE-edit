---
name: 46-small-screen-title-optical-qa
description: Stress test lower-thirds, name plates and callouts in encoded video on small screens. Use for optical readability, overlay collision and hold-time review, not matte or grain troubleshooting.
---

# 46 · QA optik: teks kecil, lower-third, dan callout

**Output:** status `Lulus / Perlu revisi` per title, dengan frame tersulit dan perbaikan konkret. Periksa **preview ter-encode pada ukuran tampil**, bukan hanya viewer AE pada zoom 100%.

1. **Uji ukuran tampil.** Lihat versi tujuan di HP bila tersedia, atau perkecil tampilan ke sekitar 360 px lebar sebagai simulasi. Ini bukan target ekspor. Jangan crop saat mengecilkan. Uji read-through pada kecepatan normal dan tanpa audio; pilih satu frame paling sulit dan tandai penyebabnya.
2. **Uji isi ekstrem.** Render nama terpanjang dan label terpendek. Buka juga versi dua baris, angka, descender (`g/j/p/y`), diakritik dan huruf mirip (`I/l/1`, `O/0`). Cari glyph yang terpotong, baris yang hampir bersentuhan, tepi stroke yang lebur, atau garis penunjuk yang ambigu. Jangan mengecilkan semua nama demi satu kasus. Bila perlu pendekkan copy atau ubah pembagian baris.
3. **Uji latar yang berubah.** Periksa frame ketika tulisan mulai terbaca, latar paling ramai, dan akhir hold. Bandingkan bagian inti stroke huruf dengan latar paling sulit di belakang tiap kata. Jika hanya satu area yang gagal, coba geser posisi; jika sering gagal, beri bidang tenang/tint yang mengikuti teks. Utamakan ketebalan dan kontras sebelum outline atau glow.
4. **Uji overlay.** Di format tujuan, periksa posisi terhadap UI platform yang aktual: area deskripsi, tombol di sisi, dan overlay audio/akun. Sisakan jarak dari objek fokus; untuk callout, garis harus menunjuk tepat satu bagian. Jangan menjanjikan safe zone universal.
5. **Uji tempo baca.** Mulai menghitung waktu dari frame pertama yang benar-benar tajam, bukan awal animasi. Jika label belum terbaca sekali saat playback, perpanjang hold, kurangi kata, atau sederhanakan transisi. Jangan menambah aksen visual pada saat yang sama dengan teks kecil penting.

**Saran pengukuran, bukan sertifikasi AE/platform:** untuk label kecil, 4,5:1 (rasio luminans W3C) berguna sebagai target konservatif ketika warna teks/latar bisa diukur; WEB WCAG ini bukan klaim kepatuhan video. Pada tekstur/gradien, sampling bagian paling menyulitkan dan lihat hasil aktual. Bahkan angka yang baik tidak memperbaiki font terlalu tipis, kompresi, atau hold terlalu pendek.

Catat singkat: `format / frame terburuk / kata gagal / perubahan / hasil uji ulang`. Bedakan gagal terbaca dengan tidak sesuai selera.

**Gerbang lulus:** di frame pertama yang dijadwalkan terbaca, frame dengan latar terberat, dan akhir hold, tidak ada bagian huruf hilang atau saling tabrak; satu kali preview mute pada ukuran kecil cukup untuk membaca label. Jika kurang jelas, perbaiki satu variabel dulu (warna/latar, ukuran/bobot, atau waktu hold), lalu uji ulang pada frame dan ukuran yang sama. Untuk contoh latihan 90 frame, ambil f14, f24 dan f89; tandai f24–89 sebagai hold yang stabil.

Sumber: [W3C: Understanding Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [USWDS: legibility, hierarchy, and spacing](https://designsystem.digital.gov/components/typography/).
