// Run with: node --test tests/ae-studio-phase1.test.cjs
// Exercises the JSX public entry points against stubs, not the After Effects host.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const repo = path.resolve(__dirname, '..');
const core = '00-core-sdk-and-linter';
const finishing = '08-color-grade-finishing-vfx/color_grade_finishing.jsx';
const vertical = '30-vertical-shorts-reels-9x16/scripts/vertical_9x16_engine.jsx';
const sdk = core + '/ae_studio_sdk.jsx';
const versions = { LINEAR: 1, BEZIER: 2, HOLD: 3 };
const types = { OneD: 1, TwoD: 2, ThreeD: 3, TwoD_SPATIAL: 4, ThreeD_SPATIAL: 5, COLOR: 6 };

class Group {
    constructor() { this.items = []; }
    get numProperties() { return this.items.length; }
    property(i) { return this.items[i - 1] || null; }
}

class Effect extends Group {
    constructor(matchName) {
        super();
        this.matchName = this.name = matchName;
        this.parameters = {};
    }
    property(p) {
        if (typeof p === 'number') return super.property(p);
        return this.parameters[p] || (this.parameters[p] = {
            value: null,
            setValue(value) { this.value = value; }
        });
    }
}

class Effects extends Group {
    addProperty(matchName) {
        if (this.unavailable === matchName) throw Error('simulated effect unavailable');
        const effect = new Effect(matchName);
        this.items.push(effect);
        return effect;
    }
}

class Layer {
    constructor(comp, name) {
        this.comp = comp;
        this.name = name;
        this.enabled = this.hasVideo = true;
        this.motionBlur = this.adjustmentLayer = this.nullLayer = false;
        this.fx = new Effects();
        this.tx = new Group();
        this.numProperties = 3;
    }
    property(i) {
        if (i === 2 || i === 'ADBE Effect Parade') return this.fx;
        if (i === 'ADBE Transform Group') return this.tx;
        return null;
    }
    get index() { return this.comp.stack.indexOf(this) + 1; }
    moveToBeginning() {
        this.remove();
        this.comp.stack.unshift(this);
    }
    remove() { this.comp.stack.splice(this.index - 1, 1); }
}

class StaticProp {
    constructor(value) {
        this.value = value;
        this.numKeys = 0;
        this.writes = 0;
    }
    setValue(value) { this.writes++; this.value = value; }
}

function makeTransform(position, scale, rotation, anchor = [0, 0]) {
    return {
        position: new StaticProp(position), scale: new StaticProp(scale),
        anchorPoint: new StaticProp(anchor), rotation: new StaticProp(rotation),
        opacity: new StaticProp(100)
    };
}

class TextLayer extends Layer {
    constructor(comp, name, options) {
        super(comp, name);
        this.inPoint = options.start ?? 0;
        this.outPoint = options.end ?? comp.duration;
        this.rect = options.rect ?? { left: 0, top: 0, width: 100, height: 20 };
        this.transform = makeTransform(options.position ?? [100, 100], options.scale ?? [100, 100],
            options.rotation ?? 0, options.anchor);
        this.document = new StaticProp({ text: name, font: 'Example-Regular', fontFamily: 'Example' });
        this.animators = new Group();
        this.textGroup = {
            property: key => ({ 'ADBE Text Document': this.document, 'ADBE Text Animators': this.animators })[key]
        };
    }
    property(i) {
        return i === 'ADBE Text Properties' ? this.textGroup : super.property(i);
    }
    sourceRectAtTime(t, includeExtents) {
        assert.equal(includeExtents, false);
        assert.ok(t >= this.inPoint && t < this.outPoint);
        return this.rect;
    }
}

