// ============================================================================
// AE_STUDIO_10DEPT — 09 Audio Sync & SFX Design (audio_sync_sfx.jsx)
// DNA: jayd3nfx (Z9OMtdIO3PY, XLOwAihsftE) | Bart_VFX (hHrHLDZt5aE, PbBBClzQDUE) |
//      Bricks (PdHYC0gqIPA, XJIr419bY9E, hr5DR3LClrM)
// Deterministic Studio SFX Cue Timing:
//   - Riser starts 7 frames by default at 30fps BEFORE the cut!
//   - Whoosh peak aligns precisely onto the peak camera velocity / cut frame!
//   - Soft Mechanical Click / UI Pop locks dead-on 0f (+1f for bounce peak thump)!
// ============================================================================

(function (S) {
    S.AudioSFX = {};

    S.AudioSFX.importAudio = function (filePath, folderItem) {
        var f = new File(filePath);
        if (!f.exists) throw new Error("[Dept09-Audio] Audio file not found: " + filePath);
        var io = new ImportOptions(f);
        var item = app.project.importFile(io);
        if (folderItem) item.parentFolder = folderItem;
        return item;
    };

    S.AudioSFX.applyBeatsFromJSON = function (comp, beatsJsonPath) {
        var data = S.parseJSON(S.readTextFile(beatsJsonPath));
        if (!data || !data.beats) return 0;
        var mp = comp.markerProperty;
        for (var i = 0; i < data.beats.length; i++) {
            var b = data.beats[i];
            var mv = new MarkerValue("BEAT_" + (i + 1) + (b.label ? ("_" + b.label) : ""));
            mp.setValueAtTime(b.time, mv);
        }
        S.log("[Dept09] Imported " + data.beats.length + " beat markers from " + beatsJsonPath);
        return data.beats.length;
    };

    S.AudioSFX.detectPeaksNativeAE = function (comp, audioLayer, thresholdVal, minGapSec) {
        for (var i = 1; i <= comp.numLayers; i++) comp.layer(i).selected = false;
        audioLayer.selected = true;
        var cmdId = app.findMenuCommandId("Convert Audio to Keyframes");
        if (!cmdId) {
            S.log("[Dept09] Menu 'Convert Audio to Keyframes' unavailable; use FFmpeg beats JSON.");
            return [];
        }
        app.executeCommand(cmdId);
        var ampLayer = comp.layer("Audio Amplitude");
        if (!ampLayer) return [];
        var both = ampLayer.property("ADBE Effect Parade").property("Both Channels").property("ADBE Slider Control-0001");
        var thresh = thresholdVal || 18.0;
        var gap = minGapSec || 0.25;
        var peaks = [];
        var lastT = -999;
        for (var k = 2; k < both.numKeys; k++) {
            var vPrev = both.keyValue(k - 1), vCur = both.keyValue(k), vNext = both.keyValue(k + 1), tCur = both.keyTime(k);
            if (vCur >= thresh && vCur >= vPrev && vCur >= vNext && (tCur - lastT) >= gap) {
                peaks.push({ time: tCur, level: vCur });
                comp.markerProperty.setValueAtTime(tCur, new MarkerValue("AUDIO_PEAK_" + peaks.length));
                lastT = tCur;
            }
        }
        S.log("[Dept09] Detected " + peaks.length + " native AE audio peaks.");
        return peaks;
    };

    // Places studio SFX cues with mathematically exact pre-cut / peak-velocity / transient sync
    S.AudioSFX.placeSyncedSFXCues = function (comp, cues) {
        var fps = comp.frameRate;
        var riserLeadSec = S.tokens.motionLaws.sfxRiserLeadFrames / fps;
        var folder = app.project.items.addFolder("09_STUDIO_AUDIO_SFX");
        var importedCache = {};
        var created = [];

        for (var i = 0; i < cues.length; i++) {
            var c = cues[i];
            if (!importedCache[c.filePath]) {
                importedCache[c.filePath] = S.AudioSFX.importAudio(c.filePath, folder);
            }
            var item = importedCache[c.filePath];
            var lyr = comp.layers.add(item);
            lyr.name = "SFX_" + c.type.toUpperCase() + "_" + (i + 1);
            lyr.audioEnabled = true;

            if (c.type === "riser") {
                var lead = (c.leadFrames !== undefined) ? (c.leadFrames / fps) : riserLeadSec;
                var startT = Math.max(0, c.timeSec - lead);
                var wavDur = item.duration;
                if (wavDur > lead) {
                    lyr.startTime = c.timeSec - wavDur;
                    lyr.inPoint = startT;
                    lyr.outPoint = Math.min(comp.duration, c.timeSec + 0.04);
                } else {
                    lyr.startTime = startT;
                    lyr.inPoint = startT;
                    lyr.outPoint = Math.min(comp.duration, c.timeSec + 0.04);
                }
            } else if (c.type === "whoosh") {
                var pkOff = (c.peakOffsetSec !== undefined) ? c.peakOffsetSec : (item.duration * 0.45);
                lyr.startTime = c.timeSec - pkOff;
                lyr.inPoint = Math.max(0, lyr.startTime);
                lyr.outPoint = Math.min(comp.duration, lyr.startTime + item.duration);
            } else if (c.type === "click" || c.type === "sub_hit") {
                lyr.startTime = c.timeSec;
                lyr.inPoint = Math.max(0, c.timeSec);
                lyr.outPoint = Math.min(comp.duration, c.timeSec + item.duration);
            } else {
                lyr.startTime = c.timeSec || 0;
                lyr.inPoint = Math.max(0, c.timeSec || 0);
                lyr.outPoint = Math.min(comp.duration, c.outPoint || comp.duration);
            }

            if (c.gainDb !== undefined) {
                lyr.property("ADBE Audio Group").property("ADBE Audio Levels").setValue([c.gainDb, c.gainDb]);
            }
            lyr.moveToEnd();
            created.push(lyr);
        }
        S.log("[Dept09] Placed " + created.length + " beat-synced SFX/Audio layers.");
        return created;
    };

    // jayd3nfx (Z9OMtdIO3PY) + Bart_VFX (hHrHLDZt5aE): Complete 3-Layer Transition SFX Bundle
    // Drops Riser (-7f), Velocity-Peak Whoosh (0f), and Landing Sub-Hit/Click (+0..3f)
    S.AudioSFX.syncTransitionBundle = function (comp, tCut, bundleOpts) {
        var o = bundleOpts || {};
        var fps = comp.frameRate;
        var cues = [];
        if (o.riserPath) cues.push({ type: "riser", timeSec: tCut, leadFrames: o.leadFrames !== undefined ? o.leadFrames : S.tokens.motionLaws.sfxRiserLeadFrames, filePath: o.riserPath, gainDb: o.riserDb !== undefined ? o.riserDb : -10 });
        if (o.whooshPath) cues.push({ type: "whoosh", timeSec: tCut, filePath: o.whooshPath, gainDb: o.whooshDb !== undefined ? o.whooshDb : -6 });
        if (o.hitPath) cues.push({ type: "sub_hit", timeSec: tCut + ((o.hitDelayFrames || 0) / fps), filePath: o.hitPath, gainDb: o.hitDb !== undefined ? o.hitDb : -8 });
        comp.markerProperty.setValueAtTime(tCut, new MarkerValue("SFX_TRANSITION_PEAK"));
        return cues.length ? S.AudioSFX.placeSyncedSFXCues(comp, cues) : [];
    };

    // Bricks (hr5DR3LClrM, XJIr419bY9E): Auto-Build Frame-Exact UI & Velocity SFX Cue Map
    // events: [{ type: "ui_pop"|"bounce_peak"|"cut_whip"|"cursor_click", timeSec }]
    S.AudioSFX.buildUISfxCueMap = function (comp, events, sfxPaths) {
        var paths = sfxPaths || {};
        var fps = comp.frameRate;
        var f = 1.0 / fps;
        var cues = [];

        for (var i = 0; i < events.length; i++) {
            var ev = events[i];
            if (ev.type === "cut_whip") {
                if (paths.riser) cues.push({ type: "riser", timeSec: ev.timeSec, leadFrames: S.tokens.motionLaws.sfxRiserLeadFrames, filePath: paths.riser, gainDb: -11 });
                if (paths.whoosh) cues.push({ type: "whoosh", timeSec: ev.timeSec, filePath: paths.whoosh, gainDb: -6 });
                comp.markerProperty.setValueAtTime(ev.timeSec, new MarkerValue("SFX_CUT_WHIP"));
            } else if (ev.type === "bounce_peak") {
                var bt = ev.timeSec + f; // +1f @ 30fps peak overshoot thump!
                if (paths.sub_hit) cues.push({ type: "sub_hit", timeSec: bt, filePath: paths.sub_hit, gainDb: -12 });
                comp.markerProperty.setValueAtTime(bt, new MarkerValue("SFX_BOUNCE_THUMP"));
            } else if (ev.type === "ui_pop" || ev.type === "cursor_click") {
                if (paths.click) cues.push({ type: "click", timeSec: ev.timeSec, filePath: paths.click, gainDb: -8 });
                comp.markerProperty.setValueAtTime(ev.timeSec, new MarkerValue("SFX_" + ev.type.toUpperCase()));
            }
        }
        S.log("[Dept09] Mapped " + events.length + " UI/Transition events into " + cues.length + " exact SFX cues.");
        return cues.length ? S.AudioSFX.placeSyncedSFXCues(comp, cues) : [];
    };

})(AEStudio);
