---
name: 11-camera-flythrough-portals
description: >-
  Department 11 of the AE Studio 40-Department Architecture (Division B — Camera, 3D Orbit & Transitions;
  DNA: STUDIO.X, jayd3nfx, SonduckFilm). Executes 3D Camera Z-Portal Fly-Throughs directly through text/logo/UI
  frames with automatic near-plane opacity fade, true cinematic Dolly-Zoom (Vertigo focal-length/Z lock),
  and optical 3D Depth-of-Field Rack Focus pulls.
---

# Department 11 — Camera Fly-Through, Portals & DOF Rack-Focus (`scripts/camera_flythrough_portals.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk transisi **terbang menembus huruf (mis. lubang huruf `O`/`A`), logo, atau bingkai UI** menuju scene berikutnya (`executeZPortalFlyThrough()`) — otomatis memudarkan portal sebelum menabrak bidang potong kamera!
- Pakai `AEStudio.CameraPortals.applyDollyZoomVertigo()` untuk momen drama/ketegangan psikologis (subjek tetap konstan ukurannya sementara latar belakang 3D memampat atau meluas secara dramatis!).
- Pakai `AEStudio.CameraPortals.animate3DDOFRackFocus()` untuk memindahkan fokus lensa optik secara halus dari elemen latar depan ke kartu/judul hero di belakangnya (atau sebaliknya).

### KAPAN DILARANG
- **DILARANG** menerbangkan kamera menembus layer portal tanpa fade-out pra-clip (layer akan berkedip kasar memenuhi seluruh layar dengan artefak piksel!).
- **DILARANG** memakai `Aperture > 280` pada teks kecil atau UI tipis (blur DOF ekstrem membuat teks terlihat rusak/burik).

---

## Parameter & Fungsi `.jsx` (`scripts/camera_flythrough_portals.jsx`)

| Fungsi | Parameter Kunci | Kurva Speed Graph | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.CameraPortals.executeZPortalFlyThrough(comp, rig, portalLyr, targetLyr, tStart, opts)` | `{ duration: 1.15, passThroughZ, rollTwistDeg: 18, autoRackFocus: true, aperture: 110 }` | `tunnelReveal` (`90/38`) | `STUDIO.X` (`QiZX4yIWCW0`) + `jayd3nfx` (`vcLa0U63l3s`) |
| `AEStudio.CameraPortals.applyDollyZoomVertigo(rig, tStart, dur, opts)` | `{ zoomFactor: 1.75 }` (`>1` compress BG, `<1` expand BG) | `studio` (`85/85`) | `SonduckFilm` (`gHbSaVMf7QA`) |
| `AEStudio.CameraPortals.animate3DDOFRackFocus(cam, fromLyr, toLyr, tStart, opts)` | `{ duration: 0.65, aperture: 140, blurLevel: 115 }` | `studio` (`85/85`) | `SonduckFilm` (`gHbSaVMf7QA`) |

```javascript
AEStudio.loadDept("11");

// 1. Fly camera right through hero title into next 3D scene + auto DOF rack-focus
AEStudio.CameraPortals.executeZPortalFlyThrough(comp, rig, heroTitleLayer, nextCardLayer, 2.2, {
    duration: 1.1, rollTwistDeg: 14, autoRackFocus: true, aperture: 120
});

// 2. Dramatic Vertigo Dolly-Zoom compressing 3D background depth
AEStudio.CameraPortals.applyDollyZoomVertigo(rig, 4.0, 1.5, { zoomFactor: 1.65 });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **STUDIO.X** | *Create a 3D Fly Through Text Effect* (`https://www.youtube.com/watch?v=QiZX4yIWCW0`) | `00:03`, `00:11` | Z-portal text fly-through + Camera DOF + Aperture pull | [QiZX4yIWCW0_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/11-camera-flythrough-portals/references/QiZX4yIWCW0_ref1_3s.png), [QiZX4yIWCW0_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/11-camera-flythrough-portals/references/QiZX4yIWCW0_ref2_11s.png) |
| **jayd3nfx** | *3D Eye Tunnel Transition Tutorial* (`https://www.youtube.com/watch?v=vcLa0U63l3s`) | `00:03`, `00:11` | Portal Z-dive dengan subtle Z-roll twist + smooth near-plane fade | [vcLa0U63l3s_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/11-camera-flythrough-portals/references/vcLa0U63l3s_ref1_3s.png), [vcLa0U63l3s_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/11-camera-flythrough-portals/references/vcLa0U63l3s_ref2_11s.png) |
| **SonduckFilm** | *Master Infinite Camera Movement With Motion Graphics* (`https://www.youtube.com/watch?v=gHbSaVMf7QA`) | `00:03`, `05:00` (`300s`) | Infinite Z-depth chaining, DOF Focus Distance rack-focus, dan multi-scene seamless linking | [gHbSaVMf7QA_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/11-camera-flythrough-portals/references/gHbSaVMf7QA_ref1_3s.png), [gHbSaVMf7QA_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/11-camera-flythrough-portals/references/gHbSaVMf7QA_ref2_11s.png) |
