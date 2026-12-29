// Public approaches to the private house at 30 Green. These tolerances
// guard the visible porch openings and roof silhouette, not survey data.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

export function checkGreenStreet(scene,follow,allowed){
 checkStepSides(scene);
 const road=x=>-350.77+(x+166.24)*9.56/136.58;
 for(const side of [-4.38,4.42]){
  follow('Green Street sidewalk',[-155,-129].map(x=>[x,road(x)+side]),[-.39,0,.39])
 }
 assert(!allowed(-143.22,-341.24),'Private steps opened on Green Street');
 const a=Math.PI-.0804,c=Math.cos(a),s=Math.sin(a);
 const front=scene.children.filter(m=>['base','lite','Bayard slates'].includes(m.name));
 function hit(u,f,y,depth,rise=0){
  const eye=new Vector3(-143.397+c*u+s*f,y,-338.879-s*u+c*f);
  const ray=new Raycaster(eye,new Vector3(-s,rise,-c).normalize(),0,depth);
  return ray.intersectObjects(front,false)[0]?.object.name
 }
 for(const k of [-1,1]){
  // Single posts at the stair and corner, with daylight on either
  // side of the inner shaft. The old twin posts straddled each axis.
  for(const u of [1.06,3.79])assert.equal(hit(k*u,2.57,2.32,1.4),'base','Missing Green porch column');
  for(const u of [.82,1.44])assert(!hit(k*u,2.57,2.32,1.4),'Doubled Green porch column');
  // Look uphill at the lower panes. A wide twin dormer used to run
  // through the roof plane and obscure the bottoms of the sashes.
  assert.equal(hit(k*.24,.48,7.035,1.64,.47),'lite','Green dormer sill lost behind hip');
  assert.equal(hit(k*.96,.48,8.15,3),'Bayard slates','Green dormer extends over hip')
 }
}

// A sloped side under a stepped top left daylight at the near end of
// each tread. Probe just below the first nosing on Green and on John.
function checkStepSides(scene){
 const base=scene.children.find(m=>m.name==='base');
 for(const [name,x,z,angle,u,f,w,y] of [
  ['31 Green',-140.594,-356.427,-.0826,-2.878,.799,1.631,1.009],
  ['125 John',-161.755,-389.418,-Math.PI/2-.022,1.476,1.824,1.528,.68]
 ]){
  const c=Math.cos(angle),s=Math.sin(angle),v=f+.249;
  for(const k of [-1,1]){
   const d=u+k*(w/2+.121);
   const eye=new Vector3(x+c*d+s*v,y-.043,z-s*d+c*v);
   const ray=new Raycaster(eye,new Vector3(-k*c,0,k*s),0,.197);
   assert(ray.intersectObject(base,false).length,name+' open side under top step')
  }
 }
 // The yard in front of the paired John porches dips below the
 // local datum. A wall stopping at zero leaves the tread floating.
 const low=new Raycaster(new Vector3(-164.53,-.02,-414.47),new Vector3(0,0,-1),0,.22);
 assert(low.intersectObject(base,false).length,'Open base under 133 John steps')
}
