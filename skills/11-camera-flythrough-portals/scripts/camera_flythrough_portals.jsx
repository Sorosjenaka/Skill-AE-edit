// ============================================================================
// AE_STUDIO_40DEPT — Department 11: Camera Fly-Through, Portals & DOF Rack-Focus
// DNA: STUDIO.X (QiZX4yIWCW0), jayd3nfx (vcLa0U63l3s), SonduckFilm (gHbSaVMf7QA)
//
// Provides:
//   - executeZPortalFlyThrough(): Flies a 3D Camera Rig directly through an
//     opening in a hero text/logo/UI portal frame (passing behind camera Z)
//     with automatic opacity fade-out right before the near clip plane!
//   - applyDollyZoomVertigo(): True Hitchcock/cinematic Dolly-Zoom syncing
//     Camera Z movement with inverse Camera Zoom (focal length) so the hero
//     stays constant size while background perspective warps dramatically!
//   - animate3DDOFRackFocus(): Smooth optical Depth-of-Field rack-focus pulling
//     Focus Distance from foreground layer Z to background hero layer Z.
// ============================================================================

(function (S) {
    S.CameraPortals = {};

    // 1. Z-Portal Fly-Through (Camera passes cleanly through Text/Logo/UI Frame)
    S.CameraPortals.executeZPortalFlyThrough = function (comp, rig, portalLayer, targetLayer, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 1.15;
        var tEnd = tStart + dur;
        var portalZ = portalLayer.threeDLayer ? portalLayer.transform.position.value[2] : 0;
        var targetZ = (targetLayer && targetLayer.threeDLayer) ? targetLayer.transform.position.value[2] : (portalZ + 1400);
        var passThroughZ = (o.passThroughZ !== undefined) ? o.passThroughZ : (targetZ - 260);
        var zoomCtrl = rig.zoomNull || rig.panNull || rig;

        portalLayer.threeDLayer = true;
        portalLayer.motionBlur = true;

        // Push camera Z-rig right through the portal hole toward the next station
        var pProp = zoomCtrl.transform.position;
        var curP = pProp.valueAtTime(tStart, false);
        pProp.setValueAtTime(tStart, curP);
        pProp.setValueAtTime(tEnd, [curP[0], curP[1], curP[2] + (passThroughZ - portalZ + 480)]);
        S.applyStudioEase(pProp, o.ease || "tunnelReveal");

        // Optional subtle Z-roll twist while diving through portal (jayd3nfx vcLa0U63l3s)
        if (o.rollTwistDeg) {
            var rz = zoomCtrl.transform.zRotation;
            var curR = rz.valueAtTime(tStart, false);
            rz.setValueAtTime(tStart, curR);
            rz.setValueAtTime(tStart + dur * 0.55, curR + o.rollTwistDeg);
            rz.setValueAtTime(tEnd, curR);
            S.applyStudioEase(rz, "bart_mid_whip");
        }

        // Fade portal layer smoothly to 0% right as camera crosses its Z-plane (anti harsh clip!)
        var fadeStart = tStart + dur * 0.58;
        var fadeEnd = tStart + dur * 0.78;
        var op = portalLayer.transform.opacity;
        op.setValueAtTime(fadeStart, 100);
        op.setValueAtTime(fadeEnd, 0);
        S.applyStudioEase(op, "studio");

        // Auto rack-focus onto targetLayer if camera has DOF
        if (rig.camera && targetLayer && o.autoRackFocus !== false) {
            S.CameraPortals.animate3DDOFRackFocus(rig.camera, portalLayer, targetLayer, tStart + dur * 0.35, {
                duration: dur * 0.55,
                aperture: o.aperture || 110
            });
        }

        S.log("[Dept11-CameraPortals] Built Z-Portal Fly-Through across '" + portalLayer.name + "' (" + dur.toFixed(2) + "s)");
        return { startTime: tStart, endTime: tEnd };
    };

    // 2. True Cinematic Dolly-Zoom (Vertigo Effect: Counter-animating Z & Focal Length)
    S.CameraPortals.applyDollyZoomVertigo = function (rig, tStart, dur, opts) {
        var o = opts || {};
        var cam = rig.camera;
        if (!cam) throw new Error("[Dept11-CameraPortals] applyDollyZoomVertigo requires rig.camera.");
        var tEnd = tStart + (dur || 1.4);
        var factor = (o.zoomFactor !== undefined) ? o.zoomFactor : 1.75; // >1 = compress BG (dolly out + zoom in); <1 = expand BG

        var camOpts = cam.property("ADBE Camera Options Group");
        var zoomProp = camOpts.property("ADBE Camera Zoom");
        var posProp = cam.transform.position;

        var startZoom = zoomProp.valueAtTime(tStart, false);
        var startPos = posProp.valueAtTime(tStart, false);
        var endZoom = startZoom * factor;
        var endZ = startPos[2] * factor; // Proportional Z distance keeps hero scale constant at Z=0!

        zoomProp.setValueAtTime(tStart, startZoom);
        zoomProp.setValueAtTime(tEnd, endZoom);
        S.applyStudioEase(zoomProp, o.ease || "studio");

        posProp.setValueAtTime(tStart, startPos);
        posProp.setValueAtTime(tEnd, [startPos[0], startPos[1], endZ]);
        S.applyStudioEase(posProp, o.ease || "studio");

        // Keep Focus Distance locked on Z=0 subject throughout the Dolly-Zoom
        var foc = camOpts.property("ADBE Camera Focus Distance");
        if (foc) {
            foc.setValueAtTime(tStart, Math.abs(startPos[2]));
            foc.setValueAtTime(tEnd, Math.abs(endZ));
            S.applyStudioEase(foc, o.ease || "studio");
        }

        S.log("[Dept11-CameraPortals] Applied Dolly-Zoom Vertigo (factor=" + factor + ", " + dur + "s)");
        return cam;
    };

    // 3. 3D Depth-of-Field Rack Focus (Dynamic Expression or Keyframed Distance Pull)
    S.CameraPortals.animate3DDOFRackFocus = function (cameraLayer, fromLayer, toLayer, tStart, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.65;
        var tEnd = tStart + dur;
        var camOpts = cameraLayer.property("ADBE Camera Options Group");
        S.safeSet(camOpts, "ADBE Camera Depth of Field", 1, "dofOn");
        S.safeSet(camOpts, "ADBE Camera Aperture", (o.aperture !== undefined) ? o.aperture : 140, "aperture");
        S.safeSet(camOpts, "ADBE Camera Blur Level", (o.blurLevel !== undefined) ? o.blurLevel : 115, "blurLevel");

        var camZ = cameraLayer.transform.position.valueAtTime(tStart, false)[2];
        var dFrom = Math.abs((fromLayer.threeDLayer ? fromLayer.transform.position.valueAtTime(tStart, false)[2] : 0) - camZ);
        var dTo = Math.abs((toLayer.threeDLayer ? toLayer.transform.position.valueAtTime(tEnd, false)[2] : 0) - camZ);

        var foc = camOpts.property("ADBE Camera Focus Distance");
        if (foc) {
            foc.setValueAtTime(tStart, Math.max(80, dFrom));
            foc.setValueAtTime(tEnd, Math.max(80, dTo));
            S.applyStudioEase(foc, o.ease || "studio");
        }

        S.log("[Dept11-CameraPortals] Rack-Focus pulled from " + Math.round(dFrom) + "px -> " + Math.round(dTo) + "px");
        return cameraLayer;
    };

})(AEStudio);
