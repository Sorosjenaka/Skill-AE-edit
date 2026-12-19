---
name: 36-cyber-glitch-hud-displacement
description: >-
  Department 36 of the AE Studio 40-Department Architecture (Division F — VFX, Expressions, Textures & Audio;
  DNA: jayd3nfx, STUDIO.X, SonduckFilm). Builds 100% GPU CUDA-safe digital glitch & cyber-HUD VFX with ZERO
  `ADBE Fractal Noise`: vector-driven `ADBE Displacement Map` glitch bursts (with Motion Tile edge protection),
  `ADBE Venetian Blinds` CRT scanlines, `ADBE Mosaic` pixel-scan reveals, and counter-rotating Sci-Fi HUD reticles.
---

# Department 36 — Cyber Glitch, HUD & Procedural Displacement (`scripts/cyber_glitch_hud.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk video **cyberpunk, AI/hacker, gaming/esports, fintech terminal, AMV glitch, dan pixel-scan transitions**.
- Pakai `addProceduralDisplacementGlitch()` untuk glitch blok horizontal `0.25–0.35s` tepat di titik cut menggunakan map blok vektor + `ADBE Displacement Map` (**100% bebas `ADBE Fractal Noise`**, aman VRAM CUDA!).
- Pakai `addCRTScanlinesOverlay()` (`ADBE Venetian Blinds`, `Multiply 22%`) untuk tekstur layar monitor/CRT halus.
- Pakai `applyMosaicPixelReveal()` untuk membuka logo/teks/gambar dari piksel besar menjadi tajam (`16×9 -> 1920×1080`).
- Pakai `createSciFiHUDReticle()` untuk cincin bidik geometris berputar berlawanan arah + 4 tick kardinal (100% vektor, ZERO emoji!).

### KAPAN DILARANG
- **DILARANG KERAS** memakai `ADBE Fractal Noise` sebagai Displacement Map glitch (pemicu scanline merah korup GPU CUDA pada Windows AE 2026!).
- **DILARANG** memasang glitch atau CRT scanlines pada video Apple Minimalis / Luxury Editorial!

---

## Parameter & Fungsi `.jsx` (`scripts/cyber_glitch_hud.jsx`)

| Fungsi | Parameter Kunci | Efek Native AE 2026 | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.CyberGlitch.addProceduralDisplacementGlitch(comp, tPeak, opts)` | `{ duration: 0.28, maxHorizontalPx: 85, maxVerticalPx: 12 }` | Vector Glitch Map Pre-Comp + `ADBE Tile 220` + `ADBE Displacement Map` | `jayd3nfx` (`7XEi5eG33aY`) |
| `AEStudio.CyberGlitch.addCRTScanlinesOverlay(comp, opts)` | `{ opacity: 22, lineSpacingPx: 6 }` | `ADBE Venetian Blinds` (`90°`, `Multiply`) | `SonduckFilm` (`dSXU3P-m-2k`) |
| `AEStudio.CyberGlitch.applyMosaicPixelReveal(layer, tStart, opts)` | `{ duration: 0.48, startBlocksH: 16, startBlocksV: 9 }` | `ADBE Mosaic` (`Sharp Colors = 1`) | `STUDIO.X` (`Nm1TgUxa_MI`) |
| `AEStudio.CyberGlitch.createSciFiHUDReticle(comp, opts)` | `{ x, y, radius: 210, accentColor, opacity: 65 }` | Counter-rotating Trim-Paths Rings + 4 Cardinal Ticks | `SonduckFilm` (`dSXU3P-m-2k`) |

```javascript
AEStudio.loadDept("36");

AEStudio.CyberGlitch.addProceduralDisplacementGlitch(comp, 2.40, { maxHorizontalPx: 92 });
AEStudio.CyberGlitch.addCRTScanlinesOverlay(comp, { opacity: 18, lineSpacingPx: 6 });
AEStudio.CyberGlitch.createSciFiHUDReticle(comp, { x: 960, y: 540, radius: 220, accentColor: "iceCyan" });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **jayd3nfx** | *Viral Glitch Transitions & Effects Tutorial* (`https://www.youtube.com/watch?v=7XEi5eG33aY`) | `00:03`, `00:11` | High-speed horizontal displacement glitch bursts synced to beat cuts | [7XEi5eG33aY_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/36-cyber-glitch-hud-displacement/references/7XEi5eG33aY_ref1_3s.png), [7XEi5eG33aY_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/36-cyber-glitch-hud-displacement/references/7XEi5eG33aY_ref2_11s.png) |
| **STUDIO.X** | *Pixel Scan Effect/Transition in AE* (`https://www.youtube.com/watch?v=Nm1TgUxa_MI`) | `00:03`, `00:11` | `ADBE Mosaic` block pixel-scan reveal & directional tech wipe | [Nm1TgUxa_MI_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/36-cyber-glitch-hud-displacement/references/Nm1TgUxa_MI_ref1_3s.png), [Nm1TgUxa_MI_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/36-cyber-glitch-hud-displacement/references/Nm1TgUxa_MI_ref2_11s.png) |
| **SonduckFilm** | *10 Cyberpunk Sci-fi AE Techniques* (`https://www.youtube.com/watch?v=dSXU3P-m-2k`) | `00:03`, `02:27` (`147s`) | Rotating HUD reticles, `Trim Paths` + `loopOut`, dan CRT scanline overlays | [dSXU3P-m-2k_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/36-cyber-glitch-hud-displacement/references/dSXU3P-m-2k_ref1_3s.png), [dSXU3P-m-2k_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/36-cyber-glitch-hud-displacement/references/dSXU3P-m-2k_ref2_11s.png) |

---

## Smart-Merge Upgrade `v5.0` — Analog Grunge Displacement Bridge (`FSSn4qT_Rog`)
- Fungsi baru: **`AEStudio.CyberGlitch.addAnalogGrungeDisplacement(comp, targetLayer, opts)`** — memanggil **`84-analog-grunge-film-titles`** `createProceduralGrungeMapComp()` (default `"gpu_safe_vector"` bebas `ADBE Fractal Noise`!) untuk *displacement* tekstur kertas/debu prosedural.
- Bukti thumbnail: `references/G01_00_thumb.png` (`https://www.youtube.com/watch?v=FSSn4qT_Rog`, MP4 HTTP 403 — diverifikasi dari transkrip 288 baris + 23 chapter).
