// ============================================================================
// AE_STUDIO_10DEPT — 00 Mandatory Pre-Render Linter (auto_polish_qa.jsx)
// MUST be executed via AE MCP after building/editing ANY composition!
//
// Enforces:
//   1. bitsPerChannel = 16, frameRate = 30, comp.motionBlur = true
//   2. Optional legacy easing pass (fixLinearKeys: true)
//   3. Measures sourceRectAtTime() on every Text Layer:
//      - Auto-strips banned emojis (Law #2)
//      - Audits max 2 font families (Law #10)
//      - Auto-scales & repositions text overflowing 85% Safe Margin (Law #6 & #7)
//      - Auto-separates overlapping/colliding active Text Layers (Law #7)
//   4. Audits banned #000000 / programmer RGB visible solids (Law #1)
//   5. Audits Null_Continuous_Drift continuous motion (Law #3 Zero Dead Frames)
//   6. Guarantees Master Finishing Adjustment Layer (`STUDIO_MASTER_FINISH_2D`)
//      with Exponential Glow + 3% Mono Grain + Vignette sits at Layer #1!
// ============================================================================

(function (S) {
    S.QA = {};

    function _hasKeyframesRecursive(propGroup) {
        for (var i = 1; i <= propGroup.numProperties; i++) {
            var p = propGroup.property(i);
            if (!p) continue;
            if (p.propertyType === PropertyType.PROPERTY) {
                if (p.numKeys && p.numKeys >= 2) return true;
            } else if (p.numProperties && p.numProperties > 0) {
                if (_hasKeyframesRecursive(p)) return true;
            }
        }
        return false;
    }

    function _fixLinearKeysRecursive(propGroup, layerName, fixedList) {
        for (var i = 1; i <= propGroup.numProperties; i++) {
            var p = propGroup.property(i);
            if (!p) continue;
            if (p.propertyType === PropertyType.PROPERTY) {
                if (p.canVaryOverTime && p.numKeys >= 2) {
                    // Only numeric / vector / spatial properties support temporal Bezier ease
                    var vt = p.propertyValueType;
                    var easeable = (
                        vt === PropertyValueType.OneD ||
                        vt === PropertyValueType.TwoD ||
                        vt === PropertyValueType.ThreeD ||
                        vt === PropertyValueType.TwoD_SPATIAL ||
                        vt === PropertyValueType.ThreeD_SPATIAL
                    );
                    if (!easeable) continue;

                    var needsFix = false;
                    for (var k = 1; k <= p.numKeys; k++) {
                        var inT = p.keyInInterpolationType(k);
                        var outT = p.keyOutInterpolationType(k);
                        // Leave intentional HOLD keyframes untouched; fix any LINEAR keyframe
                        if (inT === KeyframeInterpolationType.LINEAR || outT === KeyframeInterpolationType.LINEAR) {
                            needsFix = true;
                            break;
                        }
                    }
                    if (needsFix) {
                        S.applyStudioEase(p, S.tokens.motionLaws.defaultEaseInfluence); // KeyframeEase(0, 85)
                        fixedList.push(layerName + " -> " + p.name + " (" + p.numKeys + " keys)");
                    }
                }
            } else if (p.numProperties && p.numProperties > 0) {
                _fixLinearKeysRecursive(p, layerName, fixedList);
            }
        }
    }

    // Computes approximate 2D screen-space bounding box of a TextLayer at time t
    function _getTextScreenBBox(layer, t) {
        var r = layer.sourceRectAtTime(t, false);
        var anc = layer.transform.anchorPoint.valueAtTime(t, false);
        var pos = layer.transform.position.valueAtTime(t, false);
        var sc = layer.transform.scale.valueAtTime(t, false);

        var sx = (sc[0] || 100) / 100.0;
        var sy = (sc[1] || 100) / 100.0;
        var wx = pos[0];
        var wy = pos[1];

        // Accumulate parent chain position/scale
        var par = layer.parent;
        var safety = 0;
        while (par && safety < 10) {
            var pAnc = par.transform.anchorPoint.valueAtTime(t, false);
            var pPos = par.transform.position.valueAtTime(t, false);
            var pSc = par.transform.scale.valueAtTime(t, false);
            var psx = (pSc[0] || 100) / 100.0;
            var psy = (pSc[1] || 100) / 100.0;
            wx = pPos[0] + (wx - pAnc[0]) * psx;
            wy = pPos[1] + (wy - pAnc[1]) * psy;
            sx *= psx;
            sy *= psy;
            par = par.parent;
            safety++;
        }

        var left = wx + (r.left - anc[0]) * sx;
        var top = wy + (r.top - anc[1]) * sy;
        var width = r.width * Math.abs(sx);
        var height = r.height * Math.abs(sy);

        return {
            left: left,
            top: top,
            right: left + width,
            bottom: top + height,
            width: width,
            height: height,
            centerX: left + width / 2.0,
            centerY: top + height / 2.0,
            rawRect: r,
            worldScaleX: sx,
            worldScaleY: sy
        };
    }

    function _shiftLayerPositionY(layer, deltaY) {
        var p = layer.transform.position;
        if (p.numKeys > 0) {
            for (var k = 1; k <= p.numKeys; k++) {
                var kv = p.keyValue(k);
                if (layer.threeDLayer) {
                    p.setValueAtKey(k, [kv[0], kv[1] + deltaY, kv[2]]);
                } else {
                    p.setValueAtKey(k, [kv[0], kv[1] + deltaY]);
                }
            }
        } else {
            var v = p.value;
            if (layer.threeDLayer) {
                p.setValue([v[0], v[1] + deltaY, v[2]]);
            } else {
                p.setValue([v[0], v[1] + deltaY]);
            }
        }
    }

    function _shiftLayerPositionX(layer, deltaX) {
        var p = layer.transform.position;
        if (p.numKeys > 0) {
            for (var k = 1; k <= p.numKeys; k++) {
                var kv = p.keyValue(k);
                if (layer.threeDLayer) {
                    p.setValueAtKey(k, [kv[0] + deltaX, kv[1], kv[2]]);
                } else {
                    p.setValueAtKey(k, [kv[0] + deltaX, kv[1]]);
                }
            }
        } else {
            var v = p.value;
            if (layer.threeDLayer) {
                p.setValue([v[0] + deltaX, v[1], v[2]]);
            } else {
                p.setValue([v[0] + deltaX, v[1]]);
            }
        }
    }

    function _scaleLayerUniform(layer, mult) {
        var sc = layer.transform.scale;
        if (sc.numKeys > 0) {
            for (var k = 1; k <= sc.numKeys; k++) {
                var kv = sc.keyValue(k);
                if (layer.threeDLayer) {
                    sc.setValueAtKey(k, [kv[0] * mult, kv[1] * mult, kv[2]]);
                } else {
                    sc.setValueAtKey(k, [kv[0] * mult, kv[1] * mult]);
                }
            }
        } else {
            var v = sc.value;
            if (layer.threeDLayer) {
                sc.setValue([v[0] * mult, v[1] * mult, v[2]]);
            } else {
                sc.setValue([v[0] * mult, v[1] * mult]);
            }
        }
    }

    // ------------------------------------------------------------------------
    // MAIN ENTRY POINT: AEStudio.QA.run(comp, opts)
    // ------------------------------------------------------------------------
    S.QA.run = function (comp, opts) {
        var o = opts || {};
        if (!comp) comp = app.project.activeItem;
        if (!comp || !(comp instanceof CompItem)) {
            throw new Error("[AutoPolishQA] No active CompItem supplied.");
        }

        // Detect active Aesthetic Mode & any intentional Posterize Time (8-12fps) layer
        var activeMode = o.aestheticMode || (S.getAestheticMode ? S.getAestheticMode() : "MODE_SLEEK_SAAS_GLASS");
        var modeCfg = (S.getAestheticModeConfig) ? S.getAestheticModeConfig(activeMode) : { frameRate: 30, allowPosterize: false, preserveBoil: false, motionBlur: true, enforceMasterFinish: true };
        var hasIntentionalPosterize = false;
        for (var pi = 1; pi <= comp.numLayers; pi++) {
            var pLyr = comp.layer(pi);
            var pFx = pLyr.property("ADBE Effect Parade");
            if (pFx) {
                for (var pf = 1; pf <= pFx.numProperties; pf++) {
                    if (pFx.property(pf).matchName === "ADBE Posterize Time") {
                        hasIntentionalPosterize = true;
                        break;
                    }
                }
            }
            if (hasIntentionalPosterize) break;
        }
        var preserveStopMotion = !!(o.allowPosterize || o.handDrawnBoil || modeCfg.allowPosterize || modeCfg.preserveBoil || hasIntentionalPosterize);
        var targetFps = (o.frameRate !== undefined) ? o.frameRate : (S.tokens.compDefaults.frameRate || 30);

        var report = {
            compName: comp.name,
            aestheticMode: activeMode,
            posterizePreserved: hasIntentionalPosterize || !!modeCfg.allowPosterize,
            passed: true,
            enforced: {
                bitsPerChannelChanged: false,
                frameRateChanged: false,
                compMotionBlurChanged: false,
                layerMotionBlurEnabledCount: 0
            },
            linearKeyframesFixed: [],
            textEmojisStripped: [],
            textBoundsFixed: [],
            textCollisionsFixed: [],
            bannedSolidColorsFixed: [],
            fontFamiliesDetected: [],
            hasContinuousDriftNull: false,
            masterFinishingLayerIndex: -1,
            masterFinishingAction: "verified_at_layer_1",
            warnings: []
        };

        // 1. Force 16-bit color depth & 30fps master (NEVER override intentional 8-12fps Posterize Time!)
        if (app.project.bitsPerChannel !== 16 && app.project.bitsPerChannel !== 32) {
            app.project.bitsPerChannel = 16;
            report.enforced.bitsPerChannelChanged = true;
        }
        if (!o.allowCustomFps && Math.abs(comp.frameRate - targetFps) > 0.01) {
            comp.frameRate = targetFps;
            report.enforced.frameRateChanged = true;
        }
        // Only force smooth motion blur when NOT in analog grunge / hand-drawn boil mode
        if (!preserveStopMotion && !comp.motionBlur) {
            comp.motionBlur = true;
            report.enforced.compMotionBlurChanged = true;
        }
        comp.shutterAngle = S.tokens.compDefaults.shutterAngle;

        // 2. Iterate ALL layers: Motion Blur, Linear Keyframe Auto-Bezier, Drift Check, Banned Solids, Text Audit
        var textRecords = [];
        var fontFamilyMap = {};

        for (var i = 1; i <= comp.numLayers; i++) {
            var lyr = comp.layer(i);

            // Check Law #3 Continuous Drift Null (supports both Null_Continuous_Drift & CAM_01_CONTINUOUS_DRIFT)
            if (lyr.name === "Null_Continuous_Drift" || lyr.name === "CAM_01_CONTINUOUS_DRIFT") {
                var posExpr = lyr.transform.position.expression || "";
                if (posExpr.length > 0 || lyr.transform.position.numKeys >= 2) {
                    report.hasContinuousDriftNull = true;
                }
            }

            // Enable Motion Blur on animated non-BG visual layers (skip counters & stop-motion boil/grunge modes!)
            var isStaticBg = (lyr.name.indexOf("BG_") === 0);
            var isExprCounter = (lyr instanceof TextLayer) && lyr.property("ADBE Text Properties").property("ADBE Text Document").expressionEnabled;
            if (!preserveStopMotion && !lyr.nullLayer && !lyr.adjustmentLayer && !(lyr instanceof CameraLayer) && !(lyr instanceof LightLayer) && lyr.hasVideo && !isStaticBg && !isExprCounter) {
                if (!lyr.motionBlur && _hasKeyframesRecursive(lyr)) {
                    lyr.motionBlur = true;
                    report.enforced.layerMotionBlurEnabledCount++;
                }
            }

            // Constant velocity can be intentional, e.g. trains, counters and tracked motion.
            if (o.fixLinearKeys === true) {
                _fixLinearKeysRecursive(lyr, lyr.name, report.linearKeyframesFixed);
            }

            // Check Law #1 Banned Solid Colors on visible non-adjustment solids
            if (lyr instanceof AVLayer && !lyr.adjustmentLayer && !lyr.nullLayer && lyr.enabled && lyr.source && (lyr.source instanceof FootageItem) && (lyr.source.mainSource instanceof SolidSource)) {
                var solidCol = lyr.source.mainSource.color;
                var hex = S.rgbToHex(solidCol);
                if (S.isBannedHex(hex)) {
                    var fixedCol = (hex === "#000000") ? S.safeColor("obsidianDeep") : S.safeColor(S.tokens.palette.defaultSceneAccent);
                    lyr.source.mainSource.color = fixedCol;
                    report.bannedSolidColorsFixed.push(lyr.name + ": " + hex + " -> " + S.rgbToHex(fixedCol));
                }
            }

            // Collect enabled Text Layers for Safe Margin, Emoji, Font & Collision Audit
            if ((lyr instanceof TextLayer) && lyr.enabled) {
                var tProp = lyr.property("ADBE Text Properties").property("ADBE Text Document");
                var td = tProp.value;

                // Law #2: Emoji strip on non-expression static text
                if (!tProp.expressionEnabled) {
                    var cleanTxt = S.sanitizeStudioText(td.text);
                    if (cleanTxt !== td.text) {
                        td.text = cleanTxt;
                        tProp.setValue(td);
                        report.textEmojisStripped.push(lyr.name);
                    }
                }

                // Law #10: Track Font Family consistency
                var fam = td.fontFamily || String(td.font).split("-")[0];
                if (!fontFamilyMap[fam]) {
                    fontFamilyMap[fam] = true;
                    report.fontFamiliesDetected.push(fam);
                }

                var durLyr = Math.max(0.1, lyr.outPoint - lyr.inPoint);
                var sampleT = Math.min(lyr.outPoint - 0.05, lyr.inPoint + durLyr * 0.60);
                if (sampleT < lyr.inPoint) sampleT = lyr.inPoint;
                textRecords.push({ layer: lyr, sampleT: sampleT });
            }
        }

        // Law #10 check: max 2 font families
        if (report.fontFamiliesDetected.length > S.tokens.typography.maxFamiliesPerComp) {
            report.warnings.push("Law #10 warning: " + report.fontFamiliesDetected.length + " font families detected (" + report.fontFamiliesDetected.join(", ") + "); max allowed is " + S.tokens.typography.maxFamiliesPerComp + ".");
        }

        // Law #3 check: warn if Null_Continuous_Drift missing
        if (o.requireDrift === true && !report.hasContinuousDriftNull) {
            report.warnings.push("Law #3 warning: Null_Continuous_Drift not found or inactive — risk of dead frames.");
        }

        // 3. Text Safe-Margin Bounds Auto-Fix (85% Safe Area on 16:9; Strict 9:16 Social Safe Box on Vertical!)
        var isVertical = (comp.height > comp.width);
        var safe = S.getSafeBounds(comp);
        if (isVertical && S.tokens.safeLayout.vertical9x16Safe) {
            var vr = S.tokens.safeLayout.vertical9x16Safe;
            safe = {
                left: Math.round(comp.width * vr.leftCutRatio),
                right: Math.round(comp.width * (1.0 - vr.rightCutRatio)),
                top: Math.round(comp.height * vr.topCutRatio),
                bottom: Math.round(comp.height * (1.0 - vr.bottomCutRatio)),
                maxWidth: Math.round(comp.width * (1.0 - vr.leftCutRatio - vr.rightCutRatio)),
                maxHeight: Math.round(comp.height * (1.0 - vr.topCutRatio - vr.bottomCutRatio))
            };
        }
        for (var tIdx = 0; tIdx < textRecords.length; tIdx++) {
            var rec = textRecords[tIdx];
            var tLyr = rec.layer;
            var bb = _getTextScreenBBox(tLyr, rec.sampleT);
            if (bb.width <= 0 || bb.height <= 0) continue;

            // Scale down if wider or taller than 85% safe box
            var scaleMult = 1.0;
            if (bb.width > safe.maxWidth) {
                scaleMult = Math.min(scaleMult, (safe.maxWidth / bb.width) * 0.98);
            }
            if (bb.height > safe.maxHeight) {
                scaleMult = Math.min(scaleMult, (safe.maxHeight / bb.height) * 0.98);
            }
            if (scaleMult < 0.995) {
                _scaleLayerUniform(tLyr, scaleMult);
                report.textBoundsFixed.push(tLyr.name + ": auto-scaled x" + scaleMult.toFixed(3) + " to fit 85% safe box");
                bb = _getTextScreenBBox(tLyr, rec.sampleT);
            }

            // Nudge X/Y back inside safe margin if clipping any edge
            var dxFix = 0, dyFix = 0;
            if (bb.left < safe.left) dxFix = (safe.left - bb.left) / Math.max(0.01, bb.worldScaleX);
            else if (bb.right > safe.right) dxFix = (safe.right - bb.right) / Math.max(0.01, bb.worldScaleX);

            if (bb.top < safe.top) dyFix = (safe.top - bb.top) / Math.max(0.01, bb.worldScaleY);
            else if (bb.bottom > safe.bottom) dyFix = (safe.bottom - bb.bottom) / Math.max(0.01, bb.worldScaleY);

            if (Math.abs(dxFix) > 1.0) {
                _shiftLayerPositionX(tLyr, dxFix);
                report.textBoundsFixed.push(tLyr.name + ": nudged X by " + Math.round(dxFix) + "px into safe margin");
            }
            if (Math.abs(dyFix) > 1.0) {
                _shiftLayerPositionY(tLyr, dyFix);
                report.textBoundsFixed.push(tLyr.name + ": nudged Y by " + Math.round(dyFix) + "px into safe margin");
            }
            rec.bbox = _getTextScreenBBox(tLyr, rec.sampleT);
        }

        // 4. Pairwise Active Text Layer Collision Detection & Auto-Separation (Law #7)
        for (var a = 0; a < textRecords.length; a++) {
            for (var b = a + 1; b < textRecords.length; b++) {
                var rA = textRecords[a];
                var rB = textRecords[b];
                if (!rA.bbox || !rB.bbox) continue;

                // Check temporal overlap >= 0.15s
                var ovStart = Math.max(rA.layer.inPoint, rB.layer.inPoint);
                var ovEnd = Math.min(rA.layer.outPoint, rB.layer.outPoint);
                if (ovEnd - ovStart < 0.15) continue;

                // Measure both at shared overlap midpoint
                var tShared = ovStart + (ovEnd - ovStart) * 0.55;
                var bbA = _getTextScreenBBox(rA.layer, tShared);
                var bbB = _getTextScreenBBox(rB.layer, tShared);
                var interW = Math.min(bbA.right, bbB.right) - Math.max(bbA.left, bbB.left);
                var interH = Math.min(bbA.bottom, bbB.bottom) - Math.max(bbA.top, bbB.top);

                if (interW > 6 && interH > 4) {
                    // Push the lower text layer down by overlap + 16px breathing margin
                    var lowerRec = (bbB.centerY >= bbA.centerY) ? rB : rA;
                    var shiftPx = (interH + 16) / Math.max(0.01, lowerRec.bbox.worldScaleY);
                    _shiftLayerPositionY(lowerRec.layer, shiftPx);
                    lowerRec.bbox = _getTextScreenBBox(lowerRec.layer, tShared);
                    report.textCollisionsFixed.push(rA.layer.name + " <-> " + rB.layer.name + ": shifted " + lowerRec.layer.name + " Y +" + Math.round(shiftPx) + "px");
                }
            }
        }

        // 5. Guarantee Master Finishing Adjustment Layer is Layer #1 (respects Analog Grunge & Tactile Craft modes!)
        var masterLyr = null;
        for (var m = 1; m <= comp.numLayers; m++) {
            var candidate = comp.layer(m);
            if ((candidate.name === S.Finishing.MASTER_LAYER_NAME ||
                 candidate.name === "MASTER_ANTI_SLOP_GRADE" ||
                 candidate.name === "GRUNGE_MASTER_FINISH" ||
                 candidate.name.indexOf("GRUNGE_POSTERIZE_TIME_") === 0) && candidate.adjustmentLayer) {
                masterLyr = candidate;
                break;
            }
        }
        if (!masterLyr && modeCfg.enforceMasterFinish !== false) {
            if (!S.Finishing || !S.Finishing.applyMasterFinishing) {
                S.loadDept("08");
            }
            var created = S.Finishing.applyMasterFinishing(comp);
            masterLyr = created.layer;
            report.masterFinishingAction = "auto_created_at_layer_1";
        } else if (!masterLyr && modeCfg.enforceMasterFinish === false) {
            report.masterFinishingAction = "skipped_for_mode_" + activeMode;
        } else if (masterLyr.index !== 1 && masterLyr.name.indexOf("GRUNGE_POSTERIZE_TIME_") !== 0) {
            masterLyr.moveToBeginning();
            report.masterFinishingAction = "moved_to_layer_1";
        }
        report.masterFinishingLayerIndex = masterLyr ? masterLyr.index : -1;

        // Open comp in viewer cleanly
        comp.openInViewer();

        report.finalCompState = {
            bitsPerChannel: app.project.bitsPerChannel,
            frameRate: comp.frameRate,
            motionBlur: comp.motionBlur,
            numLayers: comp.numLayers,
            duration: comp.duration
        };

        if (o.reportPath) {
            S.writeTextFile(o.reportPath, S.stringifyJSON(report));
        }
        S.log("[AutoPolishQA] Completed on '" + comp.name + "' | linearFixed=" + report.linearKeyframesFixed.length + " | boundsFixed=" + report.textBoundsFixed.length + " | collisionsFixed=" + report.textCollisionsFixed.length + " | masterLayer=#" + report.masterFinishingLayerIndex);
        return report;
    };

})(AEStudio);
