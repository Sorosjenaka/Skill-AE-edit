// ============================================================================
// AE_STUDIO_10DEPT — 08 Color Grade & Finishing VFX (color_grade_finishing.jsx)
// DNA: SonduckFilm (8oVLS0ZlKC4, Br_BS5I4E9Y) | Bart_VFX (I5_TTAhPrxI, nLrhFft-lS8, PbBBClzQDUE) |
//      Bricks (hr5DR3LClrM) | STUDIO.X (71_onM_Fgfs) | jayd3nfx (XLOwAihsftE)
// 100% Native AE 2026 16-Bit Anti-AI-Slop Finishing Stack — ZERO 3rd-Party Required!
// ============================================================================

(function (S) {
    S.Finishing = {};

    S.Finishing.MASTER_LAYER_NAME = "STUDIO_MASTER_FINISH_2D";
    var masterFinishTag = "[[AEStudio:master-finish=v1]]";

    S.Finishing.isOwnedMasterFinishing = function (layer) {
        if (!layer.adjustmentLayer) return false;
        var lines = String(layer.comment || "").split(/\r\n|\r|\n/);
        for (var i = 0; i < lines.length; i++) if (lines[i] === masterFinishTag) return true;
        return false;
    };

    S.Finishing.findMasterFinishing = function (comp) {
        var legacy = null;
        for (var i = 1; i <= comp.numLayers; i++) {
            var layer = comp.layer(i);
            if (S.Finishing.isOwnedMasterFinishing(layer)) return layer;
            if (legacy || !layer.adjustmentLayer ||
                (layer.name !== S.Finishing.MASTER_LAYER_NAME && layer.name !== "MASTER_ANTI_SLOP_GRADE")) continue;
            // Do not assume that a matching name means this is our adjustment.
            var parade = layer.property("ADBE Effect Parade");
            var glow = false, grain = false, vignette = false;
            for (var j = 1; parade && j <= parade.numProperties; j++) {
                var fx = parade.property(j);
                if (fx.matchName === "ADBE Glo2" || (fx.name === "Studio_DeepGlow" && fx.matchName === S.Finishing.findDeepGlowMatchName())) glow = true;
                if (fx.matchName === "ADBE Noise2") grain = true;
                if (fx.matchName === "CS Vignette") vignette = true;
            }
            if (glow && grain && vignette) legacy = layer;
        }
        return legacy;
    };

    S.Finishing.findDeepGlowMatchName = function () {
        for (var i = 0; i < app.effects.length; i++) {
            var ef = app.effects[i];
            var dn = (ef.displayName || "").toLowerCase();
            var mn = (ef.matchName || "").toLowerCase();
            if (dn.indexOf("deep glow") >= 0 || mn.indexOf("deepglow") >= 0 || mn.indexOf("pe_deep") >= 0) {
                return ef.matchName;
            }
        }
        return null;
    };

    function _addEllipseMask(layer, cx, cy, rx, ry, mode, featherXY) {
        var k = 0.5522847;
        var m = layer.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var ell = new Shape();
        ell.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        ell.inTangents = [[-rx * k, 0], [0, -ry * k], [rx * k, 0], [0, ry * k]];
        ell.outTangents = [[rx * k, 0], [0, ry * k], [-rx * k, 0], [0, -ry * k]];
        ell.closed = true;
        m.property("ADBE Mask Shape").setValue(ell);
        m.maskMode = mode;
        if (featherXY) m.property("ADBE Mask Feather").setValue(featherXY);
        return m;
    }

    // 1. Mandatory Layer #1 Master Top Finishing Adjustment Layer (16-bit, Exponential Glow, Unsharp, 3% Mono Grain, Vignette)
    S.Finishing.applyMasterFinishing = function (comp, opts) {
        var o = opts || {};
        var cfg = S.tokens.finishing;
        if (app.project.bitsPerChannel < 16) app.project.bitsPerChannel = 16;

        var existing = S.Finishing.findMasterFinishing(comp);
        if (existing) return { layer: existing, glowMode: "existing" };
        var name = S.Finishing.MASTER_LAYER_NAME;
        for (var i = 1; i <= comp.numLayers; i++) {
            if (comp.layer(i).name === name) {
                name += " (AEStudio)";
                break;
            }
        }
        var adj = comp.layers.addSolid(S.safeColor("offWhite"), name, comp.width, comp.height, 1.0, comp.duration);
        try {
            adj.adjustmentLayer = true;
            adj.threeDLayer = false;
            adj.moveToBeginning();

            var dgMatch = S.Finishing.findDeepGlowMatchName();
            var glowUsed = "EXPONENTIAL_3STACK_ADBE_GLO2";
            if (dgMatch && !o.forceNativeGlow) {
                S.addEffect(adj, dgMatch, "Studio_DeepGlow");
                glowUsed = dgMatch;
            } else {
                var stacks = o.exponentialGlow || cfg.exponentialGlow;
                for (var g = 0; g < stacks.length; g++) {
                    var st = stacks[g];
                    var gl = S.addEffect(adj, "ADBE Glo2", st.name);
                    S.setProp(gl, "ADBE Glo2-0001", 2, "colorChannels");
                    S.setProp(gl, "ADBE Glo2-0002", S.pctTo255(st.thresholdPct), "threshold0_255");
                    S.setProp(gl, "ADBE Glo2-0003", st.radius, "radius");
                    S.setProp(gl, "ADBE Glo2-0004", st.intensity, "intensity");
                    S.setProp(gl, "ADBE Glo2-0005", 2, "compositeOnTop");
                    S.setProp(gl, "ADBE Glo2-0006", 2, "screenOperation");
                }
            }

            var us = S.addEffect(adj, "ADBE Unsharp Mask2", "Studio_MicroCrisp");
            S.setProp(us, "ADBE Unsharp Mask2-0004", 0, "colorModeRGB");
            S.setProp(us, "ADBE Unsharp Mask2-0001", o.unsharpAmount !== undefined ? o.unsharpAmount : cfg.unsharpAmount, "amount");
            S.setProp(us, "ADBE Unsharp Mask2-0002", o.unsharpRadius !== undefined ? o.unsharpRadius : cfg.unsharpRadius, "radius");

            var ns = S.addEffect(adj, "ADBE Noise2", "Studio_MonoGrain_3pct");
            S.setProp(ns, "ADBE Noise2-0001", o.grainPct !== undefined ? o.grainPct : cfg.monoFilmGrainPct, "amount");
            S.setProp(ns, "ADBE Noise2-0002", 0, "monochromatic");
            S.setProp(ns, "ADBE Noise2-0003", 1, "clippingOn");

            var vig = S.addEffect(adj, "CS Vignette", "Studio_CinemaVignette");
            S.setProp(vig, "CS Vignette-0001", o.vignetteAmount !== undefined ? o.vignetteAmount : cfg.vignetteAmount, "amount");
            S.setProp(vig, "CS Vignette-0002", 45, "angleOfView");
            S.setProp(vig, "CS Vignette-0005", cfg.vignettePinHighlights, "pinHighlights");

            S.log("[Dept08] Applied Layer #1 Master Finishing (" + app.project.bitsPerChannel + "-bit, glow=" + glowUsed + ").");
            adj.comment = masterFinishTag;
        } catch (e) {
            // Only roll back the new layer; never delete a pre-existing layer.
            adj.remove();
            throw e;
        }
        return { layer: adj, glowMode: glowUsed };
    };

    // 2. Bart_VFX (I5_TTAhPrxI): Peripheral Optical Edge FX (Inverted Feathered Ellipse + Spin Radial Blur 2.0 + Native VR CA)
    S.Finishing.applyPeripheralOpticalEdgeFX = function (comp, opts) {
        var o = opts || {};
        var W = comp.width, H = comp.height;
        var adj = comp.layers.addSolid(S.safeColor("offWhite"), o.name || "FINISH_PERIPHERAL_OPTICS", W, H, 1.0, comp.duration);
        adj.adjustmentLayer = true; adj.threeDLayer = false;
        _addEllipseMask(adj, W * 0.5, H * 0.5, W * 0.42, H * 0.42, MaskMode.SUBTRACT, [o.feather || 210, o.feather || 210]);

        var rb = S.addEffect(adj, "ADBE Radial Blur", "Peripheral_SpinBlur");
        S.setProp(rb, "ADBE Radial Blur-0001", o.spinAmount !== undefined ? o.spinAmount : 2.0, "amt2");
        S.setProp(rb, "ADBE Radial Blur-0003", 1, "spinType");

        try {
            var ca = S.addEffect(adj, "ADBE VR Chromatic Aberrations", "Peripheral_NativeCA");
            S.safeSet(ca, "ADBE VR Chromatic Aberrations-0001", o.caPx || 3.0, "redShift");
            S.safeSet(ca, "ADBE VR Chromatic Aberrations-0003", -(o.caPx || 3.0), "blueShift");
        } catch (e) {}
        S.log("[Dept08] Added Bart_VFX Peripheral Optical Edge FX (Spin=2.0 + Native VR CA).");
        return adj;
    };

    // 3. Bricks (hr5DR3LClrM): Iman Gadzhi 2-Layer Optical Lens Wrap (Peripheral Box Blur 5 + Optics Compensation FOV 10 + Vignette)
    S.Finishing.applyBricksOpticalLensWrap = function (comp, opts) {
        var o = opts || {};
        var W = comp.width, H = comp.height;

        var blurAdj = comp.layers.addSolid(S.safeColor("offWhite"), "BRICKS_PERIPHERAL_BLUR", W, H, 1.0, comp.duration);
        blurAdj.adjustmentLayer = true; blurAdj.threeDLayer = false;
        _addEllipseMask(blurAdj, W * 0.5, H * 0.5, W * 0.38, H * 0.38, MaskMode.SUBTRACT, [400, 400]);
        var bb = S.addEffect(blurAdj, "ADBE Box Blur2", "Bricks_EdgeBlur5");
        S.setProp(bb, "ADBE Box Blur2-0001", o.blurRadius !== undefined ? o.blurRadius : 5.0, "rad5");
        S.setProp(bb, "ADBE Box Blur2-0002", 3, "iter3");
        S.setProp(bb, "ADBE Box Blur2-0004", 1, "repeatOn");

        var fxAdj = comp.layers.addSolid(S.safeColor("offWhite"), "BRICKS_OPTICS_WRAP", W, H, 1.0, comp.duration);
        fxAdj.adjustmentLayer = true; fxAdj.threeDLayer = false;
        var oc = S.addEffect(fxAdj, "ADBE Optics Compensation", "Bricks_OpticsFOV10");
        S.setProp(oc, "ADBE Optics Compensation-0001", o.fov !== undefined ? o.fov : 10.0, "fov10");
        S.setProp(oc, "ADBE Optics Compensation-0002", 1, "reverseLensOn");
        var vig = S.addEffect(fxAdj, "CS Vignette", "Bricks_LensVignette");
        S.setProp(vig, "CS Vignette-0001", o.vignetteAmount !== undefined ? o.vignetteAmount : 36, "amt");
        S.setProp(vig, "CS Vignette-0005", 100, "pinHighlights");

        S.log("[Dept08] Applied Bricks Optical Lens Wrap (Blur=5/F400 + Optics FOV=10 Reverse + Vignette).");
        return { blurLayer: blurAdj, opticsLayer: fxAdj };
    };

    // 4. Bricks (hr5DR3LClrM): CUDA-Safe Non-Destructive Rounded Corners (ADBE Roughen Edges, Fractal Influence = 0)
    S.Finishing.applyNonDestructiveRoundedCorners = function (layer, radiusPx) {
        var re = S.addEffect(layer, "ADBE Roughen Edges", "NonDestructive_RoundCorners");
        S.setProp(re, "ADBE Roughen Edges-0002", radiusPx !== undefined ? radiusPx : 25, "border");
        S.setProp(re, "ADBE Roughen Edges-0003", 10.0, "sharpness10");
        S.setProp(re, "ADBE Roughen Edges-0004", 0.0, "fractalZero");
        return re;
    };

    // 5. Bart_VFX (nLrhFft-lS8): Full 7-Effect Anti-Flat Tactile Surface Stack (100% Native AE 2026!)
    S.Finishing.applyAntiFlatTactileStack = function (layer, textureLayer, opts) {
        var o = opts || {};
        var mos = S.addEffect(layer, "ADBE Mosaic", "Tactile_Mosaic250");
        S.setProp(mos, "ADBE Mosaic-0001", o.mosaicBlocks || 250, "hBlocks");
        mos.property("ADBE Mosaic-0002").expression = "effect(\"Tactile_Mosaic250\")(\"Horizontal Blocks\");";

        var bb = S.addEffect(layer, "ADBE Box Blur2", "Tactile_Melt1");
        S.setProp(bb, "ADBE Box Blur2-0001", 1.0, "rad1");
        S.setProp(bb, "ADBE Box Blur2-0002", 3, "iter3");
        S.setProp(bb, "ADBE Box Blur2-0004", 1, "repeatOn");

        var gl = S.addEffect(layer, "ADBE Glo2", "Tactile_Glow");
        S.setProp(gl, "ADBE Glo2-0002", S.pctTo255(60), "thresh");
        S.setProp(gl, "ADBE Glo2-0003", 40, "rad40");
        S.setProp(gl, "ADBE Glo2-0004", 0.6, "int06");
        S.setProp(gl, "ADBE Glo2-0006", 2, "screen");

        var sw = S.addEffect(layer, "CC Light Sweep", "Tactile_Sweep");
        S.setProp(sw, "CC Light Sweep-0002", -30, "dirNeg30");
        S.setProp(sw, "CC Light Sweep-0003", 3, "smooth");
        S.setProp(sw, "CC Light Sweep-0004", 200, "width200");
        S.setProp(sw, "CC Light Sweep-0005", 60, "sweep60");
        S.setProp(sw, "CC Light Sweep-0006", 50, "edge50");
        S.setProp(sw, "CC Light Sweep-0007", 4.0, "thick4");
        var swC = sw.property("CC Light Sweep-0001");
        swC.setValueAtTime(layer.inPoint, [200, 540]);
        swC.setValueAtTime(layer.inPoint + 1.5, [1720, 540]);
        S.applyStudioEase(swC, "pingpong");
        swC.expression = "loopOut(\"pingpong\");";

        // Dual-stack native soft shadow replacement for Shadow Studio 3
        var ds1 = S.addEffect(layer, "ADBE Drop Shadow", "Tactile_ShadNear");
        S.setProp(ds1, "ADBE Drop Shadow-0001", S.safeColorRGBA("obsidianDeep"), "col");
        S.setProp(ds1, "ADBE Drop Shadow-0002", 190, "op");
        S.setProp(ds1, "ADBE Drop Shadow-0003", 135, "dir");
        S.setProp(ds1, "ADBE Drop Shadow-0004", 10, "dist");
        S.setProp(ds1, "ADBE Drop Shadow-0005", 12, "soft");

        var ds2 = S.addEffect(layer, "ADBE Drop Shadow", "Tactile_ShadFar");
        S.setProp(ds2, "ADBE Drop Shadow-0001", S.safeColorRGBA("obsidianDeep"), "col");
        S.setProp(ds2, "ADBE Drop Shadow-0002", 115, "op");
        S.setProp(ds2, "ADBE Drop Shadow-0003", 135, "dir");
        S.setProp(ds2, "ADBE Drop Shadow-0004", 28, "dist");
        S.setProp(ds2, "ADBE Drop Shadow-0005", 44, "soft");

        var ns = S.addEffect(layer, "ADBE Noise2", "Tactile_Grain10");
        S.setProp(ns, "ADBE Noise2-0001", o.grainPct || 10, "amt10");
        S.setProp(ns, "ADBE Noise2-0002", 0, "mono");

        if (textureLayer) {
            var sl = S.addEffect(layer, "ADBE Slider Control", "BoilAmount");
            sl.property("ADBE Slider Control-0001").setValue(o.boilPx || 3.0);
            var dm = S.addEffect(layer, "ADBE Displacement Map", "Tactile_BoilDisp");
            S.safeSet(dm, "ADBE Displacement Map-0001", textureLayer.index, "mapLyr");
            dm.property("ADBE Displacement Map-0003").expression = "posterizeTime(10); wiggle(5, effect(\"BoilAmount\")(\"Slider\"));";
            dm.property("ADBE Displacement Map-0005").expression = "posterizeTime(10); wiggle(5, effect(\"BoilAmount\")(\"Slider\"));";
        }
        S.log("[Dept08] Applied Bart_VFX 7-Effect Anti-Flat Tactile Stack on '" + layer.name + "'.");
        return layer;
    };

    // 6. Bart_VFX (PbBBClzQDUE) + SonduckFilm (Br_BS5I4E9Y): Archival Documentary CRT Mesh + Posterize + Flicker
    S.Finishing.applyArchivalDocumentaryGrade = function (comp, opts) {
        var o = opts || {};
        var W = comp.width, H = comp.height;
        var adj = comp.layers.addSolid(S.safeColor("offWhite"), o.name || "FINISH_ARCHIVAL_DOC", W, H, 1.0, comp.duration);
        adj.adjustmentLayer = true; adj.threeDLayer = false;

        if (o.crtMesh !== false) {
            var vb1 = S.addEffect(adj, "ADBE Venetian Blinds", "CRT_Mesh_0");
            S.setProp(vb1, "ADBE Venetian Blinds-0001", 10, "comp10");
            S.setProp(vb1, "ADBE Venetian Blinds-0002", 0, "dir0");
            S.setProp(vb1, "ADBE Venetian Blinds-0003", 3, "width3");
            var vb2 = S.addEffect(adj, "ADBE Venetian Blinds", "CRT_Mesh_90");
            S.setProp(vb2, "ADBE Venetian Blinds-0001", 10, "comp10");
            S.setProp(vb2, "ADBE Venetian Blinds-0002", 90, "dir90");
            S.setProp(vb2, "ADBE Venetian Blinds-0003", 3, "width3");
        }
        if (o.posterizeLevel) {
            var p = S.addEffect(adj, "ADBE Posterize", "Doc_Posterize");
            S.setProp(p, "ADBE Posterize-0001", o.posterizeLevel, "level");
        }
        var bc = S.addEffect(adj, "ADBE Brightness & Contrast 2", "Doc_ProjectorFlicker");
        bc.property("ADBE Brightness & Contrast 2-0001").expression = "wiggle(6, 4);";

        S.log("[Dept08] Applied Archival Documentary Finishing (CRT Mesh + Projector Flicker).");
        return adj;
    };

    // 7. SonduckFilm (8oVLS0ZlKC4): Native Organic Liquid Metaball Fusion Precomp (Gaussian Blur 100 + Simple Choker 42)
    S.Finishing.createOrganicMetaballMorphPrecomp = function (comp, layerIndices, opts) {
        var o = opts || {};
        var pre = comp.layers.precompose(layerIndices, o.name || "PRE_METABALL_MORPH", true);
        var adj = pre.layers.addSolid(S.safeColor("offWhite"), "METABALL_FUSION_ADJ", pre.width, pre.height, 1.0, pre.duration);
        adj.adjustmentLayer = true; adj.moveToBeginning();
        var gb = S.addEffect(adj, "ADBE Gaussian Blur 2", "Meta_Blur100");
        S.setProp(gb, "ADBE Gaussian Blur 2-0001", o.blurriness !== undefined ? o.blurriness : 100.0, "blur100");
        var sc = S.addEffect(adj, "ADBE Simple Choker", "Meta_Choker42");
        S.setProp(sc, "ADBE Simple Choker-0001", o.choke !== undefined ? o.choke : 42.0, "choke42");
        S.log("[Dept08] Built SonduckFilm Native Metaball Fusion Precomp (Blur=100 + Simple Choker=42).");
        return pre;
    };

    // 8. jayd3nfx (XLOwAihsftE): Selective Camera-Less Z-Depth Polish (Airy 14% Drop Shadow + Repeat-Edge Gaussian Blur)
    S.Finishing.applySelectiveDepthPolish = function (layer, zDistancePx, opts) {
        var o = opts || {};
        var ds = S.addEffect(layer, "ADBE Drop Shadow", "Airy_StudioShadow");
        S.setProp(ds, "ADBE Drop Shadow-0001", S.safeColorRGBA("obsidianDeep"), "col");
        S.setProp(ds, "ADBE Drop Shadow-0002", S.pctTo255(o.shadowOpacityPct || 16), "op16");
        S.setProp(ds, "ADBE Drop Shadow-0003", 135, "dir");
        S.setProp(ds, "ADBE Drop Shadow-0004", o.distance || 30, "dist");
        S.setProp(ds, "ADBE Drop Shadow-0005", o.softness || 12, "soft");

        if (zDistancePx && Math.abs(zDistancePx) > 120) {
            var blurVal = Math.min(24, Math.abs(zDistancePx) * 0.032);
            var gb = S.addEffect(layer, "ADBE Gaussian Blur 2", "Selective_ZDepthBlur");
            S.setProp(gb, "ADBE Gaussian Blur 2-0001", blurVal, "blur");
            S.setProp(gb, "ADBE Gaussian Blur 2-0003", 1, "repeatOn");
        }
        return layer;
    };

})(AEStudio);
