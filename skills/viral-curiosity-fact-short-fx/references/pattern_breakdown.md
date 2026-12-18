# Forensic Pattern Breakdown - Viral Curiosity-Fact Short

- **Source Analyzed:** `media_1795547257200_ba88d6eb.mp4` (`360x640 @ 30fps`, `22.667s`, `680` frames, `9:16`)
- **Tooling:** `rea-video decompose` + `rea-video summary` + `rea-video review` + independent multimodal visual review (`Antigravity`)
- **Shot Cadence:** `17` shots (`1.33s` avg, `42.4` cuts/min), `62%` of cuts synced to narrator speech breaths
- **Audio Telemetry:** `-14.9 dBFS` loudness, `0.0 dBFS` peak, voice-forward narration (`44%` active vocal ratio), `5` crisp SFX pops/dings aligned to scene/label transitions
- **Key Adaptation Rules for Stickman Remakes:**
  1. Never copy raw 1-word blinking subtitles; lock 2-5 word natural phrases directly to character/word timestamps from ElevenLabs alignment.
  2. Never reuse live-action footage; translate each gag into grounded cel-shaded 2D stickman kinematics (`pose_plank_fall`, `pose_stiff_robot_walk`, `pose_knock_jeans`, `pose_hero_buckle`) with crisp shadows and props.
  3. Run mandatory 100% CPU-safe headless rendering (`ffmpeg -threads 4`, `4` workers) and full frame-by-frame + direct `.mp4` QA before delivery.
