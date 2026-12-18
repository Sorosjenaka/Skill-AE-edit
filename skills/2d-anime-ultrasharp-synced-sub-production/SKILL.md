---
name: 2d-anime-ultrasharp-synced-sub-production
description: >-
  Production-hardened end-to-end 2D Bold Anime YouTube Long-Form (16:9 1080p) + 2 Teaser Shorts (9:16 CTA)
  pipeline proven across EP_US01 & EP_US02 (Komo V3). Enforces 100% BLIND Voiceover Anti-Spill Verification,
  TRUE Audio-Synced Subtitles (-0.05s perceptual look-ahead, ZERO subtitle lag), Strict Anti-AI Human Subtitle
  Sanitization (ZERO `;`, `:`, `—`, `--`, `...`, `!!`, `?!`, ZERO full ALL-CAPS sentences, 100% verbatim voice match),
  Smart Dual-Resolution 2K+1K Ultra-Sharp Anime Finish (ZERO grain, ZERO bloom blur, INTER_CUBIC camera,
  2x supersampled diegetic text, libx264 -tune animation -crf 20 -> ~180-230 MB & Laplacian >= 1400),
  Tone.js 4-stem BGM + Real CC0/Earshot SFX with linear alimiter post-AAC True Peak lock (<= -1.0 dBFS),
  and automated Zero-Defect QA Hard Gates. Use whenever producing or fixing any 2D illustrated/anime storytelling
  YouTube episode or Shorts funnel.
---

# `2d-anime-ultrasharp-synced-sub-production` — Ultra-Sharp, Audio-Synced & Anti-AI 2D Anime Video Production System

Skill produksi permanen hasil penyempurnaan nyata dari **EP_US01 V2.1**, **EP_US02 V2.2**, & **EP_US03** (*Komo V3 Bold Solid Anime*) untuk menghasilkan paket **1 Video Utama YouTube 16:9 (`6–10 menit`, `1920×1080 @ 30fps`) + 2 Teaser Shorts 9:16 ber-CTA (`1080×1920 @ 30fps`)** yang **tajam silet, bebas burik, bebas suara bocor antar-slide, bebas subtitle terlambat, bebas typo ASR, render Shorts 18× lebih cepat, dan 100% bebas pola tulisan AI**.

Gunakan berdampingan dengan `2d-longform-viral-camera-pacing-fx` (hukum kamera *Surge-and-Hold*, *Sub-Beat Splitting*, *Heatmap Peak*, & *Silence Drops*) serta trio Real SFX (`openverse-media-sfx`, `earshot`, `real-sfx`).

---

## 1. Hukum #1 — Voiceover Gemini TTS Multi-Key + **4-TIER MODEL FAILOVER** + **MANDATORY BLIND AUDIO AUDIT** (0% Bocor & Anti-Habis Kuota!)

**Pelajaran Kritis EP_US02 & EP_US03:**
- Memverifikasi audio dengan mengirim 4–6 klip sekaligus **ATAU** menyertakan `EXPECTED SCRIPT` di prompt menyebabkan *confirmation bias* — model meloloskan klip yang kata awalnya terpotong atau ujungnya bocor ke slide sebelah!
- Kuota gratis `gemini-2.5-flash-preview-tts` hanya `10 RPD/key`. Bila tidak otomatis *failover* ke generasi Gemini TTS berikutnya, produksi terhenti di tengah episode!

### Aturan Wajib VO:
1. **Multi-Key Rotation + 4-Tier Official Gemini TTS Failover (Gratis, 0 Kredit ElevenLabs):**
   - Muat seluruh key Google AI Studio (`AQ.*` & `AIza*`) dari `.env.local` / environment ke `KeyPool` dengan rotasi *round-robin* (**dilarang mencetak key ke log!**).
   - **WAJIB rotasi otomatis 4 model TTS resmi** saat seluruh key mencapai `10 RPD` pada satu model:
     1. `gemini-2.5-flash-preview-tts` (`audio/l16` raw PCM16 24kHz)
     2. `gemini-3.1-flash-tts-preview` (`audio/l16` raw PCM16 24kHz — *timbre* `Puck`/`Aoede` identik!)
     3. `gemini-3.8-flash-tts` (`audio/wav` ber-header `RIFF`)
     4. `gemini-3.8-flash-lite-tts` (`audio/wav` ber-header `RIFF`)
   - **Wajib deteksi header `RIFF`**: bila `raw_bytes[:4] == b"RIFF"` atau `"wav" in mime_type`, simpan langsung sebagai WAV; bila tidak, bungkus sebagai PCM16 24kHz mono!
   - Semua baris karakter pendukung (`CLERK`/`GRANDMA`) & puncak *acting* narator WAJIB disintesis **solo 1-baris** (`0%` risiko *split*); batch narator maksimal **3 baris per batch** dengan jeda `1.6s`.
