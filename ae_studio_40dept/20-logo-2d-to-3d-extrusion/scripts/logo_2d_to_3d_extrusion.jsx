// ============================================================================
// AE_STUDIO_40DEPT — Department 20: Logo 2D-to-3D Extrusion Engine
// DNA: STUDIO.X (VWFCF_XR-5M, K6LuM95MtJw), SonduckFilm (MXPUsi-EZoo)
//
// Provides TWO Deterministic 2D -> 3D Logo Extrusion Methods:
//   Method A — `extrudeVectorLogoAdvanced3D()`:
//     Isolated Pre-Comp (`renderer = "ADBE Advanced 3d"`) for Vector Shape logos
//     with true `ADBE Extrsn Depth`, `ADBE Bevel Styles/Depth`, metallic/glass
//     Material Options, 3-Point Studio Lighting, and gimbal-free 3D Orbit!
//   Method B — `extrudeRasterLogoZStack25D()`:
//     True 2.5D Multi-Layer Z-Stack Extrusion for PNG / Raster logos!
//     Duplicates the source logo 16–22 times along Z using exact expression
//     `value + [0, 0, (index - frontIdx) * stepZ]` with progressive darker side
//     shading (`ADBE Tint` / `ADBE Brightness & Contrast 2`) + specular face
//     `CC Light Sweep` — works natively in Classic 3D with ZERO plugins!
// ============================================================================

