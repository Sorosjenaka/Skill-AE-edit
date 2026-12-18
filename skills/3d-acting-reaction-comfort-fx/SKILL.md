---
name: 3d-acting-reaction-comfort-fx
description: >-
  Reusable Acting, Micro-Reaction, Viewer Comfort & Diegetic VFX Bible for 3D Storytelling Shorts (TikTok, YouTube Shorts, Reels). Provides concrete body acting tags ([ACT:...]), facial reaction timing ([REACT:...]), viewer-comfort camera/subtitle/audio rules (zero eye fatigue, TikTok/Shorts UI safe zones, warm tactile SFX), and clean 3D/diegetic visual effects ([FX:...]). Use alongside bot-master-script and bot-video-animasi whenever writing or rendering multi-character 3D comedy, mystery, or serialized stories.
---

# 3D Acting, Reaction, Comfort & Diegetic VFX Skill (`3d-acting-reaction-comfort-fx`)

Skill ini dibuat agar setiap adegan animasi 3D terasa **hidup, ekspresif, lucu secara natural, dan nyaman ditonton sampai habis** (tingkat retensi tinggi tanpa membuat mata atau telinga penonton lelah).

Gunakan tag terstandar `[ACT:...]`, `[REACT:...]`, `[CAM:...]`, dan `[FX:...]` di `MASTER_SCRIPT.md` maupun implementasi Three.js / Blender di `bot-video-animasi`.

---

## 1. Aturan Emas Akting Tubuh (Anti-Kaku & Anti-Goyang Acak)

1. **Stillness Before Snap (Hukum Diam Sebelum Meledak)**:
   - Dilarang membuat karakter bergoyang-goyang terus tanpa alasan (*idle wobble* bikin penonton pusing).
   - Tahan pose dasar bersih `0.4–1.0s` hanya dengan napas mikro (`scaleY ±0.015`, siklus `1.6s`), lalu **snap** ke pose akting dalam `4–6 frame` (`0.13–0.20s` @ 30fps) dengan **12% overshoot** + **settle 3 frame**.
2. **Satu Aksi Utama per Beat (`1 Beat = 1 Siluet Jelas`)**:
   - Pastikan siluet lengan, bahu, dan kepala terbaca jelas meski ditonton di layar HP ukuran kecil.
   - Properti (HP, kertas, gelas, tas) wajib menempel di bola tangan (`arm.endGroup`), tidak pernah melayang.

### Katalog Tag Akting Tubuh (`[ACT:...]`)
| Tag | Gerakan & Postur | Cocok Dipakai Saat |
|---|---|---|
| `[ACT:FROZEN_HOLD]` | Berhenti total `0.5–0.9s`, hanya kedipan mata cepat `0.12s` | Jeda komedi tepat sebelum *punchline* atau syok diam |
| `[ACT:POINT_ACCUSATION]` | Lengan kanan terulur menunjuk target, torso condong `10°`, bahu naik | Menuduh, membongkar rahasia, adu argumen |
| `[ACT:WHISPER_LEAN]` | Condong `18°` ke lawan bicara, satu tangan menutupi sisi mulut | Bergosip, konspirasi, ngomongin atasan/tetangga |
| `[ACT:SCRATCH_HEAD_CONFUSED]` | Satu tangan menyentuh belakang kepala, kepala miring `12°` | Bingung membaca situasi/teka-teki |
| `[ACT:PALM_SLAP_DESK]` | Tangan memukul meja turun tajam + *micro-bump* kamera `4px` (`120ms`) | Kaget, marah lucu, "KETAHUAN!" |
| `[ACT:NERVOUS_FIDGET]` | Dua tangan meremas depan dada, bahu terangkat, lirik kanan-kiri | Ketahuan bohong, gugup diinterogasi |
| `[ACT:TYPE_FRANTIC]` | Kedua tangan mengetik bergantian cepat di keyboard, tubuh membungkuk | Panik di kantor, balas chat grup WA |
| `[ACT:CROSS_ARMS_SMUG]` | Tangan bersedekap, dagu naik `8°`, bahu santai | Merasa paling benar (*skeptic foil*) |
| `[ACT:SHIVER_RECOIL]` | Mundur setengah langkah, dada mengempis, tangan lindungi dada | Takut, merinding, kaget lihat hantu/tagihan |
| `[ACT:PHONE_CHECK_GLOW]` | Dua tangan pegang HP rendah, wajah disinari *point-light* layar biru | Baca chat tengah malam, cek saldo/email |
| `[ACT:SHRUG_DEADPAN]` | Dua telapak terbuka naik sebahu + kepala miring + tahan `0.45s` | Pasrah kocak, jawaban polos bikin kesal |
| `[ACT:DOOR_PEEK]` | Tangan pegang kusen pintu, kepala mengintip pelan `0.6s` | Menguping, masuk ruangan misterius |

