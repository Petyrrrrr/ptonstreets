import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {courtHouse,courtGarden} from '../../site/downtown/court-houses.js';
import {gradeAt} from '../../site/downtown/relief.js';

// Loomis and Hickory meet Walnut. Only Turner has a parallel walk.
// Probe the verge height, independent of the landscaping laid over it.
export function checkCourts(scene,allowed,town){
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 const {cos,sin}=Math;
 function hit(x,z,key='traffic paint',y=.027){
  const mesh=scene.getObjectByName(key);
  assert(mesh,'Missing court material '+key);
  ray.ray.origin.set(x,.823,z);
  return ray.intersectObject(mesh,false).some(p=>Math.abs(p.point.y-y)<.001)
 }
 for(const [x,z] of [[268.14,-1450.7945],[701.345,-1411.5598],[698.784,-1402.5396],
   [693.709,-1201.0145],[691.176,-1191.9863],[365.47,-1442.14],[601.625,-1412.96],[599.312,-1202.124]]){
  assert(hit(x,z,'grass',.145)&&!hit(x,z,'concrete',.145),'Missing grass on court at '+[x,z])
 }
 for(const [x,z] of [[262.07,-1443.71],[282.142,-1436.13],[302.38,-1433.652]]){
  assert(hit(x,z,'concrete',.145),'Turner walk interrupted at '+[x,z])
 }
 // Eleven bars, no edge rails. Test at the short end shared by the
 // two truncated outer bars of the Hickory crossing.
 for(const [x,z,t] of [[234.2,-1476.9,.90266],[736.35,-1193.98,-3.0864]]){
  for(let j=-10;j<=10;j++){
   const d=j*7/22;
   assert.equal(hit(x-.4*cos(t)-d*sin(t),z-.4*sin(t)+d*cos(t)),j%2===0,'Court zebra at '+[x,z,j])
  }
 }
 assert(hit(726.074,-1194.692,'traffic paint',.0225)&&hit(726.061,-1194.46,'traffic paint',.0225),
  'Missing yellow approach pair on Hickory');
 assert(!hit(717.196,-1194.98,'traffic paint',.0225),'Hickory lines extended too far');
 for(const [x,z,u,v] of [[324.747,-1432.601,324.831,-1433.658],
   [664.977,-1413.87,664.912,-1412.812],[678.54,-1201.848,678.478,-1200.79]]){
  assert(!allowed(x,z)&&allowed(u,v),'Missing pole or hydrant, or obstructed bypass '+[x,z])
 }
 // The first preview placed the Turner pole and hydrant too far into
 // the driving circle. Keep the strip between them and the island clear.
 for(const [x,z] of [[361.732,-1433.463],[379.188,-1442.802]]){
  assert(allowed(x,z),'Hardware in Turner lane '+[x,z])
 }
 for(const {name,path} of town.network.roads)if(['Turner Court','Loomis Court','Hickory Court'].includes(name))
  for(const [x,z] of path)assert(allowed(x,z),'Blocked court or turning circle at '+[name,x,z]);
 // The streamed house module sits outside the static scene. Exercise
 // both levels of detail against the same mapped plan and site grade.
 const {buildings,relief}=town.neighborhood,grade=gradeAt(relief);
 const neighbor=buildings.find(row=>row.id===635113290);
 const revision=courtGarden(neighbor);
 assert(revision.garden[1].some(([x,z])=>x===385.064&&z===-1435.766),'Tree on Turner drive');
 assert(neighbor.garden[1].some(([x,z])=>x===385.064&&z===-1431.166),'Estimated tree input mutated');
 for(const id of [634878410,312999432]){
  const row=buildings.find(b=>b.id===id),before=JSON.stringify(row);
  for(const near of [false,true]){
   const inset=[],caps=[];
   function record(points){
    for(const p of points)assert(p.length===3&&p.every(Number.isFinite),'Bad vertex at '+id)
   }
   function quad(a,b,c,d,color){
    record([a,b,c,d]);
    if(color===0x445163)inset.push(a[1])
   }
   function draw(key,points){
    record(points);
    if(key==='slates')for(const [x,y,z] of points)caps.push(y-grade(x,z))
   }
   courtHouse({quad,draw,grade},row,near);
   assert.equal(JSON.stringify(row),before,'House plan mutated '+id);
   assert.equal(inset.length,id===312999432?14:0,'Hickory panel arrays');
   assert(caps.length&&Math.max(...caps)>6,'Loss of upper ridge '+id)
  }
 }
}
