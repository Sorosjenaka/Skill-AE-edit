---
name: 07-backgrounds-textures-lighting
description: >-
  Department 07 of the AE Studio 10-Department Architecture (DNA: SonduckFilm, STUDIO.X, Bart_VFX).
  100% WINDOWS GPU-CUDA SAFE (ZERO ADBE Fractal Noise!). Builds Living Obsidian backdrops (Radial Ramp + 4ColorGradient
  Aurora + 6.5% Grid + Volumetric Spotlight), STUDIO.X Interactive `CC Ball Action` Dot-Matrix illuminated via `toComp()`
  cursor matte, SonduckFilm GPU-safe floating dust (`CC Ball Action` Scatter 900), Tapered Horizon Glow Arcs,
  Orbiting Glass Light Orbs, Bart_VFX Backlit Silhouette God Rays, Flickering Archival Exposure, and Hero Light Sweeps.
---

# Department 07 — Backgrounds, Textures & Lighting (`backgrounds_textures_lighting.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** di setiap komposisi agar tidak pernah ada latar polos datar (`#000000` atau solid mati).
- Pakai `createLivingObsidian(comp, { accentColor })` sebagai **latar default SaaS/Web3/Tech dark-mode** (2D locked -> bebas celah pinggir saat kamera 3D bergerak!).
- Pakai `createInteractiveDotMatrix(comp, { cursorLayerName })` (**DNA STUDIO.X `zmADBEcBbgA`**) saat membuat **scene interaktif SaaS dengan kursor 2D/3D** — grid titik `CC Ball Action` (`26%` base) menyala tepat di sekitar posisi kursor secara live via `toComp()`!
- Pakai `createOrbitingGlassLightOrbs()` (**DNA STUDIO.X `71_onM_Fgfs`**) langsung di belakang kartu **Refractive Liquid Glass** (Dept 04) agar pembiasan lensa & tepi kaca menangkap gradien cahaya bergerak (`iceCyan` + `amber`)!
- Pakai `createGPUAmbientParticles()` (**DNA SonduckFilm `2xXl_vFoRcM`**) untuk **debu/atmosfer melayang 100% GPU-CUDA safe** (`CC Ball Action` Scatter `900`, `time * 20` — menggantikan Fractal Noise & Trapcode Particular!).
- Pakai `createTaperedHorizonGlowArc()` untuk **backdrop sinematik sci-fi / peluncuran produk ("Explore The Future")**.
- Pakai `addBacklitGodRays()` pada siluet bangunan/karakter di depan matahari (`Bart_VFX psfFQX9HIFk`), dan `applyFlickeringArchivalBackdrop()` untuk latar dokumenter gelap berkedip (`Exposure -4.5 + wiggle(10,1)`).

### KAPAN DILARANG
- **HARAM MUTLAK memakai `ADBE Fractal Noise`** di Windows AE 2026 GPU CUDA (memicu scanline merah korup VRAM — diblokir di `AEStudio.addEffect()`!).
- **DILARANG** memakai `#FFFFFF` murni pada backdrop light-mode (wajib `#ECEEF1` / `#EBECEF` agar Glow Threshold `100%` tidak membakar latar — Hukum SonduckFilm!).
- **DILARANG** memasang opacity grid latar `> 10%` pada scene penuh teks/UI (jaga `5%–8%` agar negative space tetap tenang).

---

## Parameter & Fungsi `.jsx` (`backgrounds_textures_lighting.jsx`)

