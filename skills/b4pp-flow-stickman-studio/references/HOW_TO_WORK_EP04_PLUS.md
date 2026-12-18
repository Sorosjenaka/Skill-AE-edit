# SOP KERJA WAJIB EPISODE 4+ (`HOW_TO_WORK_EP04_PLUS.md`)

Ikuti urutan **9 langkah berurutan** ini tanpa melompati 1 langkah pun. Setiap langkah menggunakan skrip resmi di `pipeline-templates/` agar hasil Episode 4, 5, 6, dst. **100% identik** dengan Episode 1, 2, dan 3.

---

## Langkah 0 — Kalibrasi Mata & Aturan (2 Menit, WAJIB!)
1. Baca `rules/b4pp-ironclad-clone-law.md` dan `skills/b4pp-flow-stickman-studio/SKILL.md`.
2. Buka SEMUA gambar di `golden-references/` pakai `read_file` agar kamu melihat persis gaya Thumbnail, 16:9 Editorial, dan 4× Shorts EP01–EP03.

## Langkah 1 — Pra-Produksi Naskah & Metadata (`RESEARCH/<EP_ID>/`)
Siapkan 6 file sinkron 1-to-1 (lihat contoh nyata di `examples/EP03_tokyo_300m_yen_1968/`):
- `01_FACT_DOSSIER.md` (fakta terverifikasi, angka, tanggal, sumber primer)
- `MASTER_SCRIPT.md` (5-Act `~10:00`, `56` shot `S001–S056`, `5` Silence Drops, `7` Editorial Captions + **4 skrip Shorts bersambung `P1-01..P4-06`**)
- `dialog_<ep>.csv` (`56` baris)
- `prompts_<ep>.json` (`56` prompt Google Flow `B4++ Zero-Skin-Tone Stickman` + 1 prompt Thumbnail bersih tanpa teks dengan ruang gelap di 40% kiri atas!)
- `titles_<ep>.txt` (1 judul utama + 4 A/B + deskripsi ber-chapter + pinned comment + tags `<= 500` char)
- `SHORTS_UPLOAD_PACK_<ep>.md` (judul, deskripsi + CTA bio, & 6 hashtag untuk Part 1–4)

## Langkah 2 — Generate `56` Plate Native `2K` + Base Thumbnail di Google Flow
- Gunakan skill `flow-stickman-qc` + rule `google-flow-2k-mandatory.md`.
- **Satu operator per tab Google Flow**. Periksa piksel preview via `flow-pixel-review` SEBELUM klik unduh `2K`.
- **WAJIB `2K Resolusi ditingkatkan` (`>= 2500 px` lebar)** untuk seluruh `S001.jpg..S056.jpg` dan `T1_<ep>_RAW_2K.jpg`.
- Pastikan **0% warna kulit peach, 0% lengan baju kain, 0% >2 lengan, 0% teks acak**.

## Langkah 3 — Buat Thumbnail Resmi Pakai `make_thumbnail_b4pp_template.py`
**DILARANG** membiarkan AI menulis teks di thumbnail atau mendesain gaya lain! Jalankan:
```powershell
python .\pipeline-templates\make_thumbnail_b4pp_template.py `
  --input "RESEARCH\<EP_ID>\thumbs\T1_<ep>_RAW_2K.jpg" `
  --out-dir "RESEARCH\<EP_ID>\thumbs" `
  --prefix "T1_<ep>" `
  --line1 "HOOK 2 KATA" `
  --line2 "ANGKA/HOOK UTAMA" `
  --accent gold `
  --meta "LOKASI · TAHUN"
