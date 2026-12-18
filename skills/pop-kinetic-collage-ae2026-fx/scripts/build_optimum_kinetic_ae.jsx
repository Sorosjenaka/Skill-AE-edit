// Optimum Kinetic Collage V2 — 100% Native Adobe After Effects 2026 ExtendScript (ES3)
// 1080x1080 @ 30fps, 18.70s (561 frames), 117.5 BPM
// Uses: 3D Camera + Depth of Field + Motion Blur 210deg + Speed Graph Curves + Spatial Bezier Motion Paths
//       + Text Animator (Character Offset + Live Typing) + Trim Paths Squiggles & Brush Write-On + ADBE Bulge Lens
(function () {
    var CLEAN = "c:/Users/Refalia/Downloads/Video Motion/optimum_ae_studio/kinetic_v2/clean/";
    var PROJ_PATH = "c:/Users/Refalia/Downloads/Video Motion/optimum_ae_studio/projects/Optimum_Kinetic_Collage_AE2026.aep";
    var W = 1080, H = 1080, FPS = 30, DUR = 18.70;
    var warnings = [];

    function logWarn(msg) { warnings.push(msg); }

    function imp(fname) {
        var f = new File(CLEAN + fname);
        if (!f.exists) {
            logWarn("MISSING_ASSET: " + fname);
            return null;
        }
        return app.project.importFile(new ImportOptions(f));
    }

    // Helper: set aggressive asymmetric Speed Graph ease (the "garis-garis ditarik" in AE Graph Editor!)
    function setSnapEase(prop, keyIdx, inInf, outInf) {
        var dims = 1;
        var pt = prop.propertyValueType;
        if (pt === PropertyValueType.TwoD) dims = 2;
        else if (pt === PropertyValueType.ThreeD) dims = 3;
        else if (pt === PropertyValueType.TwoD_SPATIAL || pt === PropertyValueType.ThreeD_SPATIAL) dims = 1;
        var eIn = [], eOut = [];
        for (var i = 0; i < dims; i++) {
            eIn.push(new KeyframeEase(0, inInf || 88));
            eOut.push(new KeyframeEase(0, outInf || 82));
        }
        try {
            prop.setTemporalEaseAtKey(keyIdx, eIn, eOut);
        } catch (e) {
            try {
                prop.setTemporalEaseAtKey(keyIdx, [new KeyframeEase(0, inInf || 88)], [new KeyframeEase(0, outInf || 82)]);
            } catch (e2) {}
        }
    }

    function animProp(prop, keys, inInf, outInf) {
        for (var i = 0; i < keys.length; i++) {
            prop.setValueAtTime(keys[i][0], keys[i][1]);
        }
        for (var k = 1; k <= prop.numKeys; k++) {
            setSnapEase(prop, k, inInf || 88, outInf || 82);
        }
    }

    function addDropShadow(layer, opacity, dist, softness, dir) {
        try {
            var fx = layer.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
            fx.property("ADBE Drop Shadow-0001").setValue([0, 0, 0]);
            fx.property("ADBE Drop Shadow-0002").setValue(opacity || 95);
            fx.property("ADBE Drop Shadow-0003").setValue(dir || 135);
            fx.property("ADBE Drop Shadow-0004").setValue(dist || 18);
            fx.property("ADBE Drop Shadow-0005").setValue(softness || 28);
        } catch (e) { logWarn("DropShadow err: " + e.toString()); }
    }

    function makeText(comp, str, fontName, fontSize, fillRgb, justify, pos, inT, outT, is3D) {
        var lyr = comp.layers.addText(str);
        var tdProp = lyr.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tdProp.value;
        td.resetCharStyle();
        td.fontSize = fontSize;
        td.fillColor = fillRgb;
        td.font = fontName;
        td.justification = justify || ParagraphJustification.CENTER_JUSTIFY;
        td.tracking = -20;
        tdProp.setValue(td);
        // Center anchor point precisely via sourceRectAtTime
        try {
            var r = lyr.sourceRectAtTime(inT + 0.05, false);
            lyr.transform.anchorPoint.setValue([r.left + r.width / 2, r.top + r.height / 2]);
        } catch (e) {}
        if (is3D) lyr.threeDLayer = true;
        lyr.transform.position.setValue(pos);
        lyr.inPoint = inT;
        lyr.outPoint = outT;
        lyr.motionBlur = true;
        return lyr;
    }

    function addCharOffsetScramble(txtLayer, tStart, tEnd, amount) {
        try {
            var anim = txtLayer.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
            var props = anim.property("ADBE Text Animator Properties");
            var co = props.addProperty("ADBE Text Character Offset");
            co.setValueAtTime(tStart, amount || 22);
            co.setValueAtTime(tEnd, 0);
            setSnapEase(co, 1, 50, 90);
            setSnapEase(co, 2, 90, 50);
        } catch (e) { logWarn("CharOffset err: " + e.toString()); }
    }

    function addLiveTyping(txtLayer, fullStr, tStart, tEnd) {
        try {
            var tdProp = txtLayer.property("ADBE Text Properties").property("ADBE Text Document");
            var safeStr = fullStr.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
            tdProp.expression =
                'var s = "' + safeStr + '";\n' +
                'var n = Math.floor(linear(time, ' + tStart + ', ' + tEnd + ', 0, s.length));\n' +
                'var cur = (time >= ' + tStart + ' && time <= ' + (tEnd + 0.22) + ' && (Math.floor(time * 10) % 2 === 0)) ? "|" : "";\n' +
                's.substr(0, n) + cur;';
        } catch (e) { logWarn("LiveTyping err: " + e.toString()); }
    }

    // Build a Bezier Shape Layer squiggle/ribbon with Trim Paths chase animation!
    function addSquiggleRibbon(comp, name, pts, inTans, outTans, colorRgb, strokeW, zDepth, tIn, tOut, drawDur, chaseOffset) {
        var sh = comp.layers.addShape();
        sh.name = name;
        sh.threeDLayer = true;
        sh.motionBlur = true;
        sh.inPoint = tIn;
        sh.outPoint = tOut;
        sh.transform.position.setValue([W / 2, H / 2, zDepth]);

        var grp = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var contents = grp.property("ADBE Vectors Group");
        var pathGrp = contents.addProperty("ADBE Vector Shape - Group");
        var shapeVal = new Shape();
        shapeVal.vertices = pts;
        shapeVal.inTangents = inTans;
        shapeVal.outTangents = outTans;
        shapeVal.closed = false;
        pathGrp.property("ADBE Vector Shape").setValue(shapeVal);

        var stroke = contents.addProperty("ADBE Vector Graphic - Stroke");
        stroke.property("ADBE Vector Stroke Color").setValue(colorRgb);
        stroke.property("ADBE Vector Stroke Width").setValue(strokeW);
        stroke.property("ADBE Vector Stroke Line Cap").setValue(2); // Round Cap
        stroke.property("ADBE Vector Stroke Line Join").setValue(2); // Round Join

        var trim = contents.addProperty("ADBE Vector Filter - Trim");
        var tEndProp = trim.property("ADBE Vector Trim End");
        var tStartProp = trim.property("ADBE Vector Trim Start");
        var tOffProp = trim.property("ADBE Vector Trim Offset");

        tEndProp.setValueAtTime(tIn, 0);
        tEndProp.setValueAtTime(tIn + drawDur, 92);
        setSnapEase(tEndProp, 1, 40, 88);
        setSnapEase(tEndProp, 2, 92, 40);

        if (chaseOffset) {
            tStartProp.setValueAtTime(tIn + drawDur * 0.45, 0);
            tStartProp.setValueAtTime(tOut - 0.08, 42);
            tOffProp.setValueAtTime(tIn, 0);
            tOffProp.setValueAtTime(tOut, chaseOffset);
        }
        return sh;
    }

    // Build a Trim-Paths Stroke Reveal Track Matte over any graphic/brush layer
    function addBrushTrimMatte(comp, targetLayer, name, pts, inTans, outTans, strokeW, tStart, tEnd, zDepth) {
        var matte = comp.layers.addShape();
        matte.name = name;
        matte.threeDLayer = targetLayer.threeDLayer;
        matte.inPoint = targetLayer.inPoint;
        matte.outPoint = targetLayer.outPoint;
        matte.transform.position.setValue(targetLayer.transform.position.value);
        matte.transform.scale.setValue(targetLayer.transform.scale.value);

        var grp = matte.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var contents = grp.property("ADBE Vectors Group");
        var pathGrp = contents.addProperty("ADBE Vector Shape - Group");
        var s = new Shape();
        s.vertices = pts;
        s.inTangents = inTans;
        s.outTangents = outTans;
        s.closed = false;
        pathGrp.property("ADBE Vector Shape").setValue(s);

        var stroke = contents.addProperty("ADBE Vector Graphic - Stroke");
        stroke.property("ADBE Vector Stroke Color").setValue([1, 1, 1]);
        stroke.property("ADBE Vector Stroke Width").setValue(strokeW);
        stroke.property("ADBE Vector Stroke Line Cap").setValue(2);

        var trim = contents.addProperty("ADBE Vector Filter - Trim");
        var endP = trim.property("ADBE Vector Trim End");
        endP.setValueAtTime(tStart, 0);
        endP.setValueAtTime(tEnd, 100);
        setSnapEase(endP, 1, 45, 86);
        setSnapEase(endP, 2, 90, 45);

        matte.moveBefore(targetLayer);
        targetLayer.setTrackMatte(matte, TrackMatteType.ALPHA);
        matte.enabled = false;
        return matte;
    }

    // Bart_VFX / Dan Ebberts Native AE Inertial Bounce Expression (2qYGJ_xTGiQ)
    var BOUNCE_EXPR =
        'var n = 0; if (numKeys > 0){ n = nearestKey(time).index; if (key(n).time > time) n--; }\n' +
        'if (n == 0){ t = 0; } else { t = time - key(n).time; }\n' +
        'if (n > 0 && t < 0.85){\n' +
        '  var v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);\n' +
        '  var amp = 0.042; var freq = 2.4; var decay = 6.2;\n' +
        '  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);\n' +
        '} else { value; }';

    function addPopScale(lyr, tStart, targetSc, oversh) {
        var s = targetSc || 100;
        var sc = lyr.transform.scale;
        if (lyr.threeDLayer) {
            sc.setValueAtTime(tStart, [0, 0, 100]);
            sc.setValueAtTime(tStart + 0.16, [s, s, 100]);
            setSnapEase(sc, 1, 30, 88);
            setSnapEase(sc, 2, 42, 40);
        } else {
            sc.setValueAtTime(tStart, [0, 0]);
            sc.setValueAtTime(tStart + 0.16, [s, s]);
            setSnapEase(sc, 1, 30, 88);
            setSnapEase(sc, 2, 42, 40);
        }
        try { sc.expression = BOUNCE_EXPR; } catch (e) {}
    }

    // Bart_VFX 2026 Luxury Micro-Transition Stacks (hHrHLDZt5aE) — 100% Native AE Adjustment Layers
    function addBartShakeTransition(comp, cutT, blurAmt) {
        var fd = 1.0 / FPS;
        var adj = comp.layers.addSolid([1, 1, 1], "TR_SHAKE_" + Math.round(cutT * 100), W, H, 1.0, DUR);
        adj.adjustmentLayer = true;
        adj.inPoint = Math.max(0, cutT - fd);
        adj.outPoint = Math.min(DUR, cutT + fd * 2);
        try {
            var tr = adj.property("ADBE Effect Parade").addProperty("ADBE Geometry2");
            tr.property("ADBE Geometry2-0003").setValue(114); // Uniform Scale 114%
            var db = adj.property("ADBE Effect Parade").addProperty("ADBE Motion Blur"); // Directional Blur
            db.property("ADBE Motion Blur-0001").setValueAtTime(cutT - fd, 90);
            db.property("ADBE Motion Blur-0001").setValueAtTime(cutT + fd, 0);
            db.property("ADBE Motion Blur-0002").setValueAtTime(cutT - fd, blurAmt || 135);
            db.property("ADBE Motion Blur-0002").setValueAtTime(cutT + fd * 2, 0);
        } catch (e) { logWarn("ShakeTr err: " + e.toString()); }
    }

    function addBartSplitInvertLoop(comp, cutT) {
        var fd = 1.0 / FPS;
        // 1) Pre-shake & scale hit
        addBartShakeTransition(comp, cutT, 165);
        // 2) Left-Half Masked Invert + Tint (1 frame right on cut)
        var invL = comp.layers.addSolid([1, 1, 1], "TR_INVERT_L", W, H, 1.0, DUR);
        invL.adjustmentLayer = true;
        invL.inPoint = cutT;
        invL.outPoint = cutT + fd;
        try {
            invL.property("ADBE Effect Parade").addProperty("ADBE Invert");
            var mL = invL.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            var sL = new Shape();
            sL.vertices = [[0, 0], [W / 2, 0], [W / 2, H], [0, H]];
            sL.closed = true;
            mL.property("ADBE Mask Shape").setValue(sL);
        } catch (e) { logWarn("InvL err: " + e.toString()); }
        // 3) Right-Half Masked Invert + Tint (next 1 frame)
        var invR = comp.layers.addSolid([1, 1, 1], "TR_INVERT_R", W, H, 1.0, DUR);
        invR.adjustmentLayer = true;
        invR.inPoint = cutT + fd;
        invR.outPoint = cutT + fd * 2;
        try {
            invR.property("ADBE Effect Parade").addProperty("ADBE Invert");
            var mR = invR.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            var sR = new Shape();
            sR.vertices = [[W / 2, 0], [W, 0], [W, H], [W / 2, H]];
            sR.closed = true;
            mR.property("ADBE Mask Shape").setValue(sR);
        } catch (e) { logWarn("InvR err: " + e.toString()); }
    }

    function addBartLuxuryFlashStack(comp, cutT) {
        var fd = 1.0 / FPS;
        // 1) Horizontal Turbulent Displace (0 -> 72 -> 0) over 3f
        var turb = comp.layers.addSolid([1, 1, 1], "TR_TURB_" + Math.round(cutT * 100), W, H, 1.0, DUR);
        turb.adjustmentLayer = true;
        turb.inPoint = Math.max(0, cutT - fd * 2);
        turb.outPoint = Math.min(DUR, cutT + fd * 2);
        try {
            var td = turb.property("ADBE Effect Parade").addProperty("ADBE Turbulent Displace");
            td.property("ADBE Turbulent Displace-0001").setValue(7); // Horizontal Displacement
            td.property("ADBE Turbulent Displace-0002").setValueAtTime(cutT - fd * 2, 0);
            td.property("ADBE Turbulent Displace-0002").setValueAtTime(cutT, 72);
            td.property("ADBE Turbulent Displace-0002").setValueAtTime(cutT + fd * 2, 0);
            td.property("ADBE Turbulent Displace-0005").setValue(8); // Complexity
        } catch (e) { logWarn("TurbTr err: " + e.toString()); }
        // 2) Luxury ADD-mode Exposure/Light Flash (2f right across cut)
        var fl = comp.layers.addSolid([1, 1, 1], "TR_ADDFLASH_" + Math.round(cutT * 100), W, H, 1.0, DUR);
        fl.adjustmentLayer = true;
        fl.blendingMode = BlendingMode.ADD;
        fl.inPoint = Math.max(0, cutT - fd);
        fl.outPoint = Math.min(DUR, cutT + fd * 2);
        animProp(fl.transform.opacity, [[cutT - fd, 0], [cutT, 52], [cutT + fd * 2, 0]], 80, 80);
    }

    // === 1. IMPORT ALL AUDITED ASSETS ===
    var fFolder = app.project.items.addFolder("01_ASSETS");
    var aAudio = imp("ref_audio_48k.wav");
    var aOptPeek = imp("opt_sticker_peek_alpha.png");
    var aOptLeap = imp("opt_hype_leap_alpha.png");
    var aSunday = imp("sunday_hyped_trader_alpha.png");
    var aFlash = imp("flash_streetwear_alpha.png");
    var aSoros = imp("soros_pop_action_alpha.png");
    var aRedCase = imp("red_suitcase_shades_alpha.png");
    var aBlueCase = imp("blue_suitcase_hat_alpha.png");
    var aMagGlass = imp("chrome_magnifying_glass_alpha.png");
    var aHello = imp("hello_sticker_plate.png");
    var aTw1 = imp("twitter_ui_base_c1.png");
    var aTw2 = imp("twitter_ui_base_c2.png");
    var aMast = imp("newspaper_masthead.png");
    var aNews1 = imp("newspaper_page_c1.png");
    var aNews2 = imp("newspaper_page_c2.png");
    var aTape1 = imp("caution_tape_c1.png");
    var aTape2 = imp("caution_tape_c2.png");
    var aArrow = imp("yellow_arrow_disc.png");
    var aBrushAvg = imp("brush_average.png");
    var aBrushInst = imp("brush_instant.png");
    var aPeanut = imp("official_optimum_peanut_white.png");
    var aLogo3D = imp("official_optimum_logo_3d.png");
    var aWordmark = imp("official_optimum_wordmark_white.png");
    var aPaperTex = imp("paper_grain_overlay.png");

    var aDoodles = [];
    for (var di = 1; di <= 10; di++) {
        var num = (di < 10 ? "0" : "") + di;
        aDoodles.push(imp("doodle_" + num + ".png"));
    }
    var aBadges = [
        imp("badge_110ms.png"),
        imp("badge_1usd.png"),
        imp("badge_rlnc.png"),
        imp("badge_first.png"),
        imp("badge_optimum_peanut.png")
    ];

    // Move imported footage into folder
    for (var ii = app.project.numItems; ii >= 1; ii--) {
        var it = app.project.item(ii);
        if (it instanceof FootageItem) it.parentFolder = fFolder;
    }

    // === 2. CREATE MASTER 1080x1080 @ 30fps COMP ===
    var main = app.project.items.addComp("MAIN_OPTIMUM_KINETIC_1080", W, H, 1.0, DUR, FPS);
    main.motionBlur = true;
    main.shutterAngle = 210;
    main.shutterPhase = -105;
    main.motionBlurSamplesPerFrame = 24;

    if (aAudio) {
        var audLyr = main.layers.add(aAudio);
        audLyr.name = "AUDIO_ORIGINAL_48K";
        audLyr.startTime = 0;
    }

    // Helper: Build one full 8-second cycle precomp (Cycle 1 = 8.85s, Cycle 2 = 8.00s)
    // Using dedicated precomps per Beat makes 3D Camera DOF, Whip-Pans, and Bulge Lens 100% deterministic & crisp!
    var cFolder = app.project.items.addFolder("02_BEAT_COMPS");

    function createBeatComp(name, durSec, bgColorRgb) {
        var c = app.project.items.addComp(name, W, H, 1.0, durSec, FPS);
        c.parentFolder = cFolder;
        c.motionBlur = true;
        c.shutterAngle = 210;
        c.shutterPhase = -105;
        c.motionBlurSamplesPerFrame = 24;
        var bg = c.layers.addSolid(bgColorRgb || [0.894, 0.894, 0.894], "STUDIO_BG", W, H, 1.0, durSec);
        // Keep STUDIO_BG 2D so infinite studio void NEVER exposes black edges during extreme 3D whip-pans!
        return c;
    }

    function addBeatCamera(c, startPos, endPos, startPoi, endPoi, dofOn, apertureKeys, focusDistKeys) {
        var cam = c.layers.addCamera("CAM_3D", [W / 2, H / 2]);
        cam.transform.position.setValueAtTime(0, startPos);
        if (endPos) {
            cam.transform.position.setValueAtTime(c.duration, endPos);
            setSnapEase(cam.transform.position, 1, 40, 80);
            setSnapEase(cam.transform.position, 2, 80, 40);
        }
        cam.transform.pointOfInterest.setValueAtTime(0, startPoi || [W / 2, H / 2, 0]);
        if (endPoi) {
            cam.transform.pointOfInterest.setValueAtTime(c.duration, endPoi);
        }
        var opts = cam.property("ADBE Camera Options Group");
        opts.property("ADBE Camera Zoom").setValue(1150);
        opts.property("ADBE Camera Depth of Field").setValue(dofOn ? 1 : 0);
        if (apertureKeys) animProp(opts.property("ADBE Camera Aperture"), apertureKeys, 85, 85);
        if (focusDistKeys) animProp(opts.property("ADBE Camera Focus Distance"), focusDistKeys, 85, 85);
        return cam;
    }

    // =========================================================================
    // BEAT A BUILDER (Sticker + Luggage Whip + Red Label Slam) — Cycle 1 & Cycle 2
    // =========================================================================
    function buildBeatA(cycle) {
        var dur = (cycle === 1) ? 1.75 : 1.70;
        var c = createBeatComp("BEAT_A_STICKER_C" + cycle, dur);
        var cam = addBeatCamera(c, [540, 540, -1150], [540, 540, -1150], [540, 540, 0], [540, 540, 0], false);
        // Dynamic camera punch + whip-right exit into Twitter UI!
        animProp(cam.transform.position, [
            [0.00, [540, 540, -720]],
            [0.42, [540, 540, -1150]],
            [1.35, [540, 540, -1080]],
            [dur, [1680, 540, -820]]
        ], 90, 86);
        animProp(cam.transform.pointOfInterest, [
            [0.00, [540, 540, 0]],
            [1.35, [540, 540, 0]],
            [dur, [1680, 540, 0]]
        ], 90, 86);

        // Master sticker group Null: MUST stay at default identity transform while parenting children!
        // Keyframes are applied AFTER all children are parented so AE never counter-rotates/scales children!
        var stNull = c.layers.addNull(dur);
        stNull.name = "STICKER_NULL";
        stNull.threeDLayer = true;
        stNull.motionBlur = true;
        stNull.transform.anchorPoint.setValue([0, 0, 0]);
        stNull.transform.position.setValue([540, 540, 0]);
        stNull.transform.scale.setValue([100, 100, 100]);

        // Character popping cleanly from behind top edge AFTER sticker lands (100% inside top frame!)
        var charAsset = (cycle === 1) ? aOptPeek : aOptLeap;
        if (charAsset) {
            var ch = c.layers.add(charAsset);
            ch.threeDLayer = true;
            ch.motionBlur = true;
            ch.inPoint = 0.42;
            ch.parent = stNull;
            ch.transform.scale.setValue(cycle === 1 ? [62, 62, 100] : [64, 64, 100]);
            animProp(ch.transform.position, [
                [0.42, [0, -40, 28]],
                [0.72, [0, -345, 28]],
                [1.15, [0, -330, 28]]
            ], 92, 80);
            ch.transform.zRotation.expression = "Math.sin(time * 9.5) * 4.5";
            addDropShadow(ch, 65, 12, 22);
        }

        // Red HELLO sticker plate centered strictly at [0, 0, 0] relative to stNull
        var plate = c.layers.add(aHello);
        plate.threeDLayer = true;
        plate.motionBlur = true;
        plate.parent = stNull;
        plate.transform.position.setValue([0, 0, 0]);
        addDropShadow(plate, 90, 14, 26);

        // Scrambling Text Animator Header ("HELLO" in C1, "99.86%" in C2) — right inside red header band!
        var hdrTxt = makeText(c, (cycle === 1) ? "HELLO" : "99.86%", "Poppins-Black", 82, [1, 1, 1], ParagraphJustification.CENTER_JUSTIFY, [540, 540, 0], 0, dur, true);
        hdrTxt.parent = stNull;
        hdrTxt.transform.position.setValue([0, -214, -6]);
        addCharOffsetScramble(hdrTxt, 0.02, 0.48, 22);

        // Inside white sticker body: EXACT Official Optimum Wordmark PNG (C1) or Official Peanut + FIRST (C2) with smooth Linear Wipe draw-on!
        if (cycle === 1) {
            var wmSt = c.layers.add(aWordmark);
            wmSt.threeDLayer = true;
            wmSt.motionBlur = true;
            wmSt.parent = stNull;
            wmSt.transform.position.setValue([0, 62, -8]);
            wmSt.transform.scale.setValue([50, 50, 100]);
            try {
                var tintW = wmSt.property("ADBE Effect Parade").addProperty("ADBE Tint");
                tintW.property("ADBE Tint-0001").setValue([0.07, 0.07, 0.08]);
                tintW.property("ADBE Tint-0002").setValue([0.07, 0.07, 0.08]);
                tintW.property("ADBE Tint-0003").setValue(100);
                var lw1 = wmSt.property("ADBE Effect Parade").addProperty("ADBE Linear Wipe");
                lw1.property("ADBE Linear Wipe-0002").setValue(-82);
                lw1.property("ADBE Linear Wipe-0003").setValue(14);
                animProp(lw1.property("ADBE Linear Wipe-0001"), [[0.06, 100], [0.54, 0]], 88, 80);
            } catch (e) {}
        } else {
            var pnLyr = c.layers.add(aPeanut);
            pnLyr.threeDLayer = true;
            pnLyr.motionBlur = true;
            pnLyr.parent = stNull;
            pnLyr.transform.position.setValue([-205, 62, -8]);
            pnLyr.transform.scale.setValue([52, 52, 100]);
            try {
                var tint = pnLyr.property("ADBE Effect Parade").addProperty("ADBE Tint");
                tint.property("ADBE Tint-0001").setValue([0.07, 0.07, 0.08]);
                tint.property("ADBE Tint-0002").setValue([0.07, 0.07, 0.08]);
                tint.property("ADBE Tint-0003").setValue(100);
            } catch (e) {}
            var sigTxt = makeText(c, "FIRST", "Impact", 156, [0.06, 0.06, 0.07], ParagraphJustification.CENTER_JUSTIFY, [540, 540, 0], 0, dur, true);
            sigTxt.parent = stNull;
            sigTxt.transform.position.setValue([145, 62, -8]);
            try {
                var lw2 = sigTxt.property("ADBE Effect Parade").addProperty("ADBE Linear Wipe");
                lw2.property("ADBE Linear Wipe-0002").setValue(-82);
                lw2.property("ADBE Linear Wipe-0003").setValue(14);
                animProp(lw2.property("ADBE Linear Wipe-0001"), [[0.06, 100], [0.54, 0]], 88, 80);
            } catch (e) {}
        }

        // NOW animate stNull cleanly with Speed Graph curves AFTER all children are locked!
        animProp(stNull.transform.position, [
            [0.00, [540, 540, 0]],
            [0.90, [540, 480, 0]],
            [1.10, [540, 425, 0]]
        ], 90, 85);
        animProp(stNull.transform.scale, [
            [0.00, [132, 132, 100]],
            [0.44, [58, 58, 100]],
            [0.92, [58, 58, 100]],
            [1.15, [48, 48, 100]]
        ], 92, 84);
        animProp(stNull.transform.zRotation, [
            [0.00, (cycle === 1) ? -22 : 20],
            [0.44, -2.5],
            [0.95, 1.5],
            [1.35, -3.0]
        ], 90, 84);
        animProp(stNull.transform.yRotation, [
            [0.00, (cycle === 1) ? 28 : -28],
            [0.46, 0]
        ], 90, 84);

        // Blue Suitcase (top-left whip-in along curved Spatial Bezier Motion Path!)
        if (aBlueCase) {
            var bc = c.layers.add(aBlueCase);
            bc.threeDLayer = true;
            bc.motionBlur = true;
            bc.transform.scale.setValue([56, 56, 100]);
            animProp(bc.transform.position, [
                [0.58, [-280, -260, -90]],
                [1.08, [120, 145, -90]],
                [1.45, [145, 165, -90]]
            ], 92, 82);
            try {
                bc.transform.position.setSpatialTangentsAtKey(1, [0, 0, 0], [220, -80, 0]);
                bc.transform.position.setSpatialTangentsAtKey(2, [-140, -120, 0], [40, 30, 0]);
            } catch (e) {}
            animProp(bc.transform.zRotation, [[0.58, -175], [1.08, -148], [1.45, -144]], 92, 82);
            addDropShadow(bc, 85, 20, 36);
        }

        // Red Suitcase with Hot-Pink Sunglasses (bottom-right whip-in!)
        if (aRedCase) {
            var rc = c.layers.add(aRedCase);
            rc.threeDLayer = true;
            rc.motionBlur = true;
            rc.transform.scale.setValue([86, 86, 100]);
            animProp(rc.transform.position, [
                [0.64, [1380, 1340, -140]],
                [1.12, [880, 810, -140]],
                [1.48, [865, 795, -140]]
            ], 92, 82);
            try {
                rc.transform.position.setSpatialTangentsAtKey(1, [0, 0, 0], [-240, 60, 0]);
                rc.transform.position.setSpatialTangentsAtKey(2, [140, 130, 0], [-30, -20, 0]);
            } catch (e) {}
            animProp(rc.transform.zRotation, [[0.64, 18], [1.12, -19], [1.48, -16]], 92, 82);
            addDropShadow(rc, 95, 22, 38);
        }

        // Two Red-Orange Tape Label Bars ("YEAH" / "-110MS" in C1; "ONLY" / "$1 / 24H" in C2) stacked cleanly below sticker!
        var labels = (cycle === 1) ? [["YEAH", 0.96, 645, 360], ["-110MS", 1.20, 785, 390]] : [["ONLY", 0.94, 645, 340], ["$1 / 24H", 1.18, 785, 420]];
        for (var li = 0; li < labels.length; li++) {
            var lbText = labels[li][0], lbT = labels[li][1], lbY = labels[li][2], lbW = labels[li][3];
            var bar = c.layers.addSolid([0.84, 0.21, 0.14], "BAR_" + li, lbW, 118, 1.0, dur);
            bar.threeDLayer = true;
            bar.motionBlur = true;
            bar.inPoint = lbT;
            bar.transform.position.setValue([485, lbY, -20]);
            bar.transform.zRotation.setValue(-4.0);
            addPopScale(bar, lbT, 100, 116);
            addDropShadow(bar, 80, 10, 18);

            var bt = makeText(c, lbText, "Poppins-Black", 82, [0.07, 0.07, 0.08], ParagraphJustification.CENTER_JUSTIFY, [485, lbY, -24], lbT, dur, true);
            bt.transform.zRotation.setValue(-4.0);
            addPopScale(bt, lbT, 100, 116);
        }

        return c;
    }

    // =========================================================================
    // BEAT B BUILDER (3D Angled X/Twitter Live Typing + Flash/Sunday Foreground)
    // =========================================================================
    function buildBeatB(cycle) {
        var dur = (cycle === 1) ? 1.35 : 1.30;
        var c = createBeatComp("BEAT_B_TWITTER_C" + cycle, dur, [0.949, 0.953, 0.961]);
        var cam = addBeatCamera(c, [540, 540, -1150], [540, 540, -1150], [540, 540, 0], [540, 540, 0], false);

        // Whip-in from left, lock tight onto tweet with clean margin on left avatar, then whip-down into Newspaper!
        animProp(cam.transform.position, [
            [0.00, [-420, 460, -1120]],
            [0.24, [595, 510, -900]],
            [1.08, [625, 520, -820]],
            [dur, [625, 1650, -720]]
        ], 92, 86);
        animProp(cam.transform.pointOfInterest, [
            [0.00, [-120, 480, 0]],
            [0.24, [615, 510, 0]],
            [1.08, [640, 520, 0]],
            [dur, [640, 1650, 0]]
        ], 92, 86);

        var uiNull = c.layers.addNull(dur);
        uiNull.name = "UI_3D_RIG";
        uiNull.threeDLayer = true;
        uiNull.transform.position.setValue([540, 540, 0]);
        animProp(uiNull.transform.yRotation, [[0.00, -24], [0.28, -11], [1.10, -7]], 90, 80);
        animProp(uiNull.transform.zRotation, [[0.00, -8], [0.28, -3.5], [1.10, -1.8]], 90, 80);

        var uiBase = c.layers.add((cycle === 1) ? aTw1 : aTw2);
        uiBase.threeDLayer = true;
        uiBase.motionBlur = true;
        uiBase.parent = uiNull;
        uiBase.transform.position.setValue([0, 0, 0]);
        uiBase.transform.scale.setValue([92, 92, 100]);

        // Live character-by-character typing tweet!
        var tweetStr = (cycle === 1) ? "yeah optimum is a savage" : "99.86% first. -110ms faster.";
        var twTxt = makeText(c, tweetStr, "SegoeUI-Bold", 40, [0.07, 0.08, 0.10], ParagraphJustification.LEFT_JUSTIFY, [-118, -116, -6], 0.18, dur, true);
        twTxt.parent = uiNull;
        // Re-align left edge properly after center anchor
        try {
            var r = twTxt.sourceRectAtTime(0.25, false);
            twTxt.transform.anchorPoint.setValue([r.left, r.top + r.height / 2]);
            twTxt.transform.position.setValue([-165, -138, -6]);
        } catch (e) {}
        addLiveTyping(twTxt, tweetStr, 0.18, 0.78);

        // Foreground Squad Character (Flash pointing in C1, Sunday hyped celebration in C2!)
        var fgChar = c.layers.add((cycle === 1) ? aFlash : aSunday);
        fgChar.threeDLayer = true;
        fgChar.motionBlur = true;
        fgChar.transform.scale.setValue(cycle === 1 ? [54, 54, 100] : [56, 56, 100]);
        animProp(fgChar.transform.position, [
            [0.32, [1320, 1060, -260]],
            [0.64, [875, 760, -260]],
            [1.10, [860, 745, -260]]
        ], 92, 82);
        fgChar.transform.zRotation.expression = "Math.sin(time * 8.0) * 3.5";
        addDropShadow(fgChar, 90, 22, 34);

        return c;
    }

    // =========================================================================
    // BEAT C BUILDER (Newspaper + Folding Masthead + REAL ADBE Bulge Magnifying Glass!)
    // =========================================================================
    function buildBeatC(cycle) {
        var dur = 1.05;
        var c = createBeatComp("BEAT_C_NEWSPAPER_C" + cycle, dur, [0.92, 0.91, 0.89]);
        var cam = addBeatCamera(c, [540, 540, -1150], [540, 540, -1150], [540, 540, 0], [540, 540, 0], false);

        // Newspaper Front Page (2D/3D subtle push-in)
        var page = c.layers.add((cycle === 1) ? aNews1 : aNews2);
        page.motionBlur = true;
        animProp(page.transform.scale, [[0.00, [86, 86]], [dur, [94, 94]]], 60, 60);
        animProp(page.transform.position, [[0.00, [580, 520]], [dur, [495, 520]]], 60, 60);

        // Folding / Peeling Masthead ("THE DAILY") whipping diagonally up-right!
        var mast = c.layers.add(aMast);
        mast.threeDLayer = true;
        mast.motionBlur = true;
        mast.transform.scale.setValue([88, 88, 100]);
        animProp(mast.transform.position, [
            [0.00, [520, 320, -40]],
            [0.45, [980, -280, -240]]
        ], 92, 85);
        animProp(mast.transform.zRotation, [[0.00, -34], [0.45, -62]], 90, 85);
        animProp(mast.transform.yRotation, [[0.00, -6], [0.45, -48]], 90, 85);
        addDropShadow(mast, 120, 28, 42);

        // REAL OPTICAL MAGNIFYING GLASS ADJUSTMENT LAYER (ADBE Bulge tracks lens center via expression!)
        var mag = c.layers.add(aMagGlass);
        mag.name = "MAGNIFYING_GLASS_PROP";
        mag.motionBlur = true;
        mag.transform.scale.setValue([104, 104]);
        // Center of circular lens in cropped chrome_magnifying_glass_alpha.png (514x928) is at [257, 254]
        mag.transform.anchorPoint.setValue([257, 254]);
        animProp(mag.transform.position, [
            [0.00, [140, 680]],
            [0.18, [340, 650]],
            [0.88, [790, 655]],
            [dur, [960, 650]]
        ], 86, 82);
        animProp(mag.transform.rotation, [[0.00, -14], [0.55, -4], [dur, 6]], 82, 82);
        addDropShadow(mag, 115, 22, 30);

        var lensAdj = c.layers.addSolid([1, 1, 1], "OPTICAL_LENS_REFRACTION", W, H, 1.0, dur);
        lensAdj.adjustmentLayer = true;
        lensAdj.moveAfter(mag); // Sits right under chrome rim, magnifying newspaper beneath!
        try {
            var bulge = lensAdj.property("ADBE Effect Parade").addProperty("ADBE Bulge");
            bulge.property("ADBE Bulge-0001").setValue(225); // Horizontal Radius (matches scaled lens hole!)
            bulge.property("ADBE Bulge-0002").setValue(225); // Vertical Radius
            bulge.property("ADBE Bulge-0003").expression = "thisComp.layer('MAGNIFYING_GLASS_PROP').transform.position";
            bulge.property("ADBE Bulge-0004").setValue(0.68); // Authentic convex glass magnification!
            bulge.property("ADBE Bulge-0005").setValue(0.0);
        } catch (e) { logWarn("Bulge err: " + e.toString()); }

        // Crisp White Flash Dissolve Out (last 0.18s) matching @kuzix7 00:03.85!
        var flash = c.layers.addSolid([0.96, 0.96, 0.96], "WHITE_FLASH_OUT", W, H, 1.0, dur);
        flash.moveToBeginning();
        animProp(flash.transform.opacity, [[dur - 0.22, 0], [dur - 0.04, 100]], 85, 85);

        return c;
    }

    // =========================================================================
    // BEAT D BUILDER (Bold Type + Brush Trim-Paths Write-On + 4 Yellow Squiggles)
    // =========================================================================
    function buildBeatD(cycle) {
        var dur = 1.02;
        var c = createBeatComp("BEAT_D_BRUSH_C" + cycle, dur);
        var cam = addBeatCamera(c, [540, 540, -1150], [540, 540, -1150], [540, 540, 0], [540, 540, 0], false);
        // Explosive snap zoom-in + whip-right exit into 10-Emoji Grid!
        animProp(cam.transform.position, [
            [0.00, [540, 540, -1550]],
            [0.24, [540, 540, -1120]],
            [0.80, [540, 540, -1060]],
            [dur, [1680, 540, -1060]]
        ], 92, 86);
        animProp(cam.transform.pointOfInterest, [
            [0.00, [540, 540, 0]],
            [0.80, [540, 540, 0]],
            [dur, [1680, 540, 0]]
        ], 92, 86);

        // Bold condensed black top word ("LOOK" in C1, "FEELS" in C2)
        var bigWord = makeText(c, (cycle === 1) ? "LOOK" : "FEELS", "Poppins-Black", 215, [0.05, 0.05, 0.06], ParagraphJustification.CENTER_JUSTIFY, [540, 490, 0], 0, dur, true);
        addPopScale(bigWord, 0.02, 100, 118);
        animProp(bigWord.transform.zRotation, [[0.00, -10], [0.24, 0], [0.78, 2.5]], 90, 82);

        // Golden-amber brush script ("average" in C1, "instant" in C2) with Trim Paths write-on!
        var brushLyr = c.layers.add((cycle === 1) ? aBrushAvg : aBrushInst);
        brushLyr.threeDLayer = true;
        brushLyr.motionBlur = true;
        brushLyr.transform.position.setValue([535, 595, -18]);
        brushLyr.transform.scale.setValue([86, 86, 100]);
        brushLyr.transform.zRotation.setValue(-4);
        addBrushTrimMatte(c, brushLyr, "BRUSH_WRITE_MATTE",
            [[-460, 40], [-210, -55], [40, 45], [260, -45], [470, 20]],
            [[0, 0], [-70, 35], [-70, -35], [-70, 35], [-70, 0]],
            [[70, 0], [70, -35], [70, 35], [70, -35], [0, 0]],
            290, 0.14, 0.72, -18);

        // 4 Animated Yellow/Lime Hand-Drawn Bezier Squiggle Snakes in the 4 corners!
        var sqCol = (cycle === 1) ? [0.89, 0.81, 0.16] : [0.58, 0.90, 0.18];
        addSquiggleRibbon(c, "SQ_TL", [[-420, -440], [-320, -290], [-410, -140], [-290, -50]],
            [[0,0],[40,-50],[-50,-40],[-40,20]], [[-40,50],[-40,60],[60,30],[0,0]], sqCol, 22, -40, 0.02, dur, 0.55, 22);
        addSquiggleRibbon(c, "SQ_TR", [[280, -430], [410, -310], [290, -180], [380, -80]],
            [[0,0],[40,-60],[60,-40],[-30,-40]], [[60,30],[-50,60],[-40,50],[0,0]], sqCol, 22, -40, 0.06, dur, 0.52, -18);
        addSquiggleRibbon(c, "SQ_BL", [[-410, 180], [-290, 290], [-420, 400], [-300, 470]],
            [[0,0],[-40,-50],[50,-40],[-40,-20]], [[60,40],[40,50],[-50,40],[0,0]], sqCol, 22, -40, 0.10, dur, 0.52, 26);
        addSquiggleRibbon(c, "SQ_BR", [[240, 200], [380, 330], [260, 430], [420, 360]],
            [[0,0],[60,-40],[-60,30],[-40,50]], [[50,60],[-60,40],[70,-30],[0,0]], sqCol, 22, -40, 0.08, dur, 0.55, -24);

        return c;
    }

    // =========================================================================
    // BEAT E BUILDER (10-Doodle Grid + Weaving Neon Ribbons + 3D DOF Rack Focus Text Slam!)
    // =========================================================================
    function buildBeatE(cycle) {
        var dur = (cycle === 1) ? 1.75 : 1.60;
        var c = createBeatComp("BEAT_E_EMOJI_DOF_C" + cycle, dur);

        // REAL 3D CAMERA WITH DEEP CINEMATIC DEPTH OF FIELD RACK FOCUS!
        // Background grid sits at Z = +240; Foreground kinetic text sits at Z = -300!
        // At t = 0.00..0.72: Focus = 1390 (grid is tack sharp!), Aperture = 10
        // At t = 0.72..1.00: Camera pushes in & Focus racks to 720 (foreground text tack sharp, grid turns creamy bokeh, Aperture = 165!)
        var cam = addBeatCamera(c,
            [540, 540, -1150], null, [540, 540, 0], null, true,
            [[0.00, 10], [0.72, 14], [1.00, 165], [dur, 165]],
            [[0.00, 1390], [0.72, 1390], [1.00, 720], [dur, 720]]
        );
        animProp(cam.transform.position, [
            [0.00, [-520, 540, -1150]],
            [0.24, [540, 540, -1150]],
            [0.74, [540, 540, -1120]],
            [1.02, [540, 540, -1020]],
            [dur - 0.18, [540, 540, -980]],
            [dur, [540, 540, -320]]
        ], 92, 86);
        animProp(cam.transform.pointOfInterest, [
            [0.00, [-520, 540, 0]],
            [0.24, [540, 540, 0]],
            [dur, [540, 540, 0]]
        ], 92, 86);
        animProp(cam.transform.zRotation, [
            [0.00, 0],
            [0.74, 0],
            [1.02, -5.5],
            [dur - 0.18, -8.0],
            [dur, -34.0]
        ], 90, 84);

        // 10-Circle 3-4-3 Grid at Z = +120 (Cycle 1 = 10 colorful doodle moods; Cycle 2 = 5 Optimum metric/peanut badges + 5 moods!)
        var coords = [
            // Row 1 (3)
            [330, 325], [540, 325], [750, 325],
            // Row 2 (4)
            [225, 535], [435, 535], [645, 535], [855, 535],
            // Row 3 (3)
            [330, 745], [540, 745], [750, 745]
        ];
        var c2Grid = [aBadges[0], aDoodles[1], aBadges[1], aDoodles[3], aBadges[4], aBadges[2], aDoodles[6], aDoodles[7], aBadges[3], aDoodles[9]];

        for (var gi = 0; gi < 10; gi++) {
            var itemAsset = (cycle === 1) ? aDoodles[gi] : c2Grid[gi];
            if (!itemAsset) continue;
            var em = c.layers.add(itemAsset);
            em.threeDLayer = true;
            em.motionBlur = true;
            em.transform.position.setValue([coords[gi][0], coords[gi][1], 240]);
            var popT = 0.08 + gi * 0.032;
            addPopScale(em, popT, 62, 72);
            em.transform.zRotation.expression = "Math.sin(time * 7.5 + " + (gi * 1.1) + ") * 6.5";
        }

        // 6 Multi-Color Bezier Trim-Paths Ribbon Snakes weaving OVER the emoji grid (Z = 40 & Z = -280!)
        addSquiggleRibbon(c, "RIB_CYAN", [[-240, -420], [-140, -210], [-250, -30], [-110, 140]],
            [[0,0],[60,-60],[-70,-50],[-50,40]], [[-60,70],[-60,80],[80,40],[0,0]], [0.18, 0.84, 0.72], 24, 40, 0.10, dur, 0.65, 35);
        addSquiggleRibbon(c, "RIB_ORG", [[120, -410], [290, -340], [430, -210], [260, -110]],
            [[0,0],[-60,-40],[50,-60],[60,30]], [[70,40],[50,70],[-60,50],[0,0]], [0.95, 0.48, 0.18], 24, 40, 0.14, dur, 0.60, -28);
        addSquiggleRibbon(c, "RIB_LIME", [[-460, 140], [-300, 260], [-190, 420], [-360, 480]],
            [[0,0],[-60,-40],[50,-60],[60,30]], [[70,50],[40,70],[-70,40],[0,0]], [0.64, 0.92, 0.20], 24, 40, 0.18, dur, 0.58, 30);
        addSquiggleRibbon(c, "RIB_PURP", [[260, 110], [120, 290], [240, 430], [70, 500]],
            [[0,0],[70,-40],[-70,-50],[50,-40]], [[-70,50],[-60,70],[60,50],[0,0]], [0.54, 0.30, 0.94], 24, 40, 0.16, dur, 0.62, -32);

        // Foreground Sweeping Neon Ribbons framing DOF Text Slam (Z = -290)
        addSquiggleRibbon(c, "FG_RIB_MAG", [[-520, 190], [-290, 40], [-110, 150], [90, 260]],
            [[0,0],[-80,40],[-70,-60],[-60,-30]], [[90,-40],[70,60],[70,40],[0,0]], [0.89, 0.18, 0.42], 26, -290, 0.78, dur, 0.48, 28);
        addSquiggleRibbon(c, "FG_RIB_IND", [[490, 110], [270, 240], [110, 380], [340, 440]],
            [[0,0],[80,-50],[-70,-50],[-50,40]], [[-80,50],[-60,70],[80,40],[0,0]], [0.30, 0.24, 0.88], 26, -290, 0.82, dur, 0.48, -28);

        // Foreground Bold 3D Kinetic Text Slam at Z = -300 (Tack Sharp on DOF Rack, generous 12% side margins!)
        var line1 = (cycle === 1) ? "WANT SPEED" : "NO RATE LIMIT";
        var line2 = (cycle === 1) ? "YOU CAN HAVE IT" : "ZERO LAG";
        var t1 = makeText(c, line1, "Poppins-Black", 78, [0.05, 0.05, 0.06], ParagraphJustification.CENTER_JUSTIFY, [540, 495, -300], 0.74, dur, true);
        var t2 = makeText(c, line2, "Poppins-Black", 70, [0.05, 0.05, 0.06], ParagraphJustification.CENTER_JUSTIFY, [540, 576, -300], 0.90, dur, true);
        addPopScale(t1, 0.74, 100, 116);
        addPopScale(t2, 0.90, 100, 116);
        addDropShadow(t1, 70, 10, 22);
        addDropShadow(t2, 70, 10, 22);

        return c;
    }

    // =========================================================================
    // BEAT F BUILDER (3D Z-Layered Caution Tape + Rotating Yellow Arrow + Dutch Text + Suitcase/Soros Loop!)
    // =========================================================================
    function buildBeatF(cycle) {
        var dur = (cycle === 1) ? 2.05 : 1.50;
        var c = createBeatComp("BEAT_F_CAUTION_C" + cycle, dur);

        // 3D Camera with DOF so foreground Caution Tape at Z = -360 gets real optical blur!
        var cam = addBeatCamera(c,
            [540, 540, -1150], null, [540, 540, 0], null, true,
            [[0.00, 42], [dur, 48]],
            [[0.00, 1150], [dur, 1150]]
        );
        // Whip-in rotate -> Dutch tilt climax -> whip-out loop spin!
        animProp(cam.transform.zRotation, [
            [0.00, 28],
            [0.24, 0],
            [dur - 0.85, 0],
            [dur - 0.35, -36],
            [dur, (cycle === 1) ? -88 : -44]
        ], 92, 86);
        animProp(cam.transform.position, [
            [0.00, [540, 540, -1650]],
            [0.24, [540, 540, -1150]],
            [dur - 0.38, [540, 540, -1240]],
            [dur, (cycle === 1) ? [540, 540, -2350] : [540, 540, -1380]]
        ], 92, 86);

        // Rotating Yellow Arrow Disc at center (Z = +60)
        var disc = c.layers.add(aArrow);
        disc.threeDLayer = true;
        disc.motionBlur = true;
        disc.transform.position.setValue([540, 440, 60]);
        addPopScale(disc, 0.02, 58, 68);
        animProp(disc.transform.zRotation, [
            [0.00, -18],
            [0.24, 0],
            [0.48, 45],
            [dur, 52]
        ], 92, 84);

        // 5 Strips of 3D Intersecting Hazard Caution Tape framed cleanly around center reading corridor!
        var tapeAsset = (cycle === 1) ? aTape1 : aTape2;
        var strips = [
            // [x, y, z, rotZ, scrollDir]
            [540, 130, +180, -14, 1],
            [540, 910, +140, 14, -1],
            [135, 520, -60, 68, 1],
            [935, 500, -70, -64, -1],
            [540, 175, -340, -18, 1] // Upper foreground blurred by 3D Camera DOF (keeps center text 100% legible!)
        ];
        for (var si = 0; si < strips.length; si++) {
            var sp = strips[si];
            var tp = c.layers.add(tapeAsset);
            tp.threeDLayer = true;
            tp.motionBlur = true;
            tp.transform.scale.setValue([72, 72, 100]);
            tp.transform.zRotation.setValue(sp[3]);
            var dx = 340 * sp[4];
            var rad = sp[3] * Math.PI / 180;
            tp.transform.position.setValueAtTime(0, [sp[0] - dx * Math.cos(rad), sp[1] - dx * Math.sin(rad), sp[2]]);
            tp.transform.position.setValueAtTime(dur, [sp[0] + dx * Math.cos(rad), sp[1] + dx * Math.sin(rad), sp[2]]);
            addDropShadow(tp, 75, 14, 24);
        }

        // Bold Condensed Stacked Text Slams (Z = -20, razor sharp!)
        var lines = (cycle === 1)
            ? [["BUILT WITH", 0.34, 345], ["RLNC SPEED", 0.56, 465], ["-110MS", 0.78, 585], ["AHEAD", 1.00, 705]]
            : [["TRY $1", 0.24, 345], ["24H TRIAL", 0.44, 465], ["GETOPTIMUM", 0.64, 585], [".XYZ", 0.84, 705]];
        for (var ti = 0; ti < lines.length; ti++) {
            var ln = makeText(c, lines[ti][0], "Impact", 122, [0.05, 0.05, 0.06], ParagraphJustification.CENTER_JUSTIFY, [540, lines[ti][2], -20], lines[ti][1], dur, true);
            addPopScale(ln, lines[ti][1], 100, 118);
            addDropShadow(ln, 65, 8, 16);
        }

        // Foreground Blue Suitcase (C1) or Soros Katana Slash + Blue Suitcase (C2!)
        if (aBlueCase) {
            var bcFg = c.layers.add(aBlueCase);
            bcFg.threeDLayer = true;
            bcFg.motionBlur = true;
            bcFg.transform.scale.setValue([94, 94, 100]);
            animProp(bcFg.transform.position, [
                [dur - 0.90, [140, 1480, -230]],
                [dur - 0.42, [275, 885, -230]],
                [dur, [255, 860, -230]]
            ], 92, 84);
            bcFg.transform.zRotation.setValue(12);
            addDropShadow(bcFg, 105, 24, 38);
        }

        if (cycle === 2 && aSoros) {
            var sr = c.layers.add(aSoros);
            sr.threeDLayer = true;
            sr.motionBlur = true;
            sr.transform.scale.setValue([56, 56, 100]);
            animProp(sr.transform.position, [
                [0.45, [1340, 1080, -250]],
                [0.78, [855, 790, -250]],
                [dur, [835, 775, -250]]
            ], 92, 84);
            sr.transform.zRotation.expression = "Math.sin(time * 9.0) * 3.5";
            addDropShadow(sr, 95, 22, 34);
        }

        return c;
    }

    // =========================================================================
    // BEAT OUTRO (16.85s - 18.70s: Pure #000000 Void + Official Optimum Peanut Logo + Wordmark)
    // =========================================================================
    function buildOutro() {
        var dur = 1.90;
        var c = createBeatComp("BEAT_OUTRO_BLACK", dur, [0, 0, 0]);
        var cam = addBeatCamera(c, [540, 540, -1150], [540, 540, -1060], [540, 540, 0], [540, 540, 0], false);

        // Bart_VFX Apple Echo Ghost Pulse behind 3D Chrome Peanut (2qYGJ_xTGiQ)!
        var pnEcho = c.layers.add(aLogo3D);
        pnEcho.name = "PEANUT_ECHO_PULSE";
        pnEcho.threeDLayer = true;
        pnEcho.motionBlur = true;
        pnEcho.transform.position.setValue([540, 415, 24]);
        animProp(pnEcho.transform.scale, [
            [0.14, [52, 52, 100]],
            [0.92, [132, 132, 100]]
        ], 92, 40);
        animProp(pnEcho.transform.opacity, [[0.14, 0], [0.22, 46], [0.92, 0]], 85, 85);
        try {
            var gb = pnEcho.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
            gb.property("ADBE Gaussian Blur 2-0001").setValue(38);
        } catch (e) {}

        // Official 3D Chrome Optimum Peanut Logo (535x292 -> ~360px hero width, ZERO infinity!)
        var pn = c.layers.add(aLogo3D);
        pn.threeDLayer = true;
        pn.motionBlur = true;
        pn.transform.position.setValue([540, 415, 0]);
        animProp(pn.transform.scale, [
            [0.04, [38, 38, 100]],
            [0.44, [66, 66, 100]],
            [1.38, [69, 69, 100]],
            [1.84, [62, 62, 100]]
        ], 90, 84);
        animProp(pn.transform.yRotation, [[0.04, -52], [0.54, 0], [1.45, 8]], 90, 82);
        animProp(pn.transform.opacity, [[0.04, 0], [0.22, 100], [1.48, 100], [1.85, 0]], 80, 80);
        // Smooth native CC Light Sweep across official 3D peanut logo!
        try {
            var sw = pn.property("ADBE Effect Parade").addProperty("CC Light Sweep");
            sw.property("CC Light Sweep-0001").setValueAtTime(0.40, [80, 415]);
            sw.property("CC Light Sweep-0001").setValueAtTime(1.15, [1000, 415]);
            sw.property("CC Light Sweep-0004").setValue(95);
            sw.property("CC Light Sweep-0005").setValue(65);
        } catch (e) {}
        try {
            var gl = pn.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            gl.property("ADBE Glo2-0002").setValue(68);
            gl.property("ADBE Glo2-0003").setValue(32);
            gl.property("ADBE Glo2-0004").setValue(0.35);
        } catch (e) {}

        // Official Optimum Wordmark PNG (1400x300 -> 44% = 616px crisp!) revealed with Trim Paths!
        var wm = c.layers.add(aWordmark);
        wm.threeDLayer = true;
        wm.motionBlur = true;
        wm.transform.position.setValue([540, 595, 0]);
        animProp(wm.transform.scale, [[0.20, [38, 38, 100]], [0.56, [44, 44, 100]]], 90, 84);
        animProp(wm.transform.opacity, [[0.20, 0], [0.46, 100], [1.48, 100], [1.85, 0]], 80, 80);
        addBrushTrimMatte(c, wm, "WORDMARK_TRIM_MATTE",
            [[-740, 0], [-250, -50], [250, 50], [740, 0]],
            [[0,0],[-150,0],[-150,0],[-150,0]],
            [[150,0],[150,0],[150,0],[0,0]],
            360, 0.20, 0.72, 0);

        // Crisp tracked CTA tagline
        var cta = makeText(c, "SPEED IS MONEY  ·  GETOPTIMUM.XYZ", "Poppins-SemiBold", 24, [0.76, 0.78, 0.82], ParagraphJustification.CENTER_JUSTIFY, [540, 688, 0], 0.42, dur, true);
        animProp(cta.transform.opacity, [[0.42, 0], [0.68, 92], [1.48, 92], [1.85, 0]], 80, 80);

        return c;
    }

    // === 3. BUILD ALL 13 BEAT COMPOSITIONS & SEQUENCE EXACTLY TO 117.5 BPM TIMELINE ===
    var bA1 = buildBeatA(1); // 0.00 - 1.75
    var bB1 = buildBeatB(1); // 1.70 - 3.05
    var bC1 = buildBeatC(1); // 3.00 - 4.05
    var bD1 = buildBeatD(1); // 4.00 - 5.02
    var bE1 = buildBeatE(1); // 5.00 - 6.75
    var bF1 = buildBeatF(1); // 6.75 - 8.80

    var bA2 = buildBeatA(2); // 8.80 - 10.50
    var bB2 = buildBeatB(2); // 10.45 - 11.75
    var bC2 = buildBeatC(2); // 11.75 - 12.80
    var bD2 = buildBeatD(2); // 12.78 - 13.80
    var bE2 = buildBeatE(2); // 13.78 - 15.38
    var bF2 = buildBeatF(2); // 15.35 - 16.85

    var bOut = buildOutro(); // 16.85 - 18.70

    var seq = [
        [bA1, 0.00, 1.72],
        [bB1, 1.70, 3.02],
        [bC1, 3.00, 4.02],
        [bD1, 4.00, 5.02],
        [bE1, 5.00, 6.76],
        [bF1, 6.75, 8.82],

        [bA2, 8.80, 10.48],
        [bB2, 10.46, 11.76],
        [bC2, 11.75, 12.79],
        [bD2, 12.78, 13.79],
        [bE2, 13.78, 15.37],
        [bF2, 15.35, 16.86],

        [bOut, 16.85, 18.70]
    ];

    for (var qi = 0; qi < seq.length; qi++) {
        var l = main.layers.add(seq[qi][0]);
        l.startTime = seq[qi][1];
        l.inPoint = seq[qi][1];
        l.outPoint = seq[qi][2];
        l.motionBlur = true;
    }

    // === 4. BART_VFX 2026 LUXURY MICRO-TRANSITIONS + CINEMA FINISHING STACK ===
    // Micro-Transition #1: Directional Blur Shake on Sticker -> X/Twitter cuts
    addBartShakeTransition(main, 1.70, 125);
    addBartShakeTransition(main, 10.46, 125);
    // Micro-Transition #2: Horizontal Turbulent + ADD Light-Flash on Emoji DOF -> Caution Tape climaxes
    addBartLuxuryFlashStack(main, 6.75);
    addBartLuxuryFlashStack(main, 15.35);
    // Micro-Transition #3: Trending 2026 Split-Invert + Directional Shake on Cycle 1 -> Cycle 2 Loop Seam!
    addBartSplitInvertLoop(main, 8.80);
    // Micro-Transition #4: Luxury Flash Snap into Pure #000000 Outro
    addBartLuxuryFlashStack(main, 16.85);

    // Master Subtle Impact Beat-Sync Adjustment Layer (Optics pulse on key downbeats)
    var masterAdj = main.layers.addSolid([1, 1, 1], "MASTER_BEAT_PUNCH_FX", W, H, 1.0, DUR);
    masterAdj.adjustmentLayer = true;
    masterAdj.moveToBeginning();
    try {
        var opt = masterAdj.property("ADBE Effect Parade").addProperty("ADBE Optics Compensation");
        opt.property("ADBE Optics Compensation-0002").setValue(1); // Reverse Lens Distortion
        var fov = opt.property("ADBE Optics Compensation-0001");
        var hits = [0.00, 1.70, 3.00, 4.00, 5.00, 6.75, 8.80, 10.46, 11.75, 12.78, 13.78, 15.35];
        for (var hi = 0; hi < hits.length; hi++) {
            var ht = hits[hi];
            if (ht > 0.08) fov.setValueAtTime(ht - 0.08, 0);
            fov.setValueAtTime(ht, 22);
            fov.setValueAtTime(ht + 0.16, 0);
        }
    } catch (e) { logWarn("Optics err: " + e.toString()); }

    // Bart_VFX Cinema Finishing #1: Subtle Paper/Poster Overlay Texture (0.00s - 16.84s only, Outro stays pure OLED black!)
    if (aPaperTex) {
        var pTex = main.layers.add(aPaperTex);
        pTex.name = "CINEMA_PAPER_OVERLAY";
        pTex.blendingMode = BlendingMode.OVERLAY;
        pTex.transform.opacity.setValue(15);
        pTex.inPoint = 0;
        pTex.outPoint = 16.84;
        pTex.moveToBeginning();
    }

    // Bart_VFX Cinema Finishing #2: Inverted-Ellipse Feathered Radial Blur (Amount 2.5 — razor sharp center, prime-lens corners!)
    var radAdj = main.layers.addSolid([1, 1, 1], "CINEMA_EDGE_RADIAL_BLUR", W, H, 1.0, DUR);
    radAdj.adjustmentLayer = true;
    radAdj.inPoint = 0;
    radAdj.outPoint = 16.84;
    radAdj.moveToBeginning();
    try {
        var rb = radAdj.property("ADBE Effect Parade").addProperty("ADBE Radial Blur");
        rb.property("ADBE Radial Blur-0001").setValue(2.5);
        rb.property("ADBE Radial Blur-0003").setValue(2); // Zoom blur outward at corners
        var mEll = radAdj.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        mEll.inverted = true;
        var ell = new Shape();
        var rx = 440, ry = 440, cx = 540, cy = 540, k = 0.5522847;
        ell.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        ell.inTangents = [[-rx * k, 0], [0, -ry * k], [rx * k, 0], [0, ry * k]];
        ell.outTangents = [[rx * k, 0], [0, ry * k], [-rx * k, 0], [0, -ry * k]];
        ell.closed = true;
        mEll.property("ADBE Mask Shape").setValue(ell);
        mEll.property("ADBE Mask Feather").setValue([190, 190]);
    } catch (e) { logWarn("RadialBlur err: " + e.toString()); }

    // Open master composition live in AE viewer & save project cleanly
    try {
        main.openInViewer();
        main.time = 1.38;
    } catch (e) {}
    var outFile = new File(PROJ_PATH);
    app.project.save(outFile);

    return JSON.stringify({
        ok: true,
        comp: main.name,
        width: W,
        height: H,
        fps: FPS,
        duration: DUR,
        numComps: 14,
        projectPath: PROJ_PATH,
        warnings: warnings
    });
})();
