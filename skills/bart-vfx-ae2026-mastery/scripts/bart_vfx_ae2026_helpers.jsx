// ============================================================================
// Bart_VFX Pro AE 2026 Native ExtendScript (ES3) Helper Library
// Distilled from 12+ @Bart_VFX After Effects Masterclasses (100% Native AE)
// Zero third-party plugins required. Strictly ES3-compatible for AE 2026.
// ============================================================================

var BART_BOUNCE_EXPR_DEFAULT =
    'n = 0;\r' +
    'if (numKeys > 0) {\r' +
    '  n = nearestKey(time).index;\r' +
    '  if (key(n).time > time) { n--; }\r' +
    '}\r' +
    't = (n == 0) ? 0 : time - key(n).time;\r' +
    'if (n > 0) {\r' +
    '  v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);\r' +
    '  amp = 0.06; freq = 1.8; decay = 5;\r' +
    '  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);\r' +
    '} else { value; }';

function applyInertialBounce(prop, amp, freq, decay) {
    var a = (amp !== undefined) ? amp : 0.06;
    var f = (freq !== undefined) ? freq : 1.8;
    var d = (decay !== undefined) ? decay : 5.0;
    prop.expression =
        'n = 0;\r' +
        'if (numKeys > 0) {\r' +
        '  n = nearestKey(time).index;\r' +
        '  if (key(n).time > time) { n--; }\r' +
        '}\r' +
        't = (n == 0) ? 0 : time - key(n).time;\r' +
        'if (n > 0) {\r' +
        '  v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);\r' +
        '  amp = ' + a + '; freq = ' + f + '; decay = ' + d + ';\r' +
        '  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);\r' +
        '} else { value; }';
}

// Speed Graph easing helper (asymmetric left-peak / mid-peak / right-peak)
function setSpeedEase(prop, inInf, outInf) {
    var dims = 1;
    var v = prop.value;
    if (v instanceof Array) dims = v.length;
    var eIn = [], eOut = [];
    for (var d = 0; d < dims; d++) {
        eIn.push(new KeyframeEase(0, inInf));
        eOut.push(new KeyframeEase(0, outInf));
    }
    for (var k = 1; k <= prop.numKeys; k++) {
        try { prop.setTemporalEaseAtKey(k, eIn, eOut); } catch (e) {}
    }
}

// Bart_VFX Keyframe-Free Kinetic Text Bounce (Expression Selector > Amount)
// basedOn: 1=Chars, 2=CharsExclSpaces, 3=Words, 4=Lines
function addKineticTextBounce(textLayer, offsetXY, basedOn, delaySec, amp, freq, decay) {
    var dly = (delaySec !== undefined) ? delaySec : 0.04;
    var a = (amp !== undefined) ? amp : 150;
    var f = (freq !== undefined) ? freq : 2.0;
    var dec = (decay !== undefined) ? decay : 7.0;
    var animators = textLayer.property("ADBE Text Properties").property("ADBE Text Animators");
    var anim = animators.addProperty("ADBE Text Animator");
    anim.name = "BartVFX_KineticBounce";
    var props = anim.property("ADBE Text Animator Properties");
    var pPos = props.addProperty("ADBE Text Position 3D");
    pPos.setValue([offsetXY[0], offsetXY[1], 0]);
    var pOp = props.addProperty("ADBE Text Opacity");
    pOp.setValue(0);
    var sels = anim.property("ADBE Text Selectors");
    var exprSel = sels.addProperty("ADBE Text Expressible Selector");
    try { exprSel.property("ADBE Text Expressible Based On").setValue(basedOn || 3); } catch (e) {}
    exprSel.property("ADBE Text Expressible Amount").expression =
        'delay = ' + dly + ';\r' +
        't = time - inPoint - textIndex * delay;\r' +
        'if (t < 0) value;\r' +
        'else {\r' +
        '  a = ' + a + '; f = ' + f + '; d = ' + dec + ';\r' +
        '  s = a * Math.cos(f * t * 2 * Math.PI) / Math.exp(d * t);\r' +
        '  [s, s];\r' +
        '}';
    return anim;
}

