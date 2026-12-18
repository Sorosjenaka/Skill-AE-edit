# Blender 4.5 Local Rig, Shader & FX Blueprint (`C:\Program Files\Blender Foundation\Blender 4.5`)

Reference architecture for replicating the `3d-pill-stickman-cinematic-fx` style cleanly inside headless Blender 4.5 (`blender.exe -b -P render_scene.py`) without GPU crash or flat-2D stiffness.

---

## 1. Master Pill-Stickman Armature & Geometry Spec

Build one modular master collection (`Hero_MasterRig`) and link/duplicate mesh instances per cast role:

1. **Head (`Sphere_Head`)**:
   - Subdivided UV Sphere (radius `0.24 m`, slightly squashed `scale Z = 0.96`).
   - Material `MAT_Skin_White`: `Principled BSDF` base `#FAF8F4`, Roughness `0.62`, slight Subsurface `0.05` — **must respond to real 3D scene lights** (warm orange campfire bounce, neon red sign glow, flashlight/headlamp beam).
2. **Torso (`Capsule_Torso`)**:
   - Tapered Pill / UV Cylinder + hemisphere caps (height `0.58 m`, radius `0.17–0.19 m`, total character stand height `~1.45 m` so head takes ~33% vertical frame presence).
   - Clean vertical cylindrical UV unwrap so custom painted outfit maps (Jade pleats, Khaki uniform + brass star, Vest buttons, Striped prisoner/miner shirt, Samurai lamellar plates) wrap cleanly.
3. **Stick Limbs (`Leg_L/R`, `Arm_L/R`)**:
   - Smooth 12-segment beveled Bezier / Armature-deformed `Cylinder` (`radius ~0.018–0.022 m`), `MAT_Limb_Ink` matte charcoal `#151519` (`Roughness 0.85`).
   - Tiny end spheres / caps (`radius ~0.032 m`) at wrists/boots so hands/feet read cleanly during 1st-person POV shots (`v3` swirling gold pan) and poses.
4. **Hats & Gear Collection**:
   - Parent rigid 3D accessories (`GatHat`, `SheriffHat_Aviators`, `BowlerHat`, `TopHat`, `MinerHelmet_Spot`, `KabutoHelmet`, `Belt_Buckle`) directly to `Head` or `Spine` bone so head snaps and squash-stretch carry headwear seamlessly.

---

## 2. Crisp Inverted-Hull 3D Ink Outline (`Solidify` Method)

Do **not** rely solely on heavy screen-space Freestyle post-passes for animated characters — they flicker across 30fps movement. Instead use the **fast real-time Inverted-Hull Solidify** native to Blender EEVEE:

- **Outline Material (`MAT_Ink_Outline`)**:
  - Enable `Backface Culling` (`True` on EEVEE Material Settings).
  - Shader: Pure `Emission` (or zero-specular `Background`) color `#0E0E12`, alpha `1.0`.
- **Modifier Stack on Head / Torso / Hat / Key Props**:
  1. `Solidify` Modifier:
     - `Thickness`: `-0.014 m` (scales nicely; slightly thicker on hats/main props `-0.016 m`, zero on tiny background crowd far away to save vertices).
     - `Flip Normals`: **ON**.
     - `Material Offset`: `1` (assigns `MAT_Ink_Outline` at slot 1).
     - **Rim/Crease clamp**: Keep `Thickness Offset = 0.0` so silhouette remains uniform around pill curves and sphere silhouettes!

---

## 3. Swappable 2D Facial Expression & Lip-Sync Atlas Shader

Instead of sculpting separate 3D mouths/eyelids:

1. **Overlay Mesh (`Face_Plate`)**:
   - Patch clipped cleanly from the front 120° arc of `Sphere_Head`, pushed forward `0.0025 m` via `Shrinkwrap` (or tiny Solidify offset) so it never Z-fights and receives the exact same head rotation and scene lighting curve.
