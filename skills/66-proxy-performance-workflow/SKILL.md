---
name: 66-proxy-performance-workflow
description: "Gunakan ketika preview After Effects terlalu lambat dan proxy sementara perlu dibuktikan cepat, sinkron, serta tidak terbawa ke render final."
---

# 66 · Proxy untuk preview, sumber asli untuk master

**Pemicu:** Preview berat walau ruang kerja dan potongan edit sudah benar. **Hasil:** peta proxy, bukti perbandingan preview, dan checklist kembali ke sumber asli. Bukan pengumpulan dependensi (54), resep ubah renderer, atau tes hardware encode (68).

## Alur
1. Pilih segmen 5–10 detik yang mewakili beban dengan tiga titik gambar jelas. Catat range, preview resolution, fps, dan kondisi cache. Composition Profiler membantu menemukan layer mahal, tetapi waktu satu frame profil bukan ukuran keseluruhan preview. Uji pembanding dengan komposisi dan kondisi cache setara; jangan hapus cache orang lain.
2. Dari item tepat di Project panel, pilih File > Create Proxy > Movie, atau hubungkan proxy yang sudah tersedia lewat File > Set Proxy > File. Pertahankan durasi, frame cadence, rasio gambar, orientasi, dan sync referensi. Resolusi proxy boleh lebih kecil; jangan menafsirkan 29.97 sebagai 30 hanya agar file tampak cocok. Proxy tanpa alpha tidak layak menilai matte; tampilkan batas pemakaian dan periksa keputusan matte memakai sumber.
3. Dengan proxy aktif, bandingkan posisi fitur referensi di awal/tengah/akhir terhadap original. Lakukan tiga percobaan preview setara per kondisi dan catat median waktu hingga rentang siap diputar. Labeli perbandingan yang cache-nya tidak setara sebagai indikatif, bukan bukti.
4. Untuk master, nonaktifkan proxy pada item yang digunakan, termasuk sumber pada precomp relevan; periksa Render Settings > Proxy Use agar render tidak mengambil proxy. Jangan mengandalkan ikon preview saja. Render sampel dari sumber asli dan cek detail/alpha pada resolusi akhir sesuai izin.

## Lulus / perbaiki dan uji ulang
0 frame beda pada tiga anchor; waktu median proxy lebih rendah jika mengklaim manfaat; 0 proxy terpakai untuk sampel final terverifikasi. Jika framing bergeser, cek rasio piksel atau skala proxy; jika drift, cocokkan durasi/rate dari sumber. Buat ulang proxy bermasalah, lalu ulangi A/B dan gate full-res.

**Latihan:** Dari klip sintetis 30 fps berisi penghitung frame, pasangkan proxy beresolusi lebih kecil. Temukan kasus proxy geser satu frame dan tunjukkan master sampel kembali menampilkan detail yang tak ada pada proxy.

**Rujukan:** [Adobe AE: buat dan pasang proxy](https://helpx.adobe.com/after-effects/desktop/work-with-footage-items/manage-footage-items/footage-items.html), [Adobe AE: Composition Profiler](https://helpx.adobe.com/after-effects/desktop/work-with-compositions/composition-profiler/composition-profiler.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
