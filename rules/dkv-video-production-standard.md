---
trigger: always_on
---

# DKV & Editorial Video Production Standard (V4 Locked — Zero Trash / Anti-AI-Slop)

Aturan permanen untuk **semua pembuatan dan revisi video** (khususnya video edukasi, brand, Reels/Shorts 9:16, maupun tugas DKV adik user). Standar kualitas minimal dikunci pada benchmark **Editorial Motion Graphics V4 (`HyperFrames + Google Flow 2K / Poly Haven + Adobe After Effects 2026 16-bit MCP + Gemini TTS 48kHz + earshot Foley`)**.

---

## 1. Wajib Tanya Brief Lengkap ke Adik User Sebelum Produksi (Pre-Production Discovery)
Setiap kali adik user (atau user) meminta dibuatkan video baru tanpa detail visual yang lengkap, **WAJIB tanyakan terlebih dahulu** sebelum menulis script produksi atau men-generate aset:
1. **Style / Gaya Gambar & Visual**: Mau gaya apa? (contoh: *3D Matte Clay Editorial*, *Luminous Atelier Modern*, *Dark Obsidian Glass*, *Ilustrasi 2D/Vector*, *Foto/B-Roll Editorial*, atau punya referensi khusus?)
2. **Tema, Pesan Utama & Script**: Apa topik utamanya, poin/mitos-fakta apa yang dibahas, dan target audiensnya siapa?
3. **Latar / Background & Nuansa Warna**: Mau latar terang bersih (*Warm Alabaster Ivory*), gelap dramatis (*Rich Obsidian*), atau latar tempat/ruangan spesifik (mis. aset 3D/HDRI dari **Poly Haven**)?
4. **Logo Brand & Penutup (Closing)**: Logo apa yang harus tampil di akhir video dan kalimat penutup apa yang diinginkan (tanpa tambahan teks promo/harga yang tidak diminta)?

---

## 2. Wajib Bedah Link / Video Referensi dengan `rea-video` + `moodreel`
Setiap kali user/adik memberikan **link video** (Pinterest, Reels, TikTok, YouTube, Instagram, dll.) atau **file video referensi apa pun**:
- Untuk file yang diizinkan, bedah memakai skill **`rea-video`** (`survey` / `decompose` / `tiles` + visual review) dan **`moodreel`** (easing, kamera, beat, transisi, tipografi, warna). Untuk link publik, gunakan player, deskripsi, atau caption; jangan mengunduh/mengekstrak tanpa izin atau lisensi yang jelas. Catat bagian yang tidak bisa diverifikasi.
- Susun `adaptation_plan.json` berdasarkan hasil bedahan nyata sebelum membangun 1 frame pun. Dilarang keras menebak-nebak atau meniru setengah-setengah.

---

## 3. Wajib Koneksi & Aplikasi Adobe After Effects 2026 Terbuka (HARD GATE)
- **SETIAP video WAJIB melewati proses compositing & finishing 16 bpc (atau 32 bpc yang sudah aktif) di Adobe After Effects 2026 via MCP `aftereffects` + `aerender.exe`**. Dilarang keras menyerahkan video HTML/FFmpeg mentah atau slideshow kaku tanpa AE 2026!
- Sebelum memanggil tool MCP `aftereffects` (`ae_context` / `ae_do`), **WAJIB** cek dulu lewat PowerShell:
  `Get-Process AfterFX -ErrorAction SilentlyContinue`
- Jika `AfterFX` **belum terbuka**:
  - **BERHENTI** dan minta user membuka aplikasi **Adobe After Effects 2026** terlebih dahulu (jika muncul pop-up *Crash Repair Options*, klik **Continue** — jangan Safe Mode/Reset Preferences).
  - Jangan memaksa membuka GUI AE sendiri dan jangan pernah memanggil MCP AE sebelum `AfterFX.exe` benar-benar aktif dan terkoneksi.
