---
name: 22-2d-to-3d-ui-perspective
description: >-
  Department 22 of the AE Studio 40-Department Architecture (Division D — Logo Animation & 2D-to-3D Motion;
  DNA: Bart_VFX, STUDIO.X, SonduckFilm). Transforms flat 2D UI screens, cards, and images into 3D Floating
  Perspective Decks with detached forward Z-pop sub-elements (`Z: -52` to `-90`), depth-scaled cast shadows,
  studio reflection light sweeps, and 90° bottom-hinged 3D Pop-Up book entrances.
---

# Department 22 — 2D-to-3D Floating UI Perspective (`scripts/ui_2d_to_3d_perspective.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** saat menerima screenshot UI 2D datar, dashboard SaaS, atau kartu fitur yang harus terlihat **mahal, berdimensi, dan melayang di ruang 3D** — pakai `create3DFloatingPerspectiveDeck()` untuk memisahkan sub-elemen penting (badge metrik, tombol CTA, notif, tooltip) maju ke `Z: -52..-90` di depan kartu induk lengkap dengan *depth-scaled drop shadow*!
- Pakai `AEStudio.UIPerspective3D.apply3DPopUpHinge()` untuk animasi *3D Pop-Up Book* (elemen rebah `90°` di lantai lalu berdiri tegak dengan pegas inersia Bricks/STUDIO.X).

### KAPAN DILARANG
- **DILARANG** membiarkan sub-elemen di `Z = 0` koplanar dengan kartu induk 3D (akan memicu Z-fighting & tetap terlihat datar seperti tempelan stiker!).
- **DILARANG** memberi `tiltY > 35°` pada dashboard yang penuh teks kecil — jaga di kisaran elegan `tiltX: 12–18°, tiltY: -18..-24°`.

---

## Parameter & Fungsi `.jsx` (`scripts/ui_2d_to_3d_perspective.jsx`)

| Fungsi | Parameter Kunci | Mekanisme 3D | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.UIPerspective3D.create3DFloatingPerspectiveDeck(comp, baseCardLayer, childElements, opts)` | `childElements: [{ layer, popZ: -55 }]`, `{ tiltX: 14, tiltY: -20, tiltZ: 4, organicHover: true }` | Shared 3D Pivot + Detached `-Z` Pop + Animated Drop Shadow + `CC Light Sweep` | `Bart_VFX` (`jczP2euorYc`) + `SonduckFilm` (`o0-xy2pb_G8`) |
| `AEStudio.UIPerspective3D.apply3DPopUpHinge(layer, tStart, opts)` | `{ duration: 0.68, finalTiltX: 0, withBounce: true }` | Bottom-edge `sourceRectAtTime` anchor + `X-Rot 90° -> 0°` + Inertial Bounce | `STUDIO.X` (`g7C3XTSHI8c`) |

```javascript
AEStudio.loadDept("22");

// Convert flat 2D dashboard + 2 floating metric badges into 3D Perspective Deck
var deck = AEStudio.UIPerspective3D.create3DFloatingPerspectiveDeck(comp, dashboardLayer, [
    { layer: revenueBadge, popZ: -56 },
    { layer: statusPill,   popZ: -84 }
], { tiltX: 14, tiltY: -22, tiltZ: 4, startTime: 0.4 });

// 3D Pop-Up Book hinge stand for product card
AEStudio.UIPerspective3D.apply3DPopUpHinge(productLayer, 1.2, { duration: 0.65, withBounce: true });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bart_VFX** | *Creating UI Animation that feels 3D* (`https://www.youtube.com/watch?v=jczP2euorYc`) | `00:03`, `00:11` | Detached Z-pop UI elements, Camera DOF + Aperture + wiggle halus untuk ilusi 3D nyata | [jczP2euorYc_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/22-2d-to-3d-ui-perspective/references/jczP2euorYc_ref1_3s.png), [jczP2euorYc_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/22-2d-to-3d-ui-perspective/references/jczP2euorYc_ref2_11s.png) |
| **STUDIO.X** | *This Is NOT Blender… Easy 3D Pop Up Animation* (`https://www.youtube.com/watch?v=g7C3XTSHI8c`) | `00:03`, `05:44` (`344s`) | 90° bottom-hinged 3D pop-up diorama + ground shadow layering tanpa Blender | [g7C3XTSHI8c_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/22-2d-to-3d-ui-perspective/references/g7C3XTSHI8c_ref1_3s.png), [g7C3XTSHI8c_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/22-2d-to-3d-ui-perspective/references/g7C3XTSHI8c_ref2_11s.png) |
| **SonduckFilm** | *Make Any Motion Graphic Hyper-3D* (`https://www.youtube.com/watch?v=o0-xy2pb_G8`) | `00:03`, `00:19` | Studio light reflection sweep + Camera Lens Blur + DOF pada permukaan UI 3D | [o0-xy2pb_G8_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/22-2d-to-3d-ui-perspective/references/o0-xy2pb_G8_ref1_3s.png), [o0-xy2pb_G8_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/22-2d-to-3d-ui-perspective/references/o0-xy2pb_G8_ref2_11s.png) |
