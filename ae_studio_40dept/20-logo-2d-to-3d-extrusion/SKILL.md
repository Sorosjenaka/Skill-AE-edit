---
name: 20-logo-2d-to-3d-extrusion
description: >-
  Department 20 of the AE Studio 40-Department Architecture (Division D — Logo Animation & 2D-to-3D Motion;
  DNA: STUDIO.X, SonduckFilm). Converts flat 2D logos into volumetric 3D brand marks using native AE
  methods: (A) Pre-Comp Isolated `ADBE Advanced 3d` Vector Extrusion (metallic or Apple refractive glass) and
  (B) Classic-3D 2.5D Multi-Layer Z-Stack Extrusion (`16–20` slices with `index * stepZ` expression & progressive
  side shading) for raster assets, or a planar vector Repeater for outlined type.
---

# Department 20 — Logo 2D-to-3D Extrusion Engine (`scripts/logo_2d_to_3d_extrusion.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **Metode A (`extrudeVectorLogoAdvanced3D`)**: Pakai ketika logo tersedia dalam format **vektor / exact Bezier paths** dan dibutuhkan bevel melengkung (`Convex Bevel`), refleksi kaca Apple (`materialStyle: "apple_glass"`, `IOR 1.45`), atau logam krom asli dengan 3-Point Spotlight di dalam Pre-Comp `ADBE Advanced 3d` terisolasi.
- **Metode B (`extrudeRasterLogoZStack25D`)**: **WAJIB** dipakai ketika logo berupa **file PNG / raster resmi** (mis. wordmark PNG transparan atau badge produk) yang tidak bisa diekstrusi langsung oleh Advanced 3D — menumpuk `16–20` layer ke belakang pada sumbu Z (`+1.6px` per slice) dengan shading tepi progresif + `CC Light Sweep` khusus pada permukaan depan!

### KAPAN DILARANG
- **DILARANG** memakai Metode B dengan `stackCount > 28` di komposisi berat (cukup `16–20` slice × `1.5–1.8px` sudah sangat solid dan cepat dirender).
- **DILARANG** memasang `CC Light Sweep` pada seluruh 20 slice Z-stack (boros render & menyebabkan sisi samping menyala silau aneh — hanya pasang di `FACE_00`!).
- **DILARANG** mengganti renderer Master Comp menjadi `ADBE Advanced 3d` — Metode A selalu mengisolasi ekstrusi di dalam Pre-Comp sendiri.

---

## Parameter & Fungsi `.jsx` (`scripts/logo_2d_to_3d_extrusion.jsx`)

| Fungsi | Parameter Kunci | Metode & Renderer | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.Logo3D.extrudeVectorLogoAdvanced3D(masterComp, bezierPathsArray, opts)` | `{ materialStyle: "metallic"\|"apple_glass", extrusionDepth: 42, bevelStyle: 3, bevelDepth: 8, faceColor, accentColor, startYaw: -38, endYaw: 14 }` | Metode A: Isolated Pre-Comp `"ADBE Advanced 3d"` + 3-Point Lights | `STUDIO.X` (`VWFCF_XR-5M`, `K6LuM95MtJw`) |
| `AEStudio.Logo3D.extrudeRasterLogoZStack25D(comp, rasterLogoLayer, opts)` | `{ stackCount: 18, stepZ: 1.6, sideShadeColor: "#1F2638", backRimColor: "iceCyan", startYaw: -34, endYaw: 12 }` | Metode B: Classic 3D 2.5D Multi-Layer Z-Stack (`index * stepZ`) + `Tint` + `Brightness & Contrast 2` + `CC Light Sweep` | `SonduckFilm` (`MXPUsi-EZoo`) + `STUDIO.X` (`K6LuM95MtJw`) |

```javascript
AEStudio.loadDept("20");

