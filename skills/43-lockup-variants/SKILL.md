---
name: 43-lockup-variants
description: "Buat dua varian judul atau logo dari satu precomp menggunakan Essential Properties, sambil menjaga lockup, waktu hold dan varian saudara tetap utuh."
---

# Satu master, dua varian yang tidak saling mengubah

**Keluaran:** dua instance comp dan kartu uji yang menunjukkan properti mana berubah, mana wajib identik. Ini workflow AE untuk varian, bukan permintaan untuk membuat atau memasang MOGRT.

- Pisahkan lapisan logo resmi, precomp reveal, teks editorial, dan tekstur. Di master, **jangan** expose Source Text yang sebenarnya merupakan wordmark resmi. Pakai dua layer teks editorial terpisah bila keduanya punya ritme berbeda. Simpan logo, clear space, posisi akhir, dan rentang hold sebagai bagian yang tidak diedit per instance.
- Pada Essential Graphics, pilih comp sumber. Tambahkan properti yang didukung dan memang diperlukan: Source Text judul, warna isi shape aksen, dan Opacity lapisan finishing. Namai sesuai fungsi. Jika properti tertentu tidak tersedia, catat batas versi; jangan menulis ekspresi atau mengubah master untuk mengakalinya.
- Nest comp yang sama dua kali di comp uji terpisah atau berdampingan untuk review. Ubah Essential Properties pada *instance* B saja. Jangan tekan **Push** ke sumber: perubahan itu dapat menyebar ke instance lain. Periksa A sesudah mengubah B. Jika perlu varian gerak lebih tenang, pendekkan lintasan atau pakai cut sederhana di salinan desain yang disetujui; menurunkan opacity tekstur saja bukan varian reduced motion.
- Gunakan Graph Editor pada gerak judul untuk membuat kedatangan terasa terarah. Jangan memaksa easing pada pergantian visibilitas yang perlu tepat satu frame. Untuk teks panjang, ubah pemenggalan atau ringkas salinan; jangan meremukkan huruf atau mengecilkan logo tetap.

**Latihan | dua versi dari satu unit 3 detik.** A: dua baris “SIGNAL / RELAY”, satu aksen, tanpa grain. B: teks uji “THREE / IN SYNC” dan satu warna aksen lain yang disetujui, tanpa mengubah warna mark. Gunakan satu warna aksen per versi, jangan menumpuk keduanya. Teks hanya untuk latihan, bukan klaim/tagline final tanpa persetujuan. Pertahankan 90 frame pada 30 fps dan rentang baca akhir yang sama.

**QA.** Cek A dan B pada F00, frame selesainya teks, satu frame setelah cut, dan F89; bandingkan potongan logo final dengan sumber. Pastikan A tetap berisi teks awal sesudah B diubah, judul B tidak keluar bidang, logo sama dan huruf tidak tersentuh potongan tepi. Lihat hasil selebar kira-kira 360 piksel untuk memeriksa keterbacaan, bukan sekadar zoom pada monitor desktop. Jika varian B gagal, ubah B, bukan master atau fps.
