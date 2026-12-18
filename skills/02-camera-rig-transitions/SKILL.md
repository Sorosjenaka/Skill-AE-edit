---
name: 02-camera-rig-transitions
description: >-
  Department 02 of the AE Studio 10-Department Architecture (DNA: jayd3nfx, Bart_VFX, Bricks, STUDIO.X).
  Builds the canonical 3-Tier 3D Camera Null Rig (`Null_Continuous_Drift -> Null_XY_Pan -> Null_Z_Zoom_Orbit -> STUDIO_CAM_3D`),
  Overlapping Momentum Null chains (zero dead-stops), Bricks Matched-Momentum J-to-L Spin Cuts, jayd3nfx 3D Tunnel Roll Dive,
  STUDIO.X 3D Word Cascade pullback, native Flow Hyperslide Transition, and Bart_VFX 2026 60fps-scaled micro-transitions.
---

# Department 02 — Camera Rig & Transitions (`camera_rig_transitions.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** panggil `AEStudio.Camera.create3TierRig(comp)` di **setiap komposisi 3D** agar `Null_Continuous_Drift` membunuh penyakit *dead frame* secara otomatis.
- Pakai `addOverlappingMomentumNull()` setiap kali kamera harus melakukan **2+ gerakan beruntun** (mis. Z-zoom lalu X-pan/orbit) — mulai Null `N+1` pada **`48%–65%` ekor perlambatan Null `N`** agar momentum tak pernah berhenti ke kecepatan `0`!
- Pakai `applyTwoNodePOIWiggle(rig, 0.5..1.0, 8)` untuk adegan 3D diorama/dokumenter bergaya `Bart_VFX` yang butuh napas handheld halus.
- Pakai `addMatchedMomentumSpinCut()` untuk **transisi cut keras berkecepatan tinggi ala Apple/Bricks** (`J-curve 95/5` keluar -> `L-curve 5/95` masuk dengan arah putar & zoom identik).
- Pakai `addTunnelRollDive()` atau `flyThrough3DWordCascade()` untuk **opening kinetic typography 3D Z-tunnel** (`jayd3nfx` / `STUDIO.X`).
- Pakai `addHyperslideTransition()` atau `addBart2026Transition()` (`split_invert_zoom`, `grid_scanline_dirblur_invert`, `blinds_turbulent_addcurves`) untuk **transisi hype / beat drop / musik ritmis**.

### KAPAN DILARANG
- **DILARANG** menumpuk 2 gerakan arah berbeda di 1 Null yang sama (menyebabkan jeda kaku pada keyframe tengah).
- **DILARANG** mem-parent layer setelah keyframe terpasang (selalu parent di frame identitas sebelum keyframe!).
- **DILARANG** memasang `addBart2026Transition("grid_scanline_dirblur_invert")` atau `Hyperslide` pada video Apple/SaaS super-minimalis — gunakan `addMatchedMomentumSpinCut()` atau `addMicroTransition("rack_focus")` sebagai gantinya!
- **DILARANG** memakai plugin berbayar `Sapphire S_Hotspots` — `addHyperslideTransition()` sudah memakai pengganti native 16-bit (`ADBE Levels2` + `ADBE Glo2` Screen).

---

## Parameter & Fungsi `.jsx` (`camera_rig_transitions.jsx`)

| Fungsi | Parameter Kunci | Kurva Speed Graph (`60fps`) | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.Camera.create3TierRig(comp, opts)` | `{ zoom: 1777.78, driftZ: -56, dof: true, aperture: 44, poiWiggle: false }` | Expression continuous drift | Core + `Bart_VFX` |
| `AEStudio.Camera.applyTwoNodePOIWiggle(rig, freqHz, ampPx)` | `0.5` (calm) / `1.0` (doc), `8.0` | `wiggle(freq, amp)` on POI | `Bart_VFX` (`I5_TTAhPrxI`, `psfFQX9HIFk`) |
| `AEStudio.Camera.addOverlappingMomentumNull(comp, rig, tOverlap, tEnd, deltaOpts)` | `{ deltaPos: [dx,dy,dz], deltaRotX/Y/Z, ease: "bart_left_peak" \| "bart_mid_whip" }` | `88/32` atau `82/76` (mulai @ 48–65% move sebelumnya) | `jayd3nfx` (`fdGzWXM_UPY`) + `Bricks` (`PdHYC0gqIPA`) + `Bart_VFX` |
| `AEStudio.Camera.addMatchedMomentumSpinCut(exitNull, entryNull, tCut, opts)` | `{ exitSec: 0.42, entrySec: 0.65, exitDeltaZ: -1400, spinDeg: 26 }` | `jCutExit` (`5/95`) -> `lCutEntry` (`95/5`) | `Bricks` (`PdHYC0gqIPA`) |
| `AEStudio.Camera.addTunnelRollDive(rig, stations, opts)` | `[{ tSec, x, y, z, rollDeg }]` | `tunnelReveal` (`90/38`) | `jayd3nfx` (`dQhMNN2Ku0Q`) |
| `AEStudio.Camera.flyThrough3DWordCascade(rig, wordLayers, opts)` | `wordLayers, { stepSec: 0.75, cameraOffsetZ: -1200, aperture: 240 }` | Pointed `85/85` | `STUDIO.X` (`fzyCIXpdScU`) |
| `AEStudio.Camera.addHyperslideTransition(comp, outLyr, inLyr, tCut, opts)` | `{ direction: "left"\|"right", leadFrames: 8, bridgeFrames: 12, exitFrames: 14 }` | Separate X: `18/82` -> `Minimax 76px` -> `88/22` | `jayd3nfx` (`Z9OMtdIO3PY`) |
| `AEStudio.Camera.addBart2026Transition(comp, preset, tCut, opts)` | `"split_invert_zoom"` (6f) \| `"grid_scanline_dirblur_invert"` (14f) \| `"blinds_turbulent_addcurves"` (10f) | `whip` / `fastOut` (`60fps` scaled 2×) | `Bart_VFX` (`hHrHLDZt5aE`) |
| `AEStudio.Camera.addWhipPan` / `addZoomThrough` / `addMatchCutPunch` / `addMicroTransition` | Standard rig moves & 2D micro overlays | `whip` (`92/92`) / `studio` (`85/85`) | Unified Studio |

```javascript
AEStudio.loadDept("02");

