// Node smoke test. No After Effects host, plug-ins or rendering required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const sdk = path.join(root, 'ae_studio_40dept');
const demo = path.join(root, 'examples/last-train');
const read = f => fs.readFileSync(f, 'utf8');
const core = path.join(sdk, '00-core-sdk-and-linter');
const paths = JSON.parse(read(path.join(core,'ae_studio_sdk.jsx')).match(/var deptFiles = (\{[^}]+\})/)[1]);
const tokens = JSON.parse(read(path.join(core, 'design_tokens.json')));
assert.equal(tokens.compDefaults.frameRate, 30);
assert.equal(Object.keys(paths).length, 45);
for (const rel of Object.values(paths)) {
  assert(fs.existsSync(path.join(sdk, rel)), rel);
}
const noop = () => {};
const prop = () => ({property: prop, addProperty: prop, setValue: noop, setValueAtTime: noop,
  setSpatialTangentsAtKey: noop, setInterpolationTypeAtKey: noop, numKeys: 0});
function makeComp(name, width, height, duration, fps) {
  return {name, width, height, duration, frameRate: fps,
    layers: {addShape: () => ({transform:{ position: prop() }, property:prop}),
      addSolid: () => ({property:prop}), addNull: () => ({property:prop})},
    markerProperty:prop()};
}
const S = {tokens, log:noop, safeColor:noop, safeSet:noop, setProp:noop,
  addEffect:noop, initProComp:makeComp, loadDept:noop};
const host = {AEStudio:S, MarkerValue:function(){}, Shape:function(){}};
for (const id of ['01','02','09','30','39']) {
  vm.runInNewContext(read(path.join(sdk,paths[id])), host, {filename:paths[id]});
}
const plan = JSON.parse(read(path.join(demo,'adaptation_plan.json')));
assert(S.Director.validatePlan(plan).ok);
assert(!S.Director.validatePlan({...plan,fps:60}).ok);
const beats = [0,1,2].map(n=>({id:n,startSec:n,endSec:n+1,role:'transition'}));
const check = S.Director.validatePlan({beats});
assert(check.ok && check.warnings.length);
assert(!S.Director.validatePlan({beats:[...beats,{startSec:2.5,endSec:4}]}).ok);
assert(!S.Director.validatePlan({beats:[{startSec:NaN,endSec:1}]}).ok);
assert.throws(()=>S.Director.applyBeatMarkers({duration:11},plan));
const comp = S.Vertical9x16.initVertical9x16Comp('test',12);
assert.equal(comp.frameRate,30);
S.Director.applyBeatMarkers(comp,plan);
for (const [width,height] of [[1920,1080],[1080,1920]]) {
  const fp = {format:{width,height,duration_sec:12,recommended_ae_fps:60}};
  const result = S.AutopsyCloner.scaffoldCompFromFingerprint(fp,'test');
  assert.equal(result.comp.frameRate,30);
  assert.equal(result.comp.width,width);
}
S.AudioSFX.placeSyncedSFXCues = (_,cues) => cues;
assert.equal(S.AudioSFX.syncTransitionBundle(comp,1,{riserPath:'r'})[0].leadFrames,7);
assert.equal(S.AudioSFX.syncTransitionBundle(comp,1,{riserPath:'r',leadFrames:0})[0].leadFrames,0);
const cues = S.AudioSFX.buildUISfxCueMap(comp,[{type:'bounce_peak',timeSec:1}],{sub_hit:'hit'});
assert.equal(Math.round(cues[0].timeSec*30),31);
const cuts = S.Camera.addBart2026Transition(comp,'split_invert_zoom',2,{});
assert.deepEqual(Array.from(cuts,c=>Math.round((c.outPoint-c.inPoint)*30)),[1,1,1]);

// Exercise the sample importer against a small mock, checking actual file paths.
const layers = [], markers = [];
const scene = makeComp('sample',1280,720,12,30);
scene.layers.add = () => {const l={property:prop};layers.push(l);return l;};
scene.markerProperty.setValueAtTime = time => markers.push(Math.round(time*30));
scene.openInViewer = noop;
const sample = {File:function(f){this.exists=fs.existsSync(f);this.parent={fsName:demo};},
  $:{fileName:path.join(demo,'build.jsx')},MarkerValue:host.MarkerValue,KeyframeInterpolationType:{LINEAR:1},
  ImportOptions:function(){},app:{beginUndoGroup:noop,endUndoGroup:noop,project:{
    importFile:()=>({width:120,height:120}),items:{addFolder:()=>({}),addComp:(...args)=>{
      assert.deepEqual(args.slice(1),[1280,720,1,12,30]);return scene;
    }}}}};
const tracks = read(path.join(demo,'tracks.jsxinc'));
vm.runInNewContext(read(path.join(demo,'build.jsx')).replace('#include "tracks.jsxinc"',tracks),sample);
assert.equal(layers.length,11);
assert.deepEqual(markers,[0,78,90,135,161,312]);
assert.equal(layers.find(l=>l.name==='station').outPoint,3);
assert.equal(layers.find(l=>l.name==='dusk').inPoint,3);
console.log('SDK paths, editorial timing, audio, transitions, 30 fps masters and sample import OK (mock AE).');