class CompItem {
    constructor(name, width, height, _pixelAspect, duration, frameRate) {
        Object.assign(this, { name, width, height, duration, frameRate, comment: '', stack: [] });
        this.layers = {
            addSolid: (_color, name) => this.addLayer(name)
        };
    }
    addLayer(name) {
        const layer = new Layer(this, name);
        this.stack.unshift(layer);
        return layer;
    }
    addText(name, options = {}) {
        const layer = new TextLayer(this, name, options);
        this.stack.unshift(layer);
        return layer;
    }
    get numLayers() { return this.stack.length; }
    layer(i) { return this.stack[i - 1]; }
    openInViewer() {}
}
class File {
    constructor(file) {
        this.fsName = file;
        const parent = path.dirname(file);
        this.parent = { fsName: parent, parent: { fsName: path.dirname(parent) } };
        this.exists = fs.existsSync(file);
    }
    open(mode) { return mode === 'r' && this.exists; }
    read() { return fs.readFileSync(this.fsName, 'utf8'); }
    close() {}
}

function load(tree, bpc = 32) {
    const dir = path.join(repo, tree);
    const allowed = new Set([sdk, core + '/auto_polish_qa.jsx', finishing, vertical]);
    const evaluate = name => {
        assert.ok(allowed.has(path.relative(dir, name).split(path.sep).join('/')), name);
        vm.runInContext(fs.readFileSync(name, 'utf8'), context, { filename: name });
    };
    const project = {
        bitsPerChannel: bpc,
        items: { addComp: (...args) => new CompItem(...args) }
    };
    const app = { project, effects: [] };
    const main = path.join(dir, sdk);
    const context = vm.createContext({
        $: { fileName: main, evalFile: f => evaluate(f.fsName) },
        app, File, CompItem,
        TextLayer, AVLayer: Layer, CameraLayer: class {}, LightLayer: class {},
        AutoOrientType: { NO_AUTO_ORIENT: 0 },
        FootageItem: class {}, SolidSource: class {},
        PropertyValueType: types, PropertyType: { PROPERTY: 1 }, KeyframeInterpolationType: versions,
        KeyframeEase: function (speed, influence) { Object.assign(this, { speed, influence }); }
    });
    evaluate(main);
    return { S: context.AEStudio, app };
}

class AnimatedProp {
    constructor(type, keys, spatial = false) {
        this.name = 'motion';
        this.keys = keys.map(pair => ({ in: pair[0], out: pair[1], changed: false, roving: pair[2] }));
        this.propertyType = 1;
        this.propertyValueType = type;
        this.canVaryOverTime = true;
        this.isSpatial = spatial;
        this.numKeys = keys.length;
    }
    isInterpolationTypeValid(type) { return type === versions.BEZIER; }
    keyInInterpolationType(k) { return this.keys[k - 1].in; }
    keyOutInterpolationType(k) { return this.keys[k - 1].out; }
    keyRoving(k) { return !!this.keys[k - 1].roving; }
    setInterpolationTypeAtKey(k, input, output) {
        Object.assign(this.keys[k - 1], { in: input, out: output });
    }
    setTemporalEaseAtKey(k, input, output) {
        const n = this.propertyValueType === types.TwoD ? 2 : this.propertyValueType === types.ThreeD ? 3 : 1;
        assert.equal(input.length, n);
        assert.equal(output.length, n);
        this.keys[k - 1].changed = true;
    }
}