(function (S) {
    S.Logo3D = {};

    function _setAdvanced3D(comp) {
        var pref = ["ADBE Advanced 3d", "ADBE Picasso", "ADBE Ernst"];
        var av = comp.renderers || [];
        for (var i = 0; i < pref.length; i++) {
            for (var j = 0; j < av.length; j++) {
                if (av[j] === pref[i]) {
                    comp.renderer = pref[i];
                    return pref[i];
                }
            }
        }
        return comp.renderer;
    }

    // METHOD A: Vector Shape Logo -> True Advanced 3D Extruded Pre-Comp (Glass or Chrome)
    S.Logo3D.extrudeVectorLogoAdvanced3D = function (masterComp, bezierPathsArray, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : Math.max(2.5, (o.outPoint || masterComp.duration) - (o.inPoint || 0));
        var inT = (o.inPoint !== undefined) ? o.inPoint : 0;
        var outT = (o.outPoint !== undefined) ? o.outPoint : (inT + dur);
        var style = o.materialStyle || "metallic"; // "metallic" | "apple_glass"

        var preComp = app.project.items.addComp(
            (o.name || "LOGO_VECTOR_3D") + "_ADV3D",
            o.width || masterComp.width,
            o.height || masterComp.height,
            1.0,
            dur,
            masterComp.frameRate
        );
        var rendererUsed = _setAdvanced3D(preComp);
        preComp.motionBlur = true;
        var cx = preComp.width * 0.5;
        var cy = preComp.height * 0.5;

        var logo = preComp.layers.addShape();
        logo.name = "VECTOR_LOGO_3D";
        logo.threeDLayer = true;
        logo.motionBlur = true;
        var rootV = logo.property("ADBE Root Vectors Group");
        for (var p = 0; p < bezierPathsArray.length; p++) {
            var grp = rootV.addProperty("ADBE Vector Group");
            grp.name = "LogoPath_" + (p + 1);
            var vecs = grp.property("ADBE Vectors Group");
            vecs.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(bezierPathsArray[p]);
            var fill = vecs.addProperty("ADBE Vector Graphic - Fill");
            S.safeSet(fill, "ADBE Vector Fill Color", S.safeColor(o.faceColor || "offWhite"), "logoFaceCol");
        }
        logo.transform.position.setValue([cx, cy, 0]);

        var geo = logo.property("ADBE Extrsn Options Group");
        if (geo) {
            S.safeSet(geo, "ADBE Bevel Styles", (o.bevelStyle !== undefined) ? o.bevelStyle : 3, "bevelConvex");
            S.safeSet(geo, "ADBE Bevel Depth", (o.bevelDepth !== undefined) ? o.bevelDepth : 8, "bevelDepth");
            S.safeSet(geo, "ADBE Extrsn Depth", (o.extrusionDepth !== undefined) ? o.extrusionDepth : 42, "extrusionDepth");
        }

        var mat = logo.property("ADBE Material Options Group");
        if (mat) {
            S.safeSet(mat, "ADBE Casts Shadows", 1, "castsShadows");
            S.safeSet(mat, "ADBE Accepts Lights", 1, "acceptsLights");
            if (style === "apple_glass") {
                S.safeSet(mat, "ADBE Ambient Coefficient", 35, "ambient");
                S.safeSet(mat, "ADBE Diffuse Coefficient", 42, "diffuse");
                S.safeSet(mat, "ADBE Specular Coefficient", 100, "specular");
                S.safeSet(mat, "ADBE Shininess Coefficient", 92, "shininess");
                S.safeSet(mat, "ADBE Metal Coefficient", 18, "metal");
                S.safeSet(mat, "ADBE Transparency", 38, "transparency");
                S.safeSet(mat, "ADBE Index of Refraction", 1.45, "ior");
            } else {
                S.safeSet(mat, "ADBE Ambient Coefficient", 22, "ambient");
                S.safeSet(mat, "ADBE Diffuse Coefficient", 58, "diffuse");
                S.safeSet(mat, "ADBE Specular Coefficient", 92, "specular");
                S.safeSet(mat, "ADBE Shininess Coefficient", 78, "shininess");
                S.safeSet(mat, "ADBE Metal Coefficient", 90, "metal");
            }
        }

        // 3-Point Studio Lights
        var key = preComp.layers.addLight("LOGO3D_KEY", [cx, cy]);
        key.lightType = LightType.SPOT;
        key.transform.position.setValue([cx - 580, cy - 420, -960]);
        key.transform.pointOfInterest.setValue([cx, cy, 0]);
        S.safeSet(key.lightOption, "ADBE Light Intensity", 155, "keyInt");
        S.safeSet(key.lightOption, "ADBE Light Color", S.safeColor("offWhite"), "keyCol");

        var rim = preComp.layers.addLight("LOGO3D_ACCENT_RIM", [cx, cy]);
        rim.lightType = LightType.POINT;
        rim.transform.position.setValue([cx + 680, cy + 160, -340]);
        S.safeSet(rim.lightOption, "ADBE Light Intensity", 170, "rimInt");
        S.safeSet(rim.lightOption, "ADBE Light Color", S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent), "rimCol");

        var amb = preComp.layers.addLight("LOGO3D_AMB", [cx, cy]);
        amb.lightType = LightType.AMBIENT;
        S.safeSet(amb.lightOption, "ADBE Light Intensity", 32, "ambInt");

        // Gimbal-free Orbit Null + Camera
        var pivot = preComp.layers.addNull(dur);
        pivot.name = "LOGO3D_ORBIT_PIVOT";
        pivot.threeDLayer = true;
        pivot.transform.position.setValue([cx, cy, 0]);
        var cam = preComp.layers.addCamera("LOGO3D_CAM", [cx, cy]);
        cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT;
        cam.transform.position.setValue([cx, cy, -(preComp.width * 1.38)]);
        cam.parent = pivot;

        var ry = pivot.transform.yRotation;
        ry.setValueAtTime(0, (o.startYaw !== undefined) ? o.startYaw : -38);
        ry.setValueAtTime(Math.min(dur, 1.45), (o.endYaw !== undefined) ? o.endYaw : 14);
        S.applyStudioEase(ry, "bart_left_peak");

        var host = masterComp.layers.add(preComp);
        host.name = o.name || "LOGO_3D_VECTOR_HOST";
        host.startTime = inT;
        host.inPoint = inT;
        host.outPoint = outT;
        host.motionBlur = true;
        if (o.withGlow !== false) S.applyStudioGlow(host);

        S.log("[Dept20-Logo3D] Method A (" + rendererUsed + ", " + style + ") built -> '" + host.name + "'");
        return { preComp: preComp, hostLayer: host, logoLayer: logo, orbitPivot: pivot };
    };

    // METHOD B: 2.5D Multi-Layer Z-Stack Extrusion for PNG / Raster Logos (Classic 3D Native!)
    S.Logo3D.extrudeRasterLogoZStack25D = function (comp, rasterLogoLayer, opts) {
        var o = opts || {};
        var stackCount = Math.max(8, Math.min(28, o.stackCount || 18)); // 16-20 layers recommended
        var stepZ = (o.stepZ !== undefined) ? o.stepZ : 1.6;
        var baseName = o.name || rasterLogoLayer.name || "LOGO_25D";
        var sideTintHex = o.sideShadeColor || "#1F2638"; // Dark metallic bevel edge
        var cx = rasterLogoLayer.transform.position.value[0];
        var cy = rasterLogoLayer.transform.position.value[1];
        var cz = rasterLogoLayer.threeDLayer ? rasterLogoLayer.transform.position.value[2] : 0;

        rasterLogoLayer.threeDLayer = true;
        rasterLogoLayer.motionBlur = true;
        rasterLogoLayer.name = baseName + "_FACE_00";

        // Master 3D Pivot Null controlling the entire Z-stack cleanly
        var pivot = comp.layers.addNull(comp.duration);
        pivot.name = baseName + "_ZSTACK_PIVOT";
        pivot.threeDLayer = true;
        pivot.inPoint = rasterLogoLayer.inPoint;
        pivot.outPoint = rasterLogoLayer.outPoint;
        pivot.transform.position.setValue([cx, cy, cz]);

        // Specular light sweep on Front Face only
        var sw = S.addEffect(rasterLogoLayer, "CC Light Sweep", "Logo25D_Front_Sheen");
        var swCtr = sw.property("CC Light Sweep-0001");
        if (swCtr) {
            var swT0 = rasterLogoLayer.inPoint + 0.3;
            swCtr.setValueAtTime(swT0, [comp.width * 0.2, comp.height * 0.5]);
            swCtr.setValueAtTime(swT0 + 1.0, [comp.width * 0.8, comp.height * 0.5]);
            S.applyStudioEase(swCtr, "bart_left_peak");
        }
        S.safeSet(sw, "CC Light Sweep-0002", -28, "dir");
        S.safeSet(sw, "CC Light Sweep-0004", 64, "width");
        S.safeSet(sw, "CC Light Sweep-0005", 48, "sweepInt");
        S.safeSet(sw, "CC Light Sweep-0006", 22, "edgeInt");

        rasterLogoLayer.parent = pivot;

        var sliceLayers = [];
        var frontNameEsc = rasterLogoLayer.name.replace(/"/g, "\\\"");
        for (var i = 1; i <= stackCount; i++) {
            var dup = rasterLogoLayer.duplicate();
            dup.name = baseName + "_EXTRUDE_" + (i < 10 ? "0" + i : i);
            dup.moveAfter(i === 1 ? rasterLogoLayer : sliceLayers[sliceLayers.length - 1]);
            dup.parent = pivot;
            dup.motionBlur = true;

            // Remove Light Sweep on rear slices (face-only specular!)
            var fxP = dup.property("ADBE Effect Parade");
            for (var f = fxP.numProperties; f >= 1; f--) {
                fxP.property(f).remove();
            }

            // Deterministic Z-Stack expression anchored to front face index
            dup.transform.position.expression =
                "var frontL = thisComp.layer(\"" + frontNameEsc + "\");\r" +
                "var dIdx = Math.max(1, index - frontL.index);\r" +
                "frontL.transform.position + [0, 0, dIdx * " + stepZ.toFixed(2) + "];";

            // Progressive side shading: darker deeper slices + subtle accent rim on back slice
            var depthRatio = i / stackCount;
            var tint = S.addEffect(dup, "ADBE Tint", "ZStack_Side_Shade");
            S.safeSet(tint, "ADBE Tint-0001", S.safeColor("obsidianDeep"), "mapBlack");
            S.safeSet(tint, "ADBE Tint-0002", S.safeColor(i === stackCount ? (o.backRimColor || S.tokens.palette.defaultSceneAccent) : sideTintHex), "mapWhite");
            S.safeSet(tint, "ADBE Tint-0003", Math.round(58 + depthRatio * 34), "amountTint");

            var bc = S.addEffect(dup, "ADBE Brightness & Contrast 2", "ZStack_Depth_Falloff");
            S.safeSet(bc, "ADBE Brightness & Contrast 2-0001", Math.round(-12 - depthRatio * 32), "brightness");
            S.safeSet(bc, "ADBE Brightness & Contrast 2-0002", 14, "contrast");

            sliceLayers.push(dup);
        }

        // Smooth Hero 3D Orbit Reveal on the Pivot Null
        if (o.animateOrbit !== false) {
            var t0 = rasterLogoLayer.inPoint;
            var animDur = Math.min(1.4, (rasterLogoLayer.outPoint - t0) * 0.6);
            var ry = pivot.transform.yRotation;
            ry.setValueAtTime(t0, (o.startYaw !== undefined) ? o.startYaw : -34);
            ry.setValueAtTime(t0 + animDur, (o.endYaw !== undefined) ? o.endYaw : 12);
            S.applyStudioEase(ry, "bart_left_peak");

            var rx = pivot.transform.xRotation;
            rx.setValueAtTime(t0, (o.startPitch !== undefined) ? o.startPitch : 16);
            rx.setValueAtTime(t0 + animDur, (o.endPitch !== undefined) ? o.endPitch : -4);
            S.applyStudioEase(rx, "bart_left_peak");
        }

        S.log("[Dept20-Logo3D] Method B (2.5D Z-Stack, " + stackCount + " slices x " + stepZ + "px) built on '" + baseName + "'");
        return { pivot: pivot, frontFace: rasterLogoLayer, slices: sliceLayers };
    };

    // METHOD C: a planar depth silhouette for outlined lettering / logos.
    // This is not a mesh, a raster Z-stack, or a conversion of editable Source Text.
    S.Logo3D.createVectorRepeaterDepth = function (comp, contours, opts) {
        var o = opts || {}, scope = "validate", layer = null, i, j;
        function fail(reason) { throw new Error("[Dept20 repeater] " + reason); }
        function num(value, fallback, low, high, label) {
            var n = value === undefined ? fallback : value;
            if (typeof n !== "number" || !isFinite(n) || n < low || n > high) fail(label + " must be in [" + low + ", " + high + "].");
            return n;
        }
        var copies = num(o.copies, 18, 2, 64, "copies");
        if (copies !== Math.floor(copies)) fail("copies must be an integer.");
        var dx = num(o.depthX, 12, -256, 256, "depthX"), dy = num(o.depthY, 9, -256, 256, "depthY");
        var x = num(o.x, comp.width / 2, -30000, 30000, "x"), y = num(o.y, comp.height / 2, -30000, 30000, "y");
        if (!contours || !contours.length || contours.length > 128) fail("Supply 1-128 closed Shape values in the same local coordinates (not a TextLayer).");
        for (i = 0; i < contours.length; i++) {
            var path = contours[i], verts = path && path.vertices;
            if (!path || path.closed !== true || !verts || verts.length < 3) fail("Contour " + (i + 1) + " needs a closed outline with at least three vertices.");
            for (j = 0; j < verts.length; j++) {
                if (!verts[j] || verts[j].length !== 2) fail("Contour vertex is not a 2D point.");
                num(verts[j][0], null, -1000000, 1000000, "vertex x"); num(verts[j][1], null, -1000000, 1000000, "vertex y");
            }
        }
        function get(parent, match) {
            var item = parent && parent.property(match);
            if (!item) fail("Missing " + match + " in " + scope + "; inspect this host's shape properties.");
            return item;
        }
        function add(parent, match) {
            if (!parent.canAddProperty(match)) fail("Cannot add " + match + " in " + scope + ".");
            return parent.addProperty(match);
        }
        try {
            layer = comp.layers.addShape(); layer.name = o.name || "VECTOR REPEATER DEPTH";
            layer.transform.anchorPoint.setValue([0, 0]); layer.transform.position.setValue([x, y]);
            var root = get(layer, "ADBE Root Vectors Group"), side;
            for (side = 0; side < 2; side++) {
                scope = side ? "Sidewalls" : "Face";
                var group = add(root, "ADBE Vector Group"); group.name = scope;
                var contents = get(group, "ADBE Vectors Group");
                for (i = 0; i < contours.length; i++) {
                    var c = add(contents, "ADBE Vector Shape - Group"); c.name = "Contour " + (i + 1);
                    var shape = get(c, "ADBE Vector Shape");
                    if (side) {
                        if (!shape.canSetExpression) fail("Side contour cannot follow the face.");
                        shape.expression = 'thisLayer.content("Face").content("Contour ' + (i + 1) + '").path;';
                        if (!shape.expressionEnabled || shape.expressionError) fail("Side contour expression: " + shape.expressionError);
                    } else {
                        shape.setValue(contours[i]);
                    }
                }
                var fill = add(contents, "ADBE Vector Graphic - Fill");
                get(fill, "ADBE Vector Fill Rule").setValue(2); // even/odd: nested glyph counters stay holes
                var color = get(fill, "ADBE Vector Fill Color");
                var rgb = S.safeColor(side ? (o.sideColor || "#394665") : (o.faceColor || "offWhite"));
                color.setValue(color.value.length === 4 ? [rgb[0], rgb[1], rgb[2], 1] : rgb);
                if (side) {
                    var repeater = add(contents, "ADBE Vector Filter - Repeater");
                    get(repeater, "ADBE Vector Repeater Copies").setValue(copies);
                    var tr = get(repeater, "ADBE Vector Repeater Transform");
                    get(tr, "ADBE Vector Repeater Position").setValue([dx / (copies - 1), dy / (copies - 1)]);
                }
            }
            // Reacquire after adding indexed siblings: AE invalidates earlier handles.
            return { layer: layer, face: root.property("Face"), sidewalls: root.property("Sidewalls") };
        } catch (e) {
            if (layer) layer.remove();
            fail("Failed in " + scope + ": " + e);
        }
    };

})(AEStudio);
