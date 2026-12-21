---
name: 09-audio-sync-sfx-design
description: Place audio cues at 30 fps, choose when to keep ambience, and sync UI actions or motion accents in After Effects.
---

# 09 · Suara dan sinkronisasi

Dengarkan dialog, bunyi aksi dan ruang sebelum memasang efek. Cari perubahan emosi saat musik disurutkan. Bandingkan dengan dan tanpa efek. Jangan menutup suku kata, napas penting atau sengaja mengisi setiap cut.

Untuk J-cut atau L-cut buka 79. Untuk efek berlapis buka 29. Untuk penyerahan stem buka 69. Jika diminta tanpa musik, tokoh dan lingkungan dapat membawa seluruh ritme.

Gunakan detect_beats_and_synth_sfx.py hanya jika analisis ketukan atau sintesis dibutuhkan. Cocokkan marker dengan aksi yang terlihat dan dengarkan lagi pada kecepatan normal. Nilai di bawah memakai master 30 fps. Lead 7 frame sekitar 233 ms. Geser sesuai bentuk gelombang. Periksa clipping setelah ekspor.

## Parameter & Fungsi `.jsx` (`audio_sync_sfx.jsx`)

| Fungsi | Parameter Kunci | Aturan Sinkronisasi (`30fps`) | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.AudioSFX.applyBeatsFromJSON(comp, jsonPath)` | Path JSON dari `detect_beats_and_synth_sfx.py` | Menanam marker `BEAT_N` langsung ke timeline comp | Pure-NumPy Pipeline |
| `AEStudio.AudioSFX.detectPeaksNativeAE(comp, audioLyr, thresh, gap)` | `threshold: 18.0, minGapSec: 0.25` | Menjalankan `Convert Audio to Keyframes` native AE | Native AE Workflow |
| `AEStudio.AudioSFX.placeSyncedSFXCues(comp, cues)` | `[{ type: "riser"\|"whoosh"\|"click"\|"sub_hit"\|"bed", timeSec, filePath, gainDb }]` | `riser`: `-7f`; `whoosh`: peak @ `timeSec`; `click`/`sub_hit`: `0f` | Core Audio Law |
| `AEStudio.AudioSFX.syncTransitionBundle(comp, tCut, bundleOpts)` | `{ riserPath, whooshPath, hitPath, leadFrames: 7, hitDelayFrames: 0..3 }` | 3-layer bundle (`Riser -7f` + `Whoosh 0f` + `Hit +0..3f`) | `jayd3nfx` (`Z9OMtdIO3PY`) + `Bart_VFX` (`hHrHLDZt5aE`) |
| `AEStudio.AudioSFX.buildUISfxCueMap(comp, events, sfxPaths)` | `events: [{ type: "ui_pop"\|"bounce_peak"\|"cut_whip"\|"cursor_click", timeSec }]` | `ui_pop`/`click`: `0f`; `bounce_peak`: `+1f`; `cut_whip`: `-7f/0f` | `Bricks` (`hr5DR3LClrM`, `XJIr419bY9E`) |

```javascript
AEStudio.loadDept("09");

// 1. Pasang 3-layer transition bundle tepat pada cut t = 2.20s (Riser -7f, Whoosh 0f, Hit +2f)
AEStudio.AudioSFX.syncTransitionBundle(comp, 2.20, {
    riserPath: "c:/sfx/riser.wav",
    whooshPath: "c:/sfx/whoosh.wav",
    hitPath: "c:/sfx/sub_hit.wav",
    leadFrames: 7, hitDelayFrames: 2
});

// 2. Atau mapping otomatis event UI/Bento/Bounce Bricks:
AEStudio.AudioSFX.buildUISfxCueMap(comp, [
    { type: "ui_pop", timeSec: 0.50 },
    { type: "bounce_peak", timeSec: 1.10 },
    { type: "cursor_click", timeSec: 2.85 },
    { type: "cut_whip", timeSec: 4.00 }
], { riser: "c:/sfx/riser.wav", whoosh: "c:/sfx/whoosh.wav", click: "c:/sfx/click.wav", sub_hit: "c:/sfx/sub_hit.wav" });
```

---

## Referensi Bukti Studi (Waveform & Beat-Cut Proofs — `rea-video`)

Timing berikut milik sumber. Konversi ke detik sebelum menempatkan marker pada 30 fps.

| Channel | Video & URL | BPM / Cadence Terukur | Teknik Kunci Audio-Visual | Bukti Waveform (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **jayd3nfx** | *Flow HYPERSLIDE Transition* (`https://www.youtube.com/watch?v=Z9OMtdIO3PY`) | `60fps`, `48 cpm`, `1.18s` avg shot | Riser `-14f` -> low-shutter Whoosh puncak di tengah `12f` Minimax bridge -> landing click `+6f` | [jayd3nfx_Z9OMtdIO3PY_audio_beatmap.png](references/jayd3nfx_Z9OMtdIO3PY_audio_beatmap.png) |
| **Bart_VFX** | *How to Create Expensive Looking Transitions* (`https://www.youtube.com/watch?v=hHrHLDZt5aE`) | `105.5 BPM`, `39 cpm`, `31%` on-beat | Static/glitch buildup `-10f..-6f @ 60fps` -> Whoosh + Sub-Hit tepat pada cut `0f` | [bartvfx_hHrHLDZt5aE_audio_beatmap.png](references/bartvfx_hHrHLDZt5aE_audio_beatmap.png) |
| **Bricks** | *Edit Like Iman Gadzhi in After Effects 2025* (`https://www.youtube.com/watch?v=hr5DR3LClrM`) | `114.8 BPM`, `20 cpm`, `2.57s` avg shot | Tactile UI click (`0f`), bounce overshoot thump (`+2f`), whoosh di puncak S-curve zoom | [bricks_hr5DR3LClrM_audio_beatmap.png](references/bricks_hr5DR3LClrM_audio_beatmap.png) |
