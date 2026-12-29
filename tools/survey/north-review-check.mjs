import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// Pre-relief world coordinates at the Bayard end of North Stanworth Drive
// (way 448509235). The frame copies the mapped end point (-541.98,-774.37)
// and the unit vector of the final straight toward (-532.75,-776.22). It
// does not call the module under test. d is positive to the north.
export function checkNorthReview(scene,allowed){
 const a=.980499,b=-.196525;
 const at=(s,d)=>[-541.98+a*s+b*d,-774.37+b*s-a*d];
 const named=key=>{
  const mesh=scene.getObjectByName(key);
  assert(mesh,'Missing mesh '+key);
  return mesh
 };
 const face=named('Nassau North Stanworth stop'),metal=named('Nassau North Stanworth metal');
 const n=new Vector3(a,0,b);
 // Probe off the octagon centre, where the fan triangles meet.
 const [x,z]=at(10.5,5.34),y=2.6;
 // No03 heading b: the westbound approach sees the red face.
 const front=new Raycaster(new Vector3(x,y,z).addScaledVector(n,2),n.clone().negate(),0,2);
 const hit=front.intersectObject(face,false)[0];
 assert(hit&&hit.face.normal.dot(n)>.99,'Missing or reversed North Stanworth stop');
 // From Bayard only the metal back is visible.
 const rear=new Raycaster(new Vector3(x,y,z).addScaledVector(n,-1),n,0,1.2);
 assert(rear.intersectObjects([metal,face],false)[0]?.object===metal,'Stop face seen from Bayard');
 assert.equal(metal.material.polygonOffsetFactor,face.material.polygonOffsetFactor);
 // The post stands at d = 5.24, beyond the walkable band but on the verge.
 const [px,pz]=at(10.5,5.04),north=new Vector3(b,0,-a);
 const post=new Raycaster(new Vector3(px,1.2,pz),north,0,.4);
 assert(post.intersectObject(named('base'),false).length,'Missing North Stanworth stop post');
 // Neither the road nor the north verge is blocked, near the post or at the corner.
 for(const s of [8,9.5,10.5,11.5,13])for(const d of [-2,0,4.55]){
  assert(allowed(...at(s,d)),'Obstructed North Stanworth at '+[s,d])
 }
 console.log('North Stanworth west stop face, back, post and walk checked.')
}
