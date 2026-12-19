# AE STUDIO 40-DEPARTMENT MASTER ROUTER (`MASTER_ROUTER_40.md`)

> **Upgrade v5.0:** Gunakan **[MASTER_ROUTER.md](MASTER_ROUTER.md)** untuk **2-Stage Hierarchical Routing (8 Cluster → 85 Folder `00–84`)** dan **3 Mode Estetika Resmi** (`MODE_SLEEK_SAAS_GLASS`, `MODE_TACTILE_VECTOR_CRAFT`, `MODE_ANALOG_GRUNGE_FILM`). File ini dipertahankan utuh sebagai arsip kompatibilitas.

**Engine Version:** `4.0.0-40dept+40sop` | **Trained DNA:** `jayd3nfx`, `Bart_VFX`, `SonduckFilm`, `Bricks (@bricksdept)`, `STUDIO.X` (**91 verified tutorials** across 327-video catalog) | **Target Host:** Adobe After Effects 2026 (`16-bit`, **`30 fps` LOCKED**, GPU CUDA Safe — ZERO `ADBE Fractal Noise`)

---

## 1. Alur Keputusan Wajib (Zero-Improvisation Pipeline)

```text
[Reference Video / Brief]
        │
        ▼
[Dept 39] autopsy_style_fingerprint.py  ──►  style_fingerprint.json (CPM, Aggr, Polarity, Accent, Genre)
        │
        ▼
[Dept 00] MASTER_ROUTER_40.md (Decision Matrix di bawah) ──► Daftar Modul Folder 01..38
        │
        ▼
[Dept 00] ae_studio_sdk.jsx (v4.0) ──► AEStudio.loadDepartments([...]) + Build Comp di AE 2026
        │
        ▼
[Dept 00] auto_polish_qa.jsx (v4.0) ──► 16-bit, 30fps (re-lock setelah QA!), Auto-Bezier, Safe-Margin (16:9 & 9:16), Grain Layer #1
        │
        ▼
[Visual Anti-Slop QA Loop >= 2x] ──► Render Preview MP4 + Contact Sheet -> Tonton via read_file -> ACC!
```

---

## 2. Tabel Keputusan Master (`IF Kondisi Scene -> THEN Panggil Modul`)

