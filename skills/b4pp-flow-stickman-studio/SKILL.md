---
name: b4pp-flow-stickman-studio
description: >-
  Complete End-to-End B4++ Zero-Skin-Tone Expressive Illustrated Stickman + Google Flow 2K Documentary
  Studio Pipeline (V4, proven across EP_REBRAND01 Hotel New World 1986, EP_REBRAND02 Barings Bank 88888,
  and EP_REBRAND03 Tokyo 300 Million Yen Robbery 1968). Covers all 3 production stages: (1) Fact-checked
  5-Act ~10 min US Documentary + 4-Part Serialized Shorts/Reels scripting & SEO packaging, (2) Google Flow
  Native 2K (2752x1536) generation with Zero-Skin-Tone Stickman lock & parallel flow-pixel-review QC, and
  (3) CPU-safe Windows assembly of 1x 16:9 YouTube Master (1920x1080 @ 30fps, CRF 22 ~430-540 MB, ZERO
  burned-in subs, 7 box-free Editorial Archival Captions, 5 dead-silence drops, Tone.js 4-stem neo-noir BGM,
  Earshot zero-horn foley, Post-AAC TP <= -1.5 dBFS, attached_pic cover, synced .SRT) + 4x Serialized 9:16
  Shorts/Reels (Anton + ArchivoBlack kinetic typography, ZERO PART X/4 spoiler badge, bespoke obsidian
  End-Cards, CRF 21) + Zero-Defect Frame-by-Frame QA Hard Gates. Use whenever creating, migrating, or
  upgrading B4++ Google Flow Stickman documentary episodes.
---

# `b4pp-flow-stickman-studio` (V4 — Locked Across EP01, EP02 & EP03)

Sistem studio lengkap *end-to-end* untuk memproduksi paket dokumenter investigasi US bergaya *Fern / Lemmino / ColdFusion* menggunakan karakter **`B4++ Zero-Skin-Tone Expressive Illustrated Stickman`** yang di-generate Native `2K` di **Google Flow**.

Setiap episode menghasilkan **5 video siap upload**:
1. **1 Video Utama YouTube `16:9`** (`1920×1080 @ 30fps`, `~9:30–10:35`, `CRF 22` -> `~430–540 MB`, **ZERO burned-in subtitles**, `7` Editorial Archival Captions tanpa kotak, `5` Silence Drops, cover thumbnail tertanam, `.srt` eksternal).
2. **4 Video Vertical `9:16` berurutan** (`1080×1920 @ 30fps`, `~42–52s` per Part — *Part 1* s.d. *Part 4 Finale*) untuk distribusi ganda **YouTube Shorts & Facebook Pro Reels**, tipografi kinetik `Anton + ArchivoBlack`, **TANPA badge `PART X/4`** di header maupun End-Card (anti-spoiler!), End-Card obsidian khusus (`WAIT FOR PART 2/3/4` / `FULL CASE COMPLETE` + `WATCH FULL VIDEO ON YOUTUBE` + `LINK IN BIO`), + `4` file `.srt`.

> Lihat prompt siap copas per tahap di [`references/PROMPTS_MASTER_COPYPASTE.md`](references/PROMPTS_MASTER_COPYPASTE.md) dan rekam jejak metrik 3 episode di [`references/EPISODES_01_02_03_BENCHMARK.md`](references/EPISODES_01_02_03_BENCHMARK.md).

---

## Tahap 1 — Riset Fakta, Naskah 5-Act + 4 Shorts & Packaging SEO

Target output di folder `RESEARCH/<EP_ID>/`:
- `01_FACT_DOSSIER.md` — Fakta historis terverifikasi, angka presisi, kronologi jam/tanggal, dan sumber primer.
- `MASTER_SCRIPT.md` — Naskah 5-Act (`~1,550–1,700` kata, `56` shot `S001–S056`) + **4 skrip bersambung 9:16** (`P1-01..P4-06`, 6 beat per Part).
- `dialog_<ep>.csv` — 56 baris sinkron 1-to-1: `shot_id, act, timecode, camera_mode, silence_drop_s, editorial_overlay, narration_text`.
- `prompts_<ep>.json` — 56 prompt Google Flow `2K` + Thumbnail 16:9 + Varian Bersih + 4 End-Card metadata.
- `titles_<ep>.txt` — 1 judul pemenang CTR (`<= 55` karakter) + 4 varian A/B + deskripsi ber-chapter (0 em-dash, 0 AI-slop) + Pinned Comment pemicu debat + Tags (`<= 500` karakter).
- `SHORTS_UPLOAD_PACK_<ep>.md` — Judul, deskripsi + CTA *Wait for Part X* + *Watch full on YouTube (link in bio)*, dan 6 hashtag tertarget untuk Part 1–4.

