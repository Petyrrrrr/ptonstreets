import assert from 'node:assert/strict';
import {FrontSide,Raycaster,Vector3} from '../../site/streets/three.js';
import {spruceTree} from '../../site/downtown/spruce-review.js';

// Survey the assembled geometry before relief. All dimensions here are
// independent model coordinates so an incorrect street frame fails.
export function checkSpruce(scene,allowed,town){
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 function painted(x,z,key='traffic paint',height){
  ray.ray.origin.set(x,.811,z);
  const mesh=scene.getObjectByName(key);
  assert(mesh,'Missing Spruce surface '+key);
  return ray.intersectObject(mesh,false).some(hit=>height===undefined||Math.abs(hit.point.y-height)<.001)
 }
 // The east arm of the Pine T has a seven-bar crossing. The existing
 // side-road crossing and all gaps in this new crossing must survive.
 for(let i=-6;i<=6;i++){
  const d=i*.489;
  assert.equal(painted(836.31-.02279*d,-268.947+.99974*d),i%2===0,'Spruce at Pine '+i)
 }
 for(const [x,z] of [[830.23,-261.64],[487.54,-217.957],[699.54,-270.079],
  [714.8,-273.197],[970.07,-265.017],[986.68,-268.253],[866.07,-266.008],[755.9,-267.998]]){
  assert(painted(x,z),'Spruce stripe or stop line at '+[x,z])
 }
 // No additional stop across the opposing lanes or at Maple. No
 // transverse line through the middle of a parking stall.
 for(const [x,z] of [[699.54,-273.44],[714.8,-269.795],[970.07,-268.399],
  [986.68,-264.651],[889.48,-266.132],[905.9,-269.29],[767.41,-267.967]]){
  assert(!painted(x,z),'Unexpected mark on Spruce at '+[x,z])
 }
 for(const [x,z] of [[495.775,-218.161],[593.225,-252.013],[844.125,-268.118],[1088.775,-267.555]]){
  assert(painted(x,z,'Spruce BLVD'),'Missing bicycle boulevard marking at '+[x,z])
 }
 // The stop at the Moore T must have a bare metal reverse. The
 // lettering belongs on the face seen by people coming along Spruce.
 const face=scene.getObjectByName('Mount Lucas stop face');
 assert.equal(face.material.side,FrontSide,'Mirrored stop in the Moore Street view');
 const sign=new Raycaster(new Vector3(488.47,2.38,-220.45),new Vector3(-.953,0,.304),0,1.25);
 assert(sign.intersectObject(face,false).length,'Missing westbound stop at Moore');
 // Both approaches to Chestnut have two posts. The public path stays
 // usable behind every post. West of the bend that path crosses turf.
 for(const [x,z,s] of [[487.54,-220.157,-1],[575.31,-248.363,-1],
   [699.54,-267.963,1],[700.22,-275.563,-1],[714.8,-275.303,-1],
   [715.67,-267.672,1],[833.75,-265.227,1],[839.01,-272.663,-1],
   [970.07,-262.902,1],[986.68,-270.278,-1]]){
  assert(!allowed(x,z)&&allowed(x,z+.883*s),'Spruce upright or bypass at '+[x,z])
 }
 for(const [x,z] of [[520,-231.291],[524,-222.989],[626,-265.555],[665,-275.852],[1103.15,-265.67],[1107.662,-267.71]]){
  assert(painted(x,z,'grass',.145)&&!painted(x,z,'concrete',.145),'Spruce lawn at '+[x,z])
 }
 for(const [x,z] of [[600,-247.391],[700,-276.272]]){
  assert(painted(x,z,'concrete',.145),'Missing Spruce path at '+[x,z])
 }
 // Retire one estimated crown only. The new boughs stay on the traffic
 // island, with all of the mapped carriageway around it still open.
 assert.deepEqual(town.neighborhood.trees.filter(r=>!spruceTree(r)),[[1108.5,-265.5,11.5,3.7]]);
 const branches=new Raycaster(new Vector3(1109.08,12,-265.406),new Vector3(0,-1,0),0,12);
 assert(branches.intersectObject(scene.getObjectByName('Pine bough'),false).length,'Missing Spruce island tree');
 const ring=town.network.roads.find(r=>r.id===1211970345);
 assert(ring.path.every(([x,z])=>allowed(x,z)),'Obstructed Spruce turnaround')
}
