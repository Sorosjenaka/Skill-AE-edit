# PROMPTS MASTER SIAP COPAS — `B4++` Google Flow Stickman Studio (EP01–EP03 Locked Standard)

Panduan migrasi & produksi 100% tinggal **Copy -> Ganti `[...]` -> Paste** di laptop baru.
Seluruh standar di bawah sudah teruji penuh di **EP01 (Hotel New World 1986)**, **EP02 (Barings Bank 88888)**, dan **EP03 (Tokyo 300 Million Yen Robbery 1968)**.

---

## PROMPT 0 — Setup & Migrasi Laptop Baru (Cukup Copas 1 Kali!)

Di laptop baru, cukup tempel prompt ini ke Antigravity / AI Agent — agen akan otomatis membaca repo `https://github.com/Sorosjenaka/Video-Flow` beserta seluruh daftar GitHub & tools di `TOOLS_AND_GITHUB_DEPS.md` lalu memasangnya:

```text
Saya baru migrasi ke laptop baru. Tolong clone dan baca penuh repo GitHub saya ini:
https://github.com/Sorosjenaka/Video-Flow

Ikuti panduan di `README.md` dan `TOOLS_AND_GITHUB_DEPS.md`:
1. Jalankan `.\install_on_new_laptop.ps1 -InstallCoreTools` untuk memasang:
   - Seluruh Skills (`b4pp-flow-stickman-studio`, `b4pp-thriller-doc-cinema-production`, `flow-stickman-qc`, `2d-longform-viral-camera-pacing-fx`), Rules (`google-flow-2k-mandatory.md`, `flow-still-parallel-qc.md`, `character-pose-variety.md`), dan Subagents (`flow-pixel-review.md`, `flow-shot-brief.md`) ke `~/.gemini/config/` & `~/.claude/`.
   - Core GitHub Tools: `Leonxlnx/earshot`, `JuneYaooo/rea-video`, `gnipbao/moodreel`, `Clipwing/skills`.
   - Python packages (`pipeline-templates/requirements.txt`) & Playwright Chromium.
2. Cek & install system CLI yang belum ada (`python`, `ffmpeg`, `ffprobe`, `node`, `uv`, `yt-dlp`) secara CPU-safe di Windows.
3. Siapkan file `.env.local` dari `pipeline-templates/.env.example` agar saya tinggal isi `GEMINI_API_KEY`, dan pastikan font `Anton.ttf` + `ArchivoBlack.ttf` tersedia.
4. Tanyakan ke saya apakah perlu sekalian pasang Tier 2/3 tambahan dari `TOOLS_AND_GITHUB_DEPS.md` (`DeusData/codebase-memory-mcp`, `INK-Q/agy-fast`, Storytold Craft Suite, `nexu-io/open-design`, serta repo backup `Sorosjenaka/Motion-Skill` & `Sorosjenaka/Research-and-Story-Telling-`).
5. Laporkan status semua alat dalam tabel singkat agar saya bisa langsung masuk ke Prompt 1.
```
---

## PROMPT 1 — Riset Fakta, Naskah 5-Act (`~10 Menit`) + 4 Shorts Bersambung & Prompt Google Flow (`56` Shot)

Ganti `[EP_ID]` (contoh: `EP_REBRAND04_db_cooper_1971`) dan `[TOPIK]` lalu tempel ke chat:

