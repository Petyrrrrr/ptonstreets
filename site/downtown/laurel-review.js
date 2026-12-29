// Laurel Road from the Mount Lucas stop to the turnaround. Field notes
// La01–La06, June 2026 (workbench/field.json); positions from the filtered
// network extract (workbench/near.json). s is metres along way 11642076
// from its Mount Lucas node. The field m values run 6–8 m short of s
// because each recorded part starts past its junction. Positive d lies to
// a northbound walker's right, the east side that carries the pole line.
// Mapped: path, loop, shoulder layout (curb rim, 0.42 m grass, concrete to
// 5.3 m) and the drive, crossing and mouth cuts in that grass strip.
// Visual estimates: pole spacing and height, lamp arms, fence setbacks,
// heights and ends, island tree positions and sizes, the wedge speed plate
// and the extent of the north yellow pair.
// Left to their own files: the Laurel stop and the two-rail fence in the
// Lucas wedge (lucas-middle.js), both Jefferson crossings, the south double
// yellow and the corner signs (jefferson-north.js).
import {overhead} from './approaches.js';

const {hypot,atan2,cos,sin,min,max,ceil}=Math;

export const laurelPath=[[307.71,-1669.59],[305.64,-1672.73],[303.59,-1676.3],[300.78,-1686.69],
 [309.9,-1729.24],[313.69,-1742.42],[319.19,-1755],[404.94,-1903.21],[423.18,-1934.77],
 [430.52,-1944.74],[502.42,-2035.14],[559.93,-2110.28],[566.53,-2116.44],[574.59,-2120.61]];
export const laurelLoop=[[574.59,-2120.61],[576.89,-2117.41],[580.07,-2115.1],[583.8,-2113.92],
 [587.66,-2114.01],[591.24,-2115.36],[594.12,-2117.81],[596.02,-2121.11],[596.7,-2124.88],
 [596.11,-2128.71],[594.32,-2132.15],[591.55,-2134.88],[588.06,-2136.59],[584.26,-2137.12],
 [580.53,-2136.39],[577.28,-2134.49],[574.87,-2131.63],[573.54,-2128.09],[573.45,-2124.29]];
export const loopCenter=[0,1].map(k=>laurelLoop.reduce((t,q)=>t+q[k],0)/laurelLoop.length);
// Supports on the east verge. The can is on the pole ahead of La02 and
// lamps on the poles seen from La03 and La06 looking back. Spacing between
// them is inferred; each pole is slid out of any drive cut.
export const laurelPoles=[22,60,98,136,172,210,248,284,326,364,402,440,482,526];
const can=172,lamps=[248,526];
// Several small trees on the island (La06). The mapped tall tree stays.
export const islandTrees=[[3.5,1.5,4.4,.72],[-1.1,3.9,3.8,.66],[2.5,-3.5,4.9,.74]];
// Bearing (atan2 z,x) from the loop centre to the far outside curve,
// straight ahead in the La06 view. The board fence spans ±0.4 rad of it.
export const farCurve=-1.416;
// June 2026 side view at 40.3648806,-74.6631885, heading 7: SPEED LIMIT 25
// on the wedge grass about 9 m ahead, short two-rail fence beyond. Projected
// with the La01/La02 frame offsets to s 26.25, d 5.13; set back to 5.75 so
// the post stands on grass outside the concrete path. [s, d], estimated.
export const speedSign=[26.25,5.75];
// June 2026 close view from 40.3677729,-74.6627476, heading 197 (s ≈ J+28
// on the centerline): a faint yellow pair on the approach from the north
// for about 18 m. It ends short of the oblique stop bar, outside the
// junction window owned by jefferson-north.js. Metres past node 9.
export const northYellow=[10.5,28.5];

