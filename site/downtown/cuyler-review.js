// Dempsey runs north and then east into Walnut. Cuyler runs east from
// Jefferson. Distances follow the mapped centerlines, positive to the
// right. Lengths and setbacks are estimates from dempsey-x and cuyler-x.
import {overhead} from './approaches.js';
const {atan2,hypot,PI,cos,sin}=Math;

function axis(roads,id){
 const {path}=roads.find(row=>row.id===id),lengths=[0],angles=[];
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i];
  lengths.push(lengths[i-1]+hypot(x-u,z-v));
  angles.push(atan2(x-u,z-v))
 }
 // Miter the offsets at the tight curve so adjacent panels meet.
 const edges=path.map(([x,z],i)=>{
  const a=angles[i-1]??angles[0],b=angles[i]??angles.at(-1),k=1+cos(a-b);
  return [x,z,(cos(a)+cos(b))/k,-(sin(a)+sin(b))/k]
 });
 const index=m=>lengths.findIndex((s,i)=>i&&s>=m);
 function at(m,d=0){
  const i=index(m),a=edges[i-1],b=edges[i];
  const f=(m-lengths[i-1])/(lengths[i]-lengths[i-1]);
  return [0,1].map(j=>(a[j]+a[j+2]*d)*(1-f)+(b[j]+b[j+2]*d)*f)
 }
 function span(lo,hi,draw){
  for(const m of lengths)if(m>lo&&m<hi){draw(lo,m);lo=m}
  if(hi>lo)draw(lo,hi)
 }
 return {at,span,end:lengths.at(-1),yaw:m=>angles[index(m)-1]}
}

// The lawns meet the curb. Chainages for the breaks are taken from
// compiled path and driveway ends, not a measurement of each garden.
function margins(g,de,cu){
 function verge({at,span},start,end,side,paths,drives){
  function fill(a,b,key='grass'){
   const [y,tint,size]=key==='grass'?[.154,0xe0e5bf,9.45]:
    key==='asphalt'?[.162,0xccc9c1,10]:[.162,0xe1d9cb,1.8];
   span(a,b,(s,t)=>{
    const pt=(m,d)=>{const [x,z]=at(m,side*d);return [x,y,z]};
    const q=[pt(s,3.65),pt(s,5.3),pt(t,5.3),pt(t,3.65)];
    if(side<0)q.reverse();
    g.quad(...q,tint,key,1,1,1,q.flatMap(([x,,z])=>[x/size,-z/size]))
   })
  }
  const gaps=paths.map(m=>[m,.56]).concat(drives.map(m=>Array.isArray(m)?m:[m,1.34]));
  for(const [m,w] of gaps.sort(([a],[b])=>a-b)){
   fill(start,m-w);
   fill(m-w,m+w,w>1?'asphalt':'concrete');
   start=m+w
  }
  fill(start,end)
 }
 verge(de,7.1,195.74,-1,[29.45,80.967,100.021,130.463],
  [23.82,74,93.65]);
 verge(de,7.1,195.74,1,[33.57,79.919,122.373,145.437,175.268],
  [25.24,86.61,126.03,133.78,162.8]);
 verge(de,206.76,de.end,-1,[234.416,263.36,283.726,309.626,326.376,352.594,368.679,387.239,402.883,421.905],
  [243.45,360.16,407.43,418.3]);
 verge(de,206.76,de.end,1,[233.481,262.721,286.741,310.433,335.158,391.062,444.938],
  [242,331.41,[377.86,2.04],437.89]);
 verge(cu,6.03,150.94,-1,[39.655,81.731,109.765],
  [45.82,77.41]);
 verge(cu,6.03,150.94,1,[33.536,92.633,125.197],
  [24.93,83.06,111.03]);
 verge(cu,162.08,285.32,-1,[196.719,219.243,241.655],
  [202.8,235.2]);
 verge(cu,162.08,285.32,1,[229.24],
  [235.4]);
 verge(cu,296.39,421.21,-1,[331.008,361.583,390.215],
  [324.55,[380.87,1.37]]);
 verge(cu,296.39,421.21,1,[329.587,348.205,375.203],
  [323.19,354.37]);
}

