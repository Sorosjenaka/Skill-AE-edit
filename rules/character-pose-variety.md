---
trigger: always_on
---

# Wajib Variasi Pose & Gaya Karakter (Zero Static Pose Recycling)

Setiap kali membuat video atau animasi yang menampilkan satu atau beberapa karakter (maskot, chibi, avatar 3D, maupun ilustrasi 2D):

1. **Dilarang Daur Ulang 1 Pose Statis**:
   - Jangan pernah menggunakan 1 pose/PNG yang persis sama berulang kali di berbagai shot jika karakter tersebut tampil lebih dari 1 kali (kecuali memang hanya muncul 1 kali sebagai cameo/outro).
   - Video wajib terasa hidup, ekspresif, dan bervariasi antar-adegan.

2. **Minimal 2–4 Pose/Gaya Berbeda per Karakter Utama**:
   - Sebelum menyusun timeline atau komposisi video, siapkan paket variasi pose untuk setiap karakter utama menggunakan `image-generator` (atau variasi aset bersih yang benar-benar berbeda pose & gesturnya):
     - `<hero>_editorial.png` — Pose santai/percaya diri untuk sampul zine atau poster (tangan di saku/pinggang, menoleh, menunjuk).
     - `<hero>_action.png` — Pose aksi dinamis 3/4 (melompat, memegang properti/senjata, bersandar agresif, gestur hype).
     - `<hero>_portrait.png` — Ekspresi close-up/semi-close berbeda (tersenyum, mengedip, menyentuh kacamata/topi, peace/thumbs-up) untuk kartu, vinyl disc hub, atau viewfinder.
     - `<hero>_walk.png` — Pose melangkah/stride tampak samping atau serong untuk strip walk / siluet stop-motion.
     - `<hero>_outro.png` — Pose perayaan atau barisan squad penutup bila karakter hadir pada shot finale.

3. **Kunci Konsistensi Identitas & Matting Bersih**:
   - Saat menghasilkan pose baru lewat `image-generator`, jaga ketat ciri khas karakter (wajah, proporsi chibi/tubuh, palet warna, topi/topeng/kacamata, jaket, senjata/properti).
   - Render di latar belakang studio **solid polos kontras tinggi** (tanpa gradien ramai, tanpa teks tambahan), lalu isolasi alpha-nya memakai `birefnet-general-lite` + dekontaminasi warna tepi RGB agar `0%` halo di kanvas gelap maupun terang.

4. **Pre-Render Pose Audit Gate**:
   - Sebelum menjalankan render final, audit mapping seluruh shot video untuk memastikan tidak ada karakter utama yang memakai file pose yang persis sama secara berurutan atau mendominasi seluruh durasi tanpa variasi gestur/sudut pandang.

5. **Wajib Tawarkan Rekomendasi Pemasukan Karakter Setelah Setiap Analisis Video**:
   - Setiap kali selesai menganalisis video referensi (lewat `rea-video` maupun inspeksi langsung), **WAJIB** selalu sertakan bagian khusus **"Rekomendasi Pemasukan Karakter"** di bagian akhir jawaban dan langsung tawarkan opsinya kepada user:
     - **Jumlah karakter ideal (rekomendasi utama)** beserta alasan struktural sesuai jumlah slot *shot*, *card*, *panel*, atau durasi rata-rata tiap adegan pada video asli.
     - **Opsi alternatif** (misalnya versi minimalis `1–2` karakter vs versi *squad* `3–4+` karakter) lengkap dengan estimasi kebutuhan pose unik (`0%` daur ulang).
     - **Usulan mapping karakter ke *shot/beat* utama** (misal memakai *lineup squad* user yang aktif saat itu, atau terbuka diganti).
     - **Tawaran interaktif singkat** agar user bisa langsung memilih opsi jumlah/susunan karakter yang diinginkan sebelum lanjut ke tahap produksi atau *remake*.

6. **Daftar Hitam Pose Default Statis (NEVER USE) & Preferensi Style Dinamis Optimum Squad**:
   - **DILARANG KERAS** memakai pose default berdiri kaku menghadap depan maupun pose 3D melambai/melompat lama:
     - **Optimum Mascot**: JANGAN pernah pakai `opt_clean_v2.png`, `optimum_clean.png`, `optimum.png`, `optimum_clean_sticker.png` (berdiri lurus pegang jaket) MAUPUN `act1b_opt_float.png`, `act2_opt_leap.png`, `opt_leap_kick.png` (pose 3D anak-anak melambai/melompat lama — secara eksplisit dilarang user). Selalu generate pose & art-style 2D/cel-shaded/editorial baru yang tajam dan serasi dengan tema video.
   - **Hukum Presisi Logo Optimum (ZERO Hand-Coded SVG Logo)**:
     - **DILARANG KERAS** menggambar ulang logo Optimum (`o`/peanut-infinity) menggunakan path SVG buatan tangan/perkiraan! Selalu ambil langsung dari file resmi `optimum_official_wordmark_7200.png` (atau glyph crop resminya `optimum_official_mark_exact.png`) dan `optimum_logo_3d_clean.png`, lalu tint/recolor secara pixel-accurate.
     - **Soros**: JANGAN pernah pakai `soros_clean_v2.png`, `soros_clean.png`, `soros_chad.png`, `soros_chad_v2.png`, `soros_chad_v3.png` (berdiri lurus mengepal depan). Gunakan pose dinamis/berkarakter (`p1_soros_sticker.png`, `p2_soros_popart.png`, `p3_soros_comic.png`, `soros_air_spin_slash_v2.png`, `act4_soros_skate.png`, `act2_soros_dash.png`, atau generate baru).
   - **Preferensi Upgrade Style & Pose Baru (Sunday, Flash, & Squad Lain)**:
     - Utamakan variasi **outfit & art-style dinamis** (Streetwear / Pop-Brutalist cel-shaded / Pop-Art comic halftone / Cyber-techwear / Neo-Pop Zine) yang serasi dengan palet video, bukan sekadar kostum standar polos.
     - Aset style baru yang sudah disetujui user dan wajib diprioritaskan:
       - Sunday: `sunday_popbrutalist_skate_leap.png`, `sunday_popart_varsity_dj.png`
       - Flash: `flash_cyber_streetwear_lightning.png`, `flash_neopop_zine_spray.png`, `flash_punk_mugshot.png`
   - **Matting Solid-BG Hard Gate**: Saat membuat pose baru di latar solid (`#FF00FF` magenta), wajib bersihkan **outer background DAN kantong warna latar tertutup** di celah lengan/kaki/syal + dekontaminasi warna tepi RGB agar `0%` sisa pink/halo.
   - **Audio Default Terkunci**: Untuk proyek cloning/remake video referensi, **selalu gunakan audio persis dari video original** (diekstrak bersih `48 kHz` stereo tanpa mengubah lagu, kecuali user secara eksplisit meminta ganti audio).