for (const tree of ['ae_studio_40dept', 'skills']) {
    test(tree + ' preserves explicit delivery rate through QA and SDK reload', () => {
        const { S, app } = load(tree);
        const defaults = S.createStudioComp('default', 2);
        const fast = S.createStudioComp('test', 2, { outputPreset: 'studio60' });
        const explicit = S.initProComp('legacy signature', 1280, 720, 2, 60);
        assert.equal(defaults.frameRate, 30);
        assert.equal(app.project.bitsPerChannel, 32);
        assert.equal(S.autoPolishAndFinish(fast).finalCompState.frameRate, 60);
        assert.equal(S.autoPolishAndFinish(explicit).finalCompState.frameRate, 60);
        const cold = load(tree);
        cold.S.loadDept('00-qa');
        const restored = new CompItem('renamed', 1920, 1080, 1, 2, 60);
        restored.comment = fast.comment;
        restored.addLayer('arbitrary content');
        assert.equal(cold.S.QA.run(restored).finalCompState.frameRate, 60);
        const manual = new CompItem('manual', 1920, 1080, 1, 2, 48);
        manual.comment = 'comment already present';
        assert.equal(S.autoPolishAndFinish(manual, { allowCustomFps: true }).finalCompState.frameRate, 48);
        assert.equal(S.autoPolishAndFinish(manual, { outputPreset: 'studio60' }).finalCompState.frameRate, 60);
        assert.match(manual.comment, /^comment already present\n/);
        S.autoPolishAndFinish(manual, { outputPreset: 'studio30' });
        assert.equal(manual.frameRate, 30);
        assert.match(manual.comment, /^comment already present\n\[\[AEStudio:output-fps=30\]\]$/);
        assert.throws(() => S.createStudioComp('conflict', 2, { outputPreset: 'studio60', frameRate: 30 }), /conflicts/);
        assert.throws(() => S.createStudioComp('invalid', 2, { outputPreset: '__proto__' }), /Unknown/);
    });

    test(tree + ' keeps 30 fps vertical default and passes the opt-in through QA', () => {
        const { S } = load(tree, 8);
        S.loadDept('30');
        const a = S.Vertical9x16.initVertical9x16Comp('standard', 3, { addSafeZoneGuide: false });
        const b = S.Vertical9x16.initVertical9x16Comp('fast', 3, { addSafeZoneGuide: false, outputPreset: 'studio60' });
        assert.deepEqual([a.width, a.height, a.frameRate], [1080, 1920, 30]);
        assert.equal(S.autoPolishAndFinish(b).finalCompState.frameRate, 60);
        assert.equal(S.autoPolishAndFinish(b).finalCompState.bitsPerChannel, 16);
    });

    test(tree + ' retains authored easing and respects AE ease array types', () => {
        const { S } = load(tree);
        const comp = S.createStudioComp('mixed', 2);
        const layer = comp.addLayer('mock motion');
        const fx = layer.fx.addProperty('test');
        const { LINEAR: L, BEZIER: B, HOLD: H } = versions;
        const track = new AnimatedProp(types.ThreeD_SPATIAL, [[L, L], [L, H], [B, B], [L, B], [L, L, true]], true);
        fx.items.push(track);
        const report = S.autoPolishAndFinish(comp);
        assert.deepEqual(track.keys.map(k => [k.in, k.out, k.changed]), [
            [B, B, true], [L, H, false], [B, B, false], [L, B, false], [L, L, false]
        ]);
        assert.match(report.linearKeyframesFixed[0], /1 keys/);
        assert.equal(layer.motionBlur, true);
        const moved = comp.addLayer('position only');
        const position = new AnimatedProp(types.TwoD_SPATIAL, [[L, L], [L, L]], true);
        moved.tx.items.push(position);
        S.autoPolishAndFinish(comp);
        assert.equal(moved.motionBlur, true);
        assert.equal(position.keys[0].in, L);
        for (const type of [types.OneD, types.TwoD, types.ThreeD, types.TwoD_SPATIAL, types.ThreeD_SPATIAL, types.COLOR]) {
            const p = new AnimatedProp(type, [[L, L], [H, H]]);
            S.applyStudioEase(p);
            assert.equal(p.keys[0].changed, true);
            assert.equal(p.keys[1].changed, false);
        }
    });

    test(tree + ' leaves artist layers intact and skips finish in tactile/grunge modes', () => {
        const { S, app } = load(tree);
        app.effects.push({ displayName: 'Deep Glow', matchName: 'test DeepGlow' });
        const comp = S.createStudioComp('finish', 1);
        const ownedByArtist = comp.addLayer('STUDIO_MASTER_FINISH_2D');
        ownedByArtist.comment = 'artist edit';
        const a = S.autoPolishAndFinish(comp, { forceNativeGlow: true });
        const generated = comp.layer(a.masterFinishingLayerIndex);
        assert.notEqual(generated, ownedByArtist);
        assert.equal(ownedByArtist.comment, 'artist edit');
        assert.equal(comp.numLayers, 2);
        const b = S.autoPolishAndFinish(comp);
        assert.equal(comp.layer(b.masterFinishingLayerIndex), generated);
        assert.equal(comp.numLayers, 2);
        assert.ok(!generated.fx.items.some(fx => fx.matchName === 'test DeepGlow'));
        const frag = comp.addLayer('glow');
        S.applyStudioGlow(frag, { forceNative: true });
        assert.ok(frag.fx.items.length > 0 && frag.fx.items.every(fx => fx.matchName === 'ADBE Glo2'));
        for (const mode of ['MODE_ANALOG_GRUNGE_FILM', 'MODE_TACTILE_VECTOR_CRAFT']) {
            S.setAestheticMode(mode);
            const stylized = S.createStudioComp('stylized', 2, { outputPreset: 'studio60' });
            const posterize = stylized.addLayer('intentional').fx.addProperty('ADBE Posterize Time');
            posterize.property('ADBE Posterize Time-0001').setValue(12);
            const report = S.autoPolishAndFinish(stylized);
            assert.equal(stylized.numLayers, 1);
            assert.equal(report.finalCompState.frameRate, 60);
            assert.equal(report.finalCompState.motionBlur, false);
            assert.equal(posterize.property('ADBE Posterize Time-0001').value, 12);
        }
    });
}

