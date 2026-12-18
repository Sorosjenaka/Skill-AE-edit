---
name: 18-text-mask-matte-callout
description: >-
  Department 18 of the AE Studio 40-Department Architecture (Division C — Fonts, 3D Titles & Captions;
  DNA: STUDIO.X, Bricks). Builds invisible floor Alpha Track-Matte text rises (`sourceRectAtTime`-padded so
  descenders never clip), animated left-to-right highlighter pill swipes, center-bar split-line typography
  reveals, and geometric HUD leader-line callouts (beacon dot + Trim-Paths elbow line + label).
---

# Department 18 — Text Mask Matte, Highlighter & HUD Callouts (`scripts/text_mask_matte_callout.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk **lower-third, nama pembicara, keterangan fitur UI, dan highlight kalimat dokumenter** yang bersih tanpa efek berlebihan.
- Pakai `createInvisibleFloorRiseText()` ketika teks harus muncul naik keluar dari "lantai tak terlihat" (otomatis memakai `sourceRectAtTime` + padding `34%` agar kaki huruf `g/j/p/q/y` tidak pernah terpotong!).
- Pakai `createHighlighterPillSwipe()` untuk menyapu blok warna aksen dari kiri ke kanan di belakang frasa penting ala dokumenter Vox/Bricks.
- Pakai `createSplitLineReveal()` untuk judul 2-baris terbelah dari garis horizontal tengah (`Trim Paths` dari pusat keluar).
- Pakai `createHUDLeaderLineCallout()` untuk menunjuk bagian spesifik pada diagram/produk/UI menggunakan titik beacon + garis siku geometris + label dua baris.

### KAPAN DILARANG
- **DILARANG** memakai `Mask` manual langsung di layer teks yang bergerak (mask ikut bergerak bersama teks!). Selalu pakai **Track Matte layer terpisah** seperti di `createInvisibleFloorRiseText()`.
- **DILARANG** menambahkan kotak/garis putus-putus Figma (*dashed bounding box*) pada callout — hanya garis solid bersih `2.5px` + beacon dot!

---

## Parameter & Fungsi `.jsx` (`scripts/text_mask_matte_callout.jsx`)

| Fungsi | Parameter Kunci | Mekanisme Native | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.TextMatteCallout.createInvisibleFloorRiseText(comp, textStr, tStart, opts)` | `{ x, y, fontSize: 84, direction: "up"\|"down", duration: 0.62 }` | `setTrackMatte(ALPHA)` + `sourceRectAtTime` | `STUDIO.X` (`Fe_ZNd_ADB8`) + `Bricks` (`0PCAJPppHDs`) |
| `AEStudio.TextMatteCallout.createHighlighterPillSwipe(comp, textLyr, tStart, opts)` | `{ color, padX: 28, padY: 14, duration: 0.48, opacity: 90 }` | Left-anchored Scale X `0% -> 100%` | `Bricks` (`0PCAJPppHDs`) |
| `AEStudio.TextMatteCallout.createSplitLineReveal(comp, topStr, botStr, tStart, opts)` | `{ x, y, fontSize: 76, barWidth: 580, accentColor }` | Center-out `Trim Paths` + dual opposing matte rises | `STUDIO.X` (`i9alo2Yr_Rk`) |
| `AEStudio.TextMatteCallout.createHUDLeaderLineCallout(comp, targetXY, labelXY, title, sub, tStart, opts)` | `targetXY: [x,y]`, `labelXY: [x,y]`, `{ accentColor, fontSize: 30 }` | Beacon Dot + Elbow `Trim Paths` + Staggered Rise | `Bricks` (`0PCAJPppHDs`) |

```javascript
AEStudio.loadDept("18");

var r1 = AEStudio.TextMatteCallout.createInvisibleFloorRiseText(comp, "ZERO LATENCY", 0.3, { fontSize: 88 });
AEStudio.TextMatteCallout.createHighlighterPillSwipe(comp, r1.textLayer, 0.75, { color: "cobalt" });
AEStudio.TextMatteCallout.createHUDLeaderLineCallout(comp, [640, 520], [1080, 360], "OPTICAL CORE", "16-BIT LINEAR", 1.2);
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **STUDIO.X** | *How to Create Rolling Text Animation* (`https://www.youtube.com/watch?v=Fe_ZNd_ADB8`) | `00:03`, `00:11` | Track matte clipping window + vertical rolling text motion | [Fe_ZNd_ADB8_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/18-text-mask-matte-callout/references/Fe_ZNd_ADB8_ref1_3s.png), [Fe_ZNd_ADB8_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/18-text-mask-matte-callout/references/Fe_ZNd_ADB8_ref2_11s.png) |
| **Bricks** | *How to Edit Like Iman Gadzhi (Lower Thirds)* (`https://www.youtube.com/watch?v=0PCAJPppHDs`) | `00:03`, `00:11` | Clean lower-third track matte rises, highlighter pills, & callout alignment | [0PCAJPppHDs_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/18-text-mask-matte-callout/references/0PCAJPppHDs_ref1_3s.png), [0PCAJPppHDs_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/18-text-mask-matte-callout/references/0PCAJPppHDs_ref2_11s.png) |
| **STUDIO.X** | *Modern Split Typography Effect* (`https://www.youtube.com/watch?v=i9alo2Yr_Rk`) | `00:00–00:25` | Center divider bar expansion + opposing top/bottom matte slide reveal | *Dossier studied (`_training_dossiers/i9alo2Yr_Rk.json`)* |
