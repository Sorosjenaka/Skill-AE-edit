// ============================================================================
// AE_STUDIO_40DEPT — Department 30: Vertical Shorts / Reels 9:16 Engine
// DNA: Bart_VFX (blCH-34Y6yo, 3E9IqnLcy9Q, WD1fG3W21Ps)
//
// IRONCLAD 9:16 SOCIAL UI SAFE-ZONE LAW:
//   - Width: 1080px, Height: 1920px (16+ bpc, 30fps default; 60fps opt-in)
//   - FORBIDDEN BOTTOM 22% (Y > 1497px): Covered by TikTok/Reels/Shorts captions & nav!
//   - FORBIDDEN RIGHT 14% (X > 928px): Covered by Like/Comment/Share/Audio icons!
//   - FORBIDDEN TOP 11% (Y < 211px): Covered by Following/ForYou/Search HUD!
//   - GOLDEN VERTICAL SAFE BOX: X = [68..928] (W=860), Y = [211..1497] (H=1286)
//
// Provides:
//   - initVertical9x16Comp(): Creates a 1080x1920 16-bit comp + optional non-rendering
//     Guide Layer showing exact TikTok/Reels/Shorts danger zones.
//   - getVerticalSafeBounds(): Returns exact pixel coordinates for safe placement.
//   - clampLayerToVerticalSafeZone(): Auto-scales & nudges any text/UI layer out of
//     the forbidden bottom 22% and right 14% social HUD zones!
//   - convertComp16x9To9x16(): Smart responsive converter wrapping a 16:9 master into
//     9:16 with stacked upper-hero + blurred ambient canvas OR smart pan-and-scan!
// ============================================================================

