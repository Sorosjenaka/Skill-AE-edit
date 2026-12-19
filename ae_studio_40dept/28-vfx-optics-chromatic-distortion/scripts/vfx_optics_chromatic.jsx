// ============================================================================
// AE_STUDIO_40DEPT — Department 28: Optics Warp, RGB Chromatic & Impact Shake
// DNA: Bart_VFX (qRYWElNNQfc), jayd3nfx (G9FtfI_XM-A), STUDIO.X (Nig7YUIACtc)
//
// ZERO CHEAP RANDOM WIGGLE SHAKE!
//   - addDampedSineImpactShake(): Mathematically precise Damped Sine-Wave
//     Impact Camera Shake (`amp * Math.sin(t*freq*2*PI) / Math.exp(decay*t)`)
//     with automatic `ADBE Tile` (260/260 Mirror Edges) so edges NEVER tear!
//   - addOpticsZoomEdgeWarp(): `ADBE Optics Compensation` (Reverse Lens
//     Distortion) peaking at zoom cuts for genuine wide-angle optical energy.
//   - addSubtleRGBChromaticSplit(): 100% Native AE RGB Chromatic Aberration
//     using `ADBE Shift Channels` + micro radial scale offset (`100.4%`) on
//     red/blue channels (ZERO Sapphire S_DistortChroma required!).
//   - addTiltShiftMiniatureBlur(): Top/Bottom feathered gradient depth blur
//     (DNA: STUDIO.X Nig7YUIACtc) focusing viewer eye tightly on center band!
// ============================================================================

