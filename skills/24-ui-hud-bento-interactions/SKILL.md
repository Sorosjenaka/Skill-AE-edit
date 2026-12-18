---
name: 24-ui-hud-bento-interactions
description: >-
  Department 24 of the AE Studio 40-Department Architecture (Division E — UI Mockups, Node Flows, Talking-Head & Data;
  DNA: STUDIO.X, Bart_VFX). Builds staggered 3D Bento Grid cascades, Apple/SaaS 3D Glass Toggle Switches with inertial
  thumb glide & bounce, live Search Bar typing widgets with blinking caret expressions and vector magnifier icons,
  and razor-sharp vector cursor flight + click depression + expanding ripple animations.
---

# Department 24 — UI HUD, Bento Cascade & Interactive Widgets (`scripts/ui_hud_bento_interactions.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk seluruh adegan **SaaS product demo, Bento dashboard cascade, interaksi toggle ON/OFF, live search bar typing, dan klik kursor taktil**.
- Pakai `buildBentoMultiCardCascade()` saat menampilkan **2–6 kartu fitur dalam grid Bento seragam** dengan stagger 4 frames + zero Z-fighting (`Z: -3`).
- Pakai `create3DGlassToggleSwitch()` untuk tombol saklar 3D taktil (*track* berubah warna ke aksen + *knob* meluncur dengan squash-stretch & Bricks bounce).
- Pakai `createLiveSearchBarTyping()` untuk kotak pencarian interaktif ber-ekspresi ketikan karakter-per-karakter + kursor berkedip + ikon kaca pembesar vektor bersih (ZERO emoji!).
- Pakai `createCursorClickInteraction()` untuk mengarahkan kursor vektor tajam melengkung ke tombol target -> animasi tekan `82%` -> riak lingkaran aksen!

### KAPAN DILARANG
- **DILARANG** memakai emoji kaca pembesar `🔍` atau emoji tangan `👆` — seluruh ikon & kursor wajib 100% vector path presisi!
- **DILARANG** memunculkan semua kartu Bento secara bersamaan di frame yang sama (wajib stagger `3–5 frames`).

---

## Parameter & Fungsi `.jsx` (`scripts/ui_hud_bento_interactions.jsx`)

| Fungsi | Parameter Kunci | Fitur Utama | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.UIInteractions.buildBentoMultiCardCascade(comp, cols, rows, cardsSpec, tStart, opts)` | `cardsSpec: [{ title, sub, col?, row?, colSpan?, accent? }]`, `{ staggerFrames: 4, gutter: 24 }` | Safe-Margin auto grid + 3D Z-separated child labels | `Bart_VFX` (`PInsfrmov2s`) |
| `AEStudio.UIInteractions.create3DGlassToggleSwitch(comp, tFlip, opts)` | `{ width: 240, height: 124, onColor: "emerald", flipDuration: 0.42 }` | Track color morph + Knob squash-stretch + Inertial Bounce | `STUDIO.X` (`7F6U7hACnO4`) |
| `AEStudio.UIInteractions.createLiveSearchBarTyping(comp, queryStr, tStart, opts)` | `{ width: 780, height: 92, typeDuration, accentColor }` | Vector Magnifier + Live caret typing expression | `Bart_VFX` (`HDgtlmVBut0`) |
| `AEStudio.UIInteractions.createCursorClickInteraction(comp, startXY, clickXY, tArrive, opts)` | `{ travelDuration: 0.58, accentColor }` | Sharp Vector Pointer + 82% Click Press + Expanding Ripple | `Bart_VFX` (`PInsfrmov2s`) |

```javascript
AEStudio.loadDept("24");

AEStudio.UIInteractions.create3DGlassToggleSwitch(comp, 1.4, { onColor: "emerald", x: 960, y: 520 });
AEStudio.UIInteractions.createCursorClickInteraction(comp, [1320, 760], [1005, 520], 1.38, { accentColor: "emerald" });
AEStudio.UIInteractions.createLiveSearchBarTyping(comp, "AE Studio 40-Dept Architecture", 2.4, { accentColor: "iceCyan" });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **STUDIO.X** | *Realistic 3D Glass Toggle Button in AE* (`https://www.youtube.com/watch?v=7F6U7hACnO4`) | `00:03`, `01:46` (`106s`) | Pill track morph, `CC Glass` surface highlight, thumb glide + tactile bounce | [7F6U7hACnO4_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/24-ui-hud-bento-interactions/references/7F6U7hACnO4_ref1_3s.png), [7F6U7hACnO4_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/24-ui-hud-bento-interactions/references/7F6U7hACnO4_ref2_11s.png) |
| **Bart_VFX** | *That Search Bar needs to be in your Project Panel* (`https://www.youtube.com/watch?v=HDgtlmVBut0`) | `00:03`, `00:44` | Reusable pill search bar + bevel/gloss + live typing animation | [HDgtlmVBut0_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/24-ui-hud-bento-interactions/references/HDgtlmVBut0_ref1_3s.png), [HDgtlmVBut0_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/24-ui-hud-bento-interactions/references/HDgtlmVBut0_ref2_11s.png) |
| **Bart_VFX** | *Steal that Interactive UI Animation!* (`https://www.youtube.com/watch?v=PInsfrmov2s`) | `00:03`, `00:15` | Multi-card Bento cascade, cursor click depression, glow pulse & camera drift | [PInsfrmov2s_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/24-ui-hud-bento-interactions/references/PInsfrmov2s_ref1_3s.png), [PInsfrmov2s_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/24-ui-hud-bento-interactions/references/PInsfrmov2s_ref2_11s.png) |
