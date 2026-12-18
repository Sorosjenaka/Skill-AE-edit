---
name: 77-kontinuitas-warna-antarshot
description: Cocokkan exposure dan cast dua shot berurutan dari adegan yang sama menggunakan frame acuan, Lumetri Scopes dan pengujian saat dipotong, bukan grading gaya.
---

# 77 · Wajah atau properti tidak meloncat warna saat cut

**Aktif saat:** dua angle dari ruang dan waktu yang sama terasa berasal dari kamera berbeda. Jangan menetralkan motivasi adegan: cahaya jendela dingin dan cahaya lampu hangat boleh berbeda. Menyamakan *seluruh* waveform dua komposisi berbeda justru merusak gambar.

**Input:** pasangan shot A/B berizin, hero reference yang disetujui, frame rate/bit depth dan transform input yang **sudah** benar. Jika white balance berbeda karena satu log dan satu Rec.709 salah interpretasi, selesaikan masalah input terlebih dahulu; jangan menutupinya dengan perubahan besar Lumetri.

## Prosedur
1. Pilih dua frame berdekatan dengan cut yang sama-sama memperlihatkan permukaan yang bisa dibandingkan. Catat tiga jangkar: netral matte yang menerima sumber cahaya sama, detail gelap bertekstur, dan bagian wajah/properti yang tidak memantul. Jangan pakai kaca, lampu klip putih, atau pipi yang baru berbalik dari key light sebagai patokan identik.
2. Di comp tes buat A dan B berurutan, A terkunci. Dapatkan frame A sebagai referensi sementara (comp terpisah dengan Layer > Time > Freeze Frame). Untuk wipe atau sisi-sisi, gunakan comp pembanding khusus; untuk **pengukuran scopes**, tampilkan satu frame penuh bergantian dengan ukuran sama. Jangan menilai waveform gabungan dari dua gambar berdampingan sebagai nilai B.
3. Buka **Window > Lumetri Scopes**, tampilkan Waveform Luma dan RGB Parade. Periksa ruang/skalanya sesuai proyek tanpa mengubah seluruh project. Tambah **Lumetri Color** hanya di B. Perbaiki exposure dan kontras panjang dulu; tentukan titik gelap/terang yang masih bertekstur. Lalu hilangkan cast yang tak disengaja dengan Temperature/Tint; fine tune shadow/highlight dengan curves hanya bila perlu. Saturation diperiksa terakhir. Jangan arahkan semua warna kulit ke satu nilai.
4. Toggle Lumetri di B dan putar loop A–B–A untuk melihat apakah properti/aktor tetap berasal dari ruangan yang sama. Periksa pula awal, tengah dan akhir B agar correction satu frame tidak merusak reaksi atau gerakan menuju lampu. Bila drift sungguhan terjadi di tengah shot, beri koreksi lokal terpisah, bukan memperburuk keseluruhan shot.
5. Simpan info: shot acuan dan frame, tiga sampel, lingkup pengukuran dan apa yang sengaja tidak disamakan. Kembalikan layer pembanding ke comp QC; jangan render overlay.

**Latihan asli:** dalam comp latihan SDR Rec.709, duplikat satu shot berizin atau buat swatch netral/berwarna dengan shape. Gelapkan B dan beri cast ringan lebih dulu. Koreksi dengan efek kedua tanpa mengintip setting pertama, lalu cek swatch netral di panel Info dan waveform. Setelah lulus, ulangi dengan dua angle sungguhan; pilih jangkar yang sama secara *material*, bukan piksel x/y yang sama.

**Lulus latihan sintetis:** pada frame pertama/tengah/terakhir, luma swatch netral B selisih ≤3 IRE dari A, tidak ada plateau klip baru, dan jika diukur dengan Info pada skala 8-bit selisih tiap kanal swatch ≤6/255 dari reference. Ini target untuk kartu identik; untuk angle nyata gunakan toleransi shot dan sumber cahaya, tidak ada ambang universal. Putar satu detik di kedua sisi cut tanpa overlay: perbedaan karena angle dibolehkan, lonjakan eksposur yang baru dibentuk koreksi tidak.

**Batas dan fallback:** jangan pilih LUT gaya atau menerapkan satu adjustment layer untuk semua: itu finishing (08). Salah profil/linear/tag SDR milik modul warna input/output (47–54). Jika efek memperlihatkan clipping yang sudah ada di source, laporkan; detail tak bisa dipulihkan hanya dengan menurunkan Whites.

**Sumber:** [Adobe Learn: James Bonanno, konsistensi warna klip](https://www.adobe.com/learn/premiere-pro/web/color-correct-travel-video); [Adobe: pengukuran warna dalam AE](https://helpx.adobe.com/after-effects/desktop/adjust-colors/color-basics/color-basics.html). Tutorial sumber memakai **Premiere**, bukan bukti bahwa tombol Comparison View atau Apply Match ada di AE. Prosedur perbandingan dan drill AE di atas adaptasi asli, belum diuji di AE.

**Bukti pemutaran:** [pemutar resmi Adobe](https://video.tv.adobe.com/v/3458088), 00:00–03:48,672, kontinu 1× tanpa seek. Frame visual dicuplik dan caption dibaca, bukan klaim mendengar audio penuh: 00:54–00:57 radio dan panel koreksi beserta scopes; 01:22 Reference/Current berbeda; 02:06 aset grade terpisah dari timeline; 02:55 fotografer dan adjustment layer; 03:29 dialog simpan Cube LUT. Dua bagian terakhir menerangkan apa yang **tidak** dikerjakan saat hanya diminta match shot.