export function laurelFrame(path=laurelPath){
 const legs=[],d=[0];
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i],len=hypot(u-x,v-z);
  legs.push({x,z,dx:(u-x)/len,dz:(v-z)/len,start:d[i-1],end:d[i-1]+len});
  d.push(d[i-1]+len)
 }
 const find=s=>{const i=legs.findIndex(r=>r.end>=s);return i<0?legs.length-1:i};
 // Miter offsets at each bend so edges stay continuous.
 function at(s,off=0){
  const i=find(s),a=legs[i],t=(s-a.start)/(a.end-a.start);
  const miter=b=>{const k=off/(1+a.dx*b.dx+a.dz*b.dz);return [-k*(a.dz+b.dz),k*(a.dx+b.dx)]};
  const l=miter(legs[i-1]||a),r=miter(legs[i+1]||a);
  return [a.x+(s-a.start)*a.dx+l[0]*(1-t)+r[0]*t,a.z+(s-a.start)*a.dz+l[1]*(1-t)+r[1]*t]
 }
 return {at,node:i=>d[i],length:d.at(-1),cuts:(lo,hi)=>[lo,...d.filter(m=>m>lo&&m<hi),hi]}
}

// Point test against the generated verge grass near Laurel only.
function verges(polys=[]){
 const near=polys.filter(([outer])=>{
  const xs=outer.map(q=>q[0]),zs=outer.map(q=>q[1]);
  return max(...xs)>285&&min(...xs)<620&&max(...zs)>-2165&&min(...zs)<-1655
 });
 const inside=(ring,x,z)=>{
  let c=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   const [a,b]=ring[i],[e,f]=ring[j];
   if((b>z)!==(f>z)&&x<a+(e-a)*(z-b)/(f-b))c=!c
  }
  return c
 };
 return (x,z)=>near.some(rings=>rings.reduce((c,ring)=>c!==inside(ring,x,z),false))
}

// The default strip is cut at every drive, crossing and side road. Its
// gaps mark access to keep open; no lot survey is implied.
function access(frame,covered){
 const curb=(s,side)=>covered(...frame.at(s,side*3.865));
 function gaps(lo,hi,side){
  const out=[];let open=null;
  for(let s=lo;s<=hi;s+=.5){
   if(!curb(s,side))open??=s;
   else if(open!==null){out.push([open,s]);open=null}
  }
  if(open!==null)out.push([open,hi]);
  return out
 }
 function runs(lo,hi,side,pad=.4){
  const out=[];let a=lo;
  for(const [u,v] of gaps(lo,hi,side)){if(u-pad>a+.5)out.push([a,u-pad]);a=max(a,v+pad)}
  if(hi>a+.5)out.push([a,hi]);
  return out
 }
 return {curb,gaps,runs}
}

function surface(g,q,tint=0xe0e5bf,key='grass',scale=9.45){
 const [a,b,c]=q;
 if((b[2]-a[2])*(c[0]-a[0])<(b[0]-a[0])*(c[2]-a[2]))q=q.toReversed();
 g.quad(...q,tint,key,1,1,1,q.flatMap(([x,,z])=>[x/scale,-z/scale]))
}

// La05 and La06: no visible paths north of Mansgrove. Grass over the
// concrete only, matching the existing drive cuts. Walk limits unchanged.
function openEdges(g,frame,{runs}){
 const M=frame.node(10),v=(s,d)=>{const [x,z]=frame.at(s,d);return [x,.16,z]};
 for(const [side,lo] of [[-1,M+1],[1,M+9]])for(const [a,b] of runs(lo,frame.length-8,side,.05)){
  const cut=frame.cuts(a,b);
  for(let i=1;i<cut.length;i++){
   const [s,t]=[cut[i-1],cut[i]];
   surface(g,[v(s,side*4),v(s,side*5.3),v(t,side*5.3),v(t,side*4)])
  }
 }
}

function poleLine(g,p,frame,{curb}){
 const seat=s=>{
  for(let k=0;k<=12;k++)for(const t of [s+k*.5,s-k*.5])if([-1.6,0,1.6].every(e=>curb(t+e,1)))return t;
  return s
 };
 const at=laurelPoles.map(seat);
 const rows=at.map((t,i)=>[...frame.at(t,5.9),10.4,laurelPoles[i]===can?1:0]);
 overhead(g,p,rows);
 g.at();
 // The generic support starts above paved verge; seat it in the lawn.
 for(const [x,z] of rows)g.pole(x,-.16,z,.164,.27,0x655140,.154,12);
 for(const s of lamps){
  const i=laurelPoles.indexOf(s),[x,z]=rows[i],[u,v]=frame.at(at[i]+1,5.9);
  g.at(x,z,atan2(z-v,u-x));
  g.box(0,7.3,-.95,.06,.06,1.9,0x8c918d);
  g.box(0,7.18,-1.95,.26,.13,.58,0x9a9f9b);
  g.box(0,7.165,-1.95,.18,.02,.42,0xf4f1e2)
 }
 g.at()
}

