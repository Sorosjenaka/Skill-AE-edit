---
name: 16-3d-extruded-text-titles
description: >-
  Department 16 of the AE Studio 40-Department Architecture (Division C — Fonts, 3D Titles & Captions;
  DNA: SonduckFilm, STUDIO.X). Builds true extruded 3D metallic typography using mandatory Pre-Comp Isolation
  (`renderer = "ADBE Advanced 3d"`, `ADBE Extrsn Depth`, `ADBE Bevel Styles`, `ADBE Bevel Depth`, 3-Point
  Specular Lighting + Orbit Camera) dropped into a Classic 3D Master Comp so 16-bit Multi-Glow & Film Grain stay intact.
---

# Department 16 — True 3D Extruded Text & Titles (`scripts/extruded_3d_titles.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk hero title bervolume 3D nyata (judul opening film/brand, headline SaaS 3D metalik/kaca, angka KPI berketebalan 3D) yang harus menangkap pantulan *specular light* dari 3-Point Spotlight.
- **WAJIB MENGGUNAKAN POLA PRE-COMP ISOLATION**: `createExtruded3DTitle()` otomatis membuat Pre-Comp khusus ber-renderer `"ADBE Advanced 3d"` (fallback `"ADBE Picasso"`/C4D) lalu memasukkannya ke Master Comp (`Classic 3D`) sehingga *Master Adjustment Layer* (`ADBE Glo2`, `Noise`, `Vignette`, Blend Mode, Track Matte) tetap bekerja 100%!

### KAPAN DILARANG
- **DILARANG KERAS** mengganti renderer **Master Comp** menjadi `Advanced 3D` / `Cinema 4D` — akan menonaktifkan Track Matte, Blend Mode, dan sebagian efek finishing di Master Comp!
- **DILARANG** mengaktifkan `Collapse Transformations` (`*`) pada layer host Pre-Comp 3D di Master Comp — itu akan merusak isolasi renderer.
- **DILARANG** memberi `extrusionDepth > 90` pada kalimat panjang (> 3 kata) karena kedalaman ekstrusi akan menumpuk dan menghancurkan keterbacaan huruf.

---

## Parameter & Fungsi `.jsx` (`scripts/extruded_3d_titles.jsx`)

| Fungsi | Parameter Kunci | Renderer & Material | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.Text3D.createExtruded3DTitle(masterComp, textStr, opts)` | `{ fontSize: 156, extrusionDepth: 46, bevelStyle: 2, bevelDepth: 6, metal: 85, faceColor: "offWhite", sideColor, accentColor, startOrbitY: -28, endOrbitY: 10, withGlow: true }` | Pre-Comp `"ADBE Advanced 3d"` + 3-Point Lighting (`Key Spot 145%`, `Accent Rim Point 165%`, `Ambient 34%`) | `SonduckFilm` (`eoBEBx1PbS4`, `Z8uFxVDFsAY`) + `STUDIO.X` (`rTI7nu1bUMA`) |

```javascript
AEStudio.loadDept("16");

// True 3D Extruded Title safely isolated from Classic 3D Master Comp!
var hero3D = AEStudio.Text3D.createExtruded3DTitle(comp, "OPTIMUM", {
    inPoint: 0.2,
    outPoint: 3.4,
    fontSize: 164,
    extrusionDepth: 52,
    bevelStyle: 3, // Convex Bevel
    bevelDepth: 7,
    metal: 90,
    faceColor: "offWhite",
    sideColor: "obsidianElevated",
    accentColor: "iceCyan",
    startOrbitY: -30,
    endOrbitY: 12,
    withGlow: true
});
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **SonduckFilm** | *Create Ultra 3D Typography in the NEW After Effects Update* (`https://www.youtube.com/watch?v=eoBEBx1PbS4`) | `00:03`, `00:11` | Advanced 3D renderer, material specular/metalness + 3-point lighting untuk 3D hero titles | [eoBEBx1PbS4_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/16-3d-extruded-text-titles/references/eoBEBx1PbS4_ref1_3s.png), [eoBEBx1PbS4_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/16-3d-extruded-text-titles/references/eoBEBx1PbS4_ref2_11s.png) |
| **STUDIO.X** | *AFTER EFFECTS JUST CHANGED 3D TEXT FOREVER! Apply ANY Material!* (`https://www.youtube.com/watch?v=rTI7nu1bUMA`) | `00:03`, `00:11` | Ekstrusi teks Advanced 3D + bevel cahaya rim + orbit kamera halus | [rTI7nu1bUMA_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/16-3d-extruded-text-titles/references/rTI7nu1bUMA_ref1_3s.png), [rTI7nu1bUMA_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/16-3d-extruded-text-titles/references/rTI7nu1bUMA_ref2_11s.png) |
| **SonduckFilm** | *Make The Best 3D Text Designs in After Effects* (`https://www.youtube.com/watch?v=Z8uFxVDFsAY`) | `00:03`, `00:55`, `02:44` (`164s`) | `ADBE Extrsn Depth`, `ADBE Bevel Depth`, pewarnaan sisi (`Side Fill Color`) + animasi scale & rotasi 3D | [Z8uFxVDFsAY_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/16-3d-extruded-text-titles/references/Z8uFxVDFsAY_ref1_3s.png), [Z8uFxVDFsAY_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/16-3d-extruded-text-titles/references/Z8uFxVDFsAY_ref2_11s.png) |
