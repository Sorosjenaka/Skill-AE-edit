---
name: 21-logo-morph-glow-energy
description: >-
  Department 21 of the AE Studio 40-Department Architecture (Division D — Logo Animation & 2D-to-3D Motion;
  DNA: SonduckFilm, STUDIO.X). Builds universal Shape-to-Logo gooey choker morph bridges, 100% plugin-free
  native AE Saber Contour Energy Traces (hot-white core + Turbulent Displace plasma aura + 16-bit Glow),
  optical shockwave impact rings, and unclipped Apple-style minimal logo outros.
---

# Department 21 — Logo Morph, Rim Energy & Apple Outro (`scripts/logo_morph_glow_energy.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- Pakai `AEStudio.LogoEnergy.morphShapeToLogo()` untuk mengubah **ikon/bentuk A menjadi logo B** secara organik tanpa patah (*Gaussian Blur + Simple Choker* gooey bridge + J-to-L scale handoff).
- Pakai `AEStudio.LogoEnergy.applyNativeSaberContourTrace()` untuk efek kontur neon plasma mengelilingi logo **100% native AE 2026 tanpa plugin Video Copilot Saber**.
- Pakai `AEStudio.LogoEnergy.createShockwaveLogoReveal()` tepat pada *beat impact* / transisi penutupan untuk memicu gelombang energi melingkar dari pusat logo.
- Pakai `AEStudio.LogoEnergy.buildAppleMinimalLogoOutro()` untuk **closing logo premium ala Apple/SaaS** dengan radial aura bebas-clipping (`1920×1080` feathered mask solid — bukan small shape blur!), napas skala halus, dan tagline tracking lebar (`+240`).

### KAPAN DILARANG
- **DILARANG** memanggil plugin eksternal `VIDEOCOPILOT Saber` (tidak terinstal di AE user) — selalu pakai `applyNativeSaberContourTrace()`.
- **DILARANG** membuat radial glow outro dengan cara memberi Gaussian Blur pada Shape kecil (akan terpotong kotak persegi!) — selalu pakai `buildAppleMinimalLogoOutro()` yang memakai comp-sized feathered mask solid.
- **DILARANG** menggabungkan `Shockwave + Saber Plasma` di video minimalis korporat/Apple — pilih salah satu atau pakai `buildAppleMinimalLogoOutro()` saja.

---

## Parameter & Fungsi `.jsx` (`scripts/logo_morph_glow_energy.jsx`)

| Fungsi | Parameter Kunci | Efek Native AE 2026 | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.LogoEnergy.morphShapeToLogo(comp, srcLyr, dstLyr, tStart, opts)` | `{ duration: 0.72, peakBlur: 38, peakChoke: 14 }` | Adjustment `Gaussian Blur 2` + `Simple Choker` + J-to-L scale | `SonduckFilm` (`xvCTlEIvC8U`) |
| `AEStudio.LogoEnergy.applyNativeSaberContourTrace(comp, contourShape, opts)` | `{ startTime, duration: 1.25, accentColor, auraWidth: 10, coreWidth: 3.2 }` | Dual ADD stroke + `ADBE Turbulent Displace` + 3-Stack Glow | `STUDIO.X` (`JypwcMtvCFU`) |
| `AEStudio.LogoEnergy.createShockwaveLogoReveal(comp, tImpact, opts)` | `{ duration: 0.85, maxDiameter: 1320, startStroke: 26, accentColor }` | Expanding Ellipse + tapering Stroke + ADD Glow | `STUDIO.X` (`ClZRzQj1kX8`) |
| `AEStudio.LogoEnergy.buildAppleMinimalLogoOutro(comp, logoLyr, taglineStr, tStart, opts)` | `{ duration: 3.2, accentColor, haloPeakOpacity: 22, taglineOffsetY: 142 }` | Comp-sized Feathered Mask Radial Halo + 90%->100%->103% breathe | `STUDIO.X` (`ClZRzQj1kX8`) |

```javascript
AEStudio.loadDept("21");

// 1. Universal Liquid Gooey Morph (Icon -> Brand Logo)
AEStudio.LogoEnergy.morphShapeToLogo(comp, iconLayer, logoLayer, 1.4, { duration: 0.72, peakBlur: 36 });

// 2. Native Saber Rim Trace + Shockwave + Apple Minimal Outro
AEStudio.LogoEnergy.applyNativeSaberContourTrace(comp, logoPath, { startTime: 2.0, duration: 1.1, accentColor: "iceCyan" });
AEStudio.LogoEnergy.createShockwaveLogoReveal(comp, 3.05, { accentColor: "iceCyan" });
AEStudio.LogoEnergy.buildAppleMinimalLogoOutro(comp, logoLayer, "BUILT FOR SPEED", 3.1, { duration: 3.2, accentColor: "cobalt" });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **SonduckFilm** | *Morph Logos & Objects Into Anything* (`https://www.youtube.com/watch?v=xvCTlEIvC8U`) | `00:03`, `00:14`, `03:11` | Dua teknik morph universal (blur-choker liquid bridge & speed-graph scale handoff) | [xvCTlEIvC8U_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/21-logo-morph-glow-energy/references/xvCTlEIvC8U_ref1_3s.png), [xvCTlEIvC8U_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/21-logo-morph-glow-energy/references/xvCTlEIvC8U_ref2_11s.png) |
| **STUDIO.X** | *Create an EPIC Saber Logo Reveal (2026)* (`https://www.youtube.com/watch?v=JypwcMtvCFU`) | `00:03`, `00:11` | Rim contour energy trace + core glow + radial fast blur flare (dikonversi 100% native AE) | [JypwcMtvCFU_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/21-logo-morph-glow-energy/references/JypwcMtvCFU_ref1_3s.png), [JypwcMtvCFU_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/21-logo-morph-glow-energy/references/JypwcMtvCFU_ref2_11s.png) |
| **STUDIO.X** | *Create Premium and Modern Logo Animations 2026* (`https://www.youtube.com/watch?v=ClZRzQj1kX8`) | `00:06`, `00:14` | Multi-pass Glow (`33x` refs), `CC Light Sweep`, dan minimal outro settle di atas obsidian | *Transcript + dossier studied (`_training_dossiers/ClZRzQj1kX8.json`)* |
