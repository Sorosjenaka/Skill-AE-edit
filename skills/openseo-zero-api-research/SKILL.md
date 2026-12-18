---
name: openseo-zero-api-research
description: >-
  Zero-API-Key Keyword Research, Topic Clustering, Competitor Gap Analysis & Research-Log Workflow adapted
  from every-app/open-seo (.agents/skills/keyword-research, keyword-clustering, competitor-analysis) to run
  100% free using built-in search_web and browser tools without requiring a paid DataForSEO API key or Docker.
  Use alongside bot-viral-research, bot-master-script, and youtube skill when researching viral Indonesian
  topics, Shorts/TikTok search demand, competitor angle gaps, and high-CTR title/hook keywords.
---

# OpenSEO Zero-API Research & Content Strategy (`openseo-zero-api-research`)

Adaptasi alur kerja riset profesional dari **`every-app/open-seo`** (`keyword-research`, `keyword-clustering`, `competitor-analysis`, `research-log`) agar berjalan **100% GRATIS tanpa DataForSEO API key dan tanpa server Docker/Cloudflare**, langsung memakai `search_web` dan `browser` bawaan.

---

## 1. Aturan Research Log (Anti-Amnesia & Anti-Riset Ulang)
Mengadopsi hukum *Project Context & Research Log* dari OpenSEO:
1. Sebelum memulai riset baru, cek dulu catatan riset terbaru di `D:\Video Experiment\STUDIO_TEAM_BOARD.md` dan folder `D:\Video Experiment\RESEARCH\`.
2. Jika topik/kompetitor yang sama sudah pernah dibedah dalam **30 hari terakhir**, pakai ulang temuannya dan fokus hanya ke *delta* tren baru (jangan buang waktu riset dari nol).
3. Setelah riset selesai, selalu simpan ringkasan **Verdict 1–2 kalimat** + celah sudut pandang (*counter-positioning*) ke dossier riset dan `STUDIO_TEAM_BOARD.md`.

---

## 2. Alur 4 Langkah Riset Topik & Keyword (Zero API Key)

### Langkah 1 — Seed Expansion (Cari Permintaan Nyata Pasar Indonesia)
Dari 1 topik inti (mis. `bully sekolah`, `kosan murah`, `parkir liar`, `gaji umr`), jalankan 3–5 kueri terarah lewat `search_web`:
- **Tren & Emosi Publik**: `<topik> viral indonesia terbaru 2026 tiktok threads`
- **Pencarian YouTube Shorts / Komentar**: `<topik> cerita animasi shorts youtube indonesia`
- **Pertanyaan / Konflik Nyata**: `kenapa <topik> reddit OR quora OR threads indonesia`

### Langkah 2 — Intent & Emotion Clustering (Adaptasi `keyword-clustering`)
Kelompokkan temuan ke dalam **4 klaster niat penonton** (jangan campur aduk):
1. **Curiosity / Misteri**: *"kok bisa..."*, *"aturan aneh..."*, *"rahasia di balik..."* → Cocok untuk **Engine A (*Withhold*)**.
2. **Rage / Satire Sosial (High Share)**: *"cuma bercanda"*, *"parkir 500 ribu"*, *"aspal kerupuk"* → Pemicu share WhatsApp/TikTok tertinggi.
3. **Relatable / Slice-of-Life**: *"anak kos"*, *"antre kasir"*, *"lembur gak dibayar"* → Cocok untuk komedi eskalasi (**Engine B *Deepening***).
4. **Emotional / Moral Punch**: *"kursi kosong"*, *"diam yang melukai"* → Rasio like `>98%` & komentar panjang.

### Langkah 3 — Competitor & Angle Gap Analysis (Adaptasi `competitor-analysis`)
Untuk setiap topik yang dipilih, cari 3–5 konten teratas yang sudah ramai di YouTube/TikTok/berita, lalu petakan:
- **Apa yang semua orang bahas (Saturated)**: mis. kronologi berita mentah / ceramah normatif *"jangan bully ya teman-teman"*.
- **Celah Emosi / Counter-Positioning (Winning Angle)**: mis. sudut pandang *bystander* yang diam + rumus papan tulis `1 + 10 = 11` + metafora kursi kosong aman monetisasi.
- **Kata Kunci Judul & Hook (Front-Loaded `<= 40` karakter)**: pilih 2–3 kata paling sering dicari/diketik publik Indonesia untuk judul & kalimat pertama naskah.

### Langkah 4 — Quality Filter (`deslop` + Monetization Gate)
- Jalankan pengecekan skill **`deslop`** pada setiap judul, hook, dan naskah agar 0% bahasa AI kaku.
- Pastikan seluruh istilah & adegan 100% aman dari flag YouTube/TikTok (nol gore/darah/nama asli anak/kata sensitif mentah).

---

## 3. Format Output Ringkas (Siap Masuk `bot-master-script`)
Setiap riset wajib ditutup dengan tabel 4 kolom:
`| Klaster Topik | Kata Kunci / Frasa Pemicu Publik | Sudut Pesaing (Hindari) | Counter-Positioning Unik Museng (Pakai) |`
