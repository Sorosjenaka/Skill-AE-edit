---
name: 78-halation-tepi-highlight
description: Simulasikan pijar merah tipis yang melekat pada batas sumber cahaya kuat di footage; jangan gunakan untuk bloom, grain, atau warna seluruh gambar.
---

# 78 · Tepian cahaya ala stok film

**Pakai ketika:** lampu praktis atau jendela terang terasa terlalu digital, tetapi aktor dan seluruh frame tidak boleh jadi merah. Ini pendekatan artistik, bukan simulasi fisik stok tertentu. Jangan otomatis menambahkan efek ke semua shot.

**Siapkan:** plate dengan detail tepi lampu dan permukaan kontrol gelap/abu-abu, minimal tiga frame acuan (redup, sedang, terang), comp tes duplikat dengan ukuran, fps, durasi dan pengaturan warna sumber. Kerja sebelum grain/titles; jangan mengganti working space proyek untuk satu efek.

## Kerjakan di AE
1. Di comp `H_SOURCE`, ubah salinan plate jadi monokrom (Tint hitam/putih). Dengan **Levels**, geser Input Black dan Input White sehingga praktikal yang dituju terang, dinding dan pipi tetap hitam. Sisakan rentang transisi; hard threshold membuat pinggir berkelip saat lampu bergerak. Masker longgar opsional hanya untuk melindungi permukaan lain.
2. Buat `H_RING` dari dua instance H_SOURCE yang hitam-putih dengan latar hitam **opaque**, berukuran dan sejajar persis: bawah diberi **Gaussian Blur** (misal mulai 8 px di 1080p), atas tetap tajam tanpa blur. Atas memakai blending **Subtract**; hasil positif yang diinginkan ialah tepi luar terang dengan inti dan bidang jauh hitam. Jika justru inti yang putih, periksa urutan layer dan matte.
3. Tint H_RING: Map Black ke hitam, Map White ke merah-oranye yang tidak terlalu jenuh. Letakkan di atas plate dalam mode **Screen**; naikkan Opacity dari nol sambil melihat tepi lampu pada pembesaran 100%. Jangan lupa mematikan audio pada duplikat plate. Bila sumber sudah memiliki halation, kurangi atau lewati efek supaya tidak dobel.
4. Bandingkan versi hidup/mati pada jarak pandang normal, lalu lihat ring saja pada 100%. Untuk 4K, sesuaikan radius menurut lebar objek di frame, bukan menyalin angka 1080p.

**Latihan:** bangun comp SDR 1080p berisi petak putih di atas abu tua, petak abu tengah jauh dari sumber, dan bidang warna kulit buatan. Gerakkan petak putih perlahan selama satu detik. Buat A tanpa efek dan B dengan ring.

**Lulus untuk fixture itu:** pada frame awal/tengah/akhir, tepat di *luar* tepi putih selisih kanal R meningkat lebih besar daripada kanal B; pusat petak putih tidak berwarna merah; contoh abu di jarak >4 radius berubah maksimal 2/255 per kanal. Periksa minimal 8 frame berurutan di sekitar gerakan: ring mengikuti tepi, tidak berkedip on/off. Angka ini target latihan SDR, bukan standar mastering.

**Gagal → perbaiki:** seluruh bidang memerah → periksa warna hitam pada H_RING dan urutan Subtract. Tepi bergerigi → lunakkan rentang Levels sebelum membesarkan blur. Terlihat seperti neon → turunkan Opacity atau radius; bila tidak memperkuat adegan, matikan.

**Batas:** bukan grain atau master look (08), glow logo (19/21), flare atau pancaran lampu (26), aberasi kromatik (28), atau relight akting. Serahkan ke finishing sebagai pass opsional, termasuk frame A/B dan radius pada raster asli.

**Asal & bukti:** artikel pembuat [Dehancer: mekanisme dan karakter halation](https://blog.dehancer.com/articles/halation/), [Adobe: blending modes](https://helpx.adobe.com/mena_en/after-effects/desktop/work-with-layers/work-with-layer-blending-modes/blending-modes-layer-styles.html) dan [Adobe: Levels](https://helpx.adobe.com/mena_en/after-effects/desktop/adjust-colors/work-with-color-correction-effects/color-correction-effects.html) dibaca sebagai dokumentasi. Resep native AE dan ambang latihan adalah rancangan asli; belum dijalankan di AE.

**Bukti tambahan:** [demo resmi Dehancer (21,920 detik)](https://vimeo.com/976582481) diputar penuh 1×, tanpa seek. Di 00:05 pinggir panel lampu terang dan kap lampu tampak merah; pada 00:08 close-up gitaris menunjukkan Amplify, lalu pada 00:11–00:14 Local Diffusion memperlebar sebaran. Itu demo hasil plugin, **bukan** tutorial menu native AE atau bukti resep mereplikasi model film. Dry-run satu dimensi (step hitam/putih, Gaussian sigma=4 px, hitung max(blur−asli,0)): pinggir luar paling dekat ≈0,45; tengah petak dan jarak 30 px = 0 pada presisi pengukuran. Hal ini memeriksa arah operasi ring, bukan render AE.
