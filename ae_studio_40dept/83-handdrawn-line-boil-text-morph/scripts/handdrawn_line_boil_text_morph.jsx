// ============================================================================
// AE_STUDIO_85DEPT — Department 83: Hand-Drawn Line Boil & Fake-3D Text Morph
// DNA: Amin Ameri (`RRHtzgGwe9Q` — 46m Line Animation, `SXInx1rlxJI` — 287K views
//      Smooth 3D Text Morph, `g9jcY7tjofY` — Line Anim Demo)
//
// 100% No-Plugin Pure ES3 ExtendScript | 30 fps Safe | ZERO ADBE Fractal Noise
// Provides:
//   - createContinuousLineFollowRig(comp, bezierShape, opts) — Velocity 10 Trim + 3D Cam Follow
//   - addOffsetSpeedLines(comp, bezierShape, opts) — Parallel Trim Start 20 / End 40 offset burst
//   - addBehindLinePaintBlobs(comp, blobDefs, opts) — Staggered 0/2/4f ink drops + Alpha Inverted tex
//   - applyOrganicInkBoil(layer, opts) — Roughen Edges (5/400 lines or 10/600 blobs) + Simple Choker
//   - applyPaperTextureOverlay(comp, textureItem, opts) — Motion Tile Mirror Edges + Overlay 50%
//   - createFake3DTextMorph(comp, wordA, wordB, opts) — Extrusion 120, X-Rot 0->360->720, 1f Source Text swap
//   - addSurfaceOnlyShineAndGleam(comp, extrudedPrecomp, opts) — Extrusion=0 matte + 4-pt Polystar gleam
// ============================================================================

