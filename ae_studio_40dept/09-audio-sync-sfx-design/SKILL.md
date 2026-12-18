---
name: 09-audio-sync-sfx-design
description: >-
  Department 09 of the AE Studio 10-Department Architecture (DNA: jayd3nfx, Bart_VFX, Bricks).
  Provides pure-NumPy beat/transient detection & clean SFX synthesis (`detect_beats_and_synth_sfx.py`),
  AE native `Convert Audio to Keyframes` peak extraction, and deterministic frame-exact SFX placement:
  Riser 12-15 frames (default 14f@60fps) BEFORE cuts, Whoosh peak locked onto peak camera velocity / cut,
  Soft Mechanical Click / UI Pop dead-on 0f, and Bounce peak thump at +2f@60fps.
---

# Department 09 — Audio Sync & SFX Design (`audio_sync_sfx.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** pada setiap proyek produksi video penuh untuk mensinkronkan transisi kamera, kemunculan kartu UI, klik kursor, dan ketukan musik/VO.
- Jalankan `detect_beats_and_synth_sfx.py` terlebih dahulu (100% pure-NumPy, CPU-safe, tanpa `scipy`) untuk mengekstrak `beats.json` dari musik/VO dan mensintesis stem bersih (`riser.wav`, `whoosh.wav`, `click.wav`, `sub_hit.wav`) bila belum ada aset audio.
- Pakai `syncTransitionBundle(comp, tCut, bundleOpts)` pada setiap **cut transisi besar** (`Hyperslide`, `Bart 2026 Transition`, `J-to-L Spin Cut`) agar Riser mulai otomatis `14f` sebelum cut, puncak Whoosh terkunci tepat di `tCut`, dan Sub-Hit mendarat presisi.
- Pakai `buildUISfxCueMap(comp, events, sfxPaths)` untuk **scene UI / Bento / Shape Morphing** (`ui_pop @ 0f`, `cursor_click @ 0f`, `bounce_peak @ +2f@60fps`, `cut_whip @ riser -14f + whoosh 0f`).

### KAPAN DILARANG
- **DILARANG** menaruh puncak Whoosh sebelum atau sesudah puncak kecepatan kamera (harus sejajar tepat di puncak Speed Graph!).
- **DILARANG** memakai suara ruangan/obrolan yang bocor dari rekaman HP referensi (Rule #16 — selalu pakai audio bersih atau hasil sintesis/stems murni).
- **DILARANG** membiarkan audio master mengalami clipping (`True Peak > -1.0 dBFS` — jaga level SFX antara `-12 dB` s/d `-6 dB` di bawah VO/musik utama).

---

## Parameter & Fungsi `.jsx` (`audio_sync_sfx.jsx`)

| Fungsi | Parameter Kunci | Aturan Sinkronisasi (`60fps`) | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.AudioSFX.applyBeatsFromJSON(comp, jsonPath)` | Path JSON dari `detect_beats_and_synth_sfx.py` | Menanam marker `BEAT_N` langsung ke timeline comp | Pure-NumPy Pipeline |
| `AEStudio.AudioSFX.detectPeaksNativeAE(comp, audioLyr, thresh, gap)` | `threshold: 18.0, minGapSec: 0.25` | Menjalankan `Convert Audio to Keyframes` native AE | Native AE Workflow |
| `AEStudio.AudioSFX.placeSyncedSFXCues(comp, cues)` | `[{ type: "riser"\|"whoosh"\|"click"\|"sub_hit"\|"bed", timeSec, filePath, gainDb }]` | `riser`: `-14f`; `whoosh`: peak @ `timeSec`; `click`/`sub_hit`: `0f` | Core Audio Law |
| `AEStudio.AudioSFX.syncTransitionBundle(comp, tCut, bundleOpts)` | `{ riserPath, whooshPath, hitPath, leadFrames: 14, hitDelayFrames: 0..6 }` | 3-layer bundle (`Riser -14f` + `Whoosh 0f` + `Hit +0..6f`) | `jayd3nfx` (`Z9OMtdIO3PY`) + `Bart_VFX` (`hHrHLDZt5aE`) |
| `AEStudio.AudioSFX.buildUISfxCueMap(comp, events, sfxPaths)` | `events: [{ type: "ui_pop"\|"bounce_peak"\|"cut_whip"\|"cursor_click", timeSec }]` | `ui_pop`/`click`: `0f`; `bounce_peak`: `+2f`; `cut_whip`: `-14f/0f` | `Bricks` (`hr5DR3LClrM`, `XJIr419bY9E`) |

```javascript
AEStudio.loadDept("09");

// 1. Pasang 3-layer transition bundle tepat pada cut t = 2.20s (Riser -14f, Whoosh 0f, Hit +4f)
AEStudio.AudioSFX.syncTransitionBundle(comp, 2.20, {
    riserPath: "c:/sfx/riser.wav",
    whooshPath: "c:/sfx/whoosh.wav",
    hitPath: "c:/sfx/sub_hit.wav",
    leadFrames: 14, hitDelayFrames: 4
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

| Channel | Video & URL | BPM / Cadence Terukur | Teknik Kunci Audio-Visual | Bukti Waveform (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **jayd3nfx** | *Flow HYPERSLIDE Transition* (`https://www.youtube.com/watch?v=Z9OMtdIO3PY`) | `60fps`, `48 cpm`, `1.18s` avg shot | Riser `-14f` -> low-shutter Whoosh puncak di tengah `12f` Minimax bridge -> landing click `+6f` | [jayd3nfx_Z9OMtdIO3PY_audio_beatmap.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/09-audio-sync-sfx-design/references/jayd3nfx_Z9OMtdIO3PY_audio_beatmap.png) |
| **Bart_VFX** | *How to Create Expensive Looking Transitions* (`https://www.youtube.com/watch?v=hHrHLDZt5aE`) | `105.5 BPM`, `39 cpm`, `31%` on-beat | Static/glitch buildup `-10f..-6f @ 60fps` -> Whoosh + Sub-Hit tepat pada cut `0f` | [bartvfx_hHrHLDZt5aE_audio_beatmap.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/09-audio-sync-sfx-design/references/bartvfx_hHrHLDZt5aE_audio_beatmap.png) |
| **Bricks** | *Edit Like Iman Gadzhi in After Effects 2025* (`https://www.youtube.com/watch?v=hr5DR3LClrM`) | `114.8 BPM`, `20 cpm`, `2.57s` avg shot | Tactile UI click (`0f`), bounce overshoot thump (`+2f`), whoosh di puncak S-curve zoom | [bricks_hr5DR3LClrM_audio_beatmap.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_10dept/09-audio-sync-sfx-design/references/bricks_hr5DR3LClrM_audio_beatmap.png) |
