import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// These probes use pre-relief world coordinates on the two mapped South
// Stanworth Drive centerline segments. d is positive to the south. The
// positions along the street repeat the visual estimates in south-review.js.
const segment=([x,z],[u,v])=>{
 const l=Math.hypot(u-x,v-z),a=(u-x)/l,b=(v-z)/l;
 return {a,b,at:(s,d)=>[x+a*s-b*d,z+b*s+a*d]}
};
const west=segment([-431.35,-615.62],[-357.98,-628.94]);
const east=segment([-280.23,-628.01],[-267.37,-626.86]);

export function checkSouthReview(scene,allowed){
 const down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 const painted=([x,z],key='traffic paint')=>{
  down.ray.origin.set(x,.84,z);
  return down.intersectObject(scene.getObjectByName(key),false).length>0
 };
 // So03 east zebra. Six bars, open gaps and gutters, each bar 2.3 m long.
 const step=6.71/6;
 for(let i=0;i<6;i++){
  const d=(i-2.5)*step;
  for(const s of [2.45,3.5,4.55])assert(painted(east.at(s,d)),'South Stanworth zebra bar '+[i,s]);
  for(const s of [2.2,4.8])assert(!painted(east.at(s,d)),'South Stanworth zebra length '+[i,s]);
  if(i<5)assert(!painted(east.at(3.5,d+step/2)),'South Stanworth zebra gap '+i)
 }
 for(const d of [-3.25,3.25])assert(!painted(east.at(3.5,d)),'South Stanworth zebra gutter '+d);
 // So02 east stall outline. North lane only, with an open interior.
 for(const [s,d,want] of [[55,-3.33,true],[55,-1.03,true],[52,-2.18,true],[58.1,-2.18,true],
     [55,-2.18,false],[55,2.18,false],[50.5,-2.18,false],[59.6,-2.18,false]]){
  assert.equal(painted(west.at(s,d)),want,'South Stanworth stall outline at '+[s,d])
 }
 // Approach from each lane. Each lane must see the yellow face, not a
 // grey back or a reversed decal. Each post blocks only its own footprint.
 const walker=scene.getObjectByName('Nassau South Stanworth pedestrian');
 const arrow=scene.getObjectByName('Nassau South Stanworth arrow');
 assert.equal(walker?.geometry.attributes.position.count,2*4,'Two South Stanworth crossing diamonds');
 assert.equal(arrow?.geometry.attributes.position.count,2*4,'Two South Stanworth arrow plaques');
 for(const [s,d,k] of [[2.1,5.2,-1],[4.9,-5.2,1]]){
  const [x,z]=east.at(s,d),n=new Vector3(k*east.a,0,k*east.b);
  for(const [mesh,y] of [[walker,2.671],[arrow,2.1]]){
   const ray=new Raycaster(new Vector3(x,y,z).addScaledVector(n,.47),n.clone().negate(),0,.47);
   const hit=ray.intersectObject(mesh,false)[0];
   assert(hit&&hit.face.normal.dot(n)>.99,'Missing or reversed crossing warning at '+[x,z,y])
  }
  assert(!allowed(x,z),'South Stanworth warning post collision at '+[x,z]);
  assert(allowed(...east.at(s,Math.sign(d)*4.4)),'Walk blocked beside the warning at '+[x,z])
 }
 // Keep the full walking line across the zebra open, curb to curb.
 for(let d=-4.9;d<=4.91;d+=.35){
  assert(allowed(...east.at(3.5,d)),'South Stanworth crossing walk at '+d.toFixed(2))
 }
 console.log('South Stanworth zebra, crossing warnings and stall outline checked.');
}
