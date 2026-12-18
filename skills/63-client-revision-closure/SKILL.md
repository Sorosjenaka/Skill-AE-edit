---
name: 63-client-revision-closure
description: "Gunakan ketika catatan klien bertimestamp perlu dipetakan ke versi After Effects serta ditutup dengan bukti dan persetujuan yang terpisah."
---

# 63 · Penutupan revisi bertimestamp

**Pemicu:** Beberapa putaran catatan tersebar di video review atau chat, dan versi yang dirujuk belum tentu sama. **Hasil:** log revisi per ID dan paket pembanding untuk persetujuan, bukan keputusan kreatif awal (01) atau pembuatan master.

## Alur
1. Bekukan salinan review sebagai versi acuan. Catat nama komposisi, ID versi review, durasi, awal tampilan timecode, dan frame rate yang disetujui untuk proyek. Jangan anggap timestamp review sama dengan timecode comp: rekam pasangan frame pembuka yang sama pada keduanya, lalu cek pasangan menjelang akhir. Jika versi sudah berubah panjang, cocokkan shot/aksi yang terlihat, bukan offset global.
2. Buat satu baris per permintaan: ID | versi asal | frame/rentang dan shot | perubahan spesifik | PIC | bukti | status. Tandai konflik atau catatan ambigu sebagai “perlu keputusan”; gabungkan duplikat dengan tautan ke ID induk tanpa menghapus jejak. Untuk review Frame.io yang sudah tersedia dan diizinkan, komentar bisa disinkronkan ke timeline lewat panel Frame.io V4; alternatif lokal: marker comp dan log teks. Tidak perlu mengunggah atau mengundang siapa pun untuk merapikan catatan.
3. Kerjakan revisi pada versi baru dengan izin yang berlaku. Bandingkan frame sasaran, satu frame sebelum/sesudah batas, dan area yang tidak diminta. Catat bukti berdampingan atau frame rentang lama/baru. Pisahkan “siap direview” dari “disetujui”; approval hanya dicatat bila ada persetujuan yang benar-benar diterima.

## Lulus / perbaiki dan uji ulang
100% catatan punya ID dan status; 0 “disetujui” tanpa bukti persetujuan; 0 konflik dibuang diam-diam. Jika rujukan salah frame, cari dulu versi review yang benar, cocokkan ulang dua titik atau per shot, lalu cek ulang seluruh baris yang terdampak.

**Latihan:** Dua komentar menyebut 00:04 tetapi satu dari v02 dan satunya v03, setelah intro bertambah 12 frame. Petakan ke dua frame sumber yang tepat dan tunjukkan satu keputusan yang masih menunggu.

**Rujukan:** [Adobe After Effects: Frame.io dan sinkronisasi komentar](https://helpx.adobe.com/after-effects/desktop/collaboration-with-others/frame-io/collaborate-using-frame-io.html).

**Guard produksi:** Untuk latihan comp AE gunakan 30 fps dan 16 bpc; pada proyek produksi pertahankan cadence dan spesifikasi master yang disetujui. Uji di salinan/comp terpisah menggunakan hanya aset yang disetujui; jangan ubah proyek utama atau bagikan aset dari langkah latihan.
