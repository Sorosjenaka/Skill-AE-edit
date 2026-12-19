/* Node fixture: static ES3 parse + mock host math/argument/rollback checks. No Adobe app, media, or render. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
let acorn;
try { acorn = require("acorn"); } catch (_) {
    // Current Node distributions bundle Acorn; external Acorn 8 also works.
    const bundled = process.binding("natives")["internal/deps/acorn/acorn/dist/acorn"];
    if (!bundled) throw new Error("Install Acorn 8 or use Node with bundled Acorn.");
    const exports = {};
    vm.runInNewContext(bundled, { exports, module: { exports } }, { filename: "node-bundled-acorn.js" });
    acorn = exports;
}
const repo = path.resolve(__dirname, "../..");
const studio = path.join(repo, "ae_studio_40dept");
const S = { log() {}, applyStudioEase() {} };
const ctx = vm.createContext({
    AEStudio: S,
    AutoOrientType: { NO_AUTO_ORIENT: 1 },
    KeyframeInterpolationType: { HOLD: "hold", LINEAR: "linear", BEZIER: "bezier" },
    KeyframeEase: function () {},
    TrackMatteType: { ALPHA: 1 }
});
const pairs = {};
for (const id of [23, 25, 34, 80, 83]) {
    const folder = fs.readdirSync(studio).find((f) => f.startsWith(id + "-"));
    const srcdir = path.join(studio, folder, "scripts");
    const file = fs.readdirSync(srcdir).find((f) => /\.jsx$/.test(f));
    const script = fs.readFileSync(path.join(srcdir, file), "utf8");
    assert.equal(script, fs.readFileSync(path.join(repo, "skills", folder, "scripts", file), "utf8"));
    assert.equal(fs.readFileSync(path.join(studio, folder, "SKILL.md"), "utf8"),
        fs.readFileSync(path.join(repo, "skills", folder, "SKILL.md"), "utf8"));
    acorn.parse(script, { ecmaVersion: 3 });
    vm.runInContext(script, ctx, { filename: file });
    pairs[id] = true;
}
assert.equal(Object.keys(pairs).length, 5);
const plain = (v) => JSON.parse(JSON.stringify(v));
function prop(v, matchName) {
    return {
        matchName, value: v, keys: [], canSetExpression: true, expression: "", expressionError: "",
        get expressionEnabled() { return !!this.expression; },
        get numKeys() { return this.keys.length; },
        setValue(x) { this.value = x; },
        setValueAtTime(t, x) {
            this.keys.push({ time: t, value: x });
        },
        setInterpolationTypeAtKey(k, a, b) { this.keys[k - 1].interp = [a, b]; },
        setTemporalEaseAtKey(k, a, b) { this.keys[k - 1].ease = [a.length, b.length]; },
        removeKey(k) { this.keys.splice(k - 1, 1); }
    };
}
function comp(rate) {
    const c = { frameRate: rate || 30, duration: 8, width: 1920, height: 1080, items: [],
        get frameDuration() { return 1 / this.frameRate; },
        get numLayers() { return this.items.length; },
        layer(index) { return this.items[index - 1]; },
        activeCamera: null };
    c.layers = {
        addCamera(name) {
            const zoom = prop(0);
            const cam = {
                name, matchName: "ADBE Camera Layer", zoom,
                transform: { position: prop([0, 0, 0]) },
                property(group) {
                    assert.equal(group, "ADBE Camera Options Group");
                    return { property(name) { assert.equal(name, "ADBE Camera Zoom"); return zoom; } };
                },
                remove() { c.items.splice(c.items.indexOf(cam), 1); }
            };
            c.items.push(cam);
            return cam;
        }
    };
    return c;
}
function layer(c, x, y) {
    const l = {
        containingComp: c, motionBlur: true, enabled: true, index: c.items.length + 1, inPoint: 0, outPoint: c.duration,
        transform: { position: prop([x, y]), scale: prop([100, 100]), rotation: prop(0), anchorPoint: prop([0, 0]) },
        setTrackMatte(m, type) { this.trackMatteLayer = m; this.hasTrackMatte = type === 1; },
        removeTrackMatte() { this.hasTrackMatte = false; this.trackMatteLayer = null; }
    };
    let threeD = false;
    Object.defineProperty(l, "threeDLayer", {
        get() { return threeD; },
        set(state) {
            if (threeD === state) return;
            for (const k of ["position", "scale"]) {
                const p = this.transform[k];
                p.value = state ? [p.value[0], p.value[1], k === "position" ? 0 : 100] : p.value.slice(0, 2);
            }
            threeD = state;
        }
    });
    c.items.push(l);
    return l;
}
function attach(p, layer, matchName) {
    p.propertyDepth = 2;
    p.propertyGroup = (k) => k === 1 ? { matchName } : layer;
    return p;
}
function expressionAt(prop, time) { return vm.runInNewContext(prop.expression, { time, value: prop.value, Math }); }
function near(a, b) { assert.ok(Math.abs(a - b) < 1e-9, a + " vs " + b); }

{
    const c = comp(), a = layer(c, 1300, 400), b = layer(c, 800, 600);
    b.motionBlur = false;
    const result = S.ParallaxFaux3D.bakeMultiplaneCamera(c, [{ layer: a, z: 700 }, { layer: b, z: -400 }],
        { zoomPx: 1800, start: 0, end: 2, cameraDelta: [25, 0, 60] });
    assert.equal(result.camera.zoom.value, 1800);
    assert.deepEqual(plain(result.camera.transform.position.keys.map((k) => k.value)),
        [[960, 540, -1800], [985, 540, -1740]]);
    for (const [plate, initial, z] of [[a, [1300, 400], 700], [b, [800, 600], -400]]) {
        const pixel = plate.transform.position.value;
        near(960 + (pixel[0] - 960) * 1800 / (1800 + z), initial[0]);
        near(540 + (pixel[1] - 540) * 1800 / (1800 + z), initial[1]);
        near(plate.transform.scale.value[0] * 1800 / (1800 + z), 100);
    }
    assert.equal(a.motionBlur, true);
    assert.equal(b.motionBlur, false);
    assert.throws(() => S.ParallaxFaux3D.bakeMultiplaneCamera(c, [{layer:a,z:0},{layer:b,z:1}]), /camera/);
    const fresh = comp();
    const p = layer(fresh, 10, 20), q = layer(fresh, 55, 66);
    assert.throws(() => S.ParallaxFaux3D.bakeMultiplaneCamera(fresh, [{layer:p,z:0},{layer:q,z:-250}],
        { zoomPx: 400, start: 0, end: 2, cameraDelta: [0, 0, 200] }), /crosses/);
    assert.equal(fresh.numLayers, 2);
    const normalSetter = q.transform.scale.setValue;
    q.transform.scale.setValue = function (value) {
        if (value.length === 3) throw new Error("AE property rejected");
        return normalSetter.call(this, value);
    };
    assert.throws(() => S.ParallaxFaux3D.bakeMultiplaneCamera(fresh, [{layer:p,z:0},{layer:q,z:-50}],
        { zoomPx: 400, start: 0, end: 2 }), /property rejected/);
    assert.equal(fresh.numLayers, 2);
    assert.equal(p.threeDLayer, false);
    assert.deepEqual(plain(p.transform.position.value), [10, 20]);
}
for (const rate of [30, 60]) {
    const c = comp(rate), l = layer(c, 960, 540);
    const bend = attach(prop(0, "CC Bend It-0001"), l, "CC Bend It");
    const result = S.DocCollageMap.bakeTactileExposure(l,
        { start: 0, cadence: 12, bendAmount: bend, poses: [{}, { x: 10, bendDeg: 24 }, {}] });
    assert.equal(result.keyCount, 9);
    assert.equal(result.frameRate, rate);
    assert.equal(c.frameRate, rate);
    assert.deepEqual(plain(result.schedule.map((p) => Math.round(rate * p.time))), rate === 30 ? [0, 3, 5] : [0, 5, 10]);
    assert.deepEqual(plain(bend.keys[1].interp), ["hold", "hold"]);
    assert.equal(bend.keys[1].value, 24);
    assert.equal(l.motionBlur, false);
    assert.throws(() => S.DocCollageMap.bakeTactileExposure(l, { poses: [{}, {}] }), /unanimated/);
    const failing = layer(c, 15, 16);
    failing.transform.rotation.setInterpolationTypeAtKey = () => { throw Error("key rejected"); };
    assert.throws(() => S.DocCollageMap.bakeTactileExposure(failing, { poses: [{}, { x: 12 }] }), /key rejected/);
    assert.equal(failing.transform.position.numKeys, 0);
    assert.equal(failing.motionBlur, true);
}
{
    const c = comp(), a = layer(c, 50, 80), b = layer(c, 100, 200);
    const pin = attach(prop([0, 9], "ADBE FreePin3 PosPin Position"), a, "ADBE FreePin3");
    const td = attach(prop(5, "ADBE Turbulent Displace-0002"), b, "ADBE Turbulent Displace");
    const bend = attach(prop(2, "CC Bend It-0001"), b, "CC Bend It");
    const res = S.Expressions.rigLivingCutout(c, [
        { layer: a, offsetPx: [8, 2], breathPct: [2, 5], pins: [{ position: pin, offsetPx: [1, 6] }] },
        { layer: b, rotationDeg: 3, bend: { amount: bend, degrees: 3 }, turbulence: { amount: td, maxDeltaPx: 2 },
            pins: [{ position: null, offsetPx: [1, 2], optional: true }] }
    ], { start: 1, period: 4 });
    assert.equal(res.propertiesAnimated, 6);
    assert.equal(res.warnings.length, 1);
    assert.deepEqual(plain(expressionAt(a.transform.position, 0)), [50, 80]);
    assert.deepEqual(plain(expressionAt(a.transform.position, 1)), [50, 80]);
    near(expressionAt(a.transform.position, 2)[0], 54);
    near(expressionAt(a.transform.position, 5)[0], 50);
    assert.notEqual(expressionAt(pin, 1.5)[1], 9);
    assert.notEqual(expressionAt(td, 2), 5);
    assert.notEqual(expressionAt(bend, 2), 2);
    assert.throws(() => S.Expressions.rigLivingCutout(c, [{layer:a, offsetPx:[1,1]}]), /existing expression/);
    const bad = layer(c, 0, 0);
    assert.throws(() => S.Expressions.rigLivingCutout(c, [{layer:bad, pins:[{position:pin,offsetPx:[1,2]}]}]), /preconfigured Puppet/);
    bad.transform.rotation.expressionError = "rejected";
    assert.throws(() => S.Expressions.rigLivingCutout(c, [{layer:bad,offsetPx:[1,2],rotationDeg:3}]), /rejected/);
    assert.equal(bad.transform.position.expression, "");
    assert.equal(bad.transform.rotation.expression, "");
}
{
    const c = comp(), cutout = layer(c, 10, 20), photo = layer(c, 50, 50), matte = layer(c, 50, 50);
    const got = S.Fake3DRig.bakeAlphaPhotoPopout(photo, matte, cutout,
        { start: 0, end: 2, offsetPx: [10, -4], scalePct: 110 });
    assert.equal(photo.trackMatteLayer, matte);
    assert.equal(got.cutout, cutout);
    assert.equal(matte.enabled, false);
    assert.equal(cutout.hasTrackMatte, undefined);
    assert.deepEqual(plain(cutout.transform.position.keys[1].value), [20, 16]);
    near(cutout.transform.scale.keys[1].value[0], 110);
    assert.deepEqual(plain(cutout.transform.position.keys[1].ease), [1, 1]);
    assert.deepEqual(plain(cutout.transform.scale.keys[1].ease), [2, 2]);
    assert.throws(() => S.Fake3DRig.bakeAlphaPhotoPopout(photo, matte, cutout, {start:0,end:2}), /clean cutout/);
    const badCut = layer(c, 5, 6), otherPhoto = layer(c, 9, 8), otherMatte = layer(c, 9, 8);
    badCut.transform.scale.setTemporalEaseAtKey = () => { throw Error("key rejected"); };
    assert.throws(() => S.Fake3DRig.bakeAlphaPhotoPopout(otherPhoto, otherMatte, badCut, {start:0,end:2}), /key rejected/);
    assert.equal(otherPhoto.hasTrackMatte, false);
    assert.equal(otherMatte.enabled, true);
    assert.equal(badCut.transform.position.numKeys, 0);
    const spin = prop(15);
    S.Fake3DRig.bakeControlledSpin({ logoLayer:photo, matteLayer:matte, nullL:{}, spinSlider:spin }, 0, 2, -500);
    assert.deepEqual(plain(spin.keys.map((k) => k.value)), [15, -485]);
    assert.deepEqual(plain(spin.keys[1].interp), ["linear", "linear"]);
}
{
    const c = comp(), l = layer(c, 0, 0);
    const path = { vertices: [[0, 0], [10, 10]], inTangents: [[0, 0], [0, 0]], outTangents: [[0, 0], [0, 0]] };
    let sent;
    S.LineBoilMorph.createContinuousLineFollowRig = (dst, shape, opts) => {
        assert.equal(dst, c);
        assert.equal(shape, path);
        sent = opts;
        l.threeDLayer = true;
        return { lineLayer: l, ink: {animated:true} };
    };
    assert.throws(() => S.LineBoilMorph.createCutoutInkAccent(c, path, { boilFps: 7 }), /8-12 fps/);
    const accent = S.LineBoilMorph.createCutoutInkAccent(c, path, { boilFps: 10 });
    assert.equal(sent.attachCamera, false);
    assert.equal(sent.boilFps, 10);
    assert.equal(sent.inkBoil, true);
    assert.ok(sent.boilSpeed > 0);
    assert.equal(accent.lineLayer.threeDLayer, false);
    assert.equal(accent.warnings.length, 0);
    S.LineBoilMorph.createContinuousLineFollowRig = () => ({ lineLayer: l });
    assert.equal(S.LineBoilMorph.createCutoutInkAccent(c, path, {}).warnings.length, 1);
}
console.log("PASS: 5 ES3 modules + mirrors, pin expressions/rollback, projection and 30/60 cadence, matte/spin, ink wrapper recipe");
