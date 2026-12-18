---
name: 3d-camera-scene-lighting-v6-fx
description: >-
  Complete 3D Camera Grammar, Multi-Layer Scene Blocking, V6 Cinematic Lighting Stack ("It was one thing: the light"), and 4-Point Still-Frame Pre-Render Judge System reverse-engineered via 1-second high-res deep scan of fb video.mp4 (@VersionSixTV V1-to-V6 breakdown + STYLE_BIBLE.md + CAMERA_GRAMMAR). Use alongside 3d-acting-reaction-comfort-fx, viral-share-v6-indo-script-system, bot-master-script, and bot-video-animasi to eliminate V1 flat lighting, wall/floor clipping, over-cut camera fatigue, and V5 overexposure regressions.
---

# 3D Camera Grammar, Scene Architecture & V6 Lighting Skill (`3d-camera-scene-lighting-v6-fx`)

Skill teknis kamera, tata panggung (*scene/blocking*), pencahayaan V6, dan audit frame nyata hasil *deep-scan* 1 detik terhadap `fb video.mp4` (`STYLE_BIBLE.md`, `CAMERA_GRAMMAR`, *Judge Agent*, dan evolusi visual `V1 → V6`).

---

## 1. Camera Grammar Nyaman & Sinematik (`[CAM:...]`)

Pelajaran utama dari *Judge Agent* pada `fb video.mp4`: **53 potongan dalam 64 detik (`1.2s/shot`) adalah KELEMAHAN karena membuat mata lelah.**

### Aturan Emas Kamera
1. **Rata-rata Panjang Shot: `3.4–5.0 detik`** (minimal *hard cut* kasar; biarkan kamera mengalir mengikuti aksi).
2. **Jangan Terlalu Dekat (*Pull-Back Rule*)**: Hindari framing terlalu rapat yang hanya memperlihatkan bahu (*"camera way too close — you mostly saw shoulders"*). Pastikan ruang kepala (*headroom*) cukup dan properti tangan terbaca utuh.
3. **Minimal 1 Aksi Gerak Halus per Shot**: Gunakan *cubic ease-in-out* (`push-in +4–10%`, *slow pan*, atau *crane*). Nol *shaky-cam* konstan.

### 6 Preset Kamera Wajib (`[CAM:...]`)
| Tag Kamera | Pengaturan Visual | Kapan Dipakai |
|---|---|---|
| `[CAM:HERO_ESTABLISH_3_4]` | Sudut 3/4 sedang-lebar, tampak tokoh + latar jalan/ruang bertingkat + langit/langit-langit | Pembuka lokasi & pengenalan dunia |
| `[CAM:PROP_FOREGROUND_HERO]` | Properti kunci tajam di *foreground* (papan proyek, slip gaji, meteran), aksi tokoh di *midground*, latar sedikit *bokeh* | Saat aturan cerita / benda bukti diperkenalkan |
| `[CAM:MEDIUM_TWO_SHOT]` | Dua karakter dalam 1 frame dengan *eye-line* saling berhadapan | Adu dialog, kontras tokoh sombong vs tenang |
| `[CAM:DOORWAY_REVEAL]` | Kamera di balik kusen/dinding gelap (*foreground framing*) melihat cahaya ruangan di dalam | Transisi masuk ruangan rahasia / sidak malam |
| `[CAM:DUTCH_TILT_PANIC]` | Kamera miring `6°–10°` agak tinggi (*high 3/4 tilt*) | Eskalasi panik, kecurangan terbongkar, momen absurd |
| `[CAM:CRANE_BIRDS_EYE]` | Kamera naik tinggi melihat skala kejadian secara menyeluruh | Puncak kekacauan, jalan amblas, kerumunan warga |

---

## 2. Tata Scene & Dunia 3D Berlapis (Anti-Kotak Kosong V1)

1. **Wajib 3 Lapis Kedalaman (*Foreground / Midground / Background*)**:
   - **Dilarang keras** menaruh 1 bangunan kotak sendirian di ruang kosong polos (cacat V1).
   - Selalu hadirkan lapisan lengkap: marka jalan / trotoar / tiang / meja (*foreground*) → tokoh & properti utama (*midground*) → deretan rumah/ruko/pohon/bukit/dinding bertekstur (*background*).
2. **Setiap Kalimat = 1 Properti / Gag Visual (`STYLE_BIBLE.md` L32)**:
   - Jangan biarkan tokoh hanya berdiri berbicara tanpa properti. Isi dunia dengan benda nyata cerita (gelas es teh, spanduk, kardus mie instan, papan tulis, alat bengkel di *pegboard*, lampu gantung).
3. **Pergeseran Waktu & Mood Mengikuti Babak Cerita (`noon -> sunset -> night`)**:
   - Gunakan kontras waktu (mis. Pagi Cerah untuk peresmian → Malam Gelap Ber-lampu Sorot untuk adegan curang → Pagi Cerah untuk karma) agar video terasa seperti film mini, bukan 1 ruangan membosankan.

---

## 3. V6 Cinematic Lighting Stack (*"It Was One Thing: The Light"*)

Perbedaan terbesar antara animasi V1 yang dicap *trash* dan V6 yang terlihat premium adalah **pencahayaan**:

1. **Motivated Practical Light Pools (Sumber Cahaya Nyata)**:
   - Setiap cahaya harus punya alasan visual: lampu gantung menyorot **kolam cahaya emas hangat** ke lantai, lampu etalase/kantor **tumpah keluar** ke trotoar, atau sinar matahari jendela masuk secara **diagonal**.
