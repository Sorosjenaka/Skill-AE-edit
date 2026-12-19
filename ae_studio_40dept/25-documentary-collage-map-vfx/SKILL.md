---
name: 25-documentary-collage-map-vfx
description: >-
  Department 25 of the AE Studio 40-Department Architecture (Division E — UI Mockups, Node Flows, Talking-Head & Data;
  DNA: Bart_VFX, SonduckFilm). Builds 3D tilted tactical GPS map fly-overs with glowing Trim-Paths routes &
  bouncing beacons, Vox-style 3D archival article excerpt cards with Multiply-blend highlighter sweeps, and
  tactile paper-cutout collage framing (`Roughen Edges` + drop shadow + optional stop-motion posterize).
---

# Department 25 — Documentary Collage, 3D GPS Map & Articles (`scripts/documentary_collage_map.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk video **dokumenter investigasi, Vox/Johnny Harris/Fern explainer, sejarah bisnis, atau analisis geografis**.
- Pakai `build3DGPSMapRouteFlyover()` saat menampilkan perjalanan / lokasi / rantai pasok di atas peta 3D miring (`X-Rot 48°`) dengan rute `Trim Paths` menyala & beacon origin/destinasi ber-bounce.
- Pakai `create3DArticleHighlighterCard()` untuk kutipan koran/jurnal/laporan keuangan dengan kertas arsip `#ECEAE2`, font serif `Georgia-Bold`, sapuan spidol stabilo `MULTIPLY`, dan *3D slow push-in*.
- Pakai `applyPaperCutoutCollageStyle()` pada potongan foto/subjek kolase yang butuh tepi robekan kertas (`ADBE Roughen Edges`) + bayangan tajam + opsional `12fps` stop-motion.

### KAPAN DILARANG
- **DILARANG** memakai kertas putih `#FFFFFF` menyilaukan pada kartu artikel (pakai `#ECEAE2` warm archival paper).
- **DILARANG** memasang highlighter di atas teks dengan blend mode `Normal` (menutupi huruf!) — wajib `BlendingMode.MULTIPLY` seperti di `create3DArticleHighlighterCard()`.

---

## Parameter & Fungsi `.jsx` (`scripts/documentary_collage_map.jsx`)

| Fungsi | Parameter Kunci | Efek & Blending | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.DocCollageMap.build3DGPSMapRouteFlyover(comp, mapLyr, routePoints, tStart, opts)` | `routePoints: [[x,y], ...]`, `{ tiltX: 48, routeColor: "amber", duration: 2.6 }` | Tactical dark tint + Z:-4 glowing `Trim Paths` + bouncing pins | `Bart_VFX` (`2uqByzETpYU`) |
| `AEStudio.DocCollageMap.create3DArticleHighlighterCard(comp, srcTitle, quote, tStart, opts)` | `{ width: 980, height: 340, highlightColor: "amber", tiltY: -10 }` | `#ECEAE2` paper + `Georgia-Bold` + `MULTIPLY` swipe + 3D zoom | `Bart_VFX` (`hkuX84lHDa8`) |
| `AEStudio.DocCollageMap.applyPaperCutoutCollageStyle(layer, opts)` | `{ borderPx: 14, scale: 135, stopMotionFps: 12 }` | `ADBE Roughen Edges` + `Drop Shadow` + optional `Posterize Time` | `SonduckFilm` (`pLYMa77h97w`) |

```javascript
AEStudio.loadDept("25");

AEStudio.DocCollageMap.build3DGPSMapRouteFlyover(comp, mapFootage, [[320, 680], [740, 490], [1420, 310]], 0.4, { routeColor: "amber" });
AEStudio.DocCollageMap.create3DArticleHighlighterCard(comp, "FINANCIAL TIMES — 1995", "Losses exceeded $1.3 billion overnight.", 3.6, { highlightColor: "crimson" });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bart_VFX** | *I Edited 3D GPS Map and showed you how* (`https://www.youtube.com/watch?v=2uqByzETpYU`) | `00:03`, `00:29`, `00:51` | Dark tinted 3D map tilt + glowing route path + inertial bounce pins | [2uqByzETpYU_ref1_3s.png](references/2uqByzETpYU_ref1_3s.png), [2uqByzETpYU_ref2_11s.png](references/2uqByzETpYU_ref2_11s.png) |
| **Bart_VFX** | *I recreated Vox Editing Style* (`https://www.youtube.com/watch?v=hkuX84lHDa8`) | `00:03`, `00:11` | Archival paper card, Multiply amber highlighter swipe, slow 3D zoom | [hkuX84lHDa8_ref1_3s.png](references/hkuX84lHDa8_ref1_3s.png), [hkuX84lHDa8_ref2_11s.png](references/hkuX84lHDa8_ref2_11s.png) |
| **SonduckFilm** | *The Best Trending Collage Motion Graphics* (`https://www.youtube.com/watch?v=pLYMa77h97w`) | `00:03`, `00:43` | Torn paper cutout edges, layered drop shadow, and stop-motion collage cadence | [pLYMa77h97w_ref1_3s.png](references/pLYMa77h97w_ref1_3s.png), [pLYMa77h97w_ref2_11s.png](references/pLYMa77h97w_ref2_11s.png) |

### Bake papercraft exposure holds

Gunakan `applyPaperCutoutCollageStyle(layer, {borderPx: 12})` untuk tepi robek visual dan bayangan tanpa merendahkan fps master. `bakeTactileExposure(layer, { start: 0, cadence: 12, poses: [{}, {x: 6, y: -3, rotation: -2}, {}] })` membulatkan exposure ke grid master 30/60 fps dan memberi interpolation HOLD hanya pada lapisan. Untuk fold pendek yang terkendali, siapkan CC Bend It dengan pin dan ruang gerak yang sudah diuji; teruskan properti `bendAmount` serta `bendDeg` per pose. Jangan jalankan pada animasi layer yang sudah ada. Teknik ini tidak mensimulasikan robek sungguhan atau massa kertas. Pilih mode Tactile atau beri QA opsi yang menjaga blur/cadence stilisasi.

Referensi: [SonduckFilm](https://www.youtube.com/watch?v=pLYMa77h97w&t=130s) 2:10–2:25 mengganti tekstur kertas dan 5:00–5:17 membahas noise monokrom/Posterize 12 fps. Timing HOLD di sini memakai grid master, bukan mengubah fps atau memposterize seluruh comp. Cek siluet, sambungan tepi, shadow, dan cadence di playback host sebelum ekspor.