for (const tree of ['ae_studio_40dept', 'skills']) {
    const square = () => new CompItem('layout', 1000, 1000, 1, 2, 30);
    const runGeometry = (comp) => {
        const { S } = load(tree);
        return S.autoPolishAndFinish(comp, { enforceMasterFinish: false });
    };

    test(tree + ' text bounds use parent scale but not own scale for position corrections', () => {
        const comp = square();
        const a = comp.addText('unparented', { position: [25, 200], scale: [50, 50] });
        const parent = comp.addLayer('scaled parent');
        parent.transform = makeTransform([10, 0], [50, 50], 0);
        const b = comp.addText('parented', { position: [80, 600], scale: [50, 50] });
        b.parent = parent;
        const report = runGeometry(comp);
        assert.equal(a.transform.position.value[0], 75);
        assert.equal(b.transform.position.value[0], 130);
        assert.equal(report.textBoundsFixed.length, 2);
        assert.equal(report.textGeometry.status, 'checked_static_text');
        assert.equal(report.passed, true);
    });

    test(tree + ' skips unknown bounds without mutating text geometry or marking QA passed', () => {
        const comp = square();
        const checks = [
            ['rotated', { rotation: 22 }, t => {}, 'rotated'],
            ['mirrored', { scale: [-100, 100] }, t => {}, 'reflected'],
            ['flat', { scale: [0, 100] }, t => {}, 'zero'],
            ['threeD', {}, t => { t.threeDLayer = true; }, '3D'],
            ['scale animation', {}, t => { t.transform.scale.numKeys = 2; }, 'keyframed'],
            ['source animation', {}, t => { t.document.numKeys = 2; }, 'Source Text'],
            ['with masks or fx', {}, t => { t.fx.addProperty('test effect'); }, 'visible bounds'],
            ['separated', {}, t => { t.transform.position.dimensionsSeparated = true; }, 'separated'],
            ['text animator', {}, t => { t.animators.items.push({}); }, 'text animator'],
            ['parented to rotation', {}, t => {
                t.parent = comp.addLayer('rotated parent');
                t.parent.transform = makeTransform([100, 100], [100, 100], 30);
            }, 'parent rotated parent']
        ];
        const layers = checks.map(([name, options, setup]) => {
            const layer = comp.addText(name, { position: [0, 0], ...options });
            setup(layer);
            return layer;
        });
        const report = runGeometry(comp);
        assert.equal(report.textGeometry.status, 'needs_manual_review');
        assert.equal(report.textGeometry.skipped.length, checks.length);
        assert.equal(report.passed, false);
        for (let i = 0; i < checks.length; i++) {
            const [name, , , reason] = checks[i];
            assert.ok(report.textGeometry.skipped.some(s => s.includes(name) && s.includes(reason)));
            assert.equal(layers[i].transform.position.writes, 0);
            assert.equal(layers[i].transform.scale.writes, 0);
            assert.equal(layers[i].document.writes, 0);
        }
    });

    test(tree + ' text safe-area adjustment includes rectangle and anchor offsets', () => {
        const comp = square();
        const layer = comp.addText('oversized', {
            position: [550, 100], anchor: [20, 0], rect: { left: -200, top: -10, width: 1000, height: 20 }
        });
        const report = runGeometry(comp);
        assert.equal(report.textBoundsFixed.length, 1);
        const pos = layer.transform.position.value;
        const scale = layer.transform.scale.value[0] / 100;
        assert.equal(scale, 0.833);
        assert.ok(pos[0] - 220 * scale >= 75);
        assert.ok(pos[0] + 780 * scale <= 925.001);
        assert.equal(runGeometry(comp).textBoundsFixed.length, 0);
    });

    test(tree + ' checks both collision directions at safe edges and declines new overlaps', () => {
        for (const blockAlternative of [false, true]) {
            const comp = square();
            const a = comp.addText('upper', { position: [200, 885] });
            const b = comp.addText('lower', { position: [200, 900] });
            if (blockAlternative) comp.addText('third', { position: [200, 860] });
            const report = runGeometry(comp);
            assert.equal(b.transform.position.value[1], 900);
            if (blockAlternative) {
                assert.equal(a.transform.position.value[1], 885);
                assert.equal(report.textCollisionsFixed.length, 0);
                assert.equal(report.textGeometry.unresolvedCollisions.length, 1);
                assert.match(report.textGeometry.unresolvedCollisions[0], /safe area.*third/);
                assert.equal(report.passed, false);
            } else {
                assert.equal(a.transform.position.value[1], 864);
                assert.equal(report.textGeometry.unresolvedCollisions.length, 0);
                assert.equal(report.textCollisionsFixed.length, 1);
                assert.equal(report.passed, true);
            }
        }
    });

    test(tree + ' neither moves a text parent nor leaves an unaccepted edit in place', () => {
        const comp = square();
        const parent = comp.addText('text parent', { position: [45, 200] });
        comp.addLayer('child footage').parent = parent;
        const reject = comp.addText('clamped by host', { position: [25, 400] });
        reject.transform.position.setValue = function (v) {
            this.value = [Math.min(v[0], 50), v[1]];
        };
        const report = runGeometry(comp);
        assert.equal(report.passed, false);
        assert.equal(report.textGeometry.unresolvedBounds.length, 2);
        assert.equal(parent.transform.position.writes, 0);
        assert.match(report.textGeometry.unresolvedBounds.join(' '), /has children/);
        assert.match(report.textGeometry.unresolvedBounds.join(' '), /original values restored/);
        assert.equal(reject.transform.position.value[0], 25);
    });

    test(tree + ' 9:16 uses asymmetric social margins; other portraits use generic margins', () => {
        for (const [w, h, target] of [[1080, 1920, 211], [1080, 1440, 108]]) {
            const comp = new CompItem('portrait', w, h, 1, 2, 30);
            const layer = comp.addText('headline', { position: [100, 50] });
            assert.equal(runGeometry(comp).passed, true);
            assert.equal(layer.transform.position.value[1], target);
        }
    });
}

test('canonical and distributed SDK files are identical', () => {
    for (const relative of [sdk, core + '/auto_polish_qa.jsx', core + '/design_tokens.json',
        core + '/SKILL.md', finishing, vertical, path.dirname(path.dirname(vertical)) + '/SKILL.md']) {
        const a = fs.readFileSync(path.join(repo, 'ae_studio_40dept', relative));
        const b = fs.readFileSync(path.join(repo, 'skills', relative));
        assert.deepEqual(a, b, relative);
    }
});
