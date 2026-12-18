---
name: 05-3d-spatial-compositing
description: >-
  Department 05 of the AE Studio 10-Department Architecture (DNA: Bart_VFX, jayd3nfx, SonduckFilm, Bricks, STUDIO.X).
  Constructs true multi-plane 3D Z-Space (BG +900 / Mid 0 / FG -350 with perspective scale compensation),
  Bart_VFX selective per-plane graduated Box Blur & horizon masked blur (keeping 3D text/sky crisp),
  5-column documentary vertical slices (`8f@60fps` domino), STUDIO.X native 3D extruded rings/logos with 3-point
  spotlights, tilted 3D grid floor + shadow catcher, Motion Tile parallax extension, auto BG dim+blur, and
  3D CC Particle World soft bokeh (all 6 guides OFF).
---

# Department 05 — 3D Spatial Compositing (`spatial_compositing_3d.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** pada setiap adegan yang mengubah aset datar 2D menjadi panggung 3D berdimensi (diorama, dokumenter, floating SaaS cards, 3D logo reveal).
- Pakai `distributeZPlanes(layers, zNear, zFar, { compensateScale: true })` (**DNA Bart_VFX `I5_TTAhPrxI`**) untuk menyebar 3–12 elemen sepanjang sumbu Z/X secara proporsional otomatis dengan kompensasi skala `(focalZoom + z) / focalZoom`.
- Pakai `applyGraduatedDepthBlurMap()` + `addHorizonMaskedBlur()` (**DNA Bart_VFX `psfFQX9HIFk`**) ketika scene punya **teks 3D tajam & langit jauh yang TIDAK boleh ikut ngeblur** — matikan Camera DOF global dan blur hanya bidang depan/horizon secara selektif!
- Pakai `setCameraDOF()` dengan `Aperture 52–240` ketika **shallow rack-focus optik** memang jadi fokus utama (mis. `jayd3nfx` 3D typography tunnel, `Bricks` Spotlight Search di atas Notes, `STUDIO.X` 3D word cascade).
- Pakai `addAutoBackgroundDimBlur()` **SETIAP KALI** kartu Liquid Glass UI (Dept 04) masuk ke foreground di atas latar ramai.
- Pakai `createDocumentarySlicePanels()` untuk **reveal poster/foto 5 kolom bergaya dokumenter** (`Bart_VFX PbBBClzQDUE`).
- Pakai `createExtruded3DHeroObject()` untuk mengubah **shape / ring / logo / teks menjadi 3D extruded nyata (`Depth = 50`)** dengan 3-Point Spotlight (`STUDIO.X K6LuM95MtJw`).
- Pakai `extendLayerWithMotionTile()` pada latar jauh (`Z >= +900`) agar tepi gambar tidak pernah terpotong saat kamera pan/pull-out.

### KAPAN DILARANG
- **DILARANG** menyalakan `CC Particle World` tanpa mematikan seluruh 6 panduan visual (`-0051/-0052/-0053/-0055/-0060/-0061 = 0`, sudah dikunci di `add3DBokehParticles()`).
- **DILARANG** meletakkan 2 layer 3D pada Z persis sama saat kamera berorbit (sisihkan minimal `2–5px` Z agar bebas Z-fighting).
- **DILARANG** menyalakan `motionBlur` pada `DOC_SLICE_*` saat gaya 15fps dokumenter aktif (tepi irisan jadi buram).

---

## Parameter & Fungsi `.jsx` (`spatial_compositing_3d.jsx`)

| Fungsi | Parameter Kunci | DNA Sumber |
| :--- | :--- | :--- |
| `AEStudio.Spatial3D.placeInZSpace(layer, planeOrZ, opts)` | `"background"` (`+900`) \| `"midground"` (`0`) \| `"foreground"` (`-350`), `{ compensateScale: true }` | Core + `Bart_VFX` |
| `AEStudio.Spatial3D.distributeZPlanes(layers, zNear, zFar, opts)` | `layers, -350, +900, { spreadX, compensateScale: true }` | `Bart_VFX` (`I5_TTAhPrxI`) |
| `AEStudio.Spatial3D.applyGraduatedDepthBlurMap(planeSpecs)` | `[{ layer, radius: 5.0\|2.0\|1.7\|0.5\|0.0 }]` | `Bart_VFX` (`psfFQX9HIFk`) |
| `AEStudio.Spatial3D.addHorizonMaskedBlur(comp, targetBelowLyr, opts)` | `{ radius: 4.0, yTopRatio: 0.48, featherY: 200 }` | `Bart_VFX` (`I5_TTAhPrxI`, `psfFQX9HIFk`) |
| `AEStudio.Spatial3D.createDocumentarySlicePanels(comp, src, count, opts)` | `count: 5, { staggerFrames: 8, gapPx: 12 }` | `Bart_VFX` (`PbBBClzQDUE`) |
| `AEStudio.Spatial3D.create3DFloorStage(comp, opts)` | `{ tiltX: -70, spacing: 90, shadowCatcher: true }` | `jayd3nfx` (`fdGzWXM_UPY`) + `SonduckFilm` (`qe8_xGizSF0`) |
| `AEStudio.Spatial3D.createExtruded3DHeroObject(comp, opts)` | `{ diameter: 382, strokeWidth: 15, extrusionDepth: 50, accentColor }` | `STUDIO.X` (`K6LuM95MtJw`) |
| `AEStudio.Spatial3D.extendLayerWithMotionTile(layer, outW, outH)` | `220, 220` (`Mirror Edges = ON`) | `SonduckFilm` (`Br_BS5I4E9Y`) |
| `AEStudio.Spatial3D.setCameraDOF` / `addAutoBackgroundDimBlur` / `add3DBokehParticles` | Optical DOF focus pull, UI dim+blur scrim, Type-6 Faded Sphere bokeh | Unified Studio |

