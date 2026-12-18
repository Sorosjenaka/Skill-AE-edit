---
name: dkv-editorial-video-standard
description: Permanent master video production standard & preference playbook for all DKV, educational, myth-vs-fact, and brand Reels/Shorts. Enforces Pre-Production Discovery interview (ask style, theme, background, logo first), mandatory rea-video + moodreel reference forensics, uniform Google Flow 2K / Poly Haven assets, HyperFrames V4 synchronous preload + 3D Kinetic Swap engine, mandatory live Adobe After Effects 2026 (16-bit MCP) finishing, Hard-Gate visual/audio QC, and Post-ACC SSD cleanup.
---

# DKV & Editorial Video Production Standard (Permanent Preference Skill)

Playbook standar produksi video permanen yang menggabungkan preferensi user, disiplin Anti-AI-Slop V4, forensik referensi `rea-video` + `moodreel`, dan pipeline wajib **Adobe After Effects 2026 (`16-bit` MCP)**.

---

## Trigger Rules

### KAPAN DIPAKAI
- Setiap kali user atau adik user meminta dibuatkan video edukasi, Reels/Shorts 9:16, kampanye brand/sosial, myth-vs-fact, atau proyek video DKV.
- Setiap kali user memberikan link/file video referensi untuk diadaptasi atau diremake.

### KAPAN DILARANG
- Jangan pernah memproduksi video tanpa mengecek koneksi live **Adobe After Effects 2026 MCP** terlebih dahulu.
- Jangan pernah mengambil/mencampur aset, karakter, atau logo proyek pribadi ke dalam proyek video baru.

---

## Tahap 0 — Wajib Tanya Brief Dulu (Pre-Production Discovery)
Sebelum menulis kode atau men-generate 1 aset pun, jika adik/user belum menyebutkan detailnya secara lengkap, **tanyakan 4 hal wajib ini secara ringkas**:
1. **Style & Gaya Visual / Gambar**: 3D Matte Clay Editorial, Luminous Atelier, Dark Obsidian Glass, Ilustrasi 2D/Vector, Foto/B-Roll, atau punya link referensi?
2. **Tema, Naskah & Audiens**: Topik utama, poin/alur script, dan target penonton.
3. **Latar / Background & Nuansa Warna**: Terang bersih (`#F6F4EF` Alabaster Ivory), gelap dramatis (`#0A0D16` Rich Obsidian), atau latar tempat/ruangan 3D spesifik (dari Poly Haven)?
4. **Logo & Penutup (Closing)**: Logo apa yang harus tampil di akhir video dan kalimat sign-off yang diinginkan (tanpa tambahan teks promo/harga yang tidak diminta).

---

## Tahap 1 — Wajib Bedah Referensi (`rea-video` + `moodreel`)
Jika user/adik memberi **link video** (Pinterest, Instagram Reels, TikTok, YouTube, dll.) atau **file `.mp4`**:
1. Unduh video referensi secara bersih.
2. Jalankan **`rea-video`** (`survey` / `decompose` / `tiles` + visual review mandiri) dan **`moodreel`** (kurva easing, pacing beat, arah kamera, tipografi, palet warna).
3. Kunci hasil bedahan ke `adaptation_plan.json` — dilarang keras membuat tiruan asal-asalan tanpa data frame.

---

## Tahap 2 — Audio-First (`48 kHz`) & Aset Visual Akurat
1. **Voiceover & Foley (`48 kHz`)**:
   - Buat naskah natural (`deslop`), generate VO bersih (`Gemini TTS` via `env.lokal` atau VO user), **dengarkan langsung via `read_file`** (harus `0%` slur/salah ucap), lalu kunci `timings.json`.
   - Tambahkan real diegetic foley via **`earshot`** + musik bed lembut + **`0.35s–0.45s` Dead Silence Stop-Down** sebelum klimaks.
2. **Aset Visual 100% Sesuai Naskah (Zero Mismatched Icons)**:
   - Jika naskah menyebut manusia/karakter, **WAJIB** tampilkan karakter/manusia yang akurat dan seragam gayanya — dilarang mengganti tokoh manusia dengan ikon geometris aneh.
   - Prioritas sumber aset:
     1. Google AI Studio API Key (bila kuota aktif)
     2. **Google Flow (`flow.google.com`, WAJIB unduh `2K`, HARAM `1K`)** via subagent `browser` dengan latar solid `#FF00FF` -> matte + RGB/glass edge despill (`0%` halo)
     3. **Poly Haven (`polyhaven.com/all`)** untuk HDRI, tekstur PBR, dan latar/aset 3D CC0
   - Verifikasi semua aset lewat contact sheet sebelum masuk komposisi.

