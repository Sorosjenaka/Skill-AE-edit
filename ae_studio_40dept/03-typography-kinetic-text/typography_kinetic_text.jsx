// ============================================================================
// AE_STUDIO_10DEPT — 03 Typography & Kinetic Text (typography_kinetic_text.jsx)
// DNA: jayd3nfx (-R5cvp8NBsY, dQhMNN2Ku0Q, XLOwAihsftE) |
//      Bricks (MpaGgpw9Qys Styles 1-4) | SonduckFilm (qe8_xGizSF0, Br_BS5I4E9Y) |
//      STUDIO.X (8re2JUCv_dA, fzyCIXpdScU)
// Native AE Text Animators ONLY — ZERO crude layer-scale pops, ZERO emojis!
// ============================================================================

(function (S) {
    S.Typography = {};

    function _setupTextDoc(layer, o, defaultSize, defaultFont, defaultColor, defaultTrack) {
        var textProp = layer.property("ADBE Text Properties").property("ADBE Text Document");
        var td = textProp.value;
        td.resetCharStyle();
        td.font = o.font || defaultFont;
        td.fontSize = o.fontSize || defaultSize;
        td.fillColor = S.safeColor(o.color || defaultColor);
        td.applyFill = (o.hollow ? false : true);
        td.applyStroke = !!o.hollow;
        if (o.hollow) {
            td.strokeColor = S.safeColor(o.strokeColor || o.color || "offWhite");
            td.strokeWidth = o.strokeWidth || 2.5;
        }
        td.tracking = (o.tracking !== undefined) ? o.tracking : defaultTrack;
        td.justification = (o.justification !== undefined) ? o.justification : ParagraphJustification.CENTER_JUSTIFY;
        td.leading = o.leading || Math.round(td.fontSize * 1.06);
        textProp.setValue(td);
        return td;
    }

    // 1. Canonical Per-Word / Per-Char Kinetic Title (Position Y + Opacity + Blur + Optional Accent & Sweep)
    S.Typography.createKineticTitle = function (comp, opts) {
        var o = opts || {};
        var rawText = S.sanitizeStudioText(o.text || "PRECISION MOTION");
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var revealDur = (o.revealSec !== undefined) ? o.revealSec : 0.65;
        var exitDur = (o.exitSec !== undefined) ? o.exitSec : 0.32;

        var layer = comp.layers.addText(rawText);
        layer.name = o.name || ("TXT_" + rawText.substring(0, 18).replace(/\s+/g, "_"));
        layer.inPoint = tIn;
        layer.outPoint = tOut;
        layer.threeDLayer = (o.is3D !== undefined) ? !!o.is3D : true;
        layer.motionBlur = true;

        _setupTextDoc(layer, o, S.tokens.typography.scalePx.heroDisplay, S.tokens.typography.display.bold, "offWhite", S.tokens.typography.display.headlineTracking);

        var rect = S.centerAnchorToRect(layer, tIn + 0.1);
        var safe = S.getSafeBounds(comp);
        var scaleFit = (rect.width > safe.maxWidth) ? Math.floor((safe.maxWidth / rect.width) * 100) : 100;
        var targetX = (o.x !== undefined) ? o.x : safe.opticalCenterX;
        var targetY = (o.y !== undefined) ? o.y : safe.opticalCenterY;
        var targetZ = (o.z !== undefined) ? o.z : 0;

        if (layer.threeDLayer) {
            layer.transform.position.setValue([targetX, targetY, targetZ]);
            layer.transform.scale.setValue([scaleFit, scaleFit, 100]);
        } else {
            layer.transform.position.setValue([targetX, targetY]);
            layer.transform.scale.setValue([scaleFit, scaleFit]);
        }

        var animators = layer.property("ADBE Text Properties").property("ADBE Text Animators");
        var animIn = animators.addProperty("ADBE Text Animator");
        animIn.name = "Studio_KineticReveal";
        var apIn = animIn.property("ADBE Text Animator Properties");
        apIn.addProperty("ADBE Text Position 3D").setValue([0, o.riseY !== undefined ? o.riseY : 64, 0]);
        apIn.addProperty("ADBE Text Opacity").setValue(0);
        apIn.addProperty("ADBE Text Blur").setValue([o.blurPx !== undefined ? o.blurPx : 14, o.blurPx !== undefined ? o.blurPx : 14]);

        var selIn = animIn.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        var advIn = selIn.property("ADBE Text Range Advanced");
        advIn.property("ADBE Text Range Units").setValue(1);
        advIn.property("ADBE Text Range Type2").setValue(o.byChar ? 1 : 3);
        advIn.property("ADBE Text Range Shape").setValue(2); // Ramp Up
        advIn.property("ADBE Text Levels Max Ease").setValue(20);
        advIn.property("ADBE Text Levels Min Ease").setValue(100);

        var offIn = selIn.property("ADBE Text Percent Offset");
        offIn.setValueAtTime(tIn, -100);
        offIn.setValueAtTime(tIn + revealDur, 100);
        S.applyStudioEase(offIn, o.ease || "studio");

        if (o.animateOut !== false && (tOut - tIn) > (revealDur + exitDur + 0.35)) {
            var animOut = animators.addProperty("ADBE Text Animator");
            animOut.name = "Studio_KineticExit";
            var apOut = animOut.property("ADBE Text Animator Properties");
            apOut.addProperty("ADBE Text Position 3D").setValue([0, -42, 0]);
            apOut.addProperty("ADBE Text Opacity").setValue(0);
            apOut.addProperty("ADBE Text Blur").setValue([12, 12]);
            var selOut = animOut.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
            var advOut = selOut.property("ADBE Text Range Advanced");
            advOut.property("ADBE Text Range Units").setValue(1);
            advOut.property("ADBE Text Range Type2").setValue(o.byChar ? 1 : 3);
            advOut.property("ADBE Text Range Shape").setValue(3); // Ramp Down
            advOut.property("ADBE Text Levels Max Ease").setValue(85);
            advOut.property("ADBE Text Levels Min Ease").setValue(15);
            var offOut = selOut.property("ADBE Text Percent Offset");
            offOut.setValueAtTime(tOut - exitDur, -100);
            offOut.setValueAtTime(tOut, 100);
            S.applyStudioEase(offOut, "whip");
        }

        if (o.highlightWord) {
            var hw = S.sanitizeStudioText(o.highlightWord);
            var idx = rawText.toUpperCase().indexOf(hw.toUpperCase());
            if (idx >= 0) {
                var animHi = animators.addProperty("ADBE Text Animator");
                animHi.name = "Studio_KeywordAccent";
                animHi.property("ADBE Text Animator Properties").addProperty("ADBE Text Fill Color").setValue(S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent));
                var selHi = animHi.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
                var advHi = selHi.property("ADBE Text Range Advanced");
                advHi.property("ADBE Text Range Units").setValue(2);
                advHi.property("ADBE Text Range Type2").setValue(1);
                selHi.property("ADBE Text Index Start").setValue(idx);
                selHi.property("ADBE Text Index End").setValue(idx + hw.length);
            }
        }

        if (o.lightSweep) {
            var sw = S.addEffect(layer, "CC Light Sweep", "Title_LightSweep");
            S.setProp(sw, "CC Light Sweep-0002", -28, "dir");
            S.setProp(sw, "CC Light Sweep-0003", 3, "shapeSmooth");
            S.setProp(sw, "CC Light Sweep-0004", 90, "width");
            S.setProp(sw, "CC Light Sweep-0005", 32, "sweepInt");
            S.setProp(sw, "CC Light Sweep-0006", 18, "edgeInt");
            S.setProp(sw, "CC Light Sweep-0007", 2.0, "edgeThick");
            S.setProp(sw, "CC Light Sweep-0008", S.safeColorRGBA(o.accentColor || "offWhite"), "color");
            var swCenter = sw.property("CC Light Sweep-0001");
            var tSw = tIn + revealDur * 0.55;
            swCenter.setValueAtTime(tSw, [rect.left - 180, rect.centerY]);
            swCenter.setValueAtTime(tSw + 0.75, [rect.left + rect.width + 180, rect.centerY]);
            S.applyStudioEase(swCenter, "studio");
        }

        S.log("[Dept03] Created Kinetic Title '" + rawText + "' (scale=" + scaleFit + "%, Y=" + Math.round(targetY) + ")");
        return { layer: layer, rect: rect, scaleFit: scaleFit };
    };

    // 2. Bricks Style 4 BONUS (MpaGgpw9Qys): Dual-Animator Decoupled Opacity (0.67s) + Optical Settle (1.00s)
    // Words become 100% legible BEFORE finishing Scale 60% / Rot +15deg / Blur [15,15] glide!
    S.Typography.createDualAnimatorBlurReveal = function (comp, opts) {
        var o = opts || {};
        var rawText = S.sanitizeStudioText(o.text || "NEXT GEN MOTION");
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var opDur = o.opacitySec || 0.67; // 40f @ 60fps
        var geoDur = o.settleSec || 1.00; // 60f @ 60fps

        var layer = comp.layers.addText(rawText);
        layer.name = o.name || ("TXT_BRICKS_S4_" + rawText.substring(0, 12).replace(/\s+/g, "_"));
        layer.inPoint = tIn;
        layer.outPoint = tOut;
        layer.threeDLayer = (o.is3D !== undefined) ? !!o.is3D : true;
        layer.motionBlur = true;

        _setupTextDoc(layer, o, S.tokens.typography.scalePx.heroDisplay, S.tokens.typography.display.bold, "offWhite", -36);
        var rect = S.centerAnchorToRect(layer, tIn + 0.05);
        var safe = S.getSafeBounds(comp);
        var sc = (rect.width > safe.maxWidth) ? Math.floor((safe.maxWidth / rect.width) * 100) : 100;
        var x = (o.x !== undefined) ? o.x : safe.opticalCenterX;
        var y = (o.y !== undefined) ? o.y : safe.opticalCenterY;
        var z = (o.z !== undefined) ? o.z : 0;
        layer.transform.position.setValue(layer.threeDLayer ? [x, y, z] : [x, y]);
        layer.transform.scale.setValue(layer.threeDLayer ? [sc, sc, 100] : [sc, sc]);

        var animators = layer.property("ADBE Text Properties").property("ADBE Text Animators");

        // Animator 1: Fast Opacity Burst (verified tooltip: 18.44% out / 92% in!)
        var a1 = animators.addProperty("ADBE Text Animator");
        a1.name = "Bricks_FastOpacity";
        a1.property("ADBE Text Animator Properties").addProperty("ADBE Text Opacity").setValue(0);
        var s1 = a1.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        var adv1 = s1.property("ADBE Text Range Advanced");
        adv1.property("ADBE Text Range Type2").setValue(2); // Chars Excl Spaces
        adv1.property("ADBE Text Range Shape").setValue(2); // Ramp Up
        var st1 = s1.property("ADBE Text Percent Start");
        var of1 = s1.property("ADBE Text Percent Offset");
        st1.setValueAtTime(tIn, 0); st1.setValueAtTime(tIn + opDur, 100);
        of1.setValueAtTime(tIn, -100); of1.setValueAtTime(tIn + opDur, 0);
        S.applyStudioEase(st1, "bricksOpacityBurst");
        S.applyStudioEase(of1, "bricksOpacityBurst");

        // Animator 2: Extended Optical/Geometric Glide (Scale 60% + Rot +15 + Blur 15px)
        var a2 = animators.addProperty("ADBE Text Animator");
        a2.name = "Bricks_OpticalSettle";
        var ap2 = a2.property("ADBE Text Animator Properties");
        ap2.addProperty("ADBE Text Scale 3D").setValue([60, 60, 100]);
        ap2.addProperty("ADBE Text Rotation").setValue(o.rotDeg !== undefined ? o.rotDeg : 15);
        ap2.addProperty("ADBE Text Blur").setValue([15, 15]);
        var s2 = a2.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        var adv2 = s2.property("ADBE Text Range Advanced");
        adv2.property("ADBE Text Range Type2").setValue(2);
        adv2.property("ADBE Text Range Shape").setValue(2);
        var st2 = s2.property("ADBE Text Percent Start");
        var of2 = s2.property("ADBE Text Percent Offset");
        st2.setValueAtTime(tIn, 0); st2.setValueAtTime(tIn + geoDur, 100);
        of2.setValueAtTime(tIn, -100); of2.setValueAtTime(tIn + geoDur, 100);
        S.applyStudioEase(st2, "studio");
        S.applyStudioEase(of2, "studio");

        S.log("[Dept03] Created Bricks Style 4 Dual-Animator Reveal '" + rawText + "'.");
        return { layer: layer, rect: rect };
    };

    // 3. Bricks Style 3 (MpaGgpw9Qys): Tracking Swirl Unpack (Tracking -45 + Scale 40% + Rot +30 + Op 0%)
    S.Typography.createTrackingSwirlUnpack = function (comp, opts) {
        var o = opts || {};
        var rawText = S.sanitizeStudioText(o.text || "UNPACK SIGNAL");
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var dur = o.revealSec || 0.67;

        var layer = comp.layers.addText(rawText);
        layer.name = o.name || ("TXT_SWIRL_" + rawText.substring(0, 12).replace(/\s+/g, "_"));
        layer.inPoint = tIn;
        layer.outPoint = tOut;
        layer.threeDLayer = (o.is3D !== undefined) ? !!o.is3D : true;
        layer.motionBlur = true;

        _setupTextDoc(layer, o, S.tokens.typography.scalePx.sectionHeadline, S.tokens.typography.display.bold, "offWhite", -30);
        var rect = S.centerAnchorToRect(layer, tIn + 0.05);
        var safe = S.getSafeBounds(comp);
        layer.transform.position.setValue(layer.threeDLayer ? [o.x !== undefined ? o.x : safe.opticalCenterX, o.y !== undefined ? o.y : safe.opticalCenterY, o.z || 0] : [o.x !== undefined ? o.x : safe.opticalCenterX, o.y !== undefined ? o.y : safe.opticalCenterY]);

        var anim = layer.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        anim.name = "Bricks_TrackingSwirl";
        var ap = anim.property("ADBE Text Animator Properties");
        ap.addProperty("ADBE Text Tracking Amount").setValue(-45);
        ap.addProperty("ADBE Text Scale 3D").setValue([40, 40, 100]);
        ap.addProperty("ADBE Text Rotation").setValue(30);
        ap.addProperty("ADBE Text Opacity").setValue(0);
        var sel = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        sel.property("ADBE Text Range Advanced").property("ADBE Text Range Type2").setValue(2); // Chars Excl Spaces
        var st = sel.property("ADBE Text Percent Start");
        st.setValueAtTime(tIn, 0);
        st.setValueAtTime(tIn + dur, 100);
        S.applyStudioEase(st, "bricksCharPop");

        return { layer: layer, rect: rect };
    };

    // 4. Bricks Style 2 (MpaGgpw9Qys / PdHYC0gqIPA): Per-Char Pop-Rise (verified 33.33% / 74.19% curve!)
    S.Typography.createCharPopRise = function (comp, opts) {
        var o = opts || {};
        var rawText = S.sanitizeStudioText(o.text || "BUILT FOR SPEED");
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var dur = o.revealSec || 1.00; // 60f @ 60fps
        var riseY = (o.compactUI ? 40 : (o.riseY !== undefined ? o.riseY : 140));

        var layer = comp.layers.addText(rawText);
        layer.name = o.name || ("TXT_POPRISE_" + rawText.substring(0, 12).replace(/\s+/g, "_"));
        layer.inPoint = tIn;
        layer.outPoint = tOut;
        layer.threeDLayer = (o.is3D !== undefined) ? !!o.is3D : true;
        layer.motionBlur = true;

        _setupTextDoc(layer, o, o.compactUI ? 36 : S.tokens.typography.scalePx.sectionHeadline, S.tokens.typography.display.semiBold, "offWhite", -28);
        var rect = S.centerAnchorToRect(layer, tIn + 0.05);
        var safe = S.getSafeBounds(comp);
        layer.transform.position.setValue(layer.threeDLayer ? [o.x !== undefined ? o.x : safe.opticalCenterX, o.y !== undefined ? o.y : safe.opticalCenterY, o.z || 0] : [o.x !== undefined ? o.x : safe.opticalCenterX, o.y !== undefined ? o.y : safe.opticalCenterY]);

        var anim = layer.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        anim.name = "Bricks_CharPopRise";
        var ap = anim.property("ADBE Text Animator Properties");
        ap.addProperty("ADBE Text Position 3D").setValue([0, riseY, 0]);
        ap.addProperty("ADBE Text Scale 3D").setValue([20, 20, 100]);
        ap.addProperty("ADBE Text Opacity").setValue(0);
        var sel = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        var adv = sel.property("ADBE Text Range Advanced");
        adv.property("ADBE Text Range Type2").setValue(2);
        adv.property("ADBE Text Levels Max Ease").setValue(0);
        adv.property("ADBE Text Levels Min Ease").setValue(100);
        var st = sel.property("ADBE Text Percent Start");
        st.setValueAtTime(tIn, 0);
        st.setValueAtTime(tIn + dur, 100);
        S.applyStudioEase(st, "bricksCharPop"); // 33.33% out / 74.19% in!

        return { layer: layer, rect: rect };
    };

    // 5. jayd3nfx (XLOwAihsftE): 3-Part Mixed Editorial Lockup (Filled + -90deg Vertical + Hollow Stroke + Pruned Flicker)
    S.Typography.createMixedEditorialLockup = function (comp, opts) {
        var o = opts || {};
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.47;
        var cz = (o.z !== undefined) ? o.z : 0;
        var sz = o.fontSize || 112;
        var fps = comp.frameRate;

        var groupNull = comp.layers.addNull(comp.duration);
        groupNull.name = o.name || "TXT_EDITORIAL_LOCKUP_NULL";
        groupNull.inPoint = tIn;
        groupNull.outPoint = tOut;
        groupNull.threeDLayer = true;
        groupNull.transform.anchorPoint.setValue([0, 0, 0]);
        groupNull.transform.position.setValue([cx, cy, cz]);

        var l1 = comp.layers.addText(S.sanitizeStudioText(o.topWord || "TIME"));
        l1.inPoint = tIn; l1.outPoint = tOut; l1.threeDLayer = true; l1.motionBlur = true;
        _setupTextDoc(l1, { fontSize: sz, color: o.color || "offWhite", tracking: -42 }, sz, S.tokens.typography.display.black, "offWhite", -42);
        var r1 = S.centerAnchorToRect(l1, tIn + 0.05);
        l1.parent = groupNull;
        l1.transform.position.setValue([0, -sz * 0.58, 0]);

        var l2 = comp.layers.addText(S.sanitizeStudioText(o.connectorWord || "TO"));
        l2.inPoint = tIn; l2.outPoint = tOut; l2.threeDLayer = true; l2.motionBlur = true;
        _setupTextDoc(l2, { fontSize: Math.round(sz * 0.36), color: o.accentColor || S.tokens.palette.defaultSceneAccent, tracking: 60 }, 40, S.tokens.typography.ui.bold, "iceCyan", 60);
        S.centerAnchorToRect(l2, tIn + 0.05);
        l2.parent = groupNull;
        l2.transform.zRotation.setValue(-90);
        l2.transform.position.setValue([-(r1.width * 0.5 + sz * 0.28), 0, 0]);

        var l3 = comp.layers.addText(S.sanitizeStudioText(o.bottomWord || "SCALE"));
        l3.inPoint = tIn; l3.outPoint = tOut; l3.threeDLayer = true; l3.motionBlur = true;
        _setupTextDoc(l3, { fontSize: sz, hollow: true, strokeColor: o.color || "offWhite", strokeWidth: 3.0, tracking: -42 }, sz, S.tokens.typography.display.black, "offWhite", -42);
        S.centerAnchorToRect(l3, tIn + 0.05);
        l3.parent = groupNull;
        l3.transform.position.setValue([0, sz * 0.52, 0]);

        // Pruned 3-pulse Opacity Flicker (jayd3nfx: locks clean out of camera motion blur!)
        var f = 1.0 / fps;
        var flick = [0, 100, 0, 100, 25, 100];
        var op = l1.transform.opacity;
        for (var k = 0; k < flick.length; k++) {
            op.setValueAtTime(tIn + k * 4 * f, flick[k]);
            op.setInterpolationTypeAtKey(k + 1, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
        }
        S.log("[Dept03] Created jayd3nfx Mixed Editorial Lockup ('" + (o.topWord || "TIME") + " / " + (o.bottomWord || "SCALE") + "').");
        return { root: groupNull, top: l1, connector: l2, bottom: l3 };
    };

    // 6. jayd3nfx (-R5cvp8NBsY): 3D Per-Character Circular Orbiting Text Ring + CC Wide Time Ghost Trail
    S.Typography.create3DCircularOrbitRing = function (comp, opts) {
        var o = opts || {};
        var phrase = S.sanitizeStudioText(o.text || "AE STUDIO PRECISION   ") + " ";
        var repeatTxt = phrase + phrase + phrase;
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var diam = o.diameter || 520;
        var r = diam / 2.0;
        var k = 0.5522847;

        var pre = app.project.items.addComp(o.name || "PRE_3D_ORBIT_RING", comp.width, comp.height, 1.0, comp.duration, comp.frameRate);
        pre.motionBlur = true;
        var txt = pre.layers.addText(repeatTxt);
        txt.threeDLayer = true;
        txt.threeDPerChar = true;
        txt.motionBlur = true;
        _setupTextDoc(txt, { fontSize: o.fontSize || 46, color: "offWhite", tracking: 40 }, 46, S.tokens.typography.display.bold, "offWhite", 40);

        var m = txt.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var ell = new Shape();
        var cx = comp.width / 2.0, cy = comp.height / 2.0;
        ell.vertices = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]];
        ell.inTangents = [[-r * k, 0], [0, -r * k], [r * k, 0], [0, r * k]];
        ell.outTangents = [[r * k, 0], [0, r * k], [-r * k, 0], [0, -r * k]];
        ell.closed = true;
        m.property("ADBE Mask Shape").setValue(ell);

        var pOpts = txt.property("ADBE Text Properties").property("ADBE Text Path Options");
        S.safeSet(pOpts, "ADBE Text Path", 1, "mask1");
        S.safeSet(pOpts, "ADBE Text Perpendicular To Path", 1, "perpOn");

        // Stand characters vertically on circular orbit (+90 X)
        var an = txt.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        an.property("ADBE Text Animator Properties").addProperty("ADBE Text Rotation X").setValue(90);

        txt.transform.anchorPoint.setValue([cx, cy, 0]);
        txt.transform.position.setValue([cx, cy, 0]);
        txt.transform.xRotation.setValue(-98); // Clean 8-degree perspective tilt!
        txt.transform.zRotation.expression = "time * " + (o.spinDegPerSec || 55) + ";";

        // Ghost trail copy underneath with CC Wide Time + Tint + Native Studio Glow
        var ghost = comp.layers.add(pre);
        ghost.name = (o.name || "ORBIT_RING") + "_TRAIL";
        ghost.inPoint = tIn; ghost.outPoint = tOut;
        ghost.threeDLayer = true;
        ghost.blendingMode = BlendingMode.SCREEN;
        var wt = S.addEffect(ghost, "CC Wide Time", "Orbit_WideTime");
        S.setProp(wt, "CC Wide Time-0001", 0, "fwd0");
        S.setProp(wt, "CC Wide Time-0002", 6, "bwd6");
        S.setProp(wt, "CC Wide Time-0003", 1, "nativeMB");
        var ti = S.addEffect(ghost, "ADBE Tint", "Orbit_Tint");
        S.setProp(ti, "ADBE Tint-0002", S.safeColorRGBA(o.accentColor || "iceCyan"), "mapWhite");
        S.applyStudioGlow(ghost);

        var hero = comp.layers.add(pre);
        hero.name = (o.name || "ORBIT_RING") + "_HERO";
        hero.inPoint = tIn; hero.outPoint = tOut;
        hero.threeDLayer = true;
        S.log("[Dept03] Built jayd3nfx 3D Circular Orbit Ring + CC Wide Time Trail.");
        return { precomp: pre, hero: hero, trail: ghost };
    };

    // 7. STUDIO.X (8re2JUCv_dA): Prismatic Hollow Outline Reveal (100% Pure ES3 — CC Radial Blur + Levels2 Alpha!)
    S.Typography.createPrismaticOutlineReveal = function (comp, opts) {
        var o = opts || {};
        var rawText = S.sanitizeStudioText(o.text || "STUDIO SIGNAL");
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var sweepDur = o.sweepSec || 1.35;
        var W = comp.width, H = comp.height;

        // Precomp 1: Clean bold typography
        var txtPre = app.project.items.addComp("PRE_PRISM_TXT_" + comp.numLayers, W, H, 1.0, comp.duration, comp.frameRate);
        var tl = txtPre.layers.addText(rawText);
        _setupTextDoc(tl, { fontSize: o.fontSize || 136, color: "offWhite", tracking: -35 }, 136, S.tokens.typography.display.black, "offWhite", -35);
        S.centerAnchorToRect(tl, 0.1);
        tl.transform.position.setValue([W * 0.5, H * 0.48]);

        // Precomp 2: Sculpted Beveled Outline (CC Radial Blur -21 + Pure-ES3 Levels2 Alpha Step + Alpha Inverted Matte)
        var outPre = app.project.items.addComp("PRE_PRISM_OUTLINE_" + comp.numLayers, W, H, 1.0, comp.duration, comp.frameRate);
        var matteSrc = outPre.layers.add(txtPre);
        matteSrc.enabled = false;
        var blurred = outPre.layers.add(txtPre);
        var rb = S.addEffect(blurred, "CC Radial Blur", "Prism_FadingZoom");
        S.setProp(rb, "CC Radial Blur-0001", 2, "fadingZoom");
        S.setProp(rb, "CC Radial Blur-0002", -21.0, "amountNeg21");
        S.setProp(rb, "CC Radial Blur-0003", [W * 0.655, H * 0.598], "offsetCenter");
        S.setProp(rb, "CC Radial Blur-0004", 50.0, "quality");
        var lv = S.addEffect(blurred, "ADBE Levels2", "Prism_AlphaStep");
        S.setProp(lv, "ADBE Levels2-0001", 5, "alphaChannel");
        S.setProp(lv, "ADBE Levels2-0004", 0.02, "alphaBlack");
        S.setProp(lv, "ADBE Levels2-0005", 0.14, "alphaWhite");
        try { blurred.setTrackMatte(matteSrc, TrackMatteType.ALPHA_INVERTED); } catch (e) { blurred.trackMatteType = TrackMatteType.ALPHA_INVERTED; }

        // Helper to animate sweeping feathered slit mask left -> right
        function addSweepMask(layer, startT, endT, slitW, feather) {
            var m = layer.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            m.property("ADBE Mask Feather").setValue([feather, feather]);
            var mp = m.property("ADBE Mask Shape");
            function rectSh(x0, x1) {
                var s = new Shape();
                s.vertices = [[x0, 0], [x1, 0], [x1, H], [x0, H]];
                s.closed = true;
                return s;
            }
            mp.setValueAtTime(startT, rectSh(-slitW, 0));
            mp.setValueAtTime(endT, rectSh(W, W + slitW));
            S.applyStudioEase(mp, 86, 42);
        }

        // Solid trailing text revealed 4f behind the glowing outline slit
        var solidLyr = comp.layers.add(txtPre);
        solidLyr.name = "PRISM_SOLID_TXT";
        solidLyr.inPoint = tIn; solidLyr.outPoint = tOut;
        var sm = solidLyr.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        sm.property("ADBE Mask Feather").setValue([45, 45]);
        var smp = sm.property("ADBE Mask Shape");
        var s0 = new Shape(); s0.vertices = [[0, 0], [0, 0], [0, H], [0, H]]; s0.closed = true;
        var s1 = new Shape(); s1.vertices = [[0, 0], [W, 0], [W, H], [0, H]]; s1.closed = true;
        var leadDelay = 4.0 / comp.frameRate;
        smp.setValueAtTime(tIn + leadDelay, s0);
        smp.setValueAtTime(tIn + leadDelay + sweepDur, s1);
        S.applyStudioEase(smp, 86, 42);

        // Dual stacked ADD glowing chromatic outline passes
        var passes = [];
        for (var pIdx = 0; pIdx < 2; pIdx++) {
            var ol = comp.layers.add(outPre);
            ol.name = "PRISM_OUTLINE_PASS_" + (pIdx + 1);
            ol.inPoint = tIn; ol.outPoint = tOut;
            ol.blendingMode = BlendingMode.ADD;
            addSweepMask(ol, tIn, tIn + sweepDur, 280, 73);
            var g4 = S.addEffect(ol, "ADBE 4ColorGradient", "Prism_4Color");
            S.setProp(g4, "ADBE 4ColorGradient-0001", [W * 0.22, H * 0.26], "p1");
            S.setProp(g4, "ADBE 4ColorGradient-0002", S.safeColorRGBA("iceCyan"), "c1");
            S.setProp(g4, "ADBE 4ColorGradient-0003", [W * 0.73, H * 0.26], "p2");
            S.setProp(g4, "ADBE 4ColorGradient-0004", S.safeColorRGBA("amber"), "c2");
            S.setProp(g4, "ADBE 4ColorGradient-0005", [W * 0.25, H * 0.79], "p3");
            S.setProp(g4, "ADBE 4ColorGradient-0006", S.safeColorRGBA("cobalt"), "c3");
            S.setProp(g4, "ADBE 4ColorGradient-0007", [W * 0.76, H * 0.78], "p4");
            S.setProp(g4, "ADBE 4ColorGradient-0008", S.safeColorRGBA("violet"), "c4");
            var gl = S.addEffect(ol, "ADBE Glo2", "Prism_Glow");
            S.setProp(gl, "ADBE Glo2-0002", S.pctTo255(60), "thresh");
            S.setProp(gl, "ADBE Glo2-0003", pIdx === 0 ? 33 : 95, "radius");
            S.setProp(gl, "ADBE Glo2-0004", pIdx === 0 ? 1.0 : 0.45, "intensity");
            S.setProp(gl, "ADBE Glo2-0006", 2, "screen");
            passes.push(ol);
        }
        S.log("[Dept03] Created STUDIO.X Prismatic Hollow Outline Reveal '" + rawText + "'.");
        return { solid: solidLyr, outlinePasses: passes, textPrecomp: txtPre, outlinePrecomp: outPre };
    };

    // 8. SonduckFilm (Br_BS5I4E9Y): 3D Scene-Integrated Occluded Title (Z=427 + Orient Towards Camera + Vertical Ramp)
    S.Typography.apply3DSceneIntegratedTitle = function (textLayer, opts) {
        var o = opts || {};
        textLayer.threeDLayer = true;
        var pos = textLayer.transform.position.value;
        textLayer.transform.position.setValue([pos[0], pos[1], o.z !== undefined ? o.z : 427]);
        textLayer.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;

        var ramp = S.addEffect(textLayer, "ADBE Ramp", "DocTitle_VerticalBlend");
        S.setProp(ramp, "ADBE Ramp-0001", [960, 180], "topPt");
        S.setProp(ramp, "ADBE Ramp-0002", S.safeColorRGBA(o.topColor || "offWhite"), "topCol");
        S.setProp(ramp, "ADBE Ramp-0003", [960, 620], "botPt");
        S.setProp(ramp, "ADBE Ramp-0004", S.safeColorRGBA(o.bottomTint || "obsidianSurface"), "botCol");
        S.setProp(ramp, "ADBE Ramp-0005", 1, "linear");
        S.log("[Dept03] Applied SonduckFilm 3D Scene-Integrated Title settings (Z=" + (o.z !== undefined ? o.z : 427) + ").");
        return textLayer;
    };

    // 9. Clean Eyebrow / Subtitle paired with tight hierarchy (UI font family #2)
    S.Typography.createEyebrowLabel = function (comp, opts) {
        var o = opts || {};
        var txt = S.sanitizeStudioText(o.text || "STUDIO TELEMETRY").toUpperCase();
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        var layer = comp.layers.addText(txt);
        layer.name = o.name || ("EYEBROW_" + txt.substring(0, 14).replace(/\s+/g, "_"));
        layer.inPoint = tIn;
        layer.outPoint = tOut;
        layer.threeDLayer = (o.is3D !== undefined) ? !!o.is3D : true;
        layer.motionBlur = true;

        _setupTextDoc(layer, o, S.tokens.typography.scalePx.eyebrow, S.tokens.typography.ui.semiBold, S.tokens.palette.defaultSceneAccent, (o.tracking !== undefined) ? o.tracking : 160);

        var rect = S.centerAnchorToRect(layer, tIn + 0.05);
        var x = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var y = (o.y !== undefined) ? o.y : comp.height * 0.38;
        var z = (o.z !== undefined) ? o.z : 0;
        layer.transform.position.setValue(layer.threeDLayer ? [x, y, z] : [x, y]);

        var anim = layer.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        anim.name = "Studio_EyebrowIn";
        var ap = anim.property("ADBE Text Animator Properties");
        ap.addProperty("ADBE Text Opacity").setValue(0);
        ap.addProperty("ADBE Text Position 3D").setValue([0, 22, 0]);
        ap.addProperty("ADBE Text Blur").setValue([6, 6]);
        var sel = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        var adv = sel.property("ADBE Text Range Advanced");
        adv.property("ADBE Text Range Shape").setValue(2);
        adv.property("ADBE Text Levels Min Ease").setValue(100);
        var off = sel.property("ADBE Text Percent Offset");
        off.setValueAtTime(tIn, -100);
        off.setValueAtTime(tIn + 0.45, 100);
        S.applyStudioEase(off, "studio");

        if (o.animateOut !== false && (tOut - tIn) > 0.9) {
            var op = layer.transform.opacity;
            op.setValueAtTime(tOut - 0.25, 100);
            op.setValueAtTime(tOut, 0);
            S.applyStudioEase(op, "studio");
        }
        return { layer: layer, rect: rect };
    };

    // ========================================================================
    // SMART-MERGE UPGRADE (Amin Ameri `_v4DlWdhPFg` Master Text Animator + `RRHtzgGwe9Q` Text on Path)
    // ========================================================================

    // 10. Square Mask Intro/Outro (uses Start for intro & End for outro so letters never reverse!)
    S.Typography.createSquareMaskTextReveal = function (comp, opts) {
        var o = opts || {};
        var rawText = S.sanitizeStudioText(o.text || "PRECISION MOTION");
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var revDur = o.revealSec || 0.65;
        var exitDur = o.exitSec || 0.45;

        var layer = comp.layers.addText(rawText);
        layer.name = o.name || ("TXT_SQMASK_" + rawText.substring(0, 12).replace(/\s+/g, "_"));
        layer.inPoint = tIn;
        layer.outPoint = tOut;
        layer.threeDLayer = !!o.is3D;
        _setupTextDoc(layer, o, S.tokens.typography.scalePx.sectionHeadline, S.tokens.typography.display.bold, "offWhite", -30);

        var rect = S.centerAnchorToRect(layer, tIn + 0.05);
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;
        layer.transform.position.setValue(layer.threeDLayer ? [cx, cy, o.z || 0] : [cx, cy]);

        // Rectangular wipe mask holding letter slide reveal
        var m = layer.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var pad = o.maskPad || 24;
        var mSh = new Shape();
        mSh.vertices = [
            [rect.left - pad, rect.top - pad],
            [rect.left + rect.width + pad, rect.top - pad],
            [rect.left + rect.width + pad, rect.top + rect.height + pad],
            [rect.left - pad, rect.top + rect.height + pad]
        ];
        mSh.closed = true;
        m.property("ADBE Mask Shape").setValue(mSh);

        var anim = layer.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        anim.name = "Amin_SquareIntroOutro";
        var ap = anim.property("ADBE Text Animator Properties");
        ap.addProperty("ADBE Text Position 3D").setValue([0, rect.height + 36, 0]);
        ap.addProperty("ADBE Text Tracking Amount").setValue(o.introTracking !== undefined ? o.introTracking : -70);

        var sel = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        var adv = sel.property("ADBE Text Range Advanced");
        adv.property("ADBE Text Range Shape").setValue(1); // Square
        var pStart = sel.property("ADBE Text Percent Start");
        var pEnd = sel.property("ADBE Text Percent End");
        pStart.setValueAtTime(tIn, 0);
        pStart.setValueAtTime(tIn + revDur, 100);
        S.applyStudioEase(pStart, "studio");

        if (o.animateOut !== false && (tOut - tIn) > (revDur + exitDur + 0.35)) {
            pEnd.setValueAtTime(tOut - exitDur, 100);
            pEnd.setValueAtTime(tOut, 0);
            S.applyStudioEase(pEnd, "whip");
        }
        return { layer: layer, rect: rect };
    };

    // 11. Ramp Up / Down Reveal (Ease High 20-30, Ease Low 80; Based On = Line uses Offset -50..50!)
    S.Typography.createLineRampTextReveal = function (comp, opts) {
        var o = opts || {};
        var rawText = S.sanitizeStudioText(o.text || "LINE ONE\rLINE TWO");
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var dur = o.revealSec || 0.85;
        var basedOnLine = (o.basedOnLine !== false);

        var layer = comp.layers.addText(rawText);
        layer.name = o.name || "TXT_RAMP_LINE";
        layer.inPoint = tIn;
        layer.outPoint = tOut;
        layer.threeDLayer = !!o.is3D;
        _setupTextDoc(layer, o, S.tokens.typography.scalePx.sectionHeadline, S.tokens.typography.display.bold, "offWhite", -28);
        var rect = S.centerAnchorToRect(layer, tIn + 0.05);
        layer.transform.position.setValue(layer.threeDLayer ? [o.x || comp.width * 0.5, o.y || comp.height * 0.5, o.z || 0] : [o.x || comp.width * 0.5, o.y || comp.height * 0.5]);

        var anim = layer.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        anim.name = "Amin_RampReveal";
        var ap = anim.property("ADBE Text Animator Properties");
        ap.addProperty("ADBE Text Position 3D").setValue([0, o.riseY || 56, 0]);
        ap.addProperty("ADBE Text Opacity").setValue(0);

        var sel = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        var adv = sel.property("ADBE Text Range Advanced");
        adv.property("ADBE Text Range Shape").setValue(o.rampDown ? 3 : 2); // Ramp Up = 2, Ramp Down = 3
        adv.property("ADBE Text Range Type2").setValue(basedOnLine ? 4 : 1); // Line = 4, Chars = 1
        adv.property("ADBE Text Levels Max Ease").setValue(o.easeHigh !== undefined ? o.easeHigh : 25);
        adv.property("ADBE Text Levels Min Ease").setValue(o.easeLow !== undefined ? o.easeLow : 80);

        var off = sel.property("ADBE Text Percent Offset");
        // Verified Amin Ameri rule: Based On Line uses -50..50 instead of -100..100!
        var minOff = basedOnLine ? -50 : -100;
        var maxOff = basedOnLine ? 50 : 100;
        off.setValueAtTime(tIn, minOff);
        off.setValueAtTime(tIn + dur, maxOff);
        S.applyStudioEase(off, "studio");
        return { layer: layer, rect: rect };
    };

    // 12. Wiggly Hanging Dancing Letters (Grouping Alignment Y lifted + Rotation 5° + Posterize Time 12)
    S.Typography.createWigglyHangingLetters = function (comp, opts) {
        var o = opts || {};
        var rawText = S.sanitizeStudioText(o.text || "DANCING TYPE");
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        var layer = comp.layers.addText(rawText);
        layer.name = o.name || "TXT_WIGGLY_HANG";
        layer.inPoint = tIn;
        layer.outPoint = tOut;
        _setupTextDoc(layer, o, o.fontSize || 112, S.tokens.typography.display.black, o.color || "offWhite", -24);
        var rect = S.centerAnchorToRect(layer, tIn + 0.05);
        layer.transform.position.setValue([o.x || comp.width * 0.5, o.y || comp.height * 0.5]);

        var tProps = layer.property("ADBE Text Properties");
        var moreOpts = tProps.property("ADBE Text More Options");
        if (moreOpts) {
            S.safeSet(moreOpts, "ADBE Text Anchor Point Option", 1, "groupByChar");
            S.safeSet(moreOpts, "ADBE Text Anchor Point Align", [0, o.hangingPivotY !== undefined ? o.hangingPivotY : -100], "liftPivotY");
        }

        var anim = tProps.property("ADBE Text Animators").addProperty("ADBE Text Animator");
        anim.name = "Amin_WigglyHang";
        anim.property("ADBE Text Animator Properties").addProperty("ADBE Text Rotation").setValue(o.swingDeg !== undefined ? o.swingDeg : 5);
        var wSel = anim.property("ADBE Text Selectors").addProperty("ADBE Text Wiggly Selector");
        S.safeSet(wSel, "ADBE Text Correlation", o.correlation !== undefined ? o.correlation : 25, "corr25");
        S.safeSet(wSel, "ADBE Text Wiggles/Second", o.wigglesPerSec !== undefined ? o.wigglesPerSec : 2.5, "wiggleSec");

        if (o.posterizeFps) {
            var pt = S.addEffect(layer, "ADBE Posterize Time", "Hang_Posterize");
            S.safeSet(pt, "ADBE Posterize Time-0001", o.posterizeFps, "fps");
        }
        return { layer: layer, rect: rect };
    };

    // 13. Expression Selector Elastic Reveal + Optional Wave Fill Hue Loop (stacked ABOVE Range Selector!)
    S.Typography.createExpressionSelectorWave = function (comp, opts) {
        var o = opts || {};
        var rawText = S.sanitizeStudioText(o.text || "ANIMATION");
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        var layer = comp.layers.addText(rawText);
        layer.name = o.name || "TXT_EXPR_WAVE";
        layer.inPoint = tIn;
        layer.outPoint = tOut;
        _setupTextDoc(layer, o, o.fontSize || 118, S.tokens.typography.display.black, o.color || "offWhite", -28);
        var rect = S.centerAnchorToRect(layer, tIn + 0.05);
        layer.transform.position.setValue([o.x || comp.width * 0.5, o.y || comp.height * 0.5]);

        var anims = layer.property("ADBE Text Properties").property("ADBE Text Animators");
        var anim = anims.addProperty("ADBE Text Animator");
        anim.name = "Amin_ExprWave";
        var ap = anim.property("ADBE Text Animator Properties");
        ap.addProperty("ADBE Text Position 3D").setValue([0, o.waveAmpY !== undefined ? o.waveAmpY : 68, 0]);
        if (o.enableHueWave) {
            ap.addProperty("ADBE Text Fill Hue").setValue(360);
        }

        // Stack Expression Selector BEFORE/ABOVE Range Selector as proven in `_v4DlWdhPFg`!
        var exSel = anim.property("ADBE Text Selectors").addProperty("ADBE Text Expressible Selector");
        var amt = exSel.property("ADBE Text Expressible Amount");
        if (o.waveMode === "elastic") {
            var delay = (o.delay !== undefined) ? o.delay : 0.08;
            var freq = (o.freq !== undefined) ? o.freq : 3.0;
            var amp = (o.amp !== undefined) ? o.amp : 100;
            var decay = (o.decay !== undefined) ? o.decay : 6.0;
            amt.expression =
                "var delay = " + delay + "; var freq = " + freq + "; var amp = " + amp + "; var decay = " + decay + ";\r" +
                "var t = time - (inPoint + delay * textIndex);\r" +
                "if (t < 0) { 100; } else { Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t) * amp; }";
        } else {
            var wFreq = (o.freq !== undefined) ? o.freq : -1;
            var wAmp = (o.amp !== undefined) ? o.amp : 100;
            amt.expression =
                "var amp = " + wAmp + "; var freq = " + wFreq + ";\r" +
                "Math.sin((time * freq + textIndex * 0.14) * Math.PI * 2) * amp;";
        }
        return { layer: layer, rect: rect };
    };

    // 14. Crisp Text on Path (`Mask 1`, `First Margin` animated, Opacity `Smoothness = 0%`!)
    S.Typography.createCrispTextOnPath = function (comp, bezierShape, opts) {
        var o = opts || {};
        var rawText = S.sanitizeStudioText(o.text || "FOLLOW THE LINE");
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var dur = o.duration || 2.2;

        var layer = comp.layers.addText(rawText);
        layer.name = o.name || "TXT_ON_PATH_CRISP";
        layer.inPoint = tIn;
        layer.outPoint = tOut;
        _setupTextDoc(layer, o, o.fontSize || 42, S.tokens.typography.ui.bold, o.color || "obsidianDeep", 24);

        var m = layer.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        m.property("ADBE Mask Shape").setValue(bezierShape);
        var pOpts = layer.property("ADBE Text Properties").property("ADBE Text Path Options");
        S.safeSet(pOpts, "ADBE Text Path", 1, "mask1");
        var fm = pOpts.property("ADBE Text First Margin");
        if (fm) {
            fm.setValueAtTime(tIn, o.startMargin !== undefined ? o.startMargin : -240);
            fm.setValueAtTime(tIn + dur, o.endMargin !== undefined ? o.endMargin : 280);
            S.applyStudioEase(fm, "gentle");
        }

        // Crisp pop-in without blurry fade (Smoothness = 0%!)
        var anim = layer.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        anim.property("ADBE Text Animator Properties").addProperty("ADBE Text Opacity").setValue(0);
        var sel = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        S.safeSet(sel.property("ADBE Text Range Advanced"), "ADBE Text Levels Max Smooth", 0, "smoothZero");
        S.safeSet(sel.property("ADBE Text Range Advanced"), "ADBE Text Range Smoothness", 0, "rangeSmooth0");
        var pS = sel.property("ADBE Text Percent Start");
        pS.setValueAtTime(tIn, 0);
        pS.setValueAtTime(tIn + Math.min(dur * 0.7, 1.2), 100);
        S.applyStudioEase(pS, "studio");
        return layer;
    };

    function reelNumber(value, fallback, min, max, label) {
        var n = value === undefined ? fallback : value;
        if (typeof n !== "number" || !isFinite(n) || n < min || n > max) throw new Error("[Dept03 reels] " + label + " must be in [" + min + ", " + max + "].");
        return n;
    }

    // Each strip is a sequence of physical lines, not a changing Source Text number.
    S.Typography.planDigitReels = function (from, to, places) {
        reelNumber(from, null, 0, 99999999, "from");
        reelNumber(to, null, 0, 99999999, "to");
        if (from !== Math.floor(from) || to !== Math.floor(to) || Math.abs(to - from) > 120) throw new Error("[Dept03 reels] Use nonnegative integers at most 120 counts apart.");
        var natural = String(Math.max(from, to)).length;
        var n = reelNumber(places, natural, natural, 8, "places");
        if (n !== Math.floor(n)) throw new Error("[Dept03 reels] places must be an integer.");
        var strips = [], i, k, place, lo, hi, rows;
        for (i = n - 1; i >= 0; i--) {
            place = Math.pow(10, i);
            lo = Math.floor(Math.min(from, to) / place); hi = Math.floor(Math.max(from, to) / place);
            rows = [];
            for (k = lo; k <= hi; k++) rows.push(String(k % 10));
            strips.push({ place: place, first: lo, text: rows.join("\r") });
        }
        return strips;
    };

    function reelPosExpr(from, to, strip, step) {
        return 'var u=Math.max(0,Math.min(100,parent.effect("Count progress")(1)))/100;\n' +
            'var v=' + from + '+(' + (to - from) + ')*u; var p=' + strip.place + ';\n' +
            // A higher-order wheel moves only on the last unit before its rollover.
            'var q=Math.floor(v/p); var row=q+Math.max(0,(v-q*p)-(p-1));\n' +
            '[value[0],value[1]-(row-' + strip.first + ')*' + step + '];';
    }

    S.Typography.createRollingDigits = function (comp, opts) {
        var o = opts || {}, from = o.from === undefined ? 0 : o.from, to = o.to === undefined ? 10 : o.to;
        var strips = S.Typography.planDigitReels(from, to, o.places);
        var size = reelNumber(o.fontSize, 80, 4, 240, "fontSize");
        var pad = reelNumber(o.paddingPx, 2, 0, 64, "paddingPx");
        var gap = reelNumber(o.columnGapPx, 3, 0, 128, "columnGapPx");
        var t0 = reelNumber(o.inPoint, 0, 0, comp.duration, "inPoint");
        var t1 = reelNumber(o.outPoint, comp.duration, t0, comp.duration, "outPoint");
        var last = t1 - t0 - comp.frameDuration;
        var sec = reelNumber(o.rollSec, Math.min(1.2, last), comp.frameDuration, last, "rollSec (leave one visible frame for the endpoint)");
        var x = reelNumber(o.x, comp.width / 2, -30000, 30000, "x"), y = reelNumber(o.y, comp.height / 2, -30000, 30000, "y");
        if (!S.FontStyling || !S.FontStyling.resolveInstalledFont) S.loadDept("15");
        var face = S.FontStyling.resolveInstalledFont(o.fonts === undefined ? ["Consolas", "Menlo-Regular", "CourierNewPSMT"] : o.fonts);
        var color = S.safeColor(o.color || "offWhite");
        var pre = null, host = null, layers = [], scope = "precomp";
        function applyDoc(layer, txt, leading) {
            var tp = layer.property("ADBE Text Properties").property("ADBE Text Document"), td = tp.value;
            td.resetCharStyle(); td.resetParagraphStyle(); td.text = txt;
            td.fontObject = face; td.fontSize = size; td.justification = ParagraphJustification.CENTER_JUSTIFY;
            td.tracking = 0; td.applyStroke = false; td.applyFill = true; td.fillColor = color;
            td.spaceBefore = 0; td.spaceAfter = 0;
            td.leading = leading; td.autoLeading = false;
            tp.setValue(td);
            var written = tp.value;
            if (written.autoLeading || Math.abs(written.leading - leading) > 0.01 || !written.fontObject || written.fontObject.isSubstitute || written.fontObject.postScriptName !== face.postScriptName) {
                throw new Error("Host did not retain the requested font or fixed leading; check the face and paragraph settings.");
            }
        }
        try {
            // Precomp bounds are the stationary rectangular aperture. No matte adjacency or UI commands.
            pre = app.project.items.addComp(o.name || "DIGIT REELS", 128, 128, comp.pixelAspect, t1 - t0, comp.frameRate);
            var probe = pre.layers.addText("0"), top = Infinity, bottom = -Infinity, extent = 0, i, r;
            scope = "digit metrics";
            for (i = 0; i < 10; i++) {
                applyDoc(probe, String(i), size);
                r = probe.sourceRectAtTime(0, false);
                if (!r || !(r.width > 0 && r.height > 0) || !isFinite(r.width + r.height + r.left + r.top)) throw new Error("Unmeasurable glyph: " + i);
                extent = Math.max(extent, -r.left, r.left + r.width);
                top = Math.min(top, r.top); bottom = Math.max(bottom, r.top + r.height);
            }
            probe.remove();
            var cell = Math.max(4, Math.ceil(2 * (extent + pad)));
            var height = Math.max(4, Math.ceil(bottom - top + 2 * pad));
            pre.width = Math.ceil(strips.length * cell + (strips.length - 1) * gap); pre.height = height;
            var base = (height - (bottom - top)) / 2 - top;
            var ctrl = pre.layers.addShape(); ctrl.name = "Reel controls";
            ctrl.transform.anchorPoint.setValue([0, 0]); ctrl.transform.position.setValue([0, 0]);
            scope = "editable Count progress slider";
            var fx = ctrl.property("ADBE Effect Parade");
            if (!fx.canAddProperty("ADBE Slider Control")) throw new Error("Native Slider Control unavailable.");
            var slider = fx.addProperty("ADBE Slider Control"); slider.name = "Count progress";
            var prop = slider.property(1);
            prop.setValueAtTime(0, 0); prop.setValueAtTime(sec, 100); S.applyStudioEase(prop, "gentle");
            for (i = 0; i < strips.length; i++) {
                scope = "digit strip " + strips[i].place;
                var layer = pre.layers.addText(strips[i].text); layers.push(layer);
                layer.name = "Place " + strips[i].place; applyDoc(layer, strips[i].text, height);
                layer.parent = ctrl; layer.transform.anchorPoint.setValue([0, 0]);
                var pos = layer.transform.position; pos.setValue([i * (cell + gap) + cell / 2, base]);
                if (!pos.canSetExpression) throw new Error("Position does not accept expressions.");
                pos.expression = reelPosExpr(from, to, strips[i], height);
                if (!pos.expressionEnabled || pos.expressionError) throw new Error("Position expression: " + pos.expressionError);
            }
            scope = "master comp placement";
            host = comp.layers.add(pre); host.startTime = t0; host.inPoint = t0; host.outPoint = t1;
            host.transform.anchorPoint.setValue([pre.width / 2, pre.height / 2]); host.transform.position.setValue([x, y]);
            return { preComp: pre, hostLayer: host, controller: ctrl, progress: prop, strips: layers };
        } catch (e) {
            if (host) host.remove();
            if (pre) pre.remove();
            throw new Error("[Dept03 reels] Failed at " + scope + ": " + e);
        }
    };

})(AEStudio);
