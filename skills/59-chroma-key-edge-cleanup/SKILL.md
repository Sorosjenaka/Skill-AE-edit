---
name: 59-chroma-key-edge-cleanup
description: "Buat alpha dari rekaman greenscreen atau bluescreen melalui Keylight; pisahkan noise matte, detail semitransparan, dan spill warna."
---

# Buat matte dari chroma backing sebelum menangani warna tepi

**Pemicu.** Sumber benar-benar direkam di depan backing hijau/biru dan belum memiliki alpha. Jangan jalankan key pada maskot, logo atau PNG ber-alpha yang identitas warnanya harus tetap. Memeriksa interpretasi alpha yang sudah ada adalah langkah berbeda.

1. Duplikat layer di comp kerja tanpa mengubah fps. Buat garbage matte longgar untuk membuang tepi studio, lampu atau backing yang tak relevan; sisakan ruang untuk rambut dan motion blur. Cari tiga frame: backing paling terang, paling gelap dan gerak tercepat. Gunakan **Keylight** untuk mengambil **Screen Colour** dari backing yang representatif dekat subjek, bukan sebuah highlight.
2. Lihat **Screen Matte**. Bersihkan leak gelap di belakang dengan sedikit **Clip Black**, lalu periksa bagian inti yang seharusnya padat sebelum menyesuaikan **Clip White**. Jangan memaksa untaian rambut, kain tipis atau blur menjadi hitam/putih; abu-abu di situ mungkin transparansi yang benar. Bila pencahayaan tidak seragam, pisahkan matte inti dan tepi atau beberapa rentang, alih-alih mencekik seluruh siluet.
3. Nyalakan **Key Cleaner** hanya bila tepi dari key masih berisik. Untuk stack **Keylight → Key Cleaner → Advanced Spill Suppressor**, gunakan preset AE yang didokumentasikan dan cek setting output Keylight pada preset. Aktifkan/desain despill sesudah matte benar. Jika key bagus tetapi sisi pipi masih hijau, itu masalah warna; jangan mengerutkan alpha hanya untuk menghapus hijau.
4. Jangan hapus hijau pada prop atau detail memang hijau; pulihkan dengan mask pelindung yang mengikuti elemen, atau isolasikan daerah itu dengan roto. Perbaiki sumber/buat key lokal jika backing warna dan foreground benar-benar tidak bisa dibedakan.

**QA dan perbaikan.** Lihat alpha, lalu hitam, putih, dan warna latar penempatan. Lulus bila inti tidak transparan, detail blur tidak berderigi saat bergerak, tidak ada leak di luar siluet, dan bagian hijau asli tetap hijau. Jika matte statis bersih tetapi playback berkedip, ulangi cek pada 3 frame uji dan atur matte per rentang; jangan langsung menaikkan degradasi tepi global.

**Latihan.** Rekam satu prop bebas pakai di depan backing hijau dengan satu potongan kain kasar. Bandingkan key dasar, matte bersih, lalu despill. Tunjukkan satu frame di mana warna prop tidak berubah dan satu pasang frame saat serat/blur tetap terbaca.

[Adobe: Keying, garbage matte dan preset](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/keying/keying.html) · [Adobe: Keying effects, urutan Keylight dan Key Cleaner](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/work-with-keying-effects/keying-effects.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
