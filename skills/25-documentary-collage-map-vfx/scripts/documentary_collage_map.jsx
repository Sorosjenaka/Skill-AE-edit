// ============================================================================
// AE_STUDIO_40DEPT — Department 25: Documentary Collage, 3D GPS Map & Articles
// DNA: Bart_VFX (2uqByzETpYU, hkuX84lHDa8), SonduckFilm (pLYMa77h97w)
//
// Provides:
//   - build3DGPSMapRouteFlyover(): Tilted 3D dark tactical map plane with
//     glowing Trim-Paths GPS route line, animated pulsing origin/destination
//     beacons, and smooth 3D waypoint pan (DNA: Bart_VFX 2uqByzETpYU).
//   - create3DArticleHighlighterCard(): Vox/documentary archival newspaper
//     or report excerpt card tilted in 3D space with animated Multiply-blend
//     amber/crimson highlighter sweep + dramatic push-in zoom!
//   - applyPaperCutoutCollageStyle(): Tactile paper-cutout editorial framing
//     (crisp white/cream irregular die-cut border via Roughen Edges + offset
//     cast shadow + optional 12fps stop-motion posterize feel!).
// ============================================================================

(function (S) {
    S.DocCollageMap = {};

    // 1. 3D Tilted GPS Map Fly-Over + Glowing Route Path (Bart_VFX 2uqByzETpYU)
    // routePoints: [[x0,y0], [x1,y1], [x2,y2], ...] in map layer pixel space
    S.DocCollageMap.build3DGPSMapRouteFlyover = function (comp, mapLayer, routePoints, tStart, opts) {
        var o = opts || {};
        if (!routePoints || routePoints.length < 2) {
            throw new Error("[Dept25-DocCollageMap] routePoints requires >= 2 [x,y] waypoints.");
        }
        var dur = (o.duration !== undefined) ? o.duration : 2.6;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var accent = o.routeColor || "amber";

        // Master 3D Map Pivot tilted into tactical perspective
        var mapPivot = comp.layers.addNull(comp.duration);
        mapPivot.name = o.name || "MAP_3D_FLYOVER_PIVOT";
        mapPivot.threeDLayer = true;
        mapPivot.inPoint = tStart;
        mapPivot.outPoint = outT;
        mapPivot.transform.position.setValue([comp.width * 0.5, comp.height * 0.5, 0]);
        mapPivot.transform.xRotation.setValue(o.tiltX || 48);
        mapPivot.transform.zRotation.setValue(o.tiltZ || -12);

        mapLayer.threeDLayer = true;
        mapLayer.motionBlur = true;
        mapLayer.parent = mapPivot;

        // Dark tactical tint on map so glowing route pops with 100% contrast
        if (o.applyDarkMapGrade !== false) {
            var tint = S.addEffect(mapLayer, "ADBE Tint", "Tactical_Map_DarkGrade");
            S.safeSet(tint, "ADBE Tint-0001", S.safeColor("obsidianDeep"), "mapBlk");
            S.safeSet(tint, "ADBE Tint-0002", S.safeColor("#334155"), "mapWht");
            S.safeSet(tint, "ADBE Tint-0003", 86, "tintAmt");
        }

        // Glowing 3D Route Path sitting cleanly at Z: -4 above map surface
        var route = comp.layers.addShape();
        route.name = mapPivot.name + "_ROUTE_PATH";
        route.threeDLayer = true;
        route.motionBlur = true;
        route.inPoint = tStart;
        route.outPoint = outT;
        route.transform.position.setValue([0, 0, -4]);
        route.parent = mapLayer;

        var grp = route.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vecs = grp.property("ADBE Vectors Group");
        var pObj = vecs.addProperty("ADBE Vector Shape - Group");
        var sh = new Shape();
        sh.vertices = routePoints;
        sh.closed = false;
        pObj.property("ADBE Vector Shape").setValue(sh);

        var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(st, "ADBE Vector Stroke Color", S.safeColor(accent), "routeCol");
        S.safeSet(st, "ADBE Vector Stroke Width", o.routeWidth || 7.0, "routeW");
        S.safeSet(st, "ADBE Vector Stroke Line Cap", 2, "roundCap");
        S.safeSet(st, "ADBE Vector Stroke Line Join", 2, "roundJoin");

        var tr = vecs.addProperty("ADBE Vector Filter - Trim");
        var pEnd = tr.property("ADBE Vector Trim End");
        pEnd.setValueAtTime(tStart + 0.15, 0);
        pEnd.setValueAtTime(tStart + dur, 100);
        S.applyStudioEase(pEnd, "studio");
        S.applyStudioGlow(route);

        // Origin & Destination Pulsing GPS Beacons
        function _makeBeacon(pt, bName, appearT) {
            var b = comp.layers.addShape();
            b.name = bName;
            b.threeDLayer = true;
            b.inPoint = appearT;
            b.outPoint = outT;
            b.transform.position.setValue([pt[0], pt[1], -8]);
            b.parent = mapLayer;
            var bg = b.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var bv = bg.property("ADBE Vectors Group");
            var dot = bv.addProperty("ADBE Vector Shape - Ellipse");
            S.safeSet(dot, "ADBE Vector Ellipse Size", [22, 22], "dotSz");
            var df = bv.addProperty("ADBE Vector Graphic - Fill");
            S.safeSet(df, "ADBE Vector Fill Color", S.safeColor("offWhite"), "dotFill");
            var ring = bv.addProperty("ADBE Vector Shape - Ellipse");
            S.safeSet(ring, "ADBE Vector Ellipse Size", [48, 48], "ringSz");
            var rs = bv.addProperty("ADBE Vector Graphic - Stroke");
            S.safeSet(rs, "ADBE Vector Stroke Color", S.safeColor(accent), "ringCol");
            S.safeSet(rs, "ADBE Vector Stroke Width", 4.0, "ringW");
            var sc = b.transform.scale;
            sc.setValueAtTime(appearT, [0, 0, 100]);
            sc.setValueAtTime(appearT + 0.36, [100, 100, 100]);
            S.applyStudioEase(sc, "bart_left_peak");
            S.applyInertialBounce(sc, 0.04, 2.0, 3.2, 1.5);
            return b;
        }
        var originPin = _makeBeacon(routePoints[0], mapPivot.name + "_PIN_ORIGIN", tStart);
        var destPin = _makeBeacon(routePoints[routePoints.length - 1], mapPivot.name + "_PIN_DEST", tStart + dur - 0.12);

        // Smooth camera-like map pan following route progress
        var mp = mapPivot.transform.position;
        var baseP = mp.value;
        mp.setValueAtTime(tStart, [baseP[0] + 120, baseP[1] + 40, 80]);
        mp.setValueAtTime(tStart + dur, [baseP[0] - 120, baseP[1] - 40, -140]);
        S.applyStudioEase(mp, "gentle");

        S.log("[Dept25-DocCollageMap] Built 3D GPS Map Flyover (" + routePoints.length + " waypoints)");
        return { pivot: mapPivot, route: route, originPin: originPin, destPin: destPin };
    };

    // 2. Vox-Style 3D Article / Evidence Excerpt Card + Animated Highlighter Zoom (Bart_VFX hkuX84lHDa8)
    S.DocCollageMap.create3DArticleHighlighterCard = function (comp, sourceTitle, quoteLine, tStart, opts) {
        var o = opts || {};
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var w = o.width || 980;
        var h = o.height || 340;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.48;

        // Warm archival paper card (never raw #FFFFFF!)
        var card = comp.layers.addShape();
        card.name = o.name || "DOC_ARTICLE_CARD";
        card.threeDLayer = true;
        card.motionBlur = true;
        card.inPoint = tStart;
        card.outPoint = outT;
        card.transform.position.setValue([cx, cy, o.z || 0]);

        var cGrp = card.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var cVec = cGrp.property("ADBE Vectors Group");
        var cRect = cVec.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(cRect, "ADBE Vector Rect Size", [w, h], "cardSz");
        S.safeSet(cRect, "ADBE Vector Rect Roundness", 14, "cardRnd");
        var cFill = cVec.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(cFill, "ADBE Vector Fill Color", S.safeColor("#ECEAE2"), "archivalPaper");
        var cDS = S.addEffect(card, "ADBE Drop Shadow", "Article_Shadow");
        S.safeSet(cDS, "ADBE Drop Shadow-0002", S.pctTo255(58), "op");
        S.safeSet(cDS, "ADBE Drop Shadow-0004", 28, "dist");
        S.safeSet(cDS, "ADBE Drop Shadow-0005", 72, "soft");

        // Source Masthead Eyebrow
        var hdr = comp.layers.addText(S.sanitizeStudioText(sourceTitle || "ARCHIVAL RECORD").toUpperCase());
        hdr.name = card.name + "_SOURCE";
        hdr.threeDLayer = true;
        hdr.inPoint = tStart;
        hdr.outPoint = outT;
        var hp = hdr.property("ADBE Text Properties").property("ADBE Text Document");
        var hd = hp.value;
        hd.font = S.tokens.typography.ui.bold;
        hd.fontSize = 18;
        hd.tracking = 160;
        hd.fillColor = S.safeColor("slateMuted");
        hd.justification = ParagraphJustification.LEFT_JUSTIFY;
        hp.setValue(hd);
        hdr.transform.position.setValue([cx - w * 0.5 + 56, cy - h * 0.5 + 68, (o.z || 0) - 4]);
        hdr.parent = card;

        // Quote Text (Dark ink on archival paper)
        var quote = comp.layers.addText(S.sanitizeStudioText(quoteLine || "Key documentary evidence line."));
        quote.name = card.name + "_QUOTE";
        quote.threeDLayer = true;
        quote.inPoint = tStart;
        quote.outPoint = outT;
        var qp = quote.property("ADBE Text Properties").property("ADBE Text Document");
        var qd = qp.value;
        qd.font = o.font || "Georgia-Bold";
        qd.fontSize = o.fontSize || 42;
        qd.tracking = -10;
        qd.fillColor = S.safeColor("#141824");
        qd.justification = ParagraphJustification.LEFT_JUSTIFY;
        qp.setValue(qd);
        var qRect = quote.sourceRectAtTime(tStart + 0.05, false);
        quote.transform.position.setValue([cx - w * 0.5 + 56, cy + 16, (o.z || 0) - 5]);
        quote.parent = card;

        // Multiply-blend Marker Highlighter Swipe across the quote!
        var hi = comp.layers.addShape();
        hi.name = card.name + "_HIGHLIGHTER";
        hi.threeDLayer = true;
        hi.blendingMode = BlendingMode.MULTIPLY;
        hi.inPoint = tStart + 0.35;
        hi.outPoint = outT;
        var hiW = Math.min(w - 112, qRect.width + 24);
        var hiH = Math.round(qRect.height + 16);
        var hGrp = hi.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var hVec = hGrp.property("ADBE Vectors Group");
        var hRect = hVec.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(hRect, "ADBE Vector Rect Size", [hiW, hiH], "hiSz");
        var hFill = hVec.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(hFill, "ADBE Vector Fill Color", S.safeColor(o.highlightColor || "amber"), "hiCol");
        S.safeSet(hFill, "ADBE Vector Fill Opacity", 72, "hiOp");
        hi.transform.anchorPoint.setValue([-hiW * 0.5, 0, 0]);
        hi.transform.position.setValue([cx - w * 0.5 + 46, cy + 4, (o.z || 0) - 3]);
        hi.parent = card;

        var hSc = hi.transform.scale;
        hSc.setValueAtTime(tStart + 0.35, [0, 100, 100]);
        hSc.setValueAtTime(tStart + 1.05, [100, 100, 100]);
        S.applyStudioEase(hSc, "bart_left_peak");

        // Slow dramatic 3D push-in + subtle editorial tilt
        card.transform.yRotation.setValue(o.tiltY || -10);
        card.transform.xRotation.setValue(o.tiltX || 6);
        var cSc = card.transform.scale;
        cSc.setValueAtTime(tStart, [90, 90, 100]);
        cSc.setValueAtTime(tStart + 0.55, [100, 100, 100]);
        cSc.setValueAtTime(outT, [108, 108, 100]);
        S.applyStudioEase(cSc, "bart_left_peak");

        S.log("[Dept25-DocCollageMap] Built 3D Documentary Article Highlighter Card");
        return { card: card, header: hdr, quote: quote, highlighter: hi };
    };

    // 3. Tactile Paper-Cutout Collage Finish (SonduckFilm pLYMa77h97w)
    S.DocCollageMap.applyPaperCutoutCollageStyle = function (layer, opts) {
        var o = opts || {};
        var re = S.addEffect(layer, "ADBE Roughen Edges", "Cutout_Torn_Border");
        S.safeSet(re, "ADBE Roughen Edges-0001", 1, "edgeTypeRough");
        S.safeSet(re, "ADBE Roughen Edges-0002", o.borderPx || 14, "border");
        S.safeSet(re, "ADBE Roughen Edges-0003", 0.35, "sharpness");
        S.safeSet(re, "ADBE Roughen Edges-0005", o.scale || 135, "scale");

        var ds = S.addEffect(layer, "ADBE Drop Shadow", "Cutout_Paper_Shadow");
        S.safeSet(ds, "ADBE Drop Shadow-0001", S.safeColor("obsidianDeep"), "shCol");
        S.safeSet(ds, "ADBE Drop Shadow-0002", S.pctTo255(62), "shOp");
        S.safeSet(ds, "ADBE Drop Shadow-0003", 135, "shDir");
        S.safeSet(ds, "ADBE Drop Shadow-0004", 16, "shDist");
        S.safeSet(ds, "ADBE Drop Shadow-0005", 26, "shSoft");

        if (o.stopMotionFps) {
            var pt = S.addEffect(layer, "ADBE Posterize Time", "Cutout_StopMotion_FPS");
            S.safeSet(pt, "ADBE Posterize Time-0001", o.stopMotionFps, "fps");
        }
        S.log("[Dept25-DocCollageMap] Applied Paper-Cutout Collage style on '" + layer.name + "'");
        return layer;
    };

})(AEStudio);
