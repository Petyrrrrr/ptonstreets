import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// Use world coordinates before relief to catch an apron covered by grass.
export function checkMansgroveReview(scene,allowed){
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1.03);
 const keys=['grass','asphalt','concrete'].map(k=>scene.getObjectByName(k));
 for(const [x,z,key]of [
  [526.406,-2024.767,'grass'],[522.725,-2027.159,'concrete'],[516.846,-2030.978,'asphalt'],
  [471.985,-2049.435,'grass'],[462.898,-2055.29,'asphalt'],[457.308,-2058.892,'concrete'],
  [471.465,-2060.405,'concrete'],[491.085,-2047.691,'grass']
 ]){
  ray.ray.origin.set(x,1,z);
  const hit=ray.intersectObjects(keys,false)[0];
  assert.equal(hit?.object.name,key,'Mansgrove surface at '+[x,z]);
  assert(Math.abs(hit.point.y-(key==='grass'?.154:.162))<.0001)
 }
 for(const [x,z]of [[524.932,-2021.576],[476.58,-2052.5],[502.42,-2035.14],[106.55,-1491.282]]){
  assert(allowed(x,z),'Review position blocked at '+[x,z])
 }
}
