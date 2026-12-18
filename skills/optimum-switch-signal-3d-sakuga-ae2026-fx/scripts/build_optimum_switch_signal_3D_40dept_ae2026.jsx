// ============================================================================
// OPTIMUM SIGNAL x "SWITCH SIGNAL / 2026" — TRUE 3D 40-DEPARTMENT REBUILD (V2)
// 1620x1080 (3:2) @ 30fps | 16-bit | 19.1333s (574 frames) | 15 EXACT SHOTS
// Powered by AE Studio 40-Dept SDK v4.0:
//   - Dept 20 (Logo3D):      18-Slice 2.5D Extruded 3D Metallic Optimum Monument
//   - Dept 10 (Orbit3D):     Gimbal-Free 3-Axis 3D Camera & Hero Orbit Rigs
//   - Dept 16 (Text3D):      True ADBE Advanced 3D Extruded "2026" & "SWITCH SIGNAL/SPEED"
//   - Dept 23 (Parallax3D):  3D Tilted Architectural Floor + Multi-Plane Z-Space
//   - Dept 26 (LightingVFX): 3-Point 3D Lights + Volumetric God-Rays + CC Light Sweep + Leaks
//   - Dept 27 (Particles3D): Camera-Aware 3D CC Particle World Dust, Embers & Soft Bokeh
//   - Dept 28 (Optics):      Optics Compensation Lens Warp + Native RGB Chromatic Split
// ZERO Flat 2D Clipart Intro | ZERO ADBE Fractal Noise | ZERO Black Gaps!
// ============================================================================