// Panels between successive points. Local +z faces the road for the
// west runs, which sets the side of the battens and pickets.
function fence(g,points,panel){
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i];
  g.at(x,z,atan2(z-v,u-x));panel(hypot(u-x,v-z),i-1,i===points.length-1)
 }
 g.at()
}
const boards=(g,h,tints,post)=>(w,i,last)=>{
 for(const t of last?[0,w]:[0])g.box(t,-.12,0,.11,h+.12,.11,post);
 g.box(w/2,-.06,.04,w-.1,h,.035,tints[i%tints.length]);
 for(let k=1;k<6;k++)g.box(w*k/6,-.06,.062,.012,h,.012,post)
};
const pickets=g=>(w,i,last)=>{
 for(const t of last?[0,w]:[0])g.box(t,-.1,0,.09,1.14,.09,0xf1efe6);
 for(const h of [.22,.74])g.box(w/2,h,.055,w,.07,.025,0xe6e3d9);
 const n=Math.round(w/.17);
 for(let k=0;k<n;k++)g.box((k+.5)*w/n,-.04,.08,.07,1.02,.018,0xf1efe6)
};

// La04/La05, west side opposite the poles. Tall weathered boards backed
// by evergreens, then white pickets beyond the drive north of La04 (s 358)
// up to the drive by La05 (s 466). The switch and both ends follow the
// mapped drive cuts; the fallbacks apply only if those are missing.
function westFences(g,frame,{gaps,runs}){
 const J=frame.node(9),M=frame.node(10),d=-6.4;
 const before=gaps(J+6,356,-1).at(-1),split=gaps(360,395,-1)[0],after=gaps(462,495,-1)[0];
 const a=before?before[1]+.4:330,b=split?split[0]-.4:382;
 const c=split?split[1]+.4:384.5,e=after?after[0]-.4:470;
 const line=(lo,hi)=>{const n=ceil((hi-lo)/2.4);return Array.from({length:n+1},(_,i)=>frame.at(lo+(hi-lo)*i/n,d))};
 const tall=boards(g,1.85,[0x8d8170,0x857a69,0x928674],0x6f6352);
 for(const [lo,hi] of runs(a,b,-1)){
  fence(g,line(lo,hi),tall);
  for(let s=lo+.8;s<hi;s+=1.7)g.plant(...frame.at(s,-7.5),1.9+.3*g.rnd(),1.05,0x4e6342,9)
 }
 for(const [lo,hi] of runs(c,e,-1))fence(g,line(lo,hi),pickets(g))
}

// Distance from the loop centre to the mapped ring along bearing t.
function ringRadius(t,fallback){
 const [cx,cz]=loopCenter,dx=cos(t),dz=sin(t);
 let best=null;
 for(let i=0;i<laurelLoop.length;i++){
  const [px,pz]=laurelLoop[i],[qx,qz]=laurelLoop[(i+1)%laurelLoop.length];
  const ex=qx-px,ez=qz-pz,wx=px-cx,wz=pz-cz,det=dz*ex-dx*ez;
  if(Math.abs(det)<1e-9)continue;
  const r=(wz*ex-wx*ez)/det,u=(dx*wz-dz*wx)/det;
  if(u>=0&&u<=1&&r>0&&(best===null||r<best))best=r
 }
 return best??fallback
}

