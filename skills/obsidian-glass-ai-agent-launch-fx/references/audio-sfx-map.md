# Audio, Tempo & Tactile UI SFX Architecture (`obsidian-glass-ai-agent-launch-fx`)

## 1. Measured Reference Audio DNA (`rea-video` UVR Stem Separation)

| Metric | Measured Value | Production Target (`16:9 1080p30 EN`) |
|---|---|---|
| **Voiceover** | **`False` (`0.0%`)** — pure instrumental music + UI foley | Optional crisp EN VO ducked `-6 dB` over BGM for `90–105s` contest video, OR pure instrumental on intro/climax beats! |
| **BGM Tempo & Key** | **`120.2 BPM`** (exact 2 beats/sec = **`15 frames/beat` @ `30fps`!**), **`F major`** (conf `0.865`) | **`120 BPM` (`15f/beat`)** or **`124 BPM`** dark minimal tech-house / sleek synth pulse |
| **Music Duration & Drop** | `87%` (`0.0–26.5s`); **section lift at `7.5s`** (exact dashboard snap-in!), brief duck dips around `5.5–7.0s` & `17.9–19.4s` | Lock major beat drops straight to Dashboard arrival (`B5`), Send Click (`B8`), and Approve Flash (`B11`) |
| **Loudness / Peak** | `-10.5 dBFS` / **`0.0 dBFS` (hot/clipped!)** | **MUST master to `-14.0 ± 0.5 LUFS`, `True Peak <= -1.0 dBTP`!** |
| **Detected Discrete SFX** | `3` prominent spikes: `F1` ding @ `4.9s` (first glass toast pop), `F2` pop @ `24.0s` (`"One fix. Shipped."`), `F3` click @ `24.5s` (logo wipe trigger) | Synthesize layered offline UI foley via `earshot` / vendored `uisfx` (`real-sfx`) + `SoundCraft CLI` |

---

## 2. Complete 12-Beat Tactile SFX Cue Sheet (`earshot` + `uisfx` + `SoundCraft`)

| Beat | Time (`s`) | Frame (`@30fps`) | Visual Event | SFX Cue Type | Level |
|---|---:|---:|---|---|---|
| **B1** | `0.00` | `0` | `"Feedback"` ghost-echo wipe | Soft sub-air inhale + subtle crystalline shimmer | `-16 dBFS` |
| **B2** | `1.00` | `30` | Orbital glass icons expand | Silky low-pass stereo whoosh (`180ms`) | `-12 dBFS` |
| **B3** | `3.20` | `96` | Icons implode + violet ping dots ignite | Soft magnetic suction whoosh + tiny harmonic ping cluster (`3–4` gentle glass ticks) | `-10 dBFS` |
| **B4** | `4.90` | `147` | First 3D glass toast arrives (`F1` ref match) | Clean Apple-style muted glass ding (`F5` / `C6`) + subtle scroll ticks per card | `-11 dBFS` |
| **B5** | `7.60` | `228` | Full dashboard snap-in *(BGM drop!)* | Deep punchy kick + sub-boom drop | **`-4 dBFS`** |
| **B6** | `9.13` | `274` | Macro sidebar zoom + item step | Fast soft camera whoosh + 3 micro hover ticks (`30ms` each) | `-13 dBFS` |
| **B7** | `9.90` | `297` | Macro typewriter `"Merge all\|"` | Tactile damped mechanical keystrokes (`Thock` low-mid, slight pitch randomization ±4%) | `-10 dBFS` |
| **B8** | `12.60` | `378` | Circular Send button macro click | Crisp mouse click (`down` + `up` transient) + ascending soft synth blip | `-8 dBFS` |
| **B9** | `13.50` | `405` | `"Working..."` -> Aurora progress card | Subtle filtered pulse hum -> bright warm completion chime | `-14 dBFS` |
| **B10** | `17.80` | `534` | Code-diff inline line click + follow-up | Micro click + rapid soft key taps + subtle `"pushed"` pop | `-12 dBFS` |
| **B11** | `21.80` | `654` | `✓ Approve` pill L->R emerald wave | **Crisp click + shimmering resonant major-9th glass bloom** -> tight downward zip to pixel seed | **`-3 dBFS`** |
| **B12a** | `22.53` | `676` | Countdown `14.6s -> 0.8s` + 2-bar lock | Rapid soft odometer ticks decelerating into crisp lock thud | `-9 dBFS` |
| **B12b** | `24.00` | `720` | `"One fix. Shipped."` (`F2` ref match) | Warm bass punch / soft pop (`150ms` pre-silence breath!) | **`-4 dBFS`** |
| **B12c** | `24.85` | `746` | Radial logo wipe (`F3` ref match) | Precise mechanical click + pure airy tail decay | `-10 dBFS` |
