import assert from 'node:assert/strict';
import * as T from '../../site/streets/three.js';
import {gradeAt,roadFrame,raiseTown} from '../../site/downtown/relief.js';
import {entrance} from '../../site/downtown/entrances.js';
import {terrain} from '../../site/downtown/terrain.js';
import {compactAttributes} from '../../site/downtown/geometry.js';
import {clearEntrances} from './neighborhood.mjs';

const {abs,hypot}=Math;
const close=(a,b,tolerance,message)=>assert.ok(abs(a-b)<tolerance,message+' ('+a+' vs '+b+')');

function groundIndex(){
 const floor=(name,points)=>{
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setIndex([0,1,2]);
  return {name,geometry:g}
 };
 const low=floor('asphalt',[-4,0,-4, 4,0,-4, 4,0,4]);
 const slope=floor('concrete',[-2,.08,-2, 4,.2,-2, 4,.2,4]);
 const h=terrain({children:[slope,low]});
 for(const [x,z,y] of [[-4,-4,0],[-2,-2,.08],[0,0,.12],[2,-2,.16],[4,4,.2],[4,-4,0]])
  close(h(x,z),y,1e-7,'Overlapping pavement at '+x+', '+z);
 for(const [x,z] of [[-2,0],[4.001,4],[6,4],[-4,-4.01],[-6,6]])
  assert.equal(h(x,z),-Infinity,'Unexpected pavement at '+x+', '+z);
 assert.equal(terrain({children:[]})(0,0),-Infinity)
}

function packedVertices(){
 const g=new T.BufferGeometry();
 for(const [key,values] of Object.entries({normal:[-1,.1821,-.890001],color:[0,.06743,1],
  position:[1701.234,.672,-2481.567],uv:[51.273,-68.2]}))
  g.setAttribute(key,new T.Float32BufferAttribute(values,values.length));
 const original={...g.attributes};
 compactAttributes(T,g);
 for(const key of ['normal','color']){
  const attr=g.attributes[key];
  assert.ok(attr.normalized&&attr.array.byteLength===original[key].array.byteLength/2);
  for(const axis of ['getX','getY','getZ'])
   close(attr[axis](0),original[key][axis](0),key==='color'?8e-6:1.6e-5,'Packed '+key)
 }
 for(const key of ['position','uv'])assert.equal(g.attributes[key],original[key]);
 const bright=new T.Float32BufferAttribute([.4,.8,1.2],3);
 g.setAttribute('color',bright);
 compactAttributes(T,g);
 assert.equal(g.attributes.color,bright,'Highlight clipping')
}

