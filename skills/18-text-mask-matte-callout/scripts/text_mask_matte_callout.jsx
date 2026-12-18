// ============================================================================
// AE_STUDIO_40DEPT — Department 18: Text Mask Matte, Highlighter & Callouts
// DNA: STUDIO.X (i9alo2Yr_Rk, Fe_ZNd_ADB8), Bricks (0PCAJPppHDs)
//
// Provides:
//   - createInvisibleFloorRiseText(): Clean editorial text rising smoothly out
//     of an invisible horizontal alpha track-matte floor (measured via
//     `sourceRectAtTime` so descenders never clip!).
//   - createHighlighterPillSwipe(): Documentary/editorial animated accent pill
//     sweeping behind a key phrase (`sourceRectAtTime` auto-padded).
//   - createSplitLineReveal(): Center divider hairline expands -> Top line
//     slides up & Bottom line slides down from behind invisible split mattes.
//   - createHUDLeaderLineCallout(): Precision geometric target dot + angled
//     Trim-Paths leader line + auto-sized lower-third/callout plate.
// ============================================================================

(function (S) {
    S.TextMatteCallout = {};

    function _setAlphaMatte(targetLyr, matteLyr) {
        matteLyr.enabled = false;
        matteLyr.moveBefore(targetLyr);
        if (typeof targetLyr.setTrackMatte === "function") {
            targetLyr.setTrackMatte(matteLyr, TrackMatteType.ALPHA);
        } else {
            targetLyr.trackMatteType = TrackMatteType.ALPHA;
        }
    }

    function _makeRectMatte(comp, name, cx, cy, w, h, inT, outT) {
        var m = comp.layers.addShape();
        m.name = name;
        m.inPoint = inT;
        m.outPoint = outT;
        m.transform.position.setValue([cx, cy]);
        var grp = m.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vecs = grp.property("ADBE Vectors Group");
        var r = vecs.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(r, "ADBE Vector Rect Size", [w, h], "matteSz");
        var f = vecs.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(f, "ADBE Vector Fill Color", [1, 1, 1], "matteWhite");
        return m;
    }

    // 1. Invisible Floor Track-Matte Text Rise (Zero clipping on descenders!)
    S.TextMatteCallout.createInvisibleFloorRiseText = function (comp, textStr, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.62;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * S.tokens.safeLayout.opticalCenterYRatio;
        var fromBottom = (o.direction !== "down");

        var lyr = comp.layers.addText(S.sanitizeStudioText(textStr));
        lyr.name = o.name || "FLOOR_RISE_TEXT";
        lyr.motionBlur = true;
        lyr.inPoint = tStart;
        lyr.outPoint = outT;

        var tp = lyr.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tp.value;
        td.font = o.font || S.tokens.typography.display.bold;
        td.fontSize = o.fontSize || 84;
        td.tracking = -34;
        td.fillColor = S.safeColor(o.color || "offWhite");
        td.justification = ParagraphJustification.CENTER_JUSTIFY;
        tp.setValue(td);
        var rect = S.centerAnchorToRect(lyr, tStart + 0.05);

        var padH = Math.round(rect.height * 0.34);
        var matteW = rect.width + 64;
        var matteH = rect.height + padH * 2;
        var matte = _makeRectMatte(comp, lyr.name + "_FLOOR_MATTE", cx, cy, matteW, matteH, tStart, outT);

        var travel = matteH + 14;
        var startY = fromBottom ? (cy + travel) : (cy - travel);
        var pos = lyr.transform.position;
        pos.setValueAtTime(tStart, [cx, startY]);
        pos.setValueAtTime(tStart + dur, [cx, cy]);
        S.applyStudioEase(pos, "bart_left_peak");

        _setAlphaMatte(lyr, matte);
        S.log("[Dept18-TextMatteCallout] Created Invisible Floor Rise '" + textStr + "'");
        return { textLayer: lyr, matteLayer: matte, rect: rect };
    };

    // 2. Animated Highlighter Pill Swipe Behind Key Phrase
    S.TextMatteCallout.createHighlighterPillSwipe = function (comp, textLayer, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.48;
        var padX = (o.padX !== undefined) ? o.padX : 28;
        var padY = (o.padY !== undefined) ? o.padY : 14;
        var r = S.measureLayerRect(textLayer, tStart + 0.05);
        var tPos = textLayer.transform.position.valueAtTime(tStart + 0.05, false);

        var pillW = r.width + padX * 2;
        var pillH = r.height + padY * 2;
        var pill = comp.layers.addShape();
        pill.name = (o.name || textLayer.name) + "_HIGHLIGHT_PILL";
        pill.motionBlur = true;
        pill.inPoint = tStart;
        pill.outPoint = textLayer.outPoint;

        var grp = pill.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vecs = grp.property("ADBE Vectors Group");
        var rect = vecs.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(rect, "ADBE Vector Rect Size", [pillW, pillH], "pillSz");
        S.safeSet(rect, "ADBE Vector Rect Roundness", o.roundness || Math.round(pillH * 0.28), "pillRnd");
        var fill = vecs.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(fill, "ADBE Vector Fill Color", S.safeColor(o.color || S.tokens.palette.defaultSceneAccent), "pillCol");
        S.safeSet(fill, "ADBE Vector Fill Opacity", o.opacity || 90, "pillOp");

        // Anchor to left edge so Scale X wipes cleanly Left -> Right!
        pill.transform.anchorPoint.setValue([-pillW * 0.5, 0]);
        pill.transform.position.setValue([tPos[0] - pillW * 0.5, tPos[1]]);
        var sc = pill.transform.scale;
        sc.setValueAtTime(tStart, [0, 100]);
        sc.setValueAtTime(tStart + dur, [100, 100]);
        S.applyStudioEase(sc, "bart_left_peak");
        pill.moveAfter(textLayer);

        S.log("[Dept18-TextMatteCallout] Added Highlighter Pill Swipe behind '" + textLayer.name + "'");
        return pill;
    };

    // 3. Modern Split-Line Typography Reveal (STUDIO.X i9alo2Yr_Rk)
    S.TextMatteCallout.createSplitLineReveal = function (comp, topStr, bottomStr, tStart, opts) {
        var o = opts || {};
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.48;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var fontSize = o.fontSize || 76;

        // Center divider bar draws outward
        var bar = comp.layers.addShape();
        bar.name = "SPLIT_DIVIDER_BAR";
        bar.motionBlur = true;
        bar.inPoint = tStart;
        bar.outPoint = outT;
        bar.transform.position.setValue([cx, cy]);
        var grp = bar.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vecs = grp.property("ADBE Vectors Group");
        var p = vecs.addProperty("ADBE Vector Shape - Group");
        var sh = new Shape();
        var halfW = (o.barWidth || 580) * 0.5;
        sh.vertices = [[-halfW, 0], [halfW, 0]];
        sh.closed = false;
        p.property("ADBE Vector Shape").setValue(sh);
        var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(st, "ADBE Vector Stroke Color", S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent), "barCol");
        S.safeSet(st, "ADBE Vector Stroke Width", 3.0, "barW");
        var tr = vecs.addProperty("ADBE Vector Filter - Trim");
        var pS = tr.property("ADBE Vector Trim Start");
        var pE = tr.property("ADBE Vector Trim End");
        pS.setValueAtTime(tStart, 50);
        pS.setValueAtTime(tStart + 0.42, 0);
        pE.setValueAtTime(tStart, 50);
        pE.setValueAtTime(tStart + 0.42, 100);
        S.applyStudioEase(pS, "bart_left_peak");
        S.applyStudioEase(pE, "bart_left_peak");

        var tLines = S.staggerTime(comp, tStart + 0.16, 1, 3);
        var topRes = S.TextMatteCallout.createInvisibleFloorRiseText(comp, topStr, tLines, {
            name: "SPLIT_TOP_LINE", x: cx, y: cy - fontSize * 0.68, fontSize: fontSize,
            direction: "up", color: "offWhite", outPoint: outT
        });
        var botRes = S.TextMatteCallout.createInvisibleFloorRiseText(comp, bottomStr, S.staggerTime(comp, tLines, 1, 3), {
            name: "SPLIT_BOTTOM_LINE", x: cx, y: cy + fontSize * 0.68, fontSize: Math.round(fontSize * 0.72),
            direction: "down", color: "slateSecondary", font: S.tokens.typography.display.medium, outPoint: outT
        });

        S.log("[Dept18-TextMatteCallout] Built Split-Line Reveal ('" + topStr + "' / '" + bottomStr + "')");
        return { dividerBar: bar, top: topRes, bottom: botRes };
    };

    // 4. Precision HUD Leader-Line Callout (Target Dot -> Elbow Line -> Auto-Sized Label)
    S.TextMatteCallout.createHUDLeaderLineCallout = function (comp, targetXY, labelXY, titleStr, subStr, tStart, opts) {
        var o = opts || {};
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var accent = o.accentColor || S.tokens.palette.defaultSceneAccent;
        var elbowX = (labelXY[0] >= targetXY[0]) ? (targetXY[0] + (labelXY[0] - targetXY[0]) * 0.42) : (targetXY[0] - (targetXY[0] - labelXY[0]) * 0.42);
        var elbowY = labelXY[1];

        // 1. Target Beacon Dot + Ring
        var dot = comp.layers.addShape();
        dot.name = (o.name || "CALLOUT") + "_BEACON";
        dot.inPoint = tStart;
        dot.outPoint = outT;
        dot.transform.position.setValue(targetXY);
        var dGrp = dot.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var dVec = dGrp.property("ADBE Vectors Group");
        var c1 = dVec.addProperty("ADBE Vector Shape - Ellipse");
        S.safeSet(c1, "ADBE Vector Ellipse Size", [14, 14], "dotSz");
        var f1 = dVec.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(f1, "ADBE Vector Fill Color", S.safeColor(accent), "dotCol");
        var dSc = dot.transform.scale;
        dSc.setValueAtTime(tStart, [0, 0]);
        dSc.setValueAtTime(tStart + 0.34, [100, 100]);
        S.applyStudioEase(dSc, "bart_left_peak");

        // 2. Angled Leader Line (Trim Paths 0 -> 100%)
        var line = comp.layers.addShape();
        line.name = (o.name || "CALLOUT") + "_LEADER_LINE";
        line.inPoint = S.staggerTime(comp, tStart, 1, 3);
        line.outPoint = outT;
        line.transform.position.setValue([0, 0]);
        var lGrp = line.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var lVec = lGrp.property("ADBE Vectors Group");
        var lPath = lVec.addProperty("ADBE Vector Shape - Group");
        var lSh = new Shape();
        lSh.vertices = [targetXY, [elbowX, elbowY], labelXY];
        lSh.closed = false;
        lPath.property("ADBE Vector Shape").setValue(lSh);
        var lSt = lVec.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(lSt, "ADBE Vector Stroke Color", S.safeColor(accent), "lineCol");
        S.safeSet(lSt, "ADBE Vector Stroke Width", 2.5, "lineW");
        S.safeSet(lSt, "ADBE Vector Stroke Line Join", 2, "roundJoin");
        var lTr = lVec.addProperty("ADBE Vector Filter - Trim");
        var lEnd = lTr.property("ADBE Vector Trim End");
        lEnd.setValueAtTime(line.inPoint, 0);
        lEnd.setValueAtTime(line.inPoint + 0.45, 100);
        S.applyStudioEase(lEnd, "bart_left_peak");

        // 3. Callout Label (staggered right as line arrives)
        var tLbl = S.staggerTime(comp, line.inPoint + 0.25, 1, 3);
        var alignRight = (labelXY[0] < targetXY[0]);
        var lblX = alignRight ? (labelXY[0] - 110) : (labelXY[0] + 110);
        var txtRes = S.TextMatteCallout.createInvisibleFloorRiseText(comp, titleStr, tLbl, {
            name: (o.name || "CALLOUT") + "_TITLE",
            x: lblX, y: labelXY[1] - 18, fontSize: o.fontSize || 30, color: "offWhite", outPoint: outT
        });
        var subRes = null;
        if (subStr) {
            subRes = S.TextMatteCallout.createInvisibleFloorRiseText(comp, subStr, S.staggerTime(comp, tLbl, 1, 3), {
                name: (o.name || "CALLOUT") + "_SUB",
                x: lblX, y: labelXY[1] + 20, fontSize: 18, color: "slateSecondary",
                font: S.tokens.typography.ui.regular, outPoint: outT
            });
        }

        S.log("[Dept18-TextMatteCallout] Built HUD Leader-Line Callout '" + titleStr + "'");
        return { beacon: dot, leaderLine: line, title: txtRes, subtitle: subRes };
    };

})(AEStudio);
