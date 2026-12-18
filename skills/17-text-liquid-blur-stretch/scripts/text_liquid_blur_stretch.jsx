// ============================================================================
// AE_STUDIO_40DEPT — Department 17: Liquid Blur Morph, Tracking & Elastic Text
// DNA: jayd3nfx (J-kjK87Yh_w, JHiag0C2a0k), STUDIO.X (qQdC-zaBsNs)
//
// Provides:
//   - createLiquidGooeyTextMorph(): Seamless liquid/gooey blur morph between
//     2+ words using `ADBE Gaussian Blur 2` + `ADBE Simple Choker` matte
//     threshold + cross-fade & subtle liquid scale pulse.
//   - createWideTrackingPullIn(): Cinematic Apple/film wide-tracking pull-in
//     (+280 -> -35) synced with directional opacity/blur settle.
//   - createKineticElasticStretch(): High-impact horizontal/vertical elastic
//     scale stretch + pixel-stretch accent (`CC Scale Wipe`) on beat drops.
// ============================================================================

(function (S) {
    S.TextLiquid = {};

    // 1. Liquid / Gooey Blur Morph Between Sequential Words (jayd3nfx J-kjK87Yh_w)
    // words: ["BUILD", "FASTER", "SHIP NOW"]
    S.TextLiquid.createLiquidGooeyTextMorph = function (comp, words, tStart, opts) {
        var o = opts || {};
        if (!words || words.length < 2) {
            throw new Error("[Dept17-TextLiquid] createLiquidGooeyTextMorph requires >= 2 words.");
        }
        var holdSec = (o.holdSec !== undefined) ? o.holdSec : 1.15;
        var morphSec = (o.morphSec !== undefined) ? o.morphSec : 0.44;
        var totalDur = words.length * holdSec + 0.5;
        var preComp = app.project.items.addComp(
            (o.name || "LIQUID_TEXT_MORPH") + "_COMP",
            comp.width, comp.height, 1.0, totalDur, comp.frameRate
        );
        preComp.motionBlur = true;
        var cx = preComp.width * 0.5;
        var cy = preComp.height * S.tokens.safeLayout.opticalCenterYRatio;

        var wordLayers = [];
        for (var i = 0; i < words.length; i++) {
            var wStart = i * holdSec;
            var wEnd = (i === words.length - 1) ? totalDur : ((i + 1) * holdSec + morphSec * 0.5);
            var lyr = preComp.layers.addText(S.sanitizeStudioText(words[i]));
            lyr.name = "MORPH_WORD_" + (i + 1);
            lyr.motionBlur = true;
            lyr.inPoint = Math.max(0, wStart - morphSec * 0.5);
            lyr.outPoint = Math.min(totalDur, wEnd);

            var tp = lyr.property("ADBE Text Properties").property("ADBE Text Document");
            var td = tp.value;
            td.font = o.font || S.tokens.typography.display.black;
            td.fontSize = o.fontSize || 118;
            td.tracking = -34;
            td.fillColor = S.safeColor(o.color || "offWhite");
            td.justification = ParagraphJustification.CENTER_JUSTIFY;
            tp.setValue(td);
            S.centerAnchorToRect(lyr, wStart + 0.05);
            lyr.transform.position.setValue([cx, cy]);

            var op = lyr.transform.opacity;
            var sc = lyr.transform.scale;
            if (i > 0) {
                op.setValueAtTime(wStart - morphSec * 0.5, 0);
                op.setValueAtTime(wStart + morphSec * 0.25, 100);
                sc.setValueAtTime(wStart - morphSec * 0.5, [90, 108]);
                sc.setValueAtTime(wStart + morphSec * 0.35, [100, 100]);
            } else {
                op.setValueAtTime(0, 0);
                op.setValueAtTime(0.32, 100);
                sc.setValueAtTime(0, [92, 92]);
                sc.setValueAtTime(0.42, [100, 100]);
            }
            if (i < words.length - 1) {
                var nextT = (i + 1) * holdSec;
                op.setValueAtTime(nextT - morphSec * 0.25, 100);
                op.setValueAtTime(nextT + morphSec * 0.5, 0);
                sc.setValueAtTime(nextT - morphSec * 0.25, [100, 100]);
                sc.setValueAtTime(nextT + morphSec * 0.5, [112, 90]);
            }
            S.applyStudioEase(op, "bart_mid_whip");
            S.applyStudioEase(sc, "bart_mid_whip");
            wordLayers.push(lyr);
        }

        // Gooey Liquid Fusion Adjustment Layer inside Pre-Comp (Gaussian Blur + Simple Choker!)
        var adj = preComp.layers.addSolid([1, 1, 1], "LIQUID_GOOEY_FILTER", preComp.width, preComp.height, 1.0, totalDur);
        adj.adjustmentLayer = true;
        adj.moveToBeginning();
        var gb = S.addEffect(adj, "ADBE Gaussian Blur 2", "Gooey_Blur");
        var bProp = gb.property("ADBE Gaussian Blur 2-0001");
        var ch = S.addEffect(adj, "ADBE Simple Choker", "Gooey_Choker");
        var cProp = ch.property("ADBE Simple Choker-0001");

        for (var m = 1; m < words.length; m++) {
            var mCenter = m * holdSec;
            if (bProp) {
                bProp.setValueAtTime(mCenter - morphSec * 0.55, 0);
                bProp.setValueAtTime(mCenter, o.peakBlur || 34);
                bProp.setValueAtTime(mCenter + morphSec * 0.55, 0);
            }
            if (cProp) {
                cProp.setValueAtTime(mCenter - morphSec * 0.55, 0);
                cProp.setValueAtTime(mCenter, o.peakChoke || 13);
                cProp.setValueAtTime(mCenter + morphSec * 0.55, 0);
            }
        }
        if (bProp) S.applyStudioEase(bProp, "bart_mid_whip");
        if (cProp) S.applyStudioEase(cProp, "bart_mid_whip");

        var host = comp.layers.add(preComp);
        host.name = o.name || "LIQUID_TEXT_MORPH";
        host.startTime = tStart;
        host.inPoint = tStart;
        host.outPoint = Math.min(comp.duration, tStart + totalDur);
        host.motionBlur = true;
        if (o.withGlow) S.applyStudioGlow(host);

        S.log("[Dept17-TextLiquid] Built Liquid Gooey Text Morph (" + words.length + " words)");
        return { preComp: preComp, hostLayer: host, wordLayers: wordLayers };
    };

    // 2. Cinematic Wide-Tracking Pull-In (+280 -> -35 with Blur Focus Settle)
    S.TextLiquid.createWideTrackingPullIn = function (comp, textStr, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 1.15;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        var lyr = comp.layers.addText(S.sanitizeStudioText(textStr));
        lyr.name = o.name || "WIDE_TRACKING_TITLE";
        lyr.threeDLayer = (o.threeD !== false);
        lyr.motionBlur = true;
        lyr.inPoint = tStart;
        lyr.outPoint = outT;

        var tp = lyr.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tp.value;
        td.font = o.font || S.tokens.typography.display.semiBold;
        td.fontSize = o.fontSize || 88;
        td.tracking = (o.endTracking !== undefined) ? o.endTracking : -34;
        td.fillColor = S.safeColor(o.color || "offWhite");
        td.justification = ParagraphJustification.CENTER_JUSTIFY;
        tp.setValue(td);
        S.centerAnchorToRect(lyr, tStart + 0.05);
        lyr.transform.position.setValue([
            (o.x !== undefined) ? o.x : comp.width * 0.5,
            (o.y !== undefined) ? o.y : comp.height * S.tokens.safeLayout.opticalCenterYRatio,
            o.z || 0
        ]);

        // Native AE Text Animator: Tracking + Blur + Opacity pull-in
        var anim = lyr.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        anim.name = "Wide_Tracking_PullIn";
        var props = anim.property("ADBE Text Animator Properties");
        var trk = props.addProperty("ADBE Text Track Amount");
        trk.setValueAtTime(tStart, o.startTrackAmount || 160);
        trk.setValueAtTime(tStart + dur, 0);
        S.applyStudioEase(trk, "bart_left_peak");

        var blr = props.addProperty("ADBE Text Blur");
        blr.setValueAtTime(tStart, [42, 6]);
        blr.setValueAtTime(tStart + dur * 0.72, [0, 0]);
        S.applyStudioEase(blr, "bart_left_peak");

        var op = lyr.transform.opacity;
        op.setValueAtTime(tStart, 0);
        op.setValueAtTime(tStart + dur * 0.45, 100);
        S.applyStudioEase(op, "studio");

        S.log("[Dept17-TextLiquid] Created Wide-Tracking Cinematic Pull-In '" + textStr + "'");
        return lyr;
    };

    // 3. Kinetic Elastic Stretch + Optional Viral Pixel Stretch Accent (STUDIO.X qQdC-zaBsNs)
    S.TextLiquid.createKineticElasticStretch = function (comp, textStr, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.62;
        var lyr = comp.layers.addText(S.sanitizeStudioText(textStr));
        lyr.name = o.name || "ELASTIC_STRETCH_TITLE";
        lyr.threeDLayer = (o.threeD !== false);
        lyr.motionBlur = true;
        lyr.inPoint = tStart;
        lyr.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        var tp = lyr.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tp.value;
        td.font = o.font || S.tokens.typography.display.black;
        td.fontSize = o.fontSize || 112;
        td.tracking = -38;
        td.fillColor = S.safeColor(o.color || "offWhite");
        td.justification = ParagraphJustification.CENTER_JUSTIFY;
        tp.setValue(td);
        S.centerAnchorToRect(lyr, tStart + 0.05);
        lyr.transform.position.setValue([
            (o.x !== undefined) ? o.x : comp.width * 0.5,
            (o.y !== undefined) ? o.y : comp.height * S.tokens.safeLayout.opticalCenterYRatio,
            o.z || 0
        ]);

        // Squash-and-Stretch non-uniform elastic scale snap (165x58 -> 94x108 -> 100x100)
        var sc = lyr.transform.scale;
        var s0 = lyr.threeDLayer ? [168, 56, 100] : [168, 56];
        var s1 = lyr.threeDLayer ? [93, 109, 100] : [93, 109];
        var s2 = lyr.threeDLayer ? [100, 100, 100] : [100, 100];
        sc.setValueAtTime(tStart, s0);
        sc.setValueAtTime(tStart + dur * 0.52, s1);
        sc.setValueAtTime(tStart + dur, s2);
        S.applyStudioEase(sc, "bart_left_peak");

        if (o.pixelStretchAccent) {
            var sw = S.addEffect(lyr, "CC Scale Wipe", "Viral_Pixel_Stretch");
            var stProp = sw.property("CC Scale Wipe-0001"); // Stretch
            if (stProp) {
                stProp.setValueAtTime(tStart, 18);
                stProp.setValueAtTime(tStart + dur * 0.65, 0);
                S.applyStudioEase(stProp, "bart_left_peak");
            }
            S.safeSet(sw, "CC Scale Wipe-0003", 90, "direction");
        }

        S.log("[Dept17-TextLiquid] Created Kinetic Elastic Stretch '" + textStr + "'");
        return lyr;
    };

})(AEStudio);
