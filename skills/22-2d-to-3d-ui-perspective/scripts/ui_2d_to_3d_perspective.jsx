// ============================================================================
// AE_STUDIO_40DEPT — Department 22: 2D-to-3D Floating UI Perspective Engine
// DNA: Bart_VFX (jczP2euorYc), STUDIO.X (g7C3XTSHI8c), SonduckFilm (o0-xy2pb_G8)
//
// Converts ANY flat 2D UI dashboard, image, or card into a tactile 3D Floating
// Perspective Deck with:
//   - Detached Z-Pop sub-elements floating at Z: -45 to -90 in front of parent
//   - Realistic soft ground/back-plane drop shadows cast behind each floating tier
//   - Studio reflection sheen sweep + subtle 3D camera-facing perspective tilt
//   - Staggered 3D "Pop-Up Diorama" entrance (DNA: STUDIO.X g7C3XTSHI8c)
// ============================================================================

(function (S) {
    S.UIPerspective3D = {};

    // 1. Convert flat 2D Base Card + Child Widgets into a Multi-Tier 3D Floating Deck
    S.UIPerspective3D.create3DFloatingPerspectiveDeck = function (comp, baseCardLayer, childElements, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : baseCardLayer.inPoint;
        var tiltX = (o.tiltX !== undefined) ? o.tiltX : 14;
        var tiltY = (o.tiltY !== undefined) ? o.tiltY : -20;
        var tiltZ = (o.tiltZ !== undefined) ? o.tiltZ : 4;
        var cx = (o.x !== undefined) ? o.x : baseCardLayer.transform.position.value[0];
        var cy = (o.y !== undefined) ? o.y : baseCardLayer.transform.position.value[1];
        var cz = (o.z !== undefined) ? o.z : 0;

        // Master 3D Deck Pivot Null
        var deckPivot = comp.layers.addNull(comp.duration);
        deckPivot.name = (o.name || "UI_3D_DECK") + "_PIVOT";
        deckPivot.threeDLayer = true;
        deckPivot.inPoint = baseCardLayer.inPoint;
        deckPivot.outPoint = baseCardLayer.outPoint;
        deckPivot.transform.position.setValue([cx, cy, cz]);

        baseCardLayer.threeDLayer = true;
        baseCardLayer.motionBlur = true;
        baseCardLayer.transform.position.setValue([cx, cy, cz]);
        baseCardLayer.parent = deckPivot;

        // Soft elevation shadow behind the base deck
        var baseDS = S.addEffect(baseCardLayer, "ADBE Drop Shadow", "Deck_Base_Shadow");
        S.safeSet(baseDS, "ADBE Drop Shadow-0001", S.safeColor("obsidianDeep"), "shadowCol");
        S.safeSet(baseDS, "ADBE Drop Shadow-0002", S.pctTo255(52), "opacity");
        S.safeSet(baseDS, "ADBE Drop Shadow-0003", 145, "direction");
        S.safeSet(baseDS, "ADBE Drop Shadow-0004", 36, "distance");
        S.safeSet(baseDS, "ADBE Drop Shadow-0005", 95, "softness");

        // Studio diagonal reflection gloss sweep across base card (SonduckFilm o0-xy2pb_G8)
        var sw = S.addEffect(baseCardLayer, "CC Light Sweep", "Deck_Studio_Reflection");
        var swCtr = sw.property("CC Light Sweep-0001");
        if (swCtr) {
            swCtr.setValueAtTime(t0 + 0.35, [comp.width * 0.15, comp.height * 0.5]);
            swCtr.setValueAtTime(t0 + 1.65, [comp.width * 0.85, comp.height * 0.5]);
            S.applyStudioEase(swCtr, "bart_left_peak");
        }
        S.safeSet(sw, "CC Light Sweep-0002", -32, "dir");
        S.safeSet(sw, "CC Light Sweep-0004", 90, "width");
        S.safeSet(sw, "CC Light Sweep-0005", 26, "sweepInt");
        S.safeSet(sw, "CC Light Sweep-0006", 14, "edgeInt");

        // Detach sub-elements forward along -Z (Z-Pop!) with cast depth shadow + staggered rise
        var poppedChildren = [];
        var list = childElements || [];
        for (var i = 0; i < list.length; i++) {
            var item = list[i];
            var lyr = item.layer || item;
            var popZ = (item.popZ !== undefined) ? item.popZ : -(52 + i * 18); // Default Z: -52, -70, -88...
            var tChild = S.staggerTime(comp, t0 + 0.18, i, 4);

            lyr.threeDLayer = true;
            lyr.motionBlur = true;
            lyr.parent = deckPivot;

            // Animate Z-pop from flush (-2px) out into floating 3D air (popZ)!
            var lp = lyr.transform.position;
            var cur = lp.value;
            lp.setValueAtTime(tChild, [cur[0], cur[1], -2]);
            lp.setValueAtTime(tChild + 0.62, [cur[0], cur[1], popZ]);
            S.applyStudioEase(lp, "bart_left_peak");

            // Drop shadow dynamically scales distance/softness with popZ height
            var cDS = S.addEffect(lyr, "ADBE Drop Shadow", "ZPop_Depth_Shadow");
            S.safeSet(cDS, "ADBE Drop Shadow-0001", S.safeColor("obsidianDeep"), "col");
            S.safeSet(cDS, "ADBE Drop Shadow-0002", S.pctTo255(46), "op");
            S.safeSet(cDS, "ADBE Drop Shadow-0003", 140, "dir");
            var distProp = cDS.property("ADBE Drop Shadow-0004");
            var softProp = cDS.property("ADBE Drop Shadow-0005");
            if (distProp) {
                distProp.setValueAtTime(tChild, 4);
                distProp.setValueAtTime(tChild + 0.62, Math.round(Math.abs(popZ) * 0.45));
                S.applyStudioEase(distProp, "bart_left_peak");
            }
            if (softProp) {
                softProp.setValueAtTime(tChild, 12);
                softProp.setValueAtTime(tChild + 0.62, Math.round(Math.abs(popZ) * 0.95));
                S.applyStudioEase(softProp, "bart_left_peak");
            }
            poppedChildren.push(lyr);
        }

        // Animate Deck Tilt from flat (or steeper) into heroic 3D perspective angle
        var rx = deckPivot.transform.xRotation;
        var ry = deckPivot.transform.yRotation;
        var rz = deckPivot.transform.zRotation;
        rx.setValueAtTime(t0, tiltX + 14);
        rx.setValueAtTime(t0 + 0.95, tiltX);
        ry.setValueAtTime(t0, tiltY - 16);
        ry.setValueAtTime(t0 + 0.95, tiltY);
        rz.setValueAtTime(t0, tiltZ - 4);
        rz.setValueAtTime(t0 + 0.95, tiltZ);
        S.applyStudioEase(rx, "bart_left_peak");
        S.applyStudioEase(ry, "bart_left_peak");
        S.applyStudioEase(rz, "bart_left_peak");

        // Continuous organic hover breathe so deck never dies on screen
        if (o.organicHover !== false) {
            ry.expression = "value + Math.sin(time * 2.1) * 1.6;";
            rx.expression = "value + Math.cos(time * 1.5) * 1.1;";
        }

        S.log("[Dept22-UIPerspective3D] Built 3D Floating Perspective Deck with " + poppedChildren.length + " detached Z-pop elements");
        return { pivot: deckPivot, baseCard: baseCardLayer, poppedChildren: poppedChildren };
    };

    // 2. 3D Pop-Up Hinge Stand (Flat floor -> snaps upright 90deg like pop-up book! STUDIO.X g7C3XTSHI8c)
    S.UIPerspective3D.apply3DPopUpHinge = function (layer, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.68;
        layer.threeDLayer = true;
        layer.motionBlur = true;

        // Place anchor point at exact bottom edge so hinge folds cleanly from floor
        var r = S.measureLayerRect(layer, tStart + 0.05);
        layer.transform.anchorPoint.setValue([r.centerX, r.top + r.height, 0]);

        var rx = layer.transform.xRotation;
        rx.setValueAtTime(tStart, 90);
        rx.setValueAtTime(tStart + dur, o.finalTiltX || 0);
        S.applyStudioEase(rx, "bart_left_peak");
        if (o.withBounce !== false) {
            S.applyInertialBounce(rx, 0.035, 2.0, 3.6, 2.2);
        }

        var op = layer.transform.opacity;
        op.setValueAtTime(tStart, 0);
        op.setValueAtTime(tStart + 0.14, 100);
        S.applyStudioEase(op, "studio");

        S.log("[Dept22-UIPerspective3D] Applied 3D Pop-Up Hinge stand on '" + layer.name + "'");
        return layer;
    };

})(AEStudio);
