---
name: 32-talking-head-framing-splitscreen
description: >-
  Department 32 of the AE Studio 40-Department Architecture (Division E — UI Mockups, Node Flows, Talking-Head & Data;
  DNA: Bart_VFX, SonduckFilm). Handles speaker/podcast video framing: full-screen to Floating Rounded PiP corner dock
  with synced glass border, dynamic 2-panel/3-panel sliding Split-Screens with staggered Alpha Mattes, and unclipped
  radial Edge Rim Backlight subject separation.
---

# Department 32 — Talking-Head Framing & Split-Screen (`scripts/talking_head_splitscreen.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** saat mengedit video **podcast, commentary, founder pitch, atau tutorial talking-head** yang perlu mulus berganti dari full-screen pembicara ke *Floating Rounded PiP* saat data/UI tampil di layar utama.
- Pakai `buildDynamicSlidingSplitScreen()` untuk perbandingan 2 atau 3 klip serempak (Before/After, 2 narasumber, atau 3 bukti visual) dengan stagger 4 frames & gutter bersih `10px`.
- Pakai `applySpeakerEdgeRimBacklight()` di belakang subjek potongan (*rotoscoped/keyed speaker*) agar bahu & kepala terpisah mewah dari latar gelap.

### KAPAN DILARANG
- **DILARANG** memotong layar split-screen tanpa gutter (`0px` membuat tepi dua klip tabrakan kasar) — minimal `gutterPx: 8–12`.
- **DILARANG** mengecilkan PiP pembicara terlalu kecil (`< 320px` lebar di 1080p) sehingga ekspresi wajah hilang.

---

## Parameter & Fungsi `.jsx` (`scripts/talking_head_splitscreen.jsx`)

| Fungsi | Parameter Kunci | Mekanisme Native | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.TalkingHead.createFloatingRoundedPiP(comp, speakerLyr, tDock, opts)` | `{ pipWidth: 440, pipHeight: 320, cornerRadius: 30, corner: "bottomRight", dockDuration: 0.68 }` | Animated Alpha Rounded Matte + Synced Glass Stroke Border | `Bart_VFX` (`ACz18GHdbjI`) |
| `AEStudio.TalkingHead.buildDynamicSlidingSplitScreen(comp, panelLayers, tStart, opts)` | `panelLayers: [L1, L2, (L3)]`, `{ gutterPx: 10, duration: 0.65 }` | Staggered vertical-expand Alpha Mattes + opposing parallax slide | `SonduckFilm` (`I4ZJRV88jZ8`) |
| `AEStudio.TalkingHead.applySpeakerEdgeRimBacklight(comp, speakerLyr, opts)` | `{ accentColor, opacity: 32, radiusX: 420, radiusY: 460 }` | Comp-sized Feathered Mask Screen Glow behind speaker | `Bart_VFX` (`feVFs8OMfmg`) |

```javascript
AEStudio.loadDept("32");

AEStudio.TalkingHead.createFloatingRoundedPiP(comp, hostFootage, 1.8, { corner: "bottomRight", accentColor: "iceCyan" });
AEStudio.TalkingHead.buildDynamicSlidingSplitScreen(comp, [clipLeft, clipRight], 4.5, { gutterPx: 12 });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **Bart_VFX** | *Documentary Editing + 3D is Insane!* (`https://www.youtube.com/watch?v=ACz18GHdbjI`) | `00:03`, `00:11` | Speaker framing transitions, rounded PiP card docking, depth separation | [ACz18GHdbjI_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/32-talking-head-framing-splitscreen/references/ACz18GHdbjI_ref1_3s.png), [ACz18GHdbjI_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/32-talking-head-framing-splitscreen/references/ACz18GHdbjI_ref2_11s.png) |
| **SonduckFilm** | *Create Hollywood Documentary Motion Graphics* (`https://www.youtube.com/watch?v=I4ZJRV88jZ8`) | `00:03`, `00:11` | Multi-panel sliding split-screens + gutter framing + edge backlight separation | [I4ZJRV88jZ8_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/32-talking-head-framing-splitscreen/references/I4ZJRV88jZ8_ref1_3s.png), [I4ZJRV88jZ8_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/32-talking-head-framing-splitscreen/references/I4ZJRV88jZ8_ref2_11s.png) |
| **Bart_VFX** | *How to Make Documentary Editing Style* (`https://www.youtube.com/watch?v=feVFs8OMfmg`) | `00:00–00:25` | Talking-head subject separation & editorial B-roll transitions | *Dossier studied (`_training_dossiers/feVFs8OMfmg.json`)* |
