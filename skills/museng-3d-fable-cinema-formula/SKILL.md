---
name: museng-3d-fable-cinema-formula
description: >-
  Unified Museng 3D Fable & Story Cinema Production Formula fusing our locked EP014 v3 / EP017 v2 Crisp MSAA
  SDF 3D engine with forensic DNA from fb_video_6.mp4 ("One Chicken Explains It" — 73.2s, 96% render_3d ones/ones,
  17 rea-video shots / 4.31s avg, 100% moving camera, 54 SFX) and the 4-Pillar Addictive Storytelling system
  (fb video 2..5.mp4). Covers Emotional Color-Grading Shifts (Daylight -> 75% Desaturated -> Blue-Orange Campfire
  -> Volumetric Sunbeams -> Sunset Finale), In-Camera 3D Whip-Pans, Physical Sun-Rotation Time-Lapse,
  Mid-Video 3D Chalkboard Formula Anchor, Visual Continuity Tokens, Dual-Mode Acting (Pantomime vs Real FFT
  5-Viseme Lip-Sync), Dynamic Upper/Lower Collision-Avoidance Captions, and Antithesis + Micro-Pause + Dry
  Punchline Narration with Full-Circle Mirror Loops.
---

# Museng 3D Fable & Story Cinema Formula (`museng-3d-fable-cinema-formula`)

Formula animasi 3D **terpadu permanen** untuk channel **`Museng` (`@museng36`)** yang memadukan:
1. **Engine 3D Bebas Cacat Terkunci (`MUSENG EP014 v3 / EP017 v2 / EP015 V6`)**: Moodreel SDF rigs (`_base_rig.py`), Direct Hardware MSAA (`HOLD = 1`, `30fps`, ZERO `post3d` burik/mottle), Dual-Patch Face Controller, Real FFT 5-Viseme Lip-Sync, `blendPose` Anti-Teleport, Contact Shadows, GPU D3D11 2-worker.
2. **4-Pillar Storytelling Engine (`addictive-storytelling-4pillar-formula` dari `fb video 2..5.mp4`)**: *Story Ladder >= L4*, *Attention Trap* (*Stakes Trio → Big Question → Head Fake → Re-Hook*), *Retention by Action*, & *Illusion of Novelty*.
3. **3D Toon Fable Cinema DNA (`fb_video_6.mp4` — dianalisis via `rea-video` + `moodreel origin/measure`)**: `96% render_3d` (`three+assets`, kamera & subjek `ones` 30fps), `4.31s` avg shot, `100%` moving camera, `54` SFX, per-shot emotional color grading, in-camera 3D whip-pan, physical time-lapse, chalkboard mid-video anchor, & full-circle sunset loop.

---

## 1. Arsitektur Narasi & Story (8 Hukum Fabel/Cerita 60–90 Detik)

Gabungkan **4 Pilar (`fb video 2..5`)** dengan **Pola Fabel Sinematik (`fb_video_6.mp4`)**:

1. **Hook Paradoks Universal + Jangkar Visual Absurd (`00:00–00:04.8`)**:
   - Buka dengan pertanyaan sosial/konflik nyata yang memicu emosi semua orang, lalu patahkan kesan "kuliah" lewat **1 objek/karakter visual absurd** (contoh: *"Kenapa yang kaya makin kaya, yang miskin makin miskin? Satu ekor ayam menjelaskan semuanya."*).
   - **DILARANG** pasang banner HUD spoiler yang membocorkan twist/akhir cerita.
2. **Fair-Play Thought Experiment / Stakes Trio (`00:05–00:15`)**:
   - Kunci aturan main yang adil (*"Semua di-reset ke nol dengan 1 modal yang persis sama"*) ATAU Trio Stakes (*Karakter + Risiko Hilang + Deadline*). Penonton tidak bisa membantah premis sehingga atensi terkunci.
3. **Rule of Three Escalation (`00:16–00:36`)**:
   - Bangun perbandingan **3 pola/tindakan berbeda** (mis. *Kelompok 1: Instan/Konsumtif* → *Kelompok 2: Aman/Pasif* → *Kelompok 3: Strategis/Compounding*), atau 3 eskalasi komedi/satire yang makin dalam.
