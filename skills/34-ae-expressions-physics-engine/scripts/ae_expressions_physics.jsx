// ============================================================================
// AE_STUDIO_40DEPT — Department 34: AE Expressions & Physics Engine Library
// DNA: Bart_VFX (JgQrFKR6LGk, Zg4QAyt-izY, DZ8wARtYT1A) + Bricks (XJIr419bY9E)
//
// Ready-to-inject, battle-tested After Effects JavaScript Expression Library:
//   1. injectInertialBounce(prop, { amp, freq, decay, timeMax }) — Ease-out
//      damped inertial overshoot (ZERO abrupt cutoff snap!)
//   2. injectElasticSpring(prop, { stiffness, damping }) — Snappy spring physics
//      ideal for UI badges, pop-ups, and tactile clicks
//   3. injectWhipDelayTrail(followerProp, leaderLayerName, delayFrames) —
//      Follows a leader layer's property using `valueAtTime(time - delay)`!
//   4. injectLoopOut(prop, mode, numKeyframes) — Clean `cycle`/`pingpong`/`continue`
//   5. injectSmoothFormattedCounter(textProp, sliderLayerName, opts) —
//      Zero-flicker formatted number counter with prefix/suffix/thousands sep!
//   6. injectOrganicHoverDrift(prop, amp, freq) — Continuous anti-dead-frame float
// ============================================================================