```text
Kamu adalah Investigative Documentary Researcher & Master Script Architect (`b4pp-flow-stickman-studio`).
WAJIB baca skill `b4pp-flow-stickman-studio` dan `style-bible/01_ART_LIGHTING_ENVIRONMENTS.md`, `02_ARC_CAMERA_PACING_GRAMMAR.md`, `03_FLOW_2K_PROMPTS_AND_SHOWCASE_PACK.md` sebelum menulis.

Buat paket pra-produksi LENGKAP untuk episode baru:
- **EP_ID**: `[EP_ID]` (contoh: `EP_REBRAND04_nama_kasus_tahun`)
- **Topik / Kasus Nyata**: `[TOPIK]` (target audiens YouTube US, Bahasa Inggris natural gaya Fern / Lemmino / ColdFusion)
- **Folder Output**: `RESEARCH\[EP_ID]\`

Hasilkan seluruh file berikut secara sinkron 1-to-1:
1. `01_FACT_DOSSIER.md` — Fakta historis terverifikasi via web search (tanggal, jam, nominal uang asli & nilai hari ini, nama lokasi, kronologi akurat, sumber primer).
2. `MASTER_SCRIPT.md`:
   - **Video Utama 16:9 (`~10:00`, `1,550–1,680` kata, 5-Act, tepat `56` shot `S001–S056`)**:
     - Wajib **ZERO AI-slop** (dilarang `;`, `—`, `--`, `...`, `!!`, `?!`, dan klise AI seperti *"delve"*, *"tapestry"*, *"in a world where"*).
     - Wajib tanam **5 Mandatory Silence Drops (`0.6s–0.8s`)** tepat di titik hook pembuka, ketegangan puncak, twist investigasi, dan ironi akhir.
     - Wajib tandai **HANYA `7` Editorial Archival Captions** (tanggal/angka/lokasi/status hukum — BUKAN subtitle dialog!).
     - Wajib tandai mode kamera per shot (`Calm Hold`, `Snap Punch-In`, `Scale Pull-Out`, `Precision Pan`, `Impact Shake`).
   - **4 Skrip Bersambung Vertical 9:16 (`Part 1` s.d. `Part 4 Finale`, masing-masing `6` beat `P1-01..P4-06`, durasi target `40–48s` per Part)** dengan hook kuat di kalimat pertama dan CTA penutup *"Wait for Part 2/3/4... or watch the full video right now on YouTube, link in bio."* (Part 4: *"That's the end of the series... watch it on my YouTube channel, link in bio."*).
3. `dialog_[ep].csv` — 56 baris sinkron: `shot_id, act, timecode, camera_mode, silence_drop_s, editorial_overlay, narration_text`.
4. `prompts_[ep].json` — 56 prompt gambar Google Flow `16:9` dengan kunci anatomi **`B4++ Zero-Skin-Tone Expressive Stickman`** WAJIB di setiap shot berkarakter:
   - Kepala bulat putih kapur murni (`#F8F6F0`), **ZERO skin tone**, ekspresi mata/alis tajam bergaya novel grafis, rambut/topi/kacamata sesuai era, **ZERO telinga, ZERO hidung realistis**.
   - Tubuh memakai rompi/vest **tanpa lengan baju kain**, **tepat 2 lengan garis stick hitam tipis**, **sarung tangan kartun putih kapur**, 2 kaki garis stick hitam.
   - Latar neo-noir/historis kaya tekstur, pencahayaan sinematik, ZERO teks acak.
   - Sertakan juga prompt **Thumbnail Utama 16:9 (`T1_FINAL`)**, **Varian Clean Tanpa Teks (`T1_B_CLEAN_NOTEXT`)**, dan metadata 4 End-Card Shorts.
5. `titles_[ep].txt` — 1 Primary Winner Title (`<= 55` char) + 4 A/B Test Titles + Deskripsi YouTube ber-Chapter (0 em-dash) + Pinned Comment pemicu debat + Tags (`<= 500` char).
6. `SHORTS_UPLOAD_PACK_[ep].md` — Judul, deskripsi + CTA link in bio, dan 6 hashtag tertarget siap copas untuk Part 1–4 (YT Shorts + FB Pro Reels).
```

---

## PROMPT 2 — Generate `56` Plate Native `2K` di Google Flow + Parallel Pixel QC

Setelah Tahap 1 selesai, copas prompt ini untuk memproduksi seluruh `56` plate `2K` + Thumbnail 16:9 melalui Google Flow:

```text
Kamu adalah Google Flow Production Operator & Visual QC Director.
WAJIB baca dan ikuti penuh skill `flow-stickman-qc`, rule `google-flow-2k-mandatory.md`, dan rule `flow-still-parallel-qc.md`.

