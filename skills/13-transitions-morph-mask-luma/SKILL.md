---
name: 13-transitions-morph-mask-luma
description: >-
  Department 13 of the AE Studio 40-Department Architecture (Division B — Camera, 3D Orbit & Transitions;
  DNA: STUDIO.X, Bart_VFX, jayd3nfx). Builds clean Apple/SaaS transitions without chaotic motion blur:
  expanding rounded-rect/circle Alpha Portal Wipes, soft-feathered Luma Gradient Wipes, center-out Alpha
  Curtain Splits, and parametric Geometry Match-Cut Morph Bridges with optional Bricks Inertial Bounce.
---

# Department 13 — Shape Morph, Luma Matte & Curtain Wipes (`scripts/transitions_morph_mask_luma.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk video **Apple / SaaS / Editorial / Dokumenter bersih** di mana transisi whip-pan terlalu agresif — pakai `addShapeExpandPortalWipe()` untuk melebarkan kartu/lingkaran menjadi scene penuh via `setTrackMatte(ALPHA)`.
- Pakai `addLumaGradientWipe()` untuk sapuan *feathered luminance* lembut (`featherPx: 140`) yang organik.
- Pakai `addAlphaCurtainSplit()` untuk belahan tirai bersih dari tengah keluar (vertikal atau horizontal).
- Pakai `createGeometryMatchCutBridge()` untuk menghubungkan posisi & ukuran kotak UI Scene A langsung berubah (*morph*) ke kotak UI Scene B (bisa ditambah *Bricks Inertial Bounce*).

### KAPAN DILARANG
- **DILARANG** memakai `TrackMatteType` lama tanpa menyembunyikan layer matte (`matteLayer.enabled = false`) — fungsi di modul ini sudah memakai AE 2026 `setTrackMatte()` + auto-hide.
- **DILARANG** memakai `featherPx = 0` pada `addLumaGradientWipe()` — untuk potongan tajam, pakai `addAlphaCurtainSplit()` atau `addShapeExpandPortalWipe()`.

---

## Parameter & Fungsi `.jsx` (`scripts/transitions_morph_mask_luma.jsx`)

| Fungsi | Parameter Kunci | Matte / Kurva | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.TransitionsMatte.addShapeExpandPortalWipe(comp, inLyr, tStart, opts)` | `{ shape: "roundedRect"\|"circle", duration: 0.68, startW: 380, startH: 240, startRoundness: 48 }` | `TrackMatteType.ALPHA` + `bart_left_peak` | `jayd3nfx` (`0iNg_ukWqmo`) |
| `AEStudio.TransitionsMatte.addLumaGradientWipe(comp, inLyr, tStart, opts)` | `{ duration: 0.72, angleDeg: 90, featherPx: 140 }` | `TrackMatteType.LUMA` + `ADBE Linear Wipe` | `STUDIO.X` (`NmH5zDFti7Q`) |
| `AEStudio.TransitionsMatte.addAlphaCurtainSplit(comp, inLyr, tStart, opts)` | `{ orientation: "horizontal"\|"vertical", duration: 0.62 }` | `TrackMatteType.ALPHA` center-out | `STUDIO.X` (`NmH5zDFti7Q`) |
| `AEStudio.TransitionsMatte.createGeometryMatchCutBridge(comp, fromBox, toBox, tStart, opts)` | `fromBox/toBox: { x, y, w, h, r, color }`, `{ duration: 0.64, withBounce: true }` | Parametric `Rect Size/Roundness/Fill` + Bounce | `Bart_VFX` (`V3kmfAcidbg`) |

```javascript
AEStudio.loadDept("13");

AEStudio.TransitionsMatte.addShapeExpandPortalWipe(comp, scene2Precomp, 2.5, { shape: "roundedRect", duration: 0.68 });
AEStudio.TransitionsMatte.addLumaGradientWipe(comp, scene3Precomp, 5.2, { angleDeg: 90, featherPx: 160 });
AEStudio.TransitionsMatte.createGeometryMatchCutBridge(comp,
    { x: 520, y: 540, w: 320, h: 96, r: 48, color: "obsidianCardFill" },
    { x: 960, y: 540, w: 960, h: 540, r: 28, color: "cobalt" },
    7.6, { withBounce: true }
);
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **STUDIO.X** | *This Masking Transition Looks INSANE!* (`https://www.youtube.com/watch?v=NmH5zDFti7Q`) | `00:03`, `00:42` | Overlapping cutout/matte mask transition + Directional Blur sweep | [NmH5zDFti7Q_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/13-transitions-morph-mask-luma/references/NmH5zDFti7Q_ref1_3s.png), [NmH5zDFti7Q_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/13-transitions-morph-mask-luma/references/NmH5zDFti7Q_ref2_11s.png) |
| **Bart_VFX** | *How to actually Morph Shapes for UI Animations* (`https://www.youtube.com/watch?v=V3kmfAcidbg`) | `00:03`, `00:11` | Parametric shape morph + damped inertial bounce pada transisi UI | [V3kmfAcidbg_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/13-transitions-morph-mask-luma/references/V3kmfAcidbg_ref1_3s.png), [V3kmfAcidbg_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/13-transitions-morph-mask-luma/references/V3kmfAcidbg_ref2_11s.png) |
| **jayd3nfx** | *5 Beginner Apple-Style UI Transitions* (`https://www.youtube.com/watch?v=0iNg_ukWqmo`) | `00:03`, `08:30` (`510s`) | Rounded-rectangle & circle expand portal transitions + Speed Graph smooth settle | [0iNg_ukWqmo_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/13-transitions-morph-mask-luma/references/0iNg_ukWqmo_ref1_3s.png), [0iNg_ukWqmo_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/13-transitions-morph-mask-luma/references/0iNg_ukWqmo_ref2_11s.png) |