| # | IF Kondisi Scene / Kebutuhan Visual | THEN Panggil Modul Folder (`AEStudio.*`) | Catatan & Larangan Keras |
| :--- | :--- | :--- | :--- |
| 1 | **Memulai proyek dari video referensi apa pun** | `39` (`AutopsyCloner`) + `01` (`Director`) + `00` (`SDK`) | Haram lompat ke kode mentah sebelum `style_fingerprint.json` & `adaptation_plan.json`! |
| 2 | **Format video vertikal `1080×1920` (TikTok / Reels / Shorts)** | `30` (`Vertical9x16`) + `38` (`ViralHooks`) + `33` (`DynamicCaptions`) | Haram taruh teks/UI di **22% bawah (`Y>1497`)** atau **14% kanan (`X>928`)**! |
| 3 | **3 detik pertama butuh scroll-stopper kuat** | `38` (`ViralHooks.buildPatternInterruptColdHook`) + `28` (`addDampedSineImpactShake`) + `29` (`placeStackedImpactSFX`) | Haram layar kosong/fade-in gelap di Frame `0`! |
| 4 | **Adegan 3D standar (anti dead-frame)** | `02` (`Camera.create3TierRig`) + `05` (`Spatial3D`) + `07` (`Backgrounds`) | `Null_Continuous_Drift` WAJIB aktif di setiap comp 3D! |
| 5 | **Objek hero berputar multi-sumbu (`> 2` axis) atau flip 180°/360°** | `10` (`Orbit3D.createGimbalFreeOrbitRig` / `applyHero3DFlip` / `build3DCarouselRing`) | Haram animasi `Orientation` bersamaan `Rotation` (cegah gimbal lock!). |
| 6 | **Kamera terbang menembus huruf / logo / portal UI atau Dolly-Zoom** | `11` (`CameraPortals.executeZPortalFlyThrough` / `applyDollyZoomVertigo` / `animate3DDOFRackFocus`) | Wajib auto-fade portal sebelum near-clip plane! |
| 7 | **Transisi cepat hype / musik (Whip-Pan, Zoom Punch, Spin Cut)** | `12` (`TransitionsWhip`) + `28` (`addOpticsZoomEdgeWarp`) + `09` + `29` | WAJIB `ADBE Tile 260/260 Mirror Edges = true` di slot efek #1! |
| 8 | **Transisi bersih Apple / SaaS / Editorial (tanpa blur brutal)** | `13` (`TransitionsMatte.addShapeExpandPortalWipe` / `addLumaGradientWipe` / `createGeometryMatchCutBridge`) | Selalu sembunyikan layer matte (`enabled = false`) via `setTrackMatte()`. |
| 9 | **Klip aksi / Veo 3.1 / B-roll butuh speed-ramp beat-locked / trails** | `14` (`VelocityRamp.applyVelocitySpeedRamp` / `applyReverseBounceLoop` / `applyEchoMotionTrail`) | Haram wipe semua keyframe Time Remap (insert key baru dulu!). |
| 10 | **Headline modern elegan (Sans Bold + Editorial Serif Italic)** | `15` (`FontStyling.createEditorialPairedHeadline` / `applyMetallicGradientFill`) + `03` (`Typography`) | Gunakan HANYA font lokal terverifikasi (`Poppins`/`LTSuperior` + `BodoniMT-Italic`/`Georgia-Italic`). Max 2 keluarga font! |
| 11 | **Judul hero 3D bervolume nyata dengan kilau spotlight** | `16` (`Text3D.createExtruded3DTitle`) + `26` (`LightingVFX`) | WAJIB Pre-Comp Isolation (`ADBE Advanced 3d`) -> Master Comp tetap `Classic 3D`! |
| 12 | **Teks meleleh cair berubah kata / tracking pull-in / elastic slam** | `17` (`TextLiquid.createLiquidGooeyTextMorph` / `createWideTrackingPullIn` / `createKineticElasticStretch`) | Gunakan font `Bold/Black` untuk Choker morph agar huruf tidak putus. |
| 13 | **Lower-third bersih, highlighter swipe, atau HUD leader-line callout** | `18` (`TextMatteCallout`) + `34` (`Expressions`) | Haram kotak garis putus-putus Figma! |
| 14 | **Animasi logo vektor garis menyala -> fill -> kilau diagonal** | `19` (`LogoStroke.buildVectorLogoStrokeReveal` / `buildRibbonTrailStroke`) | Haram gambar ulang logo brand resmi secara kira-kira; pakai geometri/aset resmi! |
| 15 | **Ubah logo 2D (vektor atau PNG raster) jadi 3D bervolume** | `20` (`Logo3D.extrudeVectorLogoAdvanced3D` atau `extrudeRasterLogoZStack25D`) | PNG raster WAJIB pakai Metode B (`16–20` slice 2.5D Z-Stack)! |
| 16 | **Morph ikon ke logo, kontur energi saber native, & Apple outro** | `21` (`LogoEnergy`) + `26` (`applyVolumetricGodRays`) | Haram panggil plugin `Saber` berbayar; pakai `applyNativeSaberContourTrace()`! |
| 17 | **Ubah UI 2D datar jadi Floating 3D Deck dengan sub-elemen Z-pop** | `22` (`UIPerspective3D.create3DFloatingPerspectiveDeck` / `apply3DPopUpHinge`) + `04` (`GlassUI`) | Sub-elemen wajib detached `Z: -52..-90` dengan cast shadow! |
| 18 | **Foto berlapis 2.5D parallax atau pita/globe lengkung Faux-3D** | `23` (`ParallaxFaux3D.build25DParallaxScene` / `applyCurvedCylinderWrap` / `applyFaux3DSphereOrb`) | Wajib kompensasi skala `(camDist + Z) / camDist`! |
| 19 | **SaaS Bento Grid, Glass Toggle Switch, Live Search, & Cursor Click** | `04` (`GlassUI`) + `24` (`UIInteractions`) + `34` (`Expressions`) | ZERO emoji (`🔍`/`👆`); wajib ikon & kursor 100% vektor + stagger 3–5f! |
| 20 | **Mockup Browser Dark-Mode 3D atau iPhone Titanium Bezel + Scroll** | `31` (`DeviceMockups.create3DDarkBrowserMockup` / `create3DiPhoneBezelMockup`) | 3 titik macOS wajib vector circles; wajib inner Alpha Screen Matte! |
| 21 | **Diagram alur AI Agent / Web3 / SaaS dengan pulsa energi berjalan** | `35` (`NodeCircuits.buildAINodeCircuitHub` / `createGlowingCircuitLink`) + `07` (`Backgrounds`) | Maksimal 6 node satelit per layar agar negative space `>= 35%`. |
| 22 | **Talking-Head / Podcast PiP, Split-Screen, & Subject Rim Backlight** | `32` (`TalkingHead`) + `33` (`DynamicCaptions`, jika Reels/Shorts) | Split-screen wajib gutter `8–12px`; video dokumenter 16:9 utama ZERO burned-in dialog subtitle! |
| 23 | **Angka metrik counter, grafik spline menyala, & progress bar** | `06` (`DataCharts`) + `34` (`injectSmoothFormattedCounter`) + `29` (`syncMicroTickCounterSFX`) | Matikan Motion Blur pada layer teks counter agar digit tetap tajam! |
| 24 | **Dokumenter Vox/Fern: Peta GPS 3D, Artikel Koran Stabilo, Kolase** | `25` (`DocCollageMap`) + `05` (`Spatial3D`) + `01` (`Director`) | Highlighter wajib `BlendingMode.MULTIPLY`; kertas arsip `#ECEAE2` (bukan `#FFFFFF`). |
| 25 | **Latar gelap hidup, cahaya volumetrik, partikel 3D, & pita aurora cair** | `07` (`Backgrounds`) + `26` (`LightingVFX`) + `27` (`Particles3D`) + `37` (`LiquidWaves`) | **ZERO `ADBE Fractal Noise`!** `CC Particle World` wajib pre-roll `-3.5s` & matikan grid debug! |
| 26 | **Cyberpunk / Glitch / CRT Scanlines / Mosaic Pixel-Scan / Sci-Fi HUD** | `36` (`CyberGlitch`) + `28` (`OpticsDistort`) | Displacement Map wajib dibangun dari Pre-Comp bar vektor (GPU CUDA safe!). |
| 27 | **Finishing anti-AI-slop & Audio-SFX Sinkron** | `08` (`Finishing`) + `09` (`AudioSFX`) + `29` (`AudioStack`) + `00` (`QA.run`) | Master Layer #1 = 16-bit Multi-Glow + 3% Mono Grain + Vignette; Audio `I = -14 LUFS`, `TP <= -1.2 dBFS`. |