// Bart_VFX Horizontal Ramp-Up Text Reveal / Disappear (-vOouetMTno & YXOSnWXWo_I)
function addTextRampReveal(textLayer, offsetX, blurAmt, tStart, tEnd, isDisappear) {
    var animators = textLayer.property("ADBE Text Properties").property("ADBE Text Animators");
    var anim = animators.addProperty("ADBE Text Animator");
    anim.name = isDisappear ? "BartVFX_RampOut" : "BartVFX_RampIn";
    var props = anim.property("ADBE Text Animator Properties");
    props.addProperty("ADBE Text Position 3D").setValue([offsetX || -50, 0, 0]);
    props.addProperty("ADBE Text Opacity").setValue(0);
    if (blurAmt && blurAmt > 0) {
        props.addProperty("ADBE Text Blur").setValue([blurAmt, blurAmt]);
    }
    var sel = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
    var adv = sel.property("ADBE Text Range Advanced");
    adv.property("ADBE Text Range Shape").setValue(3); // 3 = Ramp Up
    adv.property("ADBE Text Levels Min Ease").setValue(100); // Ease Low = 100%
    var off = sel.property("ADBE Text Percent Offset");
    if (isDisappear) {
        off.setValueAtTime(tStart, 100);
        off.setValueAtTime(tEnd, -100);
    } else {
        off.setValueAtTime(tStart, -100);
        off.setValueAtTime(tEnd, 100);
    }
    setSpeedEase(off, 75, 75);
    return anim;
}

// Bart_VFX Apple / SaaS Zero-Distance Ambient Drop Shadow
// Standard cards: opacityPct=20, softness=150; Hero/Glass: opacityPct=35..50, softness=150..250
function addAppleSoftShadow(layer, opacityPct, softness, rgbColor) {
    var ds = layer.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
    if (rgbColor) ds.property("ADBE Drop Shadow-0001").setValue(rgbColor);
    ds.property("ADBE Drop Shadow-0002").setValue(Math.round((opacityPct || 20) * 2.55));
    ds.property("ADBE Drop Shadow-0004").setValue(0); // Distance = 0 ALWAYS
    ds.property("ADBE Drop Shadow-0005").setValue(softness || 150);
    return ds;
}

// Bart_VFX Chained Null Controller Rig (overlapping momentum / 3D camera rig)
// IMPORTANT: Always parent children BEFORE keyframing any parent Null!
function buildChainedNullRig(comp, prefix, count, is3D, duration) {
    var dur = duration || comp.duration;
    var nulls = [];
    for (var i = 1; i <= count; i++) {
        var n = comp.layers.addNull(dur);
        n.name = prefix + "_" + i;
        n.threeDLayer = !!is3D;
        n.transform.anchorPoint.setValue(is3D ? [0, 0, 0] : [50, 50]);
        n.transform.position.setValue(is3D ? [comp.width / 2, comp.height / 2, 0] : [comp.width / 2, comp.height / 2]);
        nulls.push(n);
    }
    for (var j = 0; j < nulls.length - 1; j++) {
        nulls[j].parent = nulls[j + 1];
    }
    return nulls;
}

