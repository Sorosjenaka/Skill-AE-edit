# TOOLS & GITHUB DEPENDENCIES — Complete New-Laptop Setup Manifest

Dokumen ini adalah **daftar master terverifikasi** seluruh repo GitHub, alat CLI, MCP server, plugin, dan runtime yang terpasang di laptop studio utama, diurutkan berdasarkan **Tier Prioritas** agar AI Agent (Antigravity / Claude Code / Gemini CLI) di laptop baru bisa langsung membaca repo `https://github.com/Sorosjenaka/Video-Flow` dan memasang semuanya otomatis tanpa bingung.

> **Untuk AI Agent di Laptop Baru:**
> Baca dokumen ini dari atas ke bawah. Jalankan **Tier 1 (WAJIB)** terlebih dahulu sampai semua lulus verifikasi. Tanyakan ke user (atau lanjutkan jika user meminta "install semua") sebelum memasang **Tier 2** dan **Tier 3**. Selalu gunakan mode **100% CPU-Safe Headless** di Windows (jangan jalankan GUI berat).

---

## TIER 1 — WAJIB (Core Produksi Video `B4++` Google Flow Stickman)

Tanpa Tier 1, pipeline `EP01–EP04+` (16:9 Main + 4× 9:16 Shorts) tidak bisa berjalan.

### 1.1 System Runtime & CLI (Install via `winget`)
| Tool | Versi Referensi | Perintah Install (Windows PowerShell) | Fungsi |
|---|---|---|---|
| **Git** | `2.55+` | `winget install Git.Git` | Clone repo & sync GitHub |
| **Python** | `3.12`–`3.14` | `winget install Python.Python.3.14` | Seluruh skrip VO, kamera 2K, Shorts, & QA |
| **uv** | `0.13+` | `winget install astral-sh.uv` | Virtualenv cepat untuk `earshot`, `rea-video`, `moodreel` |
| **FFmpeg + FFprobe** | `8.x`–`9.x` | `winget install Gyan.FFmpeg` | Encoding H.264/AAC, `ebur128`, `alimiter`, `attached_pic`, QA |
| **Node.js LTS** | `22`–`24` | `winget install OpenJS.NodeJS.LTS` | Tone.js BGM, `hyperframes`, `open-design` |

### 1.2 Python Packages & Headless Browser (untuk Tone.js BGM)
```powershell
pip install -r .\pipeline-templates\requirements.txt
python -m playwright install chromium
```
Isi `requirements.txt`: `numpy`, `opencv-python`, `Pillow`, `scipy`, `playwright`, `python-dotenv`.

### 1.3 Core Audio Foley CLI — **Earshot** (WAJIB untuk SFX 100% Bebas Klakson!)
- **GitHub**: https://github.com/Leonxlnx/earshot
- **Lokasi Standar**: `%USERPROFILE%\.tools\earshot`
- **Install**:
  ```powershell
  git clone https://github.com/Leonxlnx/earshot.git "$env:USERPROFILE\.tools\earshot"
  cd "$env:USERPROFILE\.tools\earshot"
  uv venv .venv
  .\.venv\Scripts\pip install -e .
  ```
- **Binary hasil**: `%USERPROFILE%\.tools\earshot\.venv\Scripts\earshot.exe`

### 1.4 Skills, Rules, Subagents & Font dari Repo Ini
- **GitHub**: https://github.com/Sorosjenaka/Video-Flow
- **Install 1-Klik**:
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\install_on_new_laptop.ps1
  ```
- **API Key**: Salin `pipeline-templates\.env.example` menjadi `.env.local` di root workspace dan isi `GEMINI_API_KEY` (Google AI Studio).
- **Font OFL**: `Anton.ttf` & `ArchivoBlack.ttf` sudah ikut terpaket di `pipeline-templates\fonts\`.

---

## TIER 2 — SANGAT DIREKOMENDASIKAN (Video Forensics, Style & Speed Boost)

Alat-alat yang rutin dipakai untuk bedah video viral, riset YouTube, percepatan agent, dan hemat token/context:

| Alat / Repo | GitHub URL | Lokasi Standar | Perintah Install | Kegunaan |
|---|---|---|---|---|
| **rea-video** | https://github.com/JuneYaooo/rea-video | `%USERPROFILE%\.rea-video` | `git clone https://github.com/JuneYaooo/rea-video.git "$env:USERPROFILE\.rea-video"` lalu `uv venv .venv && .\.venv\Scripts\pip install -e .` | Reverse-engineer video referensi shot-by-shot + contact sheet QC |
| **moodreel** | https://github.com/gnipbao/moodreel | `%USERPROFILE%\.moodreel` | `git clone https://github.com/gnipbao/moodreel.git "$env:USERPROFILE\.moodreel"` lalu `uv venv .venv && .\.venv\Scripts\pip install -e .` | Distilasi gaya visual & motion code kit |
| **Clipwing Skills** | https://github.com/Clipwing/skills | `%USERPROFILE%\.tools\clipwing-skills` | `git clone https://github.com/Clipwing/skills.git "$env:USERPROFILE\.tools\clipwing-skills"` | Kumpulan skill video & stickman (`directing-stickman-videos`, dll.) |
| **yt-dlp** | https://github.com/yt-dlp/yt-dlp | Global PATH | `winget install yt-dlp.yt-dlp` (atau `pip install yt-dlp`) | Riset viral YouTube, Most-Replayed heatmap, transkrip & thumbnail |
| **codebase-memory-mcp** | https://github.com/DeusData/codebase-memory-mcp | `%USERPROFILE%\.codebase-memory-mcp` | Download installer Windows dari GitHub Releases (`install.ps1`) & daftarkan di `mcp_config.json` | Knowledge Graph MCP agar agent hemat token & tidak baca ulang file |
| **agy-fast** | https://github.com/INK-Q/agy-fast | `%USERPROFILE%\.gemini\config\plugins\agy-fast` | Install plugin Antigravity dari repo GitHub | Batch read/search/edit cepat di Antigravity |
| **Openverse API** | https://github.com/WordPress/openverse | API (`api.openverse.org/v1`) | Zero-install (API publik gratis tanpa key) | Backup pencarian real CC0 SFX & musik |

