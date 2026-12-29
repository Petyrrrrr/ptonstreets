// Pre-relief checks for the John Street walks, signs and road markings.
// The shopfront and park checks exercise the player tile builder at both distances.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {gradeAt} from '../../site/downtown/relief.js';
import {entrance} from '../../site/downtown/entrances.js';
import {buildTile} from '../../site/downtown/neighborhood.js';

export function checkJohn({scene,town,allowed,trunks}){
 const down=new Vector3(0,-1,0);
 function at(x,z,key='traffic paint'){
  const ray=new Raycaster(new Vector3(x,1,z),down,0,1.02);
  return ray.intersectObject(scene.getObjectByName(key),false)[0]?.point.y
 }
 // Separate white bars across John. The other crossing at Lytle is
 // perpendicular to this one. Check the ramp tops on both sides.
 for(let j=-2;j<=2;j++){
  const x=-165.546+1.347*j,z=-663.084+.033*j;
  assert(Math.abs(at(x,z)-.027)<.001,'Lost John bar '+j);
  assert.equal(at(x+.64,z),undefined,'Joined John bars '+j)
 }
 for(const [x,z,key,h] of [
  [-166.055,-640.88,'asphalt',.085],[-164.609,-694.53,'asphalt',.085],
  [-167.48,-577.32,'masonry',.019],[-161.272,-665.598,'concrete',.163],
  [-129.275,-993.887,'asphalt',.166],[-18.892,-1027.362,'asphalt',.166],
  [-52.436,-1011.71,'traffic paint',.031],[-21.599,-1033.746,'traffic paint',.023]
 ]){
  const y=at(x,z,key);
  assert(Math.abs(y-h)<.002,'John surface '+[x,z,key,h,y])
 }
 // Double yellow approaching Birch. The middle of this block is clear.
 for(const x of [-165.027,-165.259])assert(at(x,-881.45)>.02,'Lost yellow at Birch');
 assert.equal(at(-165.164,-853.45),undefined,'Merged the two yellow stubs');
 for(const [x,z] of [[-165.927,-457.021],[-167.095,-811.834],[-159.402,-812.47]]){
  assert.equal(trunks.filter(([a,b])=>Math.hypot(x-a,z-b)<.11).length,1,'John sign '+[x,z]);
  assert(!allowed(x,z),'Walk through John sign')
 }

 // Walk both sides from Quarry to the Witherspoon approach. Pass the
 // existing Leigh street blade on the road side at the corner.
 const road=id=>town.network.roads.find(r=>r.id===id).path;
 const path=[...road(11642187).slice(12),...road(278740718).slice(1),...road(917267740).slice(0,-1).reverse()];
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i],l=Math.hypot(u-x,v-z),n=Math.ceil(l/.25);
  for(let j=0;j<=n;j++){
   const a=x+(u-x)*j/n,b=z+(v-z)*j/n;
   if(a>25.4)break;
   for(const d of [-4.84,0,b<-822&&b>-826?4.17:4.84]){
    assert(allowed(a-d*(v-z)/l,b+d*(u-x)/l),'John passage '+[a,b,d])
   }
  }
 }
 const grade=gradeAt(town.neighborhood.relief),flat=scene.getObjectByName('base').material;
 const keys=['base','siding','shade','openings','brickwork','slates','asphalt','concrete'];
 const mats=new Map(keys.map(k=>[k,flat]));
 function ray(tile,x,y,z,dir=down){
  return new Raycaster(new Vector3(x,y,z),dir,0,15).intersectObject(tile,true)[0]
 }
 for(const near of [true,false]){
  for(const id of ['f86389852',1020094205,970258829,297185545]){
   const house=town.neighborhood.buildings.find(h=>h.id===id);
   assert(house,'Lost mapped John lot '+id);
   const tile=buildTile({houses:[house],trees:[]},mats,near,grade);
   if(id==='f86389852')assert(!tile.children.length,'House over Mary B. Moss Playground');
   if(id===1020094205){
    const site=entrance(house,grade).site;
    const color=z=>ray(tile,-165.079,site+5,z).point.y-site;
    assert(color(-458.88)>2.58&&color(-455.943)<2.51,'Missing paired awnings at 145')
   }
   if(id===970258829){
    const hit=ray(tile,-163,grade(-169,-809)+1.8,-805.5,new Vector3(-1,0,0));
    const attr=hit.object.geometry.attributes.color;
    assert(attr.getX(hit.face.a)<attr.getZ(hit.face.a),'Lost blue wall at Leigh')
   }
   if(id===297185545){
    const site=grade(-156.04,-830.52);
    const roof=x=>ray(tile,x,site+12,-836).point.y-site;
    assert(Math.abs(roof(-153)-4.17)<.03&&roof(-146)>6.4,'Gable spread over corner shop')
   }
   for(const mesh of tile.children)mesh.geometry.dispose()
  }
 }
}