Tugas: generate, audit piksel, dan unduh seluruh aset **`B4++ Zero-Skin-Tone Expressive Stickman`** untuk episode **`[EP_ID]`** dari:
- Prompt JSON: `RESEARCH\[EP_ID]\prompts_[ep].json`
- Folder Output: `RESEARCH\[EP_ID]\shots\S001.jpg` s.d. `S056.jpg` dan `RESEARCH\[EP_ID]\thumbs\T1_[ep]_FINAL.png`, `T1_[ep]_B_CLEAN_NOTEXT.png`

ATURAN WAJIB (ZERO TOLERANCE):
1. **SATU operator per proyek/tab Google Flow** — jalankan batch terkontrol, dan begitu kartu preview muncul, jalankan inspeksi piksel independen lewat subagent `flow-pixel-review` SEBELUM mengunduh `2K`.
2. **HARD REJECT & REGENERATE** bila ada cacat sekecil apa pun:
   - Warna kulit peach / berubah jadi manusia realistis (*style drift*)
   - Lengan baju kain (wajib sleeveless vest + 2 lengan stick hitam murni + sarung tangan putih)
   - Lengan/tangan ekstra (>2), telinga, hidung, prop melayang, atau teks gibberish
3. **WAJIB UNDUH `2K` (`2K Resolusi ditingkatkan`, `2752×1536`)** — **DILARANG KERAS `1K` (`1376×768`)**! Jangan pernah downgrade diam-diam ke `1K`. Bila kena cooldown `2K`, beri jeda atau laporkan cooldown.
4. Setelah 56/56 shot + thumbnail lengkap, verifikasi otomatis semua file: lebar `>= 2500 px`, `0` missing, `0` duplikat hash/visual, lalu simpan log ke `log_[ep].csv` dan `QA_[ep].md`.
```

---

## PROMPT 3 — Produksi Final `1` Video Utama 16:9 + `4` Video Vertical 9:16 V2 + Zero-Defect QA

Setelah `56/56` plate `2K` dan thumbnail lulus audit, copas prompt ini untuk memproduksi seluruh 5 video final (sudah memasukkan SEMUA penyempurnaan dari EP01, EP02, dan EP03!):

```text
Kamu adalah Production Editor & Audio-Visual Director (`b4pp-flow-stickman-studio`).
WAJIB baca dan ikuti penuh:
1. Skill `b4pp-flow-stickman-studio` (V4)
2. `style-bible/02_ARC_CAMERA_PACING_GRAMMAR.md`
3. Skill `2d-longform-viral-camera-pacing-fx` & referensi `b4-audio-direction.md`

Tugasmu: produksi paket FINAL **`[EP_ID]` (`B4++`)** berupa **5 video lengkap siap upload**:
- **1 Video Utama YouTube 16:9 (`1920×1080 @ 30fps`, `~10:00`)**
- **4 Video Vertical 9:16 berurutan (`Part 1` s.d. `Part 4 Finale`, `1080×1920 @ 30fps`, `~42–50s` per Part)** untuk **YouTube Shorts & Facebook Pro Reels**