function transitions(grid,grade){
 const {front}=grid;
 const wide=gradeAt({...grid,front:null});
 for(const z of [front.z,front.z+(front.heights.length-1)*front.step]){
  for(let x=front.x;x<=1598;x+=3.05){
   close(grade(x,z),wide(x,z),1e-7,'Mismatched grade along '+z+' at '+x);
   close(grade(x,z-.0001),grade(x,z+.0001),.0003,'Terrain seam at '+x+', '+z)
  }
 }
 for(let z=-224;z<=64;z+=8)for(let x=-288;x<=32;x+=8)
  assert.ok(grade(x,z)===0,'Original street datum moved at '+x+', '+z);
 // A constant grade under the car should rotate its axles but neither
 // lengthen them nor shear the body.
 const ramp=(x,z)=>.06*x-.15*z+3;
 for(const angle of [0,.741,-2.528,Math.PI/2]){
  const matrix=new T.Matrix4();
  assert.equal(roadFrame(matrix,60,4,angle,ramp),ramp(60,4));
  const normal=new T.Vector3(-.06,1,.15).normalize();
  const [a,b,c]=[0,1,2].map(i=>new T.Vector3().setFromMatrixColumn(matrix,i));
  for(const axis of [a,b,c])close(axis.length(),1,1e-9,'Vehicle scale');
  close(normal.dot(b),1,1e-9,'Vehicle normal');
  close(a.dot(c),0,1e-9,'Vehicle axes');
  close(matrix.determinant(),1,1e-9,'Vehicle frame handedness')
 }
 // Sloped paving and a level wall can share a batch or a letter atlas.
 const tri=new T.BufferGeometry();
 tri.setAttribute('position',new T.Float32BufferAttribute([0,1,0,1,1,0,0,1,1,
  1,3,0,4,3,0,1,0,1],3));
 tri.userData.levels=[{start:3,end:6,anchor:[1,0]}];
 const wall=new T.Mesh(tri);
 wall.name='sill test';
 raiseTown({children:[wall]},ramp);
 const q=tri.attributes.position;
 close(q.getY(2),1+ramp(0,1),1e-6,'Unanchored grade');
 close(q.getY(3),q.getY(4),1e-6,'Level trim');
 assert.ok(q.getY(5)<ramp(1,1)-.4,'Footing does not reach below ground')
 // Slatted walls at 40 N Harrison have a wide facade across a hill.
 // Keep every course level and its pitch unchanged, even on a wall
 // starting below zero, between an unanchored triangle and some trim.
 const face=new T.BufferGeometry();
 face.setAttribute('position',new T.Float32BufferAttribute([
  0,0,0,2,0,1,3,0,3, 1,-.2,2, 19,-.2,2, 19,5.8,2, 1,5.8,2,
  1,1,2, 19,1,2, 19,1.2,2, 1,1.2,2],3));
 face.setAttribute('uv',new T.Float32BufferAttribute([
  0,0,0,0,0,0, 0,0, 9,0, 9,3, 0,3, 0,0, 1,0, 1,1, 0,1],2));
 face.userData.levels=[{start:3,end:11,anchor:[9,2]}];
 const siding=new T.Mesh(face);
 siding.name='clapboard';
 raiseTown({children:[siding]},ramp);
 const {position:s,uv}=face.attributes;
 close(s.getY(3),s.getY(4),1e-6,'Uneven wall footing');
 close(s.getY(3),-.2+ramp(1,2)-.42,1e-6,'Wall reaches downhill side');
 close(s.getY(5),5.8+ramp(9,2),1e-6,'Roof datum');
 close(s.getY(8),1+ramp(9,2),1e-6,'Adjacent trim');
 close(uv.getY(3),uv.getY(4),1e-6,'Kinked siding');
 close((s.getY(5)-s.getY(4))/(uv.getY(5)-uv.getY(4)),2,1e-6,'Course spacing')
}

function stoops(buildings,grade){
 let tested=0,paths=0,plants=0,drives=0;
 function distance(x,z,a,b,c,d){
  const dx=c-a,dz=d-b;
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/Math.max(1e-8,dx*dx+dz*dz)));
  return hypot(x-a-t*dx,z-b-t*dz)
 }
 for(const row of buildings){
  if(row.type==='shed')continue;
  const e=entrance(row,grade),name='Building '+row.id;
  assert.ok(e.n>0&&e.width>0&&e.depth>=0,name+' missing front');
  assert.ok(e.site+e.floorY-grade(e.x,e.z)>=.12,name+' buried door');
  if(e.porch){
   assert.ok(e.width/2-abs(e.center)>1.2,name+' inaccessible end of porch');
   assert.ok(e.step>.08&&e.step<.24&&e.steps>=2,name+' uneven stairs');
   const first=e.site+e.deck-(e.steps-1)*e.step;
   close(first-e.foot,e.step+.031,1e-6,name+' steps not seated');
  }
  if(e.x1!==undefined){
   assert.ok(hypot(e.x1-e.x,e.z1-e.z)<38,name+' bad path end');
   paths++
  }
  if(row.garden){
   assert.ok(row.type==='house'&&e.x1!==undefined,name+' lacks a private walk');
   const loop=row.plan[0],i=row.front[0],[a,b]=loop[i],[c,d]=loop[(i+1)%loop.length];
   const length=hypot(c-a,d-b),x=e.x+e.toe*(d-b)/length,z=e.z-e.toe*(c-a)/length;
   const [drive,planting]=row.garden;
   for(const [u,v,r] of planting){
    const gap=Math.min(distance(u,v,e.x,e.z,x,z),distance(u,v,x,z,e.x1,e.z1));
    assert.ok(gap-r>.84,name+' vegetation blocks its front walk');
    plants++
   }
   if(drive){
    const [plots,[u,v,r,s]]=drive;
    const gap=Math.min(distance(u,v,x,z,e.x1,e.z1),distance(r,s,x,z,e.x1,e.z1),
     distance(x,z,u,v,r,s),distance(e.x1,e.z1,u,v,r,s));
    assert.ok(plots.length&&hypot(r-u,s-v)>6&&gap>2.18,name+' drive too close to steps');
    drives++
   }
  }
  tested++
 }
 console.log('Relief checked at',tested,'generated entrances, including',paths,'garden paths,',
  plants,'yard plantings and',drives,'side drives.')
}

