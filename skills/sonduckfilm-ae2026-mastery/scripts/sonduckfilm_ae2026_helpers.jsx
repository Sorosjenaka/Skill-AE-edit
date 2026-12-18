// SonduckFilm AE 2026 Mastery - Reusable GPU-CUDA-Safe ExtendScript Helpers
// Zero ADBE Fractal Noise | Compatible with Adobe After Effects 2026

function sfEase(prop, infIn, infOut) {
    var n = prop.numKeys;
    if (n < 2) return;
    var eIn = new KeyframeEase(0, infIn || 80);
    var eOut = new KeyframeEase(0, infOut || 80);
    var v = prop.keyValue(1);
    var dim = (v instanceof Array) ? v.length : 1;
    var aIn = [], aOut = [];
    for (var d = 0; d < dim; d++) { aIn.push(eIn); aOut.push(eOut); }
    for (var k = 1; k <= n; k++) prop.setTemporalEaseAtKey(k, aIn, aOut);
}

// 1. SonduckFilm Repeated Staggered Graphic Cascade (2 chromatic echo silhouettes behind hero)
function addSonduckCascadeEchoes(comp, heroLayer, rgb1, rgb2, frameLag, dx, dy) {
    var fps = comp.frameRate;
    var lag = (frameLag || 2.5) / fps;
    var cols = [rgb1, rgb2];
    var echoes = [];
    for (var i = 0; i < 2; i++) {
        var dup = heroLayer.duplicate();
        dup.name = heroLayer.name + "_ECHO_" + (i + 1);
        dup.moveAfter(heroLayer);
        dup.startTime = heroLayer.startTime + lag * (i + 1);
        dup.inPoint = heroLayer.inPoint + lag * (i + 1);
        dup.outPoint = heroLayer.outPoint;
        var fill = dup.property("Effects").addProperty("ADBE Fill");
        if (fill) fill.property("Color").setValue(cols[i]);
        dup.transform.opacity.setValue(i === 0 ? 78 : 48);
        // Nudge position slightly via expression so it follows all keyframes with offset!
        var ox = (dx || -26) * (i + 1);
        var oy = (dy || 14) * (i + 1);
        var oz = 24 * (i + 1);
        dup.transform.position.expression = "value + [" + ox + ", " + oy + ", " + oz + "];";
        echoes.push(dup);
    }
    return echoes;
}

// 2. SonduckFilm Cinematic Long Drop Shadow (Grow Bounds + CC Radial Fast Blur 92 + Gaussian Blur)
function addSonduckLongShadow(comp, heroLayer, shadowRgb, centerXY, opacityVal) {
    var sh = heroLayer.duplicate();
    sh.name = heroLayer.name + "_LONGSHADOW";
    sh.moveAfter(heroLayer);
    var fill = sh.property("Effects").addProperty("ADBE Fill");
    if (fill) fill.property("Color").setValue(shadowRgb || [0, 0, 0]);
    var gb = sh.property("Effects").addProperty("ADBE Grow Bounds");
    if (gb) gb.property(1).setValue(320);
    var rfb = sh.property("Effects").addProperty("CC Radial Fast Blur");
    if (rfb) {
        try { rfb.property("Center").setValue(centerXY || [480, 260]); } catch (e) {}
        try { rfb.property("Amount").setValue(90); } catch (e) {}
    }
    var gbl = sh.property("Effects").addProperty("ADBE Gaussian Blur 2");
    if (gbl) gbl.property(1).setValue(22);
    sh.transform.opacity.setValue(opacityVal || 52);
    return sh;
}

