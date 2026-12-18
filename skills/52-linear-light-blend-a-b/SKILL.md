---
name: 52-linear-light-blend-a-b
description: Compare linear-light vs project-space blending choices for fades, light layers and translucent compositing in AE. Use controlled A/B before changing any global color setting.
---

# 52 · A/B blending linear-light

## Kapan dipakai dan keluaran

Gunakan saat dua shot memiliki input benar tetapi dissolve, Add atau tepi transparan merespons aneh. Hasilnya satu keputusan blending dengan screenshot pembanding dan daftar shot yang harus diuji regresinya. Bukan penetapan profil (51), efek glow/grade kreatif (08), atau delivery levels (53).

Gunakan aset yang disetujui pengguna. Kerjakan diagnosis pada salinan/comp latihan, bukan master. Untuk latihan dan proyek dengan target ini, pertahankan **30 fps dan 16 bpc**; jangan ubah setting proyek produksi untuk menjalankan uji.

## Langkah AE

1. Buat dua project snapshot terpisah untuk uji (opsi global, bukan switch per comp). Pakai footage, working space, display, bit depth, frame, dan pengaturan efek sama. Uji roset halus 50% opacity, dissolve antar patch, dan satu practical-light comp dengan energi rendah.
2. Pada cabang B, verifikasi pilihan yang tersedia di Project Settings > Color: Blend Colors Using 1.0 Gamma mengubah cara campuran dihitung; Linearize Working Space lebih luas dan mengubah operasi bekerja dalam ruang linear. Jangan melakukan keduanya sekaligus untuk A/B pertama, atau mengubah engine, exposure viewer, dan input bersama-sama.
3. Bandingkan titik tengah dissolve, edge feather, hue yang saturated dan highlight; catat hasil bukan hanya “lebih terang”. Lakukan smoke check pada comp brand/teks lama, efek yang sensitif, dan jalur final. Jika keputusan memang membutuhkan perubahan proyek global, minta persetujuan dengan contoh dampak dan buat salinan versi, bukan switch diam-diam.

## Gerbang QA dan cara memperbaiki

Lulus jika A/B beda pada opsi yang dimaksud saja, perbaikan terlihat di frame target, dan frame kontrol tidak mendapat regresi yang tak diterima. Jika gagal, pulihkan versi dan isolasi sumber atau efek penyebab; jangan jadikan linear default untuk semua proyek.

## Latihan asli

Tumpuk dua shape berwarna di 50% dan sebuah dissolve satu detik pada comp latihan. Cek f0, f15, dan f29 di dua snapshot, dokumentasikan perubahan titik tengah dengan opacity tetap serta warna endpoint.

## Sumber primer

- [Adobe: linearize working space dan linear blending](https://helpx.adobe.com/after-effects/desktop/adjust-colors/color-management/color-management.html)
- [Adobe: Blending modes and 1.0 gamma](https://helpx.adobe.com/ee/after-effects/desktop/work-with-layers/work-with-layer-blending-modes/blending-modes-layer-styles.html)
