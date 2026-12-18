# Master horizontal 16:9 untuk film pendek

Pakai panduan ini untuk menyusun komposisi horizontal di After Effects atau mengadaptasi edit campuran landscape dan portrait. Ini panduan memilih langkah kerja, bukan skill baru, preset, atau rekomendasi untuk mengubah proyek yang sedang terbuka.

## 1. Tetapkan master dan varian

- Buat **1920 × 1080** untuk master HD atau **3840 × 2160** untuk UHD, dengan **Square Pixels (1.0)**. Pilih ukuran berdasarkan brief dan ketajaman sumber; kanvas UHD tidak membuat footage HD menjadi detail UHD. Cek batas pembesaran dengan [48: sampling raster](../../skills/48-raster-sampling-and-scale-budget/SKILL.md).
- Catat frame rate editorial yang sudah disetujui, durasi, dan timecode awal. Pertahankan cadence sumber sesuai maksudnya dan timeline sesuai master: 23,976 bukan 24, dan 29,97 bukan 30. Pada footage campuran, jangan mengubah Interpret Footage, mengaktifkan frame blending global, atau menjadikan 60 fps sebagai cara otomatis agar tampak mulus. Periksa cadence, durasi, dan sinkronisasi hasil konversi ketika format pengiriman memang memerlukannya.
- Pertahankan master dan media sumber. Buat komposisi output terpisah untuk 16:9 dan, bila diperlukan, salinan output 9:16; referensikan precomp sumber yang stabil. Jangan edit isi precomp bersama hanya untuk satu varian: duplikasi cabang yang perlu komposisi ulang. Catat versi dan in/out pada [65: conform dan handle](../../skills/65-shot-handle-timecode-conform/SKILL.md).

## 2. Atur per shot, bukan satu crop untuk seluruh video

1. Tandai fokus, ruang di depan arah pandang atau langkah, garis horizon, bagian tubuh/props yang tidak boleh terpotong, dan ruang kosong untuk teks. Di shot dialog atau aksi, biarkan ruang di sisi yang akan diisi pandangan/gerakan, kecuali framing sempit memang disengaja. Bandingkan dua frame di sekitar setiap cut supaya mata penonton tidak kehilangan titik fokus.
2. Coba transform **Scale seragam X/Y** dan Position per shot sebelum menambah pan. Gunakan keyframe reframe hanya bila subjek keluar dari daerah aman, bukan untuk mengejar tiap gerak. Sisakan ruang untuk judul, kredit dan subtitle; panduan platform menentukan margin final, bukan satu angka universal.
3. Untuk sumber 9:16, jangan langsung pilih *Fill*. Frame portrait 1080 × 1920 yang dipotong menjadi 16:9 dengan lebar penuh hanya mempertahankan sekitar **608 piksel tinggi (32%)**. Kepala atau gesture bisa hilang; pembesaran tersebut juga tidak menambah detail. Pilih **fit** dengan matte samping yang disengaja, ganti dengan **cutaway landscape** yang sah, atau isi sisi dengan **plate asli atau berlisensi dan cocok dengan adegan**. Jangan menciptakan kejadian, detail, atau konteks yang tidak terekam. Bila layar penuh wajib dan tidak ada shot lebar yang aman, tandai kebutuhan sumber baru. Jangan regangkan, cerminkan, atau blur sisi secara otomatis.
4. Tata ulang grafis di komposisi tujuan: gunakan [44: ritme judul](../../skills/44-word-beat-title-performance/SKILL.md) dan [46: uji baca di layar kecil](../../skills/46-small-screen-title-optical-qa/SKILL.md). Atur ulang anchor, area teks, dan garis baca untuk masing-masing rasio; jangan sekadar mengecilkan desain portrait.

## 3. Beri pekerjaan ke modul yang tepat

