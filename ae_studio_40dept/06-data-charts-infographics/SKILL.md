---
name: 06-data-charts-infographics
description: >-
  Department 06 of the AE Studio 10-Department Architecture (DNA: Bricks @bricksdept, SonduckFilm, Bart_VFX).
  Builds animated number counters (`ADBE Slider Control` + high-capacity `ADBE Angle Control` for values > 1,000,000),
  glowing Trim-Paths spline charts with peak beacon dots, staggered comparison bar charts, SaaS Blueprint Repeater grids,
  documentary Typewriter evidence cards, pill progress bars, and geometric node connectors (ZERO emojis).
---

# Department 06 — Data, Charts & Infographics (`data_charts_infographics.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk seluruh KPI counter, angka finansial/TPS/revenue, grafik garis pertumbuhan, bar komparasi, progress bar, kartu bukti dokumenter, dan diagram alur node.
- Pakai `createAnimatedCounter()` untuk angka di bawah `1,000,000` atau butuh desimal (mis. `99.94%`, `\$148,200`, `110ms`).
- Pakai `createAngleControlCounter()` (**DNA Bricks `XJIr419bY9E`**) apabila target angka **`>= 1,000,000`** (mis. `5,460,000 Subscribers` — menembus batas UI Slider Control 1 juta!).
- Pakai `createGlowingLineChart()` untuk **kurva pertumbuhan/performa menyala** dengan `Trim Paths` + beacon dot puncak (urutan grup top-to-bottom sudah dikunci benar: `PeakNodeDot -> CurveCore -> CurveGlow -> ChartGuides`).
- Pakai `createComparisonBars()` untuk **perbandingan 3–6 metrik/tahun** (stagger `4f`, rounded caps).
- Pakai `createBlueprintRepeaterGrid()` untuk **arsitektur latar/diagram SaaS presisi** (`Repeater + Trim Paths Individually`, DNA `SonduckFilm qe8_xGizSF0`).
- Pakai `createDocumentaryEvidenceCard()` untuk **kartu catatan arsip / tanggal / case file** bergaya `Bart_VFX PbBBClzQDUE` (native AE `Typewriter` smoothness `0%`).

### KAPAN DILARANG
- **DILARANG** menyalakan `motionBlur = true` pada counter angka yang sedang berdetak cepat (membuat teks angka/suffix ngeblur horizontal — sudah dimatikan otomatis di fungsi & dilewati di `auto_polish_qa.jsx`).
- **DILARANG** menaruh emoji/ikon murahan pada label grafik — pakai tipografi bersih + node/garis vektor saja.
- **DILARANG** membuat beat UI/data lebih pendek dari `2.2s` (target baca nyaman `3.0s–4.0s`, Hukum Besi Pacing).

---

## Parameter & Fungsi `.jsx` (`data_charts_infographics.jsx`)

| Fungsi | Parameter Kunci | DNA Sumber |
| :--- | :--- | :--- |
| `AEStudio.DataViz.createAnimatedCounter(comp, opts)` | `{ fromValue, toValue, decimals, prefix, suffix, countStart, countEnd }` | Core + `Bricks` (`motionBlur = false`) |
| `AEStudio.DataViz.createAngleControlCounter(comp, opts)` | `{ fromValue: 0, toValue: 5460000, prefix, suffix }` (tanpa limit 1M!) | `Bricks` (`XJIr419bY9E` @ `26:52`) |
| `AEStudio.DataViz.createGlowingLineChart(comp, opts)` | `{ values: [0.18..0.94], width, height, drawSec, accentColor }` | `SonduckFilm` (Trim Paths + Peak Dot) |
| `AEStudio.DataViz.createComparisonBars(comp, items, opts)` | `[{ label, ratio, highlight }], { width, height, barWidth, accentColor }` | `SonduckFilm` (`qe8_xGizSF0`) + `Bricks` |
| `AEStudio.DataViz.createBlueprintRepeaterGrid(comp, opts)` | `{ copies: 14, spacing: 140, drawSec: 0.95 }` (`Trim Individually`) | `SonduckFilm` (`qe8_xGizSF0`) |
| `AEStudio.DataViz.createDocumentaryEvidenceCard(comp, opts)` | `{ title, dateLine, typeSec: 1.15 }` (Typewriter Smoothness `0%`) | `Bart_VFX` (`PbBBClzQDUE`) |
| `AEStudio.DataViz.createProgressBar` / `createNodeConnector` | Pill bar (`Fill` di atas `Track`) + Trim Paths connector | Core Studio |

```javascript
AEStudio.loadDept("06");

// 1. High-capacity counter > 1 juta via Angle Control (tanpa clamp 1M Slider!)
var subCounter = AEStudio.DataViz.createAngleControlCounter(comp, {
    fromValue: 0, toValue: 5460000, suffix: "+", inPoint: 1.2, outPoint: 4.8, fontSize: 82
});

// 2. Grafik garis menyala + Comparison Bars staggered 4f
AEStudio.DataViz.createGlowingLineChart(comp, {
    values: [0.15, 0.30, 0.26, 0.52, 0.64, 0.92], width: 560, height: 140,
    inPoint: 1.4, outPoint: 4.8, accentColor: "iceCyan"
});
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bricks** | *Edit Like Iman Gadzhi in After Effects 2025* (`https://www.youtube.com/watch?v=hr5DR3LClrM`) | `00:04.2` | 3D tilted dual-polarity metric cards (`5,460,000` obsidian vs `2,000,000` light card) | [bricks_hr5DR3LClrM_t00m04s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/06-data-charts-infographics/references/bricks_hr5DR3LClrM_t00m04s.png) |
| **Bricks** | *How To Shape Morph Like Apple* (`https://www.youtube.com/watch?v=XJIr419bY9E`) | `00:16.0` (`26:52`) | `ADBE Angle Control` counter (menembus limit 1M Slider) + audio waveform pill | [bricks_XJIr419bY9E_t00m16s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/06-data-charts-infographics/references/bricks_XJIr419bY9E_t00m16s.png) |
| **SonduckFilm** | *5 Trendy SaaS Motion Graphics* (`https://www.youtube.com/watch?v=qe8_xGizSF0`) | `00:08.2` | Blueprint Vector `Repeater` Grid + `Trim Paths Individually` + Neumorphic shadows | [sonduck_qe8_xGizSF0_t00m08s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/06-data-charts-infographics/references/sonduck_qe8_xGizSF0_t00m08s.png) |
