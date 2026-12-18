---
videomd: 1
name: media-1797454787156-c378b22f
description: 'Made with (inferred): 2D animation 100%'
source:
  file: media_1797454787156_c378b22f.mp4
  sha256: 1f544c66b46c08681f05bcd7ead0c4b981c9a294716e43faf85693954948c2e6
  duration: 11.533
  size: 1280x720
  fps: 30.0
  aspect: '16:9'
shots: 17
lang: en
made_mix:
  anim_2d: 1.0
confidence: 0.7
readers:
- tools
- agent
open_questions: 19
generator:
  name: rea-video
  version: 0.1.0
---

# media_1797454787156_c378b22f.mp4

**Verdict** (inferred): Mixed production: 2D animation 100% (100% of the duration lacks evidence for live action vs AI, to confirm); overlays: static graphics (composited in code / an editor); audio: voice + music 178.2BPM (to confirm, leaning stock library music)
**Narrative**: #01 grab attention → #02-03 set the mood → #04 turn → #05 grab attention → #06 set the mood → #07 turn → #08 grab attention → #09 turn → #10-12 set the mood → #13 grab attention → #14 set the mood → #15 turn → #16 grab attention → #17 deliver the conclusion
**Made with** (inferred, by duration): 2D animation 100%
**Remake**: 17 2D animation shots → 1 generation unit, 1 Seedance 2.0 call

## Next steps

- Remake: `rea-video remake <this dir>` does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation run `rea-video remake-plan` + `remake-run --dry-run` (paid: ask the user first)

## Open questions

- Shot #1 (0.0–1.0s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #2 (1.0–1.7s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #3 (1.7–2.0s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #4 (2.0–2.7s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #5 (2.7–3.3s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #6 (3.3–4.0s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #7 (4.0–4.4s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #8 (4.4–6.0s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- 11 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 1474 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 520 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 321 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 574 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 414 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/look.md | 175 | Camera, lighting and editing · for filmed shots: framing, camera, lighting, kit
video/packaging.md | 153 | Packaging · subtitles, styled text, stickers, picture-in-picture: timing and style
video/remake.md | 1190 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 472 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 44114 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
sfx/ | - | a clip of each sound effect · finding matching effects
packaging/ | - | subtitle files, packaging timeline, sticker frames · remaking subtitles and packaging
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
