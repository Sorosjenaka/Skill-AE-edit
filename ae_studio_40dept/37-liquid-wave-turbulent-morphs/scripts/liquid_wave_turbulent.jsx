// ============================================================================
// AE_STUDIO_40DEPT — Department 37: Liquid Waves, Ribbons & Turbulent Morphs
// DNA: STUDIO.X (V7_qKJ9onM0, pwLOUTf503o), Bart_VFX (VUbcW_Y2dKM)
//
// 100% GPU CUDA SAFE (ZERO `ADBE Fractal Noise`!):
//   - createOrganicLiquidRibbon(): Flowing translucent silk/aurora liquid
//     ribbon powered by `ADBE 4ColorGradient` + `ADBE Wave Warp` + `ADBE
//     Turbulent Displace` (smooth continuous liquid motion!).
//   - applyTurbulentLiquidTransition(): Organic ripple/water morph distortion
//     peaking smoothly across a cut (`ADBE Turbulent Displace` Amount 0->85->0).
//   - applyElasticRibbonBend(): Organic elastic whip bend using native
//     `CC Bend It` (ideal for banners, cards, stalks, and paper peel curves!).
//   - createModernSaaSAuroraMesh(): Living 4-color silk mesh backdrop warped
//     with slow `ADBE Wave Warp` + `ADBE Turbulent Displace` (STUDIO.X V7_qKJ9onM0).
// ============================================================================

