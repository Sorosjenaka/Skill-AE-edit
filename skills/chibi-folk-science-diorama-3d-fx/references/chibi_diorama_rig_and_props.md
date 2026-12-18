# Chibi Diorama Rig, Shader, and Indonesian Folklore Prop Blueprint

Implementation guide for reproducing and adapting `chibi-folk-science-diorama-3d-fx` in Three.js + Playwright Headless SwiftShader on Windows.

## 1. Cel-Shading + Ink Outline Recipe (`stickman3d.js` Upgrade)

- **Toon Gradient Texture:** Use a 3x1 `THREE.DataTexture` (`[145, 225, 255]` grayscale values with `NearestFilter`) assigned to `THREE.MeshToonMaterial({ color, map, gradientMap })` for flat crisp anime/chibi light bands instead of plastic specular highlights.
- **Rosy Chibi Cheeks & Rounded Proportion:**
  - Slightly wider warm chibi head (`scale.set(1.06, 0.98, 1.02)` on `SphereGeometry(0.26, 28, 22)`) with bold dark outline (`addOutline(head, 1.055)`).
  - Draw soft pink oval blush patches (`#e57e70`, alpha `0.68`) under eyes in `FaceSheet.draw()`.
  - Add chunky `segmentedHand` option or rounded pill hands + thicker outline (`1.06-1.08x`) on foreground POV macro hands.
- **Kid Chibi Scale Variants:**
  - Scale `root.scale.setScalar(0.74-0.80)` for elementary/village children so adult characters (`Pak Rusdiman`, `Pak Fuadruan`) tower naturally behind stalls or beside bamboo grills.

## 2. Expressive Procedural Rig Modes Needed for Folklore Stories

Keep the 2-tier `pelvisGroup` (hip + grounded legs with automatic IK `crouch`) + `spineGroup` (torso + shoulders + head) hierarchy, and add story-specific procedural drivers:
1. **`jogetGabutRig(t, phase)` (For characters like Pak Fuadruan while waiting):**
   - Rhythmic hip pop (`hipX`, `hipRoll`), bouncy IK knees (`crouch`), alternating shoulder pump (`shrugL`/`shrugR`), happy head bob/wink/smirk, arms grooving like TikTok/dangdut street-side idle dancing while occasionally fanning/spinning the bamboo.
2. **`kidWhisperRig(t, role, phase)` (Curious & scared village kids):**
   - Slumped conspiratorial hunch (`crouch: 0.05..0.08`, `leanX: 0.14`), head darting cautiously left/right (`headYaw`), one cupped hand whispering near friend's ear (`armR` bent high), or clutching glasses/hiding behind bushes (`armL` trembling slightly).
3. **`macroHandPropRig` (First-person insert scenes):**
   - Dedicated Three.js group featuring articulated cylindrical palm + thumb + 4 jointed fingers (`knuckle1`, `knuckle2`) gripping objects (`bamboo pole`, `fan`, `phone calculator`, `thermometer`, `mallet`).

## 3. Indonesian Neighborhood Diorama Props & 2D-in-3D Displays

- **Signboards & Gates:** Always render Indonesian village/school signs (`SD NEGERI ...`, `BALAI DESA AMBASING`, `LEMANG BAMBU PAK RUSDIMAN`) cleanly on `CanvasTexture` planes framed with ink-outlined wood/steel posts so camera orbits show true 3D depth with zero AI gibberish text.
- **Macro Cutaways & Gauges:**
  - Use a split-open cross-section mesh (back half textured outer bamboo bark / wood barrel, front cutaway showing inner wet layer + steam bubbles + banana leaf wrap + sticky rice core) driven directly by normalized `t` progress so science explanations are crystal clear without voice-only hand-waving.
  - Drive 2D `CanvasTexture` thermometers (`25 C -> 100 C boiling seam -> 350 C ember`), wall clocks (`10 Menit`), and phone UI checklists dynamically at 30fps.
