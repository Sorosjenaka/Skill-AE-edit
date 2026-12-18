---
trigger: always_on
---

# B4++ IRONCLAD CLONE LAW (HUKUM BESI ANTI-NGARANG — EP01–EP03 LOCKED STANDARD)

Setiap kali kamu diminta memproduksi, mengedit, atau memperbaiki **Thumbnail, Video Utama 16:9, atau 4-Part Shorts 9:16** untuk serial dokumenter **`B4++` Google Flow Stickman** (`EP01`, `EP02`, `EP03`, `EP04+`), kamu **DILARANG KERAS BERIMPROVISASI ATAU MEMBUAT GAYA SENDIRI**.

Hasil Episode 4, 5, 6, dst. **WAJIB 100% IDENTIK SECARA VISUAL, TIPOGRAFI, AUDIO, DAN STRUKTUR** dengan **Episode 1, Episode 2, dan Episode 3**.

---

## A. LANGKAH WAJIB #0 (SEBELUM MENULIS 1 BARIS KODE ATAU MEMBUAT 1 GAMBAR!)

1. **WAJIB BUKA & LIHAT DENGAN MATAMU SENDIRI (`read_file`)** seluruh bukti visual di folder `golden-references/`:
   - `golden-references/01_THUMB_EP01_HotelNewWorld.jpg`
   - `golden-references/02_THUMB_EP02_BaringsBank.jpg`
   - `golden-references/03_THUMB_EP03_Tokyo300M.jpg`
   - `golden-references/04_MAIN_16x9_7EDITORIAL_EP03.jpg`
   - `golden-references/06_SHORTS_9x16_4x4_EP03.jpg`
   - `golden-references/07_SHORTS_9x16_4x4_EP01.jpg`
2. **WAJIB BACA** `HOW_TO_WORK_EP04_PLUS.md` dan `skills/b4pp-flow-stickman-studio/SKILL.md`.

---

## B. 13 LARANGAN KERAS (MELANGGAR 1 SAJA = AUTO REJECT / WAJIB ULANG!)

1. **DILARANG MENGARANG SKRIP RENDER SENDIRI DARI NOL.**
   - Dilarang membuat slideshow murahan pakai `ffmpeg -vf zoompan`, MoviePy, CapCut-style ASS/SRT filter, atau skrip dadakan sendiri!
   - **WAJIB** salin & parameterisasi skrip teruji dari `pipeline-templates/`:
     - `generate_vo_template.py` + `audit_and_sync_template.py` + `build_retime_template.py`
     - `build_earshot_sfx_template.py` + `render_bgm_tone_template.py` + `build_master_audio_template.py`
     - `make_thumbnail_b4pp_template.py`
     - `render_16x9_template.py`
     - `build_shorts_4part_template.py`
     - `qa_hardgate_template.py`
2. **DILARANG MEMBIARKAN GOOGLE FLOW / AI IMAGE GENERATOR MENGGAMBAR TEKS DI THUMBNAIL.**
   - Selalu generate plate `2K` bersih **TANPA TEKS** (`T1_EPXX_RAW_2K.jpg`) dengan **ruang gelap kosong (`negative space`) di 40% kiri atas** dan karakter hero `B4++` besar di **55–60% kanan**.
   - Lalu tempel tipografi resmi **HANYA lewat `pipeline-templates/make_thumbnail_b4pp_template.py`** (Line 1 putih `Anton` + Line 2 besar emas `#F7BE2C` / merah `#E42C26` + garis rambut emas `3px` + metadata bersih — ZERO neon glow, ZERO pill/kotak, ZERO panah merah murahan!).
3. **DILARANG MEMBAKAR SUBTITLE DIALOG KE DALAM VIDEO UTAMA `16:9`.**
   - Video utama `1920×1080` WAJIB **ZERO burned-in subtitles** (100% bersih sinematik ala Fern/Lemmino).
   - Hanya boleh **6–8 *Editorial Archival Captions*** tipis tanpa kotak/pill (garis aksen vertikal tipis `2px`, font `Georgia`/`Segoe UI`, `2×` supersampled) + wajib ekspor `.srt` eksternal sinkron audio untuk YouTube CC.
4. **DILARANG MEMAKAI FONT TIPIS BIASA (`Segoe UI` / `Arial` / `DejaVu`) DI SHORTS `9:16`.**
   - Shorts WAJIB memakai **`pipeline-templates/fonts/Anton.ttf`** + **`ArchivoBlack.ttf`** — header 2 baris putih+emas rata tengah, subtitle ALL-CAPS tebal ber-outline hitam + 3D shadow + highlight emas/merah + pop-in bounce.
5. **DILARANG MEMASANG BADGE `PART 1/4` / `PART 2/4` / `PART X/4` DI VIDEO ATAU END-CARD SHORTS!**
   - User secara eksplisit MELARANG teks/badge `PART X/4` di dalam video agar tidak membocorkan jumlah part ke penonton.
6. **DILARANG MEMAKAI END-CARD SEMBARANGAN ATAU ADA TITIK KUNING NYASAR.**
   - WAJIB pakai fungsi `prebake_custom_endcard()` dari `build_shorts_4part_template.py`: latar obsidian gelap + judul besar emas `WAIT FOR PART 2` / `WAIT FOR PART 3` / `WAIT FOR PART 4` / `FULL CASE COMPLETE` + frame plate adegan berikutnya + ikon Play merah YouTube `WATCH FULL VIDEO ON YOUTUBE` + tombol emas `LINK IN BIO` (`3.80s` akhir, subtitle otomatis disembunyikan saat End-Card tampil!).
