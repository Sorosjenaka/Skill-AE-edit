---
name: 58-roto-brush-occluders
description: "Pisahkan tangan, kain, atau objek bergerak sebagai occluder depan memakai Roto Brush; perbaiki urutan overlap pada shot nyata."
---

# Simpan occluder di depan, jangan menghapus geraknya

**Pemicu.** Objek bergerak menutup grafis baru, latarnya berubah, dan bentuk tidak praktis untuk satu mask kaku. Kalau plate layar hijau yang bersih dan perlu ekstraksi warna, rute 59. Fokus modul ini urutan kedalaman per frame.

1. Duplikat layer footage sebagai **foreground occluder**. Pertahankan in/out dan posisi relatif terhadap plate dan insert. Jangan menjalankan Roto Brush melintasi cut, retime, atau perubahan fps. Pertahankan comp final; bila perlu analisis di precomp khusus dengan cadence sumber yang konsisten, periksa sinkronisasinya saat dinest kembali.
2. Buka layer foreground di **Layer panel**. Mulai dari frame yang tepinya paling jelas. Sapukan garis di dalam objek yang harus menutup insert; tandai daerah latar yang salah terpilih dengan sapuan subtract. Jangan menggambar sekeliling tepi dengan kuas seperti Pen Tool.
3. Batasi span pada interval objek benar-benar melewati insert; propagasikan beberapa frame setiap kali. Jika jari menyatu dengan latar atau hilang setelah bergerak cepat, perbaiki **frame pertama** yang gagal sebelum melanjutkan; untuk keluar/masuk ulang yang sulit, pakai span pendek terpisah. Gunakan Refine Edge di rambut atau serat kain, bukan sebagai obat untuk bentuk inti yang putus.
4. Review dengan tampilan alpha, lalu preview plate → insert → occluder. Cek **Reduce Chatter** secukupnya setelah segmentation stabil; jika sapuan tangan tertinggal, turunkan intensitas, bukan memperlebar matte. Freeze setelah span benar; unfreeze hanya jika propagasi perlu dikoreksi.

**QA dan perbaikan.** Cek frame sebelum overlap, sentuhan, overlap maksimum, dan frame keluar, plus pemutaran normal. Lubang di sela jari harus menunjukkan insert; badan tangan tidak boleh tembus; motion blur di tepi harus sejalan dengan arah tangan. Untuk satu atau dua frame yang gagal dekat cut, manual mask keyframe lokal lebih terkontrol daripada memperlonggar matte seluruh span.

**Latihan.** Pakai shot tangan melewati layar sederhana selama 12–25 frame. Tempel bidang uji warna di belakang tangan. Buat tabel empat titik di atas, dengan penjelasan satu koreksi propagasi yang benar-benar dilakukan. Lulus bila penonton tidak melihat insert mendahului tangan.

[Sumber Adobe: Roto Brush, propagasi, Freeze dan Refine Matte](https://helpx.adobe.com/after-effects/desktop/roto-brush-and-refine-matte/roto-brush/roto-brush-refine-matte.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
