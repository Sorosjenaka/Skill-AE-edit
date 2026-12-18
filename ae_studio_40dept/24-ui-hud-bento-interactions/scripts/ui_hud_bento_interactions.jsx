// ============================================================================
// AE_STUDIO_40DEPT — Department 24: UI HUD, Bento Cascade & Interactive Widgets
// DNA: STUDIO.X (7F6U7hACnO4), Bart_VFX (HDgtlmVBut0, PInsfrmov2s)
//
// Provides:
//   - buildBentoMultiCardCascade(): Staggered 3D Bento Grid cascade (3–4 frames
//     per tile, uniform gutter, dark obsidian glass card + title/metric slots).
//   - create3DGlassToggleSwitch(): Realistic Apple/SaaS 3D Glass Toggle Switch
//     with smooth OFF -> ON thumb glide, track accent illumination, subtle
//     CC Glass refraction & inertial click bounce (DNA: STUDIO.X 7F6U7hACnO4).
//   - createLiveSearchBarTyping(): Reusable SaaS Glass Search Bar with animated
//     character-by-character typing cursor expression + magnifier icon + Enter
//     glow pulse (DNA: Bart_VFX HDgtlmVBut0).
//   - createCursorClickInteraction(): Vector cursor flight along Bezier arc ->
//     click scale depression (100% -> 84% -> 100%) -> expanding accent ripple!
// ============================================================================