---

## 3. Peta Lengkap 40 Departemen (`00` s/d `39` — 7 Divisi)

| Divisi | Folder ID | Nama Folder Eksak | Namespace `AEStudio.*` |
| :--- | :--- | :--- | :--- |
| **A — Core & Director** | `00` | `00-core-sdk-and-linter` | `AEStudio` + `AEStudio.QA` |
| **A — Core & Director** | `01` | `01-director-pacing-story` | `AEStudio.Director` |
| **B — Camera & Transitions** | `02` | `02-camera-rig-transitions` *(alias: `02-camera-rig-larping-flow`)* | `AEStudio.Camera` |
| **B — Camera & Transitions** | `10` | `10-3d-rotation-orbit-gimbal` | `AEStudio.Orbit3D` |
| **B — Camera & Transitions** | `11` | `11-camera-flythrough-portals` | `AEStudio.CameraPortals` |
| **B — Camera & Transitions** | `12` | `12-transitions-whip-zoom-spin` | `AEStudio.TransitionsWhip` |
| **B — Camera & Transitions** | `13` | `13-transitions-morph-mask-luma` | `AEStudio.TransitionsMatte` |
| **B — Camera & Transitions** | `14` | `14-velocity-speedramp-timeremap` | `AEStudio.VelocityRamp` |
| **C — Typography & Captions** | `03` | `03-typography-kinetic-text` *(alias: `03-typography-kinetic-animator`)* | `AEStudio.Typography` |
| **C — Typography & Captions** | `15` | `15-font-styling-editorial-pairing` | `AEStudio.FontStyling` |
| **C — Typography & Captions** | `16` | `16-3d-extruded-text-titles` | `AEStudio.Text3D` |
| **C — Typography & Captions** | `17` | `17-text-liquid-blur-stretch` | `AEStudio.TextLiquid` |
| **C — Typography & Captions** | `18` | `18-text-mask-matte-callout` | `AEStudio.TextMatteCallout` |
| **C — Typography & Captions** | `33` | `33-dynamic-spoken-captions` | `AEStudio.DynamicCaptions` |
| **D — Logo & 2D-to-3D** | `19` | `19-logo-stroke-draw-reveal` | `AEStudio.LogoStroke` |
| **D — Logo & 2D-to-3D** | `20` | `20-logo-2d-to-3d-extrusion` | `AEStudio.Logo3D` |
| **D — Logo & 2D-to-3D** | `21` | `21-logo-morph-glow-energy` | `AEStudio.LogoEnergy` |
| **D — Logo & 2D-to-3D** | `22` | `22-2d-to-3d-ui-perspective` | `AEStudio.UIPerspective3D` |
| **D — Logo & 2D-to-3D** | `23` | `23-2d-to-3d-parallax-faux3d` | `AEStudio.ParallaxFaux3D` |
| **E — UI, Devices, Nodes & Data** | `04` | `04-liquid-glass-ui-cards` | `AEStudio.GlassUI` |
| **E — UI, Devices, Nodes & Data** | `05` | `05-3d-spatial-compositing` | `AEStudio.Spatial3D` |
| **E — UI, Devices, Nodes & Data** | `06` | `06-data-charts-infographics` | `AEStudio.DataCharts` |
| **E — UI, Devices, Nodes & Data** | `24` | `24-ui-hud-bento-interactions` | `AEStudio.UIInteractions` |
| **E — UI, Devices, Nodes & Data** | `25` | `25-documentary-collage-map-vfx` | `AEStudio.DocCollageMap` |
| **E — UI, Devices, Nodes & Data** | `31` | `31-3d-device-browser-mockups` | `AEStudio.DeviceMockups` |
| **E — UI, Devices, Nodes & Data** | `32` | `32-talking-head-framing-splitscreen` | `AEStudio.TalkingHead` |
| **E — UI, Devices, Nodes & Data** | `35` | `35-glowing-node-circuit-flows` | `AEStudio.NodeCircuits` |
| **F — VFX, Expressions & Audio** | `07` | `07-backgrounds-textures-lighting` *(alias: `07-backgrounds-grids-surfaces`)* | `AEStudio.Backgrounds` |
| **F — VFX, Expressions & Audio** | `08` | `08-color-grade-finishing-vfx` *(alias: `08-color-grade-finishing-stack`)* | `AEStudio.Finishing` |
| **F — VFX, Expressions & Audio** | `09` | `09-audio-sync-sfx-design` *(alias: `09-audio-sync-sfx-mastery`)* | `AEStudio.AudioSFX` |
| **F — VFX, Expressions & Audio** | `26` | `26-vfx-lighting-godrays-flares` | `AEStudio.LightingVFX` |
| **F — VFX, Expressions & Audio** | `27` | `27-vfx-particles-atmosphere` | `AEStudio.Particles3D` |
| **F — VFX, Expressions & Audio** | `28` | `28-vfx-optics-chromatic-distortion` | `AEStudio.OpticsDistort` |
| **F — VFX, Expressions & Audio** | `29` | `29-sfx-layering-acoustic-transitions` | `AEStudio.AudioStack` |
| **F — VFX, Expressions & Audio** | `34` | `34-ae-expressions-physics-engine` | `AEStudio.Expressions` |
| **F — VFX, Expressions & Audio** | `36` | `36-cyber-glitch-hud-displacement` | `AEStudio.CyberGlitch` |
| **F — VFX, Expressions & Audio** | `37` | `37-liquid-wave-turbulent-morphs` | `AEStudio.LiquidWaves` |
| **G — Multi-Format, Hooks & Autopsy** | `30` | `30-vertical-shorts-reels-9x16` | `AEStudio.Vertical9x16` |
| **G — Multi-Format, Hooks & Autopsy** | `38` | `38-viral-hooks-cta-endscreens` | `AEStudio.ViralHooks` |
| **G — Multi-Format, Hooks & Autopsy** | `39` | `39-style-autopsy-cloner-engine` | `AEStudio.AutopsyCloner` |

