// Pre-relief checks for the Mount Lucas fork, Jefferson stop and Dempsey lawns.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {gradeAt} from '../../site/downtown/relief.js';
import {buildTile} from '../../site/downtown/neighborhood.js';

export function checkTerhune({scene,town,trunks,allowed}){
 const down=new Vector3(0,-1,0);
 function at(x,z,name){
  const ray=new Raycaster(new Vector3(x,1,z),down,0,1.002);
  return ray.intersectObject(scene.getObjectByName(name),false)[0]?.point.y
 }
 // Five transverse lines, with clear asphalt between. The nearer pair
 // of yellow edges meets the island, not the diverging arm centerlines.
 for(let j=0;j<5;j++){
  const x=116.1725+.647*j,z=-1421.808+.0235*j;
  assert(Math.abs(at(x,z,'traffic paint')-.026)<.001,'Missing fork stripe '+j);
  assert.equal(at(x+.322,z,'traffic paint'),undefined,'Joined fork stripes');
  assert(allowed(x,z),'Blocked fork '+j)
 }
 for(const d of [-.116,.116]){
  assert(at(561.61,-1518.78+d,'traffic paint')>.02,'Lost double yellow');
  for(const [x,z] of [[465.09,-1524.85],[621.27,-1514.75],[754.87,-1506.23],[934.14,-1494.49]]){
   assert.equal(at(x,z+d,'traffic paint'),undefined,'Center stripe in intersection '+[x,z])
  }
 }
 // Both sides used to have continuous concrete. Protect the links
 // across the grass from the mapped walks and drives to the curb.
 for(const [x,z,key] of [
  [696.125,-1504.485,'grass'],[696.822,-1515.423,'grass'],
  [677.243,-1505.689,'concrete'],[677.941,-1516.627,'concrete'],
  [684.219,-1505.244,'asphalt'],[715.544,-1514.229,'concrete']
 ]){
  const y=at(x,z,key);
  assert(Math.abs(y-.163)<.001,'Terhune '+key+' at '+[x,z]);
  if(key!=='grass')assert(!(at(x,z,'grass')>=y),'Turf over path')
 }
 // The all-way stop has one pole at each curb of both approaches.
 for(const [x,z] of [[455.527,-1530.066],[454.693,-1520.603],[477.319,-1529.233],[476.639,-1519.757]]){
  assert.equal(trunks.filter(([a,b])=>Math.hypot(a-x,b-z)<.1).length,1,'Missing or doubled stop post');
  assert(!allowed(x,z),'Walk through stop post')
 }
 // Seen from Terhune, the nearer Jefferson stop used to read in
 // reverse. Its metal backing shares the decal's glancing-angle bias.
 const metal=scene.getObjectByName('Nassau Terhune metal');
 const face=scene.getObjectByName('Nassau Chambers stop');
 const side=new Raycaster(new Vector3(461.69,2.42,-1533),new Vector3(0,0,-1),0,3);
 assert.equal(side.intersectObjects([metal,face],false)[0]?.object,metal,'Reversed Jefferson stop');
 assert.equal(metal.material.polygonOffsetFactor,face.material.polygonOffsetFactor);
 // A pedestrian can pass the posts on either side. Approach the
 // Harrison crossing at the curb, clear of the existing signal poles.
 const path=town.network.roads.find(r=>r.id===591757884).path;
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i],l=Math.hypot(u-x,v-z),n=Math.ceil(l/.25);
  for(let j=0;j<=n;j++){
   const a=x+(u-x)*j/n,b=z+(v-z)*j/n;
   for(const d of [-1,0,1]){
    const k=d*(a<1033?5.66:4.59)/l;
    assert(allowed(a-k*(v-z),b+k*(u-x)),'Terhune passage '+[a,b,d])
   }
  }
 }
 // The opposite homes by 177 were generated with four floors and
 // one floor respectively. Check actual tile meshes at both distances.
 const grade=gradeAt(town.neighborhood.relief);
 const flat=scene.getObjectByName('base').material;
 const keys=['base','siding','shade','openings','brickwork','slates','asphalt','concrete','leaves0','leaves1'];
 const mats=new Map(keys.map(k=>[k,flat]));
 for(const id of [312999458,618716271])for(const near of [true,false]){
  const house=town.neighborhood.buildings.find(h=>h.id===id);
  const tile=buildTile({houses:[house],trees:[]},mats,near,grade);
  const site=grade(house.roof[3],house.roof[4]);
  const roof=tile.getObjectByName('Neighborhood slates').geometry;
  roof.computeBoundingBox();
  const top=roof.boundingBox.max.y-site;
  assert(top>7.8&&top<10.4,'Terhune ridge height '+[id,near,top]);
  for(const mesh of tile.children)mesh.geometry.dispose()
 }
}
