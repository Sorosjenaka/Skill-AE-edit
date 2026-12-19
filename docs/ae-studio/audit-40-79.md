# Audit & Manifest Batas Tugas Terpadu · AE Studio `40–79`

Audit ini melengkapi [audit-47-69.md](audit-47-69.md) agar seluruh **40 skill tambahan (`40–79`)** memiliki satu peta batas tugas, status teknis, dan aturan handoff yang seragam terhadap modul inti SDK **`00–39`**.

**Aritmetika Paket:** `40` modul SDK inti (`00–39`, punya kode `.jsx`/script & namespace `AEStudio.*`) + **`40` panduan SOP/QA/VFX (`40–79`, murni Markdown)** = **`80` skill bernomor (`00–79`)** dari total **`274` skill** di `skills/`.

## 1. Status Audit Teknis (Terverifikasi)

| Pemeriksaan | Hasil | Catatan |
| :--- | :--- | :--- |
| Penomoran `00–79` | **Lulus (`80/80`)** | `0` nomor bolong, `0` duplikat. |
| YAML Frontmatter (`name`, `description`) | **Lulus (`80/80`)** | Semua `name` sama persis dengan nama folder; `0` error parse YAML. |
| Relasi Link Markdown | **Lulus** | `0` broken relative link di `README.md`, `docs/ae-studio/*.md`, dan `skills/40..79/SKILL.md`. |
| Batas Tugas (`Batas`/`Bukan`/`Handoff`) | **Lulus (`40/40`)** | Semua skill `40–79` memisahkan kepemilikan hasil dari `00–39`. |
| Tipe File `skills/40..79/` | **Markdown-only (`0/40` script)** | `40–79` adalah SOP/checklist/QA — **bukan** modul `AEStudio.loadDepartments()`. |
| Kepatuhan Guardrails | **Lulus** | `0` mention `ADBE Fractal Noise`, `eval.run`, `60 fps`, atau `1K`. |
| Konsistensi FPS Latihan | **Diselaraskan (`30 fps`)** | Latihan [79-dialogue-bridge-j-l-cut](../../skills/79-dialogue-bridge-j-l-cut/SKILL.md) disesuaikan ke `30 fps` (`24 fps` hanya bila master film eksplisit mengunci `24`). |
| Dependensi Plugin | **Aman** | `57-mocha-planar-corner-pin` memakai **Mocha AE** (bundled bawaan AE); tetap tidak berjalan sebagai pure ExtendScript headless. |
| Catatan `8-bit` di `71`, `74`, `76`, `77` | **Bukan konflik** | Hanya dipakai sebagai batas toleransi uji fixture (`≤ 1 tingkat kode 8-bit`), proyek tetap `16-bit`. |
| Konsistensi Nama Slug | **Minor (dibiarkan stabil)** | `77` & `78` memakai slug Bahasa Indonesia (`kontinuitas-warna-antarshot`, `halation-tepi-highlight`); tidak di-rename agar link eksternal/riwayat tidak putus. |

## 2. Tabel Batas Tugas & Handoff: `40–46` (Brand, Tipografi & QA Visual)

*(Detail lengkap `47–69` ada di [audit-47-69.md](audit-47-69.md).)*

