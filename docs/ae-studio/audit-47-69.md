# Manifest dan audit batas tugas · 00–69

**Aritmetika paket:** 40 modul resmi `00–39` + 7 modul tambahan sebelumnya `40–46` + **23 modul baru** `47–69` = **70 modul**. Audit ini mencakup modul 47–69; daftar terdahulu berfungsi sebagai pembanding.

**Dasar audit:** katalog publik [Master Router 00–39](https://github.com/Sorosjenaka/Skill-AE-edit/blob/2841616949ed476e723cf77953c11552e84c8182/ae_studio_40dept/00-core-sdk-and-linter/MASTER_ROUTER_40.md), berkas panduan terpilih dan batas tugas add-on 40–46 dibandingkan terhadap trigger, hasil, dan titik serah setiap modul baru. Ini audit isi dokumentasi; tidak membuktikan kompatibilitas runtime, dan tidak membuktikan kompatibilitas dengan instalasi tambahan. Pencegahan tabrakan di sini memisahkan **kepemilikan hasil**, bukan melarang dua modul memakai menu/efek native yang sama.

## Audit fungsi 47–69

| Modul | Pemicu | Hasil unik | Batas bentrok | Serah lanjut |
| --- | --- | --- | --- | --- |
| [47-mascot-source-identity-lock](../../skills/47-mascot-source-identity-lock/SKILL.md) | Kunci identitas plate maskot yang sudah disetujui | Kartu revisi/provenance dan bukti pembanding tiga ciri | 19–21/40 mendesain gerak logo; 47 tidak mendesain ulang art. 42 cek hasil encode, bukan identitas. | 48 jika detail/crop kurang; 49 jika alpha salah. |
| [48-raster-sampling-and-scale-budget](../../skills/48-raster-sampling-and-scale-budget/SKILL.md) | Ukur detail sumber di crop dan zoom terbesar | Tabel sampling raster per plate dan label native/upscaled | 12 menggerakkan zoom, 23 membuat ilusi kedalaman, 47 mengunci versi/file. 48 mengukur piksel. | 66 bila kualitas rendah ternyata akibat proxy aktif; 53 untuk warna keluaran. |
| [49-import-alpha-interpretation](../../skills/49-import-alpha-interpretation/SKILL.md) | Interpretasi alpha file yang sudah mempunyai alpha | Pilihan straight/premult dan bukti di dua latar | 13/18 matte animasi; 42 edge QA di hasil encode; 58/59 membuat matte, 49 hanya menafsirkan alpha yang sudah ada. | 58 bila perlu occluder; 59 bila sumber backing chroma; 42 sesudah encode. |
| [50-layered-source-ingest-and-relink](../../skills/50-layered-source-ingest-and-relink/SKILL.md) | Masukkan PSD/AI berlapis atau ganti link satu aset | Peta layer dan pivot/bounds dengan pembandingan before–after | 00 lint proyek umum; 54 mengumpulkan dependensi seluruh paket. 50 memelihara identitas link per plate. | 51 bila profil sumber tak jelas; 54 setelah semua link valid. |
| [51-source-profile-and-tag-interpretation](../../skills/51-source-profile-and-tag-interpretation/SKILL.md) | Interpretasi profil sumber visual atau data map | Register tag input, asumsi dan swatch pembanding | 08 grading/finishing; 52 hanya kalkulasi blend; 53 hanya proof setelah output. | 52 sesudah input stabil. |
| [52-linear-light-blend-a-b](../../skills/52-linear-light-blend-a-b/SKILL.md) | Putuskan linear-light blending berdasarkan A/B | Dua snapshot isolasi untuk respons tengah fade/komposit | 08 membangun look, 51 menafsirkan input. 52 tidak membuat grade atau mengubah output. | 53 untuk hasil transfer SDR; 08 bila masalahnya look. |
| [53-sdr-output-color-and-levels-proof](../../skills/53-sdr-output-color-and-levels-proof/SKILL.md) | Buktikan profil/level SDR di file output | Round-trip patch + konfirmasi tag atau blocker | 08 artistic finishing; 51 input; 68 mendiagnosis tahap gagal, bukan standar profil/range. | 68 bila file proof tidak berhasil dibuat; 42 jika kompresi merusak tepi. |
| [54-collect-files-portable-handoff](../../skills/54-collect-files-portable-handoff/SKILL.md) | Inventaris dan koleksi dependensi untuk AEP portabel | Paket scoped + laporan dependensi dan uji buka ulang | 00 linter umum; 50 relink per aset; 66 preview proxy. 54 tidak merender atau menerbitkan. | 50 jika sumber missing; 66 jika proxy perlu dipilah; 63 untuk penyerahan revisi. |
| [55-point-track-attachment](../../skills/55-point-track-attachment/SKILL.md) | Ikuti satu fitur live-action untuk menempel elemen | Track posisi 2D yang melekat pada target | 02/34 membuat motion rig/ekspresi; 56 mengurangi gerakan plate (tujuan berlawanan). | 57 jika objek planar/perspektif; 62 bila scene 3D. |
| [56-live-footage-stabilization](../../skills/56-live-footage-stabilization/SKILL.md) | Kurangi gerak kamera yang tidak disengaja | Plate stabil dengan batas crop/warp yang disetujui | 02 membuat camera move; 55 mengikuti fitur; 61 memperbaiki skew sensor. 56 menguji kestabilan frame. | 61 bila Jell-O vertikal; 55 untuk label follow setelah plate stabil. |
| [57-mocha-planar-corner-pin](../../skills/57-mocha-planar-corner-pin/SKILL.md) | Tempel pengganti pada permukaan datar yang berubah perspektif | Track planar dan corner pin diuji pada ekstrem | 22/31 membangun UI/mockup; 55 point feature; 62 kamera 3D. 57 menjalankan planar solve. | 58 bila tangan melintas di depan insert. |
| [58-roto-brush-occluders](../../skills/58-roto-brush-occluders/SKILL.md) | Pisahkan occluder yang melintas di depan insert | Matte occlusion dengan frame span stabil | 13/18 matte reveal; 49 menafsirkan alpha datang; 59 matte dibuat dari key backing. | 57 untuk plane di balik occluder; 42 cek tepi encoded. |
| [59-chroma-key-edge-cleanup](../../skills/59-chroma-key-edge-cleanup/SKILL.md) | Keluarkan warna backing dari live-action plate | Matte key dengan alpha, despill dan edge proof | 49 impor alpha existing; 58 roto tanpa backing; 42 QC encoded. 59 membuat matte dari backing. | 58 untuk garbage/tricky occlusion jika perlu; 42 sesudah encode. |
| [60-clean-plate-object-removal](../../skills/60-clean-plate-object-removal/SKILL.md) | Hilangkan objek yang sudah ditunjuk dari shot | Clean plate dengan tekstur dan waktu konsisten | 25 membuat kolase; 58 mengekstrak occluder untuk layer stack; 60 merekonstruksi area setelah removal. | 57 untuk track bidang plate; 58 jika ada occlusion sekunder. |
| [61-rolling-shutter-repair](../../skills/61-rolling-shutter-repair/SKILL.md) | Koreksi deformasi rolling shutter berbasis scanline | Plate yang mengurangi skew/jello dengan geometri wajar | 28 dan 36 distorsi artistik; 56 stabilisasi gerakan frame. 61 memperbaiki bentuk di dalam frame. | 56/62 hanya setelah memutuskan apakah plate hasil repair diperlukan. |
| [62-live-footage-camera-solve](../../skills/62-live-footage-camera-solve/SKILL.md) | Rekonstruksi kamera fisik dari footage | Kamera hasil solve, ground/origin, insert dengan residual drift kecil | 02, 05, 10, 11, 23 mendesain gerak/ruang; 57 track planar, 62 mengambil solve kamera yang tertangkap. | 57 jika set datar/tak ada parallax; 56 jika tujuan hanya stabil. |
| [63-client-revision-closure](../../skills/63-client-revision-closure/SKILL.md) | Tutup putaran revisi klien | Log permintaan → frame bukti → status approval | 01 alur/beat, 39 bedah referensi, 43 desain variant. 63 audit revisi dan persetujuan. | 64/65/69 sesuai jenis deliverable bukti; 54 editable jika diizinkan. |
| [64-timed-caption-sidecar-qa](../../skills/64-timed-caption-sidecar-qa/SKILL.md) | Buktikan caption sidecar sinkron dan tidak rusak | File sidecar dan catatan timestamp bahasa/line breaks | 33 membangun caption di gambar; 46 readability gambar. 64 tidak mengubah gaya compositing. | 65 jika offset disebabkan timebase/trim. |
| [65-shot-handle-timecode-conform](../../skills/65-shot-handle-timecode-conform/SKILL.md) | Buktikan cut kembali ke editorial dengan handle dan timecode | Peta source/record timecode, frame IN/OUT dan handles diuji | 01 pacing, 14 time remap, 41 match-cut. 65 menghitung kebutuhan roundtrip, tidak membentuk timing kreatif. | 67 bila image-sequence roundtrip tidak lengkap. |
| [66-proxy-performance-workflow](../../skills/66-proxy-performance-workflow/SKILL.md) | Tingkatkan playback dengan proxy dan buktikan master kembali full-res | Peta proxy ↔ source dengan keadaan render terkunci | 48 budget piksel, 54 kumpulkan dependensi. 66 hanya substitusi preview dan pemulihan final. | 48 bila asli masih kurang detail; 54 bila handoff harus bawa sumber. |
| [67-image-sequence-render-recovery](../../skills/67-image-sequence-render-recovery/SKILL.md) | Pulihkan range frame yang hilang/rusak di image sequence | Daftar missing range dan output yang tidak mengulang frame | 14 manipulasi waktu kreatif; 65 menentukan handle/timebase; 68 melokalisasi sebab gagal, 67 memulihkan hanya range yang terbukti. | 68 jika range gagal lagi pada frame/efek yang sama. |
| [68-gpu-encoder-proof](../../skills/68-gpu-encoder-proof/SKILL.md) | Pisahkan kegagalan comp/effect dari encoder/mux | Log A/B tempat awal kegagalan tanpa ubah sistem | 00 lint presentasi, 53 memeriksa warna output, 67 memperbaiki sequence. 68 mendiagnosis tahap masalah. | 67 jika perlu recovery; 53 bila encode sukses tapi mapping warna salah. |
| [69-audio-stem-delivery-qa](../../skills/69-audio-stem-delivery-qa/SKILL.md) | Verifikasi set stem fitting picture lock | Laporan durasi/sync/channel tiap stem dan proof rekombinasi bila diminta | 09 dan 29 mendesain/menyinkron SFX atau mix; 69 memeriksa paket audio yang sudah jadi. | 65 bila sync offset dari timecode edit; 09/29 jika mix perlu dikerjakan ulang. |

## Contoh alur tanpa bentrok

- **Insert monitor bergerak:** 57 melacak bidang, 58 menaruh kembali tangan yang menutupnya, 53 membuktikan level output jika diminta. Jangan menukar ini dengan 31 yang mendesain mockup.
- **Hero maskot untuk teaser:** 47 cek versi/ciri resmi, 48 cek crop maksimum, 49 benahi interpretasi alpha **yang sudah ada**, 42 cek fringe setelah kompresi. Menilai mana yang harus dikerjakan ditentukan dari tahap pertama masalah muncul.
- **Kirim revisi editable:** 63 menentukan versi mana yang disetujui, 54 mengaudit dependensi AEP, 69 hanya memeriksa stem bila ikut dipesan. Ketiganya bukan izin untuk mengirim berkas ke pihak lain.
- **Render putus dan warna final salah:** 68 memisahkan masalah comp/effect dari encoder, 67 memulihkan frame asal yang hilang, 53 baru membuktikan profil dan range final; jangan menutupi masalah dengan LUT atau FPS baru.

## Katalog terdahulu (tidak tercakup dalam ZIP)

- 00-core-sdk-and-linter
- 01-director-pacing-story
- 02-camera-rig-transitions
- 03-typography-kinetic-text
- 04-liquid-glass-ui-cards
- 05-3d-spatial-compositing
- 06-data-charts-infographics
- 07-backgrounds-textures-lighting
- 08-color-grade-finishing-vfx
- 09-audio-sync-sfx-design
- 10-3d-rotation-orbit-gimbal
- 11-camera-flythrough-portals
- 12-transitions-whip-zoom-spin
- 13-transitions-morph-mask-luma
- 14-velocity-speedramp-timeremap
- 15-font-styling-editorial-pairing
- 16-3d-extruded-text-titles
- 17-text-liquid-blur-stretch
- 18-text-mask-matte-callout
- 19-logo-stroke-draw-reveal
- 20-logo-2d-to-3d-extrusion
- 21-logo-morph-glow-energy
- 22-2d-to-3d-ui-perspective
- 23-2d-to-3d-parallax-faux3d
- 24-ui-hud-bento-interactions
- 25-documentary-collage-map-vfx
- 26-vfx-lighting-godrays-flares
- 27-vfx-particles-atmosphere
- 28-vfx-optics-chromatic-distortion
- 29-sfx-layering-acoustic-transitions
- 30-vertical-shorts-reels-9x16
- 31-3d-device-browser-mockups
- 32-talking-head-framing-splitscreen
- 33-dynamic-spoken-captions
- 34-ae-expressions-physics-engine
- 35-glowing-node-circuit-flows
- 36-cyber-glitch-hud-displacement
- 37-liquid-wave-turbulent-morphs
- 38-viral-hooks-cta-endscreens
- 39-style-autopsy-cloner-engine
- 40-logo-motion-signature
- 41-reference-eyeline-relay
- 42-matte-and-finish-proof
- 43-lockup-variants
- 44-word-beat-title-performance
- 45-font-pairing-source-and-license
- 46-small-screen-title-optical-qa