Aturan Keras Naskah (DESLOP & Retention):
- **DILARANG** pola tulisan AI: `0` titik koma `;`, `0` em-dash `—` / `--`, `0` elipsis `...`, `0` tanda seru ganda `!!`/`?!`, `0` kalimat penuh ALL-CAPS di `.srt`.
- **Wajib 5 Mandatory Silence Drops (`0.60s–0.80s`)** di momen pengait / paradoks / klimaks / twist akhir.
- **Wajib `6–8` Editorial Archival Captions saja** (tanggal, angka, durasi, status hukum — BUKAN subtitle dialog!).

---

## Tahap 2 — Produksi Aset Visual `B4++` Native `2K` di Google Flow + Parallel Pixel QC

### A. Kunci Anatomi Karakter `B4++ Zero-Skin-Tone Expressive Stickman` (WAJIB!)
Setiap prompt shot Google Flow WAJIB mengunci ciri berikut agar 0% *style drift* ke manusia biasa:
- **Kepala**: Bulat sempurna putih kapur murni (`#F8F6F0`), **ZERO skin tone / zero warna kulit peach**, ekspresi mata & alis tajam bergaya novel grafis, rambut/kacamata/topi sesuai era sejarah, **ZERO telinga, ZERO hidung realistis**.
- **Tubuh**: Rompi/vest/jas **tanpa lengan kain** (sleeveless vest/torso) dengan garis tinta hitam bersih.
- **Lengan & Tangan**: **Tepat 2 lengan garis stick hitam tipis murni** keluar langsung dari bahu + **sarung tangan kartun putih kapur** (`4–5` jari bersih). Dilarang lengan tambahan, tangan menembus objek, atau jari meleleh.
- **Kaki**: 2 kaki garis stick hitam tipis + sepatu hitam sederhana.
- **Dunia & Pencahayaan**: Latar ilustrasi *graphic novel* neo-noir/historis kaya tekstur, pencahayaan dramatis, **tanpa teks acak** (kecuali papan/dokumen historis yang memang diminta secara eksplisit).

### B. Kebijakan Keras Google Flow `2K` & Parallel QC
1. **WAJIB unduh `2K` (`2K Resolusi ditingkatkan`, `2752×1536` untuk `16:9`)** — **DILARANG KERAS `1K` (`1376×768`)**.
2. **Satu operator per tab/proyek Google Flow**; begitu kartu preview muncul, jalankan inspeksi piksel independen (`flow-pixel-review`) SEBELUM mengunduh `2K`.
3. **Hard Reject & Repair** bila ada: warna kulit peach, lengan baju kain, >2 lengan / tangan ekstra, telinga/hidung manusia, prop melayang, atau teks gibberish.
4. Verifikasi seluruh `56/56` file `shots/S001.jpg`–`S056.jpg` memiliki lebar `>= 2500 px`, `0` duplikat, `0` missing, lalu catat di `log_<ep>.csv` dan `QA_<ep>.md`.

### C. Hukum Besi Thumbnail Resmi (`make_thumbnail_b4pp_template.py` — DILARANG AI Menulis Teks!)
- **DILARANG KERAS** membiarkan Google Flow / AI image generator menggambar teks di thumbnail atau berimprovisasi gaya sendiri!
- Selalu generate base plate `T1_<ep>_RAW_2K.jpg` **TANPA TEKS** dengan **ruang gelap kosong (`negative space`) di 40% kiri atas** dan hero `B4++` besar di **55–60% kanan**.
- Lalu jalankan **`pipeline-templates/make_thumbnail_b4pp_template.py`** untuk menghasilkan BOTH `T1_<ep>_B_CLEAN_NOTEXT.png` (A/B clean) DAN `T1_<ep>_FINAL.png` (`2×` supersampled `Anton` putih + emas/merah + hairline emas `3px` + metadata bersih — 100% identik `golden-references/01..03_THUMB_*.jpg`!).
- Wajib buka `T1_<ep>_FINAL.png` dan bandingkan berdampingan dengan `golden-references/01..03_THUMB_*.jpg` sebelum lanjut!

