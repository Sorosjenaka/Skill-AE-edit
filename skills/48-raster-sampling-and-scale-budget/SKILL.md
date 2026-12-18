---
name: 48-raster-sampling-and-scale-budget
description: Hitung budget piksel efektif footage raster dan crop/zoom untuk komposisi HD atau UHD After Effects, serta bedakan master 4K dari detail native. Bukan rig kamera atau rendering akhir.
---

# 48 · Budget piksel raster dan skala

## Kapan dipakai dan keluaran

Gunakan sebelum menyetujui 4K atau close-up. Hasilnya tabel sumber w×h, crop piksel, bentang output maksimum, frame puncak, rasio, dan pemilihan aset. Ini bukan gaya parallax (23), zoom transisi (12), atau codec keluaran.

Gunakan aset yang disetujui pengguna. Kerjakan diagnosis pada salinan/comp latihan, bukan master. Untuk latihan dan proyek dengan target ini, pertahankan **30 fps dan 16 bpc**; jangan ubah setting proyek produksi untuk menjalankan uji.

## Langkah AE

1. Catat ukuran file sumber dari Project panel. Untuk area yang dipakai di frame puncak, ukur piksel sumber yang benar-benar masih terlihat sebelum pembesaran; hitung piksel output yang ditempati setelah scale/crop. Awali dengan rasio bentang output / piksel sumber per sumbu. Contoh bentang wajah 960 px dari crop sumber 480 px = 2× di sumbu itu.
2. Untuk precomp dan parents, cek ulang frame aktual pada Full Resolution dan zoom viewer 100%. Perkalian scale hanya perkiraan sederhana untuk skala seragam tanpa perspektif; ia tidak mengukur detail yang sudah hilang di precomp raster kecil. Matikan proxy yang tidak dimaksudkan untuk final sebelum menilai.
3. Bila artwork benar-benar vektor, bandingkan Continuously Rasterize pada layer vektor dengan hasil default, dan uji ulang urutan efek jika berubah. Jangan mengira AI berisi bitmap menjadi vektor tajam. Untuk raster, pilih lebih banyak piksel sumber atau framing lebih longgar dulu. Jika terpaksa upscale, bandingkan dengan skala biasa dan nyatakan upscaled; UHD 3840 × 2160 adalah ukuran raster output, bukan klaim native per plate.

## Gerbang QA dan cara memperbaiki

Lulus jika tiap plate penting punya budget yang dicatat, shot terbesar tidak menunjukkan detail palsu/tepi patah yang mengganggu, dan sumber upscaled diberi label. Jika gagal, kurangi zoom atau minta plate asli lebih besar; jangan menutupi hasil dengan sharpening agresif.

## Latihan asli

Dalam comp UHD test, pasang 1080p full-frame lalu versi posisi yang sama dengan area setengah layar. Hitung 2× pada kasus pertama dan 1× pada kasus kedua; bandingkan Full Resolution.

## Sumber primer

- [Adobe: scaling dalam precomp dan rasterisasi](https://helpx.adobe.com/after-effects/desktop/work-with-compositions/precomposing-and-nesting/precomposing-nesting-pre-rendering.html)
- [Adobe: Detail-preserving Upscale](https://helpx.adobe.com/after-effects/desktop/apply-effects-and-animation-presets/list-of-effects/detail-preserving-upscale-effect.html)
