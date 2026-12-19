---
name: 19-logo-stroke-draw-reveal
description: >-
  Department 19 of the AE Studio 40-Department Architecture (Division D — Logo Animation & 2D-to-3D Motion;
  DNA: STUDIO.X, jayd3nfx, SonduckFilm). Builds 3-stage vector logo reveals (Glowing Trim Paths Outline Draw ->
  Solid Fill Bloom -> Diagonal CC Light Sweep specular sheen), recursive staggered Trim Paths injectors,
  and dual-pass Neon Comet Ribbon Traces powered by ADBE Echo.
---

# Department 19 — Logo Stroke Draw & Specular Reveal (`scripts/logo_stroke_draw.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk animasi logo berbasis vektor (`Shape Layer` / `Create Shapes from Vector Layer` / exact Bezier coordinates seperti `optimum_logo_geometry.json`) yang butuh pembukaan elegan bertahap: garis menyala menggambar kontur -> isi solid mekar -> kilau diagonal `CC Light Sweep`.
- Pakai `AEStudio.LogoStroke.applyTrimPathsToAllGroups()` untuk menganimasikan banyak garis/path vektor sekaligus dengan *stagger 3 frames* anti muncul serentak.
- Pakai `AEStudio.LogoStroke.buildRibbonTrailStroke()` untuk efek pita neon komet (`Trim Paths + ADBE Echo + 3-Stack Glow`) yang meluncur menyusuri kontur logo sebelum logo penuh menyala.

### KAPAN DILARANG
- **DILARANG** menggambar ulang logo resmi brand secara perkiraan/hand-coded SVG — selalu muat path Bezier eksak dari file geometri resmi atau konversi vektor `.ai`/`.svg` resmi!
- **DILARANG** memakai `buildVectorLogoStrokeReveal()` pada logo PNG raster polos (PNG tidak punya `ADBE Root Vectors Group`) — untuk logo PNG raster gunakan `Dept 20` (`2.5D Z-Stack Extrusion`) atau `Dept 21` (`Auto-Trace Mask Rim Energy`).
- **DILARANG** memakai `strokeWidth > 12px` pada logo tipis karena glow akan menelan detail ruang negatif logo.

---

## Parameter & Fungsi `.jsx` (`scripts/logo_stroke_draw.jsx`)

| Fungsi | Parameter Kunci | Tahapan Animasi | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.LogoStroke.buildVectorLogoStrokeReveal(comp, shapeLayer, opts)` | `{ startTime, drawDuration: 0.95, fillDelay, fillDuration: 0.48, strokeColor, fillColor: "offWhite", strokeWidth: 4.5, keepOutlinePct: 0 }` | `Trim Paths` + Glow -> Solid Fill Bloom + Scale 94%->100% -> `CC Light Sweep` | `STUDIO.X` (`wpaVWRdhJbE`) + `SonduckFilm` (`Y2Pb15oR8Nw`) |
| `AEStudio.LogoStroke.applyTrimPathsToAllGroups(shapeLayer, opts)` | `{ startTime, drawDuration: 0.95, staggerFrames: 3, startOffsetDeg: 0, simultaneous: false }` | Injeksi `ADBE Vector Filter - Trim` per grup vektor | `jayd3nfx` (`tZ0T2ClXfN8`) |
| `AEStudio.LogoStroke.buildRibbonTrailStroke(comp, bezierShape, opts)` | `{ startTime, duration: 1.1, color, strokeWidth: 6.0, echoCount: 7 }` | Comet `Trim Start/End` + `ADBE Echo` (`decay 0.74`, `Maximum`) + 16-bit Glow | `STUDIO.X` (`wpaVWRdhJbE`) |

```javascript
AEStudio.loadDept("19");

// 1. 3-Stage Vector Logo Draw -> Fill -> Specular Sweep
var logoRev = AEStudio.LogoStroke.buildVectorLogoStrokeReveal(comp, vectorLogoLayer, {
    name: "BRAND_MARK",
    startTime: 0.3,
    drawDuration: 0.95,
    strokeColor: "iceCyan",
    fillColor: "offWhite",
    strokeWidth: 4.5
});

// 2. Comet Neon Ribbon Trace along exact Bezier Shape
AEStudio.LogoStroke.buildRibbonTrailStroke(comp, exactBrandBezierShape, {
    startTime: 0.15, duration: 1.05, color: "cobalt", strokeWidth: 5.5, echoCount: 8
});
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **STUDIO.X** | *Sleek Modern Stroke Animation in After Effects* (`https://www.youtube.com/watch?v=wpaVWRdhJbE`) | `00:03`, `00:11` | Glowing Trim Paths contour draw + 4-color gradient backdrop + diagonal light sweep | [wpaVWRdhJbE_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/19-logo-stroke-draw-reveal/references/wpaVWRdhJbE_ref1_3s.png), [wpaVWRdhJbE_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/19-logo-stroke-draw-reveal/references/wpaVWRdhJbE_ref2_11s.png) |
| **jayd3nfx** | *2D & 3D Trim Paths Tutorial* (`https://www.youtube.com/watch?v=tZ0T2ClXfN8`) | `00:03`, `00:11` | Staggered Trim Paths Start/End/Offset pada grup shape 2D & 3D | [tZ0T2ClXfN8_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/19-logo-stroke-draw-reveal/references/tZ0T2ClXfN8_ref1_3s.png), [tZ0T2ClXfN8_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/19-logo-stroke-draw-reveal/references/tZ0T2ClXfN8_ref2_11s.png) |
| **SonduckFilm** | *5 Pro Ways To Animate Your Logo in After Effects* (`https://www.youtube.com/watch?v=Y2Pb15oR8Nw`) | `00:03`, `00:11` | Outline-to-solid logo reveal, scale settle, dan specular light sweep finishing | [Y2Pb15oR8Nw_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/19-logo-stroke-draw-reveal/references/Y2Pb15oR8Nw_ref1_3s.png), [Y2Pb15oR8Nw_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/19-logo-stroke-draw-reveal/references/Y2Pb15oR8Nw_ref2_11s.png) |

---

## Smart-Merge Upgrade `v5.0` — Frame Offset Cascade (`t32WFFNXpqE`)
- Fungsi baru: **`AEStudio.LogoStroke.staggerLogoLayersOffset(layers, frameDelay)`** (delegasi ke `AEStudio.offsetLayerTiming()`).
- Bukti frame: `references/A06_04_offset_cascade_04m55.png` (`https://www.youtube.com/watch?v=t32WFFNXpqE` @ `04:55`).
- Untuk bounce 80/20, volume-preserving squash & stretch, dan walking-leg Bezier rig penuh, muat **`82-value-graph-logo-character`**.
