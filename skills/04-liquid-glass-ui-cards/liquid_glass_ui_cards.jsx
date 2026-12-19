// ============================================================================
// AE_STUDIO_10DEPT — 04 Liquid Glass & UI Cards (liquid_glass_ui_cards.jsx)
// DNA: Bricks (n0g4HXxx03s, XJIr419bY9E, hr5DR3LClrM) |
//      STUDIO.X (71_onM_Fgfs, zmADBEcBbgA) | SonduckFilm (qe8_xGizSF0, DJAR4m4l_PY)
// - Optical Apple Liquid Glass (`CC Glass` + 200% Ambient Light OR `Displacement Map` + Dual Orthogonal Rim)
// - Light-Mode `#ECEEF1` Frosted Glass + Neumorphic Cast Shadow (`CC Radial Fast Blur Darkest`)
// - Parametric Single-Shape Morph Engine (`Card -> Square -> Circle -> Pill`) + Bricks Eased Bounce
// - Spatial-Distance UI Stagger (`100%` in-inf) + 2D `toComp()` Cursor + 3D Extruded Glass Cursor
// ============================================================================

(function (S) {
    S.GlassUI = {};

    function _makeRoundedRectShape(comp, name, w, h, radius, hasFill, fillRgb, strokeWidth, strokeRgb, is3D, tIn, tOut) {
        var sh = comp.layers.addShape();
        sh.name = name;
        sh.inPoint = tIn;
        sh.outPoint = tOut;
        sh.threeDLayer = !!is3D;
        sh.motionBlur = true;

        var grp = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        grp.name = "RoundedCard";
        var contents = grp.property("ADBE Vectors Group");
        var rect = contents.addProperty("ADBE Vector Shape - Rect");
        rect.property("ADBE Vector Rect Size").setValue([w, h]);
        rect.property("ADBE Vector Rect Roundness").setValue(radius);

        if (hasFill) {
            var fill = contents.addProperty("ADBE Vector Graphic - Fill");
            fill.property("ADBE Vector Fill Color").setValue(fillRgb);
        }
        if (strokeWidth && strokeWidth > 0) {
            var st = contents.addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Color").setValue(strokeRgb || S.safeColor("offWhite"));
            st.property("ADBE Vector Stroke Width").setValue(strokeWidth);
        }
        return sh;
    }

    function _linkRectToMaster(slaveShape, masterName) {
        var r = slaveShape.property("ADBE Root Vectors Group").property("RoundedCard").property("ADBE Vectors Group").property("ADBE Vector Shape - Rect");
        var base = "thisComp.layer(\"" + masterName + "\").content(\"RoundedCard\").content(\"Rectangle Path 1\")";
        r.property("ADBE Vector Rect Size").expression = base + ".size;";
        r.property("ADBE Vector Rect Position").expression = base + ".position;";
        r.property("ADBE Vector Rect Roundness").expression = base + ".roundness;";
    }

    // 1. Canonical 4-Layer Studio Liquid Glass Card (Fast, Zero 3D Z-Fighting, Auto-Padding >= 48px)
    S.GlassUI.createLiquidGlassCard = function (comp, opts) {
        var o = opts || {};
        var name = o.name || "GLASS_CARD";
        var pad = Math.max(S.tokens.safeLayout.glassMinPaddingPx, o.padding || 48);
        var w = o.width || 720;
        var h = o.height || 380;
        if (o.contentWidth && w < o.contentWidth + pad * 2) w = o.contentWidth + pad * 2;
        if (o.contentHeight && h < o.contentHeight + pad * 2) h = o.contentHeight + pad * 2;

        var radius = (o.cornerRadius !== undefined) ? o.cornerRadius : S.tokens.safeLayout.glassCornerRadiusPx;
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var is3D = (o.is3D !== undefined) ? !!o.is3D : true;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.50;
        var cz = (o.z !== undefined) ? o.z : 0;
        var enterDur = (o.enterSec !== undefined) ? o.enterSec : 0.62;
        var accentName = o.accentColor || S.tokens.palette.defaultSceneAccent;

        var root = comp.layers.addNull(comp.duration);
        root.name = name + "_ROOT";
        root.inPoint = tIn; root.outPoint = tOut; root.threeDLayer = is3D;
        root.transform.anchorPoint.setValue(is3D ? [0, 0, 0] : [50, 50]);
        root.transform.position.setValue(is3D ? [cx, cy, cz] : [cx, cy]);

        var frost = _makeRoundedRectShape(comp, name + "_FROST_BLUR", w, h, radius, true, S.safeColor("offWhite"), 0, null, is3D, tIn, tOut);
        frost.adjustmentLayer = true;
        frost.transform.position.setValue(is3D ? [cx, cy, cz + 2.0] : [cx, cy]);
        var gb = S.addEffect(frost, "ADBE Gaussian Blur 2", "Glass_FrostBlur");
        S.setProp(gb, "ADBE Gaussian Blur 2-0001", o.blurriness !== undefined ? o.blurriness : 28, "blur");
        S.setProp(gb, "ADBE Gaussian Blur 2-0003", 1, "repeatEdge");

        var body = _makeRoundedRectShape(comp, name + "_BODY", w, h, radius, true, S.safeColor("obsidianCardFill"), 0, null, is3D, tIn, tOut);
        body.transform.position.setValue(is3D ? [cx, cy, cz + 1.0] : [cx, cy]);
        body.transform.opacity.setValue(o.fillOpacity !== undefined ? o.fillOpacity : 74);

        var dsWide = S.addEffect(body, "ADBE Drop Shadow", "Shadow_Ambient");
        S.setProp(dsWide, "ADBE Drop Shadow-0001", S.safeColorRGBA("obsidianDeep"), "color");
        S.setProp(dsWide, "ADBE Drop Shadow-0002", S.pctTo255(44), "op");
        S.setProp(dsWide, "ADBE Drop Shadow-0003", 180, "dir");
        S.setProp(dsWide, "ADBE Drop Shadow-0004", 0, "dist");
        S.setProp(dsWide, "ADBE Drop Shadow-0005", 140, "soft");

        var dsContact = S.addEffect(body, "ADBE Drop Shadow", "Shadow_Contact");
        S.setProp(dsContact, "ADBE Drop Shadow-0001", S.safeColorRGBA("obsidianDeep"), "color");
        S.setProp(dsContact, "ADBE Drop Shadow-0002", S.pctTo255(36), "op");
        S.setProp(dsContact, "ADBE Drop Shadow-0003", 180, "dir");
        S.setProp(dsContact, "ADBE Drop Shadow-0004", 18, "dist");
        S.setProp(dsContact, "ADBE Drop Shadow-0005", 42, "soft");

        var sheen = _makeRoundedRectShape(comp, name + "_INNER_SHEEN", w - 4, h - 4, Math.max(4, radius - 2), true, S.safeColor("offWhite"), 0, null, is3D, tIn, tOut);
        sheen.transform.position.setValue(is3D ? [cx, cy, cz + 0.5] : [cx, cy]);
        sheen.transform.opacity.setValue(o.sheenOpacity !== undefined ? o.sheenOpacity : 10);
        sheen.blendingMode = BlendingMode.SCREEN;
        var sRamp = S.addEffect(sheen, "ADBE Ramp", "Glass_InnerSheenRamp");
        S.setProp(sRamp, "ADBE Ramp-0001", [comp.width / 2 - w * 0.45, comp.height / 2 - h * 0.45], "sPt");
        S.setProp(sRamp, "ADBE Ramp-0002", S.safeColorRGBA("offWhite"), "sCol");
        S.setProp(sRamp, "ADBE Ramp-0003", [comp.width / 2 + w * 0.35, comp.height / 2 + h * 0.45], "ePt");
        S.setProp(sRamp, "ADBE Ramp-0004", S.safeColorRGBA("obsidianDeep"), "eCol");
        S.setProp(sRamp, "ADBE Ramp-0005", 1, "linear");
        S.setProp(sRamp, "ADBE Ramp-0006", 25, "scatter");

        var rim = _makeRoundedRectShape(comp, name + "_RIM_1PX", w - 1.5, h - 1.5, radius, false, null, 1.6, S.safeColor("offWhite"), is3D, tIn, tOut);
        rim.transform.position.setValue(is3D ? [cx, cy, cz - 0.5] : [cx, cy]);
        rim.transform.opacity.setValue(o.rimOpacity !== undefined ? o.rimOpacity : 46);
        rim.blendingMode = BlendingMode.SCREEN;
        var rRamp = S.addEffect(rim, "ADBE Ramp", "Glass_RimGradient");
        S.setProp(rRamp, "ADBE Ramp-0001", [comp.width / 2 - w * 0.5, comp.height / 2 - h * 0.5], "sPt");
        S.setProp(rRamp, "ADBE Ramp-0002", S.safeColorRGBA("offWhite"), "sCol");
        S.setProp(rRamp, "ADBE Ramp-0003", [comp.width / 2 + w * 0.5, comp.height / 2 + h * 0.5], "ePt");
        S.setProp(rRamp, "ADBE Ramp-0004", S.safeColorRGBA("obsidianRim"), "eCol");
        S.setProp(rRamp, "ADBE Ramp-0005", 1, "linear");

        if (o.lightSweep !== false) {
            var lsw = S.addEffect(rim, "CC Light Sweep", "Rim_LightSweep");
            S.setProp(lsw, "CC Light Sweep-0002", -32, "dir");
            S.setProp(lsw, "CC Light Sweep-0003", 3, "smooth");
            S.setProp(lsw, "CC Light Sweep-0004", 110, "width");
            S.setProp(lsw, "CC Light Sweep-0005", 45, "sweepInt");
            S.setProp(lsw, "CC Light Sweep-0006", 35, "edgeInt");
            S.setProp(lsw, "CC Light Sweep-0007", 2.5, "edgeThick");
            S.setProp(lsw, "CC Light Sweep-0008", S.safeColorRGBA(accentName), "color");
            var swPos = lsw.property("CC Light Sweep-0001");
            var tSw = tIn + enterDur * 0.65;
            swPos.setValueAtTime(tSw, [comp.width / 2 - w * 0.65, comp.height / 2 - h * 0.35]);
            swPos.setValueAtTime(tSw + 0.95, [comp.width / 2 + w * 0.65, comp.height / 2 + h * 0.35]);
            S.applyStudioEase(swPos, "studio");
        }

        frost.parent = root; body.parent = root; sheen.parent = root; rim.parent = root;

        if (o.animateIn !== false) {
            var p = root.transform.position;
            p.setValueAtTime(tIn, is3D ? [cx, cy + 56, cz + 60] : [cx, cy + 56]);
            p.setValueAtTime(tIn + enterDur, is3D ? [cx, cy, cz] : [cx, cy]);
            S.applyStudioEase(p, "studio");

            var sc = root.transform.scale;
            sc.setValueAtTime(tIn, is3D ? [93, 93, 100] : [93, 93]);
            sc.setValueAtTime(tIn + enterDur, is3D ? [100, 100, 100] : [100, 100]);
            S.applyStudioEase(sc, "studio");

            var fadeDur = Math.min(0.22, enterDur * 0.45);
            var fadeLayers = [
                { lyr: body, target: (o.fillOpacity !== undefined ? o.fillOpacity : 74) },
                { lyr: sheen, target: (o.sheenOpacity !== undefined ? o.sheenOpacity : 10) },
                { lyr: rim, target: (o.rimOpacity !== undefined ? o.rimOpacity : 46) }
            ];
            for (var fi = 0; fi < fadeLayers.length; fi++) {
                var opP = fadeLayers[fi].lyr.transform.opacity;
                opP.setValueAtTime(tIn, 0);
                opP.setValueAtTime(tIn + fadeDur, fadeLayers[fi].target);
                S.applyStudioEase(opP, "fastOut");
            }
        }

        var innerBounds = { left: -w / 2 + pad, right: w / 2 - pad, top: -h / 2 + pad, bottom: h / 2 - pad, width: w - pad * 2, height: h - pad * 2, worldLeft: cx - w / 2 + pad, worldTop: cy - h / 2 + pad };
        S.log("[Dept04] Built Liquid Glass Card '" + name + "' (" + w + "x" + h + ", pad=" + pad + "px)");
        return { root: root, frost: frost, body: body, sheen: sheen, rim: rim, width: w, height: h, padding: pad, center: [cx, cy, cz], inner: innerBounds, fillOpacity: (o.fillOpacity !== undefined ? o.fillOpacity : 74), sheenOpacity: (o.sheenOpacity !== undefined ? o.sheenOpacity : 10), rimOpacity: (o.rimOpacity !== undefined ? o.rimOpacity : 46) };
    };

    // 2. Bricks (n0g4HXxx03s) + STUDIO.X (71_onM_Fgfs): True Optical Refractive Apple Liquid Glass Rig!
    // mode: "cc_glass" (Bricks 5-layer CC Glass + 200% Ambient Light + Alpha-Inv Shadow) | "displacement_dual_rim" (STUDIO.X)
    S.GlassUI.createRefractiveLiquidGlassRig = function (comp, opts) {
        var o = opts || {};
        var name = o.name || "OPTICAL_GLASS";
        var w = o.width || 620, h = o.height || 300, r = (o.cornerRadius !== undefined) ? o.cornerRadius : 44;
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;
        var mode = o.mode || "cc_glass";

        // Master Shape (hidden controller + Bump Map + Track Matte — all slaves Property-Linked!)
        var master = _makeRoundedRectShape(comp, name + "_MAIN_SHAPE", w, h, r, true, S.safeColor("offWhite"), 0, null, true, tIn, tOut);
        master.transform.position.setValue([cx, cy, o.z || 0]);
        master.enabled = false;

        // Zero-Bleed Alpha-Inverted Drop Shadow UNDER Main Shape (Bricks law!)
        var shad = _makeRoundedRectShape(comp, name + "_DROP_SHADOW", w, h, r, true, S.safeColor("obsidianDeep"), 0, null, true, tIn, tOut);
        shad.transform.position.setValue([cx, cy, o.z || 0]);
        shad.parent = master;
        _linkRectToMaster(shad, master.name);
        var sFill = S.addEffect(shad, "ADBE Fill", "GlassShad_Fill");
        S.setProp(sFill, "ADBE Fill-0003", S.safeColorRGBA("obsidianDeep"), "col");
        var sBlur = S.addEffect(shad, "ADBE Box Blur2", "GlassShad_Blur");
        S.setProp(sBlur, "ADBE Box Blur2-0001", 40, "radius40");
        S.setProp(sBlur, "ADBE Box Blur2-0002", 3, "iter3");
        var sGeo = S.addEffect(shad, "ADBE Geometry2", "GlassShad_Offset");
        S.setProp(sGeo, "ADBE Geometry2-0002", [comp.width / 2, comp.height / 2 + 18], "posDown18");
        S.setProp(sGeo, "ADBE Geometry2-0008", 35, "opacity35");
        try { shad.setTrackMatte(master, TrackMatteType.ALPHA_INVERTED); } catch (e) { shad.trackMatteType = TrackMatteType.ALPHA_INVERTED; }
        shad.moveAfter(master);

        // Optical Refractive Frost Adjustment Layer (Alpha Track Matted to Master)
        var glassAdj = comp.layers.addSolid(S.safeColor("offWhite"), name + "_REFRACT_ADJ", comp.width, comp.height, 1.0, comp.duration);
        glassAdj.adjustmentLayer = true;
        glassAdj.inPoint = tIn; glassAdj.outPoint = tOut;
        glassAdj.moveBefore(master);

        if (mode === "cc_glass") {
            // Ensure single 200% Ambient Light exists at bottom for CC Glass AE Lights refraction
            var hasAmb = false;
            for (var li = 1; li <= comp.numLayers; li++) {
                if (comp.layer(li).name === "GLASS_AMBIENT_LIGHT_200") { hasAmb = true; break; }
            }
            if (!hasAmb) {
                var amb = comp.layers.addLight("GLASS_AMBIENT_LIGHT_200", [comp.width / 2, comp.height / 2]);
                amb.lightType = LightType.AMBIENT;
                amb.property("ADBE Light Options Group").property("ADBE Light Intensity").setValue(200);
                amb.moveToEnd();
            }
            var cg = S.addEffect(glassAdj, "CC Glass", "Apple_CCGlass");
            S.safeSet(cg, "CC Glass-0002", master.index, "bumpMap");
            S.safeSet(cg, "CC Glass-0003", 5, "lightness");
            S.safeSet(cg, "CC Glass-0004", o.softness !== undefined ? o.softness : 25, "softness");
            S.safeSet(cg, "CC Glass-0005", o.height !== undefined ? o.height : 60, "height");
            S.safeSet(cg, "CC Glass-0006", o.displacement !== undefined ? o.displacement : 100, "disp");
            S.safeSet(cg, "CC Glass-0010", 2, "aeLights");

            var gb2 = S.addEffect(glassAdj, "ADBE Gaussian Blur 2", "Apple_GlassFrost");
            S.setProp(gb2, "ADBE Gaussian Blur 2-0001", o.blurriness !== undefined ? o.blurriness : 25, "blur");
            S.setProp(gb2, "ADBE Gaussian Blur 2-0003", 1, "repeatEdge");

            if (o.tintBrightness !== undefined) {
                var bc = S.addEffect(glassAdj, "ADBE Brightness & Contrast 2", "Apple_GlassTone");
                S.setProp(bc, "ADBE Brightness & Contrast 2-0001", o.tintBrightness, "bright");
                if (o.tintContrast !== undefined) S.setProp(bc, "ADBE Brightness & Contrast 2-0002", o.tintContrast, "contrast");
            }
        } else {
            // STUDIO.X (71_onM_Fgfs) Fast Box Blur 48 + Convex 105% Zoom + Luminance Displacement 35px
            var bb = S.addEffect(glassAdj, "ADBE Box Blur2", "SX_GlassFrost48");
            S.setProp(bb, "ADBE Box Blur2-0001", o.blurriness !== undefined ? o.blurriness : 48, "rad48");
            S.setProp(bb, "ADBE Box Blur2-0002", 3, "iter3");
            S.setProp(bb, "ADBE Box Blur2-0004", 1, "repeatEdge");
            var mag = S.addEffect(glassAdj, "ADBE Geometry2", "SX_LensZoom");
            S.setProp(mag, "ADBE Geometry2-0003", o.magnifyPct || 105, "scale105");
            var dm = S.addEffect(glassAdj, "ADBE Displacement Map", "SX_RefractDisp");
            S.safeSet(dm, "ADBE Displacement Map-0001", master.index, "mapLayer");
            S.safeSet(dm, "ADBE Displacement Map-0002", 5, "horizLum");
            S.safeSet(dm, "ADBE Displacement Map-0003", o.dispPx !== undefined ? o.dispPx : 35, "maxH");
            S.safeSet(dm, "ADBE Displacement Map-0004", 5, "vertLum");
            S.safeSet(dm, "ADBE Displacement Map-0005", o.dispPx !== undefined ? o.dispPx : 35, "maxV");
        }
        try { glassAdj.setTrackMatte(master, TrackMatteType.ALPHA); } catch (e) { glassAdj.trackMatteType = TrackMatteType.ALPHA; }

        // Adaptive 2px Overlay 50% Stroke (Bricks)
        var strokeLyr = _makeRoundedRectShape(comp, name + "_STROKE_2PX", w, h, r, false, null, 2.0, S.safeColor("offWhite"), true, tIn, tOut);
        strokeLyr.transform.position.setValue([cx, cy, (o.z || 0) - 0.5]);
        strokeLyr.blendingMode = BlendingMode.OVERLAY;
        strokeLyr.transform.opacity.setValue(50);
        strokeLyr.parent = master;
        _linkRectToMaster(strokeLyr, master.name);
        strokeLyr.moveBefore(glassAdj);

        // Edge-Only Specular Rim (`Sweep Int = 0`! Bricks Cutout / STUDIO.X Dual Orthogonal 62 & 152 deg)
        var rimLyr = _makeRoundedRectShape(comp, name + "_EDGE_RIM", w, h, r, true, S.safeColor("offWhite"), 0, null, true, tIn, tOut);
        rimLyr.transform.position.setValue([cx, cy, (o.z || 0) - 1.0]);
        rimLyr.blendingMode = BlendingMode.ADD;
        rimLyr.transform.opacity.setValue(mode === "cc_glass" ? 85 : 21);
        rimLyr.parent = master;
        _linkRectToMaster(rimLyr, master.name);
        rimLyr.moveBefore(strokeLyr);

        if (mode === "cc_glass") {
            var sw = S.addEffect(rimLyr, "CC Light Sweep", "Bricks_CutoutEdgeGlow");
            S.setProp(sw, "CC Light Sweep-0003", 3, "smooth");
            S.setProp(sw, "CC Light Sweep-0004", 100, "width");
            S.setProp(sw, "CC Light Sweep-0005", 0, "sweepIntZero");
            S.setProp(sw, "CC Light Sweep-0006", 60, "edgeInt60");
            S.setProp(sw, "CC Light Sweep-0007", 3.0, "edgeThick3");
            S.setProp(sw, "CC Light Sweep-0008", S.safeColorRGBA("offWhite"), "col");
            S.setProp(sw, "CC Light Sweep-0009", 3, "cutoutReception");
            var dP = sw.property("CC Light Sweep-0002");
            dP.setValueAtTime(tIn, -30);
            dP.setValueAtTime(Math.min(tOut, tIn + 2.4), 360);
            S.applyStudioEase(dP, "gentle");
        } else {
            // Dual Orthogonal Edge-Only CC Light Sweep (62 & 152 deg, Sweep Int 0, Edge Int 82, Thick 4.9) + Box Blur 3.0
            var angles = [62, 152];
            for (var ai = 0; ai < angles.length; ai++) {
                var swx = S.addEffect(rimLyr, "CC Light Sweep", "SX_OrthoRim_" + angles[ai]);
                S.setProp(swx, "CC Light Sweep-0002", angles[ai], "dir");
                S.setProp(swx, "CC Light Sweep-0003", 2, "sharp");
                S.setProp(swx, "CC Light Sweep-0004", 128, "width");
                S.setProp(swx, "CC Light Sweep-0005", 0, "sweepIntZero");
                S.setProp(swx, "CC Light Sweep-0006", 82, "edgeInt82");
                S.setProp(swx, "CC Light Sweep-0007", 4.9, "edgeThick49");
                S.setProp(swx, "CC Light Sweep-0008", S.safeColorRGBA("offWhite"), "col");
                S.setProp(swx, "CC Light Sweep-0009", 1, "addReception");
            }
            var rBlur = S.addEffect(rimLyr, "ADBE Box Blur2", "SX_RimSoften3");
            S.setProp(rBlur, "ADBE Box Blur2-0001", 3.0, "rad3");
            S.setProp(rBlur, "ADBE Box Blur2-0002", 3, "iter3");
        }

        S.log("[Dept04] Built Optical Refractive Liquid Glass Rig '" + name + "' (mode=" + mode + ").");
        return { root: master, masterShape: master, glassAdj: glassAdj, stroke: strokeLyr, rim: rimLyr, shadow: shad };
    };

    // 3. SonduckFilm (qe8_xGizSF0): Light-Mode `#ECEEF1` Frosted Glass Card + Directional Neumorphic Cast Shadow
    S.GlassUI.createLightModeFrostedCard = function (comp, opts) {
        var o = opts || {};
        var name = o.name || "LIGHT_FROST_CARD";
        var w = o.width || 420, h = o.height || 460, r = o.cornerRadius || 32;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        // Directional cast shadow plate using CC Radial Fast Blur Darkest (Amount 92)
        var shad = _makeRoundedRectShape(comp, name + "_CAST_SHADOW", w, h, r, true, S.safeColor("obsidianDeep"), 0, null, false, tIn, tOut);
        shad.transform.position.setValue([cx + 12, cy + 20]);
        shad.transform.opacity.setValue(o.shadowOpacity !== undefined ? o.shadowOpacity : 22);
        var rfb = S.addEffect(shad, "CC Radial Fast Blur", "Neumorphic_Shadow");
        S.setProp(rfb, "CC Radial Fast Blur-0001", [cx - w * 0.25, cy - h * 0.25], "lightOrigin");
        S.setProp(rfb, "CC Radial Fast Blur-0002", 92, "amount92");
        S.setProp(rfb, "CC Radial Fast Blur-0003", 3, "darkest");

        // Matte source + Alpha Track-Matted Frost Adjustment Layer
        var matte = _makeRoundedRectShape(comp, name + "_MATTE", w, h, r, true, S.safeColor("lightStudioGray"), 0, null, false, tIn, tOut);
        matte.transform.position.setValue([cx, cy]);
        matte.enabled = false;

        var frost = comp.layers.addSolid(S.safeColor("lightStudioGray"), name + "_FROST", comp.width, comp.height, 1.0, comp.duration);
        frost.adjustmentLayer = true;
        frost.inPoint = tIn; frost.outPoint = tOut;
        var gb = S.addEffect(frost, "ADBE Gaussian Blur 2", "LightFrost_Blur");
        S.setProp(gb, "ADBE Gaussian Blur 2-0001", o.blurriness || 24, "blur");
        S.setProp(gb, "ADBE Gaussian Blur 2-0003", 1, "repeatEdge");
        try { frost.setTrackMatte(matte, TrackMatteType.ALPHA); } catch (e) { frost.trackMatteType = TrackMatteType.ALPHA; }

        // Specular Crisp White Rim + Subtle Light Surface Tint
        var rim = _makeRoundedRectShape(comp, name + "_RIM", w, h, r, true, S.safeColor("offWhite"), 2.0, S.safeColor("offWhite"), false, tIn, tOut);
        rim.transform.position.setValue([cx, cy]);
        rim.transform.opacity.setValue(24);
        var ds = S.addEffect(rim, "ADBE Drop Shadow", "White_RimHighlight");
        S.setProp(ds, "ADBE Drop Shadow-0001", S.safeColorRGBA("offWhite"), "whiteRim");
        S.setProp(ds, "ADBE Drop Shadow-0002", S.pctTo255(75), "op75");
        S.setProp(ds, "ADBE Drop Shadow-0003", 315, "towardLight");
        S.setProp(ds, "ADBE Drop Shadow-0004", 3, "dist3");
        S.setProp(ds, "ADBE Drop Shadow-0005", 8, "soft8");

        S.log("[Dept04] Built SonduckFilm Light-Mode Frosted Card '" + name + "' over #ECEEF1.");
        return { shadow: shad, matte: matte, frost: frost, rim: rim };
    };

    // 4. Bricks (XJIr419bY9E): Parametric Single-Shape Morph Engine (Card -> Square -> Circle -> Pill + Eased Bounce!)
    // statesArray: [{ tSec, w, h, roundness, x?, y?, color? }]
    S.GlassUI.createParametricShapeMorph = function (comp, statesArray, opts) {
        var o = opts || {};
        if (!statesArray || !statesArray.length) return null;
        var s0 = statesArray[0];
        var tIn = (o.inPoint !== undefined) ? o.inPoint : s0.tSec;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        var sh = _makeRoundedRectShape(comp, o.name || "APPLE_SHAPE_MORPH", s0.w, s0.h, s0.roundness, true, S.safeColor(s0.color || "obsidianCardFill"), 0, null, !!o.is3D, tIn, tOut);
        var contents = sh.property("ADBE Root Vectors Group").property("RoundedCard").property("ADBE Vectors Group");
        var rectP = contents.property("ADBE Vector Shape - Rect");
        var sizeP = rectP.property("ADBE Vector Rect Size");
        var roundP = rectP.property("ADBE Vector Rect Roundness");
        var fillP = contents.property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color");
        var posP = sh.transform.position;

        for (var i = 0; i < statesArray.length; i++) {
            var st = statesArray[i];
            sizeP.setValueAtTime(st.tSec, [st.w, st.h]);
            roundP.setValueAtTime(st.tSec, st.roundness);
            if (st.x !== undefined || st.y !== undefined) {
                var px = (st.x !== undefined) ? st.x : comp.width * 0.5;
                var py = (st.y !== undefined) ? st.y : comp.height * 0.5;
                posP.setValueAtTime(st.tSec, sh.threeDLayer ? [px, py, st.z || 0] : [px, py]);
            }
            if (st.color) fillP.setValueAtTime(st.tSec, S.safeColor(st.color));
        }
        S.applyStudioEase(sizeP, o.ease || "studio");
        S.applyStudioEase(roundP, o.ease || "studio");
        if (posP.numKeys >= 2) S.applyStudioEase(posP, o.ease || "studio");

        if (o.bounce !== false) {
            S.applyInertialBounce(sizeP, o.amp || 0.04, o.freq || 1.8, o.decay || 3.0, o.timeMax || 3.0);
        }
        S.log("[Dept04] Built Bricks Parametric Shape Morph '" + sh.name + "' (" + statesArray.length + " states).");
        return { layer: sh, sizeProp: sizeP, roundnessProp: roundP, fillProp: fillP };
    };

    // 5. Bricks (hr5DR3LClrM): Spatial-Distance Stagger (Shared Key Times + Progressive Off-Screen Distances @ 100% In-Inf!)
    S.GlassUI.applySpatialDistanceStagger = function (layers, tStart, tEnd, axis, stepPx, opts) {
        var o = opts || {};
        var baseDist = o.baseDistPx || 180;
        var dir = (o.direction !== undefined) ? o.direction : 1;
        for (var i = 0; i < layers.length; i++) {
            var lyr = layers[i];
            var p = lyr.transform.position;
            var rest = p.value;
            var offset = dir * (baseDist + i * (stepPx || 90));
            var startPos = lyr.threeDLayer
                ? [rest[0] + (axis === "x" ? offset : 0), rest[1] + (axis === "y" ? offset : 0), rest[2] + (axis === "z" ? offset : 0)]
                : [rest[0] + (axis === "x" ? offset : 0), rest[1] + (axis === "y" ? offset : 0)];
            p.setValueAtTime(tStart, startPos);
            p.setValueAtTime(tEnd, rest);
            S.applyStudioEase(p, 100, 33); // Verified 100.00% incoming influence!
        }
        S.log("[Dept04] Applied Bricks Spatial-Distance Stagger to " + layers.length + " layers.");
        return layers;
    };

    // 6. STUDIO.X (zmADBEcBbgA): 3D Extruded Glass/Metallic Pointer Cursor (Advanced 3D, Depth 32, Bevel 10, Metal 100%)
    S.GlassUI.create3DGlassCursor = function (comp, opts) {
        var o = opts || {};
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var cur = comp.layers.addShape();
        cur.name = o.name || "UI_CURSOR_3D";
        cur.inPoint = tIn; cur.outPoint = tOut;
        cur.threeDLayer = true;
        cur.motionBlur = true;

        var grp = cur.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var pth = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
        var chevron = new Shape();
        chevron.vertices = [[0, 0], [54, 128], [2, 102], [-50, 128]];
        chevron.closed = true;
        pth.property("ADBE Vector Shape").setValue(chevron);
        var fl = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
        fl.property("ADBE Vector Fill Color").setValue(S.safeColor(o.color || "cobalt"));

        cur.transform.scale.setValue([56, 56, 56]);
        cur.transform.orientation.setValue(o.orientation || [310.9, 358.5, 335.0]);

        // Set 3D Geometry & Metallic Glass Material Options when Advanced 3D / C4D active
        var geom = cur.property("ADBE Extrsn Options Group");
        if (geom) {
            S.safeSet(geom, "ADBE Extrsn Depth", o.extrusionDepth || 32, "depth32");
            S.safeSet(geom, "ADBE Bevel Depth", o.bevelDepth || 10, "bevel10");
        }
        var mat = cur.property("ADBE Material Options Group");
        if (mat) {
            S.safeSet(mat, "ADBE Ambient Coefficient", 100, "ambient");
            S.safeSet(mat, "ADBE Diffuse Coefficient", 50, "diffuse");
            S.safeSet(mat, "ADBE Specular Coefficient", 50, "spec");
            S.safeSet(mat, "ADBE Shininess Coefficient", 42, "shiny");
            S.safeSet(mat, "ADBE Metal Coefficient", 100, "metal100");
        }

        if (o.waypoints && o.waypoints.length >= 2) {
            var pos = cur.transform.position;
            for (var i = 0; i < o.waypoints.length; i++) {
                var wp = o.waypoints[i];
                pos.setValueAtTime(wp.tSec, [wp.x, wp.y, wp.z !== undefined ? wp.z : -28]);
            }
            S.applyStudioEase(pos, 88, 38); // STUDIO.X verified glide curve!
        } else {
            cur.transform.position.setValue([comp.width * 0.5, comp.height * 0.5, -28]);
        }
        S.log("[Dept04] Built STUDIO.X 3D Glass/Metallic Cursor '" + cur.name + "'.");
        return cur;
    };

    // Safely attaches ANY child layer to card.root in deterministic LOCAL coordinates (Z = -3.0 -> zero Z-fighting!)
    S.GlassUI.attachChild = function (card, childLayer, localX, localY, localZ) {
        childLayer.parent = card.root;
        var lz = (localZ !== undefined) ? localZ : -3.0;
        childLayer.transform.position.setValue(childLayer.threeDLayer ? [localX, localY, lz] : [localX, localY]);
        return childLayer;
    };

    // Cleanly animates entire Liquid Glass Card out together
    S.GlassUI.animateCardExit = function (card, tStart, tEnd, deltaY, deltaZ) {
        var root = card.root;
        var p = root.transform.position;
        var restPos = (p.numKeys > 0) ? p.keyValue(p.numKeys) : p.value;
        var dy = (deltaY !== undefined) ? deltaY : -64;
        var dz = (deltaZ !== undefined) ? deltaZ : -110;
        p.setValueAtTime(tStart, restPos);
        p.setValueAtTime(tEnd, root.threeDLayer ? [restPos[0], restPos[1] + dy, restPos[2] + dz] : [restPos[0], restPos[1] + dy]);
        S.applyStudioEase(p, "whip");

        var sc = root.transform.scale;
        var restSc = (sc.numKeys > 0) ? sc.keyValue(sc.numKeys) : sc.value;
        sc.setValueAtTime(tStart, restSc);
        sc.setValueAtTime(tEnd, root.threeDLayer ? [92, 92, 100] : [92, 92]);
        S.applyStudioEase(sc, "whip");

        var fadeTargets = [
            { lyr: card.body, v: card.fillOpacity },
            { lyr: card.sheen, v: card.sheenOpacity },
            { lyr: card.rim, v: card.rimOpacity },
            { lyr: card.frost, v: 100 }
        ];
        for (var i = 0; i < fadeTargets.length; i++) {
            if (!fadeTargets[i].lyr) continue;
            var op = fadeTargets[i].lyr.transform.opacity;
            op.setValueAtTime(tStart, fadeTargets[i].v);
            op.setValueAtTime(tEnd, 0);
            S.applyStudioEase(op, "studio");
        }
        return card;
    };

    // Bento Grid Coordinate Calculator (safe margin & uniform gutter)
    S.GlassUI.computeBentoSlots = function (comp, cols, rows, opts) {
        var o = opts || {};
        var safe = S.getSafeBounds(comp);
        var gutter = o.gutter || S.tokens.safeLayout.bentoGutterPx;
        var areaW = o.totalWidth || (safe.maxWidth * 0.88);
        var areaH = o.totalHeight || (safe.maxHeight * 0.72);
        var startX = (comp.width - areaW) / 2.0;
        var startY = (comp.height - areaH) / 2.0;
        var cellW = (areaW - gutter * (cols - 1)) / cols;
        var cellH = (areaH - gutter * (rows - 1)) / rows;
        var slots = [];
        for (var r = 0; r < rows; r++) {
            for (var c = 0; c < cols; c++) {
                slots.push({
                    row: r, col: c,
                    width: Math.round(cellW), height: Math.round(cellH),
                    x: Math.round(startX + c * (cellW + gutter) + cellW / 2.0),
                    y: Math.round(startY + r * (cellH + gutter) + cellH / 2.0)
                });
            }
        }
        return slots;
    };

    // Crisp 2D Vector Pointer Cursor + Tactile Click Press & Ripple (with live toComp() 3D target lock!)
    S.GlassUI.createCursorClick = function (comp, opts) {
        var o = opts || {};
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var startXY = o.startXY || [comp.width * 0.72, comp.height * 0.82];
        var clickXY = o.clickXY || [comp.width * 0.56, comp.height * 0.58];
        var tArrive = (o.clickTime !== undefined) ? o.clickTime : (tIn + 0.55);
        var accentName = o.accentColor || S.tokens.palette.defaultSceneAccent;

        var ring = comp.layers.addShape();
        ring.name = o.name ? (o.name + "_RING") : "UI_CURSOR_RING";
        ring.inPoint = tArrive; ring.outPoint = Math.min(tOut, tArrive + 0.55);
        ring.threeDLayer = false; ring.motionBlur = true;
        var rGrp = ring.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        rGrp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([84, 84]);
        var rStr = rGrp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        rStr.property("ADBE Vector Stroke Color").setValue(S.safeColor(accentName));
        rStr.property("ADBE Vector Stroke Width").setValue(3.0);
        ring.transform.position.setValue(clickXY);
        if (o.targetLayerName) {
            ring.transform.position.expression = "var pt = thisComp.layer(\"" + o.targetLayerName + "\").toComp([0,0,0]); [pt[0], pt[1]];";
        }
        ring.transform.scale.setValueAtTime(tArrive, [18, 18]);
        ring.transform.scale.setValueAtTime(tArrive + 0.45, [135, 135]);
        S.applyStudioEase(ring.transform.scale, "fastOut");
        ring.transform.opacity.setValueAtTime(tArrive, 88);
        ring.transform.opacity.setValueAtTime(tArrive + 0.45, 0);
        S.applyStudioEase(ring.transform.opacity, "studio");

        var cur = comp.layers.addShape();
        cur.name = o.name || "UI_CURSOR_2D";
        cur.inPoint = tIn; cur.outPoint = tOut; cur.threeDLayer = false; cur.motionBlur = true;
        var cGrp = cur.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var ptr = new Shape();
        ptr.vertices = [[0, 0], [0, 34], [8.5, 26.5], [14.5, 39], [19.5, 36.5], [13.5, 24.5], [24, 24.5]];
        ptr.closed = true;
        cGrp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(ptr);
        cGrp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(S.safeColor("obsidianDeep"));
        var cStr = cGrp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        cStr.property("ADBE Vector Stroke Color").setValue(S.safeColor("offWhite"));
        cStr.property("ADBE Vector Stroke Width").setValue(2.4);

        var ds = S.addEffect(cur, "ADBE Drop Shadow", "Cursor_Shadow");
        S.setProp(ds, "ADBE Drop Shadow-0001", S.safeColorRGBA("obsidianDeep"), "col");
        S.setProp(ds, "ADBE Drop Shadow-0002", S.pctTo255(45), "op");
        S.setProp(ds, "ADBE Drop Shadow-0004", 6, "dist");
        S.setProp(ds, "ADBE Drop Shadow-0005", 14, "soft");

        cur.transform.anchorPoint.setValue([0, 0]);
        var pos = cur.transform.position;
        pos.setValueAtTime(tIn, startXY);
        pos.setValueAtTime(tArrive - 0.06, clickXY);
        if (o.exitXY) {
            pos.setValueAtTime(tArrive + 0.35, clickXY);
            pos.setValueAtTime(Math.min(tOut, tArrive + 0.85), o.exitXY);
        }
        S.applyStudioEase(pos, "studio");

        if (o.targetLayerName) {
            var slP = S.addEffect(cur, "ADBE Slider Control", "CursorProgress");
            var slProp = slP.property("ADBE Slider Control-0001");
            slProp.setValueAtTime(tIn, 0);
            slProp.setValueAtTime(tArrive - 0.05, 100);
            if (o.exitXY) {
                slProp.setValueAtTime(tArrive + 0.35, 100);
                slProp.setValueAtTime(Math.min(tOut, tArrive + 0.85), 200);
            }
            S.applyStudioEase(slProp, "studio");
            var exX = o.exitXY ? o.exitXY[0] : startXY[0];
            var exY = o.exitXY ? o.exitXY[1] : startXY[1];
            pos.expression =
                "var p = effect(\"CursorProgress\")(\"Slider\");\r" +
                "var tgt = thisComp.layer(\"" + o.targetLayerName + "\").toComp([0, 0, 0]);\r" +
                "var s = [" + startXY[0] + ", " + startXY[1] + "];\r" +
                "var e = [" + exX + ", " + exY + "];\r" +
                "if (p <= 100) { linear(p, 0, 100, s, [tgt[0], tgt[1]]); }\r" +
                "else { linear(p, 100, 200, [tgt[0], tgt[1]], e); }";
        }

        var sc = cur.transform.scale;
        sc.setValueAtTime(tArrive - 0.06, [100, 100]);
        sc.setValueAtTime(tArrive, [84, 84]);
        sc.setValueAtTime(tArrive + 0.14, [100, 100]);
        S.applyStudioEase(sc, "studio");

        var op = cur.transform.opacity;
        op.setValueAtTime(tIn, 0);
        op.setValueAtTime(tIn + 0.18, 100);
        if (tOut > tArrive + 0.6) { op.setValueAtTime(tOut - 0.22, 100); op.setValueAtTime(tOut, 0); }
        S.applyStudioEase(op, "studio");

        return { cursor: cur, ring: ring };
    };

})(AEStudio);
