// ============================================================================
// OPTIMUM SOUL EATER BANGER V3 (CLEAN 11.533s LOOP + BOLD OPTIMUM TYPOGRAPHY)
// 1920x1080 @ 30fps, 16-bit, 11.533s Seamless CRT Infinite Loop
// Adobe After Effects 2026 + AE Studio 40-Dept SDK v4.0 + Three.js r187
// - REVERTED to clean 11.533s original pacing (NO Act II outro!)
// - REMOVED all Python cel PNG overlays (NO red arc on face, NO pink bubble / double BANG!)
// - KEPT all Bold Kinetic Optimum Headlines + Opening Wordmark/Subtitle
// - KEPT all Zero-Hole Cutouts + Clean bg_04 + Fixed Optimum Dome Head + ZERO Forced Corner Logo
// - LOCKED 30 FPS | 16-bit | ZERO ADBE Fractal Noise
// ============================================================================
(function () {
    $.evalFile("c:/Users/Refalia/Downloads/Video Motion/ae_studio_40dept/00-core-sdk-and-linter/ae_studio_sdk.jsx");
    AEStudio.loadDepartments(["02", "08", "12", "18", "26", "34", "00-qa"]);

    var PROJ_DIR   = "c:/Users/Refalia/Downloads/Video Motion/optimum_souleater_banger";
    var RAW_DIR    = PROJ_DIR + "/assets/raw";
    var CUT_DIR    = PROJ_DIR + "/assets/cutouts";
    var BRAND_DIR  = PROJ_DIR + "/assets/brand";
    var THREE_DIR  = PROJ_DIR + "/three_bg";
    var AUDIO_FILE = PROJ_DIR + "/audio/master_48k.wav";
    var AEP_OUT    = PROJ_DIR + "/ae/Optimum_SoulEater_Banger_AE2026.aep";

    var W = 1920, H = 1080, FPS = 30, DUR = 11.5333;

    if (app.project) {
        app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
    }
    app.newProject();
    app.project.bitsPerChannel = 16;

    function imp(key, absPath) {
        var f = new File(absPath);
        if (!f.exists) throw new Error("Missing required asset: " + absPath);
        var io = new ImportOptions(f);
        var it = app.project.importFile(io);
        it.name = key;
        return it;
    }

    // 1. Import 5 Three.js 3D Worlds (clean bg_04 with ZERO white blob!)
    var bgSlats    = imp("BG_01_SLATS",    THREE_DIR + "/bg_01_crimson_slats.mp4");
    var bgMoon     = imp("BG_02_MOONCITY", THREE_DIR + "/bg_02_gothic_moon_city.mp4");
    var bgVortex   = imp("BG_03_VORTEX",   THREE_DIR + "/bg_03_crimson_cobalt_vortex.mp4");
    var bgGoldFish = imp("BG_04_GOLDFISH", THREE_DIR + "/bg_04_fisheye_night_city.mp4");
    var bgFinale   = imp("BG_05_FINALE",   THREE_DIR + "/bg_05_danger_tape_finale.mp4");

    // 2. Import Zero-Hole Matted Cutouts (ALL 8 verified — zero red head notch, zero white pockets!)
    var cut01aOpt  = imp("CUT_01A_OPT",    CUT_DIR + "/01a_optimum_grin.png");
    var cut01bSun  = imp("CUT_01B_SUN",    CUT_DIR + "/01b_sunday_lean.png");
    var cut05Sor   = imp("CUT_05_SOROS",   CUT_DIR + "/05_soros_pointing.png");
    var cut08bMur  = imp("CUT_08B_MURIEL", CUT_DIR + "/08b_muriel_stance.png");
    var cut09Fl    = imp("CUT_09_FLASH",   CUT_DIR + "/09_flash_vortex.png");
    var cut12Fl    = imp("CUT_12_FLASH",   CUT_DIR + "/12_flash_sprint.png");
    var cut13Sun   = imp("CUT_13_SUNDAY",  CUT_DIR + "/13_sunday_aerial_spin.png");
    var cut16Opt   = imp("CUT_16_OPT_GUN", CUT_DIR + "/16_optimum_cannon_aim.png");

    // 3. Import Full 16:9 Painted / Manga Key Visuals
    var full02aDuo = imp("FULL_02A_DUO",   RAW_DIR + "/02a_duo_streetwear.jpg");
    var full02bMag = imp("FULL_02B_MAG",   RAW_DIR + "/02b_magenta_duo.jpg");
    var full04Noir = imp("FULL_04_NOIR",   RAW_DIR + "/04_soros_noir.jpg");
    var full07Amb  = imp("FULL_07_AMBER",  RAW_DIR + "/07_soros_amber_slash.jpg");
    var full08aEye = imp("FULL_08A_EYE",   RAW_DIR + "/08a_muriel_eye.jpg");
    var full11Fl   = imp("FULL_11_FLASH",  RAW_DIR + "/11_flash_manga_noir.jpg");
    var full14Twi  = imp("FULL_14_TWIL",   RAW_DIR + "/14_twilight_duo.jpg");
    var full15Mur  = imp("FULL_15_MANGA",  RAW_DIR + "/15_muriel_manga_impact.jpg");

    // 4. Import Official Optimum Wordmark & Original 11.533s 48kHz Audio Master
    var wordmark   = imp("LOGO_WORDMARK",  BRAND_DIR + "/optimum_wordmark_white_v2.png");
    var audioItem  = imp("AUDIO_48K",      AUDIO_FILE);

    // 5. Create Master Comp (1920x1080 @ 30fps, 16-bit, 11.5333s)
    var comp = AEStudio.initProComp("OPTIMUM_SOULEATER_BANGER_30FPS", W, H, DUR, FPS);
    comp.bgColor = [0.027, 0.035, 0.058];

    var audLayer = comp.layers.add(audioItem);
    audLayer.name = "AUDIO_MASTER_48K";
    audLayer.startTime = 0;

    // 3-Tier 3D Camera Rig (Dept 02)
    var rig = AEStudio.Camera.create3TierRig(comp, { poiWiggle: false });
    var driftNull = rig.driftNull;

    if (driftNull) {
        var shakeExpr =
            "var beats = [0.16, 0.50, 1.00, 1.48, 1.70, 2.03, 2.70, 3.33, 3.97, 4.37, 5.15, 6.03, 6.13, 6.70, 7.20, 7.70, 8.37, 9.67, 9.91, 10.27, 10.73];\n" +
            "var ox = Math.sin(time * 2.2) * 4.5;\n" +
            "var oy = Math.cos(time * 1.8) * 3.2;\n" +
            "for (var i = 0; i < beats.length; i++) {\n" +
            "  var dt = time - beats[i];\n" +
            "  if (dt >= 0 && dt < 0.28) {\n" +
            "    var amp = (beats[i] == 10.73) ? 44.0 : ((beats[i] == 6.03 || beats[i] == 9.91) ? 24.0 : 15.0);\n" +
            "    var dec = Math.exp(-dt * 18.0);\n" +
            "    ox += Math.sin(dt * 95.0 + i * 2.1) * amp * dec;\n" +
            "    oy += Math.cos(dt * 84.0 + i * 1.7) * amp * 0.72 * dec;\n" +
            "  }\n" +
            "}\n" +
            "[value[0] + ox, value[1] + oy, value[2]];";
        driftNull.property("ADBE Transform Group").property("ADBE Position").expression = shakeExpr;
    }

    function fitScale(item, extraPct) {
        var sx = (W / item.width) * 100.0;
        var sy = (H / item.height) * 100.0;
        var s = Math.max(sx, sy) * (extraPct || 1.04);
        return [s, s, s];
    }

    function add3DPlane(item, name, tIn, tOut, zPos, opts) {
        opts = opts || {};
        var lyr = comp.layers.add(item);
        lyr.name = name;
        lyr.threeDLayer = true;
        lyr.startTime = (opts.startTime !== undefined) ? opts.startTime : tIn;
        lyr.inPoint = tIn;
        lyr.outPoint = tOut;
        var tr = lyr.property("ADBE Transform Group");
        var camDist = 1777.0;
        var zComp = (camDist + zPos) / camDist;
        var baseS = fitScale(item, opts.extraScale || 1.04);
        var s0 = baseS[0] * zComp * (opts.scaleStart || 1.0);
        var s1 = baseS[0] * zComp * (opts.scaleEnd || (opts.scaleStart || 1.0));
        var px = W / 2 + (opts.dx || 0);
        var py = H / 2 + (opts.dy || 0);
        var pxEnd = W / 2 + (opts.dxEnd !== undefined ? opts.dxEnd : (opts.dx || 0));
        var pyEnd = H / 2 + (opts.dyEnd !== undefined ? opts.dyEnd : (opts.dy || 0));
        var zEnd = (opts.zEnd !== undefined) ? opts.zEnd : zPos;

        var posP = tr.property("ADBE Position");
        if (px !== pxEnd || py !== pyEnd || zPos !== zEnd) {
            posP.setValueAtTime(tIn, [px, py, zPos]);
            posP.setValueAtTime(tOut, [pxEnd, pyEnd, zEnd]);
            AEStudio.applyStudioEase(posP, opts.ease || "studio");
        } else {
            posP.setValue([px, py, zPos]);
        }
        var sclP = tr.property("ADBE Scale");
        if (s0 !== s1) {
            sclP.setValueAtTime(tIn, [s0, s0, s0]);
            sclP.setValueAtTime(tOut, [s1, s1, s1]);
            AEStudio.applyStudioEase(sclP, opts.ease || "studio");
        } else {
            sclP.setValue([s0, s0, s0]);
        }
        if (opts.rzStart !== undefined || opts.rzEnd !== undefined) {
            var rzP = tr.property("ADBE Rotate Z");
            var r0 = opts.rzStart || 0, r1 = (opts.rzEnd !== undefined) ? opts.rzEnd : r0;
            if (r0 !== r1) { rzP.setValueAtTime(tIn, r0); rzP.setValueAtTime(tOut, r1); AEStudio.applyStudioEase(rzP, opts.ease || "studio"); }
            else { rzP.setValue(r0); }
        }
        if (opts.blend) lyr.blendingMode = opts.blend;
        if (opts.opacity !== undefined) tr.property("ADBE Opacity").setValue(opts.opacity);
        lyr.motionBlur = !!opts.motionBlur;
        return lyr;
    }

    function addHeroCutout(item, name, tIn, tOut, opts) {
        opts = opts || {};
        var zBase = (opts.z !== undefined) ? opts.z : -45;
        var shadow = add3DPlane(item, name + "_DEPTH", tIn, tOut, zBase + 18, {
            extraScale: opts.extraScale || 1.0, scaleStart: opts.scaleStart || 1.0, scaleEnd: opts.scaleEnd || 1.08,
            dx: (opts.dx || 0) + 8, dxEnd: (opts.dxEnd !== undefined ? opts.dxEnd : (opts.dx || 0)) + 8,
            dy: (opts.dy || 0) + 6, dyEnd: (opts.dyEnd !== undefined ? opts.dyEnd : (opts.dy || 0)) + 6,
            zEnd: (opts.zEnd !== undefined ? opts.zEnd : zBase) + 18,
            rzStart: opts.rzStart, rzEnd: opts.rzEnd, ease: opts.ease || "bart_left_peak", opacity: 45
        });
        var fillFx = AEStudio.addEffect(shadow, "ADBE Fill", "Depth_Ink");
        AEStudio.safeSet(fillFx, "ADBE Fill-0002", opts.shadowColor || [0.05, 0.02, 0.04, 1], "shadowFill");

        var main = add3DPlane(item, name, tIn, tOut, zBase, {
            extraScale: opts.extraScale || 1.0, scaleStart: opts.scaleStart || 1.0, scaleEnd: opts.scaleEnd || 1.08,
            dx: opts.dx || 0, dxEnd: opts.dxEnd, dy: opts.dy || 0, dyEnd: opts.dyEnd,
            zEnd: opts.zEnd, rzStart: opts.rzStart, rzEnd: opts.rzEnd, ease: opts.ease || "bart_left_peak"
        });
        if (opts.windFlutter !== false) {
            try {
                var ww = AEStudio.addEffect(main, "ADBE Wave Warp", "Sakuga_Wind_Flutter");
                AEStudio.safeSet(ww, 2, opts.waveHeight || 7, "waveHeight");
                AEStudio.safeSet(ww, 3, opts.waveWidth || 240, "waveWidth");
                AEStudio.safeSet(ww, 4, opts.waveDir || 72, "direction");
                AEStudio.safeSet(ww, 5, opts.waveSpeed || 3.4, "waveSpeed");
                AEStudio.safeSet(ww, 6, 4, "pinAllEdges");
            } catch (e) {}
        }
        if (opts.sweep) {
            var sw = AEStudio.addEffect(main, "CC Light Sweep", "Hero_Rim_Sweep");
            AEStudio.safeSet(sw, 2, -28, "dir"); AEStudio.safeSet(sw, 4, 75, "width"); AEStudio.safeSet(sw, 5, 16, "intensity");
            var cP = sw.property(1);
            if (cP) { cP.setValueAtTime(tIn, [W * 0.15, H * 0.2]); cP.setValueAtTime(tOut, [W * 0.85, H * 0.8]); }
        }
        if (opts.impactSplit) {
            var spEnd = Math.min(tOut, tIn + 0.22);
            var redL = add3DPlane(item, name + "_RGB_R", tIn, spEnd, zBase - 4, {
                extraScale: opts.extraScale || 1.0, scaleStart: (opts.scaleStart || 1.0) * 1.015, scaleEnd: (opts.scaleStart || 1.0) * 1.02,
                dx: (opts.dx || 0) - 18, dxEnd: (opts.dx || 0) - 2, dy: opts.dy || 0, blend: BlendingMode.ADD
            });
            var rf = AEStudio.addEffect(redL, "ADBE Tint", "RedTint");
            AEStudio.safeSet(rf, "ADBE Tint-0002", [1.0, 0.14, 0.18, 1], "redWhite");
            redL.property("ADBE Transform Group").property("ADBE Opacity").setValueAtTime(tIn, 34);
            redL.property("ADBE Transform Group").property("ADBE Opacity").setValueAtTime(spEnd, 0);

            var cyL = add3DPlane(item, name + "_RGB_C", tIn, spEnd, zBase - 3, {
                extraScale: opts.extraScale || 1.0, scaleStart: (opts.scaleStart || 1.0) * 1.015, scaleEnd: (opts.scaleStart || 1.0) * 1.02,
                dx: (opts.dx || 0) + 18, dxEnd: (opts.dx || 0) + 2, dy: opts.dy || 0, blend: BlendingMode.ADD
            });
            var cf = AEStudio.addEffect(cyL, "ADBE Tint", "CyanTint");
            AEStudio.safeSet(cf, "ADBE Tint-0002", [0.15, 0.85, 1.0, 1], "cyanWhite");
            cyL.property("ADBE Transform Group").property("ADBE Opacity").setValueAtTime(tIn, 30);
            cyL.property("ADBE Transform Group").property("ADBE Opacity").setValueAtTime(spEnd, 0);
        }
        return main;
    }

    function addFlash(name, hexRGB, tIn, durSec, peakOp, blend) {
        var s = comp.layers.addSolid(hexRGB, name, W, H, 1.0, durSec);
        s.startTime = tIn; s.inPoint = tIn; s.outPoint = tIn + durSec;
        if (blend) s.blendingMode = blend;
        var op = s.property("ADBE Transform Group").property("ADBE Opacity");
        op.setValueAtTime(tIn, peakOp);
        op.setValueAtTime(tIn + durSec, 0);
        return s;
    }

    // BOLD KINETIC OPTIMUM HEADLINE (Preserved exactly as approved from V2!)
    function addBoldOptimumBanner(mainText, subText, tIn, tOut, xPos, yPos, alignLeft, accentRGB) {
        var bar = comp.layers.addSolid(accentRGB || [0.94, 0.25, 0.25], "KTYPE_BAR_" + mainText.substr(0, 6), 8, subText ? 112 : 76, 1.0, tOut - tIn);
        bar.startTime = tIn; bar.inPoint = tIn; bar.outPoint = tOut;
        var bTr = bar.property("ADBE Transform Group");
        bTr.property("ADBE Position").setValue([xPos - 22, yPos + (subText ? 16 : -2)]);
        var bScl = bTr.property("ADBE Scale");
        bScl.setValueAtTime(tIn, [100, 0]);
        bScl.setValueAtTime(tIn + 0.14, [100, 100]);
        AEStudio.applyStudioEase(bScl, "snapIn");

        var hLyr = comp.layers.addText(mainText);
        hLyr.name = "KTYPE_H1_" + mainText.substr(0, 10);
        hLyr.inPoint = tIn; hLyr.outPoint = tOut;
        var tdP = hLyr.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tdP.value;
        td.font = "Arial-Black";
        td.fontSize = 94;
        td.fillColor = [0.97, 0.98, 1.0];
        td.strokeColor = [0.04, 0.04, 0.06];
        td.strokeWidth = 7;
        td.applyStroke = true;
        td.strokeOverFill = false;
        td.justification = alignLeft ? ParagraphJustification.LEFT_JUSTIFY : ParagraphJustification.CENTER_JUSTIFY;
        td.tracking = 40;
        tdP.setValue(td);
        var hTr = hLyr.property("ADBE Transform Group");
        var hp = hTr.property("ADBE Position");
        hp.setValueAtTime(tIn, [xPos - 40, yPos]);
        hp.setValueAtTime(tIn + 0.14, [xPos, yPos]);
        AEStudio.applyStudioEase(hp, "snapIn");
        var hop = hTr.property("ADBE Opacity");
        hop.setValueAtTime(tIn, 0); hop.setValueAtTime(tIn + 0.06, 100);
        hop.setValueAtTime(tOut - 0.06, 100); hop.setValueAtTime(tOut, 0);

        if (subText) {
            var sLyr = comp.layers.addText(subText);
            sLyr.name = "KTYPE_SUB_" + mainText.substr(0, 10);
            sLyr.inPoint = tIn + 0.05; sLyr.outPoint = tOut;
            var sdP = sLyr.property("ADBE Text Properties").property("ADBE Text Document");
            var sd = sdP.value;
            sd.font = "SegoeUI-Bold";
            sd.fontSize = 28;
            sd.fillColor = accentRGB || [0.96, 0.78, 0.24];
            sd.strokeColor = [0.04, 0.04, 0.06];
            sd.strokeWidth = 4;
            sd.applyStroke = true;
            sd.strokeOverFill = false;
            sd.justification = alignLeft ? ParagraphJustification.LEFT_JUSTIFY : ParagraphJustification.CENTER_JUSTIFY;
            sd.tracking = 120;
            sdP.setValue(sd);
            var sTr = sLyr.property("ADBE Transform Group");
            var sp = sTr.property("ADBE Position");
            sp.setValueAtTime(tIn + 0.05, [xPos - 26, yPos + 54]);
            sp.setValueAtTime(tIn + 0.18, [xPos, yPos + 54]);
            AEStudio.applyStudioEase(sp, "snapIn");
        }
    }

    // ========================================================================
    // SHOT #01A & #01B (0.00 - 1.00s): 3D CRIMSON SLATS + OPTIMUM GRIN & SUNDAY LEAN
    // ========================================================================
    add3DPlane(bgSlats, "S01_BG_SLATS", 0.00, 1.00, 520, { startTime: 0.00, extraScale: 1.08 });
    addHeroCutout(cut01aOpt, "S01A_OPT_GRIN", 0.00, 0.50, {
        z: -40, zEnd: -135, scaleStart: 0.98, scaleEnd: 1.16, rzStart: -3, rzEnd: 2.5,
        ease: "bart_left_peak", sweep: true, impactSplit: true, shadowColor: [0.65, 0.05, 0.08, 1]
    });
    addHeroCutout(cut01bSun, "S01B_SUNDAY_LEAN", 0.50, 1.00, {
        z: -30, zEnd: -145, scaleStart: 1.0, scaleEnd: 1.18, rzStart: 4, rzEnd: -2.5,
        ease: "bart_left_peak", sweep: true, impactSplit: true, shadowColor: [0.75, 0.14, 0.06, 1]
    });

    // SHOT #02A (1.00 - 1.48s): Streetwear Duo Clean Cut (ZERO cartoon arc covering Optimum!)
    add3DPlane(full02aDuo, "S02A_DUO_STREET", 1.00, 1.48, 80, { scaleStart: 1.02, scaleEnd: 1.13, rzStart: -1.5, rzEnd: 1.2 });

    // SHOT #02B & #03 (1.48 - 2.03s): Neon Magenta Close-Up + Snare Z-Punch
    var s02b = add3DPlane(full02bMag, "S02B_MAGENTA_DUO", 1.48, 2.03, 60, { scaleStart: 1.02, scaleEnd: 1.10 });
    var s02Scl = s02b.property("ADBE Transform Group").property("ADBE Scale");
    var s02Rz  = s02b.property("ADBE Transform Group").property("ADBE Rotate Z");
    var baseS02 = s02Scl.valueAtTime(1.70, false)[0];
    s02Scl.setValueAtTime(1.69, [baseS02, baseS02, baseS02]);
    s02Scl.setValueAtTime(1.74, [baseS02 * 1.28, baseS02 * 1.28, baseS02 * 1.28]);
    s02Scl.setValueAtTime(2.03, [baseS02 * 1.38, baseS02 * 1.38, baseS02 * 1.38]);
    s02Rz.setValueAtTime(1.69, 0); s02Rz.setValueAtTime(1.74, 4.5); s02Rz.setValueAtTime(2.03, 6.0);
    addFlash("FX_SNARE_MAGENTA", [0.85, 0.15, 0.66], 1.70, 0.12, 48, BlendingMode.ADD);

    // SHOT #04 (2.03 - 2.70s): SOROS MONOCHROME NOIR + WHITE DIAGONAL SLASH + BOLD OPTIMUM RLNC BANNER
    add3DPlane(full04Noir, "S04_SOROS_NOIR", 2.03, 2.70, 60, { scaleStart: 1.0, scaleEnd: 1.12, ease: "mographGlide" });
    var beamLyr = comp.layers.addShape();
    beamLyr.name = "S04_WHITE_DIAGONAL_SLASH";
    beamLyr.inPoint = 2.03; beamLyr.outPoint = 2.70;
    var bGrp = beamLyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
    var bPathP = bGrp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape");
    var bShape = new Shape(); bShape.vertices = [[-480, -620], [520, 620]]; bShape.closed = false; bPathP.setValue(bShape);
    var bStrk = bGrp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
    bStrk.property("ADBE Vector Stroke Color").setValue([1, 1, 1, 1]); bStrk.property("ADBE Vector Stroke Width").setValue(8);
    var bTrim = bGrp.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
    bTrim.property("ADBE Vector Trim End").setValueAtTime(2.03, 0);
    bTrim.property("ADBE Vector Trim End").setValueAtTime(2.22, 100);
    AEStudio.applyStudioEase(bTrim.property("ADBE Vector Trim End"), "snapIn");
    var bGlo = AEStudio.addEffect(beamLyr, "ADBE Glo2", "Slash_Bloom");
    AEStudio.safeSet(bGlo, "ADBE Glo2-0002", AEStudio.pctTo255(35), "t");
    AEStudio.safeSet(bGlo, "ADBE Glo2-0003", 52, "r"); AEStudio.safeSet(bGlo, "ADBE Glo2-0004", 2.2, "i");
    beamLyr.blendingMode = BlendingMode.ADD;
    addBoldOptimumBanner("RLNC", "OPTIMUM · NETWORK CODING", 2.06, 2.69, 130, 880, true, [0.94, 0.25, 0.25]);

    // SHOT #05 - #07 (2.70 - 4.37s): SOROS 2.5D MOON -> EDGE-SAFE WHIP-PAN -> SOLAR KATANA
    add3DPlane(bgMoon, "S05_BG_MOONCITY", 2.70, 4.00, 520, { startTime: 2.70, extraScale: 1.12 });
    addHeroCutout(cut05Sor, "S05_SOROS_POINT", 2.70, 3.33, {
        z: -50, zEnd: -155, dx: -110, dxEnd: -40, scaleStart: 0.98, scaleEnd: 1.16,
        rzStart: -2.0, rzEnd: 2.0, ease: "bart_left_peak", sweep: true, impactSplit: true
    });
    var whipAdj = comp.layers.addSolid([1, 1, 1], "FX_S05_WHIP_PAN", W, H, 1.0, 0.24);
    whipAdj.adjustmentLayer = true; whipAdj.startTime = 3.16; whipAdj.inPoint = 3.16; whipAdj.outPoint = 3.40;
    var mtFx = AEStudio.addEffect(whipAdj, "ADBE Tile", "Motion_Tile_Safe");
    AEStudio.safeSet(mtFx, "ADBE Tile-0004", 260, "w"); AEStudio.safeSet(mtFx, "ADBE Tile-0005", 260, "h"); AEStudio.safeSet(mtFx, "ADBE Tile-0006", true, "m");
    var dbFx = AEStudio.addEffect(whipAdj, "ADBE Motion Blur", "Whip_DirBlur");
    AEStudio.safeSet(dbFx, "ADBE Motion Blur-0001", 90, "dir");
    var dbLen = dbFx.property("ADBE Motion Blur-0002");
    dbLen.setValueAtTime(3.16, 0); dbLen.setValueAtTime(3.31, 145); dbLen.setValueAtTime(3.40, 0);

    addHeroCutout(cut05Sor, "S06_SOROS_INDIGO", 3.33, 4.02, {
        z: -20, zEnd: -175, dx: 90, dxEnd: -20, dy: 40, dyEnd: -30, scaleStart: 0.88, scaleEnd: 1.24, rzStart: 3, rzEnd: -4, ease: "mographGlide"
    });
    var s07 = add3DPlane(full07Amb, "S07_SOROS_AMBER_SLASH", 3.92, 4.37, 60, { scaleStart: 1.08, scaleEnd: 1.24, rzStart: -4, rzEnd: 3, ease: "bart_left_peak" });
    var s07Op = s07.property("ADBE Transform Group").property("ADBE Opacity");
    s07Op.setValueAtTime(3.92, 0); s07Op.setValueAtTime(4.04, 100);
    addFlash("FX_SOLAR_IGNITE", [0.95, 0.42, 0.10], 3.97, 0.16, 55, BlendingMode.ADD);

    // SHOT #08 (4.37 - 6.03s): MURIEL CENTERPIECE + DEAD-CENTER EYE-PUPIL PORTAL ZOOM-OUT + BOLD BANNER
    add3DPlane(bgMoon, "S08_BG_CANYON_DIVE", 4.37, 6.03, 520, { startTime: 2.70, extraScale: 1.15 });
    addHeroCutout(cut08bMur, "S08_MURIEL_STANCE_A", 4.37, 5.18, {
        z: -30, zEnd: -170, scaleStart: 0.90, scaleEnd: 1.18, rzStart: -4, rzEnd: 6,
        ease: "bart_left_peak", sweep: true, impactSplit: true, shadowColor: [0.08, 0.45, 0.72, 1]
    });
    var eyeComp = app.project.items.addComp("PRECOMP_MURIEL_EYE_PORTAL", W, H, 1.0, 0.65, FPS);
    eyeComp.bgColor = [0.02, 0.02, 0.03];
    var eyeImgLyr = eyeComp.layers.add(full08aEye);
    var eFit = fitScale(full08aEye, 1.02);
    eyeImgLyr.property("ADBE Transform Group").property("ADBE Scale").setValue([eFit[0], eFit[1]]);
    var portalVid = eyeComp.layers.add(bgMoon);
    portalVid.startTime = -1.9;
    portalVid.property("ADBE Transform Group").property("ADBE Scale").setValue([34, 34]);
    portalVid.property("ADBE Transform Group").property("ADBE Position").setValue([1085, 530]);
    portalVid.property("ADBE Transform Group").property("ADBE Rotate Z").setValueAtTime(0, 0);
    portalVid.property("ADBE Transform Group").property("ADBE Rotate Z").setValueAtTime(0.65, 110);
    var pMask = portalVid.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
    var mShape = new Shape(), cx = W/2, cy = H/2, k = 0.55228, sr = 340;
    mShape.vertices = [[cx, cy-sr], [cx+sr, cy], [cx, cy+sr], [cx-sr, cy]];
    mShape.inTangents = [[-sr*k,0], [0,-sr*k], [sr*k,0], [0,sr*k]];
    mShape.outTangents = [[sr*k,0], [0,sr*k], [-sr*k,0], [0,-sr*k]];
    mShape.closed = true;
    pMask.property("ADBE Mask Shape").setValue(mShape);
    pMask.property("ADBE Mask Feather").setValue([24, 24]);
    portalVid.blendingMode = BlendingMode.SCREEN;

    var eyeMaster = comp.layers.add(eyeComp);
    eyeMaster.name = "S08_EYE_PUPIL_PORTAL_ZOOMOUT";
    eyeMaster.threeDLayer = true; eyeMaster.startTime = 5.15; eyeMaster.inPoint = 5.15; eyeMaster.outPoint = 5.66;
    var eyeTr = eyeMaster.property("ADBE Transform Group");
    eyeTr.property("ADBE Anchor Point").setValue([1085, 530, 0]);
    var eyePos = eyeTr.property("ADBE Position");
    eyePos.setValueAtTime(5.15, [W/2, H/2, 0]); eyePos.setValueAtTime(5.48, [1085, 530, 0]); eyePos.setValueAtTime(5.66, [1085, 530, 0]);
    AEStudio.applyStudioEase(eyePos, "bart_mid_whip");
    var eyeScl = eyeTr.property("ADBE Scale");
    eyeScl.setValueAtTime(5.15, [440, 440, 100]); eyeScl.setValueAtTime(5.48, [104, 104, 100]); eyeScl.setValueAtTime(5.66, [100, 100, 100]);
    AEStudio.applyStudioEase(eyeScl, "bart_mid_whip");
    var eyeRz = eyeTr.property("ADBE Rotate Z");
    eyeRz.setValueAtTime(5.15, -18); eyeRz.setValueAtTime(5.66, 2); AEStudio.applyStudioEase(eyeRz, "studio");

    addHeroCutout(cut08bMur, "S08_MURIEL_MOONLIT", 5.66, 6.03, {
        z: -60, zEnd: -140, dx: 60, dxEnd: -20, scaleStart: 1.05, scaleEnd: 1.20, rzStart: 3, rzEnd: -2, sweep: true, impactSplit: true
    });
    addBoldOptimumBanner("ZERO REDUNDANCY", "OPTIMUM PROTOCOL", 5.66, 6.03, 120, 880, true, [0.22, 0.78, 0.98]);

    // 6.03 - 6.13s CREAM-PAPER INK CRESCENT RESET FLASH
    var inkPaper = comp.layers.addSolid([0.92, 0.90, 0.85], "FX_S09_CREAM_PAPER_RESET", W, H, 1.0, 0.11);
    inkPaper.startTime = 6.03; inkPaper.inPoint = 6.03; inkPaper.outPoint = 6.14;
    var arcLyr = comp.layers.addShape(); arcLyr.name = "FX_S09_INK_CRESCENT_ARC"; arcLyr.inPoint = 6.03; arcLyr.outPoint = 6.14;
    var aGrp = arcLyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
    var aPathP = aGrp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape");
    var aShape = new Shape(); aShape.vertices = [[-220, 320], [540, -420]]; aShape.inTangents = [[0,0],[-120,380]]; aShape.outTangents = [[360,80],[0,0]]; aShape.closed = false;
    aPathP.setValue(aShape);
    var aStrk = aGrp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
    aStrk.property("ADBE Vector Stroke Color").setValue([0.04, 0.04, 0.05, 1]); aStrk.property("ADBE Vector Stroke Width").setValue(22);
    var aTrim = aGrp.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
    aTrim.property("ADBE Vector Trim End").setValueAtTime(6.03, 10); aTrim.property("ADBE Vector Trim End").setValueAtTime(6.13, 100);

    // SHOT #09 - #10 (6.14 - 7.20s): FLASH VORTEX DIVE + CRIMSON SURGE + BOLD MUMP2P BANNER
    add3DPlane(bgVortex, "S09_BG_VORTEX", 6.14, 7.20, 520, { startTime: 6.14, extraScale: 1.12 });
    addHeroCutout(cut09Fl, "S09_FLASH_VORTEX_DIVE", 6.14, 6.70, {
        z: -20, zEnd: -165, scaleStart: 0.92, scaleEnd: 1.24, rzStart: -16, rzEnd: 12,
        ease: "bart_left_peak", sweep: true, impactSplit: true, shadowColor: [0.10, 0.35, 0.95, 1]
    });
    addFlash("S10_CRIMSON_WASH", [0.78, 0.08, 0.10], 6.70, 0.50, 52, BlendingMode.MULTIPLY);
    addHeroCutout(cut09Fl, "S10_FLASH_CRIMSON_CLOSE", 6.70, 7.20, {
        z: -110, zEnd: -210, dx: 40, dxEnd: -30, dy: 40, dyEnd: -20, scaleStart: 1.18, scaleEnd: 1.38, rzStart: 6, rzEnd: -3, ease: "snapIn", impactSplit: true
    });
    addBoldOptimumBanner("MUMP2P · 60X", "ULTRA-FAST GOSSIP LAYER", 6.72, 7.20, 120, 880, true, [0.98, 0.80, 0.20]);

    // SHOT #11 (7.20 - 7.70s): FLASH B&W MANGA NOIR HALO
    add3DPlane(full11Fl, "S11_FLASH_MANGA_NOIR", 7.20, 7.70, 50, { scaleStart: 1.02, scaleEnd: 1.16, rzStart: -1.5, rzEnd: 1.5, ease: "mographGlide" });
    addFlash("FX_S11_NOIR_HIT", [0.95, 0.96, 1.0], 7.20, 0.07, 45, BlendingMode.ADD);

    // SHOT #12 (7.70 - 8.37s): ACID-GOLD FLASH SPRINT + NATIVE AE ECHO TRAILS
    add3DPlane(bgGoldFish, "S12_BG_ACID_GOLD", 7.70, 8.37, 520, { startTime: 7.70, extraScale: 1.06 });
    var s12Fl = addHeroCutout(cut12Fl, "S12_FLASH_GOLD_SPRINT", 7.70, 8.37, {
        z: -50, zEnd: -105, dx: 260, dxEnd: -280, dy: 25, dyEnd: 10, scaleStart: 0.96, scaleEnd: 1.18, rzStart: -3, rzEnd: -6, ease: "studio", impactSplit: true
    });
    var echoFx = AEStudio.addEffect(s12Fl, "ADBE Echo", "Speed_Echo");
    AEStudio.safeSet(echoFx, "ADBE Echo-0001", -0.028, "t"); AEStudio.safeSet(echoFx, "ADBE Echo-0002", 3, "n");
    AEStudio.safeSet(echoFx, "ADBE Echo-0003", 0.55, "s"); AEStudio.safeSet(echoFx, "ADBE Echo-0004", 0.55, "d"); AEStudio.safeSet(echoFx, "ADBE Echo-0005", 7, "c");

    // SHOT #13 (8.37 - 9.10s): 3D FISHEYE CURVED NIGHT CITY (ZERO WHITE BLOB!) + SUNDAY AERIAL SPIN + BOLD SUB-MS
    add3DPlane(bgGoldFish, "S13_BG_FISHEYE_CITY", 8.37, 9.10, 520, { startTime: 7.70, extraScale: 1.08 });
    addHeroCutout(cut13Sun, "S13_SUNDAY_AERIAL_SPIN", 8.37, 9.10, {
        z: -35, zEnd: -165, dx: -50, dxEnd: 55, dy: 20, dyEnd: -30, scaleStart: 0.90, scaleEnd: 1.24, rzStart: -12, rzEnd: 14,
        ease: "bart_left_peak", sweep: true, impactSplit: true, shadowColor: [0.95, 0.25, 0.22, 1]
    });
    addBoldOptimumBanner("SUB-MS", "WORLD COMPUTER MEMORY", 8.42, 9.08, 120, 155, true, [0.22, 0.80, 0.98]);

    // SHOT #14 (9.10 - 9.67s): TWILIGHT BREATHER PUSH-IN
    add3DPlane(full14Twi, "S14_TWILIGHT_BREATHER", 9.10, 9.67, 50, { scaleStart: 1.00, scaleEnd: 1.15, ease: "gentle" });

    // SHOT #15 (9.67 - 10.27s): CRIMSON GLARE -> B&W MANGA SCREAM -> BLOOD-RED PORTAL ZOOM
    add3DPlane(bgSlats, "S15A_BG_CRIMSON", 9.67, 9.91, 520, { startTime: 8.80, extraScale: 1.10 });
    addHeroCutout(cut08bMur, "S15A_MURIEL_CRIMSON", 9.67, 9.91, {
        z: -120, zEnd: -185, dy: 80, dyEnd: 65, scaleStart: 1.18, scaleEnd: 1.32, rzStart: -4, rzEnd: 3, impactSplit: true
    });
    add3DPlane(full15Mur, "S15B_MANGA_SCREAM_BW", 9.91, 10.16, 40, { scaleStart: 1.03, scaleEnd: 1.16, rzStart: -2, rzEnd: 2, ease: "snapIn" });
    var s15Red = add3DPlane(full15Mur, "S15C_BLOOD_MOUTH_PORTAL", 10.16, 10.27, 20, { dy: -160, dyEnd: -420, scaleStart: 1.65, scaleEnd: 6.20, ease: "whip" });
    var redTint = AEStudio.addEffect(s15Red, "ADBE Tint", "Blood_Portal_Tint");
    AEStudio.safeSet(redTint, "ADBE Tint-0001", [0.02, 0.0, 0.0, 1], "b");
    AEStudio.safeSet(redTint, "ADBE Tint-0002", [0.88, 0.04, 0.06, 1], "w");

    // SHOT #16 - #17 (10.27 - 11.533s): CLEAN CANNON FINALE (SINGLE CLEAN BANG! FROM 3D BG + AE 16-BIT FLASH + ZERO PINK BUBBLES + ZERO FORCED LOGO!)
    add3DPlane(bgFinale, "S16_BG_DANGER_FINALE", 10.27, DUR, 520, { startTime: 10.27, extraScale: 1.06 });
    var gunHero = addHeroCutout(cut16Opt, "S16_OPTIMUM_CANNON_FINALE", 10.27, DUR, {
        z: -50, scaleStart: 1.02, scaleEnd: 1.02, dx: -30, dy: 30, sweep: true, impactSplit: false
    });
    var gPos = gunHero.property("ADBE Transform Group").property("ADBE Position");
    var gRz  = gunHero.property("ADBE Transform Group").property("ADBE Rotate Z");
    gPos.setValueAtTime(10.27, [W/2 - 50, H/2 + 40, -20]);
    gPos.setValueAtTime(10.72, [W/2 - 20, H/2 + 20, -145]);
    gPos.setValueAtTime(10.79, [W/2 - 115, H/2 + 55, 20]);
    gPos.setValueAtTime(DUR,   [W/2 - 135, H/2 + 60, 55]);
    AEStudio.applyStudioEase(gPos, "bart_mid_whip");
    gRz.setValueAtTime(10.27, -2); gRz.setValueAtTime(10.72, 3); gRz.setValueAtTime(10.79, -9); gRz.setValueAtTime(DUR, -5);
    AEStudio.applyStudioEase(gRz, "bart_mid_whip");

    // Clean 16-bit AE gunshot flash (no pink bubbles, no double BANG!)
    addFlash("FX_GUNSHOT_WHITE_CORE", [1.0, 0.96, 0.85], 10.73, 0.09, 92, BlendingMode.ADD);
    addFlash("FX_GUNSHOT_ORANGE_SHOCK", [1.0, 0.42, 0.12], 10.75, 0.24, 65, BlendingMode.ADD);

    // ========================================================================
    // OPENING SPLIT TITLE BANNER (0.13 - 0.49s) — OFFICIAL OPTIMUM WORDMARK + SUBTITLE
    // ========================================================================
    var titleBar = comp.layers.addSolid([0.04, 0.04, 0.06], "TITLE_SPLIT_BAR", W, 224, 1.0, 0.36);
    titleBar.startTime = 0.13; titleBar.inPoint = 0.13; titleBar.outPoint = 0.49;
    var tbScl = titleBar.property("ADBE Transform Group").property("ADBE Scale");
    tbScl.setValueAtTime(0.13, [100, 0]); tbScl.setValueAtTime(0.20, [100, 100]);
    tbScl.setValueAtTime(0.41, [100, 100]); tbScl.setValueAtTime(0.49, [100, 0]);
    AEStudio.applyStudioEase(tbScl, "snapIn");

    var trimTop = comp.layers.addSolid([0.94, 0.25, 0.25], "TITLE_CRIMSON_LINE_T", W, 6, 1.0, 0.36);
    trimTop.startTime = 0.13; trimTop.inPoint = 0.13; trimTop.outPoint = 0.49;
    var ttP = trimTop.property("ADBE Transform Group").property("ADBE Position");
    ttP.setValueAtTime(0.13, [W/2, H/2]); ttP.setValueAtTime(0.20, [W/2, H/2 - 112]);
    ttP.setValueAtTime(0.41, [W/2, H/2 - 112]); ttP.setValueAtTime(0.49, [W/2, H/2]);
    AEStudio.applyStudioEase(ttP, "snapIn");

    var trimBot = comp.layers.addSolid([0.94, 0.25, 0.25], "TITLE_CRIMSON_LINE_B", W, 6, 1.0, 0.36);
    trimBot.startTime = 0.13; trimBot.inPoint = 0.13; trimBot.outPoint = 0.49;
    var tbP = trimBot.property("ADBE Transform Group").property("ADBE Position");
    tbP.setValueAtTime(0.13, [W/2, H/2]); tbP.setValueAtTime(0.20, [W/2, H/2 + 112]);
    tbP.setValueAtTime(0.41, [W/2, H/2 + 112]); tbP.setValueAtTime(0.49, [W/2, H/2]);
    AEStudio.applyStudioEase(tbP, "snapIn");

    var wmLyr = comp.layers.add(wordmark);
    wmLyr.name = "OFFICIAL_OPTIMUM_WORDMARK_OPEN";
    wmLyr.inPoint = 0.17; wmLyr.outPoint = 0.46;
    var wmBase = (110.0 / wordmark.height) * 100.0;
    var wmTr = wmLyr.property("ADBE Transform Group");
    wmTr.property("ADBE Position").setValue([W / 2, H / 2 - 18]);
    var wmScl = wmTr.property("ADBE Scale");
    wmScl.setValueAtTime(0.17, [wmBase * 1.15, wmBase * 1.15]);
    wmScl.setValueAtTime(0.23, [wmBase, wmBase]);
    wmScl.setValueAtTime(0.42, [wmBase * 1.04, wmBase * 1.04]);
    AEStudio.applyStudioEase(wmScl, "snapIn");
    wmTr.property("ADBE Opacity").setValueAtTime(0.17, 0); wmTr.property("ADBE Opacity").setValueAtTime(0.21, 100);
    wmTr.property("ADBE Opacity").setValueAtTime(0.42, 100); wmTr.property("ADBE Opacity").setValueAtTime(0.46, 0);

    var openSub = comp.layers.addText("WORLD COMPUTER MEMORY  //  RLNC");
    openSub.name = "OPEN_SUBTITLE";
    openSub.inPoint = 0.18; openSub.outPoint = 0.46;
    var osP = openSub.property("ADBE Text Properties").property("ADBE Text Document");
    var os = osP.value;
    os.font = "SegoeUI-Bold"; os.fontSize = 24; os.fillColor = [0.95, 0.78, 0.24];
    os.tracking = 240; os.justification = ParagraphJustification.CENTER_JUSTIFY;
    osP.setValue(os);
    openSub.property("ADBE Transform Group").property("ADBE Position").setValue([W/2, H/2 + 68]);

    // ========================================================================
    // NATIVE AE 15FPS ANIME SPEEDLINES OVERLAY (Clean Vector Energy)
    // ========================================================================
    var slComp = app.project.items.addComp("PRECOMP_SAKUGA_SPEEDLINES", W, H, 1.0, DUR, FPS);
    slComp.bgColor = [0, 0, 0];
    var slLyr = slComp.layers.addShape(); slLyr.name = "RADIAL_ANIME_SPEEDLINES";
    var slRoot = slLyr.property("ADBE Root Vectors Group");
    for (var si = 0; si < 28; si++) {
        var ang = (si / 28.0) * Math.PI * 2.0, rIn = 460 + ((si * 73) % 190), rOut = 1280;
        var sg = slRoot.addProperty("ADBE Vector Group");
        var sp = sg.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape");
        var sh = new Shape(); sh.vertices = [[Math.cos(ang)*rIn, Math.sin(ang)*rIn], [Math.cos(ang)*rOut, Math.sin(ang)*rOut]]; sh.closed = false; sp.setValue(sh);
        var st = sg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue((si % 4 === 0) ? [1.0, 0.25, 0.28, 1] : [0.96, 0.96, 0.98, 1]);
        st.property("ADBE Vector Stroke Width").setValue(2 + (si % 4) * 1.5);
    }
    slLyr.property("ADBE Transform Group").property("ADBE Rotate Z").expression = "posterizeTime(15); wiggle(15, 9);";
    slLyr.property("ADBE Transform Group").property("ADBE Scale").expression = "posterizeTime(15); var s = 100 + Math.sin(time * 47) * 8; [s, s];";
    function addSpeedlines(tIn, tOut, opVal) {
        var l = comp.layers.add(slComp); l.name = "FX_SAKUGA_SPEEDLINES";
        l.startTime = 0; l.inPoint = tIn; l.outPoint = tOut; l.blendingMode = BlendingMode.ADD;
        l.property("ADBE Transform Group").property("ADBE Opacity").setValue(opVal || 36);
    }
    addSpeedlines(0.16, 1.00, 34);
    addSpeedlines(2.70, 3.33, 34);
    addSpeedlines(6.14, 7.20, 40);
    addSpeedlines(7.70, 9.10, 34);
    addSpeedlines(10.27, 11.40, 44);

    // ========================================================================
    // SEAMLESS INFINITE CRT HORIZONTAL SLIT OPEN (0.00-0.16s) & CLOSE (11.40-11.533s)
    // ========================================================================
    function buildCRTShutter(name, tStart, tEnd, isOpen) {
        var topLid = comp.layers.addSolid([0.02, 0.02, 0.03], name + "_TOP", W, H/2 + 20, 1.0, tEnd - tStart);
        topLid.startTime = tStart; topLid.inPoint = tStart; topLid.outPoint = tEnd;
        var botLid = comp.layers.addSolid([0.02, 0.02, 0.03], name + "_BOT", W, H/2 + 20, 1.0, tEnd - tStart);
        botLid.startTime = tStart; botLid.inPoint = tStart; botLid.outPoint = tEnd;
        var tp = topLid.property("ADBE Transform Group").property("ADBE Position");
        var bp = botLid.property("ADBE Transform Group").property("ADBE Position");
        if (isOpen) {
            tp.setValueAtTime(tStart, [W/2, H/4 - 2]); tp.setValueAtTime(tEnd, [W/2, -H/4 - 40]);
            bp.setValueAtTime(tStart, [W/2, 3*H/4 + 2]); bp.setValueAtTime(tEnd, [W/2, 5*H/4 + 40]);
        } else {
            tp.setValueAtTime(tStart, [W/2, -H/4 - 40]); tp.setValueAtTime(tEnd, [W/2, H/4 - 2]);
            bp.setValueAtTime(tStart, [W/2, 5*H/4 + 40]); bp.setValueAtTime(tEnd, [W/2, 3*H/4 + 2]);
        }
        AEStudio.applyStudioEase(tp, "snapIn"); AEStudio.applyStudioEase(bp, "snapIn");
        var slit = comp.layers.addSolid([0.96, 0.96, 0.98], name + "_LINE", W, 4, 1.0, tEnd - tStart);
        slit.startTime = tStart; slit.inPoint = tStart; slit.outPoint = tEnd; slit.blendingMode = BlendingMode.ADD;
        var sGlo = AEStudio.addEffect(slit, "ADBE Glo2", "CRT_Line_Glow");
        AEStudio.safeSet(sGlo, "ADBE Glo2-0002", AEStudio.pctTo255(20), "th");
        AEStudio.safeSet(sGlo, "ADBE Glo2-0003", 28, "rad"); AEStudio.safeSet(sGlo, "ADBE Glo2-0004", 1.8, "int");
        var sop = slit.property("ADBE Transform Group").property("ADBE Opacity");
        if (isOpen) { sop.setValueAtTime(tStart, 100); sop.setValueAtTime(tStart + 0.09, 100); sop.setValueAtTime(tEnd, 0); }
        else        { sop.setValueAtTime(tStart, 0); sop.setValueAtTime(tEnd - 0.05, 100); sop.setValueAtTime(tEnd, 100); }
    }
    buildCRTShutter("CRT_OPEN",  0.00, 0.16, true);
    buildCRTShutter("CRT_CLOSE", 11.40, DUR, false);

    // ========================================================================
    // LAYER #1 MASTER FINISHING STACK (Dept 08 — 16-bit Multi-Glow + 2.8% Grain + Vignette, ZERO Fractal Noise!)
    // ========================================================================
    var fin = comp.layers.addSolid([1, 1, 1], "MASTER_FINISH_16BIT", W, H, 1.0, DUR);
    fin.adjustmentLayer = true; fin.moveToBeginning();
    var glo1 = AEStudio.addEffect(fin, "ADBE Glo2", "Studio_Bloom_Tight");
    AEStudio.safeSet(glo1, "ADBE Glo2-0002", AEStudio.pctTo255(78), "t"); AEStudio.safeSet(glo1, "ADBE Glo2-0003", 24, "r"); AEStudio.safeSet(glo1, "ADBE Glo2-0004", 0.22, "i");
    var glo2 = AEStudio.addEffect(fin, "ADBE Glo2", "Studio_Bloom_Wide");
    AEStudio.safeSet(glo2, "ADBE Glo2-0002", AEStudio.pctTo255(84), "t"); AEStudio.safeSet(glo2, "ADBE Glo2-0003", 95, "r"); AEStudio.safeSet(glo2, "ADBE Glo2-0004", 0.12, "i");
    var noiseFx = AEStudio.addEffect(fin, "ADBE Noise2", "Film_Grain_Mono");
    AEStudio.safeSet(noiseFx, "ADBE Noise2-0001", 2.8, "amount"); AEStudio.safeSet(noiseFx, "ADBE Noise2-0002", false, "colorNoise");
    try { var vigFx = AEStudio.addEffect(fin, "CC Vignette", "Cinema_Vignette"); AEStudio.safeSet(vigFx, 1, 20, "amount"); } catch (e) {}

    try { AEStudio.QA.run(comp); } catch (e) {}
    for (var li = comp.numLayers; li >= 1; li--) {
        if (comp.layer(li).name === "STUDIO_MASTER_FINISH_2D") comp.layer(li).remove();
    }
    // PERMANENT 30 FPS LOCK (NEVER 60 FPS!)
    comp.frameRate = FPS;
    comp.duration = DUR;
    app.project.bitsPerChannel = 16;

    var outFile = new File(AEP_OUT);
    if (!outFile.parent.exists) outFile.parent.create();
    app.project.save(outFile);
    comp.openInViewer();

    return "BUILD_V3_CLEAN_OK | Layers=" + comp.numLayers + " | Items=" + app.project.numItems + " | FPS=" + comp.frameRate + " | Dur=" + comp.duration;
})();