(function (S) {
    S.UIInteractions = {};

    // 1. Staggered Bento Multi-Card Cascade
    // cardsSpec: [{ title: "99.98%", sub: "UPTIME", colSpan: 1, rowSpan: 1, accent: "iceCyan" }, ...]
    S.UIInteractions.buildBentoMultiCardCascade = function (comp, cols, rows, cardsSpec, tStart, opts) {
        var o = opts || {};
        var gutter = (o.gutter !== undefined) ? o.gutter : S.tokens.safeLayout.bentoGutterPx;
        var safe = S.getSafeBounds(comp);
        var gridW = safe.maxWidth;
        var gridH = safe.maxHeight * 0.86;
        var originX = safe.left;
        var originY = safe.top + (safe.maxHeight - gridH) * 0.5;
        var cellW = (gridW - gutter * (cols - 1)) / cols;
        var cellH = (gridH - gutter * (rows - 1)) / rows;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        var built = [];
        for (var i = 0; i < cardsSpec.length; i++) {
            var spec = cardsSpec[i];
            var cIdx = (spec.col !== undefined) ? spec.col : (i % cols);
            var rIdx = (spec.row !== undefined) ? spec.row : Math.floor(i / cols);
            var cSpan = spec.colSpan || 1;
            var rSpan = spec.rowSpan || 1;

            var w = cellW * cSpan + gutter * (cSpan - 1);
            var h = cellH * rSpan + gutter * (rSpan - 1);
            var cx = originX + cIdx * (cellW + gutter) + w * 0.5;
            var cy = originY + rIdx * (cellH + gutter) + h * 0.5;
            var tCard = S.staggerTime(comp, tStart, i, o.staggerFrames || 4);

            var card = comp.layers.addShape();
            card.name = "BENTO_CARD_" + (i + 1);
            card.threeDLayer = true;
            card.motionBlur = true;
            card.inPoint = tCard;
            card.outPoint = outT;
            card.transform.position.setValue([cx, cy, 0]);

            var grp = card.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var vecs = grp.property("ADBE Vectors Group");
            var rc = vecs.addProperty("ADBE Vector Shape - Rect");
            S.safeSet(rc, "ADBE Vector Rect Size", [w, h], "bentoSz");
            S.safeSet(rc, "ADBE Vector Rect Roundness", o.cornerRadius || 28, "bentoRnd");
            var fl = vecs.addProperty("ADBE Vector Graphic - Fill");
            S.safeSet(fl, "ADBE Vector Fill Color", S.safeColor("obsidianCardFill"), "bentoFill");
            S.safeSet(fl, "ADBE Vector Fill Opacity", 88, "bentoFillOp");
            var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
            S.safeSet(st, "ADBE Vector Stroke Color", S.safeColor(spec.accent || "obsidianRim"), "bentoStroke");
            S.safeSet(st, "ADBE Vector Stroke Width", 1.5, "bentoStrokeW");
            S.safeSet(st, "ADBE Vector Stroke Opacity", 55, "bentoStrokeOp");

            var ds = S.addEffect(card, "ADBE Drop Shadow", "Bento_Shadow");
            S.safeSet(ds, "ADBE Drop Shadow-0001", S.safeColor("obsidianDeep"), "shCol");
            S.safeSet(ds, "ADBE Drop Shadow-0002", S.pctTo255(44), "shOp");
            S.safeSet(ds, "ADBE Drop Shadow-0004", 22, "shDist");
            S.safeSet(ds, "ADBE Drop Shadow-0005", 62, "shSoft");

            // Smooth Z-rise + Scale settle entrance
            var sc = card.transform.scale;
            sc.setValueAtTime(tCard, [86, 86, 100]);
            sc.setValueAtTime(tCard + 0.56, [100, 100, 100]);
            S.applyStudioEase(sc, "bart_left_peak");

            var op = card.transform.opacity;
            op.setValueAtTime(tCard, 0);
            op.setValueAtTime(tCard + 0.34, 100);
            S.applyStudioEase(op, "studio");

            var titleLyr = null;
            if (spec.title) {
                titleLyr = comp.layers.addText(S.sanitizeStudioText(spec.title));
                titleLyr.name = card.name + "_TITLE";
                titleLyr.threeDLayer = true;
                titleLyr.motionBlur = true;
                titleLyr.inPoint = S.staggerTime(comp, tCard, 1, 3);
                titleLyr.outPoint = outT;
                var tp = titleLyr.property("ADBE Text Properties").property("ADBE Text Document");
                var td = tp.value;
                td.font = S.tokens.typography.display.bold;
                td.fontSize = spec.titleSize || Math.min(58, Math.round(h * 0.24));
                td.tracking = -28;
                td.fillColor = S.safeColor("offWhite");
                td.justification = ParagraphJustification.CENTER_JUSTIFY;
                tp.setValue(td);
                S.centerAnchorToRect(titleLyr, titleLyr.inPoint + 0.05);
                titleLyr.transform.position.setValue([cx, cy - (spec.sub ? 16 : 0), -3]);
                titleLyr.parent = card;
            }
            var subLyr = null;
            if (spec.sub) {
                subLyr = comp.layers.addText(S.sanitizeStudioText(spec.sub).toUpperCase());
                subLyr.name = card.name + "_SUB";
                subLyr.threeDLayer = true;
                subLyr.motionBlur = true;
                subLyr.inPoint = S.staggerTime(comp, tCard, 2, 3);
                subLyr.outPoint = outT;
                var sp = subLyr.property("ADBE Text Properties").property("ADBE Text Document");
                var sd = sp.value;
                sd.font = S.tokens.typography.ui.semiBold;
                sd.fontSize = 18;
                sd.tracking = 120;
                sd.fillColor = S.safeColor(spec.accent || "slateSecondary");
                sd.justification = ParagraphJustification.CENTER_JUSTIFY;
                sp.setValue(sd);
                S.centerAnchorToRect(subLyr, subLyr.inPoint + 0.05);
                subLyr.transform.position.setValue([cx, cy + 32, -3]);
                subLyr.parent = card;
            }
            built.push({ card: card, title: titleLyr, sub: subLyr, center: [cx, cy], size: [w, h] });
        }
        S.log("[Dept24-UIInteractions] Built Bento Grid Cascade (" + built.length + " cards)");
        return built;
    };

    // 2. Realistic 3D Glass Toggle Switch (STUDIO.X 7F6U7hACnO4)
    S.UIInteractions.create3DGlassToggleSwitch = function (comp, tFlip, opts) {
        var o = opts || {};
        var w = o.width || 240;
        var h = o.height || 124;
        var pad = Math.round(h * 0.11);
        var knobD = h - pad * 2;
        var travelX = (w - h) * 0.5;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;
        var inT = (o.inPoint !== undefined) ? o.inPoint : 0;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var flipDur = o.flipDuration || 0.42;

        // Track Pill
        var track = comp.layers.addShape();
        track.name = o.name || "GLASS_TOGGLE_TRACK";
        track.threeDLayer = (o.threeD !== false);
        track.motionBlur = true;
        track.inPoint = inT;
        track.outPoint = outT;
        track.transform.position.setValue([cx, cy, o.z || 0]);

        var tGrp = track.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var tVec = tGrp.property("ADBE Vectors Group");
        var tRect = tVec.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(tRect, "ADBE Vector Rect Size", [w, h], "trackSz");
        S.safeSet(tRect, "ADBE Vector Rect Roundness", h * 0.5, "trackPill");
        var tFill = tVec.addProperty("ADBE Vector Graphic - Fill");
        var tCol = tFill.property("ADBE Vector Fill Color");
        tCol.setValueAtTime(tFlip, S.safeColor("obsidianRim"));
        tCol.setValueAtTime(tFlip + flipDur, S.safeColor(o.onColor || "emerald"));
        S.applyStudioEase(tCol, "bart_left_peak");
        var tSt = tVec.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(tSt, "ADBE Vector Stroke Color", S.safeColor("offWhite"), "rimCol");
        S.safeSet(tSt, "ADBE Vector Stroke Opacity", 28, "rimOp");
        S.safeSet(tSt, "ADBE Vector Stroke Width", 2.0, "rimW");

        // Thumb Knob (detached forward Z: -6 with squash-stretch & Bounce!)
        var knob = comp.layers.addShape();
        knob.name = track.name + "_KNOB";
        knob.threeDLayer = (o.threeD !== false);
        knob.motionBlur = true;
        knob.inPoint = inT;
        knob.outPoint = outT;
        knob.parent = track;

        var kGrp = knob.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var kVec = kGrp.property("ADBE Vectors Group");
        var kEll = kVec.addProperty("ADBE Vector Shape - Ellipse");
        S.safeSet(kEll, "ADBE Vector Ellipse Size", [knobD, knobD], "knobSz");
        var kFill = kVec.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(kFill, "ADBE Vector Fill Color", S.safeColor("offWhite"), "knobCol");

        var kDS = S.addEffect(knob, "ADBE Drop Shadow", "Knob_Shadow");
        S.safeSet(kDS, "ADBE Drop Shadow-0002", S.pctTo255(42), "op");
        S.safeSet(kDS, "ADBE Drop Shadow-0004", 10, "dist");
        S.safeSet(kDS, "ADBE Drop Shadow-0005", 24, "soft");

        var kPos = knob.transform.position;
        kPos.setValueAtTime(tFlip, [-travelX, 0, -6]);
        kPos.setValueAtTime(tFlip + flipDur, [travelX, 0, -6]);
        S.applyStudioEase(kPos, "bart_left_peak");
        S.applyInertialBounce(kPos, 0.032, 2.2, 4.0, 1.4);

        // Tactile horizontal stretch mid-slide
        var kSc = knob.transform.scale;
        kSc.setValueAtTime(tFlip, [100, 100, 100]);
        kSc.setValueAtTime(tFlip + flipDur * 0.45, [116, 90, 100]);
        kSc.setValueAtTime(tFlip + flipDur, [100, 100, 100]);
        S.applyStudioEase(kSc, "bart_mid_whip");

        S.log("[Dept24-UIInteractions] Built 3D Glass Toggle Switch flipping at t=" + tFlip.toFixed(2) + "s");
        return { track: track, knob: knob };
    };

    // 3. Reusable SaaS Live Search Bar with Typing Expression (Bart_VFX HDgtlmVBut0)
    S.UIInteractions.createLiveSearchBarTyping = function (comp, queryStr, tStart, opts) {
        var o = opts || {};
        var cleanQ = S.sanitizeStudioText(queryStr || "Search motion systems...");
        var w = o.width || 780;
        var h = o.height || 92;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.48;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var typeDur = o.typeDuration || Math.max(0.8, cleanQ.length * 0.055);
        var tTypeStart = tStart + 0.35;

        // Pill Bar Container
        var bar = comp.layers.addShape();
        bar.name = o.name || "SAAS_SEARCH_BAR";
        bar.threeDLayer = (o.threeD !== false);
        bar.motionBlur = true;
        bar.inPoint = tStart;
        bar.outPoint = outT;
        bar.transform.position.setValue([cx, cy, o.z || 0]);

        var bGrp = bar.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var bVec = bGrp.property("ADBE Vectors Group");
        var bRect = bVec.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(bRect, "ADBE Vector Rect Size", [w, h], "barSz");
        S.safeSet(bRect, "ADBE Vector Rect Roundness", h * 0.5, "barPill");
        var bFill = bVec.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(bFill, "ADBE Vector Fill Color", S.safeColor("obsidianCardFill"), "barFill");
        S.safeSet(bFill, "ADBE Vector Fill Opacity", 92, "barOp");
        var bSt = bVec.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(bSt, "ADBE Vector Stroke Color", S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent), "barStCol");
        S.safeSet(bSt, "ADBE Vector Stroke Width", 2.0, "barStW");

        // Vector Magnifier Icon inside left padding (ZERO emojis!)
        var iconGrp = bar.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        iconGrp.name = "Vector_Magnifier";
        var iVec = iconGrp.property("ADBE Vectors Group");
        var lens = iVec.addProperty("ADBE Vector Shape - Ellipse");
        S.safeSet(lens, "ADBE Vector Ellipse Size", [22, 22], "lensSz");
        S.safeSet(lens, "ADBE Vector Ellipse Position", [-w * 0.5 + 48, -3], "lensPos");
        var handle = iVec.addProperty("ADBE Vector Shape - Group");
        var hSh = new Shape();
        hSh.vertices = [[-w * 0.5 + 56, 5], [-w * 0.5 + 66, 15]];
        hSh.closed = false;
        handle.property("ADBE Vector Shape").setValue(hSh);
        var iSt = iVec.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(iSt, "ADBE Vector Stroke Color", S.safeColor("slateSecondary"), "iCol");
        S.safeSet(iSt, "ADBE Vector Stroke Width", 3.0, "iW");
        S.safeSet(iSt, "ADBE Vector Stroke Line Cap", 2, "iCap");

        // Typing Text with live blinking caret expression
        var txt = comp.layers.addText(cleanQ);
        txt.name = bar.name + "_TYPING_TEXT";
        txt.threeDLayer = (o.threeD !== false);
        txt.inPoint = tStart;
        txt.outPoint = outT;
        var tp = txt.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tp.value;
        td.font = S.tokens.typography.ui.semiBold;
        td.fontSize = o.fontSize || 32;
        td.tracking = -8;
        td.fillColor = S.safeColor("offWhite");
        td.justification = ParagraphJustification.LEFT_JUSTIFY;
        tp.setValue(td);

        var escapedQ = cleanQ.replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
        tp.expression =
            "var full = \"" + escapedQ + "\";\r" +
            "var t0 = " + tTypeStart.toFixed(3) + ";\r" +
            "var dur = " + typeDur.toFixed(3) + ";\r" +
            "var p = clamp((time - t0) / Math.max(0.01, dur), 0, 1);\r" +
            "var n = Math.floor(p * full.length);\r" +
            "var blink = (Math.floor(time * 2.6) % 2 === 0) ? \"|\" : \"\";\r" +
            "full.substr(0, n) + ((time >= t0 - 0.25) ? blink : \"\");";

        txt.transform.position.setValue([cx - w * 0.5 + 90, cy + 11, (o.z || 0) - 3]);
        txt.parent = bar;

        var bSc = bar.transform.scale;
        bSc.setValueAtTime(tStart, [88, 88, 100]);
        bSc.setValueAtTime(tStart + 0.45, [100, 100, 100]);
        S.applyStudioEase(bSc, "bart_left_peak");

        S.log("[Dept24-UIInteractions] Built Live Search Bar Typing ('" + cleanQ + "')");
        return { bar: bar, textLayer: txt, finishTime: tTypeStart + typeDur };
    };

    // 4. Vector Cursor Flight + Click Depression + Expanding Ripple
    S.UIInteractions.createCursorClickInteraction = function (comp, startXY, clickXY, tArrive, opts) {
        var o = opts || {};
        var travelDur = o.travelDuration || 0.58;
        var tStart = Math.max(0, tArrive - travelDur);
        var outT = (o.outPoint !== undefined) ? o.outPoint : (tArrive + 1.2);

        // Clean Vector Pointer Arrow (ZERO PNG artifacts, razor-sharp at any scale!)
        var cur = comp.layers.addShape();
        cur.name = o.name || "UI_VECTOR_CURSOR";
        cur.motionBlur = true;
        cur.inPoint = tStart;
        cur.outPoint = outT;

        var grp = cur.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vecs = grp.property("ADBE Vectors Group");
        var ptr = vecs.addProperty("ADBE Vector Shape - Group");
        var sh = new Shape();
        sh.vertices = [[0, 0], [0, 34], [9, 26], [15, 39], [20, 36], [14, 23], [26, 23]];
        sh.closed = true;
        ptr.property("ADBE Vector Shape").setValue(sh);
        var fl = vecs.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(fl, "ADBE Vector Fill Color", S.safeColor("offWhite"), "curFill");
        var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(st, "ADBE Vector Stroke Color", S.safeColor("obsidianDeep"), "curSt");
        S.safeSet(st, "ADBE Vector Stroke Width", 2.4, "curStW");

        var pos = cur.transform.position;
        pos.setValueAtTime(tStart, startXY);
        pos.setValueAtTime(tArrive, clickXY);
        S.applyStudioEase(pos, "bart_left_peak");

        // Click depression (100% -> 82% -> 100%)
        var sc = cur.transform.scale;
        sc.setValueAtTime(tArrive, [100, 100]);
        sc.setValueAtTime(tArrive + 0.08, [82, 82]);
        sc.setValueAtTime(tArrive + 0.22, [100, 100]);
        S.applyStudioEase(sc, "studio");

        // Expanding Click Ripple Ring right under cursor tip
        var rip = comp.layers.addShape();
        rip.name = cur.name + "_CLICK_RIPPLE";
        rip.inPoint = tArrive + 0.05;
        rip.outPoint = tArrive + 0.65;
        rip.transform.position.setValue(clickXY);
        var rGrp = rip.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var rVec = rGrp.property("ADBE Vectors Group");
        var rEll = rVec.addProperty("ADBE Vector Shape - Ellipse");
        var rSz = rEll.property("ADBE Vector Ellipse Size");
        rSz.setValueAtTime(tArrive + 0.05, [12, 12]);
        rSz.setValueAtTime(tArrive + 0.58, [136, 136]);
        S.applyStudioEase(rSz, "bart_left_peak");
        var rSt = rVec.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(rSt, "ADBE Vector Stroke Color", S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent), "ripCol");
        S.safeSet(rSt, "ADBE Vector Stroke Width", 3.0, "ripW");
        var rOp = rip.transform.opacity;
        rOp.setValueAtTime(tArrive + 0.05, 95);
        rOp.setValueAtTime(tArrive + 0.58, 0);
        S.applyStudioEase(rOp, "studio");
        rip.moveAfter(cur);

        S.log("[Dept24-UIInteractions] Built Vector Cursor Flight + Click Ripple at t=" + tArrive.toFixed(2) + "s");
        return { cursor: cur, ripple: rip };
    };

})(AEStudio);
