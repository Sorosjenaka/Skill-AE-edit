// ============================================================================
// AE_STUDIO_85DEPT — Department 82: Characterful Value-Graph Logo Motion & Walk Cycle
// DNA: Amin Ameri (`t32WFFNXpqE` — 83K views, `QWTlI79dtXI` — Motion Of Logos)
//
// 100% No-Plugin Pure ES3 ExtendScript | 30 fps Safe | GPU CUDA Safe
// Provides:
//   - offsetLayerTiming(layers, frameDelay) — Exact frame staggering cascade
//   - addCycleMarkers(layer, startSec, stepFrames) — Step 1 / Middle / Step 2 / Middle / Loop
//   - applyBounce8020ValueGraph(prop, tStart, stepFrames, highVal, lowVal) — 80% float / 20% snap
//   - applySquashStretchWave(layer, tStart, opts) — Volume-preserving [s, 200-s] + CC Bend It
//   - buildSeamlessLetterOffsetWave(comp, letterLayers, opts) — Seamless loop key duplication + 1f OFFSET
//   - buildWalkingLegCycleRig(comp, opts) — Dual Bezier legs, darker back leg, half-cycle shift, ±4° tilt
// ============================================================================

(function (S) {
    S.LogoCharacter = {};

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

    function _easeKey(prop, kIdx, inInf, outInf) {
        var vt = prop.propertyValueType;
        var dim = 1;
        if (vt === PropertyValueType.TwoD) dim = 2;
        else if (vt === PropertyValueType.ThreeD) dim = 3;
        var eIn = [];
        var eOut = [];
        for (var d = 0; d < dim; d++) {
            eIn.push(new KeyframeEase(0, Math.max(0.1, Math.min(100, inInf))));
            eOut.push(new KeyframeEase(0, Math.max(0.1, Math.min(100, outInf))));
        }
        prop.setInterpolationTypeAtKey(kIdx, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
        prop.setTemporalEaseAtKey(kIdx, eIn, eOut);
    }

    // 1. Timeline Frame OFFSET Staggering Cascade (zero silent gaps!)
    S.LogoCharacter.offsetLayerTiming = function (layers, frameDelay) {
        if (!layers || layers.length === 0) return [];
        var comp = layers[0].containingComp;
        var df = (frameDelay !== undefined) ? frameDelay : 1;
        var dt = df / comp.frameRate;
        for (var i = 0; i < layers.length; i++) {
            if (!layers[i]) continue;
            layers[i].startTime += (i * dt);
        }
        S.log("[Dept82-LogoChar] Offset " + layers.length + " layers by " + df + "f cascade.");
        return layers;
    };

    // 2. Amin Ameri Cycle Markers (`Step 1` -> `Middle` -> `Step 2` -> `Middle` -> `Loop`)
    S.LogoCharacter.addCycleMarkers = function (layer, startSec, stepFrames) {
        var comp = layer.containingComp;
        var sf = stepFrames || Math.round(comp.frameRate * 0.25); // 6f @ 24fps, ~7-8f @ 30fps
        var t0 = (startSec !== undefined) ? startSec : 0;
        var names = ["Step 1", "Middle", "Step 2", "Middle", "Loop"];
        var mp = layer.property("ADBE Marker");
        for (var i = 0; i < names.length; i++) {
            var mv = new MarkerValue(names[i]);
            mp.setValueAtTime(t0 + (i * sf) / comp.frameRate, mv);
        }
        S.log("[Dept82-LogoChar] Added 5 loop cycle markers on '" + layer.name + "' (step=" + sf + "f).");
        return sf;
    };

    // 3. 80/20 Bounce Value Graph (80% influence hang at apex, 20% crisp snap at ground!)
    S.LogoCharacter.applyBounce8020ValueGraph = function (prop, tStart, stepFrames, highVal, lowVal) {
        var comp = prop.propertyGroup(prop.propertyDepth).containingComp;
        var dt = stepFrames / comp.frameRate;
        var times = [tStart, tStart + dt, tStart + 2 * dt, tStart + 3 * dt, tStart + 4 * dt];
        var vals = [lowVal, highVal, lowVal, highVal, lowVal];
        for (var i = 0; i < times.length; i++) {
            prop.setValueAtTime(times[i], vals[i]);
        }
        // Apex keys = 80% float hang; ground impact keys = 20% crisp bounce rebound
        for (var k = 1; k <= prop.numKeys; k++) {
            var isPeak = (k === 2 || k === 4);
            var inf = isPeak ? 80 : 20;
            _easeKey(prop, k, inf, inf);
        }
        prop.expression = "loopOut(\"cycle\");";
        return prop;
    };

    // 4. Volume-Preserving Squash & Stretch (`[s, 200 - s]`) + CC Bend It secondary whip (+3f offset!)
    S.LogoCharacter.applySquashStretchWave = function (layer, tStart, opts) {
        var o = opts || {};
        var comp = layer.containingComp;
        var f = 1.0 / comp.frameRate;
        var stepF = o.stepFrames || Math.round(comp.frameRate * 0.25);
        var squashPct = (o.squashPct !== undefined) ? o.squashPct : 112; // 112% wide / 88% tall
        var stretchPct = (o.stretchPct !== undefined) ? o.stretchPct : 88; // 88% wide / 112% tall

        // Master Slider drives X-Scale; Y-Scale automatically mirrors `200 - x` preserving area/volume!
        var slFx = S.addEffect(layer, "ADBE Slider Control", "SquashWidth_Pct");
        var sl = _fxProp(slFx, "ADBE Slider Control-0001", "Slider");
        if (sl) {
            sl.setValueAtTime(tStart, squashPct);
            sl.setValueAtTime(tStart + stepF * f, stretchPct);
            sl.setValueAtTime(tStart + 2 * stepF * f, squashPct);
            sl.setValueAtTime(tStart + 3 * stepF * f, stretchPct);
            sl.setValueAtTime(tStart + 4 * stepF * f, squashPct);
            S.applyStudioEase(sl, "studio");
            sl.expression = "loopOut(\"cycle\");";
        }
        layer.transform.scale.expression =
            "var sx = effect(\"SquashWidth_Pct\")(\"Slider\");\r" +
            (layer.threeDLayer ? "[sx, 200 - sx, value[2]];" : "[sx, 200 - sx];");

        // Secondary organic lean with CC Bend It (+3f follow-through offset, 0.1 rest anti-bug!)
        if (o.enableBendIt !== false) {
            var r = S.measureLayerRect(layer, tStart);
            var bend = S.addEffect(layer, "CC Bend It", "Logo_Wave_Bend");
            _setFx(bend, "CC Bend It-0002", "Start", [r.centerX, r.top + r.height]);
            _setFx(bend, "CC Bend It-0003", "End", [r.centerX, r.top]);
            _setFx(bend, "CC Bend It-0004", "Render Prestart", 2);
            var bOff = (o.bendOffsetFrames !== undefined ? o.bendOffsetFrames : 3) * f;
            var bAmt = (o.bendDeg !== undefined) ? o.bendDeg : 4;
            var bp = _fxProp(bend, "CC Bend It-0001", "Bend");
            if (bp) {
                bp.setValueAtTime(tStart + bOff, -bAmt);
                bp.setValueAtTime(tStart + bOff + stepF * f, bAmt);
                bp.setValueAtTime(tStart + bOff + 2 * stepF * f, -bAmt);
                bp.setValueAtTime(tStart + bOff + 3 * stepF * f, bAmt);
                bp.setValueAtTime(tStart + bOff + 4 * stepF * f, -bAmt);
                S.applyStudioEase(bp, "studio");
                bp.expression = "loopOut(\"cycle\");";
            }
        }
        S.log("[Dept82-LogoChar] Applied Volume-Preserving Squash/Stretch [s, 200-s] + CC Bend It on '" + layer.name + "'.");
        return layer;
    };

    // 5. Seamless Loop Letter Cascade (`OFFSET` 0, 1, 2, 3f per letter across K-L-A-W!)
    S.LogoCharacter.buildSeamlessLetterOffsetWave = function (comp, letterLayers, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : 0;
        var stepF = o.stepFrames || Math.round(comp.frameRate * 0.25);
        var hopPx = (o.hopPx !== undefined) ? o.hopPx : 34;
        var tiltDeg = (o.tiltDeg !== undefined) ? o.tiltDeg : 4;
        var frameDelay = (o.frameDelay !== undefined) ? o.frameDelay : 1;

        for (var i = 0; i < letterLayers.length; i++) {
            var lyr = letterLayers[i];
            if (!lyr) continue;
            S.centerAnchorToRect(lyr, t0);
            var pos = lyr.transform.position;
            var baseP = pos.value;
            var hi = lyr.threeDLayer ? [baseP[0], baseP[1] - hopPx, baseP[2]] : [baseP[0], baseP[1] - hopPx];
            S.LogoCharacter.applyBounce8020ValueGraph(pos, t0, stepF, hi, baseP);

            var rot = lyr.transform.rotation;
            rot.setValueAtTime(t0, -tiltDeg);
            rot.setValueAtTime(t0 + stepF * 2 / comp.frameRate, tiltDeg);
            rot.setValueAtTime(t0 + stepF * 4 / comp.frameRate, -tiltDeg);
            S.applyStudioEase(rot, 50, 50);
            rot.expression = "loopOut(\"cycle\");";

            S.LogoCharacter.applySquashStretchWave(lyr, t0, {
                stepFrames: stepF,
                squashPct: o.squashPct || 108,
                stretchPct: o.stretchPct || 92,
                bendDeg: o.bendDeg || 4,
                bendOffsetFrames: 3,
                enableBendIt: (o.enableBendIt !== false)
            });
        }

        // Duplicate loop timing offset so letters cascade sequentially!
        S.LogoCharacter.offsetLayerTiming(letterLayers, frameDelay);
        S.log("[Dept82-LogoChar] Built Seamless Letter Offset Wave across " + letterLayers.length + " letters.");
        return letterLayers;
    };

    // 6. Bezier Walking-Leg Cycle Rig (Amin Ameri `t32WFFNXpqE` WALK logo!)
    S.LogoCharacter.buildWalkingLegCycleRig = function (comp, opts) {
        var o = opts || {};
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.62;
        var legLen = o.legLength || 96;
        var stride = o.stridePx || 44;
        var lift = o.liftPx || 24;
        var strokeW = o.strokeWidth || 16;
        var t0 = (o.startTime !== undefined) ? o.startTime : 0;
        var stepF = o.stepFrames || Math.round(comp.frameRate * 0.25);
        var dt = stepF / comp.frameRate;

        function makeLegShape(hipX, hipY, footX, footY) {
            var sh = new Shape();
            var kneeX = (hipX + footX) * 0.5 + (footX > hipX ? 12 : -8);
            var kneeY = (hipY + footY) * 0.5 - 10;
            sh.vertices = [[hipX, hipY], [kneeX, kneeY], [footX, footY]];
            sh.inTangents = [[0, 0], [-10, -8], [0, 0]];
            sh.outTangents = [[0, 0], [10, 8], [0, 0]];
            sh.closed = false;
            return sh;
        }

        var frontCol = S.safeColor(o.frontLegColor || "offWhite");
        var backCol = S.safeColor(o.backLegColor || "slateMuted"); // Darker back leg depth cue!

        var legs = [];
        for (var idx = 0; idx < 2; idx++) {
            var isBack = (idx === 1);
            var leg = comp.layers.addShape();
            leg.name = (o.name || "LOGO_WALK") + (isBack ? "_LEG_BACK" : "_LEG_FRONT");
            leg.transform.position.setValue([cx, cy]);
            var vecs = leg.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
            var pg = vecs.addProperty("ADBE Vector Shape - Group");
            var pathP = pg.property("ADBE Vector Shape");

            var pBack = makeLegShape(0, 0, -stride, legLen);
            var pMidUp = makeLegShape(0, 0, 0, legLen - lift);
            var pFwd = makeLegShape(0, 0, stride, legLen);
            var pMidDown = makeLegShape(0, 0, 0, legLen);

            if (!isBack) {
                pathP.setValueAtTime(t0, pFwd);
                pathP.setValueAtTime(t0 + dt, pMidDown);
                pathP.setValueAtTime(t0 + 2 * dt, pBack);
                pathP.setValueAtTime(t0 + 3 * dt, pMidUp);
                pathP.setValueAtTime(t0 + 4 * dt, pFwd);
            } else {
                // Half-cycle phase shift for natural opposing stride!
                pathP.setValueAtTime(t0, pBack);
                pathP.setValueAtTime(t0 + dt, pMidUp);
                pathP.setValueAtTime(t0 + 2 * dt, pFwd);
                pathP.setValueAtTime(t0 + 3 * dt, pMidDown);
                pathP.setValueAtTime(t0 + 4 * dt, pBack);
            }
            pathP.expression = "loopOut(\"cycle\");";

            var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
            S.safeSet(st, "ADBE Vector Stroke Color", isBack ? backCol : frontCol, "legCol");
            S.safeSet(st, "ADBE Vector Stroke Width", strokeW, "legW");
            S.safeSet(st, "ADBE Vector Stroke Line Cap", 2, "roundCap");
            S.safeSet(st, "ADBE Vector Stroke Line Join", 2, "roundJoin");
            legs.push(leg);
        }

        // Body controller null with ±4° tilt and bounce hop!
        var bodyNull = comp.layers.addNull(comp.duration);
        bodyNull.name = (o.name || "LOGO_WALK") + "_BODY_CTRL";
        bodyNull.transform.position.setValue([cx, cy]);
        S.LogoCharacter.applyBounce8020ValueGraph(
            bodyNull.transform.position, t0, stepF, [cx, cy - 18], [cx, cy]
        );
        var bRot = bodyNull.transform.rotation;
        bRot.setValueAtTime(t0, -4);
        bRot.setValueAtTime(t0 + 2 * dt, 4);
        bRot.setValueAtTime(t0 + 4 * dt, -4);
        S.applyStudioEase(bRot, 50, 50);
        bRot.expression = "loopOut(\"cycle\");";

        S.LogoCharacter.addCycleMarkers(bodyNull, t0, stepF);
        legs[1].moveAfter(legs[0]); // Back leg visually behind front leg

        S.log("[Dept82-LogoChar] Built Bezier Walking-Leg Cycle Rig (darker back leg, half-cycle shift, ±4° tilt).");
        return { bodyCtrl: bodyNull, frontLeg: legs[0], backLeg: legs[1] };
    };

})(AEStudio);
