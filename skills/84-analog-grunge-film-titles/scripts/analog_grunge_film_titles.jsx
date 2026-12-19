// ============================================================================
// AE_STUDIO_85DEPT — Department 84: Distressed Analog Film Grungy Titles
// DNA: Prince Tutorials (`FSSn4qT_Rog` — 240K views, 23 chapters, transcript verified)
//      NOTE: Raw MP4 returned HTTP 403; built from full 288-line transcript + thumb.
//
// 100% No-Plugin Zero-Missing-Asset ES3 ExtendScript | 30 fps Master + 8-12fps Posterize
// Provides:
//   - createProceduralGrungeMapComp(comp, opts) — Multi-stack paper/grunge/dust generator
//       * proceduralMode: "fractal_isolated" (ADBE Fractal Noise w/ posterizeTime(8); random(0,3600)
//         + Turbulent Displace, strictly opt-in inside isolated precomp under MODE_ANALOG_GRUNGE_FILM!)
//       * proceduralMode: "gpu_safe_vector" (ZERO ADBE Fractal Noise; CUDA 100% safe!)
//   - buildDistressedBrushStroke(comp, opts) — 258px crimson stroke, dual Roughen + dual Turb Displace
//   - buildDistressedTitleScene(comp, opts) — Full analog title stack (Paper BG, Typewriter+Wiggly,
//       Luma Matte + Displacement Map, looping 4f texture, dust Multiply/Screen, grain Overlay,
//       gate jitter wiggle, exposure flicker, dual-mask vignette, Sharpen 20, Posterize 12, Lens Blur pop)
// ============================================================================

