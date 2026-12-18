// ============================================================================
// AE_STUDIO_40DEPT — Department 29: Multi-Layer SFX & Acoustic Transitions
// DNA: STUDIO.X (IuGziUqdHtI), jayd3nfx (loRa7Q02kxI), Bart_VFX (5BUKcZuUNP4)
//
// Provides:
//   - placeStackedImpactSFX(): Multi-layer 3-band acoustic stacking (Sub Drop
//     +0dB + Mid Punch -3dB + High Shimmer -6dB) aligned sample-accurately to
//     visual impact frames!
//   - applyLowPassUnderwaterTransition(): Native AE `ADBE Aud_HiLo` Low-Pass
//     filter sweep (`18000Hz -> 380Hz -> 18000Hz`) + subtle volume dip on a
//     music bed for cinematic muffled underwater / flashback transitions!
//   - syncMicroTickCounterSFX(): Automatically places decelerating micro-tick
//     audio layers synced to an animated counter curve (`fastOut` spacing!).
//   - applyDeadSilenceDrop(): Hard-cuts BGM & ambient beds cleanly to -48dB
//     for 0.65s right before a revelation/drop (`Build -> Drop -> Hit`!).
// ============================================================================

(function (S) {
    S.AudioStack = {};

    function _setAudioDb(layer, dbVal) {
        var lvl = layer.property("ADBE Audio Group").property("ADBE Audio Levels");
        if (lvl) lvl.setValue([dbVal, dbVal]);
    }

    // 1. Multi-Layer 3-Band SFX Stacking (Sub + Mid + High Shimmer)
    // items: { subItem, midItem, highItem } (FootageItem audio clips)
    S.AudioStack.placeStackedImpactSFX = function (comp, tImpact, items, opts) {
        var o = opts || {};
        var created = {};
        if (items.subItem) {
            var sL = comp.layers.add(items.subItem);
            sL.name = (o.name || "SFX_STACK") + "_01_SUB";
            sL.startTime = tImpact - (o.subPreRollSec || 0.0);
            _setAudioDb(sL, (o.subDb !== undefined) ? o.subDb : -1.5);
            created.sub = sL;
        }
        if (items.midItem) {
            var mL = comp.layers.add(items.midItem);
            mL.name = (o.name || "SFX_STACK") + "_02_MID";
            mL.startTime = tImpact - (o.midPreRollSec || 0.02);
            _setAudioDb(mL, (o.midDb !== undefined) ? o.midDb : -3.5);
            created.mid = mL;
        }
        if (items.highItem) {
            var hL = comp.layers.add(items.highItem);
            hL.name = (o.name || "SFX_STACK") + "_03_HIGH_SHIMMER";
            hL.startTime = tImpact + (o.highDelaySec || 0.015);
            _setAudioDb(hL, (o.highDb !== undefined) ? o.highDb : -7.0);
            created.high = hL;
        }
        S.log("[Dept29-AudioStack] Placed 3-band stacked impact SFX at t=" + tImpact.toFixed(3) + "s");
        return created;
    };

    // 2. Low-Pass Muffled Underwater Audio Transition (STUDIO.X IuGziUqdHtI)
    S.AudioStack.applyLowPassUnderwaterTransition = function (audioLayer, tDipStart, tDipEnd, opts) {
        var o = opts || {};
        var rampSec = (o.rampSec !== undefined) ? o.rampSec : 0.35;
        var muffledHz = (o.muffledFreqHz !== undefined) ? o.muffledFreqHz : 420;
        var openHz = 18000;

        // Native AE High-Low Pass filter (Filter Options: 2 = Low Pass)
        var lp = S.addEffect(audioLayer, "ADBE Aud_HiLo", "Acoustic_LowPass_Muffle");
        S.safeSet(lp, "ADBE Aud_HiLo-0001", 2, "filterLowPass");
        var cutoff = lp.property("ADBE Aud_HiLo-0002");
        if (cutoff) {
            cutoff.setValueAtTime(Math.max(0, tDipStart - rampSec), openHz);
            cutoff.setValueAtTime(tDipStart, muffledHz);
            cutoff.setValueAtTime(tDipEnd, muffledHz);
            cutoff.setValueAtTime(tDipEnd + rampSec, openHz);
            S.applyStudioEase(cutoff, "studio");
        }

        // Subtle -4dB level duck while underwater so VO / UI clicks stay crystal clear
        var lvl = audioLayer.property("ADBE Audio Group").property("ADBE Audio Levels");
        if (lvl) {
            var baseDb = lvl.valueAtTime(Math.max(0, tDipStart - rampSec), false);
            var duckDb = (o.duckDb !== undefined) ? o.duckDb : -4.5;
            lvl.setValueAtTime(Math.max(0, tDipStart - rampSec), baseDb);
            lvl.setValueAtTime(tDipStart, [baseDb[0] + duckDb, baseDb[1] + duckDb]);
            lvl.setValueAtTime(tDipEnd, [baseDb[0] + duckDb, baseDb[1] + duckDb]);
            lvl.setValueAtTime(tDipEnd + rampSec, baseDb);
            S.applyStudioEase(lvl, "studio");
        }

        S.log("[Dept29-AudioStack] Applied Low-Pass Underwater Muffle (" + muffledHz + "Hz) [" + tDipStart.toFixed(2) + "s.." + tDipEnd.toFixed(2) + "s]");
        return lp;
    };

    // 3. Decelerating Micro-Tick Counter Sync (Matches fast-out ease of Dept 06 counters!)
    S.AudioStack.syncMicroTickCounterSFX = function (comp, tickAudioItem, tStart, dur, opts) {
        var o = opts || {};
        var count = Math.max(4, Math.min(24, o.tickCount || 11));
        var tickDb = (o.db !== undefined) ? o.db : -12.0;
        var layers = [];

        for (var i = 0; i < count; i++) {
            // Power curve (u^2.2) clusters ticks fast at start and spaces them out smoothly at settle!
            var u = i / Math.max(1, count - 1);
            var tTick = tStart + Math.pow(u, 2.2) * dur;
            var lyr = comp.layers.add(tickAudioItem);
            lyr.name = "COUNTER_TICK_" + (i + 1);
            lyr.startTime = tTick;
            // Subtle descending volume tail on final ticks
            var db = tickDb - (u * 2.5);
            _setAudioDb(lyr, db);
            layers.push(lyr);
        }
        S.log("[Dept29-AudioStack] Synced " + count + " decelerating micro-tick cues (" + tStart.toFixed(2) + "s.." + (tStart + dur).toFixed(2) + "s)");
        return layers;
    };

    // 4. Cinematic Dead-Silence Drop (Build -> 0.65s Total Silence -> Hard Hit!)
    S.AudioStack.applyDeadSilenceDrop = function (bgmLayer, tSilenceStart, tHit, opts) {
        var o = opts || {};
        var fadeOutSec = (o.fadeOutSec !== undefined) ? o.fadeOutSec : 0.08;
        var fadeInSec = (o.fadeInSec !== undefined) ? o.fadeInSec : 0.04;
        var lvl = bgmLayer.property("ADBE Audio Group").property("ADBE Audio Levels");
        if (!lvl) return null;

        var baseDb = lvl.valueAtTime(Math.max(0, tSilenceStart - fadeOutSec), false);
        lvl.setValueAtTime(Math.max(0, tSilenceStart - fadeOutSec), baseDb);
        lvl.setValueAtTime(tSilenceStart, [-48, -48]);
        lvl.setValueAtTime(Math.max(tSilenceStart + 0.05, tHit - fadeInSec), [-48, -48]);
        lvl.setValueAtTime(tHit, baseDb);
        S.applyStudioEase(lvl, "studio");

        S.log("[Dept29-AudioStack] Applied Dead-Silence Drop [" + tSilenceStart.toFixed(2) + "s -> " + tHit.toFixed(2) + "s] on '" + bgmLayer.name + "'");
        return lvl;
    };

})(AEStudio);
