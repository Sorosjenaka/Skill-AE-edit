---
videomd: 1
name: ref-03-original
description: 'Made with (inferred): 3D render 52%, code / template render 38%, live action 9%'
source:
  file: ref_03_original.mp4
  sha256: b13293f83054a16c5a9066f0c313a1ade0482db948f2cd6f7d6d20ee61684199
  duration: 23.7
  size: 1280x720
  fps: 60.0
  aspect: '16:9'
shots: 6
lang: en
made_mix:
  cg_3d: 0.5239
  code_render: 0.3832
  live_action: 0.0928
confidence: 0.877
readers:
- tools
- agent
open_questions: 2
generator:
  name: rea-video
  version: 0.1.0
---

# ref_03_original.mp4

**Verdict** (inferred): Mixed production: 3D render 52% + code / template render 38% + live action 9%; overlays: static graphics (composited in code / an editor); real material used: live footage (2.2s); audio: voice + 5 sound effects
**Narrative**: #01-02 grab attention → #03 set the scene → #04 turn → #05 show evidence → #06 call to action
**Made with** (inferred, by duration): 3D render 52%, code / template render 38%, live action 9%
**Remake**: 2 3D render shots → 1 generation unit, 1 Seedance 2.0 call; live action 1 shot → 1 scene, 1 camera setup; code render / screen capture 3 shots → 1 code project (2 parts)
**Real material to collect**: 1 shots (9% of the duration), list in `video/remake.md`

## Next steps

- Remake: `rea-video remake <this dir>` does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- Code-rendered shots are best rebuilt in an HTML video framework (such as HyperFrames) from the rhythm and key frames in `video/rhythm.md`; `rea-video code-remake <this dir>` only makes a quick draft for particles / data-visualisation pictures
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation run `rea-video remake-plan` + `remake-run --dry-run` (paid: ask the user first)

## Open questions

- Shot #3 (1.6–3.8s): live action at only 49% confidence, runner-up cg_3d
- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were found on the separ…

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 670 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 303 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 507 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 379 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 321 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/look.md | 760 | Camera, lighting and editing · for filmed shots: framing, camera, lighting, kit
video/packaging.md | 159 | Packaging · subtitles, styled text, stickers, picture-in-picture: timing and style
video/remake.md | 4044 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 597 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 28857 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
sfx/ | - | a clip of each sound effect · finding matching effects
packaging/ | - | subtitle files, packaging timeline, sticker frames · remaking subtitles and packaging
frames/ | - | picture scenes: full-size frames, the drawn layer cut out and sampled, measurements · remaking rendered pictures
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