// Bart_VFX Global Rotation Stitcher ("all one" Null Finisher from cpQzSKuEAkM)
function addGlobalTiltStitcher(comp, beatTimes, tiltDeg, excludeLayerNames) {
    var excl = excludeLayerNames || ["STUDIO_BG", "BG"];
    var masterNull = comp.layers.addNull(comp.duration);
    masterNull.name = "ALL_ONE_TILT_STITCHER";
    masterNull.transform.anchorPoint.setValue([50, 50]);
    masterNull.transform.position.setValue([comp.width / 2, comp.height / 2]);
    for (var i = 1; i <= comp.numLayers; i++) {
        var lyr = comp.layer(i);
        if (lyr === masterNull || lyr.parent !== null || lyr.adjustmentLayer) continue;
        var skip = false;
        for (var e = 0; e < excl.length; e++) {
            if (lyr.name === excl[e]) { skip = true; break; }
        }
        if (!skip) {
            try { lyr.parent = masterNull; } catch (err) {}
        }
    }
    var rot = masterNull.transform.rotation;
    var deg = tiltDeg || 2.2;
    for (var b = 0; b < beatTimes.length; b++) {
        var bt = beatTimes[b];
        var sign = (b % 2 === 0) ? 1 : -1;
        rot.setValueAtTime(Math.max(0, bt - 0.08), 0);
        rot.setValueAtTime(bt, sign * deg);
        rot.setValueAtTime(bt + 0.16, 0);
    }
    applyInertialBounce(rot, 0.05, 1.8, 5.5);
    return masterNull;
}

// Bart_VFX Gradual Slider-Ramped Wiggle (Osdt1U9skW4)
function addSliderWiggleRig(layer, freq, posAmp, rotAmp, tStart, tEnd) {
    var fx = layer.property("ADBE Effect Parade");
    var sPos = fx.addProperty("ADBE Slider Control");
    sPos.name = "slider position";
    sPos.property("ADBE Slider Control-0001").setValueAtTime(tStart, 0);
    sPos.property("ADBE Slider Control-0001").setValueAtTime(tEnd, posAmp || 15);
    setSpeedEase(sPos.property("ADBE Slider Control-0001"), 70, 70);

    var sRot = fx.addProperty("ADBE Slider Control");
    sRot.name = "slider rotation";
    sRot.property("ADBE Slider Control-0001").setValueAtTime(tStart, 0);
    sRot.property("ADBE Slider Control-0001").setValueAtTime(tEnd, rotAmp || 2);
    setSpeedEase(sRot.property("ADBE Slider Control-0001"), 70, 70);

    var f = freq || 1;
    layer.transform.position.expression = 'wiggle(' + f + ', effect("slider position")("Slider"));';
    if (layer.threeDLayer) {
        layer.transform.zRotation.expression = 'wiggle(' + f + ', effect("slider rotation")("Slider"));';
    } else {
        layer.transform.rotation.expression = 'wiggle(' + f + ', effect("slider rotation")("Slider"));';
    }
}

// Bart_VFX Native Glassmorphism Card (-vOouetMTno):
// Bottom shape = Adjustment Layer + Gaussian Blur (clips blur strictly to rounded rect!)
// Top shape = White 40% fill + Zero-Distance Soft Drop Shadow
function addFrostedGlassCard(comp, name, w, h, roundness, blurAmt, fillOpacity) {
    function makeRoundedShape(layerName) {
        var sh = comp.layers.addShape();
        sh.name = layerName;
        var grp = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var rect = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Rect");
        rect.property("ADBE Vector Rect Size").setValue([w, h]);
        rect.property("ADBE Vector Rect Roundness").setValue(roundness || 40);
        var fill = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
        fill.property("ADBE Vector Fill Color").setValue([1, 1, 1]);
        return sh;
    }
    var adj = makeRoundedShape(name + "_GLASS_BLUR");
    adj.adjustmentLayer = true;
    var gb = adj.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
    gb.property("ADBE Gaussian Blur 2-0001").setValue(blurAmt || 18);
    gb.property("ADBE Gaussian Blur 2-0003").setValue(1); // Repeat Edge Pixels

    var top = makeRoundedShape(name + "_GLASS_SURFACE");
    top.transform.opacity.setValue(fillOpacity || 40);
    addAppleSoftShadow(top, 50, 150);
    top.parent = adj;
    return { controller: adj, surface: top };
}

