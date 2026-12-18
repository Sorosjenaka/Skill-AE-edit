---
name: 15-font-styling-editorial-pairing
description: >-
  Department 15 of the AE Studio 40-Department Architecture (Division C — Fonts, 3D Titles & Captions;
  DNA: Bart_VFX, STUDIO.X, Bricks). Implements designer-grade Mixed Sans-Bold + Editorial Italic Serif headlines
  on a locked typographic baseline using verified local Windows fonts (Poppins / LTSuperior / Segoe UI Variable
  paired with Bodoni MT Italic / Georgia Italic / Garamond Italic), 4-stop Metallic Gradient + Light Sweep fills,
  and Extreme Weight-Contrast Editorial Lockups.
---

# Department 15 — Editorial Font Styling & Designer Pairing (`scripts/font_styling_editorial.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk headline kelas Apple / Bricks / Iman Gadzhi / SaaS Premium yang memadukan **Sans-Serif Bold + Editorial Italic Serif** pada kata kunci emosional dalam satu baris (mis. *"Build* *`timeless`* *systems"*).
- Pakai `AEStudio.FontStyling.applyMetallicGradientFill()` (`"chrome"`, `"gold"`, `"obsidianIce"`, `"violetSilk"`) saat judul utama membutuhkan kilau logam halus + *specular light sweep* diagonal di atas kanvas Rich Obsidian (`#08090E`).
- Pakai `AEStudio.FontStyling.createWeightContrastLockup()` untuk pembuka bab (*chapter opener*) yang memadukan *eyebrow* tipis tracking lebar (`+220`) di atas headline berat tracking rapat (`-42`) + garis rambut *Trim Paths*.

### KAPAN DILARANG
- **DILARANG** memakai lebih dari **2 keluarga font** dalam satu komposisi (Hukum Besi #10: selalu pilih tepat 1 preset dari `PAIRINGS`: `apple_luxury`, `bricks_editorial`, `gadzhi_cinema`, atau `saas_precision`).
- **DILARANG** merujuk font yang belum terinstal di Windows user (`Inter`, `Playfair Display`, `SF Pro` tidak terinstal lokal -> akan jatuh ke Arial!). Gunakan hanya font terverifikasi di mesin lokal:
  - Sans: `Poppins-Bold` / `Poppins-SemiBold` / `Poppins-Light`, `LTSuperior-Bold` / `LTSuperior-Light`, `SegoeUIVariable-BoldDisplay`.
  - Editorial Serif Italic: `BodoniMT-Italic`, `Georgia-Italic`, `Garamond-Italic`, `PalatinoLinotype-Italic`.
- **DILARANG** memakai `metallic` pada teks tubuh kecil (`< 42px`) karena menurunkan keterbacaan kontras.

---

## Parameter & Fungsi `.jsx` (`scripts/font_styling_editorial.jsx`)

| Fungsi | Parameter Kunci | Font Terverifikasi Lokal | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.FontStyling.createEditorialPairedHeadline(comp, segments, opts)` | `segments: [{ text, style: "sans"\|"serifItalic"\|"sansLight", color?, metallic? }]`, `{ pairing: "apple_luxury"\|"bricks_editorial"\|"gadzhi_cinema", fontSize: 92 }` | `Poppins-SemiBold` + `BodoniMT-Italic` (atau `LTSuperior-Bold` + `Georgia-Italic`) | `Bricks` (`RdsmHq1VdAc`) + `Bart_VFX` (`oveMo0zgiqI`) |
| `AEStudio.FontStyling.applyMetallicGradientFill(textLayer, presetOrOpts)` | `"chrome" \| "gold" \| "obsidianIce" \| "violetSilk"` + `{ sweepStart, sweepDur: 1.15 }` | Native `ADBE 4ColorGradient` + `CC Light Sweep` | `STUDIO.X` (`_-ICKROJbwk`) |
| `AEStudio.FontStyling.createWeightContrastLockup(comp, eyebrowStr, heroStr, opts)` | `{ pairing, eyebrowSize: 22, heroSize: 104, accentColor }` | Light (`tracking +220`) vs Bold (`tracking -42`) + Trim Paths rule | `Bricks` (`RdsmHq1VdAc`) |

```javascript
AEStudio.loadDept("15");

// 1. Mixed Sans-Bold + Editorial Serif Italic on exact shared baseline
AEStudio.FontStyling.createEditorialPairedHeadline(comp, [
    { text: "Design", style: "sans" },
    { text: "impossible", style: "serifItalic", color: "iceCyan", metallic: "obsidianIce" },
    { text: "clarity", style: "sans" }
], { pairing: "apple_luxury", fontSize: 96, inPoint: 0.4, outPoint: 3.6 });

// 2. Extreme Weight-Contrast Chapter Opener
AEStudio.FontStyling.createWeightContrastLockup(comp, "ACT ONE — ARCHITECTURE", "ZERO AI SLOP", {
    pairing: "bricks_editorial", inPoint: 4.0, outPoint: 7.2, accentColor: "cobalt"
});
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bricks** | *Edit Like Iman Gadzhi (Title Sequence)* (`https://www.youtube.com/watch?v=RdsmHq1VdAc`) | `00:03`, `01:48` (`108s`) | Kontras Sans-Bold + Italic Serif, Gradient Ramp + Curves + decorative hairline rules | [RdsmHq1VdAc_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/15-font-styling-editorial-pairing/references/RdsmHq1VdAc_ref1_3s.png), [RdsmHq1VdAc_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/15-font-styling-editorial-pairing/references/RdsmHq1VdAc_ref2_11s.png) |
| **Bart_VFX** | *5 Text Ideas You Should Try* (`https://www.youtube.com/watch?v=oveMo0zgiqI`) | `00:03`, `00:11` | Tipografi kontras bobot ekstrem, hierarki 2-baris, highlight kata kunci emosional | [oveMo0zgiqI_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/15-font-styling-editorial-pairing/references/oveMo0zgiqI_ref1_3s.png), [oveMo0zgiqI_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/15-font-styling-editorial-pairing/references/oveMo0zgiqI_ref2_11s.png) |
| **STUDIO.X** | *5 Next-Level Text Animations for Modern SaaS* (`https://www.youtube.com/watch?v=_-ICKROJbwk`) | `00:03`, `00:11` | Metallic SaaS gradient text fill + specular diagonal sweep + clean dark obsidian contrast | [_-ICKROJbwk_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/15-font-styling-editorial-pairing/references/_-ICKROJbwk_ref1_3s.png), [_-ICKROJbwk_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/15-font-styling-editorial-pairing/references/_-ICKROJbwk_ref2_11s.png) |
