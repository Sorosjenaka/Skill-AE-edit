# Skill-AE-edit

Backup & sinkronisasi lintas device untuk seluruh **After Effects 2026 skills**, **AE Studio 40-Department SDK (`v4.0`)**, **video/motion/3D/audio skills**, dan **global rules** agar bisa langsung dipakai di device baru tanpa salin data manual.

## Isi Repository
- `skills/` — **234** skill lengkap (AE Studio 40-Dept `00`–`39`, `souleater-crimson-sakuga-portal-amv-fx`, `optimum-*`, `pvium-*`, `rea-video`, `moodreel`, `earshot`, `hyperframes`, `papercraft`, dll.)
- `rules/` — **10** global rules (Anti-AI-Slop, `30fps` lock, post-ACC cleanup, karakter/pose variety, B4++ clone law, DKV V4 standard, Google Flow 2K, dll.)
- `ae_studio_40dept/` — Full **AE Studio 40-Department SDK**, `ae_studio_sdk.jsx`, `MASTER_ROUTER_40.md`, `design_tokens.json`, `auto_polish_qa.jsx`, dan training dossiers.
- `install.ps1` — Installer 1-perintah untuk Windows (sinkron otomatis ke `.gemini\config\skills`, `.claude\skills`, `.gemini\config\rules`, dan workspace `ae_studio_40dept`).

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
