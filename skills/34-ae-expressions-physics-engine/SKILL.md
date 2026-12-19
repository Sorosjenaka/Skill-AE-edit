---
name: 34-ae-expressions-physics-engine
description: >-
  Department 34 of the AE Studio 40-Department Architecture (Division F — VFX, Expressions, Textures & Audio;
  DNA: Bart_VFX, Bricks). Battle-tested After Effects JavaScript Expression library ready for direct injection:
  Ease-Out Damped Inertial Bounce (`amp/freq/decay`), Snappy Elastic Spring, `valueAtTime()` Whip Delay Trails,
  `loopOut()`, Smooth Formatted Number Counters (supporting >1M multipliers), and Organic Anti-Dead-Frame Hover Drift.
---

# Department 34 — AE Expressions & Physics Engine (`scripts/ae_expressions_physics.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** memanggil fungsi injeksi dari modul ini daripada menulis string ekspresi AE mentah berulang-ulang (mencegah typo sintaks ES3/JavaScript yang bikin AE memunculkan banner error kuning!).
- Pakai `injectInertialBounce()` untuk pantulan mendarat halus berperedam eksponensial (UI cards, ikon, pin peta, shape morphs).
- Pakai `injectElasticSpring()` untuk pantulan cepat & kenyal ala pop-up/badge Apple (`freq: 2.8, decay: 5.2`).
- Pakai `injectWhipDelayTrail()` (`valueAtTime`) untuk membuat 3–8 elemen mengikuti 1 layer pemimpin dengan jeda otomatis 3–4 frames tanpa keyframe ulang!
- Pakai `injectSmoothFormattedCounter()` untuk angka metrik yang bersih dengan pemisah ribuan, prefix (`\$`), suffix (`%`/`M`), desimal, dan multiplier `>1,000,000` (anti batas limit Slider Control 1M!).

### KAPAN DILARANG
- **DILARANG** memasang `injectInertialBounce()` pada layer kamera 3D (kamera memantul balik terasa mabuk!) — gunakan hanya pada UI/teks/objek/ikon!
- **DILARANG** menyalakan Motion Blur pada Text Layer yang memakai `injectSmoothFormattedCounter()` (angka yang berubah tiap frame tidak perlu motion blur agar tetap tajam!).

---

## Parameter & Fungsi `.jsx` (`scripts/ae_expressions_physics.jsx`)

| Fungsi | Parameter Kunci | Ekspresi AE Dihasilkan | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.Expressions.injectInertialBounce(prop, opts)` | `{ amp: 0.045, freq: 1.9, decay: 3.2, timeMax: 2.5 }` | `velocityAtTime * sin / exp * easeOut` | `Bart_VFX` (`JgQrFKR6LGk`) + `Bricks` |
| `AEStudio.Expressions.injectElasticSpring(prop, opts)` | `{ amp: 0.075, freq: 2.8, decay: 5.2 }` | High-frequency damped UI spring | `Bart_VFX` (`Zg4QAyt-izY`) |
| `AEStudio.Expressions.injectWhipDelayTrail(prop, leaderName, delayF, chain)` | `delayFrames: 3`, `propChainStr: "transform.position"` | `leader.prop.valueAtTime(time - delay)` | `Bart_VFX` (`DZ8wARtYT1A`) |
| `AEStudio.Expressions.injectLoopOut(prop, mode, numKeys)` | `"cycle" \| "pingpong" \| "offset" \| "continue"` | `loopOut(...)` | Core AE |
| `AEStudio.Expressions.injectSmoothFormattedCounter(txtProp, sldLyr, opts)` | `{ effectName, prefix, suffix, decimals, multiplier, thousandsSep }` | Regex thousands-separated live metric | Core AE + `Bricks` |
| `AEStudio.Expressions.injectOrganicHoverDrift(prop, ampPx, freqHz, is3D)` | `ampPx: 8, freqHz: 0.45` | Smooth sin/cos anti dead-frame hover | Core AE |

```javascript
AEStudio.loadDept("34");

