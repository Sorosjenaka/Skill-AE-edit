---
name: museng-story-engine-flow
description: Reusable Museng Story Engine v4.1 (2D Flat-Vector YouTube Long-Form + Shorts Pipeline via Google Flow Nano Banana 2.1). Covers Peran A (/research, /ideas, /titles with real web search & PACK_REF), Peran B (/produksi10, /outline, /script, /transkrip, /flow, /lanjut, /retime, /thumbnail, /stretch, /compress, /audit with Story Ladder, DESLOP anti-AI filter, Open-Loop Engine & Anti-Slideshow cadence), and Peran C (/package & /package episode for PC Flow production agents). Supports dual tracks (US_LONGFORM_2D English US vs ID_LONGFORM_2D Bahasa Indonesia). Activate whenever the user runs /produksi10, /research, /ideas, /titles, /transkrip, /flow, /retime, /thumbnail, /package, or asks to plan/script a 2D flat-vector Museng long-form YouTube episode for Google Flow.
---

# Museng Story Engine v4.1 (`museng-story-engine-flow`)

Skill permanen untuk menjalankan **Museng Story Engine v4.1** tanpa perlu menempel ulang Master Prompt di setiap sesi baru.

## 1. Kapan Mengaktifkan Skill Ini
Aktifkan skill ini setiap kali user:
- Mengirim perintah slash Story Engine: `/research`, `/ideas N`, `/titles`, `/produksi10`, `/outline`, `/script`, `/transkrip`, `/flow`, `/lanjut`, `/retime`, `/thumbnail`, `/stretch`, `/compress`, `/audit`, `/package`, `/package episode`.
- Meminta naskah, storyboard, transkrip-ke-gambar, atau paket batch 10 adegan 2D flat-vector untuk **Google Flow (`Gambar · 16:9 · Nano Banana 2.1 · x1`)**.
- Meminta perbandingan/ide episode **YouTube Long-Form 16:9 (`5–8 menit` / `300–480 detik`)** dengan maskot **Museng** (silent plush shark-hoodie mascot) atau profil `tutorial` (stick-figure explainer).

## 2. Pemisahan Jalur Studio (Wajib Diperhatikan)
Di ekosistem `D:\Video Experiment`, studio kini memiliki **2 jalur produksi yang jelas**:
1. **Jalur 3D Shorts (`@museng36`, Bahasa Indonesia, 9:16, 60–85s)**: memakai `bot-master-script` + `museng-3d-fable-cinema-formula` + `bot-video-animasi` (Three.js SDF + HyperFrames).
2. **Jalur 2D Long-Form Google Flow (`museng-story-engine-flow`, 16:9, 300–480s)**:
   - `TRACK=US_LONGFORM_2D` (channel English US **terpisah** agar tidak bentrok *seed audience* dengan akun Indonesia).
   - `TRACK=ID_LONGFORM_2D` (`bahasa=ID`, Bahasa Indonesia percakapan, aman dipasang di channel Indonesia).

> **Batas Peran di `D:\Video Experiment\RESEARCH` (`AGENTS.md`):** di workspace `RESEARCH`, jalankan **Peran A, B, dan C (paket siap salin)** saja. Jangan mengeksekusi render video, otomasi browser Flow, atau generate audio TTS kecuali user memindahkan pekerjaan ke agen produksi atau secara eksplisit meminta eksekusi langsung.

## 3. Cara Menjalankan Tiap Perintah
Baca spesifikasi lengkap aturan, rumus timeline, kunci gaya, dan format output pada:
- `references/master_prompt_v4_1.md` (juga tersimpan di `D:\Video Experiment\RESEARCH\templates\MUSENG_STORY_ENGINE_V4_1.md`).

### Daftar Perintah Cepat
| Perintah | Peran | Output Wajib |
|---|---|---|
| `/research` | A | Market snapshot, competitor scan (3–5), audience mining, gap map, risiko/kuota, eksperimen 6 video, `PACK_REF` (semua pakai web search nyata + tanggal + `[verified]`/`[hypothesis]`). |
| `/ideas N` | A | N ide bertabel + skor 0–5 (8 kriteria) + Variation Matrix anti-template (minimal 3/6 dimensi beda dari 3 ep terakhir). |
| `/titles` | A | 10 judul (`<=60` char) + skor `/100 [hypothesis]` + CTR est. dari `PACK_REF` + alasan & pola; +2 cadangan A/B setelah dipilih. |
| `/produksi10` | B + C | Naskah utuh (DESLOP + Story Ladder L4–5) -> batch 10 pasangan dialog + prompt EN mandiri siap-Flow + instruksi `dialog.csv` & `log.csv`. |
| `/transkrip` | B | Rapikan SRT/VTT/teks bertimestamp -> 1 cue = 1 prompt EN mandiri siap-Flow per batch 10 cue. |
| `/outline`, `/script`, `/flow` | B | Timeline elastis (`Act1=75s`, `Outro=20s`, `Climax=0.68–0.78T`), open-loop ledger, naskah DESLOP, daftar shot anti-slideshow (`3–4.5s` Act 1, `4–6s` Act 2–3). |
| `/thumbnail` | B | 3 konsep beda jauh (`T1`, `T2`, `T3`) + prompt EN `no text` + teks overlay `<=3 kata` non-duplikat + pasangan hook `<=10s` + pre-test `170px`/grayscale. |
| `/retime`, `/stretch`, `/compress`, `/audit` | B | Sinkronisasi durasi VO nyata (`RETIME PACK`), tarik-ulur lever terkontrol, dan hard-gate checklist 9 poin. |
| `/package`, `/package episode` | C | Paket batch 10 shot + `ATURAN AGEN PRODUKSI v4.1` + blok `THUMBNAILS`, `PERAKITAN`, `SERAH TERIMA`. |

