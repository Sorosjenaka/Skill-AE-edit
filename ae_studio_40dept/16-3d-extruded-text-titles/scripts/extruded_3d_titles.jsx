// ============================================================================
// AE_STUDIO_40DEPT — Department 16: True 3D Extruded Text & Titles
// DNA: SonduckFilm (eoBEBx1PbS4, Z8uFxVDFsAY), STUDIO.X (rTI7nu1bUMA)
//
// MANDATORY ARCHITECTURAL PATTERN — PRE-COMP ISOLATION:
//   Builds the extruded 3D text inside an isolated Pre-Comp using
//   `comp.renderer = "ADBE Advanced 3d"` (fallback `"ADBE Picasso"` / C4D)
//   with `ADBE Extrsn Depth`, `ADBE Bevel Styles`, `ADBE Bevel Depth`,
//   3-Point Specular Lights + 3D Orbit Camera, then drops that Pre-Comp into
//   the Master Comp (`Classic 3D`) so Layer #1 16-bit Multi-Glow, Grain,
//   Vignette, and 2D/3D adjustment effects keep working with ZERO breakage!
// ============================================================================

(function (S) {
    S.Text3D = {};

    function _setAdvanced3DRenderer(comp) {
        var preferred = ["ADBE Advanced 3d", "ADBE Picasso", "ADBE Ernst"];
        var available = comp.renderers || [];
        for (var i = 0; i < preferred.length; i++) {
            for (var j = 0; j < available.length; j++) {
                if (available[j] === preferred[i]) {
                    comp.renderer = preferred[i];
                    return preferred[i];
                }
            }
        }
        return comp.renderer;
    }

    // Create True 3D Extruded Title via Pre-Comp Isolation
    S.Text3D.createExtruded3DTitle = function (masterComp, textStr, opts) {
        var o = opts || {};
        var cleanTxt = S.sanitizeStudioText(textStr || "STUDIO 3D");
        var dur = (o.duration !== undefined) ? o.duration : Math.max(2.0, (o.outPoint || masterComp.duration) - (o.inPoint || 0));
        var inT = (o.inPoint !== undefined) ? o.inPoint : 0;
        var outT = (o.outPoint !== undefined) ? o.outPoint : (inT + dur);
        var compName = (o.name || "PRECOMP_3D_TITLE") + "_ADV3D";

        // 1. Isolated Advanced 3D Pre-Comp (16-bit inherited from project)
        var preComp = app.project.items.addComp(
            compName,
            o.width || masterComp.width,
            o.height || masterComp.height,
            1.0,
            dur,
            masterComp.frameRate
        );
        var chosenRenderer = _setAdvanced3DRenderer(preComp);
        preComp.motionBlur = true;
        preComp.shutterAngle = 180;

        var cx = preComp.width * 0.5;
        var cy = preComp.height * 0.5;

        // 2. Extruded 3D Text Layer
        var txt = preComp.layers.addText(cleanTxt);
        txt.name = "HERO_3D_EXTRUDED_TEXT";
        txt.threeDLayer = true;
        txt.motionBlur = true;

        var tp = txt.property("ADBE Text Properties").property("ADBE Text Document");
        var doc = tp.value;
        doc.font = o.font || S.tokens.typography.display.black; // Poppins-Black
        doc.fontSize = o.fontSize || 156;
        doc.tracking = (o.tracking !== undefined) ? o.tracking : -36;
        doc.fillColor = S.safeColor(o.faceColor || "offWhite");
        doc.justification = ParagraphJustification.CENTER_JUSTIFY;
        tp.setValue(doc);
        S.centerAnchorToRect(txt, 0.1);
        txt.transform.position.setValue([cx, cy, 0]);

        // Geometry Options: Extrusion Depth + Convex Bevel (SonduckFilm Z8uFxVDFsAY)
        var geo = txt.property("ADBE Extrsn Options Group");
        if (geo) {
            S.safeSet(geo, "ADBE Bevel Styles", (o.bevelStyle !== undefined) ? o.bevelStyle : 2, "convexBevel"); // 1=Angular,2=Concave,3=Convex
            S.safeSet(geo, "ADBE Bevel Depth", (o.bevelDepth !== undefined) ? o.bevelDepth : 6, "bevelDepth");
            S.safeSet(geo, "ADBE Extrsn Depth", (o.extrusionDepth !== undefined) ? o.extrusionDepth : 46, "extrusionDepth");
        }

        // Material Options: Metallic specular surface catching key/rim spotlights
        var mat = txt.property("ADBE Material Options Group");
        if (mat) {
            S.safeSet(mat, "ADBE Casts Shadows", 1, "castsShadows");
            S.safeSet(mat, "ADBE Accepts Lights", 1, "acceptsLights");
            S.safeSet(mat, "ADBE Ambient Coefficient", 24, "ambient");
            S.safeSet(mat, "ADBE Diffuse Coefficient", 62, "diffuse");
            S.safeSet(mat, "ADBE Specular Coefficient", 88, "specular");
            S.safeSet(mat, "ADBE Shininess Coefficient", 74, "shininess");
            S.safeSet(mat, "ADBE Metal Coefficient", (o.metal !== undefined) ? o.metal : 85, "metal");
        }

        // Side / Bevel Accent Color via Text Animator -> Side Fill Color
        if (o.sideColor || o.bevelColor) {
            var cAnim = txt.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
            cAnim.name = "3D_Side_Bevel_Color";
            var cProps = cAnim.property("ADBE Text Animator Properties");
            if (o.sideColor) {
                try {
                    cProps.addProperty("ADBE Text Side Fill Color").setValue(S.safeColor(o.sideColor));
                } catch (e) {}
            }
            if (o.bevelColor) {
                try {
                    cProps.addProperty("ADBE Text Bevel Fill Color").setValue(S.safeColor(o.bevelColor));
                } catch (e) {}
            }
        }

        // 3. 3-Point Studio Lighting (Key Spot + Accent Rim Spot + Soft Ambient Fill)
        var keyLight = preComp.layers.addLight("STUDIO_3D_KEY_SPOT", [cx, cy]);
        keyLight.lightType = LightType.SPOT;
        keyLight.transform.position.setValue([cx - 620, cy - 480, -1100]);
        keyLight.transform.pointOfInterest.setValue([cx, cy, 0]);
        S.safeSet(keyLight.lightOption, "ADBE Light Intensity", 145, "keyIntensity");
        S.safeSet(keyLight.lightOption, "ADBE Light Color", S.safeColor("offWhite"), "keyColor");
        S.safeSet(keyLight.lightOption, "ADBE Light Cone Angle", 78, "keyCone");
        S.safeSet(keyLight.lightOption, "ADBE Light Cone Feather 2", 65, "keyFeather");

        var rimLight = preComp.layers.addLight("STUDIO_3D_ACCENT_RIM", [cx, cy]);
        rimLight.lightType = LightType.POINT;
        rimLight.transform.position.setValue([cx + 760, cy + 220, -420]);
        S.safeSet(rimLight.lightOption, "ADBE Light Intensity", 165, "rimIntensity");
        S.safeSet(rimLight.lightOption, "ADBE Light Color", S.safeColor(o.accentColor || S.tokens.palette.defaultSceneAccent), "rimColor");

        var ambLight = preComp.layers.addLight("STUDIO_3D_AMBIENT_FILL", [cx, cy]);
        ambLight.lightType = LightType.AMBIENT;
        S.safeSet(ambLight.lightOption, "ADBE Light Intensity", 34, "ambIntensity");
        S.safeSet(ambLight.lightOption, "ADBE Light Color", S.safeColor("slateSecondary"), "ambColor");

        // 4. Dedicated Orbit Null + 50mm Camera inside Pre-Comp
        var orbitNull = preComp.layers.addNull(dur);
        orbitNull.name = "CAM_3D_TITLE_ORBIT";
        orbitNull.threeDLayer = true;
        orbitNull.transform.position.setValue([cx, cy, 0]);

        var cam = preComp.layers.addCamera("TITLE_3D_CAM", [cx, cy]);
        cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT;
        var zoomVal = preComp.width * 1.388;
        cam.transform.position.setValue([cx, cy, -zoomVal]);
        cam.parent = orbitNull;

        // Smooth 3D Hero Entrance & Orbit
        var startY = (o.startOrbitY !== undefined) ? o.startOrbitY : -28;
        var endY = (o.endOrbitY !== undefined) ? o.endOrbitY : 10;
        var startX = (o.startOrbitX !== undefined) ? o.startOrbitX : 14;
        var endX = (o.endOrbitX !== undefined) ? o.endOrbitX : -4;

        var ry = orbitNull.transform.yRotation;
        ry.setValueAtTime(0, startY);
        ry.setValueAtTime(Math.min(dur, 1.35), endY);
        if (dur > 1.6) {
            ry.setValueAtTime(dur, endY + 6);
        }
        S.applyStudioEase(ry, "bart_left_peak");

        var rx = orbitNull.transform.xRotation;
        rx.setValueAtTime(0, startX);
        rx.setValueAtTime(Math.min(dur, 1.35), endX);
        S.applyStudioEase(rx, "bart_left_peak");

        var sc = txt.transform.scale;
        sc.setValueAtTime(0, [84, 84, 84]);
        sc.setValueAtTime(Math.min(dur, 0.95), [100, 100, 100]);
        S.applyStudioEase(sc, "bart_left_peak");

        // 5. Insert Isolated Pre-Comp into Master Comp (Classic 3D!) so Glow/Grain/Blend modes work 100%!
        var hostLayer = masterComp.layers.add(preComp);
        hostLayer.name = o.name || "HERO_3D_TITLE_HOST";
        hostLayer.startTime = inT;
        hostLayer.inPoint = inT;
        hostLayer.outPoint = outT;
        hostLayer.motionBlur = true;
        if (o.x !== undefined || o.y !== undefined) {
            hostLayer.transform.position.setValue([
                (o.x !== undefined) ? o.x : masterComp.width * 0.5,
                (o.y !== undefined) ? o.y : masterComp.height * S.tokens.safeLayout.opticalCenterYRatio
            ]);
        }
        if (o.withGlow !== false) {
            S.applyStudioGlow(hostLayer);
        }

        S.log("[Dept16-Text3D] Built isolated '" + chosenRenderer + "' 3D Extruded Title '" + cleanTxt + "' -> Master Comp host layer");
        return { preComp: preComp, hostLayer: hostLayer, textLayer: txt, orbitNull: orbitNull, camera: cam };
    };

})(AEStudio);
