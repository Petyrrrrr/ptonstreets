import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {edges,residentialPaths} from '../../site/downtown/residential-review.js';

export function checkResidentialReview(scene,allowed,trunks){
 const {pine,moran,bayard,clay,quarry,humbert}=edges;
 const road=scene.getObjectByName('traffic paint');
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 function painted([x,z]){
  ray.ray.origin.set(x,.8,z);
  return ray.intersectObject(road,false).length>0
 }
 assert(painted(pine.at(15,2.72))&&painted(pine.at(127,2.47)),'Pine parking tees and yellow edge');
 assert(!painted(pine.at(127,0)),'Pine has no yellow center line');
 assert(painted(bayard.at(54,0)),'Bayard turn arrow missing');
 const tile=d=>[[moran.at(71,d),moran.at(72,d),moran.at(72,d+.12),moran.at(71,d+.12)]];
 const west=tile(-4.15),east=tile(4.04);
 const result=residentialPaths({walk:[east,west],grass:[]});
 assert.deepEqual(result.walk,[east]);assert.deepEqual(result.grass,[west]);
 for(const [way,s,d] of [[clay,111,5.22],[quarry,119,-3.98],[moran,65,-3.96],[humbert,96,4.15]]){
  const [x,z]=way.at(s,d);
  assert(trunks.some(([u,v])=>Math.hypot(x-u,z-v)<.1),'Missing verge fixture at '+[x,z]);
  assert(allowed(...way.at(s)),'Blocked approach opposite '+[x,z])
 }
 // The return must remain north of the mapped lane and its narrow verge.
 // Check both ends from the road, before the terrain warp is applied.
 const across=new Raycaster(new Vector3(),new Vector3(0,0,-1),2.25,3.42);
 for(const x of [270.5,280.7]){
  const z=-388.61-(x-268.03)*1.88/54.25;
  across.ray.origin.set(x,.97,z);
  assert(across.intersectObject(scene,true).length,'Missing Humbert Lane fence at '+x);
  for(const d of [-1.4,0,1.4])assert(allowed(x,z+d),'Blocked Humbert Lane at '+[x,z+d])
 }
 console.log('Bayard arrows, Pine edge, Moran verge and four curb fixtures checked.')
}