AEStudio.Expressions.injectInertialBounce(card.transform.scale, { amp: 0.04, freq: 1.9, decay: 3.2 });
AEStudio.Expressions.injectWhipDelayTrail(card2.transform.position, card1.name, 4, "transform.position");
AEStudio.Expressions.injectSmoothFormattedCounter(numTxt.property("ADBE Text Properties").property("ADBE Text Document"), ctrlNull.name, {
    effectName: "Counter_Value", prefix: "$", suffix: "+", decimals: 0, multiplier: 1000
});
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bart_VFX** | *Every Editor Uses that Bounce Effect* (`https://www.youtube.com/watch?v=JgQrFKR6LGk`) | `00:03`, `00:11` | Inertial bounce expression (`amp/freq/decay`) dengan decay bersih anti-cut | [JgQrFKR6LGk_ref1_3s.png](references/JgQrFKR6LGk_ref1_3s.png), [JgQrFKR6LGk_ref2_11s.png](references/JgQrFKR6LGk_ref2_11s.png) |
| **Bart_VFX** | *Smooth Movement + Bounce = Insane Edits* (`https://www.youtube.com/watch?v=Zg4QAyt-izY`) | `00:03`, `00:23` | Kombinasi Speed Graph `fastOut` + elastic spring settle untuk UI mulus | [Zg4QAyt-izY_ref1_3s.png](references/Zg4QAyt-izY_ref1_3s.png), [Zg4QAyt-izY_ref2_11s.png](references/Zg4QAyt-izY_ref2_11s.png) |
| **Bart_VFX** | *Your animations don't feel smooth? Watch This.* (`https://www.youtube.com/watch?v=DZ8wARtYT1A`) | `00:03`, `00:52` | Follow-through delay (`valueAtTime`) & organic continuous drift | [DZ8wARtYT1A_ref1_3s.png](references/DZ8wARtYT1A_ref1_3s.png), [DZ8wARtYT1A_ref2_11s.png](references/DZ8wARtYT1A_ref2_11s.png) |

---

## Smart-Merge Upgrade `v5.0` — Amin Ameri & Analog Film Expression Helpers

| Fungsi Baru (`AEStudio.Expressions.*`) | Ekspresi / Fungsi | Sumber & Bukti (`references/`) |
| :--- | :--- | :--- |
| `offsetLayerTiming(layers, frameDelay)` | Menggeser `startTime` berurutan (`0, 1, 2, 3f` cascade) | `t32WFFNXpqE` (`04:55`) — `A06_04_offset_cascade_04m55.png` |
| `injectVolumePreservingSquashStretch(scaleProp, opts)` | `[s, 200 - s]` menjaga volume/area | `t32WFFNXpqE` (`04:55`) |
| `injectPosterizedBoilExpr(prop, fps, speed)` | `posterizeTime(fps); time * speed;` | `FSSn4qT_Rog` (`01:50`) |
| `injectPosterizedRandomExpr(prop, fps, maxVal)` | `posterizeTime(fps); random(0, maxVal);` | `FSSn4qT_Rog` (`02:43`) |
| `injectDashOffsetSyncExpr(dashOffsetProp, leader, slider, sign)` | Sinkronisasi Dash Offset ring ke `-logoX` / Slider | `PiSxftDea4w` (`05:05`) — `A01_03_null_rig_RL_05m05.png` |
| `injectSliderSpinRig(targetPosProp, ctrl, slider, scale)` | Master Slider mengontrol offset horizontal Fake-3D | `PiSxftDea4w` (`05:05`) — `A01_03_null_rig_RL_05m05.png` |
| `injectGateJitterWiggle(prop, fps, freq, amp)` | `posterizeTime(fps); wiggle(freq, amp);` | `FSSn4qT_Rog` (`10:02`) |

### Gerak mikro pada cutout ilustrasi

`AEStudio.Expressions.rigLivingCutout(comp, [{layer: torso, breathPct: [0.6, 1.5]}, {layer: hair, offsetPx: [1.4, 0.8], rotationDeg: 1.3, phase: 0.7}], {start: 0, period: 4})` menggerakkan setiap bagian secara berulang tanpa mengubah pose pada batas loop. Pisahkan potongan alfa, isi area di balik siluet, dan letakkan anchor pada sendi sebelum merig. Gerak menambah animasi/keyframe yang sudah ada tetapi menolak menimpa expression lama. Paduan yang halus biasanya lebih baik daripada menyalakan semua saluran.

Puppet hanya memakai `pins: [{position: existingPinPosition, offsetPx: [1, 2], optional: true}]` pada layer yang sudah mempunyai pin; kalau properti opsional tidak dikenali, cek `warnings` dan pertahankan fallback transform. Untuk CC Bend It atau Turbulent Displace yang dipasang manual dan sudah dicek margin, teruskan `bend: {amount: bendProperty, degrees: 1.2}` atau `turbulence: {amount: amountProperty, maxDeltaPx: 2}`; fungsi menggerakkan properti asli yang dimiliki layer tersebut. Tool ini tidak menambah Mesh Warp secara otomatis atau menjamin tidak ada robekan alpha. Periksa pose diam dan ekstrem, pin latar yang tetap, dan garis sambungan crop pada render uji host.
