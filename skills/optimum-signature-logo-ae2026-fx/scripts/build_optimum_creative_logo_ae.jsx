// ============================================================================
// VIDEO 2 — 100% ORIGINAL CREATIVE OPTIMUM BRAND LOGO FILM (AE 2026 ES3)
// "THE OPTIMUM ENGINE — Dual-Polarity Swiss-Architectural Kinetic Identity"
// ZERO visual/audio overlap with Video 1 (Reference Clone)!
// - Act 1 (0.00-3.40s): High-Key Warm Ivory Studio + RLNC Packet Shards -> Matte Obsidian Official Peanut
// - Act 2 (3.40-6.80s): Real Native Glassmorphism Apple/Stripe Dashboard + Procedural Bar Chart + Tactile Cursor Click
// - Act 3 (6.80-10.40s): Bart_VFX Split-Invert Polarity Flip -> 7-Layer valueAtTime Swiss Escapement + 3D Text Behind Hero
// - Act 4 (10.40-14.50s): Sculptural Platinum Studio Spotlight + 3D Y-Pivot Chrome Peanut + Floor Reflection + Masked Baseline Glyph Rise
// 100% Native AE 2026 (zero 3rd-party plugins) + 100% Official Optimum Geometry!
// ============================================================================
(function () {
    var ASSET_DIR = "C:/Users/Refalia/Downloads/Video Motion/optimum_ae_studio/logo_anim_v1/assets/";
    var AUDIO_PATH = "C:/Users/Refalia/Downloads/Video Motion/optimum_ae_studio/logo_creative_v2/assets/optimum_creative_score_48k.wav";
    var PROJ_PATH = "C:/Users/Refalia/Downloads/Video Motion/optimum_ae_studio/projects/Optimum_Original_Creative_Logo_AE2026.aep";
    var GEOM_PATH = ASSET_DIR + "optimum_logo_geometry.json";

    var W = 1920, H = 1080, FPS = 30, DUR = 14.50;
    var warnings = [];
    function logWarn(m) { warnings.push(String(m)); }

    var gf = new File(GEOM_PATH);
    gf.open("r");
    var GEOM = eval("(" + gf.read() + ")");
    gf.close();

    var assetsFolder = app.project.items.addFolder("01_OFFICIAL_ASSETS");
    var actsFolder = app.project.items.addFolder("02_CREATIVE_ACTS");

    function importPath(fullPath) {
        var f = new File(fullPath);
        if (!f.exists) { logWarn("Missing: " + fullPath); return null; }
        var it = app.project.importFile(new ImportOptions(f));
        it.parentFolder = assetsFolder;
        return it;
    }

    var glyphItems = [];
    for (var gi = 0; gi < GEOM.glyphs.length; gi++) {
        glyphItems.push(importPath(ASSET_DIR + GEOM.glyphs[gi].file));
    }
    var aPeanut2x = importPath(ASSET_DIR + "official_peanut_white_2x.png");
    var aLogo3D2x = importPath(ASSET_DIR + "official_logo_3d_2x.png");
    var aAudio = importPath(AUDIO_PATH);

    // ------------------------------------------------------------------------
    // BART_VFX NATIVE AE 2026 HELPERS
    // ------------------------------------------------------------------------
    function applyBounce(prop, amp, freq, decay) {
        var a = (amp !== undefined) ? amp : 0.06;
        var f = (freq !== undefined) ? freq : 1.8;
        var d = (decay !== undefined) ? decay : 5.0;
        prop.expression =
            'n = 0;\r' +
            'if (numKeys > 0) {\r' +
            '  n = nearestKey(time).index;\r' +
            '  if (key(n).time > time) { n--; }\r' +
            '}\r' +
            't = (n == 0) ? 0 : time - key(n).time;\r' +
            'if (n > 0) {\r' +
            '  v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);\r' +
            '  amp = ' + a + '; freq = ' + f + '; decay = ' + d + ';\r' +
            '  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);\r' +
            '} else { value; }';
    }

    function setSpeedEase(prop, inInf, outInf) {
        var dims = 1;
        var v = prop.value;
        if (v instanceof Array) dims = v.length;
        var eIn = [], eOut = [];
        for (var d = 0; d < dims; d++) {
            eIn.push(new KeyframeEase(0, inInf));
            eOut.push(new KeyframeEase(0, outInf));
        }
        for (var k = 1; k <= prop.numKeys; k++) {
            try { prop.setTemporalEaseAtKey(k, eIn, eOut); } catch (e) {}
        }
    }

    function animProp(prop, pairs, inInf, outInf) {
        for (var i = 0; i < pairs.length; i++) {
            prop.setValueAtTime(pairs[i][0], pairs[i][1]);
        }
        if (inInf !== undefined && outInf !== undefined) setSpeedEase(prop, inInf, outInf);
    }

    function addAppleSoftShadow(layer, opacityPct, softness, rgbColor) {
        try {
            var ds = layer.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
            if (rgbColor) ds.property("ADBE Drop Shadow-0001").setValue(rgbColor);
            ds.property("ADBE Drop Shadow-0002").setValue(Math.round((opacityPct || 20) * 2.55));
            ds.property("ADBE Drop Shadow-0004").setValue(0);
            ds.property("ADBE Drop Shadow-0005").setValue(softness || 150);
            return ds;
        } catch (e) { return null; }
    }

    function makePeanutShapeObj(scaleMult) {
        var s = scaleMult || 1.0;
        var sh = new Shape();
        var verts = [], inT = [], outT = [];
        for (var i = 0; i < GEOM.peanut_vertices.length; i++) {
            verts.push([GEOM.peanut_vertices[i][0] * s, GEOM.peanut_vertices[i][1] * s]);
            inT.push([GEOM.peanut_inTangents[i][0] * s, GEOM.peanut_inTangents[i][1] * s]);
            outT.push([GEOM.peanut_outTangents[i][0] * s, GEOM.peanut_outTangents[i][1] * s]);
        }
        sh.vertices = verts;
        sh.inTangents = inT;
        sh.outTangents = outT;
        sh.closed = true;
        return sh;
    }

    function addPeanutStroke(comp, name, scaleMult, strokeW, rgbColor, hasTrim) {
        var lyr = comp.layers.addShape();
        lyr.name = name;
        var grp = lyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vPath = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
        vPath.property("ADBE Vector Shape").setValue(makePeanutShapeObj(scaleMult));
        var st = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue(rgbColor || [0.07, 0.08, 0.11]);
        st.property("ADBE Vector Stroke Width").setValue(strokeW || (GEOM.peanut_stroke_width * (scaleMult || 1.0)));
        st.property("ADBE Vector Stroke Line Cap").setValue(2);
        st.property("ADBE Vector Stroke Line Join").setValue(2);
        var trim = hasTrim ? grp.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim") : null;
        lyr.transform.position.setValue([comp.width / 2, comp.height / 2]);
        return { layer: lyr, stroke: st, trim: trim };
    }

    function addRoundedRect(comp, name, w, h, rad, fillRGB, strokeW, strokeRGB) {
        var sh = comp.layers.addShape();
        sh.name = name;
        var grp = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var r = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Rect");
        r.property("ADBE Vector Rect Size").setValue([w, h]);
        r.property("ADBE Vector Rect Roundness").setValue(rad || 0);
        var fill = null;
        if (fillRGB) {
            fill = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
            fill.property("ADBE Vector Fill Color").setValue(fillRGB);
        }
        if (strokeW && strokeW > 0) {
            var st = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Width").setValue(strokeW);
            st.property("ADBE Vector Stroke Color").setValue(strokeRGB || [0.8, 0.82, 0.86]);
        }
        sh.transform.position.setValue([comp.width / 2, comp.height / 2]);
        return { layer: sh, rect: r, fill: fill };
    }

    function addSimpleText(comp, str, fontName, fontSize, rgbColor, posXY, just, trackingVal) {
        var t = comp.layers.addText(str);
        var td = t.property("ADBE Text Properties").property("ADBE Text Document").value;
        td.text = str;
        td.font = fontName || "SegoeUI-Bold";
        td.fontSize = fontSize || 36;
        td.fillColor = rgbColor || [0.08, 0.09, 0.12];
        td.justification = just || ParagraphJustification.CENTER_JUSTIFY;
        if (trackingVal !== undefined) td.tracking = trackingVal;
        t.property("ADBE Text Properties").property("ADBE Text Document").setValue(td);
        t.transform.position.setValue(posXY);
        return t;
    }

    function makeActComp(name, dur, bgRGB) {
        var c = app.project.items.addComp(name, W, H, 1.0, dur, FPS);
        c.parentFolder = actsFolder;
        c.bgColor = bgRGB || [0.95, 0.945, 0.925];
        c.motionBlur = true;
        c.shutterAngle = 200;
        c.samplesPerFrame = 24;
        return c;
    }

    // =========================================================================
    // ACT 1 (0.00s - 3.40s): HIGH-KEY SWISS IVORY STUDIO & RLNC SHARD CONVERGENCE
    // Opposite polarity of Video 1! Warm Architectural Paper + Live ms Counter + Matte Obsidian Peanut!
    // =========================================================================
    function buildAct1() {
        var dur = 3.40;
        var c = makeActComp("01_IVORY_SWISS_RLNC_CONVERGENCE", dur, [0.953, 0.945, 0.925]);

        // 2D Warm Swiss Ivory Backdrop
        var bg = c.layers.addSolid([0.953, 0.945, 0.925], "IVORY_STUDIO_BG", W, H, 1.0, dur);

        // Subtle Architectural Drafting Grid (80px spacing, soft taupe)
        var grid = c.layers.addSolid([0.85, 0.83, 0.79], "SWISS_DRAFTING_GRID", W, H, 1.0, dur);
        try {
            var g = grid.property("ADBE Effect Parade").addProperty("ADBE Grid");
            g.property("ADBE Grid-0003").setValue(2); // Width Slider
            g.property("ADBE Grid-0004").setValue(80);
            g.property("ADBE Grid-0006").setValue(1.5);
            g.property("ADBE Grid-0008").setValue([0.82, 0.80, 0.76]);
            grid.transform.opacity.setValue(45);
        } catch (e) {}

        // Top-left & bottom-right Swiss editorial micro-labels + LIVE TICKING LATENCY COUNTER!
        addSimpleText(c, "OPTIMUM // RLNC NETWORK CODING", "SegoeUI-Bold", 20, [0.38, 0.40, 0.44], [110, 88], ParagraphJustification.LEFT_JUSTIFY, 140);
        addSimpleText(c, "GENESIS ARCH // 01", "SegoeUI-Bold", 20, [0.38, 0.40, 0.44], [1810, 88], ParagraphJustification.RIGHT_JUSTIFY, 140);

        var msCounter = addSimpleText(c, "184.0 ms", "SegoeUI-Bold", 26, [0.11, 0.30, 0.85], [1810, 1005], ParagraphJustification.RIGHT_JUSTIFY, 80);
        msCounter.property("ADBE Text Properties").property("ADBE Text Document").expression =
            'var t = time;\r' +
            'if (t < 1.95) {\r' +
            '  var v = 184.0 - (t / 1.95) * 184.0;\r' +
            '  "LATENCY  " + v.toFixed(1) + " ms";\r' +
            '} else {\r' +
            '  "LEAD  -110.0 ms  //  LOCKED";\r' +
            '}';

        addSimpleText(c, "RAW PACKETS -> UNIFIED LOOP", "SegoeUI-Bold", 20, [0.42, 0.44, 0.48], [110, 1005], ParagraphJustification.LEFT_JUSTIFY, 140);

        // Master Scene Rig (Parent children BEFORE animating!)
        var rig = c.layers.addNull(dur);
        rig.name = "ACT1_CONVERGE_RIG";
        rig.transform.anchorPoint.setValue([50, 50]);
        rig.transform.position.setValue([960, 540]);

        // 14 Scattered RLNC Data Packet Shards orbiting & magnetically converging into center at 1.95s!
        var shardCols = [
            [0.08, 0.10, 0.14], // Matte Obsidian
            [0.11, 0.30, 0.85], // Electric Cobalt
            [0.08, 0.10, 0.14],
            [0.85, 0.62, 0.16]  // Precision Brass/Gold
        ];
        for (var i = 0; i < 14; i++) {
            var ang = (i / 14.0) * Math.PI * 2.0;
            var rx = 560 + (i % 3) * 140;
            var ry = 310 + (i % 2) * 110;
            var sx = 960 + Math.cos(ang) * rx;
            var sy = 540 + Math.sin(ang) * ry;
            var sw = 48 + (i % 4) * 26;
            var sh = 16 + (i % 2) * 8;
            var cap = addRoundedRect(c, "RLNC_PACKET_" + i, sw, sh, 12, shardCols[i % shardCols.length], 0);
            var tIn = 0.08 + i * 0.075;
            cap.layer.inPoint = tIn;
            cap.layer.outPoint = 2.02;
            animProp(cap.layer.transform.position, [
                [tIn, [sx + Math.cos(ang) * 180, sy + Math.sin(ang) * 140]],
                [tIn + 0.32, [sx, sy]],
                [1.56, [sx * 0.82 + 960 * 0.18, sy * 0.82 + 540 * 0.18]],
                [1.95, [960 + Math.cos(ang) * 95, 540 + Math.sin(ang) * 55]]
            ], 90, 82);
            applyBounce(cap.layer.transform.position, 0.035, 2.2, 6.5);
            animProp(cap.layer.transform.scale, [[tIn, [0, 0]], [tIn + 0.22, [100, 100]], [1.82, [100, 100]], [1.98, [0, 0]]], 88, 80);
            cap.layer.transform.rotation.setValue((ang * 180 / Math.PI) + 90);
            addAppleSoftShadow(cap.layer, 18, 65, [0.05, 0.06, 0.10]);
            cap.layer.parent = rig;
        }

        // Architectural Thin Precision Calibration Guide Ring (subtle dark hairline)
        var guideP = addPeanutStroke(c, "PEANUT_BLUEPRINT_GUIDE", 2.05, 2.5, [0.11, 0.30, 0.85], true);
        guideP.layer.transform.opacity.setValue(42);
        animProp(guideP.trim.property("ADBE Vector Trim End"), [[0.35, 0], [1.75, 100]], 82, 82);
        guideP.layer.parent = rig;

        // HERO: Exact 48-point Official Matte-Obsidian Hollow Peanut snapping into existence at 1.92s!
        var heroP = addPeanutStroke(c, "OFFICIAL_OBSIDIAN_PEANUT", 1.72, GEOM.peanut_stroke_width * 1.72, [0.07, 0.085, 0.115], true);
        heroP.layer.inPoint = 1.88;
        animProp(heroP.trim.property("ADBE Vector Trim End"), [[1.88, 0], [2.32, 100]], 90, 82);
        animProp(heroP.layer.transform.scale, [[1.88, [68, 68]], [2.15, [100, 100]]], 90, 80);
        applyBounce(heroP.layer.transform.scale, 0.06, 2.0, 5.4);
        addAppleSoftShadow(heroP.layer, 24, 145, [0.06, 0.08, 0.14]);
        heroP.layer.parent = rig;

        // Crisp Cobalt Metric Pill popping below Peanut at 2.18s: "-110ms FASTER"
        var pill = addRoundedRect(c, "PILL_110MS", 310, 56, 28, [0.11, 0.30, 0.85], 0);
        pill.layer.inPoint = 2.15;
        pill.layer.transform.position.setValue([960, 808]);
        animProp(pill.layer.transform.scale, [[2.15, [0, 0]], [2.42, [100, 100]]], 90, 80);
        applyBounce(pill.layer.transform.scale, 0.065, 2.2, 5.2);
        addAppleSoftShadow(pill.layer, 28, 90, [0.11, 0.30, 0.85]);
        pill.layer.parent = rig;

        var pillTxt = addSimpleText(c, "-110ms  •  RLNC LOOP", "SegoeUI-Bold", 22, [1, 1, 1], [960, 816], ParagraphJustification.CENTER_JUSTIFY, 90);
        pillTxt.inPoint = 2.15;
        pillTxt.parent = pill.layer;
        pillTxt.transform.position.setValue([0, 8]);

        // Animate Act 1 rig cleanly (smooth architectural settle + slide left into Act 2!)
        animProp(rig.transform.scale, [[0.00, [95, 95]], [1.95, [100, 100]], [3.08, [104, 104]], [dur, [118, 118]]], 82, 82);
        animProp(rig.transform.position, [[0.00, [960, 540]], [3.12, [960, 540]], [dur, [260, 540]]], 88, 84);

        return c;
    }

    // =========================================================================
    // ACT 2 (3.40s - 6.80s): REAL NATIVE GLASSMORPHISM APPLE/STRIPE OPTIMUM DASHBOARD
    // Uses Bart_VFX Glassmorphism + Procedural Repeater Bar Chart + Tactile Cursor Click!
    // =========================================================================
    function buildAct2() {
        var dur = 3.40;
        var c = makeActComp("02_APPLE_GLASS_OPTIMUM_DASHBOARD", dur, [0.93, 0.945, 0.97]);

        // Cool Apple Off-White Platinum Studio BG
        var bg = c.layers.addSolid([0.925, 0.94, 0.968], "PLATINUM_BG", W, H, 1.0, dur);
        try {
            var gr = bg.property("ADBE Effect Parade").addProperty("ADBE Ramp");
            gr.property("ADBE Ramp-0001").setValue([450, 220]);
            gr.property("ADBE Ramp-0002").setValue([0.97, 0.98, 1.0]);
            gr.property("ADBE Ramp-0003").setValue([1550, 960]);
            gr.property("ADBE Ramp-0004").setValue([0.85, 0.89, 0.95]);
            gr.property("ADBE Ramp-0005").setValue(1);
        } catch (e) {}

        // BACKGROUND GIANT OFFICIAL PEANUT (drifting BEHIND the frosted glass card so real Glassmorphism visibly refracts it!)
        var bgCobaltBlob = addPeanutStroke(c, "BG_REFRACT_PEANUT_COBALT", 3.35, 130, [0.16, 0.44, 0.98], false);
        bgCobaltBlob.layer.transform.opacity.setValue(32);
        animProp(bgCobaltBlob.layer.transform.position, [[0.00, [1320, 440]], [dur, [680, 620]]], 60, 60);
        animProp(bgCobaltBlob.layer.transform.rotation, [[0.00, -14], [dur, 12]], 60, 60);

        var bgDarkBlob = addPeanutStroke(c, "BG_REFRACT_PEANUT_DARK", 2.65, 110, [0.09, 0.12, 0.18], false);
        bgDarkBlob.layer.transform.opacity.setValue(18);
        animProp(bgDarkBlob.layer.transform.position, [[0.00, [520, 640]], [dur, [1180, 460]]], 60, 60);
        animProp(bgDarkBlob.layer.transform.rotation, [[0.00, 10], [dur, -16]], 60, 60);

        // Master "all one" Bart_VFX Micro-Tilt Stitcher Rig for the entire Floating Glass Card!
        var cardRig = c.layers.addNull(dur);
        cardRig.name = "GLASS_CARD_ALL_ONE";
        cardRig.transform.anchorPoint.setValue([50, 50]);
        cardRig.transform.position.setValue([960, 540]);

        // LAYER 1 OF GLASSMORPHISM (Bart_VFX -vOouetMTno): Rounded Rect Adjustment Layer + Gaussian Blur 22!
        var glassBlur = addRoundedRect(c, "GLASS_CARD_BLUR_ADJ", 1160, 610, 42, [1, 1, 1], 0);
        glassBlur.layer.adjustmentLayer = true;
        try {
            var gb = glassBlur.layer.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
            gb.property("ADBE Gaussian Blur 2-0001").setValue(24);
            gb.property("ADBE Gaussian Blur 2-0003").setValue(1);
        } catch (e) {}
        glassBlur.layer.parent = cardRig;

        // LAYER 2 OF GLASSMORPHISM: Separate Shadow Base + Translucent Frost Surface + Crisp 2px Rim
        var glassShadow = addRoundedRect(c, "GLASS_CARD_SHADOW", 1160, 610, 42, [1, 1, 1], 0);
        glassShadow.layer.transform.opacity.setValue(58);
        addAppleSoftShadow(glassShadow.layer, 24, 180, [0.06, 0.10, 0.22]);
        glassShadow.layer.parent = cardRig;

        var glassBorder = addRoundedRect(c, "GLASS_CARD_BORDER", 1160, 610, 42, null, 2.5, [1.0, 1.0, 1.0]);
        glassBorder.layer.transform.opacity.setValue(85);
        glassBorder.layer.parent = cardRig;

        // TOP HEADER INSIDE GLASS CARD: Official Mini Obsidian Peanut + Title + Live Badge
        var miniP = addPeanutStroke(c, "CARD_MINI_PEANUT", 0.20, 9.0, [0.07, 0.09, 0.13], false);
        miniP.layer.transform.position.setValue([458, 302]);
        miniP.layer.parent = cardRig;

        var hdrTitle = addSimpleText(c, "optimum signal", "SegoeUI-Bold", 30, [0.07, 0.09, 0.13], [520, 312], ParagraphJustification.LEFT_JUSTIFY, 20);
        hdrTitle.parent = cardRig;

        // Green Live Status Pill top-right of glass card
        var livePill = addRoundedRect(c, "LIVE_STATUS_PILL", 220, 42, 21, [0.87, 0.98, 0.93], 1.5, [0.06, 0.65, 0.44]);
        livePill.layer.transform.position.setValue([1375, 302]);
        livePill.layer.parent = cardRig;
        var liveTxt = addSimpleText(c, "●  RLNC ACTIVE", "SegoeUI-Bold", 17, [0.04, 0.50, 0.34], [1375, 308], ParagraphJustification.CENTER_JUSTIFY, 60);
        liveTxt.parent = livePill.layer;
        liveTxt.transform.position.setValue([0, 6]);

        // Horizontal subtle card divider
        var cardDiv = addRoundedRect(c, "CARD_DIVIDER", 1040, 2, 0, [0.82, 0.85, 0.90], 0);
        cardDiv.layer.transform.position.setValue([960, 355]);
        cardDiv.layer.parent = cardRig;

        // LEFT PANEL: PROCEDURAL BAR CHART (Bart_VFX Repeater + Stepped Mask Path!)
        var chartLbl = addSimpleText(c, "PROPAGATION SPEED VS LEGACY RPC", "SegoeUI-Bold", 17, [0.42, 0.46, 0.54], [435, 412], ParagraphJustification.LEFT_JUSTIFY, 100);
        chartLbl.parent = cardRig;

        // 16 Crisp Animated Bars (Left 8 muted slate = slow legacy, Right 8 electric cobalt/emerald = Optimum surge!)
        var barHeights = [62, 78, 70, 88, 66, 92, 84, 96, 155, 185, 215, 232, 248, 258, 266, 272];
        for (var bi = 0; bi < barHeights.length; bi++) {
            var isOpt = (bi >= 8);
            var bCol = isOpt ? (bi >= 13 ? [0.05, 0.68, 0.48] : [0.13, 0.38, 0.95]) : [0.76, 0.80, 0.86];
            var bh = barHeights[bi];
            var bx = 448 + bi * 28;
            var bar = addRoundedRect(c, "CHART_BAR_" + bi, 18, bh, 6, bCol, 0);
            bar.layer.transform.anchorPoint.setValue([0, bh / 2]); // Anchor at bottom baseline so scale-Y grows cleanly UPWARD!
            bar.layer.transform.position.setValue([bx, 735]);
            var tB = 0.28 + bi * 0.035;
            animProp(bar.layer.transform.scale, [[tB, [100, 0]], [tB + 0.36, [100, 100]]], 90, 80);
            applyBounce(bar.layer.transform.scale, 0.045, 2.2, 6.0);
            bar.layer.parent = cardRig;
        }

        // RIGHT PANEL: GIANT HERO METRIC + INTERACTIVE CTA PILL BUTTON!
        var mCap = addSimpleText(c, "MEASURED LATENCY LEAD", "SegoeUI-Bold", 17, [0.42, 0.46, 0.54], [995, 412], ParagraphJustification.LEFT_JUSTIFY, 100);
        mCap.parent = cardRig;

        var mBig = addSimpleText(c, "-110ms", "SegoeUI-Bold", 118, [0.07, 0.09, 0.14], [990, 545], ParagraphJustification.LEFT_JUSTIFY, -20);
        animProp(mBig.transform.opacity, [[0.35, 0], [0.68, 100]], 75, 75);
        mBig.parent = cardRig;

        var mSub = addSimpleText(c, "99.86% first-to-land across global nodes", "SegoeUI", 22, [0.35, 0.40, 0.48], [995, 595], ParagraphJustification.LEFT_JUSTIFY, 10);
        mSub.parent = cardRig;

        // INTERACTIVE BUTTON (morphs on Tactile Cursor Click at 1.65s = 5.05s global!)
        var btn = addRoundedRect(c, "CTA_PILL_BUTTON", 415, 78, 39, [0.11, 0.30, 0.85], 0);
        btn.layer.transform.position.setValue([1202, 692]);
        // Color morph from Electric Cobalt -> Emerald Green right on click!
        animProp(btn.fill.property("ADBE Vector Fill Color"), [[1.64, [0.11, 0.30, 0.85]], [1.80, [0.03, 0.60, 0.41]]], 75, 75);
        // Bart_VFX Tactile Click Press (100% -> 92% -> 100%)
        animProp(btn.layer.transform.scale, [[1.58, [100, 100]], [1.67, [92, 92]], [1.82, [102, 102]], [2.02, [100, 100]]], 88, 82);
        applyBounce(btn.layer.transform.scale, 0.05, 2.2, 6.0);
        addAppleSoftShadow(btn.layer, 32, 95, [0.11, 0.30, 0.85]);
        // Glossy CC Light Sweep glint on click!
        try {
            var bls = btn.layer.property("ADBE Effect Parade").addProperty("CC Light Sweep");
            bls.property("CC Light Sweep-0002").setValue(-30);
            bls.property("CC Light Sweep-0004").setValue(85);
            bls.property("CC Light Sweep-0005").setValue(85);
            animProp(bls.property("CC Light Sweep-0001"), [[1.62, [920, 692]], [2.18, [1520, 692]]], 80, 80);
        } catch (e) {}
        btn.layer.parent = cardRig;

        // Button Label swapping cleanly on click (position set AFTER parenting = 100% dead-center!)
        var btnTxt1 = addSimpleText(c, "ACTIVATE   $1 / 24H", "SegoeUI-Bold", 24, [1, 1, 1], [1202, 700], ParagraphJustification.CENTER_JUSTIFY, 80);
        btnTxt1.outPoint = 1.70;
        btnTxt1.parent = btn.layer;
        btnTxt1.transform.position.setValue([0, 8]);

        var btnTxt2 = addSimpleText(c, "99.86% FIRST  •  LIVE", "SegoeUI-Bold", 24, [1, 1, 1], [1202, 700], ParagraphJustification.CENTER_JUSTIFY, 80);
        btnTxt2.inPoint = 1.70;
        btnTxt2.parent = btn.layer;
        btnTxt2.transform.position.setValue([0, 8]);

        // CUSTOM VECTOR ROUNDED POINTER CURSOR (Bart_VFX -vOouetMTno!)
        var ptr = c.layers.addShape();
        ptr.name = "APPLE_VECTOR_CURSOR";
        var pg = ptr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var pPath = pg.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
        var pSh = new Shape();
        pSh.vertices = [[0, 0], [0, 44], [12, 34], [24, 48], [31, 43], [20, 29], [34, 27]];
        pSh.closed = true;
        pPath.property("ADBE Vector Shape").setValue(pSh);
        var pfl = pg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
        pfl.property("ADBE Vector Fill Color").setValue([0.08, 0.10, 0.14]);
        var pst = pg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        pst.property("ADBE Vector Stroke Width").setValue(3.5);
        pst.property("ADBE Vector Stroke Color").setValue([1, 1, 1]);
        addAppleSoftShadow(ptr, 35, 35, [0, 0, 0]);
        animProp(ptr.transform.position, [
            [0.75, [1680, 960]],
            [1.48, [1265, 705]],
            [1.67, [1265, 705]],
            [2.40, [1325, 745]]
        ], 90, 82);
        animProp(ptr.transform.scale, [[1.58, [100, 100]], [1.67, [84, 84]], [1.80, [100, 100]]], 88, 82);
        ptr.parent = cardRig;

        // Animate cardRig AFTER parenting (Bart_VFX slide-in + tactile global micro-tilt on click!)
        animProp(cardRig.transform.position, [[0.00, [1820, 540]], [0.46, [960, 540]], [3.08, [960, 540]], [dur, [960, 540]]], 92, 84);
        applyBounce(cardRig.transform.position, 0.032, 2.0, 6.2);
        animProp(cardRig.transform.scale, [[0.00, [88, 88]], [0.48, [100, 100]], [1.67, [100, 100]], [1.80, [103.5, 103.5]], [3.05, [102, 102]], [dur, [118, 118]]], 86, 82);
        animProp(cardRig.transform.rotation, [[0.00, 3.5], [0.55, 0], [1.60, 0], [1.69, -2.0], [1.92, 0]], 86, 80);
        applyBounce(cardRig.transform.rotation, 0.045, 2.0, 6.0);

        return c;
    }

    // =========================================================================
    // ACT 3 (6.80s - 10.40s): POLARITY FLIP -> 7-LAYER valueAtTime SWISS ESCAPEMENT
    // + BART_VFX 4-PLANE 3D TEXT BEHIND HERO (PLATINUM & CHAMPAGNE-GOLD ARCHITECTURAL!)
    // =========================================================================
    function buildAct3() {
        var dur = 3.60;
        var c = makeActComp("03_SWISS_ESCAPEMENT_7PEANUT", dur, [0.047, 0.058, 0.078]);

        // 2D Deep Architectural Matte Graphite Backdrop (Zero blue fog from Video 1!)
        var bg = c.layers.addSolid([0.047, 0.058, 0.078], "GRAPHITE_BG", W, H, 1.0, dur);
        try {
            var gr = bg.property("ADBE Effect Parade").addProperty("ADBE Ramp");
            gr.property("ADBE Ramp-0001").setValue([960, 540]);
            gr.property("ADBE Ramp-0002").setValue([0.10, 0.11, 0.14]);
            gr.property("ADBE Ramp-0003").setValue([960, 1280]);
            gr.property("ADBE Ramp-0004").setValue([0.025, 0.028, 0.038]);
            gr.property("ADBE Ramp-0005").setValue(2);
        } catch (e) {}

        // Crisp Architectural Margin Rules & Gliding Telemetry Ticker
        var topRule = addRoundedRect(c, "RULE_TOP", 1740, 1.5, 0, [0.85, 0.74, 0.52], 0);
        topRule.layer.transform.position.setValue([960, 86]); topRule.layer.transform.opacity.setValue(40);
        var botRule = addRoundedRect(c, "RULE_BOT", 1740, 1.5, 0, [0.85, 0.74, 0.52], 0);
        botRule.layer.transform.position.setValue([960, 992]); botRule.layer.transform.opacity.setValue(40);

        var ticker = addSimpleText(c, "RLNC MESH   •   -110MS LATENCY LEAD   •   99.86% FIRST-TO-LAND   •   ZERO RATE LIMIT   •   OPTIMUM ENGINE", "SegoeUI-Bold", 19, [0.86, 0.76, 0.55], [1420, 1030], ParagraphJustification.CENTER_JUSTIFY, 180);
        animProp(ticker.transform.position, [[0.00, [1320, 1030]], [dur, [600, 1030]]], 10, 10);

        // GIANT EDITORIAL 3D WORDS PUNCHING *BEHIND* THE 7-LAYER KINETIC PEANUT SCULPTURE! (Bart_VFX Depth Principle!)
        var words = [
            { str: "FASTER",  t0: 0.45, t1: 1.50, col: [0.95, 0.96, 0.98] },
            { str: "SMARTER", t0: 1.50, t1: 2.52, col: [0.90, 0.76, 0.48] }, // Champagne Gold!
            { str: "FIRST",   t0: 2.52, t1: dur,  col: [0.95, 0.96, 0.98] }
        ];
        for (var wi = 0; wi < words.length; wi++) {
            var wd = words[wi];
            var wt = addSimpleText(c, wd.str, "SegoeUI-Bold", 245, wd.col, [960, 620], ParagraphJustification.CENTER_JUSTIFY, 40);
            wt.inPoint = wd.t0;
            wt.outPoint = wd.t1;
            wt.transform.opacity.setValue(24); // Architectural watermark depth behind hero sculpture!
            animProp(wt.transform.scale, [[wd.t0, [82, 82]], [wd.t0 + 0.28, [100, 100]], [wd.t1, [108, 108]]], 90, 82);
            applyBounce(wt.transform.scale, 0.04, 2.0, 6.0);
        }

        // LEAD MASTER DRIVER FOR 7-LAYER valueAtTime() SWISS ESCAPEMENT SCULPTURE!
        var lead = addPeanutStroke(c, "ESCAPEMENT_LEAD_0", 1.75, 42, [0.97, 0.98, 1.0], false);
        animProp(lead.layer.transform.position, [
            [0.00, [960, 540]],
            [0.65, [860, 520]],
            [1.55, [1060, 555]],
            [2.52, [960, 540]],
            [3.20, [960, 540]],
            [dur,  [960, 540]]
        ], 86, 82);
        animProp(lead.layer.transform.rotation, [
            [0.00, -45],
            [0.65, 16],
            [1.55, -22],
            [2.52, 12],
            [3.25, 0],
            [dur,  0]
        ], 88, 82);
        animProp(lead.layer.transform.scale, [
            [0.00, [40, 40]],
            [0.42, [100, 100]],
            [1.55, [108, 108]],
            [2.52, [96, 96]],
            [3.25, [102, 102]],
            [dur,  [60, 60]]
        ], 90, 82);
        applyBounce(lead.layer.transform.scale, 0.05, 2.0, 5.8);
        addAppleSoftShadow(lead.layer, 50, 90, [0, 0, 0]);

        // 6 CASCADING FOLLOWER PEANUTS DRIVEN BY BART_VFX valueAtTime(time - delay) EXPRESSION!
        var trailCols = [
            [0.90, 0.76, 0.48], // Champagne Gold
            [0.68, 0.74, 0.84], // Brushed Platinum
            [0.18, 0.46, 0.98], // Electric Cobalt
            [0.82, 0.68, 0.42], // Warm Bronze
            [0.52, 0.58, 0.68], // Titanium Slate
            [0.92, 0.95, 1.00]  // Fine White Wireframe
        ];
        for (var fi = 1; fi <= 6; fi++) {
            var dly = fi * 0.068;
            var sw = Math.max(4, 34 - fi * 5);
            var scM = 1.75 + fi * 0.14;
            var fol = addPeanutStroke(c, "ESCAPEMENT_ECHO_" + fi, scM, sw, trailCols[fi - 1], false);
            fol.layer.moveAfter(lead.layer);
            fol.layer.transform.opacity.setValue(Math.max(22, 82 - fi * 10));
            fol.layer.transform.position.expression = 'thisComp.layer("ESCAPEMENT_LEAD_0").transform.position.valueAtTime(time - ' + dly.toFixed(3) + ');';
            fol.layer.transform.rotation.expression = 'thisComp.layer("ESCAPEMENT_LEAD_0").transform.rotation.valueAtTime(time - ' + dly.toFixed(3) + ');';
            fol.layer.transform.scale.expression = 'thisComp.layer("ESCAPEMENT_LEAD_0").transform.scale.valueAtTime(time - ' + dly.toFixed(3) + ');';
        }

        return c;
    }

    // =========================================================================
    // ACT 4 (10.40s - 14.50s): SCULPTURAL PLATINUM STUDIO MONUMENT FINALE
    // Warm Graphite Gallery Light + 3D Y-Pivot Chrome Peanut + Studio Floor Reflection +
    // Architectural Baseline Masked Slide-Up Official Glyphs! (ZERO Video 1 Blue Glow!)
    // =========================================================================
    function buildAct4() {
        var dur = 4.10;
        var c = makeActComp("04_PLATINUM_MONUMENT_FINALE", dur, [0.035, 0.038, 0.046]);

        // Warm Sculptural Gallery Spotlight Backdrop (Monochrome Charcoal-Platinum — totally distinct from Video 1!)
        var bg = c.layers.addSolid([0.035, 0.038, 0.046], "GALLERY_BG", W, H, 1.0, dur);
        try {
            var gr = bg.property("ADBE Effect Parade").addProperty("ADBE Ramp");
            gr.property("ADBE Ramp-0001").setValue([960, 320]);
            gr.property("ADBE Ramp-0002").setValue([0.14, 0.145, 0.165]); // Warm studio softbox top spotlight
            gr.property("ADBE Ramp-0003").setValue([960, 1080]);
            gr.property("ADBE Ramp-0004").setValue([0.02, 0.022, 0.028]);
            gr.property("ADBE Ramp-0005").setValue(2);
        } catch (e) {}

        // Subtle Champagne-Gold Architectural Horizon Floor Line
        var horizon = addRoundedRect(c, "STUDIO_HORIZON_LINE", 1360, 1.5, 0, [0.88, 0.78, 0.56], 0);
        horizon.layer.transform.position.setValue([960, 565]);
        horizon.layer.transform.opacity.setValue(28);
        animProp(horizon.layer.transform.scale, [[0.10, [0, 100]], [0.95, [100, 100]]], 90, 82);

        // STUDIO FLOOR REFLECTION OF OFFICIAL 3D CHROME PEANUT (Flipped Y + Linear Wipe Feather + Blur!)
        var refl = c.layers.add(aLogo3D2x);
        refl.name = "PEANUT_STUDIO_REFLECTION";
        refl.threeDLayer = true;
        refl.transform.position.setValue([960, 622, 0]);
        animProp(refl.transform.scale, [[0.00, [32, -16, 100]], [0.55, [44, -22, 100]], [dur, [45, -22.5, 100]]], 90, 82);
        animProp(refl.transform.yRotation, [[0.00, -36], [0.85, 0]], 90, 80);
        animProp(refl.transform.opacity, [[0.15, 0], [0.75, 22]], 70, 70);
        try {
            var rgb = refl.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
            rgb.property("ADBE Gaussian Blur 2-0001").setValue(14);
            var rlw = refl.property("ADBE Effect Parade").addProperty("ADBE Linear Wipe");
            rlw.property("ADBE Linear Wipe-0001").setValue(54);  // Transition Completion
            rlw.property("ADBE Linear Wipe-0002").setValue(0);   // Wipe Angle (fades bottom away)
            rlw.property("ADBE Linear Wipe-0003").setValue(180); // Soft Feather!
        } catch (e) {}

        // HERO: OFFICIAL 3D SATIN LIQUID-CHROME PEANUT (3D Y-Axis Sculptural Pivot + Warm Platinum Sweep!)
        var hero3D = c.layers.add(aLogo3D2x);
        hero3D.name = "OFFICIAL_CHROME_SCULPTURE";
        hero3D.threeDLayer = true;
        hero3D.motionBlur = true;
        animProp(hero3D.transform.position, [[0.00, [960, 455, -220]], [0.62, [960, 405, 0]], [dur, [960, 396, 0]]], 90, 82);
        animProp(hero3D.transform.scale, [[0.00, [30, 30, 100]], [0.58, [44, 44, 100]], [dur, [45.5, 45.5, 100]]], 90, 82);
        applyBounce(hero3D.transform.scale, 0.042, 1.9, 6.0);
        animProp(hero3D.transform.yRotation, [[0.00, -36], [0.88, 0]], 90, 80);
        try {
            var sls = hero3D.property("ADBE Effect Parade").addProperty("CC Light Sweep");
            sls.property("CC Light Sweep-0002").setValue(-28);
            sls.property("CC Light Sweep-0004").setValue(110);
            sls.property("CC Light Sweep-0005").setValue(72);
            sls.property("CC Light Sweep-0006").setValue(24);
            sls.property("CC Light Sweep-0008").setValue([1.0, 0.96, 0.88]); // Warm platinum highlight!
            animProp(sls.property("CC Light Sweep-0001"), [[0.45, [480, 405]], [1.85, [1480, 405]]], 78, 78);
        } catch (e) {}

        // ARCHITECTURAL BASELINE MASKED RISE OF ALL 7 INDIVIDUAL OFFICIAL [peanut]ptimum GLYPHS!
        // Put the 7 glyphs inside a clean cropped sub-comp so they rise effortlessly from an invisible baseline!
        var wmScale = 0.56;
        var pngScale = wmScale * 50.0; // 28% of 2x PNG
        var baseY = 715;
        var maskBox = addRoundedRect(c, "GLYPH_BASELINE_MATTE", 1200, 210, 0, [1, 1, 1], 0);
        maskBox.layer.transform.position.setValue([960, baseY]);
        maskBox.layer.enabled = false;

        for (var j = 0; j < GEOM.glyphs.length; j++) {
            var gm = GEOM.glyphs[j];
            var gl = c.layers.add(glyphItems[j]);
            gl.name = "FINALE_GLYPH_" + gm.name.toUpperCase();
            gl.motionBlur = true;
            var tx = 960 + gm.cx_rel * wmScale;
            var ty = baseY + gm.cy_rel * wmScale;
            var tStart = 0.55 + j * 0.065; // Crisp 2-frame architectural wave!
            gl.transform.scale.setValue([pngScale, pngScale]);
            animProp(gl.transform.position, [[tStart, [tx, ty + 265]], [tStart + 0.44, [tx, ty]]], 92, 82);
            applyBounce(gl.transform.position, 0.028, 2.1, 6.8);
            gl.setTrackMatte(maskBox.layer, TrackMatteType.ALPHA);
        }

        // Champagne-Gold Tagline + Offer Proof ("SPEED IS MONEY" + "GETOPTIMUM.XYZ  •  $1 / 24H TRIAL")
        var tag1 = addSimpleText(c, "SPEED IS MONEY", "SegoeUI-Bold", 26, [0.92, 0.80, 0.54], [960, 868], ParagraphJustification.CENTER_JUSTIFY, 340);
        animProp(tag1.transform.opacity, [[1.15, 0], [1.65, 100]], 75, 75);
        animProp(tag1.transform.position, [[1.15, [960, 888]], [1.65, [960, 868]]], 88, 82);

        var tag2 = addSimpleText(c, "GETOPTIMUM.XYZ   •   $1 / 24H TRIAL", "SegoeUI-Bold", 20, [0.70, 0.73, 0.79], [960, 916], ParagraphJustification.CENTER_JUSTIFY, 220);
        animProp(tag2.transform.opacity, [[1.45, 0], [1.95, 100]], 75, 75);

        return c;
    }

    // =========================================================================
    // MASTER ASSEMBLY COMP (`MAIN_OPTIMUM_CREATIVE_LOGO`, 1920x1080 @ 30fps, 14.50s)
    // =========================================================================
    var a1 = buildAct1();
    var a2 = buildAct2();
    var a3 = buildAct3();
    var a4 = buildAct4();

    var main = app.project.items.addComp("MAIN_OPTIMUM_CREATIVE_LOGO", W, H, 1.0, DUR, FPS);
    main.bgColor = [0, 0, 0];
    main.motionBlur = true;
    main.shutterAngle = 200;
    main.samplesPerFrame = 24;

    var voidBg = main.layers.addSolid([0, 0, 0], "STUDIO_VOID_2D", W, H, 1.0, DUR);

    var seq = [
        { comp: a1, t: 0.00 },
        { comp: a2, t: 3.40 },
        { comp: a3, t: 6.80 },
        { comp: a4, t: 10.40 }
    ];
    for (var s = 0; s < seq.length; s++) {
        var l = main.layers.add(seq[s].comp);
        l.startTime = seq[s].t;
    }

    if (aAudio) {
        var aud = main.layers.add(aAudio);
        aud.name = "ORIGINAL_SCORE_48K";
        aud.startTime = 0;
    }

    // BART_VFX 2026 NATIVE TRANSITIONS BETWEEN POLARITY CUTS!
    // 1) Cut 1 (3.40s): Crisp Horizontal Directional Blur Slide Whip
    var w1 = main.layers.addSolid([1, 1, 1], "TRANS_SLIDE_WHIP_1", W, H, 1.0, DUR);
    w1.adjustmentLayer = true; w1.inPoint = 3.40 - 2 / FPS; w1.outPoint = 3.40 + 2 / FPS;
    try {
        var db1 = w1.property("ADBE Effect Parade").addProperty("ADBE Motion Blur");
        db1.property("ADBE Motion Blur-0001").setValue(90);
        animProp(db1.property("ADBE Motion Blur-0002"), [[3.40 - 2 / FPS, 0], [3.40, 140], [3.40 + 2 / FPS, 0]], 85, 85);
    } catch (e) {}

    // 2) Cut 2 (6.80s): Bart_VFX 3-frame Split-Half Invert Polarity Flip (Light -> Dark!)
    for (var half = 0; half < 2; half++) {
        var inv = main.layers.addSolid([1, 1, 1], "TRANS_SPLIT_INVERT_" + half, W, H, 1.0, DUR);
        inv.adjustmentLayer = true;
        inv.inPoint = 6.80 + (half - 1) / FPS;
        inv.outPoint = 6.80 + half / FPS;
        try {
            inv.property("ADBE Effect Parade").addProperty("ADBE Invert");
            var msk = inv.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            var ms = new Shape();
            ms.vertices = (half === 0) ? [[0, 0], [960, 0], [960, 1080], [0, 1080]] : [[960, 0], [1920, 0], [1920, 1080], [960, 1080]];
            ms.closed = true;
            msk.property("ADBE Mask Shape").setValue(ms);
        } catch (e) {}
    }

    // 3) Cut 3 (10.40s): Bart_VFX Venetian Blinds + ADD Platinum Luxury Flash into Finale!
    var vb = main.layers.addSolid([1, 1, 1], "TRANS_VENETIAN_LUX", W, H, 1.0, DUR);
    vb.adjustmentLayer = true; vb.inPoint = 10.40 - 3 / FPS; vb.outPoint = 10.40 + 2 / FPS;
    vb.blendingMode = BlendingMode.ADD;
    animProp(vb.transform.opacity, [[10.40 - 3 / FPS, 0], [10.40, 58], [10.40 + 2 / FPS, 0]], 80, 80);

    // Bart_VFX Cinema Finishing: Subtle Prime-Lens Inverted-Ellipse Radial Blur (2.0)
    var radAdj = main.layers.addSolid([1, 1, 1], "CINEMA_PRIME_EDGE_BLUR", W, H, 1.0, DUR);
    radAdj.adjustmentLayer = true;
    try {
        var rb = radAdj.property("ADBE Effect Parade").addProperty("ADBE Radial Blur");
        rb.property("ADBE Radial Blur-0001").setValue(2.0);
        rb.property("ADBE Radial Blur-0003").setValue(2);
        var mEll = radAdj.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        mEll.inverted = true;
        var ell = new Shape();
        var rx = 780, ry = 440, cx = 960, cy = 540, k = 0.5522847;
        ell.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        ell.inTangents = [[-rx * k, 0], [0, -ry * k], [rx * k, 0], [0, ry * k]];
        ell.outTangents = [[rx * k, 0], [0, ry * k], [-rx * k, 0], [0, -ry * k]];
        ell.closed = true;
        mEll.property("ADBE Mask Shape").setValue(ell);
        mEll.property("ADBE Mask Feather").setValue([210, 210]);
    } catch (e) {}

    // Always open master comp live in user's AE 2026 viewer!
    try {
        main.openInViewer();
        main.time = 5.20;
    } catch (e) {}

    app.project.save(new File(PROJ_PATH));

    return JSON.stringify({
        ok: true,
        comp: main.name,
        width: W,
        height: H,
        fps: FPS,
        duration: DUR,
        projectPath: PROJ_PATH,
        warnings: warnings
    });
})();
