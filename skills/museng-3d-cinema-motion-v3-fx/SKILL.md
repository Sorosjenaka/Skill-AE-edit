---
name: museng-3d-cinema-motion-v3-fx
description: Production-hardened Vertical 9:16 3D Story Cinema + Kinetic Motion Graphics Fusion + Stop-Scroll Thumbnail System forged from MUSENG EP018 ("Kursi Kosong di Pojok Kelas" — 117.03s, 1080x1920 @ 30fps, 0 defects). Bundles raycast-conformal dual-patch faces (zero floating/detached mouths on collars), zero-occlusion transparent glasses lenses, natural cradled prop grips (zero hand-through-book piercing), open-aisle desk clearance math, exact subtitles.ass audio-locked 2D-over-3D kinetic motion graphics (chalkboard icon counters, frosted liquid-glass chat notifications with typing indicator, impact shockwaves, radial anime speed-lines, golden dust motes, excuse-strikethrough pills), and automated 9:16 + 16:9 Stop-Scroll Thumbnail generation with lossless MP4 attached_pic embedding. Use whenever producing or upgrading 3D Indonesian/global story animation Shorts, Reels, or TikToks with bot-video-animasi or bot-master-script.
---

# MUSENG 3D Story Cinema + Kinetic Motion Graphics Fusion (`museng-3d-cinema-motion-v3-fx`)

Sistem produksi animasi 3D cerita vertikal (`1080×1920 @ 30fps`) yang memadukan **Direct Hardware MSAA WebGL2 SDF 3D** dengan **lapisan 2D Kinetic Motion Graphics, Diegetic VFX, & Stop-Scroll Thumbnail Engineering**, dikeraskan melalui 6 ronde *zero-defect visual audit* pada produksi nyata **EP018 (*"Kursi Kosong di Pojok Kelas"*)**.

---

## 1. Arsitektur Inti (Wajib di Setiap Episode)

### A. Crisp Direct Hardware MSAA 3D (0% Burik / 0% `post3d`)
- Inisialisasi WebGL2 via `layer3d(1080, 1920, { antialias: true, fov: 42, toneMapping: 'none' })`, render langsung `L.renderer.render(scene, camera)` ke kanvas 2D `stageCtx` (`HOLD = 1` penuh `30 fps`).
- Seluruh `look3d.ramp()` wajib `stipple: 0.0`, `boil: 0.0`, `softness: 0.09`.
- **DILARANG** memakai `post3d.chain()` (`dof`, `mottle`, `grain`, `flicker`) yang merusak ketajaman MSAA.
- Terapkan **5 Emotional Color-Grading Moods** via `stageCtx.filter` + langit/kabut/cahaya (Daylight -> Desaturated `saturate(0.28)` -> Indigo Night Practical Lamp -> Volumetric Sunbeams -> Golden Sunset Finale) tanpa mematikan MSAA.

### B. Conformal Dual-Patch Face Controller (Anti-Mulut-Copot & Anti-Mata-Hilang)
Lihat implementasi siap pakai di `references/conformal_face_and_glasses.js`.
1. **DILARANG `CylinderGeometry` mengambang** di depan dagu (`z_front = 0.196` di `y = 1.216`) — saat tokoh menunduk atau kamera dari atas, celah `2–4 cm` akan memproyeksikan mulut **copot melayang ke kerah baju**.
2. **WAJIB `buildConformalFacePatch(fig, yMin, yMax, thetaHalf, uSegs, vSegs, normalOffset)`**:
   - Raycast langsung ke geometri mesh `head` asli masing-masing karakter pada *rest pose* lalu offset **`+2.8–3.4 mm`** sepanjang normal kulit:
     - `eyeMesh`: `y = 1.276..1.404`, `thetaHalf = 0.66`, `normalOffset = 0.0034`, `renderOrder = 2`.
     - `mouthMesh`: `y = 1.194..1.268` (pusat `y = 1.231` tepat di bawah hidung, aman jauh di atas kurva dagu), `thetaHalf = 0.50`, `normalOffset = 0.0032`, `renderOrder = 2`.
   - Attach ke tulang kepala dengan `fig.attach(mesh, 'head', [0, 0, 0])`.
