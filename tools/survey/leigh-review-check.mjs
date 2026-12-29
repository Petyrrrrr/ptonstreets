import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// Fixed world probes before relief. The two turn lanes face the same
// way. Only the arrow on the north side has its texture reversed.
export function checkLeighReview(scene,allowed){
 const down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 function marking(x,z,key='traffic paint'){
  down.ray.origin.set(x,.85,z);
  return down.intersectObject(scene.getObjectByName(key),false)[0]
 }
 // Five slats, four clear intervals and an unpainted parking strip.
 for(let i=0;i<9;i++){
  const x=-135.247-.34246*i,z=-818.665+.00531*i;
  assert.equal(!!marking(x,z),i%2===0,'Leigh approach to John '+i);
  assert(!marking(x-.065,z-4.2),'John approach crosses the parking strip')
 }
 for(const [x,z] of [[-525.223,-822.63],[-539.222,-822.44]]){
  assert(marking(x,z),'Missing Leigh turn divider')
 }
 for(const [x,z] of [[-516.224,-822.752],[-541.921,-822.405]]){
  assert(!marking(x,z),'Leigh divider beyond the two lanes')
 }
 for(const [x,z] of [[-529.35,-820.884],[-529.395,-824.263]]){
  assert(marking(x,z,'road ONLY'),'Missing Bayard turn legend')
 }
 for(const [x,z,dir] of [[-534.419,-820.815,1],[-534.465,-824.194,-1]]){
  const a=marking(x,z-.66,'road left'),b=marking(x,z+.66,'road left');
  assert(a&&b&&(a.uv.x-b.uv.x)*dir>.5,'Wrong arrow to Bayard at '+[x,z])
 }
 function face(key,x,z,y,a){
  const n=new Vector3(Math.sin(a),0,Math.cos(a));
  const ray=new Raycaster(new Vector3(x,y,z).addScaledVector(n,.47),n.clone().negate(),0,.47);
  const hit=ray.intersectObject(scene.getObjectByName(key),false)[0];
  assert(hit&&hit.face.normal.dot(n)>.99,'Missing or reversed '+key+' at '+[x,z]);
  assert(!allowed(x,z),'No Leigh post collision at '+[x,z])
 }
 face('Nassau no entry',-155.465,-823.544,2.34,-1.5553);
 face('Nassau no entry',-341.268,-823.508,2.34,-1.56984);
 face('Nassau no entry',-343.51,-815.922,2.34,-1.56984);
 face('Nassau right one way',-349.349,-815.963,2.42,Math.PI-.02255);
 face('Nassau speed 25',-389.168,-824.447,2.36,1.54824);
 face('Mount Lucas stop face',-540.718,-826.24,2.346,1.58342);
 for(const [x,z] of [[-514.275,-826.571],[-514.172,-818.987],[-536.773,-826.265],[-536.67,-818.682]]){
  face('Nassau Leigh turns',x,z,2.34,1.58438)
 }
 for(const [x,z] of [[-155.478,-824.282],[-341.27,-824.25],[-343.51,-815.18],
  [-349.365,-815.22],[-389.151,-825.185],[-396.36,-825.35],[-514.28,-827.31],
  [-514.16,-818.25],[-536.78,-827],[-536.66,-817.94]]){
  assert(allowed(x,z),'Leigh sidewalk blocked at '+[x,z])
 }
}
