# Acting, Reaction, Camera Comfort & Three.js Implementation Catalog

Panduan teknis siap pakai untuk `bot-master-script` (saat menulis arahan akting) dan `bot-video-animasi` (saat mengimplementasikan ke Three.js / Blender).

---

## 1. Template Penulisan Beat di `MASTER_SCRIPT.md`

Setiap shot pada naskah wajib menyertakan 4 penanda singkat agar video nyaman dan hidup:

```text
[SHOT 04 | 08.5s–11.8s | CAM: MEDIUM_TWO_SHOT -> PUSH_IN(+6%)]
TOKOH A (Dito): "Pak, ini beneran nama saya tahun sembilan delapan?"
- ACT: [ACT:PHONE_CHECK_GLOW] -> [ACT:POINT_ACCUSATION] (tunjuk layar kertas slip)
- REACT: [REACT:DOUBLE_TAKE] (0.18s noleh -> snap balik mata O)
- FX: [FX:POP_SYMBOL "?!"] + [FX:DIEGETIC_CARD "Slip Gaji 1998"]
- AUDIO: BGM duck -20dB -> hening 0.25s sebelum "sembilan delapan?" + SFX paper_rustle + plink_soft
```

---

## 2. Parameter Easing & Animasi Nyaman (`30fps`)

### A. Curve Overshoot + Settle (Untuk Reaksi & Pose Snap)
```js
// tNorm in [0, 1] over 5-7 frames (0.16s - 0.23s)
function easeOutBackComfort(tNorm) {
  const c1 = 1.35; // 1.35 (~10-12% overshoot) jauh lebih nyaman daripada 2.5 yang terlalu liar
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(tNorm - 1, 3) + c1 * Math.pow(tNorm - 1, 2);
}
```

### B. Kamera Smooth S-Curve (Anti-Pusing)
```js
function smoothSCurve(tNorm) {
  const x = Math.max(0, Math.min(1, tNorm));
  return x * x * (3 - 2 * x);
}
// Push-in maksimum per shot standar: +4% s.d. +10% jarak kamera
// Micro-bump saat gebrak meja/kaget: amplitudo <= 0.035m dengan redaman eksponensial <= 0.14s
```

### C. Blinking Otomatis (Biar Karakter Tidak Terlihat Seperti Patung Mati)
- Kedipkan mata alami setiap `2.8s–4.2s` sekali (durasi tutup-buka `0.12s`).
- Khusus `[REACT:DEADPAN_BLINK]`, paksa 1 kedipan tajam `0.12s` tepat `0.25s` setelah kalimat lawan bicara selesai.

---

## 3. Palet & Pencahayaan Nyaman (Warm Comfort Standard)

| Suasana Cerita | Key Light | Fill / Sky | Rim Light | Hindari |
|---|---|---|---|---|
| **Komedi Kantor / Kos Siang** | `#FFF5E4` (hangat cerah, `1.3`) | `#CFE8FF` (`0.55`) | `#FFE082` lembut | Abu-abu kusam datar atau neon menyala |
| **Misteri Malam / Pos Ronda** | `#93C5FD` (bulan sejuk, `0.95`) + lampu praktis `#FDBA74` | `#1E293B` (`0.45`) | `#38BDF8` tipis (`0.6`) | Layar gelap gulita (`BLACKDETECT`) |
| **Momen Haru / Penutup 3/3** | `#FDE68A` (golden hour, `1.25`) | `#FED7AA` (`0.6`) | `#FDBA74` hangat | Flash putih membutakan |

---

## 4. Checklist Audio Comfort Sebelum Render Final
- [ ] Tidak ada dua karakter berbicara bersamaan (*overlapping chaos* dihindari; beri celah `0.12–0.22s` antar giliran bicara).
- [ ] Jeda hening BGM `0.25–0.40s` dipasang di 2–3 titik *punchline* utama.
- [ ] Volume dialog konsisten (`-16.0` s.d. `-17.0 dBFS` mean); tidak ada puncak SFX melebihi `-1.5 dBFS`.
- [ ] Semua subtitle berada di `y = 72%–79%`, maksimal `2–3 kata` per baris, nol karakter `—`, `–`, `--`.
