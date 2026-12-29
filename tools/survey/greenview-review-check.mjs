import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {greenviewAxes,greenviewPoles,greenviewPaths} from '../../site/downtown/greenview-review.js';

// Pre-relief world coordinates. Few downward rays: the concrete and grass
// meshes cover the whole network.
export function checkGreenviewReview(scene,allowed){
 const {wiggins,humbert}=greenviewAxes;
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 const meshes={};
 const mesh=key=>meshes[key]??=scene.getObjectByName(key)||assert.fail('Missing mesh '+key);
 function hit([x,z],key,height){
  ray.ray.origin.set(x,.84,z);
  return ray.intersectObject(mesh(key),false)
   .some(p=>height===undefined||Math.abs(p.point.y-height)<.001)
 }

 // The retinter is pure. A tile in the cemetery band turns to grass. The
 // east walk and the corner at Wiggins stay concrete.
 const tile=(axis,s,d0,d1)=>[[axis.at(s,d0),axis.at(s+2,d0),axis.at(s+2,d1),axis.at(s,d1)]];
 const rings=[tile(wiggins,60,-3.6,-5.2),tile(wiggins,60,3.6,5.2),tile(wiggins,2,-3.6,-5.2),
              tile(humbert,70,-2.8,-3.7),tile(humbert,70,2.8,3.7),tile(humbert,30,-2.8,-3.7)];
 const {walk,grass}=greenviewPaths(rings);
 assert.deepEqual(grass,[rings[0],rings[3]],'Greenview retinter selected the wrong tiles');
 assert.equal(walk.length,4,'Greenview retinter dropped a tile');

 // {walk,grass} from earlier passes: prior narrow grass bands are kept by
 // reference, repeated rings are emitted once, and complex rings (many
 // vertices, holes) follow their outer ring.
 const band=tile(humbert,40,3.75,4.2),old=tile(wiggins,100,-3.6,-5.2);
 const bent=[[...[0,.4,.8,1.2,1.6,2].map(u=>wiggins.at(80+u,-3.5-.4*u)),wiggins.at(82,-5.3),wiggins.at(80,-5.3)],
             [wiggins.at(80.6,-4.4),wiggins.at(81,-4.4),wiggins.at(81,-4.8)]];
 const across=[[...[0,1,2,3].map(u=>humbert.at(60+u,-2.8-.3*u)),humbert.at(63,2),humbert.at(60,2)]];
 const prior={walk:[...rings,rings[0],[old[0].map(p=>[...p])],bent,across],grass:[band,old]};
 const next=greenviewPaths(prior);
 assert.deepEqual(next.grass,[band,old,rings[0],rings[3],bent],'Greenview retinter lost or doubled grass');
 assert.deepEqual(next.walk,[rings[1],rings[2],rings[4],rings[5],across],'Greenview retinter lost or doubled walk');
 assert.equal(prior.walk.length,10,'Greenview retinter must not mutate its input');

 // Gr01 b: short double yellow before the zebra, with its central gap.
 // Gr02 b: the rest of the avenue is unmarked.
 for(const d of [-.116,.116])
  assert(hit(wiggins.at(14,d),'traffic paint'),'Missing Greenview double yellow at '+d);
 assert(!hit(wiggins.at(14,0),'traffic paint'),'Greenview double yellow must keep its gap');
 for(const s of [6.4,23,60,100,140])
  assert(!hit(wiggins.at(s,.116),'traffic paint'),'Greenview must stay unmarked at '+s);
 // Southbound stop bar just short of the zebra.
 assert(hit(wiggins.at(5.55,-1.8),'traffic paint'),'Missing southbound Greenview stop bar');

 // Grass between curb and cemetery fence. The residences walk remains.
 for(const s of [30,90,140]){
  const west=wiggins.at(s,-4.4);
  assert(hit(west,'grass',.145)&&!hit(west,'concrete'),'Cemetery verge sidewalk at '+s);
  assert(hit(wiggins.at(s,4.4),'concrete',.145),'Missing east Greenview walk at '+s)
 }
 const north=humbert.at(65,-3.2);
 assert(hit(north,'grass',.145)&&!hit(north,'concrete'),'Sidewalk in front of the north pickets');
 assert(hit(humbert.at(65,3.2),'concrete',.145),'Missing south Greenview walk');

 // Every timber pole stands. Road, walks and the cemetery drive stay open.
 for(const [s] of greenviewPoles)
  assert(!allowed(...wiggins.at(s,-5.35)),'Missing Greenview pole at '+s);
 for(let s=10;s<=150;s+=2.5)for(const d of [0,4.4]){
  const [x,z]=wiggins.at(s,d);
  assert(allowed(x,z),'Blocked Greenview at '+[x,z])
 }
 for(let t=10;t<=86;t+=2.5)for(const d of [0,3.2]){
  const [x,z]=humbert.at(t,d);
  assert(allowed(x,z),'Blocked one-way Greenview at '+[x,z])
 }
 assert(allowed(160.36,-452.4),'Cemetery drive at the bend must stay open');
 console.log('Greenview verges, double yellow, poles and open routes checked.')
}
