---
name: 23-2d-to-3d-parallax-faux3d
description: >-
  Department 23 of the AE Studio 40-Department Architecture (Division D — Logo Animation & 2D-to-3D Motion;
  DNA: SonduckFilm, Bart_VFX). Builds scale-compensated 2.5D Photo Parallax multi-plane projections
  (`scale * (camDist + Z) / camDist` preserving exact original framing), curved 3D ribbon/carousel wraps
  via `CC Cylinder`, rotating 3D orbs/globes via `CC Sphere`, and 90° 3D studio floor planes.
---

# Department 23 — 2.5D Photo Parallax & Faux-3D Curvature (`scripts/parallax_faux3d.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** pakai `AEStudio.ParallaxFaux3D.build25DParallaxScene()` saat memecah foto/ilustrasi berlapis (*Background, Midground, Subject, Foreground*) ke ruang 3D agar kamera bisa melakukan *pan/push parallax* nyata **tanpa mengubah komposisi bingkai awal sedikit pun** (rumus kompensasi skala `(camDist + Z) / camDist`).
- Pakai `AEStudio.ParallaxFaux3D.applyCurvedCylinderWrap()` (`CC Cylinder`) untuk **pita teks 3D melingkar**, dinding melengkung ala Apple carousel, atau *kinetic ribbon* 3D tanpa plugin.
- Pakai `AEStudio.ParallaxFaux3D.applyFaux3DSphereOrb()` (`CC Sphere`) untuk bola dunia, globe jaringan, atau orb kaca 3D berputar dengan *studio specular lighting*.
- Pakai `AEStudio.ParallaxFaux3D.create3DReflectiveFloorPlane()` untuk lantai panggung 3D (`X-Rot 90°`) yang menangkap bayangan nyata dari Spotlight 3D.

### KAPAN DILARANG
- **DILARANG** memindahkan layer ke `Z = +900` tanpa kompensasi skala (gambar akan mengecil jadi perangko dan pinggiran hitam bocor ke kamera!).
- **DILARANG** memakai `CC Cylinder` / `CC Sphere` pada layer teks dengan resolusi kecil (`< 1920px`) — selalu pre-comp dengan ukuran minimal `2400×1080` agar tekstur tidak pecah saat melengkung.

---

## Parameter & Fungsi `.jsx` (`scripts/parallax_faux3d.jsx`)

| Fungsi | Parameter Kunci | Rumus / Efek Native | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.ParallaxFaux3D.build25DParallaxScene(comp, planes, opts)` | `planes: [{ layer, z }]`, `{ cameraZoomPx: 2665, autoDepthBlur: true }` | `scale *= (camDist + Z) / camDist` + Depth Gaussian Blur | `Bart_VFX` (`TWoTymvwM4Q`) |
| `AEStudio.ParallaxFaux3D.applyCurvedCylinderWrap(layer, opts)` | `{ radius: 320, renderMode: 1, tiltX: 12, startRotY: -45, endRotY: 135 }` | Native `CC Cylinder` + Specular Lighting | `SonduckFilm` (`bj28UpR_5Wc`) |
| `AEStudio.ParallaxFaux3D.applyFaux3DSphereOrb(layer, opts)` | `{ radius: 280, tiltX: -14, startRotY: 0, endRotY: 180 }` | Native `CC Sphere` + Specular/Roughness `0.25` | `SonduckFilm` (`o0-xy2pb_G8`) |
| `AEStudio.ParallaxFaux3D.create3DReflectiveFloorPlane(comp, opts)` | `{ color: "obsidianSurface", width: 4200, floorY: 842 }` | 3D Solid `X-Rot 90°` + `Accepts Shadows/Lights` | `SonduckFilm` (`2bi5YcnOGkA`) |

```javascript
AEStudio.loadDept("23");

// 1. Scale-compensated 2.5D Photo Parallax across 3 Z-planes
AEStudio.ParallaxFaux3D.build25DParallaxScene(comp, [
    { layer: bgPhoto,  z: 820 },
    { layer: heroCut,  z: 0 },
    { layer: fgDust,   z: -280 }
], { autoDepthBlur: true });

// 2. Curved 3D Apple-style Carousel Strip (CC Cylinder)
AEStudio.ParallaxFaux3D.applyCurvedCylinderWrap(wideStripPrecomp, {
    radius: 360, tiltX: 10, startRotY: -40, endRotY: 120
});
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **SonduckFilm** | *Make Apple-Style Carousel Motion Graphics* (`https://www.youtube.com/watch?v=bj28UpR_5Wc`) | `00:03`, `06:09` (`369s`) | `CC Cylinder` curved 3D carousel + DOF Aperture + Focus Distance | [bj28UpR_5Wc_ref1_3s.png](references/bj28UpR_5Wc_ref1_3s.png), [bj28UpR_5Wc_ref2_11s.png](references/bj28UpR_5Wc_ref2_11s.png) |
| **SonduckFilm** | *Create the Best 3D Motion Graphics in AE 2026* (`https://www.youtube.com/watch?v=2bi5YcnOGkA`) | `00:03`, `00:31` | Lantai studio 3D (`X-Rot 90°`) + lighting & 3D camera parallax depth | [2bi5YcnOGkA_ref1_3s.png](references/2bi5YcnOGkA_ref1_3s.png), [2bi5YcnOGkA_ref2_11s.png](references/2bi5YcnOGkA_ref2_11s.png) |
| **Bart_VFX** | *The Secret to Insane 3D Edits* (`https://www.youtube.com/watch?v=TWoTymvwM4Q`) | `00:00–00:25` | 2.5D Z-plane parallax projection & multi-layer scale compensation | *Dossier studied (`_training_dossiers/TWoTymvwM4Q.json`)* |

### Setup berbake untuk shot paralaks

`AEStudio.ParallaxFaux3D.bakeMultiplaneCamera(comp, [{layer: bg, z: 500}, {layer: subject, z: -200}], { start: 0, end: 4, zoomPx: 1800, cameraDelta: [30, -12, 90] })` membuat kamera lurus lalu memberi setiap bidang kompensasi `(zoomPx + z) / zoomPx` **sekali pada pose awal**; Z positif berarti lebih jauh dari kamera. Gunakan gambar 2D statis yang terpisah dari kamera: background yang sudah diisi hingga ke balik siluet, subject alpha, dan foreground opsional. Jangan jalankan pada comp dengan kamera, sumber collapse-transform, atau plate ber-parent/beranimasi. Kembalikan lapisan sumber dari salinan jika hasil tidak cocok.

Referensi teknik: [Bart VFX](https://www.youtube.com/watch?v=ACz18GHdbjI&t=226s) 3:46–4:05 memisahkan Z sambil menata ulang skala; 5:28–5:45 membahas easing. Fungsi ini tidak menyalin rig atau angka video. Cek A/B frame awal, lalu tepi matte dan lubang latar sepanjang gerak; rumus kamera tidak membangun clean plate atau menjamin lapisan awal bebas celah.
