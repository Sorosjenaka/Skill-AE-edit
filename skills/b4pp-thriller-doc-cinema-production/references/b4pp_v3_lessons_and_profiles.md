# `B4++` Thriller Production Quick-Reference: Verified Sound IDs, Camera Profiles & Hard Gates

## 1. Verified Clean `earshot` Sound IDs (100% Zero Car Horns / Zero Passing Cars)

| Category | Role in Film | Exact `earshot` ID / Spec | Notes |
|---|---|---|---|
| **Room-Tone Bed** | Quiet morning street / outdoor air | `wind/open` (`loop=true, dur=16`) | Clean breeze, ZERO traffic horns |
| **Room-Tone Bed** | Concrete basement / shaft | `room_tone/quiet` (`loop=true, dur=16`) | Subtle low room hum |
| **Room-Tone Bed** | Night storm / disaster site | `rain/tin_roof` (`loop=true, dur=16`) | Steady rain, ZERO passing cars |
| **Room-Tone Bed** | Archive / drafting / inquiry office | `clock/ticktock` (`loop=true, dur=12`) | Soft steady wall clock |
| **Room-Tone Bed** | Indoor lobby / bank floor | `cafe/busy` (`loop=true, dur=16`, `-30 dB`) | Restrained warm room air |
| **Room-Tone Bed** | Overcast dawn epilogue | `wind/mountain` (`loop=true, dur=16`) | Distinct from `wind/open` |
| **Thriller Design** | Gut-punch sub-bass drop | `cut_hit/sub` + `note/sub_bass` | Pair on paradox & collapse hits |
| **Thriller Design** | Emotional / rescue sub swell | `sub/swell` (`dur=2.8`) | Warm low resonance after silence |
| **Thriller Design** | Long suspense riser (`3.5–4.7s`) | `rise/tension` | Build into Peak #1 & Climax |
| **Thriller Design** | Short sharp riser (`1.5s`) | `rise/air` / `film_kit/riser.wav` | Quick twist / mirror crack lead-in |
| **Thriller Design** | Creeping dread pulse | `heart/beat` | Layer under final night countdown |
| **Thriller Design** | Revelation sting / boom | `film_kit/sting.wav` + `boom/deep` | Ledger / inquiry verdict reveals |
| **Causal Foley** | Concrete crack / rock fracture | `break/rock` | Frame-0 hook & domino column shear |
| **Causal Foley** | Timber plank snapping | `break/crate` | Crisp splintering wood snap |
| **Causal Foley** | Heavy building collapse | `explosion/huge` + `explosion/big` | Layer with `cut_hit/sub` |
| **Causal Foley** | Mirror / glass diagonal split | `glass/break` + `film_kit/glint.wav` | Sync with diagonal specular flash |
| **Causal Foley** | Mallet / tunnel hand chisel | `hammer/nail` (`events=3..4`) | Do NOT pass small integer `pitch` (Hz!) |
| **Causal Foley** | Leaking basement drops | `water/drop` (`events=3, dur=2.6`) | Clean single drops |

---

## 2. Fast CPU Performance Rules (Mandatory on Windows)
1. **`fast_glow_blur(ov, sx, sy)`**: Always downsample volumetric light / strobe / stress-pulse overlays by `4×` (`480×270`) before `cv2.GaussianBlur`, then upscale with `cv2.INTER_CUBIC`. Full-frame `sigma=90` at `1920×1080` is `16×` slower!
2. **Pre-Cached 9:16 Blurred Backgrounds (`bg_cache[sid]`)**: Blur each `2K` plate once per shot in Shorts, never per frame (`18×` faster Shorts render: `~65–80s` total).
3. **Never Combine `-shortest` with `attached_pic`**: Attaching a static PNG thumbnail stream (`-disposition:v:1 attached_pic`) alongside `-shortest` truncates a 10-minute video to 1 frame! Only use `-shortest` on Shorts where no static `attached_pic` stream is mapped.
4. **Interrupt-Safe Chunk Resume**: Keep 4 chunks (`chunk_v3_0..3.mp4`) and verify exact `nb_frames` via `ffprobe` before re-rendering if interrupted.
