---
name: 49-import-alpha-interpretation
description: Diagnose straight or premultiplied transparency when imported footage shows a halo before effects in After Effects. Use Interpret Footage instead of masking off silhouette pixels. Not encoded-edge QA.
---

# 49 · Diagnosis alpha di pintu masuk

## Kapan dipakai dan keluaran

Gunakan jika fringe muncul pada sumber transparan sebelum grading, kompresi, atau efek. Keluaran: jenis alpha, warna matte bila premultiplied, dan A/B pada latar netral gelap/terang. Jangan ambil alih 42 yang diagnosisnya dimulai dari video sudah di-encode.

Gunakan aset yang disetujui pengguna. Kerjakan diagnosis pada salinan/comp latihan, bukan master. Untuk latihan dan proyek dengan target ini, pertahankan **30 fps dan 16 bpc**; jangan ubah setting proyek produksi untuk menjalankan uji.

## Langkah AE

1. Buat comp sementara dan import satu copy uji footage yang sama. Isolasi plate tanpa efek, adjustment layer atau blur. Lihat alpha dan komposit warna terhadap latar gelap serta terang, terutama piksel semi-transparan (rambut, kabut, ujung kain).
2. Di Project panel gunakan File > Interpret Footage > Main. Bandingkan Straight – Unmatted dengan Premultiplied – Matted With Color sesuai metadata atau petunjuk pembuat file; jika premultiplied, pakai warna matte sumber yang benar. Jangan bergantung pada Guess jika hasil dua latar tidak konsisten. Interpretasi item mempengaruhi semua pemakai item itu; lakukan A/B pada dua impor terpisah.
3. Koordinasikan dengan 51 jika perbedaan juga tampak pada area opak. Jika RGB sudah terkontaminasi sementara alpha terlihat benar, jangan menipiskan matte untuk menutupi tepi. Minta ulang ekspor straight atau premult dengan warna matte diketahui. Koreksi fringe hanya pada salinan setelah menyimpan baseline.

## Gerbang QA dan cara memperbaiki

Lulus jika tidak ada cincin berwarna yang berubah mencolok antara dua latar dan area semitransparan tetap utuh di Full Resolution. Jika gagal di dua interpretasi, tolak plate sebagai alpha tidak pasti sampai mendapat sumber bersih; jangan mengubah seluruh proyek.

## Latihan asli

Buat logo geometris contoh bertepi lembut milik sendiri dengan dua ekspor ber-alpha, straight dan premult. Salah-interpretasikan satu impor lalu pulihkan; bandingkan pinggir kiri pada latar terang dan gelap.

## Sumber primer

- [Adobe: Straight dan premultiplied alpha, Interpret Footage](https://helpx.adobe.com/after-effects/desktop/work-with-footage-items/import-and-interpret-footage-items/importing-interpreting-footage-items.html)