// 3. SonduckFilm Volumetric Anime God Rays (Bright shape + Grow Bounds + CC Radial Fast Blur 95 + Screen/Soft Light)
function addSonduckGodRays(comp, name, tIn, tOut, rgb, centerXY, opacityVal, blendMode) {
    var W = comp.width, H = comp.height;
    var L = comp.layers.addSolid(rgb || [1, 1, 1], name, W, H, 1.0, comp.duration);
    L.inPoint = tIn;
    L.outPoint = tOut;
    // Small core sun ellipse mask so Radial Fast Blur shoots dramatic crisp light shafts!
    var m = L.Masks.addProperty("ADBE Mask Atom");
    var shp = new Shape();
    var cx = centerXY ? centerXY[0] : W * 0.5;
    var cy = centerXY ? centerXY[1] : H * 0.25;
    var r = 170;
    shp.vertices = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]];
    shp.inTangents = [[-r * 0.55, 0], [0, -r * 0.55], [r * 0.55, 0], [0, r * 0.55]];
    shp.outTangents = [[r * 0.55, 0], [0, r * 0.55], [-r * 0.55, 0], [0, -r * 0.55]];
    shp.closed = true;
    m.property("ADBE Mask Shape").setValue(shp);
    m.property("ADBE Mask Feather").setValue([65, 65]);

    var rfb = L.property("Effects").addProperty("CC Radial Fast Blur");
    if (rfb) {
        try { rfb.property("Center").setValue([cx, cy]); } catch (e) {}
        try { rfb.property("Amount").setValue(95); } catch (e) {}
        try { rfb.property("Zoom").setValue(2); } catch (e) {} // Brightest
    }
    L.blendingMode = blendMode || BlendingMode.SCREEN;
    L.transform.opacity.setValue(opacityVal || 45);
    return L;
}

// 4. SonduckFilm 3D Particle Star/Spark Field (CC Ball Action - 100% GPU safe & 3D Camera aware)
function addSonduckParticleField(comp, name, tIn, tOut, rgb, scatterVal, ballSizeVal, opacityVal) {
    var L = comp.layers.addSolid(rgb || [1, 1, 1], name, comp.width, comp.height, 1.0, comp.duration);
    L.inPoint = tIn;
    L.outPoint = tOut;
    var ba = L.property("Effects").addProperty("CC Ball Action");
    if (ba) {
        try { ba.property("Scatter").setValue(scatterVal || 380); } catch (e) {}
        try { ba.property("Ball Size").setValue(ballSizeVal || 18); } catch (e) {}
        try { ba.property("Grid Spacing").setValue(18); } catch (e) {}
        try { ba.property("Rotation Axis").setValue(2); } catch (e) {}
        try { ba.property("Rotation").expression = "time * 28;"; } catch (e) {}
    }
    L.blendingMode = BlendingMode.ADD;
    L.transform.opacity.setValue(opacityVal || 55);
    return L;
}

// 5. SonduckFilm Multi-Adjustment-Layer Breathing Halation + Grit + Vignette Finishing Stack (ZERO Fractal Noise!)
function addSonduckCinematicFinishing(comp, noiseAmt, glowRad1, glowInt1, glowRad2, glowInt2, vignetteAmt) {
    var W = comp.width, H = comp.height, DUR = comp.duration;
    var adj = comp.layers.addSolid([1, 1, 1], "SONDUCK_CINEMATIC_FINISH_2D", W, H, 1.0, DUR);
    adj.adjustmentLayer = true;

    // Subtle film grit
    var ns = adj.property("Effects").addProperty("ADBE Noise");
    if (ns) {
        try { ns.property("Amount of Noise").setValue(noiseAmt || 6); } catch (e) {}
        try { ns.property("Use Color Noise").setValue(false); } catch (e) {}
    }
    // Dual cinematic Glow (core + wide lens halation)
    var g1 = adj.property("Effects").addProperty("ADBE Glo2");
    if (g1) {
        try { g1.property("Glow Threshold").setValue(86); } catch (e) {}
        try { g1.property("Glow Radius").setValue(glowRad1 || 140); } catch (e) {}
        try { g1.property("Glow Intensity").setValue(glowInt1 || 0.55); } catch (e) {}
        try { g1.property("Glow Radius").expression = "value + wiggle(4, 35) - value;"; } catch (e) {}
    }
    var g2 = adj.property("Effects").addProperty("ADBE Glo2");
    if (g2) {
        try { g2.property("Glow Threshold").setValue(92); } catch (e) {}
        try { g2.property("Glow Radius").setValue(glowRad2 || 420); } catch (e) {}
        try { g2.property("Glow Intensity").setValue(glowInt2 || 0.30); } catch (e) {}
    }
    // Crisp prime-lens sharpening + subtle edge vignette
    var us = adj.property("Effects").addProperty("ADBE Unsharp Mask2");
    if (us) {
        try { us.property(1).setValue(22); } catch (e) {}
        try { us.property(2).setValue(1.1); } catch (e) {}
    }
    var vig = adj.property("Effects").addProperty("CC Vignette");
    if (vig) {
        try { vig.property("Amount").setValue(vignetteAmt || 32); } catch (e) {}
    }
    return adj;
}
