---
name: yt-dlp-viral-forensics
description: >-
  Zero-API YouTube viral discovery, outlier ratio ranking (views/subs), Most-Replayed Retention Heatmap extraction,
  clean transcript & thumbnail capture, and fused rea-video + moodreel forensic pipeline using the installed Windows
  yt-dlp.exe CLI. Use whenever researching viral YouTube long-form or Shorts benchmarks before scripting, editing,
  or upgrading camera/pacing/audio production styles.
---

# `yt-dlp-viral-forensics` — Zero-API YouTube Discovery + Fused `rea-video` & `moodreel` Pipeline

Skill riset forensik YouTube 100% gratis (0 API key) yang menyatukan tiga mesin lokal Windows:
1. **`yt-dlp.exe`** (`C:\Users\Refalia\.rea-video\.venv\Scripts\yt-dlp.exe` & `C:\Users\Refalia\.local\bin\yt-dlp.exe`) — Discovery outlier (`views/subs`), metadata, transkrip asli (`.vtt`), thumbnail, **YouTube Most-Replayed Retention Heatmap**, dan unduhan ringan `720p`.
2. **`moodreel.exe`** (`C:\Users\Refalia\.moodreel\.venv\Scripts\moodreel.exe`) — Pengukuran matematis presisi (`origin`, `camera`, `dossier`, `measure`): kecepatan pan/push/zoom/roll kamera, kurva *easing* (*Surge-and-Hold*, `speeds up`, `slows down`, `in and out`), *film grain*, *bloom*, dan irama visual per shot.
3. **`rea-video.exe`** (`C:\Users\Refalia\.rea-video\.venv\Scripts\rea-video.exe`) — Bedah shot-by-shot (`decompose`, `summary`, `review`, `apply-review --by Antigravity`, `tiles`), separasi stem UVR (`vocals.wav`, `music.wav`), packaging teks/sticker, dan verifikasi multimodal.

---

## 1. Binary & Environment Paths (Windows Verified)
- `yt-dlp`: `C:\Users\Refalia\.rea-video\.venv\Scripts\yt-dlp.exe` (juga di `C:\Users\Refalia\.local\bin\yt-dlp.exe`)
- `rea-video`: `C:\Users\Refalia\.rea-video\.venv\Scripts\rea-video.exe`
- `moodreel`: `C:\Users\Refalia\.moodreel\.venv\Scripts\moodreel.exe`
- `ffmpeg`: `ffmpeg` (PATH, gunakan `-threads 4` / `-threads 2` agar 100% CPU-safe)
- Update `yt-dlp` kapan saja bila YouTube mengubah player: `yt-dlp -U`

---

## 2. Protokol Standar 4 Tahap (CPU-Safe & Cepat)

### Tahap 1 — Discovery & Outlier Ranking (Tanpa Download Video)
```powershell
yt-dlp --flat-playlist --dump-single-json --no-warnings "ytsearch10:<keyword niche>"
```
Filter kandidat yang memenuhi:
- Durasi sesuai format target (mis. `240–900s` untuk long-form, `<= 65s` untuk Shorts).
- Views tinggi (`>= 200K` untuk niche spesifik, `>= 1M` untuk benchmark utama).
- Ambil metadata detail & **Retention Heatmap** pada Top 5 kandidat:
```powershell
yt-dlp --dump-json --no-warnings --skip-download "https://www.youtube.com/watch?v=<VIDEO_ID>"
```
Hitung **`outlier_ratio = view_count / channel_follower_count`**:
- `>= 3.0x`: Strong outlier (format/topik menang melawan ukuran channel).
- `>= 10.0x`: Mega outlier (wajib bedah prioritas utama — mis. *Lost Legacy* `19.1x` subs!).
- Catat **`heatmap`** (`start_time`, `end_time`, `value == 1.0`): ini adalah detik persis yang paling sering diputar ulang jutaan penonton asli!

