// The side streets between Vandeventer and Park Place, Wiggins at
// Humbert and the posted entrance to Willow. Painted lengths, pole
// setbacks and fence spans are visual estimates from the corresponding section pairs.
import {meter} from './nassau-furniture.js';
import {overhead} from './approaches.js';
const {PI,atan2,hypot,cos,sin}=Math;

function frame(path){
 const knots=[0];
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i];
  knots.push(knots[i-1]+hypot(u-x,v-z))
 }
 const index=m=>knots.findIndex((k,i)=>i>0&&k>=m);
 const yaw=m=>{
  const i=index(m);
  return atan2(path[i-1][0]-path[i][0],path[i-1][1]-path[i][1])
 };
 function at(m,d=0){
  const i=index(m),[x,z]=path[i-1],a=yaw(m),t=m-knots[i-1];
  return [x-t*sin(a)+d*cos(a),z-t*cos(a)-d*sin(a)]
 }
 return {at,yaw,end:knots.at(-1)}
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
function grate(g,{at,yaw},m,d){
 g.at(...at(m,d),yaw(m));
 g.floor(0,.027,0,.436,.941,0x594942);
 for(let i=-5;i<=5;i++)g.floor(0,.032,i*.078,.356,.043,0x292827);
 g.at()
}


// June 2023 paired views at 41. The parking meters are on the west
// side facing the "no parking this side" panel on the east. Mirror the
// existing unmarked bays and reverse their order of travel, keeping
// each generated slot's length, probability and random draw order.
export function wigginsParking(paint){
 return {...paint,curbside:paint.curbside.map(row=>{
  const [x,z,u,v,t,marked,chance,id]=row;
  if(id!==362613428||z> -191)return row;
  const dx=8.752*sin(t),dz=-8.752*cos(t);
  return [u+dx,v+dz,x+dx,z+dz,t+PI,marked,chance,id]
 })}
}

function bays(g,mark,road,start,n,side,edge,length){
 const {at,yaw}=road;
 for(let i=0;i<=n;i++){
  const s=start+length*i;
  mark(at(s,side*(edge-.15)),at(s,side*(edge-2.036)),.09);
  mark(at(i?s-.434:s,side*(edge-1.991)),at(i===n?s:s+.434,side*(edge-1.991)),.09);
  if(i%2===1){
   // The second west meter clears the pole at 223.705, -217.247.
   const t=side<0&&s>70&&s<79?s-.893:s;
   meter(g,...at(t,side*(edge+.318)),yaw(t)-side*PI/2);
   g.at()
  }
 }
}

function vandeventer(g,p,mark,south,north){
 // Dark trimmed planting between the church and the east sidewalk.
 // Leave the Nassau and Methodist entrances clear.
 for(let i=0;i<19;i++){
  const [x,z]=south.at(4.21+i*.702,7.16);
  g.plant(x,z,.526,.627,0x6a8c46,11)
 }
 // White parking tees on the theatre side at 2 and 5 Vandeventer.
 for(const m of [16.23,22.56,28.89]){
  mark(south.at(m,-4.35),south.at(m,-2.45),.094);
  mark(south.at(m-.418,-2.496),south.at(m+.418,-2.496),.092)
 }
 for(let i=0;i<5;i++)bays(g,mark,north,47.54+i*19.452,2,-1,4.5,6.484);
 // From 45 the double yellow reaches a half-width white bar opposite
 // the hydrant on Wiggins. Keep both mapped crossings and blades.
 for(const d of [-.116,.116]){
  mark(north.at(122.4,d),north.at(138.21,d),.107,p.yellow)
 }
 mark(north.at(138.46,-.089),north.at(138.46,4.23),.376,p.white,.027);
 stop(g,north.at(138.4,4.896),north.yaw(138.4));
 const noParking=p.notice('Vandeventer parking side',['#962f2d'],['NO','PARKING','THIS','SIDE']);
 p.standard(...north.at(94.25,4.938),north.yaw(94.25),noParking,.382,.517,2.161);
}

function hydrant(g,{at,yaw},m,d){
 const [x,z]=at(m,d),red=0xab3327;
 g.at(x,z,yaw(m)-PI/2);
 g.pole(0,.116,0,.124,.088,red,.124,9);
 g.pole(0,.202,0,.098,.474,red,.099,9);
 g.pole(0,.67,0,.134,.046,0xe7e5d7,.134,9);
 g.pole(0,.716,0,.114,.111,0xe7e5d7,.044,9);
 g.box(0,.477,0,.334,.079,.078,red);
 g.box(0,.447,.079,.135,.123,.107,red);
 g.trunks.push([x,z,.157]);
 g.at()
}

