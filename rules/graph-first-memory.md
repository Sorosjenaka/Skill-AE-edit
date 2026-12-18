---
trigger: always_on
description: Gunakan memory graph codebase-memory sebelum membaca file; baca file seminimal mungkin.
---

# Grafik dulu, file kemudian (hemat limit)

1. **Cari lewat grafik, bukan baca ulang file.** Untuk menemukan simbol, fungsi, dokumen, naskah, atau struktur di proyek terindeks (`D:\Video Experiment\...`), panggil `mcp_codebase-memory-mcp_search_graph` / `trace_path` / `get_code_snippet` / `get_architecture` (tool eager, panggil langsung). Cek `list_projects`/`index_status` sekali di awal sesi; jangan ulang tiap giliran.
2. **Baca file hanya untuk potongan persis yang graph tunjuk** via `get_code_snippet`. Baca seluruh file (`read_file` penuh) maksimal 2 file per tugas, hanya bila graph tidak punya jawabannya. `grep`/globe menyapu folder = jalan terakhir, setelah `check_index_coverage` bilang gap.
3. **Jangan indeks ulang yang sudah ada.** Bila `index_status` fresh, langsung pakai. `index_repository` hanya untuk repo/folder baru atau setelah `detect_changes` melaporkan perubahan besar.
4. **Lanjutkan sesi, jangan eksplorasi ulang.** Untuk pekerjaan berlanjut, pakai `agy -c` / `--conversation` dan baca catatan sesi/artefak yang sudah ada; jangan memetakan ulang proyek yang sudah pernah dipetakan di percakapan yang sama.
5. **Rangkum sekali.** Jawab langsung dari bukti graph; kutip path + simbol. Hindari dump isi file panjang ke chat.