3. **ANTI-MATA-HILANG DI BALIK KACAMATA**:
   - Seluruh lensa transparan (`buildGlasses`) WAJIB memakai **`depthWrite: false`** dan **`renderOrder = 5`** (lebih tinggi dari `eyeMesh.renderOrder = 2`), sehingga pada sudut 3/4 lensa tidak pernah menulis *depth buffer* dan menghapus mata di belakangnya.
4. **ANTI-AKSESORI-TEMBUS-RAMBUT**:
   - Jangan memasang torus bando/topi mentah jika ujungnya menembus pelipis/rambut; selalu cek *close-up* 3/4 sebelum render. Jika karakter sudah punya siluet rambut + jaket/kardigan kuat, hindari aksesori kepala yang rawan *clipping*.

### C. Properti Nyata, Genggaman Alami, & Matematika Lorong Anti-Tembus Meja
Lihat implementasi siap pakai di `references/real_props_and_cradle_grip.js`.
1. **Buku/Properti Harus Terbaca Nyata**:
   - Jangan pakai 1 `BoxGeometry` warna solid (terlihat seperti ubin/kotak aneh). Bangun buku nyata dengan **blok halaman putih-krem** terlihat di 3 sisi terbuka, sampul atas/bawah terpisah, punggung jilid lebih gelap, dan **stiker label garis putih** di sampul depan.
2. **Cara Memegang Buku yang Alami (Cradled Chest Grip — 0% Tembus Tangan)**:
   - Jangan menggantung buku dari tepi atas seperti tas dan jangan menembuskan tangan di tengah sampul.
   - Tekuk lengan kiri melintang di depan dada bawah/pinggang (`l_hand`), lalu posisikan buku **tegak merapat ke dada di BELAKANG lengan bawah (`z - 0.056`) dan BERTUMPU DI ATAS tangan/lengan bawah (`y + 0.125`)** — sehingga seluruh lengan & tangan menopang dari bawah-depan secara alami, lalu meluncur jatuh dengan gravitasi saat tangan terangkat kaget.
3. **Matematika Lorong Bebas Tembus Meja/Kursi**:
   - Selalu hitung *bounding box* X/Z tiap meja (mis. meja lebar `0.86m` di `x = NX` menempati `NX ± 0.43`, dan `z = 0.44 ± 0.28 = [0.16, 0.72]`).
   - Karakter berdiri WAJIB ditempatkan di **tengah lorong kosong** dengan jarak bersih minimal **`>= 0.25m`** dari tepi meja terdekat (karena radius torso `~0.17m`, memberi celah udara aman `>= 8 cm`).
   - Saat menjangkau meletakkan benda di atas meja, jaga target `y >= deskTopY + 0.10` (`0.76m > 0.66m`) agar lengan tidak pernah menembus papan kayu meja.

---

## 2. Perpaduan 2D Kinetic Motion Graphics & Diegetic VFX (`references/motion_fx_fusion.js`)

Komposisikan lapisan vektor 2D tajam (`stageCtx`, `1080×1920`) langsung di atas render 3D MSAA **setelah `drawVignette()`**, 100% deterministik (**0 `Math.random()`**) dan bebas bentrok dengan zona aman subtitle (`y = 72–79%` untuk default, `y = 12–19%` untuk mode `Upper`):

1. **Audio-Locked Kinetic Explainer Board (WAJIB Sinkron `subtitles.ass` ±0.05s!)**:
   - **JANGAN menebak waktu muncul teks.** Baca `timeline.json` (`shots[i].start`) dan `subtitles.ass` untuk mengunci setiap baris animasi tepat ke milidetik narator mengucapkannya:
     - Fase pengantar: tampilkan sub-header halus (mis. `HITUNGAN YANG SERING DILUPAKAN`) agar tidak membocorkan persamaan terlalu cepat.
     - Baris 1, Baris 2, Garis Pembagi Kapur Berkilau, dan Baris Hasil (`= 11`) masuk dengan *spring overshoot* (`easeOutBack`), *rolling counter*, **deretan ikon siluet orang animasi** yang muncul beruntun lalu menyatu warna pada momen hasil, serta **sapuan *highlighter* & garis bawah emas** tepat di kata kunci klimaks.
2. **Animated Frosted Liquid-Glass Chat UI** (pengganti kartu 3D statis):
   - Kartu notifikasi kaca buram `1080p` di zona aman atas (`y = 278..723`, 100% di atas kepala tokoh), lengkap dengan lencana merah *unread* memantul (`1 -> 2 -> 3`) sinkron bunyi ping, **indikator mengetik `• • •`**, gelembung pesan *spring slide-up* bertimestamp, dan status *read-receipt* dingin.
