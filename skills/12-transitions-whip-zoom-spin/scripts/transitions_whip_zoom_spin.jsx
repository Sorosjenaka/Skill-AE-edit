// ============================================================================
// AE_STUDIO_40DEPT — Department 12: Seamless Whip-Pan, Zoom Punch & 3D Spin
// DNA: Bart_VFX (gyo7An-3XrM), jayd3nfx (N0n4nfphISE), STUDIO.X (e8JKTDPBMqY)
//
// IRONCLAD EDGE-SAFE GUARANTEE:
//   EVERY transition Adjustment Layer created by this module AUTOMATICALLY
//   prepends `ADBE Tile` (Motion Tile) with Output Width = 260, Output Height
//   = 260, and `Mirror Edges = true` (`ADBE Tile-0006 = 1`) BEFORE Transform /
//   Optics / Directional Blur so black edges NEVER leak into the frame!
// ============================================================================

(function (S) {
    S.TransitionsWhip = {};

    function _createEdgeSafeAdj(comp, name, tCut, leadSec, tailSec) {
        var adj = comp.layers.addSolid([1, 1, 1], name, comp.width, comp.height, 1.0, comp.duration);
        adj.adjustmentLayer = true;
        adj.inPoint = Math.max(0, tCut - leadSec);
        adj.outPoint = Math.min(comp.duration, tCut + tailSec);
        // MANDATORY Motion Tile (Output 260/260 + Mirror Edges ON) BEFORE Transform!
        var mt = S.addEffect(adj, "ADBE Tile", "EdgeSafe_Motion_Tile");
        S.safeSet(mt, "ADBE Tile-0004", 260, "outputWidth");
        S.safeSet(mt, "ADBE Tile-0005", 260, "outputHeight");
        S.safeSet(mt, "ADBE Tile-0006", 1, "mirrorEdgesTrue");
        return adj;
    }

    // 1. Seamless Whip-Pan Transition (Left / Right / Up / Down) — Zero Black Edges!
    S.TransitionsWhip.addSeamlessWhipPan = function (comp, tCut, opts) {
        var o = opts || {};
        var dir = (o.direction || "left").toLowerCase(); // "left"|"right"|"up"|"down"
        var leadSec = (o.leadSec !== undefined) ? o.leadSec : 0.22;
        var tailSec = (o.tailSec !== undefined) ? o.tailSec : 0.28;
        var adj = _createEdgeSafeAdj(comp, "TRANS_WHIP_" + dir.toUpperCase(), tCut, leadSec, tailSec);

        var cx = comp.width * 0.5;
        var cy = comp.height * 0.5;
        var dx = (dir === "left") ? -comp.width : ((dir === "right") ? comp.width : 0);
        var dy = (dir === "up") ? -comp.height : ((dir === "down") ? comp.height : 0);
        var blurAngle = (dx !== 0) ? 90 : 0;

        var tf = S.addEffect(adj, "ADBE Geometry2", "Whip_Transform");
        var pos = tf.property("ADBE Geometry2-0002"); // Position
        if (pos) {
            pos.setValueAtTime(tCut - leadSec, [cx, cy]);
            pos.setValueAtTime(tCut, [cx + dx * 0.52, cy + dy * 0.52]);
            pos.setValueAtTime(tCut + 1.0 / comp.frameRate, [cx - dx * 0.48, cy - dy * 0.48]);
            pos.setValueAtTime(tCut + tailSec, [cx, cy]);
            S.applyStudioEase(pos, "whip");
        }
        S.safeSet(tf, "ADBE Geometry2-0008", 100, "opacity100");
        S.safeSet(tf, "ADBE Geometry2-0009", 0, "useCompShutterOff");
        S.safeSet(tf, "ADBE Geometry2-0010", 240, "shutterAngle");

        var db = S.addEffect(adj, "ADBE Motion Blur", "Whip_Directional_Blur");
        S.safeSet(db, "ADBE Motion Blur-0001", blurAngle, "blurDir");
        var bl = db.property("ADBE Motion Blur-0002");
        if (bl) {
            bl.setValueAtTime(tCut - leadSec, 0);
            bl.setValueAtTime(tCut, o.peakBlur || 88);
            bl.setValueAtTime(tCut + tailSec, 0);
            S.applyStudioEase(bl, "bart_mid_whip");
        }

        S.log("[Dept12-TransitionsWhip] Added edge-safe Whip-Pan (" + dir + ") at t=" + tCut.toFixed(2) + "s");
        return adj;
    };

    // 2. High-Velocity Zoom Punch Transition (In or Out + Optics Lens Warp)
    S.TransitionsWhip.addZoomPunchTransition = function (comp, tCut, opts) {
        var o = opts || {};
        var mode = (o.mode || "in").toLowerCase(); // "in" | "out"
        var leadSec = (o.leadSec !== undefined) ? o.leadSec : 0.24;
        var tailSec = (o.tailSec !== undefined) ? o.tailSec : 0.30;
        var adj = _createEdgeSafeAdj(comp, "TRANS_ZOOM_" + mode.toUpperCase(), tCut, leadSec, tailSec);

        var tf = S.addEffect(adj, "ADBE Geometry2", "ZoomPunch_Transform");
        S.safeSet(tf, "ADBE Geometry2-0011", 1, "uniformScale");
        var sc = tf.property("ADBE Geometry2-0003"); // Scale Height (uniform controls both)
        var f1 = 1.0 / comp.frameRate;
        if (sc) {
            if (mode === "in") {
                sc.setValueAtTime(tCut - leadSec, 100);
                sc.setValueAtTime(tCut, o.peakScale || 215);
                sc.setValueAtTime(tCut + f1, 58);
                sc.setValueAtTime(tCut + tailSec, 100);
            } else {
                sc.setValueAtTime(tCut - leadSec, 100);
                sc.setValueAtTime(tCut, 52);
                sc.setValueAtTime(tCut + f1, o.peakScale || 210);
                sc.setValueAtTime(tCut + tailSec, 100);
            }
            S.applyStudioEase(sc, "whip");
        }
        S.safeSet(tf, "ADBE Geometry2-0008", 100, "opacity100");
        S.safeSet(tf, "ADBE Geometry2-0009", 0, "useCompShutterOff");
        S.safeSet(tf, "ADBE Geometry2-0010", 220, "shutterAngle");

        // Optics Compensation reverse-lens distortion burst at cut peak
        var opt = S.addEffect(adj, "ADBE Optics Compensation", "ZoomPunch_Optics");
        S.safeSet(opt, "ADBE Optics Compensation-0002", 1, "reverseLensDistortion");
        var fov = opt.property("ADBE Optics Compensation-0001");
        if (fov) {
            fov.setValueAtTime(tCut - leadSec, 0);
            fov.setValueAtTime(tCut, o.peakFov || 62);
            fov.setValueAtTime(tCut + tailSec, 0);
            S.applyStudioEase(fov, "bart_mid_whip");
        }

        S.log("[Dept12-TransitionsWhip] Added edge-safe Zoom Punch (" + mode + ") at t=" + tCut.toFixed(2) + "s");
        return adj;
    };

    // 3. Seamless Matched-Momentum Spin Cut (CW or CCW + Scale Bump + Motion Tile)
    S.TransitionsWhip.addSeamlessSpinCut = function (comp, tCut, opts) {
        var o = opts || {};
        var deg = (o.degrees !== undefined) ? o.degrees : 90; // +90 CW, -90 CCW
        var leadSec = (o.leadSec !== undefined) ? o.leadSec : 0.24;
        var tailSec = (o.tailSec !== undefined) ? o.tailSec : 0.30;
        var adj = _createEdgeSafeAdj(comp, "TRANS_SPIN_CUT", tCut, leadSec, tailSec);

        var tf = S.addEffect(adj, "ADBE Geometry2", "SpinCut_Transform");
        S.safeSet(tf, "ADBE Geometry2-0011", 1, "uniformScale");
        var rot = tf.property("ADBE Geometry2-0007"); // Rotation
        var sc = tf.property("ADBE Geometry2-0003");  // Scale Height
        var f1 = 1.0 / comp.frameRate;
        if (rot) {
            rot.setValueAtTime(tCut - leadSec, 0);
            rot.setValueAtTime(tCut, deg);
            rot.setValueAtTime(tCut + f1, -deg);
            rot.setValueAtTime(tCut + tailSec, 0);
            S.applyStudioEase(rot, "whip");
        }
        if (sc) {
            sc.setValueAtTime(tCut - leadSec, 100);
            sc.setValueAtTime(tCut, 128);
            sc.setValueAtTime(tCut + tailSec, 100);
            S.applyStudioEase(sc, "bart_mid_whip");
        }
        S.safeSet(tf, "ADBE Geometry2-0008", 100, "opacity100");
        S.safeSet(tf, "ADBE Geometry2-0009", 0, "useCompShutterOff");
        S.safeSet(tf, "ADBE Geometry2-0010", 240, "shutterAngle");

        S.log("[Dept12-TransitionsWhip] Added edge-safe Spin Cut (" + deg + "deg) at t=" + tCut.toFixed(2) + "s");
        return adj;
    };

})(AEStudio);
