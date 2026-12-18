---
name: 54-collect-files-portable-handoff
description: Audit dependency closure for a portable After Effects project copy using Collect Files, report-only preview, and fresh-location relink checks. Not delivery transfer, rendering, or project cleanup.
---

# 54 · Handoff portabel dan dependensi Collect Files

## Kapan dipakai dan keluaran

Gunakan sebelum menyerahkan AEP editable yang harus bisa terbuka dari lokasi baru. Keluaran: salinan terkumpul, laporan footage/proxy/font/efek, catatan link eksternal, dan keputusan siap untuk penerima yang berwenang. Bukan relink satu plate (50), compile kode, atau produksi/render MP4.

Gunakan aset yang disetujui pengguna. Kerjakan diagnosis pada salinan/comp latihan, bukan master. Untuk latihan dan proyek dengan target ini, pertahankan **30 fps dan 16 bpc**; jangan ubah setting proyek produksi untuk menjalankan uji.

## Langkah AE

1. Mulai dari salinan proyek dengan master yang jelas. Pilih hanya comp yang memang diizinkan untuk ikut. Buka File > Dependencies > Collect Files; pilih For Selected Comps untuk scope terbatas, dan Generate Report Only dulu untuk melihat apa yang akan ikut tanpa menyalin media.
2. Periksa daftar: dependensi footage dan nested comp; proxy vs full-res target; nama font/efek dan versi yang dibutuhkan; ekspresi yang merujuk file luar; Dynamic Link/plugin/codec di mesin target. Jangan kirim folder dengan aset lain, cache, secret, atau file font tanpa izin. Tinjau siapa penerima dan cakupan akses sebelum memindah data.
3. Jika pengumpulan diizinkan, collect ke folder baru, bukan di atas proyek sumber. Buka copy dari direktori berbeda dan periksa lokasi footage di Project panel; jangan memutus drive atau memindahkan sumber asli hanya demi tes. Tes terbaik di environment penerima yang tidak punya jalur lama bila diizinkan. Verifikasi none missing, timeline master benar dan contoh frame awal/tengah/akhir cocok. Laporan plugin/font bukan berarti plugin/font ikut dipaketkan.

## Gerbang QA dan cara memperbaiki

Lulus jika proyek copy memakai lokasi paket untuk footage yang diizinkan, tidak ada missing yang tidak didokumentasikan, dan dependensi luar punya langkah pemenuhan terverifikasi atau blocker. Jika gagal, hentikan handoff dan laporkan persis dependensi; jangan tambahkan seluruh home, mengunduh plugin atau membundel font sebagai jalan pintas.

## Latihan asli

Buat comp latihan dengan nested dua shape, footage sintetis kecil yang disetujui, dan proxy latihan. Jalankan report-only dan bandingkan daftar sebelum/berikut pilihan Obey Proxy Settings; buka paket uji copy dari lokasi lain.

## Sumber primer

- [Adobe: Collect Files, scope, report, dan proxies](https://helpx.adobe.com/in/after-effects/desktop/render-and-export/basics-of-rendering-and-exporting/basics-rendering-exporting.html)
- [Adobe: missing footage dan proxy](https://helpx.adobe.com/after-effects/desktop/work-with-footage-items/manage-footage-items/footage-items.html)
