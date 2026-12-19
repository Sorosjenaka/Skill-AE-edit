// ============================================================================
// OPTIMUM P30 v4 — TRUE 2D ANIME SAKUGA + AE STUDIO 85-DEPT (24.06s @ 30fps, 16-bit)
// 10x Real Animated `Omni 1.2 Flash` 2D Cel-Shaded Anime Clips (Persona 30th Poses!)
// Keyed cleanly via `Keylight 906 (1.2)` with per-clip exact H.264 chroma RGB!
// Powered by Cured AE Studio SDK v5.0.0-85dept (`Dept 04/12/28/81 Geometry2` fixed!)
// Exact 20-Shot Beat Map matching `_analysis_6132060117/video/timeline.md` & `rhythm.md`!
// Opsi B Lineup: Optimum, Soros, Flash, Sunday, Muriel (NO Jultoshi).
// Official Logo ONLY (`optimum_official_mark.png`), ZERO ADBE Fractal Noise!
// ============================================================================

(function () {
    var PROJ_DIR = "c:/Users/Refalia/Downloads/Video Motion/optimum_p30_24s";
    var AST_DIR  = PROJ_DIR + "/assets";
    var CLIP_DIR = PROJ_DIR + "/anime_clips";
    var AUD_PATH = PROJ_DIR + "/audio/orig_audio_48k.wav";
    var AEP_OUT  = PROJ_DIR + "/ae/Optimum_P30_24s_AE2026.aep";
    var SDK_PATH = "c:/Users/Refalia/Downloads/Video Motion/ae_studio_40dept/00-core-sdk-and-linter/ae_studio_sdk.jsx";

    app.project.bitsPerChannel = 16;
    $.evalFile(new File(SDK_PATH));
    var S = AEStudio;
    S.setAestheticMode("MODE_SLEEK_SAAS_GLASS");
    S.loadDepartments(["01", "02", "03", "08", "12", "13", "26", "27", "28", "34", "36", "00-qa"]);

    // Curated Persona 30th Color-Relay Palette (ZERO #000000!)
    var C_IVORY   = [243/255, 241/255, 236/255]; // #F3F1EC
    var C_DARK    = [14/255,  16/255,  21/255];  // #0E1015
    var C_MINT    = [110/255, 206/255, 198/255]; // #6ECEC6
    var C_MINT_DK = [18/255,  60/255,  68/255];  // #123C44
    var C_MINT_W  = [224/255, 252/255, 248/255];
    var C_CRIM    = [208/255, 30/255,  36/255];  // #D01E24
    var C_CRIM_DK = [56/255,  10/255,  14/255];  // #380A0E
    var C_CRIM_W  = [255/255, 224/255, 218/255];
    var C_GOLD    = [232/255, 196/255, 32/255];  // #E8C420
    var C_GOLD_DK = [52/255,  40/255,  8/255];
    var C_GOLD_LT = [255/255, 242/255, 120/255];
    var C_CORAL   = [196/255, 56/255,  58/255];  // #C4383A
    var C_CORAL_W = [255/255, 224/255, 220/255];
    var C_TEAL    = [28/255,  128/255, 148/255]; // #1C8094
    var C_TEAL_W  = [218/255, 248/255, 255/255];
    var C_VIOLET  = [42/255,  34/255,  88/255];  // #2A2258
    var C_INDIGO  = [102/255, 76/255,  182/255]; // #664CB6
    var C_VIO_W   = [232/255, 224/255, 255/255];
    var C_AMBER   = [234/255, 182/255, 62/255];  // #EAB63E
    var C_COBALT  = [32/255,  112/255, 255/255];
    var C_WHITE   = [246/255, 245/255, 241/255];
    var C_INK     = [18/255,  20/255,  26/255];

    var W = 1920, H = 1080, FPS = 30, DUR = 24.06;

    var fAssets = app.project.items.addFolder("01_ASSETS");
    var fClips  = app.project.items.addFolder("01B_ANIME_CLIPS");
    var fScenes = app.project.items.addFolder("02_SCENES");

    function imp(dir, fn, folder) {
        var f = new File(dir + "/" + fn);
        if (!f.exists) throw new Error("Missing asset: " + f.fsName);
        var it = app.project.importFile(new ImportOptions(f));
        it.parentFolder = folder;
        return it;
    }

    // 10x Real Animated `Omni 1.2 Flash` 1280x720 24fps Anime Clips
    var vOptMint   = imp(CLIP_DIR, "vid_04_opt_mint.mp4",     fClips);
    var vSorosProf = imp(CLIP_DIR, "vid_07_soros_prof.mp4",   fClips);
    var vSorosTurn = imp(CLIP_DIR, "vid_08_soros_turn.mp4",   fClips);
    var vFlashLift = imp(CLIP_DIR, "vid_09_flash_lift.mp4",   fClips);
    var vFlashProf = imp(CLIP_DIR, "vid_10_flash_prof.mp4",   fClips);
    var vSunCoral  = imp(CLIP_DIR, "vid_12_sunday_coral.mp4", fClips);
    var vMurTeal   = imp(CLIP_DIR, "vid_12_muriel_teal.mp4",  fClips);
    var vMurNoir   = imp(CLIP_DIR, "vid_14_muriel_noir.mp4",  fClips);
    var vSorosNoir = imp(CLIP_DIR, "vid_14_soros_noir.mp4",   fClips);
    var vOptViolet = imp(CLIP_DIR, "vid_16_opt_violet.mp4",   fClips);

    // Exact sampled H.264 chroma-green RGB + measured centroid X (out of 1280px)
    var KEY_INFO = {
        optMint:   { rgb: [10/255, 199/255, 72/255], cx: 633, gain: 101 },
        sorosProf: { rgb: [ 6/255, 198/255, 71/255], cx: 638, gain: 102 },
        sorosTurn: { rgb: [ 6/255, 197/255, 71/255], cx: 634, gain: 102 },
        flashLift: { rgb: [ 8/255, 194/255, 68/255], cx: 648, gain: 102 },
        flashProf: { rgb: [ 9/255, 197/255, 69/255], cx: 639, gain: 102 },
        sunCoral:  { rgb: [ 6/255, 195/255, 73/255], cx: 578, gain: 102 },
        murTeal:   { rgb: [ 4/255, 197/255, 69/255], cx: 660, gain: 102 },
        murNoir:   { rgb: [ 6/255, 200/255, 73/255], cx: 640, gain: 102 },
        sorosNoir: { rgb: [ 6/255, 200/255, 73/255], cx: 625, gain: 102 },
        optViolet: { rgb: [ 6/255, 198/255, 67/255], cx: 652, gain: 101 }
    };

    var imgOptMark   = imp(AST_DIR, "optimum_official_mark.png", fAssets);
    var imgHalftone  = imp(AST_DIR, "halftone_dots_45deg.png",   fAssets);
    var imgSpeedline = imp(AST_DIR, "speedlines_radial.png",     fAssets);

    var audioItem = null;
    var af = new File(AUD_PATH);
    if (af.exists) {
        audioItem = app.project.importFile(new ImportOptions(af));
        audioItem.parentFolder = fAssets;
    }

    // ------------------------------------------------------------------------
    // Core Helpers + Keylight 906 (1.2) Crisp Anime Chroma Key!
    // ------------------------------------------------------------------------
    function makeComp(name, dur, bg) {
        var c = app.project.items.addComp(name, W, H, 1.0, dur, FPS);
        c.bgColor = bg; c.motionBlur = true; c.shutterAngle = 180; c.shutterPhase = -90;
        c.parentFolder = fScenes;
        return c;
    }

    function applyKeylight(lyr, info) {
        var kl = lyr.property("ADBE Effect Parade").addProperty("Keylight 906");
        kl.name = "Anime_Keylight";
        S.safeSet(kl, "Keylight 906-0004", info.rgb, "screenCol");
        S.safeSet(kl, "Keylight 906-0005", info.gain || 102, "screenGain");
        S.safeSet(kl, "Keylight 906-0006", 50, "screenBalance");
        S.safeSet(kl, "Keylight 906-0012", 14, "clipBlack");
        S.safeSet(kl, "Keylight 906-0013", 86, "clipWhite");
        S.safeSet(kl, "Keylight 906-0015", -0.8, "shrinkGrow");
        S.safeSet(kl, "Keylight 906-0016", 0.55, "softness");
        return kl;
    }

    // Places a bottom-anchored keyed 1280x720 animated anime clip cleanly in 1920x1080!
    // opts: { name, info, cx, cy, scalePct, z, flipX, inPt, outPt, startOffset, remap:[tA,srcA,tB,srcB], loopPingPong }
    function placeAnimeClip(comp, item, o) {
        var l = comp.layers.add(item);
        l.name = o.name || "ANIME_HERO";
        l.audioEnabled = false;
        var info = o.info;
        var sc = (o.scalePct !== undefined) ? o.scalePct : 158;
        var ax = info.cx;
        var ay = 720;
        var tx = (o.cx !== undefined) ? o.cx : W * 0.5;
        var ty = (o.cy !== undefined) ? o.cy : 1094;

        if (o.z !== undefined && o.z !== null) {
            l.threeDLayer = true;
            l.transform.anchorPoint.setValue([ax, ay, 0]);
            l.transform.position.setValue([tx, ty, o.z]);
            l.transform.scale.setValue([o.flipX ? -sc : sc, sc, 100]);
        } else {
            l.transform.anchorPoint.setValue([ax, ay]);
            l.transform.position.setValue([tx, ty]);
            l.transform.scale.setValue([o.flipX ? -sc : sc, sc]);
        }

        // Keylight FIRST so Tint/GodRays/LightSweep operate strictly on crisp RGBA alpha!
        applyKeylight(l, info);

        var tIn = (o.inPt !== undefined) ? o.inPt : 0.0;
        if (o.remap) {
            l.timeRemapEnabled = true;
            var tr = l.property("ADBE Time Remapping");
            // Add target keys BEFORE deleting default 0/dur keys (removing all keys disables timeRemap!)
            var tA = o.remap[0], vA = o.remap[1], tB = o.remap[2], vB = o.remap[3];
            tr.setValueAtTime(tA, vA);
            tr.setValueAtTime(tB, vB);
            for (var ki = tr.numKeys; ki >= 1; ki--) {
                var kt = tr.keyTime(ki);
                if (Math.abs(kt - tA) > 0.002 && Math.abs(kt - tB) > 0.002) {
                    tr.removeKey(ki);
                }
            }
            l.timeRemapEnabled = true;
        } else if (o.loopPingPong) {
            l.timeRemapEnabled = true;
            var trL = l.property("ADBE Time Remapping");
            trL.expression = "loopOut('pingpong');";
            l.outPoint = comp.duration;
        } else {
            l.startTime = tIn - (o.startOffset || 0.0);
        }
        if (o.inPt !== undefined) l.inPoint = o.inPt;
        if (o.outPt !== undefined) l.outPoint = o.outPt;

        return l;
    }

    function addSolid3D(comp, name, col, zPos, scalePct) {
        var s = comp.layers.addSolid(col, name, W, H, 1.0, comp.duration);
        s.threeDLayer = (zPos !== null && zPos !== undefined);
        if (s.threeDLayer) {
            s.transform.position.setValue([W * 0.5, H * 0.5, zPos]);
            var sc = scalePct || 152;
            s.transform.scale.setValue([sc, sc, 100]);
        }
        return s;
    }

    function addOverlayPlate(comp, item, name, blendMode, opPct, zPos, scPct) {
        var l = comp.layers.add(item);
        l.name = name;
        l.blendingMode = blendMode || BlendingMode.MULTIPLY;
        l.transform.opacity.setValue(opPct !== undefined ? opPct : 18);
        if (zPos !== null && zPos !== undefined) {
            l.threeDLayer = true;
            l.transform.position.setValue([W * 0.5, H * 0.5, zPos]);
            var sc = scPct || 128;
            l.transform.scale.setValue([sc, sc, 100]);
        }
        return l;
    }

    function addRect(comp, name, cx, cy, w, h, col, rotDeg, zPos) {
        var sh = comp.layers.addShape();
        sh.name = name;
        if (zPos !== undefined && zPos !== null) {
            sh.threeDLayer = true;
            sh.transform.position.setValue([cx, cy, zPos]);
        } else {
            sh.transform.position.setValue([cx, cy]);
        }
        if (rotDeg) {
            if (sh.threeDLayer) sh.transform.zRotation.setValue(rotDeg);
            else sh.transform.rotation.setValue(rotDeg);
        }
        var v = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        S.safeSet(v.addProperty("ADBE Vector Shape - Rect"), "ADBE Vector Rect Size", [w, h], "rs");
        S.safeSet(v.addProperty("ADBE Vector Graphic - Fill"), "ADBE Vector Fill Color", col, "fc");
        return sh;
    }

    function addPolyMask(comp, name, pts) {
        var sh = comp.layers.addShape();
        sh.name = name;
        sh.transform.position.setValue([0, 0]);
        var v = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        var shp = new Shape();
        shp.vertices = pts;
        var zt = []; for (var i = 0; i < pts.length; i++) zt.push([0, 0]);
        shp.inTangents = zt; shp.outTangents = zt; shp.closed = true;
        v.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(shp);
        S.safeSet(v.addProperty("ADBE Vector Graphic - Fill"), "ADBE Vector Fill Color", C_WHITE, "fc");
        return sh;
    }

    function applyMatte(targetLayer, matteLayer) {
        matteLayer.moveBefore(targetLayer);
        try { targetLayer.setTrackMatte(matteLayer, TrackMatteType.ALPHA); }
        catch (eM) { targetLayer.trackMatteType = TrackMatteType.ALPHA; }
        matteLayer.enabled = false;
    }

    function addText(comp, txt, opts) {
        var o = opts || {};
        var l = comp.layers.addText(txt);
        l.name = o.name || "TXT";
        var tp = l.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tp.value;
        td.resetCharStyle();
        td.font = o.font || "Impact";
        td.fontSize = o.fontSize || 160;
        td.tracking = (o.tracking !== undefined) ? o.tracking : -10;
        td.justification = (o.just !== undefined) ? o.just : ParagraphJustification.CENTER_JUSTIFY;
        if (o.strokeOnly) {
            td.applyFill = false; td.applyStroke = true;
            td.strokeColor = o.color || C_WHITE; td.strokeWidth = o.strokeW || 4;
        } else {
            td.fillColor = o.color || C_WHITE;
            if (o.strokeCol) {
                td.applyStroke = true; td.strokeColor = o.strokeCol; td.strokeWidth = o.strokeW || 4;
            }
        }
        tp.setValue(td);
        var r = S.measureLayerRect(l, 0.05);
        var ax = (o.just === ParagraphJustification.LEFT_JUSTIFY) ? r.left : (o.just === ParagraphJustification.RIGHT_JUSTIFY ? r.right : r.centerX);
        if (o.z !== undefined && o.z !== null) {
            l.threeDLayer = true;
            l.transform.anchorPoint.setValue([ax, r.centerY, 0]);
            l.transform.position.setValue([o.x !== undefined ? o.x : W * 0.5, o.y !== undefined ? o.y : H * 0.5, o.z]);
            if (o.sy) l.transform.scale.setValue([100, o.sy, 100]);
        } else {
            l.transform.anchorPoint.setValue([ax, r.centerY]);
            l.transform.position.setValue([o.x !== undefined ? o.x : W * 0.5, o.y !== undefined ? o.y : H * 0.5]);
            if (o.sy) l.transform.scale.setValue([100, o.sy]);
        }
        return l;
    }

    function addTint(lyr, blkCol, whtCol, amt) {
        var t = S.addEffect(lyr, "ADBE Tint", "Persona_Wash");
        S.safeSet(t, "ADBE Tint-0001", blkCol, "tb");
        S.safeSet(t, "ADBE Tint-0002", whtCol, "tw");
        S.safeSet(t, "ADBE Tint-0003", amt, "ta");
        return t;
    }

    function addTickerTape(comp, name, label, bgCol, txtCol, y, rotDeg, dirSign) {
        var band = addRect(comp, name + "_BAR", W * 0.5, y, 2700, 42, bgCol, rotDeg);
        var sep = "   /   ";
        var fullStr = label + sep + label + sep + label + sep + label + sep + label + sep + label + sep + label;
        var tx = addText(comp, fullStr, {
            name: name + "_TXT", font: "Consolas-Bold", fontSize: 21, color: txtCol, tracking: 95, x: W * 0.5, y: y
        });
        tx.transform.rotation.setValue(rotDeg);
        var speed = 185 * (dirSign || -1);
        tx.transform.position.expression = "var d = time * " + speed + "; [value[0] + d, value[1] + Math.tan(degreesToRadians(" + rotDeg + ")) * d];";
        return band;
    }

    function addLightningArc(comp, name, pts, coreCol, auraCol, tStart, coreW, auraW, loopHz) {
        var hz = loopHz || 7.5;
        function buildOne(suf, col, wd, glowAmt) {
            var sh = comp.layers.addShape();
            sh.name = name + suf;
            sh.transform.position.setValue([0, 0]);
            sh.blendingMode = BlendingMode.ADD;
            var v = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
            var shp = new Shape();
            shp.vertices = pts;
            var zt = []; for (var i = 0; i < pts.length; i++) zt.push([0, 0]);
            shp.inTangents = zt; shp.outTangents = zt; shp.closed = false;
            v.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(shp);
            var st = v.addProperty("ADBE Vector Graphic - Stroke");
            S.safeSet(st, "ADBE Vector Stroke Color", col, "lc");
            S.safeSet(st, "ADBE Vector Stroke Width", wd, "lw");
            S.safeSet(st, "ADBE Vector Stroke Line Join", 2, "lj");
            var trim = v.addProperty("ADBE Vector Filter - Trim");
            trim.property("ADBE Vector Trim End").expression = "var dt = time - " + tStart + "; if (dt < 0) 0; else { var ph = (dt * " + hz + ") % 1; linear(ph, 0, 0.36, 0, 100); }";
            trim.property("ADBE Vector Trim Start").expression = "var dt = time - " + tStart + "; if (dt < 0) 0; else { var ph = (dt * " + hz + ") % 1; linear(ph, 0.32, 0.88, 0, 100); }";
            var tb = S.addEffect(sh, "ADBE Turbulent Displace", "Bolt_Jitter");
            S.safeSet(tb, "ADBE Turbulent Displace-0002", 36, "a");
            S.safeSet(tb, "ADBE Turbulent Displace-0003", 16, "s");
            var ev = tb.property("ADBE Turbulent Displace-0006");
            if (ev) ev.expression = "posterizeTime(15); random(0, 3600);";
            if (glowAmt > 0) {
                var gl = S.addEffect(sh, "ADBE Glo2", "Bolt_Glow");
                S.safeSet(gl, "ADBE Glo2-0002", S.pctTo255(35), "thr");
                S.safeSet(gl, "ADBE Glo2-0003", 95, "rad");
                S.safeSet(gl, "ADBE Glo2-0004", glowAmt, "int");
                S.safeSet(gl, "ADBE Glo2-0006", 2, "scr");
            }
            return sh;
        }
        buildOne("_AURA", auraCol, auraW || 24, 2.2);
        return buildOne("_CORE", coreCol, coreW || 7, 1.0);
    }

    function addVinylBadge(comp, cx, cy, labelCol, nameStr, subStr) {
        var disc = comp.layers.addShape();
        disc.name = "VINYL_" + nameStr;
        disc.transform.position.setValue([cx, cy]);
        var g4 = disc.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        S.safeSet(g4.addProperty("ADBE Vector Shape - Ellipse"), "ADBE Vector Ellipse Size", [14, 14], "sp");
        S.safeSet(g4.addProperty("ADBE Vector Graphic - Fill"), "ADBE Vector Fill Color", C_WHITE, "spc");
        var g3 = disc.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        S.safeSet(g3.addProperty("ADBE Vector Shape - Ellipse"), "ADBE Vector Ellipse Size", [70, 70], "lb");
        S.safeSet(g3.addProperty("ADBE Vector Graphic - Fill"), "ADBE Vector Fill Color", labelCol, "lbc");
        var g2 = disc.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        S.safeSet(g2.addProperty("ADBE Vector Shape - Ellipse"), "ADBE Vector Ellipse Size", [116, 116], "gr1");
        var gst = g2.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(gst, "ADBE Vector Stroke Color", [0.42, 0.42, 0.46], "gc"); S.safeSet(gst, "ADBE Vector Stroke Width", 2, "gw");
        var g = disc.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        S.safeSet(g.addProperty("ADBE Vector Shape - Ellipse"), "ADBE Vector Ellipse Size", [162, 162], "ds");
        var dst = g.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(dst, "ADBE Vector Stroke Color", C_WHITE, "dw"); S.safeSet(dst, "ADBE Vector Stroke Width", 4, "dw2");
        S.safeSet(g.addProperty("ADBE Vector Graphic - Fill"), "ADBE Vector Fill Color", C_INK, "df");
        disc.transform.rotation.expression = "time * 95;";

        addRect(comp, "PLATE_" + nameStr, cx, cy + 42, 184, 46, C_INK, -5);
        addRect(comp, "PBAR_" + nameStr, cx, cy + 64, 184, 6, labelCol, -5);
        var tx = addText(comp, nameStr, { name: "PTXT_" + nameStr, font: "Impact", fontSize: 28, color: C_WHITE, tracking: 60, x: cx, y: cy + 40 });
        tx.transform.rotation.setValue(-5);
        if (subStr) {
            addRect(comp, "PSBG_" + nameStr, cx, cy + 82, 184, 22, C_INK, -5);
            var stx = addText(comp, subStr, { name: "PSTXT_" + nameStr, font: "Consolas-Bold", fontSize: 13, color: C_AMBER, tracking: 35, x: cx, y: cy + 82 });
            stx.transform.rotation.setValue(-5);
        }
        return disc;
    }

    function addSolarizeGlitchFlash(comp, tStart, tEnd, blkCol, midCol, whtCol) {
        var fl = comp.layers.addSolid(C_WHITE, "VFX_SOLARIZE_FLASH", W, H, 1.0, comp.duration);
        fl.adjustmentLayer = true; fl.inPoint = tStart; fl.outPoint = tEnd;
        fl.moveToBeginning();
        S.addEffect(fl, "ADBE Invert", "Solar_Inv");
        var tri = S.addEffect(fl, "ADBE Tritone", "Solar_Tri");
        S.safeSet(tri, "ADBE Tritone-0001", whtCol, "hi");
        S.safeSet(tri, "ADBE Tritone-0002", midCol, "mid");
        S.safeSet(tri, "ADBE Tritone-0003", blkCol, "sh");
        var mos = S.addEffect(fl, "ADBE Mosaic", "Solar_Mos");
        S.safeSet(mos, "ADBE Mosaic-0001", 120, "mh");
        S.safeSet(mos, "ADBE Mosaic-0002", 68, "mv");
        S.safeSet(mos, "ADBE Mosaic-0003", 1, "ms");
        var op = fl.transform.opacity;
        op.setValueAtTime(tStart, 95);
        op.setValueAtTime(tEnd, 0);
        return fl;
    }

    function rigCam(comp, panFrom, panTo, zFrom, zTo, rollFrom, rollTo) {
        var rig = S.Camera.create3TierRig(comp, { dof: false, driftZ: -45, wiggleFreq: 0.75, wiggleAmp: 4.5 });
        var pP = rig.pan.transform.position;
        pP.setValueAtTime(0, [panFrom ? panFrom[0] : 0, panFrom ? panFrom[1] : 0, 0]);
        pP.setValueAtTime(comp.duration, [panTo ? panTo[0] : 0, panTo ? panTo[1] : 0, 0]);
        S.applyStudioEase(pP, "bart_left_peak");
        var zP = rig.zoomOrbit.transform.position;
        zP.setValueAtTime(0, [0, 0, zFrom || 0]);
        zP.setValueAtTime(comp.duration, [0, 0, zTo || -120]);
        S.applyStudioEase(zP, "bart_left_peak");
        if (rollFrom !== undefined && rollTo !== undefined) {
            var zR = rig.zoomOrbit.transform.zRotation;
            zR.setValueAtTime(0, rollFrom); zR.setValueAtTime(comp.duration, rollTo);
            S.applyStudioEase(zR, "mographGlide");
        }
        return rig;
    }

    // ------------------------------------------------------------------------
    // REUSABLE 5-HERO *LIVE ANIMATED* CUTOUT STRIP (`GRP_5HERO_SLICES`, 7.0s)
    // All 5 squad heroes ACTUALLY blink, smirk & crackle inside the mask letters!
    // ------------------------------------------------------------------------
    var grpSlice = makeComp("GRP_5HERO_SLICES", 7.0, C_DARK);
    var sliceDef = [
        { vid: vOptMint,   info: KEY_INFO.optMint,   col: C_INDIGO, sc: 142, x0: 0,    x1: 388,  cx: 225,  tBlk: [32/255,24/255,70/255], tWht: C_VIO_W },
        { vid: vSorosProf, info: KEY_INFO.sorosProf, col: C_CRIM,   sc: 162, x0: 384,  x1: 772,  cx: 578,  tBlk: C_CRIM_DK,              tWht: C_CRIM_W },
        { vid: vFlashLift, info: KEY_INFO.flashLift, col: C_GOLD,   sc: 146, x0: 768,  x1: 1156, cx: 960,  tBlk: C_GOLD_DK,              tWht: C_GOLD_LT },
        { vid: vSunCoral,  info: KEY_INFO.sunCoral,  col: C_CORAL,  sc: 152, x0: 1152, x1: 1540, cx: 1346, tBlk: [66/255,20/255,22/255], tWht: C_CORAL_W },
        { vid: vMurTeal,   info: KEY_INFO.murTeal,   col: C_TEAL,   sc: 158, x0: 1536, x1: 1920, cx: 1728, tBlk: C_MINT_DK,              tWht: C_TEAL_W }
    ];
    for (var gi = 0; gi < sliceDef.length; gi++) {
        var sd = sliceDef[gi];
        var sw = sd.x1 - sd.x0, midX = (sd.x0 + sd.x1) * 0.5;
        addRect(grpSlice, "SL_BG_" + gi, midX, H * 0.5, sw, H, sd.col, 0);
        var cl = placeAnimeClip(grpSlice, sd.vid, {
            name: "SL_ANIME_" + gi, info: sd.info, cx: sd.cx, cy: 1096, scalePct: sd.sc, loopPingPong: true
        });
        addTint(cl, sd.tBlk, sd.tWht, 20);
        applyMatte(cl, addRect(grpSlice, "SL_MSK_" + gi, midX, H * 0.5, sw, H, C_WHITE, 0));
        if (gi > 0) addRect(grpSlice, "SL_SEAM_" + gi, sd.x0, H * 0.5, 6, H, C_DARK, 0).moveToBeginning();
    }
    addOverlayPlate(grpSlice, imgHalftone, "SL_HT", BlendingMode.MULTIPLY, 14, null, 100);

    // ------------------------------------------------------------------------
    // SHOTS #01-#02 (0.00 - 2.47s): Ivory -> Datamosh Glitch -> Dark Mask!
    // ------------------------------------------------------------------------
    var c01 = makeComp("S01_02_OPEN_MASK", 2.47, C_IVORY);
    var bgD1 = c01.layers.addSolid(C_DARK, "BG_DARK", W, H, 1.0, 2.47); bgD1.inPoint = 1.20; bgD1.moveToEnd();
    var bgW1 = c01.layers.addSolid(C_IVORY, "BG_IVORY", W, H, 1.0, 2.47); bgW1.outPoint = 1.20; bgW1.moveToEnd();
    var gL1 = c01.layers.add(grpSlice); gL1.name = "GROUP_SLICES_LIVE"; gL1.transform.position.setValue([W * 0.5, H * 0.5]);
    var m1 = addText(c01, "OPTIMUM", { name: "OPEN_MASK", font: "Impact", fontSize: 515, tracking: -20, x: W * 0.5, y: H * 0.5 + 14, color: C_WHITE });
    applyMatte(gL1, m1);
    var ms1 = m1.transform.scale;
    ms1.setValueAtTime(0.0, [118, 162]); ms1.setValueAtTime(1.19, [98, 134]);
    ms1.setValueAtTime(1.20, [120, 168]); ms1.setValueAtTime(2.47, [98, 134]);
    S.applyStudioEase(ms1, "tunnelReveal");
    S.CyberGlitch.addProceduralDisplacementGlitch(c01, 1.20, { duration: 0.24, maxHorizontalPx: 140, maxVerticalPx: 26 });
    addSolarizeGlitchFlash(c01, 1.15, 1.32, [28/255, 86/255, 224/255], [108/255, 224/255, 255/255], C_WHITE);
    S.LightingVFX.addLightLeakWash(c01, 1.20, { duration: 0.48, accentColor: "iceCyan", peakOpacity: 32, originXRatio: 0.5, originYRatio: 0.5 });

    // ------------------------------------------------------------------------
    // SHOT #03 (2.47 - 2.83s): GIANT Mint-White OPTIMUM 3D Z-Portal Fly-Through!
    // ------------------------------------------------------------------------
    var c03a = makeComp("S03_TYPE_PORTAL", 0.36, C_DARK);
    var slab = addText(c03a, "OPTIMUM", { name: "PORTAL_SLAB", font: "Impact", fontSize: 540, tracking: -16, color: C_MINT_W, x: W * 0.5, y: H * 0.5 + 12, sy: 138 });
    var ss3 = slab.transform.scale;
    ss3.setValueAtTime(0.0, [86, 122]); ss3.setValueAtTime(0.36, [215, 295]);
    S.applyStudioEase(ss3, "jCutExit");
    S.LightingVFX.applySpecularLightSweep(slab, 0.0, { duration: 0.34, width: 120, sweepIntensity: 85, color: "iceCyan" });
    c03a.layers.addSolid(C_MINT_DK, "BG_PORTAL", W, H, 1.0, 0.36).moveToEnd();

    // ------------------------------------------------------------------------
    // SHOT #04 (2.83 - 4.40s): Mint-Cyan OPTIMUM — ANIMATED Visor-Tap & Grin!
    // Matches Persona 30th `shot_004_first.jpg`!
    // ------------------------------------------------------------------------
    var c04 = makeComp("S04_MINT_OPT", 1.57, C_MINT);
    var w4m = addText(c04, "OPTIMUM", { name: "WALL_OPT_MINT", font: "Impact", fontSize: 530, tracking: -16, color: C_WHITE, x: W * 0.5, y: H * 0.5 + 16, z: 160, sy: 136 });
    w4m.transform.opacity.setValue(86);
    var opt1 = placeAnimeClip(c04, vOptMint, {
        name: "OPT_MINT_ANIME", info: KEY_INFO.optMint, cx: 940, cy: 1094, scalePct: 158, z: 0, startOffset: 0.45
    });
    addTint(opt1, C_MINT_DK, C_MINT_W, 20);
    S.LightingVFX.applyVolumetricGodRays(c04, opt1, { accentColor: "iceCyan", amount: 64, opacity: 48 });
    S.LightingVFX.applySpecularLightSweep(opt1, 0.15, { duration: 0.9, width: 90, sweepIntensity: 58, color: "offWhite" });
    var dust4 = S.Particles3D.create3DAmbientDustField(c04, { birthRate: 2.2, opacity: 60, accentColor: "iceCyan" });
    dust4.moveBefore(opt1);
    addTickerTape(c04, "TP_M4_1", "OPTIMUM · HIGH-SPEED MEMORY · RLNC", C_MINT_DK, C_WHITE, 108, -3.5, -1);
    addTickerTape(c04, "TP_M4_2", "OPTIMUM SQUAD · ZERO BOTTLENECKS", C_MINT_DK, C_WHITE, 972, 3.2, 1);
    addOverlayPlate(c04, imgHalftone, "HT_M4", BlendingMode.MULTIPLY, 18, 220, 138).moveToEnd();
    addSolid3D(c04, "BG_MINT", C_MINT, 320, 152).moveToEnd();
    rigCam(c04, [80, 0], [-40, 0], 60, -120, -1.6, 0.7);

    // ------------------------------------------------------------------------
    // SHOT #05 (4.40 - 4.77s): Black Impact Reset + White Anime Slash Glint!
    // ------------------------------------------------------------------------
    var c05 = makeComp("S05_BLK_RESET", 0.37, C_DARK);
    var sl5 = addRect(c05, "WHITE_SLASH_GLINT", W * 0.5, H * 0.5, 2200, 10, C_WHITE, -16);
    sl5.inPoint = 0.12; sl5.outPoint = 0.26;
    sl5.transform.scale.setValueAtTime(0.12, [0, 220]); sl5.transform.scale.setValueAtTime(0.19, [110, 40]); sl5.transform.scale.setValueAtTime(0.26, [120, 0]);
    var gSl = S.addEffect(sl5, "ADBE Glo2", "Slash_Glow");
    S.safeSet(gSl, "ADBE Glo2-0002", S.pctTo255(20), "thr"); S.safeSet(gSl, "ADBE Glo2-0003", 90, "rad"); S.safeSet(gSl, "ADBE Glo2-0004", 2.5, "int");
    c05.layers.addSolid(C_DARK, "BG_BLK", W, H, 1.0, 0.37).moveToEnd();

    // ------------------------------------------------------------------------
    // SHOT #06 (4.77 - 5.30s): Pixel-Mosaic Cyan OPT + Glowing Ink Burst!
    // ------------------------------------------------------------------------
    var c06 = makeComp("S06_MOSAIC_SPLASH", 0.53, C_MINT);
    var w6t = addText(c06, "OPTIMUM", { name: "MOSAIC_TXT", font: "Impact", fontSize: 550, tracking: -16, color: C_MINT_DK, x: W * 0.5, y: H * 0.5 + 14, sy: 138 });
    S.CyberGlitch.applyMosaicPixelReveal(w6t, 0.0, { duration: 0.34, startBlocksH: 18, startBlocksV: 10 });
    var burstC = addRect(c06, "INK_CYAN", 1120, 515, 920, 620, [146/255, 240/255, 236/255], -10);
    burstC.inPoint = 0.08;
    var reBC = S.addEffect(burstC, "ADBE Roughen Edges", "RE_C");
    S.safeSet(reBC, "ADBE Roughen Edges-0002", 180, "b"); S.safeSet(reBC, "ADBE Roughen Edges-0003", 2.0, "sh"); S.safeSet(reBC, "ADBE Roughen Edges-0005", 64, "s");
    burstC.transform.scale.setValueAtTime(0.08, [22, 18]); burstC.transform.scale.setValueAtTime(0.50, [145, 132]);
    var burstW = addRect(c06, "INK_IVORY", 1220, 500, 740, 500, C_IVORY, 12);
    burstW.inPoint = 0.14;
    var reBW = S.addEffect(burstW, "ADBE Roughen Edges", "RE_W");
    S.safeSet(reBW, "ADBE Roughen Edges-0002", 165, "b"); S.safeSet(reBW, "ADBE Roughen Edges-0003", 2.2, "sh"); S.safeSet(reBW, "ADBE Roughen Edges-0005", 58, "s");
    burstW.transform.scale.setValueAtTime(0.14, [15, 15]); burstW.transform.scale.setValueAtTime(0.50, [120, 108]);
    var gBW = S.addEffect(burstW, "ADBE Glo2", "Ink_Bloom");
    S.safeSet(gBW, "ADBE Glo2-0002", S.pctTo255(40), "thr"); S.safeSet(gBW, "ADBE Glo2-0003", 110, "rad"); S.safeSet(gBW, "ADBE Glo2-0004", 1.2, "int");
    c06.layers.addSolid(C_MINT, "BG_S6", W, H, 1.0, 0.53).moveToEnd();

    // ------------------------------------------------------------------------
    // SHOTS #07-#08 (5.30 - 7.01s): Signal Crimson SOROS
    // #07: Strict left profile blinking -> crimson eye snap (`shot_007_first.jpg`)
    // #08: Right-weighted smirk pulling hat strap (`shot_008_last.jpg`)
    // ------------------------------------------------------------------------
    var c07 = makeComp("S07_08_CRIM_SOROS", 1.71, C_CRIM);
    var w7 = addText(c07, "OPTIMUM", { name: "WALL_OPT_CRIM", font: "Impact", fontSize: 530, tracking: -16, color: C_WHITE, x: W * 0.5, y: H * 0.5 + 15, z: 160, sy: 134 });
    w7.transform.opacity.setValue(86);
    var sP1 = placeAnimeClip(c07, vSorosProf, {
        name: "SOROS_PROF_ANIME", info: KEY_INFO.sorosProf, cx: 880, cy: 1104, scalePct: 166, z: 0,
        inPt: 0.0, outPt: 0.47, remap: [0.0, 0.72, 0.47, 1.95]
    });
    addTint(sP1, C_CRIM_DK, C_CRIM_W, 24);
    var sP2 = placeAnimeClip(c07, vSorosTurn, {
        name: "SOROS_TURN_ANIME", info: KEY_INFO.sorosTurn, cx: 1140, cy: 1104, scalePct: 170, z: 0,
        inPt: 0.47, outPt: 1.71, startOffset: 0.65
    });
    addTint(sP2, C_CRIM_DK, C_CRIM_W, 22);
    S.LightingVFX.applyVolumetricGodRays(c07, sP2, { accentColor: "amber", amount: 68, opacity: 52 });
    S.LightingVFX.applySpecularLightSweep(sP2, 0.52, { duration: 0.9, width: 85, sweepIntensity: 62, color: "amber" });
    var emb7 = S.Particles3D.createRisingEmbersField(c07, { birthRate: 3.6, opacity: 80, birthColor: "amber", deathColor: "crimson" });
    emb7.moveBefore(sP2);
    addLightningArc(c07, "BOLT_CRIM", [[150, 390], [455, 470], [665, 370], [955, 515], [1340, 385], [1690, 445]], C_WHITE, C_GOLD, 0.42, 8, 28, 9.0);
    addOverlayPlate(c07, imgSpeedline, "SPD_CRIM", BlendingMode.ADD, 24, -30, 115);
    addTickerTape(c07, "TP_C7_1", "SOROS · OPTIMUM SQUAD · CRIMSON", C_INK, C_WHITE, 108, 3.2, -1);
    addTickerTape(c07, "TP_C7_2", "INSTANT EXECUTION · NO LIMITS", C_CRIM_DK, C_WHITE, 972, -3.2, 1);
    addVinylBadge(c07, 1715, 835, C_CRIM, "SOROS", "CRIMSON BLADE");
    addOverlayPlate(c07, imgHalftone, "HT_C7", BlendingMode.MULTIPLY, 20, 220, 138).moveToEnd();
    addSolid3D(c07, "BG_CRIM", C_CRIM, 320, 152).moveToEnd();
    rigCam(c07, [-80, 12], [75, -8], 90, -145, 1.4, -0.9);

    // ------------------------------------------------------------------------
    // SHOTS #09-#11 (7.01 - 9.34s): Gold FLASH
    // #09: Low-angle visor lift + golden eye spark (`shot_009_first.jpg`)
    // #10-#11: Sharp left profile + diagonal crimson slash (`shot_010/011.jpg`)
    // ------------------------------------------------------------------------
    var c09 = makeComp("S09_11_GOLD_FLASH", 2.33, C_GOLD);
    var w9 = addText(c09, "OPTIMUM", { name: "WALL_OPT_GOLD", font: "Impact", fontSize: 530, tracking: -16, color: C_WHITE, x: W * 0.5, y: H * 0.5 + 15, z: 160, sy: 134 });
    w9.transform.opacity.setValue(88);
    var diagS = addRect(c09, "DIAG_SLASH_P4", 1040, 560, 2400, 110, C_CRIM, -24, 90);
    diagS.inPoint = 1.13;
    diagS.transform.scale.setValueAtTime(1.13, [0, 100]); diagS.transform.scale.setValueAtTime(1.38, [115, 100]);
    S.applyStudioEase(diagS.transform.scale, "bart_left_peak");
    var fP1 = placeAnimeClip(c09, vFlashLift, {
        name: "FLASH_LIFT_ANIME", info: KEY_INFO.flashLift, cx: 980, cy: 1102, scalePct: 164, z: 0,
        inPt: 0.0, outPt: 0.46, remap: [0.0, 0.25, 0.46, 2.35]
    });
    addTint(fP1, C_GOLD_DK, C_GOLD_LT, 22);
    var fP2 = placeAnimeClip(c09, vFlashProf, {
        name: "FLASH_PROF_ANIME", info: KEY_INFO.flashProf, cx: 880, cy: 1108, scalePct: 174, z: 0,
        inPt: 0.46, outPt: 2.33, startOffset: 0.55
    });
    fP2.transform.scale.setValueAtTime(0.46, [182, 182, 100]);
    fP2.transform.scale.setValueAtTime(1.12, [178, 178, 100]);
    fP2.transform.scale.setValueAtTime(1.13, [164, 164, 100]);
    fP2.transform.scale.setValueAtTime(2.33, [156, 156, 100]);
    S.applyStudioEase(fP2.transform.scale, "bart_left_peak");
    addTint(fP2, C_GOLD_DK, C_GOLD_LT, 22);
    S.LightingVFX.applyVolumetricGodRays(c09, fP2, { accentColor: "amber", amount: 70, opacity: 52 });
    S.LightingVFX.applySpecularLightSweep(fP2, 1.18, { duration: 0.9, width: 95, sweepIntensity: 66, color: "offWhite" });
    var spk9 = S.Particles3D.createRisingEmbersField(c09, { birthRate: 3.4, opacity: 78, birthColor: "offWhite", deathColor: "amber" });
    spk9.moveBefore(fP2);
    addLightningArc(c09, "BOLT_GOLD", [[110, 620], [415, 465], [735, 570], [1085, 365], [1565, 495], [1830, 390]], C_WHITE, C_GOLD_LT, 0.0, 9, 30, 8.5);
    addOverlayPlate(c09, imgSpeedline, "SPD_GOLD", BlendingMode.ADD, 26, -30, 115);
    addSolarizeGlitchFlash(c09, 0.36, 0.52, C_COBALT, [110/255, 225/255, 255/255], C_WHITE);
    addTickerTape(c09, "TP_G9_1", "FLASH · ELECTRIC SPEED · OPTIMUM", C_INK, C_GOLD_LT, 108, -3.2, 1);
    addTickerTape(c09, "TP_G9_2", "SUB-SECOND PROPAGATION", C_INK, C_WHITE, 972, 3.0, -1);
    addVinylBadge(c09, 210, 835, C_CRIM, "FLASH", "HIGH VELOCITY");
    addOverlayPlate(c09, imgHalftone, "HT_G9", BlendingMode.MULTIPLY, 18, 220, 138).moveToEnd();
    addSolid3D(c09, "BG_GOLD", C_GOLD, 320, 152).moveToEnd();
    rigCam(c09, [75, 0], [-60, 0], 95, -155, -1.4, 0.9);

    // ------------------------------------------------------------------------
    // SHOTS #12-#13 (9.34 - 11.98s): Coral × Teal DUO #1 (Persona 3 Portable!)
    // Sunday (Left, facing right) + Muriel (Right, calm stare over glasses!)
    // ------------------------------------------------------------------------
    var c12 = makeComp("S12_13_DUO_SUN_MUR", 2.64, C_TEAL);
    var bgCP = addPolyMask(c12, "BG_CORAL_POLY", [[0, 0], [1015, 0], [905, H], [0, H]]);
    bgCP.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(C_CORAL);
    var bgTB = c12.layers.addSolid(C_TEAL, "BG_TEAL", W, H, 1.0, 2.64); bgTB.moveToEnd();
    var w12 = addText(c12, "OPTIMUM", { name: "WALL_OPT_D1", font: "Impact", fontSize: 525, tracking: -16, color: C_WHITE, x: W * 0.5, y: H * 0.5 + 10, sy: 134 });
    w12.transform.opacity.setValue(80);
    var sunL = placeAnimeClip(c12, vSunCoral, {
        name: "SUNDAY_CORAL_ANIME", info: KEY_INFO.sunCoral, cx: 530, cy: 1106, scalePct: 162, startOffset: 0.45
    });
    addTint(sunL, [66/255, 20/255, 22/255], C_CORAL_W, 18);
    sunL.transform.scale.setValueAtTime(0.0, [178, 178]); sunL.transform.scale.setValueAtTime(1.19, [168, 168]);
    sunL.transform.scale.setValueAtTime(1.20, [152, 152]); sunL.transform.scale.setValueAtTime(2.64, [144, 144]);
    S.applyStudioEase(sunL.transform.scale, "bart_left_peak");
    applyMatte(sunL, addPolyMask(c12, "SUN_MSK", [[0, 0], [1012, 0], [902, H], [0, H]]));

    var murR = placeAnimeClip(c12, vMurTeal, {
        name: "MURIEL_TEAL_ANIME", info: KEY_INFO.murTeal, cx: 1410, cy: 1106, scalePct: 162, startOffset: 0.45
    });
    addTint(murR, C_MINT_DK, C_TEAL_W, 18);
    murR.transform.scale.setValueAtTime(0.0, [178, 178]); murR.transform.scale.setValueAtTime(1.19, [168, 168]);
    murR.transform.scale.setValueAtTime(1.20, [152, 152]); murR.transform.scale.setValueAtTime(2.64, [144, 144]);
    S.applyStudioEase(murR.transform.scale, "bart_left_peak");
    applyMatte(murR, addPolyMask(c12, "MUR_MSK", [[1018, 0], [W, 0], [W, H], [908, H]]));

    addRect(c12, "DUO1_DIV", W * 0.5, H * 0.5, 10, H * 1.25, C_WHITE, 5.8);
    var bok12 = S.Particles3D.create3DBokehOrbsLayer(c12, { birthRate: 0.8, opacity: 38, accentColor: "iceCyan" });
    bok12.moveToBeginning();
    addOverlayPlate(c12, imgHalftone, "HT_D1", BlendingMode.MULTIPLY, 18, null, 100).moveBefore(bgTB);
    var fl12 = c12.layers.addSolid(C_WHITE, "D1_FLASH", W, H, 1.0, 2.64);
    fl12.inPoint = 1.18; fl12.outPoint = 1.32; fl12.transform.opacity.setValueAtTime(1.18, 72); fl12.transform.opacity.setValueAtTime(1.32, 0);
    addTickerTape(c12, "TP_D12_1", "SUNDAY × MURIEL · OPTIMUM CORE", C_INK, C_WHITE, 108, 2.8, -1);
    addTickerTape(c12, "TP_D12_2", "MATHEMATICAL MEMORY LAYER", C_CRIM, C_WHITE, 972, -3.2, 1);

    // ------------------------------------------------------------------------
    // SHOTS #14-#15 (11.98 - 14.35s): Crimson Noir Faceoff (Persona 2!)
    // Exact `shot_015_last.jpg` layout: Muriel LEFT (fierce crimson glare)
    //   vs Soros RIGHT (WILD manic toothy grin + hair/talismans whipping!)
    // ------------------------------------------------------------------------
    var c14 = makeComp("S14_15_DUO_NOIR", 2.37, C_CRIM_DK);
    var w14 = addText(c14, "OPTIMUM", { name: "WALL_OPT_N", font: "Impact", fontSize: 530, tracking: -16, color: C_CRIM, x: W * 0.5, y: H * 0.5 + 14, sy: 136 });
    w14.transform.opacity.setValue(72);
    var mnL = placeAnimeClip(c14, vMurNoir, {
        name: "MURIEL_NOIR_ANIME", info: KEY_INFO.murNoir, cx: 485, cy: 1106, scalePct: 168, startOffset: 0.55
    });
    addTint(mnL, [48/255, 8/255, 12/255], C_CRIM_W, 24);
    mnL.transform.scale.setValueAtTime(0.0, [182, 182]); mnL.transform.scale.setValueAtTime(1.15, [172, 172]);
    mnL.transform.scale.setValueAtTime(1.16, [156, 156]); mnL.transform.scale.setValueAtTime(2.37, [148, 148]);
    S.applyStudioEase(mnL.transform.scale, "bart_left_peak");
    applyMatte(mnL, addPolyMask(c14, "MN_MSK", [[0, 0], [958, 0], [958, H], [0, H]]));

    var snR = placeAnimeClip(c14, vSorosNoir, {
        name: "SOROS_NOIR_ANIME", info: KEY_INFO.sorosNoir, cx: 1455, cy: 1100, scalePct: 152, startOffset: 0.55
    });
    addTint(snR, [48/255, 8/255, 12/255], C_CRIM_W, 24);
    snR.transform.scale.setValueAtTime(0.0, [164, 164]); snR.transform.scale.setValueAtTime(1.15, [156, 156]);
    snR.transform.scale.setValueAtTime(1.16, [142, 142]); snR.transform.scale.setValueAtTime(2.37, [136, 136]);
    S.applyStudioEase(snR.transform.scale, "bart_left_peak");
    applyMatte(snR, addPolyMask(c14, "SN_MSK", [[962, 0], [W, 0], [W, H], [962, H]]));

    addLightningArc(c14, "BOLT_NOIR", [[960, 0], [928, 260], [992, 535], [932, 810], [972, 1080]], C_WHITE, C_CRIM, 0.0, 7, 26, 9.5);
    var emb14 = S.Particles3D.createRisingEmbersField(c14, { birthRate: 2.8, opacity: 66, birthColor: "crimson", deathColor: "amber" });
    emb14.moveToBeginning();
    S.CyberGlitch.addCRTScanlinesOverlay(c14, { opacity: 14, lineSpacingPx: 5 });
    var fl14 = c14.layers.addSolid(C_CRIM, "D2_FLASH", W, H, 1.0, 2.37);
    fl14.inPoint = 1.14; fl14.outPoint = 1.28; fl14.transform.opacity.setValueAtTime(1.14, 58); fl14.transform.opacity.setValueAtTime(1.28, 0);
    addTickerTape(c14, "TP_N14_1", "CONSENSUS WITHOUT COMPROMISE", C_CRIM, C_WHITE, 108, -2.8, 1);
    addTickerTape(c14, "TP_N14_2", "OPTIMUM SQUAD · NOIR DIVISION", C_INK, C_CRIM, 972, 2.8, -1);
    addOverlayPlate(c14, imgHalftone, "HT_N14", BlendingMode.MULTIPLY, 24, null, 100).moveToEnd();
    c14.layers.addSolid(C_CRIM_DK, "BG_NOIR", W, H, 1.0, 2.37).moveToEnd();

    // ------------------------------------------------------------------------
    // SHOTS #16-#18 (14.35 - 17.75s): Violet OPTIMUM Bookend (`shot_018_last`!)
    // Taps visor rim -> BOTH eyes ignite -> RIGHT golden-fire eye erupts!
    // ------------------------------------------------------------------------
    var c16 = makeComp("S16_18_VIOLET_OPT", 3.40, C_VIOLET);
    var w16 = addText(c16, "OPTIMUM", { name: "WALL_OPT_VIO", font: "Impact", fontSize: 535, tracking: -16, color: C_WHITE, x: W * 0.5, y: H * 0.5 + 14, z: 160, sy: 136 });
    w16.transform.opacity.setValue(84);
    var optV = placeAnimeClip(c16, vOptViolet, {
        name: "OPT_VIOLET_ANIME", info: KEY_INFO.optViolet, cx: 960, cy: 1098, scalePct: 162, z: 0, startOffset: 0.20
    });
    addTint(optV, [32/255, 22/255, 76/255], C_VIO_W, 20);
    optV.transform.scale.setValueAtTime(0.0, [168, 168, 100]);
    optV.transform.scale.setValueAtTime(1.12, [162, 162, 100]);
    optV.transform.scale.setValueAtTime(1.13, [148, 148, 100]);
    optV.transform.scale.setValueAtTime(3.40, [142, 142, 100]);
    S.applyStudioEase(optV.transform.scale, "bart_left_peak");
    S.LightingVFX.applyVolumetricGodRays(c16, optV, { accentColor: "violet", amount: 68, opacity: 50 });
    S.LightingVFX.applySpecularLightSweep(optV, 1.25, { duration: 1.3, width: 105, sweepIntensity: 66, color: "violet" });
    var dust16 = S.Particles3D.create3DAmbientDustField(c16, { birthRate: 2.6, opacity: 64, accentColor: "violet" });
    dust16.moveBefore(optV);
    var bok16 = S.Particles3D.create3DBokehOrbsLayer(c16, { birthRate: 0.7, opacity: 38, accentColor: "amber" });
    bok16.moveBefore(optV);
    addLightningArc(c16, "BOLT_VIO", [[165, 750], [495, 565], [870, 635], [1235, 425], [1725, 290]], C_WHITE, C_GOLD_LT, 0.50, 7, 26, 8.0);
    addSolarizeGlitchFlash(c16, 0.50, 0.68, [18/255, 118/255, 92/255], [136/255, 255/255, 178/255], C_WHITE);

    // Framed red ECG heartbeat card bottom-left!
    addRect(c16, "ECG_BG", 260, 845, 328, 106, C_INK, 0);
    var ecgB = c16.layers.addShape(); ecgB.name = "ECG_BORDER"; ecgB.transform.position.setValue([260, 845]);
    var eV = ecgB.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
    S.safeSet(eV.addProperty("ADBE Vector Shape - Rect"), "ADBE Vector Rect Size", [328, 106], "ers");
    var eSt = eV.addProperty("ADBE Vector Graphic - Stroke");
    S.safeSet(eSt, "ADBE Vector Stroke Color", C_CRIM, "ebc"); S.safeSet(eSt, "ADBE Vector Stroke Width", 3, "ebw");
    addRect(c16, "ECG_GL1", 260, 830, 296, 1, [0.38, 0.12, 0.14], 0);
    addRect(c16, "ECG_GL2", 260, 860, 296, 1, [0.38, 0.12, 0.14], 0);
    addText(c16, "SIGNAL · ACTIVE", { name: "ECG_LBL", font: "Consolas-Bold", fontSize: 15, color: C_WHITE, tracking: 60, just: ParagraphJustification.LEFT_JUSTIFY, x: 118, y: 810 });
    addLightningArc(c16, "ECG_LINE", [[116, 862], [185, 862], [212, 826], [238, 890], [262, 832], [286, 862], [404, 862]], C_CRIM, C_CRIM, 0.0, 4, 9, 2.5);
    addTickerTape(c16, "TP_V16_1", "THE HIGH-PERFORMANCE MEMORY LAYER", C_INDIGO, C_WHITE, 108, 3.0, -1);
    addTickerTape(c16, "TP_V16_2", "BUILT FOR EVERY CHAIN", C_INK, C_GOLD_LT, 972, -3.0, 1);

    // Giant WHITE `OPTIMUM` slab slamming ON TOP @ 3.14-3.40s (ref shot_019_first.jpg!)
    var slam = addText(c16, "OPTIMUM", { name: "OUTRO_SLAM_SLAB", font: "Impact", fontSize: 515, tracking: -20, color: C_WHITE, x: W * 0.5, y: H * 0.5 + 14, sy: 156 });
    slam.inPoint = 3.14;
    slam.transform.scale.setValueAtTime(3.14, [240, 320]); slam.transform.scale.setValueAtTime(3.40, [116, 156]);
    S.applyStudioEase(slam.transform.scale, "lCutEntry");
    addOverlayPlate(c16, imgHalftone, "HT_V16", BlendingMode.MULTIPLY, 20, 220, 138).moveToEnd();
    addSolid3D(c16, "BG_VIO", C_VIOLET, 320, 152).moveToEnd();
    rigCam(c16, [-55, 8], [40, -6], 60, -120, 1.2, -0.5);

    // ------------------------------------------------------------------------
    // SHOTS #19-#20 (17.75 - 24.06s): Reverse Live Mask -> Scattered Letter-Slam!
    // ------------------------------------------------------------------------
    var c19 = makeComp("S19_20_FINALE", 6.31, C_DARK);
    var revW = c19.layers.addSolid(C_IVORY, "REV_WHITE", W, H, 1.0, 6.31); revW.outPoint = 0.74;
    var gL9 = c19.layers.add(grpSlice); gL9.name = "REV_SLICES_LIVE"; gL9.transform.position.setValue([W * 0.5, H * 0.5]);
    var m9 = addText(c19, "OPTIMUM", { name: "REV_MASK", font: "Impact", fontSize: 515, tracking: -20, x: W * 0.5, y: H * 0.5 + 14, color: C_WHITE });
    applyMatte(gL9, m9);
    m9.transform.scale.setValueAtTime(0.0, [116, 156]); m9.transform.scale.setValueAtTime(2.55, [98, 134]);
    S.applyStudioEase(m9.transform.scale, "mographGlide");
    gL9.transform.opacity.setValueAtTime(1.55, 100); gL9.transform.opacity.setValueAtTime(3.05, 22); gL9.transform.opacity.setValueAtTime(6.31, 15);

    var arcTL = addRect(c19, "CORNER_ARC_TL", 160, 80, 560, 26, [120/255, 62/255, 24/255], -26);
    arcTL.inPoint = 2.65; arcTL.transform.opacity.setValue(42);
    var arcBR = addRect(c19, "CORNER_ARC_BR", 1760, 1000, 560, 26, [120/255, 62/255, 24/255], -26);
    arcBR.inPoint = 2.65; arcBR.transform.opacity.setValue(42);

    var mark = c19.layers.add(imgOptMark); mark.name = "OFFICIAL_OPTIMUM_MARK";
    mark.transform.position.setValue([W * 0.5, 340]);
    var mkSc = (128.0 / Math.max(1, imgOptMark.height)) * 100.0;
    mark.inPoint = 2.65;
    mark.transform.scale.setValueAtTime(2.65, [0, 0]);
    mark.transform.scale.setValueAtTime(3.05, [mkSc * 1.12, mkSc * 1.12]);
    mark.transform.scale.setValueAtTime(3.25, [mkSc, mkSc]);
    S.applyStudioEase(mark.transform.scale, "bricksCharPop");
    S.LightingVFX.applySpecularLightSweep(mark, 3.35, { duration: 1.2, width: 70, sweepIntensity: 68, color: "amber" });

    function addScatterSlam(str, name, y, fontSize, t0, t1, txtCol, x) {
        var lyr = addText(c19, str, { name: name, font: "Impact", fontSize: fontSize, color: txtCol, tracking: 20, x: x || W * 0.5, y: y });
        lyr.inPoint = t0;
        var anim = lyr.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        var ap = anim.property("ADBE Text Animator Properties");
        ap.addProperty("ADBE Text Opacity").setValue(0);
        ap.addProperty("ADBE Text Position 3D").setValue([0, 145, -180]);
        try { ap.addProperty("ADBE Text Rotation").setValue(38); } catch (eR) {}
        ap.addProperty("ADBE Text Scale 3D").setValue([210, 210, 100]);
        var ws = anim.property("ADBE Text Selectors").addProperty("ADBE Text Wiggly Selector");
        S.safeSet(ws, "ADBE Text Temporal Freq", 0, "wsFreq0");
        S.safeSet(ws, "ADBE Text Character Correlation", 0, "wsCorr0");
        var mxA = ws.property("ADBE Text Wiggly Max Amount");
        var mnA = ws.property("ADBE Text Wiggly Min Amount");
        if (mxA) { mxA.setValueAtTime(t0, 100); mxA.setValueAtTime(t1, 0); S.applyStudioEase(mxA, "bart_left_peak"); }
        if (mnA) { mnA.setValueAtTime(t0, -100); mnA.setValueAtTime(t1, 0); S.applyStudioEase(mnA, "bart_left_peak"); }
        var rs = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        try { rs.property("ADBE Text Range Advanced").property("ADBE Text Range Shape").setValue(1); } catch (eRS) {}
        var pct = rs.property("ADBE Text Percent Start");
        pct.setValueAtTime(t0, 0); pct.setValueAtTime(t1, 100);
        S.applyStudioEase(pct, "bricksCharPop");
        return lyr;
    }

    addScatterSlam("WE ARE THE SIGNAL...", "FIN_LINE1", 525, 84, 2.75, 3.55, C_WHITE, W * 0.5);
    var finBox = addRect(c19, "FIN_GOLD_BOX", 960, 638, 372, 94, C_AMBER, 0);
    finBox.inPoint = 3.85;
    finBox.transform.scale.setValueAtTime(3.85, [0, 100]); finBox.transform.scale.setValueAtTime(4.12, [100, 100]);
    S.applyStudioEase(finBox.transform.scale, "bricksCharPop");
    addScatterSlam("THE",     "FIN_L2_L", 638, 84, 3.68, 4.02, C_WHITE, 676);
    addScatterSlam("OPTIMUM", "FIN_L2_M", 638, 84, 3.90, 4.28, C_INK,   960);
    addScatterSlam("LAYER.",  "FIN_L2_R", 638, 84, 4.10, 4.48, C_WHITE, 1282);
    var dust19 = S.Particles3D.create3DAmbientDustField(c19, { birthRate: 1.4, opacity: 44, accentColor: "amber" });
    dust19.inPoint = 2.65; dust19.moveToBeginning();
    c19.layers.addSolid(C_DARK, "BG_FIN", W, H, 1.0, 6.31).moveToEnd();

    // ------------------------------------------------------------------------
    // MASTER COMP (`OPTIMUM_P30_24S_MASTER`) + CURED AE STUDIO v5.0 VFX STACK!
    // ------------------------------------------------------------------------
    var master = app.project.items.addComp("OPTIMUM_P30_24S_MASTER", W, H, 1.0, DUR, FPS);
    master.bgColor = C_DARK; master.motionBlur = true;

    var seq = [
        { comp: c01,  t0: 0.00,  t1: 2.47 },
        { comp: c03a, t0: 2.47,  t1: 2.83 },
        { comp: c04,  t0: 2.83,  t1: 4.40 },
        { comp: c05,  t0: 4.40,  t1: 4.77 },
        { comp: c06,  t0: 4.77,  t1: 5.30 },
        { comp: c07,  t0: 5.30,  t1: 7.01 },
        { comp: c09,  t0: 7.01,  t1: 9.34 },
        { comp: c12,  t0: 9.34,  t1: 11.98 },
        { comp: c14,  t0: 11.98, t1: 14.35 },
        { comp: c16,  t0: 14.35, t1: 17.75 },
        { comp: c19,  t0: 17.75, t1: 24.06 }
    ];
    for (var qi = 0; qi < seq.length; qi++) {
        var sq = seq[qi];
        var ml = master.layers.add(sq.comp);
        ml.name = sq.comp.name;
        ml.startTime = sq.t0; ml.inPoint = sq.t0; ml.outPoint = sq.t1;
        ml.moveToBeginning();
    }

    // 1. CURED Dept 12 Edge-Safe Transitions (`ADBE Tile 260/260 Mirror Edges` + fixed `Geometry2`!)
    S.TransitionsWhip.addZoomPunchTransition(master, 2.47,  { mode: "in",  leadSec: 0.14, tailSec: 0.14, peakScale: 158, peakFov: 44 });
    S.TransitionsWhip.addSeamlessWhipPan(master,     5.30,  { direction: "right", leadSec: 0.12, tailSec: 0.18, peakBlur: 72 });
    S.TransitionsWhip.addZoomPunchTransition(master, 7.01,  { mode: "in",  leadSec: 0.12, tailSec: 0.16, peakScale: 152, peakFov: 40 });
    S.TransitionsWhip.addSeamlessWhipPan(master,     9.34,  { direction: "left",  leadSec: 0.12, tailSec: 0.18, peakBlur: 68 });
    S.TransitionsWhip.addSeamlessWhipPan(master,     11.98, { direction: "right", leadSec: 0.12, tailSec: 0.18, peakBlur: 70 });
    S.TransitionsWhip.addZoomPunchTransition(master, 14.35, { mode: "in",  leadSec: 0.12, tailSec: 0.18, peakScale: 148, peakFov: 38 });
    S.TransitionsWhip.addZoomPunchTransition(master, 17.75, { mode: "out", leadSec: 0.12, tailSec: 0.22, peakScale: 162, peakFov: 42 });

    // 2. CURED Dept 28 Damped Sine-Wave Impact Camera Shakes!
    var drops = [1.20, 2.83, 5.30, 5.77, 7.01, 8.14, 9.34, 10.54, 11.98, 13.14, 14.98, 17.75];
    for (var di = 0; di < drops.length; di++) {
        S.OpticsDistort.addDampedSineImpactShake(master, drops[di], { duration: 0.30, ampX: 16, ampY: 22, ampRot: 1.2, freq: 16.0, decay: 9.5 });
    }

    // 3. Dept 36 GPU-Safe Procedural Displacement Glitch Bursts!
    S.CyberGlitch.addProceduralDisplacementGlitch(master, 4.82,  { duration: 0.22, maxHorizontalPx: 110, maxVerticalPx: 18 });
    S.CyberGlitch.addProceduralDisplacementGlitch(master, 14.88, { duration: 0.22, maxHorizontalPx: 120, maxVerticalPx: 20 });

    // 4. Dept 26 Screen-Blend Light Leak Color Bridges!
    S.LightingVFX.addLightLeakWash(master, 2.83,  { duration: 0.50, accentColor: "iceCyan", peakOpacity: 32, originXRatio: 0.2, originYRatio: 0.3 });
    S.LightingVFX.addLightLeakWash(master, 5.30,  { duration: 0.45, accentColor: "crimson", peakOpacity: 34, originXRatio: 0.8, originYRatio: 0.4 });
    S.LightingVFX.addLightLeakWash(master, 9.34,  { duration: 0.52, accentColor: "amber",   peakOpacity: 34, originXRatio: 0.5, originYRatio: 0.3 });
    S.LightingVFX.addLightLeakWash(master, 11.98, { duration: 0.48, accentColor: "crimson", peakOpacity: 32, originXRatio: 0.5, originYRatio: 0.5 });

    // 5. Audio (Exact Original 48kHz Stereo Track)
    if (audioItem) {
        var aud = master.layers.add(audioItem);
        aud.name = "ORIG_AUDIO_48K"; aud.startTime = 0.0; aud.moveToEnd();
    }

    // 6. Dept 08 Peripheral Optics + Layer #1 Master 16-bit Multi-Glow Finishing!
    S.Finishing.applyPeripheralOpticalEdgeFX(master, { spinAmount: 1.8, caPx: 2.8, feather: 240 });
    S.Finishing.applyMasterFinishing(master, { grainPct: 3.0, vignetteAmount: 24, unsharpAmount: 16 });

    // 7. Run AE Studio QA Linter (`00-qa`), strictly re-lock 30fps / 16-bit!
    var qaRes = S.QA.run(master, { frameRate: 30, skipTextBounds: true, skipMasterFinish: false });
    master.frameRate = 30;
    app.project.bitsPerChannel = 16;
    master.openInViewer();
    app.project.save(new File(AEP_OUT));
    S.log("[OPTIMUM P30 v4 ANIME OK] Saved " + AEP_OUT + " (" + master.numLayers + " layers @ 30fps, 16-bit, QA passed=" + qaRes.passed + ")");
})();