---

## 2. Katalog Reaksi Wajah & Timing Komedi (`[REACT:...]`)

| Tag | Detail Ekspresi + Timing (`30fps`) | Efek Psikologis |
|---|---|---|
| `[REACT:DEADPAN_BLINK]` | Tatapan datar `0.30s` → kedip tajam `0.12s` → diam `0.35s` | Membuat kalimat absurd terasa 2x lebih lucu |
| `[REACT:DOUBLE_TAKE]` | Lihat ke X → mulai menoleh pergi `0.18s` → **SNAP** balik ke X + mata `O` (`12%` overshoot) | Momen *"Hah?! Tunggu bentar!"* |
| `[REACT:JAW_DROP_SWEAT]` | Mata bulat besar + mulut oval terbuka + 1 tetes keringat 3D meluncur (`0.55s`) | Ketakutan kocak, sadar berbuat salah |
| `[REACT:SQUINT_SUSPICION]` | Kelopak menyipit `40%`, alis asimetris, kamera *push-in* lembut `+5%` | Curiga, menyelidiki kebohongan |
| `[REACT:SMUG_GRIN]` | Alis naik sebelah, senyum miring, anggukan kecil `1x` | Meremehkan korban sebelum kena karma |
| `[REACT:PANIC_SPIRAL]` | Mata getar ringan, mulut bergelombang, tetes keringat ganda | Eskalasi panik di puncak konflik |
| `[REACT:ANIME_RAGE_SOFT]` | Alis V tajam, *rim light* merah hangat + uap tipis di kepala *(tanpa strobe!)* | Marah meledak gaya kartun tanpa sakit mata |
| `[REACT:HEARTWARM_RELIEF]` | Mata melengkung `^ ^`, pipi merona hangat, bahu turun rileks `0.5s` | *Payoff* haru di Bagian 3/3 (*Tamat*) |

---

## 3. Standar Kenyamanan Penonton ("Biar Nontonnya Nyaman")

### A. Kenyamanan Mata & Ritme Kamera
1. **Durasi Shot Nyaman (`2.2s–4.2s`) + Reaction Insert (`0.6s–1.0s`)**: Hindari *jump-cut* cepat `<0.4s` berturut-turut yang bikin pusing. Potong tepat saat akhir gerakan (*cut-on-action*) atau akhir suku kata kunci.
2. **Gerak Kamera S-Curve Halus (`cubic ease-in-out`)**: Gunakan *push-in* halus `+4%` s.d. `+10%` atau *pan* lembut. **DILARANG** *shaky-cam* konstan atau *strobe flash* putih penuh (>2 frame).
3. **Eye-Line Matching Konsisten**: Jika Tokoh A menghadap ke kanan-tengah (`yaw +20°`), Tokoh B saat disorot bergantian wajib menghadap ke kiri-tengah (`yaw -20°`) agar arah tatapan nyambung alami.
4. **Koridor Wajah Bersih (`0.7m`)**: Jangan ada partikel hujan, daun, atau properti melintas tepat di depan mata pada shot *close-up*.

### B. Kenyamanan Baca & Safe-Zone UI (`1080×1920`)
- **`y = 14%–26%` (Zona Hook Atas)**: Judul besar Frame-0 + badge `BAGIAN 1/3` (hilang setelah `2.6s`, tidak menumpuk sepanjang video).
- **`y = 28%–70%` (Zona Aksi Bersih)**: 100% ruang wajah, akting tangan, dan properti cerita.
- **`y = 72%–79%` (Zona Subtitle Aman)**: Maksimal `2–3 kata` per cue, font sans-serif tebal putih `#FFFFFF` + outline `#000000` + shadow halus. **DILARANG** menaruh teks penting di `y > 82%` atau kanan `x > 84%` karena tertutup tombol Like/Komen/Caption TikTok & Shorts.

### C. Kenyamanan Audio & Foley (`48 kHz`, `-16.5 dBFS`)
1. **Voice-First Mix**: Dialog & narator selalu paling jernih; BGM diturunkan `-18 dB` s.d. `-22 dB` di bawah suara.
2. **Pre-Punchline Silence (`0.25–0.40s`)**: Redam BGM seperempat detik sebelum *punchline* atau *twist* supaya otak penonton menangkap komedinya dengan enak.
3. **Warm Tactile SFX (Anti-Kaget Kasar)**: Gunakan SFX hangat dan membumi (*ketukan kayu, gemerisik amplop/kertas, klik keyboard, ding notifikasi halus, swoosh lembut, bloop keringat*) — **hindari** *bass-boosted vine boom* atau suara melengking pecah.

