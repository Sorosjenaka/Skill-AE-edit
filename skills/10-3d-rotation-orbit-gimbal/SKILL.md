---
name: 10-3d-rotation-orbit-gimbal
description: >-
  Department 10 of the AE Studio 40-Department Architecture (Division B — Camera, 3D Orbit & Transitions;
  DNA: Bart_VFX, jayd3nfx, STUDIO.X). Eliminates 3D Euler gimbal-lock using nested Yaw->Pitch->Roll Orbit Pivot Nulls,
  builds 180°/360° 3D card/panel flips with camera-facing backface culling, designer Isometric Hero Tilts with organic
  sine float, and zero-plugin cylindrical 3D UI Carousels.
---

# Department 10 — 3D Rotation, Orbit & Gimbal Rig (`scripts/rotation_orbit_gimbal.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** pakai `AEStudio.Orbit3D.createGimbalFreeOrbitRig()` setiap kali objek hero (UI card, logo 3D, device mockup, atau diorama) harus berputar pada **>= 2 sumbu sekaligus** (Yaw + Pitch + Roll) agar tidak terjadi *Euler Gimbal Lock* atau putaran melintir tak terduga.
- Pakai `AEStudio.Orbit3D.applyHero3DFlip()` untuk **transisi balik kartu 180° (Before -> After / Mitos -> Fakta / Depan -> Belakang)** atau putaran hero **360°** lengkap dengan *backface culling* otomatis (`toCompVec([0,0,1])[2] > 0`) dan Z-lift anti-clipping.
- Pakai `AEStudio.Orbit3D.applyIsometricHeroTilt()` untuk **sudut hero 3D isometrik elegan** (`X:+18°, Y:-24°, Z:+6°`) ala presentasi Apple/SaaS lengkap dengan ayunan sinus organik anti dead-frame.
- Pakai `AEStudio.Orbit3D.build3DCarouselRing()` saat menampilkan **3–8 kartu UI / produk / karakter dalam cincin 3D melingkar** tanpa plugin eksternal (opsional `faceCamera: true` agar kartu selalu mudah dibaca).

### KAPAN DILARANG
- **DILARANG** menganimasikan `Orientation` bersamaan dengan `X/Y/Z Rotation` di layer yang sama saat putaran `> 90°` (pemicu *gimbal flip* patah). Selalu pisahkan ke `Yaw -> Pitch -> Roll` lewat `createGimbalFreeOrbitRig()`.
- **DILARANG** membalik kartu 180° tanpa *Z-lift* atau tanpa *backface culling* jika ada layer latar/belakang — akan menyebabkan *Z-fighting* dan teks terbalik cermin.
- **DILARANG** memutar teks kecil (`< 28px`) hingga sudut miring ekstrem (`|Y| > 42°`) — keterbacaan akan hancur di layar mobile.

---

## Parameter & Fungsi `.jsx` (`scripts/rotation_orbit_gimbal.jsx`)

| Fungsi | Parameter Kunci | Kurva Speed Graph | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.Orbit3D.createGimbalFreeOrbitRig(comp, opts)` | `{ name, x, y, z, inPoint, outPoint, targetLayer }` -> `.animateOrbit(t0, t1, { yaw, pitch, roll, pushZ }, ease)` | `studio` (`85/85`) / `bart_left_peak` (`88/32`) | `Bart_VFX` (`sebd9Y_g3g4`) |
| `AEStudio.Orbit3D.applyHero3DFlip(comp, frontLayer, opts)` | `{ axis: "Y"\|"X"\|"Z", degrees: 180\|360, backLayer?, liftZ: -140, duration: 0.72, ease: "bart_mid_whip" }` | `bart_mid_whip` (`82/76`) | `jayd3nfx` (`mR06jj5yH8s`) |
| `AEStudio.Orbit3D.applyIsometricHeroTilt(layer, opts)` | `{ tiltX: 18, tiltY: -24, tiltZ: 6, fromFlat: true, organicFloat: true, floatAmp: 1.4 }` | `bart_left_peak` (`88/32`) | `Bart_VFX` (`sebd9Y_g3g4`) |
| `AEStudio.Orbit3D.build3DCarouselRing(comp, itemLayers, opts)` | `{ radius: 760, faceCamera: true, stepTimes: [0, 1.2, 2.4], spinDegrees, tiltX: -8 }` | `studio` (`85/85`) / `gentle` (`74/74`) | `STUDIO.X` (`4A91LROnEVQ`) |

```javascript
AEStudio.loadDept("10");

// 1. Gimbal-free multi-axis 3D hero orbit
var orbit = AEStudio.Orbit3D.createGimbalFreeOrbitRig(comp, { name: "HERO_DECK", targetLayer: cardLayer });
orbit.animateOrbit(0.4, 1.8, { yaw: -22, pitch: 14, pushZ: -180 }, "bart_left_peak");

// 2. Clean 180-deg flip with automatic backface swap (Front -> Back)
AEStudio.Orbit3D.applyHero3DFlip(comp, cardFront, {
    axis: "Y", degrees: 180, backLayer: cardBack, startTime: 2.0, duration: 0.72, liftZ: -160
});

// 3. Zero-plugin 3D UI Carousel (5 cards)
AEStudio.Orbit3D.build3DCarouselRing(comp, [c1, c2, c3, c4, c5], {
    radius: 780, faceCamera: true, stepTimes: [0.2, 1.4, 2.6, 3.8, 5.0]
});
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bart_VFX** | *Master 3D Editing Under 20 Minutes* (`https://www.youtube.com/watch?v=sebd9Y_g3g4`) | `00:03`, `00:11` | Hierarki Null 3D terpisah per sumbu, sudut hero isometrik, Z-separation bebas gimbal-lock | [sebd9Y_g3g4_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/10-3d-rotation-orbit-gimbal/references/sebd9Y_g3g4_ref1_3s.png), [sebd9Y_g3g4_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/10-3d-rotation-orbit-gimbal/references/sebd9Y_g3g4_ref2_11s.png) |
| **jayd3nfx** | *3D Split Flip Transition Tutorial* (`https://www.youtube.com/watch?v=mR06jj5yH8s`) | `00:03`, `02:02` (`122s`) | 3D split flip keyframing (180° X/Y flip), midpoint Z-clearance, speed graph whip + kamera 3D | [mR06jj5yH8s_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/10-3d-rotation-orbit-gimbal/references/mR06jj5yH8s_ref1_3s.png), [mR06jj5yH8s_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/10-3d-rotation-orbit-gimbal/references/mR06jj5yH8s_ref2_11s.png) |
| **STUDIO.X** | *3D Carousel UI Animation (No Plugins)* (`https://www.youtube.com/watch?v=4A91LROnEVQ`) | `00:03`, `00:11` | Cincin karousel 3D berbasis radial sin/cos di sekitar Null pusat + counter-rotation `faceCamera` | [4A91LROnEVQ_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/10-3d-rotation-orbit-gimbal/references/4A91LROnEVQ_ref1_3s.png), [4A91LROnEVQ_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/10-3d-rotation-orbit-gimbal/references/4A91LROnEVQ_ref2_11s.png) |
