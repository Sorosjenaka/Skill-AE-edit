// ============================================================================
// AE_STUDIO_40DEPT — Department 23: 2.5D Photo Parallax & Faux-3D Curvature
// DNA: SonduckFilm (bj28UpR_5Wc, 2bi5YcnOGkA), Bart_VFX (TWoTymvwM4Q)
//
// Provides:
//   - build25DParallaxScene(): Auto-compensating 2.5D photo/cutout projection!
//     Distributes [BG, Midground, Subject, Foreground] layers across Z-depth
//     while mathematically scaling each layer by `(camDist + Z) / camDist` so
//     initial screen framing stays 100% IDENTICAL while creating dramatic real
//     camera parallax on pan/push!
//   - applyCurvedCylinderWrap(): Native `CC Cylinder` curved 3D ribbon/wall
//     carousel (Apple-style curved display or spinning 3D kinetic band).
//   - applyFaux3DSphereOrb(): Native `CC Sphere` 3D rotating globe/orb with
//     synchronized studio specular lighting & ambient reflection.
//   - create3DReflectiveFloorPlane(): 90-degree tilted 3D studio floor plane
//     (DNA: SonduckFilm 2bi5YcnOGkA @ 31s) catching 3D spotlights & shadows.
// ============================================================================

(function (S) {
    S.ParallaxFaux3D = {};

    // 1. Scale-Compensated 2.5D Parallax Multi-Plane Rig (Zero framing distortion!)
    // planes: [{ layer, z: 900 }, { layer, z: 250 }, { layer, z: 0 }, { layer, z: -260 }]
    S.ParallaxFaux3D.build25DParallaxScene = function (comp, planes, opts) {
        var o = opts || {};
        var camDist = (o.cameraZoomPx !== undefined) ? o.cameraZoomPx : (comp.width * 1.388);
        var cx = comp.width * 0.5;
        var cy = comp.height * 0.5;

        var placed = [];
        for (var i = 0; i < planes.length; i++) {
            var item = planes[i];
            var lyr = item.layer;
            var z = (item.z !== undefined) ? item.z : 0;
            lyr.threeDLayer = true;
            lyr.motionBlur = true;

            // Exact perspective scale compensation so composition matches original 2D layout at t=0
            var factor = Math.max(0.15, (camDist + z) / camDist);
            var curSc = lyr.transform.scale.value;
            var curPos = lyr.transform.position.value;
            var newX = cx + (curPos[0] - cx) * factor;
            var newY = cy + (curPos[1] - cy) * factor;
            lyr.transform.position.setValue([newX, newY, z]);
            lyr.transform.scale.setValue([curSc[0] * factor, curSc[1] * factor, curSc[2] * factor]);

            // Subtle atmospheric depth blur on far BG / close FG planes
            if (o.autoDepthBlur !== false && Math.abs(z) >= 240) {
                var blurAmt = Math.min(22, Math.round(Math.abs(z) / 55));
                var gb = S.addEffect(lyr, "ADBE Gaussian Blur 2", "Parallax_Depth_Blur");
                S.safeSet(gb, "ADBE Gaussian Blur 2-0001", blurAmt, "blur");
                S.safeSet(gb, "ADBE Gaussian Blur 2-0003", 1, "repeatEdgePixels");
            }
            placed.push({ layer: lyr, z: z, scaleFactor: factor });
        }
        S.log("[Dept23-ParallaxFaux3D] Built scale-compensated 2.5D Parallax Scene across " + placed.length + " Z-planes");
        return placed;
    };

    // 2. Curved 3D Cylinder Band / Display Wall (CC Cylinder — SonduckFilm bj28UpR_5Wc)
    S.ParallaxFaux3D.applyCurvedCylinderWrap = function (layer, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : layer.inPoint;
        var t1 = (o.endTime !== undefined) ? o.endTime : layer.outPoint;
        var cyl = S.addEffect(layer, "CC Cylinder", "Faux3D_Curved_Cylinder");
        S.safeSet(cyl, "CC Cylinder-0001", o.radius || 320, "radius");
        S.safeSet(cyl, "CC Cylinder-0003", o.renderMode || 1, "renderFull"); // 1=Full, 2=Outside, 3=Inside
        S.safeSet(cyl, "CC Cylinder-0005", o.tiltX || 12, "rotX");
        S.safeSet(cyl, "CC Cylinder-0007", o.tiltZ || -6, "rotZ");

        var rotY = cyl.property("CC Cylinder-0006");
        if (rotY) {
            rotY.setValueAtTime(t0, (o.startRotY !== undefined) ? o.startRotY : -45);
            rotY.setValueAtTime(t1, (o.endRotY !== undefined) ? o.endRotY : 135);
            S.applyStudioEase(rotY, o.ease || "gentle");
        }

        // Studio specular shading on curved surface
        S.safeSet(cyl, "CC Cylinder-0011", 110, "lightIntensity");
        S.safeSet(cyl, "CC Cylinder-0014", 35, "ambient");
        S.safeSet(cyl, "CC Cylinder-0015", 72, "diffuse");
        S.safeSet(cyl, "CC Cylinder-0016", 45, "specular");

        S.log("[Dept23-ParallaxFaux3D] Applied CC Cylinder 3D curved wrap on '" + layer.name + "'");
        return cyl;
    };

    // 3. Faux-3D Rotating Sphere / Globe / Glass Orb (CC Sphere)
    S.ParallaxFaux3D.applyFaux3DSphereOrb = function (layer, opts) {
        var o = opts || {};
        var t0 = (o.startTime !== undefined) ? o.startTime : layer.inPoint;
        var t1 = (o.endTime !== undefined) ? o.endTime : layer.outPoint;
        var sph = S.addEffect(layer, "CC Sphere", "Faux3D_Sphere_Orb");
        S.safeSet(sph, "CC Sphere-0002", o.radius || 280, "radius");
        S.safeSet(sph, "CC Sphere-0004", o.tiltX || -14, "rotX");
        S.safeSet(sph, "CC Sphere-0006", o.tiltZ || 8, "rotZ");

        var rotY = sph.property("CC Sphere-0005");
        if (rotY) {
            rotY.setValueAtTime(t0, o.startRotY || 0);
            rotY.setValueAtTime(t1, (o.endRotY !== undefined) ? o.endRotY : 180);
            S.applyStudioEase(rotY, o.ease || "gentle");
        }

        S.safeSet(sph, "CC Sphere-0008", 125, "lightIntensity");
        S.safeSet(sph, "CC Sphere-0010", 45, "lightHeight");
        S.safeSet(sph, "CC Sphere-0011", -35, "lightDirection");
        S.safeSet(sph, "CC Sphere-0013", 28, "ambient");
        S.safeSet(sph, "CC Sphere-0014", 70, "diffuse");
        S.safeSet(sph, "CC Sphere-0015", 65, "specular");
        S.safeSet(sph, "CC Sphere-0016", 0.25, "roughness");

        S.log("[Dept23-ParallaxFaux3D] Applied CC Sphere faux-3D orb on '" + layer.name + "'");
        return sph;
    };

    // 4. 3D Studio Floor Plane (90deg X-Rotation catching real 3D spotlights & shadows)
    S.ParallaxFaux3D.create3DReflectiveFloorPlane = function (comp, opts) {
        var o = opts || {};
        var fl = comp.layers.addSolid(
            S.safeColor(o.color || "obsidianSurface"),
            o.name || "STUDIO_3D_FLOOR_PLANE",
            o.width || 4200,
            o.height || 4200,
            1.0,
            comp.duration
        );
        fl.threeDLayer = true;
        fl.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
        fl.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        fl.transform.xRotation.setValue(90);
        fl.transform.position.setValue([comp.width * 0.5, (o.floorY !== undefined) ? o.floorY : (comp.height * 0.78), 0]);

        var mat = fl.property("ADBE Material Options Group");
        if (mat) {
            S.safeSet(mat, "ADBE Accepts Shadows", 1, "acceptsShadows");
            S.safeSet(mat, "ADBE Accepts Lights", 1, "acceptsLights");
            S.safeSet(mat, "ADBE Specular Coefficient", 42, "specular");
            S.safeSet(mat, "ADBE Shininess Coefficient", 38, "shininess");
        }
        return fl;
    };

})(AEStudio);
