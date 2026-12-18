# AE 2026 Motion-Craft & Animation Density Playbook

Derived directly from live **Adobe After Effects 2026 (`26.0x67`)** MCP production + user critique (*"GG bagus tapi kurang animasion aja sih dari AE nya"*). Apply these native zero-plugin animation amplifiers on every future AE 2026 project:

## 1. Mandatory Motion Blur & Speed-Graph Snappiness
- Enable `comp.motionBlur = true;` and `layer.motionBlur = true;` on every moving 3D card, camera-passed Polaroid, tape strip, falling prop, and logo transition layer.
- Use **asymmetric velocity curves** instead of uniform `78/78` easing on beat hits:
  - **Whip-In / Snap Reveal**: `KeyframeEase(0, 25)` out of previous key -> `KeyframeEase(0, 92)` into landing key (snappy whip launch, silky brake!).
  - **Anticipation -> Launch**: Pull back `4–6%` over `3 frames` before main camera dive or Polaroid push.

## 2. Secondary Character & Prop Life (Zero Static Cutouts!)
- **Subtle Breathing + Parallax**: Add gentle harmonic scale/Y-drift + subtle 3D Y-rotation sway (`Math.sin(time * 2.1) * 2.2`) to hero cutouts and hanging props.
- **3D Card Flutter**: Give fanned playing cards subtle independent 3D `X/Y` tilt (`rotateX` / `rotateY` oscillation) so light catches them as the camera cranes out.
- **Native AE Puppet Pin / Mesh Warp / Turbulent Displace**: Apply subtle low-amplitude `Turbulent Displace` (`Amount: 4–8`, `Size: 90`, animated `Evolution: time * 140`) to coat hems, fire/blood wisps, and dripping wall lettering so static illustrations breathe organically.

## 3. Beat-Synced Impact Hits (100% Native Zero-Plugin AE Effects)
- **Impact Camera Shake (Zero Plugins)**: Attach a `3D Null` camera parent with decaying damped-sine expression triggered at beat timestamps (`t0 = 2.40, 3.15, 10.30, 16.20`):
  ```js
  var hits = [2.40, 3.15, 10.30, 16.20];
  var amp = 0;
  for (var i = 0; i < hits.length; i++) {
      var dt = time - hits[i];
      if (dt >= 0 && dt < 0.35) amp += 22 * Math.exp(-dt * 12) * Math.sin(dt * 72);
  }
  value + [amp, amp * 0.65, 0];
  ```
- **Chromatic Aberration / RGB Split Hit**: Duplicate/Adjustment stack using `ADBE Shift Channels` (`Red-only`, `Green-only`, `Blue-only` in `Add` mode) offsetting X by `+/- 8px` for `4 frames` on hard impact cuts.
- **Exposure Flash + Optics Pulse**: `ADBE Exposure2` (`+1.6 -> 0.0` over `5 frames`) + `ADBE Optics Compensation` (`FOV: 45 -> 0` over `6 frames`) on portal entries and crimson flips.

## 4. Kinetic Typography & Official Logo Animation
- **Official Brand Mark Reveal**: Never approximate brand geometry with rough shapes — use official high-res RGBA PNGs (`optimum_logo_3d_clean.png`, `optimum_peanut_white.png`) driven by thick `Trim Paths` Alpha Track Matte + `CC Light Sweep` + 3D Y-turn + `Turbulent Displace` energy dissolve-in + clean overshoot scale.
- **Native AE Text Animators**: Add `ADBE Text Animator` with `Position`, `Opacity`, `Tracking`, and `Blur` controlled by an Easy-Eased `Range Selector` (`Start: 0% -> 100%`) instead of plain opacity fades.

## 5. Verified AE 2026 ExtendScript ES3 & Pipeline Rules
- Camera Point of Interest: ALWAYS use `cam.transform.pointOfInterest` (NEVER `property("ADBE Point of Interest")`, which returns `null`).
- `CC Rain` / `CC Rainfall`: valid ranges `Speed: 0.1–10`, `Opacity: 0–1`.
- Track Mattes (AE 2023+/2026): `target.setTrackMatte(matte, TrackMatteType.ALPHA)` + `matte.enabled = false`.
- Clean 2-stream FFmpeg export: always include `-map 0:v:0 -map 1:a:0 -dn -map_metadata -1` to strip Apple `tmcd` data tracks.
