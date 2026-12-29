import fs from 'node:fs';
import assert from 'node:assert/strict';
import {resolve,dirname,sep} from 'node:path';
import {briefs} from './brief.mjs';
import {baselineSize,checkReviewIndex} from './review-index.mjs';
const read=path=>JSON.parse(fs.readFileSync(path));
const town=read('site/downtown/town.json'), areas=read('site/downtown/coverage.json').areas;
const shops=read('site/downtown/directory.json');
const street='site/streets/',model='site/downtown/models/';
const root=resolve('site')+sep;
const local=file=>{
  assert(fs.realpathSync(file).startsWith(root) && fs.statSync(file).size>0,'Missing local asset '+file);
};
const refs=new Set();
const tasks=briefs(8790);
checkReviewIndex(areas);
assert.deepEqual(tasks.map(a=>a.id),areas.map(a=>a.id),'Review briefs must match the map order');
for(const [i,task] of tasks.entries()){
  const area=areas[i];
  const {nextReview,...record}=read(task.record);
  assert.equal(nextReview,task.nextReview);
  assert.deepEqual(record,area,'Stale runtime section '+area.id);
  for(const file of task.scene)local(file);
  for(const photo of task.photos)local(photo.path);
  assert.deepEqual(task.overlaps,areas.filter(a=>a.id!==area.id&&a.files.some(f=>area.files.includes(f))).map(a=>a.id));
  assert.equal(task.views.length,2);
  for(const [index,view] of task.views.entries()){
    assert.equal(view.model,'http://127.0.0.1:8790/downtown/?review='+area.id+(index?'&reverse=1':''));
    assert.equal(view.reference,area.pair[index].url);
    assert.equal(view.direction,area.pair[index].dir);
    assert.deepEqual(view.pose,area.pair[index].pose);
    assert.equal(view.horizontalFov,area.pair[index].horizontalFov??88);
    assert.equal(view.date,area.pair[index].date);
    assert.equal(view.observation,area.pair[index].observation);
  }
}
console.log('Checked section briefs, shared files, local photos and paired review URLs.');
for(const [lens,photos] of Object.entries(town.photos)){
  for(const [,,,index,id,date,source=lens] of photos){
    const key=source+index;
    if(source!==lens){
      assert(town.photos[source]?.some(r=>r[3]===index&&r[4]===id&&r[5]===date),'Missing shared frame '+key);
      continue;
    }
    assert(town.seq[lens]&&date&&!refs.has(key),'Duplicate or undated frame '+key);
    refs.add(key);
    local(street+'img/'+key+'.jpg');
    local(street+'depth/'+key+'.png');
  }
}
const patches=read(street+'surfaces/sources.json'), crops=read('evidence/patches.json');
assert.deepEqual(Object.keys(crops).sort(),Object.keys(patches).sort(),'Check source records for texture changes');
assert(!fs.existsSync('site/downtown/survey/lindt-reference.png'),'Local comparison image excluded from this distribution');
for(const [name,key]of Object.entries(patches)){
  local(street+'surfaces/'+name+'.webp');
  const crop=crops[name];
  assert(crop.corners.length===8&&crop.corners.every(Number.isFinite)&&crop.width>0&&crop.height>0,name);
  assert(crop.frame===key && refs.has(key),'Missing or stale patch source '+key);
}
for(const p of town.survey.photos)local('site/downtown/survey/'+p.key+'.jpg');
for(const a of areas){
  for(const photo of a.photos){
    local('site/downtown/'+photo.src);
    const id=photo.src.split('/').at(-1).split('.')[0];
    assert(photo.date&&photo.label&&photo.source==='https://kartaview.org/details/'+town.seq[id[0]]+'/'+id.slice(1),'Check capture '+id);
    assert.match(photo.source,/^https:\/\/kartaview\.org\/details\//);
  }
  for(const p of a.pair){
    const ref=new URL(p.url);
    const compass={North:340,South:160,West:250,East:70};
    const diagonal={Northeast:45,Southeast:135,Southwest:225,Northwest:315};
    // North is 340° on the rectified grid. The original stations stay
    // cardinal. A diagonal side street can also use its geographical
    // compass label (Stockton faces northeast and southwest).
    const bearing=(Math.round(340-p.pose[2]*180/Math.PI)%360+360)%360;
    const heading=Number(ref.searchParams.get('heading'));
    assert(ref.searchParams.has('heading'));
    assert.equal(heading,bearing,a.id+' link and model bearing');
    if(areas.indexOf(a)<17)assert.equal(heading,compass[p.dir],a.id+' original bearing');
    const cardinal=Object.hasOwn(compass,p.dir);
    const center=cardinal?compass[p.dir]:diagonal[p.dir];
    assert(Math.abs((bearing-center+540)%360-180)<=(cardinal?45:22.5),a.id+' direction label');
    assert(Math.abs(p.pose[3])<Math.PI/2 && p.date && p.observation.trim().length);
  }
  assert.notEqual(a.pair[0].dir,a.pair[1].dir);
}
for(const file of ['site/index.html','site/downtown/index.html','site/downtown/sources.html','site/streets/sources.html']){
  for(const [,link] of fs.readFileSync(file,'utf8').replace(/<script\b([^>]*)>[\s\S]*?<\/script>/g,'<script$1>').matchAll(/(?:src|href)="([^"]+)"/g)){
    if(/^(https?:|data:|#)/.test(link))continue;
    const path=decodeURIComponent(link.split(/[?#]/)[0]);
    local(resolve(dirname(file),path+(path.endsWith('/')?'index.html':'')));
  }
}
for(const family of ['street','pedestrians']){
  const data=fs.readFileSync(model+family+'.bin');
  let end=0;
  for(const [offset,count,indices] of Object.values(read(model+family+'.json'))){
    assert.equal(offset,end);
    end+=48*count+indices*4;
    assert(end<=data.length && indices%3===0);
    for(let i=offset+48*count;i<end;i+=4)assert(data.readUInt32LE(i)<count,family+' invalid index');
  }
  assert.equal(data.length,end);
}
assert(shops.length>=57 && areas.length>=baselineSize && refs.size>=362,'Baseline coverage lost');
const originalShops=read('evidence/network/original-shops.json');
assert.equal(originalShops.length,57);
for(const name of originalShops){
  const matches=shops.filter(s=>s.name===name||s.aliases?.includes(name));
  assert.equal(matches.length,1,'Missing or ambiguous original destination '+name);
}
const result={sections:areas.length,directions:areas.length*2,shops:shops.length,photoPairs:refs.size,
  patches:Object.keys(patches).length,localReviewLinks:areas.reduce((n,a)=>n+a.photos.length,0)};
console.log('Verified local imagery, models, links and direction labels.');
console.log(JSON.stringify(result));
