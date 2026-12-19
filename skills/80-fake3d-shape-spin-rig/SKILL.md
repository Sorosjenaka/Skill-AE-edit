---
name: 80-fake3d-shape-spin-rig
description: >-
  Department 80 of the AE Studio 85-Department Architecture (Cluster 4 & 6; DNA: Amin Ameri PiSxftDea4w & ZHAE-sr_06A).
  100% no-plugin Fake-3D 360-degree spinning object rig (ADBE Tile + ALPHA Track Matte + Fast Box Blur wrap edge +
  R/L corner pivot nulls + Master Slider 'Spinning' + dashed ring Dash Offset sync), pure ES3 Bezier new Shape()
  with Merge/Offset/Round Corners boolean ops, dynamic contact shadow, CC Bend It 0.1 bug fix, and Value-Graph slow-mo.
---

# Department 80 — Fake-3D 360° Shape Spin Rig & Bezier Geometry (`scripts/fake3d_shape_spin_rig.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- Saat objek vektor 2D (kaleng, botol, lencana, kartu silinder, kemasan produk) butuh ilusi **putaran 3D 360° mulus tanpa plugin 3D berat**.
- Saat butuh membuat bentuk vektor parametrik dengan `new Shape()` (`vertices`, `inTangents`, `outTangents`, `closed`), operasi Boolean (`Merge/Add/Subtract/Intersect/Exclude`), `Offset Paths`, dan `Round Corners`.
- Saat objek jatuh/mendarat butuh **bayangan kontak dinamis** (`Blur 55→0`, `Scale 0→100`), goyangan pivot sudut `R/L`, serta `CC Bend It` sekunder (trik `Bend = 0.1` anti-bug hilang).

### KAPAN DILARANG
- Jangan pakai rig 2D ini bila adegan membutuhkan perspektif 3D penuh dari banyak sudut kamera — gunakan `10-3d-rotation-orbit-gimbal` atau `20-logo-2d-to-3d-extrusion`.
- Set mode `AEStudio.setAestheticMode("MODE_TACTILE_VECTOR_CRAFT")` bila tidak ingin motion blur lembut menumpulkan garis tinta vektor.

---

## Fungsi `.jsx` (`AEStudio.Fake3DRig.*`)

| Fungsi | Kegunaan | Parameter Kunci |
| :--- | :--- | :--- |
| `createBezierShape(verts, inT, outT, closed)` | Bangun `Shape()` Bezier ES3 utuh | `vertices`, `inTangents`, `outTangents`, `closed` |
| `addBooleanShapeOps(vecContainer, opts)` | `Merge Paths`, `Offset`, `Round Corners` | `{ mergeMode: "add"\|"subtract"\|"intersect"\|"exclude", offsetAmount, roundRadius }` |
| `buildModularCylinderBody(comp, opts)` | Hierarki `top`, `body`, `HL` (25%), `Shadow` (30%), `ring` (dashes `150/60` + Wave), `bottom` | `{ width, height, bevel, strokeWidth, bodyColor, metalColor, inkColor }` |
| `createFake3DSpinRig(comp, opts)` | Wrap `ADBE Tile` + `ALPHA` Track Matte + Null `R/L` pivot + Slider `Spinning` + Dash Offset sync | `{ labelComp?, labelText?, width, height, x, y, tileWidthPct: 300, edgeBlurRadius: 15 }` |
| `addDynamicContactShadow(comp, tContact, opts)` | Bayangan mendarat `Blur 55→3`, `Scale 0→100` (`85/5`) | `{ leadSec, x, y, width, height, opacity }` |
| `applyLandingSwayAndBendIt(can, rNull, tContact, opts)` | Goyangan `Can -8→+22→0`, `R +6→0` + `CC Bend It` (`0.1` rest fix) | `{ tiltA, tiltB, pivotTilt, bendPeak, bendCounter }` |
| `applyValueGraphSlowMo(layer, slowStart, slowEnd, factor)` | Time-Remap Auto-Bezier slow-mo halus | `slowStart`, `slowEnd`, `slowFactor: 0.35` |

