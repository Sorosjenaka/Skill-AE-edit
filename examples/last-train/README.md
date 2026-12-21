# Kereta Terakhir

[Putar atau unduh MP4 dengan suara](https://raw.githubusercontent.com/Sorosjenaka/Skill-AE-edit/main/examples/last-train/last-train.mp4) · [Rencana beat](adaptation_plan.json) · [Skrip AE](build.jsx)

![Kereta melintas di depan kota dan bulan](frame-225.jpg)

## Pertanyaan edit

Bagaimana menunjukkan kereta hampir berangkat tanpa narator? Tunjukkan jam, perdengarkan bel, lalu pindahkan penonton ke luar. Lingkaran jam dan bulan berpusat di koordinat yang sama. Arah kereta mengikuti panah peron.

| Frame master | Pilihan | Yang perlu diperiksa |
| --- | --- | --- |
| 0–77 | Tahan peron. Jarum bergerak per detik. | Apakah mata menemukan jam setelah melihat tanda peron? |
| 78–89 | Bel mulai 12 frame sebelum gambar berubah. | Apakah terdengar bahwa sesuatu akan datang? |
| 90–134 | Potong dari jam ke bulan. | Apakah mata langsung melihat bulan tanpa harus mencarinya? |
| 135–209 | Gerbong masuk dari kiri. Judul naik di belakangnya. | Apakah gerakan menghalangi teks terlalu lama? |
| 210–311 | Judul berhenti, kereta meninggalkan layar, kota melambat. | Apakah judul bisa dibaca sekali? |
| 312–359 | Tahan frame dan biarkan nada terakhir meluruh. | Coba versi lebih pendek. Periksa apakah akhir terasa terpotong. |

## Buka di After Effects

1. Ambil folder ini secara utuh. Jaga `art/`, `sound.wav`, `tracks.jsxinc` dan `build.jsx` tetap berdampingan.
2. Buka proyek kosong. Pilih **File → Scripts → Run Script File…** lalu pilih `build.jsx`.
3. Periksa komposisi 1280 × 720, 30 fps, 12 detik. Skrip membuat folder proyek baru, sepuluh layer gambar, satu mix stereo dan enam marker. Setiap eksekusi membuat komposisi baru. Simpan proyek dengan nama pilihanmu.
4. Untuk uji A/B, duplikat komposisi dan geser keyframe kemunculan layer `title` enam frame lebih awal. Pertahankan audio. Bandingkan saat gerbong melintas pada kecepatan normal.

Posisi, rotasi, opasitas dan waktu layer bisa diubah. Huruf sudah menyatu pada PNG. Ganti layer `title` dengan teks asli AE untuk mengubah kata. Audio adalah satu mix. Menggeser seluruh WAV juga akan menggeser detik jam dan roda.

## Berkas dan pengujian

Ilustrasi prosedural dan audio sintetis orisinal. MP4 dirender dengan Python dan FFmpeg memakai aset dan data gerak yang sama dengan JSX. Setiap baris keyframe di `tracks.jsxinc` berisi nomor frame, posisi kiri, posisi atas, rotasi dalam derajat dan opasitas persen. Batas akhir layer eksklusif.

Video H.264 dan AAC 48 kHz stereo diperiksa melalui pemutaran, FFprobe dan analisis cut. Skrip impor diuji dengan simulasi API di Node. Hasil langsung di After Effects belum diverifikasi. Perbedaan sampling subpiksel dan warna dapat memengaruhi hasilnya.