export function checkRelief(scene,neighborhood,heightAt){
 groundIndex();
 packedVertices();
 const {relief,buildings}=neighborhood;
 const grade=gradeAt(relief);
 // Green Street. The last street bin once translated all 45 stalks
 // into Lytle Street. Check the stalks stay inside the planted bed.
 const {position:points,color:colors}=scene.getObjectByName('base').geometry.attributes;
 const flower=new T.Color(0xab90ad);
 let petals=0;
 for(let i=0;i<points.count;i++){
  if(abs(colors.getX(i)-flower.r)>1e-6||abs(colors.getY(i)-flower.g)>1e-6||
     abs(colors.getZ(i)-flower.b)>1e-6)continue;
  const x=points.getX(i),z=points.getZ(i);
  assert.ok(x>=2.83&&x<=4.41&&z>=-332.682&&z<=-325.557,'Green Street planting outside bed');
  petals++
 }
 assert.ok(petals>0,'Missing Green Street flowers');
 transitions(relief,grade);
 stoops(buildings,grade);
 // A slanted entry walk by an offset porch. Include a grazing trunk
 // and a nearby canopy which must survive if its stem stays clear.
 const testHouse={id:1,front:[0],plan:[[[0,0],[9,0],[9,6],[0,6]]],entry:[3,2,4,1,7,-10]};
 const stems=[[5,-1,11],[4.5,-2.4,9],[5.76,-6.3,12],[6.43,-6.3,21],[7,-4,22],[1,-1,19]];
 assert.deepEqual(clearEntrances([testHouse],stems),stems.slice(4),'Porch and path trunk clearance');
 assert.equal(clearEntrances(buildings,neighborhood.trees).length,neighborhood.trees.length,
  'One or more trunks occupy an entrance');
 assert.ok(!buildings.some(({id})=>id==='f86346797'||id==='f85312195'),'Robeson court apron obstructed');
 assert.ok(!buildings.find(({id})=>id===496762399).garden?.[0],'Drive through Hawthorne retaining wall');
 // Moore at Franklin. The five stripes and stop bar sit at 47 mm.
 // A continuous raised sidewalk used to cover every stripe here.
 for(let i=0;i<5;i++)for(const x of [499.96,500.897,501.82]){
  const surface=heightAt(x,-706.78+i*1.211);
  assert.ok(surface>=0&&surface<.047,'Buried high school crossing '+i+' at '+x)
 }
 for(const z of [-707.4,-704.371,-701.38]){
  const surface=heightAt(503.444,z);
  assert.ok(surface>=0&&surface<.047,'Buried high school stop bar at '+z)
 }
 for(let i=0;i<=10;i++)assert.ok(heightAt(500+i*.55,-709.38+i*.049)>=0,
  'Gap leading to the high school walk at '+i);
 // Check the actual tessellation before terrain is applied. A slab
 // crossing a grade boundary without a split can bridge over a walk, or
 // put painted markings below the road even with all four corners correct.
 let count=0,worst=0;
 for(const o of scene.children){
  if(!['grass','asphalt','concrete','masonry'].includes(o.name))continue;
  const {attributes,index,userData}=o.geometry,p=attributes.position.array;
  const fixed=new Uint8Array(p.length/3);
  for(const {start,end} of userData.levels||[])fixed.fill(1,start,end);
  const y=k=>grade(p[k],p[k+2]);
  for(let j=0;j<index.count;j+=3){
   const a=3*index.array[j],b=3*index.array[j+1],c=3*index.array[j+2];
   if(fixed[a/3]||p[a+1]!==p[b+1]||p[a+1]!==p[c+1]||p[a+1]<0||p[a+1]>.155)continue;
   const x=(p[a]+p[b]+p[c])/3,z=(p[a+2]+p[b+2]+p[c+2])/3;
   const gap=abs(grade(x,z)-(y(a)+y(b)+y(c))/3);
   if(!(gap<.001))throw Error(o.name+' bridges a terrain break at '+x+', '+z+' by '+gap+' m');
   count++;
   worst=Math.max(worst,gap)
  }
 }
 assert.ok(count>0,'No low paving triangles tested');
 console.log('Terrain continuity and vehicle slopes passed.',count,'paving triangles, worst grade error',
  (worst*1000).toFixed(4),'mm.')
}
