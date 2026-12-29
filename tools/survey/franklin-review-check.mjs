import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {franklinAxis,diamond,cells,cornerPost,albertSign} from '../../site/downtown/franklin-review.js';
const {PI,sin,cos,abs,sign,floor,hypot}=Math;

// Copies of the mapped Franklin ways. If a centerline moves, these
// checks fail before the review geometry drifts off the street.
const west=franklinAxis([
 [[22.59,-733.04],[30.43,-733.1],[95.4,-732.24],[133.8,-730.97]],
 [[261.44,-725.82],[197.2,-729.33],[192.5,-729.4],[190.13,-729.65],[133.8,-730.97]],
 [[379.58,-714.65],[372.23,-715.31],[315.44,-720.5],[268.63,-725.11],[261.44,-725.82]],
 [[493.88,-704.19],[482.79,-705.05],[386.35,-713.98],[379.58,-714.65]]]);
const east=franklinAxis([
 [[729.77,-810.94],[737,-810.5],[739.7,-810.25],[869.38,-801.11],[906.3,-797.28],[913.03,-795.46],
  [919.99,-792.18],[925.8,-788.06],[931.28,-782.54],[935.59,-776.08],[938.93,-768.23],[949.73,-681.66],
  [950.1,-678.99],[950.98,-677.87],[952.34,-676.8],[953.75,-675.88],[955.67,-675.17],[957.64,-674.54],
  [996.92,-671.05],[1004.06,-670.43],[1010.59,-669.99],[1062.32,-666.45],[1070.14,-665.91]],
 [[1070.14,-665.91],[1077.24,-665.46],[1160.67,-659.15],[1172.03,-658.36]]]);
// Albert Way's last two mapped vertices, from its mouth on Franklin.
const albert=[[95.4,-732.24],[95.81,-739.23]];

