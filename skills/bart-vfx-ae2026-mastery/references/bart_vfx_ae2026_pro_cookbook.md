# Bart_VFX Pro After Effects 2026 Cookbook v2.0 (12-Masterclass Synthesis)

Distilled directly from **12 full `@Bart_VFX` After Effects masterclasses (~4+ hours of lessons + verbatim pinned expressions)**:
- **Batch 1 (3D Camera, Match-Cuts, 2026 Micro-Transitions, Viral Apple)**: `psfFQX9HIFk`, `5BUKcZuUNP4`, `2qYGJ_xTGiQ`, `hHrHLDZt5aE`, `sebd9Y_g3g4`, `I5_TTAhPrxI`.
- **Batch 2 (Viral SaaS/Stripe, Trending Apple UI/GPS, Anti-Cheap Motion, Apple Morphing, Stylization/Poster-to-3D, 5 Movement Ideas)**: `-vOouetMTno` (44m), `YXOSnWXWo_I` (43m), `6NzEuOXCS10` (27m), `cpQzSKuEAkM` (21m), `8w9MPl3e9lE` (19m), `Osdt1U9skW4` (10m).

Every technique below is translated into **100% native Adobe After Effects 2026 (zero third-party plugins)** and backed by reusable ES3 helpers in `scripts/bart_vfx_ae2026_helpers.jsx`.

---

## 1. Bart_VFX Exact Verbatim Expressions (Pinned-Comment Canonical)

### A. Inertial Bounce (`Position`, `Scale`, `Rotation`, `Rectangle Path Size`)
Used across `cpQzSKuEAkM`, `6NzEuOXCS10`, `YXOSnWXWo_I`, `Osdt1U9skW4`, `oveMo0zgiqI`, `201iywIy74c`:
```javascript
n = 0;
if (numKeys > 0) {
  n = nearestKey(time).index;
  if (key(n).time > time) { n--; }
}
t = (n == 0) ? 0 : time - key(n).time;
if (n > 0) {
  v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);
  amp = 0.06; freq = 1.8; decay = 5;
  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);
} else { value; }
```
**Two Operating Modes**:
1. **Snappy Linear 3-Frame Pop (`YXOSnWXWo_I`)**: 2 linear keyframes `~3 frames` apart with **NO Graph Editor easing** — pure elastic snap!
2. **Speed-Graph Amplitude Control (`6NzEuOXCS10`, `Osdt1U9skW4`)**: Apply `F9` Easy Ease -> **Speed Graph** -> push velocity peak **left** and **lift the peak upward** to dial bounce overshoot strength. Leave breathing room after settle before adding the next keyframe (early keyframes kill remaining decay!).

### B. Keyframe-Free Kinetic Text (`Text Animator > Expression Selector > Amount`)
Apply `Text Animator > Position` (e.g. `[-50, -50]` diagonal, `[0, -100]` top drop, `[-50, 0]` left slide, `[+100, 0]` right slide) + `Opacity = 0%`, set `Based On` to `Words` / `Characters` / `Lines`, and paste into `Expression Selector > Amount` (**ZERO keyframes on the text layer!**):
```javascript
delay = 0.05; // 0.05 snappy Apple UI (cpQzSKuEAkM) | 0.03 tight editorial (6NzEuOXCS10)
t = time - inPoint - textIndex * delay;
if (t < 0) value
else {
  a = 150;
  f = 2.1; // 2.1 snappy Apple | 1.8 bouncy Spotify
  d = 8;   // 8 crisp settle  | 6 looser bounce
  s = a * Math.cos(f * t * 2 * Math.PI) / Math.exp(d * t);
  [s, s];
}
```

### C. Time-Delayed Property Follow (`cpQzSKuEAkM`)
Zero keyframes on child icons/arrows — follows parent animation with silky `0.1s` spring lag:
```javascript
content("circle").transform.scale.valueAtTime(time - 0.1);
```

### D. Slider-Ramped Gradual Wiggle (`Osdt1U9skW4`)
Add 2x `Slider Control` (`slider position` ramped `0 -> 15`, `slider rotation` ramped `0 -> 2..40`), mask onset stutter with a simultaneous centered-peak `Scale` zoom:
```javascript
wiggle(1, effect("slider position")("Slider"));  // Position (freq 1=float, 3=tremor)
wiggle(1, effect("slider rotation")("Slider"));  // Rotation
```

### E. Synced Duplicate Text (`oveMo0zgiqI`)
Pick-whip `Source Text` of shadow/glow/split duplicates to master title:
```javascript
thisComp.layer("TITLE_MAIN").text.sourceText;
```