2. **Foreground Darkening + Soft Vignette**:
   - Gelapkan sedikit dinding/bingkai depan dan sudut atas ruangan agar kolam cahaya di tengah + wajah karakter langsung menonjol (*pop*).
3. **Target Rasio Kontras & Warna (`STYLE_BIBLE.md` L30–31)**:
   - **Deep Darks (`p2 = 0.03–0.11`)** & rentang kontras **`std = 0.21–0.29`** — hindari warna abu-abu pudar rata.
   - **Bayangan Biru/Ungu Lembut (`cool purple/blue shadows`)** melawan cahaya utama hangat (*warm key*) agar visual terasa hidup ala Pixar/indie 3D.
4. **Penjaga Anti-Regresi V5 (Zero Overexposure)**:
   - JANGAN menaikkan *exposure* sampai trotoar atau wajah tokoh meledak menjadi putih polos tanpa tekstur! Pertahankan warna kulit/kepala hangat lembut (`#FFF7ED`–`#FDEBD0`) dan detail baju tetap terbaca.
5. **Wajib Ground Contact Shadows & Soft Bloom**:
   - **100% karakter dan properti wajib menjatuhkan bayangan kontak gelap di tanah/lantai** (hindari *pure emission* pada karakter agar tetap menyatu dengan pencahayaan ruang).
   - Tambahkan *soft bloom* halus hanya pada titik bola lampu / layar HP / lampu mobil, plus *shallow DOF/bokeh* tipis pada latar jauh.

### Tag Pencahayaan Cepat untuk Naskah (`[LIGHT:...]`)
- `[LIGHT:DAYLIGHT_WARM_V6]` — Matahari pagi/siang hangat + langit biru cerah + bayangan tanah biru-ungu tajam + *bokeh* latar.
- `[LIGHT:NIGHT_POOL_DRAMA]` — Langit malam gelap (`p2 ~0.05`) + lampu sorot/lampu gantung emas membentuk kolam cahaya hangat + *soft vignette* pinggir.
- `[LIGHT:GOLDEN_PAYOFF]` — Cahaya sore keemasan hangat untuk *ending* haru atau ironi tenang.

---

## 4. Gerbang Audit 4-Titik Frame Nyata (Wajib Sebelum Render 1 Detik pun!)

Diadaptasi langsung dari **`SEVERAL, ACTUALLY` (`all caught in still frames before rendering a single second`)** & perintah Judge Agent **`"Now judge it from real rendered frames instead of text"`**:

Sebelum render penuh, ekstrak minimal **12–16 still frame** kunci dan audit 4 poin wajib ini:
1. **Cek Lantai (`0% Ground Sinking`)**: Tidak ada kaki karakter, roda mobil, atau keranjang yang tenggelam ke lantai/tanah (*no 1.5 studs in the ground*).
2. **Cek Dinding & Properti (`0% Wall/Prop Clipping`)**: Tidak ada kamera menembus dinding, tangan menembus meja, atau karakter terpotong rak/lemari.
3. **Cek Jarak Kamera & Pose Default**: Pastikan kamera tidak terlalu mepet bahu dan tidak ada pose uji coba lama yang tersangkut (*crooked pose*).
4. **Cek Eksposur V6 vs V5**: Pastikan ada kolam cahaya & bayangan kontak jelas, tapi tidak ada wajah/jalan yang *overexposed* putih silau.

---

## 5. Target Audio Akhir (`-14.0 LUFS` Standard)
- Selain mixing jernih `48 kHz` dengan jeda hening BGM `0.25–0.40s` sebelum punchline, targetkan loudness akhir nyaman di rentang **`-14.0` s.d. `-16.0 LUFS`** (peak `<= -1.5 dBTP`) agar lantang dan sejajar dengan video profesional di YouTube Shorts & TikTok tanpa distorsi.


---

## 6. Hard-Lock Hardware & Anti-EP017 Defect Rules (Opsi B — Full 3D GPU D3D11)
- **Hardware Profile**: AMD Ryzen 5 7520U (4C/8T) + 8 GB RAM + AMD Radeon 610M (`--use-angle=d3d11` + `h264_amf`).
- **Worker Limit**: WAJIB **`--workers 2`** (DILARANG `--workers 6` atau `--use-angle=swiftshader` karena menyebabkan RAM swap 2–4 jam!).
- **Renderer Template Resmi**: `D:\Video Experiment\VIDEO ANIMASI\_templates\render_3d_v6_gpu_fast.py` (`--spot-check` → `--preview` draf cepat 540p 15fps ~20s → `--final` Full HD `1080×1920 @ 30fps` via `h264_amf`).
- **6 Larangan Mutlak Hasil Audit EP017**:
  1. Dilarang `BackSide` outline pada prop kompleks (gelas/mug/meja/tablet) — penyebab kotak hitam meledak!
  2. Wajib sepatu/kaki & sendi lutut/siku pada setiap karakter (nol kaki tongkat menggantung/spageti).
  3. Dilarang menaruh banner HUD menumpuk di atas papan/teks dinding 3D.
  4. Wajib membersihkan properti shot sebelumnya saat ganti adegan (nol sofa/kursi tertinggal menembus karakter).
  5. Wajib *clamp* intensitas lampu dekat wajah/baju putih agar tidak *overexposed* putih-pink.
  6. Wajib *ground contact shadow* gelap di bawah setiap kaki karakter dan properti lantai.