---

## 4. Routing Tambahan: SOP, QA, Live-Action VFX & Sinematik (`40` s/d `79`)

> **Penting:** Skill `40–79` di `skills/` adalah **panduan SOP, checklist, dan QA murni Markdown** — **bukan** modul `.jsx` untuk `AEStudio.loadDepartments()`. Gunakan `40–79` untuk mengambil keputusan arah, diagnosa masalah, dan validasi hasil **sebelum/sesudah** mengeksekusi modul SDK `00–39`. Manifest batas tugas lengkap: [docs/ae-studio/audit-40-79.md](../../docs/ae-studio/audit-40-79.md).

| IF Kondisi / Masalah Produksi | THEN Buka Panduan Skill (`skills/`) | Batas vs SDK `00–39` |
| :--- | :--- | :--- |
| **Konsep gerak logo resmi, relay eyeline cut, bukti cutout/grain, atau varian Essential Properties** | `40` (`logo-motion-signature`), `41` (`reference-eyeline-relay`), `42` (`matte-and-finish-proof`), `43` (`lockup-variants`) | `19–21` eksekusi animasi logo; `39` hitung CPM/fingerprint otomatis; `40–43` jaga konsep, bukti, & isolasi varian. |
| **Ritme judul per beat, pilihan/lisensi font, & uji keterbacaan di layar kecil** | `44` (`word-beat-title-performance`), `45` (`font-pairing-source-and-license`), `46` (`small-screen-title-optical-qa`) | `03/15/17` eksekusi teks/fill; `30/33` layout `9:16` & caption; `44–46` audit tipografi & keterbacaan encode. |
| **Audit maskot, budget piksel crop/zoom, alpha impor, relink PSD/AI, profil warna, linear-light A/B, proof SDR, & Collect Files** | `47`–`54` (`mascot-source-identity-lock` s/d `collect-files-portable-handoff`) | `00` lint umum; `08` look/finishing; `47–54` menjaga integritas sumber, warna teknis, & paket portabel. |
| **Tracking 2D, stabilisasi, Mocha planar corner pin, roto occluder, chroma key, clean plate, rolling shutter, & 3D camera solve** | `55`–`62` (`point-track-attachment` s/d `live-footage-camera-solve`) | `02/05/23` rig & 3D sintetis; `55–62` mengekstrak gerak/matte dari **live-action footage**. |
| **Tutup revisi klien, QA caption `.srt`, conform handle/timecode, proxy workflow, recovery image-sequence, isolasi GPU/encoder, & QA stem audio** | `63`–`69` (`client-revision-closure` s/d `audio-stem-delivery-qa`) | `01/09/29/33` kreasi beat, SFX, & burned-in caption; `63–69` validasi delivery & pipeline. |
| **Komposit layar perangkat nyata, spill lampu praktis, day-for-night, hidden cut occluder, refleksi jendela, lens match, kontak prop, kontinuitas warna, halation, & J/L-cut** | `70`–`79` (`live-screen-occlusion` s/d `dialogue-bridge-j-l-cut`) | `31` mockup sintetis (`70` live plate); `12/13` wipe grafis (`73` occluder nyata); `08/26/28` look/glow/warp (`71/72/74–78` realism plate); `09/29` SFX hit (`79` batas klip dialog). |
