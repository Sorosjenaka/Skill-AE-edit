---
name: 51-source-profile-and-tag-interpretation
description: Resolve known/untagged mixed-source color interpretation in Adobe After Effects at input. Use for RGB art, video and data maps before effects; not grading or output levels.
---

# 51 · Interpretasi warna sumber campuran

## Kapan dipakai dan keluaran

Gunakan bila art berprofil, footage video, atau layer data tidak cocok saat diimpor. Hasilnya register sumber: tipe, tag/profil tertanam, interpretasi yang digunakan, dan bukti swatch. 08 untuk grading artistik, 52 untuk hasil blend, 53 untuk output.

Gunakan aset yang disetujui pengguna. Kerjakan diagnosis pada salinan/comp latihan, bukan master. Untuk latihan dan proyek dengan target ini, pertahankan **30 fps dan 16 bpc**; jangan ubah setting proyek produksi untuk menjalankan uji.

## Langkah AE

1. Catat Working Color Space dan display management tanpa mengubah proyek produksi. Catat ICC/metadata atau spesifikasi eksportir; bedakan sumber visual dari data/control maps. Tanyakan asal untuk sumber tak bertag; jangan tetapkan profil hanya agar tampak lebih vivid. Verifikasi swatch netral/saturasi yang dikenal.
2. Uji pada copy. Pada engine/versi yang menyediakan color management Adobe, inspect File > Interpret Footage > Main > Color; label dapat berbeda per versi. Assign input profile menjelaskan apa makna angka RGB sumber sebelum konversi; ini bukan menciptakan look baru. Untuk aset AI, Adobe menyebut AE tidak membaca profil warna yang tersemat: konfirmasi profil asal lalu assign jika tepat.
3. Gunakan Preserve RGB hanya bila angka perlu tetap apa adanya (contoh displacement map yang memang dienkode sebagai data), bukan sebagai perbaikan tampilan semua artwork. Run A/B bersama gambar referensi yang dibuka dengan pengelolaan warna dan profil display konsisten. Simpan setting yang terpilih di register sebelum shot dibangun.

## Gerbang QA dan cara memperbaiki

Lulus jika setiap footage penting punya profil diketahui atau unknown yang ditandai, neutral tidak bergeser tanpa alasan, swatch cocok dalam konteks color-managed, dan data map tidak mendapat transform visual yang tidak dimaksud. Jika tidak, minta dokumentasi sumber atau ekspor bertag; jangan ubah warna brand untuk mengimbangi input salah.

## Latihan asli

Gunakan dua patch buatan sendiri dari sumber bertag berbeda dan sebuah grayscale ramp sebagai map. Uji profil input yang diketahui pada patch, lalu cek beda efek preserve pada map.

## Sumber primer

- [Adobe: input profile, working space, Preserve RGB](https://helpx.adobe.com/after-effects/desktop/adjust-colors/color-management/color-management.html)
- [Adobe: profil warna sumber Illustrator](https://helpx.adobe.com/after-effects/desktop/import-files/import-still-images/preparing-importing-still-images.html)
