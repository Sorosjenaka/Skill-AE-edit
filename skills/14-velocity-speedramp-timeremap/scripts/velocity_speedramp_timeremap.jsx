// ============================================================================
// AE_STUDIO_40DEPT — Department 14: Velocity Speed-Ramp, Time-Remap & Trails
// DNA: STUDIO.X (26_0KahdQ2k), jayd3nfx (RTNz9jjf17Y, QgO0KZxEW5o)
//
// CRITICAL AE 2026 TIME-REMAPPING SAFETY LAW:
//   NEVER delete all keyframes on `ADBE Time Remapping` (`while(numKeys>0)`)
//   because removing all keys disables/hides Time Remapping on the layer!
//   ALWAYS insert new keyframes FIRST via `setValueAtTime()`, then prune ONLY
//   trailing default keys beyond the final target timestamp!
//
// Provides:
//   - applyVelocitySpeedRamp(): True beat-locked Time-Remapping velocity curve
//     (slow anticipation -> high-speed snap across beat -> smooth optical flow
//     settle with Frame Blending `PIXEL_MOTION`).
//   - applyReverseBounceLoop(): Clean forward -> reverse snap -> forward loop
//     for high-energy music/anime edits (DNA: jayd3nfx RTNz9jjf17Y).
//   - applyEchoMotionTrail(): Stylistic translucent motion trails (`ADBE Echo`
//     Composite in Back / Maximum) synced to fast action/velocity spikes.
//   - applyStylizedPosterizeAccent(): Selective 12fps / 15fps anime/editorial
//     stutter accent (`ADBE Posterize Time`) on an action beat or adjustment.
// ============================================================================