(function () {
    var ROOT       = "c:/Users/Refalia/Downloads/Video Motion/";
    var SDK_PATH   = ROOT + "ae_studio_40dept/00-core-sdk-and-linter/ae_studio_sdk.jsx";
    var PROJ_DIR   = ROOT + "optimum_threejs_studio/ref_new_0416/";
    var CUT_DIR    = PROJ_DIR + "assets/cutouts/";
    var PLATE_DIR  = PROJ_DIR + "assets/plates_2k/";
    var VFX_DIR    = PROJ_DIR + "assets/vfx/";
    var BRAND_DIR  = PROJ_DIR + "assets/brand/";
    var BRAND_ALT  = ROOT + "optimum_ae_studio/assets_clean/";
    var AUDIO_PATH = PROJ_DIR + "assets/google_music_synced_48k.wav";
    var SAVE_AEP   = ROOT + "optimum_ae_studio/projects/Optimum_SwitchSignal_OpsiC_40Dept_AE2026.aep";

    // 1. Load Full 40-Dept 2D->3D & VFX Modules!
    $.evalFile(new File(SDK_PATH));
    AEStudio.loadDepartments(["02", "08", "10", "12", "16", "20", "21", "23", "26", "27", "28", "34", "00-qa"]);

    if (app.project) {
        app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
    }
    app.newProject();
    var proj = app.project;
    proj.bitsPerChannel = 16;

    var fCut   = proj.items.addFolder("01_SAKUGA_CUTOUTS_2K");
    var fPlate = proj.items.addFolder("02_SAKUGA_PLATES_2K");
    var fVfx   = proj.items.addFolder("03_THREEJS_VFX_PASSES");
    var fBrand = proj.items.addFolder("04_OFFICIAL_OPTIMUM_BRAND");
    var fAud   = proj.items.addFolder("05_AUDIO_48K");
    var fPre   = proj.items.addFolder("06_PRECOMPS_ADV3D");

    function imp(path, folder) {
        var f = new File(path);
        if (!f.exists) throw new Error("[SwitchSignal-3D] Missing footage: " + path);
        var it = proj.importFile(new ImportOptions(f));
        if (folder) it.parentFolder = folder;
        return it;
    }

    var CUT = {
        opt1: imp(CUT_DIR + "cut_01_optimum_sprint.png",       fCut),
        sun:  imp(CUT_DIR + "cut_02_sunday_switch_pose.png",   fCut),
        sor:  imp(CUT_DIR + "cut_03_soros_upsidedown_leap.png",fCut),
        fla:  imp(CUT_DIR + "cut_04_flash_sprint.png",         fCut),
        jul:  imp(CUT_DIR + "cut_05_jultoshi_switch_pose.png", fCut),
        opt2: imp(CUT_DIR + "cut_06_optimum_2026_leap.png",    fCut)
    };

    var PL = {
        sunEyes:  imp(PLATE_DIR + "plate_01_sunday_eyes_macro.jpg",  fPlate),
        sorEyes:  imp(PLATE_DIR + "plate_02_soros_eye_macro.jpg",    fPlate),
        sorDive:  imp(PLATE_DIR + "plate_03_soros_crowd_dive.jpg",   fPlate),
        julEyes:  imp(PLATE_DIR + "plate_04_jultoshi_eyes_macro.jpg",fPlate),
        optVisor: imp(PLATE_DIR + "plate_05_optimum_visor_macro.jpg",fPlate),
        sunWhite: imp(PLATE_DIR + "plate_06_sunday_white_lunge.jpg", fPlate),
        julWhite: imp(PLATE_DIR + "plate_07_jultoshi_white_lunge.jpg",fPlate)
    };

    var VFX = {
        tunnel: imp(VFX_DIR + "vfx_02_crimson_tunnel.mp4",      fVfx),
        vortex: imp(VFX_DIR + "vfx_03_ink_vortex_impact.mp4",   fVfx),
        xslash: imp(VFX_DIR + "vfx_04_cobalt_xslash.mp4",       fVfx)
    };

    var optMarkExact  = imp(BRAND_DIR + "optimum_official_mark_exact.png", fBrand);
    var optLogo3DPath = (new File(BRAND_ALT + "official_optimum_logo_3d.png")).exists
        ? (BRAND_ALT + "official_optimum_logo_3d.png")
        : (BRAND_DIR + "official_optimum_logo_3d.png");
    var optWordPath = (new File(BRAND_ALT + "official_optimum_wordmark_white.png")).exists
        ? (BRAND_ALT + "official_optimum_wordmark_white.png")
        : (BRAND_DIR + "optimum_wordmark_white_v2.png");
    var optLogo3D   = imp(optLogo3DPath, fBrand);
    var optWordmark = imp(optWordPath,   fBrand);
    var audItem     = imp(AUDIO_PATH,    fAud);

    // 2. Master 16-Bit 3D Composition (1620x1080 @ 30fps)
    var W = 1620, H = 1080, FPS = 30, DUR = 19.1333;
    var comp = proj.items.addComp("OPTIMUM_SWITCH_SIGNAL_40DEPT", W, H, 1.0, DUR, FPS);
    comp.bgColor = [8 / 255, 9 / 255, 14 / 255];
    comp.motionBlur = true;
    comp.shutterAngle = 150;
    comp.samplesPerFrame = 8;

    var audL = comp.layers.add(audItem);
    audL.name = "AUDIO_GOOGLE_MUSIC_MIDNIGHT_VELOCITY_48K";

    // =========================================================================
    // HELPERS (Dimension-Safe Ease, 2.5D Hero Extrusion, Advanced 3D PreComps)
    // =========================================================================
    function ease(prop, infIn, infOut) {
        var n = prop.numKeys;
        if (n < 2) return;
        var vType = prop.propertyValueType;
        var dims = 1;
        if (vType === PropertyValueType.TwoD || vType === PropertyValueType.TwoD_SPATIAL) dims = 2;
        else if (vType === PropertyValueType.ThreeD || vType === PropertyValueType.ThreeD_SPATIAL) dims = 3;
        var eIn = [], eOut = [];
        for (var d = 0; d < dims; d++) {
            eIn.push(new KeyframeEase(0, infIn || 80));
            eOut.push(new KeyframeEase(0, infOut || 62));
        }
        for (var k = 1; k <= n; k++) {
            try { prop.setTemporalEaseAtKey(k, eIn, eOut); } catch (e) {}
        }
    }

    function setRange(layer, t0, t1) {
        layer.inPoint = t0;
        layer.outPoint = t1;
    }

    function addSolid(targetComp, name, rgb, t0, t1, is3D) {
        var s = targetComp.layers.addSolid(rgb, name, targetComp.width, targetComp.height, 1.0, targetComp.duration);
        if (is3D) s.threeDLayer = true;
        setRange(s, t0, t1);
        return s;
    }

    function addShapePoly(targetComp, name, pts, fillRgb, strokeRgb, strokeW, t0, t1, is3D) {
        var sh = targetComp.layers.addShape();
        sh.name = name;
        if (is3D) sh.threeDLayer = true;
        var grp = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var pg = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
        var myShape = new Shape();
        myShape.vertices = pts;
        myShape.closed = true;
        pg.property("ADBE Vector Shape").setValue(myShape);
        if (fillRgb) {
            var fl = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
            fl.property("ADBE Vector Fill Color").setValue(fillRgb);
        }
        if (strokeRgb && strokeW > 0) {
            var st = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Color").setValue(strokeRgb);
            st.property("ADBE Vector Stroke Width").setValue(strokeW);
        }
        sh.transform.position.setValue(is3D ? [W * 0.5, H * 0.5, 0] : [W * 0.5, H * 0.5]);
        setRange(sh, t0, t1);
        return sh;
    }

    // 2.5D VOLUMETRIC HERO EXTRUSION (Turns any 2D cutout PNG into solid 3D depth-extruded hero + volumetric aura!)
    function add25DExtrudedHero(name, cutItem, t0, t1, opts) {
        var o = opts || {};
        var slices = o.slices || 6;
        var stepZ  = o.stepZ  || 4.5;
        var dir    = o.flipX ? -1 : 1;
        var hScale = ((H * (o.heightRatio || 0.62)) / cutItem.height) * 100.0;

        // Gimbal-free 3D Pivot Null so entire 2.5D hero + depth slices + glow aura orbit together!
        var pivot = comp.layers.addNull(DUR);
        pivot.name = name + "_3D_PIVOT";
        pivot.threeDLayer = true;
        setRange(pivot, t0, t1);

        var p0 = o.pos0 || [W * 0.5, H * 0.52, -30];
        var p1 = o.pos1 || [W * 0.5, H * 0.50, -75];
        pivot.transform.position.setValueAtTime(t0, p0);
        if (o.posMid) pivot.transform.position.setValueAtTime(t0 + (t1 - t0) * 0.35, o.posMid);
        pivot.transform.position.setValueAtTime(t1, p1);
        ease(pivot.transform.position, 80, 60);

        // True 3D multi-axis Y/X/Z rotation on hero pivot!
        pivot.transform.yRotation.setValueAtTime(t0, o.yaw0 !== undefined ? o.yaw0 : -24 * dir);
        pivot.transform.yRotation.setValueAtTime(t1, o.yaw1 !== undefined ? o.yaw1 :  18 * dir);
        ease(pivot.transform.yRotation, 78, 60);

        pivot.transform.xRotation.setValueAtTime(t0, o.pitch0 !== undefined ? o.pitch0 : 10);
        pivot.transform.xRotation.setValueAtTime(t1, o.pitch1 !== undefined ? o.pitch1 : -5);
        ease(pivot.transform.xRotation, 78, 60);

        pivot.transform.zRotation.setValueAtTime(t0, o.roll0 !== undefined ? o.roll0 : -5 * dir);
        pivot.transform.zRotation.setValueAtTime(t1, o.roll1 !== undefined ? o.roll1 :  4 * dir);
        ease(pivot.transform.zRotation, 78, 60);

        var sc0 = o.sc0 || 0.90, sc1 = o.sc1 || 1.06;
        pivot.transform.scale.setValueAtTime(t0, [sc0 * 100, sc0 * 100, 100]);
        if (o.scMid) pivot.transform.scale.setValueAtTime(t0 + (t1 - t0) * 0.25, [o.scMid * 100, o.scMid * 100, 100]);
        pivot.transform.scale.setValueAtTime(t1, [sc1 * 100, sc1 * 100, 100]);
        ease(pivot.transform.scale, 82, 60);

        // Rear Volumetric Aura / Rim Backlight Slice (Dept 26 Volumetric God-Rays!)
        var aura = comp.layers.add(cutItem);
        aura.name = name + "_VOLUMETRIC_AURA";
        aura.threeDLayer = true;
        aura.parent = pivot;
        aura.transform.position.setValue([0, 0, (slices + 2) * stepZ]);
        aura.transform.scale.setValue([hScale * dir * 1.04, hScale * 1.04, 100]);
        aura.blendingMode = BlendingMode.ADD;
        aura.transform.opacity.setValue(o.auraOpacity || 58);
        var aFill = aura.Effects.addProperty("ADBE Fill");
        aFill.property("ADBE Fill-0002").setValue(o.rimRgb || [0.16, 0.56, 1.0]);
        var rfb = aura.Effects.addProperty("CC Radial Fast Blur");
        rfb.property("CC Radial Fast Blur-0002").setValue(68);
        rfb.property("CC Radial Fast Blur-0003").setValue(3); // Zoom = Brightest!
        setRange(aura, t0, t1);

        // 2.5D Extrusion Depth Slices (Real dark metallic/rim thickness visible when orbiting in 3D!)
        for (var i = slices; i >= 1; i--) {
            var sl = comp.layers.add(cutItem);
            sl.name = name + "_DEPTH_" + i;
            sl.threeDLayer = true;
            sl.parent = pivot;
            sl.transform.position.setValue([0, 0, i * stepZ]);
            sl.transform.scale.setValue([hScale * dir, hScale, 100]);
            var fl = sl.Effects.addProperty("ADBE Fill");
            var col = (i === slices) ? (o.rimRgb || [0.14, 0.45, 1.0]) : (o.extrudeRgb || [0.06, 0.07, 0.12]);
            fl.property("ADBE Fill-0002").setValue(col);
            sl.transform.opacity.setValue(i === slices ? 92 : 95);
            sl.motionBlur = false;
            setRange(sl, t0, t1);
        }

        // Front Crisp 2K Hero Face + Specular CC Light Sweep!
        var front = comp.layers.add(cutItem);
        front.name = name + "_FACE_2K";
        front.threeDLayer = true;
        front.parent = pivot;
        front.transform.position.setValue([0, 0, 0]);
        front.transform.scale.setValue([hScale * dir, hScale, 100]);
        front.motionBlur = false;
        setRange(front, t0, t1);

        // Diagonal Specular Light Sweep gliding across the 2K hero!
        if (o.withSweep !== false) {
            var sw = front.Effects.addProperty("CC Light Sweep");
            var swC = sw.property("CC Light Sweep-0001");
            if (swC) {
                swC.setValueAtTime(t0, [cutItem.width * 0.10, cutItem.height * 0.35]);
                swC.setValueAtTime(Math.min(t1, t0 + 0.72), [cutItem.width * 0.90, cutItem.height * 0.60]);
                ease(swC, 80, 60);
            }
            sw.property("CC Light Sweep-0002").setValue(-28);
            sw.property("CC Light Sweep-0004").setValue(85);
            sw.property("CC Light Sweep-0005").setValue(24);
            sw.property("CC Light Sweep-0006").setValue(12);
        }

        return { pivot: pivot, front: front, aura: aura };
    }

    // TRUE 3D EXTRUDED ADVANCED 3D TITLE PRE-COMP FACTORY (Dept 16!)
    function makeAdv3DTitleComp(compName, line1, line2, size1, size2, col1, col2, extrudeDepth, yaw0, yaw1) {
        var pc = proj.items.addComp(compName, W, H, 1.0, 2.2, FPS);
        pc.parentFolder = fPre;
        try { pc.renderer = "ADBE Advanced 3d"; } catch (e) {}

        function mkTxt(str, sz, rgb, yOff) {
            var t = pc.layers.addText(str);
            t.threeDLayer = true;
            var tp = t.property("ADBE Text Properties").property("ADBE Text Document");
            var td = tp.value;
            td.text = str;
            td.font = "Impact";
            td.fontSize = sz;
            td.tracking = 18;
            td.fillColor = rgb;
            td.applyFill = true;
            td.applyStroke = true;
            td.strokeColor = [0.04, 0.04, 0.07];
            td.strokeWidth = 6;
            td.justification = ParagraphJustification.CENTER_JUSTIFY;
            tp.setValue(td);
            var rc = t.sourceRectAtTime(0.1, false);
            t.transform.anchorPoint.setValue([rc.left + rc.width * 0.5, rc.top + rc.height * 0.5, 0]);
            t.transform.position.setValue([W * 0.5, H * 0.5 + yOff, 0]);
            try {
                var geo = t.property("ADBE Extrsn Options Group");
                geo.property("ADBE Extrsn Depth").setValue(extrudeDepth);
                geo.property("ADBE Bevel Styles").setValue(2);
                geo.property("ADBE Bevel Depth").setValue(6);
            } catch (e) {}
            try {
                var mat = t.property("ADBE Material Options Group");
                mat.property("ADBE Specular Coefficient").setValue(92);
                mat.property("ADBE Shininess Coefficient").setValue(78);
                mat.property("ADBE Metal Coefficient").setValue(55);
            } catch (e) {}
            return t;
        }

        var piv = pc.layers.addNull(2.2);
        piv.threeDLayer = true;
        piv.transform.position.setValue([W * 0.5, H * 0.5, 0]);
        piv.transform.yRotation.setValueAtTime(0, yaw0);
        piv.transform.yRotation.setValueAtTime(1.1, yaw1);
        ease(piv.transform.yRotation, 80, 62);
        piv.transform.xRotation.setValueAtTime(0, -14);
        piv.transform.xRotation.setValueAtTime(1.1, 8);
        ease(piv.transform.xRotation, 80, 62);

        if (line2) {
            var t1 = mkTxt(line1, size1, col1, -68); t1.parent = piv;
            var t2 = mkTxt(line2, size2, col2,  72); t2.parent = piv;
        } else {
            var tSingle = mkTxt(line1, size1, col1, -24); tSingle.parent = piv;
        }

        var lAmb = pc.layers.addLight("AMB", [W * 0.5, H * 0.5]);
        lAmb.lightType = LightType.AMBIENT;
        lAmb.lightOption.intensity.setValue(68);

        var lKey = pc.layers.addLight("KEY_SPOT", [W * 0.5, H * 0.5]);
        lKey.lightType = LightType.POINT;
        lKey.transform.position.setValue([240, 120, -950]);
        lKey.lightOption.intensity.setValue(165);
        lKey.lightOption.color.setValue([1.0, 0.96, 0.98]);

        var lRimC = pc.layers.addLight("RIM_CYAN", [W * 0.5, H * 0.5]);
        lRimC.lightType = LightType.POINT;
        lRimC.transform.position.setValue([1480, 880, -480]);
        lRimC.lightOption.intensity.setValue(140);
        lRimC.lightOption.color.setValue([0.22, 0.62, 1.0]);

        var lRimR = pc.layers.addLight("RIM_RED", [W * 0.5, H * 0.5]);
        lRimR.lightType = LightType.POINT;
        lRimR.transform.position.setValue([140, 900, -420]);
        lRimR.lightOption.intensity.setValue(120);
        lRimR.lightOption.color.setValue([1.0, 0.14, 0.25]);

        var c3 = pc.layers.addCamera("CAM_ADV3D", [W * 0.5, H * 0.5]);
        c3.transform.position.setValue([W * 0.5, H * 0.5, -1420]);
        return pc;
    }

    // Build ALL 3 True Advanced 3D Extruded Title Pre-Comps!
    var comp3D_2026   = makeAdv3DTitleComp("PRECOMP_3D_2026", "2026", null, 320, 0, [0.90, 0.30, 0.48], null, 88, -28, 22);
    var comp3D_SwSig  = makeAdv3DTitleComp("PRECOMP_3D_SWITCH_SIGNAL", "SWITCH", "SIGNAL", 168, 128, [0.92, 0.06, 0.12], [0.14, 0.34, 1.0], 54, -22, 16);
    var comp3D_SwSpd  = makeAdv3DTitleComp("PRECOMP_3D_SWITCH_SPEED",  "SWITCH", "SPEED",  168, 128, [0.92, 0.06, 0.12], [0.14, 0.34, 1.0], 54,  22, -16);

    function addVectorArrow3D(name, startPt, endPt, headLen, headW, rgb, strokeW, t0, t1, drawDur, zPos) {
        var sh = comp.layers.addShape();
        sh.name = name;
        sh.threeDLayer = true;
        var root = sh.property("ADBE Root Vectors Group");
        var gShaft = root.addProperty("ADBE Vector Group");
        var pShaft = gShaft.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
        var sShaft = new Shape(); sShaft.vertices = [startPt, endPt]; sShaft.closed = false;
        pShaft.property("ADBE Vector Shape").setValue(sShaft);
        var st = gShaft.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue(rgb);
        st.property("ADBE Vector Stroke Width").setValue(strokeW);
        st.property("ADBE Vector Stroke Line Cap").setValue(2);
        var trim = gShaft.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        trim.property("ADBE Vector Trim End").setValueAtTime(t0, 0);
        trim.property("ADBE Vector Trim End").setValueAtTime(t0 + (drawDur || 0.20), 100);
        ease(trim.property("ADBE Vector Trim End"), 85, 60);

        var dx = endPt[0] - startPt[0], dy = endPt[1] - startPt[1];
        var len = Math.sqrt(dx * dx + dy * dy) || 1;
        var ux = dx / len, uy = dy / len, px = -uy, py = ux;
        var gHead = root.addProperty("ADBE Vector Group");
        var pHead = gHead.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
        var sHead = new Shape();
        sHead.vertices = [
            [endPt[0] + ux * (headLen * 0.45), endPt[1] + uy * (headLen * 0.45)],
            [endPt[0] - ux * (headLen * 0.65) + px * headW, endPt[1] - uy * (headLen * 0.65) + py * headW],
            [endPt[0] - ux * (headLen * 0.65) - px * headW, endPt[1] - uy * (headLen * 0.65) - py * headW]
        ];
        sHead.closed = true;
        pHead.property("ADBE Vector Shape").setValue(sHead);
        gHead.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(rgb);
        var hOp = gHead.property("ADBE Vector Transform Group").property("ADBE Vector Group Opacity");
        hOp.setValueAtTime(t0 + (drawDur || 0.20) * 0.5, 0);
        hOp.setValueAtTime(t0 + (drawDur || 0.20) * 0.85, 100);

        sh.transform.position.setValue([W * 0.5, H * 0.5, zPos || -95]);
        // Subtle 16-bit neon glow on 3D vector arrows
        var gl = sh.Effects.addProperty("ADBE Glo2");
        gl.property("ADBE Glo2-0002").setValue(55);
        gl.property("ADBE Glo2-0003").setValue(24);
        gl.property("ADBE Glo2-0004").setValue(0.45);
        setRange(sh, t0, t1);
        return sh;
    }

    function addCurvedRibbon3D(name, verts, inT, outT, rgb, strokeW, t0, t1, drawDur, zPos) {
        var sh = comp.layers.addShape();
        sh.name = name;
        sh.threeDLayer = true;
        var grp = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var pg = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
        var s = new Shape(); s.vertices = verts; s.inTangents = inT; s.outTangents = outT; s.closed = false;
        pg.property("ADBE Vector Shape").setValue(s);
        var stIn = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        stIn.property("ADBE Vector Stroke Color").setValue(rgb);
        stIn.property("ADBE Vector Stroke Width").setValue(strokeW);
        var stOut = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        stOut.property("ADBE Vector Stroke Color").setValue([0.04, 0.03, 0.05]);
        stOut.property("ADBE Vector Stroke Width").setValue(strokeW + 12);
        var trim = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        trim.property("ADBE Vector Trim End").setValueAtTime(t0, 0);
        trim.property("ADBE Vector Trim End").setValueAtTime(t0 + (drawDur || 0.22), 100);
        ease(trim.property("ADBE Vector Trim End"), 85, 65);
        sh.transform.position.setValue([W * 0.5, H * 0.5, zPos || -75]);
        setRange(sh, t0, t1);
        return sh;
    }

    function addStarburst3D(name, cx, cy, outerR, innerR, points, rgb, t0, t1, delay, zPos) {
        var sh = comp.layers.addShape();
        sh.name = name;
        sh.threeDLayer = true;
        var grp = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var pg = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
        var pts = [];
        for (var i = 0; i < points * 2; i++) {
            var ang = (i / (points * 2)) * Math.PI * 2 - Math.PI * 0.5;
            var r = (i % 2 === 0) ? outerR : innerR;
            if (i % 2 === 0) r *= (0.86 + ((i * 37) % 28) / 100.0);
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        var s = new Shape(); s.vertices = pts; s.closed = true;
        pg.property("ADBE Vector Shape").setValue(s);
        grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(rgb);
        var st = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue([0.04, 0.04, 0.06]);
        st.property("ADBE Vector Stroke Width").setValue(5);

        sh.transform.position.setValue([cx, cy, zPos]);
        var ts = t0 + (delay || 0);
        sh.transform.scale.setValueAtTime(ts, [0, 0, 100]);
        sh.transform.scale.setValueAtTime(ts + 0.14, [116, 116, 100]);
        sh.transform.scale.setValueAtTime(ts + 0.24, [100, 100, 100]);
        ease(sh.transform.scale, 82, 60);
        sh.transform.zRotation.setValueAtTime(ts, -22);
        sh.transform.zRotation.setValueAtTime(t1, 18);
        sh.transform.yRotation.setValueAtTime(ts, -18);
        sh.transform.yRotation.setValueAtTime(t1, 16);
        setRange(sh, t0, t1);
        return sh;
    }

    function addTextLayer(name, str, fontName, fontSize, fillRgb, strokeRgb, strokeW, justify, pos, t0, t1, is3D) {
        var tl = comp.layers.addText(str);
        tl.name = name;
        if (is3D) tl.threeDLayer = true;
        var tp = tl.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tp.value;
        td.text = str;
        td.font = fontName || "Impact";
        td.fontSize = fontSize || 120;
        td.fillColor = fillRgb || [1, 1, 1];
        td.applyFill = true;
        if (strokeRgb && strokeW > 0) {
            td.applyStroke = true; td.strokeColor = strokeRgb; td.strokeWidth = strokeW; td.strokeOverFill = false;
        } else { td.applyStroke = false; }
        td.justification = justify || ParagraphJustification.CENTER_JUSTIFY;
        tp.setValue(td);
        try {
            var rc = tl.sourceRectAtTime(t0 + 0.05, false);
            var ax = (justify === ParagraphJustification.LEFT_JUSTIFY) ? rc.left : (rc.left + rc.width * 0.5);
            var ay = rc.top + rc.height * 0.5;
            tl.transform.anchorPoint.setValue(is3D ? [ax, ay, 0] : [ax, ay]);
        } catch (e) {}
        tl.transform.position.setValue(pos);
        setRange(tl, t0, t1);
        return tl;
    }

    // 3D PERSPECTIVE MACRO PLATE WITH NATIVE RGB CHROMATIC BURST & 3D ORBIT TILT!
    function add3DMacroPlate(item, name, t0, t1, opts) {
        var o = opts || {};
        var l = comp.layers.add(item);
        l.name = name;
        l.threeDLayer = true;
        var baseSc = Math.max(W / item.width, H / item.height) * 100.0;
        l.transform.position.setValue([W * 0.5, H * 0.5, 110]);
        l.transform.scale.setValueAtTime(t0, [baseSc * (o.s0 || 1.06) * 1.10, baseSc * (o.s0 || 1.06) * 1.10, 100]);
        l.transform.scale.setValueAtTime(t1, [baseSc * (o.s1 || 1.15) * 1.10, baseSc * (o.s1 || 1.15) * 1.10, 100]);
        ease(l.transform.scale, 78, 58);

        // True 3D perspective camera tilt across the macro portrait!
        l.transform.yRotation.setValueAtTime(t0, o.yaw0 !== undefined ? o.yaw0 : -14);
        l.transform.yRotation.setValueAtTime(t1, o.yaw1 !== undefined ? o.yaw1 :  12);
        ease(l.transform.yRotation, 76, 58);
        l.transform.xRotation.setValueAtTime(t0, o.pitch0 !== undefined ? o.pitch0 : 6);
        l.transform.xRotation.setValueAtTime(t1, o.pitch1 !== undefined ? o.pitch1 : -4);
        ease(l.transform.xRotation, 76, 58);
        l.transform.zRotation.setValueAtTime(t0, o.roll0 || -2.5);
        l.transform.zRotation.setValueAtTime(t1, o.roll1 ||  2.0);
        ease(l.transform.zRotation, 76, 58);

        if (o.withSweep) {
            AEStudio.LightingVFX.applySpecularLightSweep(l, t0 + 0.05, { duration: Math.min(0.65, t1 - t0), sweepIntensity: 32, width: 90, direction: -32 });
        }
        setRange(l, t0, t1);

        // Clean ZERO-GREEN-BUG RGB Chromatic Split Fringe Burst on beat impact!
        // Base 2K plate stays 100% full-color RGB; two subtle ADD Red/Cyan edge-fringe dupes pulse on hit!
        if (o.withChroma) {
            var cDur = Math.min(0.28, (t1 - t0) * 0.55);
            var dupR = l.duplicate();
            dupR.name = name + "_FRINGE_R";
            dupR.blendingMode = BlendingMode.ADD;
            dupR.Effects.addProperty("ADBE Fill").property("ADBE Fill-0002").setValue([1.0, 0.12, 0.22]);
            dupR.transform.position.setValueAtTime(t0, [W * 0.5 - 14, H * 0.5, 106]);
            dupR.transform.position.setValueAtTime(t0 + cDur, [W * 0.5, H * 0.5, 106]);
            dupR.transform.opacity.setValueAtTime(t0, 28);
            dupR.transform.opacity.setValueAtTime(t0 + cDur, 0);
            setRange(dupR, t0, t0 + cDur + 0.04);

            var dupC = l.duplicate();
            dupC.name = name + "_FRINGE_C";
            dupC.blendingMode = BlendingMode.ADD;
            dupC.Effects.addProperty("ADBE Fill").property("ADBE Fill-0002").setValue([0.12, 0.68, 1.0]);
            dupC.transform.position.setValueAtTime(t0, [W * 0.5 + 14, H * 0.5, 107]);
            dupC.transform.position.setValueAtTime(t0 + cDur, [W * 0.5, H * 0.5, 107]);
            dupC.transform.opacity.setValueAtTime(t0, 28);
            dupC.transform.opacity.setValueAtTime(t0 + cDur, 0);
            setRange(dupC, t0, t0 + cDur + 0.04);
        }
        return l;
    }

    // =========================================================================
    // SHOT #01 (0.000 - 0.833s): TRUE 18-SLICE 3D EXTRUDED METALLIC OPTIMUM MONUMENT!
    // (ZERO FLAT 2D CLIPART! Powered by Dept 20 Logo3D + Dept 26 God-Rays + Dept 27 3D Sparks!)
    // =========================================================================
    {
        // Rich obsidian radial studio backdrop
        var bg01 = addSolid(comp, "S01_OBSIDIAN_VOID", [0.02, 0.025, 0.05], 0.0, 0.833, true);
        bg01.transform.position.setValue([W * 0.5, H * 0.5, 520]);
        bg01.transform.scale.setValue([160, 160, 100]);
        var r01 = bg01.Effects.addProperty("ADBE Ramp");
        r01.property("ADBE Ramp-0001").setValue([W * 0.5, H * 0.5]);
        r01.property("ADBE Ramp-0002").setValue([0.05, 0.11, 0.34]);
        r01.property("ADBE Ramp-0003").setValue([W * 0.5, H * 1.15]);
        r01.property("ADBE Ramp-0004").setValue([0.015, 0.018, 0.032]);
        r01.property("ADBE Ramp-0005").setValue(2); // Radial ramp!

        // 3D Orbiting Neon Energy Ring Rings (True 3D tilted vector toruses in Z-space!)
        function add3DOrbitRing(rName, rx, ry, colRgb, tiltX, tiltY, zOff, spinSign) {
            var sh = comp.layers.addShape();
            sh.name = rName;
            sh.threeDLayer = true;
            var grp = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var el = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
            el.property("ADBE Vector Ellipse Size").setValue([rx * 2, ry * 2]);
            var st = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Color").setValue(colRgb);
            st.property("ADBE Vector Stroke Width").setValue(10);
            var tr = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
            tr.property("ADBE Vector Trim End").setValue(78);
            tr.property("ADBE Vector Trim Offset").setValueAtTime(0, 0);
            tr.property("ADBE Vector Trim Offset").setValueAtTime(0.833, 320 * spinSign);
            sh.transform.position.setValue([W * 0.5, H * 0.5, zOff]);
            sh.transform.xRotation.setValue(tiltX);
            sh.transform.yRotation.setValueAtTime(0, tiltY);
            sh.transform.yRotation.setValueAtTime(0.833, tiltY + 90 * spinSign);
            sh.transform.scale.setValueAtTime(0, [85, 85, 100]);
            sh.transform.scale.setValueAtTime(0.65, [110, 110, 100]);
            sh.transform.scale.setValueAtTime(0.833, [340, 340, 100]);
            ease(sh.transform.scale, 84, 62);
            sh.blendingMode = BlendingMode.ADD;
            var gl = sh.Effects.addProperty("ADBE Glo2");
            gl.property("ADBE Glo2-0002").setValue(35);
            gl.property("ADBE Glo2-0003").setValue(42);
            gl.property("ADBE Glo2-0004").setValue(1.1);
            setRange(sh, 0.0, 0.833);
            return sh;
        }
        add3DOrbitRing("S01_3D_RING_COBALT",  340, 340, [0.18, 0.58, 1.0], 68, -24, -10,  1);
        add3DOrbitRing("S01_3D_RING_CRIMSON", 390, 390, [0.95, 0.10, 0.32], 74,  32,  10, -1);

        // OFFICIAL OPTIMUM MARK -> DEPT 20 TRUE 18-SLICE 2.5D EXTRUDED 3D METALLIC MONUMENT!
        var logoBase = comp.layers.add(optMarkExact);
        logoBase.name = "S01_OPTIMUM_3D_MONUMENT";
        logoBase.threeDLayer = true;
        var lSc = (460 / optMarkExact.width) * 100.0;
        logoBase.transform.position.setValue([W * 0.5, H * 0.5, -20]);
        logoBase.transform.scale.setValue([lSc, lSc, 100]);
        // Metallic silver-cyan front face tint
        var flFront = logoBase.Effects.addProperty("ADBE Fill");
        flFront.property("ADBE Fill-0002").setValue([0.90, 0.95, 1.0]);
        setRange(logoBase, 0.0, 0.833);

        var zStack = AEStudio.Logo3D.extrudeRasterLogoZStack25D(comp, logoBase, {
            name: "S01_OPT_3D",
            stackCount: 18,
            stepZ: 2.6,
            sideShadeColor: "#1D4ED8",
            backRimColor: "#EF4444",
            animateOrbit: false
        });
        // Dramatic 3D Orbit + Z-Launch straight into Shot #02!
        var pv = zStack.pivot;
        pv.transform.yRotation.setValueAtTime(0.00, -52);
        pv.transform.yRotation.setValueAtTime(0.62,  18);
        pv.transform.yRotation.setValueAtTime(0.833, 95);
        ease(pv.transform.yRotation, 82, 62);

        pv.transform.xRotation.setValueAtTime(0.00,  22);
        pv.transform.xRotation.setValueAtTime(0.62,  -6);
        pv.transform.xRotation.setValueAtTime(0.833, -24);
        ease(pv.transform.xRotation, 82, 62);

        pv.transform.position.setValueAtTime(0.00, [W * 0.5, H * 0.5, 90]);
        pv.transform.position.setValueAtTime(0.62, [W * 0.5, H * 0.5, -50]);
        pv.transform.position.setValueAtTime(0.833, [W * 0.5, H * 0.5, -540]);
        ease(pv.transform.position, 86, 65);

        // Dept 26: Blazing Volumetric God-Rays behind the 3D Extruded Optimum Logo!
        var godRays = AEStudio.LightingVFX.applyVolumetricGodRays(comp, zStack.frontFace, {
            accentColor: "#2563EB",
            amount: 82,
            opacity: 84,
            tintPct: 92
        });
        godRays.parent = pv;
        godRays.transform.position.setValue([0, 0, 56]);
        godRays.moveAfter(zStack.slices[zStack.slices.length - 1]);

        // 2-frame electric blue 3D silhouette slam bridging cleanly into Shot #02 (0.767 - 0.833s)
        var flsh = comp.layers.add(CUT.opt1);
        flsh.name = "S01_BLUE_SILHOUETTE_FLASH";
        flsh.threeDLayer = true;
        var fl2 = flsh.Effects.addProperty("ADBE Fill");
        fl2.property("ADBE Fill-0002").setValue([0.12, 0.28, 1.0]);
        var fs = (H * 0.72 / CUT.opt1.height) * 100.0;
        flsh.transform.position.setValue([W * 0.56, H * 0.49, -120]);
        flsh.transform.scale.setValue([fs, fs, 100]);
        flsh.transform.yRotation.setValue(-18);
        setRange(flsh, 0.767, 0.833);
    }

    // =========================================================================
    // HELPER: TRUE 3D ARCHITECTURAL ROOFTOP STAGE + 2.5D EXTRUDED HERO (Shots #02 & #09)
    // =========================================================================
    function build3DRooftopSprint(tag, cutItem, t0, t1, flipDir, rimRgb) {
        var dir = flipDir ? -1 : 1;
        // 1. Deep Crimson 3D Sky Plane (Far Z = +420 for massive parallax!)
        var bg = addSolid(comp, tag + "_CRIMSON_SKY", [0.74, 0.0, 0.04], t0, t1, true);
        bg.transform.position.setValue([W * 0.5, H * 0.5, 420]);
        bg.transform.scale.setValue([165, 165, 100]);
        var ramp = bg.Effects.addProperty("ADBE Ramp");
        ramp.property("ADBE Ramp-0001").setValue([W * 0.5, H * 0.18]);
        ramp.property("ADBE Ramp-0002").setValue([0.86, 0.01, 0.05]);
        ramp.property("ADBE Ramp-0003").setValue([W * 0.5, H * 1.0]);
        ramp.property("ADBE Ramp-0004").setValue([0.22, 0.0, 0.02]);

        // 2. Giant Cast Silhouette Shadow on Far Wall (Z = +260 -> true parallax lag behind hero!)
        var shad = comp.layers.add(cutItem);
        shad.name = tag + "_WALL_SHADOW";
        shad.threeDLayer = true;
        shad.Effects.addProperty("ADBE Fill").property("ADBE Fill-0002").setValue([0.20, 0.0, 0.02]);
        var sSh = (H * 0.88 / cutItem.height) * 100.0;
        shad.transform.scale.setValue([sSh * dir, sSh, 100]);
        shad.transform.position.setValueAtTime(t0, [W * 0.5 - 140 * dir, H * 0.44, 260]);
        shad.transform.position.setValueAtTime(t1, [W * 0.5 + 180 * dir, H * 0.38, 260]);
        shad.transform.opacity.setValue(46);
        ease(shad.transform.position, 76, 58);
        setRange(shad, t0, t1);

        // 3. Dept 23: True 90deg X-Rotated 3D Perspective Metallic Rooftop Floor + Angled Edge!
        var floor3D = AEStudio.ParallaxFaux3D.create3DReflectiveFloorPlane(comp, {
            name: tag + "_3D_ROOFTOP_FLOOR",
            color: "#D8C2C0",
            width: 3400,
            height: 2200,
            floorY: H * 0.72,
            inPoint: t0,
            outPoint: t1
        });
        floor3D.transform.xRotation.setValue(84);
        floor3D.transform.zRotation.setValue(-4 * dir);
        // Subtle crisp architectural grid overlay on the 3D floor!
        try {
            var gridFx = floor3D.Effects.addProperty("ADBE Grid");
            AEStudio.safeSet(gridFx, "ADBE Grid-0001", [1700, 1100], "gridAnchor");
            AEStudio.safeSet(gridFx, "ADBE Grid-0002", [1940, 1340], "gridCorner");
            AEStudio.safeSet(gridFx, "ADBE Grid-0006", 5, "gridBorder");
            AEStudio.safeSet(gridFx, "ADBE Grid-0008", [0.16, 0.04, 0.06], "gridCol");
            AEStudio.safeSet(gridFx, "ADBE Grid-0009", 0.35, "gridOp");
        } catch (e) {}

        // Sharp Metallic Front Bevel Edge Plane
        var edge = addShapePoly(comp, tag + "_RIDGE_EDGE",
            [[-1200, 185], [1200, 105], [1200, 560], [-1200, 560]],
            [0.62, 0.49, 0.50], [0.06, 0.02, 0.03], 6, t0, t1, true);
        edge.transform.position.setValue([W * 0.5, H * 0.5 + 50, 95]);

        // 4. 2.5D DEPTH-EXTRUDED 3D ORBITING HERO (8-Slice Depth + Volumetric Rim + CC Light Sweep!)
        add25DExtrudedHero(tag + "_HERO", cutItem, t0, t1, {
            slices: 7,
            stepZ: 4.0,
            flipX: flipDir,
            heightRatio: 0.62,
            pos0: [W * 0.5 - 160 * dir, H * 0.51, -25],
            pos1: [W * 0.5 + 120 * dir, H * 0.48, -95],
            yaw0: -28 * dir,
            yaw1:  22 * dir,
            pitch0: 10,
            pitch1: -4,
            roll0: -6 * dir,
            roll1:  4 * dir,
            sc0: 0.88,
            sc1: 1.06,
            rimRgb: rimRgb || [0.18, 0.62, 1.0],
            extrudeRgb: [0.07, 0.04, 0.09],
            auraOpacity: 62
        });

        // 5. Screen-Blend Crimson/Cobalt Light Leak Entry Wash (Dept 26!)
        AEStudio.LightingVFX.addLightLeakWash(comp, t0 + 0.14, {
            duration: 0.55,
            accentColor: flipDir ? "#2563EB" : "#EF4444",
            peakOpacity: 34,
            originXRatio: flipDir ? 0.18 : 0.84,
            originYRatio: 0.22
        });
    }

    // =========================================================================
    // HELPER: 3D TUNNEL + 10-SLICE EXTRUDED COBALT SILHOUETTE + GOD-RAYS (Shots #03 & #10)
    // =========================================================================
    function build3DTunnelBurst(tag, cutItem, t0, t1) {
        var tun = comp.layers.add(VFX.tunnel);
        tun.name = tag + "_THREEJS_TUNNEL";
        tun.threeDLayer = true;
        tun.startTime = t0;
        tun.transform.position.setValue([W * 0.5, H * 0.5, 220]);
        tun.transform.scale.setValue([124, 124, 100]);
        setRange(tun, t0, t1);

        // 2.5D Extruded Electric Cobalt Silhouette flying OUT of the 3D tunnel!
        var silObj = add25DExtrudedHero(tag + "_SILHOUETTE", cutItem, t0, t1, {
            slices: 8,
            stepZ: 5.0,
            heightRatio: 0.64,
            pos0: [W * 0.5, H * 0.5, 160],
            pos1: [W * 0.5, H * 0.5, -180],
            yaw0: -48,
            yaw1:  36,
            pitch0: 18,
            pitch1: -10,
            roll0: -18,
            roll1:  12,
            sc0: 0.28,
            scMid: 0.72,
            sc1: 1.18,
            rimRgb: [0.22, 0.68, 1.0],
            extrudeRgb: [0.03, 0.08, 0.42],
            auraOpacity: 78,
            withSweep: false
        });
        var flSil = silObj.front.Effects.addProperty("ADBE Fill");
        flSil.property("ADBE Fill-0002").setValue([0.08, 0.20, 0.85]);
    }

    // =========================================================================
    // HELPER: TRUE 3D "SWITCH SIGNAL / SPEED" SEQUENCE (Shots #05 & #12)
    // =========================================================================
    function build3DSwitchSequence(tag, cutItem, whitePlate, adv3DTitleComp, t0, t1, rimRgb) {
        var tGridEnd  = t0 + 0.444;
        var tWhiteEnd = t0 + 0.833;

        // Sub-beat A: Crimson 3D Perspective Grid + 2.5D Orbiting Hero Sweep
        var gridBg = addSolid(comp, tag + "_A_CRIMSON_BG", [0.74, 0.0, 0.04], t0, tGridEnd, true);
        gridBg.transform.position.setValue([W * 0.5, H * 0.5, 340]);
        gridBg.transform.scale.setValue([155, 155, 100]);
        var disc = addShapePoly(comp, tag + "_A_ECLIPSE",
            (function(){ var a=[]; for(var i=0;i<36;i++){var r=i/36*Math.PI*2; a.push([-240+Math.cos(r)*260, 10+Math.sin(r)*260]);} return a; })(),
            [0.24, 0.0, 0.02], null, 0, t0, tGridEnd, true);
        disc.transform.position.setValue([W * 0.5, H * 0.5, 220]);
        for (var g = -2; g <= 2; g++) {
            var ln = addShapePoly(comp, tag + "_A_LINE_" + g,
                [[-1100, g * 210 - 180], [1100, g * 210 + 180], [1100, g * 210 + 188], [-1100, g * 210 - 172]],
                [0.06, 0.01, 0.02], null, 0, t0, tGridEnd, true);
            ln.transform.position.setValue([W * 0.5, H * 0.5, 160]);
        }
        add25DExtrudedHero(tag + "_A_HERO", cutItem, t0, tGridEnd, {
            slices: 6, stepZ: 4.5, flipX: true, heightRatio: 0.72,
            pos0: [W * 0.62, H * 0.55, 10],
            pos1: [W * 0.46, H * 0.53, -65],
            yaw0: 26, yaw1: -22, pitch0: 8, pitch1: -4, roll0: 4, roll1: -4,
            sc0: 0.94, sc1: 1.06, rimRgb: rimRgb
        });

        // Sub-beat B: Stark White Comic Lunge in True 3D Tilt + Chromatic Burst!
        add3DMacroPlate(whitePlate, tag + "_B_WHITE_LUNGE", tGridEnd, tWhiteEnd, {
            s0: 1.02, s1: 1.14, yaw0: -14, yaw1: 14, pitch0: 6, pitch1: -4, roll0: -2, roll1: 2.5,
            withChroma: true, withSweep: false
        });

        // Sub-beat C: TRUE 3D MULTI-PLANE "SWITCH SIGNAL / SPEED" SHOWCASE!
        var bgC = addSolid(comp, tag + "_C_CRIMSON", [0.73, 0.0, 0.04], tWhiteEnd, t1, true);
        bgC.transform.position.setValue([W * 0.5, H * 0.5, 360]);
        bgC.transform.scale.setValue([160, 160, 100]);

        // Far-back depth curved ribbons (Z = +80) + Foreground floating ribbons (Z = -105) for real 3D parallax!
        addCurvedRibbon3D(tag + "_C_RIBBON_RED1",
            [[-480, -560], [-360, -40], [-520, 480]],
            [[0,0], [90,-180], [80,-120]], [[-40,160], [-110,190], [0,0]],
            [0.88, 0.04, 0.08], 36, tWhiteEnd, t1, 0.22, -105);
        addCurvedRibbon3D(tag + "_C_RIBBON_BLUE1",
            [[-410, -560], [-250, 20], [-390, 520]],
            [[0,0], [70,-190], [50,-140]], [[-20,160], [-90,210], [0,0]],
            [0.24, 0.54, 1.0], 28, tWhiteEnd + 0.04, t1, 0.24, -125);
        addCurvedRibbon3D(tag + "_C_RIBBON_RED2",
            [[-310, -560], [-170, 60], [-270, 540]],
            [[0,0], [60,-180], [40,-130]], [[10,160], [-70,190], [0,0]],
            [0.92, 0.06, 0.10], 24, tWhiteEnd + 0.07, t1, 0.25, 65);

        // Midground 2.5D Extruded 3D Orbiting Hero (Right of center, Z = +15 -> -25)
        add25DExtrudedHero(tag + "_C_HERO", cutItem, tWhiteEnd, t1, {
            slices: 7, stepZ: 4.5, flipX: false, heightRatio: 0.78,
            pos0: [W * 0.67, H * 0.56, 20],
            pos1: [W * 0.63, H * 0.54, -25],
            yaw0: -26, yaw1: 18, pitch0: 8, pitch1: -4, roll0: -3, roll1: 2,
            sc0: 0.96, sc1: 1.04, rimRgb: rimRgb
        });

        // Foreground TRUE 3D EXTRUDED "SWITCH SIGNAL" / "SWITCH SPEED" Title (Dept 16 Advanced 3D!)
        var title3D = comp.layers.add(adv3DTitleComp);
        title3D.name = tag + "_C_ADV3D_TITLE";
        title3D.threeDLayer = true;
        title3D.startTime = tWhiteEnd;
        title3D.transform.position.setValue([W * 0.48, H * 0.50, -85]);
        title3D.transform.scale.setValueAtTime(tWhiteEnd, [114, 114, 100]);
        title3D.transform.scale.setValueAtTime(tWhiteEnd + 0.16, [82, 82, 100]);
        title3D.transform.scale.setValueAtTime(tWhiteEnd + 0.26, [86, 86, 100]);
        ease(title3D.transform.scale, 86, 62);
        setRange(title3D, tWhiteEnd, t1);

        // Foreground 3D Neon Trim-Paths Opposing Arrows framing 3D Title cleanly (Z = -135!)
        addVectorArrow3D(tag + "_C_ARROW_BLUE_TOP", [-350, -186], [315, -186], 54, 30, [0.14, 0.38, 1.0], 20, tWhiteEnd + 0.02, t1, 0.20, -135);
        addVectorArrow3D(tag + "_C_ARROW_RED_BOT",  [ 310,  196], [-245, 196], 46, 25, [0.98, 0.10, 0.16], 16, tWhiteEnd + 0.08, t1, 0.20, -135);
    }

    // =========================================================================
    // HELPER: COBALT X-SLASH -> 3D SPINNING DROP -> 3D TILTED MACRO (Shots #06 & #13)
    // =========================================================================
    function build3DCobaltFlip(tag, cutItem, macroPlate, stampL1, stampL2, t0, t1) {
        var tSlashEnd = t0 + 0.367;
        var tDropEnd  = t0 + 0.700;

        // Sub-beat A: Three.js Electric Cobalt X-Slash on Black (Pre-rolled -0.14s -> ZERO dark gap!)
        var sl = comp.layers.add(VFX.xslash);
        sl.name = tag + "_A_COBALT_XSLASH";
        sl.startTime = t0 - 0.14;
        sl.transform.position.setValue([W * 0.5, H * 0.5]);
        setRange(sl, t0, tSlashEnd);

        // Sub-beat B: True 3D Spinning Hero Drop — ZERO Z-INTERSECTION!
        // Strict Z-layer separation: BG (+480) -> Stripes (+380) -> Seal (+260, flat X=0) -> Arrow (+160) -> Hero (-20..-95)!
        var bgB = addSolid(comp, tag + "_B_RED_BASE", [0.76, 0.01, 0.04], tSlashEnd, tDropEnd, true);
        bgB.transform.position.setValue([W * 0.5, H * 0.5, 480]);
        bgB.transform.scale.setValue([185, 185, 100]);
        for (var k = -2; k <= 2; k++) {
            var stp = addShapePoly(comp, tag + "_B_STRIPE_" + k,
                [[-1400, k * 260 - 400], [1400, k * 260 + 280], [1400, k * 260 + 375], [-1400, k * 260 - 305]],
                [0.06, 0.18, 0.92], null, 0, tSlashEnd, tDropEnd, true);
            stp.transform.position.setValue([W * 0.5, H * 0.5, 380]);
        }
        var seal = addShapePoly(comp, tag + "_B_SEAL",
            (function(){ var a=[]; for(var i=0;i<48;i++){var r=i/48*Math.PI*2; a.push([Math.cos(r)*250, Math.sin(r)*250]);} return a; })(),
            [0.03, 0.04, 0.08], [0.22, 0.65, 1.0], 14, tSlashEnd, tDropEnd, true);
        seal.transform.position.setValue([W * 0.5, H * 0.52, 260]);
        seal.transform.xRotation.setValue(0);
        seal.transform.zRotation.setValueAtTime(tSlashEnd, 0);
        seal.transform.zRotation.setValueAtTime(tDropEnd, 90);

        // Giant glowing Electric Blue Arrow cleanly BEHIND hero (Z = +160) so it NEVER slices through character!
        addVectorArrow3D(tag + "_B_BLUE_ARROW_DIVE", [-520, -520], [420, 400], 130, 78, [0.10, 0.34, 1.0], 42, tSlashEnd, tDropEnd, 0.22, 160);

        add25DExtrudedHero(tag + "_B_UPSIDEDOWN", cutItem, tSlashEnd, tDropEnd, {
            slices: 6, stepZ: 4.5, heightRatio: 0.62,
            pos0: [W * 0.48, H * 0.49, -30],
            pos1: [W * 0.50, H * 0.54, -95],
            yaw0: -26, yaw1: 22, pitch0: 10, pitch1: -8, roll0: -14, roll1: 10,
            sc0: 0.92, sc1: 1.04, rimRgb: [0.18, 0.62, 1.0]
        });

        // Sub-beat C: 3D Tilted 2K Macro Portrait + RGB Chromatic Split + Specular Sheen + 3D Stamp!
        add3DMacroPlate(macroPlate, tag + "_C_MACRO_PLATE", tDropEnd, t1, {
            s0: 0.96, s1: 1.04, yaw0: -12, yaw1: 10, pitch0: 4, pitch1: -3, roll0: -1.5, roll1: 1.5,
            withChroma: true, withSweep: true
        });
        addTextLayer(tag + "_C_STAMP_L1", stampL1, "Impact", 66, [0.12, 0.42, 1.0], [0.96, 0.97, 0.99], 4,
            ParagraphJustification.LEFT_JUSTIFY, [88, H - 142, -90], tDropEnd + 0.02, t1, true);
        addTextLayer(tag + "_C_STAMP_L2", stampL2, "Impact", 46, [0.12, 0.42, 1.0], [0.96, 0.97, 0.99], 3,
            ParagraphJustification.LEFT_JUSTIFY, [88, H - 84, -90], tDropEnd + 0.04, t1, true);
    }

    // =========================================================================
    // HELPER: TRUE 3D COBALT SKY LEAP OVER ADV-3D "2026" + DEPTH STARBURSTS (Shots #07 & #14)
    // =========================================================================
    function build3DCobalt2026Leap(tag, cutItem, t0, t1, plungeToBlack) {
        // 1. Vivid Cobalt Sky Backdrop (Z = +460 for massive 3D camera orbit parallax!)
        var sky = addSolid(comp, tag + "_COBALT_SKY", [0.11, 0.24, 0.85], t0, t1, true);
        sky.transform.position.setValue([W * 0.5, H * 0.5, 460]);
        sky.transform.scale.setValue([175, 175, 100]);

        // 2. 3D White Architectural Pillar Pedestal
        var pillar = addShapePoly(comp, tag + "_WHITE_PEDESTAL",
            [[-150, 290], [150, 290], [195, 580], [-195, 580]],
            [0.92, 0.94, 0.98], [0.06, 0.07, 0.10], 5, t0, t1, true);
        pillar.transform.position.setValue([W * 0.5, H * 0.5 + 30, 140]);

        // 3. Five Pop-Comic Starbursts Spread Across TRUE 3D Z-DEPTH (+220 to -115!)
        addStarburst3D(tag + "_BURST_RED",    W * 0.50, H * 0.29, 285, 110, 11, [0.88, 0.04, 0.10], t0, t1, 0.00, 210);
        addStarburst3D(tag + "_BURST_BLUE",   W * 0.16, H * 0.35, 230, 88,  10, [0.06, 0.10, 0.86], t0, t1, 0.02, 160);
        addStarburst3D(tag + "_BURST_PURPLE", W * 0.78, H * 0.54, 215, 82,  9,  [0.64, 0.08, 0.94], t0, t1, 0.04, 110);
        addStarburst3D(tag + "_BURST_CYAN",   W * 0.23, H * 0.58, 130, 50,  9,  [0.14, 0.78, 1.00], t0, t1, 0.06, -40);
        addStarburst3D(tag + "_BURST_CRIM2",  W * 0.86, H * 0.26, 115, 44,  8,  [0.94, 0.14, 0.34], t0, t1, 0.07, -105);

        // 4. True Advanced 3D Extruded "2026" (88px Depth + 3D Orbiting Camera inside Pre-Comp!)
        var t26 = comp.layers.add(comp3D_2026);
        t26.name = tag + "_3D_EXTRUDED_2026";
        t26.threeDLayer = true;
        t26.startTime = t0;
        t26.transform.position.setValue([W * 0.5, H * 0.44, 55]);
        t26.transform.scale.setValueAtTime(t0, [80, 80, 100]);
        t26.transform.scale.setValueAtTime(t0 + 0.18, [96, 96, 100]);
        t26.transform.scale.setValueAtTime(t1, plungeToBlack ? [112, 112, 100] : [100, 100, 100]);
        if (plungeToBlack) {
            t26.transform.zRotation.setValueAtTime(t1 - 0.30, 0);
            t26.transform.zRotation.setValueAtTime(t1, -22);
        }
        ease(t26.transform.scale, 84, 60);
        setRange(t26, t0, t1);

        // 5. 2.5D Extruded 3D Orbiting Hero Soaring Straight Over "2026"!
        add25DExtrudedHero(tag + "_HERO_LEAP", cutItem, t0, t1, {
            slices: 7, stepZ: 4.5, heightRatio: 0.52,
            pos0: [W * 0.5, H * 0.68, -20],
            posMid: [W * 0.5, H * 0.48, -95],
            pos1: [W * 0.5, plungeToBlack ? H * 0.64 : H * 0.44, -145],
            yaw0: -32, yaw1: 28, pitch0: 16, pitch1: -10, roll0: -8, roll1: plungeToBlack ? 18 : 6,
            sc0: 0.80, scMid: 1.00, sc1: plungeToBlack ? 1.18 : 1.06,
            rimRgb: [0.22, 0.72, 1.0],
            auraOpacity: 64
        });

        if (plungeToBlack) {
            var blk = addSolid(comp, tag + "_PLUNGE_DARK", [0.02, 0.02, 0.04], t1 - 0.24, t1, false);
            blk.transform.opacity.setValueAtTime(t1 - 0.24, 0);
            blk.transform.opacity.setValueAtTime(t1, 100);
        }
    }

    // =========================================================================
    // ASSEMBLE ALL 15 TRUE-3D SHOTS (0.000s -> 19.1333s)
    // =========================================================================

    // #02: Loop 1 Rooftop Sprint (Optimum Leader)
    build3DRooftopSprint("S02_OPT", CUT.opt1, 0.833, 1.944, false, [0.22, 0.84, 1.0]);

    // #03: Loop 1 Crimson Tunnel -> Bullseye (Optimum Leader)
    build3DTunnelBurst("S03_OPT", CUT.opt1, 1.944, 2.889);

    // #04: Loop 1 Ink Vortex -> 3D Tilted Sunday Glowing Red Eyes Macro + Chromatic Split!
    {
        var vx = comp.layers.add(VFX.vortex);
        vx.name = "S04_A_INK_VORTEX";
        vx.startTime = 2.889;
        vx.transform.position.setValue([W * 0.5, H * 0.5]);
        setRange(vx, 2.889, 3.356);
        add3DMacroPlate(PL.sunEyes, "S04_B_SUNDAY_EYES_3D", 3.356, 4.056, {
            s0: 1.16, s1: 1.02, yaw0: -16, yaw1: 14, pitch0: 8, pitch1: -5, roll0: -3, roll1: 2.5,
            withChroma: true, withSweep: true
        });
    }

    // #05: Loop 1 Grid -> White Lunge -> 3D "SWITCH SIGNAL" (Sunday)
    build3DSwitchSequence("S05_SUN", CUT.sun, PL.sunWhite, comp3D_SwSig, 4.056, 5.889, [0.98, 0.16, 0.22]);

    // #06: Loop 1 Cobalt Flip -> 3D Soros Heterochromia Macro ("99.86% FIRST")
    build3DCobaltFlip("S06_SOR", CUT.sor, PL.sorEyes, "99.86%", "FIRST", 5.889, 7.056);

    // #07: Loop 1 Cobalt Sky Leap Over Adv3D "2026" (Soros)
    build3DCobalt2026Leap("S07_SOR", CUT.sor, 7.056, 8.056, false);

    // #08: Loop 1 Overhead White Crowd Dive in 3D Tilt + Chromatic Burst + 3D Starbursts (Soros)
    {
        add3DMacroPlate(PL.sorDive, "S08_SOROS_CROWD_DIVE_3D", 8.056, 9.056, {
            s0: 1.02, s1: 1.24, yaw0: 14, yaw1: -16, pitch0: -14, pitch1: 10, roll0: -5, roll1: 6,
            withChroma: true, withSweep: false
        });
        addStarburst3D("S08_CARRY_RED",  W * 0.62, H * 0.68, 230, 86, 10, [0.88, 0.04, 0.10], 8.056, 8.40, 0.0, -110);
        addStarburst3D("S08_CARRY_BLUE", W * 0.16, H * 0.42, 180, 66, 9,  [0.08, 0.14, 0.94], 8.056, 8.40, 0.0, -125);
    }

    // #09: Loop 2 Rooftop Sprint (Flash)
    build3DRooftopSprint("S09_FLA", CUT.fla, 9.056, 10.056, true, [0.18, 0.72, 1.0]);

    // #10: Loop 2 Crimson Tunnel -> Bullseye (Flash)
    build3DTunnelBurst("S10_FLA", CUT.fla, 10.056, 11.000);

    // #11: Loop 2 Ink Vortex -> 3D Jultoshi Glowing Mask Eyes Macro + Chromatic Split!
    {
        var vx2 = comp.layers.add(VFX.vortex);
        vx2.name = "S11_A_INK_VORTEX";
        vx2.startTime = 11.000;
        vx2.transform.position.setValue([W * 0.5, H * 0.5]);
        setRange(vx2, 11.000, 11.467);
        add3DMacroPlate(PL.julEyes, "S11_B_JULTOSHI_EYES_3D", 11.467, 12.056, {
            s0: 1.18, s1: 1.04, yaw0: 16, yaw1: -14, pitch0: -6, pitch1: 6, roll0: 3, roll1: -2.5,
            withChroma: true, withSweep: true
        });
    }

    // #12: Loop 2 Grid -> White Lunge -> 3D "SWITCH SPEED" (Jultoshi)
    build3DSwitchSequence("S12_JUL", CUT.jul, PL.julWhite, comp3D_SwSpd, 12.056, 14.000, [0.68, 0.24, 1.0]);

    // #13: Loop 2 Cobalt Flip -> 3D Optimum Visor Macro ("4 NODES / DC·LDN·TYO·OH")
    build3DCobaltFlip("S13_OPT", CUT.opt2, PL.optVisor, "4 NODES", "DC·LDN·TYO·OH", 14.000, 15.167);

    // #14: Loop 2 Final Cobalt Sky Leap Over Adv3D "2026" -> Plunge to Black (Optimum Leader)
    build3DCobalt2026Leap("S14_OPT", CUT.opt2, 15.167, 16.111, true);

    // =========================================================================
    // SHOT #15 (16.111 - 19.1333s): FULL 3D CINEMA OPTIMUM MONUMENT FINALE!
    // (3D Perspective Grid Floor + Twin 3D Orbiting Neon Rings + 18-Slice 2.5D
    //  Extruded Metallic Logo + Volumetric God-Rays + RGB Split Official Wordmark!)
    // =========================================================================
    {
        var bg15 = addSolid(comp, "S15_OBSIDIAN_STUDIO", [0.02, 0.024, 0.04], 16.111, DUR, true);
        bg15.transform.position.setValue([W * 0.5, H * 0.5, 520]);
        bg15.transform.scale.setValue([175, 175, 100]);
        var r15 = bg15.Effects.addProperty("ADBE Ramp");
        r15.property("ADBE Ramp-0001").setValue([W * 0.5, H * 0.38]);
        r15.property("ADBE Ramp-0002").setValue([0.07, 0.14, 0.38]);
        r15.property("ADBE Ramp-0003").setValue([W * 0.5, H * 1.15]);
        r15.property("ADBE Ramp-0004").setValue([0.015, 0.018, 0.03]);
        r15.property("ADBE Ramp-0005").setValue(2);

        // Dept 23: True 3D Reflective Cyber-Grid Stage Floor beneath Finale Monument!
        var fl15 = AEStudio.ParallaxFaux3D.create3DReflectiveFloorPlane(comp, {
            name: "S15_3D_CYBER_FLOOR",
            color: "#090D1A",
            width: 3800,
            height: 2600,
            floorY: 855,
            inPoint: 16.111,
            outPoint: DUR
        });
        fl15.transform.xRotation.setValue(85);
        try {
            var gf15 = fl15.Effects.addProperty("ADBE Grid");
            AEStudio.safeSet(gf15, "ADBE Grid-0001", [1900, 1300], "gA");
            AEStudio.safeSet(gf15, "ADBE Grid-0002", [2100, 1500], "gC");
            AEStudio.safeSet(gf15, "ADBE Grid-0006", 4, "gB");
            AEStudio.safeSet(gf15, "ADBE Grid-0008", [0.16, 0.44, 1.0], "gCol");
            AEStudio.safeSet(gf15, "ADBE Grid-0009", 0.34, "gOp");
        } catch (e) {}
        fl15.transform.opacity.setValueAtTime(16.111, 0);
        fl15.transform.opacity.setValueAtTime(17.35, 35);
        fl15.transform.opacity.setValueAtTime(17.75, 88);

        // Helper for Finale Twin 3D Orbiting Neon Energy Rings (Matching Opening 3D DNA!)
        function addFin3DRing(rName, rx, colRgb, tiltX, tiltY, cx, cy, zOff, tA, tB, spinSign) {
            var sh = comp.layers.addShape();
            sh.name = rName;
            sh.threeDLayer = true;
            var grp = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var el = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
            el.property("ADBE Vector Ellipse Size").setValue([rx * 2, rx * 2]);
            var st = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Color").setValue(colRgb);
            st.property("ADBE Vector Stroke Width").setValue(8);
            var tr = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
            tr.property("ADBE Vector Trim End").setValue(76);
            tr.property("ADBE Vector Trim Offset").setValueAtTime(tA, 0);
            tr.property("ADBE Vector Trim Offset").setValueAtTime(tB, 420 * spinSign);
            sh.transform.position.setValue([cx, cy, zOff]);
            sh.transform.xRotation.setValue(tiltX);
            sh.transform.yRotation.setValueAtTime(tA, tiltY);
            sh.transform.yRotation.setValueAtTime(tB, tiltY + 110 * spinSign);
            sh.transform.scale.setValueAtTime(tA, [45, 45, 100]);
            sh.transform.scale.setValueAtTime(tA + 0.28, [105, 105, 100]);
            sh.transform.scale.setValueAtTime(tB, [100, 100, 100]);
            ease(sh.transform.scale, 84, 60);
            sh.blendingMode = BlendingMode.ADD;
            var gl = sh.Effects.addProperty("ADBE Glo2");
            gl.property("ADBE Glo2-0002").setValue(32);
            gl.property("ADBE Glo2-0003").setValue(38);
            gl.property("ADBE Glo2-0004").setValue(1.1);
            setRange(sh, tA, tB);
            return sh;
        }

        // Phase A (16.111 - 17.35s): 16-Slice 2.5D Extruded Metallic Glyph + 3D Neon Rings + God-Rays!
        addFin3DRing("S15_A_RING_COBALT",  260, [0.18, 0.62, 1.0], 68, -28, W * 0.5, H * 0.5, -10, 16.111, 17.35,  1);
        addFin3DRing("S15_A_RING_CRIMSON", 300, [0.96, 0.12, 0.34], 74,  30, W * 0.5, H * 0.5,  10, 16.111, 17.35, -1);

        var mGlyph = comp.layers.add(optMarkExact);
        mGlyph.name = "S15_A_GLYPH_3D";
        mGlyph.threeDLayer = true;
        var gSc = (310 / optMarkExact.width) * 100.0;
        mGlyph.transform.position.setValue([W * 0.5, H * 0.5, 0]);
        mGlyph.transform.scale.setValue([gSc, gSc, 100]);
        mGlyph.Effects.addProperty("ADBE Fill").property("ADBE Fill-0002").setValue([0.94, 0.97, 1.0]);
        setRange(mGlyph, 16.111, 17.36);

        var gStack = AEStudio.Logo3D.extrudeRasterLogoZStack25D(comp, mGlyph, {
            name: "S15_A_3D",
            stackCount: 16,
            stepZ: 2.6,
            sideShadeColor: "#1D4ED8",
            backRimColor: "#EF4444",
            animateOrbit: false
        });
        var gPv = gStack.pivot;
        gPv.transform.scale.setValueAtTime(16.111, [0, 0, 100]);
        gPv.transform.scale.setValueAtTime(16.320, [112, 112, 100]);
        gPv.transform.scale.setValueAtTime(16.950, [130, 130, 100]);
        gPv.transform.scale.setValueAtTime(17.350, [12, 12, 100]);
        ease(gPv.transform.scale, 84, 64);
        gPv.transform.yRotation.setValueAtTime(16.111, -180);
        gPv.transform.yRotation.setValueAtTime(16.820,   24);
        gPv.transform.yRotation.setValueAtTime(17.350,  200);
        ease(gPv.transform.yRotation, 82, 62);
        gPv.transform.xRotation.setValueAtTime(16.111, 24);
        gPv.transform.xRotation.setValueAtTime(17.350, -18);

        var gRays = AEStudio.LightingVFX.applyVolumetricGodRays(comp, gStack.frontFace, {
            accentColor: "#2563EB",
            amount: 80,
            opacity: 76,
            tintPct: 90
        });
        gRays.parent = gPv;
        gRays.transform.position.setValue([0, 0, 48]);
        gRays.moveAfter(gStack.slices[gStack.slices.length - 1]);

        // Phase B (17.35 - 19.133s): 18-Slice 2.5D Extruded Official 3D Mark + Twin 3D Orbit Rings + God-Rays!
        addFin3DRing("S15_B_RING_COBALT",  300, [0.20, 0.65, 1.0], 70, -24, W * 0.5, 362, -15, 17.35, DUR,  1);
        addFin3DRing("S15_B_RING_CRIMSON", 345, [0.96, 0.14, 0.36], 76,  32, W * 0.5, 362,  15, 17.35, DUR, -1);

        var logo3D = comp.layers.add(optLogo3D);
        logo3D.name = "S15_B_OFFICIAL_LOGO_3D";
        logo3D.threeDLayer = true;
        var l3Sc = (410 / optLogo3D.width) * 100.0;
        logo3D.transform.position.setValue([W * 0.5, 362, -25]);
        logo3D.transform.scale.setValue([l3Sc, l3Sc, 100]);
        setRange(logo3D, 17.35, DUR);

        var finStack = AEStudio.Logo3D.extrudeRasterLogoZStack25D(comp, logo3D, {
            name: "S15_FINALE_3D",
            stackCount: 18,
            stepZ: 2.8,
            sideShadeColor: "#1D4ED8",
            backRimColor: "#EF4444",
            animateOrbit: false
        });
        var fPv = finStack.pivot;
        fPv.transform.scale.setValueAtTime(17.35, [48, 48, 100]);
        fPv.transform.scale.setValueAtTime(17.60, [108, 108, 100]);
        fPv.transform.scale.setValueAtTime(17.82, [100, 100, 100]);
        fPv.transform.scale.setValueAtTime(DUR,   [106, 106, 100]);
        ease(fPv.transform.scale, 84, 60);
        // Strong 3D angle sweep so the 18-slice metallic blue/crimson extrusion depth pops unmistakably!
        fPv.transform.yRotation.setValueAtTime(17.35, -54);
        fPv.transform.yRotation.setValueAtTime(17.95,  24);
        fPv.transform.yRotation.setValueAtTime(DUR,   -18);
        ease(fPv.transform.yRotation, 80, 62);
        fPv.transform.xRotation.setValueAtTime(17.35,  22);
        fPv.transform.xRotation.setValueAtTime(17.95,  -8);
        fPv.transform.xRotation.setValueAtTime(DUR,     6);
        ease(fPv.transform.xRotation, 78, 60);

        var finRays = AEStudio.LightingVFX.applyVolumetricGodRays(comp, finStack.frontFace, {
            accentColor: "#2563EB",
            amount: 84,
            opacity: 80,
            tintPct: 92
        });
        finRays.parent = fPv;
        finRays.transform.position.setValue([0, 0, 56]);
        finRays.moveAfter(finStack.slices[finStack.slices.length - 1]);

        // Screen-Blend Electric Blue Light Leak Sweep on Finale Reveal!
        AEStudio.LightingVFX.addLightLeakWash(comp, 17.48, {
            duration: 0.72,
            accentColor: "#2563EB",
            peakOpacity: 36,
            originXRatio: 0.50,
            originYRatio: 0.36
        });

        // RGB-Split Official Wordmark + Clean Endpoints!
        var wSc = (620 / optWordmark.width) * 100.0;
        var wmR = comp.layers.add(optWordmark);
        wmR.name = "S15_B_WORDMARK_RGB_RED";
        wmR.threeDLayer = true;
        wmR.blendingMode = BlendingMode.ADD;
        wmR.Effects.addProperty("ADBE Fill").property("ADBE Fill-0002").setValue([0.98, 0.14, 0.20]);
        wmR.transform.scale.setValue([wSc, wSc, 100]);
        wmR.transform.position.setValueAtTime(17.44, [W * 0.5 - 32, 610, -45]);
        wmR.transform.position.setValueAtTime(17.82, [W * 0.5 - 3,  610, -45]);
        wmR.transform.opacity.setValueAtTime(17.44, 96);
        wmR.transform.opacity.setValueAtTime(17.96, 0);
        ease(wmR.transform.position, 82, 60);
        setRange(wmR, 17.44, 17.98);

        var wmB = comp.layers.add(optWordmark);
        wmB.name = "S15_B_WORDMARK_RGB_BLUE";
        wmB.threeDLayer = true;
        wmB.blendingMode = BlendingMode.ADD;
        wmB.Effects.addProperty("ADBE Fill").property("ADBE Fill-0002").setValue([0.14, 0.42, 1.0]);
        wmB.transform.scale.setValue([wSc, wSc, 100]);
        wmB.transform.position.setValueAtTime(17.44, [W * 0.5 + 32, 610, -45]);
        wmB.transform.position.setValueAtTime(17.82, [W * 0.5 + 3,  610, -45]);
        wmB.transform.opacity.setValueAtTime(17.44, 96);
        wmB.transform.opacity.setValueAtTime(17.96, 0);
        ease(wmB.transform.position, 82, 60);
        setRange(wmB, 17.44, 17.98);

        var wmMain = comp.layers.add(optWordmark);
        wmMain.name = "S15_B_OFFICIAL_WORDMARK";
        wmMain.threeDLayer = true;
        wmMain.transform.position.setValue([W * 0.5, 610, -45]);
        wmMain.transform.scale.setValueAtTime(17.44, [wSc * 0.88, wSc * 0.88, 100]);
        wmMain.transform.scale.setValueAtTime(17.68, [wSc * 1.03, wSc * 1.03, 100]);
        wmMain.transform.scale.setValueAtTime(17.86, [wSc * 1.00, wSc * 1.00, 100]);
        ease(wmMain.transform.scale, 82, 60);
        wmMain.transform.opacity.setValueAtTime(17.44, 0);
        wmMain.transform.opacity.setValueAtTime(17.60, 100);
        AEStudio.LightingVFX.applySpecularLightSweep(wmMain, 17.75, { duration: 0.95, sweepIntensity: 44, width: 85, direction: -28 });
        setRange(wmMain, 17.44, DUR);

        var subLine = addTextLayer("S15_B_ENDPOINTS", "SIGNAL   ·   DC  ·  LONDON  ·  TOKYO  ·  OHIO",
            "SegoeUI-Bold", 32, [0.92, 0.95, 0.99], null, 0, ParagraphJustification.CENTER_JUSTIFY,
            [W * 0.5, 720, -52], 17.56, DUR, true);
        subLine.transform.opacity.setValueAtTime(17.56, 0);
        subLine.transform.opacity.setValueAtTime(17.78, 92);

        var ctaLine = addTextLayer("S15_B_URL", "getoptimum.xyz/traders",
            "SegoeUI-Bold", 34, [0.22, 0.74, 0.97], null, 0, ParagraphJustification.CENTER_JUSTIFY,
            [W * 0.5, 776, -52], 17.64, DUR, true);
        ctaLine.transform.opacity.setValueAtTime(17.64, 0);
        ctaLine.transform.opacity.setValueAtTime(17.86, 100);
    }

    // =========================================================================
    // DEPT 27: TRUE CAMERA-AWARE 3D PARTICLES (DUST + RISING EMBERS + SOFT BOKEH!)
    // Pre-rolled -3.5s so Frame 0 is ALREADY richly alive in 3D space!
    // =========================================================================
    var dust3D = AEStudio.Particles3D.create3DAmbientDustField(comp, {
        name: "VFX_3D_CAMERA_DUST",
        birthRate: 2.8,
        birthSize: 0.026,
        opacity: 76,
        accentColor: "#38BDF8"
    });
    var embers3D = AEStudio.Particles3D.createRisingEmbersField(comp, {
        name: "VFX_3D_RISING_EMBERS",
        birthRate: 3.2,
        opacity: 84,
        birthColor: "#38BDF8",
        deathColor: "#EF4444"
    });
    var bokeh3D = AEStudio.Particles3D.create3DBokehOrbsLayer(comp, {
        name: "VFX_3D_BOKEH_ORBS",
        birthRate: 0.40,
        opacity: 30,
        accentColor: "#2563EB",
        blurPx: 22
    });

    // =========================================================================
    // DEPT 28: OPTICS COMPENSATION REVERSE-LENS WARP ON ALL MAJOR BEAT TRANSITIONS!
    // =========================================================================
    var warpTimes = [0.833, 2.889, 4.889, 7.056, 9.056, 11.000, 12.900, 15.167, 17.350];
    for (var wi = 0; wi < warpTimes.length; wi++) {
        AEStudio.OpticsDistort.addOpticsZoomEdgeWarp(comp, warpTimes[wi], {
            leadSec: 0.14,
            tailSec: 0.22,
            peakFov: 56
        });
    }

    // =========================================================================
    // DEPT 02 + DEPT 10: TRUE GIMBAL-FREE 3-AXIS 3D ORBITING CAMERA RIG!
    // (Actively orbits YAW, pitches X, and Z-punches on EVERY beat so the entire
    //  video moves through genuine 3D space — ZERO flat static camera!)
    // =========================================================================
    var BEAT_IMPACTS = [0.833, 1.944, 2.889, 3.356, 4.056, 4.500, 4.889, 5.889, 6.256, 6.589, 7.056, 8.056, 9.056, 10.056, 11.000, 11.467, 12.056, 12.500, 12.900, 14.000, 14.367, 14.689, 15.167, 16.111, 17.350];
    var beatArrStr = "[" + BEAT_IMPACTS.join(",") + "]";

    var camOrbit = AEStudio.Orbit3D.createGimbalFreeOrbitRig(comp, {
        name: "MASTER_3D_CAM_ORBIT",
        x: W * 0.5,
        y: H * 0.5,
        z: 0,
        inPoint: 0,
        outPoint: DUR
    });

    // Dynamic 3D Camera Yaw Orbit per shot!
    var camYawKeys = [
        [0.000, -12], [0.580,   4], [0.800,   0],
        [0.833, -18], [1.900,  16],
        [1.944,  12], [2.850, -12],
        [2.889,   0], [3.356,  -8], [4.020,  10],
        [4.056,  14], [4.850, -12], [4.889, -15], [5.850,  15],
        [5.889,   0], [6.256, -12], [6.589,   8], [7.020,  -8],
        [7.056, -18], [8.020,  18],
        [8.056,  10], [9.020, -14],
        [9.056,  18], [10.020,-16],
        [10.056,-12], [10.960, 12],
        [11.000,  0], [11.467, 10], [12.020,-10],
        [12.056,-14], [12.860, 12], [12.900, 15], [13.960,-15],
        [14.000,  0], [14.367, 12], [14.689, -8], [15.130,  8],
        [15.167, 18], [16.080,-18],
        [16.111,-12], [17.350, 14], [19.133, -8]
    ];
    var yRotProp = camOrbit.yawNull.transform.yRotation;
    for (var yi = 0; yi < camYawKeys.length; yi++) {
        yRotProp.setValueAtTime(camYawKeys[yi][0], camYawKeys[yi][1]);
    }
    ease(yRotProp, 74, 58);

    // Subtle 3D Camera Pitch banking!
    var xRotProp = camOrbit.pitchNull.transform.xRotation;
    xRotProp.expression = "Math.sin(time * 1.45) * 4.5;";

    // Damped-Sine Beat Shake + Organic Micro-Drift on Roll/Drift Null!
    var camDrift = camOrbit.rollNull;
    camDrift.name = "Null_Continuous_Drift";
    camDrift.transform.position.expression =
        "var hits = " + beatArrStr + ";\r" +
        "var sx = 0, sy = 0;\r" +
        "for (var i = 0; i < hits.length; i++) {\r" +
        "  var dt = time - hits[i];\r" +
        "  if (dt >= 0 && dt < 0.25) {\r" +
        "    var env = Math.exp(-12.0 * dt);\r" +
        "    sx += Math.sin(dt * 88.0) * 16.0 * env;\r" +
        "    sy += Math.cos(dt * 74.0) * 18.0 * env;\r" +
        "  }\r" +
        "}\r" +
        "var fx = Math.sin(time * 2.1) * 5;\r" +
        "var fy = Math.cos(time * 1.7) * 4;\r" +
        "[value[0] + fx + sx, value[1] + fy + sy, value[2]];";
    camDrift.transform.zRotation.expression =
        "var hits = " + beatArrStr + ";\r" +
        "var sr = 0;\r" +
        "for (var i = 0; i < hits.length; i++) {\r" +
        "  var dt = time - hits[i];\r" +
        "  if (dt >= 0 && dt < 0.24) {\r" +
        "    sr += Math.sin(dt * 70.0) * 1.5 * Math.exp(-13.0 * dt);\r" +
        "  }\r" +
        "}\r" +
        "value + sr;";

    var camPush = comp.layers.addNull(DUR);
    camPush.name = "CAM_02_Z_PUSH";
    camPush.threeDLayer = true;
    camPush.parent = camDrift;
    camPush.transform.position.setValue([0, 0, 0]);
    var zPunchTimes = [0.833, 4.889, 7.056, 9.056, 12.900, 15.167, 17.350];
    var pz = camPush.transform.position;
    pz.setValueAtTime(0, [0, 0, 0]);
    for (var zi = 0; zi < zPunchTimes.length; zi++) {
        var tz = zPunchTimes[zi];
        pz.setValueAtTime(Math.max(0.05, tz - 0.10), [0, 0, 0]);
        pz.setValueAtTime(tz, [0, 0, -240]);
        pz.setValueAtTime(tz + 0.14, [0, 0, 75]);
        pz.setValueAtTime(tz + 0.34, [0, 0, 0]);
    }
    ease(pz, 78, 60);

    var cam = comp.layers.addCamera("STUDIO_CAM_3D", [W * 0.5, H * 0.5]);
    cam.parent = camPush;
    cam.transform.position.setValue([0, 0, -1500]);
    cam.transform.pointOfInterest.setValue([0, 0, 0]);

    // =========================================================================
    // DEPT 08: MASTER FINISHING ADJUSTMENT LAYER #1 (16-BIT, ZERO FRACTAL NOISE!)
    // =========================================================================
    var masterGrade = comp.layers.addSolid([1, 1, 1], "MASTER_01_40DEPT_GRADE", W, H, 1.0, DUR);
    masterGrade.adjustmentLayer = true;
    masterGrade.moveToBeginning();
    var g1 = masterGrade.Effects.addProperty("ADBE Glo2");
    g1.name = "Studio_Bloom_Tight";
    g1.property("ADBE Glo2-0002").setValue(80);
    g1.property("ADBE Glo2-0003").setValue(24);
    g1.property("ADBE Glo2-0004").setValue(0.18);

    var grain = masterGrade.Effects.addProperty("ADBE Noise2");
    grain.name = "Studio_Mono_FilmGrain";
    grain.property("ADBE Noise2-0001").setValue(2.6);
    grain.property("ADBE Noise2-0002").setValue(false);

    try {
        var vig = masterGrade.Effects.addProperty("CC Vignette");
        vig.property("CC Vignette-0001").setValue(20);
    } catch (e) {}

    // =========================================================================
    // QA + DEDUPE + SHARP HERO LOCK + RE-LOCK 30 FPS & 16-BIT + SAVE LIVE!
    // =========================================================================
    try { AEStudio.QA.run(comp); } catch (e) {}
    for (var qi = comp.numLayers; qi >= 1; qi--) {
        var ln = comp.layer(qi).name;
        if (ln === "STUDIO_MASTER_FINISH_2D") {
            comp.layer(qi).remove();
        } else if (ln.indexOf("_FACE_2K") !== -1 || ln.indexOf("_DEPTH_") !== -1 || ln.indexOf("_RIDGE_EDGE") !== -1 || ln.indexOf("_3D_ROOFTOP_FLOOR") !== -1) {
            comp.layer(qi).motionBlur = false;
        }
    }
    comp.frameRate = FPS;
    proj.bitsPerChannel = 16;
    comp.openInViewer();
    comp.time = 0.45; // Park live preview right on the TRUE 3D Extruded Optimum Monument opening!

    var saveFile = new File(SAVE_AEP);
    if (!saveFile.parent.exists) saveFile.parent.create();
    proj.save(saveFile);

    "BUILT_TRUE_3D_V2 | layers=" + comp.numLayers + " | fps=" + comp.frameRate + " | bpc=" + proj.bitsPerChannel;
})();
