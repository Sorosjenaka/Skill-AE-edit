// ============================================================================
// AE_STUDIO_40DEPT — Department 35: Glowing AI Node & Circuit Energy Flows
// DNA: SonduckFilm (WTzsFUHdDa0, 3Uk99zkf9iM), STUDIO.X (OTmYE-9kDNI)
//
// Builds SaaS / AI Architecture & Agent Workflow Diagrams where:
//   - Smooth Cubic-Bezier S-curve circuit traces connect a central Hub Node
//     to target UI cards/endpoints
//   - Travelling glowing light energy pulses (`Trim Paths` sliding window +
//     16-bit Multi-Glow + ADD blend) continuously fire from Hub -> Nodes!
//   - Receiving UI Nodes pulse subtly upon energy packet arrival!
// ============================================================================

(function (S) {
    S.NodeCircuits = {};

    function _makeBezierCurve(p0, p1, horizontalBias) {
        var sh = new Shape();
        sh.vertices = [p0, p1];
        var dx = p1[0] - p0[0];
        var dy = p1[1] - p0[1];
        if (horizontalBias !== false) {
            var h = dx * 0.48;
            sh.inTangents = [[0, 0], [-h, 0]];
            sh.outTangents = [[h, 0], [0, 0]];
        } else {
            var v = dy * 0.48;
            sh.inTangents = [[0, 0], [0, -v]];
            sh.outTangents = [[0, v], [0, 0]];
        }
        sh.closed = false;
        return sh;
    }

    // 1. Single Curved Circuit Wire + Travelling Glowing Energy Pulse
    S.NodeCircuits.createGlowingCircuitLink = function (comp, fromXY, toXY, tStart, opts) {
        var o = opts || {};
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var accent = o.accentColor || S.tokens.palette.defaultSceneAccent;
        var pulseDur = (o.pulseDuration !== undefined) ? o.pulseDuration : 0.95;
        var pulseLenPct = (o.pulseLengthPct !== undefined) ? o.pulseLengthPct : 22;
        var curveShape = _makeBezierCurve(fromXY, toXY, o.horizontalCurve !== false);

        // Base subtle circuit wire (draws in cleanly first)
        var wire = comp.layers.addShape();
        wire.name = (o.name || "CIRCUIT") + "_WIRE";
        wire.threeDLayer = (o.threeD !== false);
        wire.inPoint = tStart;
        wire.outPoint = outT;
        wire.transform.position.setValue([0, 0, o.z || 4]);

        var wG = wire.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var wV = wG.property("ADBE Vectors Group");
        wV.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(curveShape);
        var wSt = wV.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(wSt, "ADBE Vector Stroke Color", S.safeColor("obsidianRim"), "wireCol");
        S.safeSet(wSt, "ADBE Vector Stroke Width", o.wireWidth || 2.5, "wireW");
        S.safeSet(wSt, "ADBE Vector Stroke Opacity", 85, "wireOp");
        var wTr = wV.addProperty("ADBE Vector Filter - Trim");
        var wEnd = wTr.property("ADBE Vector Trim End");
        wEnd.setValueAtTime(tStart, 0);
        wEnd.setValueAtTime(tStart + 0.55, 100);
        S.applyStudioEase(wEnd, "bart_left_peak");

        // Travelling Glowing Energy Pulse Layer (ADD + 3-Stack Glow + Looping Trim Window!)
        var pulse = comp.layers.addShape();
        pulse.name = (o.name || "CIRCUIT") + "_ENERGY_PULSE";
        pulse.threeDLayer = (o.threeD !== false);
        pulse.blendingMode = BlendingMode.ADD;
        pulse.inPoint = tStart + 0.25;
        pulse.outPoint = outT;
        pulse.transform.position.setValue([0, 0, (o.z || 4) - 1]);

        var pG = pulse.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var pV = pG.property("ADBE Vectors Group");
        pV.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(curveShape);
        var pSt = pV.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(pSt, "ADBE Vector Stroke Color", S.safeColor(accent), "pulseCol");
        S.safeSet(pSt, "ADBE Vector Stroke Width", o.pulseWidth || 4.8, "pulseW");
        S.safeSet(pSt, "ADBE Vector Stroke Line Cap", 2, "roundCap");

        var pTr = pV.addProperty("ADBE Vector Filter - Trim");
        var pStart = pTr.property("ADBE Vector Trim Start");
        var pEnd = pTr.property("ADBE Vector Trim End");
        var tP0 = tStart + 0.35;
        var loopCycle = o.loopPeriod || (pulseDur + 0.45);
        // Expression-driven continuous looping energy packet (smooth cubic ease along wire!)
        pStart.expression =
            "var t = (time - " + tP0.toFixed(3) + ") % " + loopCycle.toFixed(3) + ";\r" +
            "if (time < " + tP0.toFixed(3) + " || t > " + pulseDur.toFixed(3) + ") { 0; } else {\r" +
            "  var u = ease(t, 0, " + pulseDur.toFixed(3) + ", 0, 1);\r" +
            "  clamp(u * (100 + " + pulseLenPct + ") - " + pulseLenPct + ", 0, 100);\r" +
            "}";
        pEnd.expression =
            "var t = (time - " + tP0.toFixed(3) + ") % " + loopCycle.toFixed(3) + ";\r" +
            "if (time < " + tP0.toFixed(3) + " || t > " + pulseDur.toFixed(3) + ") { 0; } else {\r" +
            "  var u = ease(t, 0, " + pulseDur.toFixed(3) + ", 0, 1);\r" +
            "  clamp(u * (100 + " + pulseLenPct + "), 0, 100);\r" +
            "}";

        S.applyStudioGlow(pulse);
        S.log("[Dept35-NodeCircuits] Created glowing energy circuit link [" + fromXY + "] -> [" + toXY + "]");
        return { wire: wire, pulse: pulse };
    };

    // 2. Full Hub-to-Satellite AI / SaaS Node Circuit Network
    // targets: [{ x, y, label, sub? }, ...]
    S.NodeCircuits.buildAINodeCircuitHub = function (comp, hubXY, hubLabel, targets, tStart, opts) {
        var o = opts || {};
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var accent = o.accentColor || S.tokens.palette.defaultSceneAccent;

        // Central Glowing AI Core Hub Node
        var hub = comp.layers.addShape();
        hub.name = (o.name || "AI_CIRCUIT") + "_HUB";
        hub.threeDLayer = true;
        hub.motionBlur = true;
        hub.inPoint = tStart;
        hub.outPoint = outT;
        hub.transform.position.setValue([hubXY[0], hubXY[1], 0]);
        var hG = hub.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var hV = hG.property("ADBE Vectors Group");
        var hRc = hV.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(hRc, "ADBE Vector Rect Size", [210, 96], "hubSz");
        S.safeSet(hRc, "ADBE Vector Rect Roundness", 26, "hubR");
        var hFl = hV.addProperty("ADBE Vector Graphic - Fill");
        S.safeSet(hFl, "ADBE Vector Fill Color", S.safeColor("obsidianElevated"), "hubFill");
        var hSt = hV.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(hSt, "ADBE Vector Stroke Color", S.safeColor(accent), "hubStCol");
        S.safeSet(hSt, "ADBE Vector Stroke Width", 2.5, "hubStW");
        S.applyStudioGlow(hub);

        var hTxt = comp.layers.addText(S.sanitizeStudioText(hubLabel || "AI CORE"));
        hTxt.name = hub.name + "_LABEL";
        hTxt.threeDLayer = true;
        hTxt.inPoint = tStart;
        hTxt.outPoint = outT;
        var hp = hTxt.property("ADBE Text Properties").property("ADBE Text Document");
        var hd = hp.value;
        hd.font = S.tokens.typography.display.bold;
        hd.fontSize = 26;
        hd.tracking = 20;
        hd.fillColor = S.safeColor("offWhite");
        hd.justification = ParagraphJustification.CENTER_JUSTIFY;
        hp.setValue(hd);
        S.centerAnchorToRect(hTxt, tStart + 0.05);
        hTxt.transform.position.setValue([hubXY[0], hubXY[1], -3]);
        hTxt.parent = hub;

        var links = [];
        var nodes = [];
        for (var i = 0; i < targets.length; i++) {
            var tg = targets[i];
            var tLink = S.staggerTime(comp, tStart + 0.15, i, 4);
            var lnk = S.NodeCircuits.createGlowingCircuitLink(comp, hubXY, [tg.x, tg.y], tLink, {
                name: (o.name || "AI_CIRCUIT") + "_L" + (i + 1),
                accentColor: tg.accent || accent,
                pulseDuration: 0.88,
                loopPeriod: 1.55,
                outPoint: outT
            });
            links.push(lnk);

            // Satellite UI Node Pill
            var node = comp.layers.addShape();
            node.name = (o.name || "AI_CIRCUIT") + "_NODE_" + (i + 1);
            node.threeDLayer = true;
            node.motionBlur = true;
            node.inPoint = S.staggerTime(comp, tLink + 0.32, 1, 3);
            node.outPoint = outT;
            node.transform.position.setValue([tg.x, tg.y, 0]);
            var nG = node.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            var nV = nG.property("ADBE Vectors Group");
            var nRc = nV.addProperty("ADBE Vector Shape - Rect");
            S.safeSet(nRc, "ADBE Vector Rect Size", [230, 78], "nodeSz");
            S.safeSet(nRc, "ADBE Vector Rect Roundness", 20, "nodeR");
            var nFl = nV.addProperty("ADBE Vector Graphic - Fill");
            S.safeSet(nFl, "ADBE Vector Fill Color", S.safeColor("obsidianCardFill"), "nodeFill");
            var nSt = nV.addProperty("ADBE Vector Graphic - Stroke");
            S.safeSet(nSt, "ADBE Vector Stroke Color", S.safeColor(tg.accent || "obsidianRim"), "nodeSt");
            S.safeSet(nSt, "ADBE Vector Stroke Width", 1.8, "nodeStW");

            var nSc = node.transform.scale;
            nSc.setValueAtTime(node.inPoint, [82, 82, 100]);
            nSc.setValueAtTime(node.inPoint + 0.42, [100, 100, 100]);
            S.applyStudioEase(nSc, "bart_left_peak");

            var nTxt = comp.layers.addText(S.sanitizeStudioText(tg.label || ("NODE " + (i + 1))));
            nTxt.name = node.name + "_LABEL";
            nTxt.threeDLayer = true;
            nTxt.inPoint = node.inPoint;
            nTxt.outPoint = outT;
            var np = nTxt.property("ADBE Text Properties").property("ADBE Text Document");
            var nd = np.value;
            nd.font = S.tokens.typography.ui.semiBold;
            nd.fontSize = 22;
            nd.fillColor = S.safeColor("offWhite");
            nd.justification = ParagraphJustification.CENTER_JUSTIFY;
            np.setValue(nd);
            S.centerAnchorToRect(nTxt, node.inPoint + 0.05);
            nTxt.transform.position.setValue([tg.x, tg.y, -3]);
            nTxt.parent = node;
            nodes.push({ node: node, label: nTxt });
        }

        S.log("[Dept35-NodeCircuits] Built AI Hub Circuit Network with " + targets.length + " glowing satellite links");
        return { hub: hub, hubLabel: hTxt, links: links, nodes: nodes };
    };

})(AEStudio);
