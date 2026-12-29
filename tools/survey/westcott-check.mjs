// Regression probes in the east frontage frame. The timber screens and
// private paths are visual scenery, independent of the walking boundary.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

export function checkWestcott({heightAt,allowed,scene}){
 const c=Math.cos(-1.38),s=Math.sin(-1.38);
 const point=(u,f)=>[-497.973+c*u+s*f,-651.094-s*u+c*f];
 const from=(u,y,f)=>{
  const [x,z]=point(u,f);
  return new Vector3(x,y,z)
 };
 const base=scene.children.find(m=>m.name==='base');
 const toward=(u,y,start,end)=>{
  const ray=new Raycaster(from(u,y,start),new Vector3(-s,0,-c),0,start-end);
  return ray.intersectObject(base,false)[0]
 };
 // Keep a continuous sidewalk inside the verge and behind the sign.
 for(let i=0;i<=1100;i++)for(const f of [12.172,12.608,13.043]){
  const q=point(-28+i*.05,f);
  assert(allowed(...q)&&Number.isFinite(heightAt(...q)),'Blocked Bayard walk '+q)
 }
 for(const [u,f] of [[-19.26,9.108],[-19.39,0],[-19.62,-16],[17.269,9.571]]){
  const p=point(u,f);
  assert(!allowed(...p),'Westcott courtyard became accessible '+p);
  const y=heightAt(...p);
  assert(y>.04&&y<.168,'Missing path at '+p)
 }
 // Both rails must end before each gate. Keep a short section between
 // the private stair and the neighboring central pair of entrances.
 for(const y of [.478,1.032]){
  for(const u of [-19.772,-19.243,-18.667,16.747,17.269,17.799]){
   assert(!toward(u,y,9.61,8.916),'Fence crosses entry at '+u)
  }
  for(const u of [-21.53,-16.448,-.087,19.98]){
   assert(toward(u,y,9.61,8.916),'Missing rail beside opening at '+u)
  }
 }
 // The privacy screens sit at the two separate corners of the footprint.
 // Previously a single screen projected in front of both walls.
 const near=toward(-6.774,1.431,2,-8);
 const far=toward(-11.137,1.431,2,-8);
 assert(near&&far&&Math.abs(near.distance-1.88)<.14,'Missing near privacy screen');
 assert(Math.abs(far.distance-near.distance-6.24)<.14,'Privacy panels lost their setback');
 // Looking in from the north, sightlines pass between side porch posts
 // to the glazing. They used to hit the outer wall of the building.
 const glass=scene.children.find(m=>m.name==='lite');
 const ray=new Raycaster(from(7.2,2.851,.527),new Vector3(c,0,-s),0,5.05);
 assert(ray.intersectObject(glass,false).some(hit=>hit.distance>4.58),
  'Recessed side porch at Stanworth lost its inner window')
}
