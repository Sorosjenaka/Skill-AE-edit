// ============================================================================
// AE_STUDIO_85DEPT — Department 80: Fake-3D 360° Shape Spin Rig & Bezier Geometry
// DNA: Amin Ameri (`PiSxftDea4w` — 832K views, `ZHAE-sr_06A` — 99K views)
//
// 100% No-Plugin Pure ES3 ExtendScript | 30 fps Safe | GPU CUDA Safe
// Provides:
//   - createBezierShape(vertices, inTangents, outTangents, closed)
//   - addBooleanShapeOps(vecGroup, opts) — Merge Paths / Offset / Round Corners
//   - buildModularCylinderBody(comp, opts) — top/body/HL/shadow/ring/bottom + Wave stroke
//   - createFake3DSpinRig(comp, opts) — Tile + ALPHA Track Matte + R/L Corner Pivots + Master Slider
//   - addDynamicContactShadow(comp, tContact, opts) — Blur 55->0, Scale 0->100 (85/5 curve)
//   - applyLandingSwayAndBendIt(canLayer, rNull, tContact, opts) — CC Bend It 0.1 anti-clip fix
//   - applyValueGraphSlowMo(layer, slowStart, slowEnd, slowFactor) — Auto-Bezier Time-Remap
// ============================================================================