(function (S) {
    S.VelocityRamp = {};

    function _safeSetTimeRemapKeys(layer, keyPairs, easePreset) {
        if (!layer.canSetTimeRemapEnabled) {
            throw new Error("[Dept14-VelocityRamp] Layer '" + layer.name + "' does not support Time Remapping (must be footage or Pre-Comp).");
        }
        layer.timeRemapEnabled = true;
        var tr = layer.property("ADBE Time Remapping");
        var maxCompT = -1;
        // 1. Insert all desired keyframes FIRST (never wipe to 0 keys!)
        for (var i = 0; i < keyPairs.length; i++) {
            var compT = keyPairs[i][0];
            var srcT = keyPairs[i][1];
            tr.setValueAtTime(compT, srcT);
            if (compT > maxCompT) maxCompT = compT;
        }
        // 2. Remove ONLY default trailing keys strictly past maxCompT + 0.01s
        for (var k = tr.numKeys; k >= 1; k--) {
            if (tr.keyTime(k) > maxCompT + 0.01) {
                tr.removeKey(k);
            }
        }
        S.applyStudioEase(tr, easePreset || "bart_mid_whip");
        return tr;
    }

    // 1. Beat-Locked Velocity Speed-Ramp (Slow Anticipation -> Fast Snap -> Smooth Settle)
    // beatTime: exact comp timestamp of the audio hit/drop
    S.VelocityRamp.applyVelocitySpeedRamp = function (layer, beatTime, opts) {
        var o = opts || {};
        var tIn = (o.startTime !== undefined) ? o.startTime : layer.inPoint;
        var tOut = (o.endTime !== undefined) ? o.endTime : layer.outPoint;
        var srcStart = (o.srcStart !== undefined) ? o.srcStart : 0.0;
        var srcBeat = (o.srcBeat !== undefined) ? o.srcBeat : Math.max(0.5, (beatTime - tIn) * 0.65);
        var snapAdvanceSrc = (o.snapAdvanceSrc !== undefined) ? o.snapAdvanceSrc : 1.15; // Fast forward jump during snap!
        var snapDurComp = (o.snapDuration !== undefined) ? o.snapDuration : 0.28;
        var settleSrcRate = (o.settleRate !== undefined) ? o.settleRate : 0.35; // Smooth 35% slow-mo settle

        var tSnapEnd = Math.min(tOut - 0.1, beatTime + snapDurComp);
        var srcSnapEnd = srcBeat + snapAdvanceSrc;
        var srcEnd = srcSnapEnd + Math.max(0.05, (tOut - tSnapEnd) * settleSrcRate);

        // Enable Pixel Motion Optical Flow for butter-smooth slow-mo sections
        try {
            layer.frameBlendingType = FrameBlendingType.PIXEL_MOTION;
            layer.containingComp.frameBlending = true;
        } catch (e) {}

        var tr = _safeSetTimeRemapKeys(layer, [
            [tIn, srcStart],
            [beatTime, srcBeat],
            [tSnapEnd, srcSnapEnd],
            [tOut, srcEnd]
        ], o.ease || "bart_mid_whip");

        // Optional radial fast blur burst during the velocity snap window
        if (o.withSnapBlur !== false) {
            var rfb = S.addEffect(layer, "CC Radial Fast Blur", "Velocity_Snap_Blur");
            var amt = rfb.property("CC Radial Fast Blur-0002");
            if (amt) {
                amt.setValueAtTime(Math.max(tIn, beatTime - 0.08), 0);
                amt.setValueAtTime(beatTime + snapDurComp * 0.45, o.peakBlur || 42);
                amt.setValueAtTime(tSnapEnd + 0.12, 0);
                S.applyStudioEase(amt, "bart_mid_whip");
            }
        }

        S.log("[Dept14-VelocityRamp] Applied Velocity Speed-Ramp on '" + layer.name + "' (beat=" + beatTime.toFixed(2) + "s)");
        return tr;
    };

    // 2. High-Energy Reverse Bounce Edit (Forward -> Rewind Snap -> Forward — jayd3nfx RTNz9jjf17Y)
    S.VelocityRamp.applyReverseBounceLoop = function (layer, tTrigger, opts) {
        var o = opts || {};
        var tIn = (o.startTime !== undefined) ? o.startTime : layer.inPoint;
        var tOut = (o.endTime !== undefined) ? o.endTime : layer.outPoint;
        var rewindCompDur = (o.rewindDur !== undefined) ? o.rewindDur : 0.24;
        var rewindSrcSpan = (o.rewindSrcSpan !== undefined) ? o.rewindSrcSpan : 0.65;
        var srcAtTrigger = (o.srcAtTrigger !== undefined) ? o.srcAtTrigger : Math.max(rewindSrcSpan + 0.1, tTrigger - tIn);

        var tBackDone = Math.min(tOut - 0.15, tTrigger + rewindCompDur);
        var srcBack = Math.max(0.02, srcAtTrigger - rewindSrcSpan);
        var srcFinal = srcBack + Math.max(0.2, (tOut - tBackDone) * 0.85);

        try {
            layer.frameBlendingType = FrameBlendingType.PIXEL_MOTION;
            layer.containingComp.frameBlending = true;
        } catch (e) {}

        var tr = _safeSetTimeRemapKeys(layer, [
            [tIn, Math.max(0, srcAtTrigger - (tTrigger - tIn))],
            [tTrigger, srcAtTrigger],
            [tBackDone, srcBack],
            [tOut, srcFinal]
        ], "whip");

        S.log("[Dept14-VelocityRamp] Applied Reverse Bounce Loop on '" + layer.name + "' at t=" + tTrigger.toFixed(2) + "s");
        return tr;
    };

    // 3. Translucent Echo Motion Trails (ADBE Echo)
    S.VelocityRamp.applyEchoMotionTrail = function (layer, opts) {
        var o = opts || {};
        var comp = layer.containingComp;
        var echo = S.addEffect(layer, "ADBE Echo", "Velocity_Echo_Trail");
        S.safeSet(echo, "ADBE Echo-0001", -(o.frameSpacing || 2) / comp.frameRate, "echoTime");
        S.safeSet(echo, "ADBE Echo-0002", o.numEchoes || 5, "numEchoes");
        S.safeSet(echo, "ADBE Echo-0003", o.startIntensity || 0.72, "startIntensity");
        S.safeSet(echo, "ADBE Echo-0004", o.decay || 0.65, "decay");
        S.safeSet(echo, "ADBE Echo-0005", o.operator || 6, "compositeInBack"); // 2=Max, 6=Composite in Back
        S.log("[Dept14-VelocityRamp] Applied ADBE Echo trail (" + (o.numEchoes || 5) + " ghosts) on '" + layer.name + "'");
        return echo;
    };

    // 4. Stylized 12fps / 15fps Posterize Time Accent (Anime / Editorial Cutout Stutter)
    S.VelocityRamp.applyStylizedPosterizeAccent = function (layer, targetFps) {
        var fps = targetFps || 12;
        var pt = S.addEffect(layer, "ADBE Posterize Time", "Stylized_Posterize_" + fps + "fps");
        S.safeSet(pt, "ADBE Posterize Time-0001", fps, "frameRate");
        S.log("[Dept14-VelocityRamp] Applied Stylized Posterize Time (" + fps + "fps) on '" + layer.name + "'");
        return pt;
    };

})(AEStudio);
