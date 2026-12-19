# Indeks belajar After Effects

Mulai dengan satu latihan dan simpan bukti A/B, bukan dengan menumpuk efek. Untuk film pendek, sesuaikan pelajaran dengan masalah shot: gerak, framing, sambungan, komposit, lalu finishing. [Katalog 40–79](README.md) berisi prosedur, latihan, dan kriteria lulus per skill.

Untuk gambar diam, pilih [Puppet 2D, kamera paralaks 2.5D, atau objek 3D](gerak-dan-kedalaman.md) sesuai sisi objek yang perlu tampak.

**Cara membaca status:** *Putar penuh* berarti rentang pemutar berjalan dari awal sampai akhir pada 1×; yang diperiksa adalah frame visual berkala dan takarir bila tersedia, bukan seluruh audio. *Segmen* berarti hanya bagian yang ditulis di tabel diperiksa. *Rujukan tertulis* berarti dokumentasi, halaman kreator, metadata, atau bab diperiksa, bukan pemutaran penuh. *Contoh hasil* menunjukkan hasil, bukan langkah tutorial. Semua latihan paket ini belum dijalankan di After Effects.

## Urutan belajar

| Urutan | Materi dan titik awal | Bukti peninjauan | Praktik setelahnya |
| --- | --- | --- | --- |
| 1. Frame dan cadence | [Adobe: pengaturan komposisi](https://helpx.adobe.com/after-effects/desktop/work-with-compositions/composition-settings/composition-basics.html) | Rujukan tertulis. | Buat [master 16:9 dan varian](horizontal-16-9-guide.md); pertahankan bentuk subjek, timing cut, dan sync sebelum menambah efek. |
| 2. Gerak yang mendarat | [Adobe: Graph Editor](https://video.tv.adobe.com/v/25849/) | Putar penuh 4:07; sekitar 01:54 beralih ke Speed Graph, 02:56–03:00 menunjukkan puncak lambat datang, 03:28–03:31 puncak datang lebih awal. | [Latihan A/B 18 frame](graph-editor-title-easing.md): ubah kecepatan tanpa mengubah keyframe, titik akhir, atau durasi. |
| 3. Judul dan matte | [Adobe: Alpha Track Matte](https://video.tv.adobe.com/v/20105/) | Segmen sekitar 02:15–02:23 dan 03:06–03:10; tekstur beralih dari memenuhi layar menjadi hanya di dalam bentuk huruf. | Gerakkan tekstur di dalam wordmark dan periksa kebocoran saat frame awal, tengah, dan akhir. Untuk hierarki dan keterbacaan, lanjutkan ke [latihan tipografi](typography-90-frame-drill.md). |
| 4. Kontur dan occlusion | [Adobe: mask Pen tool](https://video.tv.adobe.com/v/29250/) | Putar penuh 4:49; sekitar 02:39 path masih terbuka, 02:52 path tertutup. Demo memakai kontur objek diam, bukan layar bergerak. | [70: insert layar dengan occlusion](../../skills/70-live-screen-occlusion/SKILL.md). Periksa siluet yang menutup objek, lalu perbaiki kontur sebelum menambah feather. |
| 5. Sambungan antargambar | [Adobe: custom transitions with masks](https://video.tv.adobe.com/v/20100/) | Putar penuh 4:56; sekitar 01:45 keyframe pertama Mask Path, 03:16 solid menutupi frame. Demo solid warna, bukan hidden cut live action. | [73: hidden cut](../../skills/73-occluder-hidden-cut/SKILL.md). Pastikan occluder menutup frame pada kedua sisi cut; cek ulang jika mengubah rasio gambar. |
| 6. Warna antarshot | [Adobe: konsistensi warna klip](https://video.tv.adobe.com/v/3458088) | Putar penuh 3:48; sekitar 00:55 terlihat scopes, 01:22 perbandingan Reference/Current. Demonstrasinya di Premiere, bukan tutorial tombol AE. | [77: kontinuitas warna di AE](../../skills/77-kontinuitas-warna-antarshot/SKILL.md). Cocokkan dulu swatch netral dan bidang yang sama; jangan ganti perbedaan pencahayaan yang disengaja dengan LUT global. |
| 7. Sambungan suara | [Adobe: contoh J cut dan L cut](https://www.adobe.com/id_id/creativecloud/video/discover/j-cut-and-l-cut.html) | Dua contoh hasil diputar penuh (sekitar 14 dan 17 detik), diperiksa secara visual. Waktu audio dan kualitas crossfade belum diverifikasi. | [79: dialog melewati cut](../../skills/79-dialogue-bridge-j-l-cut/SKILL.md). Dengarkan transisi dengan mata tertutup, lalu cek sync gambar dan suara pada kadar dengar normal. |

## Jalur film pendek

| Masalah shot | Mulai dari | Rujukan utama |
| --- | --- | --- |
| Harus mengganti layar, meniru spill lampu, atau mengubah siang menjadi malam | [70 layar](../../skills/70-live-screen-occlusion/SKILL.md), [71 lampu praktis](../../skills/71-practical-light-spill/SKILL.md), [72 siang ke malam](../../skills/72-day-for-night-subject-sky/SKILL.md) | Untuk cahaya dan grade, [Adobe: Curves dan Exposure](https://helpx.adobe.com/after-effects/desktop/adjust-colors/work-with-color-correction-effects/color-correction-effects.html) adalah bacaan. [Video Copilot: Day to Night](https://www.videocopilot.net/tutorials/day_to_night_conversion/) adalah halaman kreator yang diperiksa, bukan video yang diputar penuh. |
| Sambungan gambar terlihat, refleksi tidak menyatu, atau insert tampak terlalu tajam atau melayang | [73 hidden cut](../../skills/73-occluder-hidden-cut/SKILL.md), [74 refleksi kaca](../../skills/74-window-reflection-composite/SKILL.md), [75 kecocokan lensa](../../skills/75-lens-response-for-inserts/SKILL.md), [76 kontak prop](../../skills/76-prop-to-surface-contact/SKILL.md) | Untuk 74–76, mulai dari dokumentasi [blending modes](https://helpx.adobe.com/after-effects/desktop/work-with-layers/work-with-layer-blending-modes/blending-modes-layer-styles.html), [distort effects](https://helpx.adobe.com/after-effects/desktop/apply-effects-and-animation-presets/list-of-effects/distort-effects.html), dan [Camera Lens Blur](https://helpx.adobe.com/after-effects/desktop/apply-effects-and-animation-presets/list-of-effects/blur-sharpen-effects.html). Belum ada pemutaran tutorial khusus ketiga modul itu. |
| Warna meloncat, highlight perlu karakter film, atau cut memutus ambiens | [77 warna](../../skills/77-kontinuitas-warna-antarshot/SKILL.md), [78 halation](../../skills/78-halation-tepi-highlight/SKILL.md), [79 J/L cut](../../skills/79-dialogue-bridge-j-l-cut/SKILL.md) | [Demo pembuat Dehancer](https://vimeo.com/976582481), putar penuh sekitar 22 detik: sekitar 00:05 tepi highlight tampak merah; 00:11–00:14 sebarannya meluas. Ini contoh hasil plugin, bukan instruksi menu AE native. |

### Jika perlu tracking 3D atau green screen

- [Adobe: 3D Camera Tracker](https://video.tv.adobe.com/v/20106/): segmen sekitar 03:17–03:24 menunjukkan titik solve dan Ground Plane/Origin; sekitar 03:50 terlihat layer teks dan kamera hasil track. Lanjut [62: solve kamera footage](../../skills/62-live-footage-camera-solve/SKILL.md).
- [Adobe: Keylight](https://video.tv.adobe.com/v/20108/): segmen sekitar 01:51–02:02 menunjukkan Screen Matte dan kontrol Clip Black/White. Lanjut [59: bersihkan edge chroma key](../../skills/59-chroma-key-edge-cleanup/SKILL.md).
- Untuk logo, kinetic type, grain, serta Essential Graphics, lihat [catatan lima kanal](reference-notes-40-43.md). Hanya identitas unggahan dan bab yang ditandai diverifikasi lewat metadata; tidak ada klaim menonton kelima video penuh.

Sumber ditautkan ke kreator atau dokumentasi aslinya. Tidak ada salinan video, project file tutorial, transkrip, caption, atau aset yang dibundel.