4. **Mid-Video Visual Formula Anchor / Chalkboard Interrupt (`35%–55%` Durasi)**:
   - Tepat di zona rawan *drop-off* (detik `32–42`), potong ke **papan tulis / papan putih 3D dengan teks/ikon tulis-langsung (*write-on*)** yang memadatkan seluruh cerita jadi **1 kalimat kutipan emas** (*Money Line* pemicu WhatsApp Share, mis. `2 = Telur` vs `3 = Ayam`).
5. **The Head Fake & Ironic Twist (`60%–82%` Durasi)**:
   - Balikkan ekspektasi penonton tepat saat mereka merasa tahu arahnya (*Kelompok 3 justru kewalahan oleh asetnya sendiri → mempekerjakan Kelompok 1 yang tadinya protes "UNFAIR!"... dibayar pakai telur*).
6. **Gaya Kalimat "Antithesis + Micro-Pause (`0.25–0.45s`) + Dry Punchline"**:
   - Daftar 3 naik → jeda → 1 kata jatuh: *"Semua koin, semua rumah, semua ladang... [0.35s] lenyap."*
   - Ironi kering 2 baris: *"Makan malam paling enak dalam tiga hari. [0.35s] Sekaligus yang terakhir."*
   - Satir deadpan: *"Jadi mereka lakukan satu-satunya hal yang bisa mereka lakukan. [0.30s] Mereka protes."*
   - Twist menohok: *"Mereka menawarkan pekerjaan. [0.35s] Dibayar pakai telur."*
7. **Retention by Action di Setiap Kalimat**:
   - **0% shot diam**. Setiap baris narasi wajib diiringi aksi fisik berjalan (koin jatuh, rumah tercabut, api menyala, ayam digigit, kapur menulis, telur retak, kandang muncul, telur disodorkan ke wajah).
8. **Full-Circle Mirror Loop (`90%–100%` Durasi)**:
   - Akhiri dengan *isometric crane-out* makro yang menyatukan seluruh cerita, lalu **whip-pan mendarat ke komposisi persis Frame `00:00`** dengan evolusi pencahayaan (pagi → senja) agar penonton terdorong *rewatch*.

---

## 2. Desain Karakter, Dual-Mode Acting & Ekspresi Tajam

### A. Rig, Proporsi & Visual Continuity Token
- Tetap pakai rig SDF mulus **`_base_rig.py`** (`moodreel model check` = `0` floating, `0.0mm` penetration) dengan **Contact Shadow Oval** di `y = 0.008` dan **`HOLD = 1`** (`30fps` mulus — terkonfirmasi oleh `moodreel origin`: `camera on ones`, `subject on ones`, `0%` holds).
- **WAJIB 1 Visual Continuity Token per Tokoh Utama**: Beri 1 ciri siluet permanen yang **tidak pernah dilepas** meski baju/status karakter berubah (mis. monokel emas, peci miring, topi *flat cap* lusuh, kacamata bulat tebal) agar penonton langsung mengenali tokoh tanpa perlu diberi label nama.
- **Theatrical Front-Facing 9:16 Blocking**: Untuk grup 2–3 orang di layar vertikal `9:16`, susun sejajar/segitiga menghadap kamera (minimal 3/4 depan) agar semua ekspresi terbaca jelas tanpa saling menutupi.

### B. Pilih Mode Akting Sesuai Format Episode
| Format Episode | Mode Mulut (`Dual-Patch Face Controller`) | Fokus Akting Utama |
|---|---|---|
| **Mode A — Fabel / Narator Orang Ketiga** (gaya `fb_video_6.mp4`) | **Pantomime Mode (`pantomimeOnly: true`)**: Mulut tidak ikut *lip-sync* narator; berubah *snappy* hanya saat ganti ekspresi emosi! | Fokus 100% ke ekspresi 3 komponen (alis + mata + mulut grafis) & aksi fisik literal. Bebas risiko *uncanny*. |
| **Mode B — Komedi Dialog Multi-Tokoh** (gaya `EP014`/`EP015`/`EP017`) | **Real FFT 5-Viseme Lip-Sync Mode**: Wajib baca array per-frame `[amp, viseme]` (`closed/M/E/O/A`) dari `timeline.json` dengan noise gate `<0.11`. | Sinkron 100% dengan suara manusia Jakarta (Gemini TTS / ElevenLabs v3), **dilarang `Math.sin` palsu**. |