## 4. Aturan Mutlak Anti-Gagal (Upgrade v4.1 + Live Flow Run Learnings)
1. **DESLOP + Story Ladder L4–5 + 100% Target-Language Dialogue:** nol frasa klise AI, nol nada kuliah, nol em-dash berlebihan; visual aksi dulu sebelum narasi. Pada track `US_LONGFORM_2D`, seluruh narasi DAN dialog NPC WAJIB 100% English US natural (mis. `Mr. Dedi`, bukan `Pak Dedi` atau kalimat Indonesia campur) agar VO/TTS US tidak tersandung.
2. **YouTube 2026 Inauthentic Content Shield:** dilarang membuat slideshow lambat 7–8 detik statis; wajib ritme ganti pose/shot `3.0–4.5s` (menit pertama) & `4.0–6.0s` (menit berikutnya) + variasi minimal 3/6 dimensi antar episode.
3. **Google Flow `Agen Flow` ON + `Memori` 3-Rule Lock (HEMAT 85% WAKTU & KUOTA):** DILARANG generate 1-per-1 secara manual saat membuat batch 10 shot! Wajib nyalakan **`Agen Flow` ON**, simpan **3 aturan permanen di panel `Memori` proyek** (*Style & Preset Lock*, *Main Mascot Lock*, *Recurring NPC & Prop Lock*), attach referensi karakter terkunci (Turnaround Sheet + NPC), lalu **tempel 1 blok berisi 8–10 shot sekaligus** dalam 1 submit.
4. **IP-Safe Original Mascot & Clean Mouth Rule:** DILARANG meniru/membuat turunan 2D dari maskot perusahaan lain (seperti Jolly / Muse AI Meta). Gunakan maskot 100% orisinal (**Komo V2 — Ultra-Cute Mochi Baby Komodo Dragon**: hijau pistachio-mint, perut vanila, 3 punuk kepala, ekor gempal, hoodie oranye tangerine terbuka, tas selempang mini hitam, mata berkilau 1 titik putih, **mulut 1 garis tinta hitam murni — nol kata `stitched`/`plush`/`fleece`**).
5. **Rich Full-Scene 2D Illustration Default (`v2.0_rich_scene`):** Hindari latar putih polos membosankan bila user meminta visual kaya — gunakan full-scene cozy 2D anime-storybook Indonesia dengan cel-shading hangat (siang) -> hujan biru-nila (Valley) -> senja hangat, 0% teks bocor.
6. **Zero Fabricated Metrics & Zero Credentials:** dilarang mengarang prediksi views absolut untuk akun cold start; dilarang menaruh kredensial/token/2FA di dalam paket produksi.
7. **ANTI-WHOLESOME AI MORAL LESSON & HIGH-BITE EMOTION LAW (Pelajaran V1 -> V2):**
   - **DILARANG keras menulis ending "sok hangat / sok bijak / tiba-tiba berteman baik"** untuk topik yang di dunia nyata bikin orang kesal, jengkel, atau paranoid (seperti *tukang parkir liar*, antrean bikin emosi, birokrasi absurd). Penonton YouTube datang untuk **rasa greget, komedi *petty* yang 100% jujur, dan rasa penasaran misteri** — bukan dongeng moral anak-anak!
   - **Emosi Wajib Eskalasi Nyata & Tempo Cepat (`155–175 WPM`):** DILARANG memakai narator lambat, lembut, dan datar seperti *bedtime audiobook*. Kalau Komo sedang bingung & curiga, narasi wajib terdengar **benar-benar kebingungan, paranoid, meledak-ledak, dan memaksa penonton ikut penasaran** (*"HOLD ON! Where did he come from?! Was he hiding under the asphalt?!"*). Kalau jengkel, tampilkan **realita jengkel yang jujur & relatable** (orang beneran putar balik batal belanja begitu lihat rompi oranye dan menggerutu di dalam helm!).
   - **Penekanan Kalimat & Twist Menyengat:** Wajib pakai tag penekanan vokal/ritme jelas di `dialog.csv` (`[BAFFLED]`, `[WHISPERING PARANOID]`, `[DEADPAN]`, `[SNAPPING]`, `[EXASPERATED]`) + **67M-View Camera/Pacing (`2d-longform-viral-camera-pacing-fx`)**: *Surge-and-Hold*, `22–30` visual beats/min di menit pertama, silence drops, `(II) PAUSE` fake-out, dan ending **ironis/savage/relatable**, BUKAN pelukan hangat palsu!