(function (S) {
    S.Fake3DRig = {};

    function _fxProp(fx, matchName, fallbackName) {
        if (!fx) return null;
        var p = null;
        try { p = fx.property(matchName); } catch (e1) {}
        if (!p && fallbackName) {
            try { p = fx.property(fallbackName); } catch (e2) {}
        }
        return p;
    }

    function _setFx(fx, matchName, fallbackName, val) {
        var p = _fxProp(fx, matchName, fallbackName);
        if (p) {
            try { p.setValue(val); } catch (e) { S.log("[Dept80-WARN] setValue failed on " + (fallbackName || matchName) + ": " + e); }
        } else {
            S.log("[Dept80-WARN] Missing prop " + matchName + " / " + (fallbackName || ""));
        }
        return p;
    }

    function _applyKeyEase(prop, kIdx, inSpeed, inInf, outSpeed, outInf) {
        var vt = prop.propertyValueType;
        var dim = 1;
        if (vt === PropertyValueType.TwoD) dim = 2;
        else if (vt === PropertyValueType.ThreeD) dim = 3;
        var eIn = [];
        var eOut = [];
        for (var i = 0; i < dim; i++) {
            eIn.push(new KeyframeEase(inSpeed, Math.max(0.1, Math.min(100, inInf))));
            eOut.push(new KeyframeEase(outSpeed, Math.max(0.1, Math.min(100, outInf))));
        }
        prop.setInterpolationTypeAtKey(kIdx, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
        prop.setTemporalEaseAtKey(kIdx, eIn, eOut);
    }

    function _setTrackMatteAlpha(targetLayer, matteLayer, inverted) {
        var matteType = inverted ? TrackMatteType.ALPHA_INVERTED : TrackMatteType.ALPHA;
        try {
            targetLayer.setTrackMatte(matteLayer, matteType);
        } catch (e) {
            matteLayer.moveBefore(targetLayer);
            targetLayer.trackMatteType = matteType;
        }
        matteLayer.enabled = false;
    }

    function _addRoundedRectVertices(w, h) {
        var hw = w * 0.5;
        var hh = h * 0.5;
        return {
            vertices: [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]],
            inTangents: [[0, 0], [0, 0], [0, 0], [0, 0]],
            outTangents: [[0, 0], [0, 0], [0, 0], [0, 0]]
        };
    }

    // 1. Clean ES3 Bezier Shape builder (`new Shape()` with full vertices + tangents)
    S.Fake3DRig.createBezierShape = function (vertices, inTangents, outTangents, closed) {
        var sh = new Shape();
        var verts = vertices || [[-100, -100], [100, -100], [100, 100], [-100, 100]];
        var zeroTan = [];
        for (var i = 0; i < verts.length; i++) zeroTan.push([0, 0]);
        sh.vertices = verts;
        sh.inTangents = (inTangents && inTangents.length === verts.length) ? inTangents : zeroTan;
        sh.outTangents = (outTangents && outTangents.length === verts.length) ? outTangents : zeroTan;
        sh.closed = (closed !== false);
        return sh;
    };

    // 2. Boolean Shape Ops: Merge Paths (1=Merge, 2=Add, 3=Subtract, 4=Intersect, 5=Exclude)
    //    + Offset Paths + Round Corners (Amin Ameri ZHAE-sr_06A)
    S.Fake3DRig.addBooleanShapeOps = function (vecContainer, opts) {
        var o = opts || {};
        var res = { merge: null, offset: null, roundCorners: null };

        if (o.mergeMode !== undefined && o.mergeMode !== null) {
            var mg = vecContainer.addProperty("ADBE Vector Filter - Merge");
            var modeNum = o.mergeMode;
            if (typeof modeNum === "string") {
                var m = modeNum.toLowerCase();
                if (m === "add") modeNum = 2;
                else if (m === "subtract") modeNum = 3;
                else if (m === "intersect") modeNum = 4;
                else if (m === "exclude") modeNum = 5;
                else modeNum = 1;
            }
            S.safeSet(mg, "ADBE Vector Merge Type", modeNum, "mergeType");
            res.merge = mg;
        }

        if (o.offsetAmount !== undefined) {
            var ofp = vecContainer.addProperty("ADBE Vector Filter - Offset");
            S.safeSet(ofp, "ADBE Vector Offset Amount", o.offsetAmount, "offsetAmt");
            if (o.offsetLineJoin !== undefined) {
                S.safeSet(ofp, "ADBE Vector Offset Line Join", o.offsetLineJoin, "offsetJoin");
            }
            res.offset = ofp;
        }

        if (o.roundRadius !== undefined) {
            var rc = vecContainer.addProperty("ADBE Vector Filter - RC");
            S.safeSet(rc, "ADBE Vector RoundCorner Radius", o.roundRadius, "roundRadius");
            res.roundCorners = rc;
        }

        S.log("[Dept80-Fake3D] Applied Boolean/Path filters (merge=" + (o.mergeMode || "none") + ", offset=" + (o.offsetAmount || 0) + ", round=" + (o.roundRadius || 0) + ").");
        return res;
    };

    // 3. Modular Cylinder / Can Vector Body (`top`, `body` w/ HL + Shadow, `ring` dashed w/ Wave taper, `bottom`)
    S.Fake3DRig.buildModularCylinderBody = function (comp, opts) {
        var o = opts || {};
        var w = o.width || 290;
        var h = o.height || 450;
        var bevel = o.bevel || 28;
        var strokeW = (o.strokeWidth !== undefined) ? o.strokeWidth : 6;
        var bodyColor = S.safeColor(o.bodyColor || "crimson");
        var metalColor = S.safeColor(o.metalColor || "offWhite");
        var inkColor = S.safeColor(o.inkColor || "obsidianDeep");

        var sh = comp.layers.addShape();
        sh.name = o.name || "CAN_MODULAR_BODY";
        sh.transform.anchorPoint.setValue([0, h * 0.5]); // Bottom-center pivot!
        var root = sh.property("ADBE Root Vectors Group");

        // Group A: Top Rim & Lid (`top`)
        var gTop = root.addProperty("ADBE Vector Group");
        gTop.name = "top";
        var tv = gTop.property("ADBE Vectors Group");
        var topEll = tv.addProperty("ADBE Vector Shape - Ellipse");
        S.safeSet(topEll, "ADBE Vector Ellipse Size", [w - bevel, 42], "topRimSz");
        S.safeSet(topEll, "ADBE Vector Ellipse Position", [0, -h * 0.5 + 14], "topRimPos");
        var topDoor = tv.addProperty("ADBE Vector Shape - Ellipse");
        S.safeSet(topDoor, "ADBE Vector Ellipse Size", [w * 0.28, 16], "topTabSz");
        S.safeSet(topDoor, "ADBE Vector Ellipse Position", [18, -h * 0.5 + 12], "topTabPos");
        var topSt = tv.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(topSt, "ADBE Vector Stroke Color", inkColor, "topInk");
        S.safeSet(topSt, "ADBE Vector Stroke Width", strokeW, "topStW");
        var topFl = tv.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(topFl, "ADBE Vector Fill Color", metalColor, "topMetal");

        // Group B: Rotating Dashed Seam Ring (`ring` — dashes 150 / gap 60 / round cap!)
        var gRing = root.addProperty("ADBE Vector Group");
        gRing.name = "ring";
        var rv = gRing.property("ADBE Vectors Group");
        var ringPath = rv.addProperty("ADBE Vector Shape - Group");
        ringPath.property("ADBE Vector Shape").setValue(
            S.Fake3DRig.createBezierShape([[-w * 0.48, -h * 0.5 + 52], [w * 0.48, -h * 0.5 + 52]], null, null, false)
        );
        var ringSt = rv.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(ringSt, "ADBE Vector Stroke Color", inkColor, "ringCol");
        S.safeSet(ringSt, "ADBE Vector Stroke Width", Math.max(2, strokeW * 0.55), "ringW");
        S.safeSet(ringSt, "ADBE Vector Stroke Line Cap", 2, "ringRoundCap");
        var dashes = ringSt.property("ADBE Vector Stroke Dashes");
        if (dashes) {
            var d1 = dashes.addProperty("ADBE Vector Stroke Dash 1");
            if (d1) d1.setValue(o.dashLen || 150);
            var g1 = dashes.addProperty("ADBE Vector Stroke Gap 1");
            if (g1) g1.setValue(o.gapLen || 60);
        }
        // Tapered stroke Wave (Units = Cycles, Cycles = 1, Amount = 40) per Amin Ameri ZHAE-sr_06A
        var taper = ringSt.property("ADBE Vector Stroke Taper");
        if (taper && o.enableWaveTaper !== false) {
            var wave = ringSt.property("ADBE Vector Stroke Wave");
            if (wave) {
                S.safeSet(wave, "ADBE Vector Taper Wave Units", 2, "cycles");
                S.safeSet(wave, "ADBE Vector Taper Wave Amount", 40, "waveAmt");
                S.safeSet(wave, "ADBE Vector Taper Wave Wavelength", 1, "waveCycles");
            }
        }

        // Group C: Bottom Rim (`bottom`)
        var gBot = root.addProperty("ADBE Vector Group");
        gBot.name = "bottom";
        var bv = gBot.property("ADBE Vectors Group");
        var botEll = bv.addProperty("ADBE Vector Shape - Ellipse");
        S.safeSet(botEll, "ADBE Vector Ellipse Size", [w - bevel, 38], "botSz");
        S.safeSet(botEll, "ADBE Vector Ellipse Position", [0, h * 0.5 - 12], "botPos");
        var botSt = bv.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(botSt, "ADBE Vector Stroke Color", inkColor, "botStCol");
        S.safeSet(botSt, "ADBE Vector Stroke Width", strokeW, "botStW");
        var botFl = bv.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(botFl, "ADBE Vector Fill Color", metalColor, "botFill");

        // Group D: Body silhouette + HL (25% white) + Shadow (30% dark) BETWEEN stroke and fill!
        var gBody = root.addProperty("ADBE Vector Group");
        gBody.name = "body";
        var cv = gBody.property("ADBE Vectors Group");
        var bodyPath = cv.addProperty("ADBE Vector Shape - Group");
        var hw = w * 0.5;
        var hh = h * 0.5;
        bodyPath.property("ADBE Vector Shape").setValue(
            S.Fake3DRig.createBezierShape(
                [[-hw + bevel * 0.5, -hh + 18], [hw - bevel * 0.5, -hh + 18], [hw, -hh + 58], [hw, hh - 42], [hw - bevel * 0.55, hh - 8], [-hw + bevel * 0.55, hh - 8], [-hw, hh - 42], [-hw, -hh + 58]],
                [[0, 0], [0, 0], [0, -14], [0, 14], [0, 0], [0, 0], [0, 14], [0, -14]],
                [[0, 0], [0, 0], [0, 14], [0, -14], [0, 0], [0, 0], [0, -14], [0, 14]],
                true
            )
        );
        // Boolean round join smoothing on corners
        S.Fake3DRig.addBooleanShapeOps(cv, { roundRadius: 10 });

        // Highlight strip (25% white)
        var gHL = root.addProperty("ADBE Vector Group");
        gHL.name = "HL";
        var hlv = gHL.property("ADBE Vectors Group");
        var hlRect = hlv.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(hlRect, "ADBE Vector Rect Size", [w * 0.14, h * 0.72], "hlSz");
        S.safeSet(hlRect, "ADBE Vector Rect Position", [-w * 0.28, 4], "hlPos");
        S.safeSet(hlRect, "ADBE Vector Rect Roundness", 12, "hlRnd");
        var hlFl = hlv.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(hlFl, "ADBE Vector Fill Color", S.safeColor("offWhite"), "hlCol");
        S.safeSet(hlFl, "ADBE Vector Fill Opacity", 25, "hlOp25");

        // Shadow strip (30% dark ink)
        var gSh = root.addProperty("ADBE Vector Group");
        gSh.name = "Shadow";
        var shv = gSh.property("ADBE Vectors Group");
        var shRect = shv.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(shRect, "ADBE Vector Rect Size", [w * 0.20, h * 0.78], "shSz");
        S.safeSet(shRect, "ADBE Vector Rect Position", [w * 0.36, 6], "shPos");
        S.safeSet(shRect, "ADBE Vector Rect Roundness", 12, "shRnd");
        var shFl = shv.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(shFl, "ADBE Vector Fill Color", inkColor, "shCol");
        S.safeSet(shFl, "ADBE Vector Fill Opacity", 30, "shOp30");

        // Body stroke & fill
        var bodySt = cv.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(bodySt, "ADBE Vector Stroke Color", inkColor, "bodyInk");
        S.safeSet(bodySt, "ADBE Vector Stroke Width", strokeW, "bodyStW");
        var bodyFl = cv.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(bodyFl, "ADBE Vector Fill Color", bodyColor, "bodyCol");

        S.log("[Dept80-Fake3D] Built Modular Cylinder Body (" + w + "x" + h + ") with HL 25%, Shadow 30%, Dashed Ring.");
        return sh;
    };

    // 4. Fake-3D 360° Spinning Object Rig (`ADBE Tile` wrap + ALPHA Track Matte + Null R/L Pivots + Master Slider)
    S.Fake3DRig.createFake3DSpinRig = function (comp, opts) {
        var o = opts || {};
        var labelComp = o.labelComp || null;
        var w = o.width || 290;
        var h = o.height || 450;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.68;
        var rigName = o.name || "FAKE3D_RIG";

        // Build clean wrap label precomp if caller didn't supply one
        if (!labelComp) {
            labelComp = app.project.items.addComp(rigName + "_LABEL_PRE", Math.round(w * 2), h, 1.0, comp.duration, comp.frameRate);
            var bgL = labelComp.layers.addSolid(S.safeColor(o.bodyColor || "crimson"), "LABEL_BASE", labelComp.width, h, 1.0, comp.duration);
            var stripe = labelComp.layers.addShape();
            stripe.name = "LABEL_GRAPHIC_STRIPE";
            var sv = stripe.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
            var sr = sv.addProperty("ADBE Vector Shape - Rect");
            S.safeSet(sr, "ADBE Vector Rect Size", [labelComp.width, 46], "stSz");
            S.safeSet(sr, "ADBE Vector Rect Position", [0, -h * 0.14], "stPos");
            S.safeSet(sv.addProperty("ADBE Vector Graphic - Fill"), "ADBE Vector Fill Color", S.safeColor(o.accentColor || "offWhite"), "stCol");
            stripe.transform.position.setValue([labelComp.width * 0.5, h * 0.5]);

            var txt = labelComp.layers.addText(S.sanitizeStudioText(o.labelText || "STUDIO"));
            var tp = txt.property("ADBE Text Properties").property("ADBE Text Document");
            var td = tp.value;
            td.font = S.tokens.typography.display.black;
            td.fontSize = o.labelFontSize || 88;
            td.fillColor = S.safeColor("offWhite");
            td.justification = ParagraphJustification.CENTER_JUSTIFY;
            tp.setValue(td);
            S.centerAnchorToRect(txt, 0.05);
            txt.transform.position.setValue([labelComp.width * 0.5, h * 0.54]);
            bgL.moveToEnd();
        }

        // Body silhouette base & matte copy
        var bodyLayer = S.Fake3DRig.buildModularCylinderBody(comp, {
            name: rigName + "_BODY",
            width: w,
            height: h,
            bodyColor: o.bodyColor,
            metalColor: o.metalColor,
            inkColor: o.inkColor,
            strokeWidth: o.strokeWidth
        });
        bodyLayer.transform.position.setValue([cx, cy]);

        var matteCopy = bodyLayer.duplicate();
        matteCopy.name = rigName + "_ALPHA_MATTE";
        matteCopy.moveBefore(bodyLayer);

        // Optional cylinder-edge depth softness on matte edge (Amin Ameri Fast Box Blur rad=15, iter=1)
        if (o.softCylinderEdge !== false) {
            var fbb = S.addEffect(matteCopy, "ADBE Box Blur2", "Cylinder_Wrap_SoftEdge");
            _setFx(fbb, "ADBE Box Blur2-0001", "Blur Radius", o.edgeBlurRadius || 15);
            _setFx(fbb, "ADBE Box Blur2-0002", "Iterations", 1);
        }

        // Wrapping label layer with ADBE Tile (Output Width 300% for seamless 360° wrap!)
        var logoLayer = comp.layers.add(labelComp);
        logoLayer.name = rigName + "_LOGO_WRAP";
        logoLayer.moveBefore(matteCopy);
        var tile = S.addEffect(logoLayer, "ADBE Tile", "Wrap_360_Tile");
        _setFx(tile, "ADBE Tile-0004", "Output Width", o.tileWidthPct || 300);
        _setFx(tile, "ADBE Tile-0005", "Output Height", o.tileHeightPct || 100);
        _setFx(tile, "ADBE Tile-0006", "Mirror Edges", 0);

        logoLayer.transform.position.setValue([cx, cy - h * 0.5]);
        _setTrackMatteAlpha(logoLayer, matteCopy, false);
        logoLayer.parent = bodyLayer;
        matteCopy.parent = bodyLayer;

        // Dual Corner Pivot Null Rig: Can -> Null R (bottom-right) -> Null L (bottom-left)
        var nullL = comp.layers.addNull(comp.duration);
        nullL.name = rigName + "_PIVOT_L";
        nullL.transform.position.setValue([cx - w * 0.5, cy]);

        var nullR = comp.layers.addNull(comp.duration);
        nullR.name = rigName + "_PIVOT_R";
        nullR.transform.position.setValue([cx + w * 0.5, cy]);
        nullR.parent = nullL;

        bodyLayer.parent = nullR;

        // Master Slider Control (`Spinning`) on Null L driving Logo X wrap!
        var slFx = S.addEffect(nullL, "ADBE Slider Control", "Spinning");
        var slProp = _fxProp(slFx, "ADBE Slider Control-0001", "Slider");
        if (slProp) slProp.setValue(0);

        // Separate X/Y on logo position so Dash Offset links cleanly to -logoX!
        var logoPos = logoLayer.transform.position;
        try {
            logoPos.dimensionsSeparated = true;
            var lx = logoLayer.transform.property("ADBE Position_0");
            if (lx) {
                var baseLX = lx.value;
                lx.expression = baseLX.toFixed(2) + " + thisComp.layer(\"" + nullL.name + "\").effect(\"Spinning\")(\"Slider\");";
            }
        } catch (eSep) {
            var curP = logoPos.value;
            logoPos.expression =
                "var sx = thisComp.layer(\"" + nullL.name + "\").effect(\"Spinning\")(\"Slider\");\r" +
                "[" + curP[0].toFixed(2) + " + sx, " + curP[1].toFixed(2) + "];";
        }

        // Sync dashed seam ring `Dash Offset` to `-logoX`
        try {
            var ringGrp = bodyLayer.property("ADBE Root Vectors Group").property("ring");
            if (ringGrp) {
                var rSt = ringGrp.property("ADBE Vectors Group").property("ADBE Vector Graphic - Stroke");
                var dOff = rSt.property("ADBE Vector Stroke Dashes").property("ADBE Vector Stroke Offset");
                if (dOff) {
                    dOff.expression = "-thisComp.layer(\"" + nullL.name + "\").effect(\"Spinning\")(\"Slider\");";
                }
            }
        } catch (eDash) {
            S.log("[Dept80-WARN] Dash Offset link skipped: " + eDash);
        }

        S.log("[Dept80-Fake3D] Created Fake-3D 360° Spin Rig ('" + rigName + "') with R/L pivots + Slider 'Spinning' + Dash sync.");
        return {
            nullL: nullL,
            nullR: nullR,
            bodyLayer: bodyLayer,
            matteLayer: matteCopy,
            logoLayer: logoLayer,
            labelComp: labelComp,
            spinSlider: slProp
        };
    };

    // 5. Dynamic Contact Shadow synced to fall/impact marker (`Blur 55->0`, `Scale 0->100`, `85/5` slow-to-fast)
    S.Fake3DRig.addDynamicContactShadow = function (comp, tContact, opts) {
        var o = opts || {};
        var lead = (o.leadSec !== undefined) ? o.leadSec : 0.45;
        var t0 = Math.max(0, tContact - lead);
        var sh = comp.layers.addShape();
        sh.name = o.name || "FAKE3D_CONTACT_SHADOW";
        sh.transform.position.setValue([o.x !== undefined ? o.x : comp.width * 0.5, o.y !== undefined ? o.y : comp.height * 0.70]);
        sh.transform.opacity.setValue(o.opacity || 42);

        var vecs = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        var ell = vecs.addProperty("ADBE Vector Shape - Ellipse");
        S.safeSet(ell, "ADBE Vector Ellipse Size", [o.width || 270, o.height || 36], "shEll");
        S.safeSet(vecs.addProperty("ADBE Vector Graphic - Fill"), "ADBE Vector Fill Color", S.safeColor("obsidianDeep"), "shCol");

        var sc = sh.transform.scale;
        sc.setValueAtTime(t0, [0, 0]);
        sc.setValueAtTime(tContact, [100, 100]);
        _applyKeyEase(sc, 1, 0, 5, 0, 85);
        _applyKeyEase(sc, 2, 0, 5, 0, 5);

        var bl = S.addEffect(sh, "ADBE Box Blur2", "Shadow_Dynamic_Blur");
        var rad = _fxProp(bl, "ADBE Box Blur2-0001", "Blur Radius");
        if (rad) {
            rad.setValueAtTime(t0, o.startBlur || 55);
            rad.setValueAtTime(tContact, o.endBlur || 3);
            _applyKeyEase(rad, 1, 0, 5, 0, 85);
            _applyKeyEase(rad, 2, 0, 5, 0, 5);
        }
        sh.moveToEnd();
        S.log("[Dept80-Fake3D] Added Dynamic Contact Shadow at t=" + tContact.toFixed(2) + "s (Blur 55->3, Scale 0->100).");
        return sh;
    };

    // 6. Landing Sway + CC Bend It (`Bend = 0.1` instead of `0` prevents AE clipping bug!)
    S.Fake3DRig.applyLandingSwayAndBendIt = function (canLayer, rNull, tContact, opts) {
        var o = opts || {};
        var fps = canLayer.containingComp.frameRate;
        var f = 1.0 / fps;

        var cRot = canLayer.transform.rotation;
        cRot.setValueAtTime(tContact, 0);
        cRot.setValueAtTime(tContact + 5 * f, o.tiltA || -8);
        cRot.setValueAtTime(tContact + 11 * f, o.tiltB || 22);
        cRot.setValueAtTime(tContact + 19 * f, 0);
        for (var k = 1; k <= cRot.numKeys; k++) {
            _applyKeyEase(cRot, k, 0, (k === 1 ? 5 : 85), 0, (k === cRot.numKeys ? 5 : 85));
        }

        if (rNull) {
            var rRot = rNull.transform.rotation;
            rRot.setValueAtTime(tContact, 0);
            rRot.setValueAtTime(tContact + 7 * f, o.pivotTilt || 6);
            rRot.setValueAtTime(tContact + 16 * f, 0);
            for (var rk = 1; rk <= rRot.numKeys; rk++) {
                _applyKeyEase(rRot, rk, 0, 85, 0, 85);
            }
        }

        var rect = S.measureLayerRect(canLayer, tContact);
        var bend = S.addEffect(canLayer, "CC Bend It", "Fake3D_Secondary_Bend");
        _setFx(bend, "CC Bend It-0002", "Start", [rect.centerX, rect.top + rect.height]);
        _setFx(bend, "CC Bend It-0003", "End", [rect.centerX, rect.top]);
        _setFx(bend, "CC Bend It-0004", "Render Prestart", 2); // Extended / Static safe!

        var bProp = _fxProp(bend, "CC Bend It-0001", "Bend");
        if (bProp) {
            // Amin Ameri fix: use 0.1 instead of 0 to avoid CC Bend It flat disappear bug!
            bProp.setValueAtTime(tContact, 0.1);
            bProp.setValueAtTime(tContact + 6 * f, o.bendPeak || -9.0);
            bProp.setValueAtTime(tContact + 13 * f, o.bendCounter || 5.0);
            bProp.setValueAtTime(tContact + 20 * f, 0.1);
            S.applyStudioEase(bProp, "studio");
        }
        S.log("[Dept80-Fake3D] Applied Landing Sway (-8/+22/0) + CC Bend It (0.1 rest anti-bug).");
        return bend;
    };

    // 7. Value-Graph Time-Remap Slow-Mo Settle (keeps outer slopes clean!)
    S.Fake3DRig.applyValueGraphSlowMo = function (layer, slowStart, slowEnd, slowFactor) {
        if (!layer.canSetTimeRemapEnabled) {
            S.log("[Dept80-WARN] Layer '" + layer.name + "' does not support Time Remapping.");
            return null;
        }
        layer.timeRemapEnabled = true;
        var tr = layer.timeRemap;
        var factor = (slowFactor !== undefined) ? slowFactor : 0.35;
        var dur = slowEnd - slowStart;
        var midOut = slowStart + dur * factor;

        tr.setValueAtTime(slowStart, slowStart);
        tr.setValueAtTime(slowEnd, midOut);
        var kStart = tr.nearestKeyIndex(slowStart);
        var kEnd = tr.nearestKeyIndex(slowEnd);
        _applyKeyEase(tr, kStart, 1.0, 33, factor, 55);
        _applyKeyEase(tr, kEnd, factor, 55, 1.0, 33);

        S.log("[Dept80-Fake3D] Applied Value-Graph Slow-Mo on '" + layer.name + "' (" + slowStart.toFixed(2) + "s -> " + slowEnd.toFixed(2) + "s, factor=" + factor + ").");
        return tr;
    };


    // Spin the existing matte/controller rig; travel is measured in wrap-layer pixels,
    // not degrees. No automatic seamless claim: use a periodic label and measure its repeat.
    S.Fake3DRig.bakeControlledSpin = function (rig, start, end, travelPx) {
        var p = rig && rig.spinSlider;
        function number(n) { return typeof n === "number" && isFinite(n); }
        if (!p || !rig.logoLayer || !rig.matteLayer || !rig.nullL || !number(start) || !number(end) ||
                !number(travelPx) || !travelPx || !number(p.value) || p.numKeys || p.expression ||
                start < rig.logoLayer.inPoint || end > rig.logoLayer.outPoint || end <= start ||
                !rig.logoLayer.hasTrackMatte || rig.logoLayer.trackMatteLayer !== rig.matteLayer) {
            throw new Error("[Dept80] Supply an unkeyed, matted spin rig, in-range times and a measured nonzero wrap travel.");
        }
        var base = p.value;
        try {
            p.setValueAtTime(start, base);
            p.setValueAtTime(end, base + travelPx);
            p.setInterpolationTypeAtKey(1, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            p.setInterpolationTypeAtKey(2, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
        } catch (err) {
            try { while (p.numKeys > 0) p.removeKey(p.numKeys); p.setValue(base); } catch (ignored) {}
            throw err;
        }
        return p;
    };

    // Already-cut subject can extend past a photo frame without leaking the underlying plate.
    // Install an explicit nonadjacent matte in AE 2026; do not rearrange existing siblings.
    S.Fake3DRig.bakeAlphaPhotoPopout = function (photo, matte, cutout, opts) {
        var o = opts || {};
        var comp = photo && photo.containingComp;
        var start = o.start, end = o.end;
        var offset = o.offsetPx === undefined ? [0, -40] : o.offsetPx;
        var scalePct = o.scalePct === undefined ? 108 : o.scalePct;
        function number(n) { return typeof n === "number" && isFinite(n); }
        function clean(l) {
            return l && l.containingComp === comp && !l.locked && !l.nullLayer && !l.adjustmentLayer &&
                !l.threeDLayer && !l.parent && l.enabled && l.inPoint <= start && l.outPoint >= end;
        }
        function plain(p) {
            return p && !p.numKeys && !p.expression && !p.dimensionsSeparated && p.value && p.value.length === 2 &&
                number(p.value[0]) && number(p.value[1]);
        }
        if (!comp || !number(start) || !number(end) || start < 0 || end > comp.duration ||
                end - start < comp.frameDuration - 0.000001 ||
                !clean(photo) || !clean(cutout) || !clean(matte) || photo === matte || cutout === matte ||
                photo === cutout || photo.hasTrackMatte || cutout.hasTrackMatte || matte.hasTrackMatte || matte.isTrackMatte ||
                cutout.index >= photo.index || typeof photo.setTrackMatte !== "function" || typeof photo.removeTrackMatte !== "function" ||
                !offset || offset.length !== 2 || !number(offset[0]) || !number(offset[1]) ||
                Math.abs(offset[0]) > comp.width || Math.abs(offset[1]) > comp.height ||
                !number(scalePct) || scalePct < 80 || scalePct > 160 ||
                !cutout.transform || !plain(cutout.transform.position) || !plain(cutout.transform.scale)) {
            throw new Error("[Dept80] Supply a flat photo, a dedicated alpha matte and a clean cutout above the photo.");
        }
        var p = cutout.transform.position, s = cutout.transform.scale;
        var p0 = p.value, s0 = s.value;
        var oldMatteEnabled = matte.enabled;
        try {
            photo.setTrackMatte(matte, TrackMatteType.ALPHA);
            if (!photo.hasTrackMatte || photo.trackMatteLayer !== matte) throw new Error("[Dept80] The host did not install the intended Alpha Matte.");
            matte.enabled = false;
            p.setValueAtTime(start, p0);
            s.setValueAtTime(start, s0);
            p.setValueAtTime(end, [p0[0] + offset[0], p0[1] + offset[1]]);
            s.setValueAtTime(end, [s0[0] * scalePct / 100, s0[1] * scalePct / 100]);
            p.setInterpolationTypeAtKey(1, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
            p.setInterpolationTypeAtKey(2, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
            s.setInterpolationTypeAtKey(1, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
            s.setInterpolationTypeAtKey(2, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
            var e = new KeyframeEase(0, 42), posEase = [e], scaleEase = [e, e];
            p.setTemporalEaseAtKey(1, posEase, posEase);
            p.setTemporalEaseAtKey(2, posEase, posEase);
            s.setTemporalEaseAtKey(1, scaleEase, scaleEase);
            s.setTemporalEaseAtKey(2, scaleEase, scaleEase);
        } catch (err) {
            try { photo.removeTrackMatte(); matte.enabled = oldMatteEnabled; } catch (ignoredMatte) {}
            try { while (p.numKeys > 0) p.removeKey(p.numKeys); p.setValue(p0); } catch (ignoredPos) {}
            try { while (s.numKeys > 0) s.removeKey(s.numKeys); s.setValue(s0); } catch (ignoredScale) {}
            throw err;
        }
        return { photo: photo, matte: matte, cutout: cutout };
    };

})(AEStudio);