JANGAN generate ulang gambar dari Google Flow — seluruh 56 plate Native `2K` (`S001.jpg`–`S056.jpg`) dan thumbnail sudah bersih di `RESEARCH\[EP_ID]\`!
Gunakan skrip template di `pipeline-templates/` (disesuaikan untuk `[EP_ID]`) dan simpan seluruh hasil akhir ke `VIDEO ANIMASI\[EP_ID]\review\`.

STANDAR WAJIB TERKUNCI (EP01–EP03 V4):
1. **VOICEOVER & 5 SILENCE DROPS**:
   - Gemini TTS `Orus` (4-tier failover, baca API key dari `.env.local` / env, JANGAN cetak key). Gaya narator dokumenter investigasi US tenang & tajam (`158–165 WPM`, Main `tempo=1.000x`, Shorts `1.180x`, First-Frame Audio Onset `<= 0.15s`).
   - Shot yang memiliki mid-shot Silence Drop WAJIB disintesis sebagai **2 klip solo terpisah** (`partA + silence + partB`).
   - WAJIB jalankan **100% Blind Audio Audit** pada seluruh 80 klip (`56` Main + `24` Shorts) sampai `Flagged: 0`.
2. **SOUND DESIGN & POST-AAC TRUE PEAK LOCK**:
   - Tone.js 4-stem BGM neo-noir via Playwright headless (`Tone.FeedbackDelay`, DILARANG `Tone.Freeverb`).
   - `earshot` zero-horn foley & seamless room-tone beds (`0%` klakson/mobil lewat nyasar).
   - 5 Mandatory Silence Drops (`0.6s–0.8s`) BGM + ambien mati total.
   - Saat mux AAC `192k / 48 kHz`, WAJIB pasang `highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false` agar **Post-AAC `I = -14.0 ± 0.3 LUFS` dan `True Peak <= -1.2 dBFS`** (`< -1.0 dBFS` keras!).
   - WAJIB ekstrak & dengarkan langsung (`read_file`) 2 sampel audio 20 detik (Opening + Klimaks Silence Drop) sebelum render video!
3. **VIDEO UTAMA 16:9 (`1920×1080 @ 30fps`)**:
   - **ZERO BURNED-IN SUBTITLES** di dalam video 16:9; ekspor `.srt` eksternal sinkron audio (`0` AI-leaks, `0` ALL-CAPS).
   - **HANYA `7` Editorial Archival Captions** tanpa kotak/pill, tanpa `CCTV REC`, tanpa neon glow (`2×` supersampled). WAJIB jalankan `--preview-overlays` dan inspeksi visual dulu sebelum full render!
   - Kamera 2.5D Surge-and-Hold (`cv2.INTER_CUBIC` dari plate `2K` + *living micro-breathe*, `freezedetect = 0`).
   - Encode CPU-Safe (`4` worker × `-threads 1`): **`libx264 -tune animation -crf 22 -preset medium -pix_fmt yuv420p -movflags +faststart`** (ukuran ideal `~430–540 MB`, JANGAN pakai `crf 18` yang membengkak jadi `800+ MB`!).
   - Tanam cover `T1_[ep]_FINAL.png` sebagai `attached_pic` (**JANGAN pakai `-shortest`**!).
4. **4 VIDEO VERTICAL 9:16 SERIALIZED (V2 VIRAL STYLE — ANTI-SPOILER!)**:
   - Wajib font **`Anton.ttf` + `ArchivoBlack.ttf`** (JANGAN pakai `Segoe UI` biasa!).
   - Top Header 2 baris putih + emas, **DILARANG KERAS memasang badge `PART 1/4` / `PART X/4`** di header maupun End-Card agar tidak membocorkan jumlah part!
   - Burned-in kinetic subtitles ALL-CAPS (`y=1290`), outline hitam tebal + 3D shadow + highlight kata kunci emas/merah + elastic pop-in bounce, otomatis hilang saat End-Card masuk.
   - Bespoke obsidian End-Card (`3.80s`): `WAIT FOR PART 2` / `WAIT FOR PART 3` / `WAIT FOR PART 4` / `FULL CASE COMPLETE` + preview plate berikutnya + ikon Play merah YouTube `WATCH FULL VIDEO ON YOUTUBE` + tombol emas `LINK IN BIO` (**ZERO titik kuning nyasar**, **ZERO badge `PART X/4`**).
   - Encode `CRF 21`, ekspor juga `4` file `.srt` terpisah dan simpan `SHORTS_EPXX_ENDCARD_P1..P4.png` di `review\`.
5. **ZERO-DEFECT HARD GATE QA & HANDOVER**:
   - Jalankan `qa_hardgate.py` -> wajib lulus semua (`black=0`, `freeze=0`, `Post-AAC TP <= -1.0 dBFS`, `onset <= 0.15s`, `attached_pic=1`, `AI-leaks=0`).
   - Inspeksi visual 4 contact sheet (`qa_main_16up.jpg`, `qa_main_7editorial_peaks.jpg`, `qa_main_1to1_sharpness_crop.png`, `qa_all_4_shorts_4x4.jpg`) DAN tonton langsung klip `.mp4` final via `read_file`.
   - Salin thumbnail, `titles.txt`, `SHORTS_UPLOAD_PACK.md`, dan `VIDEO_QA.md` ke `review\`. Di laporan akhir (Bahasa Indonesia), sertakan link `file:///` ke semua file + teks siap copas (judul, deskripsi dengan **timestamp Chapter aktual dari `retime.json`**, pinned comment, tags, dan paket 4 Shorts).
