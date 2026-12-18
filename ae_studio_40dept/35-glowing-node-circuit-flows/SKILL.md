---
name: 35-glowing-node-circuit-flows
description: >-
  Department 35 of the AE Studio 40-Department Architecture (Division E — UI Mockups, Node Flows, Talking-Head & Data;
  DNA: SonduckFilm, STUDIO.X). Builds SaaS/AI architecture node diagrams with smooth Cubic-Bezier S-curve circuit
  wires firing looping glowing light energy pulses (`Trim Paths` expression window + ADD blend + 16-bit Multi-Glow)
  from a central Hub Node to satellite UI cards.
---

# Department 35 — Glowing AI Node & Circuit Energy Flows (`scripts/glowing_node_circuits.jsx`)

## Trigger Rules

### KAPAN DIPAKAI
- **WAJIB** untuk visualisasi **AI Agent workflow, arsitektur protokol blockchain/Web3, automasi SaaS, pipeline data, dan koneksi antar-kartu UI**.
- Pakai `createGlowingCircuitLink()` untuk menghubungkan 2 titik UI mana saja dengan jalur kurva Bezier S yang memancarkan pulsa paket cahaya berulang tanpa putus.
- Pakai `buildAINodeCircuitHub()` untuk langsung merakit 1 Hub pusat + 3–6 node satelit lengkap dengan stagger 4 frames & pulsa cahaya ADD glow.

### KAPAN DILARANG
- **DILARANG** memakai garis lurus kaku patah-patah dengan sudut tajam mentah untuk diagram AI modern — selalu pakai kurva Bezier S (`horizontalCurve: true`) seperti di modul ini.
- **DILARANG** menumpuk lebih dari 6 node satelit dalam satu layar 1080p (melanggar Hukum Besi #6 anti-clutter & negative space `>= 35%`).

---

## Parameter & Fungsi `.jsx` (`scripts/glowing_node_circuits.jsx`)

| Fungsi | Parameter Kunci | Animasi Energi | DNA Sumber |
| :--- | :--- | :--- | :--- |
| `AEStudio.NodeCircuits.createGlowingCircuitLink(comp, fromXY, toXY, tStart, opts)` | `{ accentColor, pulseDuration: 0.95, pulseLengthPct: 22, loopPeriod: 1.4, horizontalCurve: true }` | Base wire `Trim End` + Looping `Trim Start/End` ADD Pulse + Glow | `SonduckFilm` (`3Uk99zkf9iM`) |
| `AEStudio.NodeCircuits.buildAINodeCircuitHub(comp, hubXY, hubLabel, targets, tStart, opts)` | `targets: [{ x, y, label, accent? }]`, `{ accentColor }` | Hub core + Staggered satellite cards + looping energy links | `SonduckFilm` (`WTzsFUHdDa0`) + `STUDIO.X` (`OTmYE-9kDNI`) |

```javascript
AEStudio.loadDept("35");

AEStudio.NodeCircuits.buildAINodeCircuitHub(comp, [460, 540], "AI ENGINE", [
    { x: 1320, y: 280, label: "INGEST API" },
    { x: 1320, y: 540, label: "VECTOR DB", accent: "violet" },
    { x: 1320, y: 800, label: "AUTO DEPLOY", accent: "emerald" }
], 0.3, { accentColor: "iceCyan" });
```

---

## Referensi Bukti Studi (5 Channel Master)

| Channel | Video & URL | Timestamp | Teknik Kunci | Bukti Frame (`references/`) |
| :--- | :--- | :--- | :--- | :--- |
| **SonduckFilm** | *Make Hyper-Real SaaS Motion Graphics* (`https://www.youtube.com/watch?v=WTzsFUHdDa0`) | `00:03`, `00:11` | SaaS node diagram hub-to-card wiring + glowing light signals | [WTzsFUHdDa0_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/35-glowing-node-circuit-flows/references/WTzsFUHdDa0_ref1_3s.png), [WTzsFUHdDa0_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/35-glowing-node-circuit-flows/references/WTzsFUHdDa0_ref2_11s.png) |
| **SonduckFilm** | *5 Trendy Line Motion Graphics To Know* (`https://www.youtube.com/watch?v=3Uk99zkf9iM`) | `00:03`, `00:11` | Glowing `Trim Paths` sliding light packet pulses along Bezier curves | [3Uk99zkf9iM_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/35-glowing-node-circuit-flows/references/3Uk99zkf9iM_ref1_3s.png), [3Uk99zkf9iM_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/35-glowing-node-circuit-flows/references/3Uk99zkf9iM_ref2_11s.png) |
| **STUDIO.X** | *Easily Master SaaS Animation Complete Tutorial* (`https://www.youtube.com/watch?v=OTmYE-9kDNI`) | `00:03`, `00:11` | SaaS node architecture flow & dark obsidian glow contrast | [OTmYE-9kDNI_ref1_3s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/35-glowing-node-circuit-flows/references/OTmYE-9kDNI_ref1_3s.png), [OTmYE-9kDNI_ref2_11s.png](file:///c:/Users/Refalia/Downloads/Video%20Motion/ae_studio_40dept/35-glowing-node-circuit-flows/references/OTmYE-9kDNI_ref2_11s.png) |
