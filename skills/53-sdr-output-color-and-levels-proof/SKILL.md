---
name: 53-sdr-output-color-and-levels-proof
description: Verify output color conversion, tags and full/limited signal mapping against approved SDR delivery spec in AE. Use a controlled re-import proof; not an export codec recipe or creative grade.
---

# 53 · Pembuktian profil dan level keluaran SDR

## Kapan dipakai dan keluaran

Gunakan ketika SDR keluar washed-out/crushed atau publisher meminta ruang warna/range tertentu. Hasilnya: spesifikasi target, pemetaan sekali, tag output yang teramati atau tidak terverifikasi, dan pembandingan encoded. Jangan mengambil alih ingest (51), creative grade (08), atau pemeriksaan codec/durasi paket.

Gunakan aset yang disetujui pengguna. Kerjakan diagnosis pada salinan/comp latihan, bukan master. Untuk latihan dan proyek dengan target ini, pertahankan **30 fps dan 16 bpc**; jangan ubah setting proyek produksi untuk menjalankan uji.

## Langkah AE

1. Konfirmasi profil target, kode range full/limited yang diminta jika ada, dan pemutar/saluran tujuan. Bila sumber HDR, jangan memperlakukan konversi gamut/profile saja sebagai tone map; minta versi SDR yang disetujui atau alur tone mapping yang memang ditentukan. Jangan menebak standar siaran universal.
2. Catat working space dan output profile yang tersedia/ditetapkan di jalur output yang digunakan; bila tersedia, gunakan View > Simulate Output untuk perbandingan, bukan sebagai bukti file sudah berubah. Cegah double conversion di dua aplikasi. Level nominal Y′ 16–235 (8 bit) / 64–940 (10 bit) berlaku untuk pemetaan video limited yang relevan, bukan instruksi clamp semua RGB comp ke angka itu.
3. Ekspor klip bukti kecil dari copy dengan strip patch hitam/nyaris-hitam/abu/nyaris-putih/putih dan satu hero shot. Re-import hasil dengan interpretasi yang benar. Cek waveform/luma dan playback color-managed; cek label/metadata dengan viewer yang memang menampilkannya. Jika tag tak dapat diperiksa, tandai “tag belum terverifikasi” meski preview cocok.

## Gerbang QA dan cara memperbaiki

Lulus jika patch berurutan dan terpisah, tidak ada crushing/lift baru, profil/range cocok dengan pesanan, dan tag dicatat secara jujur. Jika gagal, cek apakah rangkaian encoder berarti interpretasi dan konversi dilakukan dua kali. Perbaiki pipeline output sebelum mengganti grade master.

## Latihan asli

Buat clip proof 2 detik dengan enam swatch dari gelap ke terang dan satu aksen brand dari palet yang disetujui. Uji round-trip output SDR dan catat perbedaan patch di highlight serta shadow.

## Sumber primer

- [Adobe: output profile, simulation, broadcast-safe colors](https://helpx.adobe.com/after-effects/desktop/adjust-colors/color-management/color-management.html)
- [Adobe: color depth, HDR dan waveform/lingkup warna](https://helpx.adobe.com/after-effects/desktop/adjust-colors/color-basics/color-basics.html)
