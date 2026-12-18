// ============================================================================
// AE_STUDIO_10DEPT — 06 Data, Charts & Infographics (data_charts_infographics.jsx)
// DNA: Bricks (XJIr419bY9E, hr5DR3LClrM) | SonduckFilm (qe8_xGizSF0, Br_BS5I4E9Y) |
//      Bart_VFX (PbBBClzQDUE)
// - Animated Counters (Slider Control + High-Capacity Angle Control > 1M!)
// - Glowing Trim-Paths Line Charts + Comparison Bars + Blueprint Repeater Grid
// - Documentary Evidence Typewriter Card + Dual-Polarity Iman Gadzhi Metric Pair
// ============================================================================

(function (S) {
    S.DataViz = {};

    // 1. Animated Number Counter (ADBE Slider Control + auto thousands separator; motionBlur OFF!)
    S.DataViz.createAnimatedCounter = function (comp, opts) {
        var o = opts || {};
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var countStart = (o.countStart !== undefined) ? o.countStart : tIn;
        var countEnd = (o.countEnd !== undefined) ? o.countEnd : (countStart + 1.45);
        var fromVal = (o.fromValue !== undefined) ? o.fromValue : 0;
        var toVal = (o.toValue !== undefined) ? o.toValue : 148200;
        var decimals = (o.decimals !== undefined) ? o.decimals : 0;
        var prefix = S.sanitizeStudioText(o.prefix || "");
        var suffix = S.sanitizeStudioText(o.suffix || "");

        var seedStr = prefix + String(toVal) + suffix;
        var layer = comp.layers.addText(seedStr);
        layer.name = o.name || "DATA_COUNTER";
        layer.inPoint = tIn; layer.outPoint = tOut;
        layer.threeDLayer = (o.is3D !== undefined) ? !!o.is3D : true;
        layer.motionBlur = false; // Zero smear on ticking digits!

        var textProp = layer.property("ADBE Text Properties").property("ADBE Text Document");
        var td = textProp.value;
        td.resetCharStyle();
        td.font = o.font || S.tokens.typography.display.bold;
        td.fontSize = o.fontSize || S.tokens.typography.scalePx.metricNumber;
        td.fillColor = S.safeColor(o.color || "offWhite");
        td.applyFill = true; td.applyStroke = false;
        td.tracking = (o.tracking !== undefined) ? o.tracking : -24;
        td.justification = (o.justification !== undefined) ? o.justification : ParagraphJustification.LEFT_JUSTIFY;
        textProp.setValue(td);

        var sl = S.addEffect(layer, "ADBE Slider Control", "CounterValue");
        var sProp = sl.property("ADBE Slider Control-0001");
        sProp.setValueAtTime(countStart, fromVal);
        sProp.setValueAtTime(countEnd, toVal);
        S.applyStudioEase(sProp, o.ease || "fastOut");

        var escPrefix = prefix.replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
        var escSuffix = suffix.replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
        textProp.expression =
            "var raw = effect(\"CounterValue\")(\"Slider\");\r" +
            "var dec = " + decimals + ";\r" +
            "var neg = raw < 0 ? \"-\" : \"\";\r" +
            "var fixed = Math.abs(raw).toFixed(dec);\r" +
            "var parts = fixed.split(\".\");\r" +
            "var intStr = parts[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, \",\");\r" +
            "var out = dec > 0 ? (intStr + \".\" + parts[1]) : intStr;\r" +
            "\"" + escPrefix + "\" + neg + out + \"" + escSuffix + "\";";

        var rect = S.measureLayerRect(layer, countEnd);
        if (o.justification === ParagraphJustification.CENTER_JUSTIFY) {
            layer.transform.anchorPoint.setValue(layer.threeDLayer ? [rect.centerX, rect.centerY, 0] : [rect.centerX, rect.centerY]);
        } else {
            layer.transform.anchorPoint.setValue(layer.threeDLayer ? [rect.left, rect.centerY, 0] : [rect.left, rect.centerY]);
        }
        var x = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var y = (o.y !== undefined) ? o.y : comp.height * 0.5;
        layer.transform.position.setValue(layer.threeDLayer ? [x, y, o.z || 0] : [x, y]);

        var op = layer.transform.opacity;
        op.setValueAtTime(tIn, 0);
        op.setValueAtTime(tIn + 0.24, 100);
        S.applyStudioEase(op, "studio");
        if (o.parent) layer.parent = o.parent;
        return { layer: layer, slider: sProp, rect: rect };
    };

    // 2. Bricks (XJIr419bY9E @ 26:52): High-Capacity Angle Control Counter (bypasses Slider's 1,000,000 UI clamp!)
    S.DataViz.createAngleControlCounter = function (comp, opts) {
        var o = opts || {};
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var fromVal = (o.fromValue !== undefined) ? o.fromValue : 0;
        var toVal = (o.toValue !== undefined) ? o.toValue : 5460000;
        var prefix = S.sanitizeStudioText(o.prefix || "");
        var suffix = S.sanitizeStudioText(o.suffix || "");

        var layer = comp.layers.addText(prefix + String(toVal) + suffix);
        layer.name = o.name || "DATA_ANGLE_COUNTER";
        layer.inPoint = tIn; layer.outPoint = tOut;
        layer.threeDLayer = (o.is3D !== undefined) ? !!o.is3D : true;
        layer.motionBlur = false;

        var textProp = layer.property("ADBE Text Properties").property("ADBE Text Document");
        var td = textProp.value;
        td.resetCharStyle();
        td.font = o.font || S.tokens.typography.display.bold;
        td.fontSize = o.fontSize || S.tokens.typography.scalePx.metricNumber;
        td.fillColor = S.safeColor(o.color || "offWhite");
        td.tracking = (o.tracking !== undefined) ? o.tracking : -24;
        td.justification = (o.justification !== undefined) ? o.justification : ParagraphJustification.CENTER_JUSTIFY;
        textProp.setValue(td);

        var ang = S.addEffect(layer, "ADBE Angle Control", "AngleCounter");
        var aProp = ang.property("ADBE Angle Control-0001");
        aProp.setValueAtTime(o.countStart !== undefined ? o.countStart : tIn, fromVal);
        aProp.setValueAtTime(o.countEnd !== undefined ? o.countEnd : (tIn + 1.65), toVal);
        S.applyStudioEase(aProp, o.ease || "fastOut");

        var escP = prefix.replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
        var escS = suffix.replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
        textProp.expression =
            "var n = Math.round(effect(\"AngleCounter\")(\"Angle\"));\r" +
            "\"" + escP + "\" + n.toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, \",\") + \"" + escS + "\";";

        var rect = S.centerAnchorToRect(layer, o.countEnd || (tIn + 1.65));
        layer.transform.position.setValue(layer.threeDLayer ? [o.x !== undefined ? o.x : comp.width * 0.5, o.y !== undefined ? o.y : comp.height * 0.5, o.z || 0] : [o.x !== undefined ? o.x : comp.width * 0.5, o.y !== undefined ? o.y : comp.height * 0.5]);
        S.log("[Dept06] Created Bricks High-Capacity Angle Counter '" + layer.name + "' (-> " + toVal + ").");
        return { layer: layer, angleProp: aProp, rect: rect };
    };

    // 3. Glowing Vector Line Chart animated via Trim Paths + Baseline Grid + End Node Dot
    S.DataViz.createGlowingLineChart = function (comp, opts) {
        var o = opts || {};
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var drawStart = (o.drawStart !== undefined) ? o.drawStart : tIn;
        var drawDur = (o.drawSec !== undefined) ? o.drawSec : 1.15;
        var w = o.width || 560, h = o.height || 130;
        var values = o.values || [0.18, 0.28, 0.24, 0.48, 0.44, 0.72, 0.68, 0.94];
        var accentName = o.accentColor || S.tokens.palette.defaultSceneAccent;
        var is3D = (o.is3D !== undefined) ? !!o.is3D : true;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.60;

        var pts = [], inT = [], outT = [];
        var n = values.length, dx = w / Math.max(1, n - 1);
        for (var i = 0; i < n; i++) {
            pts.push([-w / 2.0 + i * dx, h / 2.0 - values[i] * h]);
            inT.push([-dx * 0.34, 0]); outT.push([dx * 0.34, 0]);
        }
        var curveShape = new Shape();
        curveShape.vertices = pts; curveShape.inTangents = inT; curveShape.outTangents = outT; curveShape.closed = false;

        var sh = comp.layers.addShape();
        sh.name = o.name || "DATA_GLOW_LINE_CHART";
        sh.inPoint = tIn; sh.outPoint = tOut; sh.threeDLayer = is3D; sh.motionBlur = true;
        sh.transform.position.setValue(is3D ? [cx, cy, o.z || 0] : [cx, cy]);
        var rootVec = sh.property("ADBE Root Vectors Group");

        // Top-to-Bottom AE Shape order: 1) PeakNodeDot -> 2) CurveCore -> 3) CurveGlow -> 4) ChartGuides
        var lastPt = pts[pts.length - 1];
        var dotGrp = rootVec.addProperty("ADBE Vector Group"); dotGrp.name = "PeakNodeDot";
        var dCont = dotGrp.property("ADBE Vectors Group");
        var dEll = dCont.addProperty("ADBE Vector Shape - Ellipse");
        dEll.property("ADBE Vector Ellipse Size").setValue([14, 14]);
        dEll.property("ADBE Vector Ellipse Position").setValue(lastPt);
        dCont.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(S.safeColor("offWhite"));
        var dRing = dCont.addProperty("ADBE Vector Graphic - Stroke");
        dRing.property("ADBE Vector Stroke Color").setValue(S.safeColor(accentName));
        dRing.property("ADBE Vector Stroke Width").setValue(4.0);
        var dotOp = dotGrp.property("ADBE Vector Transform Group").property("ADBE Vector Group Opacity");
        dotOp.setValueAtTime(drawStart + drawDur * 0.78, 0);
        dotOp.setValueAtTime(drawStart + drawDur, 100);
        S.applyStudioEase(dotOp, "studio");

        var coreGrp = rootVec.addProperty("ADBE Vector Group"); coreGrp.name = "CurveCore";
        var crCont = coreGrp.property("ADBE Vectors Group");
        crCont.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(curveShape);
        var crStr = crCont.addProperty("ADBE Vector Graphic - Stroke");
        crStr.property("ADBE Vector Stroke Color").setValue(S.safeColor(accentName));
        crStr.property("ADBE Vector Stroke Width").setValue(3.8);
        crStr.property("ADBE Vector Stroke Line Cap").setValue(2);
        var crEnd = crCont.addProperty("ADBE Vector Filter - Trim").property("ADBE Vector Trim End");
        crEnd.setValueAtTime(drawStart, 0); crEnd.setValueAtTime(drawStart + drawDur, 100);
        S.applyStudioEase(crEnd, "studio");

        var glowGrp = rootVec.addProperty("ADBE Vector Group"); glowGrp.name = "CurveGlow";
        var glCont = glowGrp.property("ADBE Vectors Group");
        glCont.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(curveShape);
        var glStr = glCont.addProperty("ADBE Vector Graphic - Stroke");
        glStr.property("ADBE Vector Stroke Color").setValue(S.safeColor(accentName));
        glStr.property("ADBE Vector Stroke Width").setValue(12.0);
        glStr.property("ADBE Vector Stroke Line Cap").setValue(2);
        glStr.property("ADBE Vector Stroke Opacity").setValue(26);
        var glEnd = glCont.addProperty("ADBE Vector Filter - Trim").property("ADBE Vector Trim End");
        glEnd.setValueAtTime(drawStart, 0); glEnd.setValueAtTime(drawStart + drawDur, 100);
        S.applyStudioEase(glEnd, "studio");

        var guideGrp = rootVec.addProperty("ADBE Vector Group"); guideGrp.name = "ChartGuides";
        var gCont = guideGrp.property("ADBE Vectors Group");
        for (var g = 0; g < 3; g++) {
            var gy = -h / 2.0 + (g * h) / 2.0;
            var gs = new Shape(); gs.vertices = [[-w / 2.0, gy], [w / 2.0, gy]]; gs.closed = false;
            gCont.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(gs);
        }
        var gStr = gCont.addProperty("ADBE Vector Graphic - Stroke");
        gStr.property("ADBE Vector Stroke Color").setValue(S.safeColor("slateMuted"));
        gStr.property("ADBE Vector Stroke Width").setValue(1.0);
        gStr.property("ADBE Vector Stroke Opacity").setValue(22);

        var gFx = S.addEffect(sh, "ADBE Glo2", "Chart_SoftGlow");
        S.setProp(gFx, "ADBE Glo2-0002", S.pctTo255(68), "thresh");
        S.setProp(gFx, "ADBE Glo2-0003", 26, "radius");
        S.setProp(gFx, "ADBE Glo2-0004", 0.55, "intensity");
        S.setProp(gFx, "ADBE Glo2-0006", 2, "screen");

        if (o.parent) sh.parent = o.parent;
        return { layer: sh, endPointLocal: lastPt };
    };

    // 4. SonduckFilm (qe8_xGizSF0) + Bricks: Staggered Vertical Comparison Bars (Trim Paths + Stagger 4f)
    // items: [{ label, ratio (0..1), highlight?: true }]
    S.DataViz.createComparisonBars = function (comp, items, opts) {
        var o = opts || {};
        if (!items || !items.length) return null;
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var w = o.width || 540, maxH = o.height || 220;
        var barW = o.barWidth || Math.min(48, Math.floor((w * 0.6) / items.length));
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.54;
        var accent = o.accentColor || S.tokens.palette.defaultSceneAccent;
        var stepX = w / Math.max(1, items.length);

        var sh = comp.layers.addShape();
        sh.name = o.name || "DATA_COMPARISON_BARS";
        sh.inPoint = tIn; sh.outPoint = tOut;
        sh.threeDLayer = (o.is3D !== undefined) ? !!o.is3D : true;
        sh.motionBlur = true;
        sh.transform.position.setValue(sh.threeDLayer ? [cx, cy, o.z || 0] : [cx, cy]);
        var rootVec = sh.property("ADBE Root Vectors Group");

        for (var i = 0; i < items.length; i++) {
            var it = items[i];
            var bx = -w / 2.0 + stepX * (i + 0.5);
            var bh = Math.max(12, maxH * Math.max(0.05, Math.min(1.0, it.ratio)));
            var grp = rootVec.addProperty("ADBE Vector Group");
            grp.name = "Bar_" + (i + 1);
            var cont = grp.property("ADBE Vectors Group");
            var ln = new Shape();
            ln.vertices = [[bx, maxH / 2.0], [bx, maxH / 2.0 - bh]];
            ln.closed = false;
            cont.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(ln);
            var st = cont.addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Color").setValue(S.safeColor(it.highlight ? accent : "obsidianRim"));
            st.property("ADBE Vector Stroke Width").setValue(barW);
            st.property("ADBE Vector Stroke Line Cap").setValue(2); // Round Cap
            var tr = cont.addProperty("ADBE Vector Filter - Trim");
            var trEnd = tr.property("ADBE Vector Trim End");
            var stT = S.staggerTime(comp, tIn, i, 4);
            trEnd.setValueAtTime(stT, 0);
            trEnd.setValueAtTime(stT + (o.growSec || 0.72), 100);
            S.applyStudioEase(trEnd, "fastOut");
        }
        if (o.parent) sh.parent = o.parent;
        S.log("[Dept06] Created Staggered Comparison Bars (" + items.length + " bars).");
        return sh;
    };

    // 5. SonduckFilm (qe8_xGizSF0): SaaS Blueprint Vector Repeater Grid (Repeater + Trim Paths Individually!)
    S.DataViz.createBlueprintRepeaterGrid = function (comp, opts) {
        var o = opts || {};
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var copies = o.copies || 14;
        var spacing = o.spacing || 140;

        var root = comp.layers.addNull(comp.duration);
        root.name = o.name || "DATA_BLUEPRINT_GRID_NULL";
        root.inPoint = tIn; root.outPoint = tOut;
        root.transform.position.setValue([comp.width * 0.5, comp.height * 0.5]);

        var sh = comp.layers.addShape();
        sh.name = "DATA_BLUEPRINT_LINES";
        sh.inPoint = tIn; sh.outPoint = tOut; sh.motionBlur = true;
        sh.transform.position.setValue([comp.width * 0.5, comp.height * 0.5]);
        sh.transform.opacity.setValue(o.opacity !== undefined ? o.opacity : 22);

        var grp = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var cont = grp.property("ADBE Vectors Group");
        var ln = new Shape();
        ln.vertices = [[-comp.width, 0], [comp.width, 0]];
        ln.closed = false;
        cont.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(ln);
        var st = cont.addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue(S.safeColor("slateMuted"));
        st.property("ADBE Vector Stroke Width").setValue(1.5);
        var rep = cont.addProperty("ADBE Vector Filter - Repeater");
        rep.property("ADBE Vector Repeater Copies").setValue(copies);
        rep.property("ADBE Vector Repeater Offset").setValue(-copies / 2.0);
        rep.property("ADBE Vector Repeater Transform").property("ADBE Vector Repeater Position").setValue([0, spacing]);
        var tr = cont.addProperty("ADBE Vector Filter - Trim");
        tr.property("ADBE Vector Trim Type").setValue(2); // 2 = Individually!
        var trEnd = tr.property("ADBE Vector Trim End");
        trEnd.setValueAtTime(tIn, 0);
        trEnd.setValueAtTime(tIn + (o.drawSec || 0.95), 100);
        S.applyStudioEase(trEnd, "fastOut");
        sh.parent = root;

        root.transform.scale.setValueAtTime(tIn, [118, 118]);
        root.transform.scale.setValueAtTime(tIn + 0.85, [100, 100]);
        S.applyStudioEase(root.transform.scale, "fastOut");
        return { root: root, gridLayer: sh };
    };

    // 6. Bart_VFX (PbBBClzQDUE): Documentary Evidence Note Card + Typewriter Animator + Play-Button Press
    S.DataViz.createDocumentaryEvidenceCard = function (comp, opts) {
        var o = opts || {};
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;
        var w = o.width || 620, h = o.height || 260;

        var card = comp.layers.addShape();
        card.name = o.name || "DOC_EVIDENCE_CARD";
        card.inPoint = tIn; card.outPoint = tOut; card.threeDLayer = true;
        card.transform.position.setValue([cx, cy, o.z || 0]);
        var grp = card.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var cont = grp.property("ADBE Vectors Group");
        var rc = cont.addProperty("ADBE Vector Shape - Rect");
        rc.property("ADBE Vector Rect Size").setValue([w, h]);
        rc.property("ADBE Vector Rect Roundness").setValue(20);
        cont.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(S.safeColor("obsidianElevated"));
        var sk = cont.addProperty("ADBE Vector Graphic - Stroke");
        sk.property("ADBE Vector Stroke Color").setValue(S.safeColor("obsidianRim"));
        sk.property("ADBE Vector Stroke Width").setValue(1.5);

        // Native AE Typewriter Text Animator (Smoothness 0%!)
        var bodyTxt = S.sanitizeStudioText((o.title || "CASE FILE #04") + "\r" + (o.dateLine || "NOVEMBER 3, 1987"));
        var txt = comp.layers.addText(bodyTxt);
        txt.name = "DOC_EVIDENCE_TYPEWRITER";
        txt.inPoint = tIn; txt.outPoint = tOut; txt.threeDLayer = true;
        var tp = txt.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tp.value; td.resetCharStyle();
        td.font = S.tokens.typography.ui.bold;
        td.fontSize = o.fontSize || 34;
        td.fillColor = S.safeColor("offWhite");
        td.justification = ParagraphJustification.LEFT_JUSTIFY;
        tp.setValue(td);
        var rect = S.measureLayerRect(txt, tIn + 0.1);
        txt.transform.anchorPoint.setValue([rect.left, rect.centerY, 0]);
        txt.parent = card;
        txt.transform.position.setValue([-w * 0.5 + 48, 0, -2]);

        var anim = txt.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        anim.property("ADBE Text Animator Properties").addProperty("ADBE Text Opacity").setValue(0);
        var sel = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        sel.property("ADBE Text Range Advanced").property("ADBE Text Range Smoothness").setValue(0);
        var st = sel.property("ADBE Text Percent Start");
        st.setValueAtTime(tIn + 0.12, 0);
        st.setValueAtTime(tIn + (o.typeSec || 1.15), 100);
        S.applyStudioEase(st, "gentle");

        S.log("[Dept06] Created Bart_VFX Documentary Evidence Typewriter Card.");
        return { card: card, text: txt };
    };

    // 7. Animated Rounded Progress Bar (Active Fill FIRST, Track underneath!)
    S.DataViz.createProgressBar = function (comp, opts) {
        var o = opts || {};
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var w = o.width || 480, thick = o.height || 10, pct = (o.targetPct !== undefined) ? o.targetPct : 88;
        var accentName = o.accentColor || S.tokens.palette.defaultSceneAccent;
        var is3D = (o.is3D !== undefined) ? !!o.is3D : true;

        var sh = comp.layers.addShape();
        sh.name = o.name || "DATA_PROGRESS_BAR";
        sh.inPoint = tIn; sh.outPoint = tOut; sh.threeDLayer = is3D; sh.motionBlur = true;
        sh.transform.position.setValue(is3D ? [o.x !== undefined ? o.x : comp.width * 0.5, o.y !== undefined ? o.y : comp.height * 0.70, o.z || 0] : [o.x !== undefined ? o.x : comp.width * 0.5, o.y !== undefined ? o.y : comp.height * 0.70]);

        var lineShape = new Shape(); lineShape.vertices = [[-w / 2.0, 0], [w / 2.0, 0]]; lineShape.closed = false;
        var rootVec = sh.property("ADBE Root Vectors Group");

        var bar = rootVec.addProperty("ADBE Vector Group"); bar.name = "Fill";
        bar.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(lineShape);
        var bStr = bar.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        bStr.property("ADBE Vector Stroke Color").setValue(S.safeColor(accentName));
        bStr.property("ADBE Vector Stroke Width").setValue(thick);
        bStr.property("ADBE Vector Stroke Line Cap").setValue(2);
        var bEnd = bar.property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim").property("ADBE Vector Trim End");
        var tStart = (o.fillStart !== undefined) ? o.fillStart : tIn;
        bEnd.setValueAtTime(tStart, 0); bEnd.setValueAtTime(tStart + (o.fillSec || 1.0), pct);
        S.applyStudioEase(bEnd, "studio");

        var trk = rootVec.addProperty("ADBE Vector Group"); trk.name = "Track";
        trk.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(lineShape);
        var tStr = trk.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        tStr.property("ADBE Vector Stroke Color").setValue(S.safeColor("obsidianRim"));
        tStr.property("ADBE Vector Stroke Width").setValue(thick);
        tStr.property("ADBE Vector Stroke Line Cap").setValue(2);

        if (o.parent) sh.parent = o.parent;
        return { layer: sh, trimEnd: bEnd };
    };

    // 8. Minimal Geometric Node Connector Line (Trim Paths — ZERO emojis!)
    S.DataViz.createNodeConnector = function (comp, ptA, ptB, opts) {
        var o = opts || {};
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var sh = comp.layers.addShape();
        sh.name = o.name || "DATA_NODE_CONNECTOR";
        sh.inPoint = tIn; sh.outPoint = tOut;
        sh.threeDLayer = (o.is3D !== undefined) ? !!o.is3D : true;
        sh.motionBlur = true;
        sh.transform.position.setValue(sh.threeDLayer ? [0, 0, o.z || 0] : [0, 0]);

        var cont = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        var ln = new Shape(); ln.vertices = [ptA, ptB]; ln.closed = false;
        cont.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(ln);
        var st = cont.addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue(S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent));
        st.property("ADBE Vector Stroke Width").setValue(o.strokeWidth || 2.0);
        st.property("ADBE Vector Stroke Line Cap").setValue(2);
        var trEnd = cont.addProperty("ADBE Vector Filter - Trim").property("ADBE Vector Trim End");
        trEnd.setValueAtTime(tIn, 0); trEnd.setValueAtTime(tIn + (o.drawSec || 0.55), 100);
        S.applyStudioEase(trEnd, "studio");
        if (o.parent) sh.parent = o.parent;
        return sh;
    };

})(AEStudio);
