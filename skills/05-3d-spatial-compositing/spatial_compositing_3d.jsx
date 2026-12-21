// ============================================================================
// AE_STUDIO_10DEPT — 05 3D Spatial Compositing (spatial_compositing_3d.jsx)
// DNA: Bart_VFX (I5_TTAhPrxI, psfFQX9HIFk, PbBBClzQDUE) |
//      jayd3nfx (fdGzWXM_UPY) | SonduckFilm (qe8_xGizSF0, Br_BS5I4E9Y) |
//      Bricks (PdHYC0gqIPA) | STUDIO.X (K6LuM95MtJw)
// Multi-Plane Z-Space + Selective Graduated Depth Blur + Horizon Masked Blur +
// 5-Column Documentary Slices + 3D Extruded Hero + Shadow Catcher + Bokeh!
// ============================================================================

(function (S) {
    S.Spatial3D = {};

    S.Spatial3D.PLANES = {
        background: 900,
        midground: 0,
        foreground: -350
    };

    // 1. Canonical Z-Space placement with optional focal-distance perspective scale compensation
    S.Spatial3D.placeInZSpace = function (layer, planeOrZ, opts) {
        var o = opts || {};
        var z = (typeof planeOrZ === "number") ? planeOrZ : S.Spatial3D.PLANES[planeOrZ];
        if (z === undefined) z = 0;

        layer.threeDLayer = true;
        layer.motionBlur = true;
        var pos = layer.transform.position.value;
        var x = (o.x !== undefined) ? o.x : pos[0];
        var y = (o.y !== undefined) ? o.y : pos[1];
        layer.transform.position.setValue([x, y, z]);

        if (o.compensateScale) {
            var focalZoom = o.focalZoom || 1777.7778;
            var ratio = Math.max(0.15, (focalZoom + z) / focalZoom);
            var curSc = layer.transform.scale.value;
            layer.transform.scale.setValue([curSc[0] * ratio, curSc[1] * ratio, curSc[2] || 100]);
        }
        return layer;
    };

    // 2. Bart_VFX (I5_TTAhPrxI / psfFQX9HIFk): Programmatic Ctrl+Alt+Drag Proportional Z/X Distribution
    S.Spatial3D.distributeZPlanes = function (layers, zNear, zFar, opts) {
        var o = opts || {};
        if (!layers || !layers.length) return [];
        var n = layers.length;
        var focalZoom = o.focalZoom || 1777.7778;
        for (var i = 0; i < n; i++) {
            var frac = (n === 1) ? 0.5 : (i / (n - 1));
            var z = zNear + (zFar - zNear) * frac;
            var extraOpts = { compensateScale: (o.compensateScale !== false), focalZoom: focalZoom };
            if (o.spreadX) {
                var cx = layers[i].containingComp.width * 0.5;
                extraOpts.x = cx + (frac - 0.5) * o.spreadX;
            }
            S.Spatial3D.placeInZSpace(layers[i], z, extraOpts);
        }
        S.log("[Dept05] Distributed " + n + " 3D layers proportionally from Z=" + zNear + " to Z=" + zFar + ".");
        return layers;
    };

    // 3. Bart_VFX (psfFQX9HIFk): Selective Per-Plane Graduated Depth Blur Map (keeps 3D text & sky razor sharp!)
    // planeSpecs: [{ layer, radius: 5.0|2.0|1.7|0.5|0.0, repeatEdge?: true }]
    S.Spatial3D.applyGraduatedDepthBlurMap = function (planeSpecs) {
        if (!planeSpecs || !planeSpecs.length) return [];
        for (var i = 0; i < planeSpecs.length; i++) {
            var sp = planeSpecs[i];
            if (!sp.layer || !sp.radius || sp.radius <= 0) continue;
            var bb = S.addEffect(sp.layer, "ADBE Box Blur2", "DepthPlane_BoxBlur");
            S.setProp(bb, "ADBE Box Blur2-0001", sp.radius, "radius");
            S.setProp(bb, "ADBE Box Blur2-0002", 3, "iterations");
            S.setProp(bb, "ADBE Box Blur2-0004", sp.repeatEdge === false ? 0 : 1, "repeatEdge");
        }
        S.log("[Dept05] Applied Bart_VFX Graduated Depth Blur Map across " + planeSpecs.length + " planes.");
        return planeSpecs;
    };

    // 4. Bart_VFX (I5_TTAhPrxI / psfFQX9HIFk): Mid-Stack Horizon Masked Adjustment Layer Blur (R=4.0, Feather=200px)
    S.Spatial3D.addHorizonMaskedBlur = function (comp, targetBelowLayer, opts) {
        var o = opts || {};
        var adj = comp.layers.addSolid(S.safeColor("offWhite"), o.name || "SPATIAL_HORIZON_MASKBLUR", comp.width, comp.height, 1.0, comp.duration);
        adj.adjustmentLayer = true;
        adj.threeDLayer = false;
        var bb = S.addEffect(adj, "ADBE Box Blur2", "Horizon_BoxBlur");
        S.setProp(bb, "ADBE Box Blur2-0001", o.radius !== undefined ? o.radius : 4.0, "rad4");
        S.setProp(bb, "ADBE Box Blur2-0002", 3, "iter3");
        S.setProp(bb, "ADBE Box Blur2-0004", 0, "repeatOff");

        var m = adj.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var yTop = (o.yTopRatio !== undefined) ? (comp.height * o.yTopRatio) : (comp.height * 0.48);
        var sh = new Shape();
        sh.vertices = [[0, yTop], [comp.width, yTop], [comp.width, comp.height], [0, comp.height]];
        sh.closed = true;
        m.property("ADBE Mask Shape").setValue(sh);
        m.property("ADBE Mask Feather").setValue([0, o.featherY || 200]);

        if (targetBelowLayer) adj.moveBefore(targetBelowLayer);
        S.log("[Dept05] Inserted Bart_VFX Horizon Masked Box Blur (R=" + (o.radius || 4.0) + ").");
        return adj;
    };

    // 5. Bart_VFX (PbBBClzQDUE): 5-Column Documentary Vertical Masked Slice Panels + 4f@30fps Domino Cascade
    S.Spatial3D.createDocumentarySlicePanels = function (comp, sourceItemOrLayer, sliceCount, opts) {
        var o = opts || {};
        var count = sliceCount || 5;
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var fps = comp.frameRate;
        var staggerSec = (o.staggerFrames || 4) / fps; // 2f@15fps = 4f@30fps!
        var totalW = o.totalWidth || (comp.width * 0.68);
        var totalH = o.totalHeight || (comp.height * 0.68);
        var gap = o.gapPx || 12;
        var colW = (totalW - gap * (count - 1)) / count;
        var startX = (comp.width - totalW) / 2.0;
        var topY = (comp.height - totalH) / 2.0;
        var slices = [];

        for (var i = 0; i < count; i++) {
            var sl = (sourceItemOrLayer instanceof AVLayer) ? sourceItemOrLayer.duplicate() : comp.layers.add(sourceItemOrLayer);
            sl.name = "DOC_SLICE_" + (i + 1);
            sl.inPoint = tIn; sl.outPoint = tOut;
            sl.threeDLayer = (o.is3D !== undefined) ? !!o.is3D : true;
            sl.motionBlur = false; // Bart documentary law: zero blur keeps crisp slice edges!

            var x0 = startX + i * (colW + gap);
            var x1 = x0 + colW;
            var m = sl.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            var mp = m.property("ADBE Mask Shape");
            var closedSh = new Shape();
            closedSh.vertices = [[x0, topY + totalH * 0.5], [x1, topY + totalH * 0.5], [x1, topY + totalH * 0.5], [x0, topY + totalH * 0.5]];
            closedSh.closed = true;
            var openSh = new Shape();
            openSh.vertices = [[x0, topY], [x1, topY], [x1, topY + totalH], [x0, topY + totalH]];
            openSh.closed = true;

            var tSt = tIn + i * staggerSec;
            mp.setValueAtTime(tSt, closedSh);
            mp.setValueAtTime(tSt + 0.45, openSh);
            S.applyStudioEase(mp, "bart_mid_whip");

            // Opposing odd-up / even-down Y-slide (bart_left_peak 88/32)
            var p = sl.transform.position;
            var rest = p.value;
            var dirY = (i % 2 === 0) ? -140 : 140;
            p.setValueAtTime(tSt, sl.threeDLayer ? [rest[0], rest[1] + dirY, rest[2] || 0] : [rest[0], rest[1] + dirY]);
            p.setValueAtTime(tSt + 0.55, rest);
            S.applyStudioEase(p, "bart_left_peak");
            slices.push(sl);
        }
        S.log("[Dept05] Built " + count + " Bart_VFX Documentary Slice Panels (stagger=" + (o.staggerFrames || 4) + "f@30fps).");
        return slices;
    };

    // 6. jayd3nfx (fdGzWXM_UPY) + SonduckFilm (qe8_xGizSF0): 3D Tilted Grid Floor Stage + Shadow Catcher
    S.Spatial3D.create3DFloorStage = function (comp, opts) {
        var o = opts || {};
        var floor = comp.layers.addSolid(S.safeColor("obsidianSurface"), o.name || "SPATIAL_3D_FLOOR_GRID", comp.width * 2, comp.height * 2, 1.0, comp.duration);
        floor.threeDLayer = true;
        floor.transform.position.setValue([comp.width * 0.5, o.floorY !== undefined ? o.floorY : comp.height * 0.78, o.z || 120]);
        floor.transform.xRotation.setValue(o.tiltX !== undefined ? o.tiltX : -70);
        floor.blendingMode = BlendingMode.SCREEN;
        floor.transform.opacity.setValue(o.opacity !== undefined ? o.opacity : 22);

        var gr = S.addEffect(floor, "ADBE Grid", "Floor_PerspectiveGrid");
        S.setProp(gr, "ADBE Grid-0002", 3, "whSliders");
        S.setProp(gr, "ADBE Grid-0004", o.spacing || 90, "w");
        S.setProp(gr, "ADBE Grid-0005", o.spacing || 90, "h");
        S.setProp(gr, "ADBE Grid-0006", 1.5, "border");
        S.setProp(gr, "ADBE Grid-0012", S.safeColorRGBA(o.accentColor || "offWhite"), "col");
        S.setProp(gr, "ADBE Grid-0013", 100, "op");

        if (o.shadowCatcher) {
            var catcher = comp.layers.addSolid(S.safeColor("obsidianDeep"), "SPATIAL_SHADOW_CATCHER_FLOOR", comp.width * 2, comp.height * 2, 1.0, comp.duration);
            catcher.threeDLayer = true;
            catcher.transform.position.setValue([comp.width * 0.5, o.floorY !== undefined ? o.floorY : comp.height * 0.78, (o.z || 120) + 1]);
            catcher.transform.xRotation.setValue(o.tiltX !== undefined ? o.tiltX : -70);
            var mat = catcher.property("ADBE Material Options Group");
            S.safeSet(mat, "ADBE Accepts Shadows", 2, "acceptsShadowsOnly"); // 2 = Only!
            return { gridFloor: floor, shadowCatcher: catcher };
        }
        return { gridFloor: floor };
    };

    // 7. STUDIO.X (K6LuM95MtJw): Native 3D Extruded Hero Ring/Shape + 3-Point Cobalt/White Spotlight Stage
    S.Spatial3D.createExtruded3DHeroObject = function (comp, opts) {
        var o = opts || {};
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var cx = comp.width * 0.5, cy = comp.height * 0.5;
        var accent = o.accentColor || "cobalt";

        var ring = comp.layers.addShape();
        ring.name = o.name || "HERO_3D_EXTRUDED_RING";
        ring.inPoint = tIn; ring.outPoint = tOut;
        ring.threeDLayer = true; ring.motionBlur = true;
        var grp = ring.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([o.diameter || 382, o.diameter || 382]);
        var st = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue(S.safeColor("offWhite"));
        st.property("ADBE Vector Stroke Width").setValue(o.strokeWidth || 15);
        ring.transform.position.setValue([cx, cy, o.z || 0]);
        ring.transform.orientation.setValue([0, 30, 0]);

        var geom = ring.property("ADBE Extrsn Options Group");
        if (geom) S.safeSet(geom, "ADBE Extrsn Depth", o.extrusionDepth || 50, "depth50");

        // Verified STUDIO.X snapIn reveal (45f @ 30fps: 0->100% scale & 0->184/182 deg spin)
        var dur = o.revealSec || 1.50;
        ring.transform.scale.setValueAtTime(tIn, [0, 0, 100]);
        ring.transform.scale.setValueAtTime(tIn + dur, [100, 100, 100]);
        S.applyStudioEase(ring.transform.scale, "snapIn");
        ring.transform.xRotation.setValueAtTime(tIn, 0);
        ring.transform.xRotation.setValueAtTime(tIn + dur, 184);
        S.applyStudioEase(ring.transform.xRotation, "snapIn");
        ring.transform.yRotation.setValueAtTime(tIn, 0);
        ring.transform.yRotation.setValueAtTime(tIn + dur, 182);
        S.applyStudioEase(ring.transform.yRotation, "snapIn");

        // 3-Point Spotlight Stage (Key 365% Cobalt, Rim 220% White, Back 280% Cobalt)
        function addSpot(nm, pos, col, inten) {
            var lt = comp.layers.addLight(nm, [cx, cy]);
            lt.lightType = LightType.SPOT;
            lt.transform.position.setValue(pos);
            lt.transform.pointOfInterest.setValue([cx, cy, o.z || 0]);
            var lo = lt.property("ADBE Light Options Group");
            S.safeSet(lo, "ADBE Light Intensity", inten, "int");
            S.safeSet(lo, "ADBE Light Color", S.safeColor(col), "col");
            S.safeSet(lo, "ADBE Light Cone Angle", 90, "cone");
            S.safeSet(lo, "ADBE Light Cone Feather 2", 50, "feather");
            S.safeSet(lo, "ADBE Light Falloff Type", 2, "smoothFalloff");
            S.safeSet(lo, "ADBE Light Falloff Start", 500, "rad");
            S.safeSet(lo, "ADBE Light Falloff Distance", 500, "dist");
            return lt;
        }
        var lKey = addSpot("SPOT_KEY_365", [cx - 420, cy - 180, -480], accent, 365);
        var lRim = addSpot("SPOT_RIM_220", [cx + 420, cy - 320, -320], "offWhite", 220);
        var lBack = addSpot("SPOT_BACK_280", [cx + 380, cy + 160, 420], accent, 280);

        S.log("[Dept05] Created STUDIO.X 3D Extruded Hero Ring + 3-Point Spotlight Stage.");
        return { hero: ring, lights: [lKey, lRim, lBack] };
    };

    // 8. SonduckFilm (Br_BS5I4E9Y): Motion Tile Edge Extension for Deep Z-Space Parallax Planes
    S.Spatial3D.extendLayerWithMotionTile = function (layer, outW, outH) {
        var mt = S.addEffect(layer, "ADBE Tile", "Parallax_MotionTile");
        S.setProp(mt, "ADBE Tile-0004", outW || 220, "outW");
        S.setProp(mt, "ADBE Tile-0005", outH || 220, "outH");
        S.setProp(mt, "ADBE Tile-0006", 1, "mirrorEdgesOn");
        return mt;
    };

    // 9. Camera Depth of Field + Focus Pull
    S.Spatial3D.setCameraDOF = function (rig, opts) {
        var o = opts || {};
        var camOpts = rig.camera.property("ADBE Camera Options Group");
        camOpts.property("ADBE Camera Depth of Field").setValue(1);
        camOpts.property("ADBE Camera Aperture").setValue(o.aperture !== undefined ? o.aperture : 52);
        camOpts.property("ADBE Camera Blur Level").setValue(o.blurLevel !== undefined ? o.blurLevel : 100);

        var fd = camOpts.property("ADBE Camera Focus Distance");
        if (o.pullFrom !== undefined && o.pullTo !== undefined && o.tStart !== undefined && o.tEnd !== undefined) {
            fd.setValueAtTime(o.tStart, o.pullFrom);
            fd.setValueAtTime(o.tEnd, o.pullTo);
            S.applyStudioEase(fd, "studio");
        } else {
            fd.setValue(o.focusDistance !== undefined ? o.focusDistance : rig.focalZoom);
        }
        return rig.camera;
    };

    // 10. Automatic Background Dimming + Optical Blur when UI Card enters foreground
    S.Spatial3D.addAutoBackgroundDimBlur = function (comp, tIn, tOut, opts) {
        var o = opts || {};
        var rampIn = o.rampInSec || 0.35;
        var rampOut = o.rampOutSec || 0.30;
        var dimPct = (o.dimOpacityPct !== undefined) ? o.dimOpacityPct : 48;
        var blurPx = (o.blurRadius !== undefined) ? o.blurRadius : 12;

        var blurAdj = comp.layers.addSolid(S.safeColor("offWhite"), o.name ? (o.name + "_BG_BLUR") : "SPATIAL_BG_AUTOBLUR", comp.width, comp.height, 1.0, comp.duration);
        blurAdj.adjustmentLayer = true; blurAdj.inPoint = tIn; blurAdj.outPoint = tOut;
        var bb = S.addEffect(blurAdj, "ADBE Box Blur2", "AutoBG_Blur");
        S.setProp(bb, "ADBE Box Blur2-0002", 3, "iter3");
        S.setProp(bb, "ADBE Box Blur2-0004", 1, "repeatEdge");
        var bRad = bb.property("ADBE Box Blur2-0001");
        bRad.setValueAtTime(tIn, 0);
        bRad.setValueAtTime(tIn + rampIn, blurPx);
        if (tOut - tIn > rampIn + rampOut + 0.2) { bRad.setValueAtTime(tOut - rampOut, blurPx); bRad.setValueAtTime(tOut, 0); }
        S.applyStudioEase(bRad, "studio");

        var dim = comp.layers.addSolid(S.safeColor("obsidianDeep"), o.name ? (o.name + "_BG_DIM") : "SPATIAL_BG_AUTODIM", comp.width, comp.height, 1.0, comp.duration);
        dim.inPoint = tIn; dim.outPoint = tOut;
        var op = dim.transform.opacity;
        op.setValueAtTime(tIn, 0);
        op.setValueAtTime(tIn + rampIn, dimPct);
        if (tOut - tIn > rampIn + rampOut + 0.2) { op.setValueAtTime(tOut - rampOut, dimPct); op.setValueAtTime(tOut, 0); }
        S.applyStudioEase(op, "studio");

        S.log("[Dept05] Added Auto Background Dim (" + dimPct + "%) + Blur (" + blurPx + "px).");
        return { blurLayer: blurAdj, dimLayer: dim };
    };

    // 11. Native 3D Camera-Aware Soft Bokeh Particles (CC Particle World, Type 6 = Faded Sphere, ALL 6 Guides OFF!)
    S.Spatial3D.add3DBokehParticles = function (comp, opts) {
        var o = opts || {};
        var accentName = o.accentColor || S.tokens.palette.defaultSceneAccent;
        var lyr = comp.layers.addSolid(S.safeColor("obsidianDeep"), o.name || "SPATIAL_3D_BOKEH_PARTICLES", comp.width, comp.height, 1.0, comp.duration);
        lyr.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
        lyr.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        lyr.blendingMode = BlendingMode.SCREEN;
        lyr.transform.opacity.setValue(o.opacity !== undefined ? o.opacity : 48);

        var pw = S.addEffect(lyr, "CC Particle World", "Studio_3D_Bokeh");
        S.setProp(pw, "CC Particle World-0051", 0, "gridOff");
        S.setProp(pw, "CC Particle World-0052", 0, "horizonOff");
        S.setProp(pw, "CC Particle World-0053", 0, "axisBoxOff");
        S.setProp(pw, "CC Particle World-0055", 0, "motionPathOff");
        S.setProp(pw, "CC Particle World-0060", 0, "producerOff");
        S.setProp(pw, "CC Particle World-0061", 0, "floorOff");

        S.setProp(pw, "CC Particle World-0004", o.birthRate !== undefined ? o.birthRate : 0.45, "birthRate");
        S.setProp(pw, "CC Particle World-0005", o.longevity !== undefined ? o.longevity : 5.5, "longevity");
        S.setProp(pw, "CC Particle World-0010", 1.15, "radX");
        S.setProp(pw, "CC Particle World-0011", 0.68, "radY");
        S.setProp(pw, "CC Particle World-0012", 0.95, "radZ");
        S.setProp(pw, "CC Particle World-0016", 0.08, "vel");
        S.setProp(pw, "CC Particle World-0018", -0.015, "gravUp");
        S.setProp(pw, "CC Particle World-0023", 6, "fadedSphere");
        S.setProp(pw, "CC Particle World-0024", o.birthSize !== undefined ? o.birthSize : 0.024, "bSize");
        S.setProp(pw, "CC Particle World-0025", o.deathSize !== undefined ? o.deathSize : 0.036, "dSize");
        S.setProp(pw, "CC Particle World-0026", 55, "sizeVar");
        S.setProp(pw, "CC Particle World-0027", 55, "maxOp");
        S.setProp(pw, "CC Particle World-0029", S.safeColorRGBA("offWhite"), "bCol");
        S.setProp(pw, "CC Particle World-0030", S.safeColorRGBA(accentName), "dCol");
        S.setProp(pw, "CC Particle World-0104", o.seed || 42, "seed");

        lyr.startTime = lyr.inPoint - 2.5;
        lyr.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
        return lyr;
    };

})(AEStudio);