// Pre-relief world coordinates. Paint, stencils and sign faces are
// probed where the field notes place them, then the walking lines.
export function checkFranklinReview(scene,allowed){
 const named=key=>{const m=scene.getObjectByName(key);assert(m,'Missing layer '+key);return m};
 const paint=named('traffic paint'),signs=named('Nassau Franklin signs'),mesh=named('Fence mesh');
 const ray=new Raycaster();
 const cast=(origin,dir,far,target)=>{ray.set(origin,dir);ray.far=far;return ray.intersectObject(target,false)};
 const point=([x,z],y)=>new Vector3(x,y,z);
 const down=(p,target)=>cast(point(p,.6),new Vector3(0,-1,0),.6,target);
 const toward=(a,b)=>point(b,0).sub(point(a,0)).normalize();

 // Short double yellow before Witherspoon, Jefferson and Moore.
 for(const [x,end] of [[39,50],[395,406],[474,463]]){
  const m=west.byX(x);
  for(const d of [-.116,.116])
   assert(down(west.at(m,d),paint).some(h=>abs(h.point.y-.0225)<.001),'Franklin double yellow at '+[x,d]);
  for(const d of [0,-.4,.4])assert(!down(west.at(m,d),paint).length,'Franklin centre gap at '+[x,d]);
  assert(!down(west.at(west.byX(end),.116),paint).length,'Franklin double yellow overruns at '+end)
 }
 const worn=east.byX(800);
 assert(down(east.at(worn,1.25),paint).length&&!down(east.at(worn,-1.25),paint).length,
  'Worn white line in the south half at F05');
 assert(!down(east.at(east.byX(868),1.25),paint).length,'Worn white line stops short of the bend');

 for(const x of [1015.5,1018.6,1146]){
  const m=east.byX(x);
  assert(down(east.at(m,.95),signs).some(h=>abs(h.point.y-.029)<.001),'Eastbound bicycle stencil at '+x);
  assert(!down(east.at(m,-.95),signs).length,'Westbound lane clear of stencils at '+x)
 }

 // Aim at each face from the traffic it serves. A grey back, a reversed
 // panel or a missing post cannot pass.
 function faces(p,angle,y,label,side=0){
  const n=new Vector3(sin(angle),0,cos(angle)),r=new Vector3(cos(angle),0,-sin(angle));
  const eye=point(p,y).addScaledVector(n,1.2).addScaledVector(r,side);
  const hit=cast(eye,n.clone().negate(),1.2,signs)[0];
  assert(hit&&hit.face.normal.dot(n)>.999,'Franklin sign faces its traffic: '+label);
  return hit
 }
 // Name the sheet cell under a hit. Sampled right of centre, a hit in
 // the cell's left half means a mirrored face.
 function reads(hit,name,label){
  const col=floor(hit.uv.x*4),row=floor((1-hit.uv.y)*3);
  assert.equal(cells[row*4+col],name,label+' shows the '+name+' cell');
  assert(hit.uv.x*4-col>.5,label+' is not mirrored')
 }
 for(const [F,x,d,turn,rows,label] of [
   [west,345.5,3.87,0,[[2.05,'plate']],'F03 plate'],
   [west,351,3.87,0,[[2.33,'stop ahead words']],'F03 STOP AHEAD words'],
   [west,413,-3.87,PI,[[2.33,'stop ahead']],'F04 stop ahead symbol'],
   [east,818,3.87,0,[[2.05,'plate']],'F05 regulation post'],
   [east,988,-3.87,PI,[[2.45,'sharp right'],[1.62,'10 mph']],'F08 sharp right and 10 MPH'],
   [east,1113,-3.87,PI,[[2.1,'speed 25']],'F09 speed limit']]){
  const m=F.byX(x),post=F.at(m,d);
  for(const [y,name] of rows)reads(faces(post,F.facing(m)+turn,y,label,.1),name,label);
  assert(!allowed(...post),'Post collision for '+label);
  assert(allowed(...F.at(m,sign(d)*4.65)),'Walk behind '+label)
 }
 reads(faces(east.at(east.station(925.8,-788.06),-5.7),east.facing(east.byX(890)),1.76,'F06 chevron',.15),
  'chevron','F06 right chevron');
 // Both stacked chevrons on each F07 board, drawn pointing left.
 for(const [x,z] of [[950.98,-677.87],[955.67,-675.17]]){
  const post=east.at(east.station(x,z),5.7),angle=east.facing(east.station(944.4,-725));
  for(const y of [1.375,1.835])reads(faces(post,angle,y,'F07 chevrons',.15),'chevrons','F07 left chevrons')
 }

 // F01: DO NOT ENTER under ONE WAY on the north-east corner of Albert
 // Way, facing westbound Franklin traffic, off both roadways and walks.
 {
  const {side,d,plate,disc}=albertSign,post=cornerPost(west,...albert,side,d);
  const m=west.station(...post),angle=west.facing(m)+PI;
  reads(faces(post,angle,plate,'F01 one way',.15),'one way','F01 ONE WAY');
  reads(faces(post,angle,disc,'F01 do not enter',.15),'do not enter','F01 DO NOT ENTER');
  assert(post[0]>99.3&&post[0]<100.3,'F01 post stands near x 100: '+post[0].toFixed(2));
  assert(!allowed(...post),'Post collision for F01');
  const [[ax,az],[bx,bz]]=albert,l=hypot(bx-ax,bz-az),u=[(bx-ax)/l,(bz-az)/l];
  const across=(post[0]-ax)*-u[1]+(post[1]-az)*u[0];
  assert(across>3.6,'F01 post clear of the Albert roadway');
  assert(post[1]-west.at(m,0)[1]<-5.3,'F01 post north of the Franklin walk');
  // Walk lines past the post on Franklin's north side, east of the Albert
  // crossing, and on Albert's east side.
  for(let k=-1.5;k<=1.5;k+=.25){
   const f=west.at(m+k+2.5,-4.65);
   assert(allowed(...f),'Franklin north walk blocked by F01 at '+f.map(v=>v.toFixed(2)));
   const a=[post[0]+.78*-u[1]+k*u[0],post[1]+.78*u[0]+k*u[1]];
   assert(allowed(...a),'Albert east walk blocked by F01 at '+a.map(v=>v.toFixed(2)))
  }
 }

 // Perimeter fence 1.2 m behind the north walk, including the gate.
 for(const x of [760,792,830,880]){
  const m=east.byX(x),from=east.at(m,-4.65);
  const hit=cast(point(from,.8),toward(from,east.at(m,-7)),2.35,mesh)[0];
  assert(hit&&abs(hit.distance-1.2)<.03,'Field fence behind the north walk at '+x)
 }
 const open=east.byX(904),edge=east.at(open,-4.65);
 assert(!cast(point(edge,.8),toward(edge,east.at(open,-7)),2.35,mesh).length,'Field fence ends before the bend');
 const [x,z,t]=diamond,c=cos(t),s=sin(t);
 const screen=[815.7+c*4,-818.4+s*4];
 const stop=y=>cast(point(screen,y),new Vector3(-c,0,-s),4.5,mesh)[0];
 assert(abs(stop(2.2)?.distance-4)<.02,'Upright field screen west of the bench');
 assert(stop(4.4)?.distance<3.3,'Upper screen curls over the field');
 const bench=[screen[0]-9.15*s,screen[1]+9.15*c];
 assert(cast(point(bench,1.5),new Vector3(-c,0,-s),4.5,mesh).length,'Lower field screen');
 assert(!cast(point(bench,2.2),new Vector3(-c,0,-s),4.5,mesh).length,'Open above team bench');
 assert(down([x,z],named('concrete')).some(h=>abs(h.point.y-.021)<.001),'Tan infield on the mapped footprint');

 const walk=(F,lo,hi,d,label)=>{
  for(let m=lo;m<=hi;m+=.25){
   const p=F.at(m,d);
   assert(allowed(...p),'Franklin walk blocked by '+label+' at '+p.map(v=>v.toFixed(2)))
  }
 };
 walk(east,east.byX(742),east.station(946.57,-707),-4.65,'field and bend fences');
 walk(west,west.byX(204),west.byX(226),-4.65,'F02 hedge');
 walk(east,east.byX(1012),east.byX(1031),4.65,'F08 hedge');
 console.log('Franklin paint, stencils, signs, field edge, backstop and walks checked.')
}