2. **Mandatory 100% BLIND Transcription Audit + `workers <= 2` (Anti-Confirmation Bias & Anti-429):**
   - Setelah *split* batch, jalankan `scripts/humanize_and_sync_subtitles.py blind-audit --workers 2`:
     - Kirim **1 klip WAV per 1 request** ke `gemini-3.5-flash` **TANPA** memberi `EXPECTED SCRIPT` di prompt!
     - Bandingkan secara matematis di Python: 2 kata awal, 2 kata akhir, dan selisih jumlah kata terhadap skrip CSV.
   - **Auto-Fix Solo:** Setiap klip yang terdeteksi bocor/terpotong (walau cuma 1 kata seperti `"Stranded."`, `"Fine!"`, `"Wait..."`, atau durasi `< 0.5s`) WAJIB di-*resynth* **solo 1-baris**, lalu diverifikasi ulang (*blind check* + dengarkan langsung lewat `read_file`).

---

## 2. Hukum #2 — **TRUE AUDIO-SYNCED SUBTITLES** (`-0.05s` Look-Ahead, ZERO Subtitle Lag!)

**DILARANG KERAS** menghitung waktu tampil subtitle dengan estimasi proporsional panjang huruf (`len(c) / tot_chars`)! Saat narator memberi jeda dramatis atau mempercepat tempo, estimasi karakter membuat subtitle terlambat/meleset **`1,2s – 4,2s`** dari suara aktual.

### Aturan Wajib Sinkronisasi Subtitle:
1. **Single Source of Truth (`synced_human_cues.json`):**
   - Jalankan `scripts/humanize_and_sync_subtitles.py --mode align` untuk setiap klip WAV final (1 klip per request via `gemini-3.5-flash`).
   - Hasilkan potongan cue pendek (`3–6` kata, maks `38–42` karakter) dengan *timestamp* **`start_s` & `end_s` presisi gelombang suara asli (`0.05s`)**.
   - Terapkan ***perceptual look-ahead* `-0.05s`** (`start_s = max(0, raw_start - 0.05)`), rapikan *gap* mini `< 0.28s`, dan *clamp* `end_s <= clip_dur + 0.04s` agar teks muncul serentak tepat saat kata terucap dan **tidak pernah bocor ke slide berikutnya**.
2. **Dipakai Serempak di 3 Output:**
   - **Video Utama 16:9**: Burn-in 1 baris rapi di bawah (`y=88%–92%`, `y_center=974px`, `42px` final via `2×` supersampling LANCZOS, putih `#FFFFFF` + kuning `#FFE818` pada *keyword*, *outline* hitam tipis, **0% menutupi wajah karakter**).
   - **Arsip `.srt` YouTube CC**: Diekspor langsung dari `synced_human_cues.json` yang sama.
   - **2 Teaser Shorts 9:16**: WAJIB membaca langsung `synced_human_cues.json` (`y=66%–74%`, `62px` final via `2×` supersampling) — **DILARANG meringkas teks caption secara manual** agar 100% verbatim sama persis dengan suara!

---

## 3. Hukum #3 — **STRICT ANTI-AI HUMAN SUBTITLE SANITIZER** (`0` Pola Tulisan AI!)

Penonton langsung curiga konten buatan AI bila melihat tanda baca kaku atau kalimat teriak ALL-CAPS di subtitle. Terapkan pembersih otomatis (`humanize_subtitle_text()` di `scripts/humanize_and_sync_subtitles.py`) dengan target **HARD GATE = `0` kebocoran**:

- **TERLARANG TOTAL (`0` muncul di seluruh subtitle & `.srt`):**
  - Titik koma **`;`**
  - Titik dua **`:`** *(kecuali penunjuk jam seperti `4:30`, `11:59`)*
  - *Em-dash* / *en-dash* / *double hyphen* **`—`**, **`–`**, **`--`**
  - Elipsis berlebihan **`...`** / **`…`**
  - Tanda baca ganda **`!!`**, **`?!`**, **`!?`**, **`??`**
  - Kalimat **ALL CAPS penuh** (`STOP EVERYTHING! HOW ON EARTH`) → WAJIB *natural sentence case* (`Stop everything! How on earth`) dengan penekanan visual melalui warna kuning pada *keyword*!
