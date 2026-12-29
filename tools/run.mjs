import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {join, resolve} from 'node:path';
import fs from 'node:fs';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const repo=fileURLToPath(new URL('../',import.meta.url));
const action=process.argv[2];
assert(['test','build','bake','props'].includes(action),'Use npm test, npm run build, npm run bake or npm run props.');
const test=action==='test';
const wd=test?fs.mkdtempSync(join(tmpdir(),'princeton-walk-')):repo;
const site='site/downtown', models=site+'/models/';
const bytes=path=>fs.readFileSync(join(wd,path));
const read=path=>JSON.parse(bytes(path));
const hash=data=>createHash('sha256').update(data).digest('hex');
const json=(path,data)=>fs.writeFileSync(join(wd,path),JSON.stringify(data,null,2)+'\n');
const summary={};
function run(exe,args,cwd='.',quiet=false) {
  const result=spawnSync(exe,args,{cwd:join(wd,cwd),encoding:'utf8',maxBuffer:4*1024*1024});
  if(result.error)throw result.error;
  if(!quiet||result.status!==0) {
    process.stdout.write(result.stdout.split('\n').filter(l=>l&&!l.startsWith('{"')).join('\n')+'\n');
  }
  if(result.stderr)process.stderr.write(result.stderr);
  if(result.status!==0)throw Error(args.join(' ')+' failed');
  return result.stdout;
}
const script=(file,dir='.')=>run(process.execPath,[join(wd,'tools',file+'.mjs')],dir);
const blender=file=>run(process.env.BLENDER_PYTHON||join(repo,'.venv',process.platform==='win32'?'Scripts/python.exe':'bin/python'),['-u',file+'.py'],'tools/scene');
const stamp='site/downtown/models/bake.json';
const generated=[
  'evidence/README.md','evidence/route.svg','evidence/checks.json',site+'/town.json',site+'/directory.json',
  site+'/coverage.json',site+'/survey/frontages.json',site+'/survey/observations.json',site+'/survey/ground.json'
];
// Keep one small buffer live while verifying the exported town.
function meshHash() {
  const file=fs.openSync(join(wd,'workbench/townmesh.bin'),'r');
  const buffer=Buffer.allocUnsafe(1024*1024),sum=createHash('sha256');
  try {
    for(let n;(n=fs.readSync(file,buffer))>0;)sum.update(buffer.subarray(0,n));
    return sum.digest('hex');
  } finally { fs.closeSync(file); }
}
function checkBake() {
  const objects=read('workbench/objects.json');
  const pairs=objects.map(([name,n])=>[name,n]);
  assert.deepEqual(read(models+'map.json'),pairs,'Outdated mesh catalog. Run npm run bake');
  const ao=bytes(models+'map.ao');
  assert.equal(ao.length,objects.reduce((sum,[,n])=>sum+n,0),'Shading length mismatch');
  // Compare positions and indices as well as counts. A wall may move without adding vertices.
  const signature={mesh:meshHash(),occlusion:hash(ao),catalog:hash(bytes(models+'map.json')),baker:hash(bytes('tools/scene/shading.py'))};
  if(action==='bake')json(stamp,signature);
  else assert.deepEqual(read(stamp),signature,'Stale shading or changed geometry. Run npm run bake');
  summary.bakedLayers=pairs.length;
  summary.bakedVertices=ao.length;
  summary.bakedTriangles=objects.reduce((sum,[,,k])=>sum+k/3,0);
}
function main(){
  if(test)for(const path of ['package.json','site','tools','evidence']) {
    fs.cpSync(join(repo,path),join(wd,path),{recursive:true,filter:p=>!p.endsWith('__pycache__')});
  }
  fs.mkdirSync(join(wd,'workbench'),{recursive:true});
  for(const dir of [site,'tools','tools/scene','tools/survey']) {
    for(const name of fs.readdirSync(join(wd,dir)))if(/\.m?js$/.test(name))run(process.execPath,['--check',join(wd,dir,name)],'.',true);
  }
  if(test)run(process.execPath,['--test','tools/review-gaps.test.mjs']);
  script('records');
  script('survey/compile','tools/survey');
  if(action==='props')for(const name of ['streetscape','people'])blender(name);
  for(const file of ['survey/walking-check','survey/rider-check','survey/traffic-check','scene/verify','survey/checkshops',
    'survey/inn-check','survey/surfaces','survey/coverage-check','survey/loop','scene/export']){
    const out=script(file,site);
    if(file==='survey/inn-check'){
      const report=JSON.parse(out.split('\n').find(l=>l.startsWith('{"area"')));
      summary.innMaxPixels=Object.fromEntries(Object.entries(report.frames).map(([k,v])=>[k,v.max]));
      summary.innLimitPixels=report.limitPx;
    }
  }
  const assets=script('assets');
  Object.assign(summary,JSON.parse(assets.split('\n').find(l=>l.startsWith('{'))));
  const propsFiles=['tools/scene/streetscape.py','tools/scene/people.py',
    ...['street.bin','street.json','pedestrians.bin','pedestrians.json'].map(name=>models+name)];
  const props=Object.fromEntries(propsFiles.map(name=>[name,hash(bytes(name))]));
  if(action==='props')json(models+'props.json',props);
  else if(action!=='build')assert.deepEqual(read(models+'props.json'),props,'Regenerate changed props with npm run props');
  if(action==='bake')blender('shading');
  if(action!=='build')checkBake();
  else {
    // Preview can be built prior to baking. Count the new geometry without blessing the previous shading.
    const objects=read('workbench/objects.json');
    summary.bakedLayers=objects.length;
    summary.bakedVertices=objects.reduce((s,[,n])=>s+n,0);
    summary.bakedTriangles=objects.reduce((s,[,,n])=>s+n/3,0);
  }
  const {tested,spacing,unsupported,samples,failed}=read(site+'/survey/ground.json');
  Object.assign(summary,{tested,spacing,unsupported,samples,failed});
  json('evidence/checks.json',summary);
  if(test){
    const stale=generated.filter(p=>!fs.existsSync(join(repo,p))||!bytes(p).equals(fs.readFileSync(join(repo,p))));
    assert(!stale.length,'Run npm run build and include the regenerated files: '+stale.join(', '));
  }
  console.log(action==='build'?'Generated the review and site data. Run npm test to verify the lighting.':'Passed all checks, including the mesh and lighting fingerprints.');
}
try{main()}finally{if(test)fs.rmSync(wd,{recursive:true,force:true})}
