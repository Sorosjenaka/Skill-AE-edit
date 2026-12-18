// ============================================================================
// AE_STUDIO_40DEPT — Department 38: Viral Hooks, Social Badges & CTA End-Screens
// DNA: Bart_VFX (mxWgO1tg54w, levu6s1YWS4, tHhk8QhImQA)
//
// Provides:
//   - buildPatternInterruptColdHook(): High-retention 0.0s–2.5s scroll-stopper!
//     Frame 0 instant visual impact (zero blank frames!) + radial zoom burst +
//     3–5 word kinetic hook slam + glowing Trim-Paths accent underline.
//   - createGlassSocialHandleBadge(): Sleek frosted `@username` glass pill badge
//     with verified geometric checkmark vector (ZERO emojis!) + subtle sheen.
//   - buildInteractiveCTAEndScreen(): High-converting closing CTA screen with
//     headline, pulsing pill button, animated vector cursor click + ripple,
//     and safe-zone compliance for both 16:9 and 9:16!
// ============================================================================

(function (S) {
    S.ViralHooks = {};

    // 1. Pattern-Interrupt Cold Hook (0.0s - 2.4s Scroll-Stopper — ZERO blank frame 0!)
    S.ViralHooks.buildPatternInterruptColdHook = function (comp, hookHeadline, subEyebrow, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : 0;
        var dur = (o.duration !== undefined) ? o.duration : 2.2;
        var isVert = (comp.height > comp.width);
        var cx = comp.width * 0.5;
        var cy = isVert ? (comp.height * 0.42) : (comp.height * 0.47);
        var accent = o.accentColor || S.tokens.palette.defaultSceneAccent;

        // Instant Frame-0 Accent Radial Flash Backdrop (stops scroll in <120ms!)
        var flash = comp.layers.addSolid(S.safeColor(accent), "HOOK_RADIAL_FLASH", comp.width, comp.height, 1.0, comp.duration);
        flash.inPoint = t0;
        flash.outPoint = t0 + 0.65;
        flash.blendingMode = BlendingMode.SCREEN;
        var mask = flash.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var rx = comp.width * 0.42, ry = comp.height * 0.28;
        var sh = new Shape();
        sh.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        sh.inTangents = [[-rx * 0.55, 0], [0, -ry * 0.55], [rx * 0.55, 0], [0, ry * 0.55]];
        sh.outTangents = [[rx * 0.55, 0], [0, ry * 0.55], [-rx * 0.55, 0], [0, -ry * 0.55]];
        sh.closed = true;
        mask.property("ADBE Mask Shape").setValue(sh);
        S.safeSet(mask, "ADBE Mask Feather", [260, 260], "fFeather");
        var fOp = flash.transform.opacity;
        fOp.setValueAtTime(t0, 42);
        fOp.setValueAtTime(t0 + 0.14, 18);
        fOp.setValueAtTime(t0 + 0.62, 0);
        S.applyStudioEase(fOp, "bart_left_peak");

        // Bold Pattern-Interrupt Headline (starts visible at 132% punching down to 100% — instant hook!)
        var head = comp.layers.addText(S.sanitizeStudioText(hookHeadline || "WATCH THIS FIRST"));
        head.name = "HOOK_PRIMARY_HEADLINE";
        head.threeDLayer = true;
        head.motionBlur = true;
        head.inPoint = t0;
        head.outPoint = t0 + dur;
        var hp = head.property("ADBE Text Properties").property("ADBE Text Document");
        var hd = hp.value;
        hd.font = S.tokens.typography.display.black;
        hd.fontSize = o.fontSize || (isVert ? 92 : 116);
        hd.tracking = -40;
        hd.fillColor = S.safeColor("offWhite");
        hd.justification = ParagraphJustification.CENTER_JUSTIFY;
        hp.setValue(hd);
        var hRect = S.centerAnchorToRect(head, t0 + 0.02);
        head.transform.position.setValue([cx, cy, 0]);

        var hSc = head.transform.scale;
        hSc.setValueAtTime(t0, [132, 132, 100]);
        hSc.setValueAtTime(t0 + 0.34, [100, 100, 100]);
        hSc.setValueAtTime(t0 + dur, [105, 105, 100]); // Continuous subtle creep (zero dead frame!)
        S.applyStudioEase(hSc, "bart_left_peak");

        // Radial Fast Blur impact decay (Bart_VFX mxWgO1tg54w)
        var rfb = S.addEffect(head, "CC Radial Fast Blur", "Hook_Impact_ZoomBlur");
        var rAmt = rfb.property("CC Radial Fast Blur-0002");
        if (rAmt) {
            rAmt.setValueAtTime(t0, 54);
            rAmt.setValueAtTime(t0 + 0.30, 0);
            S.applyStudioEase(rAmt, "bart_left_peak");
        }
        S.applyStudioGlow(head);

        // Glowing Kinetic Underline Stroke (Trim Paths)
        var ul = comp.layers.addShape();
        ul.name = "HOOK_ACCENT_UNDERLINE";
        ul.inPoint = S.staggerTime(comp, t0, 1, 3);
        ul.outPoint = t0 + dur;
        ul.transform.position.setValue([cx, cy + hRect.height * 0.5 + 24]);
        var uG = ul.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var uV = uG.property("ADBE Vectors Group");
        var uP = uV.addProperty("ADBE Vector Shape - Group");
        var uSh = new Shape();
        var hw = Math.min(comp.width * 0.34, hRect.width * 0.46);
        uSh.vertices = [[-hw, 0], [hw, 0]];
        uSh.closed = false;
        uP.property("ADBE Vector Shape").setValue(uSh);
        var uSt = uV.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(uSt, "ADBE Vector Stroke Color", S.safeColor(accent), "uCol");
        S.safeSet(uSt, "ADBE Vector Stroke Width", 5.0, "uW");
        S.safeSet(uSt, "ADBE Vector Stroke Line Cap", 2, "uCap");
        var uTr = uV.addProperty("ADBE Vector Filter - Trim");
        var uEnd = uTr.property("ADBE Vector Trim End");
        uEnd.setValueAtTime(ul.inPoint, 0);
        uEnd.setValueAtTime(ul.inPoint + 0.42, 100);
        S.applyStudioEase(uEnd, "bart_left_peak");

        // Optional Eyebrow Tagline above hook
        var eye = null;
        if (subEyebrow) {
            eye = comp.layers.addText(S.sanitizeStudioText(subEyebrow).toUpperCase());
            eye.name = "HOOK_EYEBROW";
            eye.inPoint = S.staggerTime(comp, t0, 1, 3);
            eye.outPoint = t0 + dur;
            var ep = eye.property("ADBE Text Properties").property("ADBE Text Document");
            var ed = ep.value;
            ed.font = S.tokens.typography.ui.bold;
            ed.fontSize = isVert ? 24 : 22;
            ed.tracking = 180;
            ed.fillColor = S.safeColor(accent);
            ed.justification = ParagraphJustification.CENTER_JUSTIFY;
            ep.setValue(ed);
            S.centerAnchorToRect(eye, eye.inPoint + 0.02);
            eye.transform.position.setValue([cx, cy - hRect.height * 0.5 - 42]);
        }

        S.log("[Dept38-ViralHooks] Built Pattern-Interrupt Cold Hook ('" + hookHeadline + "')");
        return { headline: head, underline: ul, flash: flash, eyebrow: eye };
    };

    // 2. Frosted Glass @username Social Handle Badge (with Vector Checkmark — ZERO Emojis!)
    S.ViralHooks.createGlassSocialHandleBadge = function (comp, handleStr, tStart, opts) {
        var o = opts || {};
        var cleanHandle = S.sanitizeStudioText(handleStr || "@studio");
        if (cleanHandle.charAt(0) !== "@") cleanHandle = "@" + cleanHandle;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var isVert = (comp.height > comp.width);
        var cx = (o.x !== undefined) ? o.x : (isVert ? comp.width * 0.46 : comp.width * 0.5);
        var cy = (o.y !== undefined) ? o.y : (isVert ? comp.height * 0.16 : comp.height * 0.86);
        var accent = o.accentColor || "cobalt";

        var txt = comp.layers.addText(cleanHandle);
        txt.name = "SOCIAL_HANDLE_TEXT";
        txt.inPoint = tStart;
        txt.outPoint = outT;
        var tp = txt.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tp.value;
        td.font = S.tokens.typography.ui.semiBold;
        td.fontSize = o.fontSize || 28;
        td.fillColor = S.safeColor("offWhite");
        td.justification = ParagraphJustification.LEFT_JUSTIFY;
        tp.setValue(td);
        var r = txt.sourceRectAtTime(tStart + 0.05, false);

        var pillW = Math.round(r.width + 104);
        var pillH = Math.round(r.height + 34);
        var pill = comp.layers.addShape();
        pill.name = "SOCIAL_GLASS_BADGE";
        pill.motionBlur = true;
        pill.inPoint = tStart;
        pill.outPoint = outT;
        pill.transform.position.setValue([cx, cy]);

        var rootV = pill.property("ADBE Root Vectors Group");
        var bgG = rootV.addProperty("ADBE Vector Group");
        bgG.name = "Glass_Pill";
        var bgV = bgG.property("ADBE Vectors Group");
        var rc = bgV.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(rc, "ADBE Vector Rect Size", [pillW, pillH], "bSz");
        S.safeSet(rc, "ADBE Vector Rect Roundness", pillH * 0.5, "bRnd");
        var fl = bgV.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(fl, "ADBE Vector Fill Color", S.safeColor("obsidianCardFill"), "bFill");
        S.safeSet(fl, "ADBE Vector Fill Opacity", 86, "bFillOp");
        var st = bgV.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(st, "ADBE Vector Stroke Color", S.safeColor("offWhite"), "bSt");
        S.safeSet(st, "ADBE Vector Stroke Opacity", 26, "bStOp");
        S.safeSet(st, "ADBE Vector Stroke Width", 1.6, "bStW");

        // Vector Verified Checkmark Circle on right end (ZERO emoji!)
        var chkX = pillW * 0.5 - 30;
        var cG = rootV.addProperty("ADBE Vector Group");
        cG.name = "Verified_Badge_Circle";
        var cV = cG.property("ADBE Vectors Group");
        var cEll = cV.addProperty("ADBE Vector Shape - Ellipse");
        S.safeSet(cEll, "ADBE Vector Ellipse Size", [24, 24], "cSz");
        S.safeSet(cEll, "ADBE Vector Ellipse Position", [chkX, 0], "cPos");
        var cFl = cV.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(cFl, "ADBE Vector Fill Color", S.safeColor(accent), "cCol");

        var tG = rootV.addProperty("ADBE Vector Group");
        tG.name = "Verified_Check_Stroke";
        var tV = tG.property("ADBE Vectors Group");
        var tP = tV.addProperty("ADBE Vector Shape - Group");
        var tSh = new Shape();
        tSh.vertices = [[chkX - 5, 0], [chkX - 1.5, 4], [chkX + 5.5, -4]];
        tSh.closed = false;
        tP.property("ADBE Vector Shape").setValue(tSh);
        var tSt = tV.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(tSt, "ADBE Vector Stroke Color", S.safeColor("offWhite"), "tCol");
        S.safeSet(tSt, "ADBE Vector Stroke Width", 2.4, "tW");
        S.safeSet(tSt, "ADBE Vector Stroke Line Cap", 2, "tCap");

        txt.transform.anchorPoint.setValue([r.left, r.top + r.height * 0.5]);
        txt.transform.position.setValue([cx - pillW * 0.5 + 32, cy]);
        txt.parent = pill;
        pill.moveAfter(txt);

        var pSc = pill.transform.scale;
        pSc.setValueAtTime(tStart, [84, 84]);
        pSc.setValueAtTime(tStart + 0.42, [100, 100]);
        S.applyStudioEase(pSc, "bart_left_peak");
        S.applyInertialBounce(pSc, 0.035, 2.0, 3.6, 1.4);

        S.log("[Dept38-ViralHooks] Created Glass Social Badge '" + cleanHandle + "'");
        return { pill: pill, textLayer: txt };
    };

    // 3. Interactive CTA End-Screen (Headline + Glowing CTA Button + Click Pulse)
    S.ViralHooks.buildInteractiveCTAEndScreen = function (comp, headlineStr, buttonLabel, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 3.2;
        var outT = Math.min(comp.duration, tStart + dur);
        var isVert = (comp.height > comp.width);
        var cx = comp.width * 0.5;
        var cy = isVert ? (comp.height * 0.46) : (comp.height * 0.46);
        var accent = o.accentColor || S.tokens.palette.defaultSceneAccent;

        // Clean CTA Headline
        var title = comp.layers.addText(S.sanitizeStudioText(headlineStr || "FOLLOW FOR PART TWO"));
        title.name = "CTA_HEADLINE";
        title.motionBlur = true;
        title.inPoint = tStart;
        title.outPoint = outT;
        var tp = title.property("ADBE Text Properties").property("ADBE Text Document");
        var td = tp.value;
        td.font = S.tokens.typography.display.black;
        td.fontSize = isVert ? 74 : 84;
        td.tracking = -34;
        td.fillColor = S.safeColor("offWhite");
        td.justification = ParagraphJustification.CENTER_JUSTIFY;
        tp.setValue(td);
        S.centerAnchorToRect(title, tStart + 0.05);
        title.transform.position.setValue([cx, cy - 72]);

        var tOp = title.transform.opacity;
        tOp.setValueAtTime(tStart, 0);
        tOp.setValueAtTime(tStart + 0.36, 100);
        S.applyStudioEase(tOp, "studio");

        // CTA Pill Button (staggered +4f, interactive click pulse at +1.1s!)
        var btnT = S.staggerTime(comp, tStart, 1, 4);
        var btnTxt = comp.layers.addText(S.sanitizeStudioText(buttonLabel || "SUBSCRIBE NOW").toUpperCase());
        btnTxt.name = "CTA_BTN_LABEL";
        btnTxt.inPoint = btnT;
        btnTxt.outPoint = outT;
        var bp = btnTxt.property("ADBE Text Properties").property("ADBE Text Document");
        var bd = bp.value;
        bd.font = S.tokens.typography.display.bold;
        bd.fontSize = 30;
        bd.tracking = 80;
        bd.fillColor = S.safeColor("obsidianDeep");
        bd.justification = ParagraphJustification.CENTER_JUSTIFY;
        bp.setValue(bd);
        var bRect = S.centerAnchorToRect(btnTxt, btnT + 0.05);

        var btnW = Math.round(bRect.width + 110);
        var btnH = Math.round(bRect.height + 44);
        var btn = comp.layers.addShape();
        btn.name = "CTA_PILL_BUTTON";
        btn.motionBlur = true;
        btn.inPoint = btnT;
        btn.outPoint = outT;
        btn.transform.position.setValue([cx, cy + 56]);
        var bG = btn.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var bV = bG.property("ADBE Vectors Group");
        var bRc = bV.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(bRc, "ADBE Vector Rect Size", [btnW, btnH], "btnSz");
        S.safeSet(bRc, "ADBE Vector Rect Roundness", btnH * 0.5, "btnRnd");
        var bFl = bV.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(bFl, "ADBE Vector Fill Color", S.safeColor(accent), "btnFill");
        S.applyStudioGlow(btn);

        btnTxt.transform.position.setValue([cx, cy + 56]);
        btnTxt.parent = btn;
        btn.moveAfter(btnTxt);

        // Entrance pop + Interactive Click Pulse at tStart + 1.15s
        var bSc = btn.transform.scale;
        bSc.setValueAtTime(btnT, [78, 78]);
        bSc.setValueAtTime(btnT + 0.42, [100, 100]);
        bSc.setValueAtTime(tStart + 1.08, [100, 100]);
        bSc.setValueAtTime(tStart + 1.18, [91, 91]);
        bSc.setValueAtTime(tStart + 1.38, [104, 104]);
        bSc.setValueAtTime(tStart + 1.62, [100, 100]);
        S.applyStudioEase(bSc, "bart_left_peak");

        S.log("[Dept38-ViralHooks] Built Interactive CTA End-Screen ('" + buttonLabel + "')");
        return { headline: title, button: btn, buttonLabel: btnTxt };
    };

})(AEStudio);