function wiggins(g,p,road,lines){
 const {at,yaw}=road;
 // The north leg of the crossing is handled by the Humbert review.
 // Interrupt only the double yellow through the mouth, leaving both
 // the west crossing and the matching section at Madison intact.
 const clip=lines.flatMap(row=>{
  const [kind,path]=row;
  if(kind!=='center'||path[0][0]!==234.183||path[1]?.[0]!==275.08)return [row];
  return [[kind,[path[0],at(44.06)]],[kind,[at(52.92),...path.slice(2)]]]
 });
 grate(g,road,41.23,-4.43);
 hydrant(g,road,11.77,5.331);
 overhead(g,p,[15.02,57.11,96.29].map(m=>[...at(m,5.19),10.84]));
 return clip
}

// At 6 Park Place the stop stands opposite the clipped hedge. Only
// the westbound lane has a stop bar here. Keep the crossing in place.
function park(g,p,mark,road){
 const {at,yaw}=road;
 stop(g,at(8.58,-3.872),yaw(8.58)+PI);
 mark(at(8.21,-3.4),at(8.21,-.108),.367,p.white,.027);
 for(const d of [-4.071,4.071]){
  g.at(...at(6.32,d),yaw(5.74));
  g.floor(0,.166,0,.482,1.619,0x9c5741,'concrete',.482,1.619)
 }
 g.at();
 for(let i=0;i<12;i++)g.plant(...at(8.58+.661*i,5.99),.677,.724,0x677f44,10);
 bays(g,mark,road,21.1,2,1,3.55,6.59);
 // 42 Park Place. Keep the drive openings at Branch and the stop
 // at Moore clear of poles and the short white parking bars.
 bays(g,mark,road,123.88,3,1,3.55,6.49);
 bays(g,mark,road,163.19,2,1,3.55,6.51);
 bays(g,mark,road,194.56,2,1,3.55,6.59);
 stop(g,at(244.08,3.916),yaw(244.08));
 overhead(g,p,[[12.17,-4.04],[45.74,4.04]].map(([m,d])=>[...at(m,d),10.44]));
 overhead(g,p,[121.4,147.92,184.56,213.64,240.45].map(
  m=>[...at(m,4.07),10.516,m===213.64]));
 // Low white scalloped pickets in front of 45 and 47. Leave a
 // gap at the shared entry. The tall board fence is on the other side.
 for(const [a,b] of [[185.17,191.12],[194.51,200.18]]){
  const w=(b-a)/3;
  for(let i=0;i<3;i++){
   g.at(...at(a+i*w,5.979),yaw(a));
   for(const y of [.319,.786])g.box(0,y,-w/2,.062,.067,w,0xd2cebe);
   for(let j=1;j<=12;j++){
    const t=j/13;
    g.box(-.049,-.085,-t*w,.048,1.01+.138*(1-4*t*(1-t)),.078,0xe6e2d5)
   }
   for(const z of i===2?[0,-w]:[0]){
    g.box(0,-.099,z,.132,1.31,.133,0xebe6da);
    g.pole(0,1.21,z,.09,.134,0xe9e4d6,.036,7)
   }
  }
 }
 for(let i=0;i<3;i++){
  const m=172.53+i*2.37;
  g.at(...at(m,-5.627),yaw(m));
  g.box(0,-.095,-1.185,.103,1.724,2.37,0x93816e);
  g.box(0,-.104,0,.141,1.87,.126,0x897969);
  for(let j=1;j<16;j++)g.box(0,.047,-j*2.37/16,.115,1.58,.015,0x736655)
 }
 g.at()
}

// Viewed from 25 Moore. The lower signs read PRIVATE STREET and
// RESIDENT PARKING ONLY. Do not extend the review into the private
// block. Its two yellow diamonds and the blades are in moore-review.js.
function willow(g,p,road){
 const sign=p.notice('Willow private',['#2f764e'],['PRIVATE','STREET','RESIDENT','PARKING','ONLY']);
 for(const [x,z,a] of [[474.55,-173.126,1.949],[474.164,-180.765,1.154]]){
  g.at(x,z,a);
  g.wall(0,1.352,.072,.337,.53,0xfbfbed,sign)
 }
 const {at,yaw}=road;
 for(const d of [-4.039,4.039]){
  g.at(...at(6.84,d),yaw(6.18));
  g.floor(0,.166,0,.528,1.478,0x995a45,'concrete',.528,1.671)
 }
 grate(g,road,8.96,3.206);
 for(let i=0;i<5;i++){
  const m=7.82+2.38*i;
  g.at(...at(m,-5.98),yaw(m));
  g.box(0,-.12,-1.19,.083,1.754,2.38,0xc8b69e);
  g.box(0,1.627,-1.19,.11,.091,2.38,0xddcbb4);
  g.box(0,-.12,0,.143,1.947,.145,0xcfbea7)
 }
 g.at()
}

export function wigginsReview(g,p,paint,mark){
 const roads=g.town.network.roads;
 const road=id=>frame(roads.find(row=>row.id===id).path);
 g.at();
 vandeventer(g,p,mark,road(1577571064),road(362613428));
 park(g,p,mark,road(11644185));
 willow(g,p,road(11644225));
 const lines=wiggins(g,p,road(365793300),paint.lines);
 return {...paint,lines}
}
