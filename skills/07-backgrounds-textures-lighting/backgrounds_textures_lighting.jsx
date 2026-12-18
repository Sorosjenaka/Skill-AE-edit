// ============================================================================
// AE_STUDIO_10DEPT — 07 Backgrounds, Textures & Lighting (backgrounds_textures_lighting.jsx)
// DNA: SonduckFilm (2xXl_vFoRcM, 8oVLS0ZlKC4, DJAR4m4l_PY) |
//      STUDIO.X (zmADBEcBbgA, 71_onM_Fgfs) | Bart_VFX (psfFQX9HIFk, PbBBClzQDUE)
// 100% WINDOWS GPU-CUDA SAFE — ZERO ADBE FRACTAL NOISE!
// ============================================================================

(function (S) {
    S.Backdrop = {};

    function _makeEllipseMask(layer, cx, cy, rx, ry, featherXY) {
        var k = 0.5522847;
        var m = layer.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var ell = new Shape();
        ell.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        ell.inTangents = [[-rx * k, 0], [0, -ry * k], [rx * k, 0], [0, ry * k]];
        ell.outTangents = [[rx * k, 0], [0, ry * k], [-rx * k, 0], [0, -ry * k]];
        ell.closed = true;
        m.property("ADBE Mask Shape").setValue(ell);
        if (featherXY) m.property("ADBE Mask Feather").setValue(featherXY);
        return m;
    }

    // 1. Canonical Living Obsidian Studio Backdrop (Radial Ramp + 4ColorGradient Aurora + 6.5% Grid + Spotlight)
    S.Backdrop.createLivingObsidian = function (comp, opts) {
        var o = opts || {};
        var W = comp.width, H = comp.height, DUR = comp.duration;
        var accentName = o.accentColor || S.tokens.palette.defaultSceneAccent;
        var accentRgb = S.safeColor(accentName);

        var auroraAccent = [accentRgb[0] * 0.42, accentRgb[1] * 0.42, accentRgb[2] * 0.48, 1.0];
        var auroraDeep = [accentRgb[0] * 0.18, accentRgb[1] * 0.22, accentRgb[2] * 0.32, 1.0];
        var obsDeep = S.safeColorRGBA("obsidianDeep");
        var obsSurf = S.safeColorRGBA("obsidianSurface");

        var base = comp.layers.addSolid(S.safeColor("obsidianDeep"), "BG_OBSIDIAN_RADIAL_2D", W, H, 1.0, DUR);
        var ramp = S.addEffect(base, "ADBE Ramp", "Obsidian_RadialRamp");
        S.setProp(ramp, "ADBE Ramp-0001", [W * 0.5, H * 0.44], "startPt");
        S.setProp(ramp, "ADBE Ramp-0002", [0.075, 0.095, 0.145, 1.0], "centerSlate");
        S.setProp(ramp, "ADBE Ramp-0003", [W * 0.5, H * 1.15], "endPt");
        S.setProp(ramp, "ADBE Ramp-0004", obsDeep, "outerObsidian");
        S.setProp(ramp, "ADBE Ramp-0005", 2, "radialShape");
        S.setProp(ramp, "ADBE Ramp-0006", 35, "rampScatter");

        var aurora = comp.layers.addSolid(S.safeColor("obsidianSurface"), "BG_AURORA_MESH_2D", W, H, 1.0, DUR);
        aurora.blendingMode = BlendingMode.SCREEN;
        aurora.transform.opacity.setValue(o.auroraOpacity !== undefined ? o.auroraOpacity : 32);

        var grad4 = S.addEffect(aurora, "ADBE 4ColorGradient", "Aurora_4ColorMesh");
        S.setProp(grad4, "ADBE 4ColorGradient-0001", [W * 0.18, H * 0.22], "p1");
        S.setProp(grad4, "ADBE 4ColorGradient-0002", auroraAccent, "c1");
        S.setProp(grad4, "ADBE 4ColorGradient-0003", [W * 0.84, H * 0.18], "p2");
        S.setProp(grad4, "ADBE 4ColorGradient-0004", obsSurf, "c2");
        S.setProp(grad4, "ADBE 4ColorGradient-0005", [W * 0.22, H * 0.85], "p3");
        S.setProp(grad4, "ADBE 4ColorGradient-0006", obsDeep, "c3");
        S.setProp(grad4, "ADBE 4ColorGradient-0007", [W * 0.82, H * 0.82], "p4");
        S.setProp(grad4, "ADBE 4ColorGradient-0008", auroraDeep, "c4");
        S.setProp(grad4, "ADBE 4ColorGradient-0009", 180, "blend");
        grad4.property("ADBE 4ColorGradient-0001").expression = "[value[0] + Math.sin(time * 0.65) * 240, value[1] + Math.cos(time * 0.50) * 140];";
        grad4.property("ADBE 4ColorGradient-0007").expression = "[value[0] + Math.cos(time * 0.55) * 260, value[1] + Math.sin(time * 0.45) * 160];";

        var agb = S.addEffect(aurora, "ADBE Gaussian Blur 2", "Aurora_Soften");
        S.setProp(agb, "ADBE Gaussian Blur 2-0001", 160, "blur");
        S.setProp(agb, "ADBE Gaussian Blur 2-0003", 1, "repeatEdge");

        var gridLyr = comp.layers.addSolid(S.safeColor("obsidianDeep"), "BG_TECH_GRID_2D", W, H, 1.0, DUR);
        gridLyr.blendingMode = BlendingMode.SCREEN;
        var gridOp = (o.gridOpacity !== undefined) ? o.gridOpacity : 6.5;
        gridLyr.transform.opacity.setValue(gridOp);
        var gr = S.addEffect(gridLyr, "ADBE Grid", "Subtle_TechGrid");
        S.setProp(gr, "ADBE Grid-0002", 3, "whSliders");
        S.setProp(gr, "ADBE Grid-0004", o.gridSpacing || 76, "w");
        S.setProp(gr, "ADBE Grid-0005", o.gridSpacing || 76, "h");
        S.setProp(gr, "ADBE Grid-0006", 1.1, "border");
        S.setProp(gr, "ADBE Grid-0011", 0, "invertOff");
        S.setProp(gr, "ADBE Grid-0012", S.safeColorRGBA("offWhite"), "col");
        S.setProp(gr, "ADBE Grid-0013", 100, "op");
        gr.property("ADBE Grid-0001").expression = "[value[0] + time * 14, value[1] + time * 7];";
        _makeEllipseMask(gridLyr, W * 0.5, H * 0.5, W * 0.44, H * 0.44, [260, 220]);

        var spot = comp.layers.addSolid(accentRgb, "BG_VOLUMETRIC_SPOTLIGHT_2D", W, H, 1.0, DUR);
        spot.blendingMode = BlendingMode.SCREEN;
        spot.transform.opacity.setValue(o.spotlightOpacity !== undefined ? o.spotlightOpacity : 14);
        _makeEllipseMask(spot, W * 0.5, -30, 640, 175, [280, 190]);
        var rfb = S.addEffect(spot, "CC Radial Fast Blur", "Spotlight_VolumetricRays");
        S.setProp(rfb, "CC Radial Fast Blur-0001", [W * 0.5, -20], "center");
        S.setProp(rfb, "CC Radial Fast Blur-0002", 82, "amount");
        S.setProp(rfb, "CC Radial Fast Blur-0003", 2, "brightest");
        rfb.property("CC Radial Fast Blur-0001").expression = "[value[0] + Math.sin(time * 0.65) * 180, value[1]];";

        base.moveToEnd(); aurora.moveBefore(base); gridLyr.moveBefore(aurora); spot.moveBefore(gridLyr);
        S.log("[Dept07] Built Living Obsidian Backdrop (100% GPU-safe, Grid=" + gridOp + "%).");
        return { base: base, aurora: aurora, grid: gridLyr, spotlight: spot };
    };

    // 2. STUDIO.X (zmADBEcBbgA): Interactive Cursor-Illuminated CC Ball Action Dot-Matrix Grid (ZERO Deep Glow!)
    S.Backdrop.createInteractiveDotMatrix = function (comp, opts) {
        var o = opts || {};
        var W = comp.width, H = comp.height, DUR = comp.duration;
        var accent = o.accentColor || "cobalt";

        function makeDotLayer(nm, opPct) {
            var s = comp.layers.addSolid(S.safeColor(accent), nm, W, H, 1.0, DUR);
            s.transform.opacity.setValue(opPct);
            s.blendingMode = BlendingMode.SCREEN;
            var ba = S.addEffect(s, "CC Ball Action", "SX_DotMatrix");
            S.safeSet(ba, "CC Ball Action-0008", o.gridSpacing || 4, "gridSpacing4");
            S.safeSet(ba, "CC Ball Action-0009", o.ballSize || 31, "ballSize31");
            S.safeSet(ba, "CC Ball Action-0010", -75, "shadingNeg75");
            return s;
        }
        var baseDots = makeDotLayer("BG_DOTMATRIX_BASE_26", o.baseOpacity !== undefined ? o.baseOpacity : 26);
        var litDots = makeDotLayer("BG_DOTMATRIX_LIT", 100);
        S.applyStudioGlow(litDots);

        // 2D Circular Track Matte Spotlight locked live via toComp() to cursorLayerName!
        var spotMatte = comp.layers.addShape();
        spotMatte.name = "BG_DOTMATRIX_SPOT_MATTE";
        spotMatte.enabled = false;
        var grp = spotMatte.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var r = o.spotRadius || 210;
        grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([r * 2, r * 2]);
        grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(S.safeColor("offWhite"));
        var sb = S.addEffect(spotMatte, "ADBE Gaussian Blur 2", "Spot_Feather");
        S.setProp(sb, "ADBE Gaussian Blur 2-0001", o.spotFeather || 65, "feather");
        spotMatte.transform.position.setValue([W * 0.5, H * 0.5]);
        if (o.cursorLayerName) {
            spotMatte.transform.position.expression = "var pt = thisComp.layer(\"" + o.cursorLayerName + "\").toComp([0,0,0]); [pt[0], pt[1]];";
        }
        try { litDots.setTrackMatte(spotMatte, TrackMatteType.ALPHA); } catch (e) { litDots.trackMatteType = TrackMatteType.ALPHA; }

        S.log("[Dept07] Built STUDIO.X Interactive CC Ball Action Dot-Matrix Grid (Spacing=" + (o.gridSpacing || 4) + ").");
        return { baseDots: baseDots, litDots: litDots, spotMatte: spotMatte };
    };

    // 3. SonduckFilm (2xXl_vFoRcM / Br_BS5I4E9Y): GPU-Safe Zero-Fractal-Noise Floating Ambient Dust (CC Ball Action)
    S.Backdrop.createGPUAmbientParticles = function (comp, opts) {
        var o = opts || {};
        var s = comp.layers.addSolid(S.safeColor(o.color || "offWhite"), o.name || "BG_GPU_AMBIENT_DUST", comp.width, comp.height, 1.0, comp.duration);
        s.blendingMode = BlendingMode.SCREEN;
        s.transform.opacity.setValue(o.opacity !== undefined ? o.opacity : 38);
        var ba = S.addEffect(s, "CC Ball Action", "Sonduck_GPUDust");
        S.safeSet(ba, "CC Ball Action-0001", o.scatter || 900, "scatter900");
        S.safeSet(ba, "CC Ball Action-0008", o.gridSpacing || 33, "spacing33");
        S.safeSet(ba, "CC Ball Action-0009", o.ballSize || 6, "size6");
        S.safeSet(ba, "CC Ball Action-0010", -75, "shadingNeg75");
        try {
            var rotProp = ba.property("CC Ball Action-0003");
            if (rotProp) rotProp.expression = "time * " + (o.driftSpeed || 20) + ";";
        } catch (e) {}
        S.log("[Dept07] Created SonduckFilm GPU-Safe Ambient Dust (CC Ball Action, ZERO Fractal Noise!).");
        return s;
    };

    // 4. SonduckFilm (2xXl_vFoRcM "Explore The Future"): Tapered Horizon Glowing Crescent Arc
    S.Backdrop.createTaperedHorizonGlowArc = function (comp, opts) {
        var o = opts || {};
        var W = comp.width, H = comp.height;
        var sh = comp.layers.addShape();
        sh.name = o.name || "BG_HORIZON_GLOW_ARC";
        sh.blendingMode = BlendingMode.SCREEN;
        sh.transform.position.setValue([W * 0.5, o.centerY || (H * 1.18)]);

        var cont = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        cont.addProperty("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([o.diameter || 1680, o.diameter || 1680]);
        var st = cont.addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue(S.safeColor("offWhite"));
        st.property("ADBE Vector Stroke Width").setValue(o.strokeWidth || 10);
        try {
            var taper = st.property("ADBE Vector Stroke Taper");
            if (taper) {
                taper.property("ADBE Vector Taper Start Length").setValue(100);
                taper.property("ADBE Vector Taper End Length").setValue(100);
            }
        } catch (e) {}
        var tr = cont.addProperty("ADBE Vector Filter - Trim");
        tr.property("ADBE Vector Trim Start").setValue(0);
        tr.property("ADBE Vector Trim End").setValue(o.arcPct || 28);
        tr.property("ADBE Vector Trim Offset").setValue(o.arcOffsetDeg || -50);

        var gb = S.addEffect(sh, "ADBE Gaussian Blur 2", "Horizon_Soften");
        S.setProp(gb, "ADBE Gaussian Blur 2-0001", 9.4, "blur94");
        S.setProp(gb, "ADBE Gaussian Blur 2-0003", 1, "repeatOn");
        var rfb = S.addEffect(sh, "CC Radial Fast Blur", "Horizon_Rays");
        S.setProp(rfb, "CC Radial Fast Blur-0001", [W * 0.5, H * 0.62], "center");
        S.setProp(rfb, "CC Radial Fast Blur-0002", 70, "amt70");
        S.setProp(rfb, "CC Radial Fast Blur-0003", 2, "brightest");
        var tri = S.addEffect(sh, "ADBE Tritone", "Horizon_Tint");
        S.setProp(tri, "ADBE Tritone-0002", S.safeColorRGBA(o.accentColor || "amber"), "midtone");
        S.applyStudioGlow(sh);
        S.log("[Dept07] Created SonduckFilm Tapered Horizon Glow Arc.");
        return sh;
    };

    // 5. STUDIO.X (71_onM_Fgfs): Dual Orbiting Contrasting Light Orbs (for Refractive Liquid Glass Backdrops!)
    S.Backdrop.createOrbitingGlassLightOrbs = function (comp, opts) {
        var o = opts || {};
        var W = comp.width, H = comp.height, DUR = comp.duration;
        var specs = [
            { nm: "BG_GLASS_ORB_CYAN", col: o.colorA || "iceCyan", cx: W * 0.34, cy: H * 0.44, rx: 220, phase: 0, spd: 0.7 },
            { nm: "BG_GLASS_ORB_AMBER", col: o.colorB || "amber", cx: W * 0.66, cy: H * 0.56, rx: 210, phase: 3.14, spd: 0.6 }
        ];
        var orbs = [];
        for (var i = 0; i < specs.length; i++) {
            var sp = specs[i];
            var sh = comp.layers.addShape();
            sh.name = sp.nm; sh.inPoint = 0; sh.outPoint = DUR;
            sh.blendingMode = BlendingMode.SCREEN;
            sh.transform.opacity.setValue(o.opacity !== undefined ? o.opacity : 78);
            var cont = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group");
            cont.addProperty("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([o.orbSize || 340, o.orbSize || 340]);
            cont.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(S.safeColor(sp.col));
            sh.transform.position.setValue([sp.cx, sp.cy]);
            sh.transform.position.expression = "[value[0] + Math.sin(time * " + sp.spd + " + " + sp.phase + ") * " + sp.rx + ", value[1] + Math.cos(time * " + (sp.spd * 0.8) + " + " + sp.phase + ") * 130];";
            var bb = S.addEffect(sh, "ADBE Box Blur2", "Orb_Blur");
            S.setProp(bb, "ADBE Box Blur2-0001", 48, "rad48");
            S.setProp(bb, "ADBE Box Blur2-0002", 3, "iter3");
            S.applyStudioGlow(sh);
            orbs.push(sh);
        }
        S.log("[Dept07] Built STUDIO.X Orbiting Contrasting Glass Light Orbs (native 16-bit Glow).");
        return orbs;
    };

    // 6. Bart_VFX (psfFQX9HIFk): Backlit Silhouette Volumetric God Rays (CC Radial Fast Blur Brightest = 80)
    S.Backdrop.addBacklitGodRays = function (comp, silhouetteLayer, sunXY, opts) {
        var o = opts || {};
        var dup = silhouetteLayer.duplicate();
        dup.name = silhouetteLayer.name + "_GODRAYS";
        dup.moveAfter(silhouetteLayer);
        dup.blendingMode = BlendingMode.SCREEN;
        var rfb = S.addEffect(dup, "CC Radial Fast Blur", "Bart_BacklitGodRays");
        S.setProp(rfb, "CC Radial Fast Blur-0001", sunXY || [comp.width * 0.5, comp.height * 0.35], "sunPt");
        S.setProp(rfb, "CC Radial Fast Blur-0002", o.amount !== undefined ? o.amount : 80, "amt80");
        S.setProp(rfb, "CC Radial Fast Blur-0003", 2, "brightest");
        _makeEllipseMask(dup, (sunXY ? sunXY[0] : comp.width * 0.5), (sunXY ? sunXY[1] : comp.height * 0.35), o.maskRadius || 420, o.maskRadius || 420, [220, 220]);
        return dup;
    };

    // 7. Bart_VFX (PbBBClzQDUE): Flickering Archival Documentary Backdrop (Exposure -4.5 + wiggle(10,1))
    S.Backdrop.applyFlickeringArchivalBackdrop = function (layer, opts) {
        var o = opts || {};
        var ex = S.addEffect(layer, "ADBE Exposure2", "Doc_FlickerExposure");
        var ep = ex.property("ADBE Exposure2-0003");
        ep.setValue(o.exposure !== undefined ? o.exposure : -4.5);
        ep.expression = "wiggle(" + (o.freq || 10) + ", " + (o.amp || 1.0) + ");";
        return ex;
    };

    // 8. Subtle CC Light Sweep helper for hero graphics, logos, or cards
    S.Backdrop.addHeroLightSweep = function (layer, opts) {
        var o = opts || {};
        var tStart = (o.startSec !== undefined) ? o.startSec : (layer.inPoint + 0.35);
        var dur = o.durationSec || 0.85;
        var sw = S.addEffect(layer, "CC Light Sweep", o.name || "Hero_LightSweep");
        S.setProp(sw, "CC Light Sweep-0002", o.direction !== undefined ? o.direction : -30, "dir");
        S.setProp(sw, "CC Light Sweep-0003", 3, "smooth");
        S.setProp(sw, "CC Light Sweep-0004", o.width || 95, "width");
        S.setProp(sw, "CC Light Sweep-0005", o.sweepIntensity || 38, "sweepInt");
        S.setProp(sw, "CC Light Sweep-0006", o.edgeIntensity || 28, "edgeInt");
        S.setProp(sw, "CC Light Sweep-0007", o.edgeThickness || 2.5, "edgeThick");
        S.setProp(sw, "CC Light Sweep-0008", S.safeColorRGBA(o.color || "offWhite"), "color");
        var cProp = sw.property("CC Light Sweep-0001");
        cProp.setValueAtTime(tStart, o.fromXY || [240, 260]);
        cProp.setValueAtTime(tStart + dur, o.toXY || [1680, 820]);
        S.applyStudioEase(cProp, "studio");
        return sw;
    };

    // 9. Resource Boy Curated Paper / Grain Texture Overlay (100% GPU-CUDA Safe — ZERO ADBE Fractal Noise!)
    S.Backdrop.addResourceBoyTexture = function (comp, filePath, opts) {
        var o = opts || {};
        var f = new File(filePath);
        if (!f.exists) {
            S.log("[Dept07-WARN] Resource Boy texture not found: " + filePath);
            return null;
        }
        var ftg = app.project.importFile(new ImportOptions(f));
        var lyr = comp.layers.add(ftg);
        lyr.name = o.name || ("TEX_RB_" + f.name.replace(/\.[^.]+$/, ""));
        lyr.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
        lyr.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        lyr.blendingMode = o.blendingMode || BlendingMode.SOFT_LIGHT;
        lyr.transform.opacity.setValue(o.opacity !== undefined ? o.opacity : 14);
        var sx = (comp.width / ftg.width) * 108;
        var sy = (comp.height / ftg.height) * 108;
        var sc = Math.max(sx, sy);
        lyr.transform.scale.setValue([sc, sc]);
        lyr.transform.position.setValue([comp.width * 0.5, comp.height * 0.5]);
        if (o.paperBoilFps) {
            var fps = Number(o.paperBoilFps) || 8;
            lyr.transform.position.expression =
                "posterizeTime(" + fps + ");\r" +
                "seedRandom(Math.floor(time * " + fps + "), true);\r" +
                "value + [random(-24, 24), random(-16, 16)];";
        }
        S.log("[Dept07] Mounted Resource Boy texture overlay '" + lyr.name + "' (op=" + (o.opacity !== undefined ? o.opacity : 14) + "%)");
        return lyr;
    };

})(AEStudio);
