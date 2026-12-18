# Production Pitfalls & Permanent Fixes (Learned Across EP_US01, EP_US02 & EP_US03)

1. **Multi-Clip Verification Confirmation Bias (Word Bleed Across Slides)**:
   - *Symptom*: Sending 4–6 WAV clips in one prompt WITH `EXPECTED SCRIPT` caused `gemini-3.5-flash` to hallucinate missing words and miss adjacent-sentence leaks (`Q017->Q018`, `Q030->Q034`, `Q035->Q036`, `Q057`).
   - *Permanent Fix*: Always run **1-clip-per-request BLIND transcription** (`--workers 2`, ZERO script hint in prompt!) and mathematically compare opening/closing words and word counts in Python. Re-synthesize every flagged clip solo 1-by-1.

2. **Subtitle Lag from Proportional Character Estimation**:
   - *Symptom*: Splitting subtitle cue durations by `len(cue) / total_chars` drifted `1.2s–4.2s` behind/ahead of the actual voice whenever the narrator paused dramatically or sped up.
   - *Permanent Fix*: Generate `synced_human_cues.json` using **real audio timestamps** per WAV clip with `-0.05s` perceptual look-ahead, and feed that single JSON to 16:9 burn-in, `.srt`, AND 9:16 Shorts!

3. **AI-Looking Punctuation, ALL-CAPS, ASR Homophones, & Duplicate Echo Cues**:
   - *Symptom*: Raw script CSVs contained `;`, `:`, `...`, `—`, `!!`, `?!`, and ALL-CAPS; Gemini ASR occasionally misheard homophones (`break` vs `brake`, `mini boss` vs `minibus`, `squeezehound` vs `squeeze horn`), misspelled character names (`Kamo/Kuma/Como`), echoed trailing phrases (`in brown street water` twice on `H053`), or emitted cues `> 46` chars.
   - *Permanent Fix*: Run `humanize_and_sync_subtitles.py` (`build-cues` -> `diff-csv` -> `audit-text`) BEFORE rendering video: auto-fixes expanded character typos, auto-merges consecutive duplicate cues, auto-splits `> 44`-char cues inside their exact audio window, and flags every ASR word not in `dialog.csv`!

4. **Gemini 2.5 TTS Daily Quota (`10 RPD/key`) Mid-Episode Stall**:
   - *Symptom*: Running 2+ episodes in one day exhausted `limit: 10` on `gemini-2.5-flash-preview-tts` across all 8 keys.
   - *Permanent Fix*: Auto-failover across all 4 official free-tier Gemini TTS models (`gemini-2.5-flash-preview-tts` → `gemini-3.1-flash-tts-preview` → `gemini-3.8-flash-tts` → `gemini-3.8-flash-lite-tts`), checking `raw_bytes[:4] == b"RIFF"` so `audio/l16` raw PCM and `audio/wav` are both saved cleanly!

5. **Blurry 2D Anime & File Bloat (`656 MB` / `319 MB > 280 MB`)**:
   - *Symptom*: Per-frame film grain + Gaussian bloom blur + `INTER_LINEAR` dropped Laplacian sharpness `-66%` (`656 MB`). Later, EP_US03 (`09:21`, 47 dense native 2K shots) hit `319.44 MB` at `-crf 20`.
   - *Permanent Fix*: Zero grain, zero bloom blur, Smart Dual-Resolution `2K` (`2752×1536`) + `1K` (`INTER_LANCZOS4` + Unsharp `1.1/0.58`), `cv2.INTER_CUBIC` camera warp, `2×` supersampled LANCZOS overlays/subtitles, and **Duration-Adaptive 1-Pass CRF**: `-crf 20` for `<= 08:30`, **`-crf 22`** directly on Pass 1 for `> 08:30` or `>= 65%` native 2K dense scenes (`250.4 MB` & `Laplacian=2377.5`!).

6. **Slow 12-Minute 9:16 Shorts Render (Per-Frame `GaussianBlur(sigma=36)`)**:
   - *Symptom*: Re-computing `cv2.GaussianBlur(bg, sigmaX=36)` on `1080×1920` for all `1,300` frames per Short burned ~12 minutes CPU per Short.
   - *Permanent Fix*: Pre-cache blurred 9:16 background **once per `shot_id`** (`bg_cache[sid]`) → cuts Shorts render time **18× faster (~40s/Short)** with identical pixel output!

7. **Tone.js `MembraneSynth` Same-Timestamp Crash**:
   - *Symptom*: Scheduling two overlapping triggers at beat `0/4/8/12` on one `Tone.MembraneSynth` threw `Start time must be strictly greater than previous start time`.
   - *Permanent Fix*: Always keep bass drones on `Tone.MonoSynth` and percussion on `Tone.MembraneSynth`, never scheduling identical timestamps on one synth instance.

8. **Hardcoded Endcard Static-Arrow Erase Box**:
   - *Symptom*: Different episode endcards (`SHORTS_EP02_ENDCARD_9x16.png` vs `SHORTS_EP03_ENDCARD_9x16.png`) place the static arrow at different `(x, y)` coordinates.
   - *Permanent Fix*: Always measure the static arrow bounding box by color mask before erasing so zero ghost pixels or button clipping ever occur.

9. **FFmpeg `alimiter` Default Auto-Gain Trap (`TP > 0 dBFS`)**:
   - *Symptom*: Default `alimiter` sets `level=true`, auto-boosting post-AAC True Peak above `-1.0 dBFS`.
   - *Permanent Fix*: Always pass explicit linear `alimiter=limit=0.58:level=disabled:attack=1:release=40:asc=false` (`0.52` for punchy Shorts).

10. **Earshot 24-Bit / Float WAV Read Crash & Openverse HTTP 406**:
    - *Permanent Fix*: Always decode arbitrary real SFX via `ffmpeg -ar 48000 -ac 2 -f f32le pipe:1`, and query Openverse with `Accept: application/json` + `source=freesound&license=cc0` without `category=sound_effect`.
