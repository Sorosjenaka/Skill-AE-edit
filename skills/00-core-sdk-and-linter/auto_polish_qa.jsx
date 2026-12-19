// ============================================================================
// AE_STUDIO_10DEPT — 00 Mandatory Pre-Render Linter (auto_polish_qa.jsx)
// MUST be executed via AE MCP after building/editing ANY composition!
//
// Enforces:
//   1. At least 16 bpc, 30 fps by default or the selected output rate; mode-aware blur
//   2. Converts visited fully linear numeric keys -> Bezier(0, 85); preserves mixed/Hold/Bezier keys
//   3. Reviews Text Layers and measures supported static geometry with sourceRectAtTime():
//      - Auto-strips banned emojis (Law #2)
//      - Audits max 2 font families (Law #10)
//      - Adjusts supported static 2D text and flags unverified geometry for review
//      - Separates static text only when the move stays inside the safe area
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

                    var opts = { linearOnly: true };
                    S.applyStudioEase(p, S.tokens.motionLaws.defaultEaseInfluence, undefined, opts);
                    if (opts.changedKeys) {
                        fixedList.push(layerName + " -> " + p.name + " (" + opts.changedKeys + " keys)");
                    }
                }
            } else if (p.numProperties && p.numProperties > 0) {
                _fixLinearKeysRecursive(p, layerName, fixedList);
            }
        }
    }

    var boundsTolerance = 0.01;

    function _animated(prop) {
        return !!(prop && (prop.numKeys > 0 || prop.expressionEnabled));
    }

    function _finiteNumber(v) {
        return typeof v === "number" && isFinite(v);
    }

    function _vec2(v) {
        return v && v.length === 2 && _finiteNumber(v[0]) && _finiteNumber(v[1]);
    }

    // A source rectangle is local geometry, not a projected or rendered pixel box.
    // Only static 2D translation and positive scale can be mapped exactly here.
    function _readTransform(node) {
        if (node.threeDLayer || node.threeDPerChar) return { reason: "3D / per-character 3D" };
        if (node.autoOrient !== undefined && node.autoOrient !== AutoOrientType.NO_AUTO_ORIENT) {
            return { reason: "auto-orientation" };
        }
        var tr = node.transform;
        if (!tr || !tr.anchorPoint || !tr.position || !tr.scale || !tr.rotation) {
            return { reason: "missing 2D Transform properties" };
        }
        if (tr.position.dimensionsSeparated) return { reason: "separated position dimensions" };
        if (_animated(tr.anchorPoint) || _animated(tr.position) || _animated(tr.scale) || _animated(tr.rotation)) {
            return { reason: "keyframed or expression-driven transform" };
        }
        var anchor = tr.anchorPoint.value;
        var position = tr.position.value;
        var scale = tr.scale.value;
        var rotation = tr.rotation.value;
        if (!_vec2(anchor) || !_vec2(position) || !_vec2(scale) || !_finiteNumber(rotation)) {
            return { reason: "unexpected 2D Transform values" };
        }
        if (rotation % 360 !== 0) return { reason: "rotated transform" };
        if (scale[0] <= 0 || scale[1] <= 0) return { reason: "zero or reflected scale" };
        return { anchor: anchor, position: position, scale: scale };
    }

    function _hasChildren(comp, layer) {
        for (var i = 1; i <= comp.numLayers; i++) {
            var parent = comp.layer(i).parent;
            if (parent && parent.index === layer.index) return true;
        }
        return false;
    }

    function _inspectText(rec, comp) {
        var layer = rec.layer;
        var own = _readTransform(layer);
        if (own.reason) return own.reason;
        if (_animated(rec.source)) return "keyframed or expression-driven Source Text";
        if (_animated(layer.transform.opacity)) return "keyframed or expression-driven opacity";
        var animators = rec.textGroup.property("ADBE Text Animators");
        if (animators && animators.numProperties) return "text animator geometry / visibility";
        var effects = layer.property("ADBE Effect Parade");
        var masks = layer.property("ADBE Mask Parade");
        if ((effects && effects.numProperties) || (masks && masks.numProperties) || layer.hasTrackMatte) {
            return "masks, effects or a track matte can change visible bounds";
        }
        if (layer.transform.opacity && layer.transform.opacity.value === 0) return null;

        var parentScale = [1, 1];
        var parentOffset = [0, 0];
        var par = layer.parent;
        for (var count = 0; par && count < 32; count++, par = par.parent) {
            var pt = _readTransform(par);
            if (pt.reason) return "parent " + par.name + ": " + pt.reason;
            for (var axis = 0; axis < 2; axis++) {
                var ratio = pt.scale[axis] / 100;
                parentOffset[axis] = pt.position[axis] + (parentOffset[axis] - pt.anchor[axis]) * ratio;
                parentScale[axis] *= ratio;
            }
        }
        if (par || !_vec2(parentOffset) || !_vec2(parentScale) || parentScale[0] <= 0 || parentScale[1] <= 0) {
            return "parent transform chain cannot be mapped";
        }

        var r;
        try { r = layer.sourceRectAtTime(rec.sampleT, false); }
        catch (err) { return "sourceRectAtTime failed: " + err.toString(); }
        if (!r || !_finiteNumber(r.left) || !_finiteNumber(r.top) || !_finiteNumber(r.width) ||
            !_finiteNumber(r.height) || r.width < 0 || r.height < 0) return "invalid sourceRectAtTime rectangle";
        if (r.width === 0 || r.height === 0) return null;
        rec.rect = r;
        rec.parentScale = parentScale;
        rec.parentOffset = parentOffset;
        rec.own = own;
        rec.readOnly = layer.locked ? "locked layer" : (_hasChildren(comp, layer) ? "layer has children" : null);
        rec.bbox = _projectText(rec, own.position, own.scale);
        return rec.bbox ? null : "non-finite projected bounds";
    }

    function _projectText(rec, position, scale) {
        var r = rec.rect, anchor = rec.own.anchor, ps = rec.parentScale, offset = rec.parentOffset;
        var sx = scale[0] * ps[0] / 100, sy = scale[1] * ps[1] / 100;
        var left = offset[0] + position[0] * ps[0] + (r.left - anchor[0]) * sx;
        var top = offset[1] + position[1] * ps[1] + (r.top - anchor[1]) * sy;
        var width = r.width * sx, height = r.height * sy;
        var right = left + width, bottom = top + height;
        if (!_finiteNumber(left) || !_finiteNumber(top) || !_finiteNumber(right) ||
            !_finiteNumber(bottom) || width <= 0 || height <= 0) return null;
        return { left: left, top: top, right: right, bottom: bottom, width: width, height: height };
    }

    function _inside(bb, safe) {
        return bb && bb.left >= safe.left - boundsTolerance && bb.top >= safe.top - boundsTolerance &&
            bb.right <= safe.right + boundsTolerance && bb.bottom <= safe.bottom + boundsTolerance;
    }

    function _localShift(rec, dx, dy) {
        // Position is in parent coordinates, not in the layer's own scaled coordinates.
        return [rec.own.position[0] + dx / rec.parentScale[0], rec.own.position[1] + dy / rec.parentScale[1]];
    }

    function _sameVec(a, b) {
        return _vec2(a) && _vec2(b) && a[0] === b[0] && a[1] === b[1];
    }

    function _geometryIssue(report, list, description) {
        list.push(description);
        report.warnings.push(description);
        report.passed = false;
    }

    function _tryLayout(rec, position, scale, expected) {
        // Write only validated changes to static tracks, then check the values AE kept.
        if (rec.readOnly) return rec.readOnly;
        var tr = rec.layer.transform;
        var oldP = rec.own.position, oldS = rec.own.scale;
        var posChange = !_sameVec(oldP, position);
        var scaleChange = !_sameVec(oldS, scale);
        try {
            if (posChange) tr.position.setValue(position);
            if (scaleChange) tr.scale.setValue(scale);
            var actualP = tr.position.value, actualS = tr.scale.value;
            var actual = _vec2(actualP) && _vec2(actualS) ? _projectText(rec, actualP, actualS) : null;
            if (actual && Math.abs(actual.left - expected.left) <= boundsTolerance &&
                Math.abs(actual.top - expected.top) <= boundsTolerance &&
                Math.abs(actual.right - expected.right) <= boundsTolerance &&
                Math.abs(actual.bottom - expected.bottom) <= boundsTolerance) {
                rec.own.position = actualP;
                rec.own.scale = actualS;
                rec.bbox = actual;
                return null;
            }
        } catch (err) {
            S.log("[AutoPolishQA] Layout edit failed on " + rec.layer.name + ": " + err.toString());
        }
        try { if (posChange) tr.position.setValue(oldP); } catch (pErr) {}
        try { if (scaleChange) tr.scale.setValue(oldS); } catch (sErr) {}
        if (!_sameVec(tr.position.value, oldP) || !_sameVec(tr.scale.value, oldS)) {
            rec.bbox = null;
            rec.skipped = true;
            return "layout edit could not be fully restored; inspect original position and scale";
        }
        return "After Effects did not accept the projected position/scale; original values restored";
    }

    function _overlapsInTime(a, b) {
        return Math.min(a.end, b.end) > Math.max(a.start, b.start);
    }

    function _collide(a, b) {
        return a && b &&
            Math.min(a.right, b.right) - Math.max(a.left, b.left) > 6 &&
            Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4;
    }

    function _tryCollisionMove(moving, dx, dy, safe, records) {
        if (moving.readOnly) return moving.readOnly;
        var position = _localShift(moving, dx, dy);
        var expected = _projectText(moving, position, moving.own.scale);
        if (!_inside(expected, safe)) return "would leave the safe area";
        for (var i = 0; i < records.length; i++) {
            var peer = records[i];
            if (peer === moving || !_overlapsInTime(moving, peer)) continue;
            if (peer.skipped) return "overlap with unchecked text " + peer.layer.name;
            if (_collide(expected, peer.bbox)) return "would still collide with " + peer.layer.name;
        }
        return _tryLayout(moving, position, moving.own.scale, expected);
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
        var targetFps = o.allowCustomFps ? comp.frameRate : S.resolveOutputFrameRate(o.frameRate, o.outputPreset, comp);
        if (!o.allowCustomFps && o.outputPreset !== undefined) S.rememberOutputFrameRate(comp, targetFps);
        var shouldEnableBlur = !preserveStopMotion && modeCfg.motionBlur !== false;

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
            textGeometry: { checkedLayers: 0, skipped: [], unresolvedBounds: [], unresolvedCollisions: [], status: "not_checked" },
            bannedSolidColorsFixed: [],
            fontFamiliesDetected: [],
            hasContinuousDriftNull: false,
            masterFinishingLayerIndex: -1,
            masterFinishingAction: "not_checked",
            warnings: []
        };

        // Delivery cadence does not change stylized Posterize Time effects.
        var defaults = S.tokens.compDefaults;
        if (app.project.bitsPerChannel < defaults.bitsPerChannel) {
            app.project.bitsPerChannel = defaults.bitsPerChannel;
            report.enforced.bitsPerChannelChanged = true;
        }
        if (!o.allowCustomFps && Math.abs(comp.frameRate - targetFps) > 0.01) {
            comp.frameRate = targetFps;
            report.enforced.frameRateChanged = true;
        }
        // Only force smooth motion blur when NOT in analog grunge / hand-drawn boil mode
        if (shouldEnableBlur && !comp.motionBlur) {
            comp.motionBlur = true;
            report.enforced.compMotionBlurChanged = true;
        }
        if (shouldEnableBlur) comp.shutterAngle = defaults.shutterAngle;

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
            if (shouldEnableBlur && !lyr.nullLayer && !lyr.adjustmentLayer && !(lyr instanceof CameraLayer) && !(lyr instanceof LightLayer) && lyr.hasVideo && !isStaticBg && !isExprCounter) {
                var tr = lyr.property("ADBE Transform Group");
                if (!lyr.motionBlur && ((tr && _hasKeyframesRecursive(tr)) || _hasKeyframesRecursive(lyr))) {
                    lyr.motionBlur = true;
                    report.enforced.layerMotionBlurEnabledCount++;
                }
            }

            // Retain existing QA coverage; do not rewrite authored transforms by default.
            if (o.easeLinear !== false) _fixLinearKeysRecursive(lyr, lyr.name, report.linearKeyframesFixed);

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
                var textGroup = lyr.property("ADBE Text Properties");
                var tProp = textGroup.property("ADBE Text Document");
                var td = tProp.value;

                // Law #2: Emoji strip on non-expression static text
                if (!_animated(tProp)) {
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

                var start = Math.max(0, lyr.inPoint);
                var end = Math.min(comp.duration, lyr.outPoint);
                if (end > start && !lyr.guideLayer && !lyr.isTrackMatte) {
                    var sampleT = start + (end - start) / 2;
                    if (typeof lyr.activeAtTime !== "function" || lyr.activeAtTime(sampleT)) {
                        textRecords.push({ layer: lyr, source: tProp, textGroup: textGroup, start: start, end: end, sampleT: sampleT });
                    }
                }
            }
        }

        // Law #10 check: max 2 font families
        if (report.fontFamiliesDetected.length > S.tokens.typography.maxFamiliesPerComp) {
            report.warnings.push("Law #10 warning: " + report.fontFamiliesDetected.length + " font families detected (" + report.fontFamiliesDetected.join(", ") + "); max allowed is " + S.tokens.typography.maxFamiliesPerComp + ".");
        }

        // Law #3 check: warn if Null_Continuous_Drift missing
        if (!report.hasContinuousDriftNull) {
            report.warnings.push("Law #3 warning: Null_Continuous_Drift not found or inactive — risk of dead frames.");
        }

        // 3. Safe-area checks cover supported static text, not final rendered pixels.
        var geometry = report.textGeometry;
        var safe = S.getSafeBounds(comp);
        var is9x16 = Math.abs(comp.width - (comp.height * 9 / 16)) <= 1;
        if (is9x16 && S.tokens.safeLayout.vertical9x16Safe) {
            var vr = S.tokens.safeLayout.vertical9x16Safe;
            safe = {
                left: Math.round(comp.width * vr.leftCutRatio),
                right: Math.round(comp.width * (1.0 - vr.rightCutRatio)),
                top: Math.round(comp.height * vr.topCutRatio),
                bottom: Math.round(comp.height * (1.0 - vr.bottomCutRatio))
            };
        }
        var safeW = safe.right - safe.left, safeH = safe.bottom - safe.top;
        for (var tIdx = 0; tIdx < textRecords.length; tIdx++) {
            var rec = textRecords[tIdx];
            var reason = _inspectText(rec, comp);
            if (reason) {
                rec.skipped = true;
                _geometryIssue(report, geometry.skipped, "Text geometry skipped: " + rec.layer.name + " (" + reason + ")");
                continue;
            }
            if (!rec.bbox) continue; // Static empty or fully transparent text does not render.
            geometry.checkedLayers++;
            if (_inside(rec.bbox, safe)) continue;
            var mult = Math.min(1, safeW / rec.bbox.width, safeH / rec.bbox.height);
            if (mult < 1) mult *= 0.98;
            var scale = [rec.own.scale[0] * mult, rec.own.scale[1] * mult];
            var candidate = _projectText(rec, rec.own.position, scale);
            if (!candidate) {
                _geometryIssue(report, geometry.unresolvedBounds, rec.layer.name + ": cannot project resized bounds");
                continue;
            }
            var dx = candidate.left < safe.left ? safe.left - candidate.left : Math.min(0, safe.right - candidate.right);
            var dy = candidate.top < safe.top ? safe.top - candidate.top : Math.min(0, safe.bottom - candidate.bottom);
            var position = _localShift(rec, dx, dy);
            var expected = _projectText(rec, position, scale);
            reason = _inside(expected, safe) ? _tryLayout(rec, position, scale, expected) : "candidate is outside safe area";
            if (reason) {
                _geometryIssue(report, geometry.unresolvedBounds, rec.layer.name + ": safe area not corrected (" + reason + ")");
            } else {
                report.textBoundsFixed.push(rec.layer.name + ": adjusted " +
                    (mult < 1 ? "scale and position" : "position") + " to fit the safe area");
            }
        }

        // 4. Static glyph rectangles retain their extents across the visible time span.
        var overlaps = [];
        for (var a = 0; a < textRecords.length; a++) {
            for (var b = a + 1; b < textRecords.length; b++) {
                var rA = textRecords[a], rB = textRecords[b];
                if (!_overlapsInTime(rA, rB) || !_collide(rA.bbox, rB.bbox)) continue;
                var lower = rA.bbox.top + rA.bbox.bottom > rB.bbox.top + rB.bbox.bottom ? rA : rB;
                var upper = lower === rA ? rB : rA;
                var moveDown = upper.bbox.bottom + 16 - lower.bbox.top;
                var whyDown = _tryCollisionMove(lower, 0, moveDown, safe, textRecords);
                if (!whyDown) {
                    report.textCollisionsFixed.push(lower.layer.name + ": moved down to clear " + upper.layer.name);
                    continue;
                }
                var whyUp = "moving layer geometry could not be restored";
                if (lower.bbox) {
                    var moveUp = lower.bbox.top - 16 - upper.bbox.bottom;
                    whyUp = _tryCollisionMove(upper, 0, moveUp, safe, textRecords);
                }
                if (!whyUp) {
                    report.textCollisionsFixed.push(upper.layer.name + ": moved up to clear " + lower.layer.name);
                } else {
                    overlaps.push({ lower: lower, upper: upper, whyDown: whyDown, whyUp: whyUp });
                }
            }
        }
        for (var j = 0; j < overlaps.length; j++) {
            var pair = overlaps[j];
            if (pair.lower.skipped || pair.upper.skipped || _collide(pair.lower.bbox, pair.upper.bbox)) {
                _geometryIssue(report, geometry.unresolvedCollisions, pair.upper.layer.name + " / " + pair.lower.layer.name +
                    ": overlap not corrected (down: " + pair.whyDown + "; up: " + pair.whyUp + ")");
            }
        }
        geometry.status = (geometry.skipped.length || geometry.unresolvedBounds.length || geometry.unresolvedCollisions.length)
            ? "needs_manual_review" : "checked_static_text";

        // 5. Apply master finishing once and only for modes that request it.
        var masterLyr = null;
        if (modeCfg.enforceMasterFinish === false || o.enforceMasterFinish === false) {
            report.masterFinishingAction = "skipped_for_mode_" + activeMode;
        } else {
            if (!S.Finishing || !S.Finishing.findMasterFinishing) S.loadDept("08");
            masterLyr = S.Finishing.findMasterFinishing(comp);
            if (!masterLyr) {
                masterLyr = S.Finishing.applyMasterFinishing(comp, o).layer;
                report.masterFinishingAction = "auto_created_at_layer_1";
            } else if (masterLyr.index !== 1 && S.Finishing.isOwnedMasterFinishing(masterLyr) && !masterLyr.locked) {
                masterLyr.moveToBeginning();
                report.masterFinishingAction = "moved_to_layer_1";
            } else if (masterLyr.index === 1) {
                report.masterFinishingAction = "found_at_layer_1";
            }
            if (masterLyr.index !== 1 || !masterLyr.enabled) {
                report.passed = false;
                report.masterFinishingAction = "needs_manual_review";
                report.warnings.push("Master finishing is disabled or not at layer 1. QA left it in place.");
            }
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