(function (S) {
    S.LineBoilMorph = {};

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
            try { p.setValue(val); } catch (e) {}
        }
        return p;
    }

    function _setTrackMatteAlpha(targetLayer, matteLayer, inverted) {
        var mt = inverted ? TrackMatteType.ALPHA_INVERTED : TrackMatteType.ALPHA;
        try {
            targetLayer.setTrackMatte(matteLayer, mt);
        } catch (e) {
            matteLayer.moveBefore(targetLayer);
            targetLayer.trackMatteType = mt;
        }
        matteLayer.enabled = false;
    }

    function _setContVelEase(prop, kIdx, speed, inf) {
        var e = [new KeyframeEase(speed, Math.max(0.1, Math.min(100, inf)))];
        prop.setInterpolationTypeAtKey(kIdx, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
        prop.setTemporalEaseAtKey(kIdx, e, e);
    }

    // 1. Continuous One-Line Drawing + 3D Camera Follow (`Velocity 10` middle keys so pen never halts!)
    S.LineBoilMorph.createContinuousLineFollowRig = function (comp, bezierShape, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : 0;
        var dur = (o.duration !== undefined) ? o.duration : 4.0;
        var strokeW = (o.strokeWidth !== undefined) ? o.strokeWidth : 6;
        var strokeCol = S.safeColor(o.strokeColor || "obsidianDeep");

        var lineLayer = comp.layers.addShape();
        lineLayer.name = o.name || "HANDDRAWN_ONE_LINE";
        lineLayer.inPoint = t0;
        lineLayer.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        lineLayer.threeDLayer = true;

        var vecs = lineLayer.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        var pathP = vecs.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape");
        pathP.setValue(bezierShape);

        var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
        S.safeSet(st, "ADBE Vector Stroke Color", strokeCol, "inkCol");
        S.safeSet(st, "ADBE Vector Stroke Width", strokeW, "inkW");
        S.safeSet(st, "ADBE Vector Stroke Line Cap", 2, "roundCap");
        S.safeSet(st, "ADBE Vector Stroke Line Join", 2, "roundJoin");

        // Continuous Trim Paths (`Individually`, Velocity 10 on mid key so drawing breathes without dead stop!)
        var trim = vecs.addProperty("ADBE Vector Filter - Trim");
        S.safeSet(trim, "ADBE Vector Trim Type", 2, "individually");
        var tEnd = trim.property("ADBE Vector Trim End");
        tEnd.setValueAtTime(t0, 0);
        tEnd.setValueAtTime(t0 + dur * 0.48, 52);
        tEnd.setValueAtTime(t0 + dur, 100);
        _setContVelEase(tEnd, 1, 0, 55);
        _setContVelEase(tEnd, 2, 10, 45);
        _setContVelEase(tEnd, 3, 0, 65);

        // Apply ink roughen edge boil (`Border 5, Scale 400, Choker 1.5`)
        var inkReport = null;
        if (o.inkBoil !== false) {
            inkReport = S.LineBoilMorph.applyOrganicInkBoil(lineLayer, {
                isBlob: false,
                boilFps: o.boilFps || 8,
                boilSpeed: o.boilSpeed || 0
            });
        }

        // Optional 3D Camera + Control Null gently gliding across the drawing vertices!
        var ctrlNull = null;
        var cam = null;
        if (o.attachCamera !== false && bezierShape.vertices && bezierShape.vertices.length >= 2) {
            ctrlNull = comp.layers.addNull(comp.duration);
            ctrlNull.name = (o.name || "LINE") + "_CAM_CTRL";
            ctrlNull.threeDLayer = true;
            var verts = bezierShape.vertices;
            var cx0 = comp.width * 0.5;
            var cy0 = comp.height * 0.5;
            var cPos = ctrlNull.transform.position;
            cPos.setValueAtTime(t0, [cx0 + verts[0][0], cy0 + verts[0][1], 0]);
            var midIdx = Math.floor(verts.length * 0.5);
            cPos.setValueAtTime(t0 + dur * 0.5, [cx0 + verts[midIdx][0], cy0 + verts[midIdx][1], 0]);
            cPos.setValueAtTime(t0 + dur, [cx0 + verts[verts.length - 1][0], cy0 + verts[verts.length - 1][1], 0]);
            S.applyStudioEase(cPos, "gentle");

            cam = comp.layers.addCamera((o.name || "LINE") + "_3D_CAM", [cx0, cy0]);
            cam.parent = ctrlNull;
            var zoomZ = (o.cameraZ !== undefined) ? o.cameraZ : -1400;
            cam.transform.position.setValue([0, 0, zoomZ]);
            // Amin Ameri subtle organic breathing zoom drift
            if (o.subtleZoomWiggle !== false) {
                cam.transform.position.expression = "var w = wiggle(0.5, 45); [value[0], value[1], value[2] + (w[2] - value[2]) * 2.5];";
            }
        }

        S.log("[Dept83-LineBoil] Built Continuous Line Rig (Velocity 10 mid, inkBoil=" + (o.inkBoil !== false) + ").");
        return { lineLayer: lineLayer, trim: trim, controlNull: ctrlNull, camera: cam, ink: inkReport };
    };

    // 2. Parallel Offset Speed Lines (`Start 20 -> End 40` animated via `Offset`, 80/80 ease)
    S.LineBoilMorph.addOffsetSpeedLines = function (comp, bezierShape, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : 0;
        var dur = (o.duration !== undefined) ? o.duration : 1.1;
        var count = o.count || 2;
        var out = [];

        for (var i = 0; i < count; i++) {
            var sl = comp.layers.addShape();
            sl.name = (o.name || "SPEED_LINE") + "_" + (i + 1);
            sl.threeDLayer = (o.threeD !== false);
            var offsetPx = (i === 0 ? -16 : 18);
            sl.transform.position.setValue([comp.width * 0.5 + offsetPx, comp.height * 0.5 + offsetPx, 0]);
            sl.inPoint = t0 + i * 0.08;
            sl.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

            var vecs = sl.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
            vecs.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(bezierShape);
            var st = vecs.addProperty("ADBE Vector Graphic - Stroke");
            S.safeSet(st, "ADBE Vector Stroke Color", S.safeColor(o.strokeColor || "obsidianDeep"), "spCol");
            S.safeSet(st, "ADBE Vector Stroke Width", o.strokeWidth || 2.5, "spW");
            S.safeSet(st, "ADBE Vector Stroke Line Cap", 2, "roundCap");
            S.safeSet(st, "ADBE Vector Stroke Opacity", o.opacity || 65, "spOp");

            var trim = vecs.addProperty("ADBE Vector Filter - Trim");
            S.safeSet(trim, "ADBE Vector Trim Start", o.trimStart || 20, "spTrimS");
            S.safeSet(trim, "ADBE Vector Trim End", o.trimEnd || 40, "spTrimE");
            var tOff = trim.property("ADBE Vector Trim Offset");
            tOff.setValueAtTime(t0 + i * 0.08, -72);
            tOff.setValueAtTime(t0 + i * 0.08 + dur, 360);
            S.applyStudioEase(tOff, 80, 80);
            out.push(sl);
        }
        S.log("[Dept83-LineBoil] Added " + count + " parallel offset speed lines (Start 20/End 40, 80/80 ease).");
        return out;
    };

    // 3. Behind-Line Organic Paint Blobs + Staggered Satellite Drops (`0, 2, 4f`, 100% ease)
    S.LineBoilMorph.addBehindLinePaintBlobs = function (comp, blobDefs, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : 0;
        var f = 1.0 / comp.frameRate;
        var defs = blobDefs || [
            { x: comp.width * 0.45, y: comp.height * 0.48, radius: 130, color: "amber" },
            { x: comp.width * 0.56, y: comp.height * 0.44, radius: 34, color: "crimson" },
            { x: comp.width * 0.40, y: comp.height * 0.58, radius: 22, color: "crimson" }
        ];
        var created = [];

        for (var i = 0; i < defs.length; i++) {
            var d = defs[i];
            var stDelay = (i * 2) * f; // 0, 2, 4f staggered pop!
            var blob = comp.layers.addShape();
            blob.name = (o.name || "INK_BLOB") + "_" + (i + 1);
            blob.threeDLayer = (o.threeD !== false);
            blob.transform.position.setValue([d.x, d.y, o.z || 4]);
            blob.inPoint = t0 + stDelay;
            blob.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

            var vecs = blob.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
            var ell = vecs.addProperty("ADBE Vector Shape - Ellipse");
            S.safeSet(ell, "ADBE Vector Ellipse Size", [d.radius * 2, d.radius * 1.88], "blobSz");
            S.safeSet(vecs.addProperty("ADBE Vector Graphic - Fill"), "ADBE Vector Fill Color", S.safeColor(d.color || "amber"), "blobCol");

            var sc = blob.transform.scale;
            sc.setValueAtTime(t0 + stDelay, blob.threeDLayer ? [0, 0, 100] : [0, 0]);
            sc.setValueAtTime(t0 + stDelay + 0.36, blob.threeDLayer ? [100, 100, 100] : [100, 100]);
            S.applyStudioEase(sc, 100, 100);

            S.LineBoilMorph.applyOrganicInkBoil(blob, { isBlob: true, boilFps: o.boilFps || 8, boilSpeed: o.boilSpeed || 0 });
            if (o.moveBehindLayer) blob.moveAfter(o.moveBehindLayer);
            created.push(blob);
        }
        S.log("[Dept83-LineBoil] Added " + created.length + " behind-line paint blobs (0/2/4f stagger, 100% ease).");
        return created;
    };

    // 4. Organic Ink Edge + Simple Choker Boil (Lines: 5/400/1.5 | Blobs: 10/600/1.0)
    S.LineBoilMorph.applyOrganicInkBoil = function (layer, opts) {
        var o = opts || {};
        var isBlob = !!o.isBlob;
        var border = (o.border !== undefined) ? o.border : (isBlob ? 10 : 5);
        var scale = (o.scale !== undefined) ? o.scale : (isBlob ? 600 : 400);
        var choke = (o.choke !== undefined) ? o.choke : (isBlob ? 1.0 : 1.5);

        var re = S.addEffect(layer, "ADBE Roughen Edges", "Organic_InkEdge");
        _setFx(re, "ADBE Roughen Edges-0002", "Border", border);
        _setFx(re, "ADBE Roughen Edges-0003", "Edge Sharpness", o.sharpness || 2.0);
        _setFx(re, "ADBE Roughen Edges-0004", "Fractal Influence", o.influence || 1.0);
        _setFx(re, "ADBE Roughen Edges-0005", "Scale", scale);

        var animated = false;
        try {
            if (o.boilSpeed && o.boilSpeed > 0) {
                // Do not fall back to a numbered slot: host versions expose other controls there.
                var ev = re && re.property("Evolution");
                if (ev && ev.canSetExpression && typeof ev.value === "number") {
                    ev.expression = "posterizeTime(" + (o.boilFps || 8) + "); time * " + o.boilSpeed + ";";
                    animated = ev.expressionEnabled && !ev.expressionError;
                    if (!animated) ev.expression = "";
                }
            } else if (o.seedBoil !== false && o.animateSeed) {
                var rnd = re && re.property("Random Seed");
                if (rnd && rnd.canSetExpression && typeof rnd.value === "number") {
                    rnd.expression = "var hz = " + (o.boilFps || 8) + "; posterizeTime(hz); seedRandom(Math.floor(time * hz), true); Math.floor(random(0, 999));";
                    animated = rnd.expressionEnabled && !rnd.expressionError;
                    if (!animated) rnd.expression = "";
                }
            }
        } catch (eBoil) { S.log("[Dept83-WARN] Ink boil control unavailable: " + eBoil); }

        var ch = S.addEffect(layer, "ADBE Simple Choker", "Organic_InkChoker");
        _setFx(ch, "ADBE Simple Choker-0001", "Choke Matte", choke);
        return { roughen: re, choker: ch, animated: animated };
    };

    // 5. Camera-Wide Paper Texture Overlay (`Motion Tile + Mirror Edges`, `Overlay 50%`)
    S.LineBoilMorph.applyPaperTextureOverlay = function (comp, textureItem, opts) {
        var o = opts || {};
        var lyr = textureItem
            ? comp.layers.add(textureItem)
            : comp.layers.addSolid(S.safeColor(o.paperHex || "#D8C8AE"), o.name || "PAPER_KRAFT_BASE", comp.width, comp.height, 1.0, comp.duration);

        lyr.name = o.name || "PAPER_TEXTURE_OVERLAY";
        var tile = S.addEffect(lyr, "ADBE Tile", "Paper_Tile_Mirror");
        _setFx(tile, "ADBE Tile-0004", "Output Width", o.tilePct || 220);
        _setFx(tile, "ADBE Tile-0005", "Output Height", o.tilePct || 220);
        _setFx(tile, "ADBE Tile-0006", "Mirror Edges", 1);

        if (!textureItem) {
            // Subtle GPU-safe stipple grain for procedural paper base
            var ns = S.addEffect(lyr, "ADBE Noise2", "Paper_Grain_Base");
            _setFx(ns, "ADBE Noise2-0001", "Amount of Noise", o.grainPct || 6);
            _setFx(ns, "ADBE Noise2-0002", "Use Color Noise", 0);
        }

        lyr.blendingMode = o.blendingMode || BlendingMode.OVERLAY;
        lyr.transform.opacity.setValue(o.opacity !== undefined ? o.opacity : 50);
        lyr.moveToBeginning();
        return lyr;
    };

    // 6. Fake-3D / Advanced-3D Letter Morph (`Extrusion 120`, `X-Rot 0->360->720` Continuous Vel 35,
    //    anticipation `-9°` / `+9°`, Z-push `+250 -> -30`, 1-frame `Source Text` swap, `1f` stagger!)
    S.LineBoilMorph.createFake3DTextMorph = function (comp, wordA, wordB, opts) {
        var o = opts || {};
        var a = S.sanitizeStudioText(wordA || "VIBES").toUpperCase();
        var b = S.sanitizeStudioText(wordB || "CHILL").toUpperCase();
        var maxLen = Math.max(a.length, b.length);
        var fps = comp.frameRate;
        var f = 1.0 / fps;
        var t0 = (o.startTime !== undefined) ? o.startTime : 0.25;
        var spinDur = o.spinDuration || 1.25;
        var fontSize = o.fontSize || 170;
        var kerning = o.letterSpacing || (fontSize * 0.68);
        var startX = comp.width * 0.5 - ((maxLen - 1) * kerning) * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.56;

        var pre = app.project.items.addComp(o.name || "PRE_3D_TEXT_MORPH", comp.width, comp.height, 1.0, comp.duration, fps);
        try { pre.renderer = "ADBE Advanced 3d"; } catch (eR) {}

        var letterLayers = [];
        for (var i = 0; i < maxLen; i++) {
            var chA = (i < a.length) ? a.charAt(i) : " ";
            var chB = (i < b.length) ? b.charAt(i) : " ";
            var lyr = pre.layers.addText(chA);
            lyr.name = "MORPH_L" + (i + 1) + "_" + chA + "2" + chB;
            lyr.threeDLayer = true;
            lyr.motionBlur = true;

            var tp = lyr.property("ADBE Text Properties").property("ADBE Text Document");
            var tdA = tp.value;
            tdA.font = o.font || S.tokens.typography.display.black;
            tdA.fontSize = fontSize;
            tdA.fillColor = S.safeColor(o.faceColor || "iceCyan");
            tdA.justification = ParagraphJustification.CENTER_JUSTIFY;
            tp.setValue(tdA);

            // Extrusion 120 + Angular Bevel 2
            var geo = lyr.property("ADBE Extrsn Options Group");
            if (geo) {
                S.safeSet(geo, "ADBE Extrsn Depth", o.extrusion || 120, "ext120");
                S.safeSet(geo, "ADBE Bevel Style", 2, "bevelAngular");
                S.safeSet(geo, "ADBE Bevel Depth", o.bevelDepth || 2, "bevel2");
            }

            // Bottom-front-middle anchor snap
            var rect = S.measureLayerRect(lyr, 0.05);
            lyr.transform.anchorPoint.setValue([rect.centerX, rect.top + rect.height, 0]);
            var lx = startX + i * kerning;
            var offsetT = i * f; // 1-frame stagger per letter!
            var tStart = t0 + offsetT;
            var tMid = tStart + spinDur * 0.5;
            var tEnd = tStart + spinDur;

            // X-Rot anticipation (-9°) -> 0 -> 360 -> 720 -> follow-through (+9°) -> 720
            var xr = lyr.transform.xRotation;
            xr.setValueAtTime(tStart - 4 * f, 0);
            xr.setValueAtTime(tStart, -9);
            xr.setValueAtTime(tMid, 360);
            xr.setValueAtTime(tEnd, 720);
            xr.setValueAtTime(tEnd + 5 * f, 729);
            xr.setValueAtTime(tEnd + 11 * f, 720);
            _setContVelEase(xr, 1, 0, 40);
            _setContVelEase(xr, 2, 0, 60);
            _setContVelEase(xr, 3, 35, 35); // Continuous middle spin velocity!
            _setContVelEase(xr, 4, 0, 90);
            _setContVelEase(xr, 5, 0, 40);
            _setContVelEase(xr, 6, 0, 60);

            // Z-push (+250 away) -> return + -30px overshoot + X-kerning widen
            var widen = (i - (maxLen - 1) * 0.5) * 18;
            var pos = lyr.transform.position;
            pos.setValueAtTime(tStart, [lx, cy, 0]);
            pos.setValueAtTime(tMid, [lx + widen, cy, o.zPush || 250]);
            pos.setValueAtTime(tEnd, [lx, cy, o.zOvershoot !== undefined ? o.zOvershoot : -30]);
            pos.setValueAtTime(tEnd + 8 * f, [lx, cy, 0]);
            S.applyStudioEase(pos, 20, 80);

            // 1-frame Source Text HOLD swap at exact mid-flip (top face facing camera!)
            var tdB = tp.value;
            tdB.text = chB;
            tdB.fillColor = S.safeColor(o.faceColorB || o.faceColor || "amber");
            tp.setValueAtTime(tStart, tdA);
            tp.setValueAtTime(tMid, tdB);
            tp.setInterpolationTypeAtKey(1, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
            tp.setInterpolationTypeAtKey(2, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);

            letterLayers.push(lyr);
        }

        var outLayer = comp.layers.add(pre);
        outLayer.name = (o.name || "TEXT_3D_MORPH") + "_OUT";
        outLayer.inPoint = Math.max(0, t0 - 0.25);
        outLayer.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        S.log("[Dept83-LineBoil] Built Fake-3D Text Morph '" + a + "' -> '" + b + "' (" + maxLen + " letters, 1f stagger, Extrusion 120).");
        return { precomp: pre, layer: outLayer, letters: letterLayers };
    };

    // 7. Surface-Only Shine Sweep & 4-Pt Rounded Polystar Gleam (`Extrusion = 0` front-face matte!)
    S.LineBoilMorph.addSurfaceOnlyShineAndGleam = function (comp, morphPrecomp, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : 1.6;
        var dur = o.duration || 0.75;

        // Duplicate precomp & zero extrusion on letter layers to isolate crisp front face matte!
        var mattePre = morphPrecomp.duplicate();
        mattePre.name = morphPrecomp.name + "_FACE_MATTE_EXT0";
        for (var i = 1; i <= mattePre.numLayers; i++) {
            var geo = mattePre.layer(i).property("ADBE Extrsn Options Group");
            if (geo) S.safeSet(geo, "ADBE Extrsn Depth", 0, "extZero");
        }

        var matteLyr = comp.layers.add(mattePre);
        matteLyr.name = "SHINE_FACE_MATTE";

        // Soft glowing diagonal shine band restricted strictly to front face!
        var shine = comp.layers.addShape();
        shine.name = "SURFACE_ONLY_SHINE_SWEEP";
        shine.blendingMode = BlendingMode.ADD;
        var sv = shine.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        var sr = sv.addProperty("ADBE Vector Shape - Rect");
        S.safeSet(sr, "ADBE Vector Rect Size", [110, comp.height * 0.9], "shSz");
        S.safeSet(sv.addProperty("ADBE Vector Graphic - Fill"), "ADBE Vector Fill Color", S.safeColor("offWhite"), "shCol");
        shine.transform.rotation.setValue(24);
        var sp = shine.transform.position;
        sp.setValueAtTime(t0, [comp.width * 0.15, comp.height * 0.5]);
        sp.setValueAtTime(t0 + dur, [comp.width * 0.85, comp.height * 0.5]);
        S.applyStudioEase(sp, 80, 80);

        var bb = S.addEffect(shine, "ADBE Box Blur2", "Shine_Blur9");
        _setFx(bb, "ADBE Box Blur2-0001", "Blur Radius", o.blurRadius || 9);
        var td = S.addEffect(shine, "ADBE Turbulent Displace", "Shine_EdgeTurb");
        _setFx(td, "ADBE Turbulent Displace-0002", "Amount", 20);
        _setFx(td, "ADBE Turbulent Displace-0003", "Size", 45);
        _setTrackMatteAlpha(shine, matteLyr, false);

        // 4-point rounded Polystar sparkle gleam (Inner 25, Outer 65, Inner Round 116, Outer Round 24!)
        var star = comp.layers.addShape();
        star.name = "CORNER_STAR_GLEAM";
        star.blendingMode = BlendingMode.ADD;
        star.transform.position.setValue([o.gleamX || comp.width * 0.68, o.gleamY || comp.height * 0.40]);
        var stv = star.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        var ps = stv.addProperty("ADBE Vector Shape - Star");
        S.safeSet(ps, "ADBE Vector Star Type", 1, "starType");
        S.safeSet(ps, "ADBE Vector Star Points", 4, "pts4");
        S.safeSet(ps, "ADBE Vector Star Inner Radius", 25, "inR25");
        S.safeSet(ps, "ADBE Vector Star Outer Radius", 65, "outR65");
        S.safeSet(ps, "ADBE Vector Star Inner Roundess", 116, "inRnd116");
        S.safeSet(ps, "ADBE Vector Star Outer Roundess", 24, "outRnd24");
        S.safeSet(stv.addProperty("ADBE Vector Graphic - Fill"), "ADBE Vector Fill Color", S.safeColor("offWhite"), "gleamCol");

        var gs = star.transform.scale;
        gs.setValueAtTime(t0 + dur * 0.25, [0, 0]);
        gs.setValueAtTime(t0 + dur * 0.55, [100, 100]);
        gs.setValueAtTime(t0 + dur * 0.90, [0, 0]);
        S.applyStudioEase(gs, 80, 80);
        star.transform.rotation.setValueAtTime(t0 + dur * 0.25, -45);
        star.transform.rotation.setValueAtTime(t0 + dur * 0.90, 90);
        S.applyStudioEase(star.transform.rotation, 80, 80);

        S.log("[Dept83-LineBoil] Added Surface-Only Shine (Extrusion=0 matte) + 4-pt rounded Polystar gleam.");
        return { shineLayer: shine, matteLayer: matteLyr, mattePrecomp: mattePre, starGleam: star };
    };


    // Reuse the Trim Paths rig without creating a competing camera. Opt-in actual
    // animated roughness, not a low-fps project/comp or a baked paper texture.
    S.LineBoilMorph.createCutoutInkAccent = function (comp, path, opts) {
        var o = opts || {};
        var t0 = o.startTime === undefined ? 0 : o.startTime;
        var duration = o.duration === undefined ? 0.6 : o.duration;
        var fps = o.boilFps === undefined ? 8 : o.boilFps;
        var speed = o.boilSpeed === undefined ? 48 : o.boilSpeed;
        function number(n) { return typeof n === "number" && isFinite(n); }
        if (!comp || !comp.layers || !path || !path.vertices || path.vertices.length < 2 ||
                !path.inTangents || path.inTangents.length !== path.vertices.length ||
                !path.outTangents || path.outTangents.length !== path.vertices.length ||
                !number(t0) || t0 < 0 || !number(duration) || duration < comp.frameDuration ||
                t0 + duration > comp.duration || !number(fps) || fps < 8 || fps > 12 ||
                !number(speed) || speed <= 0 || speed > 180) {
            throw new Error("[Dept83] Supply a valid Bezier path and a visible range; ink boil must be 8-12 fps.");
        }
        for (var i = 0; i < path.vertices.length; i++) {
            var v = [path.vertices[i], path.inTangents[i], path.outTangents[i]];
            for (var j = 0; j < v.length; j++) {
                if (!v[j] || v[j].length !== 2 || !number(v[j][0]) || !number(v[j][1])) {
                    throw new Error("[Dept83] Non-finite 2D Bezier coordinate.");
                }
            }
        }
        var rig = S.LineBoilMorph.createContinuousLineFollowRig(comp, path, {
            attachCamera: false, inkBoil: true, boilFps: fps, boilSpeed: speed,
            startTime: t0, duration: duration, name: o.name, strokeColor: o.strokeColor, strokeWidth: o.strokeWidth
        });
        rig.lineLayer.threeDLayer = false;
        rig.lineLayer.motionBlur = false;
        rig.warnings = [];
        if (!rig.ink || !rig.ink.animated) {
            rig.warnings.push("Draw-on added; this host did not expose an editable Roughen Edges Evolution control.");
        }
        return rig;
    };

})(AEStudio);
