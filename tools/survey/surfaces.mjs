// Run from site/downtown. Sample all allowed ground, including
// unmarked edges and side streets, in local model metres. This checks for
// unsupported surfaces and blocked paths, not curb heights or photo accuracy.
import fs from 'node:fs';
import {strict as assert} from 'node:assert';
import * as T from '../../site/streets/three.js';
import {build} from '../../site/downtown/build.js';
import {locateArea} from '../../site/downtown/coverage.js';

const noop=()=>{},gradient={addColorStop:noop};
const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},
 {get:(o,k)=>o[k]||noop});
global.document={createElement:()=>({getContext:()=>ctx})};
T.TextureLoader.prototype.load=()=>new T.Texture();
const scene=new T.Scene();
const {solids,trunks}=build(scene,JSON.parse(fs.readFileSync('town.json')));
const {areas:segments}=JSON.parse(fs.readFileSync('coverage.json'));
const src=fs.readFileSync('main.js','utf8');
const start=src.indexOf('const areas='),end=src.indexOf('\n}',src.indexOf('function allowed(',start));
assert(start>=0&&end>start,'Missing walk boundary or collision function');
const {areas,allowed}=new Function('solids','trunks','abs',
 src.slice(start,end+2)+';return {areas,allowed}')(solids,trunks,Math.abs);