### D. Aturan Anti-Improvisasi Skrip (`b4pp-ironclad-clone-law.md`)
- **DILARANG** menulis skrip render sendiri dari nol (`ffmpeg zoompan`, MoviePy, ASS/SRT subtitle CapCut). WAJIB salin & parameterisasi skrip teruji dari `pipeline-templates/`.
- Sebelum mulai bekerja pada episode baru, WAJIB buka seluruh 7 gambar di `golden-references/` pakai `read_file` dan ikuti urutan 9 langkah di `HOW_TO_WORK_EP04_PLUS.md`.

---

## Tahap 3 — Produksi Audio-Visual Final (`16:9` Master + `4× 9:16` Shorts V2)

### 1. Voiceover Gemini TTS (`Orus`) + 100% Blind Anti-Spill Audit
- Persona: Pria AS dewasa yang tenang, kering, tajam, berwibawa (*Fern / Lemmino / ColdFusion* — `158–165 WPM` untuk Main `tempo=1.000x`; `1.180x` untuk Shorts).
- **Wajib 4-Tier Model Failover** (`gemini-3.1-flash-tts-preview` -> `gemini-3.8-flash-tts` -> `gemini-3.8-flash-lite-tts` -> `gemini-2.5-flash-preview-tts`) memakai rotasi key dari `.env` / environment variable (JANGAN hardcode API key di skrip!).
- **Mid-Shot Silence Drop Rule**: Shot yang mengandung jeda hening di tengah kalimat (`S001`, `S023`, `S027`, `S042`, `S049`) WAJIB disintesis sebagai **2 klip solo terpisah** (`partA` + `partB`) lalu disambung dengan jeda hening presisi (`0.60s–0.80s`) agar 0% bocor antar-kalimat!
- **100% Blind Audit**: Setiap dari `80` klip (`56` Main + `24` Shorts) diaudit secara *blind* oleh Flash Audio pool; jika ada spill/terpotong/halusinasi kata, wajib solo re-synth hingga `Flagged: 0`.
- **Synced `.SRT`**: Bangun `.srt` dari waktu gelombang audio nyata dengan perceptual look-ahead `-0.05s` dan sanitasi Anti-AI ketat (`AI-Leaks = 0`, `ALL-CAPS = 0`).

### 2. Sound Design: Tone.js 4-Stem BGM + `earshot` Zero-Horn Foley + Post-AAC Limiter
- **BGM (`Tone.js`)**: Render 4 stem neo-noir/dokumenter via Playwright headless (`file://`). **DILARANG `Tone.Freeverb`** (error `AudioWorklet` di `file://`); wajib pakai **`Tone.FeedbackDelay`** berantai!
- **SFX & Room-Tone (`earshot`) — Shot-by-Shot Diegetic Foley Lock (Standar Baru EP04+!)**:
  - Bangun `50+` WAV real foley & seamless room-tone beds lewat `earshot make --spec` + `--set film`. **ZERO suara klakson/mobil lewat acak!**
  - **WAJIB nempel ke cerita, dialog, dan gambar shot per shot**: hujan = suara hujan nyata, kayu patah = *crack* kayu nyata, printer/ketikan/kertas/stempel/chip kasino/pintu/jam = bunyi asli bendanya tepat di timestamp aksi (bukan diganti `sub_impact` generik!). Bila narasi menyebut mesin/printer diam, audio foley-nya juga wajib hening kontras dengan saat mesin hidup kembali.
- **5+ Momen Mendebarkan — Arsitektur `Build -> Dead-Silence Drop -> Reveal Hit`**:
  - Setiap momen krusial/twist WAJIB didesain 3 lapis: **(1) Build naik** (`tension_riser` / `sub_swell` / heartbeat `1.5–3.5s`) -> **(2) Drop hening total (`0.60s–0.80s`)** BGM & ambien ke `-inf` -> **(3) Hit presisi pas reveal** (`sub_drop_deep` / `hit_revelation` + foley kausal sinkron *Snap Punch-In*).
- **Post-AAC True Peak Lock (WAJIB!)**: AAC encoding dapat mendorong puncak transien WAV (`-2.38 dBFS`) naik menembus `0 dBFS`! Oleh karena itu saat mux AAC `192k / 48 kHz`, WAJIB pasang:
  ```text
  -af "highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false"
  ```
  Target final Post-AAC: **`I = -14.0 ± 0.3 LUFS`**, **`True Peak <= -1.2 dBFS`** (wajib `< -1.0 dBFS`), **`First-Frame Audio Onset <= 0.15s`**.
- **Wajib Audition Audio Langsung**: Ekstrak minimal 2 klip `.wav` 20 detik (Opening + Klimaks Silence Drop) dan dengarkan via `read_file` sebelum render video!

