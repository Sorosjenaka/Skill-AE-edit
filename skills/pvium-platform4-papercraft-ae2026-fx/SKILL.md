---
name: pvium-platform4-papercraft-ae2026-fx
description: Production-verified 16:9 (1920x1080 @ 30fps, 16-bit, ~2m25s) 3D Handcrafted Pop-Up Papercraft Cinema Drama + Close-Up Audio-Envelope Lip-Sync Facial Acting + True 3D Extruded Titanium iPhone Detached Z-Pop UI in Adobe After Effects 2026 + Google Gemini TTS (director-prompted human acting) + 30+ cue cinema foley pipeline.
---

# Pvium "Platform Four" 3D Papercraft Cinema + AE 2026 True-3D iPhone UI Pipeline

Production-verified architecture for creating original, story-first 3D handcrafted papercraft short films with **0% Google Flow**, **0% flat cardboard UI**, **0% rainbow AI-slop**, and **100% human-directed Google Gemini TTS acting**.

## 1. Core Stack & Non-Negotiable Architecture
1. **3D Papercraft World (`Three.js r187` + `xikhar/papercraft`, headless D3D11 WebGL @ ~23–34 fps)**:
   - **Close-Up Expressive Facial Acting Rig (`makeCinemaPaperPerson`)**: Sculpted high-DPI cardstock head (`pxPerUnit: 112`) with hair strictly above `y >= 0.63` (zero forehead/eye overlap), separate 3D soulful double-catchlight eyes + organic blinking eyelids, live emotion-driven articulated 3D eyebrows (`neutral`, `worried`, `panicked`, `firm`, `confident`, `amazed`, `happy`), and **audio-envelope RMS lip-sync 3D mouth** synced per-frame (`30 fps`) to `lipsync_frames.json`.
   - **Zero-Clipping Spatial Architecture**: Dedicated railway track/bridge lane (`z = -5.5`) separated cleanly from platform (`z = -2.2..+12.0`); background station waiting arcade (`z = +13.8`) behind close-up cameras so Shot/Reverse-Shot close-ups always have rich warm bokeh architecture and zero camera-wall pass-through.
   - **True 3D Multi-Depth Architectural Props**: Never use flat 2D boards for major buildings — build real 3D steps, free-standing fluted columns, recessed iron-barred vault doors, extruded gabled roofs (`ExtrudeGeometry`), and 3D interactive props (open hardcover paper book, vibrating desk smartphone, official logo-stamped origami glider).
   - **Fast D3D11 Render (`capture_3d_fast.py`)**: Single-worker `--use-angle=d3d11` + `canvas.toDataURL('image/jpeg', 0.93)` piped directly to FFmpeg (`~24–34 fps`, 10–15× faster than SwiftShader).

2. **Human-Directed Voice & 30+ Cue Cinema Sound Design (`48 kHz Stereo`)**:
   - **Google Gemini TTS (`gemini-2.5-flash-preview-tts`)**: Director-prompted acting cues (accent, breath, pacing, sighs, chuckles) separated strictly from pure spoken text. Always spell `"Pvium"` phonetically as `"Pee-vee-um"` in spoken text.
   - **Continuity First**: Never hard-cut mid-crisis without visual/audio bridging (show dialing -> phone ringing -> recipient reading book -> desk phone buzzing -> book closing -> natural conversation).
   - **30+ Diegetic Foley Cues**: Layer `earshot make` real foley (rain, wooden stamp, iron vault gate, book closing, running footsteps, paper collapse, morning birds) with bespoke railway foley (idling steam bed, brass tri-tone whistles, accelerating wheel-on-rail `da-dum` clack across steel bridge, midnight thunder, accelerating clock ticks into `0.90s` Dead Silence Drop + midnight bell).
   - **Broadcast Mastering**: `-14.0 ± 0.3 LUFS`, post-AAC True Peak `<= -1.5 dBFS` (`alimiter=limit=0.72`).

3. **Adobe After Effects 2026 (`16-bit`, `30 fps`, Live Viewer Open)**:
   - **Dark Noir Opening**: `ADBE Exposure2` lift (`-2.05 -> 0.0`), rack-focus pull (`ADBE Gaussian Blur 2` `22 -> 0`, Repeat Edge Pixels ON), diagonal `CC Radial Fast Blur` (Zoom = Brightest) moonlight God-Rays, clean wide-tracking centered title — ZERO cheesy corner meta-text.
   - **True 3D Extruded Titanium iPhone + Detached Z-Pop UI (`buildTrue3DIPhoneRig`)**:
     - **NEVER use `ADBE 4ColorGradient` without verified property writes** (defaults to rainbow AI-slop) and **NEVER leave a phone as a flat 0px layer**.
     - Extrude **10 real 3D Brushed Titanium chassis slices** (`Z = +3..+34`) + 3D hardware Power/Volume buttons + smooth 3D Camera Perspective Orbit (`Y: -32° -> -16°`).
     - Pure **Rich Obsidian OLED `#0A0D13`** + single curated brand accent (**Pvium Teal `#1D7A8C`** + Warm Ivory `#F6F1E6`).
     - Detach interactive cards forward at **`Z = -20` to `-44`** with real cast `ADBE Drop Shadow` onto the OLED screen + diagonal `CC Light Sweep` glass sheen, live character-by-character typing expression, glowing touch pointer + shockwave ripple, App Store download progress bar, and live bank odometer expression (`$118.00 -> $345.00`).
   - **Sunrise Atmosphere & Finale**: Soft feathered Gaussian-blurred Golden Dawn Bokeh Orbs (NEVER unconfigured `CC Particle World` default lines!) + Warm Golden Sunrise God-Rays + Official 3D Hinged Cardstock Finale (`PRECOMP_PVIUM_END_CARD`) + Resource Boy 2.5K Kraft Paper (`8fps` Soft Light `9%`).
   - **Always call `comp.openInViewer()`** after building the AE project so the user sees the live composition & timeline immediately, and re-lock `comp.frameRate = 30; app.project.bitsPerChannel = 16;`.

## 2. Reference Project & Reusable Scripts
- Project Root: `c:\Users\Refalia\Downloads\Video Motion\pvium_platform4_drama\`
- Gemini TTS Director Script: `generate_gemini_tts_v2.py`
- 30+ Cue Cinema Audio & Lip-Sync Mixer: `build_audio_platform4_v2.py`
- 3D Papercraft Actors & 3D Bank Fortress: `hf_world/cast.js`, `hf_world/scene.js`
- Fast D3D11 Capture: `capture_3d_fast.py`
- AE 2026 True-3D Titanium iPhone Master Script: `ae_finish_platform4_v2.jsx`
- Auto-Clean Render & Hard-Gate QC: `render_and_mux_platform4.ps1`
