// ============================================================================
// AE_STUDIO_40DEPT — Department 33: Dynamic Spoken Captions Engine
// DNA: Bart_VFX (qoihLiG8LXI), STUDIO.X (qiFP9SC5zZ8, rdBJa35FwHw)
//
// Builds audio-synced word-by-word / phrase dynamic subtitles where:
//   - Active spoken word pops cleanly to 112% scale + 100% full brightness
//   - Travelling Glowing Pill Highlight smoothly glides to the active word
//     using measured `sourceRectAtTime()` bounds (zero misalignment!)
//   - Inactive words dim gracefully to 60% opacity so eyes track effortlessly
//   - Automatically respects 9:16 Reels/Shorts Safe Zone (Y <= 72% height!)
// ============================================================================

(function (S) {
    S.DynamicCaptions = {};

    // wordTimings: [{ word: "STOP", start: 0.40, end: 0.72 }, { word: "WASTING", start: 0.72, end: 1.08 }, ...]
    S.DynamicCaptions.buildPhraseCaptionBlock = function (comp, wordTimings, opts) {
        var o = opts || {};
        if (!wordTimings || wordTimings.length === 0) {
            throw new Error("[Dept33-DynamicCaptions] wordTimings array cannot be empty.");
        }
        var isVertical = (comp.height > comp.width);
        var fontSize = o.fontSize || (isVertical ? 68 : 62);
        var gapPx = (o.wordGapPx !== undefined) ? o.wordGapPx : Math.round(fontSize * 0.34);
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        // Respect 9:16 TikTok/Reels/Shorts bottom 22% danger zone! Default safe Y = 68% on vertical, 82% on 16:9
        var cy = (o.y !== undefined) ? o.y : (isVertical ? comp.height * 0.68 : comp.height * 0.82);
        var blockIn = wordTimings[0].start;
        var blockOut = wordTimings[wordTimings.length - 1].end + (o.tailHold || 0.12);
        var activeScale = (o.activeScalePct !== undefined) ? o.activeScalePct : 112;
        var dimOpacity = (o.inactiveOpacityPct !== undefined) ? o.inactiveOpacityPct : 60;
        var accentHex = o.pillColor || S.tokens.palette.defaultSceneAccent;
        var useUpper = (o.uppercase !== false);

        var parentNull = comp.layers.addNull(comp.duration);
        parentNull.name = o.name || ("CAPTION_BLOCK_" + Math.round(blockIn * 100));
        parentNull.inPoint = Math.max(0, blockIn - 0.08);
        parentNull.outPoint = Math.min(comp.duration, blockOut);
        parentNull.transform.position.setValue([cx, cy]);

        // 1. Measure all words first to compute exact centered horizontal layout
        var items = [];
        var totalW = 0;
        for (var i = 0; i < wordTimings.length; i++) {
            var wt = wordTimings[i];
            var txtStr = S.sanitizeStudioText(useUpper ? String(wt.word).toUpperCase() : String(wt.word));
            var lyr = comp.layers.addText(txtStr);
            lyr.name = parentNull.name + "_W" + (i + 1) + "_" + txtStr.substring(0, 8);
            lyr.motionBlur = true;
            lyr.inPoint = parentNull.inPoint;
            lyr.outPoint = parentNull.outPoint;

            var tp = lyr.property("ADBE Text Properties").property("ADBE Text Document");
            var td = tp.value;
            td.font = o.font || S.tokens.typography.display.black;
            td.fontSize = fontSize;
            td.tracking = -24;
            td.fillColor = S.safeColor("offWhite");
            td.justification = ParagraphJustification.CENTER_JUSTIFY;
            tp.setValue(td);

            // Soft contrast shadow for legibility over any B-roll / footage
            var ds = S.addEffect(lyr, "ADBE Drop Shadow", "Caption_Legibility_Shadow");
            S.safeSet(ds, "ADBE Drop Shadow-0001", S.safeColor("obsidianDeep"), "shCol");
            S.safeSet(ds, "ADBE Drop Shadow-0002", S.pctTo255(78), "shOp");
            S.safeSet(ds, "ADBE Drop Shadow-0004", 6, "shDist");
            S.safeSet(ds, "ADBE Drop Shadow-0005", 22, "shSoft");

            var r = S.centerAnchorToRect(lyr, blockIn + 0.02);
            items.push({ layer: lyr, rect: r, timing: wt });
            totalW += r.width + (i > 0 ? gapPx : 0);
        }

        // Auto-fit into 82% horizontal safe zone if phrase is wide
        var maxW = comp.width * (isVertical ? 0.78 : 0.82);
        var fitScale = (totalW > maxW && totalW > 0) ? (maxW / totalW) * 100.0 : 100.0;

        // 2. Position words & keyframe Active Pop (112%) + Inactive Dim (60%)
        var cursorX = -totalW * 0.5;
        var pillStops = [];
        for (var j = 0; j < items.length; j++) {
            var it = items[j];
            var wordCenterX = cursorX + it.rect.width * 0.5;
            it.layer.transform.position.setValue([cx + wordCenterX, cy]);
            it.layer.parent = parentNull;

            var ws = it.timing.start;
            var we = it.timing.end;
            var snap = Math.min(0.09, Math.max(0.04, (we - ws) * 0.28));

            var sc = it.layer.transform.scale;
            sc.setValueAtTime(Math.max(parentNull.inPoint, ws - snap), [100, 100]);
            sc.setValueAtTime(ws + snap * 0.4, [activeScale, activeScale]);
            sc.setValueAtTime(Math.max(ws + snap * 0.5, we - snap * 0.3), [activeScale, activeScale]);
            sc.setValueAtTime(Math.min(parentNull.outPoint, we + snap), [100, 100]);
            S.applyStudioEase(sc, "bart_left_peak");

            var op = it.layer.transform.opacity;
            op.setValueAtTime(Math.max(parentNull.inPoint, ws - snap), dimOpacity);
            op.setValueAtTime(ws + snap * 0.3, 100);
            op.setValueAtTime(Math.max(ws + snap * 0.4, we - snap * 0.2), 100);
            op.setValueAtTime(Math.min(parentNull.outPoint, we + snap), dimOpacity);
            S.applyStudioEase(op, "studio");

            pillStops.push({
                t: ws,
                localX: wordCenterX,
                w: it.rect.width + 34,
                h: it.rect.height + 22
            });
            cursorX += it.rect.width + gapPx;
        }

        // 3. Travelling Glowing Highlight Pill gliding behind active spoken word!
        var pill = null;
        if (o.withGlowingPill !== false) {
            pill = comp.layers.addShape();
            pill.name = parentNull.name + "_ACTIVE_PILL";
            pill.motionBlur = true;
            pill.inPoint = parentNull.inPoint;
            pill.outPoint = parentNull.outPoint;
            pill.transform.position.setValue([cx + pillStops[0].localX, cy]);
            pill.parent = parentNull;

            var pGrp = pill.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var pVec = pGrp.property("ADBE Vectors Group");
            var pRect = pVec.addProperty("ADBE Vector Shape - Rect");
            var pSz = pRect.property("ADBE Vector Rect Size");
            S.safeSet(pRect, "ADBE Vector Rect Roundness", 18, "pillRnd");
            var pFill = pVec.addProperty("ADBE Vector Graphic - Fill");
            S.safeSet(pFill, "ADBE Vector Fill Color", S.safeColor(accentHex), "pillCol");
            S.safeSet(pFill, "ADBE Vector Fill Opacity", 92, "pillOp");

            var pPos = pill.transform.position;
            for (var s = 0; s < pillStops.length; s++) {
                var stp = pillStops[s];
                pPos.setValueAtTime(stp.t, [stp.localX, 0]);
                pSz.setValueAtTime(stp.t, [stp.w, stp.h]);
            }
            if (pillStops.length >= 2) {
                S.applyStudioEase(pPos, "bart_left_peak");
                S.applyStudioEase(pSz, "bart_left_peak");
            }
            S.applyStudioGlow(pill);
            pill.moveAfter(items[items.length - 1].layer);
        }

        // Block entrance pop & scale fit
        var bSc = parentNull.transform.scale;
        bSc.setValueAtTime(parentNull.inPoint, [fitScale * 0.92, fitScale * 0.92]);
        bSc.setValueAtTime(blockIn + 0.16, [fitScale, fitScale]);
        S.applyStudioEase(bSc, "bart_left_peak");

        S.log("[Dept33-DynamicCaptions] Built dynamic caption block (" + items.length + " words, vertical=" + isVertical + ")");
        return { parentNull: parentNull, words: items, activePill: pill };
    };

    // Helper: Automatically group flat word-timestamp array into 3-4 word phrase blocks
    S.DynamicCaptions.buildAllCaptions = function (comp, allWordTimings, opts) {
        var o = opts || {};
        var maxPerLine = o.maxWordsPerBlock || 3;
        var blocks = [];
        for (var i = 0; i < allWordTimings.length; i += maxPerLine) {
            var slice = allWordTimings.slice(i, i + maxPerLine);
            blocks.push(S.DynamicCaptions.buildPhraseCaptionBlock(comp, slice, o));
        }
        return blocks;
    };

})(AEStudio);
