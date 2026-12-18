// ============================================================================
// OPTIMUM NOIR DETECTIVE 3D · CRT · CC LENS — MASTER AE 2026 BUILDER (ES3)
// Exact 8-Shot Architecture (1920x1080 @ 30fps, 18.633s / 559 frames)
// 100% Native Adobe After Effects 2026 Effects (Zero Third-Party Plugins)
// Smooth Native AE Vector Optimum Double-Loop Logo Animation Included
// ============================================================================
(function () {
    var W = 1920;
    var H = 1080;
    var FPS = 30;
    var DUR = 559 / 30; // 18.633333s exact match to @Nkers reference
    var BASE = "c:/Users/Refalia/Downloads/Video Motion/optimum_ae_studio";
    var CLEAN = BASE + "/assets_clean";
    var RAW = BASE + "/assets_noir";
    var AUDIO_PATH = BASE + "/rea_ref_5488/stems/original.wav";

    var warnings = [];
    var stats = { imported: 0, comps: 0 };

    function warn(msg) {
        warnings.push(String(msg));
    }

    // ---- Utility: Import Footage cleanly into project folder ----
    var proj = app.project;
    var fldAssets = proj.items.addFolder("01_Assets");
    var fldComps = proj.items.addFolder("02_Precomps");

    var footage = {};
    function imp(key, absPath) {
        var f = new File(absPath);
        if (!f.exists) {
            warn("Missing file: " + absPath);
            return null;
        }
        var io = new ImportOptions(f);
        var item = proj.importFile(io);
        item.parentFolder = fldAssets;
        footage[key] = item;
        stats.imported++;
        return item;
    }

    // Import all verified noir + clean alpha assets + exact reference audio
    imp("audio", AUDIO_PATH);
    imp("board_bg", CLEAN + "/board_bg_4k.png");
    imp("pol_opt_sus", CLEAN + "/polaroid_opt_suspect1.png");
    imp("pol_opt_110", CLEAN + "/polaroid_opt_110ms.png");
    imp("pol_flash", CLEAN + "/polaroid_flash_rlnc.png");
    imp("pol_soros", CLEAN + "/polaroid_soros_joker.png");
    imp("pol_sunday", CLEAN + "/polaroid_sunday_trial.png");

    imp("note_110", CLEAN + "/note_110ms.png");
    imp("note_9986", CLEAN + "/note_9986.png");
    imp("note_rpc", CLEAN + "/note_rpc.png");
    imp("note_trial", CLEAN + "/note_trial.png");
    imp("note_speed", CLEAN + "/note_speed.png");
    imp("note_rlnc", CLEAN + "/note_rlnc.png");

    imp("tape", CLEAN + "/crime_tape_strip.png");
    imp("orb", CLEAN + "/crimson_core_orb.png");
    imp("portal", CLEAN + "/portal_ring_crimson.png");
    imp("splat", CLEAN + "/blood_splatter_burst.png");
    imp("crt_bezel", CLEAN + "/crt_bezel_frame.png");
    imp("title_drip", CLEAN + "/title_optimum_drip.png");
    imp("paper_mound", CLEAN + "/paper_mound_monument.png");

    imp("opt_hero", CLEAN + "/opt_monument_hero_alpha.png");
    imp("flash_pit", CLEAN + "/flash_pit_cutout_alpha.png");
    imp("soros_pit", CLEAN + "/soros_pit_cutout_alpha.png");
    imp("card_king", CLEAN + "/opt_king_card_alpha.png");
    imp("card_ace", CLEAN + "/flash_ace_card_alpha.png");
    imp("card_joker", CLEAN + "/soros_joker_card_alpha.png");
    imp("card_queen", CLEAN + "/sunday_queen_card_alpha.png");

    imp("eye_sclera", CLEAN + "/eye_sclera_bg.png");
    imp("eye_iris", CLEAN + "/eye_iris_movable.png");
    imp("eye_lid", CLEAN + "/eye_eyelid_cutout.png");
    imp("flash_armchair", CLEAN + "/flash_armchair_fixed.png");
    imp("sunday_crt", RAW + "/sunday_crt_left.jpg");
    imp("pit_blood_ring", CLEAN + "/pit_blood_money_ring.png");
    imp("opt_logo_white", CLEAN + "/official_optimum_peanut_white.png");
    imp("opt_logo_3d", CLEAN + "/official_optimum_logo_3d.png");
    imp("opt_wordmark", CLEAN + "/official_optimum_wordmark_white.png");

    // ---- Utility: Keyframe Ease Helpers ----
    function easeProp(prop, influenceIn, influenceOut) {
        var infIn = (influenceIn !== undefined) ? influenceIn : 78;
        var infOut = (influenceOut !== undefined) ? influenceOut : 78;
        var dims = 1;
        try {
            var v = prop.value;
            if (v instanceof Array) dims = v.length;
        } catch (e) { dims = 1; }
        // Spatial properties (Position / Anchor Point / Point of Interest) take 1 KeyframeEase object!
        var isSpatial = false;
        try {
            if (prop.propertyValueType === PropertyValueType.TwoD_SPATIAL ||
                prop.propertyValueType === PropertyValueType.ThreeD_SPATIAL) {
                isSpatial = true;
            }
        } catch (e) {}
        var count = isSpatial ? 1 : dims;
        var eIn = [];
        var eOut = [];
        for (var d = 0; d < count; d++) {
            eIn.push(new KeyframeEase(0, infIn));
            eOut.push(new KeyframeEase(0, infOut));
        }
        for (var k = 1; k <= prop.numKeys; k++) {
            try {
                prop.setTemporalEaseAtKey(k, eIn, eOut);
            } catch (e) {}
        }
    }

    function setKeys(prop, times, vals, infIn, infOut, label) {
        if (!prop) {
            warn("Null prop in setKeys: " + (label || "unknown"));
            return;
        }
        for (var i = 0; i < times.length; i++) {
            try {
                prop.setValueAtTime(times[i], vals[i]);
            } catch (e) {
                warn("setValueAtTime failed (" + prop.name + " / " + (label || "") + "): " + e.message);
            }
        }
        if (infIn !== false) {
            easeProp(prop, infIn !== undefined ? infIn : 78, infOut !== undefined ? infOut : 78);
        }
    }

    function addFx(layer, names, props) {
        var fxGrp = layer.property("ADBE Effect Parade");
        var fx = null;
        for (var i = 0; i < names.length; i++) {
            try {
                fx = fxGrp.addProperty(names[i]);
                if (fx) break;
            } catch (e) {}
        }
        if (!fx) {
            warn("Effect not found on " + layer.name + ": " + names.join(", "));
            return null;
        }
        if (props) {
            for (var pName in props) {
                if (!props.hasOwnProperty(pName)) continue;
                try {
                    var p = fx.property(pName);
                    if (p) p.setValue(props[pName]);
                } catch (e2) {
                    warn("Prop " + pName + " failed on " + fx.name + ": " + e2.message);
                }
            }
        }
        return fx;
    }

    function setAlphaMatte(targetLayer, matteLayer) {
        matteLayer.moveBefore(targetLayer);
        if (typeof targetLayer.setTrackMatte === "function") {
            targetLayer.setTrackMatte(matteLayer, TrackMatteType.ALPHA);
        } else {
            targetLayer.trackMatteType = TrackMatteType.ALPHA;
        }
        matteLayer.enabled = false;
    }

    function setInvAlphaMatte(targetLayer, matteLayer) {
        matteLayer.moveBefore(targetLayer);
        if (typeof targetLayer.setTrackMatte === "function") {
            targetLayer.setTrackMatte(matteLayer, TrackMatteType.ALPHA_INVERTED);
        } else {
            targetLayer.trackMatteType = TrackMatteType.ALPHA_INVERTED;
        }
        matteLayer.enabled = false;
    }

    function makeOptimumPeanutShape(scale) {
        var s = scale || 1.0;
        var sh = new Shape();
        // Exact official Optimum horizontal double-loop peanut contour (8-pt C2 symmetric Cubic Bezier)
        sh.vertices = [
            [0 * s, -62 * s],
            [114 * s, -104 * s],
            [208 * s, 0 * s],
            [114 * s, 104 * s],
            [0 * s, 62 * s],
            [-114 * s, 104 * s],
            [-208 * s, 0 * s],
            [-114 * s, -104 * s]
        ];
        sh.inTangents = [
            [-50 * s, 0],
            [-48 * s, 0],
            [0, -64 * s],
            [64 * s, 0],
            [50 * s, 0],
            [48 * s, 0],
            [0, 64 * s],
            [-64 * s, 0]
        ];
        sh.outTangents = [
            [50 * s, 0],
            [64 * s, 0],
            [0, 64 * s],
            [-48 * s, 0],
            [-50 * s, 0],
            [-64 * s, 0],
            [0, -64 * s],
            [48 * s, 0]
        ];
        sh.closed = true;
        return sh;
    }

    function addTextLayer(comp, txt, fontSize, fillColor, pos, fontName, tracking, justification) {
        var tl = comp.layers.addText(txt);
        var tp = tl.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tp.value;
        td.resetCharStyle();
        td.fontSize = fontSize;
        td.fillColor = fillColor;
        td.applyFill = true;
        td.applyStroke = false;
        if (fontName) {
            try { td.font = fontName; } catch (e) {}
        }
        if (tracking !== undefined) td.tracking = tracking;
        td.justification = justification || ParagraphJustification.CENTER_JUSTIFY;
        tp.setValue(td);
        tl.property("ADBE Transform Group").property("ADBE Position").setValue(pos);
        return tl;
    }

    function addLine3D(comp, name, p1, p2, colorArr, strokeW, zDepth) {
        var sl = comp.layers.addShape();
        sl.name = name;
        sl.threeDLayer = true;
        var grp = sl.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var pathP = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape");
        var sh = new Shape();
        sh.vertices = [[p1[0] - W / 2, p1[1] - H / 2], [p2[0] - W / 2, p2[1] - H / 2]];
        sh.closed = false;
        pathP.setValue(sh);
        var st = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue(colorArr);
        st.property("ADBE Vector Stroke Width").setValue(strokeW);
        sl.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2, zDepth]);
        return sl;
    }

    // ========================================================================
    // PRECOMP 0: COMP_LOGO_ANIM — 100% OFFICIAL OPTIMUM 3D CHROME + WHITE LOGO
    // True Official PNG Assets Animated Smoothly via AE Trim Paths Matte +
    // 3D Perspective Turn + CC Light Sweep Metallic Glint + Easy Ease Overshoot
    // ========================================================================
    function buildLogoComp(compName, dur, includeWordmark) {
        var comp = proj.items.addComp(compName, 1200, 620, 1.0, dur, FPS);
        comp.parentFolder = fldComps;
        stats.comps++;

        // Layer 1: Subtle ambient dark-crimson atmospheric backlight (ZERO rectangular edge)
        var glowOrb = comp.layers.addSolid([0.62, 0.02, 0.04], "Logo_Crimson_Backlight", 1200, 620, 1.0);
        var gm = glowOrb.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var gms = new Shape();
        gms.vertices = [[600, 95], [910, 255], [600, 415], [290, 255]];
        gms.inTangents = [[-175, 0], [0, -88], [175, 0], [0, 88]];
        gms.outTangents = [[175, 0], [0, 88], [-175, 0], [0, -88]];
        gms.closed = true;
        gm.property("ADBE Mask Shape").setValue(gms);
        gm.property("ADBE Mask Feather").setValue([150, 150]);
        setKeys(glowOrb.property("ADBE Transform Group").property("ADBE Opacity"), [0.0, 0.65, 1.35], [0, 22, 34], 82, 82);

        // Layer 2: Official Optimum White Peanut Logo revealed smoothly via Native AE Trim Paths Track Matte!
        var whiteReveal = comp.layers.add(footage.opt_logo_white);
        whiteReveal.name = "Official_Optimum_White_DrawOn";
        whiteReveal.threeDLayer = true;
        whiteReveal.property("ADBE Transform Group").property("ADBE Position").setValue([600, 255, 0]);
        setKeys(whiteReveal.property("ADBE Transform Group").property("ADBE Scale"),
            [0.0, 0.90, 1.30], [[98, 98, 100], [124, 124, 100], [120, 120, 100]], 86, 86);
        setKeys(whiteReveal.property("ADBE Transform Group").property("ADBE Rotate Y"),
            [0.0, 1.15], [-20, 0], 86, 86);
        setKeys(whiteReveal.property("ADBE Transform Group").property("ADBE Opacity"),
            [0.0, 0.15, 0.85, 1.35], [0, 100, 100, 22], 80, 80);
        addFx(whiteReveal, ["ADBE Glo2", "Glow"], { "Glow Threshold": 55, "Glow Radius": 24, "Glow Intensity": 0.65 });

        // Thick Trim-Paths Vector Matte tracing exact peanut perimeter to draw-on the Official White Logo smoothly!
        var drawMatte = comp.layers.addShape();
        drawMatte.name = "TRIM_DRAW_MATTE";
        var dmg = drawMatte.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var dmp = dmg.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
        dmp.property("ADBE Vector Shape").setValue(makeOptimumPeanutShape(1.12));
        var dms = dmg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        dms.property("ADBE Vector Stroke Color").setValue([1, 1, 1, 1]);
        dms.property("ADBE Vector Stroke Width").setValue(115);
        dms.property("ADBE Vector Stroke Line Cap").setValue(2);
        dms.property("ADBE Vector Stroke Line Join").setValue(2);
        var dmTrim = dmg.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        setKeys(dmTrim.property("ADBE Vector Trim End"), [0.04, 1.05], [0, 100], 88, 88);
        setKeys(dmTrim.property("ADBE Vector Trim Offset"), [0.04, 1.08], [-90, 0], 85, 85);
        drawMatte.property("ADBE Transform Group").property("ADBE Position").setValue([600, 255]);
        setAlphaMatte(whiteReveal, drawMatte);

        // Layer 3: Official 3D Brushed Liquid-Chrome Optimum Logo (cross-materializes seamlessly over draw-on!)
        var chromeLogo = comp.layers.add(footage.opt_logo_3d);
        chromeLogo.name = "Official_Optimum_3D_Chrome";
        chromeLogo.threeDLayer = true;
        chromeLogo.property("ADBE Transform Group").property("ADBE Position").setValue([600, 255, -2]);
        setKeys(chromeLogo.property("ADBE Transform Group").property("ADBE Scale"),
            [0.35, 1.02, 1.40], [[84, 84, 100], [99, 99, 100], [95, 95, 100]], 86, 86);
        chromeLogo.property("ADBE Transform Group").property("ADBE Scale").expression =
            "var s = value; var b = (time > 1.45) ? Math.sin((time - 1.45) * 2.6) * 1.3 : 0; [s[0] + b, s[1] + b, 100];";
        setKeys(chromeLogo.property("ADBE Transform Group").property("ADBE Rotate Y"),
            [0.35, 1.25], [-20, 0], 86, 86);
        setKeys(chromeLogo.property("ADBE Transform Group").property("ADBE Opacity"),
            [0.35, 0.98], [0, 100], 84, 84);

        // Native AE CC Light Sweep gliding silkily across the 3D chrome bevel
        var sweep = addFx(chromeLogo, ["CC Light Sweep"]);
        if (sweep) {
            try {
                sweep.property("Direction").setValue(-30);
                sweep.property("Width").setValue(58);
                sweep.property("Sweep Intensity").setValue(95);
                sweep.property("Edge Intensity").setValue(45);
                sweep.property("Edge Thickness").setValue(3);
                setKeys(sweep.property("Center"), [0.85, 1.95, 2.35, 3.65],
                    [[120, 146], [460, 146], [120, 146], [460, 146]], 78, 78);
            } catch (e) { warn("CC Light Sweep: " + e.message); }
        }
        addFx(chromeLogo, ["ADBE Glo2", "Glow"], { "Glow Threshold": 72, "Glow Radius": 22, "Glow Intensity": 0.45 });
        addFx(chromeLogo, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 180, "Distance": 12, "Softness": 24 });

        if (includeWordmark && footage.opt_wordmark) {
            var wm = comp.layers.add(footage.opt_wordmark);
            wm.name = "Official_Optimum_Wordmark";
            wm.property("ADBE Transform Group").property("ADBE Scale").setValue([28, 28]);
            setKeys(wm.property("ADBE Transform Group").property("ADBE Position"),
                [0.65, 1.25], [[600, 486], [600, 456]], 86, 86);
            setKeys(wm.property("ADBE Transform Group").property("ADBE Opacity"),
                [0.65, 1.20], [0, 96], 82, 82);
            var wSweep = addFx(wm, ["CC Light Sweep"]);
            if (wSweep) {
                try {
                    wSweep.property("Direction").setValue(-25);
                    wSweep.property("Width").setValue(75);
                    wSweep.property("Sweep Intensity").setValue(75);
                    setKeys(wSweep.property("Center"), [1.15, 2.20], [[100, 150], [1300, 150]], 78, 78);
                } catch (e) {}
            }
        }

        return comp;
    }

    var compLogoWall = buildLogoComp("COMP_LOGO_WALL", 5.0, false);
    var compLogoFinale = buildLogoComp("COMP_LOGO_FINALE", 5.0, true);

    // ========================================================================
    // PRECOMP 1: COMP_01_BOARD — SHOT 1 (0.00-2.40s)
    // 3D Evidence Corkboard Tunnel + Falling Crimson Core -> Portal Hole
    // ========================================================================
    var comp01 = proj.items.addComp("COMP_01_BOARD", W, H, 1.0, 3.0, FPS);
    comp01.parentFolder = fldComps;
    stats.comps++;

    // Background 4K evidence wall at Z = +340
    var bgBoard = comp01.layers.add(footage.board_bg);
    bgBoard.name = "Board_Wall_4K";
    bgBoard.threeDLayer = true;
    bgBoard.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2, 340]);
    bgBoard.property("ADBE Transform Group").property("ADBE Scale").setValue([118, 118, 100]);

    // 3D Evidence Notes & Polaroids pinned across depth Z = +280 to -120
    var boardItems = [
        { k: "pol_opt_sus", pos: [520, 320, 210], sc: 44, rot: -8 },
        { k: "pol_opt_110", pos: [1430, 310, 170], sc: 45, rot: 7 },
        { k: "pol_flash", pos: [370, 780, 120], sc: 42, rot: 6 },
        { k: "pol_soros", pos: [1540, 770, 140], sc: 43, rot: -7 },
        { k: "pol_sunday", pos: [960, 185, 250], sc: 36, rot: 2 },
        { k: "note_110", pos: [650, 560, 150], sc: 48, rot: -5 },
        { k: "note_9986", pos: [1290, 545, 110], sc: 48, rot: 4 },
        { k: "note_trial", pos: [690, 880, 80], sc: 46, rot: -4 },
        { k: "note_speed", pos: [1255, 875, 90], sc: 46, rot: 5 },
        { k: "note_rpc", pos: [260, 520, -40], sc: 44, rot: -11 },
        { k: "note_rlnc", pos: [1685, 515, -50], sc: 44, rot: 10 }
    ];
    for (var bi = 0; bi < boardItems.length; bi++) {
        var b = boardItems[bi];
        if (!footage[b.k]) continue;
        var bl = comp01.layers.add(footage[b.k]);
        bl.threeDLayer = true;
        bl.property("ADBE Transform Group").property("ADBE Position").setValue(b.pos);
        bl.property("ADBE Transform Group").property("ADBE Scale").setValue([b.sc, b.sc, 100]);
        bl.property("ADBE Transform Group").property("ADBE Rotate Z").setValue(b.rot);
        addFx(bl, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 175, "Distance": 18, "Softness": 24 });
    }

    // 3D Red Investigation Strings crisscrossing the tunnel
    var stringPairs = [
        [[520, 210], [960, 540], 190],
        [[1430, 200], [960, 540], 160],
        [[370, 680], [960, 540], 110],
        [[1540, 670], [960, 540], 130],
        [[520, 210], [1430, 200], 185],
        [[370, 680], [1540, 670], 115],
        [[260, 420], [1685, 420], -35],
        [[180, 120], [1780, 960], -180],
        [[1760, 140], [160, 940], -220]
    ];
    for (var si = 0; si < stringPairs.length; si++) {
        addLine3D(comp01, "Red_String_" + si, stringPairs[si][0], stringPairs[si][1], [0.86, 0.04, 0.11, 1], 5, stringPairs[si][2]);
    }

    // Jagged Crimson Portal Hole at center of board [960, 540, 220]
    var portalL = comp01.layers.add(footage.portal);
    portalL.name = "Crimson_Portal_Ring";
    portalL.threeDLayer = true;
    portalL.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2, 220]);
    setKeys(portalL.property("ADBE Transform Group").property("ADBE Scale"),
        [0.0, 1.35, 2.35], [[22, 22, 100], [42, 42, 100], [165, 165, 100]], 82, 82);
    setKeys(portalL.property("ADBE Transform Group").property("ADBE Rotate Z"), [0.0, 2.40], [0, 38], 60, 60);
    addFx(portalL, ["ADBE Glo2", "Glow"], { "Glow Threshold": 30, "Glow Radius": 42, "Glow Intensity": 1.35 });

    // Tumbling Sharp Dark-Ruby Optimum Core Orb falling cleanly into the portal (NO overblown white glow!)
    var orbL = comp01.layers.add(footage.orb);
    orbL.name = "Falling_Crimson_Optimum_Core";
    orbL.threeDLayer = true;
    setKeys(orbL.property("ADBE Transform Group").property("ADBE Position"),
        [0.0, 0.75, 1.55, 2.10],
        [[1160, 185, -480], [1040, 400, -180], [975, 520, 75], [960, 540, 255]], 74, 74);
    setKeys(orbL.property("ADBE Transform Group").property("ADBE Scale"),
        [0.0, 1.40, 2.10], [[34, 34, 100], [26, 26, 100], [11, 11, 100]], 74, 74);
    setKeys(orbL.property("ADBE Transform Group").property("ADBE Rotate Z"), [0.0, 2.10], [-25, 240], 60, 60);
    setKeys(orbL.property("ADBE Transform Group").property("ADBE Opacity"), [1.95, 2.18], [100, 0], 60, 60);
    addFx(orbL, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 215, "Distance": 18, "Softness": 24 });

    // Foreground 3D Yellow Crime-Scene Tape Strips slicing across camera parallax
    var tape1 = comp01.layers.add(footage.tape);
    tape1.name = "Crime_Tape_FG_1";
    tape1.threeDLayer = true;
    tape1.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 835, -340]);
    tape1.property("ADBE Transform Group").property("ADBE Scale").setValue([68, 68, 100]);
    tape1.property("ADBE Transform Group").property("ADBE Rotate Z").setValue(-11);
    addFx(tape1, ["ADBE Gaussian Blur 2", "Gaussian Blur"], { "Blurriness": 4 });
    addFx(tape1, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 200, "Distance": 20, "Softness": 26 });

    var tape2 = comp01.layers.add(footage.tape);
    tape2.name = "Crime_Tape_FG_2";
    tape2.threeDLayer = true;
    tape2.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 230, -520]);
    tape2.property("ADBE Transform Group").property("ADBE Scale").setValue([72, 72, 100]);
    tape2.property("ADBE Transform Group").property("ADBE Rotate Z").setValue(9);
    addFx(tape2, ["ADBE Gaussian Blur 2", "Gaussian Blur"], { "Blurriness": 7 });

    // Native CC Rain atmospheric overlay (valid AE 2026 ranges: Speed 0.1-10, Opacity 0-1)
    var rainAdj = comp01.layers.addSolid([0, 0, 0], "Rain_Atmosphere", W, H, 1.0);
    rainAdj.blendingMode = BlendingMode.SCREEN;
    addFx(rainAdj, ["CC Rainfall", "CC Rain"], { "Drops": 1100, "Size": 4.0, "Scene Depth": 1200, "Speed": 7.5, "Wind": -380, "Opacity": 0.42 });

    // 3D Camera Diving straight through Evidence Corridor into Crimson Portal!
    var cam01 = comp01.layers.addCamera("Cam_01_BoardDive", [W / 2, H / 2]);
    cam01.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(1350);
    setKeys(cam01.property("ADBE Transform Group").property("ADBE Position"),
        [0.0, 1.35, 2.40],
        [[960, 495, -1380], [960, 535, -620], [960, 540, 115]], 76, 86, "cam01.pos");
    setKeys(cam01.transform.pointOfInterest,
        [0.0, 2.40], [[960, 540, 220], [960, 540, 220]], 70, 70, "cam01.poi");
    setKeys(cam01.property("ADBE Transform Group").property("ADBE Rotate Z"),
        [0.0, 1.25, 2.40], [-7, 4, 0], 78, 78, "cam01.rotZ");

    // ========================================================================
    // PRECOMP 2A: COMP_EYE_RIG — ANIMATED MOVING CRIMSON EYEBALL (1344x756)
    // 3-Layer Anatomical Rig: Sclera BG -> Animated Darting Iris -> Eyelids Cutout
    // ========================================================================
    var compEye = proj.items.addComp("COMP_EYE_RIG", 1344, 756, 1.0, 7.6, FPS);
    compEye.parentFolder = fldComps;
    stats.comps++;

    // Layer 1 (Bottom): Clean textured white sclera background
    var eyeSclera = compEye.layers.add(footage.eye_sclera);
    eyeSclera.name = "Eye_Sclera_BG";

    // Layer 2 (Middle): Standalone Movable Crimson Iris + Pupil (darts left -> right -> center!)
    var eyeIris = compEye.layers.add(footage.eye_iris);
    eyeIris.name = "Eye_Iris_Movable";
    // Motion choreography aligned to COMP_02_03_CARD_PIT (local 0.0 = master 1.90s):
    // 0.00-0.85s: gazing down-left -> 1.05s: sharp dart up-right -> 1.28s: LOCK CENTER on crimson awaken!
    // 2.25-3.10s: dart LEFT toward Flash -> 3.35-4.05s: dart RIGHT toward Soros -> 4.30s+: cold center lock!
    setKeys(eyeIris.property("ADBE Transform Group").property("ADBE Position"),
        [0.0, 0.78, 1.04, 1.28, 2.05, 2.32, 3.08, 3.38, 4.02, 4.32, 6.80],
        [
            [624, 444], [624, 444],
            [738, 418],
            [682, 424], [682, 424],
            [616, 432], [616, 432],
            [746, 428], [746, 428],
            [682, 426], [682, 426]
        ], 86, 86, "eyeIris.pos");
    // Subtle organic eye saccade micro-tremor so the eyeball feels 100% alive!
    eyeIris.property("ADBE Transform Group").property("ADBE Position").expression =
        "value + [Math.sin(time * 9.3) * 2.2 + Math.cos(time * 17.1) * 1.1, Math.cos(time * 11.7) * 1.4];";
    // Subtle pupil/iris shock-contraction pulse right at awakening snap (local 1.22s)!
    setKeys(eyeIris.property("ADBE Transform Group").property("ADBE Scale"),
        [0.0, 1.12, 1.26, 1.48, 2.30, 3.38, 4.32],
        [[100, 100], [100, 100], [92, 92], [103, 103], [98, 98], [97, 97], [101, 101]], 84, 84, "eyeIris.scale");

    // Layer 3 (Top): Graphite Eyelids + Lashes Cutout (naturally masks moving iris underneath!)
    var eyeLid = compEye.layers.add(footage.eye_lid);
    eyeLid.name = "Eye_Eyelids_TopMask";

    // Layer 4: Quick dramatic tension blink eyelid veil right before crimson awakening (local 0.90-1.02s)!
    var blinkBar = compEye.layers.addSolid([0.04, 0.04, 0.05], "Eye_Quick_Blink", 1344, 756, 1.0);
    setKeys(blinkBar.property("ADBE Transform Group").property("ADBE Opacity"),
        [0.86, 0.93, 1.00], [0, 88, 0], 70, 70, "eyeBlink");

    // ========================================================================
    // PRECOMP 2: COMP_02_03_CARD_PIT — SHOTS 2 & 3 (2.40-6.43s + Center CRT)
    // Blood Splatter -> 16 Fanned Squad Playing Cards -> Animated Moving Eye
    // -> 3D Crane Pull-Out revealing Crouched Flash & Soros around Card Pit
    // ========================================================================
    var comp02 = proj.items.addComp("COMP_02_03_CARD_PIT", W, H, 1.0, 7.6, FPS);
    comp02.parentFolder = fldComps;
    stats.comps++;

    // Deep pitch-obsidian pit backdrop
    var pitBg = comp02.layers.addSolid([0.03, 0.03, 0.04], "Pit_Obsidian_BG", W * 2, H * 2, 1.0);
    pitBg.threeDLayer = true;
    pitBg.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2, 340]);

    // Center Awakening ANIMATED MOVING EYE (monochrome graphite -> snaps BLOOD CRIMSON at local t=1.25s / master 3.15s!)
    var eyeL = comp02.layers.add(compEye);
    eyeL.name = "Noir_Crimson_Eye_Rig";
    eyeL.threeDLayer = true;
    eyeL.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2, 315]);
    setKeys(eyeL.property("ADBE Transform Group").property("ADBE Scale"),
        [0.0, 0.65, 1.20, 4.0], [[84, 84, 100], [92, 92, 100], [102, 102, 100], [96, 96, 100]], 80, 80);
    // Soft circular vignette mask on the eye so it blends organically into the card pit
    var eyeMask = eyeL.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
    var emShape = new Shape();
    var erx = 560, ery = 340, ecx = 672, ecy = 378;
    emShape.vertices = [[ecx, ecy - ery], [ecx + erx, ecy], [ecx, ecy + ery], [ecx - erx, ecy]];
    emShape.inTangents = [[-erx * 0.55, 0], [0, -ery * 0.55], [erx * 0.55, 0], [0, ery * 0.55]];
    emShape.outTangents = [[erx * 0.55, 0], [0, ery * 0.55], [-erx * 0.55, 0], [0, -ery * 0.55]];
    emShape.closed = true;
    eyeMask.property("ADBE Mask Shape").setValue(emShape);
    eyeMask.property("ADBE Mask Feather").setValue([135, 135]);

    // Tint: Monochrome (100%) until local 1.12s (= master 3.02s!) -> snaps to vibrant Blood-Crimson Eye (0%) at local 1.28s (= master 3.18s)!
    var eyeTint = addFx(eyeL, ["ADBE Tint", "Tint"], {
        "Map Black To": [0.04, 0.04, 0.05, 1],
        "Map White To": [0.92, 0.90, 0.87, 1],
        "Amount to Tint": 100
    });
    if (eyeTint) {
        setKeys(eyeTint.property("Amount to Tint"), [0.0, 1.12, 1.28], [100, 100, 0], 85, 85, "eyeTint");
    }
    var eyeGlow = addFx(eyeL, ["ADBE Glo2", "Glow"], { "Glow Threshold": 48, "Glow Radius": 38, "Glow Intensity": 0.0 });
    if (eyeGlow) {
        setKeys(eyeGlow.property("Glow Intensity"), [1.10, 1.28, 1.85], [0.0, 0.72, 0.34], 82, 82, "eyeGlow");
    }

    // 16 Stacked 3D Custom Squad Playing Cards fanning outward from center pit!
    var cardKeys = ["card_joker", "card_king", "card_ace", "card_queen"];
    var totalCards = 16;
    for (var ci = 0; ci < totalCards; ci++) {
        var ck = cardKeys[ci % 4];
        if (!footage[ck]) continue;
        var cl = comp02.layers.add(footage[ck]);
        cl.name = "Card_" + ci + "_" + ck;
        cl.threeDLayer = true;
        var ang = (ci / totalCards) * Math.PI * 2 + (ci % 2) * 0.14;
        var ring = (ci % 2 === 0) ? 1.0 : 1.38;
        var startR = 95 * ring;
        var endR = 390 * ring;
        var sx = W / 2 + Math.cos(ang) * startR;
        var sy = H / 2 + Math.sin(ang) * startR * 0.78;
        var ex = W / 2 + Math.cos(ang) * endR;
        var ey = H / 2 + Math.sin(ang) * endR * 0.78;
        var zPos = 290 - ci * 5;
        var deg = (ang * 180 / Math.PI) + 90 + ((ci % 3) - 1) * 18;
        setKeys(cl.property("ADBE Transform Group").property("ADBE Position"),
            [0.0, 0.65, 1.65, 4.50],
            [[sx, sy, zPos], [sx, sy, zPos], [ex, ey, zPos], [ex + Math.cos(ang) * 45, ey + Math.sin(ang) * 35, zPos]],
            84, 84);
        cl.property("ADBE Transform Group").property("ADBE Scale").setValue([38, 38, 100]);
        setKeys(cl.property("ADBE Transform Group").property("ADBE Rotate Z"),
            [0.50, 1.75], [deg - 24, deg], 80, 80);
        addFx(cl, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 185, "Distance": 14, "Softness": 20 });
    }

    // Crimson Impact Blood Splatter expanding dramatically at Shot 2 entry (local 0.45-1.05s = master 2.35-2.95s)
    var splatL = comp02.layers.add(footage.splat);
    splatL.name = "Impact_Blood_Splatter";
    splatL.threeDLayer = true;
    splatL.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2, 165]);
    setKeys(splatL.property("ADBE Transform Group").property("ADBE Scale"),
        [0.42, 0.68, 1.15], [[18, 18, 100], [148, 148, 100], [190, 190, 100]], 86, 86);
    setKeys(splatL.property("ADBE Transform Group").property("ADBE Opacity"),
        [0.0, 0.40, 0.56, 0.98, 1.32], [0, 0, 95, 38, 0], 70, 70);

    // Shot 3 Crouched Figures Flanking Circular Card Pit: FLASH (Left) & SOROS (Right)
    var flashPit = comp02.layers.add(footage.flash_pit);
    flashPit.name = "Flash_Crouch_Left";
    flashPit.threeDLayer = true;
    flashPit.property("ADBE Transform Group").property("ADBE Position").setValue([290, 560, 60]);
    flashPit.property("ADBE Transform Group").property("ADBE Scale").setValue([86, 86, 100]);
    flashPit.property("ADBE Transform Group").property("ADBE Rotate Z").setValue(-5);
    addFx(flashPit, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 220, "Distance": 28, "Softness": 42 });

    var sorosPit = comp02.layers.add(footage.soros_pit);
    sorosPit.name = "Soros_Crouch_Right";
    sorosPit.threeDLayer = true;
    sorosPit.property("ADBE Transform Group").property("ADBE Position").setValue([1645, 555, 60]);
    sorosPit.property("ADBE Transform Group").property("ADBE Scale").setValue([86, 86, 100]);
    sorosPit.property("ADBE Transform Group").property("ADBE Rotate Z").setValue(5);
    addFx(sorosPit, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 220, "Distance": 28, "Softness": 42 });

    // Organic Dark Crimson Blood-Wash & Swirling Shadowy $1 Bills Framing the Card Pit (REPLACES flat pink oval!)
    if (footage.pit_blood_ring) {
        var bloodRing = comp02.layers.add(footage.pit_blood_ring);
        bloodRing.name = "Organic_Blood_Money_Pit_Frame";
        bloodRing.threeDLayer = true;
        bloodRing.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2, 115]);
        bloodRing.property("ADBE Transform Group").property("ADBE Scale").setValue([108, 108, 100]);
        bloodRing.property("ADBE Transform Group").property("ADBE Opacity").setValue(86);
        bloodRing.property("ADBE Transform Group").property("ADBE Rotate Z").expression = "time * 1.6;";
        // Place BEHIND Flash & Soros cutouts so it frames the outer pit organically!
        bloodRing.moveAfter(sorosPit);
    }

    // Subtle Red Outer Vignette Framing (2D top overlay inside Pit comp)
    var pitVig = comp02.layers.addSolid([0.14, 0.01, 0.02], "Pit_Red_Vignette", W, H, 1.0);
    pitVig.blendingMode = BlendingMode.MULTIPLY;
    var vm = pitVig.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
    vm.inverted = true;
    var vms = new Shape();
    vms.vertices = [[W / 2, 70], [W - 90, H / 2], [W / 2, H - 70], [90, H / 2]];
    vms.inTangents = [[-520, 0], [0, -280], [520, 0], [0, 280]];
    vms.outTangents = [[520, 0], [0, 280], [-520, 0], [0, -280]];
    vms.closed = true;
    vm.property("ADBE Mask Shape").setValue(vms);
    vm.property("ADBE Mask Feather").setValue([240, 240]);
    pitVig.property("ADBE Transform Group").property("ADBE Opacity").setValue(78);

    // 3D Crane Pull-Out Camera (Shot 2 close-up on eye -> Shot 3 wide crane pull-out!)
    var cam02 = comp02.layers.addCamera("Cam_02_03_Crane", [W / 2, H / 2]);
    cam02.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(1350);
    setKeys(cam02.property("ADBE Transform Group").property("ADBE Position"),
        [0.0, 1.22, 2.10, 4.53, 7.30],
        [[960, 540, -340], [960, 540, -480], [960, 540, -680], [960, 540, -1620], [960, 540, -1720]], 82, 82, "cam02.pos");
    setKeys(cam02.transform.pointOfInterest,
        [0.0, 4.53], [[960, 540, 200], [960, 540, 120]], 75, 75, "cam02.poi");
    setKeys(cam02.property("ADBE Transform Group").property("ADBE Rotate Z"),
        [0.0, 2.10, 4.53], [-10, -4, 5], 78, 78, "cam02.rotZ");

    // ========================================================================
    // PRECOMP 4: COMP_06_ARMCHAIR_CRT — SHOT 6 (9.23-12.00s)
    // Flash in Leather Armchair Cold Spotlight -> Blood-Crimson Flip at 10.30s!
    // (Built before CRT Room so Right CRT Monitor shows live Armchair Flash!)
    // ========================================================================
    var comp06 = proj.items.addComp("COMP_06_ARMCHAIR_CRT", W, H, 1.0, 5.5, FPS);
    comp06.parentFolder = fldComps;
    stats.comps++;

    // Base Flash Armchair image (local t=0.0 matches master 9.23s -> crimson snap at local t=1.07s = master 10.30s!)
    var armL = comp06.layers.add(footage.flash_armchair);
    armL.name = "Flash_Armchair_Cold";
    armL.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2]);
    setKeys(armL.property("ADBE Transform Group").property("ADBE Scale"),
        [0.0, 2.75], [[145, 145], [162, 162]], 65, 65);

    // Overhead Cold Volumetric Spotlight Cone (fades out at 1.07s crimson snap)
    var coneCold = comp06.layers.addShape();
    coneCold.name = "Volumetric_Cold_Cone";
    coneCold.blendingMode = BlendingMode.ADD;
    var ccg = coneCold.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
    var ccp = ccg.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group");
    var ccs = new Shape();
    ccs.vertices = [[-130, -560], [130, -560], [420, 480], [-420, 480]];
    ccs.closed = true;
    ccp.property("ADBE Vector Shape").setValue(ccs);
    var ccf = ccg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
    ccf.property("ADBE Vector Fill Color").setValue([0.78, 0.90, 0.96, 1]);
    addFx(coneCold, ["ADBE Gaussian Blur 2", "Gaussian Blur"], { "Blurriness": 95 });
    coneCold.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2]);
    setKeys(coneCold.property("ADBE Transform Group").property("ADBE Opacity"),
        [0.0, 1.02, 1.10], [22, 24, 0], 50, 50);

    // Pulsing crimson glow over the Optimum Core orb on the desk [960, 695]
    var orbGlow06 = comp06.layers.addShape();
    orbGlow06.name = "Desk_Optimum_Orb_Glow";
    orbGlow06.blendingMode = BlendingMode.ADD;
    var og6 = orbGlow06.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
    var oe6 = og6.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
    oe6.property("ADBE Vector Ellipse Size").setValue([240, 240]);
    var of6 = og6.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
    of6.property("ADBE Vector Fill Color").setValue([0.95, 0.05, 0.14, 1]);
    addFx(orbGlow06, ["ADBE Gaussian Blur 2", "Gaussian Blur"], { "Blurriness": 75 });
    orbGlow06.property("ADBE Transform Group").property("ADBE Position").setValue([960, 705]);
    orbGlow06.property("ADBE Transform Group").property("ADBE Opacity").expression =
        "28 + Math.sin(time * 5.5) * 10 + ((time > 1.07) ? 35 : 0);";

    // SIGNATURE BLOOD-CRIMSON SNAP ADJUSTMENT LAYER AT local 1.07s (= master 10.30s!)
    var crimAdj = comp06.layers.addSolid([1, 1, 1], "ADJ_Crimson_Lighting_Flip", W, H, 1.0);
    crimAdj.adjustmentLayer = true;
    var fxTint6 = addFx(crimAdj, ["ADBE Tint", "Tint"], {
        "Map Black To": [0.05, 0.0, 0.01, 1],
        "Map White To": [0.96, 0.09, 0.16, 1],
        "Amount to Tint": 0
    });
    if (fxTint6) {
        setKeys(fxTint6.property("Amount to Tint"), [0.0, 1.03, 1.11], [0, 0, 86], 85, 85);
    }
    var fxGlow6 = addFx(crimAdj, ["ADBE Glo2", "Glow"], { "Glow Threshold": 42, "Glow Radius": 55, "Glow Intensity": 0.0 });
    if (fxGlow6) {
        setKeys(fxGlow6.property("Glow Intensity"), [1.03, 1.11, 1.45], [0.0, 1.45, 0.85], 80, 80);
    }
    var fxExp6 = addFx(crimAdj, ["ADBE Exposure2", "Exposure"], { "Exposure": 0.0 });
    if (fxExp6) {
        setKeys(fxExp6.property("Exposure"), [1.02, 1.09, 1.28], [0.0, 1.25, 0.15], 80, 80);
    }

    // Native CRT Optics Curvature + Subtle Scanlines inside Shot 6
    var crtFx6 = comp06.layers.addSolid([1, 1, 1], "ADJ_CRT_Scanlines_Glass", W, H, 1.0);
    crtFx6.adjustmentLayer = true;
    addFx(crtFx6, ["ADBE Optics Compensation", "Optics Compensation"], { "Field Of View (FOV)": 28, "Reverse Lens Distortion": 1 });
    var scanL6 = comp06.layers.addSolid([0, 0, 0], "CRT_Scanlines_Overlay", W, H, 1.0);
    addFx(scanL6, ["ADBE Venetian Blinds", "Venetian Blinds"], { "Transition Completion": 50, "Direction": 90, "Width": 6, "Feather": 1 });
    scanL6.property("ADBE Transform Group").property("ADBE Opacity").setValue(22);

    // Subtle REC CCTV HUD corner badge inside Armchair CRT
    var hud6 = addTextLayer(comp06, "CAM-03  //  RLNC MONITOR  //  OPTIMUM SIGNAL", 20, [0.90, 0.92, 0.96], [330, 72], "Consolas-Bold", 80, ParagraphJustification.LEFT_JUSTIFY);
    hud6.property("ADBE Transform Group").property("ADBE Opacity").setValue(58);

    // ========================================================================
    // PRECOMP 3: COMP_04_05_CRT_ROOM — SHOTS 4 & 5 (6.43-9.23s)
    // Match-Pull Out of Center CRT -> 3-CRT Checkered Surveillance Room +
    // Smooth Native AE Optimum Logo on Back Wall -> Glide Into Right CRT!
    // ========================================================================
    var comp04 = proj.items.addComp("COMP_04_05_CRT_ROOM", W, H, 1.0, 3.6, FPS);
    comp04.parentFolder = fldComps;
    stats.comps++;

    // Dark atmospheric surveillance chamber back wall
    var roomWall = comp04.layers.addSolid([0.055, 0.06, 0.08], "Room_Back_Wall", 4200, 2400, 1.0);
    roomWall.threeDLayer = true;
    roomWall.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 460, 560]);
    addFx(roomWall, ["ADBE Ramp", "Gradient Ramp"], {
        "Start of Ramp": [2100, 350],
        "Start Color": [0.12, 0.13, 0.17, 1],
        "End of Ramp": [2100, 2200],
        "End Color": [0.02, 0.02, 0.03, 1],
        "Ramp Shape": 2 // Radial
    });

    // OFFICIAL 3D SMOOTH AE OPTIMUM LOGO HIGH & CLEAR ON BACK SURVEILLANCE WALL (ZERO CRT BEZEL CLIPPING!)
    var wallLogo = comp04.layers.add(compLogoWall);
    wallLogo.name = "AE_Smooth_Optimum_Logo_Wall";
    wallLogo.threeDLayer = true;
    wallLogo.startTime = 0.25;
    wallLogo.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 48, 535]);
    wallLogo.property("ADBE Transform Group").property("ADBE Scale").setValue([104, 104, 100]);
    wallLogo.property("ADBE Transform Group").property("ADBE Opacity").setValue(96);

    // Subtle architectural Optimum telemetry inscription cleanly tucked below wall logo & above monitors
    var wallTag = addTextLayer(comp04, "OPTIMUM SURVEILLANCE NODE  //  -110ms LATENCY LEAD  //  99.86% FIRST", 20, [0.76, 0.78, 0.84], [W / 2, 224], "Consolas-Bold", 150);
    wallTag.threeDLayer = true;
    wallTag.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 224, 532]);
    wallTag.property("ADBE Transform Group").property("ADBE Opacity").setValue(48);

    // 3D Checkered Floor Plane (native AE Checkerboard rotated X = +90 deg!)
    var floorL = comp04.layers.addSolid([0.08, 0.09, 0.11], "Checkered_Floor_3D", 4400, 3000, 1.0);
    floorL.threeDLayer = true;
    floorL.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 845, 220]);
    floorL.property("ADBE Transform Group").property("ADBE Rotate X").setValue(90);
    addFx(floorL, ["ADBE Checkerboard", "Checkerboard"], {
        "Size From": 2,
        "Width": 135,
        "Color": [0.78, 0.76, 0.72, 1],
        "Opacity": 26
    });
    // Radial vignette mask on floor so edges melt into noir shadow
    var flMask = floorL.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
    var fms = new Shape();
    fms.vertices = [[2200, 260], [4100, 1500], [2200, 2740], [300, 1500]];
    fms.inTangents = [[-1050, 0], [0, -680], [1050, 0], [0, 680]];
    fms.outTangents = [[1050, 0], [0, 680], [-1050, 0], [0, -680]];
    fms.closed = true;
    flMask.property("ADBE Mask Shape").setValue(fms);
    flMask.property("ADBE Mask Feather").setValue([420, 420]);

    // Helper: Build a Complete 3D Retro CRT Monitor Unit (Screen + Bezel + Floor Reflection)
    function addCRTMonitor(namePrefix, screenSource, startT, xPos, zPos, yRot, screenScale) {
        var pivot = comp04.layers.addNull();
        pivot.name = namePrefix + "_RIG";
        pivot.threeDLayer = true;
        pivot.property("ADBE Transform Group").property("ADBE Position").setValue([xPos, 575, zPos]);
        pivot.property("ADBE Transform Group").property("ADBE Rotate Y").setValue(yRot);

        // Solid opaque dark CRT tube backing behind screen (ZERO wall/floor bleed through scanlines!)
        var tubeBg = comp04.layers.addSolid([0.02, 0.025, 0.035], namePrefix + "_TubeBacking", 740, 560, 1.0);
        tubeBg.threeDLayer = true;
        tubeBg.parent = pivot;
        tubeBg.property("ADBE Transform Group").property("ADBE Position").setValue([0, -24, 9]);

        // Screen content layer (slightly behind bezel aperture)
        var scr = comp04.layers.add(screenSource);
        scr.name = namePrefix + "_Screen";
        scr.threeDLayer = true;
        scr.parent = pivot;
        scr.startTime = startT;
        scr.property("ADBE Transform Group").property("ADBE Position").setValue([0, -24, 6]);
        scr.property("ADBE Transform Group").property("ADBE Scale").setValue([screenScale[0], screenScale[1], 100]);
        addFx(scr, ["ADBE Venetian Blinds", "Venetian Blinds"], { "Transition Completion": 18, "Direction": 90, "Width": 6, "Feather": 1 });

        // Chunky Retro CRT Chassis Frame in front of screen
        var bez = comp04.layers.add(footage.crt_bezel);
        bez.name = namePrefix + "_Bezel";
        bez.threeDLayer = true;
        bez.parent = pivot;
        bez.property("ADBE Transform Group").property("ADBE Position").setValue([0, 0, -2]);
        bez.property("ADBE Transform Group").property("ADBE Scale").setValue([56, 56, 100]);
        addFx(bez, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 220, "Distance": 22, "Softness": 35 });

        // Soft vertically flipped reflection on the checkered floor below monitor
        var refl = comp04.layers.add(screenSource);
        refl.name = namePrefix + "_FloorRefl";
        refl.threeDLayer = true;
        refl.parent = pivot;
        refl.startTime = startT;
        refl.property("ADBE Transform Group").property("ADBE Position").setValue([0, 520, 12]);
        refl.property("ADBE Transform Group").property("ADBE Scale").setValue([screenScale[0] * 0.92, -screenScale[1] * 0.72, 100]);
        refl.property("ADBE Transform Group").property("ADBE Opacity").setValue(22);
        addFx(refl, ["ADBE Gaussian Blur 2", "Gaussian Blur"], { "Blurriness": 18 });
        addFx(refl, ["ADBE Linear Wipe", "Linear Wipe"], { "Transition Completion": 44, "Wipe Angle": 0, "Feather": 120 });

        return pivot;
    }

    // Left CRT: Sunday Dark Noir Surveillance Trading Room (sunday_crt_left.jpg)
    addCRTMonitor("CRT_Left_Sunday", footage.sunday_crt, 0.0, 170, 165, 26, [44, 42]);

    // Center CRT: Live Shot 2-3 Card Pit (time-aligned: local 0.0 = master 6.43s -> comp02 t = 4.53s!)
    addCRTMonitor("CRT_Center_CardPit", comp02, -4.53, W / 2, 0, 0, [33.5, 42]);

    // Right CRT: Cold Spotlight Armchair Flash (stays COLD BLUE until Shot 6 takes over at 9.23s & flips crimson at 10.30s!)
    addCRTMonitor("CRT_Right_Armchair", footage.flash_armchair, 0.0, 1750, 165, -26, [48, 59]);

    // 3D Camera: Starts pressed against Center CRT glass -> Match-Pull Back revealing 3 CRTs + AE Optimum Logo -> Smooth Arc directly into Right CRT!
    var cam04 = comp04.layers.addCamera("Cam_04_05_CRTRoom", [W / 2, H / 2]);
    cam04.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(1350);
    setKeys(cam04.property("ADBE Transform Group").property("ADBE Position"),
        [0.0, 1.48, 2.15, 2.80],
        [[960, 551, -430], [960, 495, -1980], [1480, 520, -1180], [1568, 551, -215]], 82, 82, "cam04.pos");
    setKeys(cam04.transform.pointOfInterest,
        [0.0, 1.48, 2.15, 2.80],
        [[960, 551, 6], [960, 470, 160], [1640, 545, 165], [1750, 551, 165]], 82, 82, "cam04.poi");

    // ========================================================================
    // PRECOMP 5: COMP_08_MONUMENT — SHOT 7 TARGET & SHOT 8 FINALE (12.00-18.63s)
    // Blood-Mirror Floor + Optimum Hero on Paper Mound + Dripping OPTIMUM +
    // Smooth Native AE Optimum Logo + 2 Red-String Polaroids + Yellow Tape +
    // Finale 3D Push straight into SUSPECT #1 Polaroid (17.0-18.1s)!
    // ========================================================================
    var comp08 = proj.items.addComp("COMP_08_MONUMENT", W, H, 1.0, 7.0, FPS);
    comp08.parentFolder = fldComps;
    stats.comps++;
    // Local timeline inside comp08: local t=0.0 aligns to master t=12.00s!
    // So full-screen Shot 8 blast-open is local t=4.13s (= master 16.13s)
    // Finale camera push into SUSPECT #1 Polaroid: local 5.00s -> 6.15s (= master 17.00s -> 18.15s)!

    // Deep obsidian-blood sanctuary back wall
    var monWall = comp08.layers.addSolid([0.04, 0.015, 0.02], "Monument_Wall_BG", 3200, 2000, 1.0);
    monWall.threeDLayer = true;
    monWall.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2, 360]);
    addFx(monWall, ["ADBE Ramp", "Gradient Ramp"], {
        "Start of Ramp": [1600, 920],
        "Start Color": [0.36, 0.02, 0.05, 1],
        "End of Ramp": [1600, 180],
        "End Color": [0.025, 0.01, 0.015, 1],
        "Ramp Shape": 2 // Radial blood mist behind hero!
    });

    // Blood-Red Mirror Floor Plane (lower third Y = 740..1080)
    var bloodFloor = comp08.layers.addSolid([0.55, 0.02, 0.06], "Blood_Mirror_Floor", 3200, 760, 1.0);
    bloodFloor.threeDLayer = true;
    bloodFloor.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 1110, 80]);
    addFx(bloodFloor, ["ADBE Ramp", "Gradient Ramp"], {
        "Start of Ramp": [1600, 20],
        "Start Color": [0.78, 0.02, 0.08, 1],
        "End of Ramp": [1600, 620],
        "End Color": [0.10, 0.0, 0.02, 1],
        "Ramp Shape": 1
    });

    // Dripping Blood-Crimson 'OPTIMUM' Wall Calligraphy (positioned cleanly behind hero shoulders)
    var dripL = comp08.layers.add(footage.title_drip);
    dripL.name = "Dripping_OPTIMUM_Title";
    dripL.threeDLayer = true;
    dripL.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 315, 290]);
    dripL.property("ADBE Transform Group").property("ADBE Scale").setValue([64, 64, 100]);
    addFx(dripL, ["ADBE Glo2", "Glow"], { "Glow Threshold": 35, "Glow Radius": 32, "Glow Intensity": 0.75 });

    // OFFICIAL 3D SMOOTH AE OPTIMUM LOGO IGNITING HIGH & CLEAR AT TOP CREST (ZERO overlap with Hero head or OPTIMUM title!)
    var finLogo = comp08.layers.add(compLogoWall);
    finLogo.name = "AE_Smooth_Optimum_Logo_Finale";
    finLogo.threeDLayer = true;
    finLogo.startTime = 3.92;
    finLogo.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 106, 240]);
    finLogo.property("ADBE Transform Group").property("ADBE Scale").setValue([46, 46, 100]);

    // TRUE BLOOD-MIRROR REFLECTION: Flipped vertical duplicates of Paper Mound + Optimum Hero!
    var reflMound = comp08.layers.add(footage.paper_mound);
    reflMound.name = "MirrorRefl_PaperMound";
    reflMound.threeDLayer = true;
    reflMound.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 875, 40]);
    reflMound.property("ADBE Transform Group").property("ADBE Scale").setValue([52, -44, 100]);
    reflMound.property("ADBE Transform Group").property("ADBE Opacity").setValue(52);
    addFx(reflMound, ["ADBE Tint", "Tint"], { "Map Black To": [0.15, 0.0, 0.02, 1], "Map White To": [0.90, 0.10, 0.16, 1], "Amount to Tint": 64 });
    addFx(reflMound, ["ADBE Gaussian Blur 2", "Gaussian Blur"], { "Blurriness": 8 });
    addFx(reflMound, ["ADBE Linear Wipe", "Linear Wipe"], { "Transition Completion": 36, "Wipe Angle": 0, "Feather": 120 });

    var reflHero = comp08.layers.add(footage.opt_hero);
    reflHero.name = "MirrorRefl_OptimumHero";
    reflHero.threeDLayer = true;
    reflHero.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 1030, 25]);
    reflHero.property("ADBE Transform Group").property("ADBE Scale").setValue([45, -42, 100]);
    reflHero.property("ADBE Transform Group").property("ADBE Opacity").setValue(58);
    addFx(reflHero, ["ADBE Tint", "Tint"], { "Map Black To": [0.12, 0.0, 0.02, 1], "Map White To": [0.94, 0.12, 0.18, 1], "Amount to Tint": 66 });
    addFx(reflHero, ["ADBE Gaussian Blur 2", "Gaussian Blur"], { "Blurriness": 7 });
    addFx(reflHero, ["ADBE Linear Wipe", "Linear Wipe"], { "Transition Completion": 30, "Wipe Angle": 0, "Feather": 125 });

    // Scattered Monochrome Optimum Data Paper Mound
    var moundL = comp08.layers.add(footage.paper_mound);
    moundL.name = "Optimum_Data_Paper_Mound";
    moundL.threeDLayer = true;
    moundL.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 742, 10]);
    moundL.property("ADBE Transform Group").property("ADBE Scale").setValue([52, 52, 100]);
    addFx(moundL, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 210, "Distance": 18, "Softness": 28 });

    // HERO MONUMENT: OPTIMUM MASCOT standing tall atop the paper mound!
    var heroL = comp08.layers.add(footage.opt_hero);
    heroL.name = "Optimum_Hero_Monument";
    heroL.threeDLayer = true;
    heroL.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 528, -15]);
    heroL.property("ADBE Transform Group").property("ADBE Scale").setValue([45, 45, 100]);
    addFx(heroL, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 225, "Distance": 20, "Softness": 34 });

    // 2 Red-String Hanging Polaroids (Left: OPTIMUM -110ms | Right: SUSPECT #1 99.86% FIRST)
    addLine3D(comp08, "String_Left_Pol", [395, -40], [395, 295], [0.88, 0.04, 0.12, 1], 4, 115);
    addLine3D(comp08, "String_Right_Pol", [1525, -40], [1525, 295], [0.88, 0.04, 0.12, 1], 4, 115);

    var polLeft = comp08.layers.add(footage.pol_opt_110);
    polLeft.name = "Polaroid_Left_110ms";
    polLeft.threeDLayer = true;
    polLeft.property("ADBE Transform Group").property("ADBE Position").setValue([395, 455, 110]);
    polLeft.property("ADBE Transform Group").property("ADBE Scale").setValue([44, 44, 100]);
    polLeft.property("ADBE Transform Group").property("ADBE Rotate Z").expression = "-6 + Math.sin(time * 1.9) * 1.8;";
    addFx(polLeft, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 200, "Distance": 20, "Softness": 28 });

    var polRight = comp08.layers.add(footage.pol_opt_sus);
    polRight.name = "Polaroid_Right_SUSPECT1";
    polRight.threeDLayer = true;
    polRight.property("ADBE Transform Group").property("ADBE Position").setValue([1525, 455, 110]);
    polRight.property("ADBE Transform Group").property("ADBE Scale").setValue([44, 44, 100]);
    polRight.property("ADBE Transform Group").property("ADBE Rotate Z").expression = "5 + Math.cos(time * 1.7) * 1.6;";
    addFx(polRight, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 200, "Distance": 20, "Softness": 28 });

    // Foreground 3D Yellow Caution Tape Parallax Strips (lowered cleanly so Blood-Mirror Reflection stays visible!)
    var monTape1 = comp08.layers.add(footage.tape);
    monTape1.name = "Crime_Tape_Monument_Lower";
    monTape1.threeDLayer = true;
    monTape1.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, 1015, -240]);
    monTape1.property("ADBE Transform Group").property("ADBE Scale").setValue([58, 58, 100]);
    monTape1.property("ADBE Transform Group").property("ADBE Rotate Z").setValue(-4);
    addFx(monTape1, ["ADBE Gaussian Blur 2", "Gaussian Blur"], { "Blurriness": 3.5 });
    addFx(monTape1, ["ADBE Drop Shadow", "Drop Shadow"], { "Opacity": 210, "Distance": 18, "Softness": 24 });

    var monTape2 = comp08.layers.add(footage.tape);
    monTape2.name = "Crime_Tape_Monument_UpperEdge";
    monTape2.threeDLayer = true;
    monTape2.property("ADBE Transform Group").property("ADBE Position").setValue([320, 120, -340]);
    monTape2.property("ADBE Transform Group").property("ADBE Scale").setValue([52, 52, 100]);
    monTape2.property("ADBE Transform Group").property("ADBE Rotate Z").setValue(-26);
    addFx(monTape2, ["ADBE Gaussian Blur 2", "Gaussian Blur"], { "Blurriness": 6 });

    // 3D Camera in Monument: Steady during Shot 7 CC Lens spotlight tease (local 0-4.13s),
    // gentle wide hero drift (4.13-5.00s), then HIGH-VELOCITY 3D PUSH straight into SUSPECT #1 Polaroid (5.00-6.18s = master 17.00-18.18s)!
    var cam08 = comp08.layers.addCamera("Cam_08_Monument", [W / 2, H / 2]);
    cam08.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(1350);
    setKeys(cam08.property("ADBE Transform Group").property("ADBE Position"),
        [0.0, 4.13, 5.00, 6.18, 6.63],
        [[960, 540, -1350], [960, 540, -1350], [960, 528, -1240], [1525, 455, -295], [1525, 455, -210]], 84, 84, "cam08.pos");
    setKeys(cam08.transform.pointOfInterest,
        [0.0, 4.13, 5.00, 6.18, 6.63],
        [[960, 540, 0], [960, 540, 0], [960, 525, 0], [1525, 455, 110], [1525, 455, 110]], 84, 84, "cam08.poi");
    setKeys(cam08.property("ADBE Transform Group").property("ADBE Rotate Z"),
        [4.13, 5.00, 6.18], [0, -1.5, 4.5], 82, 82, "cam08.rotZ");

    // ========================================================================
    // MASTER COMPOSITION: MAIN_OPTIMUM_NOIR_1080p (1920x1080 @ 30fps, 18.633s)
    // Seamless 8-Shot Choreography + CRT Shutdown + 5-Target CC Lens Spotlight
    // ========================================================================
    var mainComp = proj.items.addComp("MAIN_OPTIMUM_NOIR_1080p", W, H, 1.0, DUR, FPS);
    stats.comps++;

    // Exact Original Audio Track (48kHz stereo, zero modification)
    if (footage.audio) {
        var audL = mainComp.layers.add(footage.audio);
        audL.name = "AUDIO_Original_Ref_48k";
    }

    // Pure Pitch-Black Base Layer (for Shot 6 shutdown + Shot 7 void + Shot 8 fade-out)
    var blackBg = mainComp.layers.addSolid([0, 0, 0], "Pitch_Black_Void", W, H, 1.0);

    // ---- SHOT 8 FULL-SCREEN MONUMENT LAYER (16.20s -> 18.633s, seamless handoff after circular blast-open!) ----
    var s8Layer = mainComp.layers.add(comp08);
    s8Layer.name = "SHOT_08_Monument_FullReveal";
    s8Layer.startTime = 12.00;
    s8Layer.inPoint = 16.20;
    s8Layer.outPoint = DUR;

    // ---- SHOT 7: PITCH-BLACK 5-TARGET ROVING CIRCULAR CC LENS SPOTLIGHT (12.00s -> 16.24s) ----
    var s7Monument = mainComp.layers.add(comp08);
    s7Monument.name = "SHOT_07_CCLens_Spotlight_Feed";
    s7Monument.startTime = 12.00;
    s7Monument.inPoint = 12.05;
    s7Monument.outPoint = 16.25;

    // Circular Spotlight Alpha Track Matte jumping cleanly across 5 targets of COMP_08_MONUMENT!
    var spotMatte = mainComp.layers.addShape();
    spotMatte.name = "SPOTLIGHT_MATTE";
    spotMatte.inPoint = 12.05;
    spotMatte.outPoint = 16.25;
    var smg = spotMatte.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
    var sme = smg.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
    sme.property("ADBE Vector Ellipse Size").setValue([335, 335]);
    var smf = smg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
    smf.property("ADBE Vector Fill Color").setValue([1, 1, 1, 1]);
    addFx(spotMatte, ["ADBE Gaussian Blur 2", "Gaussian Blur"], { "Blurriness": 14 });

    // 5 exact spotlight jumps matching @Nkers beats:
    // 1) 12.20-13.18s: Hero boots & blood-mirror floor [960, 775]
    // 2) 13.32-13.86s: Left Polaroid (OPTIMUM -110ms) [395, 455]
    // 3) 14.00-14.42s: Right Polaroid (SUSPECT #1 99.86%) [1525, 455]
    // 4) 14.56-15.05s: Scattered Optimum data sheets on blood pool [960, 725]
    // 5) 15.18-16.05s: Optimum Hero Visor + Dripping OPTIMUM + AE Logo [960, 355]
    setKeys(spotMatte.property("ADBE Transform Group").property("ADBE Position"),
        [12.15, 13.18, 13.32, 13.86, 14.00, 14.42, 14.56, 15.05, 15.18, 16.04, 16.22],
        [
            [960, 775], [960, 775],
            [395, 455], [395, 455],
            [1525, 455], [1525, 455],
            [960, 725], [960, 725],
            [960, 355], [960, 355],
            [960, 540]
        ], 86, 86);
    setKeys(spotMatte.property("ADBE Transform Group").property("ADBE Scale"),
        [12.06, 12.24, 16.04, 16.23],
        [[0, 0], [100, 100], [108, 108], [920, 920]], 85, 85);

    // Attach Alpha Matte + native CC Lens expression-linked directly to SPOTLIGHT_MATTE.position!
    setAlphaMatte(s7Monument, spotMatte);
    var ccLensFx = addFx(s7Monument, ["CC Lens"]);
    if (ccLensFx) {
        try {
            ccLensFx.property("Size").setValue(185);
            setKeys(ccLensFx.property("Convergence"), [12.10, 16.02, 16.22], [-34, -34, 0], 80, 80);
            ccLensFx.property("Center").expression = "thisComp.layer('SPOTLIGHT_MATTE').transform.position;";
        } catch (e) { warn("CC Lens prop: " + e.message); }
    }
    // Crisp white-crimson subtle rim ring around the roving spotlight lens!
    var spotRim = mainComp.layers.addShape();
    spotRim.name = "Spotlight_Lens_Rim";
    spotRim.inPoint = 12.12;
    spotRim.outPoint = 16.16;
    var srg = spotRim.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
    var sre = srg.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
    sre.property("ADBE Vector Ellipse Size").setValue([336, 336]);
    var srs = srg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
    srs.property("ADBE Vector Stroke Color").setValue([0.92, 0.14, 0.20, 1]);
    srs.property("ADBE Vector Stroke Width").setValue(4);
    spotRim.property("ADBE Transform Group").property("ADBE Position").expression = "thisComp.layer('SPOTLIGHT_MATTE').transform.position;";
    spotRim.property("ADBE Transform Group").property("ADBE Scale").expression = "thisComp.layer('SPOTLIGHT_MATTE').transform.scale;";
    setKeys(spotRim.property("ADBE Transform Group").property("ADBE Opacity"), [12.12, 12.25, 16.02, 16.14], [0, 55, 55, 0], 70, 70);
    addFx(spotRim, ["ADBE Glo2", "Glow"], { "Glow Threshold": 20, "Glow Radius": 24, "Glow Intensity": 1.1 });

    // ---- SHOT 6: ARMCHAIR FLASH + CRIMSON SNAP + CRT TV POWER-OFF COLLAPSE (9.23s -> 12.04s) ----
    var s6Layer = mainComp.layers.add(comp06);
    s6Layer.name = "SHOT_06_Armchair_CRTShutdown";
    s6Layer.startTime = 9.23;
    s6Layer.inPoint = 9.20;
    s6Layer.outPoint = 12.04;
    // CRT TV Shutdown collapse: Scale Y 100 -> 1.8% (11.30-11.60s), then Scale X 100 -> 1.2% (11.60-11.90s)!
    setKeys(s6Layer.property("ADBE Transform Group").property("ADBE Scale"),
        [11.28, 11.58, 11.88, 12.02],
        [[100, 100], [104, 1.8], [1.4, 1.6], [0, 0]], 86, 86);
    var s6Exp = addFx(s6Layer, ["ADBE Exposure2", "Exposure"], { "Exposure": 0.0 });
    if (s6Exp) {
        setKeys(s6Exp.property("Exposure"), [11.28, 11.56, 11.88], [0.0, 3.6, 5.5], 80, 80);
    }

    // Phosphor White Shutdown Dot lingering briefly at 11.85s -> 12.06s before pitch black
    var phosDot = mainComp.layers.addShape();
    phosDot.name = "CRT_Phosphor_White_Dot";
    phosDot.inPoint = 11.55;
    phosDot.outPoint = 12.10;
    var pdg = phosDot.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
    var pde = pdg.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
    pde.property("ADBE Vector Ellipse Size").setValue([34, 34]);
    var pdf = pdg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
    pdf.property("ADBE Vector Fill Color").setValue([1, 1, 1, 1]);
    phosDot.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2]);
    setKeys(phosDot.property("ADBE Transform Group").property("ADBE Scale"),
        [11.55, 11.78, 11.96, 12.08], [[280, 14], [100, 100], [45, 45], [0, 0]], 84, 84);
    addFx(phosDot, ["ADBE Glo2", "Glow"], { "Glow Threshold": 10, "Glow Radius": 48, "Glow Intensity": 2.4 });

    // ---- SHOTS 4-5: 3-CRT CHECKERED SURVEILLANCE ROOM (6.43s -> 9.26s) ----
    var s45Layer = mainComp.layers.add(comp04);
    s45Layer.name = "SHOT_04_05_3CRT_Room";
    s45Layer.startTime = 6.43;
    s45Layer.inPoint = 6.40;
    s45Layer.outPoint = 9.28;
    // Ultra-clean 3-frame optical cross-blend into Shot 6 Right CRT
    setKeys(s45Layer.property("ADBE Transform Group").property("ADBE Opacity"), [9.14, 9.26], [100, 0], 70, 70);

    // ---- SHOTS 2-3: PLAYING-CARD PIT + CRIMSON EYE + FLASH & SOROS CRANE (1.90s -> 6.46s) ----
    var s23Layer = mainComp.layers.add(comp02);
    s23Layer.name = "SHOT_02_03_CardPit";
    s23Layer.startTime = 1.90; // Live cards already visible inside opening portal hole at 1.95-2.40s (ZERO black gap!)
    s23Layer.inPoint = 1.90;
    s23Layer.outPoint = 6.48;
    setKeys(s23Layer.property("ADBE Transform Group").property("ADBE Opacity"), [6.36, 6.46], [100, 0], 70, 70);

    // ---- SHOT 1: 3D EVIDENCE BOARD TUNNEL WITH OPENING PORTAL HOLE (0.00s -> 2.45s) ----
    var s1Layer = mainComp.layers.add(comp01);
    s1Layer.name = "SHOT_01_EvidenceBoard";
    s1Layer.startTime = 0.0;
    s1Layer.inPoint = 0.0;
    s1Layer.outPoint = 2.46;

    // Inverted Circular Portal Hole Matte punching through Shot 1 into Shot 2 below!
    var portMatte = mainComp.layers.addShape();
    portMatte.name = "PORTAL_HOLE_MATTE";
    portMatte.inPoint = 0.0;
    portMatte.outPoint = 2.46;
    var pmg = portMatte.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
    var pme = pmg.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
    pme.property("ADBE Vector Ellipse Size").setValue([260, 260]);
    var pmf = pmg.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
    pmf.property("ADBE Vector Fill Color").setValue([1, 1, 1, 1]);
    portMatte.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2]);
    addFx(portMatte, ["ADBE Gaussian Blur 2", "Gaussian Blur"], { "Blurriness": 12 });
    setKeys(portMatte.property("ADBE Transform Group").property("ADBE Scale"),
        [0.0, 1.85, 2.15, 2.42], [[0, 0], [0, 0], [185, 185], [1050, 1050]], 86, 86);
    setInvAlphaMatte(s1Layer, portMatte);

    // ---- MASTER CINEMATIC FINISHING: Subtle Film Vignette + Clean Fade-Out at 18.45s -> 18.633s ----
    var fadeOut = mainComp.layers.addSolid([0, 0, 0], "MASTER_FadeOut_Black", W, H, 1.0);
    setKeys(fadeOut.property("ADBE Transform Group").property("ADBE Opacity"),
        [0.0, 0.14, 18.36, 18.60], [100, 0, 0, 100], 72, 72);

    // Open master comp in viewer so AE is focused on it
    mainComp.openInViewer();

    return {
        ok: true,
        mainComp: mainComp.name,
        duration: mainComp.duration,
        fps: mainComp.frameRate,
        imported: stats.imported,
        compsCreated: stats.comps,
        warnings: warnings
    };
})();
