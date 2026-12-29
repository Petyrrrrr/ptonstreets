// Pre-relief model regressions. Oblique views establish relative depths
// at 130 and 132 John Street. The dimensions are estimates.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

export function checkJohnQuarry({scene,allowed,heightAt}){
 function first(origin,dir,far,what){
  const hit=new Raycaster(origin,dir,0,far).intersectObjects(scene.children,false)[0];
  assert(hit,'Missing '+what+' on John Street');
  return hit
 }
 // Local to the tan front. Positive u points toward Quarry.
 const c=Math.cos(.064),s=Math.sin(.064);
 const pt=(u,y,f)=>new Vector3(-176.82-s*u+c*f,y,-415.289-c*u-s*f);
 const west=new Vector3(-c,0,s),down=new Vector3(0,-1,0);
 const view=u=>first(pt(u,1.67,1.8),west,3.5,'front of 132');
 const wall=view(-1.472);
 assert.equal(wall.object.name,'Bayard clapboard','Former canopy post obscures siding');
 for(const u of [-.245,1.612,3.469]){
  const pane=view(u);
  assert.equal(pane.object.name,'lite','Missing picture glass at '+u);
  const depth=wall.distance-pane.distance;
  assert(depth>0&&depth<.12,'Picture window projects from 132 by '+depth+' m')
 }
 // The shallow roof is the part that projects. Keep both cheeks clear
 // of posts and the eave below the upper row of windows.
 for(const u of [-4.432,4.348]){
  assert.equal(view(u).object.name,'Bayard clapboard','Post at end of shingled hood');
  const roof=first(pt(u,3.91,-.47),down,.8,'low eave');
  assert.equal(roof.object.name,'Bayard slates','Missing shed roof on 132')
 }
 // The four pale caps descend to the brick forecourt.
 let prior;
 for(const f of [-.542,-.269,.004,.277,.616]){
  const hit=first(pt(-2.943,1.13,f),down,1.1,'brick stair');
  assert.equal(hit.object.name,f>.5?'masonry':'concrete','Stoop or forecourt at '+f);
  if(prior!==undefined){
   const rise=prior-hit.point.y;
   assert(rise>.14&&rise<.2,'Broken descent at 132 John, rise '+rise)
  }
  prior=hit.point.y
 }
 // Four slim posts belong to the low porch beside 132.
 for(const z of [-404.689,-406.495,-408.301,-410.107]){
  const hit=first(new Vector3(-175.75,2.14,z),new Vector3(-1,0,0),1.8,'post at 130');
  assert.equal(hit.object.name,'base','Missing porch post at '+z)
 }
 // The end doors on the east porch have pale panels, with two full
 // windows between them. The number is on the south door.
 const east=(z,y)=>first(new Vector3(-165.87,y,z),new Vector3(1,0,0),4.1,'porch opposite 132');
 for(const z of [-422.951,-415.371]){
  const panel=east(z,1.36);
  assert.equal(panel.object.name,'base','Missing end door at '+z);
  const color=panel.object.geometry.attributes.color;
  assert(color.getX(panel.face.a)>.6,'Pale door at '+z)
 }
 for(const z of [-420.425,-417.897])assert.equal(east(z,1.861).object.name,'lite','Center window at '+z);
 assert.equal(east(-415.371,2.273).object.name,'John Street 133','South door number');
 for(const [y,material] of [[2.484,'lite'],[2.571,'base'],[2.663,'lite']]){
  assert.equal(east(-415.371,y).object.name,material,'Two rows of small panes above 133')
 }
 // Grass here sits 8 cm below the street datum. Keep daylight from
 // showing through the front of the planter and the side of the porch.
 for(const [x,z] of [[-164.98,-419.202],[-164.323,-414.283]]){
  const foot=first(new Vector3(x,-.02,z),new Vector3(1,0,0),.41,'east porch foundation');
  assert.equal(foot.object.name,'masonry','Gap beneath porch or planter at '+z)
 }
 for(let i=0;i<=100;i++){
  const z=-402-.2*i,axis=-171.74+(-356.8-z)*1.63/76.05;
  for(const d of [-5,-4.15,4.15,5]){
   const x=axis+d;
   assert(allowed(x,z)&&Math.abs(heightAt(x,z)-.145)<.006,'John sidewalk blocked at '+x+', '+z)
  }
 }
}