8. **MANDATORY POST-GENERATION VISUAL CROSS-CHECK & AUTO-REPAIR GATE (ZERO-DEFECT IMAGE QC):**
   - **DILARANG asal download dan langsung menganggap gambar selesai!** Setiap batch hasil generate Google Flow (per 10 gambar) WAJIB melalui script `scripts/qc_batch_crosscheck.py` (pembuatan *contact sheet* resolusi tinggi berlabel + cek duplikat/resolusi) lalu **inspeksi visual multimodal 6-Poin** (delegasikan ke subagent `research` untuk *bulk audit* agar sesi utama tetap ringan):
     1. **Anatomi & Jumlah Anggota Tubuh**: Tepat `2` lengan, `2` tangan, `2` kaki, `1` ekor — `0` tangan ke-3/ekstra/jari cacat (sebelum generate juga wajib audit prompt agar tidak ada instruksi kontradiktif seperti *"melipat tangan sambil memegang uang"*!).
     2. **Kunci Identitas & Outfit Maskot**: Wajah, 3 punuk kepala, kacamata bulat retro, jaket bomber *charcoal-orange*, tas selempang, sepatu, mulut 1 garis tinta bersih (`0` noda jahitan).
     3. **Konsistensi NPC & Properti**: Outfit tokoh berulang (mis. rompi oranye + topi navy + peluit) dan warna motor konsisten antar shot.
     4. **Kesesuaian Aksi & Emosi terhadap `dialog.csv`**: Lokasi, cuaca (cerah vs hujan), dan ekspresi (panik/curiga/jengkel) cocok 100% dengan kalimat naskah.
     5. **Zero Teks Bocor & Artefak**: Nol huruf acak AI, nol balon kata, nol watermark, nol kepala terpotong.
     6. **Loop Perbaikan Otomatis (`Auto-Repair`)**: Setiap gambar yang gagal salah satu poin ditandai `QC_FAIL` dengan catatan cacat spesifik -> prompt diperbaiki -> dikumpulkan jadi **1 paste `Agen Flow` Auto-Repair** (`0 kredit`) -> diperiksa ulang secara visual sampai **`0 QC_FAIL` (`100% PASS`)** sebelum masuk tahap produksi video!
9. **MANDATORY `2K` GOOGLE FLOW DOWNLOAD LOCK (`2K Resolusi ditingkatkan` — DILARANG DOWNLOAD `1K`!):**
   - **WAJIB** mendownload **SEMUA** gambar hasil generate Google Flow pada resolusi **`2K` (`2K Resolusi ditingkatkan`, `2752×1536`, `0 kredit` di akun PRO)** — **DILARANG KERAS** mendownload **`1K Ukuran asli`** karena `1K` (`1376×768`) berisiko terlihat burik/pecah saat di-zoom `1.35x–1.45x` pada render video `1080p`!
   - Sebelum mengunduh, cek opsi menu `Unduh` -> pilih **`2K` (`2K Resolusi ditingkatkan`)**.
   - **Protokol Anti-Limit `2K` (`PUBLIC_ERROR_UNUSUAL_ACTIVITY`):** Jika Google Flow menolak upscale `2K` karena batas kecepatan (*rate-limit*), **JANGAN pernah diam-diam downgrade ke `1K`**. Jeda sebentar antar batch (atau beri jeda 3–5 detik antar klik download `2K`), dan bila masih terblokir sementara, beri tahu user untuk jeda/cooldown terlebih dahulu hingga `2K` normal kembali.
   - **QC Resolusi Hard Gate:** Skrip verifikasi (`log.csv` / `qc_batch_crosscheck.py`) wajib mencatat resolusi aktual tiap file (`width >= 2500`). File `1K` baru harus ditolak & diunduh ulang pada **`2K`**.


## 10. Anti-Repetitive Void/Fire/Lightning Split-Screen Rule (User Creative Lock)
- **DILARANG mengulang-ulang efek *diagonal split-screen + latar biru gelap/void + api + petir* (V054 style) di banyak *shot*!** Efek tersebut terasa klise/membosankan jika dipakai berulang kali.
- **Default 95% adegan WAJIB berupa adegan sinematik dunia nyata (*in-world*)** yang kaya latar, ekspresi karakter, pencahayaan alami/dramatis, dan sudut kamera bervariasi (bukan menaruh karakter di latar kosong/void).
- Efek dramatis/split-screen hanya boleh dipakai **maksimal 1–2 kali** per episode penuh jika benar-benar momen puncak yang unik.
- **Grounded Natural Acting (Anti-Lebay VFX):** Untuk ekspresi sehari-hari (kedinginan AC, kebisingan HP, kaget, kesal), gunakan **akting tubuh & mimik alami** (memeluk jaket menggigil, menutup telinga, hembusan tipis halus) — **DILARANG** menggambar es batu/es mencair menempel di kepala atau sinar laser neon berlebihan!