(function (S) {
    S.LiquidWaves = {};

    // 1. Flowing Organic Silk / Liquid Ribbon (Wave Warp + Turbulent Displace)
    S.LiquidWaves.createOrganicLiquidRibbon = function (comp, opts) {
        var o = opts || {};
        var accent = o.accentColor || S.tokens.palette.defaultSceneAccent;
        var inT = (o.inPoint !== undefined) ? o.inPoint : 0;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.56;

        var rib = comp.layers.addShape();
        rib.name = o.name || "LIQUID_ORGANIC_RIBBON";
        rib.blendingMode = BlendingMode.SCREEN;
        rib.inPoint = inT;
        rib.outPoint = outT;
        rib.transform.position.setValue([comp.width * 0.5, cy]);
        rib.transform.opacity.setValue(o.opacity || 44);

        var grp = rib.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vecs = grp.property("ADBE Vectors Group");
        var rc = vecs.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(rc, "ADBE Vector Rect Size", [comp.width * 1.28, o.ribbonHeight || 110], "ribSz");
        S.safeSet(rc, "ADBE Vector Rect Roundness", 55, "ribRnd");
        var fl = vecs.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(fl, "ADBE Vector Fill Color", S.safeColor(accent), "ribCol");

        // Smooth continuous sinusoidal Wave Warp
        var ww = S.addEffect(rib, "ADBE Wave Warp", "Liquid_Wave_Flow");
        S.safeSet(ww, "ADBE Wave Warp-0001", 1, "waveSine");
        S.safeSet(ww, "ADBE Wave Warp-0002", o.waveHeight || 52, "waveHeight");
        S.safeSet(ww, "ADBE Wave Warp-0003", o.waveWidth || 420, "waveWidth");
        S.safeSet(ww, "ADBE Wave Warp-0004", 90, "directionHoriz");
        S.safeSet(ww, "ADBE Wave Warp-0005", o.waveSpeed || 0.65, "waveSpeed");

        // Subtle organic Turbulent Displace
        var td = S.addEffect(rib, "ADBE Turbulent Displace", "Liquid_Silk_Turbulence");
        S.safeSet(td, "ADBE Turbulent Displace-0002", o.turbAmount || 34, "amount");
        S.safeSet(td, "ADBE Turbulent Displace-0003", o.turbSize || 160, "size");
        var ev = td.property("ADBE Turbulent Displace-0006");
        if (ev) ev.expression = "time * 38;";

        var gb = S.addEffect(rib, "ADBE Gaussian Blur 2", "Liquid_Soft_Bloom");
        S.safeSet(gb, "ADBE Gaussian Blur 2-0001", o.blurPx || 42, "blur");

        S.log("[Dept37-LiquidWaves] Built Flowing Organic Liquid Ribbon (" + accent + ")");
        return rib;
    };

    // 2. Turbulent Liquid Morph Distortion Burst Across a Cut
    S.LiquidWaves.applyTurbulentLiquidTransition = function (comp, tCut, opts) {
        var o = opts || {};
        var lead = (o.leadSec !== undefined) ? o.leadSec : 0.28;
        var tail = (o.tailSec !== undefined) ? o.tailSec : 0.34;
        var adj = comp.layers.addSolid([1, 1, 1], "VFX_LIQUID_TURB_TRANS", comp.width, comp.height, 1.0, comp.duration);
        adj.adjustmentLayer = true;
        adj.inPoint = Math.max(0, tCut - lead);
        adj.outPoint = Math.min(comp.duration, tCut + tail);

        var mt = S.addEffect(adj, "ADBE Tile", "LiquidTrans_EdgeSafe");
        S.safeSet(mt, "ADBE Tile-0004", 220, "outW");
        S.safeSet(mt, "ADBE Tile-0005", 220, "outH");
        S.safeSet(mt, "ADBE Tile-0006", 1, "mirrorEdges");

        var td = S.addEffect(adj, "ADBE Turbulent Displace", "Liquid_Morph_Warp");
        S.safeSet(td, "ADBE Turbulent Displace-0003", o.size || 95, "size");
        var amt = td.property("ADBE Turbulent Displace-0002");
        if (amt) {
            amt.setValueAtTime(tCut - lead, 0);
            amt.setValueAtTime(tCut, o.peakAmount || 85);
            amt.setValueAtTime(tCut + tail, 0);
            S.applyStudioEase(amt, "bart_mid_whip");
        }
        var ev = td.property("ADBE Turbulent Displace-0006");
        if (ev) {
            ev.setValueAtTime(tCut - lead, 0);
            ev.setValueAtTime(tCut + tail, 260);
            S.applyStudioEase(ev, "studio");
        }
        S.log("[Dept37-LiquidWaves] Added Turbulent Liquid Transition at t=" + tCut.toFixed(2) + "s");
        return adj;
    };

    // 3. Elastic Organic Whip Bend (`CC Bend It` — Banners, UI Strips & Paper Peel)
    S.LiquidWaves.applyElasticRibbonBend = function (layer, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.72;
        var r = S.measureLayerRect(layer, tStart + 0.05);
        var bend = S.addEffect(layer, "CC Bend It", "Organic_Elastic_Bend");
        // Start pin at bottom center, End pin at top center
        S.safeSet(bend, "CC Bend It-0002", [r.centerX, r.top + r.height], "startPin");
        S.safeSet(bend, "CC Bend It-0003", [r.centerX, r.top], "endPin");
        S.safeSet(bend, "CC Bend It-0004", 2, "renderExtended"); // Prevents clipping!

        var bAmt = bend.property("CC Bend It-0001");
        if (bAmt) {
            bAmt.setValueAtTime(tStart, o.startBend || 65);
            bAmt.setValueAtTime(tStart + dur * 0.55, -(o.overshootBend || 14));
            bAmt.setValueAtTime(tStart + dur, 0);
            S.applyStudioEase(bAmt, "bart_left_peak");
        }
        S.log("[Dept37-LiquidWaves] Applied CC Bend It elastic curve on '" + layer.name + "'");
        return bend;
    };

    // 4. Modern Living SaaS Aurora Gradient Mesh (STUDIO.X V7_qKJ9onM0 — 100% GPU Safe!)
    S.LiquidWaves.createModernSaaSAuroraMesh = function (comp, opts) {
        var o = opts || {};
        var accent = o.accentColor || S.tokens.palette.defaultSceneAccent;
        var secondary = o.secondaryColor || "violet";
        var bg = comp.layers.addSolid(S.safeColor("obsidianDeep"), o.name || "BG_SAAS_AURORA_MESH", comp.width, comp.height, 1.0, comp.duration);
        bg.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
        bg.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        var g4 = S.addEffect(bg, "ADBE 4ColorGradient", "Aurora_4Color_Base");
        S.safeSet(g4, "ADBE 4ColorGradient-0002", S.safeColorRGBA("obsidianDeep"), "c1");
        S.safeSet(g4, "ADBE 4ColorGradient-0004", S.safeColorRGBA(accent), "c2");
        S.safeSet(g4, "ADBE 4ColorGradient-0006", S.safeColorRGBA(secondary), "c3");
        S.safeSet(g4, "ADBE 4ColorGradient-0008", S.safeColorRGBA("obsidianSurface"), "c4");
        S.safeSet(g4, "ADBE 4ColorGradient-0009", 62, "blend");

        // Gently orbit gradient anchors so background breathes organically (anti dead-frame!)
        var p2 = g4.property("ADBE 4ColorGradient-0003");
        var p3 = g4.property("ADBE 4ColorGradient-0005");
        if (p2) p2.expression = "[thisComp.width * 0.75 + Math.sin(time * 0.7) * 260, thisComp.height * 0.25 + Math.cos(time * 0.5) * 140];";
        if (p3) p3.expression = "[thisComp.width * 0.25 + Math.cos(time * 0.6) * 240, thisComp.height * 0.78 + Math.sin(time * 0.45) * 130];";

        var td = S.addEffect(bg, "ADBE Turbulent Displace", "Aurora_Silk_Flow");
        S.safeSet(td, "ADBE Turbulent Displace-0002", 75, "amt");
        S.safeSet(td, "ADBE Turbulent Displace-0003", 380, "size");
        var ev = td.property("ADBE Turbulent Displace-0006");
        if (ev) ev.expression = "time * 24;";

        // Keep dark obsidian elegance (opacity 34% over dark comp bg!)
        bg.transform.opacity.setValue(o.opacity || 34);
        S.log("[Dept37-LiquidWaves] Built Modern SaaS Aurora Mesh (" + accent + " + " + secondary + ")");
        return bg;
    };

})(AEStudio);
