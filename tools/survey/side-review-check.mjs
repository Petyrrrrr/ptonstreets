import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// Probe the pre-relief world geometry on both sides of each join.
export function checkSideReview(scene,allowed){
 const down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1.01);
 function top(x,z,key='traffic paint'){
  down.ray.origin.set(x,1,z);
  return down.intersectObject(scene.getObjectByName(key),false)[0]?.point.y
 }
 // Each Hillside pair ends within the approach, and the Laurel
 // Circle mouth must stay unpainted. The arrows have opposing heads.
 for(const [x,z] of [
  [933.308,-1393.167],[933.321,-1393.398],[942.673,-1390.932],
  [767.605,-1403.093],[767.591,-1402.861],[201.029,-782.273],
  [197.957,-782.372],[45.048,-867.636],[44.958,-864.563],
  [201.2,-782.633],[197.79,-782.012],[44.688,-867.812],[45.318,-864.387]
 ]){
  assert(top(x,z)>.02,'Missing stripe or arrow at '+[x,z])
 }
 for(const [x,z] of [[733.36,-2316.108],[891.395,-1395.718],[201.2,-781.913],
  [197.79,-782.732],[45.408,-867.812],[44.598,-864.387]]){
  assert.equal(top(x,z),undefined,'Unwanted stripe or arrow facing the wrong way at '+[x,z])
 }
 // Cover the generic margins while preserving paths round the island,
 // both sides of Hillside, and the short aprons across the new grass.
 for(const [x,z,key,y] of [
  [688.103,-2280.972,'grass',.154],[618.32,-2187.028,'grass',.16],
  [692.967,-2287.197,'concrete',.162],[669.15,-2256.719,'asphalt',.162],
  [627.241,-2176.156,'concrete',.162],[636.649,-2187.207,'concrete',.162],
  [616.008,-2202.37,'concrete',.162],[608.163,-2190.416,'concrete',.162],
  [891.115,-1391.103,'grass',.154],[858.378,-1393.139,'concrete',.162],
  [824.223,-1395.077,'asphalt',.162],[944.882,-1388.609,'concrete',.165],
  [202.828,-753.02,'grass',.155]
 ]){
  assert(Math.abs(top(x,z,key)-y)<.001,'Missing '+key+' at '+[x,z]);
  if(key!=='grass')assert(!(top(x,z,'grass')>=y),'Grass over apron at '+[x,z])
 }
 const stops=scene.getObjectByName('Mount Lucas stop face');
 for(const [x,z,a] of [[734.864,-2314.807,5.3544],[942.463,-1388.865,4.65395],
  [757.389,-1407.401,1.51236],[193.738,-740.103,3.07799],[36.522,-870.168,1.54145]]){
  const n=new Vector3(Math.sin(a),0,Math.cos(a));
  const ray=new Raycaster(new Vector3(x,2.346,z).addScaledVector(n,.47),n.clone().negate(),0,.47);
  const hit=ray.intersectObject(stops,false)[0];
  assert(hit&&hit.face.normal.dot(n)>.99,'Missing or reversed side-street stop at '+[x,z]);
  assert(!allowed(x,z),'Missing stop collision at '+[x,z])
 }
 for(const [x,z] of [[727.747,-2319.627],[790.567,-1405.82],[205.5,-842.824],[60.491,-861.628]]){
  assert(!allowed(x,z),'Missing side-street hydrant or lamp collision at '+[x,z])
 }
 for(const [x,z] of [[736.884,-2315.471],[621.01,-2199.16],[616.6,-2182.06],[945.15,-1392.59],
  [791.85,-1406.14],[201.029,-782.273],[45.048,-867.636],[60.44,-861.014]]){
  assert(allowed(x,z),'Blocked side street at '+[x,z])
 }
}
