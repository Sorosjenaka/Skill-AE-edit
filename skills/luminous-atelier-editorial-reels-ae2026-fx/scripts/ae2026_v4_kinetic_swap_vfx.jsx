// ============================================================================
// WAKAF PRODUKTIF V4 9:16 — AFTER EFFECTS 2026 16-BIT MASTER VFX PASS
// - 16-bit Color Depth | 30 fps | 1080x1920 | ZERO ADBE Fractal Noise!
// - Center-Locked 3-Tier 3D Camera Rig + VoidSafe Motion Tile (110% Mirror)
// - Direction-Matched Whip-Pan Blur + Kinetic Myth->Fact Swap Exposure/Zoom Micro-Hits!
// ============================================================================

$.evalFile("C:/Users/Refalia/.gemini/config/skills/00-core-sdk-and-linter/ae_studio_sdk.jsx");

(function () {
    var ROOT = "C:/Users/Refalia/Downloads/Video Motion/wakaf_editorial_studio";
    var TIMINGS_PATH = ROOT + "/audio_v3/wakaf_v3_timings.json";
    var FOOTAGE_PATH = ROOT + "/hf_project/_tmp_wakaf_v4_base.mp4";
    var AUDIO_PATH = ROOT + "/audio_v3/wakaf_v3_master_48k.wav";
    var PROJ_OUT = ROOT + "/Wakaf_Produktif_Editorial_V4_9x16_AE2026.aep";
    var COMP_NAME = "Wakaf_Produktif_V4_9x16_AE2026";
    var W = 1080;
    var H = 1920;
    var FPS = 30;

    var tf = new File(TIMINGS_PATH);
    if (!tf.exists) throw new Error("Missing timings json: " + TIMINGS_PATH);
    tf.open("r");
    var rawJson = tf.read();
    tf.close();
    var T = eval("(" + rawJson + ")");
    var B = T.beats;
    var DUR = T.total_dur;

    function safeSet(parent, key, val) {
        try {
            var p = parent.property(key);
            if (p) { p.setValue(val); return p; }
        } catch (e) {}
        return null;
    }

    function applyAllEase(prop, inf) {
        if (!prop || prop.numKeys < 2) return;
        var ease = new KeyframeEase(0, inf || 84);
        var vt = prop.propertyValueType;
        var arr = [ease];
        if (vt === PropertyValueType.TwoD) arr = [ease, ease];
        else if (vt === PropertyValueType.ThreeD) arr = [ease, ease, ease];
        for (var k = 1; k <= prop.numKeys; k++) {
            try {
                prop.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
                prop.setTemporalEaseAtKey(k, arr, arr);
            } catch (e) {}
        }
    }

    app.newProject();
    app.project.bitsPerChannel = 16;

    var fVid = new File(FOOTAGE_PATH);
    if (!fVid.exists) throw new Error("Missing base video: " + FOOTAGE_PATH);
    var vidItem = app.project.importFile(new ImportOptions(fVid));
    vidItem.name = "WAKAF_V4_HF_BASE_9x16";

    var audItem = null;
    var fAud = new File(AUDIO_PATH);
    if (fAud.exists) {
        audItem = app.project.importFile(new ImportOptions(fAud));
        audItem.name = "WAKAF_V4_MASTER_AUDIO_48K";
    }

    var comp = app.project.items.addComp(COMP_NAME, W, H, 1.0, DUR, FPS);
    comp.bgColor = [246 / 255, 244 / 255, 239 / 255];
    comp.motionBlur = false;
    comp.shutterAngle = 180;

    var baseLyr = comp.layers.add(vidItem);
    baseLyr.name = "WAKAF_V4_EDITORIAL_3D";
    baseLyr.threeDLayer = true;
    baseLyr.motionBlur = false;
    baseLyr.audioEnabled = false;
    baseLyr.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2, 0]);
    baseLyr.property("ADBE Transform Group").property("ADBE Scale").setValue([102.6, 102.6, 100]);

    var tile = baseLyr.property("ADBE Effect Parade").addProperty("ADBE Tile");
    tile.name = "VoidSafe_Motion_Tile";
    safeSet(tile, "ADBE Tile-0004", 110);
    safeSet(tile, "ADBE Tile-0005", 110);
    safeSet(tile, "ADBE Tile-0006", 1);

    if (audItem) {
        var audLyr = comp.layers.add(audItem);
        audLyr.name = "WAKAF_V4_MASTER_AUDIO_48K";
        audLyr.moveToEnd();
    }

    // 3-TIER CENTER-LOCKED CAMERA RIG
    var cx = W / 2, cy = H / 2;

    var driftNull = comp.layers.addNull(DUR);
    driftNull.name = "CAM_01_CONTINUOUS_DRIFT";
    driftNull.threeDLayer = true;
    driftNull.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([50, 50, 0]);
    driftNull.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy, 0]);
    driftNull.property("ADBE Transform Group").property("ADBE Position").expression =
        "var x = Math.sin(time * 0.65) * 3.0; var y = Math.cos(time * 0.52) * 2.5; value + [x, y, 0];";
    driftNull.property("ADBE Transform Group").property("ADBE Rotate Z").expression =
        "Math.sin(time * 0.42) * 0.16;";

    var panNull = comp.layers.addNull(DUR);
    panNull.name = "CAM_02_IMPACT_SHAKE";
    panNull.threeDLayer = true;
    panNull.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([50, 50, 0]);
    panNull.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy, 0]);
    panNull.parent = driftNull;

    var shakeFx = panNull.property("ADBE Effect Parade").addProperty("ADBE Slider Control");
    shakeFx.name = "Impact_Shake_Amp";
    var shProp = shakeFx.property("ADBE Slider Control-0001");
    shProp.setValueAtTime(0, 0);
    var hitT = B.b7_hit;
    shProp.setValueAtTime(hitT - 0.05, 0);
    shProp.setValueAtTime(hitT + 0.02, 14);
    shProp.setValueAtTime(hitT + 0.30, 0);
    applyAllEase(shProp, 78);
    panNull.property("ADBE Transform Group").property("ADBE Position").expression =
        "var a = effect('Impact_Shake_Amp')('Slider'); if (a > 0.1) { value + (wiggle(28, a) - value); } else { value; }";

    var zoomNull = comp.layers.addNull(DUR);
    zoomNull.name = "CAM_03_Z_PUNCH_CHOREO";
    zoomNull.threeDLayer = true;
    zoomNull.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([50, 50, 0]);
    zoomNull.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy, 0]);
    zoomNull.parent = panNull;

    var zPos = zoomNull.property("ADBE Transform Group").property("ADBE Position");
    var zb = zPos.value;
    var zRot = zoomNull.property("ADBE Transform Group").property("ADBE Rotate Z");
    var zKeys = [
        [0.00,                      [zb[0], zb[1],   0]],
        [B.b1_zoom - 0.10,          [zb[0], zb[1], -42]],
        [B.b2_start - 0.16,         [zb[0], zb[1], -56]],
        [B.b2_start + 0.10,         [zb[0], zb[1],   0]],
        [B.b2_fact,                 [zb[0], zb[1], -18]],
        [B.b2_fact + 0.25,          [zb[0], zb[1], -44]],
        [B.b3_start - 0.16,         [zb[0], zb[1], -54]],
        [B.b3_start + 0.10,         [zb[0], zb[1],   0]],
        [B.b3_fact,                 [zb[0], zb[1], -16]],
        [B.b3_counter_start + 1.25, [zb[0], zb[1], -48]],
        [B.b4_start - 0.16,         [zb[0], zb[1], -58]],
        [B.b4_start + 0.10,         [zb[0], zb[1],   0]],
        [B.b4_fact,                 [zb[0], zb[1], -18]],
        [B.b4_fact + 0.35,          [zb[0], zb[1], -44]],
        [B.b5_start - 0.16,         [zb[0], zb[1], -54]],
        [B.b5_start + 0.10,         [zb[0], zb[1],   0]],
        [B.b5_col_wakaf + 0.40,     [zb[0], zb[1], -38]],
        [B.b6_start - 0.16,         [zb[0], zb[1], -56]],
        [B.b6_start + 0.10,         [zb[0], zb[1],   0]],
        [B.b6_fact,                 [zb[0], zb[1], -18]],
        [B.b6_fact + 0.35,          [zb[0], zb[1], -44]],
        [B.b7_climax - 0.04,        [zb[0], zb[1], -74]],
        [B.b7_climax,               [zb[0], zb[1],   0]],
        [hitT + 0.06,               [zb[0], zb[1], -68]],
        [B.b8_closing - 0.14,       [zb[0], zb[1], -56]],
        [B.b8_closing + 0.12,       [zb[0], zb[1],   0]],
        [DUR,                       [zb[0], zb[1], -46]]
    ];
    for (var zi = 0; zi < zKeys.length; zi++) {
        zPos.setValueAtTime(Math.max(0, Math.min(DUR, zKeys[zi][0])), zKeys[zi][1]);
    }
    applyAllEase(zPos, 84);

    var rKeys = [
        [0.00, 0],
        [B.b1_zoom, 0.35],
        [B.b2_start, 0],
        [B.b2_fact + 0.12, -0.45],
        [B.b3_start, 0],
        [B.b3_fact + 0.12, 0.45],
        [B.b4_start, 0],
        [B.b4_fact + 0.12, -0.45],
        [B.b5_start, 0],
        [B.b6_fact + 0.12, 0.45],
        [B.b7_climax, 0],
        [hitT + 0.05, -0.75],
        [hitT + 0.45, 0],
        [DUR, 0]
    ];
    for (var rki = 0; rki < rKeys.length; rki++) {
        zRot.setValueAtTime(Math.max(0, Math.min(DUR, rKeys[rki][0])), rKeys[rki][1]);
    }
    applyAllEase(zRot, 82);

    var cam = comp.layers.addCamera("STUDIO_3D_CAMERA", [cx, cy]);
    cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT;
    var nativeZoom = cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").value;
    cam.property("ADBE Transform Group").property("ADBE Position").setValue([cx, cy, -nativeZoom]);
    cam.parent = zoomNull;

    // WHIP-PAN MOTION BLUR + RADIAL IMPACT ZOOM + SWAP EXPOSURE POP-HITS
    var fxAdj = comp.layers.addSolid([1, 1, 1], "FX_WHIP_AND_IMPACTS", W, H, 1.0, DUR);
    fxAdj.adjustmentLayer = true;
    var fxP = fxAdj.property("ADBE Effect Parade");

    var vBlur = fxP.addProperty("ADBE Motion Blur");
    vBlur.name = "Vertical_Whip_Blur";
    safeSet(vBlur, "ADBE Motion Blur-0001", 0);
    var vLen = vBlur.property("ADBE Motion Blur-0002");
    vLen.setValueAtTime(0, 0);
    var vTimes = [B.b2_start, B.b4_start, B.b6_start, B.b8_closing];
    for (var vi = 0; vi < vTimes.length; vi++) {
        var vt = vTimes[vi];
        vLen.setValueAtTime(vt - 0.16, 0);
        vLen.setValueAtTime(vt, 44);
        vLen.setValueAtTime(vt + 0.16, 0);
    }
    applyAllEase(vLen, 82);

    var hBlur = fxP.addProperty("ADBE Motion Blur");
    hBlur.name = "Horizontal_Whip_Blur";
    safeSet(hBlur, "ADBE Motion Blur-0001", 90);
    var hLen = hBlur.property("ADBE Motion Blur-0002");
    hLen.setValueAtTime(0, 0);
    var hTimes = [B.b3_start, B.b5_start];
    for (var hi = 0; hi < hTimes.length; hi++) {
        var ht = hTimes[hi];
        hLen.setValueAtTime(ht - 0.16, 0);
        hLen.setValueAtTime(ht, 44);
        hLen.setValueAtTime(ht + 0.16, 0);
    }
    applyAllEase(hLen, 82);

    try {
        var rfb = fxP.addProperty("CC Radial Fast Blur");
        rfb.name = "Radial_Impact_Zoom";
        safeSet(rfb, "CC Radial Fast Blur-0003", 1);
        var rfbAmt = rfb.property("CC Radial Fast Blur-0002");
        rfbAmt.setValueAtTime(0, 0);
        var rHits = [
            [B.b1_zoom + 0.08, 22, 0.24],
            [B.b2_fact,        12, 0.20],
            [B.b3_fact,        12, 0.20],
            [B.b4_fact,        12, 0.20],
            [B.b6_fact,        12, 0.20],
            [hitT,             26, 0.26]
        ];
        for (var ri = 0; ri < rHits.length; ri++) {
            var rt = rHits[ri][0], rv = rHits[ri][1], rd = rHits[ri][2];
            rfbAmt.setValueAtTime(rt - 0.06, 0);
            rfbAmt.setValueAtTime(rt + 0.02, rv);
            rfbAmt.setValueAtTime(rt + rd, 0);
        }
        applyAllEase(rfbAmt, 84);
    } catch (e) {}

    try {
        var expFx = fxP.addProperty("ADBE Exposure2");
        expFx.name = "Editorial_Impact_Flash";
        var expV = expFx.property("ADBE Exposure2-0003");
        expV.setValueAtTime(0, 0);
        var eHits = [
            [B.b2_fact,                 0.10, 0.16],
            [B.b3_fact,                 0.10, 0.16],
            [B.b3_counter_start + 1.22, 0.14, 0.18],
            [B.b4_fact,                 0.10, 0.16],
            [B.b6_fact,                 0.10, 0.16],
            [B.b7_climax,               0.22, 0.16],
            [hitT,                      0.28, 0.22]
        ];
        for (var ei = 0; ei < eHits.length; ei++) {
            var et = eHits[ei][0], ev = eHits[ei][1], ed = eHits[ei][2];
            expV.setValueAtTime(et - 0.04, 0);
            expV.setValueAtTime(et + 0.02, ev);
            expV.setValueAtTime(et + ed, 0);
        }
        applyAllEase(expV, 82);
    } catch (e) {}

    var masterGrade = comp.layers.addSolid([1, 1, 1], "MASTER_ANTI_SLOP_GRADE", W, H, 1.0, DUR);
    masterGrade.adjustmentLayer = true;
    masterGrade.moveToBeginning();
    try {
        var opt = masterGrade.property("ADBE Effect Parade").addProperty("ADBE Optics Compensation");
        opt.name = "Editorial_Lens_Optics";
        safeSet(opt, "ADBE Optics Compensation-0001", 5);
        safeSet(opt, "ADBE Optics Compensation-0002", 1);
    } catch (e) {}

    comp.openInViewer();
    var outProj = new File(PROJ_OUT);
    if (!outProj.parent.exists) outProj.parent.create();
    app.project.save(outProj);

    return "AE2026_WAKAF_V4_READY:" + comp.name + ":DUR=" + DUR.toFixed(3) + ":ZOOM=" + Math.round(nativeZoom) + ":BPC=" + app.project.bitsPerChannel;
})();
