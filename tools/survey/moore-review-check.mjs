import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// World coordinates before relief, independent of the chainages used
// to place the new Moore Street furniture and markings.
export function checkMooreReview(scene,allowed){
 const paint=scene.getObjectByName('traffic paint');
 const down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 function stripe(x,z){
  down.ray.origin.set(x,.85,z);
  return down.intersectObject(paint,false).length>0
 }
 // Three meter pairs on the west and the two yellow lines ending
 // short of the northbound stop at Hamilton.
 for(const [x,z] of [[484.859,-62.317],[483.708,-87.33],[475.05,-288.012],
  [475.348,-282.015],[476.533,-293.756]]){
  assert(stripe(x,z),'Missing Moore marking at '+[x,z])
 }
 for(const [x,z] of [[489.822,-62.593],[476.815,-268.09],[473.017,-293.446],
  [475.84,-305.387],[477.66,-305.523]]){
  assert(!stripe(x,z),'Unexpected Moore marking at '+[x,z])
 }
 // Ten white bars with nine clear gaps. The old eight-bar crossing
 // extended farther into the mouth of Guyot.
 for(let i=-9;i<=9;i++){
  assert.equal(stripe(506.171+.43663*i,-1098.749+.01804*i),i%2!==0,'Guyot crossing sample '+i)
 }
 assert(!stripe(506.757,-1100.436),'Old Guyot crossing extends past the new bars');

 function face(key,x,z,y,a){
  const n=new Vector3(Math.sin(a),0,Math.cos(a));
  const ray=new Raycaster(new Vector3(x,y,z).addScaledVector(n,.47),n.clone().negate(),0,.47);
  const hit=ray.intersectObject(scene.getObjectByName(key),false)[0];
  assert(hit&&hit.face.normal.dot(n)>.99,'Missing or reversed '+key+' at '+[x,z]);
  assert(!allowed(x,z),'No Moore post collision at '+[x,z])
 }
 face('Mount Lucas stop face',479.204,-294.263,2.346,.08835);
 face('Mount Lucas stop face',487.007,-900.26,2.346,-1.64229);
 face('Mount Lucas stop face',518.175,-1106.281,2.346,1.50147);
 face('Nassau Moore school distance',490.495,-770.687,1.91,Math.PI-.0212);
 face('Nassau Moore no outlet',474.55,-173.126,2.437,1.949);
 face('Nassau Moore no outlet',474.164,-180.765,2.437,1.154);
 for(const [x,z] of [[506.31,-1118.592],[505.035,-1121.439]]){
  face('Nassau Moore chevron',x,z,1.47,.117)
 }
 // Three west-side signs on the north corners at Park, Willow and
 // Henry. Probe the lower blade in the real street directory.
 for(const [x,z,a] of [[480.847,-114.442,1.63954],[476.981,-181.18,1.62783],
  [493.495,-908.019,1.53973]]){
  face('Nassau street directory',x,z,2.65,a)
 }
 for(const [x,z] of [[482.276,-74.731],[491.622,-106.72],[476.988,-168.054],[479.46,-294.851],
  [489.602,-769.925],[503.597,-896.977],[492.788,-911.421],[506.995,-1118.898]]){
  assert(allowed(x,z),'Blocked Moore sidewalk at '+[x,z])
 }
}
