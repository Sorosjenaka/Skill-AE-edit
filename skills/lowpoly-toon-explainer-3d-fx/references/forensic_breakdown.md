# Forensic Reference Breakdown — `jadi_ceritanya_video_no_watermark.mp4`

- **Source File:** `media_1795470492995_b323db12.mp4` (`576x1024`, `9:16`, `30.00 fps`, `174.10s`, `5223` frames, `78` detected shots across full duration).
- **Reviewed Slice (`slice45`, `0.00–45.07s`):**
  - `21` shots reviewed and verified `100% cg_3d` (`26.6 cuts/min`, `2.15s` avg shot length; `52%` medium shots, `48%` medium close-ups, `100%` moving virtual camera).
  - Visual traits observed in `storyboard.jpg` and `shots/shot_001.jpg`, `shot_003.jpg`, `shot_004.jpg`, `shot_010.jpg`, `shot_015.jpg`, `shot_031.jpg`:
    1. All interiors and exteriors use clean low-poly 3D blocks, soft frontal + high directional lights (`PCFSoftShadowMap`), and dark ink outlines on characters and key props.
    2. Characters pair simple articulated stick limbs (`CylinderGeometry`) with round sphere heads, sleek hair/caps, dynamic blinking eyelids, expressive angled eyebrows, and multi-state animated lip-sync mouths (`shot_010.jpg`).
    3. Important facts appear as giant bold 3D in-world signage (`FEB 2021 JUMAT 26`, chalkboards `86%`, barrier gates `MINIMAL 40 TAHUN`, top-down document sheets `SURAT PENYETARAAN SMA`).
    4. Lower-third subtitles show crisp 1–2 word chunks in bold white sans-serif with thick black outline and yellow emphasis words (`sudah mundur.`, `Enam`, `Dua`), zero opaque caption box.
- **Separated Audio Stem Loudness (`volumedetect` via FFmpeg):**
  - `original.wav`: `mean_volume -15.0 dB`, `max_volume -1.7 dB`
  - `vocals.wav`: `mean_volume -16.1 dB`, `max_volume -1.6 dB`
  - `music.wav`: `mean_volume -22.1 dB`, `max_volume -2.2 dB` (`~132.5 BPM` melodic pluck/percussion loop)
  - `effects.wav`: `mean_volume -37.6 dB`, `max_volume -9.8 dB`