| Modul | Pemicu | Hasil Unik | Batas vs `00–39` & Add-On Lain | Handoff |
| :--- | :--- | :--- | :--- | :--- |
| [40-logo-motion-signature](../../skills/40-logo-motion-signature/SKILL.md) | Bumper/penutup brand butuh identitas gerak logo resmi | 1 ide gerak, 3 frame kunci, bukti logo resmi utuh | `19–21` mengeksekusi trim-path/ekstrusi/morph; `40` merancang arah gerak & menjaga geometri resmi. | `42` cek tepi/grain encode; `43` buat varian instance. |
| [41-reference-eyeline-relay](../../skills/41-reference-eyeline-relay/SKILL.md) | Terjemahkan mekanik cut referensi ke storyboard orisinal | Lembar 4 kolom berbasis eyeline & landmark | `39` mengukur CPM/fingerprint otomatis; `41` membaca fungsi visual cut & merancang cut baru tanpa menyalin aset. | `01` susun beat; `73` jika cut memakai occluder fisik. |
| [42-matte-and-finish-proof](../../skills/42-matte-and-finish-proof/SKILL.md) | Diagnosis halo, kotak abu-abu, lubang visor, atau grain pecah | Bukti uji 3 latar + perbandingan A/B grain pasca-encode | `49` menafsirkan alpha impor; `58/59` membuat matte; `42` menguji kebersihan akhir sebelum/sesudah encode. | `49` jika alpha sumber salah; `59` jika backing chroma. |
| [43-lockup-variants](../../skills/43-lockup-variants/SKILL.md) | Buat 2 varian judul/logo dari 1 master tanpa saling ubah | 2 instance Essential Properties + kartu verifikasi | `03/15` mendesain tipografi; `43` mengisolasi override per instance tanpa *Push* ke master. | `46` uji keterbacaan teks panjang di layar kecil. |
| [44-word-beat-title-performance](../../skills/44-word-beat-title-performance/SKILL.md) | Judul yang tiap katanya harus mendarat di beat tidak rata | Rancangan beat per kata + easing bersih | `03/17` preset animator/morph; `44` mengunci ritme baca & jeda hold. | `45` pairing font; `46` uji baca layar kecil. |
| [45-font-pairing-source-and-license](../../skills/45-font-pairing-source-and-license/SKILL.md) | Pilih pasangan font, cek glyph, dan lisensi sebelum handoff | Daftar peran font + status lisensi & glyph | `15` menerapkan gaya/fill di AE; `45` mengaudit pemilihan, kelengkapan karakter, dan hak pakai. | `44` ritme; `54` paket handoff portabel. |
| [46-small-screen-title-optical-qa](../../skills/46-small-screen-title-optical-qa/SKILL.md) | Uji keterbacaan lower-third/callout di layar kecil pasca-encode | Catatan tabrakan overlay, kontras, dan durasi hold | `30` aturan zona aman `9:16`; `33` membangun caption; `64` cek sidecar SRT; `46` uji optik hasil encode. | `44` jika timing terlalu cepat; `64` jika sidecar. |

## 3. Tabel Batas Tugas & Handoff: `70–79` (Live-Action VFX & Sinematik Film Pendek)

