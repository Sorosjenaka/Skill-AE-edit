# High-Craft 3D PBR Anti-Slop Checklist (EP011 -> EP012 Lessons)

1. **Hair Craft:** Never use a plain hemisphere skullcap. Always layer 12–18 curved, tapered `QuadraticBezierCurve3` hair locks (`addHairStrand`) with feathered bangs covering the forehead hairline seam completely.
2. **Clothing Craft:** Add real 3D geometry beyond torso textures — folded collars, draped curved scarves with `position.z` offset outside torso radius (never scale Z inward into the torso!), flared coat hems, hoodie hoods/drawstrings, and 3D shoes with soles.
3. **Hero Objects (15–30+ Parts):** Always check Z-depth layering (e.g., watch dials strictly in front of case backs, photo textures in front of frames, door handles/padlocks protruding cleanly from door panels).
4. **Architecture & Set Dressing:** Bump-mapped procedural wall/floor textures, distinct neighboring storefront/door signage (never duplicate identical signs side by side), recessed interiors with practical light fixtures, and PMREM `scene.environment` for realistic reflections.
5. **Face Proportions:** Keep eye separation `sep = 44–46` on a `512x512` face sheet so 3/4 views stay expressive without eyes hugging the sphere silhouette edge.
6. **Camera & Collision Discipline:** Verify `spot_check` 4x4 sheets before full GPU render. Zero furniture clipping through skirts/legs, zero rain/particles crossing character eyes, zero objects crossing camera lens (`BLACKDETECT = 0`).
