---
name: 57-mocha-planar-corner-pin
description: "Pasang konten pada layar, papan, atau permukaan datar dalam rekaman nyata lewat planar tracking Mocha AE dan Corner Pin."
---

# Ganti isi bidang tanpa membuatnya meluncur

**Pemicu.** Konten baru harus menempel pada bidang nyata yang berubah perspektif. Ini bukan pembuatan UI 3D palsu. Permukaan melengkung atau kain bukan satu bidang: pisahkan area yang benar-benar planar, atau jangan menjanjikan satu pin untuk semuanya.

1. Pada shot salinan, masuk ke **Mocha AE**. Mulai di frame yang memperlihatkan bidang terbaik. Gambarkan spline pada **tekstur satu bidang** yang bisa diikuti, tidak perlu melingkari empat sudut desain. Pilih detail stabil di bezel atau pola pada papan; hindari pantulan dan warna layar yang berubah. Segregasikan objek penghalang di layer atas jika perlu agar area penghalang tidak diikutkan sebagai tekstur bidang.
2. Lacak dari frame awal ke dua arah yang diperlukan. Nyalakan **Surface/Grid**: spline memilih piksel untuk analisis, sedangkan keempat sudut *Surface* menentukan tempat konten baru. Lihat apakah grid menempel ke garis fisik dan tetap benar ketika sebagian layar terhalang. Aktifkan opsi Perspective bila bidang berubah sudut cukup untuk menimbulkan keystone; jangan menambah kompleksitas bila data tidak mendukung.
3. Simpan state Mocha. Di AE pilih **Create Track Data**, layer tracking yang benar, dan export **Corner Pin** atau **Corner Pin (Support Motion Blur)** sesuai kebutuhan. Targetkan precomp insert yang disiapkan untuk workflow comp berukuran sama dengan sumber tracking; sisakan posisi dan skala target netral, isi bidang artwork di dalamnya. Gate sebelum mengulang track: cocokkan in-point dan ruang koordinat bila pin meleset sejak awal.
4. Pisahkan occluder sebagai lapisan di depan insert dan, bila relevan, pulihkan refleksi layar dari plate dalam pass terpisah. Jangan membuat refleksi palsu untuk menutupi track yang bergeser. Pertahankan fps dan timing shot.

**QA dan perbaikan.** Gunakan checkerboard sebelum artwork. Cek empat sudut pada awal/akhir, kemiringan ekstrem, dan frame objek melintas. Bila grid Mocha tepat tetapi corner pin di AE salah secara konstan, cek Surface, dimensi dan transform precomp. Bila meleset hanya saat tangan lewat, perbaiki pengecualian region track, lalu audit urutan mask/insert. Berhenti jika seluruh bidang hilang dan shot tidak punya segmen bertumpang tindih untuk menyambungkan.

**Latihan.** Rekam papan kartu dengan teks uji bentuk polos; miringkan kamera dan lewatkan tangan satu kali. Pin checkerboard ke empat sudut, lalu ganti konten dari dalam precomp. Lulus bila grid tidak bergeser relatif ke tepi kartu dan tangan tetap di depan.

[Adobe: penerapan data Mocha AE](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/track-motion/tracking-stabilizing-motion-cs5.html) · [Boris FX: screen replacement, Surface dan Corner Pin](https://borisfx.com/blog/screen-replacement-screen-tracking-in-after-effects-borisfx/) · [Surfaced Studio: Mocha AE for Absolute Beginners, bagian area insert](https://www.youtube.com/watch?v=rgwFQDWOKgs&t=932s).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