---

## 4. Katalog Effect Diegetik & Visual Polish (`[FX:...]`)

| Tag | Deskripsi Visual & Fungsi | Durasi & Aturan |
|---|---|---|
| `[FX:POP_SYMBOL]` | Ikon 3D `!`, `?`, atau `?!` muncul *elastic pop* di samping kepala | `0.45–0.65s`, warna kuning/merah lembut, SFX *plink* hangat |
| `[FX:SWEAT_DROP]` | Tetes air 3D berkilau meluncur turun di pelipis | `0.55s`, hanya pada momen canggung/gugup |
| `[FX:SPOTLIGHT_FOCUS]` | Tepi layar meredup `25%` (*soft vignette*) + sorotan lampu hangat ke tokoh | Saat bisikan rahasia, monolog batin, atau cliffhanger |
| `[FX:SPEEDLINES_SOFT]` | Garis gerak tipis di tepi frame (`opacity 0.20`, pusat wajah tetap bersih) | `0.4–0.8s` saat lari atau reaksi kaget ekstrem |
| `[FX:DIEGETIC_CARD]` | Kartu UI bersih (chat WA, slip gaji, kertas tagihan) muncul di area tengah-atas/samping | Pastikan kontras tinggi & tidak bertabrakan dengan subtitle `y=72–79%` |
| `[FX:MOOD_GRADE]` | Pergeseran *lighting* halus (hangat keemasan untuk haru/komedi, biru sejuk untuk malam/misteri) | Transisi bertahap `0.3s`, tanpa kedipan keras |
| `[FX:CLIFFHANGER_FREEZE]` | *Slow-push* lembut `1.2s` + bunyi detak/ambience tipis menuju kartu *"BERSAMBUNG — BAGIAN 2/3"* | Khusus 1.5 detik terakhir Bagian 1/3 & 2/3 |

Lihat referensi detail implementasi & tabel parameter Three.js / script di `references/acting_reaction_vfx_catalog.md`.


---

## 5. Rahasia Suara AI Terdengar 100% Manusia (Anti-Robot — dari `video_2026-11-29_12-30-05.mp4` / `@dmvtkn`)

Suara AI terdengar kaku/robot **bukan karena modelnya jelek, melainkan karena belum diarahkan seperti aktor**. Wajib terapkan salah satu (atau kedua) metode ini pada setiap produksi VO:

### Metode A — Google AI Studio (`aistudio.google.com/generate-speech`, GRATIS)
- Pilihan suara rekomendasi: `Fola`, `Puck`, `Kore`, `Charon`, `Zephyr`.
- **DILARANG** hanya menulis 1 kata di kolom `Style instructions` (mis. `"santai"`). Wajib tulis **3 Elemen Pengarahan Aktor**:
  1. **Dia siapa & ngomong ke siapa** *(mis. "Pria Indonesia usia 28 tahun yang lagi curhat santai ke sahabatnya di kantor, akrab, bukan nada penyiar iklan")*.
  2. **Temponya** *(mis. "Tempo bicara cepat-mengalir dengan jeda pendek natural sebelum kalimat punchline")*.
  3. **Emosi per kalimat** *(sebutkan kalimat mana yang kaget, ketawa kecil, berbisik, kesal, atau datar/deadpan)*.
- **Aturan Iterasi**: Kalau nada belum pas, **ubah kolom `Style instructions`-nya saja — naskah jangan diutak-atik!**

### Metode B — ElevenLabs (`eleven_v3` / `eleven_v4`)
- **WAJIB pakai model `v3` atau `v4`** dan **sisipkan Tag Emosi Bahasa Inggris di dalam tanda kurung siku `[...]` langsung di naskah Bahasa Indonesia**!
- Contoh format wajib:
  > `[surprised] Loh, beneran nggak kedengaran sama sekali? [chuckles] Gokil sih, [whispers] akhirnya gue bisa kerja tenang tanpa denger omelan bos!`
- Daftar tag yang aman & natural: `[surprised]`, `[excited]`, `[laughs]`, `[chuckles]`, `[whispers]`, `[sighs]`, `[gasps]`, `[sarcastic]`, `[nervous]`, `[relieved]`.
- **Penting untuk Subtitle (`subtitles.ass`)**: Tag `[...]` hanya dimasukkan ke teks input TTS (`tts_text`), **WAJIB dibersihkan/strip dari teks subtitle layar (`caption_text`)**!
