# Catatan studi: lima kanal, lima keputusan edit

Tautan menuju unggahan kreator. Judul tautan di bawah menyebut **topik** agar mudah dicari, bukan transkrip. Identitas unggahan dan bab yang diberi waktu diperiksa lewat metadata publik; tidak ada klaim telah menonton kelima video dari awal sampai akhir. Tidak ada video, caption, thumbnail, transkrip, audio, atau project file kreator yang disalin ke paket. Latihan, rentang frame, rancangan adegan latihan dan kriteria lulus di sini adalah usulan baru.

| Kanal dan bagian yang relevan | Praktik orisinal untuk adegan latihan | Cara mengujinya |
|---|---|---|
| **Ben Marriott** · [bab animasi logo, 42:55](https://www.youtube.com/watch?v=jFbRZZmMW7c&t=2575s) | Pisahkan gerak yang memulai reveal dari saat logo menetap. Sumberkan arah gerak dari lencana karakter, bukan dari template. **Skill 40.** | Pada hold akhir, blink-compare siluet dengan file mark resmi pada skala dan posisi sama. |
| **School of Motion** · [pemakaian kreatif track matte, 03:07](https://www.youtube.com/watch?v=rvAXZl8Ypus&t=187s) | Pakai alpha logo sebagai jendela untuk sapuan pada precomp terpisah; akhiri dengan file logo utuh. **Skill 40/42.** | Uji bagian huruf yang berlubang pada latar terang dan gelap. |
| **Black Mixture** · [kinetic typography di After Effects](https://www.youtube.com/watch?v=3f9zD0LGG4Q) | Mulai baris kedua 3 frame sesudah baris pertama pada **latihan** 30 fps; bandingkan dengan masuk serentak. Atur perlambatan di Graph Editor agar posisi akhir dapat dibaca. **Skill 41/43.** | Putar tanpa suara di ukuran kecil. Penonton mestinya tahu kata mana dibaca dulu, bukan hanya melihat dua garis bergerak. |
| **Texturelabs** · [film damage, bab grain 07:59](https://www.youtube.com/watch?v=pIr64mLJtdU&t=479s) | Uji penambahan grain tipis hanya di latar vs tanpa grain. Tekstur film rusak dan flicker bukan syarat identitas karakter latihan. **Skill 42.** | Setelah encode, apakah bidang gelap pecah atau detail mata tertutup? Bila ya, pilih versi bersih. |
| **7 Minute AE Tutorials** · [Essential Graphics](https://www.youtube.com/watch?v=zVx7SpUSFqs) | Expose teks editorial, warna aksen dan intensitas finishing dari master; ubah hanya instance B. **Skill 43.** | A harus tetap sama. Waktu hold dan bentuk logo tidak boleh berubah meski teks B lebih panjang. |

## Rujukan implementasi AE

- [Adobe: Track Mattes and Traveling Mattes](https://helpx.adobe.com/after-effects/desktop/work-with-transparency-and-compositing/work-with-track-mattes-and-traveling-mattes/track-mattes-and-traveling-mattes.html). Pilih sumber matte dari kontrol Track Matte pada layer target. Alpha menilai transparansi; luma menilai terang–gelap. Ikuti UI versi yang dipakai, bukan urutan layer dari tutorial lama.
- [Adobe: Work with Essential Properties](https://helpx.adobe.com/after-effects/desktop/motion-graphics/essential-properties/essential-properties.html). Override pada instance berbeda dari mengubah sumber lewat Push. Untuk dua varian, cek perubahan tetap lokal pada instance.
- [Peta departemen publik, versi yang diaudit](https://github.com/Sorosjenaka/Skill-AE-edit/blob/2841616949ed476e723cf77953c11552e84c8182/ae_studio_40dept/00-core-sdk-and-linter/MASTER_ROUTER_40.md#L56-L98). Audit hanya membandingkan katalog publik.
