// ============================================================================
// AE_STUDIO_40DEPT — Department 15: Editorial Font Styling & Designer Pairing
// DNA: Bart_VFX (oveMo0zgiqI), STUDIO.X (_-ICKROJbwk), Bricks (RdsmHq1VdAc)
//
// Candidate PostScript names; never assume a host has these faces:
//   - Geometric Modern Sans: Poppins-Black, Poppins-Bold, Poppins-SemiBold,
//     Poppins-Light, LTSuperior-Bold, LTSuperior-Light, SegoeUIVariable-BoldDisplay
//   - Luxury Editorial Serif Italic: BodoniMT-Italic, BodoniMT-BoldItalic,
//     Garamond-Italic, Georgia-Italic, PalatinoLinotype-Italic
//   - Technical Mono: Consolas-Bold, Consolas
//
// Provides:
//   - createEditorialPairedHeadline(): Single unified lockup pairing Modern Sans
//     Bold with Luxury Editorial Italic Serif on the emotional focal word,
//     measured via sourceRectAtTime() for pixel-perfect optical kerning!
//   - applyMetallicGradientFill(): Chrome / Champagne-Gold / Obsidian-Ice
//     4-stop metallic gradient + diagonal specular Light Sweep on text.
//   - createWeightContrastLockup(): Extreme Light (300) vs Black (900) weight
//     editorial stack ala Apple/Bricks with animated rule accent.
// ============================================================================

