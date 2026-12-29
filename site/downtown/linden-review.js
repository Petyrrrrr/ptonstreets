// Linden Lane. Distances follow the mapped road north from Nassau.
// Sign offsets, pole spacing and paint dimensions are visual estimates.
// The dated approach views live in evidence/sections/linden-x-*.json.
import {overhead} from './approaches.js';
const {PI,hypot,atan2,cos,sin}=Math;

function axis(roads){
 const {path}=roads.find(r=>r.id===342759230);
 const lengths=[0];
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i];
  lengths.push(lengths[i-1]+hypot(u-x,v-z))
 }
 const index=m=>lengths.findIndex(s=>s>=m);
 const angle=i=>atan2(path[i-1][0]-path[i][0],path[i-1][1]-path[i][1]);
 function at(m,d=0){
  const i=index(m),[x,z]=path[i-1],s=m-lengths[i-1],a=angle(i);
  return [x-s*sin(a)+d*cos(a),z-s*cos(a)-d*sin(a)]
 }
 return {at,yaw:m=>angle(index(m))}
}

// Reuse the front-only plate and road lettering registered by
// lucasMiddle. Registering each support in trunks keeps roadside.js
// from also placing a double-sided stop at the same location.
function stop(g,[x,z],angle){
 g.at(x,z,angle);
 g.pole(0,.117,0,.038,2.58,0x757d76,.035,7);
 const rim=i=>g.xyz(.423*cos((i+.5)*PI/4),2.346+.423*sin((i+.5)*PI/4),.043);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.346,.043),rim(i+2),rim(i+1),rim(i),0x949b98);
 g.wall(0,1.953,.053,.786,.786,0xfffdf4,'Mount Lucas stop face');
 g.trunks.push([x,z,.064]);
 g.at()
}

function hamilton(g,p,mark,frame){
 const {at,yaw}=frame;
 // At 76 Linden the driver meets STOP, AHEAD, five short bars and
 // the stop line, in that order. The tilted reverse from 91 resolves
 // the bars and the ends of the marked spaces along the west curb.
 for(const [word,m] of [['STOP',344.24],['AHEAD',349.51]]){
  g.at(...at(m,1.778),yaw(m));
  g.floor(0,.031,0,2.58,3.69,p.white,'Lucas word '+word)
 }
 g.at();
 for(let i=0;i<5;i++){
  const m=356.06+.682*i;
  mark(at(m,.365),at(m,3.25),.183,p.white,.027)
 }
 for(let i=0;i<=6;i++){
  const m=305.1+i*6.28;
  mark(at(m,-3.359),at(m,-1.595),.086,p.white,.026);
  mark(at(i?m-.487:m,-1.554),at(i===6?m:m+.487,-1.554),.084,p.white,.026)
 }
 stop(g,at(368.23,3.79),yaw(368.23));
 stop(g,at(386.72,-3.79),yaw(386.72)+PI)
}

