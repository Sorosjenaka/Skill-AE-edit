---
name: 04-liquid-glass-ui-cards
description: >-
  Department 04 of the AE Studio 10-Department Architecture (DNA: Bricks @bricksdept, STUDIO.X, SonduckFilm).
  Builds Apple-style Optical Refractive Liquid Glass (`CC Glass` + 200% Ambient Light OR `Displacement Map` + Dual Orthogonal
  Edge-Only `CC Light Sweep` rim), fast 4-layer dark obsidian frosted cards (zero 3D Z-fighting), Light-Mode `#ECEEF1` frosted
  Bento cards, Parametric Single-Shape Morphing (`Card -> Square -> Circle -> Pill`) with Bricks Eased Bounce, Spatial-Distance
  UI Stagger (`100%` in-inf), 2D `toComp()` cursor clicks, and 3D extruded metallic glass cursors.
---

# Department 04 — Liquid Glass & UI Cards (`liquid_glass_ui_cards.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk seluruh UI card, SaaS widget, Bento layout, Dynamic Island morph, dashboard callout, dan interaksi kursor.
- Pakai `createRefractiveLiquidGlassRig(comp, { mode: "cc_glass" })` (**DNA Bricks `n0g4HXxx03s`**) untuk **hero closeup iOS 26 / Apple Liquid Glass** yang meluncur melewati latar berdetail/berwarna (menghasilkan pembiasan optik nyata + bayangan `Alpha Inverted` bebas-bleed + `2px Overlay 50%` rim).
- Pakai `createRefractiveLiquidGlassRig(comp, { mode: "displacement_dual_rim" })` (**DNA STUDIO.X `71_onM_Fgfs`**) saat kartu kaca dipasangkan dengan **Orbiting Light Orbs** (Dept 07) untuk pembiasan lensa cembung `105%` + **Dual Orthogonal Edge-Only Rim (`62°` & `152°`, `Sweep Int=0`)**.
- Pakai `createLiquidGlassCard()` + `attachChild(card, child, x, y, -3.0)` untuk **Bento grid multi-kartu 3D ber-orbit** (ringan, micro-Z offset `+2/+1/+0.5/-0.5/-3` menjamin **0% Z-fighting**).
- Pakai `createLightModeFrostedCard()` (**DNA SonduckFilm `qe8_xGizSF0`**) khusus untuk **Bento Light-Mode di atas `#ECEEF1`** (bukan `#FFFFFF`!).
- Pakai `createParametricShapeMorph()` untuk transisi **Card -> Square -> Circle -> Pill** ala Apple Dynamic Island lengkap dengan Bricks Ease-Out Bounce.
- Pakai `applySpatialDistanceStagger()` saat 5–8 komponen UI harus masuk bersamaan dalam 1 timing (`40f@60fps`) namun berjenjang elegan berdasarkan jarak mulai.
- Pakai `createCursorClick({ targetLayerName })` untuk kursor 2D tajam yang terkunci pixel-perfect ke target 3D via `toComp()`, atau `create3DGlassCursor()` untuk kursor logam/kaca 3D berpadu Interactive Dot-Matrix (Dept 07).

### KAPAN DILARANG
- **DILARANG** membuat kartu kaca dengan padding `< 48px` (Hukum Besi Safe Layout).
- **DILARANG** menempelkan child teks ke kartu 3D pada `Z = 0` koplanar (wajib lewat `attachChild(..., -3.0)` agar bebas Z-fighting saat kamera berorbit).
- **DILARANG** mengonversi `Rectangle Path` menjadi Bezier Path saat melakukan Shape Morphing (wajib pertahankan parametric `Size` & `Roundness`!).
- **DILARANG** membiarkan layer non-glass 3D memiliki `Accepts Lights = ON` saat mode `"cc_glass"` (`200% Ambient Light`) aktif.

---

## Parameter & Fungsi `.jsx` (`liquid_glass_ui_cards.jsx`)

