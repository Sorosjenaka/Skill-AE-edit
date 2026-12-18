# Benchmark Rekam Jejak 3 Episode `B4++` Google Flow Stickman

Ringkasan lengkap 3 episode yang sudah selesai diproduksi dan menjadi fondasi baku skill **`b4pp-flow-stickman-studio` (V4)**:

| Episode | Judul Utama | Aset Google Flow | Durasi & Format Final | Evolusi Standar yang Dikunci |
|---|---|---|---|---|
| **EP_REBRAND01** | *Hotel New World (Singapore, 1986)* | `56/56` Native `2K` (`2752×1536`) | `1× 16:9` + Teaser `9:16` (V3) | ZERO burned-in subs di 16:9, 7 Editorial Archival Captions tanpa kotak, 8-profile camera, `fast_glow_blur` 16× lebih cepat, Earshot zero-horn SFX, `Tone.FeedbackDelay` (anti `Tone.Freeverb` error) |
| **EP_REBRAND02** | *The Man Who Broke Barings Bank (`Account 88888`, 1995)* | `56/56` Native `2K` (`2752×1536`) | `1× 16:9` (`449 MB` @ `CRF 22`) + `4× 9:16` Serialized Shorts/Reels (V2) | Upgrade `CRF 18` (`819 MB`) -> **`CRF 22` (`~449 MB`)** tetap tajam; upgrade Shorts ke tipografi viral **`Anton + ArchivoBlack`**, **hapus badge `PART X/4`**, **hapus titik kuning nyasar** di End-Card obsidian baru |
| **EP_REBRAND03** | *How a Fake Cop Stole 300 Million Yen in 3 Minutes (Tokyo, 1968)* | `56/56` Native `2K` (`2752×1536`, Zero-Skin-Tone Stickman) | `1× 16:9` (`10:34.14`, `514 MiB`, `-14.20 LUFS`, `TP -1.90 dBFS`, Laplacian `1108.3`) + `4× 9:16` (`42.0s–50.3s`, `-14.00..-14.10 LUFS`, `TP -2.19..-2.32 dBFS`) | Lock **Zero-Skin-Tone `B4++` Stickman** (kepala kapur putih, sleeveless vest, 2 stick arm + sarung tangan putih); 2-solo split untuk 5 mid-shot Silence Drops (`0/80` spill); Post-AAC `alimiter=limit=0.72` hard lock `TP <= -1.5 dBFS`; `attached_pic` verified; Chapter timestamps sinkron `retime.json` |

## Checklist Kualitas Wajib Semua Episode Baru (`EP_REBRAND04+`)
1. `56/56` plate Google Flow wajib Native `2K` (`>= 2500 px` lebar), `0` gambar `1K`, `0` skin-tone peach, `0` extra limbs/ears/noses.
2. `80/80` klip VO (`56` Main + `24` Shorts) lulus 100% blind audio audit (`0` spill).
3. `16:9` Main: `CRF 22`, `ZERO` burned-in subtitle, `6–8` Editorial Archival Captions (dicek via `--preview-overlays`), `5` Silence Drops, `attached_pic = 1`, Post-AAC `I ≈ -14.0 LUFS` & `TP <= -1.2 dBFS`, `black=0`, `freeze=0`.
4. `4× 9:16` Shorts/Reels: `CRF 21`, `Anton` + `ArchivoBlack` ALL-CAPS kinetic subs, **ZERO `PART X/4` badge**, obsidian End-Cards (`WAIT FOR PART 2/3/4` / `FULL CASE COMPLETE` + YouTube play icon + `LINK IN BIO`), `4× .srt` terpisah.
5. Semua contact sheet (`16-up`, `7-editorial`, `1:1 crop`, `4×4 Shorts`) + klip `.mp4` final wajib dilihat & didengar langsung sebelum handover.
