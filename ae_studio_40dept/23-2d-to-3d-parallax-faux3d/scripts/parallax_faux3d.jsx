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


    // Prepare shot in a new centered, perpendicular camera. Do not call on a comp
    // with an existing camera or preanimated/parented plates: those need a matchmove.
    S.ParallaxFaux3D.bakeMultiplaneCamera = function (comp, planes, opts) {
        var o = opts || {};
        var d = o.zoomPx === undefined && comp ? comp.width * 1.388 : o.zoomPx;
        var start = o.start === undefined ? 0 : o.start;
        var end = o.end === undefined && comp ? comp.duration : o.end;
        var delta = o.cameraDelta === undefined ? [0, 0, 0] : o.cameraDelta;
        var i, j, dx, dy, dz, l, tr, v, s, a, snapshot = [], nearestZ = Infinity;
        function number(n) { return typeof n === "number" && isFinite(n); }
        function plain(p) { return p && !p.numKeys && !p.expression && !p.dimensionsSeparated; }
        if (!comp || !comp.layers || !comp.layers.addCamera || !planes || planes.length < 2 ||
                !number(d) || d <= 0 || !number(start) || !number(end) || start < 0 ||
                end > comp.duration || end - start < comp.frameDuration - 0.000001 ||
                !delta || delta.length !== 3 || !number(delta[0]) || !number(delta[1]) || !number(delta[2])) {
            throw new Error("[Dept23] Provide two or more still planes, a positive zoom and a valid camera time range.");
        }
        if (comp.activeCamera) throw new Error("[Dept23] The comp already has a camera.");
        for (i = 1; i <= comp.numLayers; i++) {
            if (comp.layer(i).matchName === "ADBE Camera Layer") throw new Error("[Dept23] The comp already has a camera.");
        }
        for (i = 0; i < planes.length; i++) {
            a = planes[i];
            l = a && a.layer;
            if (!l || l.containingComp !== comp || l.locked || l.parent || l.threeDLayer ||
                    l.enabled === false || l.nullLayer || l.adjustmentLayer || l.collapseTransformation ||
                    l.inPoint > start || l.outPoint < end || !number(a.z) || d + a.z < d * 0.15) {
                throw new Error("[Dept23] Duplicate/flatten into clean static 2D plates and supply visible Z depths.");
            }
            for (j = 0; j < snapshot.length; j++) {
                if (snapshot[j].layer === l) throw new Error("[Dept23] A plate may only be used once.");
            }
            tr = l.transform;
            if (!tr || !plain(tr.position) || !plain(tr.scale) || !plain(tr.anchorPoint) || !plain(tr.rotation)) {
                throw new Error("[Dept23] Bake or flatten plate transforms before projection.");
            }
            v = tr.position.value;
            s = tr.scale.value;
            if (!v || v.length !== 2 || !s || s.length !== 2 ||
                    !number(v[0]) || !number(v[1]) || !number(s[0]) || !number(s[1])) {
                throw new Error("[Dept23] This operation requires 2D position and scale.");
            }
            snapshot.push({ layer: l, position: [v[0], v[1]], scale: [s[0], s[1]], motionBlur: l.motionBlur });
            nearestZ = Math.min(nearestZ, a.z);
        }
        dx = delta[0]; dy = delta[1]; dz = delta[2];
        if (d + nearestZ - dz < d * 0.15) throw new Error("[Dept23] The camera move crosses or approaches the nearest plate.");
        var cx = comp.width / 2, cy = comp.height / 2, camera = null, result;
        try {
            camera = comp.layers.addCamera(o.name || "PARALLAX_PROJECTION", [cx, cy]);
            camera.autoOrient = AutoOrientType.NO_AUTO_ORIENT;
            camera.inPoint = start;
            camera.outPoint = comp.duration;
            var zoom = camera.property("ADBE Camera Options Group").property("ADBE Camera Zoom");
            zoom.setValue(d);
            var pos = camera.transform.position;
            pos.setValueAtTime(start, [cx, cy, -d]);
            pos.setValueAtTime(end, [cx + dx, cy + dy, -d + dz]);
            if (S.applyStudioEase) S.applyStudioEase(pos, "gentle");
            // No blur/effects during projection; preserve the original plate coverage at the first pose.
            result = S.ParallaxFaux3D.build25DParallaxScene(comp, planes, { cameraZoomPx: d, autoDepthBlur: false });
            for (i = 0; i < snapshot.length; i++) {
                snapshot[i].layer.motionBlur = snapshot[i].motionBlur;
            }
        } catch (err) {
            if (camera) { try { camera.remove(); } catch (ignored) {} }
            for (i = 0; i < snapshot.length; i++) {
                var saved = snapshot[i];
                try {
                    saved.layer.threeDLayer = false;
                    saved.layer.transform.position.setValue(saved.position);
                    saved.layer.transform.scale.setValue(saved.scale);
                    saved.layer.motionBlur = saved.motionBlur;
                } catch (ignoredRestore) {}
            }
            throw err;
        }
        return { camera: camera, planes: result, frameOffset: [cx, cy], zoom: d };
    };

})(AEStudio);
