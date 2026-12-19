// ============================================================================
// AE_STUDIO_40DEPT — Department 36: Cyber Glitch, HUD & Procedural Displacement
// DNA: jayd3nfx (7XEi5eG33aY), STUDIO.X (Nm1TgUxa_MI), SonduckFilm (dSXU3P-m-2k)
//
// 100% GPU CUDA SAFE — ZERO `ADBE Fractal Noise`!
//   Builds procedural blocky Displacement Maps using pure vector Shape Bars +
//   `ADBE Mosaic` inside an isolated Pre-Comp so VRAM NEVER corrupts!
//
// Provides:
//   - addProceduralDisplacementGlitch(): Short high-impact horizontal RGB/block
//     displacement glitch burst (`ADBE Displacement Map` driven by vector map).
//   - addCRTScanlinesOverlay(): Crisp procedural scanlines (`ADBE Venetian Blinds`)
//     for cyber / archival terminal / anime monitor aesthetics.
//   - applyMosaicPixelReveal(): Retro-futuristic blocky `ADBE Mosaic` reveal
//     (coarse blocks -> razor sharp 1080p, DNA: STUDIO.X Nm1TgUxa_MI).
//   - createSciFiHUDReticle(): Rotating concentric geometric vector HUD target
//     reticle + corner framing brackets (ZERO emojis, 100% crisp vectors!).
// ============================================================================