// La06: grass island inside the pale curbs, small trees on it and brown
// boards beyond the outside curve. Ring walk limits stay as mapped.
function turnaround(g,covered){
 const [cx,cz]=loopCenter;
 const pt=([x,z],k,y=.16)=>{const r=hypot(x-cx,z-cz),f=(r-k)/r;return [cx+(x-cx)*f,y,cz+(z-cz)*f]};
 const hub=[cx,.16,cz];
 laurelLoop.forEach((a,i)=>surface(g,[hub,pt(a,3.95),pt(laurelLoop[(i+1)%laurelLoop.length],3.95),hub]));
 for(const [dx,dz,h,w] of islandTrees){
  const x=cx+dx,z=cz+dz;
  g.tree(x,z,h,w);g.at();
  g.pole(x,-.14,z,.07,.2,0x4d4337,.062,7);
  g.trunks.push([x,z,.08])
 }
 const R=11.65,ring=(r,t)=>[cx+r*cos(t),cz+r*sin(t)];
 const brown=boards(g,1.6,[0x7a5f45,0x735a41,0x80644a],0x5c4a38);
 // Sample the middle of the verge strip (rim + 3.865 to 4.285 m) against
 // the actual ring radius, which varies by about 0.4 m around the loop.
 // Mapped drive mouths stay open with the same 0.4 m pad as the straight
 // runs. Panels stay within the ±0.4 rad arc seen from La06.
 const lo=farCurve-.4,hi=farCurve+.4,step=.005,pad=.4/(R+4.075);
 const green=t=>covered(...ring(ringRadius(t,R)+4.075,t));
 const arcs=[];let start=null;
 for(let t=lo;t<=hi+1e-9;t+=step){
  if(green(t))start??=t;
  else if(start!==null){arcs.push([start,t-step]);start=null}
 }
 if(start!==null)arcs.push([start,hi]);
 for(let [u,v] of arcs){
  if(u>lo+1e-9)u+=pad;
  if(v<hi-1e-9)v-=pad;
  const len=(v-u)*(R+7);
  if(len<.8)continue;
  const n=ceil(len/2.4);
  fence(g,Array.from({length:n+1},(_,i)=>ring(R+7,u+(v-u)*i/n)),brown)
 }
}

// The plate faces northbound walkers from the wedge grass.
function speedPlate(p,frame){
 const [s,d]=speedSign,[x,z]=frame.at(s,d),[u,v]=frame.at(s+1,d);
 p.standard(x,z,atan2(x-u,z-v),p.speed,.566,.735,2.01)
}

// Yellow pair on the north approach to Jefferson. Skip it if a shared
// center line already runs here. The pair stays on the straight leg.
function northPair(p,frame,paint,mark){
 if(typeof mark!=='function')return;
 const J=frame.node(9),[lo,hi]=northYellow.map(k=>J+k),[mx,mz]=frame.at((lo+hi)/2);
 const gap=([ax,az],[bx,bz])=>{
  const ex=bx-ax,ez=bz-az,l=ex*ex+ez*ez;
  const t=l?max(0,min(1,((mx-ax)*ex+(mz-az)*ez)/l)):0;
  return hypot(ax+t*ex-mx,az+t*ez-mz)
 };
 const drawn=(paint?.lines||[]).some(([type,path])=>type==='center'&&
  path?.some((q,i)=>i>0&&gap(path[i-1],q)<1.5));
 if(drawn)return;
 for(const u of [-.114,.114])mark(frame.at(lo,u),frame.at(hi,u),.109,p.yellow)
}

export function laurelReview(g,p,paint,mark){
 const road=g.town.network.roads.filter(r=>r.id===11642076).find(r=>r.path.length===laurelPath.length);
 const same=(q,r)=>q&&hypot(q[0]-r[0],q[1]-r[1])<.05;
 if(!road||!same(road.path[0],laurelPath[0])||!same(road.path.at(-1),laurelPath.at(-1)))return paint;
 const frame=laurelFrame(road.path);
 const covered=verges(g.town.neighborhood?.paint?.verges);
 const edge=access(frame,covered);
 g.at();
 openEdges(g,frame,edge);
 poleLine(g,p,frame,edge);
 westFences(g,frame,edge);
 turnaround(g,covered);
 speedPlate(p,frame);
 northPair(p,frame,paint,mark);
 g.at();
 return paint
}
