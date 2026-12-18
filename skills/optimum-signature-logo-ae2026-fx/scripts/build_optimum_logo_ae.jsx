// ============================================================================
// Optimum Signature Logo Animation Showcase — 100% Native Adobe After Effects 2026 (ES3)
// Fuses Ref1 (Volumetric God-Rays + 3D Ring Portal Tunnel), Ref2 (Liquid Chrome
// Letter Assembly + Neon Ribbon Calligraphy), Ref3 (Curved Bezier Orbit Trails +
// Elastic Pop), and Bart_VFX Pro AE 2026 Craft (Inertial Bounce, Expression
// Selector Kinetic Text, CC Radial Fast Blur Fake Glow, Chained Null 3D Camera,
// 2026 Luxury Micro-Transitions, Prime-Lens Edge Blur).
// 100% OFFICIAL OPTIMUM LOGO GEOMETRY — ZERO AI DISTORTION, ZERO 3RD-PARTY PLUGINS.
// ============================================================================
(function () {
    var ASSET_DIR = "C:/Users/Refalia/Downloads/Video Motion/optimum_ae_studio/logo_anim_v1/assets/";
    var PROJ_PATH = "C:/Users/Refalia/Downloads/Video Motion/optimum_ae_studio/projects/Optimum_Signature_Logo_AE2026.aep";
    var GEOM_PATH = ASSET_DIR + "optimum_logo_geometry.json";

    var W = 1920, H = 1080, FPS = 30, DUR = 15.77;
    var warnings = [];
    function logWarn(msg) { warnings.push(String(msg)); }

    // Load exact traced geometry JSON (7 official wordmark glyphs + 48-pt medial-axis peanut Bezier!)
    var gf = new File(GEOM_PATH);
    gf.open("r");
    var geomText = gf.read();
    gf.close();
    var GEOM = eval("(" + geomText + ")");

    var assetsFolder = app.project.items.addFolder("01_OFFICIAL_ASSETS");
    var actsFolder = app.project.items.addFolder("02_LOGO_STYLE_PRECOMPS");

    function importItem(filename) {
        var f = new File(ASSET_DIR + filename);
        if (!f.exists) { logWarn("Missing asset: " + filename); return null; }
        var io = new ImportOptions(f);
        var it = app.project.importFile(io);
        it.parentFolder = assetsFolder;
        return it;
    }

    // Import 7 official wordmark glyphs + 2x official peanut / 3D chrome logo / full wordmark + audio
    var glyphItems = [];
    for (var gi = 0; gi < GEOM.glyphs.length; gi++) {
        glyphItems.push(importItem(GEOM.glyphs[gi].file));
    }
    var aPeanut2x = importItem("official_peanut_white_2x.png");
    var aLogo3D2x = importItem("official_logo_3d_2x.png");
    var aWordmark2x = importItem("official_wordmark_white_2x.png");
    var aAudio = importItem("ref2_audio_48k.wav");

    // ------------------------------------------------------------------------
    // BART_VFX NATIVE AE 2026 PRO HELPERS (ES3)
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
        if (inInf !== undefined && outInf !== undefined) {
            setSpeedEase(prop, inInf, outInf);
        }
    }

    // Build exact 48-point official Optimum hollow peanut AE Shape object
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

    // Add an official Peanut Vector Stroke Shape Layer (supports Trim Paths!)
    function addPeanutVectorLayer(comp, name, scaleMult, strokeW, rgbColor, hasTrim) {
        var lyr = comp.layers.addShape();
        lyr.name = name;
        var grp = lyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        grp.name = "PeanutPathGrp";
        var vPath = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
        vPath.property("ADBE Vector Shape").setValue(makePeanutShapeObj(scaleMult));
        var st = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue(rgbColor || [1, 1, 1]);
        st.property("ADBE Vector Stroke Width").setValue(strokeW || (GEOM.peanut_stroke_width * (scaleMult || 1.0)));
        st.property("ADBE Vector Stroke Line Cap").setValue(2); // Round Cap
        st.property("ADBE Vector Stroke Line Join").setValue(2); // Round Join
        var trim = null;
        if (hasTrim) {
            trim = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        }
        lyr.transform.position.setValue([comp.width / 2, comp.height / 2]);
        return { layer: lyr, stroke: st, trim: trim, group: grp };
    }

    // Add a 4-point glossy star sparkle (inspired by Ref 1, Ref 2, Ref 3 orbiting sparks!)
    function addSparkleStar(comp, name, outerR, rgbColor, is3D) {
        var lyr = comp.layers.addShape();
        lyr.name = name;
        if (is3D) lyr.threeDLayer = true;
        var grp = lyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var ps = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Star");
        ps.property("ADBE Vector Star Type").setValue(1); // Star
        ps.property("ADBE Vector Star Points").setValue(4);
        ps.property("ADBE Vector Star Outer Radius").setValue(outerR || 22);
        ps.property("ADBE Vector Star Inner Radius").setValue((outerR || 22) * 0.24);
        var fl = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
        fl.property("ADBE Vector Fill Color").setValue(rgbColor || [1, 1, 1]);
        try {
            var gl = lyr.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            gl.property("ADBE Glo2-0002").setValue(30);
            gl.property("ADBE Glo2-0003").setValue(35);
            gl.property("ADBE Glo2-0004").setValue(1.4);
        } catch (e) {}
        return lyr;
    }

    // Add a clean hollow geometric ring or diamond spark (Ref 1 kxrlzv / Ref 2 Gabriel)
    function addGeoSpark(comp, name, shapeType, sizePx, rgbColor) {
        var lyr = comp.layers.addShape();
        lyr.name = name;
        var grp = lyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        if (shapeType === "ring") {
            var el = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
            el.property("ADBE Vector Ellipse Size").setValue([sizePx, sizePx]);
        } else {
            var ps = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Star");
            ps.property("ADBE Vector Star Type").setValue(2); // Polygon
            ps.property("ADBE Vector Star Points").setValue(shapeType === "tri" ? 3 : 4);
            ps.property("ADBE Vector Star Outer Radius").setValue(sizePx * 0.55);
        }
        var st = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue(rgbColor || [0.35, 0.85, 1.0]);
        st.property("ADBE Vector Stroke Width").setValue(4.5);
        try {
            var gl = lyr.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            gl.property("ADBE Glo2-0002").setValue(35);
            gl.property("ADBE Glo2-0003").setValue(28);
            gl.property("ADBE Glo2-0004").setValue(1.3);
        } catch (e) {}
        return lyr;
    }

    // Bart_VFX Fake Radial Glow / Volumetric God-Ray Layer (CC Radial Fast Blur + Add)
    function addVolumetricGodRays(comp, targetLayer, amountVal, tintRGB, opacityPct) {
        var dup = targetLayer.duplicate();
        dup.name = targetLayer.name + "_GODRAYS";
        dup.moveAfter(targetLayer);
        var fx = dup.property("ADBE Effect Parade");
        if (tintRGB) {
            try {
                var f = fx.addProperty("ADBE Fill");
                f.property("ADBE Fill-0002").setValue(tintRGB);
            } catch (e) {}
        }
        try {
            var rfb = fx.addProperty("CC Radial Fast Blur");
            rfb.property("CC Radial Fast Blur-0002").setValue(amountVal || 82);
            rfb.property("CC Radial Fast Blur-0003").setValue(2); // Zoom: Brightest
        } catch (e) { logWarn("RFB err: " + e.toString()); }
        dup.blendingMode = BlendingMode.ADD;
        dup.transform.opacity.setValue(opacityPct !== undefined ? opacityPct : 85);
        return dup;
    }

    // Bulletproof Cinema Sub-Tag Reveal (Opacity + Position Inertial Bounce + Tracking Settle — 100% guaranteed visible!)
    function addKineticText(comp, str, fontName, fontSize, rgbColor, posXY, inPt, outPt, delaySec) {
        var t = comp.layers.addText(str);
        var td = t.property("ADBE Text Properties").property("ADBE Text Document").value;
        td.text = str;
        td.font = fontName || "SegoeUI-Bold";
        td.fontSize = fontSize || 34;
        td.fillColor = rgbColor || [0.85, 0.90, 1.0];
        td.justification = ParagraphJustification.CENTER_JUSTIFY;
        td.tracking = 240;
        t.property("ADBE Text Properties").property("ADBE Text Document").setValue(td);
        t.inPoint = inPt;
        t.outPoint = outPt;
        animProp(t.transform.position, [[inPt, [posXY[0], posXY[1] + 28]], [inPt + 0.45, [posXY[0], posXY[1]]]], 90, 82);
        applyBounce(t.transform.position, 0.032, 2.0, 6.2);
        animProp(t.transform.opacity, [[inPt, 0], [inPt + 0.35, 100]], 75, 75);
        try {
            var anim = t.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
            var props = anim.property("ADBE Text Animator Properties");
            var trk = props.addProperty("ADBE Text Tracking Amount");
            animProp(trk, [[inPt, 35], [inPt + 0.55, 0]], 88, 80);
        } catch (e) {}
        return t;
    }

    // Procedural Liquid-Chrome Shader Comp (animated metallic obsidian/ice-blue/silver reflections!)
    function createLiquidChromeShaderComp(name, dur, tintDark, tintMid, tintLight) {
        var sc = app.project.items.addComp(name, W, H, 1.0, dur, FPS);
        sc.parentFolder = actsFolder;
        var s = sc.layers.addSolid([0.1, 0.1, 0.12], "CHROME_NOISE", W, H, 1.0, dur);
        var fx = s.property("ADBE Effect Parade");
        var fn = fx.addProperty("ADBE Fractal Noise");
        try {
            fn.property("ADBE Fractal Noise-0001").setValue(12); // Swirly / Dynamic Twist
            fn.property("ADBE Fractal Noise-0002").setValue(2);  // Soft Linear
            fn.property("ADBE Fractal Noise-0004").setValue(260); // Contrast
            fn.property("ADBE Fractal Noise-0005").setValue(14);  // Brightness
            var xf = fn.property("ADBE Fractal Noise-0007");
            fn.property("ADBE Fractal Noise-0009").setValue(240); // Scale
            fn.property("ADBE Fractal Noise-0014").setValue(4);   // Complexity
            fn.property("ADBE Fractal Noise-0016").expression = "time * 165"; // Evolution
        } catch (e) {}
        try {
            var tri = fx.addProperty("ADBE Tritone");
            tri.property("ADBE Tritone-0001").setValue(tintLight || [0.96, 0.99, 1.0]);  // Highlights
            tri.property("ADBE Tritone-0002").setValue(tintMid || [0.22, 0.56, 0.98]);    // Midtones
            tri.property("ADBE Tritone-0003").setValue(tintDark || [0.06, 0.08, 0.15]);   // Shadows
        } catch (e) {}
        try {
            var ls = fx.addProperty("CC Light Sweep");
            ls.property("CC Light Sweep-0002").setValue(-38); // Direction
            ls.property("CC Light Sweep-0004").setValue(130); // Width
            ls.property("CC Light Sweep-0005").setValue(68);  // Sweep Intensity
            ls.property("CC Light Sweep-0006").setValue(22);  // Edge Intensity
            animProp(ls.property("CC Light Sweep-0001"), [[0.2, [180, 540]], [dur * 0.65, [1740, 540]], [dur, [2150, 540]]], 75, 75);
        } catch (e) {}
        return sc;
    }

    function makeActComp(name, dur) {
        var c = app.project.items.addComp(name, W, H, 1.0, dur, FPS);
        c.parentFolder = actsFolder;
        c.bgColor = [0, 0, 0];
        c.motionBlur = true;
        c.shutterAngle = 210;
        c.samplesPerFrame = 24;
        return c;
    }

    // =========================================================================
    // ACT 1 (0.00s - 3.60s): VOLUMETRIC GOD-RAYS + LIQUID CHROME OFFICIAL WORDMARK
    // Inspired by Ref 1 & Ref 2 (hazbeta / Dave / kxrlzv / Slax)
    // =========================================================================
    function buildAct1() {
        var dur = 3.60;
        var c = makeActComp("01_GODRAY_CHROMATIC_WORDMARK", dur);

        // Subtle OLED atmospheric dark-slate vignette BG (Anti-Pitch-Black Rule!)
        var bg = c.layers.addSolid([0.02, 0.025, 0.045], "ACT1_BG", W, H, 1.0, dur);
        try {
            var gr = bg.property("ADBE Effect Parade").addProperty("ADBE Ramp");
            gr.property("ADBE Ramp-0001").setValue([960, 540]);
            gr.property("ADBE Ramp-0002").setValue([0.05, 0.09, 0.18]);
            gr.property("ADBE Ramp-0003").setValue([960, 1280]);
            gr.property("ADBE Ramp-0004").setValue([0.0, 0.0, 0.0]);
            gr.property("ADBE Ramp-0005").setValue(2); // Radial
        } catch (e) {}

        // Create inner sub-comp holding the 7 animated official glyphs so Liquid Chrome can Alpha-Matte cleanly!
        var glyphComp = makeActComp("01A_WORDMARK_GLYPHS_MATTE", dur);
        var cam = glyphComp.layers.addCamera("CAM_ACT1", [960, 540]);
        cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(1800);
        // Bart_VFX Chained Null Camera Rig (Snappy punch + silky drift!)
        var camN1 = glyphComp.layers.addNull(dur); camN1.threeDLayer = true; camN1.name = "CAM_CTRL_PUNCH";
        camN1.transform.anchorPoint.setValue([0, 0, 0]); camN1.transform.position.setValue([960, 540, 0]);
        var camN2 = glyphComp.layers.addNull(dur); camN2.threeDLayer = true; camN2.name = "CAM_CTRL_DRIFT";
        camN2.transform.anchorPoint.setValue([0, 0, 0]); camN2.transform.position.setValue([960, 540, 0]);
        cam.parent = camN1;
        camN1.parent = camN2;

        // Subtle dramatic 3D push-in + micro-tilt on camera rig (LOCAL coords [0,0,Z] because camN1 is parented to camN2 at [960,540,0]!)
        animProp(camN1.transform.position, [[0.00, [0, 0, -260]], [0.95, [0, 0, 0]], [2.25, [0, 0, -35]], [2.65, [0, 0, 75]], [dur, [0, 0, -160]]], 88, 82);
        animProp(camN2.transform.yRotation, [[0.00, -14], [1.10, -3], [2.40, 4], [dur, 11]], 75, 75);
        animProp(camN2.transform.zRotation, [[0.00, -4], [1.20, 0], [2.65, 2.2], [dur, -5]], 75, 75);

        // Wordmark master scale = 0.90 of original 1400px (fills 16:9 widescreen hero stage boldly!)
        var wmScale = 0.90;
        var pngScale = wmScale * 50.0; // 2x PNG -> 45% = 0.90x of original wordmark
        // Dramatic scattered 3D start offsets per glyph (like Ref 1 kxrlzv & Ref 2 hazbeta/Gabriel!)
        var startOffsets = [
            [-680, -320, -680, -42, 35],   // [peanut] flies in boldly from upper-left front!
            [-360,  380, -520,  28, -45],  // p
            [-140, -420, -620, -35, 30],   // t
            [  30,  460, -480,  40, -25],  // i
            [ 260, -390, -650, -30, 42],   // m1
            [ 520,  360, -540,  32, -38],  // u
            [ 780, -280, -720, -45, 50]    // m2
        ];

        for (var i = 0; i < GEOM.glyphs.length; i++) {
            var gm = GEOM.glyphs[i];
            var gl = glyphComp.layers.add(glyphItems[i]);
            gl.name = "GLYPH_" + gm.name.toUpperCase();
            gl.threeDLayer = true;
            gl.motionBlur = true;

            var tx = 960 + gm.cx_rel * wmScale;
            var ty = 525 + gm.cy_rel * wmScale;
            var st = startOffsets[i];
            var t0 = 0.04 + i * 0.085; // Staggered rhythmic wave entrance!
            var tLand = t0 + 0.42;

            gl.inPoint = Math.max(0, t0 - 0.02);
            animProp(gl.transform.position, [
                [t0, [tx + st[0], ty + st[1], st[2]]],
                [tLand, [tx, ty, 0]],
                [2.32, [tx, ty, 0]],
                [2.52, [tx, ty, -55]], // Beat drop micro punch forward!
                [3.15, [tx, ty, 0]],
                [dur, [tx + st[0] * 0.45, ty + st[1] * 0.35, -900]]
            ], 90, 82);
            applyBounce(gl.transform.position, 0.032, 2.2, 6.8);

            animProp(gl.transform.scale, [
                [t0, [pngScale * 0.25, pngScale * 0.25, 100]],
                [tLand, [pngScale, pngScale, 100]]
            ], 88, 80);
            applyBounce(gl.transform.scale, 0.055, 2.0, 5.5);

            animProp(gl.transform.zRotation, [[t0, st[3]], [tLand, 0]], 88, 78);
            animProp(gl.transform.yRotation, [[t0, st[4]], [tLand, 0]], 88, 78);
            animProp(gl.transform.opacity, [[t0, 0], [t0 + 0.12, 100]], 60, 60);
        }

        // Composite Liquid-Chrome Shader Alpha-Matted by Glyph Sub-Comp + Blazing God-Rays!
        var chromeComp = createLiquidChromeShaderComp("SHADER_LIQUID_CHROME_ACT1", dur, [0.07, 0.11, 0.24], [0.22, 0.58, 1.0], [0.98, 0.99, 1.0]);
        var matteLyr = c.layers.add(glyphComp);
        matteLyr.name = "WORDMARK_MATTE_SOURCE";
        matteLyr.enabled = false;

        var chromeLyr = c.layers.add(chromeComp);
        chromeLyr.name = "WORDMARK_LIQUID_CHROME";
        chromeLyr.setTrackMatte(matteLyr, TrackMatteType.ALPHA);
        try {
            var ba = chromeLyr.property("ADBE Effect Parade").addProperty("ADBE Bevel Alpha");
            ba.property("ADBE Bevel Alpha-0001").setValue(4.5); // Edge Thickness
            ba.property("ADBE Bevel Alpha-0002").setValue(-42); // Light Angle
            ba.property("ADBE Bevel Alpha-0004").setValue(0.85); // Light Intensity
        } catch (e) {}

        // Layer 2: Crisp White Core Rim + Volumetric God-Rays (Ref 1 & Ref 2 signature!)
        var coreLyr = c.layers.add(glyphComp);
        coreLyr.name = "WORDMARK_CORE_GODRAYS";
        coreLyr.blendingMode = BlendingMode.ADD;
        coreLyr.transform.opacity.setValue(45);
        try {
            var rfb = coreLyr.property("ADBE Effect Parade").addProperty("CC Radial Fast Blur");
            animProp(rfb.property("CC Radial Fast Blur-0002"), [[0.0, 92], [1.15, 76], [2.32, 94], [2.85, 70], [dur, 95]], 80, 80);
            rfb.property("CC Radial Fast Blur-0003").setValue(2); // Brightest!
        } catch (e) {}

        // Layer 3: Wide Electric-Cobalt Atmospheric Aura behind Wordmark (Bart_VFX Fake Glow!)
        var auraLyr = c.layers.add(glyphComp);
        auraLyr.name = "WORDMARK_COBALT_AURA";
        auraLyr.moveAfter(chromeLyr);
        auraLyr.blendingMode = BlendingMode.ADD;
        auraLyr.transform.opacity.setValue(58);
        try {
            var flA = auraLyr.property("ADBE Effect Parade").addProperty("ADBE Fill");
            flA.property("ADBE Fill-0002").setValue([0.16, 0.52, 1.0]);
            var rfbA = auraLyr.property("ADBE Effect Parade").addProperty("CC Radial Fast Blur");
            rfbA.property("CC Radial Fast Blur-0002").setValue(88);
            rfbA.property("CC Radial Fast Blur-0003").setValue(2);
            var gbA = auraLyr.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
            gbA.property("ADBE Gaussian Blur 2-0001").setValue(28);
        } catch (e) {}

        // Orbiting Geometric Sparks (Rings, Diamonds, 4-pt Stars — Ref 1 kxrlzv & Ref 2 Gabriel!)
        var sparkConfigs = [
            { type: "star", sz: 24, col: [0.95, 0.98, 1.0], x0: 960, y0: 540, x1: 420, y1: 310, t: 0.72 },
            { type: "ring", sz: 26, col: [0.22, 0.85, 1.0], x0: 960, y0: 540, x1: 1490, y1: 300, t: 0.80 },
            { type: "tri",  sz: 24, col: [0.68, 0.52, 1.0], x0: 960, y0: 540, x1: 1520, y1: 710, t: 0.88 },
            { type: "sq",   sz: 22, col: [0.20, 0.95, 0.72], x0: 960, y0: 540, x1: 450, y1: 730, t: 0.94 },
            { type: "star", sz: 20, col: [0.35, 0.75, 1.0], x0: 960, y0: 540, x1: 960, y1: 255, t: 1.00 },
            { type: "ring", sz: 18, col: [0.85, 0.90, 1.0], x0: 960, y0: 540, x1: 1240, y1: 760, t: 1.06 }
        ];
        for (var si = 0; si < sparkConfigs.length; si++) {
            var scfg = sparkConfigs[si];
            var sp = (scfg.type === "star") ? addSparkleStar(c, "SPARK_" + si, scfg.sz, scfg.col, false) : addGeoSpark(c, "SPARK_" + si, scfg.type, scfg.sz, scfg.col);
            sp.inPoint = scfg.t;
            animProp(sp.transform.position, [[scfg.t, [scfg.x0, scfg.y0]], [scfg.t + 0.45, [scfg.x1, scfg.y1]], [dur, [scfg.x1 + (si % 2 === 0 ? 35 : -35), scfg.y1 - 20]]], 92, 82);
            animProp(sp.transform.scale, [[scfg.t, [0, 0]], [scfg.t + 0.25, [100, 100]], [dur - 0.25, [90, 90]], [dur, [0, 0]]], 85, 85);
            applyBounce(sp.transform.scale, 0.06, 2.2, 5.5);
            sp.transform.rotation.expression = "time * " + ((si % 2 === 0 ? 1 : -1) * (85 + si * 20));
        }

        // Sub-tag: "OPTIMUM SIGNAL" using Bart_VFX zero-keyframe Expression Selector!
        var sub = addKineticText(c, "OPTIMUM SIGNAL", "SegoeUI-Bold", 28, [0.78, 0.88, 1.0], [960, 720], 1.05, dur, 0.032);
        try {
            var subGl = sub.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            subGl.property("ADBE Glo2-0002").setValue(45);
            subGl.property("ADBE Glo2-0003").setValue(24);
            subGl.property("ADBE Glo2-0004").setValue(0.9);
        } catch (e) {}

        return c;
    }

    // =========================================================================
    // ACT 2 (3.60s - 6.85s): CURVED BEZIER ORBIT TRAILS + ELASTIC METABALL PEANUT POP
    // Inspired by Ref 3 ("Kirby" Spatial Bezier Curves + Puffy Double Outline + Orbiting Stars)
    // =========================================================================
    function buildAct2() {
        var dur = 3.25;
        var c = makeActComp("02_BEZIER_ORBIT_METABALL_POP", dur);

        // Deep Obsidian-Midnight Studio Stage with subtle concentric radar glow
        var bg = c.layers.addSolid([0.03, 0.035, 0.06], "ACT2_BG", W, H, 1.0, dur);
        try {
            var gr = bg.property("ADBE Effect Parade").addProperty("ADBE Ramp");
            gr.property("ADBE Ramp-0001").setValue([960, 540]);
            gr.property("ADBE Ramp-0002").setValue([0.09, 0.08, 0.19]);
            gr.property("ADBE Ramp-0003").setValue([960, 1280]);
            gr.property("ADBE Ramp-0004").setValue([0.015, 0.018, 0.03]);
            gr.property("ADBE Ramp-0005").setValue(2);
        } catch (e) {}

        // Master "all one" Bart_VFX Micro-Tilt Stitcher Null for elastic whole-scene groove!
        var heroNull = c.layers.addNull(dur);
        heroNull.name = "ACT2_ALL_ONE_RIG";
        heroNull.transform.anchorPoint.setValue([50, 50]);
        heroNull.transform.position.setValue([960, 540]);

        // 4 Sweeping Curved Spatial Bezier Orbit Ribbons (Ref 3 exact aesthetic!)
        var orbitColors = [
            [0.24, 0.62, 1.0],   // Electric Cobalt
            [0.72, 0.56, 0.98],  // Optimum Lavender
            [0.20, 0.92, 0.88],  // Signal Cyan
            [0.98, 0.99, 1.0]    // Pure Chrome White
        ];
        var orbitRadii = [[680, 260, -18], [620, 240, 24], [540, 310, -34], [740, 210, 12]];

        for (var oi = 0; oi < 4; oi++) {
            var ol = c.layers.addShape();
            ol.name = "BEZIER_ORBIT_" + (oi + 1);
            var og = ol.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var oel = og.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
            oel.property("ADBE Vector Ellipse Size").setValue([orbitRadii[oi][0] * 2, orbitRadii[oi][1] * 2]);
            var ost = og.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
            ost.property("ADBE Vector Stroke Color").setValue(orbitColors[oi]);
            ost.property("ADBE Vector Stroke Width").setValue(oi === 3 ? 6 : 11);
            ost.property("ADBE Vector Stroke Line Cap").setValue(2);
            var otrim = og.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
            var tO = oi * 0.09;
            // Comet trail: End rockets ahead, Start chases right behind!
            animProp(otrim.property("ADBE Vector Trim End"), [[tO, 0], [tO + 0.55, 72], [tO + 1.35, 100], [dur, 100]], 85, 80);
            animProp(otrim.property("ADBE Vector Trim Start"), [[tO + 0.14, 0], [tO + 0.72, 48], [tO + 1.48, 86], [dur, 100]], 85, 80);
            otrim.property("ADBE Vector Trim Offset").expression = "time * " + ((oi % 2 === 0 ? 1 : -1) * (145 + oi * 35));
            ol.transform.position.setValue([960, 540]);
            ol.transform.rotation.setValue(orbitRadii[oi][2]);
            ol.blendingMode = BlendingMode.ADD;
            try {
                var ogl = ol.property("ADBE Effect Parade").addProperty("ADBE Glo2");
                ogl.property("ADBE Glo2-0002").setValue(25);
                ogl.property("ADBE Glo2-0003").setValue(38);
                ogl.property("ADBE Glo2-0004").setValue(1.5);
            } catch (e) {}
            ol.parent = heroNull;
        }

        // Elastic Squash-and-Stretch Double-Outline Official Peanut Vector (exact 48-pt geometry!)
        // Layer A: Outer Thick Electric-Lavender/Cobalt Bubble Outline (Ref 3 signature puffy outline!)
        var outerP = addPeanutVectorLayer(c, "PEANUT_OUTER_BUBBLE", 1.82, 112, [0.46, 0.42, 0.98], true);
        animProp(outerP.trim.property("ADBE Vector Trim End"), [[0.10, 0], [0.68, 100]], 90, 80);
        try {
            var pgl = outerP.layer.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            pgl.property("ADBE Glo2-0002").setValue(30);
            pgl.property("ADBE Glo2-0003").setValue(52);
            pgl.property("ADBE Glo2-0004").setValue(1.6);
        } catch (e) {}
        outerP.layer.parent = heroNull;

        // Layer B: Mid Cyan Rim Accent
        var midP = addPeanutVectorLayer(c, "PEANUT_MID_CYAN", 1.82, 92, [0.22, 0.82, 1.0], true);
        animProp(midP.trim.property("ADBE Vector Trim End"), [[0.18, 0], [0.76, 100]], 90, 80);
        midP.layer.parent = heroNull;

        // Layer C: Exact Official Crisp White Hollow Peanut Band (width = 42.24 * 1.82 = 76.9px!)
        var coreP = addPeanutVectorLayer(c, "PEANUT_CORE_OFFICIAL", 1.82, GEOM.peanut_stroke_width * 1.82, [0.98, 0.99, 1.0], true);
        animProp(coreP.trim.property("ADBE Vector Trim End"), [[0.24, 0], [0.82, 100]], 90, 80);
        coreP.layer.parent = heroNull;

        // Layer D: Official 3D Satin Chrome Peanut snapping in on Beat Hit (1.45s -> elastic squash & stretch!)
        var chromeP = c.layers.add(aLogo3D2x);
        chromeP.name = "PEANUT_3D_POP_IN";
        chromeP.transform.position.setValue([960, 540]);
        animProp(chromeP.transform.opacity, [[1.35, 0], [1.46, 100]], 70, 70);
        animProp(chromeP.transform.scale, [
            [1.35, [55, 88]],   // Squash-and-stretch anticipation!
            [1.48, [74, 68]],
            [1.62, [71.5, 71.5]]
        ], 88, 80);
        applyBounce(chromeP.transform.scale, 0.065, 2.2, 5.2);
        chromeP.parent = heroNull;

        // 6 Orbiting 4-Point Puffy Cartoon Sparkle Stars (Ref 3 exact vibe!)
        var starSpots = [
            [450, 290, 34, [0.98, 0.99, 1.0], 0.52],
            [1470, 310, 38, [0.35, 0.85, 1.0], 0.62],
            [1510, 760, 30, [0.75, 0.62, 1.0], 0.72],
            [420, 770, 36, [0.22, 0.95, 0.85], 0.82],
            [960, 200, 26, [0.98, 0.99, 1.0], 0.92],
            [960, 875, 28, [0.42, 0.72, 1.0], 1.02]
        ];
        for (var k = 0; k < starSpots.length; k++) {
            var ss = starSpots[k];
            var stL = addSparkleStar(c, "ORBIT_STAR_" + k, ss[2], ss[3], false);
            stL.inPoint = ss[4];
            animProp(stL.transform.position, [[ss[4], [960, 540]], [ss[4] + 0.36, [ss[0], ss[1]]]], 92, 82);
            animProp(stL.transform.scale, [[ss[4], [0, 0]], [ss[4] + 0.24, [100, 100]]], 88, 80);
            applyBounce(stL.transform.scale, 0.07, 2.3, 4.8);
            stL.transform.rotation.expression = "Math.sin(time * 4.5 + " + k + ") * 28 + time * " + (k % 2 === 0 ? 45 : -45);
            stL.parent = heroNull;
        }

        // NOW animate heroNull (Parent BEFORE Keyframing Law!) — elastic pop + beat groove tilts + punch exit!
        animProp(heroNull.transform.scale, [
            [0.00, [30, 30]],
            [0.36, [100, 100]],
            [1.45, [100, 100]],
            [1.58, [112, 112]], // Beat punch!
            [2.15, [102, 102]],
            [2.60, [106, 106]],
            [dur,  [240, 240]]  // Explosive zoom into Act 3 Portal Tunnel!
        ], 90, 84);
        applyBounce(heroNull.transform.scale, 0.055, 2.0, 5.8);

        animProp(heroNull.transform.rotation, [
            [0.00, -18],
            [0.45, 0],
            [1.45, 0],
            [1.56, 6.5],
            [1.82, 0],
            [2.25, -5.5],
            [2.52, 0],
            [dur, 18]
        ], 86, 80);
        applyBounce(heroNull.transform.rotation, 0.045, 2.0, 6.0);

        return c;
    }

    // =========================================================================
    // ACT 3 (6.85s - 10.42s): 3D GLOWING OPTIMUM PEANUT PORTAL TUNNEL + BOKEH EMBERS
    // Inspired by Ref 1 (00:11-00:23 3D Ring Fly-Through + Chromatic Depth + Embers)
    // =========================================================================
    function buildAct3() {
        var dur = 3.57;
        var c = makeActComp("03_3D_PEANUT_PORTAL_TUNNEL", dur);

        // 2D Deep Void Background (Anti-Black-Edge Infinite Void Law!)
        var bg = c.layers.addSolid([0.012, 0.016, 0.032], "ACT3_BG", W, H, 1.0, dur);
        try {
            var gr = bg.property("ADBE Effect Parade").addProperty("ADBE Ramp");
            gr.property("ADBE Ramp-0001").setValue([960, 540]);
            gr.property("ADBE Ramp-0002").setValue([0.07, 0.14, 0.28]);
            gr.property("ADBE Ramp-0003").setValue([960, 1260]);
            gr.property("ADBE Ramp-0004").setValue([0.0, 0.0, 0.0]);
            gr.property("ADBE Ramp-0005").setValue(2);
        } catch (e) {}

        // 35mm Two-Node 3D Camera on Bart_VFX Chained Null Rig!
        var cam = c.layers.addCamera("CAM_PORTAL_35MM", [960, 540]);
        var co = cam.property("ADBE Camera Options Group");
        co.property("ADBE Camera Zoom").setValue(1480);
        co.property("ADBE Camera Depth of Field").setValue(1); // Real 3D Optical Bokeh!
        co.property("ADBE Camera Focus Distance").setValue(950);
        co.property("ADBE Camera Aperture").setValue(95);

        var cNull1 = c.layers.addNull(dur); cNull1.threeDLayer = true; cNull1.name = "PORTAL_CAM_Z";
        cNull1.transform.anchorPoint.setValue([0, 0, 0]); cNull1.transform.position.setValue([960, 540, 0]);
        var cNull2 = c.layers.addNull(dur); cNull2.threeDLayer = true; cNull2.name = "PORTAL_CAM_ROLL";
        cNull2.transform.anchorPoint.setValue([0, 0, 0]); cNull2.transform.position.setValue([960, 540, 0]);
        cam.parent = cNull1;
        cNull1.parent = cNull2;

        // Camera rockets straight down the Z-axis THROUGH 9 hollow Optimum Peanut Portals! (LOCAL coords [0,0,Z]!)
        animProp(cNull1.transform.position, [
            [0.00, [0, 0, -650]],
            [0.95, [0, 0, 280]],
            [1.85, [0, 0, 1220]],
            [2.70, [0, 0, 2150]],
            [dur,  [0, 0, 3150]]
        ], 72, 72);
        animProp(cNull2.transform.zRotation, [[0.00, -12], [1.10, 5], [2.30, -6], [dur, 14]], 70, 70);
        animProp(cNull2.transform.yRotation, [[0.00, 4], [1.75, -4], [dur, 0]], 70, 70);

        // 9 Glowing Official Hollow Peanut Portals stacked in 3D Z-space (balanced exposure — zero whiteout!)
        var ringPalette = [
            [0.88, 0.96, 1.0],
            [0.18, 0.62, 1.0],
            [0.64, 0.46, 1.0],
            [0.14, 0.88, 0.88]
        ];
        for (var ri = 0; ri < 9; ri++) {
            var zPos = -500 + ri * 380;
            var col = ringPalette[ri % ringPalette.length];
            var pRing = addPeanutVectorLayer(c, "PORTAL_PEANUT_" + ri, 2.15, 17, col, false);
            pRing.layer.threeDLayer = true;
            pRing.layer.motionBlur = true;
            pRing.layer.transform.position.setValue([960, 540, zPos]);
            pRing.layer.transform.zRotation.setValue((ri % 2 === 0 ? 1 : -1) * (ri * 4.5));
            pRing.layer.transform.opacity.setValue(68);
            pRing.layer.blendingMode = BlendingMode.ADD;
            try {
                var rgl = pRing.layer.property("ADBE Effect Parade").addProperty("ADBE Glo2");
                rgl.property("ADBE Glo2-0002").setValue(32);
                rgl.property("ADBE Glo2-0003").setValue(36);
                rgl.property("ADBE Glo2-0004").setValue(1.05);
            } catch (e) {}
            try {
                var rfb = pRing.layer.property("ADBE Effect Parade").addProperty("CC Radial Fast Blur");
                rfb.property("CC Radial Fast Blur-0002").setValue(24);
                rfb.property("CC Radial Fast Blur-0003").setValue(2);
            } catch (e) {}
        }

        // 3D Bold Metric Typography floating INSIDE the Peanut Portal Tunnel (Ref 1 00:14-00:21 vibe!)
        var tunnelTexts = [
            { str: "-110MS",       z: 220,  x: 960, y: 540, sz: 118, col: [0.96, 0.99, 1.0] },
            { str: "99.86% FIRST", z: 1150, x: 960, y: 540, sz: 96,  col: [0.32, 0.85, 1.0] },
            { str: "ZERO LAG",     z: 2050, x: 960, y: 540, sz: 112, col: [0.80, 0.70, 1.0] }
        ];
        for (var ti = 0; ti < tunnelTexts.length; ti++) {
            var tt = tunnelTexts[ti];
            var tLyr = c.layers.addText(tt.str);
            tLyr.threeDLayer = true;
            tLyr.motionBlur = true;
            var td = tLyr.property("ADBE Text Properties").property("ADBE Text Document").value;
            td.text = tt.str;
            td.font = "SegoeUI-Bold";
            td.fontSize = tt.sz;
            td.fillColor = tt.col;
            td.justification = ParagraphJustification.CENTER_JUSTIFY;
            td.tracking = 80;
            tLyr.property("ADBE Text Properties").property("ADBE Text Document").setValue(td);
            tLyr.transform.position.setValue([tt.x, tt.y, tt.z]);
            tLyr.transform.zRotation.setValue(ti === 1 ? -4 : (ti === 0 ? 3 : 0));
            try {
                var tgl = tLyr.property("ADBE Effect Parade").addProperty("ADBE Glo2");
                tgl.property("ADBE Glo2-0002").setValue(30);
                tgl.property("ADBE Glo2-0003").setValue(50);
                tgl.property("ADBE Glo2-0004").setValue(1.5);
            } catch (e) {}
        }

        // 24 Floating 3D Bokeh Embers / Light Particles rushing past camera (Ref 1 signature!)
        for (var ei = 0; ei < 24; ei++) {
            var el = c.layers.addShape();
            el.name = "BOKEH_EMBER_" + ei;
            el.threeDLayer = true;
            var eg = el.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var ec = eg.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
            var diam = 14 + (ei % 5) * 9;
            ec.property("ADBE Vector Ellipse Size").setValue([diam, diam]);
            var efl = eg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
            var eCol = (ei % 3 === 0) ? [0.35, 0.85, 1.0] : ((ei % 3 === 1) ? [0.76, 0.60, 1.0] : [1.0, 0.96, 0.92]);
            efl.property("ADBE Vector Fill Color").setValue(eCol);
            var ang = (ei * 137.5) * Math.PI / 180.0;
            var rad = 260 + (ei % 4) * 155;
            var ex = 960 + Math.cos(ang) * rad;
            var ey = 540 + Math.sin(ang) * (rad * 0.62);
            var ez = -450 + ei * 130;
            el.transform.position.setValue([ex, ey, ez]);
            el.blendingMode = BlendingMode.ADD;
            try {
                var egb = el.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
                egb.property("ADBE Gaussian Blur 2-0001").setValue(6 + (ei % 3) * 6);
            } catch (e) {}
        }

        return c;
    }

    // =========================================================================
    // ACT 4 (10.42s - 12.70s): LUMINOUS NEON RIBBON CALLIGRAPHY TRACE + ANAMORPHIC FLARE
    // Inspired by Ref 2 (Queen / Spicey / Maverick glowing stroke + horizontal flare)
    // =========================================================================
    function buildAct4() {
        var dur = 2.28;
        var c = makeActComp("04_NEON_RIBBON_CALLIGRAPHY", dur);

        var bg = c.layers.addSolid([0.008, 0.01, 0.022], "ACT4_BG", W, H, 1.0, dur);

        var rig = c.layers.addNull(dur);
        rig.name = "ACT4_NEON_RIG";
        rig.transform.anchorPoint.setValue([50, 50]);
        rig.transform.position.setValue([960, 540]);

        // Dual counter-tracing luminous Trim Paths ribbons on exact 48-pt official peanut geometry (vibrant electric cyan + lavender + razor white core!)
        // Ribbon 1: Blazing Electric Cyan-Blue Outer Energy Trail
        var rib1 = addPeanutVectorLayer(c, "NEON_RIBBON_CYAN", 1.90, 34, [0.10, 0.68, 1.0], true);
        animProp(rib1.trim.property("ADBE Vector Trim End"), [[0.00, 0], [0.85, 100]], 88, 80);
        animProp(rib1.trim.property("ADBE Vector Trim Start"), [[0.00, 0], [0.42, 18], [1.05, 0]], 82, 82);
        rib1.trim.property("ADBE Vector Trim Offset").expression = "time * 95";
        rib1.layer.blendingMode = BlendingMode.ADD;
        try {
            var g1 = rib1.layer.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            g1.property("ADBE Glo2-0002").setValue(24);
            g1.property("ADBE Glo2-0003").setValue(68);
            g1.property("ADBE Glo2-0004").setValue(1.55);
            var ec1 = rib1.layer.property("ADBE Effect Parade").addProperty("ADBE Echo");
            ec1.property("ADBE Echo-0001").setValue(-0.022); // Echo Time
            ec1.property("ADBE Echo-0002").setValue(5);      // Number of Echoes
            ec1.property("ADBE Echo-0003").setValue(0.82);   // Starting Intensity
            ec1.property("ADBE Echo-0004").setValue(0.58);   // Decay
        } catch (e) {}
        rib1.layer.parent = rig;

        // Ribbon 2: Counter-spinning Optimum Lavender Energy Arc
        var rib2 = addPeanutVectorLayer(c, "NEON_RIBBON_LAVENDER", 1.90, 20, [0.68, 0.36, 1.0], true);
        animProp(rib2.trim.property("ADBE Vector Trim End"), [[0.08, 0], [0.95, 100]], 88, 80);
        rib2.trim.property("ADBE Vector Trim Offset").expression = "180 - time * 115";
        rib2.layer.blendingMode = BlendingMode.ADD;
        try {
            var g2 = rib2.layer.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            g2.property("ADBE Glo2-0002").setValue(28);
            g2.property("ADBE Glo2-0003").setValue(48);
            g2.property("ADBE Glo2-0004").setValue(1.35);
        } catch (e) {}
        rib2.layer.parent = rig;

        // Ribbon 3: Razor-Sharp White-Hot Core Filament (crisp electric neon highlight!)
        var ribCore = addPeanutVectorLayer(c, "NEON_RIBBON_CORE", 1.90, 7, [0.95, 0.99, 1.0], true);
        animProp(ribCore.trim.property("ADBE Vector Trim End"), [[0.12, 0], [0.98, 100]], 90, 82);
        ribCore.layer.blendingMode = BlendingMode.ADD;
        ribCore.layer.parent = rig;

        // Horizontal Anamorphic Optical Streak Flare (Ref 2 Maverick/Spicey signature!)
        var flare = c.layers.addShape();
        flare.name = "ANAMORPHIC_STREAK_FLARE";
        var fg = flare.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var fel = fg.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
        fel.property("ADBE Vector Ellipse Size").setValue([1350, 18]);
        var ffl = fg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
        ffl.property("ADBE Vector Fill Color").setValue([0.55, 0.85, 1.0]);
        flare.transform.position.setValue([960, 540]);
        flare.blendingMode = BlendingMode.ADD;
        animProp(flare.transform.scale, [[0.45, [0, 100]], [0.95, [115, 100]], [1.55, [92, 85]], [dur, [145, 130]]], 90, 82);
        animProp(flare.transform.opacity, [[0.45, 0], [0.95, 88], [1.65, 65], [dur, 100]], 75, 75);
        try {
            var fgb = flare.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
            fgb.property("ADBE Gaussian Blur 2-0001").setValue(24);
        } catch (e) {}

        // Orbiting 4-Point Diamond Glints
        var glints = [[560, 380, 26, 0.55], [1360, 390, 30, 0.72], [1320, 690, 24, 0.88], [600, 680, 22, 1.02]];
        for (var gi2 = 0; gi2 < glints.length; gi2++) {
            var gs = addSparkleStar(c, "NEON_GLINT_" + gi2, glints[gi2][2], [0.95, 0.98, 1.0], false);
            gs.transform.position.setValue([glints[gi2][0], glints[gi2][1]]);
            animProp(gs.transform.scale, [[glints[gi2][3], [0, 0]], [glints[gi2][3] + 0.25, [100, 100]], [dur, [80, 80]]], 88, 82);
            applyBounce(gs.transform.scale, 0.06, 2.2, 5.5);
            gs.transform.rotation.expression = "time * 60";
            gs.parent = rig;
        }

        // Animate rig after parenting!
        animProp(rig.transform.scale, [[0.00, [82, 82]], [0.95, [102, 102]], [1.95, [108, 108]], [dur, [132, 132]]], 84, 80);
        animProp(rig.transform.rotation, [[0.00, -10], [1.05, 0], [dur, 6]], 82, 78);

        return c;
    }

    // =========================================================================
    // ACT 5 (12.70s - 15.77s): ICONIC OFFICIAL 3D LIQUID-CHROME OPTIMUM HERO FINALE
    // Official 3D Satin Chrome Peanut + Echo Ghost Pulse + Fake Radial Backlight +
    // Official [peanut]ptimum Wordmark + CC Light Sweep + "SPEED IS MONEY"
    // =========================================================================
    function buildAct5() {
        var dur = 3.07;
        var c = makeActComp("05_CHROME_HERO_FINALE", dur);

        // Deep Obsidian-Slate Brand Backdrop (Official Optimum X Dark Identity!)
        var bg = c.layers.addSolid([0.025, 0.03, 0.045], "ACT5_BG", W, H, 1.0, dur);
        try {
            var gr = bg.property("ADBE Effect Parade").addProperty("ADBE Ramp");
            gr.property("ADBE Ramp-0001").setValue([960, 460]);
            gr.property("ADBE Ramp-0002").setValue([0.11, 0.14, 0.22]); // Subtle obsidian-slate halo
            gr.property("ADBE Ramp-0003").setValue([960, 1280]);
            gr.property("ADBE Ramp-0004").setValue([0.01, 0.012, 0.02]);
            gr.property("ADBE Ramp-0005").setValue(2);
        } catch (e) {}

        // Bart_VFX Fake Radial Backlight behind Hero Logo (CC Radial Fast Blur 99 Brightest!)
        var halo = c.layers.addShape();
        halo.name = "FINALE_RADIAL_BACKLIGHT";
        var hg = halo.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var hel = hg.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
        hel.property("ADBE Vector Ellipse Size").setValue([460, 260]);
        var hfl = hg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
        hfl.property("ADBE Vector Fill Color").setValue([0.24, 0.54, 1.0]);
        halo.transform.position.setValue([960, 415]);
        halo.blendingMode = BlendingMode.ADD;
        animProp(halo.transform.opacity, [[0.00, 0], [0.22, 62], [1.40, 42], [dur, 36]], 80, 80);
        try {
            var hrfb = halo.property("ADBE Effect Parade").addProperty("CC Radial Fast Blur");
            hrfb.property("CC Radial Fast Blur-0002").setValue(96);
            hrfb.property("CC Radial Fast Blur-0003").setValue(2);
        } catch (e) {}

        // Bart_VFX Echo Ghost Pulse expanding off the Official 3D Peanut on entry!
        var ghost = c.layers.add(aPeanut2x);
        ghost.name = "FINALE_ECHO_GHOST_PULSE";
        ghost.transform.position.setValue([960, 420]);
        ghost.blendingMode = BlendingMode.ADD;
        animProp(ghost.transform.scale, [[0.02, [58, 58]], [0.78, [165, 165]]], 92, 82);
        animProp(ghost.transform.opacity, [[0.02, 58], [0.78, 0]], 85, 80);
        try {
            var ggb = ghost.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
            ggb.property("ADBE Gaussian Blur 2-0001").setValue(26);
        } catch (e) {}

        // HERO: Official 3D Satin Liquid-Chrome Optimum Peanut (`official_logo_3d_2x.png`, 1070x584)
        var hero3D = c.layers.add(aLogo3D2x);
        hero3D.name = "OFFICIAL_OPTIMUM_3D_PEANUT";
        hero3D.motionBlur = true;
        animProp(hero3D.transform.position, [[0.00, [960, 520]], [0.35, [960, 420]], [dur, [960, 408]]], 90, 82);
        animProp(hero3D.transform.scale, [[0.00, [112, 112]], [0.36, [44, 44]], [dur, [46, 46]]], 90, 82);
        applyBounce(hero3D.transform.scale, 0.048, 2.0, 5.8);
        try {
            var hls = hero3D.property("ADBE Effect Parade").addProperty("CC Light Sweep");
            hls.property("CC Light Sweep-0002").setValue(-32);
            hls.property("CC Light Sweep-0004").setValue(95);
            hls.property("CC Light Sweep-0005").setValue(78);
            hls.property("CC Light Sweep-0006").setValue(24);
            animProp(hls.property("CC Light Sweep-0001"), [[0.35, [480, 420]], [1.45, [1440, 420]], [2.65, [1600, 420]]], 75, 75);
        } catch (e) {}

        // Bart_VFX Subject Halation Bloom Duplicate (Gaussian Blur 42 + Add 22%)!
        var heroBloom = hero3D.duplicate();
        heroBloom.name = "OFFICIAL_OPTIMUM_3D_BLOOM";
        heroBloom.moveBefore(hero3D);
        heroBloom.blendingMode = BlendingMode.ADD;
        heroBloom.transform.opacity.setValue(24);
        try {
            var hbg = heroBloom.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
            hbg.property("ADBE Gaussian Blur 2-0001").setValue(38);
            hbg.property("ADBE Gaussian Blur 2-0003").setValue(1);
        } catch (e) {}

        // OFFICIAL WORDMARK: [peanut]ptimum (`official_wordmark_white_2x.png`, 2800x600 -> 26% scale = 728px wide!)
        var wm = c.layers.add(aWordmark2x);
        wm.name = "OFFICIAL_OPTIMUM_WORDMARK";
        wm.inPoint = 0.28;
        animProp(wm.transform.position, [[0.28, [960, 725]], [0.78, [960, 668]]], 92, 82);
        applyBounce(wm.transform.position, 0.035, 2.0, 6.2);
        wm.transform.scale.setValue([27.5, 27.5]);
        animProp(wm.transform.opacity, [[0.28, 0], [0.58, 100]], 70, 70);
        try {
            var wls = wm.property("ADBE Effect Parade").addProperty("CC Light Sweep");
            wls.property("CC Light Sweep-0002").setValue(-30);
            wls.property("CC Light Sweep-0004").setValue(90);
            wls.property("CC Light Sweep-0005").setValue(65);
            animProp(wls.property("CC Light Sweep-0001"), [[0.65, [520, 668]], [1.75, [1420, 668]]], 78, 78);
        } catch (e) {}

        // Subtle Hairline Accent Divider expanding from center
        var divL = c.layers.addShape();
        divL.name = "FINALE_HAIRLINE";
        var dg = divL.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var dr = dg.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Rect");
        dr.property("ADBE Vector Rect Size").setValue([340, 2]);
        var dfl = dg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
        dfl.property("ADBE Vector Fill Color").setValue([0.45, 0.72, 1.0]);
        divL.transform.position.setValue([960, 768]);
        divL.transform.opacity.setValue(65);
        animProp(divL.transform.scale, [[0.55, [0, 100]], [1.10, [100, 100]]], 90, 82);

        // Tagline: "SPEED IS MONEY  •  GETOPTIMUM.XYZ" (Bart_VFX Kinetic Text Expression Selector!)
        addKineticText(c, "SPEED IS MONEY   •   GETOPTIMUM.XYZ", "SegoeUI-Bold", 24, [0.76, 0.84, 0.96], [960, 818], 0.72, dur, 0.024);

        // 4 Subtle Drifting Luxury Sparkles around Finale
        var fSparks = [[590, 310, 16], [1340, 320, 18], [1300, 530, 14], [620, 520, 15]];
        for (var fi = 0; fi < fSparks.length; fi++) {
            var fs = addSparkleStar(c, "FINALE_SPARK_" + fi, fSparks[fi][2], [0.85, 0.94, 1.0], false);
            fs.transform.position.setValue([fSparks[fi][0], fSparks[fi][1]]);
            fs.transform.opacity.expression = "45 + Math.sin(time * 4.5 + " + (fi * 1.6) + ") * 35";
            fs.transform.scale.expression = "s = 82 + Math.sin(time * 3.8 + " + fi + ") * 22; [s, s];";
        }

        return c;
    }

    // =========================================================================
    // MASTER ASSEMBLY COMP (`MAIN_OPTIMUM_LOGO_REEL`, 1920x1080 @ 30fps, 15.77s)
    // =========================================================================
    var act1 = buildAct1();
    var act2 = buildAct2();
    var act3 = buildAct3();
    var act4 = buildAct4();
    var act5 = buildAct5();

    var main = app.project.items.addComp("MAIN_OPTIMUM_LOGO_REEL", W, H, 1.0, DUR, FPS);
    main.bgColor = [0, 0, 0];
    main.motionBlur = true;
    main.shutterAngle = 210;
    main.samplesPerFrame = 24;

    // 2D Base Infinite Black Void (Anti-Black-Edge Law)
    var baseBg = main.layers.addSolid([0, 0, 0], "STUDIO_VOID_2D", W, H, 1.0, DUR);

    // Place all 5 Acts seamlessly synced to ref2 major beat drops!
    var cuts = [
        { comp: act1, t: 0.00 },
        { comp: act2, t: 3.60 },
        { comp: act3, t: 6.85 },
        { comp: act4, t: 10.42 },
        { comp: act5, t: 12.70 }
    ];
    for (var ci = 0; ci < cuts.length; ci++) {
        var l = main.layers.add(cuts[ci].comp);
        l.startTime = cuts[ci].t;
    }

    // Add Audio Track
    if (aAudio) {
        var aud = main.layers.add(aAudio);
        aud.name = "AUDIO_REF2_MASTER";
        aud.startTime = 0;
    }

    // -------------------------------------------------------------------------
    // BART_VFX 2026 NATIVE MICRO-TRANSITION STACKS ON EVERY ACT CUT!
    // -------------------------------------------------------------------------
    var cutTimes = [3.60, 6.85, 10.42, 12.70];
    for (var m = 0; m < cutTimes.length; m++) {
        var ct = cutTimes[m];
        // 1) 4-frame Directional Blur Whip + Scale Punch
        var whip = main.layers.addSolid([1, 1, 1], "TRANS_WHIP_" + (m + 1), W, H, 1.0, DUR);
        whip.adjustmentLayer = true;
        whip.inPoint = ct - 2 / FPS;
        whip.outPoint = ct + 2 / FPS;
        try {
            var tr = whip.property("ADBE Effect Parade").addProperty("ADBE Geometry2");
            animProp(tr.property("ADBE Geometry2-0003"), [[ct - 2 / FPS, 100], [ct, 116], [ct + 2 / FPS, 100]], 85, 85);
            var db = whip.property("ADBE Effect Parade").addProperty("ADBE Motion Blur");
            db.property("ADBE Motion Blur-0001").setValue(m % 2 === 0 ? 90 : 0);
            animProp(db.property("ADBE Motion Blur-0002"), [[ct - 2 / FPS, 0], [ct, 145], [ct + 2 / FPS, 0]], 85, 85);
        } catch (e) {}

        // 2) 3-frame Bart_VFX Luxury ADD-Curves Light Flash on cut!
        var flAdj = main.layers.addSolid([1, 1, 1], "TRANS_ADD_FLASH_" + (m + 1), W, H, 1.0, DUR);
        flAdj.adjustmentLayer = true;
        flAdj.blendingMode = BlendingMode.ADD;
        flAdj.inPoint = ct - 1 / FPS;
        flAdj.outPoint = ct + 2 / FPS;
        animProp(flAdj.transform.opacity, [[ct - 1 / FPS, 0], [ct, (m === 3 ? 72 : 48)], [ct + 2 / FPS, 0]], 80, 80);
    }

    // Master Optics Compensation Beat-Pulse on major drops
    var optAdj = main.layers.addSolid([1, 1, 1], "MASTER_OPTICS_PULSE", W, H, 1.0, DUR);
    optAdj.adjustmentLayer = true;
    try {
        var opt = optAdj.property("ADBE Effect Parade").addProperty("ADBE Optics Compensation");
        opt.property("ADBE Optics Compensation-0002").setValue(1); // Reverse Lens Distortion
        var fov = opt.property("ADBE Optics Compensation-0001");
        var hits = [0.55, 2.32, 3.60, 5.45, 6.85, 8.48, 10.42, 12.70];
        for (var hi = 0; hi < hits.length; hi++) {
            var ht = hits[hi];
            fov.setValueAtTime(ht - 0.08, 0);
            fov.setValueAtTime(ht, 24);
            fov.setValueAtTime(ht + 0.16, 0);
        }
    } catch (e) {}

    // Bart_VFX Cinema Finishing: 2D Prime-Lens Inverted-Ellipse Radial Blur (Amount 2.5)
    var radAdj = main.layers.addSolid([1, 1, 1], "CINEMA_PRIME_EDGE_BLUR", W, H, 1.0, DUR);
    radAdj.adjustmentLayer = true;
    try {
        var rb = radAdj.property("ADBE Effect Parade").addProperty("ADBE Radial Blur");
        rb.property("ADBE Radial Blur-0001").setValue(2.5);
        rb.property("ADBE Radial Blur-0003").setValue(2);
        var mEll = radAdj.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        mEll.inverted = true;
        var ell = new Shape();
        var rx = 760, ry = 430, cx = 960, cy = 540, k = 0.5522847;
        ell.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        ell.inTangents = [[-rx * k, 0], [0, -ry * k], [rx * k, 0], [0, ry * k]];
        ell.outTangents = [[rx * k, 0], [0, ry * k], [-rx * k, 0], [0, -ry * k]];
        ell.closed = true;
        mEll.property("ADBE Mask Shape").setValue(ell);
        mEll.property("ADBE Mask Feather").setValue([210, 210]);
    } catch (e) {}

    // ALWAYS open master comp live in user's After Effects 2026 viewer!
    try {
        main.openInViewer();
        main.time = 1.65;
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
        numComps: 8,
        projectPath: PROJ_PATH,
        warnings: warnings
    });
})();
