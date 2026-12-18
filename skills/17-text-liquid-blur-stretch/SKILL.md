---
name: 17-text-liquid-blur-stretch
description: >-
  Department 17 of the AE Studio 40-Department Architecture (Division C — Fonts, 3D Titles & Captions;
  DNA: jayd3nfx, STUDIO.X). Builds organic Liquid/Gooey Blur Morph text transitions (`Gaussian Blur 2` +
  `Simple Choker` matte threshold inside an isolated Pre-Comp), cinematic Wide-Tracking Pull-Ins
  (`+160 -> 0` with horizontal directional blur settle), and squash-and-stretch Kinetic Elastic titles
  with optional `CC Scale Wipe` viral pixel-stretch accents.
---

# Department 17 — Liquid Blur Morph, Tracking & Elastic Text (`scripts/text_liquid_blur_stretch.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- Pakai `AEStudio.TextLiquid.createLiquidGooeyTextMorph()` saat **2–5 kata punchline harus meleleh berubah satu sama lain** secara cair dan mulus (*Gaussian Blur + Simple Choker*) tanpa hard cut.
- Pakai `AEStudio.TextLiquid.createWideTrackingPullIn()` untuk **judul sinematik Apple / trailer / reveal megah** di mana huruf meluncur rapat dari tracking lebar (`+160`) sambil fokus blur menyatu tajam.
- Pakai `AEStudio.TextLiquid.createKineticElasticStretch()` untuk **kata impact beat-drop** dengan *squash-and-stretch* elastis (`168×56% -> 93×109% -> 100×100%`) plus opsional `CC Scale Wipe` (*viral pixel stretch*).

### KAPAN DILARANG
- **DILARANG** memakai `Simple Choker > 18` pada font tipis (`Light/Regular`) — huruf tipis akan putus/hilang saat morph! Selalu gunakan font `Bold/Black` untuk `createLiquidGooeyTextMorph()`.
- **DILARANG** memasang `pixelStretchAccent: true` pada kalimat panjang (> 2 kata) — hanya efektif pada 1–2 kata pendek ber-impact.

---

## Parameter & Fungsi `.jsx` (`scripts/text_liquid_blur_stretch.jsx`)

| Fungsi | Parameter Kunci | Efek Native AE 2026 | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.TextLiquid.createLiquidGooeyTextMorph(comp, words, tStart, opts)` | `words: ["A","B","C"]`, `{ holdSec: 1.15, morphSec: 0.44, peakBlur: 34, peakChoke: 13 }` | Isolated Pre-Comp + `ADBE Gaussian Blur 2` + `ADBE Simple Choker` | `jayd3nfx` (`J-kjK87Yh_w`, `JHiag0C2a0k`) |
| `AEStudio.TextLiquid.createWideTrackingPullIn(comp, textStr, tStart, opts)` | `{ duration: 1.15, startTrackAmount: 160, endTracking: -34, fontSize: 88 }` | `ADBE Text Track Amount` + `ADBE Text Blur` `[42,6]->[0,0]` | `jayd3nfx` (`J-kjK87Yh_w`) |
| `AEStudio.TextLiquid.createKineticElasticStretch(comp, textStr, tStart, opts)` | `{ duration: 0.62, pixelStretchAccent: true }` | Non-uniform Squash/Stretch Scale + `CC Scale Wipe` | `STUDIO.X` (`qQdC-zaBsNs`) |

```javascript
AEStudio.loadDept("17");

AEStudio.TextLiquid.createLiquidGooeyTextMorph(comp, ["STOP", "MAKING", "SLOP"], 0.4, {
    fontSize: 124, holdSec: 1.1, morphSec: 0.42, withGlow: true
});
AEStudio.TextLiquid.createWideTrackingPullIn(comp, "PRECISION MOTION", 4.2, { fontSize: 92, duration: 1.1 });
AEStudio.TextLiquid.createKineticElasticStretch(comp, "SNAP", 5.8, { pixelStretchAccent: true });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **jayd3nfx** | *Text Morph Animation Tutorial (Easy)* (`https://www.youtube.com/watch?v=J-kjK87Yh_w`) | `00:03`, `00:11` | Gaussian Blur + Simple Choker liquid morph + tracking pull-in settle | [J-kjK87Yh_w_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/17-text-liquid-blur-stretch/references/J-kjK87Yh_w_ref1_3s.png), [J-kjK87Yh_w_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/17-text-liquid-blur-stretch/references/J-kjK87Yh_w_ref2_11s.png) |
| **jayd3nfx** | *Liquid Chrome Text Animation Tutorial* (`https://www.youtube.com/watch?v=JHiag0C2a0k`) | `00:03`, `00:11` | Liquid specular distortion & smooth organic bevel bloom | [JHiag0C2a0k_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/17-text-liquid-blur-stretch/references/JHiag0C2a0k_ref1_3s.png), [JHiag0C2a0k_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/17-text-liquid-blur-stretch/references/JHiag0C2a0k_ref2_11s.png) |
| **STUDIO.X** | *Instagram's Viral Pixel Stretch Effect* (`https://www.youtube.com/watch?v=qQdC-zaBsNs`) | `00:00–00:25` | `CC Scale Wipe` directional pixel-stretch kinetic slam | *Dossier studied (`_training_dossiers/qQdC-zaBsNs.json`)* |