3. **Diegetic Impact VFX & Atmosfer**:
   - **Impact Shockwave Rings + Radial Sparks**: sinkron ke setiap hentakan fisik (gebrak meja, tendang tas, intimidasi, lemparan kertas).
   - **Radial Anime Speed-Lines + Micro Impact Flash (`0.09–0.12s`)**: di tepi layar saat konfrontasi puncak & *karma shock* (tengah wajah tetap 100% bersih).
   - **Editorial Strikethrough Pills**: pil kutipan alasan (`"CUMA BERCANDA"`, `"BUKAN URUSANKU"`) dengan coretan merah animasi sinkron ucapan narator.
   - **Floating Golden Sunset Dust Motes**: 28 partikel bokeh emas melayang naik di dalam *volumetric sunbeams* pada pembuka & penutup *Full-Circle Mirror Loop*.
4. **LARANGAN KERAS SPOILER HUD BANNER**: Semua teks pembuka/editorial wajib memancing rasa ingin tahu tanpa pernah membocorkan plot twist atau akhir cerita.

---

## 3. Stop-Scroll Thumbnail Engineering & Lossless MP4 Cover Embed (`scripts/build_stop_scroll_thumbnails.py`)

Ikuti `MUSENG_THUMBNAIL_STOP_SCROLL_GUIDE.md` (aturan 3 elemen: wajah *close-up* ekspresi ekstrem + 1 objek paradoks kontras + 3–4 kata pemicu penasaran tanpa spoiler):
1. Render 3 aset dari adegan 3D MSAA asli (`blink = 0`, `blur = 0`):
   - `<EP>_Thumbnail_9x16_Shorts.png` (`1080×1920`, geser wajah ke bawah secukupnya agar teks judul di `y = 13–26%` 100% di atas alis, dan sisipkan objek paradoks di dalam zona aman *grid profil* `3:4`).
   - `<EP>_Thumbnail_16x9_YouTube.png` (`1280×720`, komposisi *diagonal slash split*: wajah syok kiri vs objek paradoks kanan + teks anti-terpotong).
   - `out/thumbnail_check.jpg` (audit 3 panel: Full `9:16` Feed + Crop `3:4` Grid Profil + versi mini `180px` *Mobile Squint Test*).
2. **Tanamkan Cover `9:16` Langsung ke Kontainer MP4 (*Lossless*)**:
   ```bash
   ffmpeg -y -threads 4 -i video.mp4 -i thumb_9x16.png \
     -map 0:v:0 -map 0:a:0 -map 1:v:0 \
     -c:v:0 copy -c:a:0 copy -c:v:1 png \
     -disposition:v:1 attached_pic -movflags +faststart out_with_cover.mp4
   ```

---

## 4. Pipeline Render GPU & Hard-Gate Zero-Defect QA (Wajib Sebelum Lapor Selesai)

1. **Zoomed Close-Up Pre-Render Audit (Wajib Sebelum Render Full HD)**:
   - Render *contact sheet close-up* wajah menunduk (cek mulut 0% copot ke kerah), sudut 3/4 berkacamata (cek kedua mata 100% terlihat), genggaman properti di tangan (cek 0% tembus sampul), posisi kaki/pinggul terhadap meja (cek 0% tembus kayu), dan sinkronisasi papan tulis/motion FX terhadap `subtitles.ass`.
2. **Fast GPU Render Windows (`render_3d_v6_gpu_fast.py`)**:
   - Wajib `--use-angle=d3d11` + `--workers 2` + `h264_amf` (`~3 menit` untuk 2 menit `1080×1920 @ 30fps`, aman di laptop 7.2 GB RAM).
3. **Final Verification Gate**:
   - Verifikasi `SHA256_MATCH = True` antara salinan proyek & root output.
   - Jalankan `qa.py` -> pastikan `BLACKDETECT = 0`, `FREEZEDETECT = 0`, loudness `-14.5 ± 0.5 LUFS`, `BAD_PUNCT = []`, dan inspeksi seluruh `qa_sheet_*.jpg` + tonton langsung file `.mp4` final penuh via `read_file`.