```javascript
AEStudio.setAestheticMode("MODE_TACTILE_VECTOR_CRAFT");
AEStudio.loadDepartments(["80"]);

var rig = AEStudio.Fake3DRig.createFake3DSpinRig(comp, { name: "CAN", labelText: "STUDIO", x: 960, y: 740 });
AEStudio.Fake3DRig.addDynamicContactShadow(comp, 1.2, { x: 960, y: 748 });
AEStudio.Fake3DRig.applyLandingSwayAndBendIt(rig.bodyLayer, rig.nullR, 1.2);
rig.spinSlider.setValueAtTime(0.0, 0);
rig.spinSlider.setValueAtTime(2.5, 580);
AEStudio.applyStudioEase(rig.spinSlider, "studio");
```

---

## Bukti Studi & Timestamp (`references/`)

| Sumber & URL | Timestamp | Teknik Terbukti | File Bukti |
| :--- | :--- | :--- | :--- |
| **Amin Ameri** — *Rig and animate ANY Shape in After Effects* (`https://www.youtube.com/watch?v=PiSxftDea4w`, `832K` views) | `00:08` | Hasil akhir Fake-3D spin can | `references/A01_01_result_intro_00m08.png` |
| idem | `02:26` | `ADBE Tile` + Alpha Track Matte wrap | `references/A01_02_track_matte_tile_02m26.png` |
| idem | `05:05` | Null Pivot Hierarchy `L -> R -> Can` | `references/A01_03_null_rig_RL_05m05.png` |
| idem | `06:52` | Graph Editor drop curve (`85/5`) | `references/A01_04_graph_editor_pos_06m52.png` |
| idem | `14:50` | Fake-3D label edge depth wrap | `references/A01_05_fake3d_vertex_morph_14m50.png` |
| idem | `21:20` | `CC Bend It` (`Bend = 0.1`, Render Static) | `references/A01_06_cc_bend_it_21m20.png` |
| idem | `22:55` | Value-Graph Time-Remap slow-mo | `references/A01_07_timeremap_graph_22m55.png` |
| **Amin Ameri** — *Create ANY Shape with This ONE Trick!* (`https://www.youtube.com/watch?v=ZHAE-sr_06A`, `99K` views) | `02:05` | Bezier Pen top rim geometry | `references/A02_01_bezier_pen_top_02m05.png` |
| idem | `03:45` | Modular shape hierarchy (`top/body/ring/bottom`) | `references/A02_02_shape_hierarchy_03m45.png` |
| idem | `09:10` | Dashes `150/60` + Wave taper stroke | `references/A02_03_dashes_ring_wave_09m10.png` |
| idem | `14:25` | `HL` 25% + `Shadow` 30% di antara Stroke & Fill | `references/A02_04_shadow_highlight_14m25.png` |

### Tambah spin berbake atau keluarkan subjek dari bingkai foto

Buat rig Dept 80 dengan label periodik dan matte bawaan, lalu jalankan `AEStudio.Fake3DRig.bakeControlledSpin(rig, 0, 2, travelPx)` pada Slider baru. `travelPx` adalah jarak geser label yang **diukur** untuk satu pengulangan, bukan 360 derajat atau lebar asumsi. Lihat frame pertama/akhir dan seam ring di host sebelum menyatakan loop mulus.

Untuk foto: siapkan foto datar, matte bingkai, dan duplikat subjek yang sudah dipisah alpha di atas foto. `AEStudio.Fake3DRig.bakeAlphaPhotoPopout(photo, frameMatte, subjectCutout, {start: 0, end: 0.8, offsetPx: [8,-32], scalePct: 106})` membatasi foto pada matte dan menggerakkan cutout bebas di atasnya. Gunakan API matte eksplisit AE 2026; fungsi menolak mengganti matte yang sudah ada, tidak memotong foto otomatis, dan tidak membuat bayangan/rekonstruksi yang belum disiapkan. Cek halo alfa serta area foto yang tersingkap pada pose akhir.