import {terrain} from '../../site/downtown/terrain.js';
const heightAt=terrain(scene),supported=(x,z)=>Number.isFinite(heightAt(x,z));
const spacing=.15,seen=new Set(),holes=new Set();
const counts=Object.fromEntries([...segments.map(a=>[a.id,0]),['context',0]]);
const X=i=>(i+.5)*spacing;
const id=(i,j)=>i*65536+j;
let tested=0;
for(const [l,n,r,s] of areas){
 for(let i=Math.floor(l/spacing);i<=Math.floor(r/spacing);i++){
  for(let j=Math.floor(n/spacing);j<=Math.floor(s/spacing);j++){
   const key=id(i,j);
   if(seen.has(key))continue;
   seen.add(key);
   const x=X(i),z=X(j);
   if(!allowed(x,z))continue;
   tested++;
   counts[locateArea(segments,x,z)?.id||'context']++;
   if(!supported(x,z))holes.add(key)
  }
 }
}
// Report each contiguous patch once. Bounds are sample centres.
const unsupported=holes.size,gaps=[];
const round=v=>Number(v.toFixed(3));
for(const key of holes){
 const stack=[key];holes.delete(key);
 let l=Infinity,n=Infinity,r=-Infinity,s=-Infinity,total=0;
 while(stack.length){
  const k=stack.pop(),i=Math.round(k/65536),x=X(i),z=X(k-i*65536);
  total++;l=Math.min(l,x);r=Math.max(r,x);n=Math.min(n,z);s=Math.max(s,z);
  for(const d of [1,-1,65536,-65536])if(holes.delete(k+d))stack.push(k+d)
 }
 gaps.push({area:locateArea(segments,(l+r)/2,(n+s)/2)?.id||'context',total,bounds:[l,n,r,s].map(round)})
}
gaps.sort((a,b)=>b.total-a.total);
const routes={
 westLeftTurn:[[-118.49,-52],[-118.49,-10]],
 westRightTurn:[[-121.62,-52],[-121.62,-10]],
 witherspoonLane:[[0,-34.2],[0,-8.55]],
 chambers:[[-243.65,-30.9],[-243.65,-8.51]],
 johnAlley:[[-177.49,-13.2],[-177.49,-8.51]],

 westGardenCrossing:[[-155.3,-116.55],[-113.35,-116.55]],
 westGardenPath:[[-139.72,-121.4],[-139.72,-115.4],[-139.32,-110],[-139.32,-77],[-139.78,-72.9],[-136,-68.5]],
 westShops:[[-153.89,-124],[-153.89,-114],[-153.95,-104.5],[-154.24,-98],[-153.85,-91],[-153.85,-83.38],[-153.77,-76],[-154.65,-70.34],[-150.35,-65.48],[-147.6,-61.4],[-140.6,-61.4]],
 westRoad:[[-146.46,-168],[-146.46,-76],[-143.21,-68.4],[-132,-66.5]],
 greenWest:[[-127,-15],[-127,-66]],
 greenEast:[[-91.42,-15],[-91.42,-66]],

 hulfishSouth:[[-155,-173.23],[-142,-173.23],[-138,-173.29],[-134,-174.095],[-128,-174.095],[-124,-173.26],[-72,-173.26],[-57.8,-173.26],[-35.3,-173.26]],
 hulfishNorth:[[-155,-185.85],[-48,-185.85],[-35.3,-185.85]],
 eastWestCurb:[[-71,-117],[-71,-157],[-70.723,-160],[-70.723,-164],[-69.884,-166.39],[-69.406,-167.51],[-70.455,-169.707],[-70.455,-173.26]],
 eastEastCurb:[[-57.65,-117],[-57.65,-160.58],[-57.65,-168.71],[-57.65,-173.26]],
 hulfishRoad:[[-155,-180],[-35.3,-180]],
 eastRoad:[[-64,-117],[-64,-180]],
 westCrossing:[[-152.82,-173.26],[-152.82,-185.85]],
 playaCrossing:[[-59.45,-173.26],[-59.45,-185.85]]
};
let samples=0,failed=0;
const blocked=[];
for(const [name,points] of Object.entries(routes)){
 for(let k=1;k<points.length;k++){
  const [l,n]=points[k-1],[r,s]=points[k],steps=Math.ceil(Math.hypot(r-l,s-n)*10);
  for(let j=0;j<=steps;j++){
   const x=l+(r-l)*j/steps,z=n+(s-n)*j/steps;
   samples++;
   if(allowed(x,z)&&supported(x,z))continue;
   failed++;
   if(blocked.length<70)blocked.push([name,round(x),round(z),allowed(x,z)?'surface':'collision'])
  }
 }
}
const unsampled=segments.filter(a=>!counts[a.id]).map(a=>a.id);
const pass=unsupported===0&&failed===0&&!unsampled.length;
console.log('Street surfaces',pass?'PASS':'FAIL','|',tested,'allowed samples on',spacing,'m grid,',unsupported,'unsupported |',samples,'route checks,',failed,'failed');
console.log(JSON.stringify({pass,spacing,tested,counts,unsupported,gaps,unsampled,samples,failed,blocked}));
if(pass)fs.writeFileSync('survey/ground.json',JSON.stringify({spacing,tested,counts,unsupported,samples,failed},null,2)+'\n');
else process.exitCode=1;
const stairLevels=[...Array(7)].map((_,j)=>heightAt(-134.866+j*.352,-116.55));
for(let i=0;i<7;i++)assert(Math.abs(stairLevels[i]-(.146+(i+1)*.128))<.006,'West step '+i+' at '+stairLevels[i]);
assert(Math.abs(heightAt(-121,-116.55)-.59)<.02,'Garden path slope');
console.log('All seven steps and the garden slope checked.');
// Ground clearance is independent of collisions. Non-solid foliage can cover
// a lane even when every sampled walking position has support.
const intrusions=[];
for(const o of scene.children.filter(o=>o.name.startsWith('leaves'))){
 const p=o.geometry.attributes.position.array;
 for(let k=0;k<p.length;k+=12){
  const x=(p[k]+p[k+6])/2,y=(p[k+1]+p[k+7])/2,z=(p[k+2]+p[k+8])/2;
  if(y>2.45||y<0)continue;
  const lane=(x>-288&&x<24&&Math.abs(z)<5.44)
    ||(z<0&&z>-34&&Math.abs(x)<1.58)
    ||(z<0&&z>-31&&Math.abs(x+243.65)<1.89)
    ||(z<0&&z>-66.5&&(Math.abs(x+95.8)<2.08||Math.abs(x+120.04)<2.72))
    ||(z<-66.5&&z>-180&&(Math.abs(x+146.35)<2.06||Math.abs(x+64)<2.07))
    ||(x>-145&&x<-64&&Math.abs(z+66.5)<1.86)
    ||(x>-155&&x<-36&&Math.abs(z+180)<2.27);
  if(lane)intrusions.push([round(x),round(y),round(z)])
 }
}
assert.equal(intrusions.length,0,'Low planting in roadway '+JSON.stringify(intrusions.slice(0,5)));
console.log('Roadway planting check passed.');