```

---

## PROMPT 4 — Prompt Cepat Revisi / Perbaikan Spesifik

### A. Fix Ukuran Video 16:9 Terlalu Besar (>600 MB) atau Post-AAC True Peak > -1.0 dBFS
```text
Tolong perbaiki file final 16:9 di `VIDEO ANIMASI\[EP_ID]\review\`:
1. Jika ukuran file > 600 MB, re-encode dengan `libx264 -tune animation -crf 22 -preset medium -pix_fmt yuv420p -movflags +faststart` (`-threads 4` CPU-safe).
2. Jika Post-AAC True Peak > -1.0 dBFS, re-mux audio dengan `-af "highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false"` (AAC 192k 48kHz) sampai `TP <= -1.2 dBFS` dan `I ≈ -14.0 LUFS`.
3. Pastikan cover `attached_pic` tetap tertanam (JANGAN pakai `-shortest`) lalu verifikasi dengan `ffprobe` + `ebur128` dan perbarui `VIDEO_QA.md`.
```

### B. Repair 1–3 Shot Google Flow yang Cacat Tanpa Mengulang Semua
```text
Hanya perbaiki shot `[S0XX, S0YY]` di `RESEARCH\[EP_ID]\shots\` menggunakan skill `flow-stickman-qc`:
- Alasan reject: `[sebutkan cacat, misal: ada lengan ekstra / warna kulit peach / teks acak]`
- Generate ulang dengan kunci `B4++ Zero-Skin-Tone Stickman`, wajib lolos `flow-pixel-review`, wajib unduh `2K Resolusi ditingkatkan` (`>= 2500 px`), lalu timpa file `S0XX.jpg` dan render ulang HANYA chunk 16:9 & Short Part yang memakai shot tersebut.
```

---

## PROMPT 5 — Kunci Keras AI Agent Lain (Fix EP04+ Identik EP01–EP03)

Gunakan prompt di bawah ini setiap kali AI agent lain hasilnya melenceng, berbeda gaya, atau kamu ingin memaksanya memproduksi **Episode 4 (atau Episode 5+)** persis 100% sama dengan standar **EP01–EP03**.

Cukup ganti `[EP_ID]` dan `[TOPIK_ATAU_FOLDER_EP04]` lalu copas seluruh blok di bawah ke chat agent tersebut:

```text
STOP BERIMPROVISASI DAN STOP BIKIN GAYA SENDIRI!
Hasil video dan thumbnail Episode 4 kamu sebelumnya BERBEDA JAUH dari standar Episode 1–3 saya.

Sekarang ikuti perintah keras ini TANPA BANTAHAN dan TANPA LOMPAT LANGKAH:

1. CLONE / PULL VERSI TERBARU REPO REFERENSI RESMI SAYA:
   https://github.com/Sorosjenaka/Video-Flow
   (Jika folder `Video-Flow` sudah ada, jalankan `git pull origin main` dan jalankan ulang `powershell -ExecutionPolicy Bypass -File .\install_on_new_laptop.ps1` agar aturan `b4pp-ironclad-clone-law.md` dan skill terbaru terpasang!)

2. WAJIB BACA & LIHAT PAKAI MATAMU SENDIRI (`read_file`) SEBELUM MENULIS 1 BARIS KODE ATAU MEMBUAT 1 GAMBAR:
   - Baca penuh: `Video-Flow/rules/b4pp-ironclad-clone-law.md`
   - Baca penuh: `Video-Flow/HOW_TO_WORK_EP04_PLUS.md`
   - Baca penuh: `Video-Flow/skills/b4pp-flow-stickman-studio/SKILL.md`
   - BUKA & AMATI SEMUA 7 GAMBAR BUKTI VISUAL DI `Video-Flow/golden-references/`:
     * `01_THUMB_EP01_HotelNewWorld.jpg`
     * `02_THUMB_EP02_BaringsBank.jpg`
     * `03_THUMB_EP03_Tokyo300M.jpg`
     * `04_MAIN_16x9_7EDITORIAL_EP03.jpg`
     * `05_MAIN_16x9_16UP_EP03.jpg`
     * `06_SHORTS_9x16_4x4_EP03.jpg`
     * `07_SHORTS_9x16_4x4_EP01.jpg`

3. KONFIRMASI VISUAL DULU SEBELUM KERJA:
   Setelah melihat 7 gambar di `golden-references/`, sebutkan secara singkat apa saja perbedaan hasil Episode 4 kamu sebelumnya dibanding standar EP01–EP03 (thumbnail, gaya stickman, teks 16:9, gaya Shorts 9:16, End-Card, audio/ukuran file).

4. KERJAKAN ULANG EPISODE `[EP_ID]` (`[TOPIK_ATAU_FOLDER_EP04]`) DENGAN HUKUM BESI BERIKUT:
   - **DILARANG mengarang skrip render sendiri** (dilarang `ffmpeg zoompan` murahan, MoviePy, atau subtitle CapCut). **WAJIB salin & adaptasi skrip resmi di `Video-Flow/pipeline-templates/`**:
     * Thumbnail: WAJIB pakai `make_thumbnail_b4pp_template.py` di atas plate Google Flow `2K` bersih TANPA TEKS (ruang gelap kosong 40% kiri atas, stickman hero di kanan 55–60%). DILARANG membiarkan AI menulis teks di thumbnail!
     * VO & Retime: WAJIB pakai `generate_vo_template.py` (Gemini TTS `Orus`, 2-solo split untuk 5 Silence Drops, 100% Blind Audit sampai `Flagged: 0`) + `audit_and_sync_template.py` + `build_retime_template.py`.
     * Audio: WAJIB pakai `build_earshot_sfx_template.py` (zero klakson) + `render_bgm_tone_template.py` (`Tone.FeedbackDelay`, DILARANG `Tone.Freeverb`) + `build_master_audio_template.py`. Dengarkan dulu 2 sampel `.wav` 20 detik via `read_file`!
     * Video Utama 16:9: WAJIB pakai `render_16x9_template.py` (`--preview-overlays` dulu -> cek mata -> `--workers 4 --crf 22`, ukuran ~430–540 MB, **ZERO burned-in subtitles**, hanya `6–8` Editorial Archival Captions tanpa kotak, cover `attached_pic` TANPA `-shortest`, Post-AAC `alimiter=limit=0.72` -> `I ≈ -14.0 LUFS` & `TP <= -1.2 dBFS`).
     * 4 Shorts Vertical 9:16 (`Part 1`–`Part 4 Finale`): WAJIB pakai `build_shorts_4part_template.py` (`--crf 21`, font **`Anton.ttf` + `ArchivoBlack.ttf`** dari `pipeline-templates/fonts/`, **ZERO badge `PART X/4`** di header maupun End-Card, subtitle kinetik ALL-CAPS emas/merah, End-Card obsidian `prebake_custom_endcard()` bebas titik kuning nyasar, `4× .srt` terpisah).
   - **Aset Google Flow `2K` (`B4++ Zero-Skin-Tone Expressive Stickman`)**:
     * Jika ada plate shot yang melenceng (warna kulit peach / lengan baju kain / lengan ekstra / resolusi `1K` < 2500px), WAJIB perbaiki hanya shot yang cacat lewat Google Flow `2K Resolusi ditingkatkan` + `flow-pixel-review`!

5. HARD GATE WAJIB SEBELUM LAPOR SELESAI:
   - Jalankan `qa_hardgate_template.py` (WAJIB `black=0`, `freeze=0`, `AI-leaks=0`, `Post-AAC TP <= -1.0 dBFS`, `onset <= 0.15s`, `attached_pic=1`).
   - Bandingkan langsung via `read_file`: Thumbnail baru vs `golden-references/01..03_THUMB_*.jpg`, Contact Sheet 16:9 vs `04..05`, dan Contact Sheet 4×4 Shorts vs `06..07`, lalu tonton klip `.mp4` final.
   - Jika masih ada perbedaan sekecil apa pun dengan EP01–EP03 -> PERBAIKI SENDIRI DULU, JANGAN LAPOR SELESAI!
```