### Tahap 2 — Unduhan Ringan `720p` + Transkrip + Thumbnail + Surgical Slicing
Selalu pakai **`--sub-langs en --ignore-errors`** (JANGAN pakai `en.*` karena auto-translate seperti `en-zh` sering memicu HTTP `429 Too Many Requests`!):
```powershell
yt-dlp -f "bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/best[height<=720][ext=mp4]/best[height<=720]" `
  --merge-output-format mp4 `
  --write-subs --write-auto-subs --sub-langs en --ignore-errors `
  --write-thumbnail --convert-thumbnails jpg --no-warnings `
  -o "full.%(ext)s" "https://www.youtube.com/watch?v=<VIDEO_ID>"
```
Potong **2 segmen bedah ringan** (CPU-safe, tidak perlu membedah 10 menit penuh di `rea-video`):
1. **`hook_45s.mp4`** (`0:00–0:45`): menangkap Cold Open, Hook, Pattern Interrupt pertama, dan ritme Act 1 (~`15–25` shot).
2. **`heatmap_peak_25s.mp4`** (`peak_start - 5s`, durasi `25s`): menangkap momen *Most Replayed #1* untuk membongkar pemicu dopamin & replay penonton.

```powershell
ffmpeg -y -threads 4 -ss 0 -t 45 -i full.mp4 -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 128k hook_45s.mp4
ffmpeg -y -threads 4 -ss <PEAK_START> -t 25 -i full.mp4 -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 128k heatmap_peak_25s.mp4
```

### Tahap 3 — Bedah Gabungan `moodreel` + `rea-video` (WAJIB DIGABUNG!)
Jalankan **Phase 1 (`moodreel`, cepat ~2 menit/video)** lalu **Phase 2 (`rea-video`, `--no-asr --no-speakers --workers 2` karena transkrip sudah didapat dari `yt-dlp`)**:

```powershell
# Phase 1: Moodreel quantitative camera, cadence & cinema finish
moodreel origin hook_45s.mp4 --out mood_origin
moodreel camera hook_45s.mp4 --json mood_camera.json > mood_camera.txt
moodreel dossier hook_45s.mp4 > mood_dossier.txt

# Phase 2: rea-video shot taxonomy, packaging & UVR audio stems (tanpa ASR berat!)
rea-video decompose hook_45s.mp4 -o rea_hook45 --lang en --no-asr --no-speakers --workers 2
rea-video summary rea_hook45/breakdown.json > rea_summary.txt
rea-video review rea_hook45
rea-video tiles heatmap_peak_25s.mp4 --every 2.0 -o heatmap_peak_tiles.jpg
```

> **Kenapa `--no-asr --no-speakers --workers 2` wajib pada Windows CPU?**
> Karena kita sudah mengunduh transkrip akurat langsung dari YouTube via `yt-dlp`, mematikan SenseVoice ASR lokal menghemat 10–15 menit waktu CPU dan mencegah hang saat RAM/CPU sedang berbagi dengan proses render lain.

### Tahap 4 — Visual Review Multimodal & Sync Skill Permanen
1. Inspeksi visual (`storyboard.jpg`, `audio.png`, `heatmap_peak_tiles*.jpg`, `full.jpg` thumbnail) — delegasikan ke subagent `research` (hasil teks-only) jika gambar `> 4` agar cache konteks sesi utama tetap cepat.
2. Isi `review_answers.json` (koreksi `code_render` -> `2d_animation`/`still_motion`, isi `story`, `hook`, `highlights`, `cast.style`), lalu jalankan:
   ```powershell
   rea-video apply-review rea_hook45 --by Antigravity --lang en
   ```
3. Kemas temuan ke Skill permanen dan sinkronkan ke **kedua root global**:
   - `C:\Users\Refalia\.gemini\config\skills\<skill-name>\`
   - `C:\Users\Refalia\.claude\skills\<skill-name>\`
4. Wajib sertakan bagian **"Rekomendasi Pemasukan Karakter"** di laporan akhir sesuai aturan studio `character-pose-variety.md`.
