import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {wigginsParking} from '../../site/downtown/wiggins-review.js';

export function checkWigginsReview(scene,allowed){
 const source=[233.716,-191.085,233.589,-197.57,-1.59034,0,.43,362613428];
 const keep=[234.477,-152.174,234.35,-158.659,-1.59034,0,.43,362613428];
 const paint={curbside:[keep,source]},original=structuredClone(paint);
 const {curbside}=wigginsParking(paint);
 assert.deepEqual(paint,original);
 assert.equal(curbside.length,2);
 assert.equal(curbside[0],keep);
 const [x,z,,,angle,,chance]=curbside[1];
 assert(Math.hypot(x-224.839,z+197.399)<.005&&Math.sin(angle)>.99&&chance===.43,
  'West parking bay or original occupancy lost on Vandeventer');

 const down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1.01);
 function top(x,z,key='traffic paint'){
  down.ray.origin.set(x,1,z);
  return down.intersectObject(scene.getObjectByName(key),false)[0]?.point.y
 }
 for(const [x,z] of [[225.808,-197.408],[225.064,-236.304],[227.608,-273.738],
  [227.839,-273.742],[229.635,-281.934],[239.523,-118.203],[258.914,-113.597],
  [361.506,-111.025],[432.277,-108.645]]){
  assert(top(x,z)>.02,'Missing west bay, approach pair or stop bar at '+[x,z])
 }
 // Preserve the yellow pair beyond each side of Humbert and ensure
 // neither stripe runs through its mouth. These probes use Wiggins only.
 for(const x of [267,273,277,283]){
  const slope=x<275?3.1/42.78:2.12/52.02,z=-294.73-(x-275.08)*slope;
  for(const d of [-.116,.116]){
   assert.equal(!!top(x,z+d),x<270||x>280,'Incorrect Wiggins break near '+x)
  }
 }
 for(const [x,z] of [[237.516,-112.418],[237.681,-120.558],
  [475.339,-180.944],[475.106,-172.87]]){
  assert(Math.abs(top(x,z,'concrete')-.166)<.001,'Missing tactile panel at '+[x,z])
 }
 function face(key,x,z,a,y){
  const n=new Vector3(Math.sin(a),0,Math.cos(a));
  const ray=new Raycaster(new Vector3(x,y,z).addScaledVector(n,.47),n.clone().negate(),0,.47);
  const hit=ray.intersectObject(scene.getObjectByName(key),false)[0];
  assert(hit&&hit.face.normal.dot(n)>.99,'Missing or reversed '+key+' at '+[x,z])
 }
 for(const [x,z,a] of [[232.461,-281.929,.01954],[239.937,-120.313,1.55049],
  [475.149,-105.978,-1.59896]]){
  face('Mount Lucas stop face',x,z,a,2.346);
  assert(!allowed(x,z),'Missing stop collision at '+[x,z])
 }
 face('Nassau Willow private',474.55,-173.126,1.949,1.61);
 face('Nassau Willow private',474.164,-180.765,1.154,1.61);
 face('Nassau Vandeventer parking side',233.365,-237.788,.01954,2.398);
 for(const [x,z] of [[223.637,-236.276],[400.8,-108.12],[444.717,-106.681],[239.182,-286.784]]){
  assert(!allowed(x,z),'Missing meter or post collision at '+[x,z])
 }
 for(const [x,z] of [[222.762,-236.31],[243.329,-118.402],[412.9,-110.723],[480.757,-178.676],
  [250.822,-295.148],[229.813,-230.791]]){
  assert(allowed(x,z),'Blocked review or sidewalk at '+[x,z])
 }
}