function crossings(g,p,paint,mark,frame){
 const {at}=frame;
 const across=(m,n)=>{
  for(let i=0;i<n;i++){
   const d=(i+.5-n/2)*6.759/n;
   mark(at(m-1.087,d),at(m+1.087,d),.436,p.white,.027)
  }
 };
 // A crossing on a side street runs between the two parts of the
 // Linden sidewalk. Leave a narrow gutter and the stop line clear.
 function mouth(x,z,t){
  for(let i=0;i<8;i++){
   const d=(i-3.5)*.832;
   const pt=s=>[x+cos(t)*s-sin(t)*d,z+sin(t)*s+cos(t)*d];
   mark(pt(-1.063),pt(1.063),.438,p.white,.027)
  }
 }
 const line=(m,side)=>mark(at(m,0),at(m,3.292*side),.382,p.white,.027);
 function pair(a,b,color=p.yellow){
  for(const d of [-.115,.115])mark(at(a,d),at(b,d),.107,color)
 }
 // The June 2023 and September 2019 views show Spruce stopping at Linden.
 // The zebra at each side of the junction spans the through road.
 across(252.53,8);
 across(264.51,7);
 mark([970.09,-266.555],[970.05,-263.424],.367,p.white,.027);
 mark([986.43,-266.73],[986.48,-269.672],.367,p.white,.027);
 // Hamilton stays open across the middle. Each of the side approaches
 // has a short double yellow leading up to its individual stop line.
 across(370.95,9);
 across(383.73,9);
 pair(349.36,368.19);
 pair(386.78,400.54);
 line(368.34,1);
 line(386.63,-1);
 // 130 and 139 show four crossings around Franklin in June 2026.
 // The original mapping supplied only the south one. Keep the existing
 // southbound stop and add its counterpart by the hedge on the east.
 across(656.61,8);
 across(671.49,9);
 mouth(998.514,-670.909,.08662);
 mouth(1009.566,-670.059,.06728);
 line(653.44,1);
 stop(g,at(653.94,3.79),frame.yaw(653.94));
 pair(638.78,653.27);
 pair(673.88,688.77);
 // Henry's eight bars cross its eastern arm only. Guyot has a faded
 // pair on Linden and a worn zebra between existing ramps.
 mouth(986.07,-871.345,.0393);
 across(1064.48,9);
 pair(1048.22,1062.41,0xc3a670);
 // The Henry reverse from 190 shows the plain metal back of the
 // sign. Keep the three mapped stop positions and their stop lines.
 for(const [x,z,t,,,id] of paint.stops){
  if(id===14154231261||id===14154231263||id===9405039480)stop(g,[x,z],atan2(-cos(t),-sin(t)))
 }
 // Remove just the replaced bars and the old short centerline in
 // Hamilton's intersection, keeping both main road approaches.
 const replaced=new Set([8945139915,8945139916,8945165631,8945165632,3697669209,8950126256]);
 return {...paint,crossings:paint.crossings.filter(c=>!replaced.has(c[5])),
  lines:paint.lines.filter(([kind,path])=>!(kind==='center'&&path.length===3&&
   path[1][0]===990.18&&path[1][1]===-385.3))}
}

// 155 and 158, June 2026. White pickets separate the footpath from
// two front lawns. Leave the paths to 1023953932 and 1023953931
// open, including the drives at the outer ends of both lots.
function pickets(g,{at}){
 const chalk=0xf0eee4;
 for(const [a,b] of [[736.43,742.27],[743.98,759.18]]){
  const [x,z]=at(a,5.715),[u,v]=at(b,5.715);
  const len=hypot(u-x,v-z),count=Math.round(len/2.21),w=len/count;
  g.at(x,z,atan2(z-v,u-x));
  for(let i=0;i<=count;i++){
   g.box(i*w,-.093,0,.121,1.232,.121,chalk);
   g.box(i*w,1.139,0,.152,.039,.152,chalk);
   if(i===count)break;
   for(const h of [.231,.846])g.box((i+.5)*w,h,0,w-.12,.074,.049,chalk);
   const n=Math.round(w/.172);
   for(let j=1;j<n;j++){
    const t=j/n;
    g.box((i+t)*w,.147,.038,.084,.781+.141*(1-4*t*(1-t)),.035,chalk)
   }
  }
 }
 g.at()
}

function utilities(g,p,{at}){
 // Poles on the east, glimpsed down the open street and the driveways
 // from 16, 40, 54, 76, 91, 94, 117, 155 and 183. The row approaching
 // Guyot is on the west. The changeover is hidden by trees.
 const line=(ms,side,cans=[])=>overhead(g,p,ms.map(m=>[...at(m,3.785*side),10.61,cans.includes(m)]));
 line([29,68,111,153,186,225,248,271,311,346,389,429,469,505,544,581,623,655,696,744,786,826,846,872.55],1,[186,346,623,744,872.55]);
 line([983,1023,1059],-1)
}

export function lindenReview(g,p,paint,mark){
 const frame=axis(g.town.network.roads);
 g.at();
 const revised=crossings(g,p,paint,mark,frame);
 hamilton(g,p,mark,frame);
 pickets(g,frame);
 utilities(g,p,frame);
 return revised
}