```javascript
AEStudio.loadDept("05");

// 1. Sebar 4 layer ke Z-Space proporsional + selective depth blur (teks 3D tetap tajam!)
AEStudio.Spatial3D.distributeZPlanes([fgTree, heroCard, midBridge, farSky], -320, 900, { compensateScale: true });
AEStudio.Spatial3D.applyGraduatedDepthBlurMap([
    { layer: fgTree, radius: 5.0 }, { layer: midBridge, radius: 1.7 }
]);
AEStudio.Spatial3D.addHorizonMaskedBlur(comp, farSky, { radius: 4.0, featherY: 200 });

// 2. Dim + blur latar otomatis saat UI card muncul di foreground (t = 1.5s - 4.8s)
AEStudio.Spatial3D.addAutoBackgroundDimBlur(comp, 1.5, 4.8, { dimOpacityPct: 48, blurRadius: 12 });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bart_VFX** | *How to actually make eye-catching 3D Scenes* (`https://www.youtube.com/watch?v=I5_TTAhPrxI`) | `00:09.2` | Multi-plane Z-fanning (`Ctrl+Alt+Drag`), horizon masked Box Blur (`4.0`), 12 floating near-FG icons | [bartvfx_I5_TTAhPrxI_t00m09s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/bartvfx_I5_TTAhPrxI_t00m09s.png) |
| **Bart_VFX** | *Master 3D Camera Under 15 Minutes* (`https://www.youtube.com/watch?v=psfFQX9HIFk`) | `00:02.0` | Selective graduated per-plane blur (`FG 5.0 / MidBG 2.0 / Road 1.7 / Bridge 0.5 / Hero 0.0`) | [bartvfx_psfFQX9HIFk_t00m02s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/bartvfx_psfFQX9HIFk_t00m02s.png) |
| **Bart_VFX** | *How to actually edit in Documentary Style* (`https://www.youtube.com/watch?v=PbBBClzQDUE`) | `00:16.5` | 3D angled documentary portrait slices + shallow DOF + 3×3 CRT mesh | [bartvfx_PbBBClzQDUE_t00m16s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/bartvfx_PbBBClzQDUE_t00m16s.png) |
| **jayd3nfx** | *3D Camera Larping* & *Typography Tunnel* (`fdGzWXM_UPY`, `dQhMNN2Ku0Q`) | `00:13.5`, `00:05.4` | Tilted `-64°` grid floor + `20–22mm f/0.3–0.4` DOF across `1960px` Z tunnel span | [jayd3nfx_fdGzWXM_UPY_t00m14s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/jayd3nfx_fdGzWXM_UPY_t00m14s.png), [jayd3nfx_dQhMNN2Ku0Q_t00m05s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/jayd3nfx_dQhMNN2Ku0Q_t00m05s.png) |
| **Bricks** | *Smooth Camera Movement* (`https://www.youtube.com/watch?v=PdHYC0gqIPA`) | `00:02.4` | Foreground 3D Spotlight Search floating over shallow-DOF blurred Notes window | [bricks_PdHYC0gqIPA_t00m02s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/bricks_PdHYC0gqIPA_t00m02s.png) |
| **STUDIO.X** | *Turn ANY Shape/Logo Into 3D* & *3D Camera Text* (`K6LuM95MtJw`, `fzyCIXpdScU`) | `00:04.0`, `00:06.0`, `00:07.0` | Native 3D `Extrusion Depth=50` + 3-Point Spotlights (`365%/220%/280%`) & `-720px` Z-cascade | [studiox_K6LuM95MtJw_t00m04s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/studiox_K6LuM95MtJw_t00m04s.png), [studiox_K6LuM95MtJw_t00m06s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/studiox_K6LuM95MtJw_t00m06s.png), [studiox_fzyCIXpdScU_t00m07s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/05-3d-spatial-compositing/references/studiox_fzyCIXpdScU_t00m07s.png) |
