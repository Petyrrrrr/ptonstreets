import assert from 'node:assert/strict';
import {DoubleSide,MeshBasicMaterial,Raycaster,Vector3} from '../../site/streets/three.js';
import {buildTile} from '../../site/downtown/neighborhood.js';

// Exercise both tile distances. The old three-storey block had neither
// the raised stair cap nor open balconies on its short Harrison end.
export function checkTerhune(town){
 const row=town.neighborhood.buildings.find(r=>r.id===1442056595);
 assert(row,'Missing Terhune apartments');
 const [a,b]=[row.plan[0].at(-1),row.plan[0][0]];
 const length=Math.hypot(a[0]-b[0],a[1]-b[1]);
 const dx=(a[0]-b[0])/length,dz=(a[1]-b[1])/length;
 const mat=new MeshBasicMaterial({side:DoubleSide});
 const materials=new Map(['slates','base','openings','concrete','leaves0','leaves1','shade'].map(key=>[key,mat]));
 for(const near of [true,false]){
  const tile=buildTile({houses:[row],trees:[]},materials,near,()=>0);
  const roof=tile.getObjectByName('Neighborhood slates').geometry.attributes.position;
  assert(roof.getY(0)>15&&roof.getY(0)<17,'Check apartment roof from 377 and 398');
  const wall=tile.getObjectByName('Neighborhood base');
  const ray=new Raycaster(new Vector3(),new Vector3(dz,0,-dx),0,4);
  function depth(u,y){
   ray.ray.origin.set((a[0]+b[0])/2+dx*u-3*dz,y,(a[1]+b[1])/2+dz*u+3*dx);
   const hit=ray.intersectObject(wall,false)[0];
   return hit?3-hit.distance:-1;
  }
  for(const u of [-11.4,11.4])for(const y of [4,7.9,11.8]){
   assert(depth(u,y)>1,'Missing balcony floor at '+[u,y]);
   assert(depth(u,y+1.85)>=0&&depth(u,y+1.85)<.34,'Closed balcony at '+[u,y]);
  }
  for(const u of [-11.4,11.4]){
   assert(depth(u,.68)>1.48&&depth(u,1.87)>1.4,'Missing patio or black rail at '+u);
  }
  assert(depth(-1.24,1.87)<.65,'Patio railing crosses the stair tower');
  assert(depth(-1.24,16.55)>1&&depth(8,16.55)<0,'Check raised stair cap');
  for(const mesh of tile.children)mesh.geometry.dispose();
 }
 mat.dispose();
}