| Fungsi | Parameter Kunci | DNA Sumber |
| :--- | :--- | :--- |
| `AEStudio.GlassUI.createLiquidGlassCard(comp, opts)` | `{ width, height, padding: >=48, cornerRadius: 28, x, y, z, accentColor }` | Studio 4-Layer Zero-Z-Fight |
| `AEStudio.GlassUI.createRefractiveLiquidGlassRig(comp, opts)` | `{ mode: "cc_glass" \| "displacement_dual_rim", width, height, cornerRadius: 44, softness: 25, height: 60, displacement: 100, blurriness: 25 }` | `Bricks` (`n0g4HXxx03s`) & `STUDIO.X` (`71_onM_Fgfs`) |
| `AEStudio.GlassUI.createLightModeFrostedCard(comp, opts)` | `{ width, height, blurriness: 24, shadowOpacity: 22 }` (over `#ECEEF1`) | `SonduckFilm` (`qe8_xGizSF0`) |
| `AEStudio.GlassUI.createParametricShapeMorph(comp, statesArray, opts)` | `[{ tSec, w, h, roundness, x?, y?, color? }], { bounce: true, amp: 0.04, freq: 1.8, decay: 3.0 }` | `Bricks` (`XJIr419bY9E`) |
| `AEStudio.GlassUI.applySpatialDistanceStagger(layers, tStart, tEnd, axis, stepPx)` | `layers, t0, t0+0.67, "y", 90` (`100%` in-inf) | `Bricks` (`hr5DR3LClrM`) |
| `AEStudio.GlassUI.attachChild(card, childLyr, lx, ly, lz)` | Default `lz = -3.0` | Deterministic local space |
| `AEStudio.GlassUI.animateCardExit(card, tStart, tEnd, dy, dz)` | Coordinated frost/body/sheen/rim exit | Studio Core |
| `AEStudio.GlassUI.computeBentoSlots(comp, cols, rows, opts)` | Returns safe-margin `{ x, y, width, height }` slots | Bento Layout Engine |
| `AEStudio.GlassUI.createCursorClick(comp, opts)` | `{ startXY, clickXY, clickTime, targetLayerName }` | 2D `toComp()` Cursor + Ripple |
| `AEStudio.GlassUI.create3DGlassCursor(comp, opts)` | `{ color, extrusionDepth: 32, bevelDepth: 10, waypoints: [{ tSec, x, y, z }] }` | `STUDIO.X` (`zmADBEcBbgA`) |

```javascript
AEStudio.loadDept("04");

// 1. Optical Apple Liquid Glass Card (Bricks CC Glass + 200% Ambient Light + Alpha-Inv Shadow)
var heroGlass = AEStudio.GlassUI.createRefractiveLiquidGlassRig(comp, {
    mode: "cc_glass", name: "APPLE_METRIC_GLASS", width: 640, height: 320,
    cornerRadius: 44, softness: 25, height: 60, displacement: 100, blurriness: 25, inPoint: 0.5, outPoint: 4.5
});

// 2. Parametric Apple Shape Morph (Card -> Circle -> Pill dengan Bricks Eased Bounce!)
AEStudio.GlassUI.createParametricShapeMorph(comp, [
    { tSec: 0.4, w: 460, h: 320, roundness: 32, color: "obsidianCardFill" },
    { tSec: 1.1, w: 120, h: 120, roundness: 60, color: "cobalt" },
    { tSec: 1.8, w: 540, h: 110, roundness: 55, color: "cobalt" }
], { bounce: true });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bricks** | *How to Animate Like Apple (Liquid Glass UI)* (`https://www.youtube.com/watch?v=n0g4HXxx03s`) | `00:10.0` (`02:28`, `09:15`) | 5-layer `CC Glass` (`AE Lights` + `200%` Ambient Light) + `Overlay 50%` 2px stroke + `Cutout` Edge Glow + Alpha-Inv Shadow | [bricks_n0g4HXxx03s_t00m10s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/bricks_n0g4HXxx03s_t00m10s.png) |
| **Bricks** | *How To Shape Morph Like Apple* (`https://www.youtube.com/watch?v=XJIr419bY9E`) | `00:13.1` (`09:40`) | Parametric `Rect` morph (`Size/Roundness/Fill`) + verbatim Ease-Out Damped Inertial Bounce (`0.04/1.8/3/3`) | [bricks_XJIr419bY9E_t00m13s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/bricks_XJIr419bY9E_t00m13s.png) |
| **STUDIO.X** | *EPIC SaaS Liquid Glass Animation* (`https://www.youtube.com/watch?v=71_onM_Fgfs`) | `00:03.0` | `Box Blur 48` + `Transform 105%` + `Displacement Map 35px` + Dual Orthogonal `CC Light Sweep` (`62°`/`152°`, `Sweep Int=0`) | [studiox_71_onM_Fgfs_t00m03s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/studiox_71_onM_Fgfs_t00m03s.png) |
| **STUDIO.X** | *Interactive Backgrounds & 3D Glass Cursors* (`https://www.youtube.com/watch?v=zmADBEcBbgA`) | `00:01.0`, `00:05.5` | Advanced 3D extruded glass/metal cursor (`Depth=32`, `Bevel=10`, `Metal=100%`) | [studiox_zmADBEcBbgA_t00m01s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/studiox_zmADBEcBbgA_t00m01s.png), [studiox_zmADBEcBbgA_t00m05s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/studiox_zmADBEcBbgA_t00m05s.png) |
| **SonduckFilm** | *5 Trendy SaaS Motion Graphics* & *Apple Motion Graphics* (`qe8_xGizSF0`, `DJAR4m4l_PY`) | `00:11.8`, `00:11.1` | Light-Mode `#ECEEF1` frosted Bento row + `CC Radial Fast Blur Darkest` shadows + Apple radial 3D metallic cards | [sonduck_qe8_xGizSF0_t00m11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/sonduck_qe8_xGizSF0_t00m11s.png), [sonduck_DJAR4m4l_PY_t00m11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/04-liquid-glass-ui-cards/references/sonduck_DJAR4m4l_PY_t00m11s.png) |
