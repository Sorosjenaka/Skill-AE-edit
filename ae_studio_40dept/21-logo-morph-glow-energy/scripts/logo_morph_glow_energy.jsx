// ============================================================================
// AE_STUDIO_40DEPT — Department 21: Logo Morph, Rim Energy & Apple Outro
// DNA: SonduckFilm (xvCTlEIvC8U), STUDIO.X (JypwcMtvCFU, ClZRzQj1kX8)
//
// Provides:
//   - morphShapeToLogo(): Smooth Bezier vertex morph OR liquid matte-choker
//     bridge morph (zero topology snap!) with velocity scale overshoot.
//   - applyNativeSaberContourTrace(): 100% plugin-free AE 2026 replacement for
//     Video Copilot Saber! Traces a vector/mask contour with dual-core hot-white
//     inner stroke + colored outer Turbulent-Displace energy aura + 3-Stack Glow.
//   - createShockwaveLogoReveal(): Expanding radial shockwave ring + optical
//     flash punch + brand lockup settle.
//   - buildAppleMinimalLogoOutro(): Signature Apple-style minimal breathing
//     outro (subtle obsidian radial halo + slow scale settle + hairline tagline
//     + clean fade-to-obsidian).
// ============================================================================

(function (S) {
    S.LogoEnergy = {};

    // 1. Universal Shape-to-Logo Morph (Liquid Gooey Choker Bridge — works on ANY 2 layers!)
    S.LogoEnergy.morphShapeToLogo = function (comp, sourceLayer, targetLayer, tMorphStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.72;
        var tMid = tMorphStart + dur * 0.5;
        var tEnd = tMorphStart + dur;

        var preCompName = (o.name || "LOGO_MORPH_BRIDGE") + "_COMP";
        var preComp = app.project.items.addComp(preCompName, comp.width, comp.height, 1.0, comp.duration, comp.frameRate);
        preComp.motionBlur = true;

        // Place layers inside an adjustment-choker morph comp OR animate directly via adjustment matte
        // Non-destructive direct mode: animate cross-scale + Gaussian Blur + Simple Choker on an Adjustment Layer above both
        sourceLayer.motionBlur = true;
        targetLayer.motionBlur = true;

        var sOp = sourceLayer.transform.opacity;
        sOp.setValueAtTime(tMorphStart, 100);
        sOp.setValueAtTime(tMid + 0.04, 0);
        S.applyStudioEase(sOp, "bart_mid_whip");

        var sSc = sourceLayer.transform.scale;
        var sBase = sSc.value;
        var sBig = sourceLayer.threeDLayer ? [sBase[0] * 1.16, sBase[1] * 1.16, sBase[2]] : [sBase[0] * 1.16, sBase[1] * 1.16];
        sSc.setValueAtTime(tMorphStart, sBase);
        sSc.setValueAtTime(tMid, sBig);
        S.applyStudioEase(sSc, "jCutExit");

        var tOp = targetLayer.transform.opacity;
        tOp.setValueAtTime(tMid - 0.04, 0);
        tOp.setValueAtTime(tEnd, 100);
        S.applyStudioEase(tOp, "bart_left_peak");

        var tSc = targetLayer.transform.scale;
        var tBase = tSc.value;
        var tSmall = targetLayer.threeDLayer ? [tBase[0] * 0.84, tBase[1] * 0.84, tBase[2]] : [tBase[0] * 0.84, tBase[1] * 0.84];
        tSc.setValueAtTime(tMid - 0.04, tSmall);
        tSc.setValueAtTime(tEnd, tBase);
        S.applyStudioEase(tSc, "lCutEntry");

        // Gooey Liquid Fusion Bridge Adjustment Layer (Gaussian Blur + Simple Choker threshold)
        var adj = comp.layers.addSolid([1, 1, 1], (o.name || "MORPH") + "_LIQUID_BRIDGE", comp.width, comp.height, 1.0, comp.duration);
        adj.adjustmentLayer = true;
        adj.inPoint = Math.max(0, tMorphStart - 0.05);
        adj.outPoint = Math.min(comp.duration, tEnd + 0.08);
        adj.moveBefore(targetLayer.index < sourceLayer.index ? targetLayer : sourceLayer);

        var gb = S.addEffect(adj, "ADBE Gaussian Blur 2", "Morph_Gooey_Blur");
        var bProp = gb.property("ADBE Gaussian Blur 2-0001");
        if (bProp) {
            bProp.setValueAtTime(tMorphStart, 0);
            bProp.setValueAtTime(tMid, o.peakBlur || 38);
            bProp.setValueAtTime(tEnd, 0);
            S.applyStudioEase(bProp, "bart_mid_whip");
        }

        var ch = S.addEffect(adj, "ADBE Simple Choker", "Morph_Alpha_Threshold");
        var cProp = ch.property("ADBE Simple Choker-0001");
        if (cProp) {
            cProp.setValueAtTime(tMorphStart, 0);
            cProp.setValueAtTime(tMid, o.peakChoke || 14);
            cProp.setValueAtTime(tEnd, 0);
            S.applyStudioEase(cProp, "bart_mid_whip");
        }

        // Clean up unused temp preComp so project panel stays spotless
        preComp.remove();
        S.log("[Dept21-LogoEnergy] Built liquid choker morph bridge from '" + sourceLayer.name + "' -> '" + targetLayer.name + "'");
        return adj;
    };

    // 2. Native Plugin-Free "Saber" Rim Contour Energy Trace (STUDIO.X JypwcMtvCFU native upgrade!)
    S.LogoEnergy.applyNativeSaberContourTrace = function (comp, contourShape, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : 0;
        var dur = (o.duration !== undefined) ? o.duration : 1.25;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;
        var cz = (o.z !== undefined) ? o.z : 0;
        var accent = o.accentColor || S.tokens.palette.defaultSceneAccent;

        function _makePass(name, strokeCol, widthPx, isCore) {
            var lyr = comp.layers.addShape();
            lyr.name = name;
            lyr.threeDLayer = (o.threeD !== false);
            lyr.motionBlur = true;
            lyr.inPoint = t0;
            lyr.outPoint = (o.outPoint !== undefined) ? o.outPoint : (t0 + dur + 1.0);
            lyr.blendingMode = BlendingMode.ADD;

            var grp = lyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var vecs = grp.property("ADBE Vectors Group");
            vecs.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(contourShape);
            var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
            S.safeSet(st, "ADBE Vector Stroke Color", S.safeColor(strokeCol), "saberStrokeCol");
            S.safeSet(st, "ADBE Vector Stroke Width", widthPx, "saberStrokeW");
            S.safeSet(st, "ADBE Vector Stroke Line Cap", 2, "roundCap");

            var tr = vecs.addProperty("ADBE Vector Filter - Trim");
            var pE = tr.property("ADBE Vector Trim End");
            pE.setValueAtTime(t0, 0);
            pE.setValueAtTime(t0 + dur, 100);
            S.applyStudioEase(pE, "bart_left_peak");

            if (!isCore) {
                var td = S.addEffect(lyr, "ADBE Turbulent Displace", "Saber_Plasma_Flicker");
                S.safeSet(td, "ADBE Turbulent Displace-0002", 14, "amount");
                S.safeSet(td, "ADBE Turbulent Displace-0003", 26, "size");
                var ev = td.property("ADBE Turbulent Displace-0006");
                if (ev) ev.expression = "time * 420;";
                S.applyStudioGlow(lyr);
            } else {
                var gCore = S.addEffect(lyr, "ADBE Glo2", "Saber_Core_Bloom");
                S.safeSet(gCore, "ADBE Glo2-0002", S.pctTo255(68), "thresh");
                S.safeSet(gCore, "ADBE Glo2-0003", 24, "radius");
                S.safeSet(gCore, "ADBE Glo2-0004", 0.85, "intensity");
            }
            lyr.transform.position.setValue([cx, cy, cz]);
            return lyr;
        }

        var auraLyr = _makePass((o.name || "SABER_CONTOUR") + "_PLASMA_AURA", accent, o.auraWidth || 10, false);
        var coreLyr = _makePass((o.name || "SABER_CONTOUR") + "_HOT_CORE", "offWhite", o.coreWidth || 3.2, true);

        S.log("[Dept21-LogoEnergy] Built Native Plugin-Free Saber Rim Contour Trace (" + accent + ")");
        return { auraLayer: auraLyr, coreLayer: coreLyr };
    };

    // 3. Expanding Optical Shockwave Ring (Impact Reveal Trigger)
    S.LogoEnergy.createShockwaveLogoReveal = function (comp, tImpact, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.85;
        var maxDiam = (o.maxDiameter !== undefined) ? o.maxDiameter : 1320;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;

        var ring = comp.layers.addShape();
        ring.name = o.name || "LOGO_SHOCKWAVE_RING";
        ring.threeDLayer = (o.threeD !== false);
        ring.motionBlur = true;
        ring.blendingMode = BlendingMode.ADD;
        ring.inPoint = tImpact;
        ring.outPoint = tImpact + dur + 0.05;

        var grp = ring.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vecs = grp.property("ADBE Vectors Group");
        var ell = vecs.addProperty("ADBE Vector Shape - Ellipse");
        var sz = ell.property("ADBE Vector Ellipse Size");
        sz.setValueAtTime(tImpact, [40, 40]);
        sz.setValueAtTime(tImpact + dur, [maxDiam, maxDiam]);
        S.applyStudioEase(sz, "bart_left_peak");

        var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(st, "ADBE Vector Stroke Color", S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent), "ringCol");
        var sw = st.property("ADBE Vector Stroke Width");
        sw.setValueAtTime(tImpact, o.startStroke || 26);
        sw.setValueAtTime(tImpact + dur, 1.0);
        S.applyStudioEase(sw, "bart_left_peak");

        var op = ring.transform.opacity;
        op.setValueAtTime(tImpact, 92);
        op.setValueAtTime(tImpact + dur * 0.35, 68);
        op.setValueAtTime(tImpact + dur, 0);
        S.applyStudioEase(op, "studio");

        ring.transform.position.setValue([cx, cy, o.z || 10]);
        S.applyStudioGlow(ring);
        return ring;
    };

    // 4. Apple-Style Minimal Breathing Logo Outro (Unclipped Feathered Radial Halo + Tagline)
    S.LogoEnergy.buildAppleMinimalLogoOutro = function (comp, logoLayer, taglineStr, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 3.2;
        var tEnd = Math.min(comp.duration, tStart + dur);
        var cx = comp.width * 0.5;
        var cy = comp.height * 0.46;

        // Unclipped comp-sized Radial Halo Solid (ZERO bounding-box clipping!)
        var halo = comp.layers.addSolid(S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent), "OUTRO_RADIAL_HALO", comp.width, comp.height, 1.0, comp.duration);
        halo.inPoint = tStart;
        halo.outPoint = tEnd;
        halo.blendingMode = BlendingMode.SCREEN;
        var mask = halo.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var mShape = new Shape();
        var rx = 460, ry = 280;
        mShape.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        mShape.inTangents = [[-rx * 0.55, 0], [0, -ry * 0.55], [rx * 0.55, 0], [0, ry * 0.55]];
        mShape.outTangents = [[rx * 0.55, 0], [0, ry * 0.55], [-rx * 0.55, 0], [0, -ry * 0.55]];
        mShape.closed = true;
        mask.property("ADBE Mask Shape").setValue(mShape);
        S.safeSet(mask, "ADBE Mask Feather", [290, 290], "haloFeather");

        var hOp = halo.transform.opacity;
        hOp.setValueAtTime(tStart, 0);
        hOp.setValueAtTime(tStart + 0.65, o.haloPeakOpacity || 22);
        hOp.setValueAtTime(tEnd - 0.5, o.haloPeakOpacity || 22);
        hOp.setValueAtTime(tEnd, 0);
        S.applyStudioEase(hOp, "gentle");

        // Logo calm scale breathe + clean settle
        logoLayer.inPoint = tStart;
        logoLayer.outPoint = tEnd;
        logoLayer.motionBlur = true;
        var lSc = logoLayer.transform.scale;
        var baseSc = lSc.value;
        var scIn = logoLayer.threeDLayer ? [baseSc[0] * 0.90, baseSc[1] * 0.90, baseSc[2]] : [baseSc[0] * 0.90, baseSc[1] * 0.90];
        var scEnd = logoLayer.threeDLayer ? [baseSc[0] * 1.03, baseSc[1] * 1.03, baseSc[2]] : [baseSc[0] * 1.03, baseSc[1] * 1.03];
        lSc.setValueAtTime(tStart, scIn);
        lSc.setValueAtTime(tStart + 0.85, baseSc);
        lSc.setValueAtTime(tEnd, scEnd);
        S.applyStudioEase(lSc, "bart_left_peak");

        var lOp = logoLayer.transform.opacity;
        lOp.setValueAtTime(tStart, 0);
        lOp.setValueAtTime(tStart + 0.45, 100);
        lOp.setValueAtTime(tEnd - 0.45, 100);
        lOp.setValueAtTime(tEnd, 0);
        S.applyStudioEase(lOp, "studio");
        halo.moveAfter(logoLayer);

        // Minimal High-Tracking Tagline (staggered +6 frames)
        var tagLyr = null;
        if (taglineStr) {
            var tagT = S.staggerTime(comp, tStart + 0.35, 1, 5);
            tagLyr = comp.layers.addText(S.sanitizeStudioText(taglineStr).toUpperCase());
            tagLyr.name = "OUTRO_MINIMAL_TAGLINE";
            tagLyr.inPoint = tagT;
            tagLyr.outPoint = tEnd;
            tagLyr.motionBlur = true;
            var tp = tagLyr.property("ADBE Text Properties").property("ADBE Text Document");
            var td = tp.value;
            td.font = S.tokens.typography.ui.regular;
            td.fontSize = o.taglineSize || 22;
            td.tracking = 240;
            td.fillColor = S.safeColor("slateSecondary");
            td.justification = ParagraphJustification.CENTER_JUSTIFY;
            tp.setValue(td);
            S.centerAnchorToRect(tagLyr, tagT + 0.05);
            tagLyr.transform.position.setValue([cx, cy + (o.taglineOffsetY || 142)]);
            var tOp = tagLyr.transform.opacity;
            tOp.setValueAtTime(tagT, 0);
            tOp.setValueAtTime(tagT + 0.55, 90);
            tOp.setValueAtTime(tEnd - 0.45, 90);
            tOp.setValueAtTime(tEnd, 0);
            S.applyStudioEase(tOp, "studio");
        }

        S.log("[Dept21-LogoEnergy] Built Apple Minimal Logo Outro (" + dur.toFixed(2) + "s)");
        return { halo: halo, logo: logoLayer, tagline: tagLyr };
    };

})(AEStudio);
