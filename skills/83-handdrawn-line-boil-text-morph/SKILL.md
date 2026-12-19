---
name: 83-handdrawn-line-boil-text-morph
description: >-
  Department 83 of the AE Studio 85-Department Architecture (Cluster 3 & 6; DNA: Amin Ameri RRHtzgGwe9Q 46m Line Animation,
  SXInx1rlxJI Smooth 3D Text Morph, & g9jcY7tjofY). Builds continuous Velocity-10 Trim Paths + 3D camera-follow one-line art,
  offset speed lines, staggered behind-line paint blobs, Roughen Edges + Simple Choker ink boil, Motion Tile paper overlay,
  and Advanced-3D Extrusion-120 letter-by-letter X-Rot Source Text 1-frame morph with Extrusion=0 surface-only shine matte.
---

# Department 83 — Hand-Drawn Line Boil & Fake-3D Text Morph (`scripts/handdrawn_line_boil_text_morph.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **One-Line Editorial Art / Storytelling**: gambar garis kontinu yang diikuti kamera 3D halus tanpa berhenti kaku (`Trim Paths` mid-key `Velocity = 10`), ditambah *speed lines* paralel, percikan *ink blob* di belakang garis, dan tekstur kertas `Motion Tile` (`Overlay 50%`).
- **Tactile Ink Boil**: pinggiran tinta organik (`Roughen Edges` `5/400` untuk garis, `10/600` untuk blob) dirapikan `Simple Choker` (`1.5`/`1.0`).
- **Smooth 3D Text Morph (No-Plugin)**: huruf 3D `Extrusion 120` berputar `X-Rot 0→360→720°` dengan antisipasi `-9°` / follow-through `+9°`, Z-push `+250 → -30`, **swap `Source Text` 1-frame** di puncak putaran, plus kilau permukaan terbatas `Extrusion = 0` Track Matte + bintang Polystar 4-sudut bulat.

---

## Fungsi `.jsx` (`AEStudio.LineBoilMorph.*`)

| Fungsi | Kegunaan | Parameter Kunci |
| :--- | :--- | :--- |
| `createContinuousLineFollowRig(comp, bezierShape, opts)` | Trim `Velocity 10` mid + kamera 3D parented `Control` null | `{ duration: 4, strokeWidth: 6, inkBoil: true, attachCamera: true, cameraZ: -1400 }` |
| `addOffsetSpeedLines(comp, bezierShape, opts)` | Garis aksen paralel (`Start 20/End 40`, animated `Offset`, `80/80`) | `{ count: 2, duration: 1.1, opacity: 65 }` |
| `addBehindLinePaintBlobs(comp, blobDefs, opts)` | Blob cat + satelit pop `0, 2, 4f` (`100%` ease) + ink boil | `{ blobDefs[], boilFps: 8, moveBehindLayer }` |
| `applyOrganicInkBoil(layer, opts)` | `Roughen Edges` + `Simple Choker` (lines vs blobs) | `{ isBlob, border, scale, choke, boilFps, boilSpeed }` |
| `applyPaperTextureOverlay(comp, textureItem, opts)` | `Motion Tile + Mirror Edges` + `Overlay 50%` | `{ paperHex, opacity: 50, grainPct: 6 }` |
| `createFake3DTextMorph(comp, wordA, wordB, opts)` | Precomp `Advanced 3D` per huruf, `1f` stagger, 1f `Source Text` swap | `{ fontSize: 170, extrusion: 120, spinDuration: 1.25, zPush: 250, zOvershoot: -30 }` |
| `addSurfaceOnlyShineAndGleam(comp, morphPrecomp, opts)` | `Extrusion=0` Track Matte + shine sweep + 4-pt Polystar (`25/65/116/24`) | `{ startTime, duration: 0.75, blurRadius: 9, gleamX, gleamY }` |

```javascript
AEStudio.setAestheticMode("MODE_TACTILE_VECTOR_CRAFT");
AEStudio.loadDepartments(["83"]);

var morph = AEStudio.LineBoilMorph.createFake3DTextMorph(comp, "VIBES", "CHILL", {
    startTime: 0.3, extrusion: 120, faceColor: "iceCyan", faceColorB: "amber"
});
AEStudio.LineBoilMorph.addSurfaceOnlyShineAndGleam(comp, morph.precomp, { startTime: 1.65 });
```

---

## Bukti Studi & Timestamp (`references/`)

| Sumber & URL | Timestamp | Teknik Terbukti | File Bukti |
| :--- | :--- | :--- | :--- |
| **Amin Ameri** — *How to Make Your Drawings Come to Life* (`https://www.youtube.com/watch?v=RRHtzgGwe9Q`, `184K` views, 46m) | `00:15`, `07:35`, `12:00` | Picasso one-line Bezier + `Velocity 10` continuous Trim | `references/A07_01_intro_picasso_00m15.png`, `references/A07_02_line_bezier_cam_07m35.png`, `references/A07_03_trim_graph_cont_12m00.png` |
| idem | `23:10`, `38:00`, `43:35` | Speed lines offset, `Roughen Edges + Simple Choker`, Text on Path | `references/A07_04_speed_lines_offset_23m10.png`, `references/A07_05_roughen_choker_38m00.png`, `references/A07_06_text_on_path_43m35.png` |
| **Amin Ameri** — *Smooth 3D Text Morph* (`https://www.youtube.com/watch?v=SXInx1rlxJI`, `287K` views) | `00:10`, `01:18`, `03:45` | Result + `Advanced 3D` `Extrusion 120` + continuous X-Rot graph | `references/A04_01_intro_result_00m10.png`, `references/A04_02_adv3d_extrusion_01m18.png`, `references/A04_03_graph_xrot_cont_03m45.png` |
| idem | `08:25`, `14:15` | `1f` stagger `Source Text` morph + `Extrusion=0` shine matte | `references/A04_04_source_text_morph_08m25.png`, `references/A04_05_surface_matte_shine_14m15.png` |
| **Amin Ameri** — *Line Animation Demo* (`g9jcY7tjofY`) | `00:02–00:08` | Paper texture + crimson/ochre/ivory ink blobs | `references/A09_01_t2_00m02.png`, `references/A09_02_t5_00m05.png`, `references/A09_03_t8_00m08.png` |

### Draw-on accent untuk lapisan cutout

`AEStudio.LineBoilMorph.createCutoutInkAccent(comp, bezierShape, {startTime: 0.15, duration: 0.6, boilFps: 8})` memakai jalur Trim Paths Dept 83 dalam ruang 2D, tanpa membuat kamera baru. Roughen Edges memakai evolusi yang sengaja diposterize 8–12 fps; comp tetap 30 fps (atau preset 60 yang sudah dipilih). Animasi alpha matte subjek tidak diganti. Cek `warnings`; jika Evolution tidak tersedia, hasilnya draw-on tanpa boil aktif. Tambahkan `addOffsetSpeedLines` hanya jika garis paralel benar-benar membantu arah gerak.

Referensi: [Amin Ameri](https://www.youtube.com/watch?v=RRHtzgGwe9Q&t=628s) 10:28 Trim Paths, 21:06 garis paralel (pemendekan 22:03–22:08), 37:16 Roughen Edges. Periksa edge serta stroke yang tetap dapat dibaca pada frame cepat.