### C. Preset Ekspresi Tajam (Dual-Patch Face Controller)
Tambahkan 5 preset wajib bergaya `fb_video_6.mp4` di atas preset dasar (`smug`, `shock`, `panic`):
- **`SIDE_EYE_DEADPAN`**: Kelopak mata setengah turun + pupil melirik tajam ke samping (ke properti/telur/tagihan yang disodorkan) + mulut garis datar tipis.
- **`WAVY_HUNGRY`**: Mata kuyu ke bawah + mulut bergelombang `~` (lapar/pasrah/bokek).
- **`SCHEMING_SQUINT`**: Alis menukik dalam + mata menyipit + senyum miring tipis (punya rencana licik/cerdik).
- **`HAPPY_ARCS`**: Mata melengkung bahagia `^ ^` + mulut terbuka ceria (makan enak / dapat ide / santai di teras).
- **`SHOCK_O`**: Mata melebar penuh + alis terangkat tinggi + mulut oval `O` gelap kontras.
- **Anti-Teleport `blendPose`**: Semua perpindahan pose tubuh (`stand -> sit`, membungkuk, jatuh) tetap wajib memakai interpolasi tulang `0.55–0.95s` + gravitasi prop jatuh.

---

## 3. Kamera Sinematik, Pacing & Transisi Ruang Utuh

Berdasarkan pengukuran `rea-video` (`13.1 cuts/min`, **`4.31s` avg shot**, **`100%` moving camera**) + `moodreel origin`:

1. **100% Living Camera (Nol Kamera Mati)**:
   - Jangan pernah membiarkan kamera diam total `0 px/s` selama 4 detik. Beri minimal *subtle slow push-in* (`3–6%` jarak), *gentle drift*, *dolly-out* melewati pintu, atau *isometric crane-out*.
2. **Pacing Nyaman `3.5–4.8s` Rata-Rata per Shot**:
   - Biarkan penonton menikmati visual & reaksi komedi (hindari *over-cut* 0.8s yang bikin pusing). Energi cepat dibangun lewat **aksi di dalam shot** dan **whip-pan**, bukan memotong gambar tiap setengah detik.
3. **In-Camera 3D Whip-Pan (`0.25–0.32s`, `easeInOutExpo`)**:
   - Gunakan *whip-pan* kamera 3D cepat (disertai *1D directional velocity blur* khusus di frame transisi + SFX *fast whoosh*) untuk berpindah antar tokoh/lokasi dalam **1 peta dunia 3D utuh** — terutama di Hook (`00:01`), pergantian babak (`00:05`, `00:33`), dan *triple whip-pan* penutup (`01:11`).
4. **3-Layer Depth Staging**:
   - Selalu isi **Foreground** (pagar, tiang, gunung koin, tumpukan barang, properti disodorkan), **Midground** (tokoh & aksi), dan **Background** (bangunan/lingkungan + *atmospheric horizon fog* ringan).

---

## 4. Emotional Color Grading, Lighting & Diegetic VFX Stack

**Tetap patuhi Anti-Burik Lock**: Direct Hardware MSAA (`antialias: true`, `stipple: 0.0`, `boil: 0.0`, **ZERO** `post3d` mottle/grain kotor). Bangun sinematografi lewat **Per-Shot Mood Palette & Motivated Light**:

| Mood Babak | Sky / Fog HEX | Lighting & Saturasi | Kapan Dipakai |
|---|---|---|---|
| **1. Rich Daylight** | `#5EA3E8` → `#CDE4FA` | Sun key hangat `3500K` + soft sky fill (`1.2:1`), saturasi `100%` | Hook pembuka, kondisi normal/makmur |
| **2. Poverty / Bleak Reset** | `#C6C8CC`, paving `#B7B5B0` | **Desaturasi `~70–75%`** (hanya warna redup/kelabu) | Bangkrut, reset ke nol, stagnasi, adegan protes/sial |
| **3. Night Campfire / Crisis** | `#162246` (indigo), bulan `#D7CE89` | Ambient dingin rendah + **Practical Orange `PointLight` (`#FF6B1A` → `#FFB833`)** di dekat wajah | Adegan malam, godaan jangka pendek, krisis rahasia |
| **4. Growth / Hope Interior** | Kayu `#A86A2E` / `#7C481E` | **Diagonal Volumetric Sunbeams** (additive transparent cone/planes `#FFD86E`, opacity `0.18–0.28`) | Momen ide brilian, pertumbuhan, solusi mulai bekerja |
| **5. Warm Comfort** | Terakota `#D96B38`, madu `#C98C47` | Cahaya sore hangat seimbang, saturasi `95%` | Stabilitas, kenyamanan kelas menengah |
| **6. Sunset Epic Finale** | Gradasi `#9B7BA3` → `#E89C98` → `#F5C07A` | Low-angle golden rim sun + warm haze | *Crane-out* resolusi makro & *mirror loop* penutup |