7. **DILARANG MENGUNDUH GAMBAR `1K` (`1376×768`) DARI GOOGLE FLOW.**
   - Wajib **`2K Resolusi ditingkatkan`** (`2752×1536`, lebar `>= 2500 px`). Jangan pernah downgrade diam-diam ke `1K`.
8. **DILARANG MELOLOSKAN KARAKTER BERWARNA KULIT / BERLENGAN KAIN / LENGAN EKSTRA.**
   - Kunci anatomi **`B4++ Zero-Skin-Tone Expressive Stickman`**: kepala bulat putih kapur murni (`#F8F6F0`), **0% warna kulit peach**, rambut/kacamata/topi sesuai era, **0 telinga, 0 hidung realistis**, rompi/vest **tanpa lengan baju kain**, **tepat 2 lengan garis stick hitam tipis + sarung tangan kartun putih kapur**, 2 kaki garis stick hitam.
9. **DILARANG MERENDER VIDEO UTAMA `16:9` DENGAN `CRF 18` (BENGKAK `800+ MB`).**
   - Wajib **`libx264 -tune animation -crf 22 -preset medium -pix_fmt yuv420p -movflags +faststart`** (target tajam `~430–540 MB`). Shorts wajib `CRF 21`.
10. **DILARANG MEMAKAI `-shortest` SAAT MENANAM COVER THUMBNAIL `attached_pic`.**
    - Gunakan `-c:v:1 copy -disposition:v:1 attached_pic` TANPA `-shortest`, dan verifikasi `attached_pic: 1` serta durasi penuh lewat `ffprobe`.
11. **DILARANG MEMAKAI `Tone.Freeverb` DAN DILARANG SFX MENTAH BERKLAKSON.**
    - BGM Tone.js wajib pakai `Tone.FeedbackDelay` (anti `AudioWorklet` error di `file://`). SFX & room-tone beds wajib 100% dari `earshot` (zero klakson/mobil nyasar). Wajib ada **5 Mandatory Dead Silence Drops (`0.60s–0.80s`)** pada video utama!
12. **DILARANG MELOLOSKAN AUDIO DENGAN POST-AAC `True Peak > -1.0 dBFS` ATAU MELAPOR SELESAI TANPA AUDIT MATA & TELINGA.**
    - Saat mux AAC `192k / 48kHz`, WAJIB pasang filter:
      `-af "highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false"`
    - Wajib lolos `I = -14.0 ± 0.3 LUFS`, `TP <= -1.2 dBFS`, `black=0`, `freeze=0`, `AI-leaks=0`, `onset <= 0.15s`.
13. **DILARANG MEMAKAI SFX GENERIK YANG TIDAK NEMPEL KE CERITA/GAMBAR & DILARANG MOMEN MENDEBARKAN TANPA ARSITEKTUR `BUILD -> DROP -> HIT` (STANDAR BARU EP04+!).**
    - **Diegetic Shot-by-Shot Foley Lock**: Setiap elemen fisik yang terlihat di gambar atau disebut di dialog WAJIB dipasangkan dengan foley nyata `earshot` yang presisi di timestamp aksinya: hujan ya suara hujan, kayu patah ya *timber crack* beneran, printer dot-matrix ya suara printer mekanik (dan wajib SUNYI saat narasi menyebut printer mati!), ketikan keyboard, kertas/amplop, stempel, chip kasino, pintu mobil, jam dinding, dll. **DILARANG mengganti foley dunia nyata dengan `sub_impact`/`whoosh` generik saja!**
    - **Tension Arc Wajib pada Momen Mendebarkan**: Setiap momen krusial/reveal WAJIB didesain berjenjang: **(1) Build naik** (`tension_riser` / `sub_swell` / detak jam/jantung `1.5–3.5s` sebelum twist) -> **(2) Drop hening total** (`0.60s–0.80s` BGM + ambien mati total `-inf`) -> **(3) Hit presisi pas reveal** (`sub_drop_deep` / `hit_revelation` + foley kausal utama sinkron *Snap Punch-In* kamera).
    - **Audit Cross-Check**: Jika ada 1 saja cue SFX yang bunyinya tidak sesuai dengan adegan/dialog/gambar, atau momen mendebarkan terasa datar tanpa `Build -> Drop -> Hit` -> **WAJIB TEGUR & PERBAIKI!**

---

## C. HARD VISUAL PARITY GATE (WAJIB SEBELUM MELAPOR "SELESAI")

Sebelum melapor selesai ke user, kamu WAJIB:
1. Membuka **Thumbnail EP baru** (`T1_EPXX_FINAL.png`) dan membandingkannya langsung terhadap `golden-references/01..03_THUMB_*.jpg` — apakah posisi teks kiri atas, font `Anton`, warna emas/merah, hairline tipis, kontras, dan gaya stickman **100% satu seri**? Jika terasa beda -> **PERBAIKI DULU!**
2. Membuka **Contact Sheet 16:9** (`qa_main_16up.jpg`, `qa_main_7editorial_peaks.jpg`, `qa_main_1to1_sharpness_crop.png`) dan membandingkannya dengan `golden-references/04..05_MAIN_16x9_*.jpg`.
3. Membuka **Contact Sheet 4×4 Shorts** (`qa_all_4_shorts_4x4.jpg`) dan membandingkannya dengan `golden-references/06..07_SHORTS_9x16_4x4_*.jpg`.
4. Menonton & mendengarkan langsung klip `.mp4` final (opening 18s, klimaks silence drop 18s, 1 Short penuh + 1 End-Card Finale) via `read_file`.
