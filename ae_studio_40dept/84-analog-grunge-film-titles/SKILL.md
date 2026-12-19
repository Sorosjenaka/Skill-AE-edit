---
name: 84-analog-grunge-film-titles
description: >-
  Department 84 of the AE Studio 85-Department Architecture (Cluster 3 & 7; DNA: Prince Tutorials FSSn4qT_Rog — 240K views).
  100% procedural zero-missing-asset distressed analog film & xerox title engine: createProceduralGrungeMapComp()
  (isolated multi-stack ADBE Fractal Noise w/ posterizeTime(8); random(0,3600) + Turbulent Displace OR GPU-CUDA-safe
  CC Ball Action/Grid fallback), roughened 258px brush strokes, Typewriter + Wiggly jitter, Luma Matte + ADBE Displacement Map,
  dust/grain/flicker/gate-jitter, dual-mask vignette, Sharpen 20, Posterize Time 8-12fps, and punch-in Lens Blur.
---

# Department 84 — Distressed Analog Film Grungy Titles (`scripts/analog_grunge_film_titles.jsx`)

> **Transparansi Bukti Sumber:** Raw MP4 `FSSn4qT_Rog` mengembalikan **HTTP Error 403** saat diunduh via `yt-dlp`. Seluruh resep di bawah dirakit secara jujur dan akurat dari **transkrip penuh 288 baris ber-timestamp**, **23 chapter resmi**, daftar aset Texturelabs, serta thumbnail resolusi tinggi (`references/G01_00_thumb.png`).

## Trigger Rules

### KAPAN DIPAKAI
- Title card bergaya **punk / zine / xerox / dokumenter thriller / analog film 16mm** dengan tekstur kertas rusak, coretan kuas kasar, *dust specks*, *gate jitter*, *exposure flicker*, dan **stop-motion `Posterize Time` (`8–12 fps`)**.
- Gunakan `AEStudio.setAestheticMode("MODE_ANALOG_GRUNGE_FILM")` agar `auto_polish_qa.jsx` **mempertahankan `Posterize Time 8–12 fps`** dan tidak memaksa motion blur halus.

### CATATAN GPU CUDA (`ADBE Fractal Noise`)
- `createProceduralGrungeMapComp()` memiliki **2 mode**:
  1. **`"fractal_isolated"`** (default saat `MODE_ANALOG_GRUNGE_FILM`): memakai multi-stack `ADBE Fractal Noise` (`posterizeTime(8); random(0, 3600);`) + `ADBE Turbulent Displace` **di dalam precomp terisolasi** menggunakan opt-in eksplisit `{ allowFractalNoiseInIsolatedPrecomp: true }`. Jika muncul scanline merah CUDA saat render, alihkan renderer AE ke **Mercury Software Only** atau pre-bake precomp map menjadi PNG sequence.
  2. **`"gpu_safe_vector"`**: alternatif **100% bebas `ADBE Fractal Noise`** (`ADBE Noise2` + `CC Ball Action` + `ADBE Grid` + `ADBE Turbulent Displace`).

---

## Fungsi `.jsx` (`AEStudio.AnalogGrunge.*`)

| Fungsi | Kegunaan | Parameter Kunci |
| :--- | :--- | :--- |
| `createProceduralGrungeMapComp(comp, opts)` | Generator tekstur kertas/grunge/debu 100% prosedural (anti-missing-`.jpg`!) | `{ proceduralMode: "fractal_isolated"\|"gpu_safe_vector", boilFps: 8, contrast: 210, warpAmount: 34 }` |
| `buildDistressedBrushStroke(comp, opts)` | Coretan `258px` crimson `Screen`, dual `Roughen Edges` + dual `Turbulent Displace` (`10/30` & `30/2`) + `Trim Paths` | `{ color: "crimson", strokeWidth: 258, strokeLength: 680, drawDuration: 0.65 }` |
| `buildDistressedTitleScene(comp, opts)` | Full stack 23-chapter: BG invert + brush + Typewriter/Wiggly + Luma Matte + `ADBE Displacement Map` (`20px`) + dust Multiply/Screen-180 + shake + flicker + grain + Sharpen `20` + Vignette + `Posterize Time 12` + Lens Blur pop | `{ text, posterizeFps: 12, proceduralMode, brushColor, displacePx: 20, grainPct: 12, shakeAmp: 12 }` |

```javascript
AEStudio.setAestheticMode("MODE_ANALOG_GRUNGE_FILM");
AEStudio.loadDepartments(["84"]);

var scene = AEStudio.AnalogGrunge.buildDistressedTitleScene(comp, {
    text: "WANT THIS?",
    posterizeFps: 12,
    proceduralMode: "fractal_isolated" // atau "gpu_safe_vector"
});
AEStudio.QA.run(comp); // Tetap 30fps master & Posterize Time 12fps aman!
```

---

## Bukti Studi & Daftar 23 Chapter (`references/`)
- **Video:** Prince Tutorials — *Grungy Title Animation | After Effects Tutorial* (`https://www.youtube.com/watch?v=FSSn4qT_Rog`, `240K` views, `717s`)
- **Thumbnail Bukti:** `references/G01_00_thumb.png`
- **Aset tekstur referensi (opsional, karena SDK sudah 100% prosedural):** `texturelabs.org/textures/grunge_285/`, `paper_337/`, `paper_241/`, `paper_298/`, `paper_180/`
- **Chapter kunci:** `[00:08]` Making BG (`Tint + Invert + Silhouette Luma + Screen`), `[01:40]` Texturing Stroke (`258px`, dual `Roughen Edges`, dual `Turbulent Displace 10/30 & 30/2`), `[02:15]` Typewriter + Wiggly (`posterizeTime(3); random(400);`), `[06:20–07:37]` Luma Matte + `ADBE Displacement Map` (`20` hero / `6` details), `[08:10]` Looping 4f rotated texture (`Time Remap + loopOut("cycle")`), `[09:00]` Dust (`Multiply` + `Invert/Screen`), `[09:27]` B&W Grain `Overlay`, `[09:49]` Gate Jitter (`Scale 101%`, `posterizeTime(6); wiggle(2, 22);`), `[10:10]` Exposure Flicker (`-0.2`, `posterizeTime(6); wiggle(30, 0.2);`), `[10:34]` Dual-mask Vignette, `[10:52]` Sharpen `20`, `[11:01]` **`Posterize Time 12`**, `[11:10]` Camera Lens Blur punch (`0→12→0→30→0`).
