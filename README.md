# AE Studio · Human Video Edit

**After Effects · 30 fps · Codex, Antigravity, Claude Code**

Mulai dari apa yang harus dirasakan penonton. Susun potongan kasar, dengarkan sambungannya, lalu pilih modul After Effects yang membantu adegan itu.

[![Kereta Terakhir — pratinjau tanpa suara. Klik untuk membuka MP4 bersuara.](examples/last-train/preview.gif)](https://raw.githubusercontent.com/Sorosjenaka/Skill-AE-edit/main/examples/last-train/last-train.mp4)

**[▶ Buka video dengan suara · MP4, 12 detik](https://raw.githubusercontent.com/Sorosjenaka/Skill-AE-edit/main/examples/last-train/last-train.mp4)** · [Buka latihan di AE](examples/last-train/) · [Lihat 22 referensi](skills/human-video-edit/references/keputusan.md)

## Dengarkan detik 2,6

Bel kereta berbunyi saat jam masih terlihat. Dua belas frame kemudian, jam berganti menjadi bulan di posisi yang sama. Telinga sudah menunggu kereta sebelum mata melihatnya. Coba putar sekali lagi tanpa suara.

| 01 · Tunggu | 02 · Sambungkan | 03 · Beri ruang |
| --- | --- | --- |
| ![Jam dan arah peron](examples/last-train/frame-37.jpg) | ![Bulan di posisi jam](examples/last-train/frame-124.jpg) | ![Kota kembali tenang setelah kereta lewat](examples/last-train/frame-325.jpg) |
| Pertahankan ritme detik jam. | Sambungkan bentuk dan bunyi. | Tahan judul sampai terbaca. |

[![Poster Kereta Terakhir](examples/last-train/frame-225.jpg)](examples/last-train/README.md)

Sampel ini menggunakan ilustrasi dan audio orisinal. MP4 dibuat dengan Python dan FFmpeg. [Skrip JSX](examples/last-train/build.jsx) menyusun kembali layer dari aset dan waktu yang sama. Impor diuji dengan simulasi API. Pengujian langsung di After Effects masih diperlukan.

## Mulai dalam satu percakapan

Buka repo ini sebagai proyek agen atau pasang skill di bawah. Berikan ide, klip atau versi edit yang ingin diperbaiki. Sebutkan durasi, penonton, format dan hal yang tidak boleh berubah.

> Gunakan human-video-edit. Rancang video vertikal 15 detik, 30 fps, tentang orang yang ketinggalan kereta. Tanpa narasi. Buka dengan suara yang membuat kita penasaran. Tulis gambar, bunyi, dan alasan tiap potongan. Berikan dua versi akhir yang hanya berbeda panjang jedanya.

| Aplikasi | Cara memulai |
| --- | --- |
| Codex | `$human-video-edit` lalu tulis brief |
| Antigravity | `Gunakan skill human-video-edit untuk ...` |
| Claude Code | `/human-video-edit` lalu tulis brief |
| Claude dengan dukungan unggah skill | Unggah [ZIP skill](downloads/human-video-edit.zip?raw=true) |
| Agen berbasis teks | Lampirkan [panduan satu file](downloads/human-video-edit.md) dan brief |

Untuk merender video, agen memerlukan alat render dan akses ke materi. Untuk belajar dari contoh, lampirkan referensi dan minta catatan tentang keputusan yang layak dipakai lagi. Simpan pilihanmu di [profil selera](skills/human-video-edit/references/belajar.md) dan bawa ke proyek baru.

## Pilih yang dibutuhkan

| Kalau masalahnya… | Mulai dari | Coba dulu |
| --- | --- | --- |
| Potongannya terasa mekanis | [01 · Tempo cerita](skills/01-director-pacing-story/SKILL.md) | Kembalikan satu tarikan napas. |
| Perpindahan adegan terasa kasar | [41 · Arah mata](skills/41-reference-eyeline-relay/SKILL.md) dan [79 · J/L-cut](skills/79-dialogue-bridge-j-l-cut/SKILL.md) | Biarkan suara A melewati gambar B. |
| Teks bergerak sebelum terbaca | [44 · Aksen kata](skills/44-word-beat-title-performance/SKILL.md) dan [46 · Layar kecil](skills/46-small-screen-title-optical-qa/SKILL.md) | Uji dengan judul diam. |
| Efek suara terlalu ramai | [09 · Sinkronisasi](skills/09-audio-sync-sfx-design/SKILL.md) | Dengarkan efek sendiri lalu lepaskan satu aksen. |
| File siap dikirim | [53 · Warna](skills/53-sdr-output-color-and-levels-proof/SKILL.md), [69 · Audio](skills/69-audio-stem-delivery-qa/SKILL.md), [54 · Paket proyek](skills/54-collect-files-portable-handoff/SKILL.md) | Putar ekspor dan buka kembali salinan proyek. |

**[Peta kerja AE](skills/human-video-edit/references/after-effects.md)** · [Katalog semua skill](docs/catalog.md) · [Tutorial bertahap](docs/ae-studio/tutorial-index.md) · [Graph Editor](docs/ae-studio/graph-editor-title-easing.md) · [Master 16:9](docs/ae-studio/horizontal-16-9-guide.md)

## Instalasi

Di Windows, jalankan PowerShell dari folder tempat repo akan disimpan.

```powershell
git clone https://github.com/Sorosjenaka/Skill-AE-edit.git
Set-Location Skill-AE-edit
.\install.ps1 -WhatIf
.\install.ps1
```

| Profil | Isi |
| --- | --- |
| `Editor` · bawaan | Satu skill [human-video-edit](skills/human-video-edit/SKILL.md), alur AE, latihan dan referensi. |
| `Studio` | Editor dan 85 modul, beserta SDK di workspace. |
| `Full` | Studio dan 195 skill tambahan, termasuk arsip gaya serta alat di luar AE. |

```powershell
# Contoh jika perlu modul teknis dan SDK
.\install.ps1 -Profile Studio -WorkspaceDir "D:\Video Motion"

# Untuk memperbarui, tarik revisi lalu ulangi profil yang dipilih
git pull --ff-only
.\install.ps1 -Profile Studio -WorkspaceDir "D:\Video Motion"
```

Installer memperbarui file bernama sama dan membiarkan file lain di tujuan. Cadangkan modifikasi lokal. Default baru hanya memasang Editor. Instalasi lama yang berisi banyak skill tetap ada. Untuk ikut menyalin aset atau aturan global lama, tinjau dulu [assets](assets/) dan [rules](rules/) lalu pilih `-IncludeAssets` atau `-IncludeRules`. Keduanya opsional.

Untuk pemasangan manual, salin folder `skills/human-video-edit/` beserta isinya ke `~/.agents/skills/` untuk [Codex](https://developers.openai.com/codex/skills/) dan [Antigravity](https://antigravity.google/docs/skills/), atau ke `~/.claude/skills/` untuk [Claude Code](https://code.claude.com/docs/en/skills). Buka sesi baru. Jika ada salinan khusus Antigravity di `~/.gemini/config/skills/`, pastikan versinya sama.

## Standar proyek dan perawatan

- Master, pratinjau MP4 dan ekspor memakai **30 fps**. Konversi waktu sumber lewat detik. Beberapa resep dan renderer arsip masih memiliki timing asli. Periksa durasi dan jumlah frame saat mengadaptasinya.
- [SDK](skills/00-core-sdk-and-linter/MASTER_ROUTER.md) memuat modul 00–39 dan 80–84. Nomor 40–79 adalah [panduan kerja](docs/ae-studio/README.md). Untuk mempertahankan kecepatan konstan, perbaikan linear otomatis kini opsional melalui `fixLinearKeys`. Gunakan `requireDrift` hanya bila proyek memerlukan kamera yang terus bergerak. Pada modul 39, aktifkan rig dengan `{cameraRig: true}`.
- Edit sumber di `skills/`. Jalankan `python tools/catalog.py --write` untuk memperbarui katalog, paket portabel dan salinan teks SDK di `ae_studio_40dept/`. Periksa perubahan sebelum commit. Nama folder lama dipertahankan untuk kompatibilitas.
- Pemeriksaan lokal membutuhkan Python 3 dengan PyYAML dan Node.js. Jalankan `python tools/catalog.py` dan `node tests/editor.cjs`. Tes ini mencakup metadata, jalur modul, timing, marker dan simulasi impor. Periksa hasil render di host untuk proyek produksi.

Metode belajar diadaptasi dari [utas @beegnyc](https://x.com/beegnyc/status/2134363157141582132). [Catatan sumber](skills/human-video-edit/references/keputusan.md) membedakan pengamatan langsung, saran penulis dan penerapannya.