var rig = AEStudio.Camera.create3TierRig(comp, { dof: true, aperture: 44, poiWiggle: true });
// Move 1: Z-push halus
AEStudio.Camera.addZoomThrough(rig, 0.0, 1.4, -320, { orbitY: -6, ease: "bart_left_peak" });
// Move 2: Mulai di 55% ekor Move 1 via Overlapping Momentum Null (ZERO dead-stop!)
var n2 = AEStudio.Camera.addOverlappingMomentumNull(comp, rig, 0.80, 2.20, {
    deltaPos: [380, -40, -180], deltaRotY: 10, ease: "bart_mid_whip"
});
// Transisi presisi di t = 2.20s
AEStudio.Camera.addBart2026Transition(comp, "blinds_turbulent_addcurves", 2.20);
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **jayd3nfx** | *Professional 3D CAMERA Movement (larping method)* (`https://www.youtube.com/watch?v=fdGzWXM_UPY`) | `00:04.9` | Chained World-Pivot 3D Nulls (overlap `48%`), `22mm f/0.3`, bell-spike `1700 px/s` (`86/92`) | [jayd3nfx_fdGzWXM_UPY_t00m05s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/jayd3nfx_fdGzWXM_UPY_t00m05s.png) |
| **jayd3nfx** | *Flow HYPERSLIDE Transition* (`https://www.youtube.com/watch?v=Z9OMtdIO3PY`) | `00:00.5` | `ADBE Tile` `200/400` + Separate X `8f/12f/14f` + `ADBE Minimax` Max/Horiz `76px` + `Levels2` | [jayd3nfx_Z9OMtdIO3PY_t00m01s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/jayd3nfx_Z9OMtdIO3PY_t00m01s.png) |
| **Bart_VFX** | *Master 3D Camera Under 15 Minutes* (`https://www.youtube.com/watch?v=psfFQX9HIFk`) | `00:15.0` | Two-Node 35mm Camera + `POI wiggle(0.5, 8)` + smooth continuous parallax pan | [bartvfx_psfFQX9HIFk_t00m15s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/bartvfx_psfFQX9HIFk_t00m15s.png) |
| **Bart_VFX** | *How to Create Expensive Looking Transitions* (`https://www.youtube.com/watch?v=hHrHLDZt5aE`) | `00:18.8`, `09:52.0` | 3 native micro-transitions: Split-Invert Zoom (`6f`), Grid/Scanline/DirBlur (`14f`), Blinds/Horiz Turb/ADD Curves (`10f`) | [bartvfx_hHrHLDZt5aE_t00m19s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/bartvfx_hHrHLDZt5aE_t00m19s.png), [bartvfx_hHrHLDZt5aE_t09m52s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/bartvfx_hHrHLDZt5aE_t09m52s.png) |
| **Bricks** | *Smooth Camera Movement in After Effects* (`https://www.youtube.com/watch?v=PdHYC0gqIPA`) | `00:04.2` (`18:38`) | Cascaded 3D Nulls (30–50% overlap) + `J-to-L` Matched-Momentum Spin Cut (`22k px/s`) | [bricks_PdHYC0gqIPA_t00m04s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/bricks_PdHYC0gqIPA_t00m04s.png) |
| **STUDIO.X** | *Crazy 3D Camera Text Animation* (`https://www.youtube.com/watch?v=fzyCIXpdScU`) | `00:02.0`, `00:07.0` | 3D Z-cascade pullback (`-1867 -> -5055`) + pointed `85/85` Speed Graph mountain peaks | [studiox_fzyCIXpdScU_t00m02s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/studiox_fzyCIXpdScU_t00m02s.png), [studiox_fzyCIXpdScU_t00m07s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/02-camera-rig-transitions/references/studiox_fzyCIXpdScU_t00m07s.png) |
