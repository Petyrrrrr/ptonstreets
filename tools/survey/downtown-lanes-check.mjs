// The garage gate, approach paint and both levels of house detail.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {buildTile} from '../../site/downtown/neighborhood.js';
import {gradeAt} from '../../site/downtown/relief.js';

export function checkDowntownLanes({scene,town,allowed,trunks}){
 const down=new Vector3(0,-1,0);
 function at(x,z,key='traffic paint'){
   const ray=new Raycaster(new Vector3(x,1,z),down,0,1.02);
   return ray.intersectObject(scene.getObjectByName(key),false)[0]?.point.y
 }
 // The rear entrance is at the west end, separate from the front
 // pair at Spring. Check the physical yellow bar and the upright sign.
 const base=scene.getObjectByName('base');
 const gate=new Raycaster(new Vector3(72.005,2.499,-218.7),new Vector3(0,0,1),0,2.11);
 assert(Math.abs(gate.intersectObject(base,false)[0]?.point.z+217.451)<.005,
   'Missing rear clearance bar at Sylvia Beach Way');
 for(const [x,z] of [[59.426,-223.68],[103.778,-263.267],[-443.043,-325.376]]){
   assert(trunks.some(([u,v])=>Math.hypot(u-x,v-z)<.07),'Missing roadside control '+[x,z])
 }
 for(const [x,z] of [[-457.654,-346.886],[-10.157,-270.005]]){
   assert(Math.abs(at(x,z,'road left')-.029)<.001,'Paul Robeson turn pocket '+[x,z])
 }
 for(const [x,z] of [[-218.146,-322.358],[-5.01,-268.644]]){
   assert(Math.abs(at(x,z)-.027)<.001,'Paul Robeson stop line '+[x,z])
 }
 assert(Math.abs(at(-458.155,-337.251,'grass')-.163)<.001,'Missing grass on Bayard island');
 // Sample the narrow lane centerlines through the new screens.
 for(const [a,b,x,z] of [[55.41,-260.2,55.82,-224.01],[59.8,-220.56,98.16,-220.44],
   [102.57,-226.16,101.79,-261.17],[52.25,-650.77,119.87,-656.08],
   [120.38,-657.52,120.72,-686.12],[-299.72,-180.31,-244.09,-179.93]]){
   for(let k=0;k<=110;k++)assert(allowed(a+(x-a)*k/110,b+(z-b)*k/110),'Blocked lane '+[a,b,k])
 }
 const grade=gradeAt(town.neighborhood.relief);
 const keys=['base','siding','Local split stone','brickwork','shade','leaves0','leaves1','asphalt',
             'concrete','slates','openings','masonry','grass'];
 const mats=new Map(keys.map(k=>[k,base.material]));
 for(const [id,finish] of [[491801976,'siding'],[491801977,'Local split stone']]){
   const house=town.neighborhood.buildings.find(h=>h.id===id);
   for(const near of [true,false]){
     const tile=buildTile({houses:[house],trees:[]},mats,near,grade);
     assert(tile.getObjectByName('Neighborhood '+finish),'Missing Witherspoon Lane finish '+[id,near]);
     for(const m of tile.children)m.geometry.dispose()
   }
 }
}