// Use the existing front-only stop material. Register the posts before
// roadside.js so the generated octagons cannot appear in reverse.
function stop(g,[x,z],angle){
 g.at(x,z,angle);
 g.pole(0,.117,0,.038,2.58,0x757d76,.035,7);
 const rim=i=>g.xyz(.423*cos((i+.5)*PI/4),2.346+.423*sin((i+.5)*PI/4),.043);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.346,.043),rim(i+2),rim(i+1),rim(i),0x949b98);
 g.wall(0,1.953,.053,.786,.786,0xfffdf4,'Mount Lucas stop face');
 g.trunks.push([x,z,.064]);
 g.at()
}


// At 1 Cuyler both blades are on the north verge. At 76 the lower
// Cuyler blade and upper Walnut blade share the southwest support.
export function cuylerBlades(paint){
 const positions=new Map([[104063904,[476.884,-1730.655]],[104063908,[757.88,-1703.934]]]);
 return {...paint,blades:paint.blades.map(row=>{
  const point=positions.get(row[7]);
  return point?[...row.slice(0,6),[[...point,...row[6][0].slice(2)]],row[7]]:row
 })}
}

function grate(g,{at,yaw},m,d){
 g.at(...at(m,d),yaw(m));
 g.floor(0,.027,0,.436,.941,0x594942);
 for(let i=-5;i<=5;i++)g.floor(0,.032,i*.078,.356,.043,0x292827);
 g.at()
}

function crossings(g,p,paint,mark,de,cu){
 function pair({at,span},lo,hi){
  span(lo,hi,(a,b)=>{
   for(const d of [-.116,.116])mark(at(a,d),at(b,d),.107,p.yellow)
  })
 }
 // 38 and 66 Dempsey, June 2026. The opposing bars and stops are on
 // Dempsey alone. Keep the center of Cuyler unmarked through Walnut.
 pair(de,177.6,192.12);
 pair(de,212.59,227.14);
 const {at,yaw}=cu;
 // Seven white bars and red panels at Jefferson from 1 Cuyler.
 for(let i=-3;i<=3;i++)mark(at(4.46,i*.945),at(6.53,i*.945),.49,p.white,.027);
 for(const d of [-3.952,3.952]){
  g.at(...at(5.5,d),yaw(5.5));
  g.floor(0,.165,0,.514,1.72,0xa25944,'concrete',.514,1.72)
 }
 g.at();
 stop(g,at(7.25,-3.82),yaw(7.25)+PI);
 mark(at(8.42,-.067),at(8.42,-3.272),.364,p.white,.027);
 pair(cu,8.68,23.05);
 grate(g,cu,9.93,-3.198);
 for(const d of [-3.195,3.195])grate(g,cu,45.54,d);
 // The June 2023 tight view from 100 Cuyler resolves eleven white
 // bars raked along Ewing. Keep the mapped bar and stop post.
 for(let i=-5;i<=5;i++){
  const d=i*.638,m=423.67+.213*d;
  mark(at(m-.996,d),at(m+.996,d),.36,p.white,.027)
 }
 pair(cu,399.04,420.68);
 grate(g,cu,415.51,3.201);
 grate(g,cu,417.8,-3.201);
 for(const [x,z,t,,,id] of paint.stops){
  if([13753943244,9404795745,9404795746,9404795744].includes(id)){
   stop(g,[x,z],atan2(-cos(t),-sin(t)))
  }
 }
 return {...paint,crossings:paint.crossings.filter(row=>row[5]!==9404795738)}
}

