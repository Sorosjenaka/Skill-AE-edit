---
name: 62-live-footage-camera-solve
description: "Pulihkan gerak kamera dari video nyata agar elemen 3D menempel pada beberapa kedalaman; bedakan solve kamera dan planar track."
---

# Pulihkan kamera yang direkam, jangan menebak rig baru

**Pemicu.** Shot punya paralaks nyata dan butuh peletakan grafis di ruang, bukan hanya mengikuti satu layar (57) atau menggerakkan kamera virtual. Siapkan paling tidak dua landmark statis di kedalaman berbeda. Jika shot hanya pan dari tripod, solve rotasi bisa berguna, tetapi jangan mengklaim translasi atau kedalaman yang tidak terekam.

1. Isolasi satu shot. **3D Camera Tracker** bekerja paling mudah dalam comp analisis bersumber ukuran shot, tanpa transform/warp yang menggeser ruang koordinat. Kalau perlu koreksi sensor dahulu, analisis salinan yang telah dikoreksi dan gunakan salinan itu dalam komposit. Jangan menerapkan hasil solve pada plate berbeda, retime, atau fps yang diubah.
2. Jalankan **3D Camera Tracker**, mulai dari **Auto Detect** dengan jenis shot/focal length menurut pengambilan bila diketahui. Cek Method Used; jika jenis adegan salah, pilih metode yang sesuai fakta shot (Typical, Mostly Flat Scene, Tripod Pan). Abaikan track point pada aktor, bayangan yang berpindah, pantulan, dan layar, bukan menghapus semua titik yang terasa acak.
3. Pilih kelompok titik stabil yang sekoplanar. Jika butuh sistem koordinat lantai, **Set Ground Plane and Origin** sebelum membuat kamera dan object. Gunakan **Create Solid and Camera** atau null pada permukaan yang jelas, lalu letakkan pembanding kedua lebih jauh dari kamera. Tempel grafis ke null hanya sesudah dua pembanding itu meyakinkan.
4. Catat Average Error untuk membandingkan upaya pada shot yang sama; skor global tidak membuktikan titik pendaratan elemen Anda. Verifikasi projection dengan penanda ukuran jelas dekat lokasi insert. Untuk shot yang kekurangan paralaks, gunakan solusi 2D/planar yang jujur daripada “memaksa” kedalaman.

**QA dan perbaikan.** Periksa grid/penanda pada awal, parallax maksimum dan akhir, satu dekat dan satu jauh. Tidak boleh slide relatif ke tekstur plate. Jika dekat stabil tetapi jauh meleset, cek titik bergerak/solve type dan kecukupan data; jika hanya objek yang menggelinding, cek plane/orientasi. Sisakan status *belum solve* bila motion blur atau minim detail membuat pendaratan tak bisa diuji, sekalipun AE membuat Camera layer.

**Latihan.** Rekam shot pendek berjalan menyamping melewati kursi dan dinding bertekstur dengan fokus/zoom tetap. Letakkan solid uji pada lantai dan satu pada dinding jauh. Catat drift sebelum/sesudah membuang titik pada benda bergerak bila ada; lulus jika dua penanda tampak menetap pada bidangnya sepanjang shot.

[Sumber Adobe: 3D Camera Tracker, Solve Method dan Average Error](https://helpx.adobe.com/after-effects/desktop/work-with-3d-composition/3d-camera-tracker-effect/tracking-3d-camera-movement.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
