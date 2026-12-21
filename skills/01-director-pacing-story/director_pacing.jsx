// ============================================================================
// AE_STUDIO_10DEPT — 01 Director, Pacing & Story (director_pacing.jsx)
// DNA: jayd3nfx (XLOwAihsftE) | Bart_VFX (PbBBClzQDUE) |
//      SonduckFilm (Br_BS5I4E9Y) | Bricks (hr5DR3LClrM)
// Validate time boundaries separately from editorial suggestions.
// ============================================================================

(function (S) {
    S.Director = {};

    S.Director.validatePlan = function (plan) {
        var issues = [];
        var warnings = [];
        if (!plan || !plan.beats || !plan.beats.length) {
            issues.push("adaptation_plan.json missing beats[] array.");
            return { ok: false, issues: issues, warnings: warnings };
        }

        if (plan.fps !== undefined && plan.fps !== 30) issues.push("Use a 30 fps master.");
        var maxWords = S.tokens.safeLayout.maxHeadlineWords; // 6
        var maxStatic = S.tokens.safeLayout.maxStaticHoldSec; // 3.0
        var prevDur = -1;
        var sameDurStreak = 0;

        for (var i = 0; i < plan.beats.length; i++) {
            var b = plan.beats[i];
            if (!b || typeof b.startSec !== "number" || typeof b.endSec !== "number" ||
                    !isFinite(b.startSec) || !isFinite(b.endSec) || b.startSec < 0) {
                issues.push("Invalid time at beat index " + i);
                continue;
            }
            if (i && plan.beats[i - 1] && b.startSec < plan.beats[i - 1].endSec - 0.000001) {
                issues.push("Picture beats overlap at " + b.id + ". Put audio overlaps in sfxCues.");
            }
            var dur = b.endSec - b.startSec;
            if (dur <= 0) {
                issues.push("Beat " + b.id + " has non-positive duration (" + dur + "s).");
                continue;
            }
            if (b.role === "hook" && (dur < 0.6 || dur > 1.8)) {
                warnings.push("Hook beat " + b.id + " duration (" + dur.toFixed(2) + "s) outside target 0.8s-1.5s.");
            }
            if (b.role === "ui_data" && dur < 2.0) {
                warnings.push("UI/Data beat " + b.id + " (" + dur.toFixed(2) + "s) too rushed to read metrics (target 3.0s-4.0s).");
            }
            if (!b.holdReason && dur > maxStatic && b.cameraEnergy === "drift" && b.role !== "ui_data") {
                warnings.push("Beat " + b.id + " lasts " + dur.toFixed(2) + "s > " + maxStatic + "s with low cameraEnergy.");
            }
            if (b.headline) {
                var words = String(b.headline).replace(/^\s+|\s+$/g, "").split(/\s+/);
                if (words.length > maxWords) {
                    warnings.push("Beat " + b.id + " headline exceeds " + maxWords + " words (" + words.length + "): '" + b.headline + "'");
                }
            }
            if (prevDur > 0 && Math.abs(dur - prevDur) < 0.08) {
                sameDurStreak++;
                if (sameDurStreak >= 2 && !b.rhythmReason) {
                    warnings.push("Check rhythm around beat " + b.id + " (" + dur.toFixed(2) + "s repeated).");
                }
            } else {
                sameDurStreak = 0;
            }
            prevDur = dur;
        }

        return { ok: issues.length === 0, issues: issues, warnings: warnings, beatCount: plan.beats.length };
    };

    // Writes structured beat markers onto the AE composition timeline
    S.Director.applyBeatMarkers = function (comp, plan) {
        var check = S.Director.validatePlan(plan);
        if (!check.ok) {
            throw new Error("[Dept01-Director] Plan failed validation: " + check.issues.join(" | "));
        }
        if (plan.beats[plan.beats.length - 1].endSec > comp.duration + 0.000001) {
            throw new Error("Beat exceeds composition duration");
        }
        var mp = comp.markerProperty;
        for (var i = 0; i < plan.beats.length; i++) {
            var b = plan.beats[i];
            var mv = new MarkerValue(b.id + " [" + b.role.toUpperCase() + "] " + b.focalPoint);
            mv.duration = Math.max(0, b.endSec - b.startSec);
            mv.chapter = b.role;
            mp.setValueAtTime(b.startSec, mv);
        }
        S.log("[Dept01] Applied " + plan.beats.length + " beat markers.");
        return check;
    };

    // jayd3nfx (XLOwAihsftE): Asymmetric Mograph Beat Template + 24% Motion-Blur Apex Trigger Cues
    // stylePreset: "mograph_fast" | "saas_bento" | "documentary_3d"
    S.Director.buildMographBeatTemplate = function (comp, stylePreset, opts) {
        var o = opts || {};
        var preset = stylePreset || "mograph_fast";
        var patterns = {
            mograph_fast: [
                { role: "hook", dur: 1.20, energy: "whip", label: "Hook Slam" },
                { role: "feature", dur: 1.15, energy: "orbit", label: "3D Card Burst A" },
                { role: "feature", dur: 1.35, energy: "zoom", label: "3D Card Burst B" },
                { role: "ui_data", dur: 2.60, energy: "drift", label: "Hero Focal Hold" },
                { role: "cta", dur: 1.45, energy: "whip", label: "Brand Sign-Off" }
            ],
            saas_bento: [
                { role: "hook", dur: 1.10, energy: "whip", label: "Kinetic Statement" },
                { role: "ui_data", dur: 3.40, energy: "drift", label: "Liquid Glass Bento" },
                { role: "feature", dur: 1.65, energy: "zoom", label: "Shape Morph Bridge" },
                { role: "ui_data", dur: 3.10, energy: "orbit", label: "Metric Proof Card" },
                { role: "cta", dur: 1.50, energy: "whip", label: "Clean Lockup" }
            ],
            documentary_3d: [
                { role: "hook", dur: 1.25, energy: "whip", label: "Cold Archival Hook" },
                { role: "feature", dur: 3.80, energy: "drift", label: "Multi-Plane Slice Build" },
                { role: "feature", dur: 2.40, energy: "orbit", label: "3D Diorama Dive" },
                { role: "ui_data", dur: 2.90, energy: "zoom", label: "Evidence Typewriter Card" },
                { role: "cta", dur: 1.80, energy: "drift", label: "Rack Focus Reveal" }
            ]
        };
        var seq = patterns[preset] || patterns.mograph_fast;
        var t = o.startSec || 0;
        var beats = [];
        var mp = comp.markerProperty;

        for (var i = 0; i < seq.length; i++) {
            if (t >= comp.duration - 0.1) break;
            var seg = seq[i];
            var endT = Math.min(comp.duration, t + seg.dur);
            var apexT = t + (endT - t) * 0.24; // jayd3nfx 24% Speed Graph apex for text/flicker triggers!
            beats.push({
                id: "B" + (i + 1),
                role: seg.role,
                startSec: t,
                endSec: endT,
                apexSec: apexT,
                cameraEnergy: seg.energy,
                focalPoint: seg.label
            });
            var mv = new MarkerValue("B" + (i + 1) + " [" + seg.role.toUpperCase() + "] " + seg.label);
            mv.duration = endT - t;
            mv.chapter = seg.role;
            mp.setValueAtTime(t, mv);

            if (o.markApexCues !== false) {
                var apMv = new MarkerValue("APEX_24PCT_B" + (i + 1));
                mp.setValueAtTime(apexT, apMv);
            }
            t = endT;
        }
        S.log("[Dept01] Built '" + preset + "' asymmetric beat template (" + beats.length + " beats).");
        return beats;
    };

    // Bart_VFX (PbBBClzQDUE): Documentary Stylized 15fps Posterize Time + Crisp Slice Motion-Blur Policy
    S.Director.applyDocumentaryPosterize = function (comp, opts) {
        var o = opts || {};
        var fps = o.posterizeFps || 15;
        var adj = comp.layers.addSolid(S.safeColor("offWhite"), o.name || "DIR_DOC_POSTERIZE_15FPS", comp.width, comp.height, 1.0, comp.duration);
        adj.adjustmentLayer = true;
        adj.threeDLayer = false;
        adj.inPoint = (o.inPoint !== undefined) ? o.inPoint : 0;
        adj.outPoint = (o.outPoint !== undefined) ? o.outPoint : comp.duration;

        var pt = S.addEffect(adj, "ADBE Posterize Time", "Doc_Posterize_15fps");
        S.setProp(pt, "ADBE Posterize Time-0001", fps, "frameRate");

        if (o.disableSliceMotionBlur) {
            for (var i = 1; i <= comp.numLayers; i++) {
                var lyr = comp.layer(i);
                if (lyr.name.indexOf("DOC_SLICE") === 0) lyr.motionBlur = false;
            }
        }
        S.log("[Dept01] Applied Documentary Posterize (" + fps + "fps stylized exception under 30fps master).");
        return adj;
    };

    // SonduckFilm (Br_BS5I4E9Y): Infinite 3D Scene Chaining via Collapse-Transformations + 50mm Octagon DOF
    S.Director.chainInfinite3DScenes = function (masterComp, scenePrecomps, opts) {
        var o = opts || {};
        if (!scenePrecomps || !scenePrecomps.length) return null;
        var zStep = o.zStep || 2600;
        var diveSec = o.diveSec || 1.45;
        var holdSec = o.holdSec || 1.00;
        var cx = masterComp.width / 2.0;
        var cy = masterComp.height / 2.0;
        var focal50 = o.zoom || 2666.6667; // 50mm on 1920x1080

        var placed = [];
        for (var i = 0; i < scenePrecomps.length; i++) {
            var lyr = masterComp.layers.add(scenePrecomps[i]);
            lyr.name = "SCENE_3D_" + (i + 1);
            lyr.threeDLayer = true;
            lyr.collapseTransformation = true;
            lyr.motionBlur = true;
            lyr.transform.position.setValue([cx, cy, i * zStep]);
            placed.push(lyr);
        }

        // Continuous Z-Drift Parent Null (eliminates dead frames during 1.0s story pauses!)
        var driftNull = masterComp.layers.addNull(masterComp.duration);
        driftNull.name = "Null_Continuous_Drift";
        driftNull.threeDLayer = true;
        driftNull.transform.anchorPoint.setValue([0, 0, 0]);
        driftNull.transform.position.setValue([cx, cy, 0]);
        driftNull.transform.position.expression =
            "var zDrift = (time / Math.max(0.01, thisComp.duration)) * " + (o.continuousDriftZ || 180) + ";\r" +
            "[value[0], value[1], value[2] + zDrift];";

        // Two-Node 50mm Octagon-DOF Camera
        var cam = masterComp.layers.addCamera("STUDIO_DOC_CAM_50MM", [cx, cy]);
        cam.transform.pointOfInterest.setValue([cx, cy, 0]);
        cam.transform.position.setValue([cx, cy, -focal50]);
        var camOpts = cam.property("ADBE Camera Options Group");
        S.safeSet(camOpts, "ADBE Camera Zoom", focal50, "zoom50mm");
        S.safeSet(camOpts, "ADBE Camera Depth of Field", 1, "dofOn");
        S.safeSet(camOpts, "ADBE Camera Focus Distance", o.focusDistance || 2500, "focusDist");
        S.safeSet(camOpts, "ADBE Camera Aperture", o.aperture !== undefined ? o.aperture : 139, "aperture");
        S.safeSet(camOpts, "ADBE Camera Blur Level", o.blurLevel !== undefined ? o.blurLevel : 144, "blurLevel");
        S.safeSet(camOpts, "ADBE Camera Iris Shape", 8, "octagonIris");
        cam.parent = driftNull;

        // Animate smooth fly-through dives across chained Z stations (sonduck_fly 78/68 curve!)
        var cPos = cam.transform.position;
        var cPoi = cam.transform.pointOfInterest;
        var tCur = o.startSec || 0;
        for (var s = 0; s < placed.length; s++) {
            var targetZ = s * zStep;
            cPos.setValueAtTime(tCur, [cx, cy, targetZ - focal50]);
            cPoi.setValueAtTime(tCur, [cx, cy, targetZ]);
            if (s < placed.length - 1) {
                var tHoldEnd = Math.min(masterComp.duration - 0.1, tCur + holdSec);
                cPos.setValueAtTime(tHoldEnd, [cx, cy, targetZ - focal50]);
                cPoi.setValueAtTime(tHoldEnd, [cx, cy, targetZ]);
                tCur = Math.min(masterComp.duration, tHoldEnd + diveSec);
            }
        }
        S.applyStudioEase(cPos, "sonduck_fly");
        S.applyStudioEase(cPoi, "sonduck_fly");

        S.log("[Dept01] Chained " + placed.length + " infinite 3D scenes with 50mm Octagon-DOF camera.");
        return { scenes: placed, driftNull: driftNull, camera: cam };
    };

    // Bricks (hr5DR3LClrM): Modular Swappable UI Precomp Shell + Non-Destructive Roughen Corners + 102% Zoom
    S.Director.buildModularUIPrecompShell = function (comp, sourcePrecomp, maskRects, opts) {
        var o = opts || {};
        var tIn = (o.inPoint !== undefined) ? o.inPoint : 0;
        var tOut = (o.outPoint !== undefined) ? o.outPoint : comp.duration;
        var zoomStart = (o.zoomStartSec !== undefined) ? o.zoomStartSec : (tIn + 0.67);
        var zoomEnd = (o.zoomEndSec !== undefined) ? o.zoomEndSec : (zoomStart + 2.33);
        var startScale = o.startScale || 51;
        var endScale = o.endScale || 102; // Overshoots 100% so rounded corners clear edges!

        var hero = comp.layers.add(sourcePrecomp);
        hero.name = o.name || "UI_MODULAR_HERO";
        hero.inPoint = tIn;
        hero.outPoint = tOut;
        hero.motionBlur = true;

        // CUDA-Safe Non-Destructive Rounded Corners (Fractal Influence = 0.0!)
        var re = S.addEffect(hero, "ADBE Roughen Edges", "Bricks_RoundedCorners");
        S.setProp(re, "ADBE Roughen Edges-0002", o.cornerBorder !== undefined ? o.cornerBorder : 25, "border");
        S.setProp(re, "ADBE Roughen Edges-0003", 10.0, "edgeSharpness");
        S.setProp(re, "ADBE Roughen Edges-0004", 0.0, "fractalInfluenceZero");

        var sc = hero.transform.scale;
        sc.setValueAtTime(zoomStart, [startScale, startScale]);
        sc.setValueAtTime(zoomEnd, [endScale, endScale]);
        S.applyStudioEase(sc, 46.22, 46.22); // Bricks verified symmetric 46.22% S-curve

        var slices = [];
        if (maskRects && maskRects.length) {
            var staggerEnd = tIn + (o.sliceEnterSec || 0.67);
            for (var i = 0; i < maskRects.length; i++) {
                var mr = maskRects[i];
                var sl = comp.layers.add(sourcePrecomp);
                sl.name = (mr.name || ("UI_SLICE_" + (i + 1)));
                sl.inPoint = tIn;
                sl.outPoint = tOut;
                sl.motionBlur = true;
                var m = sl.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
                var sh = new Shape();
                sh.vertices = [[mr.x, mr.y], [mr.x + mr.w, mr.y], [mr.x + mr.w, mr.y + mr.h], [mr.x, mr.y + mr.h]];
                sh.closed = true;
                m.property("ADBE Mask Shape").setValue(sh);
                sl.parent = hero;

                var restP = sl.transform.position.value;
                var offsetY = (mr.offsetY !== undefined) ? mr.offsetY : ((i % 2 === 0 ? -1 : 1) * (180 + i * 95));
                sl.transform.position.setValueAtTime(tIn, [restP[0], restP[1] + offsetY]);
                sl.transform.position.setValueAtTime(staggerEnd, restP);
                S.applyStudioEase(sl.transform.position, 100, 33); // Bricks verified 100% incoming influence!
                slices.push(sl);
            }
        }
        S.log("[Dept01] Built Modular Swappable UI Shell ('" + hero.name + "', " + slices.length + " spatial slices).");
        return { hero: hero, slices: slices };
    };

})(AEStudio);
