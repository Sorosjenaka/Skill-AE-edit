---
name: 81-halftone-hatching-shaders
description: >-
  Department 81 of the AE Studio 85-Department Architecture (Cluster 6; DNA: Amin Ameri 5YteODxPhL4 & XPN86u2uoN8).
  100% no-plugin procedural comic/editorial Halftone (+/-45 deg CC Ball Action + Solid Composite + CC Composite Hard Mix
  + Threshold + Legacy Brightness/Contrast + 4K scaler) and Cross-Hatching (+/-45 deg ADBE Grid + Color Burn 25%) shaders,
  plus Face/Side separation using chroma Color Key and Fill.
---

# Department 81 — No-Plugin Halftone & Cross-Hatching Shaders (`scripts/halftone_hatching_shaders.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- Saat judul 3D, karakter vektor, ilustrasi editorial, atau footage butuh **shading titik halftone atau arsiran silang (cross-hatching) bergaya komik/risograph/retro-pop 100% tanpa plugin**.
- Saat memisahkan **sisi depan (`face`)** dari **ekstrusi samping (`side`)** pada teks 3D agar Layer Style/shader hanya mengenai wajah depan tanpa bocor ke ekstrusi.
- Mendukung penskalaan **4K otomatis** (menggandakan `Grid Spacing`, `Ball Size`, dan `Blur` sesuai rumus Amin Ameri).

### KAPAN DILARANG
- Jangan pakai `ADBE Fractal Noise` untuk halftone/grain — modul ini 100% memakai `CC Ball Action` & `ADBE Grid` (GPU CUDA safe).
- Jangan tumpuk shader halftone di atas UI SaaS minimalis (`MODE_SLEEK_SAAS_GLASS`).

---

## Fungsi `.jsx` (`AEStudio.HalftoneShader.*`)

| Fungsi | Kegunaan | Parameter Kunci |
| :--- | :--- | :--- |
| `separateTextFaceAndSide(comp, textLayer, opts)` | Pisah front face via chroma side `Color Key` + `Edge Thin` | `{ sideColor, keyTolerance: 85, edgeThin: 1.0 }` |
| `applyHalftoneShaderStack(comp, targetLayer, opts)` | Stack `±45° Transform + CC Ball Action + Fill + Solid Composite + Blur + CC Composite + Threshold + Blur + Legacy B&C` | `{ angleDeg: 45, gridSpacing: 5, ballSize: 32, opacity: 30, twoColorTint, scaleMultiplier }` |
| `applyCrossHatchingShaderStack(comp, targetLayer, opts)` | Stack `±45° Transform + ADBE Grid (17/15/45) + optional Twist + Color Burn 25%` | `{ angleDeg: 45, lineWidth: 17, border: 15, feather: 45, opacity: 25, organicTwist }` |
| `buildStylizedHalftone3DLoop(comp, textStr, opts)` | Precomp teks `Advanced 3D` terisolasi + halftone + hard comic drop shadow | `{ textStr, fontSize: 230, extrusion: 68, faceColor, bgColor, twoColorTint }` |

```javascript
AEStudio.setAestheticMode("MODE_TACTILE_VECTOR_CRAFT");
AEStudio.loadDepartments(["81"]);

var ht = AEStudio.HalftoneShader.buildStylizedHalftone3DLoop(comp, "VIBES", {
    faceColor: "iceCyan", bgColor: "offWhite", extrusion: 72, twoColorTint: true
});
```

---

## Bukti Studi & Timestamp (`references/`)

| Sumber & URL | Timestamp | Teknik Terbukti | File Bukti |
| :--- | :--- | :--- | :--- |
| **Amin Ameri** — *Halftone & Hatching Shader No Plugins* (`https://www.youtube.com/watch?v=5YteODxPhL4`, `48K` views) | `00:05` | Preview style halftone/hatching | `references/A03_01_style_intro_00m05.png` |
| idem | `02:56` | Chroma red side + `Color Key` pemisah Face/Side | `references/A03_02_color_key_face_02m56.png` |
| idem | `09:08` | `CC Ball Action` dirotasi `±45°` | `references/A03_03_cc_ball_45deg_09m08.png` |
| idem | `10:48` | Ramp tone soft blur + `CC Composite` Hard Mix | `references/A03_04_halftone_stack_10m48.png` |
| idem | `12:25` | Hasil dot halftone + stroke putih 5px | `references/A03_05_halftone_result_12m25.png` |
| idem | `16:08` | `ADBE Grid` cross-hatching `±45°` | `references/A03_06_hatching_grid45_16m08.png` |
| idem | `17:50` | Blend `Color Burn @ 25%` final | `references/A03_07_hatching_result_17m50.png` |
| **Amin Ameri** — *3D Cartoon Text Halftone Loop* (`https://www.youtube.com/watch?v=XPN86u2uoN8`, `21K` views) | `00:01–00:04` | Loop `GOOOD → VIBES` non-destruktif | `references/A08_01_f05_00m01.png`, `references/A08_02_f25_00m02p5.png`, `references/A08_03_f40_00m04.png` |