(function (S) {
    S.FontStyling = {};

    // Editorial presets; exact availability is checked on the running AE host.
    S.FontStyling.PAIRINGS = {
        apple_luxury: {
            sansBold: "Poppins-SemiBold",
            sansLight: "Poppins-Light",
            serifItalic: "BodoniMT-Italic",
            serifScaleBoost: 1.14,
            sansTracking: -38,
            serifTracking: -12
        },
        bricks_editorial: {
            sansBold: "LTSuperior-Bold",
            sansLight: "LTSuperior-Light",
            serifItalic: "Georgia-Italic",
            serifScaleBoost: 1.06,
            sansTracking: -35,
            serifTracking: -10
        },
        gadzhi_cinema: {
            sansBold: "Poppins-Bold",
            sansLight: "Poppins-Regular",
            serifItalic: "Garamond-Italic",
            serifScaleBoost: 1.18,
            sansTracking: -32,
            serifTracking: -8
        },
        saas_precision: {
            sansBold: "SegoeUIVariable-BoldDisplay",
            sansLight: "SegoeUIVariable-LightText",
            serifItalic: "PalatinoLinotype-Italic",
            serifScaleBoost: 1.08,
            sansTracking: -28,
            serifTracking: -6
        }
    };

    function fontError(message) { throw new Error("[Dept15] " + message); }

    // Read-only snapshot, no activation, scanning of disk or probing by assigning a name.
    S.FontStyling.fontInventory = function () {
        var api = (typeof app !== "undefined") ? app.fonts : null;
        var families = api && api.allFonts;
        if (!families || typeof families.length !== "number") {
            fontError("Font inventory unavailable. Run in After Effects 24+ with app.fonts.allFonts.");
        }
        var out = [], i, j, face;
        for (i = 0; i < families.length; i++) {
            for (j = 0; j < families[i].length; j++) {
                face = families[i][j];
                if (face && face.isSubstitute === false && face.postScriptName) out.push(face);
            }
        }
        return out;
    };

    S.FontStyling.resolveInstalledFont = function (names, inventory) {
        if (typeof names === "string") names = [names];
        if (!names || !names.length || typeof names.join !== "function") fontError("Pass one or more exact PostScript names in preference order.");
        var faces = inventory || S.FontStyling.fontInventory(), i, j, match;
        for (i = 0; i < names.length; i++) {
            if (typeof names[i] !== "string" || !names[i].length) fontError("Invalid PostScript name.");
            match = null;
            for (j = 0; j < faces.length; j++) {
                if (faces[j].isSubstitute !== false || faces[j].postScriptName !== names[i]) continue;
                if (match) fontError("Duplicate installed PostScript name: " + names[i] + ". Disable the duplicate or choose another face.");
                match = faces[j];
            }
            if (match) return match;
        }
        fontError("No installed face matched: " + names.join(", ") + ". Activate one or pass exact names from fontInventory().");
    };

    function roleFont(pair, o, role, inventory) {
        var names = o.fonts && o.fonts[role] !== undefined ? o.fonts[role] : pair[role];
        return S.FontStyling.resolveInstalledFont(names, inventory);
    }

    function preset(o) {
        var name = o.pairing || "apple_luxury";
        if (!Object.prototype.hasOwnProperty.call(S.FontStyling.PAIRINGS, name)) fontError("Unknown pairing: " + name);
        return S.FontStyling.PAIRINGS[name];
    }

    function typeNumber(value, fallback, low, high, label) {
        var n = value === undefined ? fallback : value;
        if (typeof n !== "number" || !isFinite(n) || n < low || n > high) fontError(label + " must be a finite number in [" + low + ", " + high + "].");
        return n;
    }

    function typeExpr(prop, expr) {
        if (!prop || !prop.canSetExpression) fontError("Host cannot set this layout expression.");
        prop.expression = expr;
        if (!prop.expressionEnabled || prop.expressionError) fontError("Optical layout expression: " + prop.expressionError);
    }

    // Single-line two-run lockup. Layer Controls survive layer renames/reordering.
    S.FontStyling.createLiveOpticalPair = function (comp, lead, accent, opts) {
        var o = opts || {}, pair = preset(o), faces = S.FontStyling.fontInventory();
        if (typeof lead !== "string" || typeof accent !== "string" || !/\S/.test(lead) || !/\S/.test(accent) || /[\r\n]/.test(lead + accent)) fontError("Use two nonempty single-line text runs.");
        var sans = roleFont(pair, o, "sansBold", faces), serif = roleFont(pair, o, "serifItalic", faces);
        var size = typeNumber(o.fontSize, 86, 1, 1000, "fontSize");
        var gap = typeNumber(o.gapPx, Math.round(size * 0.21), -size / 2, size * 2, "gapPx");
        var shift = typeNumber(o.accentBaselinePx, 0, -size, size, "accentBaselinePx");
        var maxW = typeNumber(o.maxWidthPx, comp.width * 0.85, 1, 30000, "maxWidthPx");
        var x = typeNumber(o.x, comp.width / 2, -30000, 30000, "x"), y = typeNumber(o.y, comp.height / 2, -30000, 30000, "y");
        var made = [], i, text = [], ctrl;
        function control(kind, name, val) {
            var fx = ctrl.property("ADBE Effect Parade");
            if (!fx.canAddProperty(kind)) fontError("Host cannot add " + kind);
            var e = fx.addProperty(kind); e.name = name; e.property(1).setValue(val);
        }
        try {
            ctrl = comp.layers.addShape(); made.push(ctrl);
            ctrl.startTime = 0; ctrl.inPoint = 0; ctrl.outPoint = comp.duration;
            ctrl.name = o.name || "OPTICAL PAIR"; ctrl.transform.anchorPoint.setValue([0, 0]); ctrl.transform.position.setValue([x, y]);
            for (i = 0; i < 2; i++) {
                var lyr = comp.layers.addText(i ? accent : lead); made.push(lyr); text.push(lyr);
                lyr.startTime = 0; lyr.inPoint = 0; lyr.outPoint = comp.duration;
                lyr.name = ctrl.name + (i ? " / Accent" : " / Lead"); lyr.parent = ctrl;
                lyr.transform.anchorPoint.setValue([0, 0]);
                var tp = lyr.property("ADBE Text Properties").property("ADBE Text Document"), td = tp.value;
                td.resetCharStyle(); td.resetParagraphStyle();
                td.fontObject = i ? serif : sans; td.fontSize = i ? size * pair.serifScaleBoost : size;
                if (typeof AutoKernType === "undefined" || AutoKernType.OPTICAL_KERN === undefined) fontError("Optical kerning is unavailable; run in After Effects 24+.");
                td.autoKernType = AutoKernType.OPTICAL_KERN;
                td.tracking = i ? pair.serifTracking : pair.sansTracking;
                td.justification = ParagraphJustification.LEFT_JUSTIFY;
                td.applyFill = true; td.applyStroke = false;
                td.fillColor = S.safeColor(i ? (o.accentColor || "iceCyan") : (o.color || "offWhite"));
                tp.setValue(td);
                var assigned = tp.value.fontObject;
                if (!assigned || assigned.isSubstitute || assigned.postScriptName !== (i ? serif : sans).postScriptName) fontError("Font changed during layout. Refresh the font inventory and retry.");
            }
            control("ADBE Layer Control", "Lead run", text[0].index);
            control("ADBE Layer Control", "Accent run", text[1].index);
            control("ADBE Slider Control", "Ink gap px", gap);
            control("ADBE Slider Control", "Accent baseline px", shift);
            control("ADBE Slider Control", "Max width px", maxW);
            var metrics = 'var a=c.effect("Lead run")(1).sourceRectAtTime(time,false);\n' +
                'var b=c.effect("Accent run")(1).sourceRectAtTime(time,false);\n' +
                'var g=c.effect("Ink gap px")(1); var w=a.width+g+b.width;\n';
            typeExpr(text[0].transform.position, 'var c=parent;\n' + metrics + '[-w/2-a.left,0];');
            typeExpr(text[1].transform.position, 'var c=parent;\n' + metrics + '[-w/2+a.width+g-b.left,c.effect("Accent baseline px")(1)];');
            typeExpr(ctrl.transform.scale, 'var c=thisLayer;\n' + metrics + 'var s=100*Math.min(1,Math.max(1,c.effect("Max width px")(1))/Math.max(1,w)); [s,s];');
            return { controller: ctrl, lead: text[0], accent: text[1], fonts: [sans.postScriptName, serif.postScriptName] };
        } catch (e) {
            for (i = made.length - 1; i >= 0; i--) made[i].remove();
            throw e;
        }
    };

    function _applyTextReveal(layer, startTime, dur, yOffset) {
        var anim = layer.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        anim.name = "Editorial_Rise_Reveal";
        var props = anim.property("ADBE Text Animator Properties");
        var pos = props.addProperty("ADBE Text Position 3D");
        pos.setValue(pos.value.length === 3 ? [0, yOffset || 44, 0] : [0, yOffset || 44]);
        props.addProperty("ADBE Text Opacity").setValue(0);
        var sel = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        S.safeSet(sel.property("ADBE Text Range Advanced"), "ADBE Text Range Type2", 1, "chars");
        S.safeSet(sel.property("ADBE Text Range Advanced"), "ADBE Text Range Shape", 2, "rampUp");
        S.safeSet(sel.property("ADBE Text Range Advanced"), "ADBE Text Levels Max Ease", 75, "easeHigh");
        var off = sel.property("ADBE Text Percent Offset");
        off.setValueAtTime(startTime, -100);
        off.setValueAtTime(startTime + (dur || 0.58), 100);
        S.applyStudioEase(off, "bart_left_peak");
    }

    // 1. Mixed Sans-Bold + Editorial Italic Serif Headline on One Baseline
    // segments: [{ text: "Build", style: "sans" }, { text: "timeless", style: "serifItalic", color: "iceCyan" }, { text: "systems", style: "sans" }]
    S.FontStyling.createEditorialPairedHeadline = function (comp, segments, opts) {
        var o = opts || {};
        var pair = preset(o), inventory = S.FontStyling.fontInventory(), resolved = {}, k, style, role;
        if (!segments || !segments.length) fontError("Supply at least one headline segment.");
        for (k = 0; k < segments.length; k++) {
            style = segments[k].style;
            role = (style === "serifItalic" || style === "serif") ? "serifItalic" : ((style === "sansLight" || style === "light") ? "sansLight" : "sansBold");
            if (!resolved[role]) resolved[role] = roleFont(pair, o, role, inventory);
        }
        var baseSize = o.fontSize || 92;
        var gapPx = (o.wordGapPx !== undefined) ? o.wordGapPx : Math.round(baseSize * 0.28);
        var inT = (o.inPoint !== undefined) ? o.inPoint : 0;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * S.tokens.safeLayout.opticalCenterYRatio;
        var cz = (o.z !== undefined) ? o.z : 0;

        var groupNull = comp.layers.addNull(comp.duration);
        groupNull.name = o.name || "EDITORIAL_PAIRED_HEADLINE";
        groupNull.threeDLayer = true;
        groupNull.inPoint = inT;
        groupNull.outPoint = outT;
        groupNull.transform.position.setValue([cx, cy, cz]);

        var layers = [];
        var widths = [];
        var totalW = 0;

        for (var i = 0; i < segments.length; i++) {
            var seg = segments[i];
            var cleanText = S.sanitizeStudioText(seg.text || "");
            var lyr = comp.layers.addText(cleanText);
            lyr.name = (o.name || "ED") + "_SEG_" + (i + 1);
            lyr.threeDLayer = true;
            lyr.motionBlur = true;
            lyr.inPoint = S.staggerTime(comp, inT, i, 3);
            lyr.outPoint = outT;

            var tp = lyr.property("ADBE Text Properties").property("ADBE Text Document");
            var doc = tp.value;
            var isSerif = (seg.style === "serifItalic" || seg.style === "serif");
            var isLight = (seg.style === "sansLight" || seg.style === "light");
            doc.fontObject = isSerif ? resolved.serifItalic : (isLight ? resolved.sansLight : resolved.sansBold);
            doc.fontSize = isSerif ? Math.round(baseSize * pair.serifScaleBoost) : baseSize;
            doc.tracking = isSerif ? pair.serifTracking : pair.sansTracking;
            doc.fillColor = S.safeColor(seg.color || (isSerif ? S.tokens.palette.defaultSceneAccent : "offWhite"));
            doc.justification = ParagraphJustification.LEFT_JUSTIFY;
            tp.setValue(doc);

            var r = lyr.sourceRectAtTime(lyr.inPoint + 0.05, false);
            // Lock baseline vertically (Y anchor = 0 keeps sans & italic serif aligned on exact typographic baseline!)
            lyr.transform.anchorPoint.setValue([r.left, 0, 0]);
            layers.push({ layer: lyr, rect: r, isSerif: isSerif, seg: seg });
            widths.push(r.width);
            totalW += r.width + (i > 0 ? gapPx : 0);
        }

        // Auto-fit into 85% Safe Margin if total width exceeds safe area
        var maxSafeW = comp.width * S.tokens.safeLayout.safeAreaRatio;
        var fitScale = (totalW > maxSafeW && totalW > 0) ? (maxSafeW / totalW) * 100.0 : 100.0;

        var cursorX = -totalW * 0.5;
        var baselineOffsetY = baseSize * 0.34;
        for (var j = 0; j < layers.length; j++) {
            var item = layers[j];
            item.layer.transform.position.setValue([cx + cursorX, cy + baselineOffsetY, cz]);
            item.layer.parent = groupNull;
            _applyTextReveal(item.layer, item.layer.inPoint, o.revealDur || 0.52, item.isSerif ? 34 : 46);
            if (item.seg.metallic) {
                S.FontStyling.applyMetallicGradientFill(item.layer, item.seg.metallic);
            }
            cursorX += widths[j] + gapPx;
        }

        if (fitScale < 99.5) {
            groupNull.transform.scale.setValue([fitScale, fitScale, 100]);
        }

        S.log("[Dept15-FontStyling] Created Editorial Paired Headline (" + segments.length + " segments, pairing=" + (o.pairing || "apple_luxury") + ")");
        return { groupNull: groupNull, layers: layers, totalWidth: totalW };
    };

    // 2. Luxury Metallic / Gradient Text Fill + Diagonal Specular Sweep
    // preset: "chrome" | "gold" | "obsidianIce" | "violetSilk"
    S.FontStyling.applyMetallicGradientFill = function (textLayer, presetOrOpts) {
        var o = (typeof presetOrOpts === "string") ? { preset: presetOrOpts } : (presetOrOpts || {});
        var pName = o.preset || "chrome";
        var presets = {
            chrome:      { c1: "#F4F6FA", c2: "#A6B0C3", c3: "#DCE3EE", c4: "#6B768C", sweepColor: "#F4F6FA" },
            gold:        { c1: "#FCE7B2", c2: "#D99B26", c3: "#FFF4D6", c4: "#8A5A10", sweepColor: "#FFF4D6" },
            obsidianIce: { c1: "#F4F6FA", c2: "#38BDF8", c3: "#BAE6FD", c4: "#1E3A5F", sweepColor: "#BAE6FD" },
            violetSilk:  { c1: "#F4F6FA", c2: "#8B5CF6", c3: "#DDD6FE", c4: "#3B1D7A", sweepColor: "#DDD6FE" }
        };
        var pal = presets[pName] || presets.chrome;
        var comp = textLayer.containingComp;
        var t0 = (o.sweepStart !== undefined) ? o.sweepStart : textLayer.inPoint + 0.25;
        var t1 = t0 + (o.sweepDur || 1.15);

        // 4-Color Gradient (GPU-safe native effect)
        var g4 = S.addEffect(textLayer, "ADBE 4ColorGradient", "Metallic_4Color_Fill");
        S.safeSet(g4, "ADBE 4ColorGradient-0001", [comp.width * 0.28, comp.height * 0.34], "pt1");
        S.safeSet(g4, "ADBE 4ColorGradient-0002", S.safeColorRGBA(pal.c1), "col1");
        S.safeSet(g4, "ADBE 4ColorGradient-0003", [comp.width * 0.72, comp.height * 0.36], "pt2");
        S.safeSet(g4, "ADBE 4ColorGradient-0004", S.safeColorRGBA(pal.c2), "col2");
        S.safeSet(g4, "ADBE 4ColorGradient-0005", [comp.width * 0.32, comp.height * 0.64], "pt3");
        S.safeSet(g4, "ADBE 4ColorGradient-0006", S.safeColorRGBA(pal.c3), "col3");
        S.safeSet(g4, "ADBE 4ColorGradient-0007", [comp.width * 0.70, comp.height * 0.66], "pt4");
        S.safeSet(g4, "ADBE 4ColorGradient-0008", S.safeColorRGBA(pal.c4), "col4");
        S.safeSet(g4, "ADBE 4ColorGradient-0009", 45, "blend");

        // Diagonal Specular Light Sweep
        var sw = S.addEffect(textLayer, "CC Light Sweep", "Metallic_Specular_Sweep");
        var ctr = sw.property("CC Light Sweep-0001");
        if (ctr) {
            ctr.setValueAtTime(t0, [comp.width * 0.15, comp.height * 0.5]);
            ctr.setValueAtTime(t1, [comp.width * 0.85, comp.height * 0.5]);
            S.applyStudioEase(ctr, "bart_left_peak");
        }
        S.safeSet(sw, "CC Light Sweep-0002", -28, "direction");
        S.safeSet(sw, "CC Light Sweep-0003", 2, "smoothShape");
        S.safeSet(sw, "CC Light Sweep-0004", 72, "width");
        S.safeSet(sw, "CC Light Sweep-0005", 46, "sweepIntensity");
        S.safeSet(sw, "CC Light Sweep-0006", 18, "edgeIntensity");
        S.safeSet(sw, "CC Light Sweep-0007", 4, "edgeThickness");
        S.safeSet(sw, "CC Light Sweep-0008", S.safeColor(pal.sweepColor), "sweepColor");

        S.log("[Dept15-FontStyling] Applied '" + pName + "' metallic gradient + light sweep on '" + textLayer.name + "'");
        return textLayer;
    };

    // 3. Extreme Weight-Contrast Editorial Stack (Light Eyebrow + Heavy Headline + Hairline Rule)
    S.FontStyling.createWeightContrastLockup = function (comp, eyebrowStr, heroStr, opts) {
        var o = opts || {};
        var pair = preset(o), inventory = S.FontStyling.fontInventory();
        var light = roleFont(pair, o, "sansLight", inventory), bold = roleFont(pair, o, "sansBold", inventory);
        var inT = (o.inPoint !== undefined) ? o.inPoint : 0;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.47;

        var parentNull = comp.layers.addNull(comp.duration);
        parentNull.name = o.name || "WEIGHT_CONTRAST_LOCKUP";
        parentNull.threeDLayer = true;
        parentNull.inPoint = inT;
        parentNull.outPoint = outT;
        parentNull.transform.position.setValue([cx, cy, o.z || 0]);

        // Thin high-tracking eyebrow
        var eye = comp.layers.addText(S.sanitizeStudioText(eyebrowStr).toUpperCase());
        eye.name = parentNull.name + "_EYEBROW";
        eye.threeDLayer = true;
        eye.motionBlur = true;
        eye.inPoint = inT;
        eye.outPoint = outT;
        var ep = eye.property("ADBE Text Properties").property("ADBE Text Document");
        var ed = ep.value;
        ed.fontObject = light;
        ed.fontSize = o.eyebrowSize || 22;
        ed.tracking = 220;
        ed.fillColor = S.safeColor(o.accentColor || "slateSecondary");
        ed.justification = ParagraphJustification.CENTER_JUSTIFY;
        ep.setValue(ed);
        S.centerAnchorToRect(eye, inT + 0.05);
        eye.transform.position.setValue([cx, cy - 68, o.z || 0]);
        eye.parent = parentNull;
        _applyTextReveal(eye, inT, 0.45, 22);

        // Heavy ultra-tight hero line
        var hero = comp.layers.addText(S.sanitizeStudioText(heroStr));
        hero.name = parentNull.name + "_HERO";
        hero.threeDLayer = true;
        hero.motionBlur = true;
        hero.inPoint = S.staggerTime(comp, inT, 1, 4);
        hero.outPoint = outT;
        var hp = hero.property("ADBE Text Properties").property("ADBE Text Document");
        var hd = hp.value;
        hd.fontObject = bold;
        hd.fontSize = o.heroSize || 104;
        hd.tracking = -42;
        hd.fillColor = S.safeColor("offWhite");
        hd.justification = ParagraphJustification.CENTER_JUSTIFY;
        hp.setValue(hd);
        var hRect = S.centerAnchorToRect(hero, hero.inPoint + 0.05);
        hero.transform.position.setValue([cx, cy + 12, o.z || 0]);
        hero.parent = parentNull;
        _applyTextReveal(hero, hero.inPoint, 0.56, 52);

        // Hairline accent bar (Trim Paths 0 -> 100%)
        var line = comp.layers.addShape();
        line.name = parentNull.name + "_ACCENT_RULE";
        line.threeDLayer = true;
        line.motionBlur = true;
        line.inPoint = S.staggerTime(comp, inT, 2, 4);
        line.outPoint = outT;
        var grp = line.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var vecs = grp.property("ADBE Vectors Group");
        var pShape = vecs.addProperty("ADBE Vector Shape - Group");
        var ruleW = Math.min(420, Math.max(120, hRect.width * 0.42));
        var sh = new Shape();
        sh.vertices = [[-ruleW * 0.5, 0], [ruleW * 0.5, 0]];
        sh.closed = false;
        pShape.property("ADBE Vector Shape").setValue(sh);
        var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(st, "ADBE Vector Stroke Color", S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent), "ruleColor");
        S.safeSet(st, "ADBE Vector Stroke Width", 2.5, "ruleWidth");
        var tr = vecs.addProperty("ADBE Vector Filter - Trim");
        var trEnd = tr.property("ADBE Vector Trim End");
        trEnd.setValueAtTime(line.inPoint, 0);
        trEnd.setValueAtTime(line.inPoint + 0.55, 100);
        S.applyStudioEase(trEnd, "bart_left_peak");
        line.transform.position.setValue([cx, cy + hRect.height * 0.5 + 34, o.z || 0]);
        line.parent = parentNull;

        return { parentNull: parentNull, eyebrow: eye, hero: hero, accentRule: line };
    };

})(AEStudio);
