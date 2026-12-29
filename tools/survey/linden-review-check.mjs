import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// Independent world coordinates on the Linden approaches before relief.
export function checkLindenReview(scene,allowed){
 const down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 function hits(x,z,key='traffic paint'){
  down.ray.origin.set(x,.85,z);
  return down.intersectObject(scene.getObjectByName(key),false).length>0
 }
 // Looking up Linden from 76. STOP comes first. The five transverse
 // bars end before the yellow pair and leave the opposing lane bare.
 assert(hits(988.269,-351.826,'Lucas word STOP')&&hits(988.849,-357.064,'Lucas word AHEAD'),
  'Check the northbound warning at Hamilton');
 for(let i=0;i<9;i++){
  const x=989.57+.0375*i,z=-363.574-.339*i;
  assert.equal(hits(x,z),i%2===0,'Hamilton bar or gap '+i);
  assert(!hits(x-3.54,z-.392),'Hamilton warning extends into the southbound lane')
 }
 for(const [x,z] of [[991.022,-375.769],[989.274,-394.359],[1005.409,-660.495]]){
  assert(hits(x,z),'Missing Linden stop bar at '+[x,z])
 }
 for(const [x,z] of [[990.18,-385.3],[1004.06,-670.43],[980.74,-871.55]]){
  assert(!hits(x,z),'Paint in the open intersection at '+[x,z])
 }
 // Both Franklin approaches, the two side zebras and Henry's east arm.
 // Check the intervening gaps too, including the old centered six-bar set.
 for(const [x,z,dx,dz,count] of [[1003.89,-663.705,.8446,.0214,8],[1003.121,-678.528,.746,-.087,9],
  [998.514,-670.909,-.072,.829,8],[1009.566,-670.059,-.056,.83,8],[986.07,-871.345,-.0327,.8314,8]]){
  for(let i=1-count;i<count;i++){
   assert.equal(hits(x+i*dx/2,z+i*dz/2),(i+count)%2!==0,'Linden crossing at '+[x,z]+' sample '+i)
  }
 }
 const plate=scene.getObjectByName('Mount Lucas stop face');
 for(const [x,z,a] of [[992.908,-375.449,-.11],[987.385,-394.655,Math.PI-.108],[1007.611,-660.94,-.025],
  [988.414,-875.077,1.53308],[999.056,-680.343,-3.02419],[961.804,-1067.573,.11622]]){
  const n=new Vector3(Math.sin(a),0,Math.cos(a));
  const front=new Raycaster(new Vector3(x,2.346,z).addScaledVector(n,2),n.clone().negate(),0,2);
  const hit=front.intersectObject(plate,false)[0];
  assert(hit&&hit.face.normal.dot(n)>.99,'Missing or reversed stop at '+[x,z]);
  assert(!allowed(x,z),'No collision at Linden stop '+[x,z])
 }
 // The pickets at 155 must stop before each front path and drive.
 // Test close to the rails so the surrounding houses cannot intervene.
 for(const [x,z,rail] of [[1001.197,-744.687,true],[1000.55,-750.269,false],
  [999.736,-757.292,true],[998.59,-767.17,false],[998.253,-770.087,false]]){
  const ray=new Raycaster(new Vector3(x-.21,.258,z),new Vector3(1,0,0),0,.42);
  assert.equal(ray.intersectObject(scene.getObjectByName('base'),false).length>0,rail,'Picket or gate at '+[x,z])
 }
 for(const [x,z] of [[993.534,-375.38],[986.748,-394.724],[1008.311,-660.922],
  [999.184,-751.067],[954.047,-1062.943]]){
  assert(allowed(x,z),'Obstructed Linden sidewalk at '+[x,z])
 }
}