- **Pengaman *Edge-Case* & *ASR Homophone Gate* Otomatis (WAJIB SEBELUM RENDER!):**
  - Jaga singkatan & *proper noun* normal (`I`, `I'm`, `AM`/`PM` **hanya setelah angka/kata jam** — jaga `"am I"` tetap huruf kecil `"am I"`!, `ID`, `VIP`, `DMV`, `NASA`, `A4`, `4K`, `SUV`, nama karakter).
  - Auto-koreksi salah dengar ASR pada nama karakter utama (`Como/Kama/Kamo/Kuma/Coma/Koma/Elmo/Pomo/Gomo` → `Komo`), auto-hapus *echo* cue kembar berturut-turut, dan auto-pecah cue panjang `> 44` karakter!
  - **WAJIB jalankan `humanize_and_sync_subtitles.py diff-csv --csv dialog.csv --json synced_human_cues.json`** sebelum merender video untuk menangkap 100% homofon ASR (seperti `break` vs `brake`, `mini boss` vs `minibus`, `squeezehound` vs `squeeze horn`) sebelum 1 frame pun dirender!

---

## 4. Hukum #4 — **SMART DUAL-RESOLUTION ULTRA-SHARP ANIME FINISH** (Anti-Burik, Anti-650MB & 18× Faster Shorts!)

1. **ZERO Film Grain & ZERO Gaussian Bloom Blur**: Dilarang menambahkan noise per-frame atau Gaussian blur ke ilustrasi *bold cel-shaded anime* (menurunkan ketajaman -66% dan membengkakkan MP4 hingga >600 MB!).
2. **Smart Dual-Resolution Overscan (`2752×1536`):**
   - Gambar native **`2K` (`2752×1536`)**: Pertahankan 1:1 tanpa *downscale* awal + *Unsharp Mask* tajam (`sigma=1.0, amount=0.55`).
   - Gambar **`1K` (`1376×768`)**: *Upscale* ke `2752×1536` memakai **`cv2.INTER_LANCZOS4`** + *Unsharp Mask* (`sigma=1.1, amount=0.58`).
   - Transform kamera (`cv2.warpAffine`) WAJIB **`cv2.INTER_CUBIC`** (DILARANG `INTER_LINEAR`!).
3. **2× Supersampled Diegetic Text & UI:**
   - Permukaan perspektif di dalam adegan (papan nama, layar LED/TV, karcis, layar iPad, papan meja) WAJIB di-*pre-bake* langsung pada kanvas **`2752×1536`** memakai koordinat *quad* yang diverifikasi grid `10%×10%` sebelumnya (`cv2.warpPerspective(..., flags=cv2.INTER_CUBIC)`).
   - Semua *badge*, stempel jam, *stopwatch*, kartu pop-in, `(II) PAUSE`, dan subtitle WAJIB digambar pada resolusi **2×** lalu di-*downsample* memakai **`Image.LANCZOS`** ke kanvas `1920×1080` (`0%` tepi bergerigi!).
4. **Duration-Adaptive 1-Pass Encode Ramping & Kristal (CPU-Safe Windows — Anti Re-Encode!):**
   - `4` worker paralel × `ffmpeg -threads 1`, `libx264 -preset medium -tune animation -pix_fmt yuv420p` + `-movflags +faststart` + *embed* lossless thumbnail (`-c:v:1 png -disposition:v:1 attached_pic`):
     - Durasi **`<= 08:30`** (atau `< 60%` native 2K): gunakan **`-crf 20`** (`~200–235 MB`).
     - Durasi **`> 08:30`** atau **`>= 65%` native 2K** berdetail rapat (seperti EP_US03 `09:21`, 47 shot 2K): langsung gunakan **`-crf 22`** pada Pass 1 → hasil **`~235–255 MB`** (`<= 280 MB` Gate PASS tanpa *re-encode* ulang!) dengan **Laplacian Sharpness `~2300+`**!
5. **Pre-Cache Blurred 9:16 Background di Shorts (18× Lebih Cepat — ~40 Detik per Short!):**
   - **DILARANG** menjalankan `cv2.GaussianBlur(bg, sigmaX=36)` di setiap frame `1080×1920` (memakan ~12 menit CPU per Short!).
   - **WAJIB** *cache* hasil latar buram per `shot_id` (`bg_cache[sid]`) 1 kali saja per gambar, lalu pakai ulang untuk semua frame shot tersebut — hasil piksel 100% identik namun waktu render turun dari `12 menit` menjadi **`~40 detik`**!

---

