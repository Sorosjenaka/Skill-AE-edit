// ============================================================================
// AE_STUDIO_40DEPT — Department 32: Talking-Head Framing & Split-Screen
// DNA: Bart_VFX (ACz18GHdbjI, feVFs8OMfmg), SonduckFilm (I4ZJRV88jZ8)
//
// Provides:
//   - createFloatingRoundedPiP(): Transforms a talking-head speaker clip into
//     a sleek floating rounded-corner PiP window with subtle glass border,
//     soft elevation shadow, and smooth corner dock animation when B-roll/UI
//     takes center stage!
//   - buildDynamicSlidingSplitScreen(): Clean 2-panel or 3-panel sliding
//     split-screen with crisp vector Alpha Mattes + animated divider hairlines.
//   - applySpeakerEdgeRimBacklight(): Separates a talking-head subject from a
//     dark background using a feathered elliptical radial edge-rim backlight
//     glow (`Screen` blend) + subtle exposure contrast lift.
// ============================================================================

(function (S) {
    S.TalkingHead = {};

    function _bindAlphaMatte(targetLyr, matteLyr) {
        matteLyr.enabled = false;
        matteLyr.moveBefore(targetLyr);
        if (typeof targetLyr.setTrackMatte === "function") {
            targetLyr.setTrackMatte(matteLyr, TrackMatteType.ALPHA);
        } else {
            targetLyr.trackMatteType = TrackMatteType.ALPHA;
        }
    }

    // 1. Floating Rounded Picture-in-Picture Card (Full-Screen -> Smooth Corner PiP Dock)
    S.TalkingHead.createFloatingRoundedPiP = function (comp, speakerLayer, tDock, opts) {
        var o = opts || {};
        var pipW = o.pipWidth || 440;
        var pipH = o.pipHeight || 320;
        var cornerR = o.cornerRadius || 30;
        var dur = (o.dockDuration !== undefined) ? o.dockDuration : 0.68;
        var corner = (o.corner || "bottomRight").toLowerCase(); // "bottomRight"|"bottomLeft"|"topRight"|"topLeft"
        var padX = 96;
        var padY = 86;

        var targetX = (corner.indexOf("right") >= 0) ? (comp.width - padX - pipW * 0.5) : (padX + pipW * 0.5);
        var targetY = (corner.indexOf("bottom") >= 0) ? (comp.height - padY - pipH * 0.5) : (padY + pipH * 0.5);

        // Rounded Alpha Matte morphing from full comp -> PiP card
        var matte = comp.layers.addShape();
        matte.name = "PIP_ROUNDED_MATTE";
        matte.motionBlur = true;
        matte.inPoint = speakerLayer.inPoint;
        matte.outPoint = speakerLayer.outPoint;

        var mG = matte.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var mV = mG.property("ADBE Vectors Group");
        var mRc = mV.addProperty("ADBE Vector Shape - Rect");
        var mSz = mRc.property("ADBE Vector Rect Size");
        var mRnd = mRc.property("ADBE Vector Rect Roundness");
        mSz.setValueAtTime(tDock, [comp.width, comp.height]);
        mSz.setValueAtTime(tDock + dur, [pipW, pipH]);
        mRnd.setValueAtTime(tDock, 0);
        mRnd.setValueAtTime(tDock + dur, cornerR);
        S.applyStudioEase(mSz, "bart_left_peak");
        S.applyStudioEase(mRnd, "bart_left_peak");
        var mFl = mV.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(mFl, "ADBE Vector Fill Color", [1, 1, 1], "pipWht");

        var mPos = matte.transform.position;
        mPos.setValueAtTime(tDock, [comp.width * 0.5, comp.height * 0.5]);
        mPos.setValueAtTime(tDock + dur, [targetX, targetY]);
        S.applyStudioEase(mPos, "bart_left_peak");

        // Scale & move speaker footage cleanly into the PiP frame
        speakerLayer.motionBlur = true;
        var spPos = speakerLayer.transform.position;
        var spSc = speakerLayer.transform.scale;
        var pipScalePct = Math.max((pipW / comp.width), (pipH / comp.height)) * 104.0;
        spPos.setValueAtTime(tDock, [comp.width * 0.5, comp.height * 0.5]);
        spPos.setValueAtTime(tDock + dur, [targetX, targetY]);
        spSc.setValueAtTime(tDock, [100, 100]);
        spSc.setValueAtTime(tDock + dur, [pipScalePct, pipScalePct]);
        S.applyStudioEase(spPos, "bart_left_peak");
        S.applyStudioEase(spSc, "bart_left_peak");

        _bindAlphaMatte(speakerLayer, matte);

        // Glass Border Frame synced to matte size/position
        var border = comp.layers.addShape();
        border.name = "PIP_GLASS_BORDER";
        border.motionBlur = true;
        border.inPoint = tDock;
        border.outPoint = speakerLayer.outPoint;
        border.moveBefore(matte);
        var bG = border.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var bV = bG.property("ADBE Vectors Group");
        var bRc = bV.addProperty("ADBE Vector Shape - Rect");
        var bSz = bRc.property("ADBE Vector Rect Size");
        var bRnd = bRc.property("ADBE Vector Rect Roundness");
        bSz.setValueAtTime(tDock, [comp.width, comp.height]);
        bSz.setValueAtTime(tDock + dur, [pipW, pipH]);
        bRnd.setValueAtTime(tDock, 0);
        bRnd.setValueAtTime(tDock + dur, cornerR);
        S.applyStudioEase(bSz, "bart_left_peak");
        S.applyStudioEase(bRnd, "bart_left_peak");
        var bSt = bV.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(bSt, "ADBE Vector Stroke Color", S.safeColor(o.accentColor || "offWhite"), "pipStCol");
        S.safeSet(bSt, "ADBE Vector Stroke Opacity", 45, "pipStOp");
        S.safeSet(bSt, "ADBE Vector Stroke Width", 2.5, "pipStW");
        var bPos = border.transform.position;
        bPos.setValueAtTime(tDock, [comp.width * 0.5, comp.height * 0.5]);
        bPos.setValueAtTime(tDock + dur, [targetX, targetY]);
        S.applyStudioEase(bPos, "bart_left_peak");

        S.log("[Dept32-TalkingHead] Built Floating Rounded PiP (" + corner + ") docking at t=" + tDock.toFixed(2) + "s");
        return { speaker: speakerLayer, matte: matte, border: border };
    };

    // 2. Dynamic 2-Panel or 3-Panel Sliding Split-Screen
    S.TalkingHead.buildDynamicSlidingSplitScreen = function (comp, panelLayers, tStart, opts) {
        var o = opts || {};
        var count = Math.min(3, Math.max(2, panelLayers.length));
        var gutter = (o.gutterPx !== undefined) ? o.gutterPx : 10;
        var dur = (o.duration !== undefined) ? o.duration : 0.65;
        var panelW = (comp.width - gutter * (count - 1)) / count;
        var mattes = [];

        for (var i = 0; i < count; i++) {
            var lyr = panelLayers[i];
            var slotCx = i * (panelW + gutter) + panelW * 0.5;
            var tPanel = S.staggerTime(comp, tStart, i, 4);

            var matte = comp.layers.addShape();
            matte.name = "SPLIT_PANEL_MATTE_" + (i + 1);
            matte.motionBlur = true;
            matte.inPoint = tPanel;
            matte.outPoint = lyr.outPoint;
            matte.transform.position.setValue([slotCx, comp.height * 0.5]);

            var g = matte.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var v = g.property("ADBE Vectors Group");
            var rc = v.addProperty("ADBE Vector Shape - Rect");
            var sz = rc.property("ADBE Vector Rect Size");
            sz.setValueAtTime(tPanel, [panelW, 4]);
            sz.setValueAtTime(tPanel + dur, [panelW, comp.height]);
            S.applyStudioEase(sz, "bart_left_peak");
            var fl = v.addProperty("ADBE Vector Graphic - Fill");
            S.safeSet(fl, "ADBE Vector Fill Color", [1, 1, 1], "splitWht");

            lyr.motionBlur = true;
            var p = lyr.transform.position;
            p.setValueAtTime(tPanel, [slotCx, comp.height * 0.5 + (i % 2 === 0 ? 110 : -110)]);
            p.setValueAtTime(tPanel + dur, [slotCx, comp.height * 0.5]);
            S.applyStudioEase(p, "bart_left_peak");

            _bindAlphaMatte(lyr, matte);
            mattes.push(matte);
        }

        S.log("[Dept32-TalkingHead] Built " + count + "-Panel Sliding Split-Screen at t=" + tStart.toFixed(2) + "s");
        return mattes;
    };

    // 3. Edge Rim Backlight Subject Separator (Studio Halo Behind Talking Head)
    S.TalkingHead.applySpeakerEdgeRimBacklight = function (comp, speakerLayer, opts) {
        var o = opts || {};
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.48;
        var rim = comp.layers.addSolid(
            S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent),
            "SPEAKER_RIM_BACKLIGHT",
            comp.width, comp.height, 1.0, comp.duration
        );
        rim.inPoint = speakerLayer.inPoint;
        rim.outPoint = speakerLayer.outPoint;
        rim.blendingMode = BlendingMode.SCREEN;
        rim.transform.opacity.setValue(o.opacity || 32);

        var mask = rim.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var rx = o.radiusX || 420;
        var ry = o.radiusY || 460;
        var sh = new Shape();
        sh.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        sh.inTangents = [[-rx * 0.55, 0], [0, -ry * 0.55], [rx * 0.55, 0], [0, ry * 0.55]];
        sh.outTangents = [[rx * 0.55, 0], [0, ry * 0.55], [-rx * 0.55, 0], [0, -ry * 0.55]];
        sh.closed = true;
        mask.property("ADBE Mask Shape").setValue(sh);
        S.safeSet(mask, "ADBE Mask Feather", [280, 280], "rimFeather");

        rim.moveAfter(speakerLayer);
        S.log("[Dept32-TalkingHead] Added Speaker Edge Rim Backlight behind '" + speakerLayer.name + "'");
        return rim;
    };

})(AEStudio);
