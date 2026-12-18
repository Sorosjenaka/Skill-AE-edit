---
name: 68-gpu-encoder-proof
description: "Gunakan ketika perlu membuktikan secara terpisah percepatan GPU untuk efek After Effects dan hardware encoding MP4 tanpa mengubah pengaturan sistem."
---

# 68 · Bukti GPU efek vs hardware encoder

**Pemicu:** Ada permintaan render/ekspor pakai GPU atau proses lambat, tetapi tipe beban belum jelas. **Hasil:** tabel dua eksperimen dengan mode, waktu, dan keluaran yang bisa diverifikasi. Bukan perubahan driver, sistem, atau pengaturan proyek asli; bukan proxy (66).

## Alur
1. Dengan izin menjalankan uji, gunakan salinan/sampel 5–10 detik yang mencakup efek berat. Bekukan rentang, 30.000 fps, frame size, kualitas, audio, sumber, dan kondisi cache yang dibandingkan. Catat versi AE/AME, mode yang tersedia di Project Settings > Video Rendering and Effects, dan satu efek yang didokumentasikan menerima akselerasi. Jangan simpulkan semua efek pakai GPU karena satu efek didukung.
2. **Tes A: tahap efek.** Jika tersedia dan efek tetap valid di kedua mode, bandingkan Mercury GPU Acceleration dan Software Only pada salinan, ke output perantara yang sama. Ukur waktu tahap tersebut dengan preset sama. Bandingkan frame pertama, tengah, terakhir, serta satu frame pada efek kunci. Efek yang gagal pada Software Only berarti A/B tidak setara; catat “membutuhkan GPU” bila peringatan memang terlihat, bukan “x kali lebih cepat”. Bila pilihan tidak tersedia, beri status belum dibandingkan.
3. **Tes B: tahap encoder.** Gunakan satu file perantara yang sudah selesai sebagai satu-satunya input AME, bukan comp Dynamic Link yang menambahkan render efek. Di pengaturan Video pilih Performance hardware atau software pada H.264/HEVC jika keduanya tersedia. Gunakan setting yang didukung keduanya (misalnya konfigurasi bitrate yang sama); bila mode beralih atau preset berbeda, jangan tarik kesimpulan kecepatan. Pisahkan bukti mode terpilih, observasi log/engine encoding bila benar-benar tersedia, dan keluaran yang berhasil. Persentase GPU umum bukan bukti engine encoder tertentu.
4. Jika membandingkan kecepatan, catat median tiga run yang setara. Uji ukuran, durasi, jumlah frame, decode, detail kritis dan sinkron audio. MP4 dari encoder berbeda tak perlu identik per byte; setiap file tetap harus memenuhi target yang sama.

## Lulus / perbaiki dan uji ulang
Kedua tahap berstatus terverifikasi, tidak tersedia, atau belum terverifikasi dengan alasan; jangan menyebut “GPU dipakai untuk semuanya”. Bila hardware dipilih tetapi bukti mode aktual kurang, tulis “dipilih, pemakaian aktual belum terverifikasi”. Jika opsi hilang, cek kombinasi codec/preset yang sudah didukung dan ulangi sampel; jangan ubah driver atau OS.

**Latihan:** Uji comp dua detik berisi satu efek yang didukung dan pelat tanpa efek. Tunjukkan bahwa mempercepat encode dari file perantara tidak membuktikan efek comp lebih cepat.

**Rujukan:** [Adobe AE: peran GPU dalam After Effects](https://helpx.adobe.com/after-effects/desktop/get-started/technical-requirements/basics-gpu-after-effects.html), [Adobe Media Encoder: pengaturan Performance](https://helpx.adobe.com/media-encoder/desktop/encoding-and-exporting/export-settings-reference.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
