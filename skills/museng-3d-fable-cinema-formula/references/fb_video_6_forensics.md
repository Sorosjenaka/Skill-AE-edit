# Forensik Lengkap `fb_video_6.mp4` ("One Chicken Explains It")

Analisis gabungan **`rea-video` (decompose + review + apply-review `--by Antigravity`)** + **`moodreel` (`origin` + `intake` + `measure` / `MEASURE.md`)** + audit audio verbatim & inspeksi 5 contact sheet penuh pada `2026-11-30`.

---

## 1. Data Kuantitatif Terukur (`rea-video` + `moodreel`)

| Sumber Alat | Metrik Terukur (Observed) | Nilai Exact | Arti untuk Pipeline `Museng` |
|---|---|---|---|
| **`ffprobe`** | Resolusi / FPS / Durasi | `720×1280` \| `30.0 fps` \| `73.26s` \| `48 kHz` | Format vertikal 9:16 standar |
| **`moodreel origin`** | Medium & Rute Render | **`render_3d 96% -> three+assets`**, `graphics 4%` | 100% cocok dibangun di Three.js + Moodreel SDF |
| **`moodreel origin/measure`** | Frame Stepping | **`camera on ones`, `subject on ones`, `on:1 share 95%`, `0%` holds** | Validasi mutlak lock **`HOLD = 1` (`30fps` mulus)** |
| **`rea-video` (Reviewed)** | Verdict & Shot Pacing | **`3D render 100%`** (`17/17` merged), `13.1 cuts/min`, **`4.31s` avg shot** | Ritme nyaman anti-pusing (`3.5–4.8s/shot`) |
| **`rea-video`** | Kamera & Audio | **`100%` moving camera** (`push-in`/whip/crane), Voice `0.594`, **`54` SFX** (`34` tepat di event teks/visual) | Nol kamera diam; SFX 3× lebih padat |
| **`moodreel measure`** | Surface & Sharpness | **Grain `none (0.54)`**, **Edges `crisp (0.324)`**, **Vignette `soft (0.12)`**, Halftone `no`, Scanlines `no` | Validasi mutlak **Anti-Burik MSAA** (nol grain/mottle berat) |
| **`moodreel measure`** | Linework & Glow | Ink line **`5.0–6.2%` area**, lebar garis **`4.5–5.5 px`** (at 1920w ≈ `~3 px` at 1080w), bloom/glow **`0.56–0.59`** | Outline toon konsisten + kilau hangat halus |
| **`moodreel measure`** | Layout & Type | Content `77%` frame, centroid **`[0.498, 0.463]`**, symmetry **`0.739`**, body caption **`3.2%`** tinggi layar | Subjek sedikit di atas tengah → ruang lega caption bawah |
| **`moodreel measure`** | Motion Speed & Techniques | Median **`210–268 px/s`** (1920w), `3d camera 75–100%`, `surges 50–100%`, `push-in 50%` | Burst gerak `0.35–1.15s` + readable hold `0.5–0.8s` |
| **`moodreel measure`** | **Dynamic BPM Arc** | `vid01` Intro **`92.3 BPM`** → `vid02` Night/Bleak **`67.1 BPM`** → `vid03` Sunset Finale **`126.0 BPM`** | Tempo musik naik-turun mengikuti emosi cerita! |
| **`moodreel measure`** | **3 Palette Split (Observed)** | Ground `#d7c0a1` (`15.5%`, `L* 78.8`), wood `#bf7c2f` (`10.9%`), sky `#65a0e0` (`7.2%`), dusk `#6f6479` (`5.2%`), night ink `#131f66` (`3.8%`, `8.44:1`), accent `#c75520` | Perubahan warna & luma (`153` siang/senja vs `121` malam) sebagai narator kedua |

---

## 2. Transkrip Verbatim & Pola Narasi (~225 kata / 73.26s)

Pola kunci: **Antithesis + Micro-Pause (`0.25–0.45s`) + Dry Punchline** + **Full-Circle Mirror Loop**:
- `00:00.0–00:04.8`: *"Why do the rich keep getting richer while the poor get poorer? One chicken explains it."*
- `00:05.0–00:12.9`: *"One day, God takes away everyone's wealth. Every coin, every house, every field... [jeda] gone. Everyone is poor. Everyone is hungry."*
- `00:13.0–00:15.8`: *"Three days later, he gives each person one chicken."*
- `00:15.9–00:21.7`: *"The first group is so hungry they cook their chicken that same night. Best dinner in three days. [jeda] Last dinner, too."*
- `00:21.9–00:29.5`: *"The second group is just as hungry, but they keep their chickens alive. If it's a hen, they eat her eggs. If it's a rooster, they keep him for breeding."*
- `00:29.7–00:36.8`: *"The third group has a different idea. They go to the second group and say, 'Let's put our hens and roosters together and we'll give you some of the eggs.'"*
- `00:37.0–00:40.7` **(Mid-Video Chalkboard Anchor)**: *"You see, the second group wanted eggs. The third group wanted chickens."*
- `00:40.9–00:49.5`: *"Three weeks later, the first chicks hatch. A few months after that, those chicks are laying eggs of their own. Over time, the third group raises more and more chickens."*
- `00:49.7–00:57.6`: *"Meanwhile, the first group has nothing left to eat. So, they do the only thing they can. [jeda] They complain. The second group has enough eggs to get by and lives comfortably."*
- `00:57.8–01:05.5` **(Ironic Wage-Labor Twist)**: *"But the third group now has so many chickens they can't look after them all. So, they go to the first group and offer them work. [jeda] Paid in eggs."*
- `01:05.7–01:13.2` **(Full-Circle Mirror Loop)**: *"And just like that, a world where everyone started with the exact same chicken has split in three: the poor, the middle class, and the rich."*

---

## 3. Peta 6 Palet Emosi & 21 Titik SFX Kunci
- **6 Palet Mood**:
  1. `00:00–00:09` Rich Daylight (`#5EA3E8`, `#F3E2B3`, `#F7C932`, `#5FB345`, luma `~153`)
  2. `00:10–00:13`, `00:50–00:54`, `01:02–01:05` Bleak Reset / Stagnation (`~72%` desaturasi, `#C6C8CC`, `#B7B5B0`, warna turun jadi `360` colors)
  3. `00:18–00:21` Night Campfire (`#131F66` / `#162246` + practical orange `#FF6B1A` -> `#FFB833`, luma `~121`)
  4. `00:41–00:45` Coop Growth Interior (`#A86A2E` + diagonal volumetric sunbeams `#FFD86E`)
  5. `00:55–00:57` Middle Class Comfort (`#D96B38`, `#C98C47`, `1,350` colors)
  6. `01:06–01:13.2` Sunset Finale (`#9B7BA3` -> `#E89C98` -> `#F5C07A`, luma `~154`)
- **Lokasi Artefak Mentah**:
  - Laporan `rea-video` pasca-review: `D:\Video Experiment\RESEARCH\2026-11-30_fb_video_6_analysis\rea_out\report.html`
  - Laporan `moodreel origin`: `C:\Users\Refalia\.gemini\antigravity\brain\a7c2c717-192f-47d4-9b01-daa07c9e55d2\.user_uploaded\media_1795980551234_cb960477-origin\ORIGIN.md`
  - Laporan `moodreel measure`: `D:\Video Experiment\RESEARCH\2026-11-30_fb_video_6_analysis\moodreel_measured\MEASURE.md`
