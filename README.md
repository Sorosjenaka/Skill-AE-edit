# Skill-AE-edit

Backup & sinkronisasi lintas device untuk seluruh **After Effects 2026 skills**, **AE Studio 85-Department SDK (`v5.0.0-85dept`)**, **video/motion/3D/audio skills**, dan **global rules** agar bisa langsung dipakai di device baru tanpa salin data manual.

## Mulai di sini

- **[Tutorial dan urutan latihan AE](docs/ae-studio/tutorial-index.md)**: dari penataan frame dan easing sampai komposit, warna, dan sambungan suara. Status pemutaran dan uji dipisahkan.
- **[Gambar diam: 2D, 2.5D, atau 3D?](docs/ae-studio/gerak-dan-kedalaman.md)** Pilih antara Puppet, kamera paralaks, ekstrusi, dan mesh native.
- **[40 skill tambahan AE Studio 40–79](docs/ae-studio/README.md)**: pilih langkah kerja dan latihan berdasarkan masalah shot, dari tipografi dan aset sampai QC ekspor.
- **[Cinematic dan short film 70–79](docs/ae-studio/tutorial-index.md#jalur-film-pendek)**: sambungan antargambar, cahaya praktis, refleksi, lensa, kontinuitas warna, dan audio.
- **[Master horizontal 16:9](docs/ae-studio/horizontal-16-9-guide.md)**: susun 1080p atau UHD dan adaptasi sumber vertikal tanpa merusak master.
- **[Latihan Graph Editor](docs/ae-studio/graph-editor-title-easing.md)**: buat judul masuk cepat dan berhenti rapi tanpa menggeser keyframe.

## Isi Repository
- `skills/` — **279 skill** dengan `SKILL.md`, termasuk **45 modul SDK `.jsx`** (`00–39` + **`80–84`**) dan **40 tambahan SOP/QA/VFX Markdown** (`40–79`, manifest batas tugas terpadu: [audit-40-79.md](docs/ae-studio/audit-40-79.md)).
- **`GEMINI.md`** — Aturan **2-Stage Hierarchical Routing (8 Cluster → 85 folder `00–84`)** & **3 Mode Estetika Resmi** (`MODE_SLEEK_SAAS_GLASS`, `MODE_TACTILE_VECTOR_CRAFT`, `MODE_ANALOG_GRUNGE_FILM`).
- `rules/` — **10** global rules (Anti-AI-Slop, `30fps` lock, post-ACC cleanup, karakter/pose variety, B4++ clone law, DKV V4 standard, Google Flow 2K, dll.)
- `ae_studio_40dept/` — Full **AE Studio 85-Department SDK (`v5.0.0-85dept`)**, `ae_studio_sdk.jsx`, **`MASTER_ROUTER.md`** (8-Cluster 2-Stage Router), `MASTER_ROUTER_40.md` (arsip kompatibilitas), `design_tokens.json`, `auto_polish_qa.jsx`, modul baru **`80–84`** (Amin Ameri & Grungy Title), dan training dossiers.
- `assets/` — Paket utama **aset karakter & brand Optimum** (`49` file, `~67.65 MB`):
  - `assets/p5_cards_2k_final/` — 12 kartu karakter canonical 2K (Optimum, Flash, Sunday, Jultoshi, Soros, Muriel, Kent, dll.)
  - `assets/souleater_v3/` — 8 cutout zero-hole + 16 plate raw + 3 logo resmi Optimum (`cutouts/`, `raw/`, `brand/`)
  - `assets/flow_7_karakter_refs/` — 7 referensi karakter siap upload ke Google Flow
  - `assets/optimum_brand/` — logo resmi & `optimum_logo_geometry.json`
- `install.ps1` — Installer 1-perintah untuk Windows (sinkron otomatis ke `.gemini\config\skills`, `.claude\skills`, `.gemini\config\rules`, workspace `ae_studio_40dept`, dan `optimum_assets`).

## Jalankan tes tanpa After Effects

Dari root checkout, gunakan Node.js 24 dan `python3` dengan PyYAML yang sudah tersedia:

```sh
node tests/run-ae-studio-checks.cjs
```

Perintah ini menjalankan audit statis, tes inti/JSON, living images, dan tipografi. Tes berhenti saat ada kegagalan. Tidak menginstal dependensi, membuka AE, atau membuat render. [Rincian dan perintah per suite](CHANGELOG.md#reproduce-the-checks).

## Cara Pakai di Device Baru (Windows)
```powershell
git clone https://github.com/Sorosjenaka/Skill-AE-edit.git
cd Skill-AE-edit
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

Jika folder workspace `Video Motion` kamu di lokasi lain:
```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1 -WorkspaceDir "D:\Video Motion"
```

## Update di Device Baru
```powershell
cd Skill-AE-edit
git pull
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

> Catatan keamanan: File kredensial/API key (`.env`, `*.lokal`, `*.key`, `*.pem`, `token.json`) dikecualikan lewat `.gitignore`.