(function (S) {
    S.CyberGlitch = {};

    // 1. GPU-Safe Procedural Digital Displacement Glitch Burst (ZERO ADBE Fractal Noise!)
    S.CyberGlitch.addProceduralDisplacementGlitch = function (comp, tPeak, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.28;
        var t0 = Math.max(0, tPeak - dur * 0.45);
        var t1 = Math.min(comp.duration, tPeak + dur * 0.55);

        // Build procedural vector glitch map Pre-Comp (gray neutral 50% + white/black horizontal bars!)
        var mapComp = app.project.items.addComp(
            "GLITCH_MAP_" + Math.round(tPeak * 100),
            comp.width, comp.height, 1.0, comp.duration, comp.frameRate
        );
        var neutralBg = mapComp.layers.addSolid([0.5, 0.5, 0.5], "NEUTRAL_50_GRAY", comp.width, comp.height, 1.0, comp.duration);
        var barCount = 12;
        for (var i = 0; i < barCount; i++) {
            var bH = Math.round(14 + ((i * 37) % 68));
            var bW = Math.round(comp.width * (0.35 + ((i * 23) % 60) / 100.0));
            var isBright = (i % 2 === 0);
            var bar = mapComp.layers.addSolid(isBright ? [0.95, 0.95, 0.95] : [0.05, 0.05, 0.05], "GLITCH_BAR_" + i, bW, bH, 1.0, comp.duration);
            var baseY = Math.round((comp.height / barCount) * (i + 0.5));
            bar.transform.position.expression =
                "posterizeTime(18); [random(0, thisComp.width), " + baseY + " + random(-45, 45)];";
        }

        // Hidden Map Layer in Master Comp
        var mapLyr = comp.layers.add(mapComp);
        mapLyr.name = "MAP_GLITCH_DISPLACE_HIDDEN";
        mapLyr.enabled = false;
        mapLyr.inPoint = t0;
        mapLyr.outPoint = t1;

        // Glitch Adjustment Layer driven by mapLyr
        var adj = comp.layers.addSolid([1, 1, 1], "VFX_CYBER_GLITCH_BURST", comp.width, comp.height, 1.0, comp.duration);
        adj.adjustmentLayer = true;
        adj.inPoint = t0;
        adj.outPoint = t1;
        adj.moveBefore(mapLyr);

        var mt = S.addEffect(adj, "ADBE Tile", "Glitch_EdgeSafe_Tile");
        S.safeSet(mt, "ADBE Tile-0004", 220, "outW");
        S.safeSet(mt, "ADBE Tile-0005", 220, "outH");
        S.safeSet(mt, "ADBE Tile-0006", 1, "mirrorEdges");

        var dm = S.addEffect(adj, "ADBE Displacement Map", "Glitch_Block_Displace");
        S.safeSet(dm, "ADBE Displacement Map-0001", mapLyr.index, "mapLayerIdx");
        S.safeSet(dm, "ADBE Displacement Map-0002", 5, "useLuminanceH");
        S.safeSet(dm, "ADBE Displacement Map-0004", 5, "useLuminanceV");
        var maxH = dm.property("ADBE Displacement Map-0003");
        var maxV = dm.property("ADBE Displacement Map-0005");
        if (maxH) {
            maxH.setValueAtTime(t0, 0);
            maxH.setValueAtTime(tPeak, o.maxHorizontalPx || 85);
            maxH.setValueAtTime(t1, 0);
            S.applyStudioEase(maxH, "whip");
        }
        if (maxV) {
            maxV.setValueAtTime(t0, 0);
            maxV.setValueAtTime(tPeak, o.maxVerticalPx || 12);
            maxV.setValueAtTime(t1, 0);
            S.applyStudioEase(maxV, "whip");
        }

        S.log("[Dept36-CyberGlitch] Added GPU-safe Procedural Displacement Glitch at t=" + tPeak.toFixed(2) + "s");
        return { adjLayer: adj, mapLayer: mapLyr, mapComp: mapComp };
    };

    // 2. Crisp CRT Scanlines Overlay (`ADBE Venetian Blinds`)
    S.CyberGlitch.addCRTScanlinesOverlay = function (comp, opts) {
        var o = opts || {};
        var scan = comp.layers.addSolid(S.safeColor("obsidianDeep"), o.name || "HUD_CRT_SCANLINES", comp.width, comp.height, 1.0, comp.duration);
        scan.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
        scan.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        scan.blendingMode = BlendingMode.MULTIPLY;
        scan.transform.opacity.setValue(o.opacity || 22);

        var vb = S.addEffect(scan, "ADBE Venetian Blinds", "CRT_Scanlines");
        S.safeSet(vb, "ADBE Venetian Blinds-0001", 50, "completion50");
        S.safeSet(vb, "ADBE Venetian Blinds-0002", 90, "horizontalLines");
        S.safeSet(vb, "ADBE Venetian Blinds-0003", o.lineSpacingPx || 6, "width");
        S.safeSet(vb, "ADBE Venetian Blinds-0004", 1, "feather");

        S.log("[Dept36-CyberGlitch] Added CRT Scanlines Overlay (spacing=" + (o.lineSpacingPx || 6) + "px)");
        return scan;
    };

    // 3. Pixel-Scan / Mosaic Block Reveal (STUDIO.X Nm1TgUxa_MI)
    S.CyberGlitch.applyMosaicPixelReveal = function (layer, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.48;
        var mos = S.addEffect(layer, "ADBE Mosaic", "Pixel_Scan_Reveal");
        var hBlk = mos.property("ADBE Mosaic-0001");
        var vBlk = mos.property("ADBE Mosaic-0002");
        if (hBlk && vBlk) {
            hBlk.setValueAtTime(tStart, o.startBlocksH || 16);
            hBlk.setValueAtTime(tStart + dur, 1920);
            vBlk.setValueAtTime(tStart, o.startBlocksV || 9);
            vBlk.setValueAtTime(tStart + dur, 1080);
            S.applyStudioEase(hBlk, "bart_left_peak");
            S.applyStudioEase(vBlk, "bart_left_peak");
        }
        S.safeSet(mos, "ADBE Mosaic-0003", 1, "sharpColors");
        S.log("[Dept36-CyberGlitch] Applied Mosaic Pixel Reveal on '" + layer.name + "'");
        return mos;
    };

    // 4. Sci-Fi Rotating Geometric HUD Reticle + Corner Framing Brackets (SonduckFilm dSXU3P-m-2k)
    S.CyberGlitch.createSciFiHUDReticle = function (comp, opts) {
        var o = opts || {};
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;
        var radius = o.radius || 210;
        var accent = o.accentColor || S.tokens.palette.defaultSceneAccent;
        var inT = (o.inPoint !== undefined) ? o.inPoint : 0;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        var hud = comp.layers.addShape();
        hud.name = o.name || "SCIFI_HUD_RETICLE";
        hud.threeDLayer = (o.threeD !== false);
        hud.blendingMode = BlendingMode.SCREEN;
        hud.inPoint = inT;
        hud.outPoint = outT;
        hud.transform.position.setValue([cx, cy, o.z || -10]);
        hud.transform.opacity.setValue(o.opacity || 65);

        var rootV = hud.property("ADBE Root Vectors Group");

        // Outer Dashed Orbit Ring
        var outerG = rootV.addProperty("ADBE Vector Group");
        outerG.name = "Outer_Ring";
        var oV = outerG.property("ADBE Vectors Group");
        var oEll = oV.addProperty("ADBE Vector Shape - Ellipse");
        S.safeSet(oEll, "ADBE Vector Ellipse Size", [radius * 2, radius * 2], "oSz");
        var oSt = oV.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(oSt, "ADBE Vector Stroke Color", S.safeColor(accent), "oCol");
        S.safeSet(oSt, "ADBE Vector Stroke Width", 2.0, "oW");
        var oTr = oV.addProperty("ADBE Vector Filter - Trim");
        S.safeSet(oTr, "ADBE Vector Trim Start", 12, "oTrimS");
        S.safeSet(oTr, "ADBE Vector Trim End", 82, "oTrimE");
        outerG.property("ADBE Vector Transform Group").property("ADBE Vector Rotation").expression = "time * 28;";

        // Inner Counter-Rotating Precision Ring
        var innerG = rootV.addProperty("ADBE Vector Group");
        innerG.name = "Inner_Ring";
        var iV = innerG.property("ADBE Vectors Group");
        var iEll = iV.addProperty("ADBE Vector Shape - Ellipse");
        S.safeSet(iEll, "ADBE Vector Ellipse Size", [radius * 1.45, radius * 1.45], "iSz");
        var iSt = iV.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(iSt, "ADBE Vector Stroke Color", S.safeColor("offWhite"), "iCol");
        S.safeSet(iSt, "ADBE Vector Stroke Width", 1.4, "iW");
        S.safeSet(iSt, "ADBE Vector Stroke Opacity", 55, "iOp");
        var iTr = iV.addProperty("ADBE Vector Filter - Trim");
        S.safeSet(iTr, "ADBE Vector Trim Start", 20, "iTrimS");
        S.safeSet(iTr, "ADBE Vector Trim End", 64, "iTrimE");
        innerG.property("ADBE Vector Transform Group").property("ADBE Vector Rotation").expression = "-time * 42;";

        // Crosshair Ticks (4 cardinal vector ticks)
        var ticksG = rootV.addProperty("ADBE Vector Group");
        ticksG.name = "Cardinal_Ticks";
        var tV = ticksG.property("ADBE Vectors Group");
        var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        for (var d = 0; d < 4; d++) {
            var p = tV.addProperty("ADBE Vector Shape - Group");
            var sh = new Shape();
            sh.vertices = [
                [dirs[d][0] * (radius * 0.86), dirs[d][1] * (radius * 0.86)],
                [dirs[d][0] * (radius * 1.12), dirs[d][1] * (radius * 1.12)]
            ];
            sh.closed = false;
            p.property("ADBE Vector Shape").setValue(sh);
        }
        var tSt = tV.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(tSt, "ADBE Vector Stroke Color", S.safeColor(accent), "tCol");
        S.safeSet(tSt, "ADBE Vector Stroke Width", 2.2, "tW");

        S.log("[Dept36-CyberGlitch] Built Sci-Fi Rotating HUD Reticle (r=" + radius + "px)");
        return hud;
    };

    // SMART-MERGE UPGRADE (Prince Tutorials `FSSn4qT_Rog`): Paper/grunge texture displacement bridge
    // Reuses Dept 84 `createProceduralGrungeMapComp()` (defaults to GPU-safe mode unless MODE_ANALOG_GRUNGE_FILM!)
    S.CyberGlitch.addAnalogGrungeDisplacement = function (comp, targetLayer, opts) {
        var o = opts || {};
        if (!S.deptsLoaded["84"]) S.loadDept("84");
        var mapComp = S.AnalogGrunge.createProceduralGrungeMapComp(comp, {
            name: o.mapName || ("GRUNGE_DISP_MAP_" + comp.numLayers),
            proceduralMode: o.proceduralMode || "gpu_safe_vector",
            boilFps: o.boilFps || 8
        });
        var mapLyr = comp.layers.add(mapComp);
        mapLyr.name = "MAP_ANALOG_GRUNGE_HIDDEN";
        mapLyr.enabled = false;
        mapLyr.moveAfter(targetLayer);

        var dm = S.addEffect(targetLayer, "ADBE Displacement Map", "Analog_Grunge_Displace");
        S.safeSet(dm, "ADBE Displacement Map-0001", mapLyr.index, "mapIdx");
        S.safeSet(dm, "ADBE Displacement Map-0002", 5, "lumaH");
        S.safeSet(dm, "ADBE Displacement Map-0004", 5, "lumaV");
        S.safeSet(dm, "ADBE Displacement Map-0003", o.maxHorizontalPx !== undefined ? o.maxHorizontalPx : 20, "maxH");
        S.safeSet(dm, "ADBE Displacement Map-0005", o.maxVerticalPx !== undefined ? o.maxVerticalPx : 20, "maxV");
        return { displacement: dm, mapLayer: mapLyr, mapComp: mapComp };
    };

})(AEStudio);