| Fungsi | Parameter Kunci | GPU CUDA Status | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.Backdrop.createLivingObsidian(comp, opts)` | `{ accentColor, auroraOpacity: 32, gridOpacity: 6.5, spotlightOpacity: 14 }` | 100% Safe (`Ramp`, `4CG`, `Grid`, `CC RFB`) | `SonduckFilm` + `STUDIO.X` |
| `AEStudio.Backdrop.createInteractiveDotMatrix(comp, opts)` | `{ accentColor, gridSpacing: 4, ballSize: 31, baseOpacity: 26, cursorLayerName }` | 100% Safe (`CC Ball Action` + `toComp()` Matte) | `STUDIO.X` (`zmADBEcBbgA`) |
| `AEStudio.Backdrop.createGPUAmbientParticles(comp, opts)` | `{ scatter: 900, gridSpacing: 33, ballSize: 6, driftSpeed: 20 }` | 100% Safe (Zero Fractal Noise!) | `SonduckFilm` (`2xXl_vFoRcM`, `Br_BS5I4E9Y`) |
| `AEStudio.Backdrop.createTaperedHorizonGlowArc(comp, opts)` | `{ diameter: 1680, arcPct: 28, accentColor: "amber" }` | 100% Safe (`Taper 100%` + `CC RFB 70` + `Tritone`) | `SonduckFilm` (`2xXl_vFoRcM`) |
| `AEStudio.Backdrop.createOrbitingGlassLightOrbs(comp, opts)` | `{ colorA: "iceCyan", colorB: "amber", orbSize: 340, opacity: 78 }` | 100% Safe (`Box Blur 48` + Native 3-Stack Glow) | `STUDIO.X` (`71_onM_Fgfs`) |
| `AEStudio.Backdrop.addBacklitGodRays(comp, silLyr, sunXY, opts)` | `{ amount: 80, maskRadius: 420 }` (`CC RFB Brightest`) | 100% Safe | `Bart_VFX` (`psfFQX9HIFk`) |
| `AEStudio.Backdrop.applyFlickeringArchivalBackdrop(lyr, opts)` | `{ exposure: -4.5, freq: 10, amp: 1.0 }` | 100% Safe | `Bart_VFX` (`PbBBClzQDUE`) |
| `AEStudio.Backdrop.addHeroLightSweep(layer, opts)` | `{ startSec, durationSec: 0.85, direction: -30, width: 95 }` | 100% Safe | `SonduckFilm` |

```javascript
AEStudio.loadDept("07");

// 1. Living Obsidian default + floating GPU-safe dust
AEStudio.Backdrop.createLivingObsidian(comp, { accentColor: "iceCyan", gridOpacity: 6.5 });
AEStudio.Backdrop.createGPUAmbientParticles(comp, { opacity: 34, ballSize: 6 });

// 2. Atau Interactive Dot-Matrix yang menyala mengikuti kursor 3D secara otomatis:
AEStudio.Backdrop.createInteractiveDotMatrix(comp, {
    accentColor: "cobalt", cursorLayerName: "UI_CURSOR_3D", spotRadius: 210
});
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **SonduckFilm** | *Make Cinematic Motion Graphics With Light* (`https://www.youtube.com/watch?v=2xXl_vFoRcM`) | `00:09.5` | Volumetric cone (`CC RFB Brightest 96.4`), `CC Ball Action` dust (`Spacing 33 / Scatter 900`), horizon glow arc | [sonduck_2xXl_vFoRcM_t00m09s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/sonduck_2xXl_vFoRcM_t00m09s.png) |
| **SonduckFilm** | *5 Hyper-Cinematic Effects* (`https://www.youtube.com/watch?v=8oVLS0ZlKC4`) | `00:05.2` | Motion-splitting liquid light funnel (`Gaussian Vertical 103.6` + `Glo2 Thresh 100% / R331` + `CC RFB Darkest 95`) | [sonduck_8oVLS0ZlKC4_t00m05s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/sonduck_8oVLS0ZlKC4_t00m05s.png) |
| **STUDIO.X** | *Interactive Backgrounds & 3D Glass Cursors* (`https://www.youtube.com/watch?v=zmADBEcBbgA`) | `00:02.0`, `00:05.5` | `CC Ball Action` Dot-Matrix (`Spacing 4, Size 31, Base 26%`) + cursor-tracked spotlight glow | [studiox_zmADBEcBbgA_t00m02s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/studiox_zmADBEcBbgA_t00m02s.png), [studiox_zmADBEcBbgA_t00m05s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/studiox_zmADBEcBbgA_t00m05s.png) |
| **STUDIO.X** | *Turn ANY Shape/Logo Into 3D* (`https://www.youtube.com/watch?v=K6LuM95MtJw`) | `00:11.0` | `ADBE 4ColorGradient` Obsidian-Violet-Cobalt stage + 3-Point Spotlights (`365%/220%/280%`) | [studiox_K6LuM95MtJw_t00m11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/studiox_K6LuM95MtJw_t00m11s.png) |
| **Bart_VFX** | *Eye-Catching 3D Scenes* & *Stop Making Flat Edits* (`I5_TTAhPrxI`, `nLrhFft-lS8`) | `00:18.8`, `10:50.0` | Atmospheric blue-shadow unification, backlit god rays, living `posterizeTime` grunge texture | [bartvfx_I5_TTAhPrxI_t00m19s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/bartvfx_I5_TTAhPrxI_t00m19s.png), [bartvfx_nLrhFft-lS8_t10m50s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/07-backgrounds-textures-lighting/references/bartvfx_nLrhFft-lS8_t10m50s.png) |
