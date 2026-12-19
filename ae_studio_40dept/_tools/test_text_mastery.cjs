// Static ES3 parsing and host-independent entry point contracts. No AE, UI or rendering.
"use strict";
const assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
let parser;
try { parser = require("acorn"); } catch (_) { parser = require("internal/deps/acorn/acorn/dist/acorn"); } // node --expose-internals
const root = path.resolve(__dirname, "../..");
const modules = [
  "15-font-styling-editorial-pairing/scripts/font_styling_editorial.jsx",
  "03-typography-kinetic-text/typography_kinetic_text.jsx",
  "20-logo-2d-to-3d-extrusion/scripts/logo_2d_to_3d_extrusion.jsx"
];
const app = { fonts: {}, project: { items: { created: [], addComp(name,w,h,pa,dur,rate) {
  const comp = makeComp(w,h,dur,rate,pa); this.created.push(comp);
  comp.remove = () => this.created.splice(this.created.indexOf(comp),1);
  return comp;
} } } };
const S = { safeColor: () => [0.2,0.4,0.6], applyStudioEase: p => { p.eased = true; } };
for (const rel of modules) {
  const buf = fs.readFileSync(path.join(root,"ae_studio_40dept",rel));
  assert.deepEqual(buf, fs.readFileSync(path.join(root,"skills",rel)), "mirror: " + rel);
  parser.parse(String(buf), {ecmaVersion:3});
  vm.runInNewContext(String(buf), {AEStudio:S,app,AutoKernType:{OPTICAL_KERN:3},ParagraphJustification:{CENTER_JUSTIFY:1,LEFT_JUSTIFY:0}});
}
function property(value) {
  return {value, keys:[], canSetExpression:true, expressionEnabled:false, expressionError:"",
    setValue(v) {this.value = v;}, setValueAtTime(t,v){this.keys.push([t,v]);},
    set expression(expr){ parser.parse(expr,{ecmaVersion:3}); this.code=expr; this.expressionEnabled=true; }
  };
}
function group(def={}, factories={}) {
  return {def, children:[], property(id) {
      if(typeof id==="number") return this.children[id-1];
      return def[id] || this.children.find(c => c.name===id || c.matchName===id);
    }, canAddProperty(id) {return typeof factories[id]==="function" && failAdd!==id;},
    addProperty(id) {
      assert(this.canAddProperty(id),"unsupported: "+id); const c=factories[id]();
      c.matchName=c.name=id; this.children.push(c); return c;
    }
  };
}
let failAdd="";
function vectorRoot() {
  return group({},{"ADBE Vector Group":()=>group({"ADBE Vectors Group":group({},{
    "ADBE Vector Shape - Group":()=>group({"ADBE Vector Shape":property(null)}),
    "ADBE Vector Graphic - Fill":()=>group({"ADBE Vector Fill Rule":property(1),"ADBE Vector Fill Color":property([0,0,0,1])}),
    "ADBE Vector Filter - Repeater":()=>group({"ADBE Vector Repeater Copies":property(3),
      "ADBE Vector Repeater Transform":group({"ADBE Vector Repeater Position":property([100,0])})})
  })})});
}
function effect() {const g=group();g.children.push(property(0));return g;}
function makeComp(width=800,height=600,duration=3,frameRate=30,pixelAspect=1) {
  const comp = {width,height,duration,frameRate,frameDuration:1/frameRate,pixelAspect,stack:[]};
  function layer(txt, source) {
    const effects = group({},{"ADBE Slider Control":effect,"ADBE Layer Control":effect});
    const doc = property({text:txt,resetCharStyle(){},resetParagraphStyle(){}});
    const vg = vectorRoot(), layer = {
      transform:{anchorPoint:property([0,0]),position:property([0,0]),scale:property([100,100])},
      get index(){return comp.stack.indexOf(this)+1;}, doc,
      property:id=>({"ADBE Effect Parade":effects,"ADBE Text Properties":group({"ADBE Text Document":doc}),"ADBE Root Vectors Group":vg}[id]),
      sourceRectAtTime:()=>({left:-6,top:-9,width:12,height:10}),
      remove(){comp.stack.splice(comp.stack.indexOf(this),1);}, source
    };
    comp.stack.unshift(layer); return layer;
  }
  comp.layers={addText:t=>layer(t), addShape:()=>layer(null), add:src=>layer(null,src)};
  return comp;
}
function evaluate(p, context) { return vm.runInNewContext(p.code, context); }
const plain = x=>JSON.parse(JSON.stringify(x));
const assertNum = (got,want)=>assert(Math.abs(got-want)<1e-7,got+" != "+want);
const face=n=>({postScriptName:n,isSubstitute:false});
const regular=face("Lead-PS"), italic=face("Accent-PS"), mono=face("Mono-PS"), missing={postScriptName:"Gone",isSubstitute:true};
const F=S.FontStyling, T=S.Typography, L=S.Logo3D;
assert.throws(()=>F.fontInventory(),/After Effects 24/);
app.fonts.allFonts=[[missing,regular],[italic,mono]];
assert.deepEqual(plain(F.fontInventory()).map(f=>f.postScriptName),["Lead-PS","Accent-PS","Mono-PS"]);
assert.equal(F.resolveInstalledFont(["Gone","Lead-PS"]),regular);
assert.throws(()=>F.resolveInstalledFont("Gone"),/No installed/);
assert.throws(()=>F.resolveInstalledFont("Lead-PS",[regular,face("Lead-PS")]),/Duplicate/);
const master=makeComp(), prior=master.layers.addShape(); prior.name="Existing layer";
const alt={sansBold:["Gone","Lead-PS"],serifItalic:"Accent-PS"};
assert.throws(()=>F.createEditorialPairedHeadline(master,[{text:"A"}],{}),/No installed/);
assert.throws(()=>F.createWeightContrastLockup(master,"A","B",{}),/No installed/);
assert.throws(()=>F.createLiveOpticalPair(master,"A","B",{fonts:alt,gapPx:NaN}),/gapPx/);
assert.throws(()=>F.createLiveOpticalPair(master,"A","B\nC",{fonts:alt}),/single-line/);
assert.equal(master.stack.length,1);
failAdd="ADBE Layer Control";
assert.throws(()=>F.createLiveOpticalPair(master,"A","B",{fonts:alt}),/Layer Control/);
assert.equal(master.stack.length,1);
failAdd="";
const pair=F.createLiveOpticalPair(master,"Build","quietly",{fonts:alt,gapPx:8,maxWidthPx:115,accentBaselinePx:-3});
assert.equal(pair.lead.doc.value.autoKernType,3); assert.equal(pair.lead.doc.value.fontObject,regular); assert.equal(pair.accent.doc.value.fontObject,italic);
const rects=[{left:-5,width:78},{left:3,width:54}];
const lookup = {effect:n => () => {
  const v=pair.controller.property("ADBE Effect Parade").property(n).property(1).value;
  if(n==="Lead run" || n==="Accent run") return {sourceRectAtTime:()=>rects[master.stack[v-1]===pair.lead?0:1]};
  return v;
}};
function checkPair() {
  const cx={parent:lookup,thisLayer:lookup,time:0};
  const left=evaluate(pair.lead.transform.position,cx),right=evaluate(pair.accent.transform.position,cx);
  const a=left[0]+rects[0].left,b=right[0]+rects[1].left;
  assertNum(b-a-rects[0].width,8); assertNum(a+b+rects[1].width,0); assert.equal(right[1],-3);
  assertNum(evaluate(pair.controller.transform.scale,cx)[0],100*Math.min(1,115/(rects[0].width+8+rects[1].width)));
}
checkPair(); rects[0].width=168;checkPair(); // reflow on an edit, including italic ink overhang
assert.throws(()=>T.planDigitReels(0,121),/120/); assert.throws(()=>T.planDigitReels(0,1,1.2),/integer/);
assert.throws(()=>T.planDigitReels(-1,2),/from/); assert.throws(()=>T.planDigitReels(0,Infinity),/to/);
assert.deepEqual(plain(T.planDigitReels(98,101,3)).map(s=>s.text),["0\r1","9\r0","8\r9\r0\r1"]);
assert.deepEqual(plain(T.planDigitReels(100,99,3)).map(s=>s.text),["0\r1","9\r0","9\r0"]);
assert.deepEqual(plain(T.planDigitReels(0,0,3)).map(s=>s.text),["0","0","0"]);
const before=master.stack.length;
assert.throws(()=>T.createRollingDigits(master,{fonts:"Gone"}),/No installed/);
assert.throws(()=>T.createRollingDigits(master,{fonts:"Mono-PS",inPoint:2.99}),/rollSec/);
assert.equal(app.project.items.created.length,0);assert.equal(master.stack.length,before);
failAdd="ADBE Slider Control";assert.throws(()=>T.createRollingDigits(master,{fonts:"Mono-PS"}),/Slider Control/);failAdd="";
assert.equal(app.project.items.created.length,0);
for(const [from,to] of [[98,101],[101,98],[9999,10001],[8,8],[0,120]]) {
  const rig=T.createRollingDigits(master,{from,to,fonts:["Mono-PS"],inPoint:0.3,outPoint:2.6,rollSec:1.2});
  assert.equal(rig.preComp.frameRate,master.frameRate);assert.equal(rig.progress.eased,true);
  assert.deepEqual(rig.progress.keys,[[0,0],[1.2,100]]);
  assert.equal(rig.hostLayer.inPoint,0.3);assert.equal(rig.hostLayer.outPoint,2.6);
  for (let q=Math.min(from,to);q<=Math.max(from,to);q+=0.25) {
    const u=from===to?0:100*(q-from)/(to-from);
    const columns=T.planDigitReels(from,to);
    rig.strips.forEach((l,i)=>{
      const P=columns[i].place, digitLine=evaluate(l.transform.position,{parent:{effect:()=>()=>u},value:l.transform.position.value});
      const row=(l.transform.position.value[1]-digitLine[1])/rig.preComp.height;
      const absolute=row+columns[i].first;
      const base=Math.floor(q/P);
      assertNum(absolute,base+(q%P>P-1?q%P-(P-1):0));
      if(Number.isInteger(q)) assert.equal(l.doc.value.text.split("\r")[Math.round(row)],String(base%10));
    });
  }
}
const outline={closed:true,vertices:[[0,0],[30,0],[15,25]]};
const beforeVec=master.stack.length;
assert.throws(()=>L.createVectorRepeaterDepth(master,[{...outline,closed:false}]),/closed/);
assert.throws(()=>L.createVectorRepeaterDepth(master,[outline],{depthX:NaN}),/depthX/);
failAdd="ADBE Vector Filter - Repeater";assert.throws(()=>L.createVectorRepeaterDepth(master,[outline]),/Repeater/);failAdd="";
assert.equal(master.stack.length,beforeVec);
const v=L.createVectorRepeaterDepth(master,[outline,outline],{copies:13,depthX:18,depthY:-6});
const faceG=v.face.property("ADBE Vectors Group"),side=v.sidewalls.property("ADBE Vectors Group");
const getP=(group,idx)=>group.property("Contour "+idx).property("ADBE Vector Shape");
const rot=side.property("ADBE Vector Filter - Repeater");
assert.equal(rot.property("ADBE Vector Repeater Copies").value,13);
assert.deepEqual(plain(rot.property("ADBE Vector Repeater Transform").property("ADBE Vector Repeater Position").value),[1.5,-0.5]);
assert.equal(faceG.property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Rule").value,2);
assert.equal(getP(faceG,1).value,outline);
const shapeLayer={content(name){assert.equal(name,"Face");return {content(n){return {path:faceG.property(n).property("ADBE Vector Shape").value};}};}};
assert.equal(evaluate(getP(side,2),{thisLayer:shapeLayer}),outline);
assert.equal(master.stack.at(-1),prior);assert.equal(prior.name,"Existing layer");
console.log("PASS: three mirrored ES3 modules; inventory and duplicate/substitute guard; optical reflow; ascending, descending and static reels; linked compound repeater; rollback and input guards. Host mocks only.");
