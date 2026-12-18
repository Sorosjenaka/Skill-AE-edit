---
name: 29-sfx-layering-acoustic-transitions
description: >-
  Department 29 of the AE Studio 40-Department Architecture (Division F — VFX, Expressions, Textures & Audio;
  DNA: STUDIO.X, jayd3nfx, Bart_VFX). Builds studio acoustic polish natively in AE: 3-band impact SFX stacking
  (Sub + Mid + High Shimmer), Low-Pass muffled underwater music transitions (`ADBE Aud_HiLo` 18kHz -> 420Hz),
  decelerating micro-tick counter SFX sync (`u^2.2`), and dramatic Dead-Silence Drops (`Build -> Drop -> Hit`).
---

# Department 29 — Multi-Layer SFX & Acoustic Transitions (`scripts/sfx_layering_acoustic.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** memadukan modul ini bersama `Dept 09` agar audio tidak terasa tipis/kering:
  - Pakai `placeStackedImpactSFX()` untuk menumpuk 3 pita frekuensi (**Sub Drop + Mid Punch + High Shimmer**) tepat pada frame cut/slam penting.
  - Pakai `applyLowPassUnderwaterTransition()` (`ADBE Aud_HiLo` Low-Pass `420 Hz` + `-4.5 dB` ducking) saat transisi masuk ke flashback, teks fokus, atau *build-up* sebelum drop.
  - Pakai `syncMicroTickCounterSFX()` pada setiap animated number counter (`Dept 06`) agar suara detak melambat mengikuti kurva easing `fastOut` (`u^2.2`)!
  - Pakai `applyDeadSilenceDrop()` untuk memotong BGM total ke `-48 dB` selama `0.60–0.80s` tepat sebelum *reveal* besar (`Build -> Drop -> Hit`).

### KAPAN DILARANG
- **DILARANG** menumpuk 3 layer SFX sekaligus pada `0 dB` tanpa headroom (akan clipping di atas `-1.2 dBFS`!) — patuhi default `-1.5 dB / -3.5 dB / -7.0 dB`.
- **DILARANG** menempatkan tick counter secara seragam/metronom jika animasi angkanya memakai easing melambat — gunakan kurva `u^2.2` bawaan `syncMicroTickCounterSFX()`.

---

## Parameter & Fungsi `.jsx` (`scripts/sfx_layering_acoustic.jsx`)

| Fungsi | Parameter Kunci | Efek Audio AE Native | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.AudioStack.placeStackedImpactSFX(comp, tImpact, { subItem, midItem, highItem }, opts)` | `{ subDb: -1.5, midDb: -3.5, highDb: -7.0 }` | 3-band sample-aligned Audio Layers | `jayd3nfx` (`loRa7Q02kxI`) |
| `AEStudio.AudioStack.applyLowPassUnderwaterTransition(audioLyr, tStart, tEnd, opts)` | `{ muffledFreqHz: 420, rampSec: 0.35, duckDb: -4.5 }` | `ADBE Aud_HiLo` (Low Pass) + `Audio Levels` | `STUDIO.X` (`IuGziUqdHtI`) |
| `AEStudio.AudioStack.syncMicroTickCounterSFX(comp, tickItem, tStart, dur, opts)` | `{ tickCount: 11, db: -12.0 }` | Decelerating `u^2.2` micro-tick array | `Bart_VFX` (`5BUKcZuUNP4`) |
| `AEStudio.AudioStack.applyDeadSilenceDrop(bgmLyr, tSilStart, tHit, opts)` | `{ fadeOutSec: 0.08, fadeInSec: 0.04 }` | `-48 dB` total silence trough before hit | Studio Tension Arc Law |

```javascript
AEStudio.loadDept("29");

AEStudio.AudioStack.applyLowPassUnderwaterTransition(bgmLayer, 2.0, 3.6, { muffledFreqHz: 420 });
AEStudio.AudioStack.applyDeadSilenceDrop(bgmLayer, 5.15, 5.80);
AEStudio.AudioStack.syncMicroTickCounterSFX(comp, tickClip, 1.2, 1.4, { tickCount: 12 });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **STUDIO.X** | *3 Modern Music Transitions in AE 2026* (`https://www.youtube.com/watch?v=IuGziUqdHtI`) | `00:03`, `00:16` | Low-pass muffled filter sweep + smooth music transition ramps | [IuGziUqdHtI_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/29-sfx-layering-acoustic-transitions/references/IuGziUqdHtI_ref1_3s.png), [IuGziUqdHtI_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/29-sfx-layering-acoustic-transitions/references/IuGziUqdHtI_ref2_11s.png) |
| **jayd3nfx** | *Why Your Edits Don't FEEL Good Enough* (`https://www.youtube.com/watch?v=loRa7Q02kxI`) | `00:03`, `00:11` | Multi-layer SFX frequency stacking (sub/mid/air) & anticipation risers | [loRa7Q02kxI_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/29-sfx-layering-acoustic-transitions/references/loRa7Q02kxI_ref1_3s.png), [loRa7Q02kxI_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/29-sfx-layering-acoustic-transitions/references/loRa7Q02kxI_ref2_11s.png) |
| **Bart_VFX** | *This Transition Makes Your Edits 10x Better* (`https://www.youtube.com/watch?v=5BUKcZuUNP4`) | `00:03`, `00:43` | Acoustic micro-clicks, transition silence breathing, dan audio-visual momentum lock | [5BUKcZuUNP4_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/29-sfx-layering-acoustic-transitions/references/5BUKcZuUNP4_ref1_3s.png), [5BUKcZuUNP4_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/29-sfx-layering-acoustic-transitions/references/5BUKcZuUNP4_ref2_11s.png) |
