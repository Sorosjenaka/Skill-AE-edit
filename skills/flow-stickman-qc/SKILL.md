---
name: flow-stickman-qc
description: Parallel Google Flow still-image production and independent visual QC for stickman shots and thumbnails. Use on generation, repair, resume, or audit requests involving Flow cards, style drift into humans, extra hands or limbs, prop placement, and final 2K downloads.
---

# Antrean Flow dan pemeriksaan stickman

Mulai dari shot yang diminta dan antrean yang sudah ada. Di workspace blueprint seperti `RESEARCH`, kerjakan brief/QC terhadap file lokal dan teruskan bagian browser ke operator produksi sesuai batas proyek. Mode **audit/cek** hanya memeriksa; generate/perbaiki hanya jika itu bagian dari permintaan produksi. Jangan jadikan screenshot UI atau instruksi setup sebagai permintaan untuk memulai episode.

## Bagi pekerjaan, bukan tab browser

- Ambil brief per shot dari manifest episode (`shots[].id`, `flow_2k_prompt`, `ref_slots` bila tersedia). Kaitkan karakter, pose, kamera, objek dan letaknya dengan ID shot. Gunakan style sheet yang ditetapkan episode; gunakan B4++ saat itulah gaya yang diminta. Shot insert boleh hanya memperlihatkan tangan atau tidak memiliki karakter.
- Gunakan `invoke_subagent` untuk `flow-shot-brief` pada kelompok ID yang independen bila prompt perlu disusun/diperbaiki. Lewati peran ini bila prompt terkunci sudah siap. Jangan menyusun ulang seluruh episode.
- Berikan satu operator `browser` kepemilikan atas submit, pemilihan kartu, dan unduh dalam satu proyek Flow. Operator boleh mengantrekan beberapa shot independen melalui batch yang didukung Flow. Teruskan preview yang selesai ke QC sambil Flow mengerjakan sisanya. Shot yang wajib memakai hasil shot sebelumnya baru disubmit setelah referensinya lulus.
- Mulai dengan **4 slot pengecekan**, pilih 1–6 sesuai antrean dan kapasitas. Batas itu untuk total pemeriksa aktif per episode, termasuk ketika dua gelombang bertumpuk. Sisakan slot untuk operator. Worker menilai satu frame per tugas; gabungkan gaya, anatomi dan posisi dalam satu kali lihat. Tidak perlu rapat agen, polling, atau laporan Markdown per gambar. Jika ada pembatasan dari layanan, turunkan paralelisme atau ikuti cooldown; lanjutkan QC lokal yang sudah siap.
- Di percakapan app yang sudah aktif, prioritaskan subagent native: gunakan kembali pemeriksa idle untuk kartu berikutnya dengan tiket, brief dan gambar baru. Setelah empat gambar dalam satu konteks, ganti pemeriksa. Gunakan pool CLI terutama untuk batch file lokal dari terminal. Tidak perlu meluncurkan proses baru hanya untuk menamai/menyalin file.

## Alur per kartu

1. Catat **shot + ID kartu/versi atau locator stabil** saat submit/hasil muncul. Jangan cocokkan berdasarkan urutan grid, nama download, atau file paling baru. Buka preview satu kartu tanpa UI menutupi gambar, simpan **sekali** di staging yang dapat dibaca reviewer. Jika tidak ada ID internal yang ditampilkan, gunakan locator kartu unik yang bisa dibuka lagi dan cocokkan kembali artwork; bila tidak bisa membedakan dua kartu, tahan. Untuk audit aset lokal gunakan file yang sudah ada. Berikan `reference` jika style/identitas bergantung pada anchor; `detail` opsional untuk crop sendi/objek yang meragukan.
2. Lanjutkan saat preview pertama siap, tidak perlu menunggu satu episode. Pilih **satu** jalur: untuk sekumpulan file lokal pilih `scripts/review_local.py` (satu panggilan untuk prepare + beberapa pemeriksa AGY paralel + pencatatan tiap hasil begitu selesai; lihat perintah di bawah). Untuk delegasi di panel AGY, pakai `scripts/gate.py prepare` lalu `invoke_subagent` atau, bila tersedia, native `run_workflow` dengan `ScriptPath` absolut ke **`scripts/review_wave.py`**, `Args={"jobs": <jobs dari prepare>, "workers": 4}`. Lewati bila `jobs` kosong. `review_wave.py` memerlukan host AGY, jangan jalankan dengan `python review_wave.py`. Model native default `inherit`. Jika model tidak bisa melihat piksel, pakai reviewer visual yang tersedia untuk proyek (`vision_tier` opsional `flash`/`pro` pada native workflow); bila tetap tidak bisa, `HOLD`.
3. Hanya pada jalur native: kirim array keluaran workflow **tanpa mengubah penilaian** ke `gate.py record`. Untuk satu gambar mendesak, pakai `invoke_subagent` asli dengan tipe `flow-pixel-review`, beberapa panggilan paralel untuk shot independen. Kirim `image`, `reference`, `detail`, `brief`; ikat hasil ke `ticket` dan `asset` yang menjadi tugas worker itu. Bentuk laporan ada di bawah. Jangan memulai dua jalur reviewer untuk job yang masih berjalan. Jika host headless tidak mengizinkan dynamic workflow, gunakan perintah batch lokal di sesi yang punya izin normal; jangan ubah pengaturan izin.
4. **`PASS_PREVIEW`**: operator boleh unduh **2K Resolusi ditingkatkan** dari kartu/versi yang sama, **ke staging**, lalu jalankan `gate.py publish`. File yang sudah ada secara lokal langsung masuk ke langkah ini tanpa download kedua. **`RETRY`**: untuk pekerjaan produksi, kirim kembali hanya shot itu ke Flow dengan `review.repair`, anchor semula, dan penempatan eksplisit. Gunakan ID versi baru. Maksimum dua regenerasi setelah gambar pertama; `HOLD_LIMIT` berarti berhenti pada shot itu dan teruskan yang lain. Dalam mode audit, laporkan `RETRY` tanpa submit. **`HOLD`**: jika buram/terhalang, ambil detail atau preview lebih besar dari kartu yang sama dan periksa sekali lagi dengan `recheck:true`; jangan menghabiskan kredit generate untuk persoalan keterbacaan. Jika masih ambigu atau model tidak tersedia, biarkan tertahan. HOLD dengan `reason` timeout berarti waktu model kurang, bukan kegagalan penilaian: ulangi kartu yang sama dengan `--timeout` lebih besar (sampai 240; frame berat dengan override model High butuh ~3 menit), atau beralih ke pemeriksa native di app yang lebih cepat. **`BLOCKED`**: baca alasan; ini bukan izin unduh atau publikasi.
5. `publish` membandingkan framing/warna preview, identitas tiket, file yang dapat di-decode dan dimensi 2752×1536 (vertikal 1536×2752). Perbandingan resolusi rendah hanya mencegah salah ambil kartu, bukan penilai anatomi. Jika upscale mengubah detail, hash/frame berbeda, atau shot berisiko (kerumunan, tangan kecil, occlusion berat), cocokkan ID lalu `prepare` lagi dengan gambar 2K sebagai `image` dan `recheck:true` untuk review piksel final sebelum publikasi. Jika salah kartu, ambil yang benar; jangan mengesahkan file asing dengan recheck. `PUBLISHED` saja yang dilaporkan sebagai file final. Konflik dengan file lama: simpan kandidat di staging, sebutkan kedua versi, jangan timpa.

