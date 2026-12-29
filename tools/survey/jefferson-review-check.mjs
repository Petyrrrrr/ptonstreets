import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// Sample the model before relief. Check the raised verge top inside the
// former asphalt, the open walking lines, then each pair of approach faces.
export function checkJeffersonReview(scene,allowed){
 const grass=scene.getObjectByName('grass');
 const stripes=scene.getObjectByName('Nassau Jefferson object marker');
 const signs=scene.getObjectByName('Nassau Jefferson school');
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 for(const [x,z,a] of [[383.814,-392.582,.11315],[375.357,-481.16,.0581],
     [374.605,-504.143,.01579],[375.927,-591.114,-.02954],[379.999,-726.052,-.03645]]){
  const c=Math.cos(a),s=Math.sin(a);
  for(const offset of [-3.23,0,3.23]){
   ray.ray.origin.set(x+c*offset,.62,z-s*offset);
   const raised=ray.intersectObject(grass,false).some(t=>Math.abs(t.point.y-.159)<.001);
   assert.equal(raised,offset!==0,'Jefferson taper at '+[x,z,offset])
  }
  for(let d=-9;d<=9;d+=.2)for(const u of [-4.62,0,4.62]){
   // At Franklin the existing street blades stand on the east walk
   // at (384.046,-718.647). Pass behind the pole on the way to the ramp.
   const bend=z< -720&&u>0?.32*Math.max(0,1-Math.abs(d-7.24)/2.6):0;
   assert(allowed(x+c*(u+bend)+s*d,z-s*(u+bend)+c*d),'Jefferson walking line at '+[x,z,u,d])
  }
 }
 assert(!allowed(384.046,-718.647),'Retain the Franklin street blade collision');
 assert.equal(stripes.geometry.attributes.position.count,14*4,'Opposing warning boards on Jefferson');
 assert.equal(signs.geometry.attributes.position.count,2*4,'School warnings at Hawthorne and Franklin');
 for(const [x,z] of [[381.485,-869.82],[391.549,-943.23]]){
  assert(!allowed(x,z)&&allowed(x+Math.sign(x-386)*.86,z),'Jefferson sign clearance at '+z)
 }
 // On the northern bend the sign count comes from the long and short
 // views. Keep the two all-way approaches distinct from the Valley stop.
 for(const [key,count] of [['chevron',3],['all way',4],['stop warning',6],
                            ['keep right',1],['yield',1]]){
  const board=scene.getObjectByName('Nassau Jefferson '+key);
  assert.equal(board?.geometry.attributes.position.count,4*count,'Jefferson '+key)
 }
 // Road quads are cut at terrain diagonals. Probe the word positions
 // in the correct lane and order, independent of mesh tessellation.
 for(const [x,z,d] of [[457.48,-1265.2,1],[458.20,-1376.85,-1],
                       [464.99,-1474.07,1],[465.00,-1568.73,-1]]){
  for(const [i,k] of ['STOP','AHEAD'].entries()){
   const word=scene.getObjectByName('Nassau Jefferson '+k);
   ray.ray.origin.set(x,.62,z-4*i*d);
   assert(ray.intersectObject(word,false).length,'Jefferson '+k+' at '+z);
   ray.ray.origin.set(x-3.38*d,.62,z-4*i*d);
   assert(!ray.intersectObject(word,false).length,'Keep the opposite lane clear at '+z)
  }
 }
 for(const [x,z] of [[457.65,-1314.73],[465.09,-1524.85],[477.01,-1841.75],
                     [478.3,-1882],[390.99,-2004.52]]){
  assert(allowed(x,z),'Jefferson through route at '+[x,z])
 }
 console.log('Jefferson crossings, curb extensions, signs and walking lines checked.');
}