| Kebutuhan setelah reframe | Rute |
| --- | --- |
| Insert layar atau tangan melintas | [70: layar di balik occluder](../../skills/70-live-screen-occlusion/SKILL.md) menyatukan insert, masking, dan plate. Jika solvenya tidak valid, gunakan [57: track planar](../../skills/57-mocha-planar-corner-pin/SKILL.md) dan [58: matte occluder](../../skills/58-roto-brush-occluders/SKILL.md). |
| Lampu, suasana malam, refleksi atau cahaya di tepi | [71: spill lampu praktis](../../skills/71-practical-light-spill/SKILL.md), [72: pisahkan subjek vs langit untuk day-for-night](../../skills/72-day-for-night-subject-sky/SKILL.md), [74: refleksi kaca](../../skills/74-window-reflection-composite/SKILL.md), [78: halation di tepi highlight](../../skills/78-halation-tepi-highlight/SKILL.md). |
| Cut tertutup foreground | [73: hidden cut](../../skills/73-occluder-hidden-cut/SKILL.md); cek tepi frame lebar sebelum, saat, dan setelah tertutup. Frame portrait yang sepenuhnya tertutup belum tentu memiliki cakupan di sisi kiri-kanan 16:9. |
| Kamera dan kontak permukaan | Pertahankan track, matte, bayangan kontak, dan footage dalam ruang koordinat yang sama; reframe hasilnya bersama. Pakai [62: solve kamera](../../skills/62-live-footage-camera-solve/SKILL.md) bila diperlukan, [75: respons lensa](../../skills/75-lens-response-for-inserts/SKILL.md) untuk insert, dan [76: kontak prop ke permukaan](../../skills/76-prop-to-surface-contact/SKILL.md). Jika framing membuat tepi komposit baru terlihat, perbaiki di precomp, bukan dengan menyembunyikannya lewat zoom global. |
| Kesinambungan di cut | [77: kontinuitas warna antarshot](../../skills/77-kontinuitas-warna-antarshot/SKILL.md) untuk shot yang bersebelahan, [79: J/L cut](../../skills/79-dialogue-bridge-j-l-cut/SKILL.md) untuk jembatan dialog atau ambience. Jangan ubah timing suara hanya karena komposisi lebih lebar. |

## 4. Latihan dan batas lulus

Buat komposisi latihan **1920 × 1080, 30 fps, tiga detik, 90 frame (f0–89)**. Gunakan dua gambar buatan sendiri: shot lebar dengan subjek bergerak ke kanan (f0–29), shot portrait dengan subjek mengangkat tangan dekat batas atas (f30–59), lalu kembali ke shot lebar dengan judul menempati ruang kosong di depan arah gerak (f60–89). Pasang bunyi klik atau tanda sync di f60; jika mendemokan prelap, tambahkan bunyi kedua di f56 dan catat bahwa ia disengaja.

- **Dimensi dan timing:** file proof melaporkan 1920 × 1080 dengan piksel 1.0, 30 fps dan 90 frame; f0, f29–30, f59–60, f89 serta satu frame ekstrem per shot cocok dengan daftar cut. Bunyi sinkron f60 terdengar pada frame yang sama saat dicek dengan waveform; prelap tetap mulai f56 bila dipakai.
- **Komposisi:** pada semua frame ekstrem, kepala, tangan dan area yang telah ditandai tidak terpotong. Bandingkan shot portrait versi Fill dan Fit; pertahankan versi yang lolos kriteria, bukan versi yang sekadar memenuhi kanvas. Bentuk bulat uji tetap bulat tanpa regangan.
- **Grafis dan komposit:** pada preview 480 × 270 (25% dari HD), judul bisa dibaca selama hold dan tidak menutup subjek. Tidak ada kebocoran matte di tepi komposisi atau lompatan posisi insert tepat saat cut; jika memakai insert uji, bandingkan dengan marker kontak pada awal, tengah, akhir shot (target maksimal **2 piksel HD** untuk latihan ini).
- **Varian:** buka kembali master lama dan varian portrait; tidak ada perubahan timing, source link, atau layout tak disengaja. Putar proof dalam kecepatan normal sebelum memberi status lulus.

Panduan dan latihan ini belum dijalankan di After Effects sebagai bagian dari paket. Rujukan: [Adobe: pengaturan komposisi](https://helpx.adobe.com/after-effects/desktop/work-with-compositions/composition-settings/composition-basics.html), [Adobe: interpretasi footage dan rasio piksel](https://helpx.adobe.com/after-effects/desktop/work-with-footage-items/import-and-interpret-footage-items/importing-interpreting-footage-items.html).
