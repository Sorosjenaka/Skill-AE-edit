// ============================================================================
// AE_STUDIO_40DEPT — Department 10: 3D Rotation, Orbit & Gimbal Rig
// DNA: Bart_VFX (sebd9Y_g3g4), jayd3nfx (mR06jj5yH8s), STUDIO.X (4A91LROnEVQ)
//
// Provides:
//   - createGimbalFreeOrbitRig(): Nested Yaw(Y) -> Pitch(X) -> Roll(Z) 3D Nulls
//     eliminating Euler gimbal lock during complex multi-axis 3D hero rotations.
//   - applyHero3DFlip(): Clean 180deg / 360deg Y or X flip with optional split-card
//     backface visibility expression (zero reverse-text bleeding).
//   - applyIsometricHeroTilt(): Designer 3D isometric resting angle + hover drift.
//   - build3DCarouselRing(): Plugin-free cylindrical 3D UI card carousel orbiting
//     around a shared center pivot with automatic auto-orient / facing lock.
// ============================================================================

(function (S) {
    S.Orbit3D = {};

    function _ensure3D(layer) {
        if (!layer.threeDLayer) layer.threeDLayer = true;
    }

    // 1. Gimbal-Lock-Free 3-Axis Orbit Pivot Rig (Yaw -> Pitch -> Roll)
    S.Orbit3D.createGimbalFreeOrbitRig = function (comp, opts) {
        var o = opts || {};
        var namePrefix = o.name || "ORBIT_GIMBAL";
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;
        var cz = (o.z !== undefined) ? o.z : 0;
        var inT = (o.inPoint !== undefined) ? o.inPoint : 0;
        var outT = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        var yawNull = comp.layers.addNull(comp.duration);
        yawNull.name = namePrefix + "_01_YAW_Y";
        yawNull.threeDLayer = true;
        yawNull.inPoint = inT;
        yawNull.outPoint = outT;
        yawNull.transform.position.setValue([cx, cy, cz]);

        var pitchNull = comp.layers.addNull(comp.duration);
        pitchNull.name = namePrefix + "_02_PITCH_X";
        pitchNull.threeDLayer = true;
        pitchNull.inPoint = inT;
        pitchNull.outPoint = outT;
        pitchNull.transform.position.setValue([cx, cy, cz]);
        pitchNull.parent = yawNull;

        var rollNull = comp.layers.addNull(comp.duration);
        rollNull.name = namePrefix + "_03_ROLL_Z";
        rollNull.threeDLayer = true;
        rollNull.inPoint = inT;
        rollNull.outPoint = outT;
        rollNull.transform.position.setValue([cx, cy, cz]);
        rollNull.parent = pitchNull;

        if (o.targetLayer) {
            _ensure3D(o.targetLayer);
            o.targetLayer.parent = rollNull;
        }

        S.log("[Dept10-Orbit3D] Created gimbal-free 3-axis orbit rig: " + namePrefix);
        return {
            yawNull: yawNull,
            pitchNull: pitchNull,
            rollNull: rollNull,
            attach: function (lyr) {
                _ensure3D(lyr);
                lyr.parent = rollNull;
                return lyr;
            },
            animateOrbit: function (tStart, tEnd, angles, easePreset) {
                var a = angles || {};
                var ez = easePreset || "studio";
                if (a.yaw !== undefined) {
                    var ry = yawNull.transform.yRotation;
                    var curY = ry.valueAtTime(tStart, false);
                    ry.setValueAtTime(tStart, curY);
                    ry.setValueAtTime(tEnd, curY + a.yaw);
                    S.applyStudioEase(ry, ez);
                }
                if (a.pitch !== undefined) {
                    var rx = pitchNull.transform.xRotation;
                    var curX = rx.valueAtTime(tStart, false);
                    rx.setValueAtTime(tStart, curX);
                    rx.setValueAtTime(tEnd, curX + a.pitch);
                    S.applyStudioEase(rx, ez);
                }
                if (a.roll !== undefined) {
                    var rz = rollNull.transform.zRotation;
                    var curZ = rz.valueAtTime(tStart, false);
                    rz.setValueAtTime(tStart, curZ);
                    rz.setValueAtTime(tEnd, curZ + a.roll);
                    S.applyStudioEase(rz, ez);
                }
                if (a.pushZ !== undefined) {
                    var p = yawNull.transform.position;
                    var cp = p.valueAtTime(tStart, false);
                    p.setValueAtTime(tStart, cp);
                    p.setValueAtTime(tEnd, [cp[0], cp[1], cp[2] + a.pushZ]);
                    S.applyStudioEase(p, ez);
                }
            }
        };
    };

    // 2. Clean 180deg / 360deg 3D Card/Subject Flip (with Backface Culling Expression)
    S.Orbit3D.applyHero3DFlip = function (comp, frontLayer, opts) {
        var o = opts || {};
        var axis = (o.axis || "Y").toUpperCase();
        var deg = (o.degrees !== undefined) ? o.degrees : 180;
        var tStart = (o.startTime !== undefined) ? o.startTime : frontLayer.inPoint;
        var dur = (o.duration !== undefined) ? o.duration : 0.72;
        var tEnd = tStart + dur;
        var easeName = o.ease || "bart_mid_whip";

        _ensure3D(frontLayer);
        frontLayer.motionBlur = true;

        var rig = S.Orbit3D.createGimbalFreeOrbitRig(comp, {
            name: (o.name || "HERO_FLIP") + "_PIVOT",
            x: frontLayer.transform.position.value[0],
            y: frontLayer.transform.position.value[1],
            z: frontLayer.transform.position.value[2],
            inPoint: frontLayer.inPoint,
            outPoint: frontLayer.outPoint
        });
        frontLayer.parent = rig.rollNull;

        // Optional backface layer (e.g., flip from Card A to Card B cleanly at 90deg)
        if (o.backLayer) {
            _ensure3D(o.backLayer);
            o.backLayer.motionBlur = true;
            o.backLayer.transform.position.setValue(frontLayer.transform.position.value);
            o.backLayer.parent = rig.rollNull;
            if (axis === "X") {
                o.backLayer.transform.xRotation.setValue(180);
            } else {
                o.backLayer.transform.yRotation.setValue(180);
            }
            // Camera-facing backface culling expression (standard AE 3D vector dot product)
            var cullExpr =
                "if (toCompVec([0, 0, 1])[2] > 0) { value; } else { 0; }";
            frontLayer.transform.opacity.expression = cullExpr;
            o.backLayer.transform.opacity.expression = cullExpr;
        }

        // Slight Z-lift at midpoint so rotating edges never clip background plane
        var liftZ = (o.liftZ !== undefined) ? o.liftZ : -140;
        var pProp = rig.yawNull.transform.position;
        var baseP = pProp.valueAtTime(tStart, false);
        pProp.setValueAtTime(tStart, baseP);
        pProp.setValueAtTime(tStart + dur * 0.45, [baseP[0], baseP[1], baseP[2] + liftZ]);
        pProp.setValueAtTime(tEnd, baseP);
        S.applyStudioEase(pProp, "studio");

        if (axis === "X") {
            rig.animateOrbit(tStart, tEnd, { pitch: deg }, easeName);
        } else if (axis === "Z") {
            rig.animateOrbit(tStart, tEnd, { roll: deg }, easeName);
        } else {
            rig.animateOrbit(tStart, tEnd, { yaw: deg }, easeName);
        }

        S.log("[Dept10-Orbit3D] Applied " + deg + "deg " + axis + "-flip on '" + frontLayer.name + "'");
        return rig;
    };

    // 3. Designer Isometric Hero Tilt + Organic Float (Bart_VFX / Apple Presentation)
    S.Orbit3D.applyIsometricHeroTilt = function (layer, opts) {
        var o = opts || {};
        _ensure3D(layer);
        layer.motionBlur = true;

        var t0 = (o.startTime !== undefined) ? o.startTime : layer.inPoint;
        var dur = (o.duration !== undefined) ? o.duration : 0.85;
        var tiltX = (o.tiltX !== undefined) ? o.tiltX : 18;
        var tiltY = (o.tiltY !== undefined) ? o.tiltY : -24;
        var tiltZ = (o.tiltZ !== undefined) ? o.tiltZ : 6;
        var fromFlat = (o.fromFlat !== undefined) ? o.fromFlat : true;

        var rx = layer.transform.xRotation;
        var ry = layer.transform.yRotation;
        var rz = layer.transform.zRotation;

        if (fromFlat) {
            rx.setValueAtTime(t0, 0);
            rx.setValueAtTime(t0 + dur, tiltX);
            ry.setValueAtTime(t0, 0);
            ry.setValueAtTime(t0 + dur, tiltY);
            rz.setValueAtTime(t0, 0);
            rz.setValueAtTime(t0 + dur, tiltZ);
            S.applyStudioEase(rx, "bart_left_peak");
            S.applyStudioEase(ry, "bart_left_peak");
            S.applyStudioEase(rz, "bart_left_peak");
        } else {
            rx.setValue(tiltX);
            ry.setValue(tiltY);
            rz.setValue(tiltZ);
        }

        if (o.organicFloat !== false) {
            var floatAmp = (o.floatAmp !== undefined) ? o.floatAmp : 1.4;
            var floatFreq = (o.floatFreq !== undefined) ? o.floatFreq : 0.45;
            ry.expression = "value + Math.sin(time * " + (floatFreq * 2 * Math.PI).toFixed(3) + ") * " + floatAmp + ";";
            rx.expression = "value + Math.cos(time * " + (floatFreq * 1.6 * Math.PI).toFixed(3) + ") * " + (floatAmp * 0.65).toFixed(2) + ";";
        }

        S.log("[Dept10-Orbit3D] Applied Isometric Hero Tilt (" + tiltX + "," + tiltY + "," + tiltZ + ") on '" + layer.name + "'");
        return layer;
    };

    // 4. Native 3D Carousel Ring (DNA: STUDIO.X 4A91LROnEVQ — Zero Plugins!)
    S.Orbit3D.build3DCarouselRing = function (comp, itemLayers, opts) {
        var o = opts || {};
        if (!itemLayers || itemLayers.length < 2) {
            throw new Error("[Dept10-Orbit3D] build3DCarouselRing requires >= 2 layers.");
        }
        var count = itemLayers.length;
        var radius = (o.radius !== undefined) ? o.radius : 760;
        var cx = (o.x !== undefined) ? o.x : comp.width * 0.5;
        var cy = (o.y !== undefined) ? o.y : comp.height * 0.5;
        var cz = (o.z !== undefined) ? o.z : 120;
        var faceCamera = (o.faceCamera !== undefined) ? o.faceCamera : true;

        var rig = S.Orbit3D.createGimbalFreeOrbitRig(comp, {
            name: o.name || "CAROUSEL_3D_RING",
            x: cx,
            y: cy,
            z: cz,
            inPoint: (o.inPoint !== undefined) ? o.inPoint : 0,
            outPoint: (o.outPoint !== undefined) ? o.outPoint : comp.duration
        });

        for (var i = 0; i < count; i++) {
            var lyr = itemLayers[i];
            _ensure3D(lyr);
            lyr.motionBlur = true;
            var angleDeg = (360.0 / count) * i;
            var rad = angleDeg * Math.PI / 180.0;
            var lx = cx + Math.sin(rad) * radius;
            var lz = cz - Math.cos(rad) * radius;
            lyr.transform.position.setValue([lx, cy, lz]);
            if (faceCamera) {
                // Counter-rotate Y continuously so card stays readable toward viewer
                lyr.transform.yRotation.expression = "-thisComp.layer(\"" + rig.yawNull.name + "\").transform.yRotation;";
            } else {
                // Outward-facing cylinder tangent
                lyr.transform.yRotation.setValue(-angleDeg);
            }
            lyr.parent = rig.rollNull;
        }

        // Optional stepped rotation showcase across carousel items
        if (o.stepTimes && o.stepTimes.length >= 2) {
            var yRot = rig.yawNull.transform.yRotation;
            var stepDeg = 360.0 / count;
            for (var s = 0; s < o.stepTimes.length; s++) {
                yRot.setValueAtTime(o.stepTimes[s], s * stepDeg);
            }
            S.applyStudioEase(yRot, o.ease || "studio");
        } else if (o.spinDegrees !== undefined) {
            var t0 = (o.inPoint !== undefined) ? o.inPoint : 0;
            var t1 = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
            rig.animateOrbit(t0, t1, { yaw: o.spinDegrees, pitch: o.tiltX || -8 }, o.ease || "gentle");
        }

        S.log("[Dept10-Orbit3D] Built 3D Carousel Ring with " + count + " layers (radius=" + radius + "px)");
        return rig;
    };

})(AEStudio);
