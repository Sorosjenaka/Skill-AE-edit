---
name: 44-word-beat-title-performance
description: Direction and native After Effects setup for titles whose words must land on specific beats while staying readable. Use for a hook or end card with uneven word timing, not for logo motion or text-effect presets.
---

# 44 · Performa judul: kata, beat, dan hold

**Output:** satu peta timing `frame / kata / fungsi / onset / settled / out`, pilihan setup native, dan satu preview yang bisa dinilai tanpa suara. Pilih satu kata yang membawa makna. Kata lain mendukungnya, bukan bersaing lewat ukuran, efek, dan aksen yang sama.

## Tentukan apa yang bergerak

1. Baca judul diam. Jika urutan baca tidak jelas, perbaiki draf tipografinya dulu. Gunakan onset, saat tulisan sudah terbaca, dan lamanya hold sebagai tiga keputusan terpisah. Onset cepat tidak berarti semua kata harus hilang cepat.
2. Buat tiga state: **persiapan** seperlunya, **kata kunci tepat di beat**, lalu **hold bersih**. Taruh marker AE di beat dari audio yang memang dipakai. Susun gerakan pendek untuk kata kunci, bukan aksen di setiap kata. Untuk end card, hentikan jitter, blur, dan scale setelah judul terbaca.
3. Buka preview tanpa suara. Penonton harus bisa menentukan kata mana yang dibaca dulu. Jika gagal, buang animasi pada kata sekunder sebelum menambah efek. Bandingkan dengan judul diam dan pilih versi yang lebih cepat dibaca.

## Pilih setup native yang tepat

- **Penyapuan organik satu layer:** pada text layer buat `Animate > Position`, tambahkan `Opacity` dalam grup Animator yang sama; coba offset Y sedikit dan Opacity 0% untuk bagian yang dipilih. Di `Range Selector > Advanced` pilih `Based On: Words`. Dengan End 100%, tentukan awal `Start=0%` dan akhir `Start=100%` untuk mengurangi bagian yang dipengaruhi, dari tersembunyi ke settle. Periksa arah dan Eases di preview. Atur hanya satu kontrol utama (Start atau Offset), jangan menggerakkan keduanya tanpa alasan.
- **Beat presisi tidak berjarak sama:** pisahkan kata kunci menjadi layer teks sendiri, atau gunakan selector terpisah. Marker jadi patokan keyframe, bukan mengira tiap kata mendapat jumlah frame sama. Jika satu judul dipecah menjadi beberapa layer, periksa baseline dan kerning di batas kata. Simpan salinan teks utuh sebagai acuan copy.
- **Copy belum final:** jaga Source Text tetap editable. Uji versi dengan label lebih panjang; bila perubahan jumlah kata menggeser timing selector, pakai layer kata kunci terpisah. Visual gramatikal (spasi, tanda baca, ligatur) harus tetap benar.

**Saran kreatif, bukan setting Adobe:** pada latihan 30 fps, mulai dari reveal 4–8 frame, lalu beri waktu baca yang sesuai panjang copy. Ketika masuk ke proyek yang sudah ada, gunakan FPS yang disetujui; jangan mengubah FPS hanya untuk mengikuti angka latihan. Jangan membundel atau mengimpor preset yang tidak diperlukan.

## Gerbang lulus dan koreksi

- Pada latihan, preview timeline di f5/f6/f14/f24/f89. **Lulus** bila RELAY mulai bergerak di f6 (toleransi ±1 frame), judul sudah tajam di f14, dan lockup tidak drift dari f24 sampai f89. Bila onset meleset, pindahkan keyframe pertama ke marker; bila kata memotong sebelum settle, pendekkan offset Y atau sederhanakan easing. Bila masih sulit dibaca tanpa audio, hilangkan gerak kata non-kunci.
- Bagian yang dibaca langsung dari Adobe: contoh seleksi satu kata membatasi kelompok yang terkena efek, dan contoh write-on mengurangi pengaruh opacity dengan menggeser Start. Dicoba sebagai rancangan latihan, bukan hasil uji di mesin AE. Deskripsi uploader [Black Mixture](https://www.youtube.com/watch?v=3f9zD0LGG4Q) mengonfirmasi fokus matte, keyframe, dan Graph Editor; video tidak diputar penuh.

Sumber: [Adobe: Animating text, text animators & range selectors](https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation/animating-text.html) · [Adobe: contoh selector untuk kata tertentu](https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation-examples/examples-resources-text-animation.html).
