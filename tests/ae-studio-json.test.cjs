'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const test=require('node:test'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=rel=>fs.readFileSync(path.join(root,rel),'utf8');
const core='00-core-sdk-and-linter';
const sdk=read('ae_studio_40dept/'+core+'/ae_studio_sdk.jsx');
assert.equal(sdk,read('skills/'+core+'/ae_studio_sdk.jsx'));
const i=sdk.indexOf('    function parseJSON(str) {');
const j=sdk.indexOf('    function readTextFile(',i);
assert.ok(i>=0&&j>i);
const pure=sdk.slice(i,j);
assert.doesNotMatch(pure,/\beval\s*\(/);
const box=vm.runInNewContext(pure+'\n({parseJSON:parseJSON,stringifyJSON:stringifyJSON})',{});
const parse=box.parseJSON;
const fixture={
  schema:'AE_STUDIO_40DEPT_STYLE_FINGERPRINT_V1',
  source_video:'relative/artist reference 01.mp4',
  format:{width:1080,height:1920,aspect:'9:16',source_fps:23.976,recommended_ae_fps:60,requested_ae_fps:60,duration_sec:12.75},
  visual_dna:{polarity:'dark_obsidian',cut_timestamps:[0,2.7,6.25,9.51],curated_accent_token:'violet'},
  recommended_departments:['00','01','02','30'],router_reference:'00-core-sdk-and-linter/MASTER_ROUTER.md'
};
test('shipped tokens and adaptation schema read as strict data',()=>{
 for(const file of ['ae_studio_40dept/'+core+'/design_tokens.json','ae_studio_40dept/01-director-pacing-story/adaptation_plan.schema.json']){
  const input=read(file);
  assert.equal(JSON.stringify(parse(input)),JSON.stringify(JSON.parse(input)));
  assert.equal(JSON.stringify(parse('\ufeff'+input)),JSON.stringify(JSON.parse(input)));
 }
});
test('Dept 39 fingerprint data, numerics and Unicode round-trip',()=>{
 for(const x of [fixture,[],null,0,true,false,-123.5,{note:'A / café 漢字 🐈', line:'Line1\r\nLine2\tTab\\Quote"'}]){
  if(typeof x==='object'&&x!==null&&!Array.isArray(x)){
   // Parse into the same ExtendScript-like realm, as production does.
   const text=box.stringifyJSON(parse(JSON.stringify(x)));
   assert.deepEqual(JSON.parse(text),x);
   assert.equal(JSON.stringify(parse(text)),JSON.stringify(x));
  } else assert.equal(JSON.stringify(parse(JSON.stringify(x))),JSON.stringify(x));
 }
});
test('strict grammar rejects benign malformed data without evaluation',()=>{
 for(const input of ['{','[1,]','{"x":}','{"x":1,}','01','1.','true false','{ x: 1 }','"\\q"','"\\u00G1"','"line\nbreak"','1e999','['.repeat(130)+']'.repeat(130)])
  assert.throws(()=>parse(input),/Invalid JSON/,input);
 assert.equal(parse(''),null);
});
