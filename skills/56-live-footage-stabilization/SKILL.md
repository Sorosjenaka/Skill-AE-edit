---
name: 56-live-footage-stabilization
description: "Kurangi getaran kamera rekaman pada salinan shot dengan menjaga gerak pan yang disengaja, struktur geometris, dan ruang framing."
---

# Stabilkan getaran, bukan gerak yang dipilih

**Pemicu.** Rekaman handheld menggigil, tetapi pan, dolly, atau ruang di tepi frame masih penting. Kalau tiang berubah miring di dalam frame ketika pan, cek dulu rute 61; stabilisasi bukan obat tunggal untuk rolling shutter.

1. Tetapkan bingkai yang tidak boleh hilang: mata subjek, tangan, judul di latar, atau garis horizon. Potong analisis per shot. Simpan perbandingan sebelum/sesudah dan kerja pada comp salinan dengan cadence aslinya. Jika footage dan comp tidak cocok dengan syarat analisis efek, periksa dimensi layer dan precomp yang sesuai tanpa menafsirkan ulang frame rate sumber.
2. Pakai **Warp Stabilizer > Smooth Motion**, mulai dari Smoothness rendah pada latihan (misalnya 5–10%). Pilih **Position** jika cukup; naik ke **Position, Scale, Rotation** bila ada roll ringan. Jangan langsung mengambil **Subspace Warp** hanya karena terlihat lebih diam; gerak paralaks dapat membuat latar seperti karet.
3. Lihat **Framing > Stabilize Only** untuk melihat kebutuhan crop di frame terburuk. Putuskan secara sadar kapan memakai **Stabilize, Crop, Auto-scale**. Catat batas potong berdasarkan subjek, bukan berdasarkan seberapa diam shot. Jika batas terlewati, turunkan Smoothness atau pendekkan bagian shot yang memang tersedia untuk diedit; pertahankan durasi timeline bila belum diizinkan mengubahnya.
4. Pertimbangkan **No Motion** hanya bila brief meminta kamera terasa terkunci dan plate mendukung. Jangan memakai edge synthesis untuk mengarang anggota tubuh atau teks tepi. Bandingkan versi A/B dengan pusat perhatian yang sama.

**QA dan perbaikan.** Putar normal dan lihat pinggir frame pada ekskursi maksimal. Cek apakah garis pintu tetap lurus, muka tidak meregang, pan tetap sampai tujuannya, dan crop tidak menyentuh daftar batas awal. Jika fisheye/reframing berubah bentuk, kurangi kompleksitas metode; jika struktur sudah bersih tetapi crop berat, terima sebagian getaran atau revisi pilihan shot. Catat jika koreksi tidak memenuhi kedua syarat.

**Latihan.** Rekam pan pendek melewati beberapa garis tegak dengan subjek dekat tepi. Jadikan Position dan Position/Scale/Rotation sebagai dua versi; untuk masing-masing catat metode, scale yang terbaca, frame crop terburuk, dan apakah subjek tetap utuh. Pilih versi yang mempertahankan pan sambil mengurangi jerk.

[Sumber Adobe: Warp Stabilizer, Method, Framing dan trade-off cropping](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/track-motion/tracking-stabilizing-motion-cs5.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