(function (S) {
    S.Vertical9x16 = {};

    S.Vertical9x16.SAFE_RATIOS = {
        topCut: 0.11,     // Top 11% platform status/tabs
        bottomCut: 0.22,  // Bottom 22% FORBIDDEN (caption/account/music bar)
        rightCut: 0.14,   // Right 14% FORBIDDEN (Like/Comment/Share buttons)
        leftCut: 0.06     // Left 6% breathing padding
    };

    S.Vertical9x16.getVerticalSafeBounds = function (comp) {
        var r = S.Vertical9x16.SAFE_RATIOS;
        var left = Math.round(comp.width * r.leftCut);
        var right = Math.round(comp.width * (1.0 - r.rightCut));
        var top = Math.round(comp.height * r.topCut);
        var bottom = Math.round(comp.height * (1.0 - r.bottomCut));
        return {
            left: left,
            right: right,
            top: top,
            bottom: bottom,
            maxWidth: right - left,
            maxHeight: bottom - top,
            centerX: Math.round((left + right) * 0.5),
            opticalCenterY: Math.round(top + (bottom - top) * 0.44),
            captionY: Math.round(comp.height * 0.67) // Safely above 22% bottom cut!
        };
    };

    // 1. Initialize 1080x1920 16-bit Vertical Comp + Non-Rendering Safe-Zone Guide Overlay
    S.Vertical9x16.initVertical9x16Comp = function (name, durationSec, opts) {
        var o = opts || {};
        var comp = S.createStudioComp(name || "REEL_9x16_MASTER", durationSec || 30, {
            width: 1080,
            height: 1920,
            frameRate: o.frameRate,
            outputPreset: o.outputPreset
        });
        if (o.addSafeZoneGuide !== false) {
            var safe = S.Vertical9x16.getVerticalSafeBounds(comp);
            var guide = comp.layers.addShape();
            guide.name = "GUIDE_9x16_SAFE_ZONE_NONRENDER";
            guide.guideLayer = true; // NEVER renders in final MP4!
            guide.locked = true;
            guide.transform.position.setValue([safe.centerX, (safe.top + safe.bottom) * 0.5]);
            var g = guide.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var v = g.property("ADBE Vectors Group");
            var rc = v.addProperty("ADBE Vector Shape - Rect");
            S.safeSet(rc, "ADBE Vector Rect Size", [safe.maxWidth, safe.maxHeight], "safeBoxSz");
            var st = v.addProperty("ADBE Vector Graphic - Stroke");
            S.safeSet(st, "ADBE Vector Stroke Color", S.safeColor("emerald"), "guideCol");
            S.safeSet(st, "ADBE Vector Stroke Width", 2.0, "guideW");
            S.safeSet(st, "ADBE Vector Stroke Opacity", 45, "guideOp");
        }
        S.log("[Dept30-Vertical9x16] Initialized 1080x1920 comp '" + comp.name + "' (Bottom 22% & Right 14% protected)");
        return comp;
    };

    // 2. Auto-Clamp Text / UI Layer Strictly Inside 9:16 Safe Zone
    S.Vertical9x16.clampLayerToVerticalSafeZone = function (comp, layer, sampleTime) {
        var safe = S.Vertical9x16.getVerticalSafeBounds(comp);
        var t = (sampleTime !== undefined) ? sampleTime : Math.min(layer.outPoint - 0.05, layer.inPoint + 0.3);
        var r = S.measureLayerRect(layer, t);
        var sc = layer.transform.scale.valueAtTime(t, false);
        var curW = r.width * (sc[0] / 100.0);
        var curH = r.height * (sc[1] / 100.0);

        if (curW > safe.maxWidth && curW > 0) {
            var mult = (safe.maxWidth / curW) * 0.96;
            layer.transform.scale.setValue(layer.threeDLayer ? [sc[0] * mult, sc[1] * mult, sc[2]] : [sc[0] * mult, sc[1] * mult]);
            curW *= mult;
            curH *= mult;
        }
        var p = layer.transform.position.valueAtTime(t, false);
        var nx = Math.max(safe.left + curW * 0.5, Math.min(safe.right - curW * 0.5, p[0]));
        var ny = Math.max(safe.top + curH * 0.5, Math.min(safe.bottom - curH * 0.5, p[1]));
        layer.transform.position.setValue(layer.threeDLayer ? [nx, ny, p[2]] : [nx, ny]);
        S.log("[Dept30-Vertical9x16] Clamped '" + layer.name + "' into 9:16 safe bounds (" + Math.round(nx) + "," + Math.round(ny) + ")");
        return layer;
    };

    // 3. Responsive 16:9 <-> 9:16 Converter
    // mode: "editorial_frame" (sharp 16:9 hero in upper-center + dark blurred ambient backdrop)
    //    or "fill_crop" (full vertical 177.8% zoom crop with centered framing)
    S.Vertical9x16.convertComp16x9To9x16 = function (srcComp16x9, opts) {
        var o = opts || {};
        var mode = o.mode || "editorial_frame";
        var vComp = S.Vertical9x16.initVertical9x16Comp(
            o.name || (srcComp16x9.name + "_9x16"),
            srcComp16x9.duration,
            {
                frameRate: (o.outputPreset === undefined && o.frameRate === undefined) ? srcComp16x9.frameRate : o.frameRate,
                outputPreset: o.outputPreset,
                addSafeZoneGuide: o.addSafeZoneGuide
            }
        );

        if (mode === "fill_crop") {
            var fillLyr = vComp.layers.add(srcComp16x9);
            fillLyr.name = "SRC_16x9_VERTICAL_FILL";
            var scFill = (vComp.height / srcComp16x9.height) * 100.0;
            fillLyr.transform.scale.setValue([scFill, scFill]);
            fillLyr.transform.position.setValue([vComp.width * 0.5, vComp.height * 0.5]);
        } else {
            // Ambient dark blurred vertical fill background
            var bgLyr = vComp.layers.add(srcComp16x9);
            bgLyr.name = "BG_AMBIENT_BLUR_FILL";
            var bgSc = (vComp.height / srcComp16x9.height) * 108.0;
            bgLyr.transform.scale.setValue([bgSc, bgSc]);
            bgLyr.transform.position.setValue([vComp.width * 0.5, vComp.height * 0.5]);
            bgLyr.transform.opacity.setValue(36);
            var gb = S.addEffect(bgLyr, "ADBE Gaussian Blur 2", "Vert_Ambient_Blur");
            S.safeSet(gb, "ADBE Gaussian Blur 2-0001", 65, "blur");
            S.safeSet(gb, "ADBE Gaussian Blur 2-0003", 1, "repeatEdges");

            // Crisp rounded 16:9 hero window centered safely above captions
            var heroLyr = vComp.layers.add(srcComp16x9);
            heroLyr.name = "HERO_16x9_WINDOW";
            var fitW = vComp.width * 0.90;
            var fitSc = (fitW / srcComp16x9.width) * 100.0;
            var winH = srcComp16x9.height * (fitSc / 100.0);
            var winY = vComp.height * 0.44;
            heroLyr.transform.scale.setValue([fitSc, fitSc]);
            heroLyr.transform.position.setValue([vComp.width * 0.5, winY]);

            var matte = vComp.layers.addShape();
            matte.name = "HERO_WINDOW_ROUNDED_MATTE";
            matte.transform.position.setValue([vComp.width * 0.5, winY]);
            var mG = matte.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var mV = mG.property("ADBE Vectors Group");
            var mRc = mV.addProperty("ADBE Vector Shape - Rect");
            S.safeSet(mRc, "ADBE Vector Rect Size", [fitW, winH], "winSz");
            S.safeSet(mRc, "ADBE Vector Rect Roundness", 28, "winR");
            var mFl = mV.addProperty("ADBE Vector Graphic - Fill");
            S.safeSet(mFl, "ADBE Vector Fill Color", [1, 1, 1], "winWht");
            matte.enabled = false;
            matte.moveBefore(heroLyr);
            if (typeof heroLyr.setTrackMatte === "function") {
                heroLyr.setTrackMatte(matte, TrackMatteType.ALPHA);
            } else {
                heroLyr.trackMatteType = TrackMatteType.ALPHA;
            }
        }
        S.log("[Dept30-Vertical9x16] Converted 16:9 '" + srcComp16x9.name + "' -> 9:16 '" + vComp.name + "' (mode=" + mode + ")");
        return vComp;
    };

})(AEStudio);