## 5. Hukum #5 — Audio Voice-First, Real SFX Trio, Tone.js Anti-Collision & Post-AAC True Peak Lock

1. **Tone.js 4-Stem BGM (Anti-Timestamp-Collision)**: Selalu pisahkan *bass drone* (`Tone.MonoSynth`) dari drum (`Tone.MembraneSynth`) dan pastikan tidak pernah menjadwalkan 2 not pada *timestamp* yang persis sama pada satu instance `Tone.MembraneSynth` (mencegah error `Start time must be strictly greater than previous start time`). Ducking `-21 dB` saat VO aktif + **Mandatory Silence Drops (`0.5s–0.9s` mati total)** tepat sebelum *punchline* kering.
2. **100% Real SFX (Bukan Beep Sintetis)**: Ambil dari `openverse-media-sfx` (CC0 Freesound) + `earshot` + `real-sfx`. Selalu decode WAV `earshot` 24-bit/float memakai `ffmpeg -f f32le -ar 48000 -ac 2 pipe:1` (jangan asumsi `int16` di `wave` Python).
3. **Post-AAC True Peak Hard Lock (`<= -1.0 dBFS`):**
   - FFmpeg `alimiter` default mengaktifkan `level=true` (auto-boost balik ke 0 dBFS!).
   - WAJIB kunci linear limiter setelah `loudnorm`:
     - Video Utama 16:9: `alimiter=limit=0.58:level=disabled:attack=1:release=40:asc=false` → post-AAC `I ≈ -14.5 LUFS`, `TP ≈ -2.0..-3.3 dBFS`.
     - Shorts 9:16 (lebih padat transient): `alimiter=limit=0.52:level=disabled:attack=1:release=40:asc=false` → post-AAC `I ≈ -14.9 LUFS`, `TP ≈ -2.6..-5.2 dBFS`.

---

## 6. Hukum #6 — 2 Teaser Shorts 9:16 CTA (Auto-Measure Endcard Arrow) + Pre-Completion QA Hard Gate

1. **Struktur 4-Babak Shorts (`35–48s`, `1080×1920 @ 30fps`)**: Paradox Hook (`0–4s`) → Eskalasi Cepat → Hard Cliffhanger → **`4.0s` Black End-Card CTA**. **WAJIB ukur bounding-box panah statis** pada `SHORTS_EPXX_ENDCARD_9x16.png` terlebih dahulu (jangan pakai koordinat hardcode episode lama!), hapus bersih dengan warna latar pojok bawah, lalu animasikan **1 panah kuning/oranye memantul kiri-bawah** menuju tombol *Related Video* tanpa *double-arrow*.
2. **Mandatory QA Hard Gate (`scripts/qa_ultrasharp_hardgate.py` — AUTO-REJECT bila ada 1 gagal!):**
   - [ ] **Blind Audio Audit**: `0` klip bocor/terpotong (`100%` verbatim).
   - [ ] **Subtitle Sync & Anti-AI Audit**: `0` tanda `;`, `:`, `—`, `--`, `...`, `!!`, `?!`, `0` kalimat ALL-CAPS, `100%` *real audio timestamps*.
   - [ ] **Laplacian Sharpness Gate**: Frame `Q001` MP4 1080p `>= 1200.0` DAN `>=` raw Lanczos 1080p.
   - [ ] **File Size Gate**: Video Utama 16:9 `<= 280 MB`.
   - [ ] **Post-AAC Loudness Gate**: `I` di `-15.5 .. -13.5 LUFS` & **`TP <= -1.0 dBFS`** untuk Main + Short 1 + Short 2.
   - [ ] **Zero Freeze & Visual Contact Sheet Check**: `freezedetect` (`d=4.0s` untuk *intentional Surge-and-Hold*) = `0`, inspeksi langsung crop 1:1 1080p + 16-up milestone 16:9 + kedua contact sheet Shorts 9:16!

---

## 7. Script & Referensi Siap Pakai di Skill Ini
- `scripts/humanize_and_sync_subtitles.py` — CLI serbaguna untuk **Blind Audio Audit**, **True Audio-Synced Alignment**, dan **Anti-AI Human Subtitle Sanitization** pada episode mana pun.
- `scripts/qa_ultrasharp_hardgate.py` — CLI serbaguna untuk **Laplacian Sharpness Gate**, **Size Gate**, **Post-AAC Loudnorm Gate**, **Black/Freeze Gate**, & generator *contact sheet*.
- `references/pitfalls_and_fixes.md` — Katalog bug nyata dari EP_US01 & EP_US02 beserta solusi permanennya.
