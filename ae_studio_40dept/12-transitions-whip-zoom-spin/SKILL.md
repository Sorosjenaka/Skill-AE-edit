---
name: 12-transitions-whip-zoom-spin
description: >-
  Department 12 of the AE Studio 40-Department Architecture (Division B — Camera, 3D Orbit & Transitions;
  DNA: Bart_VFX, jayd3nfx, STUDIO.X). Builds edge-safe Whip-Pan, Zoom Punch (with Optics Compensation),
  and Matched-Momentum Spin Cut adjustment layers where EVERY transition automatically prepends
  `ADBE Tile` (Motion Tile 260/260 + `Mirror Edges = true`) so black frame borders NEVER leak.
---

# Department 12 — Seamless Whip-Pan, Zoom Punch & Spin Cuts (`scripts/transitions_whip_zoom_spin.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk transisi cepat berenergi tinggi pada perpindahan scene (*beat drop*, *hype edit*, *mograph montage*, *locked-on zoom punch*) dengan jaminan **0% pinggiran hitam bocor** berkat `ADBE Tile` (`Output 260 × 260`, `Mirror Edges = ON`) sebelum `Transform`.
- Pakai `addSeamlessWhipPan()` untuk geser kiri/kanan/atas/bawah bertenaga dengan `Directional Blur` searah gerak + `Shutter Angle 240°`.
- Pakai `addZoomPunchTransition()` untuk *zoom-in* atau *zoom-out* tajam berpadu `ADBE Optics Compensation` (*Reverse Lens Distortion*) tepat di frame cut.
- Pakai `addSeamlessSpinCut()` untuk *matched-momentum rotation cut* (`±90°`) dengan sedikit *scale bump* (`128%`) dan Motion Tile anti-kosong di sudut.

### KAPAN DILARANG
- **DILARANG KERAS** membuat transisi Whip / Zoom / Spin pada Adjustment Layer tanpa `ADBE Tile` (`260/260`, `Mirror Edges = 1`) di slot Efek #1 — pinggiran hitam akan langsung bocor merusak kualitas profesional!
- **DILARANG** memakai `addSeamlessSpinCut` di video korporat/dokumenter tenang — gunakan `Dept 13` (`Morph/Luma Wipe`) atau `Dept 11` (`DOF Rack Focus`).

---

## Parameter & Fungsi `.jsx` (`scripts/transitions_whip_zoom_spin.jsx`)

| Fungsi | Parameter Kunci | Jaminan Edge-Safe | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.TransitionsWhip.addSeamlessWhipPan(comp, tCut, opts)` | `{ direction: "left"\|"right"\|"up"\|"down", leadSec: 0.22, tailSec: 0.28, peakBlur: 88 }` | `ADBE Tile 260/260 Mirror=1` + `Geometry2` + `Motion Blur` | `jayd3nfx` (`N0n4nfphISE`) |
| `AEStudio.TransitionsWhip.addZoomPunchTransition(comp, tCut, opts)` | `{ mode: "in"\|"out", peakScale: 215, peakFov: 62, leadSec: 0.24, tailSec: 0.30 }` | `ADBE Tile 260/260 Mirror=1` + `Geometry2` + `Optics Compensation` | `STUDIO.X` (`e8JKTDPBMqY`) |
| `AEStudio.TransitionsWhip.addSeamlessSpinCut(comp, tCut, opts)` | `{ degrees: 90\|-90, leadSec: 0.24, tailSec: 0.30 }` | `ADBE Tile 260/260 Mirror=1` + `Geometry2 Rot+Scale` | `Bart_VFX` (`gyo7An-3XrM`) |

```javascript
AEStudio.loadDept("12");

AEStudio.TransitionsWhip.addSeamlessWhipPan(comp, 2.40, { direction: "left", peakBlur: 92 });
AEStudio.TransitionsWhip.addZoomPunchTransition(comp, 5.10, { mode: "in", peakScale: 220, peakFov: 65 });
AEStudio.TransitionsWhip.addSeamlessSpinCut(comp, 7.80, { degrees: 90 });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **jayd3nfx** | *Mastering Mograph: Transition Tutorial* (`https://www.youtube.com/watch?v=N0n4nfphISE`) | `00:03`, `07:06` (`426s`) | `Transform` + `CC Lens` + directional blur + speed graph whip spikes | [N0n4nfphISE_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/12-transitions-whip-zoom-spin/references/N0n4nfphISE_ref1_3s.png), [N0n4nfphISE_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/12-transitions-whip-zoom-spin/references/N0n4nfphISE_ref2_11s.png) |
| **STUDIO.X** | *INSANE Locked On Zoom Effect* (`https://www.youtube.com/watch?v=e8JKTDPBMqY`) | `00:03`, `00:11` | Zoom punch velocity curve + Motion Tile edge safety + optical warp | [e8JKTDPBMqY_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/12-transitions-whip-zoom-spin/references/e8JKTDPBMqY_ref1_3s.png), [e8JKTDPBMqY_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/12-transitions-whip-zoom-spin/references/e8JKTDPBMqY_ref2_11s.png) |
| **Bart_VFX** | *How to actually make Banger Transitions* (`https://www.youtube.com/watch?v=gyo7An-3XrM`) | `00:00–00:25` | Seamless matched-momentum spin/whip cut framing | *Dossier studied (`_training_dossiers/gyo7An-3XrM.json`)* |
