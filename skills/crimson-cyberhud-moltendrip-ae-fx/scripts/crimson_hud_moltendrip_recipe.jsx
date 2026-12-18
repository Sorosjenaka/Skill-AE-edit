/**
 * crimson_hud_moltendrip_recipe.jsx (v2.0 — 30fps/60fps Cinema Grade)
 * Pure ES3 modular recipe extension for AE Studio 10-Department SDK v3.0.0-master5.
 * Reverse-engineered from R7ANIED's Dark-Crimson Cyber-HUD & Molten Liquid-Drip Promo.
 *
 * STRICT HARDWARE & QUALITY LAWS:
 * - ZERO Fractal-Noise shader (100% Windows GPU CUDA safe)
 * - ZERO paid 3rd-party plugins (replaces Saber, Optical Flares, Deep Glow natively)
 * - 16-bit color, True Blood-Crimson A&B Optical Glow (ZERO washed-out pink)
 */
(function (AEStudio) {
    if (!AEStudio) {
        throw new Error("Load AEStudio Core SDK (00-core-sdk-and-linter/ae_studio_sdk.jsx) before crimson_hud_moltendrip_recipe.jsx");
    }

    var CrimsonDripFX = {};

    /**
     * 0. True Blood-Crimson (or Fiery Amber) A&B Optical 3-Stack Exponential Glow.
     * Uses ADBE Glo2-0007 = 2 (A & B Colors) so halos burn pure saturated blood crimson
     * with white-hot inner cores instead of pastel coral-pink!
     */
    CrimsonDripFX.addOpticalABGlow = function (layer, opts) {
        opts = opts || {};
        var mode = opts.mode || "crimson"; // "crimson" | "amber" | "whiteCrimson"
        var colorA = opts.colorA || (mode === "amber" ? [1.0, 0.96, 0.82, 1.0] : [1.0, 0.90, 0.90, 1.0]);
        var colorB = opts.colorB || (mode === "amber" ? [1.0, 0.24, 0.02, 1.0] : [1.0, 0.015, 0.035, 1.0]);
        var radii = opts.radii || [12, 48, 145];
        var intens = opts.intensities || [0.95, 0.62, 0.34];
        var scale = opts.mult !== undefined ? opts.mult : 1.0;
        var threshPct = opts.thresholdPct !== undefined ? opts.thresholdPct : 42;

        for (var i = 0; i < radii.length; i++) {
            var g = AEStudio.addEffect(layer, "ADBE Glo2", "OptGlow_" + mode + "_" + (i + 1));
            if (g) {
                AEStudio.safeSet(g, "ADBE Glo2-0002", AEStudio.pctTo255(threshPct));
                AEStudio.safeSet(g, "ADBE Glo2-0003", radii[i]);
                AEStudio.safeSet(g, "ADBE Glo2-0004", intens[i] * scale);
                AEStudio.safeSet(g, "ADBE Glo2-0006", 2); // Glow Operation: Screen
                AEStudio.safeSet(g, "ADBE Glo2-0007", 2); // Glow Colors: A & B Colors
                AEStudio.safeSet(g, "ADBE Glo2-0011", 50); // A & B Midpoint
                AEStudio.safeSet(g, "ADBE Glo2-0012", colorA);
                AEStudio.safeSet(g, "ADBE Glo2-0013", colorB);
            }
        }
        return layer;
    };

    /**
     * 1. Native Dual-Core Electric Saber Perimeter Trace (replaces Video Copilot Saber).
     * Draws an outer blazing blood-crimson plasma stroke + razor white-hot inner lightning core
     * driven by identical Trim Paths + Turbulent Displace + A&B Optical Blood Glow.
     */
    CrimsonDripFX.createElectricPerimeterTrace = function (comp, opts) {
        opts = opts || {};
        var w = opts.width || 276;
        var h = opts.height || 276;
        var r = opts.cornerRadius || 48;
        var inPt = opts.inPoint !== undefined ? opts.inPoint : 0;
        var outPt = opts.outPoint !== undefined ? opts.outPoint : comp.duration;
        var arcLen = opts.arcLengthPct || 46;
        var spinDeg = opts.spinSpeedDeg || 220;

        var lyr = comp.layers.addShape();
        lyr.name = opts.name || "FX_ELECTRIC_SABER_TRACE";
        lyr.inPoint = inPt;
        lyr.outPoint = outPt;
        lyr.threeDLayer = opts.is3D !== undefined ? opts.is3D : false;
        lyr.motionBlur = true;
        lyr.blendingMode = BlendingMode.SCREEN;

        var root = lyr.property("ADBE Root Vectors Group");

        // Top group (renders ON TOP): razor white-hot inner lightning core
        var coreGrp = root.addProperty("ADBE Vector Group");
        coreGrp.name = "WhiteHotCore";
        var cVecs = coreGrp.property("ADBE Vectors Group");
        var cRect = cVecs.addProperty("ADBE Vector Shape - Rect");
        AEStudio.safeSet(cRect, "ADBE Vector Rect Size", [w, h]);
        AEStudio.safeSet(cRect, "ADBE Vector Rect Roundness", r);
        var cStroke = cVecs.addProperty("ADBE Vector Graphic - Stroke");
        AEStudio.safeSet(cStroke, "ADBE Vector Stroke Color", [1.0, 0.96, 0.96]);
        AEStudio.safeSet(cStroke, "ADBE Vector Stroke Width", opts.coreWidth || 3.4);
        AEStudio.safeSet(cStroke, "ADBE Vector Stroke Line Cap", 2);
        var cTrim = cVecs.addProperty("ADBE Vector Filter - Trim");
        AEStudio.safeSet(cTrim, "ADBE Vector Trim Start", 0);
        AEStudio.safeSet(cTrim, "ADBE Vector Trim End", arcLen);
        var cOff = cTrim.property("ADBE Vector Trim Offset");
        if (cOff) cOff.expression = "time * " + spinDeg + ";";

        // Bottom group: outer blazing blood-crimson plasma envelope
        var plasmaGrp = root.addProperty("ADBE Vector Group");
        plasmaGrp.name = "CrimsonPlasma";
        var pVecs = plasmaGrp.property("ADBE Vectors Group");
        var pRect = pVecs.addProperty("ADBE Vector Shape - Rect");
        AEStudio.safeSet(pRect, "ADBE Vector Rect Size", [w, h]);
        AEStudio.safeSet(pRect, "ADBE Vector Rect Roundness", r);
        var pStroke = pVecs.addProperty("ADBE Vector Graphic - Stroke");
        AEStudio.safeSet(pStroke, "ADBE Vector Stroke Color", [1.0, 0.04, 0.07]);
        AEStudio.safeSet(pStroke, "ADBE Vector Stroke Width", opts.strokeWidth || 11.5);
        AEStudio.safeSet(pStroke, "ADBE Vector Stroke Line Cap", 2);
        var pTrim = pVecs.addProperty("ADBE Vector Filter - Trim");
        AEStudio.safeSet(pTrim, "ADBE Vector Trim Start", 0);
        AEStudio.safeSet(pTrim, "ADBE Vector Trim End", arcLen);
        var pOff = pTrim.property("ADBE Vector Trim Offset");
        if (pOff) pOff.expression = "time * " + spinDeg + ";";

        // Native Turbulent Displace (CUDA-safe crackling electric arc)
        var td = AEStudio.addEffect(lyr, "ADBE Turbulent Displace", "Electric_Crinkle");
        if (td) {
            AEStudio.safeSet(td, "ADBE Turbulent Displace-0002", opts.turbulenceAmount || 22);
            AEStudio.safeSet(td, "ADBE Turbulent Displace-0003", opts.turbulenceSize || 15);
            AEStudio.safeSet(td, "ADBE Turbulent Displace-0005", 4.0); // Sharp lightning complexity
            var evo = td.property("ADBE Turbulent Displace-0006");
            if (evo) evo.expression = "time * 380;";
        }

        CrimsonDripFX.addOpticalABGlow(lyr, {
            mode: "crimson",
            radii: [10, 40, 125],
            intensities: [1.05, 0.72, 0.36],
            thresholdPct: 35
        });

        if (opts.pos) {
            AEStudio.safeSet(lyr.property("ADBE Transform Group"), "ADBE Position", opts.pos);
        }
        return lyr;
    };

    /**
     * 2. Native 3D Radial 45-Degree Callout Leader Line + Optional Endpoint Node.
     */
    CrimsonDripFX.createRadialCalloutBranch = function (comp, opts) {
        opts = opts || {};
        var origin = opts.origin || [comp.width / 2, comp.height / 2];
        var elbow = opts.elbow || [origin[0] + 180, origin[1] - 120];
        var tip = opts.tip || [elbow[0] + 220, elbow[1]];
        var inPt = opts.inPoint !== undefined ? opts.inPoint : 0;
        var outPt = opts.outPoint !== undefined ? opts.outPoint : comp.duration;
        var drawSec = opts.drawSec || 0.32;

        var lyr = comp.layers.addShape();
        lyr.name = opts.name || "HUD_CALLOUT_BRANCH";
        lyr.inPoint = inPt;
        lyr.outPoint = outPt;
        lyr.threeDLayer = opts.is3D !== undefined ? opts.is3D : true;
        lyr.motionBlur = true;

        var rootVec = lyr.property("ADBE Root Vectors Group");
        var cx = comp.width / 2;
        var cy = comp.height / 2;

        if (!opts.hideDot) {
            var nodeGrp = rootVec.addProperty("ADBE Vector Group");
            nodeGrp.name = "EndpointNode";
            var nVec = nodeGrp.property("ADBE Vectors Group");
            var dot = nVec.addProperty("ADBE Vector Shape - Ellipse");
            AEStudio.safeSet(dot, "ADBE Vector Ellipse Size", [8, 8]);
            AEStudio.safeSet(dot, "ADBE Vector Ellipse Position", [tip[0] - cx, tip[1] - cy]);
            var nFill = nVec.addProperty("ADBE Vector Graphic - Fill");
            AEStudio.safeSet(nFill, "ADBE Vector Fill Color", [1.0, 0.96, 0.96]);
        }

        var lineGrp = rootVec.addProperty("ADBE Vector Group");
        lineGrp.name = "LeaderLine";
        var lVec = lineGrp.property("ADBE Vectors Group");
        var pathProp = lVec.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape");
        var s = new Shape();
        s.vertices = [
            [origin[0] - cx, origin[1] - cy],
            [elbow[0] - cx, elbow[1] - cy],
            [tip[0] - cx, tip[1] - cy]
        ];
        s.closed = false;
        pathProp.setValue(s);

        var st = lVec.addProperty("ADBE Vector Graphic - Stroke");
        var col = opts.strokeColor || [1.0, 0.94, 0.94];
        AEStudio.safeSet(st, "ADBE Vector Stroke Color", col);
        AEStudio.safeSet(st, "ADBE Vector Stroke Width", opts.strokeWidth || 2.4);
        AEStudio.safeSet(st, "ADBE Vector Stroke Opacity", 92);

        var trim = lVec.addProperty("ADBE Vector Filter - Trim");
        var endP = trim.property("ADBE Vector Trim End");
        if (endP) {
            endP.setValueAtTime(inPt, 0);
            endP.setValueAtTime(inPt + drawSec, 100);
            AEStudio.applyStudioEase(endP, "fastOut");
        }
        CrimsonDripFX.addOpticalABGlow(lyr, {
            mode: "crimson",
            radii: [8, 28],
            intensities: [0.55, 0.25],
            thresholdPct: 55
        });
        return lyr;
    };

    /**
     * 3. Native 3D Black-Extruded Glass Shatter Transition (Verified AE 2026 APC Shatter matchNames).
     */
    CrimsonDripFX.applyGlassShatterExplosion = function (layer, shatterStartSec, opts) {
        opts = opts || {};
        var sh = AEStudio.addEffect(layer, "APC Shatter", "Studio_Glass_Shatter");
        if (!sh) return null;

        AEStudio.safeSet(sh, "APC Shatter-0002", 1, "viewRendered");
        AEStudio.safeSet(sh, "APC Shatter-0006", opts.pattern || 6, "patternGlass");
        AEStudio.safeSet(sh, "APC Shatter-0010", opts.repetitions || 7, "repetitions");
        AEStudio.safeSet(sh, "APC Shatter-0016", opts.extrusionDepth || 0.65, "extrusion");
        AEStudio.safeSet(sh, "APC Shatter-0026", opts.forceDepth !== undefined ? opts.forceDepth : 0.0, "force1Depth");
        AEStudio.safeSet(sh, "APC Shatter-0030", opts.strength || 9.0, "force1Strength");
        AEStudio.safeSet(sh, "APC Shatter-0050", opts.gravity !== undefined ? opts.gravity : 0.55, "gravity");
        AEStudio.safeSet(sh, "APC Shatter-0056", [0.02, 0.01, 0.015, 1.0], "sideColor");
        AEStudio.safeSet(sh, "APC Shatter-0064", 2, "sideModeColor");

        var durSec = opts.burstSec || 0.28;
        var fRad = sh.property("APC Shatter-0028");
        if (fRad) {
            fRad.setValueAtTime(shatterStartSec - (1 / 30), 0.0);
            fRad.setValueAtTime(shatterStartSec, 0.34);
            fRad.setValueAtTime(shatterStartSec + durSec, 1.95);
            AEStudio.applyStudioEase(fRad, "jCutExit");
        }
        return sh;
    };

    /**
     * 4. Molten Liquid-Metal Drip + High-Contrast Chrome Specular Sweep Shader.
     */
    CrimsonDripFX.applyMoltenLiquidMetalShader = function (layer, startSec, durSec, opts) {
        opts = opts || {};
        var dripPoints = opts.dripPoints || [
            { from: [640, 560], to: [640, 1020], radius: 34 }
        ];

        for (var i = 0; i < dripPoints.length; i++) {
            var dp = dripPoints[i];
            var sm = AEStudio.addEffect(layer, "CC Smear", "Molten_Drip_" + (i + 1));
            if (sm) {
                AEStudio.safeSet(sm, "CC Smear-0001", dp.from, "smearFrom");
                AEStudio.safeSet(sm, "CC Smear-0002", dp.to, "smearTo");
                AEStudio.safeSet(sm, "CC Smear-0004", dp.radius || 32, "smearRadius");
                var reach = sm.property("CC Smear-0003");
                if (reach) {
                    reach.setValueAtTime(startSec, 0);
                    reach.setValueAtTime(startSec + durSec * 0.80, dp.maxReach || opts.maxReach || 95);
                    AEStudio.applyStudioEase(reach, "mographGlide");
                }
            }
        }

        // Deep wet liquid-metal bevel via CC Glass
        var gl = AEStudio.addEffect(layer, "CC Glass", "Molten_Liquid_Bevel");
        if (gl) {
            AEStudio.safeSet(gl, "CC Glass-0004", opts.softness !== undefined ? opts.softness : 6, "glassSoftness");
            AEStudio.safeSet(gl, "CC Glass-0005", opts.height !== undefined ? opts.height : 48, "glassHeight");
            AEStudio.safeSet(gl, "CC Glass-0006", opts.displacement !== undefined ? opts.displacement : -28, "glassDisp");
            AEStudio.safeSet(gl, "CC Glass-0019", opts.specular !== undefined ? opts.specular : 100, "glassSpec");
            AEStudio.safeSet(gl, "CC Glass-0020", opts.roughness !== undefined ? opts.roughness : 0.06, "glassRough");
            AEStudio.safeSet(gl, "CC Glass-0021", 100, "glassMetal");
        }

        // High-contrast liquid chrome specular sweep gliding slowly across calligraphy strokes
        var ls = AEStudio.addEffect(layer, "CC Light Sweep", "Molten_Specular_Sweep");
        if (ls) {
            AEStudio.safeSet(ls, "CC Light Sweep-0002", opts.sweepDir !== undefined ? opts.sweepDir : -24);
            AEStudio.safeSet(ls, "CC Light Sweep-0003", 1);
            AEStudio.safeSet(ls, "CC Light Sweep-0004", opts.sweepWidth || 105);
            AEStudio.safeSet(ls, "CC Light Sweep-0005", opts.sweepIntensity || 115);
            AEStudio.safeSet(ls, "CC Light Sweep-0006", opts.edgeIntensity || 90);
            AEStudio.safeSet(ls, "CC Light Sweep-0008", opts.sweepColorRGBA || [1.0, 0.96, 0.94, 1.0]);
            var ctr = ls.property("CC Light Sweep-0001");
            if (ctr) {
                var sx = opts.startX !== undefined ? opts.startX : 280;
                var ex = opts.endX !== undefined ? opts.endX : 1640;
                var cy = opts.sweepY !== undefined ? opts.sweepY : 540;
                ctr.setValueAtTime(startSec + 0.12, [sx, cy]);
                ctr.setValueAtTime(startSec + durSec * 0.90, [ex, cy]);
                AEStudio.applyStudioEase(ctr, "studio");
            }
        }

        return layer;
    };

    AEStudio.CrimsonDripFX = CrimsonDripFX;
})(AEStudio);
