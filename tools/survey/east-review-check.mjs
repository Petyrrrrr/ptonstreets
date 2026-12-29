import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {eastAxis,eastLayout,hatchStripes,SIGN} from '../../site/downtown/east-review.js';

// Pre-relief world coordinates. WAY is mapped way 11647224 in node order,
// South Stanworth first. Ea01 and Ea02 pin distance and side independently
// of the estimated layout.
const WAY=[[-252.15,-628.73],[-246.33,-631.19],[-240.5,-635.15],[-235.13,-640.87],
 [-231.26,-646.48],[-227.78,-653.74],[-225.23,-660.62],[-223.52,-668.03],[-223.11,-680.27],
 [-224.43,-745.92],[-227.48,-753.25],[-231.31,-759.45],[-235.78,-763.9]];

export function checkEastReview(scene,allowed){
 const {at,yaw}=eastAxis(WAY),{crossing,signs,hatch,hydrants}=eastLayout;
 for(const [m,d,x,z] of [[39.991,.427,-226.02,-657.26],[110.239,1.14,-222.914,-727.255]]){
  const [u,v]=at(m,d);
  assert(Math.hypot(u-x,v-z)<.02,'East Stanworth distances drifted from the station at '+m)
 }
 const [cx,cz]=at(crossing);
 assert(Math.hypot(cx+223.52,cz+668.03)<.02,'East Stanworth crossing node moved');
 const named=key=>{
  let found;scene.traverse(o=>{if(!found&&o.name.endsWith(key))found=o});
  assert(found,'Missing mesh '+key);return found
 };
 // A few short downward casts against the paint mesh.
 const paint=named('traffic paint'),down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 const painted=([x,z])=>{
  down.ray.origin.set(x,.84,z);
  return down.intersectObject(paint,false).some(h=>Math.abs(h.point.y-hatch.y)<.001)
 };
 // The hatching stays in the left lane, clear of the mapped crossing.
 assert(hatch.from-crossing>=2,'East Stanworth hatching overlaps the crossing');
 assert(hatch.outer>-3.3&&hatch.inner<0&&hatch.from<hatch.to,'East Stanworth hatching leaves its lane');
 const stripes=hatchStripes(hatch);
 assert(stripes.length>=4,'East Stanworth hatching lost its stripes');
 for(const [[a,u],[b,v]] of stripes){
  const m=(a+b)/2,d=(u+v)/2;
  assert(painted(at(m,d)),'Missing East Stanworth hatch at '+[m,d]);
  // Halfway to the next stripe along the road is bare asphalt.
  if(m+hatch.step<hatch.to)assert(!painted(at(m+hatch.step/2,d)),'East Stanworth hatch merged at '+m)
 }
 assert(!painted(at((hatch.from+hatch.to)/2,1.8)),'East Stanworth hatch spread to the right lane');
 // Each walking figure faces its own traffic. A grey back cannot satisfy this.
 const face=named('East Stanworth walker'),y=SIGN.bottom+SIGN.size/2;
 for(const [m,d] of signs){
  assert(Math.abs(m-crossing)>=2,'East Stanworth sign stands on the crossing at '+m);
  const [x,z]=at(m,d),angle=yaw(m)+(d<0?Math.PI:0);
  const n=new Vector3(Math.sin(angle),0,Math.cos(angle));
  const eye=new Vector3(x,y,z).addScaledVector(n,1.1);
  const hit=new Raycaster(eye,n.clone().negate(),0,1.1).intersectObject(face,false)[0];
  assert(hit&&hit.face.normal.dot(n)>.999,'Wrong direction of East Stanworth sign at '+m)
 }
 // One hydrant per sighting, both on the left verge as noted.
 assert(hydrants.length===2&&Math.abs(hydrants[0][0]-hydrants[1][0])>30,
  'East Stanworth hydrants duplicated');
 // Posts and hydrants block their spot in the verge but leave the walk open.
 for(const [m,d] of [...signs,...hydrants]){
  assert(Math.abs(d)>3.5&&Math.abs(d)<4.3,'East Stanworth post leaves the verge at '+[m,d]);
  assert(!allowed(...at(m,d)),'Missing East Stanworth post at '+[m,d]);
  assert(allowed(...at(m,Math.sign(d)*4.8)),'East Stanworth post blocks the walk at '+[m,d])
 }
 console.log('East Stanworth hatching, crossing signs and hydrants checked.')
}