---

## Tahap 3 — Motion Base V4 (Zero Glitch, Zero Dashed Boxes, Kinetic Swap)
1. **Anti-Glitch Frame `0.0–1.0 s`**: Pasang hidden DOM `#preload-bank` (`<img decoding="sync">`) + panggil `render(0)` tanpa syarat agar multi-worker HyperFrames tidak pernah menghasilkan frame kosong di awal video.
2. **Kinetic Swap Animation**: Setiap pergantian visual (Mitos -> Fakta, tokoh A -> tokoh B) wajib punya animasi pergantian 3D flip-spin squash + motion blur + expanding shockwave ring + elastic bounce overshoot tepat di cue narasi.
3. **Daftar Hitam Permanen**:
   - **HARAM** kotak garis putus-putus Figma (*dashed bounding box* + titik sudut persegi).
   - **HARAM** dark translucent pill badge AI slop & emoji Unicode.
   - **HARAM** teks promo/harga nyasar di layar penutup — tampilkan **Logo Brand yang jelas & menonjol** + 2 baris kalimat penutup + hairline `Trim-Paths`.

---

## Tahap 4 — Mandatory Adobe After Effects 2026 (`16-bit` MCP) Finishing
1. **Wajib Cek Proses AE Terlebih Dahulu**:
   - `Get-Process AfterFX -ErrorAction SilentlyContinue`
   - Jika AE belum terbuka, **BERHENTI** dan minta user membuka Adobe After Effects 2026 dulu (klik *Continue* bila muncul *Crash Repair Options*). Jangan pernah memanggil MCP `aftereffects` saat AE tertutup!
2. **Komposisi AE 2026 (`16-bit`, `30 fps`)**:
   - Center-Locked 3-Tier 3D Camera Rig (`CAM_01_DRIFT`, `CAM_02_IMPACT_SHAKE`, `CAM_03_Z_PUNCH_CHOREO`, `STUDIO_3D_CAMERA`), `VoidSafe_Motion_Tile` (110% Mirror), Directional Blur searah whip-pan (`0°`/`90°`), `CC Radial Fast Blur` & `ADBE Exposure2` micro-hits di tiap swap + climax, `ADBE Optics Compensation`, **ZERO `ADBE Fractal Noise`**.
   - Jalankan `auto_polish_qa.jsx`, lalu **WAJIB re-lock `comp.frameRate = 30; app.project.bitsPerChannel = 16;`** dan save `.aep`.
3. **Render Aman (`try/finally`)**:
   - Render via `aerender.exe` (`H.264 - Match Render Settings - 15 Mbps` temp), mux audio AAC `192k/48kHz` dengan `alimiter=limit=0.72` + `libx264 -crf 19 -pix_fmt yuv420p -movflags +faststart`, auto-wipe temp render & `%LOCALAPPDATA%\Temp\Adobe\After Effects\26.0\*` di `finally`.

---

## Tahap 5 — Hard-Gate QC & Post-ACC Hygiene
1. **Sebelum Serah Terima**:
   - Cek `ffprobe`, `ebur128` (`I = -14.0 ± 1.0 LUFS`, `TP <= -1.2 dBFS`), `blackdetect = 0`, `freezedetect = 0`.
   - Cek visual strip **10 frame detik `0.0–1.0 s`** + **contact sheet 16-up**.
   - **Tonton dan dengarkan langsung file `.mp4` final via `read_file`**.
2. **Otomatis Setelah User ACC**:
   - Jalankan `app.purge(PurgeTarget.ALL_CACHES)` di AE 2026 via MCP.
   - Verifikasi `"Max Size 3" = "5"` di `Prefs.txt`, hapus `%LOCALAPPDATA%\Temp\Adobe\After Effects\26.0\*`, hapus file temp/debug (pertahankan `.mp4` final, `.aep` final, skrip utama, dan aset `2K` bersih), dan laporkan `FreeGB` drive `C:`.

---

## Related Skill
- `luminous-atelier-editorial-reels-ae2026-fx` — Resep teknis, rumus ExtendScript AE 2026 V4, skrip matting `2K`, dan skrip render aman `try/finally`.
