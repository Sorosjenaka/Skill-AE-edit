# Panduan Praktis Adaptasi 4-Pillar Formula ke Produksi Studio (`Museng` 3D & 2D Motions)

Dokumen ini menerjemahkan 4 video masterclass (`fb video 2..5.mp4`) langsung ke alur kerja nyata `bot-master-script`, `bot-video-animasi` (3D SDF Crisp MSAA), dan `bot-video-motions` (2D Editorial / Remotion / HyperFrames).

---

## A. Blueprint Naskah 3D Story Indonesia (60–95 Detik) — Gabungan 4 Pilar

Gunakan struktur 7 babak ini saat menulis `MASTER_SCRIPT.md` untuk channel **`@museng36`**:

| Babak | Waktu (Target ~75s) | Pilar Aktif | Tugas Naratif & Visual 3D Wajib |
|---|---|---|---|
| **1. Frame-0 & Novelty Hook** | `00:00 – 00:04` | **Pilar 4 (New Reveal + Contrast)** + **Pilar 3 (Action Loop)** | Close-up ekspresi kuat (`SHOCK`/`SMUG`/`PANIC`) + **aksi fisik sudah berjalan** (menuang air nyaris tumpah, mengetuk pintu jam 12, meremas struk Rp 500rb). Kalimat 1 langsung benturkan *Old Belief vs New Reveal* tanpa basa-basi. |
| **2. Stakes Trio Lock** | `00:04 – 00:12` | **Pilar 2 (Step 1: Stakes)** + **Pilar 1 (Level 3 Fortuneteller)** | Kunci 3 elemen: (a) Tokoh relatable, (b) Apa yang terancam hilang (uang makan, kosan, kerjaan, harga diri), (c) **Deadline jelas** (jam 12 malam, 5 menit lagi, besok pagi). |
| **3. The Big Question & Escalation 1** | `00:12 – 00:26` | **Pilar 2 (Step 2: Big Question)** + **Pilar 1 (Level 2 Misdirection #1)** | Penonton bertanya *"Bisa nggak dia lolos?"*. Karakter mencoba cara paling masuk akal — **sambil melakukan aksi fisik taktil** (membuka laci, memindahkan barang, menghitung koin). |
| **4. Mini-Payoff → Re-Hook #1** | `00:26 – 00:40` | **Pilar 1 (Level 4 Loops)** + **Pilar 4 (Step 3: Urgency Turbo)** | Masalah kecil tampak mulai beres (`✓`), TAPI langsung muncul batasan waktu/anomali baru (`?`) yang mempersempit ruang gerak (jam berdetak lebih kencang, suara langkah mendekat). |
| **5. THE HEAD FAKE (False Victory / Flip)** | `00:40 – 00:56` | **Pilar 2 (Step 3: Head Fake)** + **Pilar 1 (Level 2 Misdirection #2)** | Berikan **kemenangan palsu selama 2–3 detik** (*"Akhirnya berhasil!"*, senyum lega) → **HANTAM BALIKAN EKSTREM** (*"Tapi ternyata..."*) dengan jeda hening BGM `0.3s` + *snap* ekspresi wajah dari lega ke syok. |
| **6. Bullseye Proof + Money Line** | `00:56 – 01:08` | **Pilar 4 (Step 4: Bullseye Proof)** + **Viral Share V6** | Tunjukkan **bukti diegetik 3D yang tak terbantahkan** di layar (closeup struk, kalender, layar HP, lapisan aspal 1cm, saldo `00:00`) + 1 **Money Line** tajam yang paling mudah dikutip/dikirim ke WhatsApp. |
| **7. Karma Payoff & Loop Cut** | `01:08 – 01:15` | **Pilar 2 (Step 4: Re-Hook)** + **Pilar 1 (Level 5 Maestro)** | Tutup dengan karma ironis / lingkaran penuh ke Frame-0. Potong bersih tanpa outro panjang agar AVD menyentuh `95–105%`. |

---

## B. Bank Ide "Retention by Action" untuk Karakter 3D (`Museng`)

Jangan biarkan karakter 3D berdiri diam sambil bicara (`117 views` trap). Pasangkan dialog dengan salah satu **Physical Action Open-Loop** berikut (semua ringan di-rig Three.js/SDF dengan `blendPose`):

| Jenis Adegan | Aksi Pasif (DILARANG) | Aksi Open-Loop (WAJIB DIPAKAI) | Efek ke Otak Penonton |
|---|---|---|---|
| **Dialog di Meja / Warung** | Duduk diam, tangan di paha, mulut gerak | Menuang teh/kopi ke gelas bening yang airnya naik nyaris meluber (`0% -> 95%`), atau menyusun menara gelas/koin tinggi yang mulai miring | Otak menunggu air tumpah / menara roboh |
| **Diskusi Tagihan / Gaji** | Berdiri pegang kertas statis | Menggeser/menghitung lembaran uang satu per satu dari tumpukan tebal yang terus menyusut sampai sisa 1 lembar | Otak menghitung bersama sampai habis |
| **Misteri Kosan / Malam Hari** | Berdiri melihat pintu | Memutar kenop pintu perlahan (`0° -> 45°`), atau mendekatkan kunci ke lubang gembok sambil jarum jam dinding mendekati `12:00` | Otak menahan napas menunggu pintu terbuka / jam berdentang |
| **Satire Proyek / Kantor** | Berdiri menjelaskan proyek | Menyekop aspal/pasir berirama, mengetik/stempel dokumen cepat (*thump-thump-thump*), atau mengupas lapisan aspal setipis kerupuk | Ritme taktil + antisipasi bukti rusak |
| **Antrean / Parkir / Macet** | Berdiri bengong di antrean | Maju selangkah demi selangkah ke kasir sambil meteran waktu/angka tagihan di belakang terus berputar naik | Progres visual (*Zeigarnik*) menuju klimaks |

---

## C. Blueprint 2D Editorial Motion Graphics (Adaptasi `fb video 2, 3, 5` untuk `bot-video-motions`)

Jika membuat konten edukasi/penjelasan/framework vertikal 9:16:
- **Pilih 1 dari 2 Tema Signature**:
  1. **Dark-Grid Crimson Editorial (`fb video 2 & 5`)**:
     - Canvas `#0B0B0D` + subtle dot-grid, Card `#16161B` border `#3A3A44`, Accent Crimson `#E11D48` / `#B91C1C`, Highlight Green `#22C55E`, **2× Polarity Flip ke `#ECECEE`** pada *Bullseye Proof* & *CTA*.
     - Layout: 70% atas = Master Hub / Diagram kumulatif warna; 30% bawah = Presenter PiP dengan pop-out kepala/tangan.
  2. **Warm-Cream Coral Minimalist (`fb video 3`)**:
     - Canvas `#F4EFEA` + soft peach radial glow `#F4D3C5`, Card `#FFFFFF`, Accent Coral `#EA4E2E`, Ink `#141414`, Error Red `#C9181E`, Solved Green `#1FBF5B`.
     - Layout: `y 5–11%` stepper `1/4 → 4/4`, `y 12–19%` Dual-Font Headline (Sans Bold + Serif Italic Coral), `y 22–47%` UI Card Stage miring ±2°, `y 52–100%` Maskot 2D dengan **minimal 6–8 pose unik** + lip-sync.
- **Aturan Running Example**: Pakai **1 contoh super konkret** (mis. 1 karakter/1 kasus nyata) yang terus dibawa & di-upgrade dari Step 1 hingga Step 4, bukan ganti-ganti contoh abstrak setiap langkah.