(function (S) {
    S.OpticsDistort = {};

    // 1. Damped Sine-Wave Impact Camera Shake (NEVER cheap continuous wiggle!)
    S.OpticsDistort.addDampedSineImpactShake = function (comp, tImpact, opts) {
        var o = opts || {};
        var dur = (o.duration !== undefined) ? o.duration : 0.48;
        var ampX = (o.ampX !== undefined) ? o.ampX : 28;
        var ampY = (o.ampY !== undefined) ? o.ampY : 44;
        var ampRot = (o.ampRot !== undefined) ? o.ampRot : 2.2;
        var freq = (o.freq !== undefined) ? o.freq : 14.0;
        var decay = (o.decay !== undefined) ? o.decay : 7.5;

        var adj = comp.layers.addSolid([1, 1, 1], "VFX_IMPACT_DAMPED_SHAKE", comp.width, comp.height, 1.0, comp.duration);
        adj.adjustmentLayer = true;
        adj.inPoint = Math.max(0, tImpact - 0.02);
        adj.outPoint = Math.min(comp.duration, tImpact + dur + 0.05);

        // Mandatory Edge-Safe Motion Tile BEFORE Transform!
        var mt = S.addEffect(adj, "ADBE Tile", "Shake_EdgeSafe_Tile");
        S.safeSet(mt, "ADBE Tile-0004", 260, "outW");
        S.safeSet(mt, "ADBE Tile-0005", 260, "outH");
        S.safeSet(mt, "ADBE Tile-0006", 1, "mirrorEdges");

        var tf = S.addEffect(adj, "ADBE Geometry2", "Damped_Sine_Shake");
        S.safeSet(tf, "ADBE Geometry2-0009", 0, "useCompShutterOff");
        S.safeSet(tf, "ADBE Geometry2-0010", 180, "shutterAngle");

        var pos = tf.property("ADBE Geometry2-0002");
        if (pos) {
            pos.expression =
                "var t0 = " + tImpact.toFixed(4) + ";\r" +
                "var t = time - t0;\r" +
                "if (t < 0 || t > " + dur.toFixed(3) + ") { value; } else {\r" +
                "  var env = Math.exp(-" + decay.toFixed(2) + " * t);\r" +
                "  var dx = Math.sin(t * " + freq.toFixed(2) + " * 2 * Math.PI) * " + ampX + " * env;\r" +
                "  var dy = Math.cos(t * " + (freq * 1.18).toFixed(2) + " * 2 * Math.PI) * " + ampY + " * env;\r" +
                "  value + [dx, dy];\r" +
                "}";
        }
        var rot = tf.property("ADBE Geometry2-0008");
        if (rot) {
            rot.expression =
                "var t0 = " + tImpact.toFixed(4) + ";\r" +
                "var t = time - t0;\r" +
                "if (t < 0 || t > " + dur.toFixed(3) + ") { value; } else {\r" +
                "  Math.sin(t * " + (freq * 0.9).toFixed(2) + " * 2 * Math.PI) * " + ampRot + " * Math.exp(-" + (decay * 1.1).toFixed(2) + " * t);\r" +
                "}";
        }

        S.log("[Dept28-OpticsDistort] Added Damped Sine-Wave Impact Shake at t=" + tImpact.toFixed(2) + "s");
        return adj;
    };

    // 2. Optics Compensation Reverse-Lens Edge Warp Burst
    S.OpticsDistort.addOpticsZoomEdgeWarp = function (comp, tPeak, opts) {
        var o = opts || {};
        var lead = (o.leadSec !== undefined) ? o.leadSec : 0.22;
        var tail = (o.tailSec !== undefined) ? o.tailSec : 0.28;
        var adj = comp.layers.addSolid([1, 1, 1], "VFX_OPTICS_EDGE_WARP", comp.width, comp.height, 1.0, comp.duration);
        adj.adjustmentLayer = true;
        adj.inPoint = Math.max(0, tPeak - lead);
        adj.outPoint = Math.min(comp.duration, tPeak + tail);

        var opt = S.addEffect(adj, "ADBE Optics Compensation", "Optics_Lens_Warp");
        S.safeSet(opt, "ADBE Optics Compensation-0002", 1, "reverseLensDistortion");
        var fov = opt.property("ADBE Optics Compensation-0001");
        if (fov) {
            fov.setValueAtTime(tPeak - lead, 0);
            fov.setValueAtTime(tPeak, o.peakFov || 58);
            fov.setValueAtTime(tPeak + tail, 0);
            S.applyStudioEase(fov, "bart_mid_whip");
        }
        S.log("[Dept28-OpticsDistort] Added Optics Lens Warp (FOV=" + (o.peakFov || 58) + ") at t=" + tPeak.toFixed(2) + "s");
        return adj;
    };

    // 3. Subtle Native RGB Chromatic Aberration Split (ZERO Sapphire — uses ADBE Shift Channels!)
    S.OpticsDistort.addSubtleRGBChromaticSplit = function (comp, sourceLayer, opts) {
        var o = opts || {};
        var offsetScale = (o.scaleOffsetPct !== undefined) ? o.scaleOffsetPct : 0.55; // Subtle 0.55% optical edge fringing
        var tPeak = o.tPeak; // Optional burst peak time; if omitted, steady subtle edge optics

        function _makeChannel(chName, takeR, takeG, takeB, scDelta) {
            var dup = sourceLayer.duplicate();
            dup.name = sourceLayer.name + "_CHROMA_" + chName;
            dup.moveBefore(sourceLayer);
            dup.blendingMode = BlendingMode.ADD;
            var sc = S.addEffect(dup, "ADBE Shift Channels", "Isolate_" + chName);
            // AE Shift Channels enum: 2=Red, 3=Green, 4=Blue, 10=Full Off
            S.safeSet(sc, "ADBE Shift Channels-0002", takeR, "red");
            S.safeSet(sc, "ADBE Shift Channels-0003", takeG, "green");
            S.safeSet(sc, "ADBE Shift Channels-0004", takeB, "blue");

            var tf = S.addEffect(dup, "ADBE Geometry2", "Chroma_Radial_Shift");
            var sProp = tf.property("ADBE Geometry2-0004");
            if (sProp) {
                if (tPeak !== undefined) {
                    var span = o.burstDuration || 0.28;
                    sProp.setValueAtTime(Math.max(dup.inPoint, tPeak - span * 0.5), 100);
                    sProp.setValueAtTime(tPeak, 100 + scDelta);
                    sProp.setValueAtTime(Math.min(dup.outPoint, tPeak + span * 0.5), 100);
                    S.applyStudioEase(sProp, "bart_mid_whip");
                } else {
                    sProp.setValue(100 + scDelta);
                }
            }
            return dup;
        }

        // Convert base layer to Green-only and overlay ADD Red (+offset) & Blue (-offset)
        var baseSC = S.addEffect(sourceLayer, "ADBE Shift Channels", "Isolate_G");
        S.safeSet(baseSC, "ADBE Shift Channels-0002", 10, "redOff");
        S.safeSet(baseSC, "ADBE Shift Channels-0003", 3, "greenOn");
        S.safeSet(baseSC, "ADBE Shift Channels-0004", 10, "blueOff");

        var rLyr = _makeChannel("R", 2, 10, 10, offsetScale);
        var bLyr = _makeChannel("B", 10, 10, 4, -offsetScale);

        S.log("[Dept28-OpticsDistort] Applied Native RGB Chromatic Split (+/-" + offsetScale + "%) on '" + sourceLayer.name + "'");
        return { red: rLyr, green: sourceLayer, blue: bLyr };
    };

    // 4. Tilt-Shift Miniature Depth Blur (STUDIO.X Nig7YUIACtc)
    S.OpticsDistort.addTiltShiftMiniatureBlur = function (comp, opts) {
        var o = opts || {};
        var bandHeight = o.sharpBandHeightPx || Math.round(comp.height * 0.34);
        var cy = (o.focusY !== undefined) ? o.focusY : comp.height * 0.5;

        var adj = comp.layers.addSolid([1, 1, 1], "VFX_TILT_SHIFT_BLUR", comp.width, comp.height, 1.0, comp.duration);
        adj.adjustmentLayer = true;
        adj.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
        adj.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        // Inverted horizontal band mask keeps center razor-sharp while blurring top & bottom!
        var mask = adj.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        mask.inverted = true;
        var sh = new Shape();
        var topY = cy - bandHeight * 0.5;
        var botY = cy + bandHeight * 0.5;
        sh.vertices = [[-40, topY], [comp.width + 40, topY], [comp.width + 40, botY], [-40, botY]];
        sh.closed = true;
        mask.property("ADBE Mask Shape").setValue(sh);
        S.safeSet(mask, "ADBE Mask Feather", [0, o.featherY || 180], "tiltFeather");

        var gb = S.addEffect(adj, "ADBE Gaussian Blur 2", "TiltShift_LensBlur");
        S.safeSet(gb, "ADBE Gaussian Blur 2-0001", o.blurAmount || 18, "blur");
        S.safeSet(gb, "ADBE Gaussian Blur 2-0003", 1, "repeatEdges");

        S.log("[Dept28-OpticsDistort] Added Tilt-Shift Miniature Focus Band (band=" + bandHeight + "px)");
        return adj;
    };

    // 5. Auto-Detect QCA3 (Plugin Everything — Quick Chromatic Aberration 3) with Native Fallback
    S.OpticsDistort.findQCA3MatchName = function () {
        try {
            var effs = app.effects;
            for (var i = 0; i < effs.length; i++) {
                var dn = String(effs[i].displayName || "");
                var mn = String(effs[i].matchName || "");
                if (dn.indexOf("Quick Chromatic Aberration") >= 0 || mn.indexOf("QCA") >= 0 || mn.indexOf("QuickChromatic") >= 0) {
                    return mn;
                }
            }
        } catch (e) {}
        return null;
    };

    S.OpticsDistort.addChromaticAberrationAuto = function (comp, targetLayer, opts) {
        var o = opts || {};
        var qcaMatch = S.OpticsDistort.findQCA3MatchName();
        if (qcaMatch) {
            var host = targetLayer;
            if (!host) {
                host = comp.layers.addSolid([1, 1, 1], o.name || "VFX_QCA3_OPTICS", comp.width, comp.height, 1.0, comp.duration);
                host.adjustmentLayer = true;
                host.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
                host.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
            }
            var fx = S.addEffect(host, qcaMatch, "PE_QCA3_Chromatic");
            // Safe property setting across QCA3 versions (Scale / Position / Rotation)
            var amt = (o.amount !== undefined) ? o.amount : 1.006;
            for (var p = 1; p <= fx.numProperties; p++) {
                var pr = fx.property(p);
                if (!pr) continue;
                var pn = String(pr.name || "").toLowerCase();
                try {
                    if (pn.indexOf("scale") >= 0 && pr.propertyValueType === PropertyValueType.OneD) {
                        pr.setValue(o.qcaScale !== undefined ? o.qcaScale : (amt * 100));
                    } else if (pn.indexOf("position") >= 0 && pr.propertyValueType === PropertyValueType.TwoD_SPATIAL) {
                        pr.setValue(o.qcaPos || [o.offsetPx || 2.5, 0]);
                    }
                } catch (e) {}
            }
            S.log("[Dept28-OpticsDistort] Applied Plugin Everything QCA3 (" + qcaMatch + ") on '" + host.name + "'");
            return { engine: "QCA3", layer: host, effect: fx };
        }
        if (targetLayer) {
            var res = S.OpticsDistort.addSubtleRGBChromaticSplit(comp, targetLayer, o);
            return { engine: "NATIVE_FALLBACK", layers: res };
        }
        S.log("[Dept28-OpticsDistort] QCA3 not installed yet and no targetLayer supplied for native fallback.");
        return null;
    };

})(AEStudio);
