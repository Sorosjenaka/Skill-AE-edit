---
name: 45-font-pairing-source-and-license
description: Choose and document font roles for After Effects titles and labels; compare one-family and two-family pairs, check glyph coverage and font rights before editable handoff. Not a font installer or kinetic-animation preset.
---

# 45 · Font: pasangan, hierarki, dan lisensi

**Output:** dua spesimen layout diam yang memakai copy nyata, keputusan head/body/label, sumber resmi serta status izin, dan fallback siap dicek. Mulai dari font brand yang disetujui bila ada. Huruf pada logo resmi bukan judul biasa: pertahankan aset logo, jangan mengetik ulang dengan font yang mirip.

## Bangun hierarki sebelum mencari font baru

1. **A (default):** satu keluarga, dua peran. Headline Bold/Semibold dengan bentuk karakter tegas; nama, label, dan tagline dengan Regular/Medium untuk membedakan fungsi. Mulai dengan ukuran dan bobot, bukan tiga keluarga.
2. **B (jika A terlalu datar):** beri display atau serif karakter tertentu satu tugas saja; pasangkan dengan sans yang punya counter terbuka untuk teks kecil. Pasangan harus punya kontras peran yang jelas tetapi proporsi yang tidak saling bertabrakan. Contoh untuk uji optik, bukan syarat: IBM Plex Serif untuk judul editorial + IBM Plex Sans untuk label, atau cukup Plex Sans dengan dua bobot. Contoh bukan jaminan sudah terpasang atau cocok dengan brand.
3. Samakan **tinggi optik**, bukan sekadar angka ukuran: bandingkan bentuk huruf kecil, tinggi kapital, ketebalan stroke, dan ruang antarbaris. Uji nama terpanjang serta `Malam • Cahaya • 01 / 10% • é · ’`; tambahkan contoh bahasa yang memang ada di naskah. Cek pemisah, diakritik, angka, descender, dan glyph fallback. Untuk kolom angka yang harus sejajar, cek apakah font punya tabular figures.
4. Pilih versi yang tetap jelas saat gambar diperkecil. Jika mengganti font, ulangi cek line break, lebar, dan safe margin; ukuran point yang sama tidak menjamin ukuran visual sama. Hindari sintetis bold jika desain mengandalkan detail stroke atau outline.

## Gerbang lulus dan koreksi

Di AE, buat kedua spesimen dalam comp latihan dengan kotak teks dan kamera yang sama. Pilih layer lewat Type Tool, catat keluarga dan style dari panel Character, lalu bandingkan pada lebar tampilan 360 px. **Lulus** bila satu kali lihat sudah jelas mana judul dan label, tidak ada glyph hilang atau wrap tak disengaja, dan peran font punya sumber serta status izin yang tercatat. Jika hierarki terlalu mirip, perjelas ukuran/bobot dan coba lagi. Jika glyph jatuh ke fallback atau izinnya tidak jelas, ganti dengan keluarga yang sudah tersedia dan berizin lalu ulangi kedua tes.

## Catat sumber, bukan sekadar nama file

`peran | keluarga | style/bobot/axis | URL resmi | lisensi/aktivasi | izin video | cara editor lain mengakses | fallback`

- **Render final vs AEP editable berbeda.** Adobe Fonts mengizinkan penggunaan font layanannya pada video menurut ketentuan Adobe; jangan menganggap itu izin mengirim file font. Untuk edit hidup, kolaborator perlu akses/aktivasi atau lisensinya sendiri. Jika haknya tidak jelas, pakai alternatif resmi dan periksa ulang desain.
- Untuk font open-source, cek lisensi **paket versi yang dipakai** dari foundry/repo resmi. OFL memiliki syarat bila font didistribusikan atau dimodifikasi; jangan samakan “gratis diunduh” dengan “bebas dipaketkan”. Paket modul ini hanya menyertakan tautan, bukan file font. Tidak perlu mengunduh font jika yang sudah disetujui tersedia.

Sumber: [IBM Design Language: typeface dan subfamili Plex](https://www.ibm.com/design/language/typography/typeface/) · [USWDS: ukuran optik, karakter, dan typesetting](https://designsystem.digital.gov/design-tokens/typesetting/overview/) · [Adobe Fonts: lisensi video dan handoff](https://helpx.adobe.com/fonts/web/font-licensing/font-licensing.html) · [SIL Open Font License FAQ](https://openfontlicense.org/ofl-faq/).