(function (S) {
    S.AnalogGrunge = {};

    function _fxProp(fx, matchName, fallbackName) {
        if (!fx) return null;
        var p = null;
        try { p = fx.property(matchName); } catch (e1) {}
        if (!p && fallbackName) {
            try { p = fx.property(fallbackName); } catch (e2) {}
        }
        return p;
    }

    function _setFx(fx, matchName, fallbackName, val) {
        var p = _fxProp(fx, matchName, fallbackName);
        if (p) {
            try { p.setValue(val); } catch (e) {}
        }
        return p;
    }

    function _addEffectSafe(layer, candidates, customName, fxOpts) {
        for (var i = 0; i < candidates.length; i++) {
            try {
                return S.addEffect(layer, candidates[i], customName, fxOpts);
            } catch (e) {}
        }
        S.log("[Dept84-WARN] Effect unavailable: " + candidates.join(", "));
        return null;
    }

    function _setLumaMatte(targetLayer, matteLayer) {
        try {
            targetLayer.setTrackMatte(matteLayer, TrackMatteType.LUMA);
        } catch (e) {
            matteLayer.moveBefore(targetLayer);
            targetLayer.trackMatteType = TrackMatteType.LUMA;
        }
        matteLayer.enabled = false;
    }

    // 1. 100% Procedural Grunge, Paper & Dust Map Generator (ZERO external .jpg needed!)
    S.AnalogGrunge.createProceduralGrungeMapComp = function (comp, opts) {
        var o = opts || {};
        var mode = o.proceduralMode || (
            (S.getAestheticMode && S.getAestheticMode() === "MODE_ANALOG_GRUNGE_FILM")
                ? "fractal_isolated"
                : "gpu_safe_vector"
        );
        var fps = o.boilFps || 8;
        var W = o.width || comp.width;
        var H = o.height || comp.height;
        var dur = o.duration || comp.duration;
        var mapName = o.name || ("PRE_GRUNGE_MAP_" + (mode === "fractal_isolated" ? "PROC" : "GPUSAFE"));

        var mapComp = app.project.items.addComp(mapName, W, H, 1.0, dur, comp.frameRate);
        mapComp.bgColor = [0.5, 0.5, 0.5]; // Neutral 50% gray displacement baseline

        if (mode === "fractal_isolated") {
            // Layer 1: Coarse distressed paper fiber blotches
            var base = mapComp.layers.addSolid([0.5, 0.5, 0.5], "GRUNGE_PAPER_COARSE", W, H, 1.0, dur);
            var fn1 = S.addEffect(base, "ADBE Fractal Noise", "Grunge_CoarsePaper", {
                allowFractalNoiseInIsolatedPrecomp: true
            });
            _setFx(fn1, "ADBE Fractal Noise-0001", "Fractal Type", 1);
            _setFx(fn1, "ADBE Fractal Noise-0002", "Noise Type", 1);
            _setFx(fn1, "ADBE Fractal Noise-0003", "Invert", 0);
            _setFx(fn1, "ADBE Fractal Noise-0004", "Contrast", o.contrast || 210);
            _setFx(fn1, "ADBE Fractal Noise-0005", "Brightness", o.brightness || -18);
            var evo1 = _fxProp(fn1, "ADBE Fractal Noise-0010", "Evolution");
            if (evo1) evo1.expression = "posterizeTime(" + fps + "); random(0, 3600);";

            // Layer 2: Fine xerox grit & scratch specks (`Multiply`)
            var grit = mapComp.layers.addSolid([1, 1, 1], "GRUNGE_DUST_GRIT", W, H, 1.0, dur);
            grit.blendingMode = BlendingMode.MULTIPLY;
            var fn2 = S.addEffect(grit, "ADBE Fractal Noise", "Grunge_FineDust", {
                allowFractalNoiseInIsolatedPrecomp: true
            });
            _setFx(fn2, "ADBE Fractal Noise-0004", "Contrast", 420);
            _setFx(fn2, "ADBE Fractal Noise-0005", "Brightness", -125);
            var tr2 = _fxProp(fn2, "ADBE Fractal Noise-0012", "Scale");
            if (tr2) tr2.setValue(35);
            var evo2 = _fxProp(fn2, "ADBE Fractal Noise-0010", "Evolution");
            if (evo2) evo2.expression = "posterizeTime(" + Math.min(fps, 6) + "); random(0, 3600);";

            // Layer 3: Organic warp to turn mathematical noise into torn analog fiber!
            var adj = mapComp.layers.addSolid([1, 1, 1], "GRUNGE_WARP_ADJ", W, H, 1.0, dur);
            adj.adjustmentLayer = true;
            var td = S.addEffect(adj, "ADBE Turbulent Displace", "Grunge_FiberWarp");
            _setFx(td, "ADBE Turbulent Displace-0002", "Amount", o.warpAmount || 34);
            _setFx(td, "ADBE Turbulent Displace-0003", "Size", o.warpSize || 28);
            var tdEvo = _fxProp(td, "ADBE Turbulent Displace-0006", "Evolution");
            if (tdEvo) tdEvo.expression = "posterizeTime(" + fps + "); random(0, 3600);";

            S.log("[Dept84-Grunge] Built isolated procedural Fractal Noise grunge map '" + mapName + "' (tip: pre-bake PNG or use Mercury Software CPU if CUDA scanlines appear).");
        } else {
            // 100% GPU-CUDA-Safe procedural grunge alternative (ZERO ADBE Fractal Noise!)
            var gBase = mapComp.layers.addSolid([0.52, 0.52, 0.52], "GPUSAFE_PAPER_BASE", W, H, 1.0, dur);
            var ns = S.addEffect(gBase, "ADBE Noise2", "SafePaper_Noise");
            _setFx(ns, "ADBE Noise2-0001", "Amount of Noise", 38);
            _setFx(ns, "ADBE Noise2-0002", "Use Color Noise", 0);

            var dots = mapComp.layers.addSolid([0.15, 0.15, 0.15], "GPUSAFE_HALFTONE_SPECKS", W, H, 1.0, dur);
            dots.blendingMode = BlendingMode.MULTIPLY;
            var ba = S.addEffect(dots, "CC Ball Action", "SafeGrunge_Specks");
            _setFx(ba, "CC Ball Action-0001", "Scatter", 850);
            _setFx(ba, "CC Ball Action-0008", "Grid Spacing", 14);
            _setFx(ba, "CC Ball Action-0009", "Ball Size", 24);
            _setFx(ba, "CC Ball Action-0010", "Instability", 40);
            var rotP = _fxProp(ba, "CC Ball Action-0003", "Rotation X");
            if (rotP) rotP.expression = "posterizeTime(" + fps + "); random(0, 360);";

            var scan = mapComp.layers.addSolid([0.2, 0.2, 0.2], "GPUSAFE_SCRATCH_GRID", W, H, 1.0, dur);
            scan.blendingMode = BlendingMode.OVERLAY;
            var gr = S.addEffect(scan, "ADBE Grid", "SafeGrunge_Lines");
            _setFx(gr, "ADBE Grid-0002", "Size From", 3);
            _setFx(gr, "ADBE Grid-0004", "Width", Math.round(W * 1.5));
            _setFx(gr, "ADBE Grid-0005", "Height", 46);
            _setFx(gr, "ADBE Grid-0006", "Border", 2);
            _setFx(gr, "ADBE Grid-0012", "Color", [0.9, 0.9, 0.9, 1.0]);

            var adjS = mapComp.layers.addSolid([1, 1, 1], "GPUSAFE_WARP_ADJ", W, H, 1.0, dur);
            adjS.adjustmentLayer = true;
            var tdS = S.addEffect(adjS, "ADBE Turbulent Displace", "SafeGrunge_Warp");
            _setFx(tdS, "ADBE Turbulent Displace-0002", "Amount", o.warpAmount || 42);
            _setFx(tdS, "ADBE Turbulent Displace-0003", "Size", o.warpSize || 22);
            var evoS = _fxProp(tdS, "ADBE Turbulent Displace-0006", "Evolution");
            if (evoS) evoS.expression = "posterizeTime(" + fps + "); random(0, 3600);";

            S.log("[Dept84-Grunge] Built GPU-CUDA-Safe procedural grunge map '" + mapName + "' (ZERO Fractal Noise).");
        }

        return mapComp;
    };

    // 2. Roughened Distressed Brush Stroke (FSSn4qT_Rog @ 01:28–03:06: 258px crimson, dual Roughen + dual Turb)
    S.AnalogGrunge.buildDistressedBrushStroke = function (comp, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : 0.1;
        var drawDur = o.drawDuration || 0.65;
        var halfW = (o.strokeLength || 680) * 0.5;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;

        var sh = comp.layers.addShape();
        sh.name = o.name || "GRUNGE_BRUSH_STROKE";
        sh.blendingMode = o.blendingMode || BlendingMode.SCREEN;
        sh.transform.position.setValue([cx, cy]);

        var vecs = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        var pathP = vecs.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape");
        var curve = new Shape();
        curve.vertices = [[-halfW, 6], [0, -6], [halfW, 4]];
        curve.inTangents = [[0, 0], [-halfW * 0.4, 8], [0, 0]];
        curve.outTangents = [[0, 0], [halfW * 0.4, -8], [0, 0]];
        curve.closed = false;
        pathP.setValue(curve);

        var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(st, "ADBE Vector Stroke Color", S.safeColor(o.color || "crimson"), "brushCol");
        S.safeSet(st, "ADBE Vector Stroke Width", o.strokeWidth || 258, "brushW258");
        S.safeSet(st, "ADBE Vector Stroke Line Cap", 2, "roundCap");

        // Animated Trim Paths sweep
        var trim = vecs.addProperty("ADBE Vector Filter - Trim");
        var tEnd = trim.property("ADBE Vector Trim End");
        tEnd.setValueAtTime(t0, 0);
        tEnd.setValueAtTime(t0 + drawDur, 100);
        S.applyStudioEase(tEnd, 82, 76);

        // Dual Roughen Edges (posterizeTime(3); time * 400;)
        var re1 = S.addEffect(sh, "ADBE Roughen Edges", "Brush_Rough_Fine");
        _setFx(re1, "ADBE Roughen Edges-0002", "Border", 14);
        _setFx(re1, "ADBE Roughen Edges-0005", "Scale", 120);
        var e1 = _fxProp(re1, "ADBE Roughen Edges-0007", "Evolution");
        if (e1) e1.expression = "posterizeTime(3); time * 400;";

        var re2 = S.addEffect(sh, "ADBE Roughen Edges", "Brush_Rough_Coarse");
        _setFx(re2, "ADBE Roughen Edges-0002", "Border", 38);
        _setFx(re2, "ADBE Roughen Edges-0005", "Scale", 16);
        var e2 = _fxProp(re2, "ADBE Roughen Edges-0007", "Evolution");
        if (e2) e2.expression = "posterizeTime(3); time * 400;";

        // Dual Turbulent Displace (10/30 + 30/2)
        var td1 = S.addEffect(sh, "ADBE Turbulent Displace", "Brush_Turb_Mid");
        _setFx(td1, "ADBE Turbulent Displace-0002", "Amount", 10);
        _setFx(td1, "ADBE Turbulent Displace-0003", "Size", 30);
        var te1 = _fxProp(td1, "ADBE Turbulent Displace-0006", "Evolution");
        if (te1) te1.expression = "posterizeTime(3); time * 400;";

        var td2 = S.addEffect(sh, "ADBE Turbulent Displace", "Brush_Turb_Micro");
        _setFx(td2, "ADBE Turbulent Displace-0002", "Amount", 30);
        _setFx(td2, "ADBE Turbulent Displace-0003", "Size", 2);
        var te2 = _fxProp(td2, "ADBE Turbulent Displace-0006", "Evolution");
        if (te2) te2.expression = "posterizeTime(3); time * 400;";

        return sh;
    };

    // 3. Complete Distressed Analog Film Title Scene (all 23 chapters of `FSSn4qT_Rog`!)
    S.AnalogGrunge.buildDistressedTitleScene = function (comp, opts) {
        var o = opts || {};
        if (S.setAestheticMode) S.setAestheticMode("MODE_ANALOG_GRUNGE_FILM");

        var titleText = S.sanitizeStudioText(o.text || "WANT THIS?");
        var t0 = (o.startTime !== undefined) ? o.startTime : 0;
        var posterizeFps = (o.posterizeFps !== undefined) ? o.posterizeFps : 12; // 8-12fps allowed!
        var procMode = o.proceduralMode || "fractal_isolated";

        // Procedural grunge/paper/dust map precomp (ZERO external jpg required!)
        var mapComp = S.AnalogGrunge.createProceduralGrungeMapComp(comp, {
            name: (o.name || "GRUNGE") + "_MAP_COMP",
            proceduralMode: procMode,
            boilFps: o.mapBoilFps || 8
        });

        // Background paper/grunge base (inverted dark xerox tone)
        var bgLyr = comp.layers.add(mapComp);
        bgLyr.name = "BG_ANALOG_PAPER";
        var invBg = _addEffectSafe(bgLyr, ["ADBE Invert"], "BG_Invert");
        if (invBg) _setFx(invBg, "ADBE Invert-0001", "Channel", 1);
        var tintBg = _addEffectSafe(bgLyr, ["ADBE Tint"], "BG_Monochrome");
        if (tintBg) {
            _setFx(tintBg, "ADBE Tint-0001", "Map Black To", S.safeColorRGBA("obsidianDeep"));
            _setFx(tintBg, "ADBE Tint-0002", "Map White To", [0.18, 0.18, 0.19, 1.0]);
        }

        // Roughened crimson brush highlight behind title
        var brush = null;
        if (o.withBrush !== false) {
            brush = S.AnalogGrunge.buildDistressedBrushStroke(comp, {
                name: "GRUNGE_HERO_BRUSH",
                color: o.brushColor || "crimson",
                strokeWidth: o.brushWidth || 235,
                strokeLength: o.brushLength || 780,
                startTime: t0 + 0.12
            });
        }

        // Hero distressed title + Typewriter + Wiggly Selector (`posterizeTime(3); random(400);`)
        var txt = comp.layers.addText(titleText);
        txt.name = "GRUNGE_HERO_TITLE";
        var tp = txt.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tp.value;
        td.font = o.font || S.tokens.typography.display.black;
        td.fontSize = o.fontSize || 164;
        td.fillColor = S.safeColor(o.textColor || "offWhite");
        td.tracking = (o.tracking !== undefined) ? o.tracking : -40;
        td.justification = ParagraphJustification.CENTER_JUSTIFY;
        tp.setValue(td);
        S.centerAnchorToRect(txt, t0 + 0.5);
        txt.transform.position.setValue([comp.width * 0.5, comp.height * 0.5]);

        // Text Animator 1: Typewriter snap reveal
        var anims = txt.property("ADBE Text Properties").property("ADBE Text Animators");
        var animTw = anims.addProperty("ADBE Text Animator");
        animTw.name = "Grunge_Typewriter";
        animTw.property("ADBE Text Animator Properties").addProperty("ADBE Text Opacity").setValue(0);
        var selTw = animTw.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        var startP = selTw.property("ADBE Text Percent Start");
        startP.setValueAtTime(t0 + 0.15, 0);
        startP.setValueAtTime(t0 + 0.78, 100);
        S.applyStudioEase(startP, 82, 76);

        // Text Animator 2: Wiggly jitter (FSSn4qT_Rog @ 02:25–02:45)
        var animW = anims.addProperty("ADBE Text Animator");
        animW.name = "Grunge_WigglyJitter";
        animW.property("ADBE Text Animator Properties").addProperty("ADBE Text Position 3D").setValue([6, 8, 0]);
        var wSel = animW.property("ADBE Text Selectors").addProperty("ADBE Text Wiggly Selector");
        S.safeSet(wSel, "ADBE Text Wiggles/Second", 0, "wiggleZero");
        S.safeSet(wSel, "ADBE Text Correlation", 25, "corr25");
        var wSeed = wSel.property("ADBE Text Random Seed");
        if (wSeed) wSeed.expression = "posterizeTime(3); random(400);";

        // Micro fiber Turbulent Displace on text edges (30 / 3)
        var txtTurb = S.addEffect(txt, "ADBE Turbulent Displace", "Title_FiberErode");
        _setFx(txtTurb, "ADBE Turbulent Displace-0002", "Amount", 30);
        _setFx(txtTurb, "ADBE Turbulent Displace-0003", "Size", 3);
        var ttEvo = _fxProp(txtTurb, "ADBE Turbulent Displace-0006", "Evolution");
        if (ttEvo) ttEvo.expression = "posterizeTime(3); time * 400;";

        // Hidden Displacement & Luma Matte copies of procedural map!
        var matteLyr = comp.layers.add(mapComp);
        matteLyr.name = "MAT_GRUNGE_LUMA_HIDDEN";
        matteLyr.moveBefore(txt);
        var mInv = _addEffectSafe(matteLyr, ["ADBE Invert"], "Matte_Invert");
        if (mInv) _setFx(mInv, "ADBE Invert-0001", "Channel", 1);
        _setLumaMatte(txt, matteLyr);

        var dispMapLyr = comp.layers.add(mapComp);
        dispMapLyr.name = "MAP_GRUNGE_DISP_HIDDEN";
        dispMapLyr.enabled = false;
        dispMapLyr.moveAfter(txt);
        var dm = S.addEffect(txt, "ADBE Displacement Map", "Title_GrungeDisplace");
        _setFx(dm, "ADBE Displacement Map-0001", "Displacement Map Layer", dispMapLyr.index);
        _setFx(dm, "ADBE Displacement Map-0002", "Use For Horizontal Displacement", 5);
        _setFx(dm, "ADBE Displacement Map-0004", "Use For Vertical Displacement", 5);
        _setFx(dm, "ADBE Displacement Map-0003", "Max Horizontal Displacement", o.displacePx || 20);
        _setFx(dm, "ADBE Displacement Map-0005", "Max Vertical Displacement", o.displacePx || 20);

        // Looping dust specks (`Multiply` + rotated `Invert/Screen` dup)
        var dustMul = comp.layers.add(mapComp);
        dustMul.name = "DUST_PASS_MULTIPLY";
        dustMul.blendingMode = BlendingMode.MULTIPLY;
        dustMul.transform.opacity.setValue(32);

        var dustScr = comp.layers.add(mapComp);
        dustScr.name = "DUST_PASS_SCREEN_180";
        dustScr.blendingMode = BlendingMode.SCREEN;
        dustScr.transform.rotation.setValue(180);
        dustScr.transform.opacity.setValue(18);
        _addEffectSafe(dustScr, ["ADBE Invert"], "Dust_Invert");

        // Camera gate jitter shake (`Scale 101%`, `posterizeTime(6); wiggle(2, 22);`)
        var shakeAdj = comp.layers.addSolid([1, 1, 1], "GRUNGE_GATE_JITTER", comp.width, comp.height, 1.0, comp.duration);
        shakeAdj.adjustmentLayer = true;
        var gGeo = S.addEffect(shakeAdj, "ADBE Geometry2", "Gate_Jitter_Transform");
        _setFx(gGeo, "ADBE Geometry2-0003", "Scale Height", 102);
        var gPos = _fxProp(gGeo, "ADBE Geometry2-0002", "Position");
        if (gPos) gPos.expression = "posterizeTime(6); wiggle(2, " + (o.shakeAmp || 12) + ");";

        // Exposure flicker (`-0.2`, `posterizeTime(6); wiggle(30, 0.2);`)
        var flickAdj = comp.layers.addSolid([1, 1, 1], "GRUNGE_EXPOSURE_FLICKER", comp.width, comp.height, 1.0, comp.duration);
        flickAdj.adjustmentLayer = true;
        var expFx = _addEffectSafe(flickAdj, ["ADBE Exposure2"], "Film_Flicker");
        if (expFx) {
            var eOff = _fxProp(expFx, "ADBE Exposure2-0003", "Exposure");
            if (eOff) {
                eOff.setValue(-0.15);
                eOff.expression = "posterizeTime(6); value + (wiggle(30, 0.18) - value);";
            }
        }

        // B&W Analog Film Grain (`Overlay`) + Sharpen 20 + Dual Vignette
        var finishAdj = comp.layers.addSolid([1, 1, 1], "GRUNGE_MASTER_FINISH", comp.width, comp.height, 1.0, comp.duration);
        finishAdj.adjustmentLayer = true;
        finishAdj.moveToBeginning();
        var grn = _addEffectSafe(finishAdj, ["ADBE Noise2"], "Analog_FilmGrain");
        if (grn) {
            _setFx(grn, "ADBE Noise2-0001", "Amount of Noise", o.grainPct || 12);
            _setFx(grn, "ADBE Noise2-0002", "Use Color Noise", 0);
        }
        var shFx = _addEffectSafe(finishAdj, ["ADBE Sharpen"], "Analog_Sharpen20");
        if (shFx) _setFx(shFx, "ADBE Sharpen-0001", "Sharpen Amount", o.sharpenAmount || 20);
        var vig = _addEffectSafe(finishAdj, ["CS Vignette"], "Analog_Vignette");
        if (vig) {
            _setFx(vig, "CS Vignette-0001", "Amount", o.vignetteAmount || 38);
            _setFx(vig, "CS Vignette-0005", "Pin Highlights", 100);
        }

        // Punch-in Camera Lens Blur transition burst (0 -> 12 -> 0 -> 30 -> 0)
        var blurFx = _addEffectSafe(finishAdj, ["ADBE Camera Lens Blur", "ADBE Gaussian Blur 2"], "Analog_LensBlurPop");
        if (blurFx) {
            var bp = _fxProp(blurFx, "ADBE Camera Lens Blur-0001", "Blur Radius") || _fxProp(blurFx, "ADBE Gaussian Blur 2-0001", "Blurriness");
            if (bp) {
                var f = 1.0 / comp.frameRate;
                bp.setValueAtTime(t0, 0);
                bp.setValueAtTime(t0 + 4 * f, 12);
                bp.setValueAtTime(t0 + 7 * f, 0);
                bp.setValueAtTime(t0 + 9 * f, 26);
                bp.setValueAtTime(t0 + 13 * f, 0);
                S.applyStudioEase(bp, "studio");
            }
        }

        // Authentic Stop-Motion Film Grit Posterize Time (`8–12fps`, preserved by auto_polish_qa!)
        var ptLayer = comp.layers.addSolid([1, 1, 1], "GRUNGE_POSTERIZE_TIME_" + posterizeFps + "FPS", comp.width, comp.height, 1.0, comp.duration);
        ptLayer.adjustmentLayer = true;
        ptLayer.moveToBeginning();
        var pt = S.addEffect(ptLayer, "ADBE Posterize Time", "Analog_Posterize_" + posterizeFps);
        _setFx(pt, "ADBE Posterize Time-0001", "Frame Rate", posterizeFps);

        S.log("[Dept84-Grunge] Built Distressed Analog Title Scene ('" + titleText + "', mode=" + procMode + ", posterize=" + posterizeFps + "fps).");
        return {
            mapComp: mapComp,
            bgLayer: bgLyr,
            brushLayer: brush,
            titleLayer: txt,
            posterizeLayer: ptLayer,
            finishLayer: finishAdj
        };
    };

})(AEStudio);