### 3. Video Utama `16:9` (`1920×1080 @ 30fps`)
- **ZERO BURNED-IN SUBTITLES** — 100% sinematik bersih; subtitle hanya di `.srt` eksternal.
- **HANYA `6–8` Editorial Archival Captions** tanpa kotak/pill, tanpa `CCTV REC`, tanpa neon glow; font `Georgia` + `Segoe UI`, `2×` supersampled (`Image.LANCZOS`), garis aksen vertikal tipis `2px`. Wajib jalankan `--preview-overlays` dulu dan inspeksi visual agar teks tidak menabrak subjek atau area terlalu terang!
- **Kamera `2.5D` Surge-and-Hold** di atas plate `2K` (`2752×1536`) memakai `cv2.INTER_CUBIC` + *living micro-breathe* halus agar `freezedetect = 0`. Gunakan `fast_glow_blur` (1/4 resolusi) bila ada efek cahaya.
- **Encode CPU-Safe (`4` worker × `-threads 1`)**:
  - `libx264 -tune animation -crf 22 -preset medium -pix_fmt yuv420p -movflags +faststart`
  - Mengapa **`CRF 22` bukan `CRF 18`**? `CRF 18` membengkakkan ukuran file menjadi `800–900+ MB` untuk video 10 menit, sedangkan `CRF 22` mempertahankan ketajaman garis tinta identik (Laplacian `>= 1100`) di kisaran ideal `430–540 MB`.
- **Cover Thumbnail (`attached_pic`)**: Mux `T1_EPXX_FINAL.png` dengan `-c:v:1 copy -disposition:v:1 attached_pic` dan **JANGAN PERNAH pakai `-shortest`** (membuat video terpotong 1 frame!).

### 4. 4 Video Vertical `9:16` Serialized V2 (`1080×1920 @ 30fps`, `CRF 21`)
- **Tipografi Viral Berkarakter (Standar V2 Terkunci)**:
  - **DILARANG** font standar tipis (`Segoe UI` / `Arial`). Wajib **`Anton.ttf`** (judul atas & subtitle utama ALL-CAPS) + **`ArchivoBlack.ttf`** (sub-label End-Card).
  - **Top Header**: 2 baris rata tengah putih + emas (`Anton`, shadow tebal, garis aksen emas tipis) — **DILARANG KERAS memasang badge `PART 1/4` / `PART X/4`** di header maupun End-Card agar tidak membocorkan jumlah part ke penonton!
  - **Kinetic Burned-In Subtitles**: ALL-CAPS `Anton`, posisi aman `y = 1290`, outline hitam tebal + hard 3D offset shadow, highlight kata kunci emas (`#FFD24C`) & merah (`#FF4D4D`), efek elastis pop-in (`0.88 -> 1.05 -> 1.00`), otomatis disembunyikan saat End-Card masuk.
  - **Bespoke Obsidian End-Card (`3.80s` terakhir)**: Latar obsidian dengan pendar radial hangat tipis, judul besar emas `WAIT FOR PART 2` / `WAIT FOR PART 3` / `WAIT FOR PART 4` / `FULL CASE COMPLETE`, frame plate preview adegan berikutnya, ikon Play merah YouTube `WATCH FULL VIDEO ON YOUTUBE`, tombol emas `LINK IN BIO`, **ZERO titik kuning nyasar**, **ZERO badge `PART X/4`**.

---

## Tahap 4 — Mandatory Zero-Defect QA Hard Gate (Sebelum Melapor Selesai)

1. Jalankan `qa_hardgate.py` untuk mengaudit seluruh 5 video + 5 `.srt`:
   - `blackdetect = 0`, `freezedetect = 0`
   - Post-AAC `I ≈ -14.0 LUFS`, `TP <= -1.0 dBFS` (jika `> -1.0`, langsung fix stream-copy + `alimiter=limit=0.72`)
   - First-Frame Audio Onset `<= 0.15s`
   - `attached_pic = 1` pada 16:9 Main
   - `AI-Leaks = 0`, `ALL-CAPS = 0` pada semua `.srt`
2. Inspeksi visual **4 contact sheet wajib** via `read_file`:
   - `qa_main_16up.jpg`, `qa_main_7editorial_peaks.jpg`, `qa_main_1to1_sharpness_crop.png`, `qa_all_4_shorts_4x4.jpg`
3. Tonton & dengarkan **klip `.mp4` final** via `read_file` (opening 18s, klimaks silence drop 18s, minimal 1 Short penuh + 1 End-Card Finale).
4. Perbarui timestamp `Chapters:` pada deskripsi YouTube agar 100% cocok dengan `retime.json` aktual!
