// Pre-relief checks for the porch at 123 John, facing east from the
// street. The openings and side entrances are visual estimates.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

export function checkJohnGreen({scene,allowed,heightAt}){
 const c=Math.cos(.067),s=Math.sin(.067);
 const pt=(u,y,f)=>new Vector3(-161.797-s*u-c*f,y,-373.554+c*u-s*f);
 const east=new Vector3(c,0,s),down=new Vector3(0,-1,0);
 const hit=(eye,dir,far)=>new Raycaster(eye,dir,0,far).intersectObjects(scene.children,false)[0];
 // A view just inside the tree line must see three open arches above
 // three fixed rails. The former central steps were on the street face.
 for(const u of [-2.631,0,2.631]){
  const front=y=>hit(pt(u,y,3.17),east,1.1);
  assert.equal(front(1.472)?.object.name,'base','Missing fixed rail at 123 John');
  assert(!front(2.412),'Blocked porch opening at '+u);
  assert.equal(front(3.051)?.object.name,'John Street limewash','Missing arch head at '+u);
  assert.equal(hit(pt(u,-.02,2.776),east,.11)?.object.name,'base','Gap below the porch at '+u)
 }
 // At both ends the deck meets the first tread, then two more treads
 // lead to the path. Sample both sides of each deck seam.
 for(const k of [-1,1]){
  for(const [u,top] of [[4.167,.577],[4.179,.577],[4.571,.432],[4.883,.288],[5.498,.13]]){
   const floor=hit(pt(u*k,.889,1.145),down,.864);
   assert(floor&&Math.abs(floor.point.y-top)<.014,'Disconnected side steps at '+u*k)
  }
 }
 for(let j=0;j<=100;j++){
  const z=-363-.2*j,x=-171.74+(-356.8-z)*1.63/76.05;
  for(const d of [4.19,4.62,5]){
   assert(allowed(x+d,z)&&Number.isFinite(heightAt(x+d,z)),'Sidewalk blocked at 123 John')
  }
 }
}
