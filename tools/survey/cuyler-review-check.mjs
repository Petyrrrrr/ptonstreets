import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// World probes before relief. Check the actual surface, including
// the spaces between the bars, independently of the road frames.
export function checkCuylerReview(scene,allowed){
 const down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1.01);
 function top(x,z,key='traffic paint'){
  down.ray.origin.set(x,1,z);
  return down.intersectObject(scene.getObjectByName(key),false)[0]?.point.y
 }
 // Seven perpendicular bars at Jefferson and eleven following the
 // angle of Ewing, where the old six-bar crossing must be absent.
 for(let i=-6;i<=6;i++){
  assert.equal(!!top(477.987-.03279*i,-1726.338+.47136*i),i%2===0,'Jefferson crossing '+i)
 }
 for(let i=-10;i<=10;i++){
  assert.equal(!!top(895.357+.0497*i,-1700.63+.32234*i),i%2===0,'Ewing crossing '+i)
 }
 for(const [x,z] of [[481.021,-1727.882],[487.472,-1725.795],[487.456,-1725.563],
  [627.987,-1694.625],[627.756,-1694.633],[629.521,-1736.597],[629.289,-1736.605],
  [876.724,-1701.803],[876.71,-1701.572],[892.552,-1699.184]]){
  assert(top(x,z)>.02,'Missing stop or approach line at '+[x,z])
 }
 for(const [x,z] of [[627.206,-1679.643],[628.746,-1715.861],[629.122,-1715.83],
  [746.917,-1708.876],[762.741,-1707.81],[868.735,-1702.242]]){
  assert.equal(top(x,z),undefined,'Unexpected stripe through open lane at '+[x,z])
 }
 // The pale entrance paths and asphalt drive aprons must remain
 // unobstructed where both modelled sidewalks became grass.
 for(const [x,z,key,y] of [
  [618.238,-1558.891,'grass',.154],[629.643,-1867.683,'concrete',.162],
  [647.13,-1903.159,'grass',.154],[687.01,-1899.207,'grass',.154],
  [593.539,-1723.082,'grass',.154],[641.82,-1710.41,'grass',.154],
  [859.985,-1707.132,'grass',.154],[619.893,-1595.822,'concrete',.162],
  [628.794,-1601.132,'asphalt',.162],[630.39,-1640.53,'asphalt',.162],
  [518.525,-1728.08,'asphalt',.162],[796.624,-1710.499,'asphalt',.162],
  [477.712,-1722.388,'concrete',.165],[478.262,-1730.289,'concrete',.165]
 ]){
  assert(Math.abs(top(x,z,key)-y)<.001,'Missing '+key+' apron at '+[x,z]);
  if(key!=='grass')assert(!(top(x,z,'grass')>=y),'Grass over apron at '+[x,z])
 }
 function face(key,x,z,y,a){
  const n=new Vector3(Math.sin(a),0,Math.cos(a));
  const ray=new Raycaster(new Vector3(x,y,z).addScaledVector(n,.47),n.clone().negate(),0,.47);
  const hit=ray.intersectObject(scene.getObjectByName(key),false)[0];
  assert(hit&&hit.face.normal.dot(n)>.99,'Missing or reversed '+key+' at '+[x,z]);
  assert(!allowed(x,z),'No Cuyler or Dempsey post collision at '+[x,z])
 }
 face('Mount Lucas stop face',479.997,-1730.028,2.346,1.50135);
 face('Mount Lucas stop face',632.138,-1706.714,2.346,-.03554);
 face('Mount Lucas stop face',625.233,-1727.223,2.346,Math.PI-.03735);
 face('Nassau street directory',476.884,-1730.655,2.65,-.06945);
 face('Nassau street directory',757.88,-1703.934,2.65,-.05676);
 face('Nassau Dempsey curve',636.288,-1814.6,2.395,-.03729);
 for(const [x,z] of [[476.925,-1731.244],[757.841,-1703.275],[637.148,-1814.566],
  [618.058,-1549.891],[627.052,-1549.561],[628.63,-1715.86],[762.74,-1707.81]]){
  assert(allowed(x,z),'Blocked Dempsey or Cuyler walkway at '+[x,z])
 }
}
