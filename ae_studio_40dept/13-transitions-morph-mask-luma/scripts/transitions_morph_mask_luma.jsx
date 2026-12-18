// ============================================================================
// AE_STUDIO_40DEPT — Department 13: Shape Morph, Luma Matte & Curtain Wipes
// DNA: STUDIO.X (NmH5zDFti7Q), Bart_VFX (V3kmfAcidbg), jayd3nfx (0iNg_ukWqmo)
//
// Provides:
//   - addShapeExpandPortalWipe(): Expanding rounded-rect / circle Apple-style
//     portal reveal (using AE 2026 `setTrackMatte(matteLyr, TrackMatteType.ALPHA)`).
//   - addLumaGradientWipe(): Smooth soft-feathered luminance gradient wipe
//     (`TrackMatteType.LUMA`) with optional accent leading-edge glow bar.
//   - addAlphaCurtainSplit(): Clean horizontal or vertical dual-curtain split
//     revealing the incoming scene from center outward.
//   - createGeometryMatchCutBridge(): Parametric Shape bridge morphing from
//     outgoing element bounds -> incoming element bounds with Bricks Bounce!
// ============================================================================

(function (S) {
    S.TransitionsMatte = {};

    function _bindTrackMatte(targetLayer, matteLayer, matteType) {
        matteLayer.enabled = false; // Hide raw matte source cleanly
        matteLayer.moveBefore(targetLayer);
        if (typeof targetLayer.setTrackMatte === "function") {
            targetLayer.setTrackMatte(matteLayer, matteType);
        } else {
            targetLayer.trackMatteType = matteType;
        }
    }

    // 1. Expanding Rounded-Shape / Circle Portal Alpha Reveal (jayd3nfx 0iNg_ukWqmo)
    S.TransitionsMatte.addShapeExpandPortalWipe = function (comp, incomingLayer, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.68;
        var shapeKind = o.shape || "roundedRect"; // "roundedRect" | "circle"
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;

        var matte = comp.layers.addShape();
        matte.name = "MATTE_PORTAL_WIPE_" + incomingLayer.name;
        matte.inPoint = tStart;
        matte.outPoint = incomingLayer.outPoint;
        matte.transform.position.setValue([cx, cy]);

        var grp = matte.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vecs = grp.property("ADBE Vectors Group");
        var maxDiag = Math.ceil(Math.sqrt(comp.width * comp.width + comp.height * comp.height) * 1.12);

        if (shapeKind === "circle") {
            var ell = vecs.addProperty("ADBE Vector Shape - Ellipse");
            var sz = ell.property("ADBE Vector Ellipse Size");
            sz.setValueAtTime(tStart, [o.startSize || 120, o.startSize || 120]);
            sz.setValueAtTime(tStart + dur, [maxDiag, maxDiag]);
            S.applyStudioEase(sz, "bart_left_peak");
        } else {
            var rect = vecs.addProperty("ADBE Vector Shape - Rect");
            var rSz = rect.property("ADBE Vector Rect Size");
            var rRnd = rect.property("ADBE Vector Rect Roundness");
            rSz.setValueAtTime(tStart, [o.startW || 380, o.startH || 240]);
            rSz.setValueAtTime(tStart + dur, [comp.width * 1.06, comp.height * 1.06]);
            rRnd.setValueAtTime(tStart, o.startRoundness || 48);
            rRnd.setValueAtTime(tStart + dur, 0);
            S.applyStudioEase(rSz, "bart_left_peak");
            S.applyStudioEase(rRnd, "bart_left_peak");
        }
        var fill = vecs.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(fill, "ADBE Vector Fill Color", [1, 1, 1], "matteWhite");

        _bindTrackMatte(incomingLayer, matte, TrackMatteType.ALPHA);
        S.log("[Dept13-TransitionsMatte] Applied " + shapeKind + " Portal Alpha Wipe on '" + incomingLayer.name + "'");
        return matte;
    };

    // 2. Soft Feathered Luma Gradient Wipe (TrackMatteType.LUMA)
    S.TransitionsMatte.addLumaGradientWipe = function (comp, incomingLayer, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.72;
        var angle = (o.angleDeg !== undefined) ? o.angleDeg : 90; // 90 = L->R, 180 = Top->Bottom
        var feather = (o.featherPx !== undefined) ? o.featherPx : 140;

        var matte = comp.layers.addSolid([1, 1, 1], "MATTE_LUMA_WIPE_" + incomingLayer.name, comp.width, comp.height, 1.0, comp.duration);
        matte.inPoint = tStart;
        matte.outPoint = incomingLayer.outPoint;

        var lw = S.addEffect(matte, "ADBE Linear Wipe", "Luma_Soft_Sweep");
        var pct = lw.property("ADBE Linear Wipe-0001"); // Transition Completion
        if (pct) {
            pct.setValueAtTime(tStart, 100);
            pct.setValueAtTime(tStart + dur, 0);
            S.applyStudioEase(pct, o.ease || "studio");
        }
        S.safeSet(lw, "ADBE Linear Wipe-0002", angle, "wipeAngle");
        S.safeSet(lw, "ADBE Linear Wipe-0003", feather, "wipeFeather");

        _bindTrackMatte(incomingLayer, matte, TrackMatteType.LUMA);
        S.log("[Dept13-TransitionsMatte] Applied Luma Gradient Wipe (" + angle + "deg, feather=" + feather + "px)");
        return matte;
    };

    // 3. Center-Out Alpha Curtain Split (Horizontal or Vertical)
    S.TransitionsMatte.addAlphaCurtainSplit = function (comp, incomingLayer, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.62;
        var orient = (o.orientation || "horizontal").toLowerCase(); // "horizontal" | "vertical"

        var matte = comp.layers.addShape();
        matte.name = "MATTE_CURTAIN_SPLIT_" + incomingLayer.name;
        matte.inPoint = tStart;
        matte.outPoint = incomingLayer.outPoint;
        matte.transform.position.setValue([comp.width * 0.5, comp.height * 0.5]);

        var grp = matte.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vecs = grp.property("ADBE Vectors Group");
        var rect = vecs.addProperty("ADBE Vector Shape - Rect");
        var sz = rect.property("ADBE Vector Rect Size");
        if (orient === "vertical") {
            sz.setValueAtTime(tStart, [comp.width * 1.04, 2]);
            sz.setValueAtTime(tStart + dur, [comp.width * 1.04, comp.height * 1.04]);
        } else {
            sz.setValueAtTime(tStart, [2, comp.height * 1.04]);
            sz.setValueAtTime(tStart + dur, [comp.width * 1.04, comp.height * 1.04]);
        }
        S.applyStudioEase(sz, "bart_left_peak");
        var fill = vecs.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(fill, "ADBE Vector Fill Color", [1, 1, 1], "curtainWhite");

        _bindTrackMatte(incomingLayer, matte, TrackMatteType.ALPHA);
        S.log("[Dept13-TransitionsMatte] Applied " + orient + " Alpha Curtain Split on '" + incomingLayer.name + "'");
        return matte;
    };

    // 4. Parametric Geometry Match-Cut Bridge (Bart_VFX V3kmfAcidbg — Pill -> Card -> Full Frame)
    S.TransitionsMatte.createGeometryMatchCutBridge = function (comp, fromBox, toBox, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.64;

        var shLyr = comp.layers.addShape();
        shLyr.name = o.name || "MATCH_CUT_MORPH_BRIDGE";
        shLyr.motionBlur = true;
        shLyr.inPoint = tStart;
        shLyr.outPoint = (o.outPoint !== undefined) ? o.outPoint : (tStart + dur + 0.15);

        var grp = shLyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vecs = grp.property("ADBE Vectors Group");
        var rect = vecs.addProperty("ADBE Vector Shape - Rect");
        var rSz = rect.property("ADBE Vector Rect Size");
        var rRnd = rect.property("ADBE Vector Rect Roundness");

        rSz.setValueAtTime(tStart, [fromBox.w, fromBox.h]);
        rSz.setValueAtTime(tStart + dur, [toBox.w, toBox.h]);
        rRnd.setValueAtTime(tStart, fromBox.r || 28);
        rRnd.setValueAtTime(tStart + dur, toBox.r || 28);
        S.applyStudioEase(rSz, "bart_left_peak");
        S.applyStudioEase(rRnd, "bart_left_peak");
        if (o.withBounce) S.applyInertialBounce(rSz, 0.035, 1.9, 3.2, 2.0);

        var pos = shLyr.transform.position;
        pos.setValueAtTime(tStart, [fromBox.x, fromBox.y]);
        pos.setValueAtTime(tStart + dur, [toBox.x, toBox.y]);
        S.applyStudioEase(pos, "bart_left_peak");

        var fill = vecs.addProperty("ADBE Vector Graphic - Fill");
        var fCol = fill.property("ADBE Vector Fill Color");
        fCol.setValueAtTime(tStart, S.safeColor(fromBox.color || "obsidianCardFill"));
        fCol.setValueAtTime(tStart + dur, S.safeColor(toBox.color || S.tokens.palette.defaultSceneAccent));
        S.applyStudioEase(fCol, "studio");

        S.log("[Dept13-TransitionsMatte] Built Geometry Match-Cut Bridge (" + fromBox.w + "x" + fromBox.h + " -> " + toBox.w + "x" + toBox.h + ")");
        return shLyr;
    };

})(AEStudio);
