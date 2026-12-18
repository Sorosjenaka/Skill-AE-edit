---
name: 75-lens-response-for-inserts
description: "Mencocokkan geometri lensa dan ketajaman insert CG pada plate yang sudah dilayout; bukan membuat track kamera atau menambah efek lensa dekoratif."
---

# Insert CG mengikuti lensa dan fokus plate
**Pakai saat**: posisi di tengah benar, tetapi garis insert lepas di pinggir atau tampil terlalu tajam pada garis fokus yang sudah berubah. Handoff masuk: penempatan/track sudah lolos. Pisahkan dua diagnosis, **bentuk garis** versus **lebar tepian**.

**Masukan/keluaran.** Plate, insert dengan alpha, garis yang mestinya lurus, detail tajam pada kedalaman serupa; bila ada gunakan lens grid/catatan fokus. Hasil precomp khusus insert, patch pembanding dan catatan nilai; jangan bake perubahan pada plate asli.

## Prosedur
1. Ambil tiga frame (awal/tengah/akhir). Pilih garis dekat pusat dan pinggir. Bandingkan sudut perspektif dahulu: garis lurus yang konvergen bukan distorsi radial. Bila semua elemen geser searah/sama besar saat bergerak, kembalikan ke tracking/layout (#55/#62).
2. Precomp insert pada dimensi/pixel aspect yang sama dengan plate, dengan posisi terhadap pusat gambar terjaga. Pada **duplikat referensi** plate, tambahkan Optics Compensation, sesuaikan FOV dan arah distorsi hingga garis referensi mendekati lurus; simpan setelan dan pusatnya. Terapkan pasangan dengan arah terbalik ke insert berkoordinat sama lalu sembunyikan duplikat referensi. Jangan mendistorsi plate produksi untuk kedua kalinya. Matikan Optimal Pixels bila perlu pasangan bolak-balik yang bisa diuji. Periksa batas comp; render overscan yang benar bila sudut terpotong, jangan stretch seluruh gambar sebagai tambalan.
3. Untuk fokus, cari bekas edge putih-gelap yang berorientasi mirip pada kedalaman insert. Ambil perkiraan jarak transisi dari terang ke gelap. Tambahkan Camera Lens Blur ke insert seperlunya, lalu cocokkan lebar tepian dan bentuk highlight. Jangan membandingkan detail belakang yang sengaja di luar fokus. Untuk rack focus, ukur frame sebelum, titik tengah dan sesudah lalu animasikan radius; pakai blur map hanya jika ada variasi kedalaman yang memang diketahui. Jika blur searah pada gerak saja, diagnosis motion blur, bukan depth of field.
4. Tonton pada resolusi penuh. Jika ada halo hitam di tepi alpha, periksa interpretasi straight/premult lebih dulu (#49); jangan hilangkan halo dengan menambah radius. Bandingkan A/B geometri saja, fokus saja, lalu gabungan. Gabungkan grain setelah fokus hanya jika perlu sesuai plate.

## Latihan dan kriteria lulus
Buat fixture sintetis 1080p dengan grid garis lurus dan dua label di dekat pusat dan sudut. Buat salinan “plate contoh” dengan distorsi radial kecil yang diketahui dan fokus berubah dari tajam ke lembut; simpan kontrol referensi terpisah. Tambah label CG baru dengan posisi ideal diketahui. Ukur residual di tiga penanda: target ≤2 px di pusat dan sudut pada fixture, tanpa sudut transparan pada insert. Di tiga frame ukur profil dari sekitar 10% ke 90% kontras: lebar tepian CG vs acuan berselisih ≤1 px untuk fixture sederhana; jangan pakai angka ini sebagai standar footage bising. Bila tak ada grid, garis pembanding atau referensi fokus, sediakan versi tanpa perubahan sebagai pembanding dan nyatakan keterbatasan.

**Batas.** Tidak menyelesaikan kamera baru (#62), tidak memperbaiki rolling shutter (#61), tidak menambah flare/aberration untuk gaya.
**Sumber/bukti.** [Adobe: Optics Compensation](https://helpx.adobe.com/after-effects/desktop/apply-effects-and-animation-presets/list-of-effects/distort-effects.html), [Adobe: Camera Lens Blur](https://helpx.adobe.com/after-effects/desktop/apply-effects-and-animation-presets/list-of-effects/blur-sharpen-effects.html). Mekanisme dibaca dari dokumentasi; desain fixture dan toleransi adalah usulan. Belum diputar tutorial khusus lensa atau diuji di AE.

**Batas terhadap paket inti.** Router 00–39: #11/#28 memberi rack focus/edge warp sebagai gaya; modul ini mengukur lens mismatch pada plate dan menjaga plate tidak berubah.
