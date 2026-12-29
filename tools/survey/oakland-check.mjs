// Pre-relief road striping, curb openings and street furniture.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

export function checkOakland({scene,allowed,trunks}){
 const down=new Vector3(0,-1,0);
 function at(x,z,key='traffic paint'){
  return new Raycaster(new Vector3(x,1,z),down,0,1.02).intersectObject(scene.getObjectByName(key),false)[0]?.point.y
 }
 for(const [x,z] of [[750.05,-1193.23],[979.08,-1179]]){
  for(let i=-8;i<=8;i++){
   const a=x-.024*i,b=z+.3847*i;
   assert.equal(Math.abs(at(a,b)-.027)<.001,i%2===0,'Check Oakland bars and gaps at '+[a,b]);
   assert(allowed(a,b),'Blocked Oakland zebra '+[a,b])
  }
 }
 for(const [x,z] of [[760.993,-1192.457],[964.007,-1180.054],[1124.993,-376.458]]){
  assert(Math.abs(at(x,z)-.0225)<.001,'Missing yellow pair '+[x,z])
 }
 assert.equal(at(846.993,-1187.104),undefined,'Keep Oakland unmarked midblock');
 assert(Math.abs(at(976.363,-1178.081)-.027)<.001,'Missing Oakland stop line');
 for(const [x,z,key] of [[877.115,-1180.747,'grass'],[875.785,-1181.03,'concrete'],[893.183,-1179.877,'asphalt']]){
  assert(Math.abs(at(x,z,key)-.163)<.001,'Check Oakland lawn and openings '+[x,z])
 }
 for(const [x,z] of [[976.382,-1175.336],[937.571,-1187.564],[908.856,-1187.209],
                      [1205.264,-366.134],[1008.876,-389.199]]){
  assert.equal(trunks.filter(([u,v])=>Math.hypot(x-u,z-v)<.14).length,1,'Check street fixture '+[x,z]);
  assert(!allowed(x,z),'Missing collision at '+[x,z])
 }
 // Hamilton looking east at Harrison. Check both stripes, the divider,
 // and that the old pair has gone from the left-only lane.
 for(const d of [-1.642,-1.41,-.116,.116,1.526]){
  const y=at(1195-.06438*d,-372.057+.99792*d);
  assert.equal(Math.abs(y-.0225)<.001,Math.abs(d)>1,'Hamilton divider and shifted lines '+d)
 }
 for(const [x,z,key] of [[1182.713,-372.85,'road left'],[1203.742,-371.493,'road left'],
   [1198.68,-371.82,'road ONLY'],[1205.304,-374.411,'shared lane'],[1157.621,-371.533,'shared lane']]){
  assert(Math.abs(at(x,z,key)-.029)<.001,'Missing '+key+' on Hamilton at '+[x,z])
 }
 assert(!trunks.some(([x,z,r])=>r===1.27&&x>1155&&x<1212&&z> -373&&z< -362),
  'Parked vehicle obstructs eastbound lane at Harrison');
 for(const [x,z] of [[765.97,-1192.263],[876.058,-1185.412],[946.623,-1181.02],
   [1008.546,-384.087],[1154.711,-374.657],[1205.602,-371.373]]){
  for(const s of [-1,1]){
   const d=s*(x>999?6.24:4.863);
   assert(allowed(x-.064*d,z+.998*d),'Check walking edge at '+[x,z,d])
  }
 }
}
