---
name: 50-layered-source-ingest-and-relink
description: Import layered Photoshop or Illustrator artwork into AE with controlled bounds, named anchors, and verified relinks. Use for source-file revisions, not whole-project packaging.
---

# 50 · Ingest PSD/AI berlapis dan relink aman

## Kapan dipakai dan keluaran

Gunakan saat artwork harus tetap terpisah dan diperbarui tanpa memutus posisi/pivot. Hasilnya peta layer sumber → layer AE, mode import yang dipilih, dan dua frame pembanding. Bedakan dari 54 yang mengumpulkan seluruh dependensi untuk handoff.

Gunakan aset yang disetujui pengguna. Kerjakan diagnosis pada salinan/comp latihan, bukan master. Untuk latihan dan proyek dengan target ini, pertahankan **30 fps dan 16 bpc**; jangan ubah setting proyek produksi untuk menjalankan uji.

## Langkah AE

1. Inventaris top-level layer, dimensi artboard/canvas, nama unik dan urutan. Gunakan source salinan bila perlu disiapkan oleh pembuatnya. Import As Composition untuk anchor berbasis canvas, atau Composition – Retain Layer Sizes untuk pivot yang dekat objek. Jika posisi objek di AI akan sering diedit via Edit Original, Adobe menyarankan layer berukuran dokumen. Uji gaya/blend dan embedded bitmap, jangan asumsi semua fitur desain ikut terbawa.
2. Untuk sumber baru, simpan comp import asli sebagai referensi dan atur animasi di comp terpisah yang menest sumber. Catat posisi relatif dan anchor di dua frame sebelum relink. Perubahan nama/layer/canvas di file desain harus dianggap migrasi; import versi baru berdampingan dan cocokkan peta sebelum mengganti satu per satu.
3. Untuk file yang pindah, konfirmasi ukuran, versi dan nama layer lalu relink dari Project panel. Jika mengganti satu layer Timeline, Alt/Option-drag footage baru mengganti sumber sambil mempertahankan properti layer; itu tidak menjamin tampilan sama jika bounds/pivot berubah. Bandingkan frame awal dan frame extreme untuk posisi, alignment, style dan missing items.

## Gerbang QA dan cara memperbaiki

Lulus jika tidak ada missing item, dua frame cocok dalam posisi, layer yang perlu animasi tetap terpisah, dan perubahan art yang disengaja terdokumentasi. Jika gagal, jangan ratakan art diam-diam: cocokkan kembali layer/bounds atau impor paralel dengan versi baru.

## Latihan asli

Gunakan gambar berlapis tiga bentuk buatan sendiri. Import dengan kedua mode; putar satu detail 45° lalu simulasi relink file salinan dengan canvas sama. Buktikan pivot dan posisi yang masih valid.

## Sumber primer

- [Adobe: Preparing and importing still images](https://helpx.adobe.com/after-effects/desktop/import-files/import-still-images/preparing-importing-still-images.html)
- [Adobe: relink dan mengganti sumber layer](https://helpx.adobe.com/after-effects/desktop/work-with-footage-items/import-and-interpret-footage-items/importing-interpreting-footage-items.html)
