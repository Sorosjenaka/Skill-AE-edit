---
name: 69-audio-stem-delivery-qa
description: "Gunakan untuk memvalidasi stem WAV, M&E, versi mute, dan audio final yang sejajar dengan picture lock tanpa merancang atau mencampur SFX."
---

# 69 · QC delivery audio: stem, M&E, mute

**Pemicu:** Selain master, penerima memerlukan dialog, musik, efek, M&E, atau video tanpa audio. **Hasil:** file/stem dan tabel identitas, format, durasi serta QC. Bukan mixing, desain SFX, atau sinkron aksi (09/29). Rute ke editor audio bila sumber tak bisa dipisahkan.

## Alur
1. Bekukan picture lock dan baca spesifikasi penerima. Definisikan cakupan per file: VO/dialog, musik, FX, M&E (biasanya musik dan efek tanpa dialog, dengan pengecualian disepakati), dan mute (stream ditiadakan atau stream berisi hening, sesuai brief). “Clean” harus ditulis isinya, bukan sekadar nama file. Jika VO ada di dalam master stereo tunggal, jangan mengklaim stem asli; minta sumber terpisah.
2. Catat start, durasi, channel layout dan sample rate, serta anchor awal dan menjelang akhir. Untuk AE, buat versi stem dari salinan comp dan isolasi sumber dengan Audio switches; cek audio dari precomp dan lapisan campuran tersembunyi. Gunakan Render Queue > Output Module dengan audio aktif dan format WAV yang didukung, atau selesaikan pemisahan stem kompleks di NLE/DAW yang disetujui. Pertahankan waktu kosong awal dan akhir. Untuk video tanpa stream audio, nonaktifkan Audio Output dan cek struktur file; untuk silent stream yang diminta, kirim stream hening dengan layout yang diminta.
3. Impor kembali stem di awal timeline yang sama lalu ukur durasi dan keselarasan dua anchor. Pada 30.000 fps dan 48 kHz, satu frame = 1.600 sampel; 24 detik = 1.152.000 sampel per kanal. Gunakan angka ini hanya bila kedua format benar-benar sesuai. Periksa setiap stem untuk kebocoran dialog atau kategori salah, clipping tak disengaja, channel terbalik, dan tail reverb yang terpotong. Bila master memakai dinamika bersama, jumlah stem belum tentu null terhadap mix; jelaskan selisih, jangan ubah mixing diam-diam untuk menyamakan.

## Lulus / perbaiki dan uji ulang
0 frame offset pada dua anchor gambar-suara yang ditetapkan; jumlah sampel PCM tepat jika kontrak meminta panjang sama/alignment sample; channel layout dan format sesuai spesifikasi; video mute memenuhi definisi penerima. Jika suara bocor, cek audio precomp dan solo/bus routing sebelum render ulang stem yang terkena. Ulangi pemeriksaan pada file hasil, bukan timeline saja; catat jika tidak ada sarana dengar.

**Latihan:** Buat fixture 24 detik dengan hit FX, VO pendek dan musik terpisah. Temukan kebocoran VO pada M&E dan buktikan varian no-audio tidak menyimpan stream AAC, berbeda dari video dengan track hening.

**Rujukan:** [Adobe AE: render, pengaturan Output Module, dan format WAV](https://helpx.adobe.com/in/after-effects/desktop/render-and-export/basics-of-rendering-and-exporting/basics-rendering-exporting.html), [Adobe AE: layer switches untuk audio](https://helpx.adobe.com/ro/after-effects/desktop/work-with-layers/manage-layers/layers.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