---

## 2. Chained Multi-Null Momentum & 3D Camera Rigs (`5BUKcZuUNP4`, `YXOSnWXWo_I`, `psfFQX9HIFk`, `cpQzSKuEAkM`)

- **Golden Parenting Law**: ALWAYS parent layers/Nulls while playhead is at a **stationary frame** with parent Null at default identity (`scale=[100,100,100], rot=[0,0,0]`), then keyframe the parent afterward — never counter-scale children!
- **Shift-Parent Anchor Snap (`-vOouetMTno`, `cpQzSKuEAkM`)**: Create Null -> hold `Shift` + parent Null to target (snaps Null to target's exact center) -> unparent Null -> parent target to Null. Essential to avoid **AE Curved-Path Hold Drift** when adding a 3rd Position keyframe after a Bezier curve!
- **Chained Overlapping Controllers (`all controller 1 -> 7` / `CAM_CTRL_1 -> N`)**:
  - Never stack multiple camera moves on one Null. Chain `Null 1 -> Null 2 -> Null 3...`.
  - **Overlapping Momentum**: Start `Null N+1`'s keyframes **midway through `Null N`'s keyframes** so two eased moves blend into a **curved turning arc** and the frame never freezes dead!
  - **Odd/Even 3D Camera Rhythm (`5BUKcZuUNP4`)**: Odd Nulls = snappy `6–14f` punch (`inInf=92, outInf=84`); Even Nulls = continuous `25–60f` drift.
- **Global Rotation Stitcher (`all one` Null Finisher — `cpQzSKuEAkM`)**: Parent all unparented foreground layers (exclude `BG`) to one master `all one` Null with inertial bounce on `Rotation` + subtle alternating `0° -> +2.2° -> 0°` / `0° -> -2.2° -> 0°` micro-tilts on every major UI beat. Welds separate UI morphs into one unified physical object!

---

## 3. Five Signature Movement Patterns (`Osdt1U9skW4`, `6NzEuOXCS10`, `-vOouetMTno`)

1. **Throwing Objects in the Air (Overlapping Arcs)**: Launch upward + spin on target layer (`F9` left-peak Speed Graph); start downward drop + **same-direction spin** on parent Null *before* Phase 1 ends.
2. **Corner Anchor Pivot Bounce**: Snap Anchor Point to **top-left corner** (`Pan Behind`), apply inertial bounce to BOTH `Scale (0 -> 100%)` and `Rotation (offset -> 0°)` -> organic diagonal swing-in!
3. **Pulling / Dragging Choreography + 1–2f Stagger (`6NzEuOXCS10`)**: Never enter all layers simultaneously. Offset stacked rows/cards (`Avatar -> Title -> Button`) by **`1–2 frames`**, and let exiting elements physically pull incoming elements across the same motion axis.
4. **Pre-Trimmed In-Point Instant Motion Blur (`6NzEuOXCS10`)**: Place Keyframe 1 *before* the layer's trimmed `inPoint` so when Motion Blur is enabled, assets enter frame **already mid-motion with directional blur**.
5. **Matched-Vector Whip Swap (`Osdt1U9skW4`)**: On cut `tCut`, outgoing layer pulls Speed Graph handles **right** (explosive exit); incoming layer matches BOTH translation vector AND spin direction and pulls handles **left** (explosive entry -> smooth settle).
6. **Three Core Graph Shapes**:
   - **Left-Peak Speed Graph**: Snappy launch, long smooth settle (entrances, bounces).
   - **Mid-Peak Symmetric Speed Graph**: Horizontal shifts, card morphs, camera zooms (`YXOSnWXWo_I`).
   - **Sharp "L-Curve" Value Graph (`Separate Dimensions`)**: Instant snap-in with extended deceleration (`-vOouetMTno`, `8w9MPl3e9lE` documentary Z-push).

---

## 4. Viral SaaS, Stripe & Apple Interactive UI Engineering (`-vOouetMTno`, `YXOSnWXWo_I`, `cpQzSKuEAkM`, `6NzEuOXCS10`)

- **Comp FPS Rule**: `1920×1080 @ 30fps` standard SaaS/UI (`-vOouetMTno`, `YXOSnWXWo_I`), `60fps` for ultra-silky Apple hero micro-morphs (`cpQzSKuEAkM`), `15fps` deliberate comp rate for stylized documentary/poster edits (`8w9MPl3e9lE`).
- **Off-White Surface Separation**: Never put `#FFFFFF` cards on `#FFFFFF` BG. Use subtle cool/warm off-white BG + `#FFFFFF` cards + `1px` light-gray border + **Zero-Distance Ambient Drop Shadow**:
  - Standard Cards/Buttons: **`Opacity 20%`, `Distance 0`, `Softness 150`** (`YXOSnWXWo_I`, `6NzEuOXCS10`).
  - Hero Logo / Frosted Glass Card: **`Opacity 35–50%`, `Distance 0`, `Softness 150–250`** (`-vOouetMTno`, `2qYGJ_xTGiQ`).
- **Track Matte + Drop Shadow Bleed Fix (CRITICAL — `YXOSnWXWo_I`)**: NEVER put `Drop Shadow` on a Track Matte shape — the matted image leaks into the shadow alpha! Duplicate into a visible `shadow` layer underneath and delete `Drop Shadow` from the invisible Track Matte.
- **Native Glassmorphism Tooltip (`-vOouetMTno`)**:
  1. Bottom rounded rect (`window adjustment`): Toggle **Adjustment Layer ON** + `Gaussian Blur (15–20)` -> blurs strictly inside the rounded rectangle!
  2. Top rounded rect (`window`): White fill, `Opacity 40%`, `Drop Shadow (Opacity 50%, Dist 0, Softness 150)`. Parent top + badges + text to bottom.
- **Cursor Proximity Glow & Interactive Border (`-vOouetMTno`)**:
  - Parent blurred circle (`pointer light up`, `Fast Box Blur 50–70`) to cursor.
  - Set it as **Track Matte** for BOTH `increased exposure` (white card fill `75%`) AND `stroke light up` (`3px` 3-stop diagonal Linear Gradient stroke + Glow). Moving the cursor illuminates the glass card AND lights up only the adjacent glowing border edge!
- **Procedural Bar Chart (`-vOouetMTno`)**: Single vertical `7px` line + `Repeater (Copies 35, Position X ~15)` + stepped rectangular Mask -> animate `Mask Path` upper vertices (`Ctrl+T`) and `Time-Reverse Keyframes` on hover-off!
- **Hover Text Brand-Gradient Lit (`-vOouetMTno`)**: `Gradient Ramp` across metric text -> keyframe `Blend With Original: 100% -> 0%` (also keyframe `End of Ramp` if text moves!).
- **Tactile Click Press + Glint (`YXOSnWXWo_I`, `6NzEuOXCS10`)**: Parent row to `Selection` highlight (`Scale 100% -> 95% -> 100%`, `Opacity 0% -> 100% -> 0%`), fire `CC Light Sweep` (`Direction 0°`) across the bar synced to icon click!
- **Horizontal Ramp-Up Text Reveal/Wipe (`-vOouetMTno`, `YXOSnWXWo_I`)**: `Text Animator > Position X=-50, Opacity=0%, Blur=30` + `Range Selector > Shape: Ramp Up, Ease Low: 100%` -> keyframe `Offset -100% -> 100%` (in) or `100% -> -100%` (out).
- **Curved-Path UI Morph + `+1f` Push Lead (`cpQzSKuEAkM`)**: When a button pushes a pill open, offset container expansion `+1 frame` behind the button, and bend the button's `Position` path with a Bezier curve so morphs arc organically.

---

## 5. Stylization, Lighting & Poster-to-3D Craft (`8w9MPl3e9lE`, `I5_TTAhPrxI`, `psfFQX9HIFk`, `sebd9Y_g3g4`)

- **Design-First Rule (`8w9MPl3e9lE`, `I5_TTAhPrxI`)**: Always design and grade **1 complete static poster frame first**, then enable 3D and animate the camera.
- **Anti-Pitch-Black Background (`8w9MPl3e9lE`)**: Place a contextual BG photo -> `Tint` (scene accent hex) + **`Exposure: -4.75`**. Subtle shadowed detail crushes flat black every time.
- **Fake Cinematic Glow (ZERO native `Glow` — `8w9MPl3e9lE`, `201iywIy74c`)**:
  - **Radial Backlight**: Bright accent `Ellipse` behind subject + **`CC Radial Fast Blur` (`Amount 99`, `Zoom: Brightest`, centered on ellipse)**. *(Single-layer shortcut: stack `Fill` -> `CC Radial Fast Blur` -> `Transform` -> `CC Composite`!)*
  - **Subject Halation Bloom**: Duplicate cutout on top -> `Gaussian Blur (42, Repeat Edge Pixels ON)` -> Blend Mode **`Add`**, **`Opacity 23%`**.
  - **Cutout Color Integration**: `Lumetri Color` on subject -> pull `Shadows` slightly toward scene backlight hue, `Saturation 145`, `Highlights +25`.
- **Feathered Accent Grid & Cutout Watermark Text (`8w9MPl3e9lE`)**:
  - Grid Solid (`Width 110, Border 2.5`) -> Pre-comp -> Ellipse Mask (`Feather 180`).
  - Giant background watermark text + **`CC Light Sweep` (`Light Reception: Cutout`, `Shape: Smooth`, `Edge Thickness: 0`)** at **`Overlay`** so foreground stats stay razor-legible.
- **4-Plane 3D Z-Parallax (`psfFQX9HIFk`, `sebd9Y_g3g4`, `8w9MPl3e9lE`)**:
  1. **Foreground (`Z = -420..-220`)**: Blurred framing element OR 3D `Paper` texture pushed close to camera (*does the heavy parallax lifting!*).
  2. **Hero Midground (`Z = 0`)**: Tack-sharp cutout + bloom + shadow + backlight.
  3. **3D Background Typography (`Z = +120..+320`)**: Giant bold headline **behind** the hero silhouette!
  4. **Deep Environment (`Z = +700..+1600`)**: Scaled proportionally (`100 * (1 + Z / camZoom)`).

---

## 6. Three 2026 "Expensive" Micro-Transition Stacks (`hHrHLDZt5aE`) & Loss of Focus (`Osdt1U9skW4`)

- **Stack #1 (`3f` Split-Invert Snap)**: `cut-1f` (`Transform Scale 115% + Wave Warp Dir 0°`) -> `cut+0f` (`Invert + Tint` Left-Half Mask) -> `cut+1f` (Right-Half Mask).
- **Stack #2 (`6f` Tech Grid + Directional Shake + Vertical Invert)**: `cut-5f` (`Overlay Grid Width 16, Border 7, Invert ON`) -> `cut-4f` (`2f Noise 75%`) -> `cut-2f` (`2f Scanline Grid Width Max / Height 22 + Noise 80%`) -> `cut-1f` (`2f Scale 117% + Directional Blur 155, Dir 90°->0°`) -> `cut+0..+1f` (Top-Half -> Bottom-Half Masked `Invert + Tint`).
- **Stack #3 (`4f` Luxury Cinema Flash)**: `cut-3f` (`Scale 108% + Wave Warp Noise Height 30`) -> `cut-2f` (`2f Venetian Blinds Opacity 25%, Dir 90°, Width 90, Feather 17, 18%->65%`) -> `cut-2f` (`3f Turbulent Displace Horizontal, Complexity 10, 0->75`) -> `cut-1f` (`2f ADD Blend Mode + Curves S-boost`).
- **Optical Rack Focus (`Osdt1U9skW4`)**: Top Adjustment Layer with **`Fast Box Blur`** -> keyframe `Blur Radius: 0 -> spike -> 0` (`F9`) right across a fast zoom peak!

---

## 7. Cinema & Editorial Finishing Stack (Top of Master Comp — `5BUKcZuUNP4`, `8w9MPl3e9lE`)

Keep the top grading/lens stack **2D** (NEVER 3D) and keep `STUDIO_BG` **2D** (anti-black-edge void during 3D whip-pans!):
1. **Retro CRT Micro-Grid (Optional stylized/dark edits)**: 2D Solid -> `Grid (Width 6, Border 1, Black)` -> Blend Mode **`Soft Light`**.
2. **`Vignette` Adjustment Layer**: Darken corners + lift **`Highlights`** so bright edge subjects don't crush.
3. **`Color` (`Lumetri` / `Curves`)**: Subtle cool shift (`Temp -16`), gentle S-curve, `Shadows` slightly toward accent hue.
4. **Dual Print Cohesion Texture**: `Paper` (`Add 70%` on dark / `Overlay 15%` on high-key bright) + `Grunge/Halftone` (`Overlay 35–50%` on poster edits).
5. **Inverted-Ellipse `Radial Blur` (`Amount 2.5–3.0`, `Zoom`, `Feather 150–190px`)**: Keeps center tack-sharp while softening corners like a real prime cinema lens.
6. **Live AE Viewport Rule**: Always finish ExtendScript builds with `main.openInViewer();` before `app.project.save()` so the master comp opens immediately in Adobe After Effects 2026.