2. **Atlas Grid (`4x4` PNG sprite sheet at `2048x2048` RGBA)**:
   - Row 0: `deadpan_half_lid`, `skeptic_smirk`, `happy_squint`, `angry_glare`
   - Row 1: `shock_wide`, `panic_sweat`, `laugh_teeth`, `smug_brow`
   - Row 2 (Mouth/Eye combos): `talk_closed`, `talk_mid_A`, `talk_open_teeth`, `talk_O`
   - Row 3 (Special): `emissive_red_rage_eyes`, `spiral_target_fixation_pupils`, `dizzy_X`, `snore_sleep`
3. **Shader Graph (`MAT_Face_Atlas`)**:
   - `UV Map` -> `Mapping (Scale X=0.25, Y=0.25)` -> add driven `(Location X = col * 0.25, Location Y = -row * 0.25)` controlled by Custom Integer Properties (`face_col`, `face_row`) on the Rig Bone -> **Stepped (`CONSTANT` interpolation) keyframes** for crisp anime-style expression snaps!
   - Wire `Atlas.Color` + optional **separate `Emission` mask channel** (`RED` rage eyes or `TARGET FIXATION` hypnosis arrows light up automatically in dark night/cockpit shots without affecting normal black eyebrows!).

---

## 4. Signature Camera, Lighting & Mechanical Cutaway Recipes

1. **Lighting Rig (30fps Fast EEVEE Next)**:
   - **Exterior Day (`v2`, `v3_ext`, `v4`)**: Directional Sun (`Strength 3.5-5.0`, warm `#FFF3DC`, soft shadow angle `2.5°`) + Procedural `Nishita` or Gradient Sky Dome + Ground Contact AO (`Screen Space Ambient Occlusion` distance `0.8 m`).
   - **Night / Interior (`v1`, `v2_night`, `v3_mine`)**: Cool deep slate/indigo World Ambient (`#1A263C`) + localized warm `Point/Spot` lights inside torches, campfires, lanterns, neon arrows, or dashboard gauges (`#FF8C32`, `#FF3322`) so dramatic colored bounce wraps naturally across white stickman heads!
2. **Mechanical Exploded Cutaway (`v1`, `v4`)**:
   - Animate two Boolean/Split hemispheres translating cleanly along local Z (`frames +12..+24`) while smoothly shrinking background opacity (`Camera DoF` f-stop drop to `1.8`) and triggering an `Emission Ramp` texture wave along the coiled rope curve (`UV.x < progress`) to show burning sparks & internal fuses.
3. **Ground-Cracking Shockwave Gag (`v2`, `v4`)**:
   - Parent a radial fractured Voronoi decal/slab group beneath impact boot/hand; frame `0`: hide intact ground / swap fractured slabs + upward `Rigid Body` initial velocity -> frame `2`: spawn expanding transparent `Torus + Smoke Ring` scaling `1x -> 28x` over `14 frames` with camera FOV punch (`35mm -> 22mm -> 32mm` over `8 frames`).
4. **Crowd Instancing Economy (`v1` 10,000 Samurai, `v4` valley army)**:
   - Use **Geometry Nodes** grid/Poisson scatter on terrain slope -> instance 3 variations of pill-soldier meshes with simple cyclic idle/march Vertex/Shader wave offset (`sin(time + object_id)`) so hundreds of armed soldiers sway organically without spawning 300 heavy armatures!

---

## 5. CPU-Safe Render Pipeline Command (Windows)

```bash
"C:\Program Files\Blender Foundation\Blender 4.5\blender.exe" -b scene.blend -P render_scene.py -- --scene s01 --res 720x1280 --fps 30 --samples 24
```
- Target `24–32` EEVEE samples + Denoise OFF (crisp edges, zero neural blur on black ink outlines!) + `Motion Blur` low (`0.18` shutter) for explosive whip-pans.
- Output lossless/near-lossless frame chunks -> pipe or mux with mastered ElevenLabs + SoundCraft WAV (`-17 dBFS`) + pure-white black-stroked 1–2 word `.ass` captions via `ffmpeg -threads 4`.