// At 72 the right-bend warning stands almost against the utility pole.
// From 79 the blank metal diamond is visible in front of the hedge.
function bend(g,p,{at,yaw}){
 const sign=p.plate('Dempsey curve',256,256,c=>{
  const ink='#282624';
  c.beginPath();
  for(const [x,y] of [[128,5],[251,128],[128,251],[5,128]])c.lineTo(x,y);
  c.closePath();c.fillStyle='#f7b939';c.fill();
  c.strokeStyle=ink;c.lineWidth=4;c.stroke();
  c.beginPath();c.moveTo(100,192);c.lineTo(100,144);
  c.quadraticCurveTo(100,98,145,98);c.lineTo(158,98);
  c.lineWidth=24;c.stroke();
  c.beginPath();c.moveTo(147,56);c.lineTo(201,98);c.lineTo(147,140);c.closePath();
  c.fillStyle=ink;c.fill()
 },true);
 // This material is local. A reversed yellow arrow must never show
 // through the slightly recessed steel back.
 g.mats.get(sign).side=g.T.FrontSide;
 const m=300.47,[x,z]=at(m,3.97);
 g.at(x,z,yaw(m));
 g.pole(0,.092,0,.034,2.485,0x70756e,.029,6);
 const rim=(x,y)=>g.xyz(x,2.395+y,.043);
 g.quad(rim(-.52,0),rim(0,.52),rim(.52,0),rim(0,-.52),0x979d9c);
 g.wall(0,1.863,.055,1.064,1.064,0xffffff,sign);
 g.trunks.push([x,z,.06]);
 g.at()
}

// 2 and 18 Dempsey, June 2026. A light board fence with shallow
// scallops faces a lower, weathered fence behind a line of shrubs.
// Leave openings at the modelled garden path and driveway connections.
function fences(g,{at,yaw}){
 function run(a,b,d,tint){
  const n=Math.ceil((b-a)/2.46),width=(b-a)/n,high=d<0;
  for(let i=0;i<n;i++){
   const m=a+i*width;
   g.at(...at(m,d),yaw(m));
   const h=high?1.54:1.36;
   g.box(0,-.122,-width/2,.079,h+.08,width,tint);
   g.box(0,-.101,0,.121,h+.224,.121,high?0xd2c4ab:0x9c8c77);
   if(high)g.box(0,h+.115,0,.136,.061,.136,0xdfd2b9);
   for(let j=0;j<12;j++){
    const t=(j+.5)/12;
    const y=h+(high?.193*(1-4*t*(1-t)):j%3*.014);
    g.box(0,-.077,-width*t,.094,y+.077,width/12-.014,j%4?tint:high?0xbcad94:0x837560)
   }
  }
 }
 for(const [a,b] of [[18,21.93],[25.66,28.54],[30.46,58.7]])run(a,b,-6.95,0xc7bba3);
 for(const [a,b] of [[15.7,23.32],[27.12,32.57],[34.61,56.2]])run(a,b,6.24,0x90816e);
 g.at();
 for(const m of [17.3,18.68,20.06,21.44,22.74,27.94,29.32,30.7,32.08,35.4,36.78,38.16]){
  g.plant(...at(m,5.63),.37,.418,0x819351,10)
 }
}

function utilities(g,p,de,cu){
 // Wires cross at Cuyler and again on the approach to the curve.
 // The outer, northwestern pole at 102 carries a lamp and transformer.
 const row=(frame,ms,y)=>overhead(g,p,ms.map(([s,d,can])=>[...frame.at(s,d),y,can]));
 row(de,[[39,4.26],[69,4.16],[109,4.17],[149,4.3],[181,4.18],[210,4.34],
  [248,4.28],[276,4.19],[302,4.24],[339,-4.25],[375,-4.26],[411.43,-4.26,true],[442.45,-4.22]],11.11);
 const lamp=de.at(411.43,-4.26),tip=de.at(411.43,-2.39);
 p.tube([lamp[0],7.39,lamp[1]],[tip[0],7.73,tip[1]],.039,0x898e85,6);
 g.at(...tip,de.yaw(411.43));
 g.box(0,7.62,0,.634,.111,.28,0x959990);
 g.box(0,7.607,0,.483,.025,.197,0xf9f5d9);
 g.at();
 // 1, 18 and 48 Cuyler. The first two poles are on the south.
 row(cu,[[6.89,4.17],[40.66,4.24],[88.61,-4.16],[133.7,-4.27],[165.85,-4.17],
  [199.08,-4.14],[245,-4.18],[281,-4.27]],10.12)
}

export function cuylerReview(g,p,paint,mark){
 const roads=g.town.network.roads;
 const de=axis(roads,11641099),cu=axis(roads,11644406);
 g.at();
 const revised=crossings(g,p,paint,mark,de,cu);
 margins(g,de,cu);
 bend(g,p,de);
 fences(g,de);
 utilities(g,p,de,cu);
 return revised
}