## Antarmuka satu penulis

Pakai file `scripts/gate.py` relatif terhadap folder skill. Di Windows global:

```powershell
$gate = "$HOME\.gemini\config\skills\flow-stickman-qc\scripts\gate.py"
# Jalur batch lokal: satu command, tidak perlu prepare/record terpisah. Dari app, teruskan
# slug persis model aktif lewat --model jika diketahui; tanpa flag ini CLI memakai default CLI.
$pool = Join-Path (Split-Path $gate) review_local.py
ConvertTo-Json -InputObject @($cards) -Depth 10 -Compress | python $pool --root $episode --workers 4
# Alternatif native AGY saja, bukan langkah tambahan sesudah pool:
# $episode = folder episode/staging yang sudah ada. Pipe array JSON, termasuk untuk satu item.
ConvertTo-Json -InputObject @($cards) -Depth 10 -Compress | python $gate prepare --root $episode
ConvertTo-Json -InputObject @($reviews) -Depth 10 -Compress | python $gate record --root $episode
ConvertTo-Json -InputObject @($downloads) -Depth 10 -Compress | python $gate publish --root $episode
python $gate status --root $episode
```

- **cards**: `[{"shot":"S050","asset":"<ID-kartu-versi>","image":"staging/card.jpg","brief":"Satu stickman di bawah meja; satu sarung tangan menghadap cahaya dari kanan, tangan lain di lantai."}]`. Opsional: `reference`, `detail`, `ratio` (`16:9` default atau `9:16`), `folder` (`shots` default atau `thumbs`), `recheck` (boolean). Path relatif ke `--root`, path absolut juga didukung. Cantumkan anchor yang disyaratkan brief; jangan diam-diam menghilangkannya jika hilang.
- Untuk episode dengan `prompts_ep01.json`, tambahkan **`--manifest prompts_ep01.json`** ke `prepare` atau `review_local.py`. Kirim hanya `shot`, `asset`, dan `image`; script mengisi prompt dan `slot1_style_anchor` dari ID shot tanpa menyalin prompt panjang ke chat. Brief pendek eksplisit boleh menggantikan prompt jika pose dan relasi penting tetap lengkap. Jika ada character sheet khusus, sertakan deskripsi identitas di brief dan lembar yang benar sebagai referensi. Untuk thumbnail dengan ID di luar `shots[]`, kirim brief eksplisit tanpa `--manifest`.
- **reviews**: `[{"ticket":"<dari prepare>","asset":"<ID>","review":{...}}]`. Review: `seen` boolean; `style`, `anatomy`, `layout`, `brief` masing-masing `{"grade":"ok|defect|unclear","evidence":"observasi spesifik + posisi"}`; `reason` string; `repair` satu perubahan konkret jika cacat. Jangan isi bukti dari teks prompt. `[{"ticket":"...","asset":"...","review":{"seen":false,"reason":"reviewer tidak bisa membaca piksel"}}]` sah untuk menahan kartu.
- **downloads**: `[{"ticket":"<tiket lulus>","asset":"<ID yang sama>","file":"staging/flow-2k.jpg"}]`.
- `--input <path>` menerima array JSON yang sudah ada. Periksa `status` untuk **setiap item**, termasuk saat proses keluar sukses. Satu ledger SQLite di `.flow-qc/ledger.sqlite3` menyimpan keputusan per versi; pakai ulang setelah restart. Tidak perlu file per agen. Perbarui log produksi lama sekali per batch untuk aset `PUBLISHED` saja. Ringkas ID lulus, diperbaiki, dan tertahan kepada pengguna.
