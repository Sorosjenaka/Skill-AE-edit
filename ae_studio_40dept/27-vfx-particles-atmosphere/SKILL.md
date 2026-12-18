---
name: 27-vfx-particles-atmosphere
description: >-
  Department 27 of the AE Studio 40-Department Architecture (Division F — VFX, Expressions, Textures & Audio;
  DNA: jayd3nfx, SonduckFilm). Builds 100% plugin-free true 3D camera-aware particles using native AE
  `CC Particle World` (automatically disabling debug grid/horizon/axis and pre-rolling startTime by -3.5s
  so Frame 0 is already richly populated!): 3D Ambient Dust, Rising Embers, and Soft Depth Bokeh Orbs.
---

# Department 27 — Native 3D Particles & Atmospheric Bokeh (`scripts/vfx_particles_atmosphere.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk menambah ruang napas atmosferik 3D di atas latar gelap obsidian (`create3DAmbientDustField`), percikan api/energi naik (`createRisingEmbersField`), atau *foreground/background bokeh orbs* (`create3DBokehOrbsLayer`).
- Semua layer partikel di modul ini **otomatis pre-roll `-3.5s`** agar di Frame `0.00s` partikel sudah tersebar organik (bukan baru lahir dari titik tengah!) dan **otomatis mematikan Grid/Axis/Horizon debug** bawaan `CC Particle World`!
- Layer `CC Particle World` **TIDAK perlu dinyalakan 3D switch-nya** karena `CC Particle World` secara internal sudah membaca 3D Camera milik komposisi!

### KAPAN DILARANG
- **DILARANG** memanggil plugin berbayar `Trapcode Particular` (tidak terinstal di sistem user) — gunakan `CC Particle World` native di modul ini.
- **DILARANG** membiarkan `Birth Rate > 6.0` pada ambient dust (akan terlihat seperti salju berantakan dan bikin teks sulit dibaca!).

---

## Parameter & Fungsi `.jsx` (`scripts/vfx_particles_atmosphere.jsx`)

| Fungsi | Parameter Kunci | Mode `CC Particle World` | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.Particles3D.create3DAmbientDustField(comp, opts)` | `{ birthRate: 1.6, birthSize: 0.016, accentColor, opacity: 65 }` | Pre-roll `-3.5s`, `Faded Sphere`, `Twirl`, `SCREEN` | `jayd3nfx` (`cX3Mnao6JJY`) |
| `AEStudio.Particles3D.createRisingEmbersField(comp, opts)` | `{ birthRate: 2.8, birthColor: "amber", deathColor: "crimson", opacity: 84 }` | Pre-roll `-3.0s`, `Fire`, negative gravity `-0.18`, `ADD` + Glow | `SonduckFilm` (`3qtxzm-INHI`) |
| `AEStudio.Particles3D.create3DBokehOrbsLayer(comp, opts)` | `{ birthRate: 0.45, birthSize: 0.14, blurPx: 24, opacity: 36 }` | Large soft `Faded Sphere` + `Gaussian Blur 2` + `SCREEN` | `SonduckFilm` (`kNXOtMNYcM4`) |

```javascript
AEStudio.loadDept("27");

AEStudio.Particles3D.create3DAmbientDustField(comp, { accentColor: "iceCyan", opacity: 60 });
AEStudio.Particles3D.create3DBokehOrbsLayer(comp, { accentColor: "cobalt", blurPx: 26, opacity: 32 });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **jayd3nfx** | *3D Cuboid Transition + Animated Particles* (`https://www.youtube.com/watch?v=cX3Mnao6JJY`) | `00:03`, `03:52` (`232s`) | `CC Particle World` camera-aware 3D dust motes synced to 3D camera moves | [cX3Mnao6JJY_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/27-vfx-particles-atmosphere/references/cX3Mnao6JJY_ref1_3s.png), [cX3Mnao6JJY_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/27-vfx-particles-atmosphere/references/cX3Mnao6JJY_ref2_11s.png) |
| **SonduckFilm** | *Visual Motion Graphics With Light & Physics* (`https://www.youtube.com/watch?v=3qtxzm-INHI`) | `00:03`, `04:20` | Glowing depth particles, `CC Ball Action` / particle light interplay, Camera Lens Blur | [3qtxzm-INHI_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/27-vfx-particles-atmosphere/references/3qtxzm-INHI_ref1_3s.png), [3qtxzm-INHI_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/27-vfx-particles-atmosphere/references/3qtxzm-INHI_ref2_11s.png) |
| **SonduckFilm** | *Next-Gen Motion Graphics with 3D Physics* (`https://www.youtube.com/watch?v=kNXOtMNYcM4`) | `00:03`, `02:52` | Atmospheric 3D foreground/background depth layering & bokeh separation | [kNXOtMNYcM4_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/27-vfx-particles-atmosphere/references/kNXOtMNYcM4_ref1_3s.png), [kNXOtMNYcM4_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/27-vfx-particles-atmosphere/references/kNXOtMNYcM4_ref2_11s.png) |
