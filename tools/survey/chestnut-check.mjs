import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// Two different raised entries lead away from Chestnut. Check their
// bearings and the rear setback before applying the local grade.
export function checkChestnut(scene){
 const layers=['base','concrete','asphalt'].map(name=>scene.getObjectByName(name));
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,3);
 function top(x,z){
  ray.ray.origin.set(x,2.3,z);
  return ray.intersectObjects(layers,false)[0]?.point.y;
 }
 const flight=[-20.29,-20.76,-21.23,-21.49].map(z=>top(679.119,z));
 const deck=top(679.119,-22.32);
 assert.ok(flight[0]>.3&&flight[1]>flight[0]+.22&&flight[2]>flight[1]+.22&&
  flight[3]>flight[2]+.09&&Math.abs(flight[3]-deck)<.025,'Rise north to the gabled porch at 236');
 const [porch,steps,path,gap]=[676.82,677.745,679.01,679.936].map(x=>top(x,-28.717));
 assert.ok(porch>steps&&steps>path&&path>gap&&deck>porch+.31,
  'Descend east through the hedge from the lower yellow wing');
 for(const [x,z] of [[680.27,-21.74],[681.43,-28.717]]){
  const walk=top(x,z);
  assert.ok(walk>.11&&walk<.17,'Keep both sets of steps off the Chestnut footway');
 }
 const tiles=scene.getObjectByName('Slate courses');
 function roof(x){
  ray.ray.origin.set(x,8.7,-31.5);
  return ray.intersectObject(tiles,false)[0]?.point.y;
 }
 assert.ok(roof(671.43)>roof(674.82)+1.55,'Keep the dark pitched roof behind the four upper sashes');
 const glass=scene.getObjectByName('lite');
 ray.ray.direction.set(-1,0,0);
 ray.far=12;
 // At 236 the original doorway probe now crosses the solid green panel.
 // The only glazing is the small barred light in the curved head.
 const opening=y=>{
  ray.ray.origin.set(684,y,-16.81);
  return ray.intersectObjects([layers[0],glass],false)[0]
 };
 for(const y of [.51,1.56,2.375]){
  const hit=opening(y);
  assert.ok(hit?.object===layers[0]&&Math.abs(hit.point.x-678.25)<.2,
    'Solid side door below the grille at 236, height '+y)
 }
 const light=opening(2.763);
 assert.ok(light?.object===glass&&Math.abs(light.point.x-678.25)<.2,'Small upper light on Chestnut');
 ray.ray.origin.set(678.472,1.4,-16.81);
 ray.ray.direction.set(0,-1,0);
 assert.ok(ray.intersectObjects(layers,false)[0]?.point.y<.19,'Door threshold extends into the footway');
 ray.ray.direction.set(-1,0,0);
 for(const [z,x] of [[-22.28,678.61],[-28.651,675.18],[-32.907,675.18]]){
  ray.ray.origin.set(684,2.375,z);
  const hit=ray.intersectObject(glass,false)[0];
  assert.ok(Math.abs(hit?.point.x-x)<.2,'Check the Chestnut doorway at '+z);
 }
}