(function (S) {
    S.Expressions = {};

    // 1. Ease-Out Damped Inertial Bounce (amp / freq / decay — zero snap cutoff!)
    S.Expressions.injectInertialBounce = function (prop, opts) {
        var o = opts || {};
        var amp = (o.amp !== undefined) ? o.amp : 0.045;
        var freq = (o.freq !== undefined) ? o.freq : 1.9;
        var decay = (o.decay !== undefined) ? o.decay : 3.2;
        var tMax = (o.timeMax !== undefined) ? o.timeMax : 2.5;
        prop.expression =
            "var amp = " + amp + "; var freq = " + freq + "; var decay = " + decay + "; var time_max = " + tMax + ";\r" +
            "var n = 0;\r" +
            "if (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) n--; }\r" +
            "var t = (n === 0) ? 0 : (time - key(n).time);\r" +
            "if (n > 0 && t < time_max) {\r" +
            "  var v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);\r" +
            "  var fade = easeOut(t, 0, time_max, 1, 0);\r" +
            "  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t) * fade;\r" +
            "} else { value; }";
        return prop;
    };

    // 2. Snappy Elastic Spring Overshoot (Apple / Bart_VFX UI Tactile Pop!)
    S.Expressions.injectElasticSpring = function (prop, opts) {
        var o = opts || {};
        var freq = (o.freq !== undefined) ? o.freq : 2.8;
        var decay = (o.decay !== undefined) ? o.decay : 5.2;
        var amp = (o.amp !== undefined) ? o.amp : 0.075;
        prop.expression =
            "var amp = " + amp + "; var freq = " + freq + "; var decay = " + decay + ";\r" +
            "var n = 0;\r" +
            "if (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) n--; }\r" +
            "if (n === 0) { value; } else {\r" +
            "  var t = time - key(n).time;\r" +
            "  if (t < 1.8) {\r" +
            "    var v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);\r" +
            "    value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);\r" +
            "  } else { value; }\r" +
            "}";
        return prop;
    };

    // 3. Whip Delay Trail (`valueAtTime` chained follower for staggered cascades!)
    S.Expressions.injectWhipDelayTrail = function (followerProp, leaderLayerName, delayFrames, propChainStr) {
        var escName = String(leaderLayerName).replace(/"/g, "\\\"");
        var chain = propChainStr || "transform.position";
        var df = (delayFrames !== undefined) ? delayFrames : 3;
        followerProp.expression =
            "var leader = thisComp.layer(\"" + escName + "\");\r" +
            "var delay = " + df + " * thisComp.frameDuration;\r" +
            "leader." + chain + ".valueAtTime(time - delay);";
        return followerProp;
    };

    // 4. Clean LoopOut (`cycle` | `pingpong` | `offset` | `continue`)
    S.Expressions.injectLoopOut = function (prop, mode, numKeysOpt) {
        var m = mode || "cycle";
        if (numKeysOpt && numKeysOpt > 0) {
            prop.expression = "loopOut(\"" + m + "\", " + numKeysOpt + ");";
        } else {
            prop.expression = "loopOut(\"" + m + "\");";
        }
        return prop;
    };

    // 5. Smooth Formatted Number Counter (supports > 1,000,000 via optional scale multiplier!)
    S.Expressions.injectSmoothFormattedCounter = function (textDocProp, sliderLayerName, opts) {
        var o = opts || {};
        var escLyr = String(sliderLayerName).replace(/"/g, "\\\"");
        var fxName = String(o.effectName || "Counter_Value").replace(/"/g, "\\\"");
        var prefix = String(o.prefix || "").replace(/"/g, "\\\"");
        var suffix = String(o.suffix || "").replace(/"/g, "\\\"");
        var decimals = (o.decimals !== undefined) ? o.decimals : 0;
        var mult = (o.multiplier !== undefined) ? o.multiplier : 1;
        var sep = String(o.thousandsSep !== undefined ? o.thousandsSep : ",");

        textDocProp.expression =
            "var raw = thisComp.layer(\"" + escLyr + "\").effect(\"" + fxName + "\")(1) * " + mult + ";\r" +
            "var neg = raw < 0 ? \"-\" : \"\";\r" +
            "var fixed = Math.abs(raw).toFixed(" + decimals + ");\r" +
            "var parts = fixed.split(\".\");\r" +
            "parts[0] = parts[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, \"" + sep + "\");\r" +
            "neg + \"" + prefix + "\" + parts.join(\".\") + \"" + suffix + "\";";
        return textDocProp;
    };

    // 6. Continuous Organic Hover Drift (Anti Dead-Frame Sinusoidal Float)
    S.Expressions.injectOrganicHoverDrift = function (prop, ampPx, freqHz, is3D) {
        var a = (ampPx !== undefined) ? ampPx : 8;
        var f = (freqHz !== undefined) ? freqHz : 0.45;
        if (is3D) {
            prop.expression =
                "value + [Math.sin(time * " + (f * 2 * Math.PI).toFixed(3) + ") * " + (a * 0.5).toFixed(2) +
                ", Math.cos(time * " + (f * 1.7 * Math.PI).toFixed(3) + ") * " + a + ", 0];";
        } else {
            prop.expression =
                "value + [0, Math.sin(time * " + (f * 2 * Math.PI).toFixed(3) + ") * " + a + "];";
        }
        return prop;
    };

    // ========================================================================
    // SMART-MERGE UPGRADE (Amin Ameri `PiSxftDea4w`, `t32WFFNXpqE` & `FSSn4qT_Rog`)
    // ========================================================================

    // 7. Timeline Frame OFFSET Staggering Cascade
    S.Expressions.offsetLayerTiming = function (layers, frameDelay) {
        if (!layers || layers.length === 0) return [];
        var comp = layers[0].containingComp;
        var df = (frameDelay !== undefined) ? frameDelay : 1;
        var dt = df / comp.frameRate;
        for (var i = 0; i < layers.length; i++) {
            if (!layers[i]) continue;
            layers[i].startTime += i * dt;
        }
        return layers;
    };

    // 8. Volume-Preserving Squash & Stretch (`[s, 200 - s]`) driven by keyframed X or Slider
    S.Expressions.injectVolumePreservingSquashStretch = function (scaleProp, opts) {
        var o = opts || {};
        var is3D = (scaleProp.propertyValueType === PropertyValueType.ThreeD);
        if (o.sliderLayerName) {
            var escL = String(o.sliderLayerName).replace(/"/g, "\\\"");
            var fxN = String(o.sliderEffectName || "SquashWidth_Pct").replace(/"/g, "\\\"");
            scaleProp.expression =
                "var s = thisComp.layer(\"" + escL + "\").effect(\"" + fxN + "\")(1);\r" +
                (is3D ? "[s, 200 - s, value[2]];" : "[s, 200 - s];");
        } else {
            scaleProp.expression =
                "var s = value[0];\r" +
                (is3D ? "[s, 200 - s, value[2]];" : "[s, 200 - s];");
        }
        return scaleProp;
    };

    // 9. Posterized Boil / Random Seed Expressions (`posterizeTime(fps); time * speed;` / `random(0, maxVal)`)
    S.Expressions.injectPosterizedBoilExpr = function (prop, fps, speed) {
        var f = (fps !== undefined) ? fps : 8;
        var sp = (speed !== undefined) ? speed : 400;
        prop.expression = "posterizeTime(" + f + "); time * " + sp + ";";
        return prop;
    };

    S.Expressions.injectPosterizedRandomExpr = function (prop, fps, maxVal) {
        var f = (fps !== undefined) ? fps : 8;
        var mx = (maxVal !== undefined) ? maxVal : 3600;
        prop.expression = "posterizeTime(" + f + "); random(0, " + mx + ");";
        return prop;
    };

    // 10. Dashed Ring Dash-Offset Sync (`-leader.position[0]` or Slider Control — Fake-3D spin sync!)
    S.Expressions.injectDashOffsetSyncExpr = function (dashOffsetProp, leaderLayerName, sliderNameOpt, sign) {
        var escL = String(leaderLayerName).replace(/"/g, "\\\"");
        var mult = (sign !== undefined) ? sign : -1;
        if (sliderNameOpt) {
            var escS = String(sliderNameOpt).replace(/"/g, "\\\"");
            dashOffsetProp.expression = "(" + mult + ") * thisComp.layer(\"" + escL + "\").effect(\"" + escS + "\")(1);";
        } else {
            dashOffsetProp.expression = "(" + mult + ") * thisComp.layer(\"" + escL + "\").transform.position[0];";
        }
        return dashOffsetProp;
    };

    // 11. Master Slider Spin Rig (links horizontal wrap offset to a single Slider Control)
    S.Expressions.injectSliderSpinRig = function (targetPosProp, ctrlLayerName, sliderName, scaleFactor) {
        var escL = String(ctrlLayerName).replace(/"/g, "\\\"");
        var escS = String(sliderName || "Spinning").replace(/"/g, "\\\"");
        var k = (scaleFactor !== undefined) ? scaleFactor : 1.0;
        targetPosProp.expression =
            "var sx = thisComp.layer(\"" + escL + "\").effect(\"" + escS + "\")(1) * " + k + ";\r" +
            "[value[0] + sx, value[1]];";
        return targetPosProp;
    };

    // 12. Analog Film Gate Jitter Shake (`posterizeTime(fps); wiggle(freq, amp);`)
    S.Expressions.injectGateJitterWiggle = function (prop, fps, freq, amp) {
        var f = (fps !== undefined) ? fps : 6;
        var fr = (freq !== undefined) ? freq : 2;
        var a = (amp !== undefined) ? amp : 12;
        prop.expression = "posterizeTime(" + f + "); wiggle(" + fr + ", " + a + ");";
        return prop;
    };


    // Animate original alpha-cut layers or explicit, author-placed Puppet pins. No automatic
    // mesh or masks. The base pose is exact at start and at each loop boundary.
    S.Expressions.rigLivingCutout = function (comp, regions, opts) {
        var o = opts || {};
        var start = o.start === undefined ? 0 : o.start;
        var period = o.period === undefined ? 4 : o.period;
        var jobs = [], warnings = [], i, j, written = 0;
        function number(n) { return typeof n === "number" && isFinite(n); }
        function scalar(v, bound) { return number(v) && Math.abs(v) <= bound; }
        function vector(v, bound) {
            return v && v.length === 2 && scalar(v[0], bound) && scalar(v[1], bound);
        }
        function linkedEffectOnLayer(p, layer, prefix) {
            var g, k, effectFound = false;
            if (!p || !p.propertyGroup || !p.propertyDepth) return false;
            for (k = 1; k <= p.propertyDepth; k++) {
                g = p.propertyGroup(k);
                if (g === layer) return effectFound;
                if (g && g.matchName && g.matchName.indexOf(prefix) === 0) effectFound = true;
            }
            return false;
        }
        function stage(p, expr, dims) {
            if (!p || !p.canSetExpression || p.expression || (dims && (!p.value || p.value.length !== 2)) ||
                    (!dims && !number(p.value)) || p.dimensionsSeparated) {
                throw new Error("[Dept34] Expected an editable unsplit property without an existing expression.");
            }
            for (var k = 0; k < jobs.length; k++) if (jobs[k].prop === p) {
                throw new Error("[Dept34] Duplicate motion property.");
            }
            jobs.push({ prop: p, expression: expr });
        }
        if (!comp || !regions || !regions.length || !number(start) || !number(period) ||
                start < 0 || start >= comp.duration || period < 0.5 || period > 30) {
            throw new Error("[Dept34] Supply regions and a 0.5-30 second loop starting in the comp.");
        }
        for (i = 0; i < regions.length; i++) {
            var r = regions[i] || {};
            var layer = r.layer;
            if (!layer || layer.containingComp !== comp || layer.locked || layer.nullLayer ||
                    layer.threeDLayer || layer.adjustmentLayer || !layer.transform) {
                throw new Error("[Dept34] Use unlocked 2D alpha cutouts or a supplied Puppet layer.");
            }
            var phase = r.phase === undefined ? (i % 7) * 0.43 : r.phase;
            var tr = layer.transform;
            if (!scalar(phase, Math.PI * 2)) throw new Error("[Dept34] Phase must be within +/- 2 pi.");
            var wave = "var angle = Math.max(0, time - " + start + ") * 2 * Math.PI / " + period +
                ";\nvar u = (Math.sin(angle + (" + phase + ")) - Math.sin(" + phase + ")) * 0.5;\n" +
                "var v = (Math.sin(angle * 2 + (" + phase + ")) - Math.sin(" + phase + ")) * 0.5;\n";
            if (r.offsetPx !== undefined) {
                if (!vector(r.offsetPx, 24)) throw new Error("[Dept34] Offset must be two values within +/-24 px.");
                stage(tr.position, wave + "[value[0] + (" + r.offsetPx[0] + ") * u, value[1] + (" + r.offsetPx[1] + ") * v];", true);
            }
            if (r.rotationDeg !== undefined) {
                if (!scalar(r.rotationDeg, 8)) throw new Error("[Dept34] Rotation must be within +/-8 degrees.");
                stage(tr.rotation, wave + "value + (" + r.rotationDeg + ") * u;", false);
            }
            if (r.breathPct !== undefined) {
                if (!vector(r.breathPct, 6)) throw new Error("[Dept34] Breathing scale must be within +/-6 percent.");
                stage(tr.scale, wave + "[value[0] * (1 + (" + r.breathPct[0] / 100 + ") * u), value[1] * (1 + (" + r.breathPct[1] / 100 + ") * u)];", true);
            }
            var pins = r.pins || [];
            for (j = 0; j < pins.length; j++) {
                var pin = pins[j];
                if (!pin || !vector(pin.offsetPx, 12)) throw new Error("[Dept34] Puppet offset must be two values within +/-12 px.");
                var p = pin.position;
                if (!p || !/^ADBE FreePin\d* PosPin Position$/.test(p.matchName || "") ||
                        !linkedEffectOnLayer(p, layer, "ADBE FreePin")) {
                    if (pin.optional === true) { warnings.push("Region " + (i + 1) + ": Puppet pin unavailable; no pin written."); continue; }
                    throw new Error("[Dept34] Supply a Position property from a preconfigured Puppet pin on this layer.");
                }
                stage(p, wave + "[value[0] + (" + pin.offsetPx[0] + ") * u, value[1] + (" + pin.offsetPx[1] + ") * v];", true);
            }
            if (r.bend !== undefined) {
                var bend = r.bend;
                if (!bend || !scalar(bend.degrees, 8) || !bend.amount ||
                        bend.amount.matchName !== "CC Bend It-0001" || !linkedEffectOnLayer(bend.amount, layer, "CC Bend It")) {
                    throw new Error("[Dept34] Supply the Bend property from a preconfigured CC Bend It on this layer.");
                }
                stage(bend.amount, wave + "value + (" + bend.degrees + ") * u;", false);
            }
            if (r.turbulence !== undefined) {
                var td = r.turbulence;
                if (!td || !number(td.maxDeltaPx) || td.maxDeltaPx < 0 || td.maxDeltaPx > 4 || !td.amount ||
                        td.amount.matchName !== "ADBE Turbulent Displace-0002" ||
                        !linkedEffectOnLayer(td.amount, layer, "ADBE Turbulent Displace")) {
                    throw new Error("[Dept34] Supply a preconfigured Turbulent Displace Amount property and delta from 0 to 4.");
                }
                stage(td.amount, wave + "Math.max(0, value + " + td.maxDeltaPx + " * u);", false);
            }
        }
        if (!jobs.length) throw new Error("[Dept34] No active living-cutout properties were supplied.");
        try {
            for (i = 0; i < jobs.length; i++) {
                written = i + 1;
                var job = jobs[i];
                job.prop.expression = job.expression;
                if (!job.prop.expressionEnabled || job.prop.expressionError) {
                    throw new Error("[Dept34] Host rejected an expression: " + job.prop.expressionError);
                }
            }
        } catch (err) {
            for (i = 0; i < written; i++) { try { jobs[i].prop.expression = ""; } catch (ignored) {} }
            throw err;
        }
        return { propertiesAnimated: jobs.length, warnings: warnings, period: period };
    };

})(AEStudio);
