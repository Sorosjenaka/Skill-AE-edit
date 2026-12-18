---
name: 14-velocity-speedramp-timeremap
description: >-
  Department 14 of the AE Studio 40-Department Architecture (Division B — Camera, 3D Orbit & Transitions;
  DNA: STUDIO.X, jayd3nfx). Builds AE 2026 safe Time-Remapping velocity speed-ramps (slow anticipation ->
  beat-locked fast snap -> Pixel Motion slow-mo settle), forward-reverse bounce edits, ADBE Echo ghost
  motion trails, and selective 12fps/15fps Posterize Time stylistic accents.
---

# Department 14 — Velocity Speed-Ramp, Time-Remap & Trails (`scripts/velocity_speedramp_timeremap.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk klip aksi, *sakuga*, *Veo 3.1*, atau *B-roll* yang harus diikat tepat pada ketukan musik (*beat-locked velocity edit*): lambat penuh antisipasi -> melesat cepat di frame beat -> mendarat mulus dengan `FrameBlendingType.PIXEL_MOTION`.
- Pakai `AEStudio.VelocityRamp.applyReverseBounceLoop()` untuk efek *rewind snap* singkat di puncak irama musik (*TikTok/AMV velocity bounce*).
- Pakai `AEStudio.VelocityRamp.applyEchoMotionTrail()` untuk jejak gerak berlapis (`ADBE Echo`, *Composite in Back*) pada subjek bergerak cepat.
- Pakai `AEStudio.VelocityRamp.applyStylizedPosterizeAccent(layer, 12)` untuk sentuhan *12fps anime/editorial stop-motion* yang disengaja di atas komposisi `60fps`/`24fps`.

### KAPAN DILARANG
- **DILARANG KERAS** menghapus semua keyframe `ADBE Time Remapping` (`while (numKeys > 0) removeKey(1)`) — di AE 2026 itu langsung mematikan Time Remapping! Selalu pakai helper `_safeSetTimeRemapKeys()` di modul ini (tambahkan key baru dulu, baru pangkas trailing key default).
- **DILARANG** memasang `applyVelocitySpeedRamp()` pada Shape/Text Layer biasa (harus Pre-Comp atau Video Footage!).
- **DILARANG** memasang `Posterize Time 12fps` pada seluruh Master Comp jika ada animasi kamera 3D mulus — pasang hanya pada layer subjek/aksen spesifik!

---

## Parameter & Fungsi `.jsx` (`scripts/velocity_speedramp_timeremap.jsx`)

| Fungsi | Parameter Kunci | Efek & Blending | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.VelocityRamp.applyVelocitySpeedRamp(layer, beatTime, opts)` | `{ srcStart, srcBeat, snapAdvanceSrc: 1.15, snapDuration: 0.28, settleRate: 0.35, withSnapBlur: true }` | `ADBE Time Remapping` + `PIXEL_MOTION` + `CC Radial Fast Blur` | `STUDIO.X` (`26_0KahdQ2k`) + `jayd3nfx` (`QgO0KZxEW5o`) |
| `AEStudio.VelocityRamp.applyReverseBounceLoop(layer, tTrigger, opts)` | `{ rewindDur: 0.24, rewindSrcSpan: 0.65, srcAtTrigger }` | `ADBE Time Remapping` `whip` curve + `PIXEL_MOTION` | `jayd3nfx` (`RTNz9jjf17Y`) |
| `AEStudio.VelocityRamp.applyEchoMotionTrail(layer, opts)` | `{ frameSpacing: 2, numEchoes: 5, startIntensity: 0.72, decay: 0.65, operator: 6 }` | `ADBE Echo` (Composite in Back) | `jayd3nfx` (`QgO0KZxEW5o`) |
| `AEStudio.VelocityRamp.applyStylizedPosterizeAccent(layer, targetFps)` | `targetFps: 12 \| 15` | `ADBE Posterize Time` | Studio Anime/Editorial |

```javascript
AEStudio.loadDept("14");

// 1. Beat-locked velocity speed-ramp on footage or pre-comp at t = 1.60s
AEStudio.VelocityRamp.applyVelocitySpeedRamp(actionFootageLayer, 1.60, {
    snapAdvanceSrc: 1.2, snapDuration: 0.26, settleRate: 0.35, withSnapBlur: true
});

// 2. Translucent Echo ghost trails + 12fps anime stutter accent on hero layer
AEStudio.VelocityRamp.applyEchoMotionTrail(heroActionPrecomp, { numEchoes: 5, decay: 0.66 });
AEStudio.VelocityRamp.applyStylizedPosterizeAccent(chainOverlayLayer, 12);
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **STUDIO.X** | *This Speed Ramp Effect Makes Your Videos Look INSANE* (`https://www.youtube.com/watch?v=26_0KahdQ2k`) | `00:03`, `00:11` | Time Remapping Speed Graph spike + Pixel Motion optical flow + radial blur burst | [26_0KahdQ2k_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/14-velocity-speedramp-timeremap/references/26_0KahdQ2k_ref1_3s.png), [26_0KahdQ2k_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/14-velocity-speedramp-timeremap/references/26_0KahdQ2k_ref2_11s.png) |
| **jayd3nfx** | *TikTok Style Velocity Edit Tutorial* (`https://www.youtube.com/watch?v=QgO0KZxEW5o`) | `00:03`, `00:11` | Beat-locked velocity curve (slow anticipation -> snap -> smooth settle) + echo trails | [QgO0KZxEW5o_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/14-velocity-speedramp-timeremap/references/QgO0KZxEW5o_ref1_3s.png), [QgO0KZxEW5o_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/14-velocity-speedramp-timeremap/references/QgO0KZxEW5o_ref2_11s.png) |
| **jayd3nfx** | *Time Remap w/ Reverse Edit Tutorial* (`https://www.youtube.com/watch?v=RTNz9jjf17Y`) | `00:00–00:25` | Forward-to-reverse Time Remapping keyframe bounce loop | *Dossier studied (`_training_dossiers/RTNz9jjf17Y.json`)* |
