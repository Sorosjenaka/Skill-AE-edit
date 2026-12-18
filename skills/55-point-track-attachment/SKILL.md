---
name: 55-point-track-attachment
description: "Tempel label, titik efek, atau indikator 2D ke satu landmark yang berpindah dalam rekaman AE; gunakan bila hanya posisi yang diperlukan."
---

# Tempel grafis pada satu titik yang benar-benar bergerak

**Pemicu.** Aset grafis harus mengikuti satu titik nyata, tetapi ukuran dan orientasi tidak perlu berubah. Bila benda berubah perspektif, rute 57; bila perlu koordinat ruang 3D dari kamera, rute 62.

1. **Pilih landmark, bukan objeknya.** Pada duplikat comp shot, cari tekstur asimetris dengan kontras lokal, misalnya satu sekrup di dekat sudut alat. Satu sudut dari kisi yang berulang lebih gampang tertukar. Mulai dari frame yang tajam dan tempat landmark mudah dilihat. Targetkan satu shot tanpa cut dan jangan ubah fps.
2. Buka **Tracker > Track Motion** pada footage. Pilih **Position** saja. Kotak dalam berisi pola unik; kotak luar hanya sebesar perpindahan antarframe yang masuk akal. Letakkan titik attachment pada posisi fisik yang ingin diikuti, tak harus di tengah pola.
3. Analisis maju dan mundur dari frame awal. Berhenti pada frame pertama yang meleset, tempatkan pencarian kembali pada landmark, lalu lanjut. Jika landmark hilang, hentikan analisis rentang itu; lanjut dari titik lain yang bergerak bersama benda setelah menyesuaikan offset, atau buat penyerahan manual di frame terakhir/pertama yang pasti. Jangan menerka posisi panjang di balik occluder.
4. **Edit Target** ke Null baru; **Apply** X dan Y. Parent label atau referensi titik efek ke Null. Letakkan desain offset pada child, bukan mengedit semua keyframe tracking. Setelah itu, rendering atau penggantian label tidak memerlukan tracking ulang.

**QA dan perbaikan.** Beri penanda kecil pada null untuk audit. Periksa frame awal, akhir, blur terkuat, dan kedua sisi gap. Ukur perpindahan relatif terhadap landmark pada 100%, bukan gerak absolut. Gunakan ≤2 px pada footage latihan 1080p selama landmark terlihat sebagai sasaran awal, bukan standar universal. Jika drift muncul tepat setelah pola berulang, perbaiki pilihan feature, bukan smoothing yang menggeser seluruh hasil. Null boleh menebak saat tertutup hanya jika label juga sengaja hilang di rentang itu.

**Latihan.** Rekam 2–3 detik sebuah benda dengan satu stiker asimetris. Ikuti salah satu sudut stiker dengan titik uji, beri jarak label agar tidak menutup titik itu. Tutupi landmark sebentar. Buat catatan frame saat label hilang/muncul lagi dan tunjukkan tidak ada lompatan setelah muncul.

[Sumber Adobe: Track Motion, feature/search regions dan attach point](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/track-motion/tracking-stabilizing-motion-cs5.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