| Modul | Pemicu | Hasil Unik | Batas vs `00–39` & `40–69` | Handoff |
| :--- | :--- | :--- | :--- | :--- |
| [70-live-screen-occlusion](../../skills/70-live-screen-occlusion/SKILL.md) | Ganti isi layar perangkat nyata dengan tangan/objek melintas | Precomp insert + matte occlusion + highlight kaca | `31` membuat mockup perangkat sintetis; `57` track planar; `58` roto occluder; `70` menyatukan komposit akhir layar. | `74` refleksi kaca kompleks; `75` kecocokan lensa/fokus. |
| [71-practical-light-spill](../../skills/71-practical-light-spill/SKILL.md) | Tiru pantulan cahaya lampu praktis ke kulit/dinding | Pass spill terisolasi per frame pemicu | `26` god-rays/flare atmosfer umum; `71` merespons sumber cahaya praktis terukur dalam adegan. | `77` kontinuitas antarshot; `78` halation tepi lampu. |
| [72-day-for-night-subject-sky](../../skills/72-day-for-night-subject-sky/SKILL.md) | Ubah shot eksterior siang menjadi malam tanpa merusak wajah | Grade terpisah `SKY` vs `SUBJECT` + bukti detail kulit | `08` finishing global; `51–53` manajemen warna input/output; `72` hierarki tonal siang-ke-malam per subjek. | `71` nyala lampu praktis; `77` konsistensi shot sekitar. |
| [73-occluder-hidden-cut](../../skills/73-occluder-hidden-cut/SKILL.md) | Sambung 2 take lewat tiang/bahu foreground yang melintas | Overlap + 3 marker + mask tepi belakang occluder | `12/13` transisi grafis whip/wipe; `73` memakai objek foreground rekaman nyata untuk menyembunyikan cut. | `58` jika tepi kompleks; `79` jembatan audio di bawah cut. |
| [74-window-reflection-composite](../../skills/74-window-reflection-composite/SKILL.md) | Gabung pantulan lingkungan di kaca tanpa menutup subjek | Precomp refleksi terpisah + matte kaca + opsi ghost terukur | `04/22` efek kaca UI; `70` layar perangkat; `74` fisika pantulan jendela (sisi kamera vs belakang kaca). | `57/58` jika perlu track/roto; `75` ketajaman pantulan. |
| [75-lens-response-for-inserts](../../skills/75-lens-response-for-inserts/SKILL.md) | Insert CG tampak terlalu tajam atau lurus di pinggir frame | Pengukuran distorsi radial vs defokus + bukti A/B | `11/28` efek lensa/aberration gaya; `61` rolling shutter; `62` camera solve; `75` menyamakan lensa insert ke plate. | `76` jika insert masih terasa melayang dari permukaan. |
| [76-prop-to-surface-contact](../../skills/76-prop-to-surface-contact/SKILL.md) | Prop/objek tampak melayang di atas meja/lantai | Patch kontak rapat + cast shadow terarah + bounce halus | `05/22` bayangan kartu UI; `76` kontak fisik prop terhadap permukaan pada live plate. | `75` kecocokan blur/lensa; `77` warna kontak. |
| [77-kontinuitas-warna-antarshot](../../skills/77-kontinuitas-warna-antarshot/SKILL.md) | Warna/eksposur melompat antar shot bersebelahan | Match swatch netral + perbandingan Reference/Current | `08` look artistik/grade global; `51–53` profil & level teknis; `77` menjaga keselarasan shot ke shot. | `78` pass halation opsional; `53` proof SDR final. |
| [78-halation-tepi-highlight](../../skills/78-halation-tepi-highlight/SKILL.md) | Lampu praktis butuh pijar merah tipis tepi ala stok film | Precomp `H_SOURCE` → `H_RING` (Subtract) → Screen terkontrol | `08` grain/look; `19/21` glow logo; `26` flare; `28` chromatic aberration; `78` khusus cincin merah tipis di tepi highlight. | `08` finishing akhir & grain tipis bila diminta. |
| [79-dialogue-bridge-j-l-cut](../../skills/79-dialogue-bridge-j-l-cut/SKILL.md) | Jembatani ruang/dialog melewati titik potong gambar | Handle audio `J-cut` / `L-cut` tanpa menggeser sync bibir | `09/29` desain & stacking SFX hit; `69` QA stem ekspor; `79` hanya menggeser batas klip audio relatif ke cut gambar. | `69` validasi stem setelah picture lock. |

## 4. Area Abu-Abu Terdekat (Panduan Anti Salah Pilih)

1. **Layar Perangkat Nyata (`57` vs `58` vs `70` vs `31`)**:
   - Mockup UI sintetis tanpa rekaman tangan/bezel nyata → **`31`**.
   - Rekaman nyata: cari 4 sudut/track planar → **`57`**, potong tangan/occluder → **`58`**, komposit isi layar + fokus + refleksi → **`70`**.
2. **Warna & Cahaya (`08` vs `51–53` vs `71/72/77/78`)**:
   - Tag input / linear-light A/B / proof level SDR → **`51` / `52` / `53`**.
   - Match warna shot A ke shot B → **`77`**; siang ke malam → **`72`**; spill lampu praktis → **`71`**; pijar merah tepi highlight → **`78`**; finishing look + grain Layer #1 → **`08`**.
3. **Logo (`19–21` vs `40` vs `43` vs `47`)**:
   - Ide arah gerak resmi → **`40`**; eksekusi trim/3D/morph → **`19–21`**; varian Essential Properties → **`43`**; audit identitas plate maskot → **`47`**.
