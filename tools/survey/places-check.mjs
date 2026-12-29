import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {richardHouse,richardTree} from '../../site/downtown/places-review.js';
import {gradeAt} from '../../site/downtown/relief.js';

// Inspect the approach markings, verge and streamed garage facades.
export function checkPlaces(scene,allowed,town){
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 function hit(x,z,key='traffic paint',y=.027){
  const mesh=scene.getObjectByName(key);
  assert(mesh,'Missing court material '+key);
  ray.ray.origin.set(x,.823,z);
  return ray.intersectObject(mesh,false).some(p=>Math.abs(p.point.y-y)<.001)
 }
 for(const [x,z] of [[1195.402,-36],[1194.63,-52],[595.826,-564],[601.732,-561]]){
  assert(hit(x,z,'grass',.145)&&!hit(x,z,'concrete',.145),'Missing grass at '+[x,z])
 }
 assert(hit(1186.761,-36,'concrete',.145),'Missing Evelyn west walk');
 for(const d of [-.126,.126])assert(hit(1191.87-8.4*.035806+d,-20,'traffic paint',.0225),
  'Missing short double yellow on Evelyn');
 assert(hit(1190.278,-12.824,'traffic paint',.0225),'Missing Evelyn stop bar');
 assert(!hit(1191.228,-26,'traffic paint',.0225),'Yellow pair runs past the approach');
 assert(hit(599,-543.24,'masonry',.024),'Missing brick pavers on the turn');
 for(const {name,path} of town.network.roads)if(['Evelyn Place','Richard Court'].includes(name))
  for(const [x,z] of path)assert(allowed(x,z),'Blocked road or turning circle at '+[name,x,z]);
 const {buildings,relief,trees}=town.neighborhood,grade=gradeAt(relief);
 const shifted=trees.filter(t=>richardTree(t)!==t);
 assert.equal(shifted.length,2,'Only two trees in the east driveways need a shift');
 const fixed=shifted.map(t=>{
  const [x,z,h,r]=richardTree(t);
  assert.deepEqual([h,r],t.slice(2),'Keep original canopy dimensions');
  return new Vector3(x,grade(x,z),z)
 });
 const touched=new Set();
 for(const id of [494046625,494046627,1019743650,1019743651,1019743652,
  1019743653,1019743654,1019743655,1019743656,1019743657]){
  const row=buildings.find(b=>b.id===id),before=JSON.stringify(row);
  for(const near of [false,true]){
   let glass=0,doors=0;
   const corners=new Set();
   function quad(a,b,c,d,color){
    for(const q of [a,b,c,d])assert(q.every(Number.isFinite),'Invalid garage geometry at '+id);
    if(color===0x938f8c)for(const tree of fixed){
     const dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz);
     const u=((tree.x-a[0])*dx+(tree.z-a[2])*dz)/len;
     const v=((tree.z-a[2])*dx-(tree.x-a[0])*dz)/len;
     const depth=Math.hypot(c[0]-b[0],c[2]-b[2]);
     if(v<-.35||v>depth+.35)continue;
     assert(u<-.35||u>len+.35,'Tree growing through a Richard garage apron '+id);
     if(u> -2&&u<len+2)touched.add(tree)
    }
    if(color===0x445052)glass++;
    if(color===0x8a8781)doors++
   }
   function draw(key,p){
    if(key==='siding')for(const [x,y,z] of p)corners.add([x,z].join(','))
   }
   assert(richardHouse({quad,draw,grade},row,near));
   assert.deepEqual(corners,new Set(row.plan[0].map(q=>q.join(','))),'Moved footprint '+id);
   assert.equal(JSON.stringify(row),before,'Changed source record '+id);
   assert.equal(glass,6,'Missing upper lights at '+id);
   assert.equal(doors,1,'Missing garage at '+id)
  }
 }
 assert.equal(touched.size,2,'The trees should flank the east bays');
}