// Test the emitted geometry before relief. Both crossings belong to
// side streets. The zebra on Harrison itself must not mask a missing one.
export function checkHarrisonReview(scene,allowed,town){
 checkTerhune(town);
 const paint=scene.getObjectByName('traffic paint'),boards=scene.getObjectByName('Weathered boards');
 const beam=scene.getObjectByName('base'),ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 for(const [road,x,z,angle] of [['Mershon',1262.93,-195.5,.09312],['Hornor',1216.84,-466.79,.03152]]){
  for(let i=-5;i<=5;i++){
   const v=.559*i;
   ray.ray.origin.set(x+v*Math.sin(angle),.87,z+v*Math.cos(angle));
   const marked=ray.intersectObject(paint,false).some(hit=>Math.abs(hit.point.y-.027)<.001);
   assert.equal(marked,i%2!==0,road+' crossing bar or gap '+i);
  }
 }
 // Clearview has two separate crossings. A white bar, a green strip
 // with pale ends and their intervening gaps must survive regeneration.
 function clearview(x,z){
  ray.ray.origin.set(x,.8,z);
  return ray.intersectObject(paint,false).some(hit=>Math.abs(hit.point.y-.027)<.001)
 }
 assert(clearview(1161.4,-864.98)&&!clearview(1161.4,-864.67),'Clearview zebra and gap');
 for(const x of [1157.05,1158,1158.88]){
  assert(clearview(x,-865.04)&&!clearview(x,-864.645),'Clearview bicycle crossing at '+x)
 }
 for(let j=0;j<=70;j++){
  const t=j/70;
  assert(allowed(1142.05+t*14,-863.36-t*1.68),'Clearview median not clear at '+t)
 }
 // The old bars on the side lane are gone, while the footway
 // over its pale apron remains walkable.
 for(const z of [-492.24,-491.17,-490.09,-489.02]){
  assert(!clearview(19.72,z)&&allowed(19.72,z),'Check Shirley apron at '+z)
 }
 // Halfway into the turn lane, the former double stripe must be gone.
 // Check both yellow runs and the white divider against the mapped road.
 const slope=6.5/43.03;
 for(const d of [-1.486,-1.254,-.116,.116,1.37]){
  ray.ray.origin.set(1232.03-(345-318.83)*slope+d*Math.hypot(1,slope),.87,-345);
  const marked=ray.intersectObject(paint,false).some(hit=>Math.abs(hit.point.y-.0225)<.001);
  assert.equal(marked,Math.abs(d)>1,'Check Hamilton turn stripe '+d);
 }
 for(const [name,z] of [['road left',-353.33],['road ONLY',-348.31]]){
  ray.ray.origin.set(1232.03+(z+318.83)*slope,.87,z);
  assert(ray.intersectObject(scene.getObjectByName(name),false).length,'Missing '+name+' at Hamilton');
 }
 // Three independent samples on the residential carriageway, from
 // Valley to the pharmacy. Its bike strip should have neither posts
 // nor the dashed motor divider that used to run down the center.
 for(const [x,z,u,v,s] of [[1075.29,-1281.88,1088.62,-1195.45,-1269],
    [1089.28,-1189.15,1119.52,-1004.36,-1097],[1124.23,-974.52,1135.93,-898.42,-966]]){
  const angle=Math.atan2(u-x,v-z),a=x+(s-z)*(u-x)/(v-z);
  const at=d=>[a-Math.cos(angle)*d,s+Math.sin(angle)*d];
  for(const d of [0,.64,1.42,2.96]){
   const [X,Z]=at(d);
   ray.ray.origin.set(X,.87,Z);
   const marked=ray.intersectObject(paint,false).some(hit=>Math.abs(hit.point.y-.0225)<.001);
   assert.equal(marked,d!==0,'West cycle strip at '+[s,d]);
  }
  const [X,Z]=at(2.19);
  ray.ray.origin.set(X,.87,Z);
  assert(ray.intersectObject(scene.getObjectByName('Harrison cycle stencil'),false).length,'Missing west stencil at '+s);
  for(const d of [-1.55,1.05,2.18])assert(allowed(...at(d)),'Blocked west carriageway at '+s);
 }
 // Check the arrow and both words on the asphalt of the median opening.
 for(const [name,z] of [['road ONLY',-964.01],['road left',-959],['road ONLY',-948.3]]){
  const x=1124.23+(z+974.52)*11.7/76.1;
  ray.ray.origin.set(x+5.367,.87,z-.825);
  for(const key of [name,'asphalt'])assert(ray.intersectObject(scene.getObjectByName(key),false).length,
   'Missing '+key+' at the pharmacy median turn '+z);
 }
 // On the bank side the old shared-lane symbols overlapped the new
 // painted buffer. Check both former sites and the observed bike arrow.
 for(const [x,z] of [[1079.933,-1346.748],[1069.013,-1413.699]]){
  ray.ray.origin.set(x,.87,z);
  assert.equal(ray.intersectObject(scene.getObjectByName('shared lane'),false).length,0,
   'Overlapping shared lane stencil by PNC at '+z);
 }
 const c=Math.cos(-1.409),s=Math.sin(-1.409);
 const bank=(u,v)=>[1142+c*u+s*v,-1165+c*v-s*u];
 for(const u of [-221,-268.15,-295.72]){
  const [x,z]=bank(u,31);
  ray.ray.origin.set(x,.87,z);
  assert(ray.intersectObject(scene.getObjectByName('Harrison cycle stencil'),false).length,
   'Missing cycle stencil at the bank or apartment crossing '+u);
 }
 // Empty hatching past PNC, then a group of posts on either side of
 // the entrance. Keep the crossing and both through routes clear.
 let posts=0,previous=false;
 for(let i=-3340;i<=-1790;i++){
  const u=i/10;
  const post=!allowed(...bank(u,32.52+Math.min(0,u+258.5)*.0095));
  if(post&&!previous)posts++;
  if(post)assert(u< -252&&u> -302&&(u< -290||u> -274),
   'Post in clear buffer or apartment opening at '+u);
  if(i===-2780){assert(posts>=2,'Missing posts beyond apartment crossing');posts=0}
  previous=post;
  for(const v of [31,34.72])assert(allowed(...bank(u,v)),'Blocked bank approach at '+[u,v]);
 }
 assert(posts>=2,'Missing posts before apartment crossing');
 // Only two post feet sit on the opposite approach at the west zebra.
 for(const z of [-1486.22,-1482.87,-1478,-1465]){
  const x=1042.224+(z+1487.8)*(1057.16-1042.224)/(1487.8-1396.82);
  assert.equal(allowed(x-1.04,z),z> -1480,'West post placement at '+z);
 }
 // From the approach to Hamilton, the fence is west and the low rail
 // is east. Check on both sides of the opening at the modeled house.
 ray.far=9;
 for(const z of [-338,-351]){
  const x=1232.03+(z+318.83)*6.5/43.03;
  for(const [side,y,layer] of [[-1,1.55,boards],[1,.785,beam]]){
   ray.ray.origin.set(x,y,z);ray.ray.direction.set(side,0,0);
   const distance=ray.intersectObject(layer,false)[0]?.distance;
   assert(distance>6.42&&distance<7.8,'Check Harrison edge at '+[x,z,side]);
  }
 }
 ray.ray.origin.set(1228,1.55,-343.3);ray.ray.direction.set(-1,0,0);
 assert(!ray.intersectObject(boards,false).length,'Fence covers the house approach');
 for(let j=0;j<=300;j++){
  const z=-330-j/10,x=1232.03+(z+318.83)*6.5/43.03;
  for(const side of [-1,1])for(const offset of [5.5,6.14]){
   const u=x+side*offset*Math.hypot(1,6.5/43.03);
   assert(allowed(u,z),'Blocked south approach to Hamilton at '+[u,z]);
  }
 }
}
