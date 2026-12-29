import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// Fixed model probes before the terrain pass. Include the old
// middle-school walk and both sides of the Spruce crossing.
export function checkSchoolReview(scene,allowed,town){
 const down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 function hit(x,z,key='traffic paint',height){
  down.ray.origin.set(x,.823,z);
  const item=scene.getObjectByName(key);
  assert(item,'Missing school street surface '+key);
  return down.intersectObject(item,false).some(p=>height===undefined||Math.abs(p.point.y-height)<.001)
 }
 for(const [x,z] of [[83.1,-1127.467],[556,-1104.53],[699,-1095.657],
  [897.037,-310],[905.3,-299]]){
  assert(hit(x,z,'grass',.145)&&!hit(x,z,'concrete',.145),'Missing grass verge at '+[x,z])
 }
 for(const [x,z] of [[87.1,-1136.639],[540,-1096.301],[645,-1089.564],[931,-1072.802],
  [931,-1082.125],[896.215,-210]]){
  assert(hit(x,z,'concrete',.145),'Missing approach walk '+[x,z])
 }
 for(const [x,z] of [[526,-1101.809],[720,-1089.863],[981,-1073.846],
  [898.161,-257.43],[896.525,-274.17],[899.162,-283],[886.79,-150.2]]){
  assert(hit(x,z),'Missing Guyot or Maple line '+[x,z])
 }
 for(const [x,z] of [[894.839,-257.43],[899.845,-274.17],[887.57,-182.7]]){
  assert(!hit(x,z),'Unexpected Maple cross-bar '+[x,z])
 }
 for(const [x,z] of [[68.036,-1130.958],[524.088,-1100.385],[722.104,-1091.292],[980.845,-1075.628]]){
  assert(hit(x,z,'Guyot BLVD'),'Missing bicycle boulevard stencil '+[x,z])
 }
 // South and north arms each have seven bars, with the center
 // paint ending at the two arriving lanes. The west bend has eight.
 for(const [x,z,t,n] of [[896.79,-260.2,-1.4725,7],[897.91,-271.38,-1.46472,7],
   [153.85,-1130.08,.01103,8],[160.236,-1123.697,-1.53368,8]]){
  for(let j=1-n;j<n;j++){
   const d=j*(7-.153)/(2*n);
   assert.equal(hit(x-Math.sin(t)*d,z+Math.cos(t)*d),(j+n)%2!==0,'Crossing at '+[x,z,j])
  }
 }
 for(const [x,z,u,v] of [[106.11,-1127.464,106.11,-1128.476],
   [900.347,-257.43,899.321,-257.43],[894.34,-274.17,895.321,-274.17],
   [878.86,-125.71,879.87,-125.71]]){
  assert(!allowed(x,z)&&allowed(u,v),'Missing post or blocked bypass '+[x,z])
 }
 // Three separate eastern drives, including both private stair returns.
 for(const [x,z] of [[910,-306.82],[910,-313.23],[913,-330.93]]){
  assert(hit(x,z,'asphalt'),'Missing east drive '+[x,z])
 }
 assert(!hit(910,-310,'asphalt'),'Driveways have merged south of 71 Maple');
 // The paired Maple entrance numbers face the street. Check both
 // leaves of the entrance, independently of nearby plants or cars.
 const labels=scene.getObjectByName('Maple pair numbers');
 assert(labels,'Missing paired Maple entrances');
 for(const z of [-322.94,-320.66]){
  const ray=new Raycaster(new Vector3(912,2.37,z),new Vector3(1,0,0),0,4);
  assert(ray.intersectObject(labels,false).length,'Missing entrance plate at '+z)
 }
 for(const {name,path} of town.network.roads){
  if(name==='Maple Street'||name==='Guyot Avenue'){
   for(const [x,z] of path)assert(allowed(x,z),'Busy approach at '+[name,x,z])
  }
 }
}
