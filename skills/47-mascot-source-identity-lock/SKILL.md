---
name: 47-mascot-source-identity-lock
description: Audit sumber karakter maskot After Effects saat siluet, visor, aksesori, atau pose resmi harus berasal dari aset resmi tanpa digambar ulang. Bukan desain atau animasi logo.
---

# 47 · Kunci identitas sumber maskot

## Kapan dipakai dan keluaran

Gunakan jika hero plate harus dibuktikan berasal dari file yang disetujui. Hasilnya satu kartu identitas sumber: nama/versi aset, pose, ukuran, titik identitas, dan keputusan siap atau tidak. Ini bukan penilaian cantik/jelek, desain logo (40), atau uji pinggir file final (42).

Gunakan aset yang disetujui pengguna. Kerjakan diagnosis pada salinan/comp latihan, bukan master. Untuk latihan dan proyek dengan target ini, pertahankan **30 fps dan 16 bpc**; jangan ubah setting proyek produksi untuk menjalankan uji.

## Langkah AE

1. Di Project panel, pilih footage sumber, konfirmasi nama versi dan dimensi, lalu buka di Footage panel. Catat bagian yang wajib utuh: contoh siluet kepala, garis visor, atau pola syal. Jangan mengandalkan nama layer Timeline atau thumbnail sebagai bukti.
2. Simpan layer pembanding dari sumber yang sama di comp QA terisolasi. Hilangkan grade, glow, grain, matte FX, motion blur dan distorsi dari cabang pembanding; samakan transform, time sample, interpretasi, dan latar matte. Uji mode Difference hanya untuk dua render yang disejajarkan; gambar hitam berarti warnanya sama pada pembandingan itu, bukan bukti alpha atau izin penggunaan.
3. Periksa silhouette/alpha sendiri di viewer dan tandai tiga detail identitas pada pose terbaik serta frame paling dekat. Transform posisi dan skala yang disetujui boleh dipakai untuk framing; jangan mengubah mata, visor, outline atau aksesori lewat generasi, warp lokal, atau repaint tanpa brief.

## Gerbang QA dan cara memperbaiki

Lulus jika identitas tiap shot bisa ditelusuri ke footage yang disetujui, tiga penanda tetap terlihat, dan cabang no-FX sejajar dengan sumber. Jika tidak, cek alignment, interpretasi dan profil dulu, baru ganti footage dengan versi yang benar; jangan memperbaiki sumber dengan efek.

## Latihan asli

Buat dua plate dari bentuk maskot contoh milik sendiri, ubah satu garis aksesori pada salinan. Tunjukkan perbedaan yang tampak di Difference dan catat tiga penanda, tanpa mengubah art resmi.

## Sumber primer

- [Adobe: kelola dan periksa footage](https://helpx.adobe.com/after-effects/desktop/work-with-footage-items/manage-footage-items/footage-items.html)
- [Adobe: Difference dan blending modes](https://helpx.adobe.com/ee/after-effects/desktop/work-with-layers/work-with-layer-blending-modes/blending-modes-layer-styles.html)
