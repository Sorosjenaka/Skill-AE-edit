---
name: 30-vertical-shorts-reels-9x16
description: >-
  Department 30 of the AE Studio 40-Department Architecture (Division G — Multi-Format, Hooks & Autopsy Cloner;
  DNA: Bart_VFX). Enforces TikTok/Reels/Shorts 1080×1920 Safe-Zones (FORBIDDEN Bottom 22%, FORBIDDEN Right 14%,
  FORBIDDEN Top 11%), injects non-rendering guide overlays, auto-clamps text/UI layers inside safe coordinates,
  and provides responsive 16:9 <-> 9:16 editorial conversion.
---

# Department 30 — Vertical Shorts & Reels 9:16 Engine (`scripts/vertical_9x16_engine.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** pada **SEMUA proyek vertikal `1080×1920`** (TikTok, Instagram Reels, YouTube Shorts).
- **HUKUM SAFE ZONE SOSMED**:
  - **HARAM** menaruh teks, angka, atau tombol di **22% bawah layar (`Y > 1497px`)** (tertutup caption & deskripsi).
  - **HARAM** menaruh elemen penting di **14% kanan layar (`X > 928px`)** (tertutup ikon Like/Comment/Share).
  - **HARAM** menaruh judul di **11% atas layar (`Y < 211px`)** (tertutup bar status/tab).
- Pakai `initVertical9x16Comp()` untuk membuat komposisi 9:16 + *Guide Layer* (`guideLayer = true`, tidak ikut render!).
- Pakai `convertComp16x9To9x16()` untuk mengonversi proyek 16:9 menjadi Reels/Shorts berbingkai editorial (`editorial_frame`) atau `fill_crop`.

### KAPAN DILARANG
- **DILARANG** mematikan `guideLayer = true` pada layer panduan safe zone (kotak hijau panduan akan ikut ter-render ke MP4!).
- **DILARANG** menggunakan koordinat layout 16:9 mentah tanpa melewati `clampLayerToVerticalSafeZone()`.

---

## Parameter & Fungsi `.jsx` (`scripts/vertical_9x16_engine.jsx`)

| Fungsi | Parameter Kunci | Safe Box (`1080×1920`) | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.Vertical9x16.initVertical9x16Comp(name, dur, opts)` | `{ frameRate: 60, addSafeZoneGuide: true }` | `X:[68..928]`, `Y:[211..1497]` | `Bart_VFX` (`blCH-34Y6yo`) |
| `AEStudio.Vertical9x16.getVerticalSafeBounds(comp)` | Returns `{ left, right, top, bottom, maxWidth, maxHeight, centerX, opticalCenterY, captionY }` | `captionY = 1286px` (`67%`) | `Bart_VFX` (`3E9IqnLcy9Q`) |
| `AEStudio.Vertical9x16.clampLayerToVerticalSafeZone(comp, lyr, t)` | Auto-scale & nudge into safe box | Zero UI HUD overlap | `Bart_VFX` (`WD1fG3W21Ps`) |
| `AEStudio.Vertical9x16.convertComp16x9To9x16(srcComp, opts)` | `{ mode: "editorial_frame" \| "fill_crop" }` | Rounded 16:9 window + blurred ambient backdrop | `Bart_VFX` (`blCH-34Y6yo`) |

```javascript
AEStudio.loadDept("30");

var vComp = AEStudio.Vertical9x16.initVertical9x16Comp("OPTIMUM_REEL_V1", 24, { frameRate: 60 });
var safe = AEStudio.Vertical9x16.getVerticalSafeBounds(vComp);
AEStudio.Vertical9x16.clampLayerToVerticalSafeZone(vComp, heroTitleLayer, 0.5);
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bart_VFX** | *How to Actually Create Viral Instagram Edits* (`https://www.youtube.com/watch?v=blCH-34Y6yo`) | `00:03`, `01:24` | Arsitektur 9:16 Reels framing, grid backdrop, light sweep, dan penempatan UI aman | [blCH-34Y6yo_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/30-vertical-shorts-reels-9x16/references/blCH-34Y6yo_ref1_3s.png), [blCH-34Y6yo_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/30-vertical-shorts-reels-9x16/references/blCH-34Y6yo_ref2_11s.png) |
| **Bart_VFX** | *This Editing Method Makes Any Reel Look Premium* (`https://www.youtube.com/watch?v=3E9IqnLcy9Q`) | `00:03`, `00:11` | Pacing 9:16 cepat, komposisi vertikal terpusat, & perpaduan light leak | [3E9IqnLcy9Q_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/30-vertical-shorts-reels-9x16/references/3E9IqnLcy9Q_ref1_3s.png), [3E9IqnLcy9Q_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/30-vertical-shorts-reels-9x16/references/3E9IqnLcy9Q_ref2_11s.png) |
| **Bart_VFX** | *These Minimalistic Animations Take Over Instagram!* (`https://www.youtube.com/watch?v=WD1fG3W21Ps`) | `00:03`, `00:48` | Clean vertical negative space, stroke accents, dan Trim Paths mikro | [WD1fG3W21Ps_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/30-vertical-shorts-reels-9x16/references/WD1fG3W21Ps_ref1_3s.png), [WD1fG3W21Ps_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/30-vertical-shorts-reels-9x16/references/WD1fG3W21Ps_ref2_11s.png) |
