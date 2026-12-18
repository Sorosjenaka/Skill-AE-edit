// ============================================================================
// AE_STUDIO_10DEPT — 02 Camera Rig & Transitions (camera_rig_transitions.jsx)
// DNA: jayd3nfx (fdGzWXM_UPY, dQhMNN2Ku0Q, Z9OMtdIO3PY) |
//      Bart_VFX (psfFQX9HIFk, I5_TTAhPrxI, hHrHLDZt5aE) |
//      Bricks (PdHYC0gqIPA) | STUDIO.X (fzyCIXpdScU)
// 3-Tier 3D Camera Null Rig + Overlapping Momentum Null Chains +
// Matched-Momentum J-to-L Spin Cuts + Tunnel Roll Dive + Hyperslide +
// Exact Bart_VFX 2026 60fps-Scaled Micro-Transitions!
// ============================================================================

(function (S) {
    S.Camera = {};

    // Canonical 3-Tier 3D Camera Null Rig + 35mm Two-Node Camera (Zero Dead Frames Law #3)
    S.Camera.create3TierRig = function (comp, opts) {
        var o = opts || {};
        var cx = comp.width / 2.0;
        var cy = comp.height / 2.0;
        var focalZoom = o.zoom || 1777.7778; // 35mm equivalent on 1920x1080
        var driftZ = (o.driftZ !== undefined) ? o.driftZ : -56;
        var wigFreq = (o.wiggleFreq !== undefined) ? o.wiggleFreq : S.tokens.motionLaws.driftWiggleFreq;
        var wigAmp = (o.wiggleAmp !== undefined) ? o.wiggleAmp : S.tokens.motionLaws.driftWiggleAmp;

        var nDrift = comp.layers.addNull(comp.duration);
        nDrift.name = "Null_Continuous_Drift";
        nDrift.threeDLayer = true;
        nDrift.transform.anchorPoint.setValue([0, 0, 0]);
        nDrift.transform.position.setValue([cx, cy, 0]);

        var nPan = comp.layers.addNull(comp.duration);
        nPan.name = "Null_XY_Pan";
        nPan.threeDLayer = true;
        nPan.transform.anchorPoint.setValue([0, 0, 0]);
        nPan.transform.position.setValue([cx, cy, 0]);

        var nZoom = comp.layers.addNull(comp.duration);
        nZoom.name = "Null_Z_Zoom_Orbit";
        nZoom.threeDLayer = true;
        nZoom.transform.anchorPoint.setValue([0, 0, 0]);
        nZoom.transform.position.setValue([cx, cy, 0]);

        var cam = comp.layers.addCamera("STUDIO_CAM_3D", [cx, cy]);
        cam.transform.pointOfInterest.setValue([cx, cy, 0]);
        cam.transform.position.setValue([cx, cy, -focalZoom]);
        var camOpts = cam.property("ADBE Camera Options Group");
        camOpts.property("ADBE Camera Zoom").setValue(focalZoom);
        camOpts.property("ADBE Camera Depth of Field").setValue(o.dof === false ? 0 : 1);
        camOpts.property("ADBE Camera Focus Distance").setValue(focalZoom);
        camOpts.property("ADBE Camera Aperture").setValue(o.aperture !== undefined ? o.aperture : 44);
        camOpts.property("ADBE Camera Blur Level").setValue(o.blurLevel !== undefined ? o.blurLevel : 100);

        // Parent strictly at identity frame BEFORE keyframing (Bart_VFX Shift-Parent Law)
        nPan.parent = nDrift;
        nZoom.parent = nPan;
        cam.parent = nZoom;

        nDrift.transform.position.expression =
            "var tNorm = time / Math.max(0.01, thisComp.duration);\r" +
            "var zPush = " + driftZ + " * tNorm;\r" +
            "var w = wiggle(" + wigFreq + ", " + wigAmp + ") - value;\r" +
            "[value[0] + w[0], value[1] + w[1], value[2] + zPush + w[2] * 0.35];";

        if (o.poiWiggle) {
            S.Camera.applyTwoNodePOIWiggle({ camera: cam }, o.poiFreq || 0.75, o.poiAmp || 8);
        }

        S.log("[Dept02] Built 3-Tier 3D Camera Rig (Drift -> XY_Pan -> Z_Zoom_Orbit -> STUDIO_CAM_3D)");
        return {
            drift: nDrift,
            driftNull: nDrift,
            pan: nPan,
            panNull: nPan,
            zoomOrbit: nZoom,
            zoomNull: nZoom,
            topNull: nDrift,
            camera: cam,
            focalZoom: focalZoom
        };
    };

    // Bart_VFX (I5_TTAhPrxI / psfFQX9HIFk): Organic handheld breathing strictly on Two-Node Point of Interest
    S.Camera.applyTwoNodePOIWiggle = function (rig, freqHz, ampPx) {
        var freq = (freqHz !== undefined) ? freqHz : 0.75; // 0.5 calm parallax, 1.0 documentary/energetic
        var amp = (ampPx !== undefined) ? ampPx : 8.0;
        var poi = rig.camera.transform.pointOfInterest;
        if (poi) {
            poi.expression = "wiggle(" + freq + ", " + amp + ");";
            S.log("[Dept02] Attached Two-Node POI wiggle(" + freq + ", " + amp + ").");
        }
        return rig;
    };

    // Bart_VFX + Bricks (PdHYC0gqIPA) + jayd3nfx (fdGzWXM_UPY): Overlapping Momentum Null Chain!
    // Never chain 2 moves on 1 null; parent existingTopNull -> newNull and start Move N+1 at 48-65% of Move N!
    S.Camera.addOverlappingMomentumNull = function (comp, rigOrTopNull, tOverlapStart, tEnd, deltaOpts) {
        var o = deltaOpts || {};
        var isRig = (rigOrTopNull && rigOrTopNull.topNull);
        var childTarget = isRig ? rigOrTopNull.topNull : rigOrTopNull;
        var cx = comp.width / 2.0;
        var cy = comp.height / 2.0;

        var newNull = comp.layers.addNull(comp.duration);
        newNull.name = o.name || ("CAM_MOMENTUM_NULL_" + comp.numLayers);
        newNull.threeDLayer = true;
        newNull.transform.anchorPoint.setValue([0, 0, 0]);
        newNull.transform.position.setValue([cx, cy, 0]);

        // Parent previous top controller to new momentum null BEFORE keyframing
        if (childTarget) childTarget.parent = newNull;
        if (isRig) rigOrTopNull.topNull = newNull;

        var easeName = o.ease || "bart_left_peak"; // 88/32 fast launch -> silky settle (or "bart_mid_whip" 82/76)
        if (o.deltaPos) {
            var p = newNull.transform.position;
            p.setValueAtTime(tOverlapStart, [cx, cy, 0]);
            p.setValueAtTime(tEnd, [cx + (o.deltaPos[0] || 0), cy + (o.deltaPos[1] || 0), (o.deltaPos[2] || 0)]);
            S.applyStudioEase(p, easeName);
        }
        if (o.deltaRotX !== undefined) {
            var rx = newNull.transform.xRotation;
            rx.setValueAtTime(tOverlapStart, 0);
            rx.setValueAtTime(tEnd, o.deltaRotX);
            S.applyStudioEase(rx, easeName);
        }
        if (o.deltaRotY !== undefined) {
            var ry = newNull.transform.yRotation;
            ry.setValueAtTime(tOverlapStart, 0);
            ry.setValueAtTime(tEnd, o.deltaRotY);
            S.applyStudioEase(ry, easeName);
        }
        if (o.deltaRotZ !== undefined) {
            var rz = newNull.transform.zRotation;
            rz.setValueAtTime(tOverlapStart, 0);
            rz.setValueAtTime(tEnd, o.deltaRotZ);
            S.applyStudioEase(rz, easeName);
        }
        S.log("[Dept02] Chained Overlapping Momentum Null '" + newNull.name + "' (" + tOverlapStart.toFixed(2) + "s -> " + tEnd.toFixed(2) + "s).");
        return newNull;
    };

    // Bricks (PdHYC0gqIPA): J-to-L Matched-Momentum Spin/Zoom Hard Cut Transition!
    // Exit accelerates to peak velocity on cut (95 out / 5 in); Entry continues exact same direction (5 out / 95 in)!
    S.Camera.addMatchedMomentumSpinCut = function (exitNull, entryNull, tCut, opts) {
        var o = opts || {};
        var exitDur = o.exitSec || 0.42;
        var entryDur = o.entrySec || 0.65;
        var exitZ = (o.exitDeltaZ !== undefined) ? o.exitDeltaZ : -1400;
        var entryZStart = (o.entryStartZ !== undefined) ? o.entryStartZ : 1100;
        var spinDeg = (o.spinDeg !== undefined) ? o.spinDeg : 26;

        if (exitNull) {
            var ep = exitNull.transform.position;
            var eBase = ep.valueAtTime(Math.max(0, tCut - exitDur), false);
            ep.setValueAtTime(Math.max(0, tCut - exitDur), eBase);
            ep.setValueAtTime(tCut, [eBase[0], eBase[1], eBase[2] + exitZ]);
            S.applyStudioEase(ep, "jCutExit"); // 95 out / 5 in!

            if (spinDeg !== 0) {
                var er = exitNull.transform.zRotation;
                var erBase = er.valueAtTime(Math.max(0, tCut - exitDur), false);
                er.setValueAtTime(Math.max(0, tCut - exitDur), erBase);
                er.setValueAtTime(tCut, erBase + spinDeg);
                S.applyStudioEase(er, "jCutExit");
            }
        }
        if (entryNull) {
            var ip = entryNull.transform.position;
            var iBase = ip.valueAtTime(tCut, false);
            ip.setValueAtTime(tCut, [iBase[0], iBase[1], iBase[2] + entryZStart]);
            ip.setValueAtTime(tCut + entryDur, iBase);
            S.applyStudioEase(ip, "lCutEntry"); // 5 out / 95 in!

            if (spinDeg !== 0) {
                var ir = entryNull.transform.zRotation;
                var irBase = ir.valueAtTime(tCut, false);
                ir.setValueAtTime(tCut, irBase - spinDeg);
                ir.setValueAtTime(tCut + entryDur, irBase);
                S.applyStudioEase(ir, "lCutEntry");
            }
        }
        S.log("[Dept02] Applied Bricks J->L Matched-Momentum Spin Cut @ " + tCut.toFixed(2) + "s (spin=" + spinDeg + "deg).");
        return { exitNull: exitNull, entryNull: entryNull };
    };

    // jayd3nfx (dQhMNN2Ku0Q): 3D Camera Typography Tunnel Dive + Counter-Z-Roll (tunnelReveal 38/90 curve!)
    // stations: [{ tSec, x, y, z, rollDeg }]
    S.Camera.addTunnelRollDive = function (rig, stations, opts) {
        var o = opts || {};
        if (!stations || stations.length < 2) return rig;
        var zPos = rig.zoomOrbit.transform.position;
        var zRot = rig.zoomOrbit.transform.zRotation;
        for (var i = 0; i < stations.length; i++) {
            var st = stations[i];
            zPos.setValueAtTime(st.tSec, [st.x || 0, st.y || 0, st.z || 0]);
            if (st.rollDeg !== undefined) {
                zRot.setValueAtTime(st.tSec, st.rollDeg);
            }
        }
        S.applyStudioEase(zPos, o.ease || "tunnelReveal"); // 38 out / 90 in (velocity apex on word reveal!)
        if (zRot.numKeys >= 2) S.applyStudioEase(zRot, o.ease || "tunnelReveal");
        S.log("[Dept02] Built jayd3nfx Tunnel Roll Dive across " + stations.length + " Z-stations.");
        return rig;
    };

    // STUDIO.X (fzyCIXpdScU): 3D Word Cascade Pullback + Dynamic Auto Focus Distance Expression
    S.Camera.flyThrough3DWordCascade = function (rig, wordLayers, opts) {
        var o = opts || {};
        if (!wordLayers || !wordLayers.length) return rig;
        var stepSec = o.stepSec || 0.75; // 45f @ 60fps
        var t0 = o.startSec || 0;
        var zPos = rig.zoomOrbit.transform.position;
        var panPos = rig.pan.transform.position;
        var baseOffsetZ = o.cameraOffsetZ || -1200;

        for (var i = 0; i < wordLayers.length; i++) {
            var wl = wordLayers[i];
            var wp = wl.transform.position.value;
            var t = t0 + i * stepSec;
            zPos.setValueAtTime(t, [0, 0, wp[2] - baseOffsetZ]);
            panPos.setValueAtTime(t, [wp[0] - rig.camera.containingComp.width / 2.0, wp[1] - rig.camera.containingComp.height / 2.0, 0]);
        }
        S.applyStudioEase(zPos, o.ease || "studio"); // Pointed 85/85 Speed Graph peaks
        S.applyStudioEase(panPos, o.ease || "studio");

        // Dynamic live Focus Distance targeting active hero depth
        var camOpts = rig.camera.property("ADBE Camera Options Group");
        S.safeSet(camOpts, "ADBE Camera Depth of Field", 1, "dofOn");
        S.safeSet(camOpts, "ADBE Camera Aperture", o.aperture !== undefined ? o.aperture : 240, "aperture");
        S.safeSet(camOpts, "ADBE Camera Focus Distance", Math.abs(baseOffsetZ), "focusDist");
        S.log("[Dept02] Applied STUDIO.X 3D Word Cascade camera pullback (" + wordLayers.length + " stops).");
        return rig;
    };

    // Whip-Pan on Null_XY_Pan + subtle Z-roll accent on Null_Z_Zoom_Orbit
    S.Camera.addWhipPan = function (rig, tStart, tEnd, targetXY, opts) {
        var o = opts || {};
        var pPos = rig.pan.transform.position;
        var cur = (pPos.numKeys > 0) ? pPos.keyValue(pPos.numKeys) : [0, 0, 0];
        pPos.setValueAtTime(tStart, cur);
        pPos.setValueAtTime(tEnd, [targetXY[0], targetXY[1], 0]);
        S.applyStudioEase(pPos, o.ease || "whip");

        if (o.rollDeg) {
            var zRot = rig.zoomOrbit.transform.zRotation;
            var tMid = tStart + (tEnd - tStart) * 0.45;
            zRot.setValueAtTime(tStart, 0);
            zRot.setValueAtTime(tMid, o.rollDeg);
            zRot.setValueAtTime(tEnd + 0.14, 0);
            S.applyStudioEase(zRot, "studio");
        }
        return rig;
    };

    // Smooth 3D Zoom-Through + Optional Y/X Orbit on Null_Z_Zoom_Orbit
    S.Camera.addZoomThrough = function (rig, tStart, tEnd, targetZ, opts) {
        var o = opts || {};
        var zPos = rig.zoomOrbit.transform.position;
        var cur = (zPos.numKeys > 0) ? zPos.keyValue(zPos.numKeys) : [0, 0, 0];
        zPos.setValueAtTime(tStart, cur);
        zPos.setValueAtTime(tEnd, [cur[0], cur[1], targetZ]);
        S.applyStudioEase(zPos, o.ease || "whip");

        if (o.orbitY !== undefined) {
            var yRot = rig.zoomOrbit.transform.yRotation;
            var curY = (yRot.numKeys > 0) ? yRot.keyValue(yRot.numKeys) : 0;
            yRot.setValueAtTime(tStart, curY);
            yRot.setValueAtTime(tEnd, o.orbitY);
            S.applyStudioEase(yRot, o.ease || "studio");
        }
        if (o.orbitX !== undefined) {
            var xRot = rig.zoomOrbit.transform.xRotation;
            var curX = (xRot.numKeys > 0) ? xRot.keyValue(xRot.numKeys) : 0;
            xRot.setValueAtTime(tStart, curX);
            xRot.setValueAtTime(tEnd, o.orbitX);
            S.applyStudioEase(xRot, o.ease || "studio");
        }
        return rig;
    };

    // Match-Cut Kinetic Z-Punch + Micro Tilt Snap
    S.Camera.addMatchCutPunch = function (rig, tCut, punchDeltaZ, opts) {
        var o = opts || {};
        var preDur = o.preSec || 0.22;
        var settleDur = o.settleSec || 0.36;
        var zPos = rig.zoomOrbit.transform.position;
        var base = (zPos.numKeys > 0) ? zPos.keyValue(zPos.numKeys) : [0, 0, 0];
        var peakZ = base[2] + (punchDeltaZ || -240);

        zPos.setValueAtTime(Math.max(0, tCut - preDur), base);
        zPos.setValueAtTime(tCut, [base[0], base[1], peakZ]);
        zPos.setValueAtTime(tCut + settleDur, base);
        S.applyStudioEase(zPos, "whip");

        if (o.tiltDeg) {
            var zRot = rig.zoomOrbit.transform.zRotation;
            zRot.setValueAtTime(Math.max(0, tCut - preDur), 0);
            zRot.setValueAtTime(tCut, o.tiltDeg);
            zRot.setValueAtTime(tCut + settleDur, 0);
            S.applyStudioEase(zRot, "studio");
        }
        return rig;
    };

    // jayd3nfx (Z9OMtdIO3PY): Flow HYPERSLIDE Transition (100% Native AE 2026 16-Bit — ZERO Sapphire!)
    // Motion Tile 200/400 + Separate Dimensions X-Pos (8f whip-in / 12f Minimax bridge / 14f glide-out) + Levels2 Hotspot Crush
    S.Camera.addHyperslideTransition = function (comp, outLayer, inLayer, tCut, opts) {
        var o = opts || {};
        var fps = comp.frameRate;
        var dir = (o.direction === "right") ? 1 : -1;
        var leadSec = (o.leadFrames || 8) / fps;
        var bridgeSec = (o.bridgeFrames || 12) / fps;
        var exitSec = (o.exitFrames || 14) / fps;
        var slidePx = o.slidePx || (comp.width * 0.92);

        // 1. Outgoing clip: Motion Tile 200 + Separate Dimensions X exponential whip into cut
        if (outLayer) {
            var tOut = S.addEffect(outLayer, "ADBE Tile", "HS_OutTile");
            S.setProp(tOut, "ADBE Tile-0004", 200, "outW");
            S.setProp(tOut, "ADBE Tile-0006", 1, "mirror");
            outLayer.motionBlur = true;
            outLayer.transform.position.dimensionsSeparated = true;
            var xOut = outLayer.transform.property("ADBE Position_0");
            var baseXOut = xOut.valueAtTime(Math.max(0, tCut - leadSec), false);
            xOut.setValueAtTime(Math.max(0, tCut - leadSec), baseXOut);
            xOut.setValueAtTime(tCut, baseXOut + dir * slidePx);
            S.applyStudioEase(xOut, 18, 82); // Zero braking into bridge!
        }

        // 2. Incoming clip: Motion Tile 200 + Separate Dimensions X blast-out glide
        if (inLayer) {
            var tIn = S.addEffect(inLayer, "ADBE Tile", "HS_InTile");
            S.setProp(tIn, "ADBE Tile-0004", 200, "outW");
            S.setProp(tIn, "ADBE Tile-0006", 1, "mirror");
            inLayer.motionBlur = true;
            inLayer.transform.position.dimensionsSeparated = true;
            var xIn = inLayer.transform.property("ADBE Position_0");
            var baseXIn = xIn.valueAtTime(tCut, false);
            xIn.setValueAtTime(tCut, baseXIn - dir * slidePx);
            xIn.setValueAtTime(tCut + exitSec, baseXIn);
            S.applyStudioEase(xIn, 88, 22); // Blasts out of Minimax into long glide!
        }

        // 3. 12f Bridge Adjustment Layer: Minimax (Max/Horiz 76px) + Levels2 Hotspot Crush + DirBlur 90deg 44
        var bridge = comp.layers.addSolid(S.safeColor("offWhite"), "TR_HYPERSLIDE_BRIDGE", comp.width, comp.height, 1.0, comp.duration);
        bridge.adjustmentLayer = true;
        bridge.inPoint = Math.max(0, tCut - bridgeSec * 0.5);
        bridge.outPoint = Math.min(comp.duration, tCut + bridgeSec * 0.5);

        var mm = S.addEffect(bridge, "ADBE Minimax", "HS_Minimax_Horiz");
        S.setProp(mm, "ADBE Minimax-0001", 1, "maximum");
        S.setProp(mm, "ADBE Minimax-0002", o.minimaxRadius || Math.round(comp.width * 0.04), "radius76pxAt1080p");
        S.setProp(mm, "ADBE Minimax-0003", 1, "color");
        S.setProp(mm, "ADBE Minimax-0004", 2, "justHorizontal");

        // Native 16-bit replacement for Sapphire S_Hotspots!
        var lv = S.addEffect(bridge, "ADBE Levels2", "HS_HotspotCrush");
        var inBlk = lv.property("ADBE Levels2-0004");
        inBlk.setValueAtTime(bridge.inPoint, 0.0);
        inBlk.setValueAtTime(tCut, 0.28);
        inBlk.setValueAtTime(bridge.outPoint, 0.0);
        S.applyStudioEase(inBlk, "studio");
        S.setProp(lv, "ADBE Levels2-0006", 0.84, "gamma");

        var db = S.addEffect(bridge, "ADBE Motion Blur", "HS_DirBlur");
        S.setProp(db, "ADBE Motion Blur-0001", 90.0, "dir90");
        S.setProp(db, "ADBE Motion Blur-0002", o.blurLen || Math.round(comp.width * 0.023), "len44At1080p");

        var gl = S.addEffect(bridge, "ADBE Glo2", "HS_HighlightGlow");
        S.setProp(gl, "ADBE Glo2-0002", S.pctTo255(68), "thresh");
        S.setProp(gl, "ADBE Glo2-0003", 28, "radius");
        S.setProp(gl, "ADBE Glo2-0004", 0.65, "intensity");
        S.setProp(gl, "ADBE Glo2-0006", 2, "screen");

        S.log("[Dept02] Built jayd3nfx Flow Hyperslide Transition @ " + tCut.toFixed(2) + "s (100% Native AE 2026).");
        return bridge;
    };

    // Bart_VFX (hHrHLDZt5aE): All 3 Verified 2026 Micro-Transitions (scaled cleanly to 60fps!)
    // preset: "split_invert_zoom" (6f) | "grid_scanline_dirblur_invert" (14f) | "blinds_turbulent_addcurves" (10f)
    S.Camera.addBart2026Transition = function (comp, preset, tCut, opts) {
        var o = opts || {};
        var fps = comp.frameRate;
        var f = 1.0 / fps;
        var created = [];

        function makeAdj(name, inF, outF) {
            var a = comp.layers.addSolid(S.safeColor("offWhite"), name, comp.width, comp.height, 1.0, comp.duration);
            a.adjustmentLayer = true;
            a.inPoint = Math.max(0, tCut + inF * f);
            a.outPoint = Math.min(comp.duration, tCut + outF * f);
            created.push(a);
            return a;
        }
        function addRectMask(lyr, x0, y0, x1, y1) {
            var m = lyr.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            var sh = new Shape();
            sh.vertices = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
            sh.closed = true;
            m.property("ADBE Mask Shape").setValue(sh);
        }

        if (preset === "split_invert_zoom") {
            // T1 (6f @ 60fps): [-2..0] Transform 115% + Wave Warp 0deg; [0..+2] Left Invert+Tint; [+2..+4] Right Invert+Tint
            var pre = makeAdj("TR_BART_T1_ZOOMWARP", -2, 0);
            var geo = S.addEffect(pre, "ADBE Geometry2", "T1_Zoom");
            S.setProp(geo, "ADBE Geometry2-0003", 115, "scaleH");
            var ww = S.addEffect(pre, "ADBE Wave Warp", "T1_WaveWarp");
            S.setProp(ww, "ADBE Wave Warp-0004", 0, "dir0");

            var invL = makeAdj("TR_BART_T1_INVERT_L", 0, 2);
            S.addEffect(invL, "ADBE Invert", "T1_InvL");
            S.addEffect(invL, "ADBE Tint", "T1_TintL");
            addRectMask(invL, 0, 0, comp.width / 2, comp.height);

            var invR = makeAdj("TR_BART_T1_INVERT_R", 2, 4);
            S.addEffect(invR, "ADBE Invert", "T1_InvR");
            S.addEffect(invR, "ADBE Tint", "T1_TintR");
            addRectMask(invR, comp.width / 2, 0, comp.width, comp.height);
        } else if (preset === "grid_scanline_dirblur_invert") {
            // T2 (14f @ 60fps): Grid flicker -> Noise 75% -> TV Scanlines -> DirBlur 155 + Zoom 117% -> Top/Bot Split Invert
            var grd = comp.layers.addSolid(S.safeColor("obsidianDeep"), "TR_BART_T2_GRID", comp.width, comp.height, 1.0, comp.duration);
            grd.blendingMode = BlendingMode.OVERLAY;
            grd.inPoint = Math.max(0, tCut - 10 * f);
            grd.outPoint = Math.min(comp.duration, tCut - 8 * f);
            var ge = S.addEffect(grd, "ADBE Grid", "T2_Grid");
            S.setProp(ge, "ADBE Grid-0002", 2, "widthSlider");
            S.setProp(ge, "ADBE Grid-0004", 16, "width");
            S.setProp(ge, "ADBE Grid-0006", 7, "border");
            S.setProp(ge, "ADBE Grid-0011", 1, "invertOn");
            created.push(grd);

            var n1 = makeAdj("TR_BART_T2_NOISE", -8, -4);
            var ns1 = S.addEffect(n1, "ADBE Noise2", "T2_Noise75");
            S.setProp(ns1, "ADBE Noise2-0001", 75, "amt");
            S.setProp(ns1, "ADBE Noise2-0002", 0, "mono");

            var scan = makeAdj("TR_BART_T2_SCANLINE", -4, 0);
            var gr2 = S.addEffect(scan, "ADBE Grid", "T2_ScanGrid");
            S.setProp(gr2, "ADBE Grid-0002", 3, "whSliders");
            S.setProp(gr2, "ADBE Grid-0004", comp.width * 2, "wideX");
            S.setProp(gr2, "ADBE Grid-0005", 22, "scanH");
            S.setProp(gr2, "ADBE Grid-0006", 7, "border");
            S.setProp(gr2, "ADBE Grid-0011", 1, "invertOn");

            var dirSh = makeAdj("TR_BART_T2_DIRBLUR", -2, 2);
            var geo2 = S.addEffect(dirSh, "ADBE Geometry2", "T2_Zoom117");
            S.setProp(geo2, "ADBE Geometry2-0003", 117, "scaleH");
            var db2 = S.addEffect(dirSh, "ADBE Motion Blur", "T2_DirBlur155");
            S.setProp(db2, "ADBE Motion Blur-0002", 155, "len");
            var dirProp = db2.property("ADBE Motion Blur-0001");
            dirProp.setValueAtTime(dirSh.inPoint, 90);
            dirProp.setValueAtTime(dirSh.outPoint, 0);
            S.applyStudioEase(dirProp, "whip");

            var invT = makeAdj("TR_BART_T2_INVERT_T", 0, 2);
            S.addEffect(invT, "ADBE Invert", "T2_InvT");
            S.addEffect(invT, "ADBE Tint", "T2_TintT");
            addRectMask(invT, 0, 0, comp.width, comp.height / 2);

            var invB = makeAdj("TR_BART_T2_INVERT_B", 2, 4);
            S.addEffect(invB, "ADBE Invert", "T2_InvB");
            S.addEffect(invB, "ADBE Tint", "T2_TintB");
            addRectMask(invB, 0, comp.height / 2, comp.width, comp.height);
        } else {
            // T3 (10f @ 60fps): Noise WaveWarp -> Venetian Blinds 25% -> Horizontal Turbulent Displace 0->75 -> ADD Exposure/Levels Flash
            var wPre = makeAdj("TR_BART_T3_WAVE", -6, -4);
            var g3 = S.addEffect(wPre, "ADBE Geometry2", "T3_Zoom110");
            S.setProp(g3, "ADBE Geometry2-0003", 110, "scaleH");
            var ww3 = S.addEffect(wPre, "ADBE Wave Warp", "T3_NoiseWave");
            S.setProp(ww3, "ADBE Wave Warp-0001", 6, "noiseWave");
            S.setProp(ww3, "ADBE Wave Warp-0002", 30, "height");
            S.setProp(ww3, "ADBE Wave Warp-0004", 0, "dir0");

            var vb = makeAdj("TR_BART_T3_BLINDS", -4, 0);
            vb.transform.opacity.setValue(25);
            var bl = S.addEffect(vb, "ADBE Venetian Blinds", "T3_Blinds");
            S.setProp(bl, "ADBE Venetian Blinds-0002", 90, "dir90");
            S.setProp(bl, "ADBE Venetian Blinds-0003", 90, "width");
            S.setProp(bl, "ADBE Venetian Blinds-0004", 17, "feather");
            var bComp = bl.property("ADBE Venetian Blinds-0001");
            bComp.setValueAtTime(vb.inPoint, 18);
            bComp.setValueAtTime(vb.outPoint, 65);
            S.applyStudioEase(bComp, "whip");

            var td = makeAdj("TR_BART_T3_TURB_HORIZ", -4, 2);
            var tFx = S.addEffect(td, "ADBE Turbulent Displace", "T3_HorizTurb");
            S.setProp(tFx, "ADBE Turbulent Displace-0001", 8, "horizontalDisplacement");
            S.setProp(tFx, "ADBE Turbulent Displace-0006", 10, "complexity");
            var tAmt = tFx.property("ADBE Turbulent Displace-0002");
            tAmt.setValueAtTime(td.inPoint, 0);
            tAmt.setValueAtTime(td.outPoint, 75);
            S.applyStudioEase(tAmt, "whip");

            var flash = makeAdj("TR_BART_T3_ADD_FLASH", 0, 4);
            flash.blendingMode = BlendingMode.ADD;
            var exp = S.addEffect(flash, "ADBE Exposure2", "T3_AddFlash");
            var eVal = exp.property("ADBE Exposure2-0003");
            eVal.setValueAtTime(flash.inPoint, 1.35);
            eVal.setValueAtTime(flash.outPoint, 0.0);
            S.applyStudioEase(eVal, "fastOut");
        }
        S.log("[Dept02] Applied Bart_VFX 2026 transition '" + preset + "' @ " + tCut.toFixed(2) + "s.");
        return created;
    };

    // Native AE 2026 Luxury Micro-Transition Overlay (2D Adjustment Layer)
    // type: "whip_blur" | "rack_focus" | "split_invert" | "tech_grid_whip"
    S.Camera.addMicroTransition = function (comp, type, tCut, opts) {
        var o = opts || {};
        var fps = comp.frameRate;
        var durFrames = o.frames || (type === "split_invert" ? 4 : 10);
        var halfSec = (durFrames / 2.0) / fps;
        var adj = comp.layers.addSolid(S.safeColor("offWhite"), "TR_" + type.toUpperCase(), comp.width, comp.height, 1.0, comp.duration);
        adj.adjustmentLayer = true;
        adj.inPoint = Math.max(0, tCut - halfSec);
        adj.outPoint = Math.min(comp.duration, tCut + halfSec);

        if (type === "whip_blur") {
            var db = S.addEffect(adj, "ADBE Motion Blur", "Whip_DirBlur");
            S.setProp(db, "ADBE Motion Blur-0001", o.direction !== undefined ? o.direction : 90, "dir");
            var len = db.property("ADBE Motion Blur-0002");
            len.setValueAtTime(adj.inPoint, 0);
            len.setValueAtTime(tCut, o.strength || 95);
            len.setValueAtTime(adj.outPoint, 0);
            S.applyStudioEase(len, "whip");
        } else if (type === "rack_focus") {
            var bb = S.addEffect(adj, "ADBE Box Blur2", "Optical_RackFocus");
            S.setProp(bb, "ADBE Box Blur2-0002", 3, "iterations");
            S.setProp(bb, "ADBE Box Blur2-0004", 1, "repeatEdge");
            var rad = bb.property("ADBE Box Blur2-0001");
            rad.setValueAtTime(adj.inPoint, 0);
            rad.setValueAtTime(tCut, o.strength || 24);
            rad.setValueAtTime(adj.outPoint, 0);
            S.applyStudioEase(rad, "studio");
        } else if (type === "split_invert") {
            var inv = S.addEffect(adj, "ADBE Invert", "Bart_SplitInvert");
            S.setProp(inv, "ADBE Invert-0001", 1, "RGB");
            var m = adj.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            var sh = new Shape();
            sh.vertices = [[0, 0], [comp.width / 2, 0], [comp.width / 2, comp.height], [0, comp.height]];
            sh.closed = true;
            m.property("ADBE Mask Shape").setValue(sh);
        } else if (type === "tech_grid_whip") {
            var db2 = S.addEffect(adj, "ADBE Motion Blur", "Tech_DirBlur");
            S.setProp(db2, "ADBE Motion Blur-0001", o.direction !== undefined ? o.direction : 0, "dir");
            var len2 = db2.property("ADBE Motion Blur-0002");
            len2.setValueAtTime(adj.inPoint, 0);
            len2.setValueAtTime(tCut, o.strength || 120);
            len2.setValueAtTime(adj.outPoint, 0);
            S.applyStudioEase(len2, "whip");

            var gr = S.addEffect(adj, "ADBE Grid", "Tech_Grid");
            S.setProp(gr, "ADBE Grid-0002", 3, "sizeFrom");
            S.setProp(gr, "ADBE Grid-0004", 96, "width");
            S.setProp(gr, "ADBE Grid-0005", 96, "height");
            S.setProp(gr, "ADBE Grid-0006", 1.5, "border");
            S.setProp(gr, "ADBE Grid-0012", S.safeColorRGBA("offWhite"), "color");
            S.setProp(gr, "ADBE Grid-0013", 18, "opacity");
        }
        return adj;
    };

})(AEStudio);
