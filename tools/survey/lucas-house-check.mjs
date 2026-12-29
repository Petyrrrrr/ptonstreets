// Lightweight regression for two Mount Lucas houses. Run independently
// with node tools/survey/lucas-house-check.mjs after assembling the walk.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {gradeAt} from '../../site/downtown/relief.js';
import {entrance} from '../../site/downtown/entrances.js';
import {lucasHouse,lucasTree} from '../../site/downtown/lucas-house.js';

export function checkLucasHouse(town){
 const {trees,buildings,relief}=town.neighborhood,grade=gradeAt(relief);
 const row=buildings.find(r=>r.id===1019678661);
 assert(row&&row.plan[0].length===6,'Missing Mount Lucas garage setback');
 const {site}=entrance(row,grade),original=structuredClone(row);
 assert.deepEqual(trees.filter(p=>!lucasTree(p)).map(t=>t.slice(0,2)),[[696.5,-2109.5]]);
 const {sin,cos,hypot,abs}=Math;
 // Project the built faces from the two June 2026 references at 1280 by
 // 720 with a 90 degree vertical lens. The windows must stay south of the
 // recess, and the garage must stay on the short north wing.
 function pixel([x,y,z],south=false){
  const [a,b,h,t]=south?[693.533,-2084.917,30,3]:[713.204,-2107.51,73,4];
  const yaw=h*Math.PI/180,pitch=t*Math.PI/180;
  const d=-(x-a)*sin(yaw)-(z-b)*cos(yaw),v=y-grade(a,b)-2.45;
  return 640+360*((x-a)*cos(yaw)-(z-b)*sin(yaw))/(d*cos(pitch)+v*sin(pitch))
 }
 for(const near of [true,false]){
  const faces=[],roof=[],drive=[];
  function draw(key,pts,uv){
   assert(pts.flat().every(Number.isFinite)&&uv.every(Number.isFinite),'Bad bungalow vertex');
   if(key==='slates')roof.push(...pts);
   if(key==='asphalt')drive.push(...pts);
   if(key!=='base')return;
   const [[x,y,z],[a,,b],[,top]]=pts;
   faces.push({w:hypot(x-a,z-b),h:top-y,mid:[(x+a)/2,(y+top)/2,(z+b)/2]})
  }
  const quad=(a,b,c,d,color,key='base')=>draw(key,[a,b,c,d],[]);
  lucasHouse({draw,quad,grade},row,near);
  const ridge=roof.filter(p=>abs(p[1]-site-4.9)<.08);
  const length=Math.max(...ridge.flatMap(([x,,z])=>ridge.map(([a,,b])=>hypot(x-a,z-b))));
  assert(length>16.6&&length<17.6,'Short or missing gable ridge');
  assert(ridge.some(p=>abs(pixel(p,true)-704)<6),'South gable position');
  for(const [width,height,target] of [[1.17,1.49,567],[3.42,1.6,637],[.99,2.01,723],[2.65,2.16,768]]){
   assert(faces.some(f=>abs(f.w-width)<.12&&abs(f.h-height)<.14&&abs(pixel(f.mid)-target)<6),
    'Mount Lucas opening near pixel '+target)
  }
  for(const [x,z] of [[709.042,-2106.978],[711.126,-2109.393]])
   assert(drive.some(([a,,b])=>hypot(x-a,z-b)<.03),'Missing private driveway edge');
  for(const [x,y,z] of drive)assert(y>grade(x,z)&&y<grade(x,z)+.18,'Drive above or below grade')
 }
 assert.deepEqual(row,original,'The bungalow must preserve its mapped data')
 checkCorner(town,grade)
}

// The corner house has a long eave parallel to Mount Lucas. A single
// tall gable across the whole T hides the low ridge and changes both ends.
function checkCorner(town,grade){
 const row=town.neighborhood.buildings.find(b=>b.id===631606250);
 assert(row?.plan[0].length===8,'Missing Mount Lucas T footprint');
 const original=structuredClone(row),{site}=entrance(row,grade);
 for(const near of [false,true]){
  const ridge=[],windows=[];
  let siding=0;
  function draw(key,points,uv){
   assert(points.flat().every(Number.isFinite)&&uv.every(Number.isFinite));
   assert.notEqual(key,'asphalt','Duplicate driveway by the Mount Lucas light');
   if(key==='siding'){
    siding++;
    assert(uv[0]===uv[2]&&uv[1]!==uv[3],'Horizontal cladding on the signal house')
   }
   if(key==='slates')for(const [x,y,z] of points){
    assert(y-site<4.37,'Overheight ridge at Mount Lucas');
    if(y-site>4.06)ridge.push([x,z])
   }
   if(key==='base'){
    const [[x,y,z],[a,,b],[,top]]=points;
    const w=Math.hypot(a-x,b-z);
    if(top-y<1||top-y>1.45||y-site<1||x>803||a>803)return;
    windows.push([w,(x+a)/2,(z+b)/2])
   }
  }
  const quad=(a,b,c,d,color,key='base')=>draw(key,[a,b,c,d],[]);
  lucasHouse({grade,draw,quad},row,near);
  assert(siding>=8&&ridge.length>=8,'Missing side wall or roof wing');
  const [x,z]=row.plan[0][7],[a,b]=row.plan[0][0],len=Math.hypot(a-x,b-z);
  const along=(u,v)=>((u-x)*(a-x)+(v-z)*(b-z))/len;
  const edges=ridge.map(([u,v])=>along(u,v));
  assert(Math.max(...edges)-Math.min(...edges)>11,'Shortened the long street ridge');
  for(const [t,width] of [[8.52,1.64],[6.04,.79],[3.42,.79],[1.66,.79]]){
   assert(windows.some(([w,u,v])=>Math.abs(w-width)<.09&&Math.abs(along(u,v)-t)<.1),
    'Missing white casing at '+t)
  }
 }
 assert.deepEqual(row,original,'Mapped corner house changed')
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const town=new URL('../../site/downtown/town.json',import.meta.url);
 checkLucasHouse(JSON.parse(readFileSync(town,'utf8')));
 console.log('Both Mount Lucas houses checked at both detail levels.')
}