- Jalankan `AEStudio.QA.run(comp)` dengan preset output yang sama seperti komposisi. Verifikasi `30 fps` default atau `60 fps` untuk opt-in eksplisit `studio60`, serta default `16 bpc` tanpa menurunkan project yang sudah `32 bpc`. Jangan hard-set ulang fps/depth sesudah QA; rujuk [kebijakan output repo](../AGENTS.md#output-dan-timing).

---

## 4. Standar Kualitas V4 & Daftar Hitam Visual Permanen (ZERO TRASH!)
Dilarang keras membuat video jelek, malas, kaku, atau visual melenceng dari naskah:
1. **HARAM Kotak Garis Putus-Putus Figma (*Dashed Bounding Box* + Titik Sudut Persegi)** di seluruh scene/video.
2. **HARAM Visual Tidak Sesuai Naskah**:
   - Jika naskah menyebut manusia/tokoh (*orang kaya*, *orang tua*, *anak muda di coworking*, *pelaku usaha*, dll.), **WAJIB tampilkan visual karakter/orang yang akurat** — haram diganti ikon abstrak/geometris aneh!
   - Sumber aset resmi berurutan: (1) Google AI Studio API Key (bila kuota tersedia), (2) **Google Flow (`flow.google.com`, WAJIB unduh `2K`, dilarang `1K`)** via subagent `browser` untuk karakter/diorama 3D Matte Clay seragam berlatar `#FF00FF` -> matte + RGB despill `0%` halo, (3) **Poly Haven (`polyhaven.com/all`)** untuk HDRI, tekstur PBR, dan aset/latar tempat 3D CC0.
3. **WAJIB Animasi Transisi Saat Visual Berganti (Kinetic Swap)**:
   - Setiap perubahan fase (mis. **Mitos -> Fakta**, *Before -> After*, pergantian karakter) wajib memakai animasi kinetik halus (3D horizontal flip-spin squash + directional motion blur + expanding accent shockwave ring + elastic bounce overshoot) yang terkunci presisi di timestamp narasi.
4. **HARAM Glitch / Blank Frame di Detik `0.0–1.0 s`**:
   - Pada HyperFrames, wajib pasang DOM `#preload-bank` sinkron (`<img decoding="sync">`) + panggil `render(0)` tanpa syarat agar frame `0` langsung penuh dan tajam.
   - Wajib verifikasi strip 10 frame detik `0.0–1.0 s` sebelum lanjut ke AE dan sebelum serah terima.
5. **Logo Penutup Wajib Jelas & Bersih (Tanpa Promo Nyasar)**:
   - Logo/monogram brand wajib tampil jelas, besar/proporsional, dan bersinar rapi di Closing Beat.
   - **HARAM** menambahkan teks promo/harga nyasar (seperti `MULAI ... Rp 50.000`) di layar penutup jika tidak diminta secara eksplisit oleh user.
6. **Audio-First `48 kHz` + Hard-Gate QC Wajib**:
   - VO bersih (`48 kHz`), foley nyata `earshot`, silence stop-down sebelum klimaks, `I = -14.0 ± 1.0 LUFS`, `True Peak <= -1.2 dBFS` (`alimiter=limit=0.72`).
   - Wajib lulus `ffprobe`, `blackdetect=0`, `freezedetect=0`, contact sheet 16-up, strip detik `0–1 s`, dan **tonton + dengar langsung file `.mp4` final via `read_file`** sebelum diserahkan ke user.
7. **Post-ACC Disk Hygiene**:
   - Begitu user ACC, langsung purge AE cache (`app.purge(PurgeTarget.ALL_CACHES)`), kosongkan `%LOCALAPPDATA%\Temp\Adobe\After Effects\26.0\*`, bersihkan temp render & debug sheets (pertahankan `.mp4` final, `.aep` final, skrip utama, dan aset bersih), dan laporkan sisa `FreeGB` drive `C:`.
