---
name: 76-prop-to-surface-contact
description: "Membumikan prop komposit di atas permukaan nyata lewat contact patch, cast shadow dan pantulan warna lokal di bawah objek; tidak merelighting adegan."
---

# Prop benar-benar menapak pada permukaan
**Pakai saat**: objek sudah sesuai perspektif dan gerakan, tetapi tampak melayang. Hasil: tiga kontrol terpisah untuk kontak, bayangan jatuh, dan bounce warna permukaan pada prop. Jangan memaksa bayangan jika plate overcast tidak menampilkannya.

**Masukan.** Plate lantai/meja, prop ber-alpha, bentuk tapak, cue arah cahaya dari objek di plate. Jika ada pakai referensi prop fisik yang menapak di permukaan sama dan clean plate, tanpa mengubahnya. Kamera bergerak? Bidang permukaan harus sudah ter-track (#57/#62).

## Prosedur
1. Tandai titik penyangga sebenarnya (kaki, tepi alas, bukan pusat bounding box). Pastikan base sudah bertemu bidang menurut perspektif. Jangan menutupi gap geometri dengan bayangan lebar. Pada layer di atas plate dan di bawah objek, gambar **contact patch** mengikuti bentuk tapak; beri falloff pendek dari tepi sentuh dan gunakan Multiply/opacity secukupnya agar tekstur meja masih terlihat.
2. Pada layer terpisah buat **cast shadow** ke arah yang didukung oleh acuan nyata. Sempit/tajam dekat titik kontak dan bisa makin lebar/lembut menjauh; mask feather variabel atau dua zona terpisah dapat mengendalikan arah dan penumbra. Mask hanya permukaan penerima: bayangan tidak melintasi udara, tepi meja atau bidang vertikal tanpa perubahan bentuk. Jangan pakai salinan siluet/drop-shadow seragam untuk mewakili seluruh geometri 3D.
3. Jika prop opak dan permukaan berwarna terang, masukkan sedikit **bounce** hanya pada sisi bawah prop yang menghadap permukaan. Gunakan adjustment Curves/Tint pada duplikat prop atau precomp prop yang ber-alpha, dibatasi mask ber-feather di bagian bawah. Ambil arah warna dari bagian permukaan yang tidak terklip; pertahankan tekstur/shading prop. Jangan tint satu frame, atau bounce di sisi yang terkena key paling kuat tanpa referensi.
4. Untuk prop yang terangkat, patch kontak rapat hanya selama bagian tertentu benar-benar menapak. Saat gap membesar, hilangkan komponen kontak keras dan cek referensi cast shadow yang bisa tetap terlihat namun terpisah. Jika kamera bergerak, parent guide/patch ke solusi bidang yang sama; jangan menambal slip dengan blur.
5. Toggle setiap komponen sendiri, lalu uji dengan/ tanpa warna. Apabila warna satu-satunya alasan prop terasa tertanam, perbaiki bentuk dan nilai terang gelap lebih dahulu. Jika plate tak memberi referensi arah atau warna, pilih kontak halus dan hilangkan bayangan panjang/bounce spekulatif.

## Latihan dan kriteria lulus
Fixture 1080p: prop sederhana dengan dua kaki di atas bidang amber, satu kaki terangkat 6 frame lalu menapak lagi. Pada tiga pose simpan view callout: kaki yang menapak tidak menyisakan gap >1 px pada fixture; patch rapat hilang pada kaki yang terangkat tapi tetap di kaki satunya; cast shadow mengarah seperti benda acuan dan tidak keluar matte meja. Toggle bounce: area atas prop dan background tetap sama (≤1 tingkat kode untuk fixture 8-bit), underside berubah sedikit dan detailnya terbaca. Periksa drift pada awal/tengah/akhir. Bila sumber tidak menunjukkan kontak riil, jangan klaim lulus; minta solve layout atau framing baru sebelum finishing.

**Batas.** Bukan animasi lampu interaktif (#71), keying (#59), atau lighting design global. Hanya relasi prop–receiver.
**Sumber/bukti.** [Adobe: Perspective effects](https://helpx.adobe.com/sg/after-effects/desktop/apply-effects-and-animation-presets/list-of-effects/perspective-effects.html), [Adobe: blending modes](https://helpx.adobe.com/after-effects/desktop/work-with-layers/work-with-layer-blending-modes/blending-modes-layer-styles.html). Referensi mendukung alat; pembagian tiga komponen, latihan dan toleransi dibuat untuk skill ini. Belum ada playback khusus kontak atau uji AE.

**Batas terhadap paket inti.** Router 00–39: #22/#26 memberi bayangan grafis/pencahayaan buatan; modul ini merekonstruksi kontak penyangga fisik pada plate.

Jika bagian 3D sudah memasok shadow-catcher pass, cek dahulu apakah pass tersebut menyimpan pencahayaan tidak langsung: jangan menambahkan gelap kontak atau bounce manual dua kali. [Dokumentasi Cycles: Shadow Catcher](https://docs.blender.org/manual/en/4.4/render/cycles/object_settings/object_data.html). Ini opsi serah-terima pass, bukan kewajiban membuka Blender.
