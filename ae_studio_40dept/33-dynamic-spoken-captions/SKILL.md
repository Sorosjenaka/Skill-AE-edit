---
name: 33-dynamic-spoken-captions
description: >-
  Department 33 of the AE Studio 40-Department Architecture (Division C — Fonts, 3D Titles & Captions;
  DNA: Bart_VFX, STUDIO.X). Builds audio-synced word-by-word / phrase dynamic captions where the active
  spoken word pops to 112% scale with a travelling glowing highlight pill (`sourceRectAtTime`-measured)
  while inactive words gracefully dim to 60% opacity, auto-respecting 9:16 Reels/Shorts Safe Zones.
---

# Department 33 — Dynamic Spoken Captions Engine (`scripts/dynamic_spoken_captions.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk **Reels, TikTok, Shorts (`9:16`), atau Talking-Head Hook** yang membutuhkan subtitle dinamis kata-per-kata sinkron audio VO (active word pop `112%` + travelling glowing highlight pill + inactive words dimmed `60%`).
- Pakai `buildAllCaptions(comp, allWordTimings, { maxWordsPerBlock: 3 })` untuk memecah array timestamp kata (dari Whisper / Gemini TTS word-timestamps) menjadi blok-blok 3 kata berirama tinggi yang otomatis mematuhi Safe Zone vertikal (`Y <= 68%`, lebar `<= 78%`).

### KAPAN DILARANG
- **DILARANG** membakar subtitle dialog ini ke dalam **video dokumenter utama 16:9 ala Fern/Lemmino/B4++** (video utama dokumenter wajib bersih tanpa burned-in dialog subtitle — gunakan `.srt` eksternal!).
- **DILARANG** menaruh lebih dari **4 kata dalam 1 baris caption** (membuat mata penonton lelah dan melanggar retensi 9:16).
- **DILARANG** meletakkan caption di **22% bawah layar vertikal 9:16** (tertutup tombol deskripsi TikTok/Reels/Shorts!).

---

## Parameter & Fungsi `.jsx` (`scripts/dynamic_spoken_captions.jsx`)

| Fungsi | Parameter Kunci | Aturan Retensi & Safe Zone | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.DynamicCaptions.buildPhraseCaptionBlock(comp, wordTimings, opts)` | `wordTimings: [{ word, start, end }]`, `{ activeScalePct: 112, inactiveOpacityPct: 60, withGlowingPill: true, pillColor }` | Auto `Y=68%` pada `9:16` / `Y=82%` pada `16:9` + Drop Shadow + Glowing Pill | `Bart_VFX` (`qoihLiG8LXI`) + `STUDIO.X` (`qiFP9SC5zZ8`) |
| `AEStudio.DynamicCaptions.buildAllCaptions(comp, allWordTimings, opts)` | `{ maxWordsPerBlock: 3, fontSize, pillColor }` | Auto-chunk 3 kata per layar | `STUDIO.X` (`rdBJa35FwHw`) |

```javascript
AEStudio.loadDept("33");

AEStudio.DynamicCaptions.buildAllCaptions(comp, [
    { word: "STOP", start: 0.20, end: 0.48 },
    { word: "MAKING", start: 0.48, end: 0.80 },
    { word: "BORING", start: 0.80, end: 1.15 },
    { word: "EDITS", start: 1.20, end: 1.65 }
], { maxWordsPerBlock: 3, pillColor: "cobalt", activeScalePct: 112, inactiveOpacityPct: 60 });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bart_VFX** | *Eye-Catching Text Animations for Instagram Reels* (`https://www.youtube.com/watch?v=qoihLiG8LXI`) | `00:03`, `00:11` | Active-word pop scale + dimmed inactive words + Reels safe-zone framing | [qoihLiG8LXI_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/33-dynamic-spoken-captions/references/qoihLiG8LXI_ref1_3s.png), [qoihLiG8LXI_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/33-dynamic-spoken-captions/references/qoihLiG8LXI_ref2_11s.png) |
| **STUDIO.X** | *Modern Color Fade Text Animation* (`https://www.youtube.com/watch?v=qiFP9SC5zZ8`) | `00:03`, `00:11` | Smooth opacity/color highlight per kata mengikuti ritme narasi | [qiFP9SC5zZ8_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/33-dynamic-spoken-captions/references/qiFP9SC5zZ8_ref1_3s.png), [qiFP9SC5zZ8_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/33-dynamic-spoken-captions/references/qiFP9SC5zZ8_ref2_11s.png) |
| **STUDIO.X** | *3 Modern & Cinematic Text Animations 2026* (`https://www.youtube.com/watch?v=rdBJa35FwHw`) | `00:03`, `00:11` | Glowing pill caption highlight + soft readability drop shadow | [rdBJa35FwHw_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/33-dynamic-spoken-captions/references/rdBJa35FwHw_ref1_3s.png), [rdBJa35FwHw_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/33-dynamic-spoken-captions/references/rdBJa35FwHw_ref2_11s.png) |