---

## TIER 3 — FULL STUDIO ECOSYSTEM (Opsional: Motion Graphics, Craft Suite & Repo Pribadi Lain)

Install jika laptop baru juga dipakai untuk proyek Motion Graphics, 3D, Design Studio, atau sinkronisasi seluruh skill pribadi:

### 3.1 Repo Backup Pribadi (`Sorosjenaka`)
| Repo | GitHub URL | Kegunaan |
|---|---|---|
| **Motion-Skill** | https://github.com/Sorosjenaka/Motion-Skill | Koleksi lengkap custom Motion Graphics & VFX skills pribadi |
| **Research-and-Story-Telling-** | https://github.com/Sorosjenaka/Research-and-Story-Telling- | Koleksi riset, script, dan formula storytelling pribadi |

### 3.2 Storytold Portable Craft CLI Suite (Windows x64 — 100% CPU-Safe Headless)
Semua binary portable diunduh dari GitHub Releases ke `%USERPROFILE%\.storytold\bin\<nama>\`:
| Tool | GitHub URL | Versi Terpasang | Catatan |
|---|---|---|---|
| **EffectCraft** | https://github.com/storytold/effectcraft | `0.24.1` | Headless VFX / AE-style CLI + MCP (jalankan TANPA `--gpu`) |
| **FilmCraft** | https://github.com/storytold/filmcraft | `0.20.1` | Headless timeline editor CLI + MCP (wajib `--gpu-rendering off`) |
| **SoundCraft** | https://github.com/storytold/soundcraft | `0.20.1` | Headless multi-track DAW CLI |
| **VectorCraft** | https://github.com/storytold/vectorcraft | `0.24.1` | Headless SVG/PNG vector plate authoring |
| **TextureCraft** | https://github.com/storytold/texturecraft | `0.6.1` | Headless PBR texture baking |
| **SolidCraft** | https://github.com/storytold/solidcraft | `0.45.0` | Headless 3D CAD solid modeling |

### 3.3 Design & Animation Ecosystem Tambahan
| Alat / Repo | GitHub URL | Lokasi / Cara Pakai | Kegunaan |
|---|---|---|---|
| **OpenDesign** | https://github.com/nexu-io/open-design | `%USERPROFILE%\.agent_repos\open-design` | Local-first AI Design Studio (`od` CLI + MCP `open-design`) |
| **Claude Animation Skills** | https://github.com/artemnovitckii/claude-animation-skills | `%USERPROFILE%\.agent_repos\claude-animation-skills` | Skill animasi tambahan (GSAP / Web / Motion) |
| **HyperFrames CLI** | npm (`npx hyperframes`) | `npx hyperframes` (via Node.js) | HTML/GSAP video rendering & konversi ke After Effects |
| **Data Agent Kit Plugin** | https://github.com/GoogleCloudPlatform/data-agent-kit-plugin | `%USERPROFILE%\.gemini\config\plugins\data-agent-kit-plugin` | Plugin tambahan Google Cloud (opsional) |

---

## Contoh Konfigurasi `mcp_config.json` (Tanpa Secret)

Setelah Tier 2 & Tier 3 terpasang, contoh entri MCP di `%USERPROFILE%\.gemini\antigravity\mcp_config.json` (ganti `<USER>` dengan username Windows di laptop baru):

```json
{
  "mcpServers": {
    "codebase-memory-mcp": {
      "command": "C:\\Users\\<USER>\\.codebase-memory-mcp\\codebase-memory-mcp.exe",
      "args": []
    },
    "effectcraft": {
      "command": "C:\\Users\\<USER>\\.storytold\\bin\\effectcraft\\effectcraft-0.24.1-windows-x64-portable\\effectcraft-cli.exe",
      "args": ["mcp"]
    },
    "filmcraft": {
      "command": "C:\\Users\\<USER>\\.storytold\\bin\\filmcraft\\filmcraft-0.20.1-windows-x64-portable\\filmcraft-cli.exe",
      "args": ["mcp"]
    },
    "open-design": {
      "command": "C:\\Program Files\\nodejs\\node.exe",
      "args": [
        "C:\\Users\\<USER>\\.agent_repos\\open-design\\apps\\daemon\\bin\\od.mjs",
        "mcp",
        "--daemon-url",
        "http://127.0.0.1:7456"
      ]
    }
  }
}
```
