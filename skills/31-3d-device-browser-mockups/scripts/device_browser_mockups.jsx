// ============================================================================
// AE_STUDIO_40DEPT — Department 31: 3D Device & Dark Browser Window Mockups
// DNA: Bart_VFX (BVfJAGPIvG0, gr-znnBnhpk), STUDIO.X (b3DKPJ8WlM4)
//
// Provides:
//   - create3DDarkBrowserMockup(): Sleek macOS-style 3D Dark Browser Frame
//     with exact vector traffic-light dots (#FF5F56 / #FFBD2E / #27C93F —
//     ZERO emojis!), URL pill bar, inner alpha screen matte (`setTrackMatte`),
//     diagonal glass glare sweep, and smooth vertical scroll animation!
//   - create3DiPhoneBezelMockup(): Titanium-bezel 3D iPhone frame with Dynamic
//     Island pill, inner rounded Alpha Screen Matte, specular glass reflection,
//     and smooth 3D hero tilt + optional scrolling feed inside screen!
// ============================================================================

(function (S) {
    S.DeviceMockups = {};

    function _bindAlphaMatte(contentLayer, matteLayer) {
        matteLayer.enabled = false;
        matteLayer.moveBefore(contentLayer);
        if (typeof contentLayer.setTrackMatte === "function") {
            contentLayer.setTrackMatte(matteLayer, TrackMatteType.ALPHA);
        } else {
            contentLayer.trackMatteType = TrackMatteType.ALPHA;
        }
    }

    // 1. 3D Dark Browser Window Mockup (Traffic Lights + URL Bar + Inner Screen Matte + Glare + Scroll)
    S.DeviceMockups.create3DDarkBrowserMockup = function (comp, screenContentLayer, opts) {
        var o = opts || {};
        var w = o.width || 1280;
        var h = o.height || 760;
        var topBarH = 54;
        var cornerR = o.cornerRadius || 22;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;
        var cz = (o.z !== undefined) ? o.z : 0;
        var inT = (o.inPoint !== undefined) ? o.inPoint : 0;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var urlText = S.sanitizeStudioText(o.url || "app.studio.io/dashboard");

        // Master 3D Device Pivot
        var pivot = comp.layers.addNull(comp.duration);
        pivot.name = (o.name || "BROWSER_3D") + "_PIVOT";
        pivot.threeDLayer = true;
        pivot.inPoint = inT;
        pivot.outPoint = outT;
        pivot.transform.position.setValue([cx, cy, cz]);

        // Browser Chassis + Top Chrome Bar + 3 Vector Traffic-Light Dots
        var frame = comp.layers.addShape();
        frame.name = pivot.name + "_CHASSIS";
        frame.threeDLayer = true;
        frame.motionBlur = true;
        frame.inPoint = inT;
        frame.outPoint = outT;
        frame.transform.position.setValue([cx, cy, cz]);
        frame.parent = pivot;

        var rootV = frame.property("ADBE Root Vectors Group");

        // Outer body
        var bodyG = rootV.addProperty("ADBE Vector Group");
        bodyG.name = "Chassis_Body";
        var bV = bodyG.property("ADBE Vectors Group");
        var bRc = bV.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(bRc, "ADBE Vector Rect Size", [w, h], "bodySz");
        S.safeSet(bRc, "ADBE Vector Rect Roundness", cornerR, "bodyR");
        var bFl = bV.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(bFl, "ADBE Vector Fill Color", S.safeColor("obsidianElevated"), "bodyCol");
        var bSt = bV.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(bSt, "ADBE Vector Stroke Color", S.safeColor("obsidianRim"), "bodyRim");
        S.safeSet(bSt, "ADBE Vector Stroke Width", 2.0, "bodyRimW");

        // 3 Vector Traffic-Light Dots (Red, Yellow, Green — exact macOS circles, ZERO emoji!)
        var dotColors = ["#FF5F56", "#FFBD2E", "#27C93F"];
        for (var d = 0; d < 3; d++) {
            var dg = rootV.addProperty("ADBE Vector Group");
            dg.name = "TrafficDot_" + (d + 1);
            var dv = dg.property("ADBE Vectors Group");
            var ell = dv.addProperty("ADBE Vector Shape - Ellipse");
            S.safeSet(ell, "ADBE Vector Ellipse Size", [13, 13], "dotSz");
            S.safeSet(ell, "ADBE Vector Ellipse Position", [-w * 0.5 + 30 + d * 24, -h * 0.5 + topBarH * 0.5], "dotPos");
            var dfl = dv.addProperty("ADBE Vector Graphic - Fill");
            S.safeSet(dfl, "ADBE Vector Fill Color", S.safeColor(dotColors[d]), "dotCol");
        }

        // URL Pill Bar
        var urlG = rootV.addProperty("ADBE Vector Group");
        urlG.name = "URL_Pill";
        var uV = urlG.property("ADBE Vectors Group");
        var uRc = uV.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(uRc, "ADBE Vector Rect Size", [Math.round(w * 0.42), 28], "urlSz");
        S.safeSet(uRc, "ADBE Vector Rect Roundness", 14, "urlR");
        S.safeSet(uRc, "ADBE Vector Rect Position", [0, -h * 0.5 + topBarH * 0.5], "urlPos");
        var uFl = uV.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(uFl, "ADBE Vector Fill Color", S.safeColor("obsidianDeep"), "urlCol");

        var ds = S.addEffect(frame, "ADBE Drop Shadow", "Browser_Elevation_Shadow");
        S.safeSet(ds, "ADBE Drop Shadow-0001", S.safeColor("obsidianDeep"), "shCol");
        S.safeSet(ds, "ADBE Drop Shadow-0002", S.pctTo255(62), "shOp");
        S.safeSet(ds, "ADBE Drop Shadow-0004", 42, "shDist");
        S.safeSet(ds, "ADBE Drop Shadow-0005", 110, "shSoft");

        // URL Address Text
        var urlLyr = comp.layers.addText(urlText);
        urlLyr.name = pivot.name + "_URL_TEXT";
        urlLyr.threeDLayer = true;
        urlLyr.inPoint = inT;
        urlLyr.outPoint = outT;
        var up = urlLyr.property("ADBE Text Properties").property("ADBE Text Document");
        var ud = up.value;
        ud.font = S.tokens.typography.ui.regular;
        ud.fontSize = 15;
        ud.tracking = 20;
        ud.fillColor = S.safeColor("slateSecondary");
        ud.justification = ParagraphJustification.CENTER_JUSTIFY;
        up.setValue(ud);
        S.centerAnchorToRect(urlLyr, inT + 0.05);
        urlLyr.transform.position.setValue([cx, cy - h * 0.5 + topBarH * 0.5, cz - 2]);
        urlLyr.parent = pivot;

        // Inner Screen Alpha Matte (viewport below topBarH)
        var vpW = w - 6;
        var vpH = h - topBarH - 4;
        var vpCenterY = cy + topBarH * 0.5;
        var matte = comp.layers.addShape();
        matte.name = pivot.name + "_SCREEN_MATTE";
        matte.threeDLayer = true;
        matte.inPoint = inT;
        matte.outPoint = outT;
        matte.transform.position.setValue([cx, vpCenterY, cz - 2]);
        matte.parent = pivot;
        var mG = matte.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var mV = mG.property("ADBE Vectors Group");
        var mRc = mV.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(mRc, "ADBE Vector Rect Size", [vpW, vpH], "vpSz");
        S.safeSet(mRc, "ADBE Vector Rect Roundness", Math.max(8, cornerR - 6), "vpR");
        var mFl = mV.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(mFl, "ADBE Vector Fill Color", [1, 1, 1], "mWht");

        // Mount user screen content inside viewport + optional smooth scroll!
        if (screenContentLayer) {
            screenContentLayer.threeDLayer = true;
            screenContentLayer.motionBlur = true;
            screenContentLayer.transform.position.setValue([cx, vpCenterY, cz - 2]);
            screenContentLayer.parent = pivot;
            screenContentLayer.moveBefore(urlLyr);
            _bindAlphaMatte(screenContentLayer, matte);

            if (o.scrollDistanceY) {
                var scT0 = (o.scrollStart !== undefined) ? o.scrollStart : (inT + 0.65);
                var scT1 = scT0 + (o.scrollDuration || 1.6);
                var sp = screenContentLayer.transform.position;
                var curP = sp.value;
                sp.setValueAtTime(scT0, curP);
                sp.setValueAtTime(scT1, [curP[0], curP[1] - Math.abs(o.scrollDistanceY), curP[2]]);
                S.applyStudioEase(sp, "gentle");
            }
        }

        // Diagonal Glass Glare Sweep Layer above Screen (Z: -4)
        var glare = comp.layers.addShape();
        glare.name = pivot.name + "_SCREEN_GLARE";
        glare.threeDLayer = true;
        glare.blendingMode = BlendingMode.SCREEN;
        glare.inPoint = inT;
        glare.outPoint = outT;
        glare.transform.position.setValue([cx, cy, cz - 4]);
        glare.transform.opacity.setValue(18);
        glare.parent = pivot;
        var gG = glare.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var gV = gG.property("ADBE Vectors Group");
        var gRc = gV.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(gRc, "ADBE Vector Rect Size", [w, h], "gSz");
        S.safeSet(gRc, "ADBE Vector Rect Roundness", cornerR, "gR");
        var gFl = gV.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(gFl, "ADBE Vector Fill Color", S.safeColor("obsidianDeep"), "gBase");
        var sw = S.addEffect(glare, "CC Light Sweep", "Browser_Glare_Sweep");
        var swCtr = sw.property("CC Light Sweep-0001");
        if (swCtr) {
            swCtr.setValueAtTime(inT + 0.35, [comp.width * 0.12, comp.height * 0.5]);
            swCtr.setValueAtTime(inT + 1.85, [comp.width * 0.88, comp.height * 0.5]);
            S.applyStudioEase(swCtr, "bart_left_peak");
        }
        S.safeSet(sw, "CC Light Sweep-0002", -28, "dir");
        S.safeSet(sw, "CC Light Sweep-0004", 160, "width");
        S.safeSet(sw, "CC Light Sweep-0005", 75, "sweepInt");

        // 3D Hero Entrance Tilt
        if (o.tiltY !== undefined || o.tiltX !== undefined) {
            var ry = pivot.transform.yRotation;
            ry.setValueAtTime(inT, (o.tiltY || -18) - 12);
            ry.setValueAtTime(inT + 1.1, o.tiltY || -18);
            S.applyStudioEase(ry, "bart_left_peak");
            pivot.transform.xRotation.setValue(o.tiltX || 8);
        }

        S.log("[Dept31-DeviceMockups] Built 3D Dark Browser Mockup (" + w + "x" + h + ")");
        return { pivot: pivot, frame: frame, screenMatte: matte, glare: glare };
    };

    // 2. 3D Sleek iPhone Titanium Bezel Mockup + Dynamic Island + Alpha Screen Matte
    S.DeviceMockups.create3DiPhoneBezelMockup = function (comp, screenContentLayer, opts) {
        var o = opts || {};
        var w = o.width || 430;
        var h = o.height || 880;
        var bezel = 16;
        var cornerR = 64;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;
        var cz = (o.z !== undefined) ? o.z : 0;
        var inT = (o.inPoint !== undefined) ? o.inPoint : 0;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        var pivot = comp.layers.addNull(comp.duration);
        pivot.name = (o.name || "IPHONE_3D") + "_PIVOT";
        pivot.threeDLayer = true;
        pivot.inPoint = inT;
        pivot.outPoint = outT;
        pivot.transform.position.setValue([cx, cy, cz]);

        // Outer Titanium Bezel Chassis
        var body = comp.layers.addShape();
        body.name = pivot.name + "_BEZEL";
        body.threeDLayer = true;
        body.motionBlur = true;
        body.inPoint = inT;
        body.outPoint = outT;
        body.transform.position.setValue([cx, cy, cz]);
        body.parent = pivot;

        var bG = body.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var bV = bG.property("ADBE Vectors Group");
        var bRc = bV.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(bRc, "ADBE Vector Rect Size", [w, h], "phoneSz");
        S.safeSet(bRc, "ADBE Vector Rect Roundness", cornerR, "phoneR");
        var bFl = bV.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(bFl, "ADBE Vector Fill Color", S.safeColor("obsidianDeep"), "phoneBg");
        var bSt = bV.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(bSt, "ADBE Vector Stroke Color", S.safeColor("#475569"), "titaniumRim");
        S.safeSet(bSt, "ADBE Vector Stroke Width", 5.0, "titaniumW");

        var ds = S.addEffect(body, "ADBE Drop Shadow", "Phone_Shadow");
        S.safeSet(ds, "ADBE Drop Shadow-0002", S.pctTo255(64), "op");
        S.safeSet(ds, "ADBE Drop Shadow-0004", 36, "dist");
        S.safeSet(ds, "ADBE Drop Shadow-0005", 95, "soft");

        // Inner Alpha Screen Matte
        var matte = comp.layers.addShape();
        matte.name = pivot.name + "_SCREEN_MATTE";
        matte.threeDLayer = true;
        matte.inPoint = inT;
        matte.outPoint = outT;
        matte.transform.position.setValue([cx, cy, cz - 2]);
        matte.parent = pivot;
        var mG = matte.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var mV = mG.property("ADBE Vectors Group");
        var mRc = mV.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(mRc, "ADBE Vector Rect Size", [w - bezel * 2, h - bezel * 2], "scrSz");
        S.safeSet(mRc, "ADBE Vector Rect Roundness", cornerR - 12, "scrR");
        var mFl = mV.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(mFl, "ADBE Vector Fill Color", [1, 1, 1], "scrWht");

        if (screenContentLayer) {
            screenContentLayer.threeDLayer = true;
            screenContentLayer.motionBlur = true;
            screenContentLayer.transform.position.setValue([cx, cy, cz - 2]);
            screenContentLayer.parent = pivot;
            screenContentLayer.moveBefore(body);
            _bindAlphaMatte(screenContentLayer, matte);

            if (o.scrollDistanceY) {
                var s0 = (o.scrollStart !== undefined) ? o.scrollStart : (inT + 0.6);
                var s1 = s0 + (o.scrollDuration || 1.5);
                var sp = screenContentLayer.transform.position;
                var cp = sp.value;
                sp.setValueAtTime(s0, cp);
                sp.setValueAtTime(s1, [cp[0], cp[1] - Math.abs(o.scrollDistanceY), cp[2]]);
                S.applyStudioEase(sp, "gentle");
            }
        }

        // Dynamic Island Pill sitting cleanly on top (Z: -4)
        var island = comp.layers.addShape();
        island.name = pivot.name + "_DYNAMIC_ISLAND";
        island.threeDLayer = true;
        island.inPoint = inT;
        island.outPoint = outT;
        island.transform.position.setValue([cx, cy - h * 0.5 + 46, cz - 4]);
        island.parent = pivot;
        var iG = island.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var iV = iG.property("ADBE Vectors Group");
        var iRc = iV.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(iRc, "ADBE Vector Rect Size", [112, 30], "islSz");
        S.safeSet(iRc, "ADBE Vector Rect Roundness", 15, "islR");
        var iFl = iV.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(iFl, "ADBE Vector Fill Color", S.safeColor("obsidianDeep"), "islCol");

        S.log("[Dept31-DeviceMockups] Built 3D Titanium iPhone Mockup (" + w + "x" + h + ")");
        return { pivot: pivot, body: body, screenMatte: matte, dynamicIsland: island };
    };

})(AEStudio);
