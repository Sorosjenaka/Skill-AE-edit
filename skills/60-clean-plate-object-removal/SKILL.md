---
name: 60-clean-plate-object-removal
description: "Bersihkan benda pengganggu dalam rekaman yang sah diedit dengan plate sendiri atau Content-Aware Fill; uji kontinuitas tekstur dan bayangan."
---

# Pulihkan latar, bukan sekadar sembunyikan objek

**Pemicu.** Ada benda atau bayangan tak diinginkan di sumber rekaman, dan latarnya bisa dibangun dari bukti shot. Jangan gunakan untuk menghapus watermark, penanda hak, atau detail identitas/aset yang harus tetap. Ini membuat plate baru, bukan mempercantik maskot atau mengubah proyek sumber.

1. Simpan audit tiga frame: objek terlihat penuh, pinggir masuk/keluar, dan latar yang bersih. Catat apakah ada garis panjang, bayangan, atau refleksi yang ikut bergerak. Pada kamera terkunci, salin pixel dari frame bersih yang dirujuk ke durasi yang benar. Pada bidang datar bergerak, gunakan patch dari area bersih yang ditrack di bidang yang sama; jangan meminjam tekstur dari kedalaman lain.
2. Bila memang perlu **Content-Aware Fill**, gunakan salinan comp per shot, pertahankan fps dan 16 bpc bila itu setting proyek yang disetujui. Buat area transparan dengan mask **Subtract** mengelilingi objek. Track/keyframe mask, masukkan sedikit tepian blur, tetapi jangan gabungkan seluruh lantai ke mask objek kecil. Bila bayangan meluas, uji pass terpisah.
3. Set **Range = Work Area** untuk beberapa frame bermasalah. Uji **Object** untuk intrusi bergerak, **Surface** untuk detail di bidang (misalnya noda pada dinding), dan **Edge Blend** hanya untuk area sederhana yang mudah direkonstruksi dari pinggir. Verifikasi lokasi output Fill berada di folder kerja yang diizinkan sebelum **Generate Fill Layer**. Bila perlu reference frame, buat acuan dari shot sendiri di folder kerja terpisah; tidak mengubah aset plate/frame sumber dan jangan mengambil gambar yang tidak diizinkan.
4. Setelah patch pendek cocok, perluas hanya pada rentang shot. Jika exposure bergeser, coba **Lighting Correction** seperlunya atau reference frame di pergantian pencahayaan. Bila sistem mengarang pola atau bayangan berkedip tak stabil, ganti menjadi patch manual per segmen atau tandai bahwa plate tidak dapat dibersihkan tanpa sumber lain.

**QA dan perbaikan.** Putar sebelum/sesudah, lalu periksa frame tengah dan ujung mask di 100%. Garis arsitektur harus tetap menyambung; periksa apa yang tertinggal: bayangan, pantulan, “air mendidih” dari tekstur, seams. Jangan menganggap fill terbukti hanya karena satu still terlihat rapi. Jika area yang sudah bersih ikut berubah, sempitkan mask/range atau kembali ke patch dari sumber yang sama.

**Latihan.** Ambil shot 3 detik dinding dengan sebuah benda kecil sesaat menghalangi pola. Kerjakan satu pass patch dari frame kosong dan satu pass CAF pendek; buat keputusan berbasis sambungan motif dan stabilitas temporal, bukan waktu proses saja.

[Sumber Adobe: metode Fill, reference frame, range dan lokasi output](https://helpx.adobe.com/after-effects/desktop/remove-objects-from-your-videos/content-aware-fill.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
