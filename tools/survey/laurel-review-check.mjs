import assert from 'node:assert/strict';
import {Box3,BufferAttribute,BufferGeometry,Matrix4,Mesh,Raycaster,Vector3} from '../../site/streets/three.js';
import {laurelFrame,laurelLoop,loopCenter,laurelPoles,islandTrees,farCurve,speedSign}
 from '../../site/downtown/laurel-review.js';

// Every ray below stays inside the Laurel extents. Index only the triangles
// whose bounds overlap them, sharing the original position attribute,
// groups, material and transform, so each cast skips the rest of the town.
const extent=new Box3(new Vector3(280,-60,-2170),new Vector3(625,90,-1650));
const subsets=new WeakMap();
function nearLaurel(object){
 if(subsets.has(object))return subsets.get(object);
 object.updateWorldMatrix(true,false);
 const box=extent.clone().applyMatrix4(new Matrix4().copy(object.matrixWorld).invert());
 const src=object.geometry,pos=src.attributes.position,index=src.index;
 const total=index?index.count:pos.count,vertex=i=>index?index.getX(i):i;
 const groups=src.groups.length?src.groups:[{start:0,count:total,materialIndex:0}];
 const keep=[],kept=[],tri=new Box3(),v=new Vector3();
 for(const {start,count,materialIndex} of groups){
  const first=keep.length,end=Math.min(start+count,total);
  for(let i=start;i+2<end;i+=3){
   tri.makeEmpty();
   for(let k=0;k<3;k++)tri.expandByPoint(v.fromBufferAttribute(pos,vertex(i+k)));
   if(tri.intersectsBox(box))keep.push(vertex(i),vertex(i+1),vertex(i+2))
  }
  kept.push([first,keep.length-first,materialIndex])
 }
 const geometry=new BufferGeometry();
 geometry.setAttribute('position',pos);
 geometry.setIndex(new BufferAttribute(pos.count>65535?new Uint32Array(keep):new Uint16Array(keep),1));
 if(src.groups.length)for(const [s,n,m] of kept)geometry.addGroup(s,n,m);
 geometry.computeBoundingSphere();
 const mesh=new Mesh(geometry,object.material);
 mesh.matrixAutoUpdate=false;
 mesh.matrixWorld.copy(object.matrixWorld);
 subsets.set(object,mesh);
 return mesh
}

// Pre-relief world coordinates. Junction windows owned by lucas-middle.js
// and jefferson-north.js are skipped. Fence ends follow drive cuts, so
// presence is checked by share rather than fixed counts.
export function checkLaurelReview(scene,allowed){
 const {at,node,length}=laurelFrame(),J=node(9),M=node(10);
 const mesh=k=>nearLaurel(scene.getObjectByName(k));
 const ray=new Raycaster(),down=new Vector3(0,-1,0),o=new Vector3(),dir=new Vector3();
 const grass=([x,z])=>{
  ray.set(o.set(x,.9,z),down);ray.near=0;ray.far=1;
  return ray.intersectObject(mesh('grass'),false).some(q=>Math.abs(q.point.y-.16)<.002)
 };
 const across=([x,z],[u,v],y)=>{
  dir.set(u-x,0,v-z);const l=dir.length();
  ray.set(o.set(x,y,z),dir.normalize());ray.near=0;ray.far=l;
  return ray.intersectObject(mesh('base'),false).length>0
 };
 const owned=s=>s<18||(s>J-16&&s<J+10)||(s>M-6&&s<M+9);

 // Narrow paths stay uncovered up to Mansgrove. Walk limits unchanged.
 for(let s=18;s<length-8;s+=1){
  if(owned(s))continue;
  // The Jefferson warning post sits at -4.42 m, 17.5 m before the
  // junction. Walk on its curb side for the last few metres.
  const west=-4.7+.74*Math.max(0,1-Math.abs(s-(J-17.5))/4);
  for(const d of [west,0,4.7])assert(allowed(...at(s,d)),'Blocked Laurel route at '+[s,d]);
  if(s<M-6)for(const d of [-4.7,4.7])assert(!grass(at(s,d)),'Grass over Laurel path at '+[s,d])
 }
 // Open grass margins north of Mansgrove on both sides, cut at drives.
 for(const side of [-1,1]){
  let hit=0,n=0;
  for(let s=M+10;s<length-10;s+=1,n++)hit+=grass(at(s,side*4.7));
  assert(hit>=.6*n,'Missing Laurel grass margin on side '+side+': '+hit+'/'+n)
 }
 // East pole line: a support near each station, none on the walk.
 // Short rays square to the road; poles may slide up to 6 m off a drive.
 for(const s of laurelPoles){
  let found=false;
  for(let t=s-6.5;t<=s+6.5;t+=.25){
   found||=across(at(t,5.4),at(t,6.4),5);
   assert(!across(at(t,3.6),at(t,5.3),5),'Laurel pole on the walk near '+t)
  }
  assert(found,'Missing Laurel pole near '+s)
 }
 assert(!across(at(150,-6.5),at(250,-6.5),5),'Laurel poles belong on the east verge');
 // Speed plate on the wedge grass, clear of the east walk.
 const [ps,pd]=speedSign;
 assert(across(at(ps-.6,pd),at(ps+.6,pd),2.3),'Missing Laurel speed plate near '+ps);
 assert(!across(at(ps,3.6),at(ps,5.3),2.3),'Laurel speed plate over the walk at '+ps);
 // West fences: tall boards first, pickets after, never on the walk.
 let tall=0,low=0;
 for(let s=J+8;s<470;s+=2){
  assert(!across(at(s,-3.6),at(s,-5.4),.9),'Laurel fence on west walk at '+s);
  // .77 meets the upper picket rail; only the boards reach 1.6.
  const fenced=across(at(s,-5.6),at(s,-7.2),.77),high=across(at(s,-5.6),at(s,-7.2),1.6);
  if(s<375&&high)tall++;
  if(s>395&&s<460&&fenced&&!high)low++;
  if(s>395&&s<460)assert(!high,'Tall boards past the La04 drive at '+s)
 }
 assert(tall>=4,'Missing tall boards toward La04: '+tall);
 assert(low>=15,'Missing white pickets toward La05: '+low);

 // Turnaround: grass island, small trees, boards outside, ring walk open.
 const [cx,cz]=loopCenter;
 const ring=(r,t)=>[cx+r*Math.cos(t),cz+r*Math.sin(t)];
 assert(grass([cx+.3,cz+.3]),'Missing grass at Laurel island centre');
 for(let t=0;t<6.28;t+=.7)assert(grass(ring(6.9,t)),'Concrete left on Laurel island at '+t.toFixed(1));
 for(const [dx,dz] of islandTrees){
  const x=cx+dx,z=cz+dz;
  assert(across([x-.4,z],[x+.4,z],.5),'Missing Laurel island tree at '+[x,z])
 }
 for(const [x,z] of laurelLoop){
  const r=Math.hypot(x-cx,z-cz),f=k=>[cx+(x-cx)*(r+k)/r,cz+(z-cz)*(r+k)/r];
  for(const k of [-4.9,0,4.9])assert(allowed(...f(k)),'Blocked Laurel loop at '+f(k))
 }
 let boards=0;
 for(let t=farCurve-.35;t<=farCurve+.35;t+=.07){
  assert(!across(ring(15.25,t),ring(17.05,t),1),'Laurel loop fence on the walk at '+t.toFixed(2));
  boards+=across(ring(17.55,t),ring(19.75,t),1)
 }
 assert(boards>=3,'Missing boards beyond the Laurel loop: '+boards)
}
