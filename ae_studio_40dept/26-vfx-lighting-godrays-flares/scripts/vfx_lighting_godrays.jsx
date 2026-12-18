// ============================================================================
// AE_STUDIO_40DEPT — Department 26: VFX Lighting, God-Rays & Atmospheric Flares
// DNA: STUDIO.X (pQ5I_JCK_b4), SonduckFilm (sjsYJDMXM9M, q7QuuXNBIzg)
//
// Provides:
//   - build3DThreePointSpotlightRig(): Cinematic 3-Point AE 3D Lights (Key Spot
//     with soft shadow diffusion, Curated Accent Rim Point, Subtle Ambient Fill).
//   - applyVolumetricGodRays(): Native `CC Radial Fast Blur` (Zoom = Brightest!)
//     casting volumetric light shafts radiating behind any hero logo/title.
//   - addLightLeakWash(): Organic unclipped feathered screen-blend light leak
//     drifting smoothly across scene cuts (ZERO Fractal Noise, GPU CUDA safe!).
//   - applySpecularLightSweep(): Diagonal `CC Light Sweep` metallic glint.
//   - addBacklitRimGlow(): Soft feathered rim-glow aura separating hero subjects.
// ============================================================================

(function (S) {
    S.LightingVFX = {};

    // 1. Cinematic 3-Point 3D Spotlight Rig
    S.LightingVFX.build3DThreePointSpotlightRig = function (comp, opts) {
        var o = opts || {};
        var cx = (o.targetX !== undefined) ? o.targetX : comp.width * 0.5;
        var cy = (o.targetY !== undefined) ? o.targetY : comp.height * 0.5;
        var cz = (o.targetZ !== undefined) ? o.targetZ : 0;
        var accent = o.accentColor || S.tokens.palette.defaultSceneAccent;

        var key = comp.layers.addLight("VFX_3D_KEY_SPOT", [cx, cy]);
        key.lightType = LightType.SPOT;
        key.transform.position.setValue([cx - 660, cy - 520, cz - 1080]);
        key.transform.pointOfInterest.setValue([cx, cy, cz]);
        S.safeSet(key.lightOption, "ADBE Light Intensity", o.keyIntensity || 145, "keyInt");
        S.safeSet(key.lightOption, "ADBE Light Color", S.safeColor("offWhite"), "keyCol");
        S.safeSet(key.lightOption, "ADBE Light Cone Angle", 76, "coneAngle");
        S.safeSet(key.lightOption, "ADBE Light Cone Feather 2", 68, "coneFeather");
        if (o.castShadows !== false) {
            S.safeSet(key.lightOption, "ADBE Light Casts Shadows", 1, "castSh");
            S.safeSet(key.lightOption, "ADBE Light Shadow Darkness", 72, "shDark");
            S.safeSet(key.lightOption, "ADBE Light Shadow Diffusion", 48, "shDiff");
        }

        var rim = comp.layers.addLight("VFX_3D_ACCENT_RIM", [cx, cy]);
        rim.lightType = LightType.POINT;
        rim.transform.position.setValue([cx + 720, cy + 180, cz - 380]);
        S.safeSet(rim.lightOption, "ADBE Light Intensity", o.rimIntensity || 165, "rimInt");
        S.safeSet(rim.lightOption, "ADBE Light Color", S.safeColor(accent), "rimCol");

        var amb = comp.layers.addLight("VFX_3D_AMBIENT_FILL", [cx, cy]);
        amb.lightType = LightType.AMBIENT;
        S.safeSet(amb.lightOption, "ADBE Light Intensity", o.ambientIntensity || 28, "ambInt");
        S.safeSet(amb.lightOption, "ADBE Light Color", S.safeColor("slateSecondary"), "ambCol");

        S.log("[Dept26-LightingVFX] Built 3-Point 3D Spotlight Rig (accent=" + accent + ")");
        return { keyLight: key, rimLight: rim, ambientLight: amb };
    };

    // 2. Volumetric God-Rays Behind Hero Subject (CC Radial Fast Blur -> Brightest!)
    S.LightingVFX.applyVolumetricGodRays = function (comp, sourceLayer, opts) {
        var o = opts || {};
        var rays = sourceLayer.duplicate();
        rays.name = sourceLayer.name + "_VOLUMETRIC_GODRAYS";
        rays.moveAfter(sourceLayer);
        rays.blendingMode = BlendingMode.ADD;

        // Tint rays to curated scene accent color
        var tint = S.addEffect(rays, "ADBE Tint", "GodRay_Accent_Tint");
        S.safeSet(tint, "ADBE Tint-0001", S.safeColor("obsidianDeep"), "blk");
        S.safeSet(tint, "ADBE Tint-0002", S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent), "wht");
        S.safeSet(tint, "ADBE Tint-0003", o.tintPct || 85, "tintAmt");

        // CC Radial Fast Blur (Zoom Mode 3 = Brightest for crisp light shafts!)
        var rfb = S.addEffect(rays, "CC Radial Fast Blur", "GodRay_Shafts");
        var ctr = rfb.property("CC Radial Fast Blur-0001");
        if (ctr) {
            var t0 = rays.inPoint;
            var t1 = rays.outPoint;
            ctr.setValueAtTime(t0, [comp.width * 0.38, comp.height * 0.36]);
            ctr.setValueAtTime(t1, [comp.width * 0.62, comp.height * 0.44]);
            S.applyStudioEase(ctr, "gentle");
        }
        S.safeSet(rfb, "CC Radial Fast Blur-0002", o.amount || 76, "rayAmount");
        S.safeSet(rfb, "CC Radial Fast Blur-0003", 3, "zoomBrightest");

        rays.transform.opacity.setValue(o.opacity || 68);
        S.log("[Dept26-LightingVFX] Built Volumetric God-Rays behind '" + sourceLayer.name + "'");
        return rays;
    };

    // 3. Organic Screen-Blend Light Leak Wash (Transition Accent / Atmospheric Drift)
    S.LightingVFX.addLightLeakWash = function (comp, tPeak, opts) {
        var o = opts || {};
        var dur = o.duration || 1.1;
        var t0 = Math.max(0, tPeak - dur * 0.45);
        var t1 = Math.min(comp.duration, tPeak + dur * 0.55);
        var accent = o.accentColor || "amber";

        var leak = comp.layers.addSolid(S.safeColor(accent), "VFX_LIGHT_LEAK_WASH", comp.width, comp.height, 1.0, comp.duration);
        leak.inPoint = t0;
        leak.outPoint = t1;
        leak.blendingMode = BlendingMode.SCREEN;

        var mask = leak.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var cx = comp.width * (o.originXRatio || 0.82);
        var cy = comp.height * (o.originYRatio || 0.24);
        var rx = comp.width * 0.48, ry = comp.height * 0.48;
        var sh = new Shape();
        sh.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        sh.inTangents = [[-rx * 0.55, 0], [0, -ry * 0.55], [rx * 0.55, 0], [0, ry * 0.55]];
        sh.outTangents = [[rx * 0.55, 0], [0, ry * 0.55], [-rx * 0.55, 0], [0, -ry * 0.55]];
        sh.closed = true;
        mask.property("ADBE Mask Shape").setValue(sh);
        S.safeSet(mask, "ADBE Mask Feather", [320, 320], "leakFeather");

        var op = leak.transform.opacity;
        op.setValueAtTime(t0, 0);
        op.setValueAtTime(tPeak, o.peakOpacity || 38);
        op.setValueAtTime(t1, 0);
        S.applyStudioEase(op, "studio");

        S.log("[Dept26-LightingVFX] Added Screen-Blend Light Leak Wash peaking at t=" + tPeak.toFixed(2) + "s");
        return leak;
    };

    // 4. Diagonal Specular CC Light Sweep
    S.LightingVFX.applySpecularLightSweep = function (layer, tStart, opts) {
        var o = opts || {};
        var comp = layer.containingComp;
        var dur = o.duration || 1.0;
        var sw = S.addEffect(layer, "CC Light Sweep", "VFX_Specular_Sweep");
        var ctr = sw.property("CC Light Sweep-0001");
        if (ctr) {
            ctr.setValueAtTime(tStart, [comp.width * 0.12, comp.height * 0.5]);
            ctr.setValueAtTime(tStart + dur, [comp.width * 0.88, comp.height * 0.5]);
            S.applyStudioEase(ctr, "bart_left_peak");
        }
        S.safeSet(sw, "CC Light Sweep-0002", o.direction || -28, "dir");
        S.safeSet(sw, "CC Light Sweep-0003", 2, "smooth");
        S.safeSet(sw, "CC Light Sweep-0004", o.width || 76, "width");
        S.safeSet(sw, "CC Light Sweep-0005", o.sweepIntensity || 48, "sweepInt");
        S.safeSet(sw, "CC Light Sweep-0006", o.edgeIntensity || 18, "edgeInt");
        S.safeSet(sw, "CC Light Sweep-0008", S.safeColor(o.color || "offWhite"), "col");
        return sw;
    };

    // 5. Unclipped Backlit Rim Glow Behind Hero Subject
    S.LightingVFX.addBacklitRimGlow = function (comp, heroLayer, opts) {
        var o = opts || {};
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.48;
        var glow = comp.layers.addSolid(S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent), "VFX_BACKLIT_RIM_GLOW", comp.width, comp.height, 1.0, comp.duration);
        glow.inPoint = heroLayer.inPoint;
        glow.outPoint = heroLayer.outPoint;
        glow.blendingMode = BlendingMode.SCREEN;
        glow.transform.opacity.setValue(o.opacity || 28);
        var mask = glow.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var rx = o.radiusX || 480, ry = o.radiusY || 320;
        var sh = new Shape();
        sh.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        sh.inTangents = [[-rx * 0.55, 0], [0, -ry * 0.55], [rx * 0.55, 0], [0, ry * 0.55]];
        sh.outTangents = [[rx * 0.55, 0], [0, ry * 0.55], [-rx * 0.55, 0], [0, -ry * 0.55]];
        sh.closed = true;
        mask.property("ADBE Mask Shape").setValue(sh);
        S.safeSet(mask, "ADBE Mask Feather", [300, 300], "rimFeather");
        glow.moveAfter(heroLayer);
        return glow;
    };

})(AEStudio);
