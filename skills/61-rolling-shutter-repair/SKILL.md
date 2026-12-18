---
name: 61-rolling-shutter-repair
description: "Koreksi tiang condong atau jello karena sensor membaca baris saat kamera/subjek bergerak; pakai Rolling Shutter Repair tanpa retime atau stabilisasi yang tak perlu."
---

# Luruskan skew sensor tanpa mematikan pan

**Pemicu.** Garis yang seharusnya relatif tegak berubah kemiringan sesuai arah pan, atau frame berombak selama getaran. Geser seluruh frame karena tangan goyang tetapi geometri tetap? Itu stabilisasi (56). Garis selalu melengkung sama kuat pada kamera diam? Kemungkinan lensa, bukan efek ini. Motion blur tidak bisa dikembalikan hanya dengan repair.

1. Identifikasi pembanding tepercaya: garis pintu atau tiang, bukan orang bergerak. Pilih pasangan still dari pan dan frame yang tenang. Tandai sampel kiri/tengah/kanan; garis nyata boleh tampak konvergen karena perspektif, jadi jangan paksa semuanya vertikal absolut.
2. Tambahkan **Distort > Rolling Shutter Repair** pada salinan shot di orientasi kerjanya. Set **Scan Direction** sesuai orientasi rekam bila diketahui; bila tidak, uji dua arah yang masuk akal, terutama footage ponsel diputar. Atur **Rolling Shutter Rate** dengan pembanding A/B; ini mengubah asumsi waktu scan, *bukan* frame rate comp. Hindari preset angka universal untuk semua ponsel/kamera.
3. Uji **Warp** untuk struktur yang cukup berfitur dan bandingkan dengan **Pixel Motion** pada rentang pendek jika hasil Warp belum cocok. Periksa bahwa pixel motion tidak menyobek batas di belakang benda melintas. Naikkan detail hanya saat masalah memang kekurangan informasi urutan, bukan untuk menutupi setelan arah yang keliru.
4. Jika shot juga butuh stabilisasi, uji rantai pada salinan: perbaikan sensor sebelum analisis stabilisasi vs stabilisasi saja. Jangan aktifkan dua koreksi rolling shutter secara membabi buta. Simpan footage master, fps, in/out, dan gerak pan yang dimaksud.

**QA dan perbaikan.** Bandingkan kemiringan garis selama pan dua arah dan saat hampir diam, cek batas benda bergerak serta pinggir frame. Tolak konfigurasi jika terlihat lebih tegak pada satu frame namun membuat tepi rentan pecah atau garis melawan arah di frame lain. Jika koreksi menerka terlalu banyak, batasi pada bagian bermasalah atau gunakan shot lain.

**Latihan.** Gunakan shot pan ponsel milik sendiri melewati pagar. Ekspor atau preview sebelum/sesudah pada durasi yang sama; catat arah scan pilihan, metode, dan tiga frame sample. Pilih versi yang mengurangi perubahan kemiringan relatif terhadap frame diam tanpa menggeser timing.

[Sumber Adobe: Rolling Shutter Repair dan opsi scan](https://helpx.adobe.com/after-effects/desktop/apply-effects-and-animation-presets/list-of-effects/rolling-shutter-repair.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
