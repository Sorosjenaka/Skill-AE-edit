---
name: 74-window-reflection-composite
description: "Menggabungkan pantulan lingkungan pada kaca jendela dengan batas panel, intensitas, occlusion, dan pantulan ganda hanya jika ada bukti optik."
---

# Pantulan yang terasa menempel pada kaca
**Pakai saat**: adegan melalui kaca terlihat seperti overlay transparan datar; penonton harus sekaligus membaca subjek di balik kaca dan lingkungan yang terpantul. Bukan mengganti gambar monitor (#70).

**Masukan.** Plate, pantulan yang boleh dipakai, penanda bidang kaca dan minimal satu cue nyata (lampu pantul, bingkai, arah pandang, atau contoh jendela sejenis). Hasil berupa precomp reflection terpisah dan matte kaca; jangan mengubah plate asli.

## Prosedur
1. Tentukan sisi kamera. Benda **di depan** kaca (sisi kamera) dapat menutup pantulan; orang **di belakang** kaca tidak otomatis menghapus pantulan. Pisahkan masker kisi/kusen dan occluder dekat kamera. Pertahankan gerak pantulan relatif terhadap tepi kaca sesuai perspektif: window matte mengikuti kaca, isi refleksi tidak selalu menempel ke frame.
2. Tempatkan pantulan dengan orientasi yang cocok dengan geometri pengambilan. Jangan membalik semua gambar secara otomatis: cek satu tanda asimetris (tulisan/lampu). Dengan plate beralas hitam uji Screen untuk menjaga sisi gelap; pada pantulan full-frame yang sudah terang, gunakan Normal dengan matte/level terkontrol agar latar tidak tersapu putih. Hindari Add bila highlight cepat klip.
3. Gunakan track matte alpha untuk membatasi pantulan ke kaca. Letakkan holdout foreground di atasnya atau kurangi dari matte. Jaga bedding gelap dan detail wajah di balik kaca; lihat daerah ombak highlight dan daerah gelap secara terpisah.
4. Jika bukti menunjukkan highlight kembar (kaca dua permukaan), duplikat refleksi menjadi ghost **lebih redup**, geser sepanjang arah pemisahan pada referensi; jika tidak ada bukti, matikan salinan. Offset tidak identik di semua sudut; hindari membuat seluruh panorama tampak salah registrasi. Cocokkan ketajaman pantulan dari referensi, bukan ketajaman kusen.
5. Geser dari awal sampai akhir dan cek pantulan saat wajah, tangan foreground, dan kusen melintas. Jika pantulan “berlayar” padahal kamera diam, lepaskan animasi yang tak berdasar; jika kamera bergerak dan refleksi terlihat tercetak di kaca, pisahkan gerak isi dari matte. Jangan memecahkan masalah ini dengan opacity serendah mungkin.

## Latihan dan kriteria lulus
Buat comp 1080p, satu kusen tegak, satu tangan di depan (silhouette shape), satu bentuk wajah di belakang, dan pantulan lampu garis. Di tiga frame pilih probe pada (a) kusen atau tangan depan, (b) kaca, (c) wajah belakang. Toggle grup refleksi: a tak berubah (≤1 tingkat kode 8-bit untuk fixture), b berubah, c tetap punya detail dan boleh tertimpa pantulan. Lakukan A/B ghost off/on: ghost harus lebih redup, tidak melewati kusen, dan bisa dimatikan tanpa menghilangkan pantulan utama. Jika bukti untuk ghost tidak ada, output akhir single reflection.

**Batas.** Tracking planar dan roto diserahkan ke #57–58; ini memutuskan kedalaman, energi terang dan double image, bukan perbaikan track atau relight pemeran.
**Sumber/bukti.** [Adobe: blending modes](https://helpx.adobe.com/after-effects/desktop/work-with-layers/work-with-layer-blending-modes/blending-modes-layer-styles.html); [Adobe: animasi mask](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/animate-shape-paths-and-masks/animating-shape-paths-masks.html). Sumber dibaca untuk mekanisme AE. Komposit dan drill disusun sendiri; tidak ada klaim video pantulan ditonton atau tes AE telah lulus.

**Batas terhadap paket inti.** Router 00–39: #04/#22 membangun kaca antarmuka; modul ini memakai pantulan yang terukur pada kaca fisik dalam plate.

Untuk asal fisik pantulan kembar, lihat [Shih dkk., CVPR 2015, bagian pendahuluan](https://www.cv-foundation.org/openaccess/content_cvpr_2015/papers/Shih_Reflection_Removal_Using_2015_CVPR_paper.pdf). Kedua permukaan kaca bisa memberi salinan yang bergeser; efeknya dapat hampir tak terlihat. Ini alasan untuk mengukur referensi, bukan menambahkan ghost secara otomatis.
