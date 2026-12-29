// Before relief. Keep the interrupted center paint, separate Carnahan
// crossings and the observed grass edges on the two sides of the school.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

export function checkSchoolAvenues({scene,allowed,trunks}){
 const down=new Vector3(0,-1,0);
 function at(x,z,key='traffic paint'){
  return new Raycaster(new Vector3(x,1,z),down,0,1.02).intersectObject(scene.getObjectByName(key),false)[0]?.point.y
 }
 for(const [x,z] of [[390.991,-488.878],[467.005,-484.953],[503.991,-482.359],[701.009,-467.001],
                     [1014.992,-446.5],[1195.006,-434.989],[396.988,-912.041],[478.009,-904.894]]){
  assert(Math.abs(at(x,z)-.0225)<.001,'Missing avenue center pair '+[x,z])
 }
 for(const [x,z] of [[439.994,-485.392],[566.009,-477.684],[1074.993,-442.586],[432.989,-908.138]]){
  assert.equal(at(x,z),undefined,'Avenue center should stay unmarked '+[x,z])
 }
 for(let i=-4;i<4;i++){
  const x=145.131-i*.0372,z=-929.26+i*.85;
  assert(Math.abs(at(x,z)-.027)<.001,'Henry crossing '+i);
  assert.equal(at(x,z-.422),undefined,'Henry bars joined '+i);
  assert(allowed(x,z),'Blocked Henry crossing '+i)
 }
 for(const [x,z,key] of [[410.396,-493.23,'grass'],[419.357,-492.381,'asphalt'],[205.246,-931.386,'grass'],
   [229.658,-930.113,'asphalt'],[358.432,-920.78,'grass'],[1000.171,-875.29,'grass'],[1014.634,-865.909,'grass']]){
  assert(Math.abs(at(x,z,key)-.163)<.001,'Missing '+key+' by school '+[x,z])
 }
 for(const [x,z] of [[473.566,-480.827],[1205.662,-438.077],[152.106,-925.518],[993.447,-874.948]]){
  assert.equal(trunks.filter(([u,v])=>Math.hypot(x-u,z-v)<.155).length,1,'Missing or doubled avenue post '+[x,z]);
  assert(!allowed(x,z),'Walk through verge fixture '+[x,z])
 }
 for(const [x,z] of [[426.424,-487.279],[546.792,-475.974],[659.014,-471],[1045.393,-446.961],
   [1158.201,-437.58],[86.779,-933.522],[206.724,-929.609],[314.686,-919.341],
   [446.22,-909.7],[1003.304,-869.949]]){
  for(const d of [-2,0,2])assert(allowed(x+d,z),'Blocked avenue approach '+[x+d,z])
 }
}