// Method A: Apple Glass 3D Vector Logo (Pre-Comp Isolated Advanced 3D)
var glassLogo = AEStudio.Logo3D.extrudeVectorLogoAdvanced3D(comp, [brandBezierShape], {
    name: "APPLE_GLASS_LOGO", materialStyle: "apple_glass", extrusionDepth: 44, accentColor: "iceCyan", inPoint: 0.2, outPoint: 3.6
});

// Method B: PNG / Raster Logo -> 18-Layer 2.5D Volumetric Z-Stack in Classic 3D
var zStack = AEStudio.Logo3D.extrudeRasterLogoZStack25D(comp, importedPngLogoLayer, {
    name: "OFFICIAL_WORDMARK_3D", stackCount: 18, stepZ: 1.6, sideShadeColor: "#1F2638", backRimColor: "cobalt"
});
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **STUDIO.X** | *How to Create an Apple-Style Glass Logo for SAAS* (`https://www.youtube.com/watch?v=VWFCF_XR-5M`) | `00:03`, `00:11` | Ekstrusi logo kaca transparan dengan specular highlight & refraksi rim cahaya | [VWFCF_XR-5M_ref1_3s.png](references/VWFCF_XR-5M_ref1_3s.png), [VWFCF_XR-5M_ref2_11s.png](references/VWFCF_XR-5M_ref2_11s.png) |
| **SonduckFilm** | *Create Hyper-Cinematic Logo Animations* (`https://www.youtube.com/watch?v=MXPUsi-EZoo`) | `00:03`, `00:11` | Z-stacking bevel sisi gelap, specular face light sweep, dan orbit kamera 3D sinematik | [MXPUsi-EZoo_ref1_3s.png](references/MXPUsi-EZoo_ref1_3s.png), [MXPUsi-EZoo_ref2_11s.png](references/MXPUsi-EZoo_ref2_11s.png) |
| **STUDIO.X** | *How to Turn ANY Shape, Text & Logo Into 3D* (`https://www.youtube.com/watch?v=K6LuM95MtJw`) | `00:03`, `00:11` | Perbandingan Classic 3D vs Cinema 4D/Advanced 3D `Extrusion Depth` tanpa plugin pihak ketiga | [K6LuM95MtJw_ref1_3s.png](references/K6LuM95MtJw_ref1_3s.png), [K6LuM95MtJw_ref2_11s.png](references/K6LuM95MtJw_ref2_11s.png) |


## Method C: planar Repeater depth for outlined wordmarks

Use this when the shot needs a graphic sidewall in straight-on type, not true rotation, lighting, or refraction. Pass one or more **closed AE Shape values in the same layer-local coordinate space**, for example `pathProperty.value`. This function never invokes Create Shapes From Text or modifies the source text or path layers. If all you have is live text and the letters must remain retypable, use Dept 16 for geometric extrusion, or keep an editable source alongside outlines. A Repeater is not a 3D mesh.

```jsx
AEStudio.loadDept("20");
var badge = new Shape();
badge.vertices = [[-60,-30],[60,-30],[60,30],[-60,30]];
badge.closed = true;
var depth = AEStudio.Logo3D.createVectorRepeaterDepth(comp, [badge], {
    copies: 18, depthX: 12, depthY: 9, faceColor: "offWhite", sideColor: "#394665"
});
```

One shape layer contains **Face** and **Sidewalls**. Edit the Face contour paths and the corresponding side paths follow by expression. Both fills use even/odd winding for nested holes; intersecting independent silhouettes should use separate shapes or appropriately prepared compound contours. The side group’s Repeater sits **after** the fill. Its first copy is the unshifted base, so each of `copies - 1` intervals moves by `[depthX, depthY] / (copies - 1)`. Increase copies if diagonal stair-steps show; 2–64 are accepted. Animate the native Repeater Position or Copies for motion. Changing the Face group’s own transform does not transform the side group: transform the containing layer instead. Renaming control groups may break expressions. [Adobe’s Repeater guide explains operator order and virtual copies](https://helpx.adobe.com/after-effects/desktop/drawing-painting-and-paths/shapes-and-shape-attributes/shape-attributes-paint-operations-path.html).
