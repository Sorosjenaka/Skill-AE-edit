// Pvium P2ID — KOL Dark Liquid-Glass & Crimson Rite Volumetric VFX Master (AE 2026)
// ZERO AI Slop: Live animated Fractal Noise crimson smoke, CC Light Rays, CC Particle Systems II embers,
// CC Light Sweep specular glass reflections, live animated Vault chart & 0->100% ring, authentic CT PFPs & Discord Clyde.
(function () {
    var BASE = "C:/Users/Refalia/Downloads/Video Motion";
    var PLATES = BASE + "/pvium_ae_studio/kol_dark_v2/plates";
    var AUDIO_FILE = BASE + "/pvium_v4_reactflow_remotion/public/v13_velvet_kol85s_master.wav";
    // If Gemini human voice master exists, automatically prefer it!
    var GEMINI_AUDIO = BASE + "/pvium_ae_studio/kol_dark_v2/gemini_human_master.wav";
    var audioSrcFile = (new File(GEMINI_AUDIO)).exists ? GEMINI_AUDIO : AUDIO_FILE;
    var PROJ_OUT = BASE + "/pvium_ae_studio/projects/Pvium_P2ID_KOL_V2_DarkAE2026.aep";

    var W = 1920, H = 1080, FPS = 30, DUR = 103.87;

    if (app.project) {
        app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
    }
    app.newProject();
    var proj = app.project;
    proj.bitsPerChannel = 8;
    // CRITICAL WINDOWS SAFETY & ANTI-GLITCH LAW: Force Mercury Software Only (CPU)
    // Prevents GPU VRAM texture corruption (repeating red glitch / scanline artifacts in Fractal Noise)
    try { proj.gpuAccelType = GpuAccelType.SOFTWARE; } catch (e) {}

    var fAssets = proj.items.addFolder("01_LIQUID_GLASS_PLATES");
    var fAudio = proj.items.addFolder("02_AUDIO");

    var cache = {};
    function imp(name) {
        if (cache[name]) return cache[name];
        var f = new File(PLATES + "/" + name + ".png");
        if (!f.exists) throw new Error("Missing plate: " + f.fsName);
        var item = proj.importFile(new ImportOptions(f));
        item.parentFolder = fAssets;
        cache[name] = item;
        return item;
    }

    var audioItem = proj.importFile(new ImportOptions(new File(audioSrcFile)));
    audioItem.parentFolder = fAudio;

    var main = proj.items.addComp("PVIUM_P2ID_KOL_DARK_V2", W, H, 1.0, DUR, FPS);
    main.bgColor = [0.014, 0.003, 0.004]; // #040101 pitch chiaroscuro void
    main.motionBlur = true;
    main.shutterAngle = 180;
    main.shutterPhase = -90;
    main.samplesPerFrame = 12;

    function setEase(prop, inflIn, inflOut) {
        inflIn = inflIn || 82;
        inflOut = inflOut || 82;
        var n = prop.numKeys;
        if (n < 1) return;
        var dims = 1;
        var v = prop.keyValue(1);
        if (v instanceof Array) dims = v.length;
        for (var k = 1; k <= n; k++) {
            var eIn = [], eOut = [];
            for (var d = 0; d < dims; d++) {
                eIn.push(new KeyframeEase(0, inflIn));
                eOut.push(new KeyframeEase(0, inflOut));
            }
            try { prop.setTemporalEaseAtKey(k, eIn, eOut); } catch (e) {}
        }
    }

    function kv(prop, pairs, infl) {
        for (var i = 0; i < pairs.length; i++) {
            prop.setValueAtTime(pairs[i][0], pairs[i][1]);
        }
        setEase(prop, infl || 80, infl || 80);
    }

    // Specular Liquid-Glass CC Light Sweep helper (gives every glass card & title living studio reflection!)
    function addGlassSweep(lyr, tStart, tEnd, width, intensity, edgeInt) {
        try {
            var sw = lyr.property("ADBE Effect Parade").addProperty("CC Light Sweep");
            var lw = lyr.width || 1000;
            var lh = lyr.height || 500;
            sw.property(2).setValue(32); // Direction 32 deg diagonal
            sw.property(3).setValue(2);  // Smooth shape
            sw.property(4).setValue(width || 140);
            sw.property(5).setValue(intensity || 34);
            sw.property(6).setValue(edgeInt || 78); // Edge rim catchlight!
            sw.property(7).setValue(3.0);
            sw.property(8).setValue([1.0, 0.94, 0.94, 1]);
            kv(sw.property(1), [
                [tStart, [-lw * 0.15, lh * 0.2]],
                [tEnd,   [lw * 1.15, lh * 0.8]]
            ], 65);
        } catch (e) {}
    }

    // Audio
    var audLayer = main.layers.add(audioItem);
    audLayer.name = "MASTER_AUDIO_103s";
    audLayer.startTime = 0;

    // =========================================================================
    // LAYER 1-5: LIVING VOLUMETRIC CRIMSON RITE STUDIO STAGE (100% ANIMATED!)
    // =========================================================================
    // Base pitch void + deep shadow studio floor
    var bgMist = main.layers.add(imp("bg_rite_mist_void"));
    bgMist.name = "BG_RITE_STUDIO_BASE";
    bgMist.threeDLayer = false;
    bgMist.transform.position.setValue([W / 2, H / 2]);
    kv(bgMist.transform.scale, [[0, [101, 101]], [52, [106, 106]], [DUR, [102, 102]]], 50);

    // Monumental UnifrakturMaguntia Blackletter "Pvium" Backdrop Wordmark
    var fxGothic = main.layers.add(imp("fx_gothic_wordmark"));
    fxGothic.name = "FX_BLACKLETTER_PVIUM";
    fxGothic.threeDLayer = false;
    fxGothic.blendingMode = BlendingMode.SCREEN;
    fxGothic.transform.position.setValue([W / 2, H / 2 - 16]);
    kv(fxGothic.transform.scale, [[0, [94, 94]], [DUR, [105, 105]]], 50);
    kv(fxGothic.transform.opacity, [
        [0.0, 68], [1.55, 68], [2.05, 22], [4.55, 22], [4.75, 72], [6.30, 64], [6.75, 14],
        [26.40, 14], [26.86, 70], [34.30, 62], [35.0, 30], [41.65, 26], [42.10, 12],
        [92.20, 12], [92.65, 74], [97.40, 68], [97.80, 78], [103.3, 72], [103.85, 0]
    ], 65);

    // Photorealistic Classical Chiaroscuro Guardian Statue + Live CC Light Rays!
    var bgStatue = main.layers.add(imp("bg_rite_guardian"));
    bgStatue.name = "BG_RITE_GUARDIAN_STATUE";
    bgStatue.threeDLayer = false;
    bgStatue.blendingMode = BlendingMode.SCREEN;
    bgStatue.transform.position.setValue([W / 2, H / 2]);
    kv(bgStatue.transform.scale, [
        [0.0, [100, 100]], [6.4, [107, 107]],
        [26.8, [101, 101]], [41.7, [108, 108]],
        [92.6, [100, 100]], [103.85, [109, 109]]
    ], 55);
    kv(bgStatue.transform.opacity, [
        [0.0, 84], [1.50, 84], [1.95, 32], [4.55, 32], [4.75, 78], [6.30, 72], [6.75, 0],
        [26.40, 0], [26.88, 82], [34.2, 74], [34.8, 34], [41.60, 30], [42.05, 0],
        [92.20, 0], [92.65, 84], [97.4, 78], [97.8, 92], [103.3, 86], [103.85, 0]
    ], 68);
    try {
        var statueRays = bgStatue.property("ADBE Effect Parade").addProperty("CC Light Rays");
        statueRays.property(1).expression = "36 + Math.sin(time * 1.3) * 12"; // Subtle natural relic glow
        statueRays.property(2).expression = "[960 + Math.sin(time * 0.6) * 28, 280]";
        statueRays.property(3).setValue(180);
        statueRays.property(7).setValue(1); // Color from Source = ON (prevents oversaturated red clipping!)
    } catch (e) {}

    // REAL MOVING BILLOWING CRIMSON FLOOR SMOKE #1 (CPU-safe ADBE Fractal Noise + Soft Clamp + In-Bounds Feather!)
    var smokeLow = main.layers.addSolid([0, 0, 0], "VFX_LIVE_SMOKE_FLOOR", W, H, 1.0, DUR);
    smokeLow.threeDLayer = false;
    smokeLow.blendingMode = BlendingMode.SCREEN;
    smokeLow.transform.opacity.setValue(62);
    var fn1 = smokeLow.property("ADBE Effect Parade").addProperty("ADBE Fractal Noise");
    fn1.property(1).setValue(6);   // Dynamic Twist / billowing smoke texture
    fn1.property(4).setValue(148); // Contrast
    fn1.property(5).setValue(-38); // Brightness
    fn1.property(6).setValue(2);   // Overflow: Soft Clamp (zero wrap/glitch artifacts)
    fn1.property(10).setValue(290); // Scale
    // Exact property matchName ADBE Fractal Noise-0013 = Offset Turbulence (NEVER -0008 which is Rotation!)
    fn1.property("ADBE Fractal Noise-0013").expression = "[960 - time * 72, 820 - time * 18]";
    fn1.property("ADBE Fractal Noise-0023").expression = "time * 52";
    var tint1 = smokeLow.property("ADBE Effect Parade").addProperty("ADBE Tint");
    tint1.property(1).setValue([0.0, 0.0, 0.0, 1]);
    tint1.property(2).setValue([0.78, 0.09, 0.11, 1]); // Deep blood-crimson smoke
    // Clean in-bounds bottom mask (vertical feather only -> zero horizontal edge seam!)
    var m1 = smokeLow.Masks.addProperty("ADBE Mask Atom");
    var m1Shape = new Shape();
    m1Shape.vertices = [[0, 740], [W, 740], [W, H], [0, H]];
    m1Shape.closed = true;
    m1.property("ADBE Mask Shape").setValue(m1Shape);
    m1.property("ADBE Mask Feather").setValue([0, 260]);

    // REAL MOVING AMBIENT VOLUMETRIC HAZE #2 (Smooth elliptical feather -> ZERO box edges!)
    var smokeMid = main.layers.addSolid([0, 0, 0], "VFX_LIVE_SMOKE_MID_HAZE", W, H, 1.0, DUR);
    smokeMid.threeDLayer = false;
    smokeMid.blendingMode = BlendingMode.SCREEN;
    smokeMid.transform.opacity.setValue(32);
    var fn2 = smokeMid.property("ADBE Effect Parade").addProperty("ADBE Fractal Noise");
    fn2.property(1).setValue(1);   // Basic organic clouds
    fn2.property(4).setValue(130);
    fn2.property(5).setValue(-46);
    fn2.property(6).setValue(2);   // Soft Clamp
    fn2.property(10).setValue(460);
    fn2.property("ADBE Fractal Noise-0013").expression = "[960 + time * 48, 520 - time * 22]";
    fn2.property("ADBE Fractal Noise-0023").expression = "time * 38 + 120";
    var tint2 = smokeMid.property("ADBE Effect Parade").addProperty("ADBE Tint");
    tint2.property(1).setValue([0.0, 0.0, 0.0, 1]);
    tint2.property(2).setValue([0.72, 0.10, 0.12, 1]);
    var m2 = smokeMid.Masks.addProperty("ADBE Mask Atom");
    var m2Shape = new Shape();
    // Smooth in-bounds ellipse (never clips to rectangle!)
    m2Shape.vertices    = [[960, 180], [1680, 560], [960, 940], [240, 560]];
    m2Shape.inTangents  = [[-390, 0], [0, -210], [390, 0], [0, 210]];
    m2Shape.outTangents = [[390, 0], [0, 210], [-390, 0], [0, -210]];
    m2Shape.closed = true;
    m2.property("ADBE Mask Shape").setValue(m2Shape);
    m2.property("ADBE Mask Feather").setValue([260, 240]);

    // REAL SEAMLESS VOLUMETRIC OVERHEAD CRIMSON SPOTLIGHT (Radial Ramp — 0% mask clipping box!)
    var beamSolid = main.layers.addSolid([0, 0, 0], "VFX_OVERHEAD_GODRAYS", W, H, 1.0, DUR);
    beamSolid.threeDLayer = false;
    beamSolid.blendingMode = BlendingMode.SCREEN;
    beamSolid.transform.opacity.expression = "24 + Math.sin(time * 1.1) * 7";
    var ramp = beamSolid.property("ADBE Effect Parade").addProperty("ADBE Ramp");
    ramp.property(1).expression = "[960 + Math.sin(time * 0.45) * 65, -20]"; // Start of Ramp (swaying top spotlight)
    ramp.property(2).setValue([0.82, 0.09, 0.10, 1]);                        // Deep crimson glow core
    ramp.property(3).setValue([960, 760]);                                   // End of Ramp (fades to pure black seamlessly!)
    ramp.property(4).setValue([0.0, 0.0, 0.0, 1]);                           // Pure black at radius edge -> ZERO box edge!
    ramp.property(5).setValue(2);                                            // 2 = Radial Ramp
    ramp.property(6).setValue(35);                                           // Ramp Scatter (anti-banding dither!)

    // REAL FLOATING CRIMSON EMBER DUST MOTES (Exact 0..1 Max Opacity so crimson Birth/Death colors apply cleanly!)
    var embers = main.layers.addSolid([0, 0, 0], "VFX_FLOATING_EMBERS", W, H, 1.0, DUR);
    embers.threeDLayer = false;
    embers.blendingMode = BlendingMode.ADD;
    embers.transform.opacity.setValue(58);
    try {
        var ps = embers.property("ADBE Effect Parade").addProperty("CC Particle Systems II");
        ps.property(1).setValue(1.0);                    // Birth Rate (subtle cinema dust)
        ps.property(2).setValue(6.0);                    // Longevity (sec)
        ps.property(4).setValue([W / 2, H - 60]);        // Producer Position
        ps.property(5).setValue(860);                    // Radius X
        ps.property(6).setValue(240);                    // Radius Y
        ps.property(10).setValue(0.05);                  // Velocity
        ps.property(12).setValue(-0.032);                // Gravity (gently floats UPWARD)
        ps.property(13).setValue(1.8);                   // Resistance
        ps.property(18).setValue(6);                     // Particle Type: 6 = Faded Sphere
        ps.property(19).setValue(0.045);                 // Birth Size
        ps.property(20).setValue(0.012);                 // Death Size
        ps.property(23).setValue(0.55);                  // Max Opacity (0..1 scale — NOT 55!)
        ps.property(26).setValue([1.0, 0.36, 0.30, 1]);  // Birth Color (warm crimson ember — zero yellow!)
        ps.property(27).setValue([0.72, 0.06, 0.08, 1]); // Death Color (deep blood crimson)
    } catch (e) {}

    // =========================================================================
    // HELPERS: 3D LIQUID GLASS PLATES, 2D SPEAKER PILLS, 2D RAZOR CURSOR
    // =========================================================================
    function addPlate(plateName, label, tIn, tOut, pos3d, scalePct, orient3d, fadeIn, fadeOut, sweepGlass) {
        fadeIn = (fadeIn !== undefined) ? fadeIn : 0.30;
        fadeOut = (fadeOut !== undefined) ? fadeOut : 0.24;
        scalePct = (scalePct !== undefined) ? scalePct : 50;
        var lyr = main.layers.add(imp(plateName));
        lyr.name = label;
        lyr.threeDLayer = true;
        lyr.motionBlur = true;
        lyr.inPoint = Math.max(0, tIn - 0.05);
        lyr.outPoint = Math.min(DUR, tOut + 0.05);
        lyr.transform.position.setValue(pos3d || [W / 2, H / 2, 0]);
        lyr.transform.scale.setValue([scalePct, scalePct, 100]);
        if (orient3d) lyr.transform.orientation.setValue(orient3d);
        var opKeys = [];
        if (fadeIn > 0) { opKeys.push([tIn, 0]); opKeys.push([tIn + fadeIn, 100]); }
        else { opKeys.push([tIn, 100]); }
        if (fadeOut > 0) {
            opKeys.push([Math.max(tIn + fadeIn + 0.05, tOut - fadeOut), 100]);
            opKeys.push([tOut, 0]);
        }
        kv(lyr.transform.opacity, opKeys, 72);
        if (sweepGlass !== false) {
            var swDur = Math.min(1.6, Math.max(0.7, (tOut - tIn) * 0.55));
            addGlassSweep(lyr, tIn + 0.15, tIn + 0.15 + swDur, 160, 32, 72);
        }
        return lyr;
    }

    function addSpeakerPill(plateName, label, tIn, tOut) {
        var lyr = main.layers.add(imp(plateName));
        lyr.name = label;
        lyr.threeDLayer = false;
        lyr.inPoint = Math.max(0, tIn - 0.05);
        lyr.outPoint = Math.min(DUR, tOut + 0.05);
        lyr.transform.scale.setValue([50, 50]);
        kv(lyr.transform.position, [
            [tIn, [255, 1020]], [tIn + 0.35, [255, 985]],
            [tOut - 0.25, [255, 985]], [tOut, [255, 1015]]
        ], 82);
        kv(lyr.transform.opacity, [[tIn, 0], [tIn + 0.28, 100], [tOut - 0.22, 100], [tOut, 0]], 70);
        return lyr;
    }

    function addCursor2D(label, tIn, tOut, startXY, clickXY, clickT) {
        var c = main.layers.add(imp("p19_cursor"));
        c.name = label;
        c.threeDLayer = false;
        c.motionBlur = true;
        c.inPoint = Math.max(0, tIn - 0.05);
        c.outPoint = Math.min(DUR, tOut + 0.05);
        c.transform.anchorPoint.setValue([32, 24]);
        kv(c.transform.position, [[tIn, startXY], [clickT, clickXY], [tOut, clickXY]], 86);
        kv(c.transform.scale, [[clickT - 0.02, [24, 24]], [clickT + 0.08, [19, 19]], [clickT + 0.22, [24, 24]]], 82);
        kv(c.transform.opacity, [[tIn, 0], [tIn + 0.16, 100], [tOut - 0.18, 100], [tOut, 0]], 70);
        return c;
    }

    // =========================================================================
    // BEAT 1 — HOOK (0.00s - 6.44s)
    // =========================================================================
    var b1Title = addPlate("t01_hook_title", "B1_HOOK_TITLE", 0.05, 1.85, [W/2, H/2, 0], 50, [0, 0, 0], 0.28, 0.26, true);
    kv(b1Title.transform.position, [[0.05, [W/2, H/2 + 45, 240]], [0.70, [W/2, H/2, 0]], [1.85, [W/2, H/2 - 20, -150]]], 86);

    var b1Pool = addPlate("p01_pool_hero", "B1_POOL_HERO", 1.55, 4.70, [W/2, 290, 0], 48, [4, 0, 0], 0.32, 0.22, true);
    kv(b1Pool.transform.position, [[1.55, [W/2, 355, 160]], [2.25, [W/2, 290, 0]], [4.70, [W/2, 275, -50]]], 84);

    var fanX = [-650, -325, 0, 325, 650];
    var fanZ = [135, 65, 0, 65, 135];
    var fanYRot = [16, 8, 0, -8, -16];
    var fanYOff = [68, 22, -8, 22, 68];
    for (var fi = 0; fi < 5; fi++) {
        var cT = 1.80 + fi * 0.10;
        var card = addPlate("p02_winner_card_" + (fi + 1), "B1_WIN_CARD_" + (fi + 1), cT, 4.70, [W/2, 690, 180], 39, [6, 0, 0], 0.25, 0.20, true);
        kv(card.transform.position, [
            [cT, [W/2, 745, 240]],
            [cT + 0.65, [W/2 + fanX[fi], 680 + fanYOff[fi], fanZ[fi]]],
            [4.70, [W/2 + fanX[fi] * 1.04, 672 + fanYOff[fi], fanZ[fi] - 35]]
        ], 86);
        kv(card.transform.orientation, [[cT, [10, 0, 0]], [cT + 0.65, [4, fanYRot[fi], 0]]], 84);
    }

    var b1Fracture = addPlate("t02_until_pay", "B1_UNTIL_PAY", 4.62, 6.44, [W/2, H/2, 0], 52, [0, 0, 0], 0.18, 0.22, true);
    kv(b1Fracture.transform.position, [[4.62, [W/2, H/2, 280]], [5.12, [W/2, H/2, 0]], [6.44, [W/2, H/2, -160]]], 86);

    // =========================================================================
    // BEAT 2 — 2019 DM TRAP (6.44s - 26.48s)
    // =========================================================================
    var b2Inbox = addPlate("p03_dm_inbox_closed", "B2_DM_INBOX", 6.44, 11.55, [W/2, H/2, 0], 52, [8, -12, 0], 0.35, 0.25, true);
    kv(b2Inbox.transform.position, [
        [6.44, [W/2 + 90, H/2 + 50, 240]],
        [7.25, [W/2, H/2, 20]],
        [10.45, [W/2 + 120, H/2 + 40, -180]],
        [10.85, [W/2 + 230, H/2 + 55, -260]],
        [11.55, [W/2 + 240, H/2 + 55, -280]]
    ], 82);
    kv(b2Inbox.transform.orientation, [[6.44, [10, -16, 0]], [7.40, [5, -8, 0]], [10.85, [2, -3, 0]]], 80);
    addSpeakerPill("p18_spk_devon", "SPK_DEVON_B2", 6.48, 11.30);

    var b2Imp = addPlate("p04_imposter_dm", "B2_IMPOSTER_DM", 11.45, 16.65, [W/2, H/2, 0], 54, [5, 10, 0], 0.30, 0.20, true);
    kv(b2Imp.transform.position, [[11.45, [W/2 - 80, H/2 + 70, 240]], [12.35, [W/2, H/2, 0]], [16.65, [W/2, H/2 - 10, -120]]], 84);
    kv(b2Imp.transform.orientation, [[11.45, [8, 14, 0]], [12.45, [2, 3, 0]]], 82);
    addSpeakerPill("p18_spk_imposter", "SPK_IMPOSTER_B2", 11.50, 15.25);

    var b2Diff = addPlate("p05_spoof_diff_macro", "B2_SPOOF_DIFF", 16.55, 20.05, [W/2, H/2, 0], 54, [0, 0, 0], 0.22, 0.20, true);
    kv(b2Diff.transform.position, [[16.55, [W/2, H/2, 260]], [17.05, [W/2, H/2, 0]], [18.80, [W/2 + 40, H/2 - 35, -180]], [20.05, [W/2 + 50, H/2 - 40, -210]]], 84);
    addSpeakerPill("p18_spk_devon", "SPK_DEVON_CAUGHT", 15.35, 19.85);

    var c1 = addPlate("p06_chaos_wrong_chain", "B2_WRONG_CHAIN", 20.00, 24.25, [W/2 - 330, 340, 80], 42, [4, 8, 0], 0.22, 0.22, true);
    kv(c1.transform.position, [[20.00, [W/2 - 420, 400, 220]], [20.45, [W/2 - 330, 340, 20]], [24.25, [W/2 - 360, 330, 60]]], 84);

    var c2 = addPlate("p06_chaos_doxxed", "B2_DOXXED", 20.98, 24.25, [W/2 + 320, 480, 40], 42, [4, -8, 0], 0.22, 0.22, true);
    kv(c2.transform.position, [[20.98, [W/2 + 420, 540, 220]], [21.45, [W/2 + 320, 480, 0]], [24.25, [W/2 + 340, 470, 40]]], 84);

    var c3 = addPlate("p06_chaos_ghosted", "B2_GHOSTED", 22.00, 24.25, [W/2, 740, -40], 45, [2, 0, 0], 0.22, 0.22, true);
    kv(c3.transform.position, [[22.00, [W/2, 830, 180]], [22.48, [W/2, 740, -50]], [24.25, [W/2, 730, -80]]], 84);

    var b2Hostile = addPlate("p07_hostile_thread", "B2_HOSTILE_THREAD", 24.15, 26.48, [W/2, H/2, 0], 54, [3, -4, 0], 0.24, 0.08, true);
    kv(b2Hostile.transform.position, [[24.15, [W/2, H/2 + 40, 200]], [24.70, [W/2, H/2, 0]], [26.48, [W/2, H/2, -170]]], 84);

    // =========================================================================
    // BEAT 3 — THESIS & IDENTITY BAR (26.86s - 41.71s)
    // =========================================================================
    var b3Agents = addPlate("t03_ai_agents", "B3_AI_AGENTS", 26.86, 30.50, [W/2, H/2, 0], 50, [0, 0, 0], 0.25, 0.22, true);
    kv(b3Agents.transform.position, [[26.86, [W/2, H/2 + 35, 180]], [27.55, [W/2, H/2, 0]], [30.50, [W/2, H/2, -100]]], 82);

    var b3Stop = addPlate("t04_stop_chasing", "B3_STOP_CHASING", 30.48, 34.45, [W/2, H/2, 0], 50, [0, 0, 0], 0.20, 0.22, true);
    kv(b3Stop.transform.position, [[30.48, [W/2, H/2, 240]], [31.05, [W/2, H/2, 0]], [34.45, [W/2, H/2, -120]]], 85);

    var b3Emb = addPlate("p22_pvium_emblem", "B3_PVIUM_EMBLEM", 34.40, 41.71, [W/2, 245, 0], 42, [0, 0, 0], 0.35, 0.14, true);
    kv(b3Emb.transform.position, [[34.40, [W/2, 290, 160]], [35.15, [W/2, 245, 0]], [41.71, [W/2, 235, -40]]], 84);

    var b3Pay = addPlate("t05_pay_handle", "B3_PAY_HANDLE", 34.50, 41.71, [W/2, 485, 0], 42, [0, 0, 0], 0.32, 0.14, true);
    kv(b3Pay.transform.position, [[34.50, [W/2, 520, 120]], [35.25, [W/2, 485, 0]]], 84);

    var pillDefs = [
        ["p08_pill_x",  36.35, -670],
        ["p08_pill_dc", 36.90, -335],
        ["p08_pill_tg", 37.68,    0],
        ["p08_pill_gh", 38.60,  335],
        ["p08_pill_gm", 39.58,  670]
    ];
    for (var pi = 0; pi < pillDefs.length; pi++) {
        var pn = pillDefs[pi][0], pt = pillDefs[pi][1], px = pillDefs[pi][2];
        var pl = addPlate(pn, "B3_" + pn.toUpperCase(), 35.10, 41.71, [W/2 + px, 775, 60], 43, [4, 0, 0], 0.35, 0.12, false);
        kv(pl.transform.opacity, [[35.10, 0], [35.55, 42], [pt - 0.08, 42], [pt + 0.18, 100], [41.58, 100], [41.71, 0]], 75);
        kv(pl.transform.position, [[35.10, [W/2 + px, 815, 110]], [35.65, [W/2 + px, 775, 60]], [pt - 0.08, [W/2 + px, 775, 60]], [pt + 0.24, [W/2 + px, 750, -55]]], 86);
        kv(pl.transform.scale, [[pt - 0.08, [43, 43, 100]], [pt + 0.24, [50, 50, 100]]], 86);
        addGlassSweep(pl, pt, pt + 0.85, 120, 48, 85);
    }

    // =========================================================================
    // BEAT 4 — 40-SECOND BATCH ESCROW (42.09s - 63.30s) + LIVE ANIMATED CHART!
    // =========================================================================
    var b4Bar = addPlate("p20_codex_prompt_bar", "B4_CODEX_PROMPT", 42.09, 45.32, [W/2, H/2, 0], 54, [4, -4, 0], 0.25, 0.20, true);
    kv(b4Bar.transform.position, [[42.09, [W/2, H/2 + 50, 220]], [42.80, [W/2, H/2, 0]], [45.32, [W/2, H/2 - 20, -140]]], 84);

    var b4Dash1 = addPlate("p09_dashboard_ready", "B4_DASH_READY", 45.20, 49.76, [W/2, H/2 + 20, 40], 48, [9, -12, 0], 0.30, 0.22, true);
    kv(b4Dash1.transform.position, [[45.20, [W/2 + 70, H/2 + 75, 290]], [46.10, [W/2, H/2 + 24, 55]], [48.50, [W/2 - 20, H/2 + 8, -40]], [49.76, [W/2 - 28, H/2 + 4, -65]]], 82);
    kv(b4Dash1.transform.orientation, [[45.20, [12, -16, 0]], [46.30, [6, -9, 0]], [49.70, [3, -4, 0]]], 80);

    var b4TogOff = addPlate("p10_toggle_off", "B4_TOGGLE_OFF", 49.70, 50.55, [W/2, H/2, 0], 58, [4, 0, 0], 0.22, 0.14, true);
    kv(b4TogOff.transform.position, [[49.70, [W/2, H/2 + 40, 220]], [50.20, [W/2, H/2, 0]]], 84);

    var b4TogOn = addPlate("p10_toggle_on", "B4_TOGGLE_ON", 50.42, 52.70, [W/2, H/2, 0], 58, [4, 0, 0], 0.14, 0.20, true);
    kv(b4TogOn.transform.scale, [[50.42, [56, 56, 100]], [50.68, [61, 61, 100]], [52.70, [64, 64, 100]]], 84);
    addCursor2D("B4_CURSOR_TOGGLE", 49.85, 51.35, [1180, 720], [1035, 558], 50.36);

    var b4Sign = addPlate("p09_dashboard_ready", "B4_DASH_SIGN_MACRO", 52.62, 54.42, [W/2 - 390, H/2 - 220, -340], 58, [5, 8, 0], 0.18, 0.20, false);
    kv(b4Sign.transform.position, [[52.62, [W/2 - 260, H/2 - 150, -140]], [53.25, [W/2 - 410, H/2 - 235, -360]], [54.42, [W/2 - 440, H/2 - 250, -420]]], 86);
    addCursor2D("B4_CURSOR_SIGN", 52.75, 54.35, [1540, 960], [1345, 816], 53.36);

    // 4e. LIQUID-GLASS VAULT TABLET + 100% LIVE-ANIMATED CHART CURVE + LIVE 0->100% RING!
    var b4Vault = addPlate("p11_vault_tablet", "B4_VAULT_TABLET", 54.32, 59.45, [W/2, H/2, 60], 47, [9, 8, 0], 0.30, 0.25, true);
    kv(b4Vault.transform.position, [[54.32, [W/2, H/2 + 80, 290]], [55.20, [W/2, H/2 + 10, 65]], [59.45, [W/2, H/2 - 10, -35]]], 84);
    kv(b4Vault.transform.orientation, [[54.32, [12, 10, 0]], [55.60, [5, 4, 0]], [59.45, [3, -5, 0]]], 80);

    // LIVE ANIMATED VAULT EQUITY CURVE (OpenCV-verified pixel-exact inside p11_vault_tablet 2960x1760!)
    // Chart box spans X=265..1819 (center 1042), Y=745..1096 (center 920)
    var liveChart = main.layers.addShape();
    liveChart.name = "VFX_VAULT_LIVE_CHART";
    liveChart.threeDLayer = true;
    liveChart.motionBlur = true;
    liveChart.inPoint = 54.32;
    liveChart.outPoint = 59.45;
    liveChart.parent = b4Vault;
    // CRITICAL AE LAW: Reset local scale to [100,100,100] AFTER parenting so it inherits b4Vault's 47% scale 1:1!
    liveChart.transform.scale.setValue([100, 100, 100]);
    liveChart.transform.orientation.setValue([0, 0, 0]);
    liveChart.transform.position.setValue([1042, 920, -4]);
    var cg = liveChart.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
    var cPathProp = cg.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape");
    var chartShp = new Shape();
    chartShp.vertices = [
        [-750,  150],
        [-470,  120],
        [-190,   42],
        [ 120,  -15],
        [ 440,  -78],
        [ 750, -142]
    ];
    chartShp.inTangents  = [[0,0], [-95, 16], [-105, 24], [-110, 18], [-110, 20], [-115, 18]];
    chartShp.outTangents = [[95,-10], [105,-26], [105,-24], [110,-18], [110,-20], [0,0]];
    chartShp.closed = false;
    cPathProp.setValue(chartShp);
    var cStk = cg.addProperty("ADBE Vector Graphic - Stroke");
    cStk.property("ADBE Vector Stroke Color").setValue([0.36, 0.94, 0.85, 1]);
    cStk.property("ADBE Vector Stroke Width").setValue(8);
    cStk.property("ADBE Vector Stroke Line Cap").setValue(2);
    var cTrim = cg.addProperty("ADBE Vector Filter - Trim");
    kv(cTrim.property("ADBE Vector Trim End"), [[54.65, 0], [57.65, 100]], 78);
    kv(liveChart.transform.opacity, [[54.55, 0], [54.85, 100], [59.15, 100], [59.45, 0]], 70);
    try {
        var cGl = liveChart.property("ADBE Effect Parade").addProperty("ADBE Glo2");
        cGl.property(3).setValue(45);
        cGl.property(4).setValue(1.8);
    } catch (e) {}

    // LIVE ANIMATED 0% -> 100% AUDIT RING (OpenCV-verified dead-center [2345.5, 822.5], diam 342!)
    var liveRing = main.layers.addShape();
    liveRing.name = "VFX_VAULT_LIVE_RING";
    liveRing.threeDLayer = true;
    liveRing.motionBlur = true;
    liveRing.inPoint = 54.32;
    liveRing.outPoint = 59.45;
    liveRing.parent = b4Vault;
    // CRITICAL AE LAW: Reset local scale to [100,100,100] AFTER parenting so it inherits b4Vault's 47% scale 1:1!
    liveRing.transform.scale.setValue([100, 100, 100]);
    liveRing.transform.orientation.setValue([0, 0, 0]);
    liveRing.transform.position.setValue([2345.5, 822.5, -4]);
    var rg = liveRing.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
    var rEll = rg.addProperty("ADBE Vector Shape - Ellipse");
    rEll.property("ADBE Vector Ellipse Size").setValue([342, 342]);
    var rStk = rg.addProperty("ADBE Vector Graphic - Stroke");
    rStk.property("ADBE Vector Stroke Color").setValue([0.18, 0.86, 0.76, 1]);
    rStk.property("ADBE Vector Stroke Width").setValue(26);
    rStk.property("ADBE Vector Stroke Line Cap").setValue(2);
    var rTrim = rg.addProperty("ADBE Vector Filter - Trim");
    kv(rTrim.property("ADBE Vector Trim End"), [[54.90, 0], [57.95, 100]], 82);
    kv(liveRing.transform.opacity, [[54.65, 0], [54.95, 100], [59.15, 100], [59.45, 0]], 70);
    try {
        var rGl = liveRing.property("ADBE Effect Parade").addProperty("ADBE Glo2");
        rGl.property(3).setValue(36);
        rGl.property(4).setValue(1.5);
    } catch (e) {}

    // 4f. Funded Dashboard + Devon Confirmation
    var b4Funded = addPlate("p09_dashboard_funded", "B4_DASH_FUNDED", 59.35, 63.38, [W/2, H/2 + 22, 0], 49, [6, -6, 0], 0.25, 0.22, true);
    kv(b4Funded.transform.position, [[59.35, [W/2 - 60, H/2 + 45, 180]], [60.15, [W/2, H/2 + 20, 0]], [63.38, [W/2 + 30, H/2 + 10, -100]]], 84);
    addSpeakerPill("p18_spk_devon", "SPK_DEVON_FUNDED", 59.42, 63.20);

    // =========================================================================
    // BEAT 5 — OAUTH IMPOSTER INTERCEPT (63.47s - 71.97s)
    // =========================================================================
    var b5Try = addPlate("p12_oauth_imposter_try", "B5_OAUTH_TRY", 63.47, 66.15, [W/2, H/2, 0], 54, [5, -6, 0], 0.24, 0.10, true);
    kv(b5Try.transform.position, [[63.47, [W/2, H/2 + 40, 200]], [64.15, [W/2, H/2, 0]], [66.15, [W/2, H/2, -90]]], 84);
    addSpeakerPill("p18_spk_imposter", "SPK_IMPOSTER_B5", 63.50, 66.05);

    var b5Blk = addPlate("p12_oauth_imposter_blocked", "B5_OAUTH_BLOCKED", 66.08, 71.97, [W/2, H/2, 0], 56, [0, 0, 0], 0.08, 0.24, true);
    kv(b5Blk.transform.position, [
        [66.08, [W/2, H/2, -160]], [66.22, [W/2 - 18, H/2 + 6, -30]],
        [66.38, [W/2 + 10, H/2 - 4, 0]], [66.58, [W/2, H/2, 0]], [71.97, [W/2, H/2, -110]]
    ], 82);

    // =========================================================================
    // BEAT 6 — CHLOE 1-CLICK PRIVATE CLAIM (72.11s - 84.60s)
    // =========================================================================
    var b6OAuth = addPlate("p13_chloe_oauth", "B6_CHLOE_OAUTH", 72.11, 76.62, [W/2, H/2, 0], 54, [4, 6, 0], 0.25, 0.22, true);
    kv(b6OAuth.transform.position, [[72.11, [W/2, H/2 + 50, 220]], [72.85, [W/2, H/2, 0]], [76.62, [W/2, H/2, -100]]], 84);
    kv(b6OAuth.transform.orientation, [[72.11, [7, 10, 0]], [73.00, [2, 3, 0]]], 82);
    addCursor2D("B6_CURSOR_CLAIM", 72.55, 74.60, [1510, 840], [1375, 678], 73.18);

    // Liquid-Glass Side-by-Side Payout Cards with sequential CC Light Sweep!
    var b6Wal = addPlate("p14_payout_wallet", "B6_PAYOUT_WALLET", 76.55, 80.55, [W/2 - 360, H/2, 20], 58, [4, 9, 0], 0.24, 0.22, true);
    kv(b6Wal.transform.position, [[76.55, [W/2 - 440, H/2 + 60, 220]], [77.05, [W/2 - 360, H/2, -75]], [78.35, [W/2 - 370, H/2, 20]], [80.55, [W/2 - 380, H/2, 40]]], 85);

    var b6Bnk = addPlate("p14_payout_bank", "B6_PAYOUT_BANK", 76.65, 80.55, [W/2 + 360, H/2, 40], 58, [4, -9, 0], 0.24, 0.22, false);
    kv(b6Bnk.transform.position, [[76.65, [W/2 + 440, H/2 + 60, 220]], [77.20, [W/2 + 360, H/2, 30]], [78.40, [W/2 + 360, H/2, -75]], [80.55, [W/2 + 360, H/2, -90]]], 85);
    addGlassSweep(b6Bnk, 78.30, 79.80, 170, 44, 84);

    var b6Set = addPlate("p15_chloe_settled", "B6_CHLOE_SETTLED", 80.48, 84.62, [W/2, H/2, 0], 55, [3, -3, 0], 0.25, 0.22, true);
    kv(b6Set.transform.position, [[80.48, [W/2, H/2 + 55, 220]], [81.20, [W/2, H/2, 0]], [84.62, [W/2, H/2, -90]]], 84);
    addSpeakerPill("p18_spk_chloe", "SPK_CHLOE_B6", 80.52, 84.45);

    // =========================================================================
    // BEAT 7 — AUTO-REFUND DAY 7 (84.76s - 92.23s)
    // =========================================================================
    var b7Ref = addPlate("p16_refund_expired", "B7_AUTO_REFUND", 84.76, 92.23, [W/2, H/2, 0], 54, [6, 6, 0], 0.28, 0.10, true);
    kv(b7Ref.transform.position, [[84.76, [W/2, H/2 + 65, 220]], [85.55, [W/2, H/2, 0]], [89.25, [W/2, H/2 - 25, -130]], [92.23, [W/2, H/2 - 30, -160]]], 84);
    kv(b7Ref.transform.orientation, [[84.76, [9, 9, 0]], [86.00, [3, 2, 0]], [89.40, [0, 0, 0]]], 82);

    // =========================================================================
    // BEAT 8 — LIQUID-GLASS KEYCAPS + OFFICIAL PVIUM FINALE (92.61s - 103.85s)
    // =========================================================================
    var keycaps = [
        ["p17_keycap_drop",  92.62, 93.62],
        ["p17_keycap_lock",  93.58, 94.58],
        ["p17_keycap_claim", 94.54, 95.62]
    ];
    for (var ki = 0; ki < keycaps.length; ki++) {
        var kn = keycaps[ki][0], kt0 = keycaps[ki][1], kt1 = keycaps[ki][2];
        var kl = addPlate(kn, "B8_" + kn.toUpperCase(), kt0, kt1, [W/2, H/2, 0], 56, [0, 0, 0], 0.10, 0.10, true);
        kv(kl.transform.position, [[kt0, [W/2, H/2 + 24, 190]], [kt0 + 0.22, [W/2, H/2, 0]], [kt1, [W/2, H/2 - 12, -130]]], 86);
    }

    var b8Cmp = addPlate("t07_compare_finale", "B8_COMPARE_FINALE", 95.55, 97.62, [W/2, H/2, 0], 50, [0, 0, 0], 0.20, 0.20, true);
    kv(b8Cmp.transform.position, [[95.55, [W/2, H/2 + 30, 180]], [96.15, [W/2, H/2, 0]], [97.62, [W/2, H/2, -100]]], 84);

    var b8Logo = addPlate("p21_pvium_lockup", "B8_PVIUM_FINAL_LOCKUP", 97.55, DUR, [W/2, H/2, 0], 54, [0, 0, 0], 0.45, 0.45, true);
    kv(b8Logo.transform.position, [[97.55, [W/2, H/2 + 35, 220]], [98.80, [W/2, H/2, 0]], [103.85, [W/2, H/2, -55]]], 84);

    // =========================================================================
    // CINEMA FINISHING ADJUSTMENT LAYER (Subtle 35mm Film Grain + Vignette)
    // =========================================================================
    var adj = main.layers.addSolid([1, 1, 1], "VFX_CINEMA_FINISH", W, H, 1.0, DUR);
    adj.adjustmentLayer = true;
    try {
        var n2 = adj.property("ADBE Effect Parade").addProperty("ADBE Noise2");
        n2.property(1).setValue(1.8); // Subtle 35mm organic grain
    } catch (e) {}
    try {
        var vig = adj.property("ADBE Effect Parade").addProperty("CC Vignette");
        vig.property(1).setValue(24);
    } catch (e) {}

    // =========================================================================
    // MASTER 3D CAMERA RIG (Bart_VFX Parented Local-Space [0,0,Z] + Optical DOF)
    // =========================================================================
    var camBase = main.layers.addNull();
    camBase.name = "CAM_CTRL_BASE";
    camBase.threeDLayer = true;
    camBase.transform.position.setValue([W / 2, H / 2, 0]);

    var camMove = main.layers.addNull();
    camMove.name = "CAM_CTRL_MOVE";
    camMove.threeDLayer = true;
    camMove.parent = camBase;
    kv(camMove.transform.position, [
        [0.0,   [0, 0, 0]], [4.5,   [0, 0, -45]], [6.44,  [0, 0, 20]],
        [11.4,  [-15, 0, -40]], [16.6,  [10, 0, -20]], [20.0,  [0, 0, 15]],
        [26.48, [0, 0, -45]], [26.86, [0, 0, 10]], [34.5,  [0, 0, 0]],
        [41.71, [0, 0, -35]], [42.09, [0, 0, 15]], [49.7,  [0, 0, -30]],
        [54.3,  [0, 0, 10]], [59.4,  [0, 0, -25]], [63.47, [0, 0, 15]],
        [72.11, [0, 0, 10]], [84.76, [0, 0, 15]], [92.61, [0, 0, 0]],
        [97.55, [0, 0, 25]], [103.85,[0, 0, -20]]
    ], 78);

    var cam = main.layers.addCamera("MAIN_3D_CAM", [W / 2, H / 2]);
    cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT;
    cam.parent = camMove;
    cam.transform.position.setValue([0, 0, -1777.78]);
    var camOpt = cam.property("ADBE Camera Options Group");
    camOpt.property("ADBE Camera Zoom").setValue(1777.78);
    camOpt.property("ADBE Camera Depth of Field").setValue(1);
    camOpt.property("ADBE Camera Focus Distance").setValue(1777.78);
    camOpt.property("ADBE Camera Aperture").setValue(48);
    camOpt.property("ADBE Camera Blur Level").setValue(100);

    main.openInViewer();
    var outFile = new File(PROJ_OUT);
    if (!outFile.parent.exists) outFile.parent.create();
    proj.save(outFile);
})();
