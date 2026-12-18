---
name: 72-day-for-night-subject-sky
description: Ubah shot eksterior siang yang layak menjadi malam dengan hierarki langit, subjek dan sumber cahaya yang bisa dibaca. Bukan LUT biru untuk seluruh film atau pengaturan color management.
---

# Siang menjadi malam tanpa mematikan wajah

**Pemicu:** shot harus terbaca malam tetapi waktu syuting siang. **Masukan:** plate berizin, still acuan malam dengan arah cahaya yang mungkin, satu wajah atau benda cerita utama, serta shot tetangga bila ada. **Keluaran:** comp grade versi baru dengan BASE, SKY, dan SUBJECT yang bisa dinilai terpisah. Jika klip menunjukkan matahari langsung, langit putih tanpa tekstur, atau bayangan siang tajam berlawanan sumber malam, tandai masalah sebelum mengerjakan; crop/reframe, pilih take lain atau usulkan blue hour alih-alih menjanjikan malam fotoreal.

1. Tandai frame paling terang, paling gelap, dan saat subjek melintas horizon. Pada salinan comp, kunci transformasi warna dan fps sumber. Pilih satu alasan cahaya: jendela, pantulan lampu jalan, atau cahaya langit. Catat dari sisi mana datangnya agar arah yang sudah terekam bisa dipertahankan.
2. Pada adjustment layer BASE, turunkan midtone dengan Curves/Exposure sambil mempertahankan pemisahan tekstur di bayangan. Jangan mulai dari Tint biru 100 persen atau cukup menurunkan exposure preview (yang tidak ikut output).
3. Buat adjustment layer SKY dengan mask langit. Tekan highlight dan sedikit saturasi sampai awan tak lagi terasa disinari siang. Bentuk ulang path pada frame ekstrem; pada cabang halus, uji matte terpisah alih-alih feather lebar yang membuat horizon berpendar. Jangan menambahkan bintang bila cerita dan eksposur tidak mendukung.
4. Buat adjustment layer SUBJECT yang dibatasi mask wajah/benda pada sisi yang masuk akal menerima cahaya. Pulihkan pemisahan detail mata atau tangan secukupnya, jaga warna kulit terbaca terhadap langit. Perubahan harus mengikuti gerak dan sisi bayangan; kepala bukan stiker bundar yang lebih terang. Untuk sumber hangat yang benar-benar menyala, gunakan skill 71 terpisah; jangan menerangkan semua jendela.
5. Bandingkan dengan frame acuan sekali dalam warna, sekali sementara tanpa saturasi. Lihat tiga frame dan cut ke shot tetangga pada ukuran penayangan. Bila semua elemen sama gelap, tentukan prioritas cerita lagi, jangan menumpuk Glow atau grain.

**Drill asli:** pilih klip mendung 3–5 detik dengan langit dan jaket bertekstur. Buat varian A dengan satu koreksi global, B dengan BASE/SKY/SUBJECT. Ambil still awal, lintas horizon, akhir. Buat versi grayscale sementara dan mintalah reviewer menunjuk unsur cerita tanpa petunjuk; jika tak ada reviewer, tulis hasil inspeksi sendiri dan jangan mengklaim tes penonton.

**Kriteria latihan:** pada B wajah/benda cerita tetap terbaca pada ketiga still; dua detail nyata yang dipilih sebelumnya (misalnya lipatan dan kerah) belum menyatu jadi hitam; pantau batas terang pada 100% saat subjek melintas horizon, tanpa garis terang baru yang mengikuti tubuh. Jika ada referensi shot tetangga, bandingkan satu area stabil pada kedua sisi cut dengan waveform/Info; toleransi ditetapkan relatif terhadap referensi, bukan angka IRE universal untuk kulit. Jangan “memperbaiki” warna pada nilai numerik jika footage HDR dan transform tampilannya tidak ditentukan. Catat fail dan frame, atau nyatakan apa yang belum dilihat.

**Batas:** 08 menyediakan finishing umum dan skill warna sumber/output menyediakan interpretasi serta tag; di sini hanya layout tonal dan kontinuitas untuk ilusi malam dalam satu shot. Tidak memasang LUT, mengganti working space, atau merender proyek.

**Dasar bukti:** [Video Copilot: Day to Night Conversion](https://www.videocopilot.net/tutorials/day_to_night_conversion/) mengidentifikasi tujuan tutorial konversi dan lampu buatan; yang diperiksa halaman kreator, bukan pemutaran video itu. Mekanika dijustifikasi [Adobe: Curves/Exposure](https://helpx.adobe.com/after-effects/desktop/adjust-colors/work-with-color-correction-effects/color-correction-effects.html) dan [Adobe: adjustment layers bermasker](https://helpx.adobe.com/after-effects/desktop/work-with-layers/create-layers/creating-layers.html). Pemisahan SKY/SUBJECT, latihan, dan batas audit di sini rancangan orisinal; belum diuji di After Effects.

Acuan keputusan gambar: [American Cinematographer — Conrad Hall pada The Professionals, “Darkness at Noon”](https://theasc.com/article/beyond-the-frame-the-professionals/). Dalam artikel, Hall membedakan perlakuan langit dari wajah; sorot kulit bisa hilang ketika koreksi berlebihan. Terapkan prinsip pemisahannya, bukan angka underexposure film atau perlengkapan produksinya, pada footage digital ini.
