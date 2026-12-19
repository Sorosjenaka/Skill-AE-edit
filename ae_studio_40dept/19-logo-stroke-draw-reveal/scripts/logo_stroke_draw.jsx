// ============================================================================
// AE_STUDIO_40DEPT — Department 19: Logo Stroke Draw & Specular Reveal
// DNA: STUDIO.X (wpaVWRdhJbE), jayd3nfx (tZ0T2ClXfN8), SonduckFilm (Y2Pb15oR8Nw)
//
// Provides:
//   - buildVectorLogoStrokeReveal(): Takes a Shape Layer (vector logo paths)
//     and builds a 3-stage reveal:
//       Stage 1: Glowing `ADBE Vector Filter - Trim` outline draw (0 -> 100%)
//       Stage 2: Solid Fill bloom fade-in + stroke fade-down
//       Stage 3: Diagonal `CC Light Sweep` metallic sheen across the brand mark
//   - applyTrimPathsToAllGroups(): Recursively injects & animates Trim Paths
//     across every nested vector group on any Shape Layer with staggered offset.
//   - buildRibbonTrailStroke(): Dual-layer neon ribbon outline with `ADBE Echo`
//     tapered comet trail (studio-proven for peanut/infinity/emblem paths).
// ============================================================================

(function (S) {
    S.LogoStroke = {};

    function _injectTrimInGroup(vecContainer, startT, drawDur, offsetDeg, easePreset, outList) {
        var trim = vecContainer.addProperty("ADBE Vector Filter - Trim");
        if (!trim) return;
        var pStart = trim.property("ADBE Vector Trim Start");
        var pEnd = trim.property("ADBE Vector Trim End");
        var pOff = trim.property("ADBE Vector Trim Offset");
        pStart.setValue(0);
        pEnd.setValueAtTime(startT, 0);
        pEnd.setValueAtTime(startT + drawDur, 100);
        S.applyStudioEase(pEnd, easePreset || "bart_left_peak");
        if (offsetDeg) {
            pOff.setValueAtTime(startT, offsetDeg);
            pOff.setValueAtTime(startT + drawDur, 0);
            S.applyStudioEase(pOff, easePreset || "bart_left_peak");
        }
        outList.push(trim);
    }

    // 1. Recursively animate Trim Paths on all Vector Groups of a Shape Layer
    S.LogoStroke.applyTrimPathsToAllGroups = function (shapeLayer, opts) {
        var o = opts || {};
        var comp = shapeLayer.containingComp;
        var baseT = (o.startTime !== undefined) ? o.startTime : shapeLayer.inPoint;
        var drawDur = (o.drawDuration !== undefined) ? o.drawDuration : 0.95;
        var staggerFrames = (o.staggerFrames !== undefined) ? o.staggerFrames : 3;
        var easeName = o.ease || "bart_left_peak";
        var rootVecs = shapeLayer.property("ADBE Root Vectors Group");
        var trims = [];

        if (o.simultaneous) {
            _injectTrimInGroup(rootVecs, baseT, drawDur, o.startOffsetDeg || 0, easeName, trims);
        } else {
            var idx = 0;
            for (var i = 1; i <= rootVecs.numProperties; i++) {
                var grp = rootVecs.property(i);
                if (grp && grp.matchName === "ADBE Vector Group") {
                    var vecs = grp.property("ADBE Vectors Group");
                    var t0 = baseT + (idx * staggerFrames) / comp.frameRate;
                    _injectTrimInGroup(vecs, t0, drawDur, (o.startOffsetDeg || 0) + idx * 18, easeName, trims);
                    idx++;
                }
            }
            if (idx === 0) {
                _injectTrimInGroup(rootVecs, baseT, drawDur, o.startOffsetDeg || 0, easeName, trims);
            }
        }
        S.log("[Dept19-LogoStroke] Applied " + trims.length + " Trim Paths animator(s) on '" + shapeLayer.name + "'");
        return trims;
    };

    // 2. Full 3-Stage Vector Logo Reveal (Outline Trim -> Fill Bloom -> Diagonal Light Sweep)
    S.LogoStroke.buildVectorLogoStrokeReveal = function (comp, vectorShapeLayer, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : vectorShapeLayer.inPoint;
        var drawDur = (o.drawDuration !== undefined) ? o.drawDuration : 0.95;
        var fillDelay = (o.fillDelay !== undefined) ? o.fillDelay : drawDur * 0.62;
        var fillDur = (o.fillDuration !== undefined) ? o.fillDuration : 0.48;
        var strokeColor = S.safeColor(o.strokeColor || S.tokens.palette.defaultSceneAccent);
        var fillColor = S.safeColor(o.fillColor || "offWhite");
        var strokeWidth = (o.strokeWidth !== undefined) ? o.strokeWidth : 4.5;

        vectorShapeLayer.motionBlur = true;
        var fillLayer = vectorShapeLayer;
        fillLayer.name = (o.name || "LOGO") + "_SOLID_FILL";

        // Duplicate layer cleanly for the Glowing Outline Stroke Pass
        var strokeLayer = fillLayer.duplicate();
        strokeLayer.name = (o.name || "LOGO") + "_STROKE_DRAW";
        strokeLayer.moveBefore(fillLayer);
        strokeLayer.motionBlur = true;

        // Configure Stroke-Only on strokeLayer & Solid-Only on fillLayer
        function _styleTree(grp, isStrokePass) {
            var vecs = grp.property("ADBE Vectors Group") || grp;
            var hasStroke = false;
            var hasFill = false;
            for (var i = vecs.numProperties; i >= 1; i--) {
                var p = vecs.property(i);
                if (!p) continue;
                if (p.matchName === "ADBE Vector Group") {
                    _styleTree(p, isStrokePass);
                } else if (p.matchName === "ADBE Vector Graphic - Fill") {
                    hasFill = true;
                    if (isStrokePass) {
                        p.enabled = false;
                    } else {
                        S.safeSet(p, "ADBE Vector Fill Color", fillColor, "logoFillCol");
                    }
                } else if (p.matchName === "ADBE Vector Graphic - Stroke") {
                    hasStroke = true;
                    if (isStrokePass) {
                        S.safeSet(p, "ADBE Vector Stroke Color", strokeColor, "logoStrokeCol");
                        S.safeSet(p, "ADBE Vector Stroke Width", strokeWidth, "logoStrokeW");
                        S.safeSet(p, "ADBE Vector Stroke Line Cap", 2, "roundCap");
                        S.safeSet(p, "ADBE Vector Stroke Line Join", 2, "roundJoin");
                    } else {
                        p.enabled = false;
                    }
                }
            }
            if (isStrokePass && !hasStroke && grp.matchName === "ADBE Vector Group") {
                var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
                S.safeSet(st, "ADBE Vector Stroke Color", strokeColor, "addStrokeCol");
                S.safeSet(st, "ADBE Vector Stroke Width", strokeWidth, "addStrokeW");
                S.safeSet(st, "ADBE Vector Stroke Line Cap", 2, "roundCap");
            }
            if (!isStrokePass && !hasFill && grp.matchName === "ADBE Vector Group") {
                var fl = vecs.addProperty("ADBE Vector Graphic - Fill");
                S.safeSet(fl, "ADBE Vector Fill Color", fillColor, "addFillCol");
            }
        }
        _styleTree(strokeLayer.property("ADBE Root Vectors Group"), true);
        _styleTree(fillLayer.property("ADBE Root Vectors Group"), false);

        // Stage 1: Trim Paths draw on Stroke pass + Exponential Glow
        S.LogoStroke.applyTrimPathsToAllGroups(strokeLayer, {
            startTime: t0,
            drawDuration: drawDur,
            staggerFrames: o.staggerFrames || 3,
            ease: "bart_left_peak"
        });
        S.applyStudioGlow(strokeLayer);

        // Fade stroke down gracefully after fill blooms
        var sOp = strokeLayer.transform.opacity;
        sOp.setValueAtTime(t0, 100);
        sOp.setValueAtTime(t0 + fillDelay + fillDur * 0.4, 100);
        sOp.setValueAtTime(t0 + fillDelay + fillDur + 0.35, o.keepOutlinePct || 0);
        S.applyStudioEase(sOp, "studio");

        // Stage 2: Fill Bloom + Micro Scale Push
        var fOp = fillLayer.transform.opacity;
        fOp.setValueAtTime(t0, 0);
        fOp.setValueAtTime(t0 + fillDelay, 0);
        fOp.setValueAtTime(t0 + fillDelay + fillDur, 100);
        S.applyStudioEase(fOp, "studio");

        var fSc = fillLayer.transform.scale;
        var baseSc = fSc.value;
        var sc94 = fillLayer.threeDLayer ? [baseSc[0] * 0.94, baseSc[1] * 0.94, baseSc[2]] : [baseSc[0] * 0.94, baseSc[1] * 0.94];
        fSc.setValueAtTime(t0 + fillDelay, sc94);
        fSc.setValueAtTime(t0 + fillDelay + fillDur + 0.2, baseSc);
        S.applyStudioEase(fSc, "bart_left_peak");

        // Stage 3: Diagonal CC Light Sweep Specular Sheen across Solid Fill
        var sweepStart = t0 + fillDelay + fillDur * 0.55;
        var sweepEnd = sweepStart + (o.sweepDuration || 0.88);
        var sw = S.addEffect(fillLayer, "CC Light Sweep", "Logo_Specular_Sweep");
        var swCtr = sw.property("CC Light Sweep-0001");
        if (swCtr) {
            swCtr.setValueAtTime(sweepStart, [comp.width * 0.22, comp.height * 0.5]);
            swCtr.setValueAtTime(sweepEnd, [comp.width * 0.78, comp.height * 0.5]);
            S.applyStudioEase(swCtr, "bart_left_peak");
        }
        S.safeSet(sw, "CC Light Sweep-0002", -30, "direction");
        S.safeSet(sw, "CC Light Sweep-0003", 2, "smooth");
        S.safeSet(sw, "CC Light Sweep-0004", 68, "width");
        S.safeSet(sw, "CC Light Sweep-0005", 52, "sweepIntensity");
        S.safeSet(sw, "CC Light Sweep-0006", 20, "edgeIntensity");
        S.safeSet(sw, "CC Light Sweep-0008", S.safeColor("offWhite"), "sweepColor");

        S.log("[Dept19-LogoStroke] Built 3-stage Vector Logo Stroke Reveal on '" + fillLayer.name + "'");
        return { strokeLayer: strokeLayer, fillLayer: fillLayer };
    };

    // 3. Dual Neon Comet Ribbon Trace along Custom Bezier Path (with ADBE Echo)
    S.LogoStroke.buildRibbonTrailStroke = function (comp, bezierShape, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : 0;
        var dur = (o.duration !== undefined) ? o.duration : 1.1;
        var ribbonLenPct = (o.ribbonLengthPct !== undefined) ? o.ribbonLengthPct : 28;

        var lyr = comp.layers.addShape();
        lyr.name = o.name || "LOGO_RIBBON_TRACE";
        lyr.threeDLayer = (o.threeD !== false);
        lyr.motionBlur = true;
        lyr.inPoint = t0;
        lyr.outPoint = t0 + dur + 0.4;
        lyr.blendingMode = BlendingMode.ADD;

        var grp = lyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vecs = grp.property("ADBE Vectors Group");
        var pathProp = vecs.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape");
        pathProp.setValue(bezierShape);

        var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(st, "ADBE Vector Stroke Color", S.safeColor(o.color || S.tokens.palette.defaultSceneAccent), "ribbonCol");
        S.safeSet(st, "ADBE Vector Stroke Width", o.strokeWidth || 6.0, "ribbonW");
        S.safeSet(st, "ADBE Vector Stroke Line Cap", 2, "roundCap");

        var trim = vecs.addProperty("ADBE Vector Filter - Trim");
        var pS = trim.property("ADBE Vector Trim Start");
        var pE = trim.property("ADBE Vector Trim End");
        pS.setValueAtTime(t0, 0);
        pS.setValueAtTime(t0 + dur * 0.25, 0);
        pS.setValueAtTime(t0 + dur, 100);
        pE.setValueAtTime(t0, 0);
        pE.setValueAtTime(t0 + dur * 0.75, 100);
        pE.setValueAtTime(t0 + dur, 100);
        S.applyStudioEase(pS, "bart_left_peak");
        S.applyStudioEase(pE, "bart_left_peak");

        // Echo Comet Trail + 16-bit Glow
        var echo = S.addEffect(lyr, "ADBE Echo", "Ribbon_Comet_Echo");
        S.safeSet(echo, "ADBE Echo-0001", -1.0 / comp.frameRate, "echoTime");
        S.safeSet(echo, "ADBE Echo-0002", o.echoCount || 7, "numEchoes");
        S.safeSet(echo, "ADBE Echo-0003", 0.85, "startIntensity");
        S.safeSet(echo, "ADBE Echo-0004", 0.74, "decay");
        S.safeSet(echo, "ADBE Echo-0005", 2, "operatorMaximum");
        S.applyStudioGlow(lyr);

        if (o.x !== undefined || o.y !== undefined) {
            lyr.transform.position.setValue([
                (o.x !== undefined) ? o.x : comp.width * 0.5,
                (o.y !== undefined) ? o.y : comp.height * 0.5,
                o.z || 0
            ]);
        }
        return lyr;
    };

    // SMART-MERGE UPGRADE (Amin Ameri `t32WFFNXpqE`): Offset logo sub-layers/letters by frame cascade
    S.LogoStroke.staggerLogoLayersOffset = function (layers, frameDelay) {
        if (!layers || layers.length === 0) return [];
        if (S.offsetLayerTiming) {
            return S.offsetLayerTiming(layers, frameDelay !== undefined ? frameDelay : 1);
        }
        var comp = layers[0].containingComp;
        var dt = (frameDelay !== undefined ? frameDelay : 1) / comp.frameRate;
        for (var i = 0; i < layers.length; i++) {
            if (layers[i]) layers[i].startTime += i * dt;
        }
        return layers;
    };

})(AEStudio);