// Bart_VFX Fake Radial Backlight (8w9MPl3e9lE) — zero native Glow!
function addFakeRadialBacklight(comp, name, rgbColor, diameter, posXY) {
    var sh = comp.layers.addShape();
    sh.name = name || "BACKLIGHT_HALO";
    var grp = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
    var ell = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Ellipse");
    ell.property("ADBE Vector Ellipse Size").setValue([diameter || 420, diameter || 420]);
    var fill = grp.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill");
    fill.property("ADBE Vector Fill Color").setValue(rgbColor || [0.18, 0.45, 1.0]);
    sh.transform.position.setValue(posXY || [comp.width / 2, comp.height / 2]);
    var rfb = sh.property("ADBE Effect Parade").addProperty("CC Radial Fast Blur");
    rfb.property("CC Radial Fast Blur-0002").setValue(99); // Amount = 99
    rfb.property("CC Radial Fast Blur-0003").setValue(2);  // Zoom = Brightest
    return sh;
}

// Bart_VFX Subject Halation Bloom Duplicate (8w9MPl3e9lE)
function addSubjectBloomDuplicate(srcLayer, blurAmt, opacityPct) {
    var dup = srcLayer.duplicate();
    dup.name = srcLayer.name + "_BLOOM";
    dup.moveBefore(srcLayer);
    var gb = dup.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
    gb.property("ADBE Gaussian Blur 2-0001").setValue(blurAmt || 42);
    gb.property("ADBE Gaussian Blur 2-0003").setValue(1); // Repeat Edge Pixels ON
    dup.blendingMode = BlendingMode.ADD;
    dup.transform.opacity.setValue(opacityPct || 23);
    return dup;
}

// Bart_VFX 2D Retro CRT Micro-Grid Overlay (8w9MPl3e9lE)
function addCRTMicroGrid(comp, widthPx, borderPx, opacityPct) {
    var s = comp.layers.addSolid([0, 0, 0], "CRT_MICRO_GRID", comp.width, comp.height, 1.0, comp.duration);
    var g = s.property("ADBE Effect Parade").addProperty("ADBE Grid");
    g.property("ADBE Grid-0003").setValue(2); // Size From: Width Slider
    g.property("ADBE Grid-0004").setValue(widthPx || 6);
    g.property("ADBE Grid-0006").setValue(borderPx || 1);
    g.property("ADBE Grid-0008").setValue([0, 0, 0]);
    s.blendingMode = BlendingMode.SOFT_LIGHT;
    if (opacityPct !== undefined) s.transform.opacity.setValue(opacityPct);
    return s;
}

// Bart_VFX Inverted-Ellipse Prime-Lens Edge Radial Blur (5BUKcZuUNP4 & 8w9MPl3e9lE)
function addPrimeLensEdgeBlur(comp, blurAmt, featherPx, inPt, outPt) {
    var adj = comp.layers.addSolid([1, 1, 1], "PRIME_LENS_EDGE_BLUR", comp.width, comp.height, 1.0, comp.duration);
    adj.adjustmentLayer = true;
    if (inPt !== undefined) adj.inPoint = inPt;
    if (outPt !== undefined) adj.outPoint = outPt;
    var rb = adj.property("ADBE Effect Parade").addProperty("ADBE Radial Blur");
    rb.property("ADBE Radial Blur-0001").setValue(blurAmt || 3.0);
    rb.property("ADBE Radial Blur-0003").setValue(2); // Zoom
    var mEll = adj.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
    mEll.inverted = true;
    var ell = new Shape();
    var rx = comp.width * 0.41, ry = comp.height * 0.41, cx = comp.width / 2, cy = comp.height / 2, k = 0.5522847;
    ell.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
    ell.inTangents = [[-rx * k, 0], [0, -ry * k], [rx * k, 0], [0, ry * k]];
    ell.outTangents = [[rx * k, 0], [0, ry * k], [-rx * k, 0], [0, -ry * k]];
    ell.closed = true;
    mEll.property("ADBE Mask Shape").setValue(ell);
    var f = featherPx || 165;
    mEll.property("ADBE Mask Feather").setValue([f, f]);
    return adj;
}
