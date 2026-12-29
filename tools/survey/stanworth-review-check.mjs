import assert from 'node:assert/strict';
import {BufferGeometry,DoubleSide,Float32BufferAttribute,Mesh,MeshBasicMaterial,Raycaster,Vector3}
 from '../../site/streets/three.js';
import {stanworthAxis,STATIONS,CROSSINGS,STOPS,STALLS,FENCE,GRASS,HYDRANT,CABINETS,HEDGES,SHELTER}
 from '../../site/downtown/stanworth-review.js';

// Copy once only the triangles around Stanworth Lane, so each ray tests a
// few thousand faces instead of a town-wide layer. Geometry before relief.
const BOX=[-447,-672,-300,-430];
const material=new MeshBasicMaterial({side:DoubleSide});
function local(scene,name){
 const mesh=scene.getObjectByName(name);
 assert(mesh,'Missing layer '+name);
 const pos=mesh.geometry.attributes.position,index=mesh.geometry.index,out=[];
 const v=i=>index?index.getX(i):i,n=index?index.count:pos.count;
 for(let i=0;i<n;i+=3){
  const a=v(i),x=pos.getX(a),z=pos.getZ(a);
  if(x<BOX[0]||x>BOX[2]||z<BOX[1]||z>BOX[3])continue;
  for(let k=0;k<3;k++){const b=v(i+k);out.push(pos.getX(b),pos.getY(b),pos.getZ(b))}
 }
 const geometry=new BufferGeometry();
 geometry.setAttribute('position',new Float32BufferAttribute(out,3));
 return new Mesh(geometry,material)
}

export function checkStanworthReview(scene,allowed){
 const {at}=stanworthAxis();
 const names=['traffic paint','concrete','grass','Stanworth honey boards',
  'Stanworth lattice','Stanworth shelter roof'];
 const [paint,concrete,grass,boards,lattice,roof]=names.map(name=>local(scene,name));
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,2);
 const down=(layers,[x,z],y=.6)=>{
  ray.ray.origin.set(x,y,z);ray.ray.direction.set(0,-1,0);ray.far=y+.5;
  return ray.intersectObjects([layers].flat(),false)
 };
 const painted=(pt,y)=>down(paint,pt).some(hit=>Math.abs(hit.point.y-y)<.001);

 // Six bars across each zebra with unpainted gaps between them.
 const step=(7-.29)/6;
 for(const s of CROSSINGS)for(let i=0;i<6;i++){
  const v=(i+.5-3)*step;
  assert(painted(at(s,v),.027),'Missing Stanworth zebra bar '+[s,i]);
  if(i<5)assert(!painted(at(s,v+step/2),.027),'Filled Stanworth zebra gap '+[s,i])
 }
 // Each stop bar covers only the approaching lane. Each post sits ahead of the bar.
 for(const [s,k] of STOPS){
  const m=s+k*.152;
  assert(painted(at(m,k*1.75),.027),'Missing stop bar at '+s);
  assert(!painted(at(m,-k*1.75),.027),'Stop bar crosses the opposite lane at '+s);
  assert(!allowed(...at(s+k*1.4,k*4)),'Missing stop post at '+s);
  assert(allowed(...at(s+k*1.4,k*4.8)),'Entry behind stop post at '+s)
 }
 // First separator of each run, the empty stall after it and a clear far lane.
 for(const [lo,,k] of STALLS){
  assert(painted(at(lo,k*2.4),.0225),'Missing parking separator at '+lo);
  assert(!painted(at(lo+3.05,k*2.4),.0225),'Painted stall at '+lo);
  assert(!painted(at(lo,-k*2.4),.0225),'Separator crosses the street at '+lo)
 }

 // The fence stands just beyond the south verge, with its one gap east of St02.
 const across=(layer,s,y,far=9)=>{
  const [x,z]=at(s),[u,v]=at(s,-1);
  ray.ray.origin.set(x,y,z);ray.ray.direction.set(u-x,0,v-z).normalize();ray.far=far;
  return ray.intersectObject(layer,false)[0]?.distance
 };
 for(const s of [342,STATIONS.St03,380,STATIONS.St02,440]){
  const distance=across(boards,s,1);
  assert(distance>-FENCE.d-.1&&distance<-FENCE.d+.1,'Check honey boards at '+s);
  assert(across(lattice,s,1.72)>0,'Missing lattice cap at '+s)
 }
 const gap=(FENCE.runs[0][1]+FENCE.runs[1][0])/2;
 assert.equal(across(boards,gap,1),undefined,'Fence gap closed at '+gap);
 // Grass replaces the south walk between St03 and St02 only.
 for(const s of [GRASS.lo+2,380,GRASS.hi-2]){
  const hits=down([grass,concrete],at(s,-5.6));
  assert(hits[0]?.object===grass,'Walk shows through the south grass at '+s);
  assert(hits.some(h=>h.object===grass&&Math.abs(h.point.y-.15)<.002),'Missing south grass at '+s)
 }

 // The curb has grass above the concrete substrate. Check the top face.
 const turf=down([grass,concrete],at(...HYDRANT))[0];
 assert(turf?.object===grass,'Hydrant must stand on the turf');
 const feet=[...CABINETS.map(q=>at(...q)),
  ...HEDGES.flatMap(([lo,hi,d])=>[at(lo+.5,d),at((lo+hi)/2,d),at(hi-.5,d)]),
  ...[341,346,420,445].map(s=>at(s,FENCE.d))];
 for(const [u,v] of [[-1.6,-.7],[1.6,-.7],[-1.6,.7],[1.6,.7]])feet.push(at(SHELTER[0]+u,SHELTER[1]+v));
 for(const pt of feet)assert.equal(down(concrete,pt).length,0,'Stanworth detail on a walk at '+pt);
 const hits=down(roof,at(...SHELTER),4);
 assert(hits.length&&hits[0].point.y>2.3&&hits[0].point.y<2.5,'Check transit shelter roof');

 // Road width 7 m, verge 1.8 m, avatar radius .24 m. The usable
 // outer edge at 5.06 m stays open on the bend and near the shelter.
 assert(!allowed(...at(...HYDRANT)),'Missing hydrant collision');
 for(let s=HYDRANT[0]-2;s<=HYDRANT[0]+2;s+=.5)for(const d of [-2.5,2.5,3.15,4.5,5]){
  assert(allowed(...at(s,d)),'Hydrant blocks the street or walk at '+[s,d])
 }
 for(let s=340;s<=446;s++)assert(allowed(...at(s,4.8)),'Blocked north walk at '+s);
 for(let s=124;s<=138;s+=.5)for(const d of [-4.62,-5,-1.75,1.75]){
  assert(allowed(...at(s,d)),'Blocked approach by the shelter at '+[s,d])
 }
 for(const mesh of [paint,concrete,grass,boards,lattice,roof])mesh.geometry.dispose()
}
