// ============================================================================
// AE_STUDIO_85DEPT — Department 81: No-Plugin Halftone & Cross-Hatching Shaders
// DNA: Amin Ameri (`5YteODxPhL4` — 48K views, `XPN86u2uoN8` — 21K views)
//
// 100% No-Plugin Pure ES3 ExtendScript | 30 fps Safe | ZERO ADBE Fractal Noise
// Provides:
//   - separateTextFaceAndSide(comp, textLayer, opts) — Chroma Side Color Key + Stencil Luma
//   - applyHalftoneShaderStack(comp, targetLayer, opts) — ±45° CC Ball Action + Threshold + 4K scaler
//   - applyCrossHatchingShaderStack(comp, targetLayer, opts) — ±45° ADBE Grid + Color Burn 25%
//   - buildStylizedHalftone3DLoop(comp, textStr, opts) — Non-destructive comic 3D halftone lockup
// ============================================================================

(function (S) {
    S.HalftoneShader = {};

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
            try { p.setValue(val); } catch (e) { S.log("[Dept81-WARN] setValue failed on " + (fallbackName || matchName) + ": " + e); }
        } else {
            S.log("[Dept81-WARN] Missing prop " + matchName + " / " + (fallbackName || ""));
        }
        return p;
    }

    function _addEffectSafe(layer, candidates, customName) {
        for (var i = 0; i < candidates.length; i++) {
            try {
                return S.addEffect(layer, candidates[i], customName);
            } catch (e) {}
        }
        S.log("[Dept81-WARN] None of effect candidates available: " + candidates.join(", "));
        return null;
    }

    // 1. Face vs Side Separation (Color Key removes chroma side so front Layer Styles stay clean!)
    S.HalftoneShader.separateTextFaceAndSide = function (comp, textLayer, opts) {
        var o = opts || {};
        var chromaSide = [1.0, 0.0, 0.0]; // Intentional isolated key signal inside precomp, never rendered!
        var sideColor = S.safeColor(o.sideColor || "amber");

        // Configure 3D text side color & turn off lighting jitter on the key pass
        var tProps = textLayer.property("ADBE Text Properties");
        var anims = tProps.property("ADBE Text Animators");
        var animSide = anims.addProperty("ADBE Text Animator");
        animSide.name = "Halftone_SideKeySignal";
        animSide.property("ADBE Text Animator Properties").addProperty("ADBE Text Side Fill Color").setValue(chromaSide);

        try {
            var mat = textLayer.property("ADBE Material Options Group");
            if (mat) {
                S.safeSet(mat, "ADBE Accepts Lights", 0, "acceptsLightsOff");
            }
        } catch (eMat) {}

        // Front face isolated duplicate (Color Key deletes chroma red side!)
        var faceLayer = textLayer.duplicate();
        faceLayer.name = textLayer.name + "_FACE_ONLY";
        faceLayer.moveBefore(textLayer);
        var ck = _addEffectSafe(faceLayer, ["ADBE Color Key"], "KeyOut_ChromaSide");
        if (ck) {
            _setFx(ck, "ADBE Color Key-0001", "Key Color", [1.0, 0.0, 0.0, 1.0]);
            _setFx(ck, "ADBE Color Key-0002", "Color Tolerance", o.keyTolerance || 85);
            _setFx(ck, "ADBE Color Key-0003", "Edge Thin", o.edgeThin || 1.0);
            _setFx(ck, "ADBE Color Key-0004", "Edge Feather", o.edgeFeather || 0.5);
        }

        // Side pass fills solid side color (uses Stencil Luma when shaded!)
        var sideFill = _addEffectSafe(textLayer, ["ADBE Fill"], "Side_BaseColor");
        if (sideFill) {
            _setFx(sideFill, "ADBE Fill-0002", "Color", [sideColor[0], sideColor[1], sideColor[2], 1.0]);
        }

        S.log("[Dept81-Halftone] Separated front face ('" + faceLayer.name + "') from extruded side ('" + textLayer.name + "').");
        return { faceLayer: faceLayer, sideLayer: textLayer };
    };

    // 2. 100% No-Plugin 45° Halftone Shader Stack (Amin Ameri `5YteODxPhL4` + 4K scaler!)
    S.HalftoneShader.applyHalftoneShaderStack = function (comp, targetLayer, opts) {
        var o = opts || {};
        var is4K = (o.scaleMultiplier && o.scaleMultiplier > 1) ? o.scaleMultiplier : (comp.width >= 3000 ? 2 : 1);
        var gridSpacing = (o.gridSpacing !== undefined ? o.gridSpacing : 5) * is4K;
        if (is4K >= 2 && o.gridSpacing === undefined) gridSpacing = 9; // Amin Ameri 4K tip
        var ballSize = (o.ballSize !== undefined ? o.ballSize : 32) * (is4K >= 2 ? 1.7 : 1.0);
        var blurPre = (o.preBlur !== undefined ? o.preBlur : 6) * is4K;
        var blurPost = (o.postBlur !== undefined ? o.postBlur : 5) * (is4K >= 2 ? 3.0 : 1.0);
        var inkColor = S.safeColorRGBA(o.inkColor || "obsidianDeep");
        var paperColor = S.safeColorRGBA(o.paperColor || "offWhite");

        var adj = comp.layers.addSolid(S.safeColor("offWhite"), o.name || "SHADER_HALFTONE_45DEG", comp.width, comp.height, 1.0, comp.duration);
        adj.adjustmentLayer = true;
        if (targetLayer) {
            adj.inPoint = targetLayer.inPoint;
            adj.outPoint = targetLayer.outPoint;
            adj.moveBefore(targetLayer);
        }

        // 1) Pre-rotate +45°
        var t1 = _addEffectSafe(adj, ["ADBE Geometry2"], "Halftone_RotPlus45");
        if (t1) _setFx(t1, "ADBE Geometry2-0007", "Rotation", o.angleDeg !== undefined ? o.angleDeg : 45);

        // 2) CC Ball Action dot raster
        var ba = _addEffectSafe(adj, ["CC Ball Action"], "Halftone_CCBall");
        if (ba) {
            _setFx(ba, "CC Ball Action-0008", "Grid Spacing", gridSpacing);
            _setFx(ba, "CC Ball Action-0009", "Ball Size", ballSize);
            _setFx(ba, "CC Ball Action-0010", "Instability", 0);
        }

        // 3) Counter-rotate -45°
        var t2 = _addEffectSafe(adj, ["ADBE Geometry2"], "Halftone_RotMinus45");
        if (t2) _setFx(t2, "ADBE Geometry2-0007", "Rotation", -(o.angleDeg !== undefined ? o.angleDeg : 45));

        // 4) Dot ink Fill + white Solid Composite backing
        var fl = _addEffectSafe(adj, ["ADBE Fill"], "Halftone_InkFill");
        if (fl) _setFx(fl, "ADBE Fill-0002", "Color", inkColor);

        var sc = _addEffectSafe(adj, ["ADBE Solid Composite"], "Halftone_WhiteBack");
        if (sc) {
            _setFx(sc, "ADBE Solid Composite-0001", "Source Opacity", 100);
            _setFx(sc, "ADBE Solid Composite-0002", "Color", [1.0, 1.0, 1.0, 1.0]);
            _setFx(sc, "ADBE Solid Composite-0003", "Opacity", 100);
        }

        // 5) Soft tone gradient ramp -> CC Composite Hard Mix against original shaded art
        var gb1 = _addEffectSafe(adj, ["ADBE Gaussian Blur 2"], "Halftone_SoftDotRamp");
        if (gb1) _setFx(gb1, "ADBE Gaussian Blur 2-0001", blurPre);

        var compFx = _addEffectSafe(adj, ["CC Composite"], "Halftone_HardMixOriginal");
        if (compFx) {
            _setFx(compFx, "CC Composite-0001", "Opacity", 100);
            _setFx(compFx, "CC Composite-0002", "Composite Original", 22); // Hard Mix / fallback safe!
            _setFx(compFx, "CC Composite-0003", "RGB Only", 0);
        }

        // 6) Threshold crisp dot cutoff + smoothing + Legacy high-contrast punch
        var thr = _addEffectSafe(adj, ["ADBE Threshold2", "ADBE Threshold"], "Halftone_Threshold");
        if (thr) _setFx(thr, "ADBE Threshold2-0001", "Level", o.thresholdLevel || 128);

        var gb2 = _addEffectSafe(adj, ["ADBE Gaussian Blur 2"], "Halftone_AntiAliasBlur");
        if (gb2) _setFx(gb2, "ADBE Gaussian Blur 2-0001", blurPost);

        var bc = _addEffectSafe(adj, ["ADBE Brightness & Contrast 2"], "Halftone_LegacyPunch");
        if (bc) {
            _setFx(bc, "ADBE Brightness & Contrast 2-0001", "Brightness", o.brightness || 0);
            _setFx(bc, "ADBE Brightness & Contrast 2-0002", "Contrast", o.contrast || 92);
            _setFx(bc, "ADBE Brightness & Contrast 2-0003", "Use Legacy", 1);
        }

        // 7) Optional 2-color Pop-Art Tint mapping
        if (o.twoColorTint) {
            var tint = _addEffectSafe(adj, ["ADBE Tint"], "Halftone_TwoColorTint");
            if (tint) {
                _setFx(tint, "ADBE Tint-0001", "Map Black To", inkColor);
                _setFx(tint, "ADBE Tint-0002", "Map White To", paperColor);
            }
        }

        adj.transform.opacity.setValue(o.opacity !== undefined ? o.opacity : 30);
        adj.blendingMode = o.blendingMode || BlendingMode.MULTIPLY;

        S.log("[Dept81-Halftone] Applied ±45° No-Plugin Halftone Stack (grid=" + gridSpacing + ", ball=" + ballSize + ", 4KMult=" + is4K + ").");
        return adj;
    };

    // 3. 100% No-Plugin 45° Cross-Hatching Shader Stack (`ADBE Grid` + `Color Burn @ 25%`)
    S.HalftoneShader.applyCrossHatchingShaderStack = function (comp, targetLayer, opts) {
        var o = opts || {};
        var is4K = (o.scaleMultiplier && o.scaleMultiplier > 1) ? o.scaleMultiplier : (comp.width >= 3000 ? 2 : 1);
        var angle = (o.angleDeg !== undefined) ? o.angleDeg : 45;

        var adj = comp.layers.addSolid(S.safeColor("offWhite"), o.name || "SHADER_CROSSHATCH_45DEG", comp.width, comp.height, 1.0, comp.duration);
        adj.adjustmentLayer = true;
        if (targetLayer) {
            adj.inPoint = targetLayer.inPoint;
            adj.outPoint = targetLayer.outPoint;
            adj.moveBefore(targetLayer);
        }

        var t1 = _addEffectSafe(adj, ["ADBE Geometry2"], "Hatch_RotPlus45");
        if (t1) _setFx(t1, "ADBE Geometry2-0007", "Rotation", angle);

        var gr = _addEffectSafe(adj, ["ADBE Grid"], "Hatch_LineGrid");
        if (gr) {
            _setFx(gr, "ADBE Grid-0002", "Size From", 2); // Width Slider
            _setFx(gr, "ADBE Grid-0004", "Width", (o.lineWidth || 17) * is4K);
            _setFx(gr, "ADBE Grid-0006", "Border", (o.border || 15) * is4K);
            _setFx(gr, "ADBE Grid-0007", "Feather", (o.feather || 45) * is4K);
            _setFx(gr, "ADBE Grid-0012", "Color", S.safeColorRGBA(o.inkColor || "obsidianDeep"));
        }

        var t2 = _addEffectSafe(adj, ["ADBE Geometry2"], "Hatch_RotMinus45");
        if (t2) _setFx(t2, "ADBE Geometry2-0007", "Rotation", -angle);

        if (o.organicTwist !== false) {
            var td = _addEffectSafe(adj, ["ADBE Turbulent Displace"], "Hatch_OrganicTwist");
            if (td) {
                _setFx(td, "ADBE Turbulent Displace-0001", "Displacement", 3); // Twist
                _setFx(td, "ADBE Turbulent Displace-0002", "Amount", o.twistAmount || 18);
                _setFx(td, "ADBE Turbulent Displace-0003", "Size", (o.twistSize || 240) * is4K);
            }
        }

        var thr = _addEffectSafe(adj, ["ADBE Threshold2", "ADBE Threshold"], "Hatch_Threshold");
        if (thr) _setFx(thr, "ADBE Threshold2-0001", "Level", o.thresholdLevel || 132);

        var bc = _addEffectSafe(adj, ["ADBE Brightness & Contrast 2"], "Hatch_Contrast");
        if (bc) {
            _setFx(bc, "ADBE Brightness & Contrast 2-0002", "Contrast", 85);
            _setFx(bc, "ADBE Brightness & Contrast 2-0003", "Use Legacy", 1);
        }

        adj.blendingMode = o.blendingMode || BlendingMode.COLOR_BURN;
        adj.transform.opacity.setValue(o.opacity !== undefined ? o.opacity : 25);

        S.log("[Dept81-Halftone] Applied ±45° Cross-Hatching Stack (Color Burn @" + (o.opacity || 25) + "%).");
        return adj;
    };

    // 4. Complete Stylized Non-Destructive Halftone 3D Text Precomp (Amin Ameri `XPN86u2uoN8` style)
    S.HalftoneShader.buildStylizedHalftone3DLoop = function (comp, textStr, opts) {
        var o = opts || {};
        var clean = S.sanitizeStudioText(textStr || "GOOOD");
        var pre = app.project.items.addComp(o.name || "PRE_HALFTONE_3D_STYLE", comp.width, comp.height, 1.0, comp.duration, comp.frameRate);
        pre.bgColor = S.safeColor(o.bgColor || "offWhite");

        try {
            pre.renderer = "ADBE Advanced 3d";
        } catch (eR) {}

        var txt = pre.layers.addText(clean);
        txt.name = "HT_3D_TEXT";
        txt.threeDLayer = true;
        var tp = txt.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tp.value;
        td.font = o.font || S.tokens.typography.display.black;
        td.fontSize = o.fontSize || 230;
        td.fillColor = S.safeColor(o.faceColor || "iceCyan");
        td.tracking = (o.tracking !== undefined) ? o.tracking : -35;
        td.justification = ParagraphJustification.CENTER_JUSTIFY;
        tp.setValue(td);
        S.centerAnchorToRect(txt, 0.05);
        txt.transform.position.setValue([pre.width * 0.5, pre.height * 0.52, 0]);
        txt.transform.yRotation.expression = "Math.sin(time * 2.2) * 18;";

        var geo = txt.property("ADBE Extrsn Options Group");
        if (geo) {
            S.safeSet(geo, "ADBE Extrsn Depth", o.extrusion || 68, "htExtrude");
            S.safeSet(geo, "ADBE Bevel Style", 2, "htBevelAngular");
            S.safeSet(geo, "ADBE Bevel Depth", 3, "htBevelDepth");
        }

        // Apply halftone & optional cross-hatching inside the isolated precomp
        var htAdj = S.HalftoneShader.applyHalftoneShaderStack(pre, txt, {
            gridSpacing: o.gridSpacing || 5,
            ballSize: o.ballSize || 34,
            opacity: o.halftoneOpacity || 35,
            twoColorTint: !!o.twoColorTint,
            inkColor: o.inkColor || "obsidianDeep",
            paperColor: o.faceColor || "iceCyan"
        });

        var masterLyr = comp.layers.add(pre);
        masterLyr.name = (o.name || "HALFTONE_3D_TEXT") + "_OUT";
        masterLyr.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
        masterLyr.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        // Crisp double comic outline via Stroke Drop Shadow fallback (zero plugin!)
        var outline = _addEffectSafe(masterLyr, ["ADBE Drop Shadow"], "Comic_HardShadow");
        if (outline) {
            _setFx(outline, "ADBE Drop Shadow-0001", "Shadow Color", S.safeColorRGBA("obsidianDeep"));
            _setFx(outline, "ADBE Drop Shadow-0002", "Opacity", 255);
            _setFx(outline, "ADBE Drop Shadow-0003", "Direction", 135);
            _setFx(outline, "ADBE Drop Shadow-0004", "Distance", 12);
            _setFx(outline, "ADBE Drop Shadow-0005", "Softness", 0);
        }

        S.log("[Dept81-Halftone] Built Stylized Halftone 3D Text Loop ('" + clean + "').");
        return { precomp: pre, layer: masterLyr, halftoneAdj: htAdj, textLayer: txt };
    };

})(AEStudio);
