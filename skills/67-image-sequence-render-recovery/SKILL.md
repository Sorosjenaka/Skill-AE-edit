---
name: 67-image-sequence-render-recovery
description: "Gunakan untuk meneruskan image-sequence After Effects yang terputus setelah memeriksa integritas frame dan aturan Skip Existing Files."
---

# 67 · Pulihkan render image sequence yang terputus

**Pemicu:** Render panjang berhenti dan sebagian frame sudah ada. **Hasil:** sequence utuh dengan bukti inventaris dan pemulihan; bukan optimasi renderer (68) atau varian platform (43). Pastikan pemilik mengizinkan render dan memakai folder keluaran yang benar sebelum memulai.

## Alur
1. Bekukan versi comp/input dan catat comp, rentang, frame rate yang disetujui, start number, pola nama/padding, format, resolusi, kanal, profil output, dan folder. Jangan mencampur frame dari build, preset, atau pengaturan render berbeda. Audio disimpan sebagai file terpisah jika diperlukan; sequence gambar tidak membawa audio.
2. Inventaris frame yang seharusnya ada dan cocokkan nomor file aktual. Temukan nomor hilang, file nol byte, gagal decode, metadata tidak sesuai, dan file bernama ganda dalam rentang. Verifikasi decode, bukan hanya nama. Untuk menjaga frame asli tetap utuh, gunakan staging pemulihan yang berisi hanya salinan frame valid. Jangan biarkan file korup berada di posisi yang akan dilewati.
3. Di Render Queue pilih Render Settings > Skip Existing Files pada item sequence. Jalankan dengan folder staging yang berisi salinan frame valid serta nama, start number, fps, dan time span yang sama. Jangan memperpendek rentang pada metode ini. Jika mode tak tersedia atau identitas proyek berubah, jangan klaim resume: render ulang versi itu ke folder baru. Jika hanya merender blok terpisah atas kebutuhan lain, verifikasi pemetaan nama frame sampel dulu sebelum menggabungkan.
4. Jalankan kembali inventaris dan decode, lalu impor sequence sebagai satu item di AE dengan Interpret Footage tepat 30.000 fps. Cek frame pertama, terakhir, dan dua sisi tiap lubang yang dipulihkan sebelum assembly. Untuk 24 detik, start file 0000 berarti 720 file, 0000–0719; frame 0720 bukan bagian dari output tersebut.

## Lulus / perbaiki dan uji ulang
0 frame hilang/ganda/tidak dapat didecode; 0 perubahan pada frame salinan valid yang dipertahankan; output sequence 30.000 fps dan durasinya sesuai hitungan. Jika ada seam, bandingkan ulang sumber/profil dan konteks efek temporal. Bila tidak dapat membuktikan kesetaraan, render versi konsisten ke folder baru, jangan tambal dengan freeze frame.

**Latihan:** Siapkan sequence uji 90 frame dengan file 0042 hilang dan 0060 korup. Pulihkan di staging, konfirmasi hanya kedua posisi diperbaiki dan file sehat tetap sama.

**Rujukan:** [Adobe AE: Render Settings dan Skip Existing Files](https://helpx.adobe.com/my_en/after-effects/desktop/render-and-export/basics-of-rendering-and-exporting/basics-rendering-exporting.html), [Adobe AE: impor still-image sequence](https://helpx.adobe.com/after-effects/desktop/import-files/import-still-images/preparing-importing-still-images.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
