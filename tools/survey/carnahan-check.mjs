// Pre-relief checks at the reviewed road, paths and bridge supports.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

export function checkCarnahan({scene,allowed,trunks}){
 const down=new Vector3(0,-1,0);
 function height(x,z,key='traffic paint'){
   return new Raycaster(new Vector3(x,1,z),down,0,1.02).intersectObject(scene.getObjectByName(key),false)[0]?.point.y
 }
 for(const x of [153.672,153.904]){
   assert(Math.abs(height(x,-950)-.0225)<.001,'Missing short Carnahan pair at '+x)
 }
 assert.equal(height(156.55,-1024),undefined,'Keep midblock on Carnahan free of paint');
 for(const [x,z,key] of [[157.933,-949.846,'grass'],[158.224,-957.693,'concrete'],[158.688,-970.191,'asphalt']]){
   assert(Math.abs(height(x,z,key)-.163)<.001,'Carnahan lawn and openings '+[x,z])
 }
 for(const [x,z] of [[100.52,-870.62],[94.34,-864.66],[99.99,-856.82],[96.68,-765.57],[96.47,-759.48]]){
   assert(Math.abs(height(x,z,'masonry')-.024)<.001,'Missing Albert brick crossing '+[x,z]);
   assert(allowed(x,z),'Blocked Albert crossing '+[x,z])
 }
 for(const [x,z] of [[95.859,-844.023],[95.722,-840.614],[103.151,-843.731],[103.015,-840.322]]){
   assert(!allowed(x,z),'Missing Albert pier collision '+[x,z])
 }
 const up=new Raycaster(new Vector3(98.92,1,-842.193),new Vector3(0,1,0),0,15);
 assert(Math.abs(up.intersectObject(scene.getObjectByName('base'),false)[0]?.point.y-5.531)<.001,
   'Keep the Albert span overhead at the passage');
 for(let s=833;s<=851;s+=.157)for(const d of [-4.863,0,4.863]){
   assert(allowed(98.56+(s-817.46)*.03624+d,-s+.03624*d),'Blocked passage or walk on Albert '+[s,d])
 }
 for(const [x,z] of [[158.764,-980.821],[93.118,-772.048]]){
   assert(trunks.some(([u,v])=>Math.hypot(u-x,v-z)<.12),'Missing street fixture '+[x,z]);
   assert(!allowed(x,z),'Walk-through street fixture '+[x,z])
 }
}
