import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// Before terrain displacement. Probe the road and ground at fixed model
// coordinates to catch a shifted centerline or a lost surface override.
export function checkHarris(scene,allowed,town){
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 function hit(x,z,key='traffic paint',y){
  ray.ray.origin.set(x,.851,z);
  const mesh=scene.getObjectByName(key);
  assert(mesh,'Missing Harris surface '+key);
  return ray.intersectObject(mesh,false).some(h=>y===undefined||Math.abs(h.point.y-y)<.001)
 }
 // Both outer mouths have seven bars. The white stripe on Valley's
 // approach belongs to the existing Valley Road pass.
 for(const [x,z,t] of [[261.67,-731.54,.039086],[284.24,-1331.01,.032516]]){
  for(let i=-6;i<=6;i++){
   const d=i*.489;
   assert.equal(hit(x+d*Math.cos(t),z+d*Math.sin(t)),i%2===0,'Harris crossing at '+[x,z,i])
  }
 }
 for(const [x,z] of [[260.088,-733.789],[261.803,-738],[269.637,-937],[285.828,-1328.704]]){
  assert(hit(x,z),'Missing Harris stripe '+[x,z])
 }
 assert(!hit(263.423,-733.789)&&!hit(264.83,-844),'Unexpected Harris paint');
 assert(hit(274.342,-1094.466,'Harris BLVD'),'Southbound bike boulevard mark');
 // Both walks are concrete up to Henry and grass past the crossing.
 for(const [x,z] of [[267.041,-757],[269.017,-809],[263.442,-894]]){
  assert(hit(x,z,'concrete',.145),'Lost Harris sidewalk at '+[x,z])
 }
 for(const [x,z] of [[265.203,-939],[276.114,-990],[269.657,-1047],
   [283.422,-1169],[274.972,-1180],[278.762,-1279],[280.019,-1318],[288.492,-1318]]){
  assert(hit(x,z,'grass',.145)&&!hit(x,z,'concrete',.145),'Harris verge at '+[x,z])
 }
 for(const [x,z] of [[274.972,-1180],[278.762,-1279],[280.019,-1318]]){
  assert(hit(x,z,'Shopping garden gravel',.167),'Harris school shoulder '+[x,z])
 }
 // No post in the center lane. The Henry pair, sign at the Franklin
 // end and sign at the Valley end each have a passable inner side.
 for(const [x,z,d] of [[257.937,-733.875,1],[265.513,-932.436,1],
  [273.138,-932.701,-1],[288.008,-1328.651,-1],[287.794,-1324.2,-1]]){
  assert(!allowed(x,z)&&allowed(x+.94*d,z),'Harris sign and bypass '+[x,z])
 }
 const fence=new Raycaster(new Vector3(281,1,-1252),new Vector3(-1,0,0),0,11);
 assert(fence.intersectObject(scene.getObjectByName('Fence mesh'),false).length,'School field fence');
 for(const {id,path} of town.network.roads.filter(r=>r.name==='Harris Road')){
  assert(path.every(([x,z])=>allowed(x,z)),'Blocked Harris arm '+id)
 }
 assert(!allowed(277.4,-1127),'Harris path scenery extended the walk')
}