```
- **WAJIB buka `T1_<ep>_FINAL.png` via `read_file`** dan bandingkan berdampingan dengan `golden-references/01..03_THUMB_*.jpg`! Jika teks menabrak kepala stickman atau kontras kurang -> atur `--left-x`, `--top-y`, `--max-w`, `--darken-left` (atau regenerate `T1_<ep>_RAW_2K.jpg` agar hero bergeser lebih ke kanan) sampai **100% setara EP01–EP03**!

## Langkah 4 — Voiceover Gemini TTS `Orus` (`80` Klip) + 100% Blind Audio Audit
- Salin `pipeline-templates/generate_vo_template.py`, `build_retime_template.py`, dan `audit_and_sync_template.py` ke `VIDEO ANIMASI/<EP_ID>/scripts/`, lalu sesuaikan `SRC_DIR`, `PROJ_DIR`, `SHORTS_LINES`, dan 5 mid-shot Silence Drop splits.
- Jalankan sintesis `80` klip (`56` Main + `24` Shorts), pace Main=`1.000x`, Shorts=`1.180x`.
- Shot dengan mid-shot Silence Drop **WAJIB disintesis sebagai 2 klip solo terpisah** (`partA + silence + partB`).
- Jalankan Blind Audit hingga **`Flagged: 0`**, lalu bangun `retime.json`, `synced_human_cues.json`, dan `review/<EP_ID>_captions.srt` (`AI-Leaks=0`, `ALL-CAPS=0`).

## Langkah 5 — Sound Design (`earshot` + Tone.js) & Audition Langsung
- Salin & jalankan `build_earshot_sfx_template.py` (100% zero-horn foley & seamless room-tone beds).
- Salin & jalankan `render_bgm_tone_template.py` (4 stem neo-noir via Playwright headless — WAJIB `Tone.FeedbackDelay`, DILARANG `Tone.Freeverb`).
- Salin & jalankan `build_master_audio_template.py` (5 dead-silence drops, `-14.0 LUFS`).
- **WAJIB ekstrak 2 klip `.wav` 20 detik** (Opening + Klimaks Silence Drop) dan **dengarkan langsung via `read_file`** sebelum mulai render video!

## Langkah 6 — Render Video Utama `16:9` (`CRF 22`, ZERO Burned-In Subs)
- Salin `pipeline-templates/render_16x9_template.py`, sesuaikan 7 `EDITORIAL_CAPTIONS` dan profil kamera per shot.
- **WAJIB jalankan `--preview-overlays` dulu** dan buka gambar preview via `read_file` — pastikan tidak ada 1 teks pun menabrak wajah/baju terang!
- Render penuh: `python render_16x9.py --workers 4 --crf 22` (`~430–540 MB`, CPU-safe).
- Mux audio akhir dengan filter wajib:
  `-af "highpass=f=38,lowpass=f=15500,alimiter=limit=0.72:attack=0.5:release=30:level=false"`
- Tanam cover `T1_<ep>_FINAL.png` via `-c:v:1 copy -disposition:v:1 attached_pic` (**TANPA `-shortest`!**).

## Langkah 7 — Render 4 Video Vertical `9:16` Berurutan (`CRF 21`, Standar V2/V4)
- Salin `pipeline-templates/build_shorts_4part_template.py`, sesuaikan `PARTS_CONFIG` (`h1`, `h2`, `endcard_title`, `endcard_plate`, `endcard_sub`, `beats`, `GOLD_WORDS`, `CRIMSON_WORDS`), pastikan font menunjuk ke `pipeline-templates/fonts/Anton.ttf` & `ArchivoBlack.ttf`.
- Pastikan **0% badge `PART X/4`**, **0% titik kuning nyasar**, dan End-Card obsidian 100% pakai `prebake_custom_endcard()`.
- Jalankan `python build_shorts_4part.py --parts 1 2 3 4 --crf 21` (otomatis menyimpan `4× .mp4`, `4× _captions.srt`, dan `SHORTS_EPXX_ENDCARD_P1..P4.png` di `review/`).

## Langkah 8 — Automated Zero-Defect QA + Visual Parity Check vs `golden-references/`
- Salin & jalankan `pipeline-templates/qa_hardgate_template.py`.
- Verifikasi metrik wajib:
  - Main 16:9: `1920×1080 @ 30fps`, `~430–540 MB`, `black=0`, `freeze=0`, `attached_pic=1`, Post-AAC `I ≈ -14.0 LUFS`, `TP <= -1.2 dBFS`, `onset <= 0.15s`, `0` burned-in subs, `AI-leaks=0`.
  - 4× Shorts 9:16: `1080×1920 @ 30fps`, `<= 60s` per Part, `black=0`, `freeze=0`, Post-AAC `I ≈ -14.0 LUFS`, `TP <= -1.2 dBFS`, `onset <= 0.15s`, `AI-leaks=0`.
- **WAJIB inspeksi visual via `read_file`** terhadap `qa_main_16up.jpg`, `qa_main_7editorial_peaks.jpg`, `qa_main_1to1_sharpness_crop.png`, `qa_all_4_shorts_4x4.jpg` **DAN tonton langsung klip `.mp4` final** (opening, klimaks, 1 Short penuh + End-Card Finale)! Bandingkan langsung dengan `golden-references/`. Bila ada 1 cacat atau gaya melenceng -> **FIX & RENDER ULANG DULU!**

## Langkah 9 — Handover Lengkap ke User
Salin `T1_<ep>_FINAL.png`, `T1_<ep>_B_CLEAN_NOTEXT.png`, `titles_<ep>.txt`, `SHORTS_UPLOAD_PACK_<ep>.md`, dan `VIDEO_QA.md` ke `review/`. Laporkan dalam Bahasa Indonesia dengan link `file:///` ke semua file + teks siap copas (termasuk timestamp `Chapters:` aktual dari `retime.json`!).