### 4 Efek Diegetik Wajib Adopsi (Ringan di Three.js GPU D3D11)
1. **Physical Time-Lapse (Pengganti Kartu Teks `"3 Hari Kemudian"`)**: Putar azimuth `DirectionalLight` `90–120°` dalam `0.9–1.1s` sehingga bayangan panjang karakter menyapu lantai + *elastic pop-in* (`easeOutBack`) objek baru & transisi warna tanah gersang → rumput hijau.
2. **Mid-Video 3D Chalkboard Write-On**: Papan tulis 3D dengan tekstur `<canvas>` dinamis menggambar rumus 2 baris secara progresif (`progress 0..1`) sinkron dengan SFX goresan kapur.
3. **2D Comic Diegetic Pop-Ins**: Bohlam ide + 6 sinar aksen (`DING!`), ikon hati (`breeding`), papan protes pop-in (`UNFAIR!`), garis pemisah bercahaya di atas jalan 3D saat *crane-out* akhir.
4. **Controlled Focus / Vignette Rack (Hanya di 1–2 Beat Emosional)**: Contoh saat api padam menyisakan tulang (*"Last dinner, too"*), redupkan lampu + turunkan brightness & tambah vignette halus tanpa merusak ketajaman MSAA pada shot normal.

---

## 5. Audio, Dynamic Scoring & Dynamic Collision-Avoidance Captions

- **Narasi & Voice**:
  - Untuk Bahasa Indonesia: Prioritas #1 **Google AI Studio `gemini-2.5-flash-preview-tts`** (3-Lapis Director Style Instructions) atau cadangan **ElevenLabs `eleven_v3`** (anti-template, tempo alami `0.95–1.00`, cek kredit sebelum & sesudah).
  - Sisakan ruang bernapas (rasio vokal ideal `0.58–0.75` untuk fabel visual) agar **micro-pause `0.25–0.45s` sebelum dry punchline** terasa menohok.
- **BGM Dinamis + 3× SFX Density (`30–50` SFX per 70s)**:
  - BGM *whimsical pizzicato/marimba* atau *warm narrative groove* (`gain ~0.16`, ducked rapi) yang **meredup/hilang sesaat** di momen muram/punchline dan **naik (*swell*)** di *crane-out* penutup.
  - Pasang **SFX diegetik pada hampir setiap event visual**: koin gemerincing, *whip-pan whoosh*, suara api/gigitan, goresan kapur, cangkang retak, *lightbulb ding*, pop papan/bangunan, *crowd grumble*. Loudnorm `-14.5 LUFS`, `48 kHz`.
- **Dynamic Collision-Avoidance Subtitles**:
  - **1–3 kata per chunk**, Bold Rounded Sans-Serif, **putih solid `#FFFFFF` + stroke hitam `3–4px`** (tanpa kotak background).
  - **Posisi Dinamis**: Default `lower-mid` (`y ≈ 68–74%`, aman dari UI Shorts/TikTok), **otomatis pindah ke `upper` (`y ≈ 12–16%`)** pada shot yang memiliki papan tulis, layar HP, atau aksi kunci di paruh bawah layar!

---

## 6. Referensi Teknis & Kode Siap Pakai
- Forensik penuh `fb_video_6.mp4` (`rea-video` + `moodreel origin/measure`, 19-shot table, 21-SFX map, transkrip verbatim): `references/fb_video_6_forensics.md`
- Snippet helper Three.js / Moodreel siap pakai (`applyMoodGrade`, `whipPanCamera`, `createChalkboardWriteOn`, `runSunTimeLapse`, `getSubtitleY`): `references/threejs_cinema_helpers.md`
