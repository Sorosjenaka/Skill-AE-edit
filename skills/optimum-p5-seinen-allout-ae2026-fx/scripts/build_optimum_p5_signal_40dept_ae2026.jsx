// ============================================================================
// OPTIMUM SIGNAL x PERSONA 5 ROYAL ALL-OUT ATTACK — V2 100% CLONE (LIVE AE 2026)
// 1080x1080 @ 30fps | 16-bit | 17.3333s (520 frames) | 28 EXACT SHOTS
// Powered by: AE Studio 40-Dept SDK v4.0 + 12 Brand-New 2K Dark Seinen Noir
//             Persona 5 Royal Splash Cards + 7 Brand-New 2K Full-Body Stage
//             Cutouts + Official Clean Optimum 3D Mark & Wordmark + Three.js
//             Glass Shatter Pass + Brand-New Dec 16, 2026 @get_optimum Data!
// ZERO Chibi | ZERO Real Photos | ZERO Weird 3D Balloon | ZERO Black Frames!
// ============================================================================

(function () {
    var ROOT      = "c:/Users/Refalia/Downloads/Video Motion/";
    var SDK_PATH  = ROOT + "ae_studio_40dept/00-core-sdk-and-linter/ae_studio_sdk.jsx";
    var PROJ_DIR  = ROOT + "optimum_threejs_studio/p5_signal_allout/";
    var CARD_DIR  = PROJ_DIR + "assets/p5_cards_2k_final/";
    var STAGE_DIR = PROJ_DIR + "assets/p5_stage_cutouts/";
    var ASSETS    = PROJ_DIR + "assets/";
    var BRAND_DIR = ROOT + "optimum_ae_studio/assets_clean/";
    var SAVE_AEP  = ROOT + "optimum_ae_studio/projects/Optimum_P5_Signal_AllOut_40Dept_AE2026.aep";

    // 1. Load AE Studio 40-Department Core SDK + Routed Departments
    $.evalFile(new File(SDK_PATH));
    AEStudio.loadDepartments(["02", "08", "12", "18", "26", "34", "00-qa"]);

    // 2. Fresh 16-Bit Project LIVE inside User's Open After Effects 2026 Window!
    if (app.project) {
        app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
    }
    app.newProject();
    var proj = app.project;
    proj.bitsPerChannel = 16;

    var fCards = proj.items.addFolder("01_P5_CARDS_2K_FINAL");
    var fStage = proj.items.addFolder("02_P5_STAGE_CUTOUTS_2K");
    var fBrand = proj.items.addFolder("03_OFFICIAL_BRAND_AND_VFX");
    var fAud   = proj.items.addFolder("04_AUDIO_48K");

    function imp(path, folder) {
        var f = new File(path);
        if (!f.exists) throw new Error("[P5-Optimum-V2] Missing footage: " + path);
        var it = proj.importFile(new ImportOptions(f));
        if (folder) it.parentFolder = folder;
        return it;
    }

    // 12 Brand-New 2048x2048 (2K) Dark Seinen Noir Persona 5 Finishing Splash Cards
    var CARDS = [
        imp(CARD_DIR + "card_01_optimum_joker.jpg",     fCards),
        imp(CARD_DIR + "card_02_flash_ryuji.jpg",       fCards),
        imp(CARD_DIR + "card_03_sunday_ann.jpg",        fCards),
        imp(CARD_DIR + "card_04_jultoshi_morgana.jpg",  fCards),
        imp(CARD_DIR + "card_05_soros_yusuke.jpg",      fCards),
        imp(CARD_DIR + "card_06_optimum2_makoto.jpg",   fCards),
        imp(CARD_DIR + "card_07_flash2_futaba.jpg",     fCards),
        imp(CARD_DIR + "card_08_muriel_haru.jpg",       fCards),
        imp(CARD_DIR + "card_09_kent_akechi.jpg",       fCards),
        imp(CARD_DIR + "card_10_sunday2_kasumi.jpg",    fCards),
        imp(CARD_DIR + "card_11_soros2_blackmask.jpg",  fCards),
        imp(CARD_DIR + "card_12_velvet_duo_cobalt.jpg", fCards)
    ];

    // 7 Brand-New 2K Zero-Halo Tall 7-Head Full-Body Stage Cutouts
    var ST = {
        opt: imp(STAGE_DIR + "stage_01_optimum.png",  fStage),
        fla: imp(STAGE_DIR + "stage_02_flash.png",    fStage),
        sun: imp(STAGE_DIR + "stage_03_sunday.png",   fStage),
        jul: imp(STAGE_DIR + "stage_04_jultoshi.png", fStage),
        sor: imp(STAGE_DIR + "stage_05_soros.png",    fStage),
        mur: imp(STAGE_DIR + "stage_06_muriel.png",   fStage),
        knt: imp(STAGE_DIR + "stage_07_kent.png",     fStage)
    };

    // Official Crisp Optimum Assets + Three.js Glass Shatter Pass (ZERO weird 3D balloon!)
    var optLogo3D   = imp(BRAND_DIR + "official_optimum_logo_3d.png", fBrand);
    var optWordmark = imp(BRAND_DIR + "official_optimum_wordmark_white.png", fBrand);
    var vfxShatter  = imp(ASSETS + "vfx_01_glass_shatter.mp4", fBrand);
    var audItem     = imp(ASSETS + "ref_audio_48k.wav", fAud);

    // 3. Create 1080x1080 @ 30fps 16-bit Master Comp (Exact 1:1 Persona 5 Format!)
    var W = 1080, H = 1080, FPS = 30, DUR = 17.3333;
    var comp = proj.items.addComp("OPTIMUM_P5_SIGNAL_ALLOUT_40DEPT", W, H, 1.0, DUR, FPS);
    comp.bgColor = [8 / 255, 9 / 255, 14 / 255];
    comp.motionBlur = true;
    comp.shutterAngle = 150;
    comp.samplesPerFrame = 8;

    // Audio Track (Exact Original Persona 5 "Last Surprise" 48kHz!)
    var audL = comp.layers.add(audItem);
    audL.name = "AUDIO_LAST_SURPRISE_48K";

    // 4. Dept 02: 3-Tier 3D Studio Camera Rig with BUILT-IN Damped-Sine Beat Impact Shake!
    // (Applied directly to 3D Camera Rig — ZERO black-screen adjustment layers!)
    var BEAT_IMPACTS = [0.80, 2.367, 3.367, 4.300, 5.267, 6.200, 7.233, 8.100, 9.167, 10.167, 11.133, 12.133, 14.000, 15.100];
    var beatArrStr = "[" + BEAT_IMPACTS.join(",") + "]";

    var camDrift = comp.layers.addNull(DUR);
    camDrift.name = "Null_Continuous_Drift";
    camDrift.threeDLayer = true;
    camDrift.transform.position.setValue([W * 0.5, H * 0.5, 0]);
    camDrift.transform.position.expression =
        "var hits = " + beatArrStr + ";\r" +
        "var sx = 0, sy = 0;\r" +
        "for (var i = 0; i < hits.length; i++) {\r" +
        "  var dt = time - hits[i];\r" +
        "  if (dt >= 0 && dt < 0.28) {\r" +
        "    var env = Math.exp(-11.0 * dt);\r" +
        "    sx += Math.sin(dt * 85.0) * 18.0 * env;\r" +
        "    sy += Math.cos(dt * 72.0) * 22.0 * env;\r" +
        "  }\r" +
        "}\r" +
        "var fx = Math.sin(time * 2.0) * 4;\r" +
        "var fy = Math.cos(time * 1.6) * 3;\r" +
        "[value[0] + fx + sx, value[1] + fy + sy, value[2]];";
    camDrift.transform.zRotation.expression =
        "var hits = " + beatArrStr + ";\r" +
        "var sr = 0;\r" +
        "for (var i = 0; i < hits.length; i++) {\r" +
        "  var dt = time - hits[i];\r" +
        "  if (dt >= 0 && dt < 0.26) {\r" +
        "    sr += Math.sin(dt * 68.0) * 1.4 * Math.exp(-12.0 * dt);\r" +
        "  }\r" +
        "}\r" +
        "Math.sin(time * 1.3) * 0.25 + sr;";

    var camZoom = comp.layers.addNull(DUR);
    camZoom.name = "CAM_02_Z_PUSH";
    camZoom.threeDLayer = true;
    camZoom.parent = camDrift;
    camZoom.transform.position.setValue([0, 0, 0]);

    var cam = comp.layers.addCamera("STUDIO_3D_CAMERA", [W * 0.5, H * 0.5]);
    cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT;
    var camDist = 1500.0;
    cam.parent = camZoom;
    cam.transform.position.setValue([0, 0, -camDist]);
    var camOpts = cam.property("ADBE Camera Options Group");
    camOpts.property("ADBE Camera Zoom").setValue(camDist);
    camOpts.property("ADBE Camera Depth of Field").setValue(0);

    // ------------------------------------------------------------------------
    // HELPERS (Pure 3D-Safe Layer Stack + AEStudio SDK Easing & Bounce)
    // ------------------------------------------------------------------------
    function fitScale(item, targetW, targetH) {
        return Math.min((targetW / item.width) * 100.0, (targetH / item.height) * 100.0);
    }

    function coverScale(item, mult) {
        var m = mult || 1.08;
        return Math.max((W / item.width) * 100.0 * m, (H / item.height) * 100.0 * m);
    }

    function addDropShadow(layer, dist, soft, op255, col) {
        var ds = AEStudio.addEffect(layer, "ADBE Drop Shadow", "P5_DropShadow");
        AEStudio.safeSet(ds, "ADBE Drop Shadow-0001", col || [0.02, 0.02, 0.04], "col");
        AEStudio.safeSet(ds, "ADBE Drop Shadow-0002", op255 || 225, "op");
        AEStudio.safeSet(ds, "ADBE Drop Shadow-0003", 135, "dir");
        AEStudio.safeSet(ds, "ADBE Drop Shadow-0004", dist || 18, "dist");
        AEStudio.safeSet(ds, "ADBE Drop Shadow-0005", soft || 24, "soft");
        return ds;
    }

    function addTint(layer, blkRgb, whtRgb, amt) {
        var tn = AEStudio.addEffect(layer, "ADBE Tint", "P5_Tint");
        AEStudio.safeSet(tn, "ADBE Tint-0001", blkRgb, "blk");
        AEStudio.safeSet(tn, "ADBE Tint-0002", whtRgb, "wht");
        AEStudio.safeSet(tn, "ADBE Tint-0003", amt !== undefined ? amt : 100, "amt");
        return tn;
    }

    function addPoly3D(name, rgb, pts, tIn, tOut, zPos, op) {
        var sh = comp.layers.addShape();
        sh.name = name;
        sh.inPoint = tIn;
        sh.outPoint = tOut;
        sh.threeDLayer = true;
        sh.motionBlur = true;
        var grp = sh.property("Contents").addProperty("ADBE Vector Group");
        var pth = grp.property("Contents").addProperty("ADBE Vector Shape - Group");
        var sp = new Shape();
        sp.vertices = pts;
        sp.closed = true;
        pth.property("ADBE Vector Shape").setValue(sp);
        grp.property("Contents").addProperty("ADBE Vector Graphic - Fill").property("Color").setValue(rgb);
        sh.transform.position.setValue([W * 0.5, H * 0.5, zPos || 0]);
        if (op !== undefined) sh.transform.opacity.setValue(op);
        return sh;
    }

    function addImpactFlash(name, tAt, durSec, rgb) {
        var fl = comp.layers.addSolid(rgb || [0.98, 0.98, 1.0], name, W, H, 1.0, DUR);
        fl.inPoint = tAt;
        fl.outPoint = Math.min(DUR, tAt + (durSec || 0.07));
        fl.blendingMode = BlendingMode.SCREEN;
        var op = fl.transform.opacity;
        op.setValueAtTime(tAt, 72);
        op.setValueAtTime(fl.outPoint, 0);
        AEStudio.applyStudioEase(op, "studio");
        return fl;
    }

    // Persona 5 Kinetic Typography Callout (Cleanly Positioned in Upper-Left 40% Negative Space!)
    function addP5Callout(name, title, sub, tIn, tOut, titleCol, subBgCol, subTxtCol, rotDeg, titleFont, titleSize) {
        // 1. Skewed Persona 5 Sub-Banner Ribbon
        var subBg = comp.layers.addShape();
        subBg.name = name + "_SUB_RIBBON";
        subBg.inPoint = tIn;
        subBg.outPoint = tOut;
        subBg.threeDLayer = true;
        subBg.motionBlur = true;
        var g = subBg.property("Contents").addProperty("ADBE Vector Group");
        var p = g.property("Contents").addProperty("ADBE Vector Shape - Group");
        var sp = new Shape();
        var rw = Math.min(520, Math.max(320, sub.length * 14.5 + 56));
        sp.vertices = [[0, -24], [rw, -24], [rw - 16, 24], [-16, 24]];
        sp.closed = true;
        p.property("ADBE Vector Shape").setValue(sp);
        g.property("Contents").addProperty("ADBE Vector Graphic - Fill").property("Color").setValue(subBgCol);
        var stk = g.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
        stk.property("Color").setValue(subTxtCol);
        stk.property("Stroke Width").setValue(3.0);
        subBg.transform.position.setValueAtTime(tIn, [-340, 272, -100]);
        subBg.transform.position.setValueAtTime(tIn + 0.12, [92, 272, -100]);
        AEStudio.applyStudioEase(subBg.transform.position, "whip");
        AEStudio.applyInertialBounce(subBg.transform.position, 0.05, 2.8, 6.5);
        subBg.transform.zRotation.setValue(rotDeg || -6);
        addDropShadow(subBg, 12, 16, 225);

        // 2. Crisp Kinetic Subtext (Locked to Exact Same Pivot as Skewed Ribbon!)
        var st = comp.layers.addText(sub);
        st.name = name + "_SUB_TXT";
        st.inPoint = tIn;
        st.outPoint = tOut;
        st.threeDLayer = true;
        st.motionBlur = true;
        var std = st.property("Source Text").value;
        std.font = "Poppins-Black";
        std.fontSize = 20;
        std.fillColor = subTxtCol;
        std.justification = ParagraphJustification.LEFT_JUSTIFY;
        std.tracking = 10;
        st.property("Source Text").setValue(std);
        st.transform.anchorPoint.setValue([-18, -8, 0]);
        st.transform.position.setValueAtTime(tIn, [-340, 272, -112]);
        st.transform.position.setValueAtTime(tIn + 0.12, [92, 272, -112]);
        AEStudio.applyStudioEase(st.transform.position, "whip");
        AEStudio.applyInertialBounce(st.transform.position, 0.05, 2.8, 6.5);
        st.transform.zRotation.setValue(rotDeg || -6);

        // 3. Giant Persona 5 Headline (Perspective-Compensated Safe Margin — Zero Left Clip!)
        var tt = comp.layers.addText(title);
        tt.name = name + "_HERO_TXT";
        tt.inPoint = tIn;
        tt.outPoint = tOut;
        tt.threeDLayer = true;
        tt.motionBlur = true;
        var ttd = tt.property("Source Text").value;
        ttd.font = titleFont || "Impact";
        ttd.fontSize = (titleSize || 96) - 14;
        ttd.fillColor = titleCol;
        ttd.applyStroke = true;
        ttd.strokeColor = [0.03, 0.03, 0.05];
        ttd.strokeWidth = 8;
        ttd.strokeOverFill = false;
        ttd.justification = ParagraphJustification.LEFT_JUSTIFY;
        ttd.tracking = -8;
        tt.property("Source Text").setValue(ttd);
        tt.transform.position.setValueAtTime(tIn, [84, 158, -210]);
        tt.transform.position.setValueAtTime(tIn + 0.11, [84, 204, -120]);
        AEStudio.applyStudioEase(tt.transform.position, "whip");
        tt.transform.scale.setValueAtTime(tIn, [152, 152, 100]);
        tt.transform.scale.setValueAtTime(tIn + 0.12, [100, 100, 100]);
        AEStudio.applyStudioEase(tt.transform.scale, "whip");
        AEStudio.applyInertialBounce(tt.transform.scale, 0.065, 2.8, 6.2);
        tt.transform.zRotation.setValue(rotDeg || -6);
        addDropShadow(tt, 14, 16, 235);
    }

    // Build Persona 5 Authentic 3D Crimson/Cobalt Stage (100% Match to Reference Odd Shots!)
    function buildP5Stage(tag, s0, s1, heroItem, isCobalt, dir, secondHero) {
        // 1. Pure Persona 5 Crimson (#D90014) or Velvet Room Cobalt (#0B18B8) Sky
        var sky = comp.layers.addSolid(isCobalt ? [11 / 255, 24 / 255, 184 / 255] : [217 / 255, 0, 20 / 255], tag + "_SKY", W + 240, H + 240, 1.0, DUR);
        sky.inPoint = s0;
        sky.outPoint = s1;
        sky.threeDLayer = true;
        sky.transform.position.setValue([W * 0.5, H * 0.5, 260]);
        sky.transform.scale.setValue([128, 128, 100]);

        // 2. Iconic Tilted Jet-Black Graphic Floor Wedge (Exact Persona 5 Dutch Horizon Angle!)
        var flrTilt = dir * 55;
        var flr = addPoly3D(tag + "_TILTED_FLOOR", [0.032, 0.034, 0.048],
            [[-760, 115 - flrTilt], [760, 115 + flrTilt], [760, 760], [-760, 760]], s0, s1, 180, 100);
        flr.transform.position.setValueAtTime(s0, [W * 0.5, H * 0.5 + 22, 180]);
        flr.transform.position.setValueAtTime(s1, [W * 0.5, H * 0.5 - 6, 180]);

        // 3. Three Defeated Jet-Black Enemy Shadow Silhouettes Standing/Wobbling on Left Horizon!
        var silItems = [ST.fla, ST.jul, ST.sun];
        var silPos = [
            [205, 520, 130, 310],
            [335, 535, 120, 285],
            [450, 548, 110, 255]
        ];
        for (var si = 0; si < 3; si++) {
            var sl = comp.layers.add(silItems[si]);
            sl.name = tag + "_SHADOW_SIL_" + (si + 1);
            sl.inPoint = s0;
            sl.outPoint = s1;
            sl.threeDLayer = true;
            var ss = fitScale(silItems[si], silPos[si][3], silPos[si][3]);
            sl.transform.scale.setValue([ss, ss, 100]);
            sl.transform.position.setValue([silPos[si][0], silPos[si][1], silPos[si][2]]);
            sl.transform.zRotation.expression = "Math.sin(time * " + (7.5 + si * 1.4) + " + " + (si * 1.9) + ") * 6.5;";
            addTint(sl, [0.02, 0.02, 0.03], [0.02, 0.02, 0.03], 100);
            sl.transform.opacity.setValue(94);
        }

        // 4. Full-Body Tall 7-Head Dark Seinen Noir Hero Standing Head-to-Boots on Stage!
        var hr = comp.layers.add(heroItem);
        hr.name = tag + "_STAGE_HERO";
        hr.inPoint = s0;
        hr.outPoint = s1;
        hr.threeDLayer = true;
        hr.motionBlur = true;
        var hs = fitScale(heroItem, 840, 910);
        hr.transform.scale.setValueAtTime(s0, [hs * 0.90, hs * 0.90, 100]);
        hr.transform.scale.setValueAtTime(s1, [hs * 1.09, hs * 1.09, 100]);
        AEStudio.applyStudioEase(hr.transform.scale, "studio");
        hr.transform.position.setValueAtTime(s0, [675 + dir * 55, 555, 25]);
        hr.transform.position.setValueAtTime(s1, [645, 545, -110]);
        AEStudio.applyStudioEase(hr.transform.position, "whip");
        hr.transform.yRotation.setValueAtTime(s0, dir * -14);
        hr.transform.yRotation.setValueAtTime(s1, dir * 5);
        addDropShadow(hr, 24, 34, 210);
    }

    // ========================================================================
    // SHOT #01 (0.000 -> 0.800s): JOKER SPLASH CARD #01 + LEFT VERTICAL BANNER + 3D GLASS SHATTER!
    // (100% Match to Reference Video Shot #01!)
    // ========================================================================
    var s01Card = comp.layers.add(CARDS[0]);
    s01Card.name = "S01_OPENING_JOKER_CARD";
    s01Card.inPoint = 0.0;
    s01Card.outPoint = 0.80;
    s01Card.threeDLayer = true;
    s01Card.motionBlur = true;
    var s01Sc = coverScale(CARDS[0], 1.12);
    s01Card.transform.scale.setValueAtTime(0.0, [s01Sc * 1.10, s01Sc * 1.10, 100]);
    s01Card.transform.scale.setValueAtTime(0.55, [s01Sc * 1.0, s01Sc * 1.0, 100]);
    s01Card.transform.scale.setValueAtTime(0.80, [s01Sc * 1.24, s01Sc * 1.24, 100]);
    AEStudio.applyStudioEase(s01Card.transform.scale, "whip");
    s01Card.transform.position.setValue([W * 0.5 + 35, H * 0.5, 40]);

    // Iconic Left Vertical Torn Banner ("SIGNAL IS LIVE" — matching Joker's "THE SHOW'S OVER" vertical strip!)
    addPoly3D("S01_LEFT_BANNER_BG", [0.86, 0.04, 0.10], [[-540, -560], [-365, -560], [-395, 560], [-540, 560]], 0.0, 0.80, -40, 96);
    var s01Txt = comp.layers.addText("SIGNAL IS LIVE");
    s01Txt.name = "S01_VERTICAL_TXT";
    s01Txt.inPoint = 0.0;
    s01Txt.outPoint = 0.80;
    s01Txt.threeDLayer = true;
    var s01Td = s01Txt.property("Source Text").value;
    s01Td.font = "Impact";
    s01Td.fontSize = 112;
    s01Td.fillColor = [0.98, 0.98, 1.0];
    s01Td.applyStroke = true;
    s01Td.strokeColor = [0.03, 0.03, 0.05];
    s01Td.strokeWidth = 8;
    s01Td.justification = ParagraphJustification.CENTER_JUSTIFY;
    s01Txt.property("Source Text").setValue(s01Td);
    s01Txt.transform.position.setValue([95, 540, -75]);
    s01Txt.transform.zRotation.setValue(90);

    // Three.js r187 3D Glass Shatter exploding out across Shot #01 -> #02!
    var s01Shat = comp.layers.add(vfxShatter);
    s01Shat.name = "S01_THREEJS_3D_GLASS_SHATTER";
    s01Shat.startTime = 0.0;
    s01Shat.inPoint = 0.22;
    s01Shat.outPoint = 0.80;
    s01Shat.blendingMode = BlendingMode.SCREEN;
    s01Shat.transform.scale.setValue([106, 106]);
    s01Shat.transform.opacity.setValueAtTime(0.22, 0);
    s01Shat.transform.opacity.setValueAtTime(0.45, 95);
    addImpactFlash("S01_SHATTER_FLASH", 0.56, 0.10, [1.0, 0.94, 0.96]);

    // ========================================================================
    // SHOT #02 (0.800 -> 1.667s): 3-HERO TALL SEINEN NOIR DIAGONAL SPLIT + PHANTOM STAMP!
    // (100% Match to Reference Video Shot #02 — ZERO Chibi!)
    // ========================================================================
    var s02Sky = comp.layers.addSolid([0.85, 0.02, 0.08], "S02_CRIMSON_BASE", W + 240, H + 240, 1.0, DUR);
    s02Sky.inPoint = 0.80;
    s02Sky.outPoint = 1.667;
    s02Sky.threeDLayer = true;
    s02Sky.transform.position.setValue([W * 0.5, H * 0.5, 240]);
    s02Sky.transform.scale.setValue([128, 128, 100]);

    addPoly3D("S02_LEFT_OBSIDIAN",  [0.05, 0.05, 0.08], [[-680, -640], [-115, -640], [-290, 640], [-680, 640]], 0.80, 1.667, 170, 100);
    addPoly3D("S02_RIGHT_OBSIDIAN", [0.05, 0.06, 0.09], [[245, -640], [680, -640], [680, 640], [75, 640]], 0.80, 1.667, 170, 100);
    addPoly3D("S02_WHITE_SLASH_1",  [0.98, 0.98, 1.0],  [[-125, -640], [-104, -640], [-279, 640], [-300, 640]], 0.80, 1.667, 140, 100);
    addPoly3D("S02_WHITE_SLASH_2",  [0.98, 0.98, 1.0],  [[234, -640], [255, -640], [85, 640], [64, 640]], 0.80, 1.667, 140, 100);

    var s02Heroes = [
        [ST.sun, "S02_HERO_SUNDAY_NOIR",  [195, 575, 20],  860, [110, 460, -80]],
        [ST.fla, "S02_HERO_FLASH_NOIR",   [540, 560, -15], 900, [540, 410, -120]],
        [ST.opt, "S02_HERO_OPTIMUM_NOIR", [875, 575, -45], 880, [990, 460, -140]]
    ];
    for (var hi = 0; hi < s02Heroes.length; hi++) {
        var hsp = s02Heroes[hi];
        var hl = comp.layers.add(hsp[0]);
        hl.name = hsp[1];
        hl.inPoint = 0.80;
        hl.outPoint = 1.667;
        hl.threeDLayer = true;
        hl.motionBlur = true;
        var hfs = fitScale(hsp[0], hsp[3], hsp[3]);
        hl.transform.scale.setValue([hfs, hfs, 100]);
        hl.transform.position.setValueAtTime(0.80, hsp[4]);
        hl.transform.position.setValueAtTime(0.98, hsp[2]);
        AEStudio.applyStudioEase(hl.transform.position, "whip");
        AEStudio.applyInertialBounce(hl.transform.position, 0.05, 2.5, 6.5);
        addDropShadow(hl, 18, 26, 225);
    }

    // Center Jagged Persona 5 Phantom Emblem ("OPTIMUM SIGNAL" — matching "TAKE YOUR HEART" badge in Ref #02!)
    var badgeBg = addPoly3D("S02_PHANTOM_STAMP_BG", [0.88, 0.04, 0.10],
        [[-235, -75], [245, -95], [215, 78], [-255, 95]], 0.88, 1.667, -110, 100);
    badgeBg.transform.position.setValue([W * 0.5, 650, -110]);
    badgeBg.transform.scale.setValueAtTime(0.88, [185, 185, 100]);
    badgeBg.transform.scale.setValueAtTime(1.02, [100, 100, 100]);
    AEStudio.applyStudioEase(badgeBg.transform.scale, "whip");
    AEStudio.applyInertialBounce(badgeBg.transform.scale, 0.07, 2.8, 6.2);
    addDropShadow(badgeBg, 16, 22, 240);

    var badgeTxt = comp.layers.addText("OPTIMUM SIGNAL");
    badgeTxt.name = "S02_PHANTOM_STAMP_TXT";
    badgeTxt.inPoint = 0.88;
    badgeTxt.outPoint = 1.667;
    badgeTxt.threeDLayer = true;
    var bTd = badgeTxt.property("Source Text").value;
    bTd.font = "Impact";
    bTd.fontSize = 66;
    bTd.fillColor = [0.98, 0.98, 1.0];
    bTd.applyStroke = true;
    bTd.strokeColor = [0.03, 0.03, 0.05];
    bTd.strokeWidth = 7;
    bTd.justification = ParagraphJustification.CENTER_JUSTIFY;
    badgeTxt.property("Source Text").setValue(bTd);
    badgeTxt.transform.position.setValue([W * 0.5, 675, -135]);
    badgeTxt.transform.zRotation.setValue(-5);
    badgeTxt.transform.scale.setValueAtTime(0.88, [185, 185, 100]);
    badgeTxt.transform.scale.setValueAtTime(1.02, [100, 100, 100]);
    AEStudio.applyStudioEase(badgeTxt.transform.scale, "whip");
    AEStudio.applyInertialBounce(badgeTxt.transform.scale, 0.07, 2.8, 6.2);
    addImpactFlash("S02_IN_FLASH", 0.80, 0.07);

    // ========================================================================
    // 12-CYCLE PERSONA 5 ROYAL ALL-OUT ATTACK (1.667 -> 14.400s | SHOTS #03-#27)
    // ========================================================================
    var CYCLES = [
        // [s0, s1, c0, c1, stageHero, cardItem, title, sub, titleCol, subBg, subFg, rot, font, fSize, isCobalt]
        [1.667, 2.367, 2.367, 2.833, ST.opt, CARDS[0],
         "SIGNAL LIVE", "4 GLOBAL ENDPOINTS", [0.98, 0.98, 1.0], [0.04, 0.05, 0.08], [1.0, 0.24, 0.30], -7, "Impact", 104, false],

        [2.833, 3.367, 3.367, 3.833, ST.fla, CARDS[1],
         "DC: 110ms", "NEW ENDPOINT / HYPERLIQUID", [1.0, 0.92, 0.10], [0.05, 0.06, 0.08], [0.24, 0.96, 1.0], -8, "Impact", 112, false],

        [3.833, 4.300, 4.300, 4.800, ST.sun, CARDS[2],
         "LONDON 109ms", "NEW ENDPOINT / ROBINHOOD", [0.98, 0.98, 1.0], [0.08, 0.02, 0.07], [1.0, 0.30, 0.65], -7, "Impact", 94, false],

        [4.800, 5.267, 5.267, 5.800, ST.jul, CARDS[3],
         "TOKYO: 90ms", "HYPERLIQUID / 37ms RH", [1.0, 0.86, 0.22], [0.05, 0.06, 0.09], [1.0, 0.86, 0.28], -6, "Impact", 104, false],

        [5.800, 6.200, 6.200, 6.733, ST.sor, CARDS[4],
         "99.86% FIRST", "HYPERLIQUID VS PUBLIC FEED", [0.98, 0.98, 1.0], [0.85, 0.05, 0.12], [0.98, 0.98, 1.0], -5, "Impact", 94, false],

        [6.733, 7.233, 7.233, 7.633, ST.opt, CARDS[5],
         "4.05M TRADES", "BENCHMARKED / 90-110ms LEAD", [0.98, 0.98, 1.0], [0.84, 0.05, 0.12], [0.98, 0.98, 1.0], -6, "Impact", 94, false],

        [7.633, 8.100, 8.100, 8.700, ST.fla, CARDS[6],
         "OHIO: 23ms", "ROBINHOOD SEQUENCER FEED", [0.22, 1.0, 0.42], [0.04, 0.06, 0.09], [0.18, 0.96, 1.0], -7, "Impact", 108, false],

        [8.700, 9.167, 9.167, 9.667, ST.mur, CARDS[7],
         "98.8% First.", "767,360 ROBINHOOD BLOCKS", [0.98, 0.96, 1.0], [0.16, 0.06, 0.20], [1.0, 0.86, 0.62], -5, "Georgia-BoldItalic", 88, false],

        [9.667, 10.167, 10.167, 10.633, ST.knt, CARDS[8],
         "MIT RLNC", "ZERO REDUNDANCY ENGINE", [1.0, 0.90, 0.26], [0.06, 0.08, 0.16], [1.0, 0.88, 0.28], -6, "Impact", 112, false],

        [10.633, 11.133, 11.133, 11.600, ST.sun, CARDS[9],
         "UNTIL JAN 29", "ALPHA PARTNERS EXTENDED", [0.98, 0.98, 1.0], [0.82, 0.05, 0.14], [0.98, 0.96, 0.98], -7, "Impact", 96, false],

        [11.600, 12.133, 12.133, 12.600, ST.sor, CARDS[10],
         "$1 / 24H TRIAL", "TRY SIGNAL / 2 LIVE FEEDS", [0.98, 0.98, 1.0], [0.04, 0.05, 0.08], [0.96, 0.96, 0.98], -6, "Impact", 94, false],

        [12.600, 14.000, 14.000, 14.400, ST.mur, CARDS[11],
         "LOCK +3 MONTHS", "ALPHA PARTNER PERKS", [1.0, 0.88, 0.18], [0.03, 0.06, 0.24], [1.0, 0.88, 0.20], -5, "Impact", 86, true]
    ];

    for (var ci = 0; ci < CYCLES.length; ci++) {
        var cy = CYCLES[ci];
        var s0 = cy[0], s1 = cy[1], c0 = cy[2], c1 = cy[3];
        var isCobalt = cy[14];
        var dir = (ci % 2 === 0) ? 1 : -1;

        // ---- PART A (ODD SHOT): AUTHENTIC PERSONA 5 3D STAGE! ----
        if (isCobalt) {
            // Exact Reference Match: #25 (12.60 -> 13.30s Muriel Cobalt Stage) -> #26 (13.30 -> 14.00s Kent Cobalt Stage)!
            buildP5Stage("S25_COBALT_MURIEL", 12.600, 13.300, ST.mur, true,  1);
            buildP5Stage("S26_COBALT_KENT",   13.300, 14.000, ST.knt, true, -1);
        } else {
            buildP5Stage("C" + (ci + 1) + "_STAGE", s0, s1, cy[4], false, dir);
        }

        // ---- PART B (EVEN SHOT): 2K BRAND-NEW DARK SEINEN NOIR FINISHING SPLASH CARD! ----
        var cardL = comp.layers.add(cy[5]);
        cardL.name = "C" + (ci + 1) + "_P5_SPLASH_CARD_2K";
        cardL.inPoint = c0;
        cardL.outPoint = c1;
        cardL.threeDLayer = true;
        cardL.motionBlur = true;
        var baseSc = coverScale(cy[5], 1.12);
        cardL.transform.scale.setValueAtTime(c0, [baseSc * 1.18, baseSc * 1.18, 100]);
        cardL.transform.scale.setValueAtTime(c0 + 0.13, [baseSc * 1.02, baseSc * 1.02, 100]);
        cardL.transform.scale.setValueAtTime(c1, [baseSc * 1.07, baseSc * 1.07, 100]);
        AEStudio.applyStudioEase(cardL.transform.scale, "whip");
        cardL.transform.position.setValue([W * 0.5, H * 0.5, 45]);
        cardL.transform.zRotation.setValueAtTime(c0, dir * -2.2);
        cardL.transform.zRotation.setValueAtTime(c1, dir * 1.0);
        AEStudio.LightingVFX.applySpecularLightSweep(cardL, c0 + 0.04, { duration: 0.36, width: 65, sweepIntensity: 13 });

        // Persona 5 Kinetic Benchmark Typography in Clean Upper-Left 40% Negative Space
        addP5Callout("C" + (ci + 1), cy[6], cy[7], c0, c1, cy[8], cy[9], cy[10], cy[11], cy[12], cy[13]);

        // Crisp 1-Frame Impact Flash on Card Slam!
        addImpactFlash("C" + (ci + 1) + "_HIT_FLASH", c0, 0.065);
    }

    // ========================================================================
    // SHOT #28 (14.400 -> 17.3333s): PURE BLACKOUT LYRIC -> CLEAN OFFICIAL OPTIMUM FINALE!
    // (ZERO weird 3D balloon tube! Official Brushed Chrome 3D Mark + Crisp Wordmark!)
    // ========================================================================
    var finVoid = comp.layers.addSolid([8 / 255, 9 / 255, 14 / 255], "S28_OBSIDIAN_BLACKOUT", W + 240, H + 240, 1.0, DUR);
    finVoid.inPoint = 14.40;
    finVoid.outPoint = DUR;
    finVoid.threeDLayer = true;
    finVoid.transform.position.setValue([W * 0.5, H * 0.5, 220]);
    finVoid.transform.scale.setValue([128, 128, 100]);

    // 14.40 -> 15.10s: Exact Reference Center Blackout Lyric ("by the time it's hit you,")
    var blTxt = comp.layers.addText("by the time it's hit you,");
    blTxt.name = "S28_BLACKOUT_LYRIC";
    blTxt.inPoint = 14.40;
    blTxt.outPoint = 15.10;
    var btd = blTxt.property("Source Text").value;
    btd.font = "Georgia-BoldItalic";
    btd.fontSize = 58;
    btd.fillColor = [0.96, 0.97, 1.0];
    btd.justification = ParagraphJustification.CENTER_JUSTIFY;
    blTxt.property("Source Text").setValue(btd);
    blTxt.transform.position.setValue([W * 0.5, H * 0.51]);
    blTxt.transform.scale.setValueAtTime(14.40, [94, 94]);
    blTxt.transform.scale.setValueAtTime(15.10, [106, 106]);

    // Subtle Backlit Deep-Crimson & Cobalt Studio Halo Behind Official Logo (15.10 -> DUR)
    var halo = comp.layers.addSolid([0.16, 0.34, 0.92], "S28_LOGO_STUDIO_HALO", W, H, 1.0, DUR);
    halo.inPoint = 15.10;
    halo.outPoint = DUR;
    halo.blendingMode = BlendingMode.SCREEN;
    var rRamp = AEStudio.addEffect(halo, "ADBE Ramp", "Halo_Grad");
    AEStudio.safeSet(rRamp, "ADBE Ramp-0001", [W * 0.5, 385], "start");
    AEStudio.safeSet(rRamp, "ADBE Ramp-0002", [0.22, 0.44, 0.98], "startCol");
    AEStudio.safeSet(rRamp, "ADBE Ramp-0003", [W * 0.5, 760], "end");
    AEStudio.safeSet(rRamp, "ADBE Ramp-0004", [0.0, 0.0, 0.0], "endCol");
    AEStudio.safeSet(rRamp, "ADBE Ramp-0005", 2, "radial");
    halo.transform.opacity.setValueAtTime(15.10, 0);
    halo.transform.opacity.setValueAtTime(15.45, 32);

    // 15.10 -> DUR: OFFICIAL CLEAN METALLIC CHROME OPTIMUM 3D MARK (ZERO balloon tube!)
    var oMark = comp.layers.add(optLogo3D);
    oMark.name = "S28_OFFICIAL_OPTIMUM_MARK_3D";
    oMark.inPoint = 15.10;
    oMark.outPoint = DUR;
    oMark.threeDLayer = true;
    oMark.motionBlur = true;
    var omSc = fitScale(optLogo3D, 360, 220);
    oMark.transform.scale.setValueAtTime(15.10, [omSc * 1.48, omSc * 1.48, 100]);
    oMark.transform.scale.setValueAtTime(15.32, [omSc, omSc, 100]);
    AEStudio.applyStudioEase(oMark.transform.scale, "whip");
    AEStudio.applyInertialBounce(oMark.transform.scale, 0.055, 2.4, 6.2);
    oMark.transform.position.setValue([W * 0.5, 385, -40]);
    oMark.transform.yRotation.setValueAtTime(15.10, -28);
    oMark.transform.yRotation.setValueAtTime(15.45, 0);
    AEStudio.applyStudioEase(oMark.transform.yRotation, "studio");
    oMark.transform.opacity.setValueAtTime(15.10, 0);
    oMark.transform.opacity.setValueAtTime(15.22, 100);
    AEStudio.LightingVFX.applySpecularLightSweep(oMark, 15.35, { duration: 1.15, width: 95, sweepIntensity: 68, color: "offWhite" });

    // Official Crisp White Wordmark (Generous Vertical Breathing Room — ZERO Descender Overlap!)
    var wm = comp.layers.add(optWordmark);
    wm.name = "S28_OFFICIAL_OPTIMUM_WORDMARK";
    wm.inPoint = 15.26;
    wm.outPoint = DUR;
    wm.threeDLayer = true;
    wm.motionBlur = true;
    var wmSc = fitScale(optWordmark, 480, 120);
    wm.transform.scale.setValue([wmSc, wmSc, 100]);
    wm.transform.position.setValueAtTime(15.26, [W * 0.5, 640, -120]);
    wm.transform.position.setValueAtTime(15.52, [W * 0.5, 588, -60]);
    AEStudio.applyStudioEase(wm.transform.position, "whip");
    AEStudio.applyInertialBounce(wm.transform.position, 0.045, 2.2, 6.2);
    wm.transform.opacity.setValueAtTime(15.26, 0);
    wm.transform.opacity.setValueAtTime(15.42, 100);
    AEStudio.LightingVFX.applySpecularLightSweep(wm, 15.65, { duration: 1.0, width: 90, sweepIntensity: 55 });

    // Clean Signal Endpoints Line (Well below wordmark 'p' descender!)
    var fm = comp.layers.addText("SIGNAL  /  DC  /  LONDON  /  TOKYO  /  OHIO");
    fm.name = "S28_SIGNAL_ENDPOINTS_LINE";
    fm.inPoint = 15.42;
    fm.outPoint = DUR;
    var fmd = fm.property("Source Text").value;
    fmd.font = "Poppins-Bold";
    fmd.fontSize = 25;
    fmd.fillColor = [0.84, 0.90, 0.98];
    fmd.tracking = 100;
    fmd.justification = ParagraphJustification.CENTER_JUSTIFY;
    fm.property("Source Text").setValue(fmd);
    fm.transform.position.setValue([W * 0.5, 704]);
    fm.transform.opacity.setValueAtTime(15.42, 0);
    fm.transform.opacity.setValueAtTime(15.72, 92);

    var furl = comp.layers.addText("getoptimum.xyz/traders");
    furl.name = "S28_URL_CTA";
    furl.inPoint = 15.54;
    furl.outPoint = DUR;
    var fud = furl.property("Source Text").value;
    fud.font = "Poppins-Bold";
    fud.fontSize = 28;
    fud.fillColor = [0.36, 0.84, 1.0];
    fud.tracking = 40;
    fud.justification = ParagraphJustification.CENTER_JUSTIFY;
    furl.property("Source Text").setValue(fud);
    furl.transform.position.setValue([W * 0.5, 762]);
    furl.transform.opacity.setValueAtTime(15.54, 0);
    furl.transform.opacity.setValueAtTime(15.84, 100);

    addImpactFlash("S28_FINALE_FLASH", 15.10, 0.11, [0.90, 0.96, 1.0]);

    // ========================================================================
    // SYNCHRONIZED ICONIC BOTTOM LYRIC STRIP (Exact Reference Timing!)
    // ========================================================================
    var footBar = comp.layers.addShape();
    footBar.name = "P5_BOTTOM_FOOTER_WEDGE";
    footBar.inPoint = 0.80;
    footBar.outPoint = 14.40;
    var fg = footBar.property("Contents").addProperty("ADBE Vector Group");
    var fp = fg.property("Contents").addProperty("ADBE Vector Shape - Group");
    var fsp = new Shape();
    fsp.vertices = [[-540, 442], [540, 414], [540, 540], [-540, 540]];
    fsp.closed = true;
    fp.property("ADBE Vector Shape").setValue(fsp);
    fg.property("Contents").addProperty("ADBE Vector Graphic - Fill").property("Color").setValue([0.025, 0.028, 0.040]);
    footBar.transform.position.setValue([W * 0.5, H * 0.5]);
    footBar.transform.opacity.setValue(94);

    var LYRICS = [
        [0.80,  1.667, "you'll never see it"],
        [1.667, 2.833, "comiiiiii"],
        [2.833, 3.833, "comiiiiiiiiiiiiiii"],
        [3.833, 4.800, "comiiiiiiiiiiiiiiiiiiiiing,"],
        [4.800, 5.800, "you'll see,"],
        [5.800, 6.733, "that my"],
        [6.733, 7.633, "that my mind is,"],
        [7.633, 8.700, "too fast for eyes,"],
        [8.700, 9.667, "you're"],
        [9.667, 10.633, "you're done iiiiii"],
        [10.633, 11.600, "you're done iiiiiiiiiiiiiiiiiin,"],
        [11.600, 12.600, "you're done iiiiiiiiiiiiiiiiiin,"],
        [12.600, 14.000, "by the,"],
        [14.000, 14.400, "time"],
        [15.100, DUR, "your last surprise."]
    ];
    for (var li = 0; li < LYRICS.length; li++) {
        var ly = LYRICS[li];
        var lt = comp.layers.addText(ly[2]);
        lt.name = "LYRIC_" + (li + 1);
        lt.inPoint = ly[0];
        lt.outPoint = ly[1];
        var ltd = lt.property("Source Text").value;
        ltd.font = "Poppins-Bold";
        ltd.fontSize = 35;
        ltd.fillColor = [0.97, 0.98, 1.0];
        ltd.applyStroke = true;
        ltd.strokeColor = [0.02, 0.02, 0.04];
        ltd.strokeWidth = 5;
        ltd.strokeOverFill = false;
        ltd.justification = ParagraphJustification.CENTER_JUSTIFY;
        lt.property("Source Text").setValue(ltd);
        lt.transform.position.setValue([W * 0.5, 1036]);
    }

    // ========================================================================
    // DEPT 02 + DEPT 12: TRUE 3D CAMERA Z-PUNCH & EDGE-SAFE WHIP-PAN TRANSITIONS
    // (Zero 2D Transform scale-collapse bugs — 100% 3D Camera parallax Z-Punch!)
    // ========================================================================
    var czPos = camZoom.transform.position;
    czPos.setValueAtTime(0.0, [0, 0, 0]);
    czPos.setValueAtTime(0.66, [0, 0, 0]);
    czPos.setValueAtTime(0.79, [0, 0, -280]);
    czPos.setValueAtTime(0.81, [0, 0, 140]);
    czPos.setValueAtTime(0.96, [0, 0, 0]);
    czPos.setValueAtTime(12.46, [0, 0, 0]);
    czPos.setValueAtTime(12.59, [0, 0, -310]);
    czPos.setValueAtTime(12.61, [0, 0, 150]);
    czPos.setValueAtTime(12.78, [0, 0, 0]);
    AEStudio.applyStudioEase(czPos, "studio");
    AEStudio.TransitionsWhip.addSeamlessWhipPan(comp, 5.80, { direction: "left", leadSec: 0.09, tailSec: 0.10, peakBlur: 68 });

    // ========================================================================
    // DEPT 08: MASTER 16-BIT FINISHING GRADE + 3% MONOCHROMATIC FILM GRAIN
    // (ZERO ADBE Fractal Noise — 100% GPU CUDA Safe!)
    // ========================================================================
    var mGrade = comp.layers.addSolid([1, 1, 1], "MASTER_01_40DEPT_GRADE", W, H, 1.0, DUR);
    mGrade.adjustmentLayer = true;
    mGrade.moveToBeginning();
    var glow1 = AEStudio.addEffect(mGrade, "ADBE Glo2", "Studio_Bloom_Tight");
    AEStudio.safeSet(glow1, "ADBE Glo2-0002", 88, "thresh");
    AEStudio.safeSet(glow1, "ADBE Glo2-0003", 14, "rad");
    AEStudio.safeSet(glow1, "ADBE Glo2-0004", 0.14, "int");
    var glow2 = AEStudio.addEffect(mGrade, "ADBE Glo2", "Studio_Bloom_Wide");
    AEStudio.safeSet(glow2, "ADBE Glo2-0002", 92, "thresh");
    AEStudio.safeSet(glow2, "ADBE Glo2-0003", 64, "rad");
    AEStudio.safeSet(glow2, "ADBE Glo2-0004", 0.08, "int");
    var grain = AEStudio.addEffect(mGrade, "ADBE Noise", "Master_Film_Grain_3pct");
    AEStudio.safeSet(grain, "ADBE Noise-0001", 2.8, "amt");
    AEStudio.safeSet(grain, "ADBE Noise-0002", 0, "useColorOff");

    // Lock 30fps + 16-bit + Save + Open LIVE in User's After Effects 2026 Viewer!
    comp.frameRate = 30;
    proj.bitsPerChannel = 16;
    proj.save(new File(SAVE_AEP));
    comp.openInViewer();

    return JSON.stringify({
        ok: true,
        comp: comp.name,
        layers: comp.numLayers,
        fps: comp.frameRate,
        bpc: proj.bitsPerChannel,
        aep: SAVE_AEP
    });
})();
