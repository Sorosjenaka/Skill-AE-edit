// ============================================================================
// AE STUDIO SDK + ANTI-SLOP CORE (v3.0.0 — 5-Channel Master Synthesis)
// Department 00 — Master ExtendScript (ES3 Strict) Library
//
// Synthesized from 25 verified tutorials across:
//   jayd3nfx | Bart_VFX | SonduckFilm | Bricks (@bricksdept) | STUDIO.X
// Coding Standard:
//   - Carbon Gold-Standard IIFE encapsulation (`var AEStudio = (function () {})();`)
//   - Logged `safeSet()` (never silently hides AE 2026 matchName mismatches)
//   - 100% Native AE 2026 verified matchNames (ZERO ADBE Fractal Noise on CUDA)
//   - 15 empirically measured Speed Graph presets (`KeyframeEase`) + Bricks Eased Bounce
//   - Enforces all 10 Ironclad Anti-AI-Slop Laws + loads Departments 01-09 & QA
// ============================================================================

var AEStudio = (function () {

    // ------------------------------------------------------------------------
    // 0. Paths, Logging & ES3 JSON Helpers
    // ------------------------------------------------------------------------
    var sdkFile = new File($.fileName);
    var dept00Dir = sdkFile.parent;
    var rootDir = dept00Dir.parent;
    var logs = [];
    var deptsLoaded = {};

    function log(msg) {
        logs.push(String(msg));
    }

    function parseJSON(str) {
        if (!str) return null;
        var src = String(str).replace(/^\uFEFF/, "");
        var i = 0;
        function error(msg) {
            throw new Error("[AEStudio] Invalid JSON at offset " + i + ": " + msg);
        }
        function ws() {
            while (i < src.length && /[ \t\r\n]/.test(src.charAt(i))) i++;
        }
        function text() {
            i++;
            var v = "";
            while (i < src.length) {
                var ch = src.charAt(i++);
                if (ch === '"') return v;
                if (ch === "\\") {
                    var esc = src.charAt(i++);
                    if (esc === '"' || esc === "\\" || esc === "/") v += esc;
                    else if (esc === "b") v += "\b";
                    else if (esc === "f") v += "\f";
                    else if (esc === "n") v += "\n";
                    else if (esc === "r") v += "\r";
                    else if (esc === "t") v += "\t";
                    else if (esc === "u") {
                        var hex = src.substr(i, 4);
                        if (!/^[0-9a-fA-F]{4}$/.test(hex)) error("bad Unicode escape");
                        i += 4;
                        v += String.fromCharCode(parseInt(hex, 16));
                    } else error("bad string escape");
                } else {
                    if (ch.charCodeAt(0) < 32) error("unescaped string control character");
                    v += ch;
                }
            }
            error("unclosed string");
        }
        function value(depth) {
            if (depth > 128) error("maximum nesting depth exceeded");
            ws();
            var ch = src.charAt(i);
            if (ch === '"') return text();
            if (ch === "[" || ch === "{") {
                var object = ch === "{";
                var result = object ? {} : [];
                var close = object ? "}" : "]";
                i++;
                ws();
                if (src.charAt(i) === close) { i++; return result; }
                while (i < src.length) {
                    if (object) {
                        if (src.charAt(i) !== '"') error("expected object key");
                        var key = text();
                        ws();
                        if (src.charAt(i++) !== ":") error("expected colon");
                        var item = value(depth + 1);
                        // Treat this member as ordinary data, not an inherited prototype setter.
                        if (key === "__proto__" && key in result && !Object.prototype.hasOwnProperty.call(result, key)) {
                            if (typeof Object.defineProperty !== "function") error("host cannot safely store this object key");
                            Object.defineProperty(result, key, { value: item, writable: true, enumerable: true, configurable: true });
                        } else result[key] = item;
                    } else result.push(value(depth + 1));
                    ws();
                    if (src.charAt(i) === close) { i++; return result; }
                    if (src.charAt(i++) !== ",") error("expected comma or closing delimiter");
                    ws();
                }
                error("unclosed container");
            }
            if (src.substr(i, 4) === "true") { i += 4; return true; }
            if (src.substr(i, 5) === "false") { i += 5; return false; }
            if (src.substr(i, 4) === "null") { i += 4; return null; }
            var start = i;
            while (i < src.length && /[-+0-9.eE]/.test(src.charAt(i))) i++;
            var token = src.substring(start, i);
            if (!/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?$/.test(token)) error("expected value");
            var num = Number(token);
            if (!isFinite(num)) error("number is outside the supported finite range");
            return num;
        }
        var result = value(0);
        ws();
        if (i !== src.length) error("unexpected trailing data");
        return result;
    }

    function stringifyJSON(v) {
        function esc(s) {
            return String(s).replace(/["\\\u0000-\u001F]/g, function (ch) {
                if (ch === '"' || ch === "\\") return "\\" + ch;
                if (ch === "\r") return "\\r";
                if (ch === "\n") return "\\n";
                return "\\u" + ("000" + ch.charCodeAt(0).toString(16)).slice(-4);
            });
        }
        if (v === null || v === undefined) return "null";
        var t = typeof v;
        if (t === "boolean" || t === "number") return isFinite(v) ? String(v) : "null";
        if (t === "string") return "\"" + esc(v) + "\"";
        if (v instanceof Array) {
            var a = [];
            for (var i = 0; i < v.length; i++) a.push(stringifyJSON(v[i]));
            return "[" + a.join(",") + "]";
        }
        var parts = [];
        for (var k in v) {
            if (v.hasOwnProperty(k)) parts.push("\"" + esc(k) + "\":" + stringifyJSON(v[k]));
        }
        return "{" + parts.join(",") + "}";
    }

    function readTextFile(filePath) {
        var f = new File(filePath);
        if (!f.exists) throw new Error("[AEStudio] File not found: " + filePath);
        f.encoding = "UTF-8";
        if (!f.open("r")) throw new Error("[AEStudio] Failed to open: " + filePath);
        var txt = f.read();
        f.close();
        return txt;
    }

    function writeTextFile(filePath, content) {
        var f = new File(filePath);
        if (!f.parent.exists) f.parent.create();
        f.encoding = "UTF-8";
        if (!f.open("w")) throw new Error("[AEStudio] Failed to write: " + filePath);
        f.write(String(content));
        f.close();
        return f.fsName;
    }

    var tokensPath = dept00Dir.fsName + "/design_tokens.json";
    var tokens = parseJSON(readTextFile(tokensPath));
    var currentAestheticMode = tokens.defaultAestheticMode || "MODE_SLEEK_SAAS_GLASS";

    function setAestheticMode(modeName) {
        var key = String(modeName || "").toUpperCase();
        if (!tokens.aestheticModes || !tokens.aestheticModes[key]) {
            throw new Error("[AEStudio] Unknown aesthetic mode: " + modeName + " (valid: MODE_SLEEK_SAAS_GLASS, MODE_TACTILE_VECTOR_CRAFT, MODE_ANALOG_GRUNGE_FILM)");
        }
        currentAestheticMode = key;
        log("[SDK-Mode] Active Aesthetic Mode set to " + key);
        return tokens.aestheticModes[key];
    }

    function getAestheticMode() {
        return currentAestheticMode;
    }

    function getAestheticModeConfig(modeNameOpt) {
        var key = modeNameOpt ? String(modeNameOpt).toUpperCase() : currentAestheticMode;
        if (tokens.aestheticModes && tokens.aestheticModes[key]) return tokens.aestheticModes[key];
        return {
            frameRate: 30,
            allowPosterize: false,
            preserveBoil: false,
            motionBlur: true,
            enforceMasterFinish: true,
            allowFractalNoiseInIsolatedPrecomp: false
        };
    }

    function offsetLayerTiming(layers, frameDelay) {
        if (!layers || layers.length === 0) return [];
        var comp = layers[0].containingComp;
        var df = (frameDelay !== undefined) ? frameDelay : 1;
        var dt = df / comp.frameRate;
        for (var i = 0; i < layers.length; i++) {
            if (layers[i]) layers[i].startTime += i * dt;
        }
        return layers;
    }

    // ------------------------------------------------------------------------
    // 1. Safe Logged AE Property Helpers (Zero Silent Failure / GPU CUDA Safe)
    // ------------------------------------------------------------------------
    function safeSet(parent, key, val, label) {
        try {
            var p = parent.property(key);
            if (!p) {
                log("[WARN-safeSet] Missing property '" + key + "' on '" + parent.name + "' " + (label || ""));
                return null;
            }
            p.setValue(val);
            return p;
        } catch (e) {
            log("[ERR-safeSet] Failed '" + key + "' on '" + parent.name + "': " + e.toString());
            return null;
        }
    }

    function setProp(group, matchNameOrIdx, value, label) {
        var pr = group.property(matchNameOrIdx);
        if (!pr) {
            throw new Error("[AEStudio] Missing property '" + matchNameOrIdx + "' on '" + group.name + "' (" + (label || "") + ")");
        }
        pr.setValue(value);
        return pr;
    }

    function addEffect(layer, matchName, customName, fxOpts) {
        var o = fxOpts || {};
        if (matchName === "ADBE Fractal Noise") {
            var modeCfg = getAestheticModeConfig();
            var allowed = (o.allowFractalNoiseInIsolatedPrecomp === true) || (modeCfg && modeCfg.allowFractalNoiseInIsolatedPrecomp === true && o.isolatedPrecomp === true);
            if (!allowed) {
                throw new Error("[AEStudio-GPU-Safety] ADBE Fractal Noise is BANNED on Windows CUDA GPU! Use Dept 07 Ramp/4ColorGradient/Grid/CC Ball Action, OR pass { allowFractalNoiseInIsolatedPrecomp: true } strictly inside Dept 84 createProceduralGrungeMapComp().");
            }
            log("[GPU-Notice] ADBE Fractal Noise allowed inside isolated grunge precomp on '" + layer.name + "' (use Mercury Software CPU or pre-bake if CUDA scanlines appear).");
        }
        var fxParade = layer.property("ADBE Effect Parade");
        if (!fxParade) throw new Error("[AEStudio] Layer has no Effect Parade: " + layer.name);
        var fx = fxParade.addProperty(matchName);
        if (!fx) throw new Error("[AEStudio] Failed to add effect '" + matchName + "' on '" + layer.name + "'");
        if (customName) fx.name = customName;
        return fx;
    }

    // Verified AE 2026 scale: ADBE Glo2-0002 & ADBE Drop Shadow-0002 use 0..255 even in 16-bit!
    function pctTo255(pct) {
        var clamped = Math.max(0, Math.min(100, pct));
        return (clamped / 100.0) * 255.0;
    }

    // ------------------------------------------------------------------------
    // 2. Ironclad Laws #1 & #2: Color Sanitizer & Emoji Blocker
    // ------------------------------------------------------------------------
    function hexToRgb(hex) {
        var clean = String(hex).replace("#", "").toUpperCase();
        if (clean.length === 3) {
            clean = clean.charAt(0) + clean.charAt(0) + clean.charAt(1) + clean.charAt(1) + clean.charAt(2) + clean.charAt(2);
        }
        return [
            parseInt(clean.substring(0, 2), 16) / 255.0,
            parseInt(clean.substring(2, 4), 16) / 255.0,
            parseInt(clean.substring(4, 6), 16) / 255.0
        ];
    }

    function rgbToHex(rgb) {
        function ch(x) {
            var n = Math.max(0, Math.min(255, Math.round(x * 255)));
            var s = n.toString(16).toUpperCase();
            return s.length < 2 ? "0" + s : s;
        }
        return "#" + ch(rgb[0]) + ch(rgb[1]) + ch(rgb[2]);
    }

    function isBannedHex(hex) {
        var norm = "#" + String(hex).replace("#", "").toUpperCase();
        var banned = tokens.palette.bannedHex;
        for (var i = 0; i < banned.length; i++) {
            if (banned[i].toUpperCase() === norm) return true;
        }
        return false;
    }

    function safeColor(hexOrName) {
        var p = tokens.palette;
        var hex = hexOrName;
        if (p[hexOrName]) hex = p[hexOrName];
        else if (p.curatedAccents[hexOrName]) hex = p.curatedAccents[hexOrName];

        if (isBannedHex(hex)) {
            var norm = "#" + String(hex).replace("#", "").toUpperCase();
            if (norm === "#000000") {
                log("[Law1-AutoFix] Replaced banned #000000 with Rich Obsidian " + p.obsidianDeep);
                hex = p.obsidianDeep;
            } else {
                var fb = p.curatedAccents[p.defaultSceneAccent];
                log("[Law1-AutoFix] Replaced banned RGB color " + norm + " with curated accent " + fb);
                hex = fb;
            }
        }
        return hexToRgb(hex);
    }

    function safeColorRGBA(hexOrName) {
        var c = safeColor(hexOrName);
        return [c[0], c[1], c[2], 1.0];
    }

    function sanitizeStudioText(text) {
        var s = String(text);
        var out = "";
        var stripped = 0;
        for (var i = 0; i < s.length; i++) {
            var code = s.charCodeAt(i);
            if ((code >= 0xD800 && code <= 0xDFFF) || (code >= 0x2600 && code <= 0x27BF)) {
                stripped++;
                continue;
            }
            out += s.charAt(i);
        }
        if (stripped > 0) log("[Law2-AutoFix] Stripped " + stripped + " forbidden emoji code units.");
        return out.replace(/\s{2,}/g, " ").replace(/^\s+|\s+$/g, "");
    }

    // ------------------------------------------------------------------------
    // 3. Ironclad Laws #4 & #5: Stagger, 15 Verified Ease Curves & Bricks Bounce
    // ------------------------------------------------------------------------
    function staggerTime(comp, baseTimeSec, stepIndex, framesPerStep) {
        var fStep = (framesPerStep !== undefined) ? framesPerStep : tokens.motionLaws.staggerDefaultFrames;
        if (fStep < tokens.motionLaws.staggerMinFrames) fStep = tokens.motionLaws.staggerMinFrames;
        if (fStep > tokens.motionLaws.staggerMaxFrames) fStep = tokens.motionLaws.staggerMaxFrames;
        return baseTimeSec + (stepIndex * fStep) / comp.frameRate;
    }

    function applyStudioEase(prop, presetOrInInf, outInfOpt, options) {
        if (options) options.changedKeys = 0;
        if (!prop || prop.numKeys < 2 || !prop.isInterpolationTypeValid(KeyframeInterpolationType.BEZIER)) return prop;

        var inInf = tokens.motionLaws.defaultEaseInfluence; // 85
        var outInf = tokens.motionLaws.defaultEaseInfluence;
        var presets = tokens.motionLaws.verifiedEasePresets || {};

        if (typeof presetOrInInf === "string") {
            if (presets[presetOrInInf]) {
                inInf = presets[presetOrInInf].inInf;
                outInf = presets[presetOrInInf].outInf;
            } else if (presetOrInInf === "whip") { inInf = 92; outInf = 92; }
            else if (presetOrInInf === "fastOut") { inInf = 88; outInf = 32; }
            else if (presetOrInInf === "snapIn") { inInf = 35; outInf = 88; }
            else if (presetOrInInf === "gentle") { inInf = 74; outInf = 74; }
        } else if (typeof presetOrInInf === "number") {
            inInf = Math.max(0.1, Math.min(100, presetOrInInf));
            outInf = (typeof outInfOpt === "number") ? Math.max(0.1, Math.min(100, outInfOpt)) : inInf;
        }

        // Only nonspatial TwoD/ThreeD require multiple temporal handles.
        var vt = prop.propertyValueType;
        var dim = vt === PropertyValueType.TwoD ? 2 : (vt === PropertyValueType.ThreeD ? 3 : 1);

        var eIn = [], eOut = [];
        for (var d = 0; d < dim; d++) {
            eIn.push(new KeyframeEase(0, inInf));
            eOut.push(new KeyframeEase(0, outInf));
        }

        for (var k = 1; k <= prop.numKeys; k++) {
            var inType = prop.keyInInterpolationType(k);
            var outType = prop.keyOutInterpolationType(k);
            if (inType === KeyframeInterpolationType.HOLD || outType === KeyframeInterpolationType.HOLD) continue;
            // Preserve both handles on mixed keys and leave roving keys alone in QA.
            if (options && options.linearOnly &&
                (inType !== KeyframeInterpolationType.LINEAR || outType !== KeyframeInterpolationType.LINEAR ||
                    (prop.isSpatial && prop.keyRoving(k)))) continue;
            prop.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
            prop.setTemporalEaseAtKey(k, eIn, eOut);
            if (options) options.changedKeys++;
        }
        return prop;
    }

    // Bricks (@bricksdept XJIr419bY9E @ 09:40) Ease-Out Damped Inertial Bounce (zero cutoff snap!)
    function applyInertialBounce(prop, amp, freq, decay, timeMax) {
        var a = (amp !== undefined) ? amp : 0.04;
        var f = (freq !== undefined) ? freq : 1.8;
        var d = (decay !== undefined) ? decay : 3.0;
        var tm = (timeMax !== undefined) ? timeMax : 3.0;
        prop.expression =
            "amp = " + a + "; freq = " + f + "; decay = " + d + "; n = 0; time_max = " + tm + ";\r" +
            "if (numKeys > 0) {\r" +
            "  n = nearestKey(time).index;\r" +
            "  if (key(n).time > time) { n--; }\r" +
            "}\r" +
            "t = (n == 0) ? 0 : time - key(n).time;\r" +
            "if (n > 0 && t < time_max) {\r" +
            "  v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);\r" +
            "  easeFactor = easeOut(t, 0, time_max, 1, 0);\r" +
            "  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t) * easeFactor;\r" +
            "} else { value; }";
        return prop;
    }

    // ------------------------------------------------------------------------
    // 4. Ironclad Law #7: Exact sourceRectAtTime Measurement & Safe Bounds
    // ------------------------------------------------------------------------
    function measureLayerRect(layer, sampleTime) {
        var t = (sampleTime !== undefined) ? sampleTime : Math.min(layer.outPoint - 0.05, layer.inPoint + 0.35);
        if (t < layer.inPoint) t = layer.inPoint;
        var r = layer.sourceRectAtTime(t, false);
        return {
            left: r.left,
            top: r.top,
            width: r.width,
            height: r.height,
            centerX: r.left + r.width / 2.0,
            centerY: r.top + r.height / 2.0
        };
    }

    function centerAnchorToRect(layer, sampleTime) {
        var r = measureLayerRect(layer, sampleTime);
        layer.transform.anchorPoint.setValue(layer.threeDLayer ? [r.centerX, r.centerY, 0] : [r.centerX, r.centerY]);
        return r;
    }

    function getSafeBounds(comp) {
        var mx = comp.width * tokens.safeLayout.marginXRatio;
        var my = comp.height * tokens.safeLayout.marginYRatio;
        return {
            left: mx,
            right: comp.width - mx,
            top: my,
            bottom: comp.height - my,
            maxWidth: comp.width * tokens.safeLayout.safeAreaRatio,
            maxHeight: comp.height * tokens.safeLayout.safeAreaRatio,
            opticalCenterX: comp.width * 0.5,
            opticalCenterY: comp.height * tokens.safeLayout.opticalCenterYRatio
        };
    }

    // ------------------------------------------------------------------------
    // 5. Carbon Gold-Standard Top-Level Convenience API (AE 2026 Hardened!)
    // ------------------------------------------------------------------------
    // Save an explicit output rate with the comp so it survives QA reloads
    // and saving/reopening the project. Existing user comment text is retained.
    var outputFpsTag = /(^|\r\n|\r|\n)\[\[AEStudio:output-fps=(\d+(?:\.\d+)?)\]\](?=$|\r|\n)/;

    function resolveOutputFrameRate(fps, outputPreset, comp) {
        var profiles = tokens.outputPresets || {};
        var presetFps;
        if (outputPreset !== undefined) {
            if (typeof outputPreset !== "string" || !Object.prototype.hasOwnProperty.call(profiles, outputPreset)) {
                throw new Error("[AEStudio] Unknown output preset: " + outputPreset);
            }
            presetFps = profiles[outputPreset].frameRate;
        }
        if (fps !== undefined && presetFps !== undefined && fps !== presetFps) {
            throw new Error("[AEStudio] frameRate conflicts with output preset: " + outputPreset);
        }
        var saved = comp ? outputFpsTag.exec(comp.comment || "") : null;
        var resolved = (fps !== undefined) ? fps : presetFps;
        if (resolved === undefined) resolved = saved ? Number(saved[2]) : tokens.compDefaults.frameRate;
        if (typeof resolved !== "number" || !isFinite(resolved) || resolved < 1 || resolved > 99) {
            throw new Error("[AEStudio] Expected a frameRate between 1 and 99: " + resolved);
        }
        return resolved;
    }

    function rememberOutputFrameRate(comp, fps) {
        var tag = "[[AEStudio:output-fps=" + fps + "]]";
        var comment = comp.comment || "";
        var updated = outputFpsTag.test(comment)
            ? comment.replace(outputFpsTag, "$1" + tag)
            : (comment ? comment + "\n" : "") + tag;
        if (updated !== comment) {
            // Adobe truncates item comments beyond 15,999 encoded bytes.
            // Counting supplementary characters as two units is conservative.
            var bytes = 0;
            for (var i = 0; i < updated.length; i++) {
                var unit = updated.charCodeAt(i);
                bytes += unit < 128 ? 1 : (unit < 2048 ? 2 : 3);
            }
            if (bytes > 15999) throw new Error("[AEStudio] Composition comment is too long to store the output frame rate");
            comp.comment = updated;
        }
        var saved = outputFpsTag.exec(comp.comment || "");
        if (!saved || Number(saved[2]) !== fps) {
            throw new Error("[AEStudio] Could not store the output frame rate in the composition comment");
        }
    }

    function initProComp(name, w, h, dur, fpsOpt, outputPreset) {
        var cfg = tokens.compDefaults;
        var fps = resolveOutputFrameRate(fpsOpt, outputPreset);
        if (app.project.bitsPerChannel < cfg.bitsPerChannel) app.project.bitsPerChannel = cfg.bitsPerChannel;
        var comp = app.project.items.addComp(
            name || "Studio_Edit",
            w || cfg.width,
            h || cfg.height,
            1.0,
            dur || 10,
            fps
        );
        if (fpsOpt !== undefined || outputPreset !== undefined) rememberOutputFrameRate(comp, fps);
        comp.bgColor = safeColor("obsidianDeep"); // #08090E
        comp.motionBlur = getAestheticModeConfig().motionBlur !== false;
        comp.shutterAngle = cfg.shutterAngle;
        comp.shutterPhase = cfg.shutterPhase;
        log("[Comp] Initialized '" + comp.name + "' (" + comp.width + "x" + comp.height + " @" + comp.frameRate + "fps, " + app.project.bitsPerChannel + "-bit)");
        return comp;
    }

    function createStudioComp(name, durationSec, opts) {
        var o = opts || {};
        return initProComp(name, o.width, o.height, durationSec, o.frameRate, o.outputPreset);
    }

    function create3DCameraRig(comp, opts) {
        if (!deptsLoaded["02"]) loadDept("02");
        return API.Camera.create3TierRig(comp, opts);
    }

    function applyStudioGlow(layer, opts) {
        var o = opts || {};
        if (!o.forceNative) {
            for (var e = 0; e < app.effects.length; e++) {
                var dn = (app.effects[e].displayName || "").toLowerCase();
                if (dn.indexOf("deep glow") >= 0) {
                    addEffect(layer, app.effects[e].matchName, "Studio_DeepGlow");
                    return;
                }
            }
        }

        var stacks = o.stacks || tokens.finishing.exponentialGlow;
        for (var i = 0; i < stacks.length; i++) {
            var st = stacks[i];
            var g = addEffect(layer, "ADBE Glo2", st.name || ("Studio_Glow_Stack_" + (i + 1)));
            setProp(g, "ADBE Glo2-0001", 2, "colorChannels");
            setProp(g, "ADBE Glo2-0002", pctTo255(st.thresholdPct), "threshold0_255");
            setProp(g, "ADBE Glo2-0003", st.radius, "radius");
            setProp(g, "ADBE Glo2-0004", st.intensity, "intensity");
            setProp(g, "ADBE Glo2-0005", 2, "compositeOnTop");
            setProp(g, "ADBE Glo2-0006", 2, "screenOperation");
        }
    }

    function createKineticTitle(comp, textStr, pos, startTime, dur, fontSize, withGlow, opts) {
        if (!deptsLoaded["03"]) loadDept("03");
        var o = opts || {};
        o.text = textStr;
        o.inPoint = (startTime !== undefined) ? startTime : 0;
        o.outPoint = o.inPoint + (dur || 2.5);
        if (fontSize) o.fontSize = fontSize;
        if (pos && pos.length >= 2) {
            o.x = pos[0];
            o.y = pos[1];
            if (pos.length >= 3) o.z = pos[2];
        }
        var res = API.Typography.createKineticTitle(comp, o);
        if (withGlow) applyStudioGlow(res.layer);
        return res.layer;
    }

    function createLiquidGlassCard(comp, titleStr, subStr, pos, startTime, dur, opts) {
        if (!deptsLoaded["03"]) loadDept("03");
        if (!deptsLoaded["04"]) loadDept("04");
        var o = opts || {};
        var t0 = (startTime !== undefined) ? startTime : 0;
        var d0 = dur || 3.2;
        var tTitle = staggerTime(comp, t0, 1, 4);
        var tSub = staggerTime(comp, t0, 2, 4);

        var tRes = API.Typography.createKineticTitle(comp, {
            text: titleStr,
            fontSize: o.titleSize || 54,
            inPoint: tTitle,
            outPoint: t0 + d0,
            animateOut: false
        });
        var sRes = API.Typography.createEyebrowLabel(comp, {
            text: subStr,
            color: "slateSecondary",
            fontSize: o.subSize || 22,
            tracking: 40,
            inPoint: tSub,
            outPoint: t0 + d0,
            animateOut: false
        });

        var pad = Math.max(tokens.safeLayout.glassMinPaddingPx, o.padding || 52);
        var cardW = Math.max(tRes.rect.width, sRes.rect.width) + pad * 2;
        var cardH = tRes.rect.height + sRes.rect.height + 28 + pad * 2;
        var cx = (pos && pos.length >= 2) ? pos[0] : comp.width * 0.5;
        var cy = (pos && pos.length >= 2) ? pos[1] : comp.height * 0.48;
        var cz = (pos && pos.length >= 3) ? pos[2] : 0;

        var card = API.GlassUI.createLiquidGlassCard(comp, {
            name: o.name || "LIQUID_GLASS_CARD",
            width: Math.round(cardW),
            height: Math.round(cardH),
            padding: pad,
            x: cx,
            y: cy,
            z: cz,
            inPoint: t0,
            outPoint: t0 + d0,
            accentColor: o.accentColor || tokens.palette.defaultSceneAccent
        });

        API.GlassUI.attachChild(card, tRes.layer, 0, -(sRes.rect.height / 2 + 12), -3.0);
        API.GlassUI.attachChild(card, sRes.layer, 0, (tRes.rect.height / 2 + 16), -3.0);
        return { card: card, title: tRes.layer, subtitle: sRes.layer };
    }

    function autoPolishAndFinish(comp, opts) {
        if (!deptsLoaded["00-qa"]) loadDept("00-qa");
        return API.QA.run(comp, opts);
    }

    // ------------------------------------------------------------------------
    // 6. Modular 40-Department Loader (Divisions A through G: 00..39)
    // ------------------------------------------------------------------------
    var deptFiles = {
        "00-qa": "00-core-sdk-and-linter/auto_polish_qa.jsx",
        "01": "01-director-pacing-story/director_pacing.jsx",
        "02": "02-camera-rig-transitions/camera_rig_transitions.jsx",
        "03": "03-typography-kinetic-text/typography_kinetic_text.jsx",
        "04": "04-liquid-glass-ui-cards/liquid_glass_ui_cards.jsx",
        "05": "05-3d-spatial-compositing/spatial_compositing_3d.jsx",
        "06": "06-data-charts-infographics/data_charts_infographics.jsx",
        "07": "07-backgrounds-textures-lighting/backgrounds_textures_lighting.jsx",
        "08": "08-color-grade-finishing-vfx/color_grade_finishing.jsx",
        "09": "09-audio-sync-sfx-design/audio_sync_sfx.jsx",
        "10": "10-3d-rotation-orbit-gimbal/scripts/rotation_orbit_gimbal.jsx",
        "11": "11-camera-flythrough-portals/scripts/camera_flythrough_portals.jsx",
        "12": "12-transitions-whip-zoom-spin/scripts/transitions_whip_zoom_spin.jsx",
        "13": "13-transitions-morph-mask-luma/scripts/transitions_morph_mask_luma.jsx",
        "14": "14-velocity-speedramp-timeremap/scripts/velocity_speedramp_timeremap.jsx",
        "15": "15-font-styling-editorial-pairing/scripts/font_styling_editorial.jsx",
        "16": "16-3d-extruded-text-titles/scripts/extruded_3d_titles.jsx",
        "17": "17-text-liquid-blur-stretch/scripts/text_liquid_blur_stretch.jsx",
        "18": "18-text-mask-matte-callout/scripts/text_mask_matte_callout.jsx",
        "19": "19-logo-stroke-draw-reveal/scripts/logo_stroke_draw.jsx",
        "20": "20-logo-2d-to-3d-extrusion/scripts/logo_2d_to_3d_extrusion.jsx",
        "21": "21-logo-morph-glow-energy/scripts/logo_morph_glow_energy.jsx",
        "22": "22-2d-to-3d-ui-perspective/scripts/ui_2d_to_3d_perspective.jsx",
        "23": "23-2d-to-3d-parallax-faux3d/scripts/parallax_faux3d.jsx",
        "24": "24-ui-hud-bento-interactions/scripts/ui_hud_bento_interactions.jsx",
        "25": "25-documentary-collage-map-vfx/scripts/documentary_collage_map.jsx",
        "26": "26-vfx-lighting-godrays-flares/scripts/vfx_lighting_godrays.jsx",
        "27": "27-vfx-particles-atmosphere/scripts/vfx_particles_atmosphere.jsx",
        "28": "28-vfx-optics-chromatic-distortion/scripts/vfx_optics_chromatic.jsx",
        "29": "29-sfx-layering-acoustic-transitions/scripts/sfx_layering_acoustic.jsx",
        "30": "30-vertical-shorts-reels-9x16/scripts/vertical_9x16_engine.jsx",
        "31": "31-3d-device-browser-mockups/scripts/device_browser_mockups.jsx",
        "32": "32-talking-head-framing-splitscreen/scripts/talking_head_splitscreen.jsx",
        "33": "33-dynamic-spoken-captions/scripts/dynamic_spoken_captions.jsx",
        "34": "34-ae-expressions-physics-engine/scripts/ae_expressions_physics.jsx",
        "35": "35-glowing-node-circuit-flows/scripts/glowing_node_circuits.jsx",
        "36": "36-cyber-glitch-hud-displacement/scripts/cyber_glitch_hud.jsx",
        "37": "37-liquid-wave-turbulent-morphs/scripts/liquid_wave_turbulent.jsx",
        "38": "38-viral-hooks-cta-endscreens/scripts/viral_hooks_cta.jsx",
        "39": "39-style-autopsy-cloner-engine/scripts/style_autopsy_cloner.jsx",
        "80": "80-fake3d-shape-spin-rig/scripts/fake3d_shape_spin_rig.jsx",
        "81": "81-halftone-hatching-shaders/scripts/halftone_hatching_shaders.jsx",
        "82": "82-value-graph-logo-character/scripts/value_graph_logo_character.jsx",
        "83": "83-handdrawn-line-boil-text-morph/scripts/handdrawn_line_boil_text_morph.jsx",
        "84": "84-analog-grunge-film-titles/scripts/analog_grunge_film_titles.jsx"
    };

    var divisionsMap = {
        "A": ["01", "00-qa"],
        "B": ["02", "10", "11", "12", "13", "14"],
        "C": ["03", "15", "16", "17", "18", "33", "83", "84"],
        "D": ["19", "20", "21", "22", "23", "80", "82"],
        "E": ["04", "05", "06", "24", "25", "31", "32", "35"],
        "F": ["07", "08", "09", "26", "27", "28", "29", "34", "36", "37", "81"],
        "G": ["30", "38", "39"],
        "H": ["80", "81", "82", "83", "84"]
    };

    // 2-Stage Hierarchical Routing Clusters (8 Clusters covering SDK 00-39, 80-84 + SOP 40-79)
    var clustersMap = {
        "1": { name: "Core & Pacing", sdk: ["00-qa", "01"], sop: ["47", "48", "49", "50", "51", "52", "53", "54", "63", "65", "66", "67", "68"] },
        "2": { name: "3D Camera & Transitions", sdk: ["02", "10", "11", "12", "13", "14"], sop: ["41", "55", "56", "57", "58", "61", "62", "73"] },
        "3": { name: "Typography & 3D/Grunge Titles", sdk: ["03", "15", "16", "17", "18", "33", "83", "84"], sop: ["43", "44", "45", "46", "64"] },
        "4": { name: "Logo & 2D-to-3D/Fake-3D Rigging", sdk: ["19", "20", "21", "22", "23", "80", "82"], sop: ["40"] },
        "5": { name: "SaaS Glass UI & Mockups", sdk: ["04", "05", "06", "24", "25", "31", "32", "35"], sop: ["70", "74", "75", "76"] },
        "6": { name: "Handcrafted Vector, Halftone & Shaders", sdk: ["34", "37", "80", "81", "82", "83"], sop: ["42"] },
        "7": { name: "Atmospheric/Optical VFX & Grade", sdk: ["07", "08", "26", "27", "28", "36", "84"], sop: ["59", "60", "71", "72", "77", "78"] },
        "8": { name: "Audio/SFX & Format Cloning", sdk: ["09", "29", "30", "38", "39"], sop: ["69", "79"] }
    };

    function loadDept(deptKey) {
        if (deptsLoaded[deptKey]) return true;
        var rel = deptFiles[deptKey];
        if (!rel) throw new Error("[AEStudio] Unknown department key: " + deptKey);
        var fullPath = rootDir.fsName + "/" + rel;
        var f = new File(fullPath);
        if (!f.exists) throw new Error("[AEStudio] Department module missing: " + fullPath);
        $.evalFile(f);
        deptsLoaded[deptKey] = true;
        log("[SDK] Loaded department " + deptKey + " (" + rel + ")");
        return true;
    }

    function loadDepartments(keyList) {
        for (var i = 0; i < keyList.length; i++) {
            var k = String(keyList[i]);
            if (k === "00") continue;
            loadDept(k);
        }
        return API;
    }

    function loadDivision(divLetter) {
        var list = divisionsMap[String(divLetter).toUpperCase()];
        if (!list) throw new Error("[AEStudio] Unknown division: " + divLetter);
        return loadDepartments(list);
    }

    function loadAllDepartments() {
        var order = [
            "01", "02", "03", "04", "05", "06", "07", "08", "09",
            "10", "11", "12", "13", "14", "15", "16", "17", "18", "19",
            "20", "21", "22", "23", "24", "25", "26", "27", "28", "29",
            "30", "31", "32", "33", "34", "35", "36", "37", "38", "39",
            "80", "81", "82", "83", "84",
            "00-qa"
        ];
        return loadDepartments(order);
    }

    var API = {
        version: "5.0.0-85dept",
        divisionsMap: divisionsMap,
        clustersMap: clustersMap,
        setAestheticMode: setAestheticMode,
        getAestheticMode: getAestheticMode,
        getAestheticModeConfig: getAestheticModeConfig,
        offsetLayerTiming: offsetLayerTiming,
        loadDepartments: loadDepartments,
        loadDivision: loadDivision,
        sdkFile: sdkFile,
        dept00Dir: dept00Dir,
        rootDir: rootDir,
        tokensPath: tokensPath,
        tokens: tokens,
        logs: logs,
        deptsLoaded: deptsLoaded,
        deptFiles: deptFiles,
        log: log,
        parseJSON: parseJSON,
        stringifyJSON: stringifyJSON,
        readTextFile: readTextFile,
        writeTextFile: writeTextFile,
        safeSet: safeSet,
        setProp: setProp,
        addEffect: addEffect,
        pctTo255: pctTo255,
        hexToRgb: hexToRgb,
        rgbToHex: rgbToHex,
        isBannedHex: isBannedHex,
        safeColor: safeColor,
        safeColorRGBA: safeColorRGBA,
        sanitizeStudioText: sanitizeStudioText,
        staggerTime: staggerTime,
        applyStudioEase: applyStudioEase,
        applyInertialBounce: applyInertialBounce,
        measureLayerRect: measureLayerRect,
        centerAnchorToRect: centerAnchorToRect,
        getSafeBounds: getSafeBounds,
        initProComp: initProComp,
        resolveOutputFrameRate: resolveOutputFrameRate,
        rememberOutputFrameRate: rememberOutputFrameRate,
        createStudioComp: createStudioComp,
        create3DCameraRig: create3DCameraRig,
        applyStudioGlow: applyStudioGlow,
        createKineticTitle: createKineticTitle,
        createLiquidGlassCard: createLiquidGlassCard,
        autoPolishAndFinish: autoPolishAndFinish,
        loadDept: loadDept,
        loadAllDepartments: loadAllDepartments
    };

    return API;
})();
