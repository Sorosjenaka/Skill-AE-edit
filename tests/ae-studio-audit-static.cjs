'use strict';
// Static-only worktree acceptance gate. Repo source never evaluated.
const fs=require('node:fs'),p=require('node:path'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const root=fs.realpathSync(process.argv[2]||'repo');
const partial=process.argv.includes('--partial');
function acorn(){
 try{return require('acorn');}
 catch(e){const m={exports:{}};new Function('module','exports',process.binding('natives')['internal/deps/acorn/acorn/dist/acorn'])(m,m.exports);return m.exports;}
}
const parse=acorn();
const err=[], notes=[];
const check=(label,fn)=>{try{fn();notes.push({label,result:'pass'});}catch(e){err.push(label+': '+e.message);notes.push({label,result:'fail'});}};
const codeDirs=['ae_studio_40dept','skills'];
const relative=Object.fromEntries(codeDirs.map(track=>[track,fs.readdirSync(p.join(root,track),{withFileTypes:true}).filter(e=>e.isDirectory()&&/^\d{2,}-/.test(e.name)).map(x=>x.name).sort()]));
const expected=Array.from({length:85},(_,i)=>String(i).padStart(2,'0'));
const id=s=>s.split('-')[0];
const exists=f=>fs.existsSync(p.join(root,f));
const read=f=>fs.readFileSync(p.join(root,f),'utf8');
const safeFile=f=>{const abs=fs.realpathSync(p.join(root,f));if(!abs.startsWith(root+p.sep))throw Error('File leaves checkout: '+f);return fs.readFileSync(abs);};
const list=(sub)=>{
 const answer=[];
 for(const e of fs.readdirSync(p.join(root,sub),{withFileTypes:true})){
  const f=sub+'/'+e.name;if(e.isDirectory())answer.push(...list(f));else if(e.isFile())answer.push(f);
 }return answer;
};
let files=[], jsxCount=0, docsCount=0;
const sk=relative.skills, sds=relative.ae_studio_40dept;
check('Numbered department coverage',()=>{
 assert.deepEqual(sk.map(id).filter(i=>Number(i)<=84),expected);
 assert.deepEqual(sds.map(id).filter(i=>Number(i)<=84),expected.filter(i=>Number(i)<=39||Number(i)>=80));
});
check('Every legacy numbered skill has an entry',()=>{
 const missing=sk.filter(d=>!exists('skills/'+d+'/SKILL.md')); assert.equal(missing.length,0,missing.join(', '));
});
files=codeDirs.flatMap(track=>relative[track].flatMap(d=>list(track+'/'+d)));
check('Every numbered JSX parses as ES3',()=>{
 const xs=files.filter(f=>/\.jsx(?:inc)?$/.test(f)),broken=[];jsxCount=xs.length;
 for(const f of xs){
  const scrub=read(f).replace(/^\ufeff/,' ').replace(/^\s*#(?:target(?:engine)?|include|strict)\b[^\r\n]*/gm,s=>s.replace(/[^\r\n]/g,' '));
  try{parse.parse(scrub,{ecmaVersion:3,allowReserved:true,locations:true});}catch(e){broken.push(f+': '+e.message);}
 }
 assert.equal(broken.length,0,broken.join('; '));
});
check('Mirrored numbered JSX, Python, SKILL.md and config are byte-identical',()=>{
 const canonical=files.filter(f=>f.startsWith('ae_studio_40dept/')&&/\.(?:jsx(?:inc)?|json|py)$|\/SKILL\.md$/.test(f));
 const diff=[];
 for(const f of canonical){
  const mirror=f.replace(/^ae_studio_40dept\//,'skills/');
  if(!exists(mirror)||!safeFile(f).equals(safeFile(mirror)))diff.push(f);
 }
 assert.equal(diff.length,0,diff.join(', '));
});
check('SDK loader mapped paths exist and all legacy loaders are registered',()=>{
 const sdk=read('ae_studio_40dept/00-core-sdk-and-linter/ae_studio_sdk.jsx');
 const rows=[...sdk.matchAll(/^\s*"((?:00-qa|[0-9]{2,}))":\s*"([^"]+\.jsx)"/gm)];
 const keys=new Set(rows.map(m=>m[1]));
 const missing=expected.filter(i=>(Number(i)<=39||Number(i)>=80)&&!keys.has(i==='00'?'00-qa':i));
 assert.equal(missing.length,0,missing.join(', '));
 assert.equal(rows.filter(m=>!exists('ae_studio_40dept/'+m[2])).length,0);
});
let invalidDocs=[];
check('All SKILL.md YAML headers and numbered Python AST parse',()=>{
 const direct=fs.readdirSync(p.join(root,'skills'),{withFileTypes:true}).filter(e=>e.isDirectory()&&exists('skills/'+e.name+'/SKILL.md')).map(e=>'skills/'+e.name+'/SKILL.md');
 const py=files.filter(f=>f.endsWith('.py'));docsCount=direct.length;
 const snippet=[
  'import ast, json, re, sys, yaml', 'from pathlib import Path',
  'root=Path(sys.argv[1]); data=json.loads(sys.stdin.read()); out={"invalidDocs":[],"invalidPython":[]}',
  'for f in data["docs"]:',
  '  txt=(root/f).read_text(encoding="utf-8-sig")',
  '  try:',
  '    m=re.match(r"^---[ \\t]*\\n(.*?)\\n---[ \\t]*(?:\\n|$)",txt,re.S)',
  '    if not m or not isinstance(yaml.safe_load(m.group(1)),dict): raise ValueError("No YAML mapping")',
  '  except Exception as e: out["invalidDocs"].append([f,str(e)])',
  'for f in data["python"]:',
  '  try: ast.parse((root/f).read_text(encoding="utf-8-sig"),filename=f)',
  '  except Exception as e: out["invalidPython"].append([f,str(e)])',
  'print(json.dumps(out))',
 ].join('\n');
 const r=spawnSync('python3',['-c',snippet,root],{input:JSON.stringify({docs:direct,python:py}),encoding:'utf8'});
 assert.equal(r.status,0,r.stderr);const results=JSON.parse(r.stdout);invalidDocs=results.invalidDocs;
 assert.equal(results.invalidPython.length,0,JSON.stringify(results.invalidPython));
 const allowed=new Set(['bart-vfx-ae2026-mastery','low-poly','manga-excalidraw-classroom-explainer-fx','pvium-midnight-drama-optimum-ae2026-fx','real-sfx','sonduckfilm-ae2026-mastery']);
 const invalid=partial?invalidDocs.filter(([f])=>!allowed.has(f.split('/')[1])):invalidDocs;
 assert.equal(invalid.length,0,JSON.stringify(invalid));
});
check('Dept 07/28 additive APIs are available in both tracks',()=>{
 const tests={
  '07-backgrounds-textures-lighting/backgrounds_textures_lighting.jsx':['S.Backdrop.addResourceBoyTexture'],
  '28-vfx-optics-chromatic-distortion/scripts/vfx_optics_chromatic.jsx':['S.OpticsDistort.findQCA3MatchName','S.OpticsDistort.addChromaticAberrationAuto'],
 };
 for(const track of codeDirs)for(const [rel,names] of Object.entries(tests))for(const n of names)assert.ok(read(track+'/'+rel).includes(n+' = function'),n);
});
check('Dept 39 uses explicit requested FPS without legacy automatic fallback',()=>{
 const rel='ae_studio_40dept/39-style-autopsy-cloner-engine/scripts/';
 const j=read(rel+'style_autopsy_cloner.jsx'), py=read(rel+'autopsy_style_fingerprint.py');
 assert.match(j,/o\.frameRate\s*!==\s*undefined[^;]*fmt\.requested_ae_fps/);
 assert.match(j,/\?\s*30\s*:\s*Number\(requested\)/);
 assert.match(j,/projectFps\s*!==\s*30\s*&&\s*projectFps\s*!==\s*60/);
 assert.match(j,/\{\s*frameRate:\s*projectFps\s*\}/);
 assert.match(j,/fmt\.duration_sec,\s*projectFps/);
 assert.doesNotMatch(j,/fmt\.recommended_ae_fps/);
 assert.match(py,/choices=\(30,\s*60\)/);
 assert.match(py,/"recommended_ae_fps": args.fps if args.fps is not None else 30/);
 assert.match(py,/if args\.fps is not None:\s+result\["format"\]\["requested_ae_fps"\]\s*=\s*args\.fps/);
});
if(!partial)check('Core 30 default + 60 opt-in contract referenced in runtime and QA',()=>{
 const base='ae_studio_40dept/00-core-sdk-and-linter/';
 const t=JSON.parse(read(base+'design_tokens.json')), sdk=read(base+'ae_studio_sdk.jsx');
 const qa=read(base+'auto_polish_qa.jsx');
 assert.equal(t.compDefaults.frameRate,30);
 assert.equal(t.compDefaults.bitsPerChannel,16);
 assert.equal(t.outputPresets?.studio60?.frameRate,60,'tokens must expose studio60 at 60 fps');
 assert.match(sdk,/function resolveOutputFrameRate\(/,'runtime must resolve token presets');
 assert.match(sdk,/function rememberOutputFrameRate\(/,'runtime must retain explicit comp intent');
 assert.match(qa,/resolveOutputFrameRate\(o\.frameRate, o\.outputPreset, comp\)/,'QA must resolve using current comp metadata');
 assert.doesNotMatch(read('ae_studio_40dept/30-vertical-shorts-reels-9x16/scripts/vertical_9x16_engine.jsx'),/o\.frameRate\s*\|\|\s*60/);
});
console.log(JSON.stringify({scope:'static-only',partial,jsxCount,docsCount,unresolvedKnownYaml:invalidDocs.map(x=>x[0]),checks:notes,errors:err,native:'not run'},null,2));
if(err.length)process.exitCode=1;
