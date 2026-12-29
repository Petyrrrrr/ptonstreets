// Stanworth Lane. June 2026 two-way records in evidence/sections/stanworth-x-*.
// Distances follow way 11642030 from North Stanworth Drive. `d` is metres to the right of increasing s: west
// on the east run, north on the south run, east on the west run.
// The carriageway (7 m) and the 1.8 m verge are mapped. Everything else is a
// visual estimate from the notes: stall spacing, zebra and stop setbacks,
// fence height and gap, and every furniture position. North of St06 is
// handled by north-stanworth.js and is not touched here.
const {atan2,hypot,ceil,min,PI}=Math;

export const STANWORTH_PATH=[[-383.06,-771.3],[-382.13,-763.5],[-374.2,-696.6],[-358.6,-661.09],
 [-356.01,-653.17],[-353.02,-636.82],[-351.82,-630.29],[-350.61,-624.08],[-337.17,-554.87],
 [-335.54,-546.46],[-334.19,-541.14],[-321.58,-491.23],[-315.11,-464.8],[-314.32,-453.87],
 [-314.36,-446.46],[-314.84,-444.97],[-316.06,-444.52],[-428.9,-451.6],[-431.23,-452.86],
 [-432.06,-455.53],[-431.32,-480.31],[-433.78,-495.54],[-438.81,-526.74],[-439.88,-533.38]];
// Stations projected onto the path. South Stanworth Drive meets at 145.6,
// Oak Lane at 231.0. The south run is the single segment 336.4 to 449.5.
export const STATIONS={St01:491.55,St02:413.98,St03:348.81,St04:292.33,St05:183.95,St06:117.26};
const W=7,CURB=W/2;

// Zebras either side of South Stanworth Drive (St05 "near and far zebras",
// St06 "striped crossing"). Stop bars sit in the right lane before each one,
// with red octagons on the curb strips. No stop text on the road.
export const CROSSINGS=[139.2,152.3];
export const STOPS=[[136.6,1],[154.9,-1]];
// [first, last, side]. Short separators every 6.1 m, curb to 2.04 m out.
// West run west (St01), south run north (St02), east run west (St04) and
// the run from Oak Lane toward South Stanworth Drive, west side (St05).
export const STALLS=[[160,222,1],[262,311,1],[392,416,1],[460,520,-1]];
// Honey board fence with a lattice cap south of the south run (St02, St03,
// St04 and St01 views). Joins the end of the Bayard grounds fence
// (bayard-grounds.js) at the west corner. The gap east of St02 is placed
// by eye. Grass replaces the south walk only between St03 and St02.
export const FENCE={d:-7.2,join:[-427.816,-445.302],runs:[[446.6,406],[404.4,340.4]]};
export const GRASS={lo:STATIONS.St03,hi:STATIONS.St02,inner:-3.62,outer:-7.12};
export const HYDRANT=[345.4,3.81]; // Inside grass strip just short of the turn.
export const CABINETS=[[203,5.92],[108,5.92],[108,-5.92]]; // Beyond the concrete path on the lawns.
export const HEDGES=[[350.4,360.4,7.4],[248,266,-7.4]]; // St03 right, St04 right
export const SHELTER=[131,-8]; // St06, east side behind the walk, clear of 1020038605

export function stanworthAxis(path=STANWORTH_PATH){
 const n=[0];
 for(let i=1;i<path.length;i++)n.push(n[i-1]+hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
 const seg=s=>{let i=1;while(i<n.length-1&&n[i]<s)i++;return i};
 const dir=s=>{
  const i=seg(s),[x,z]=path[i-1],[u,v]=path[i],l=n[i]-n[i-1];
  return [(u-x)/l,(v-z)/l]
 };
 const at=(s,d=0)=>{
  const i=seg(s),[x,z]=path[i-1],[dx,dz]=dir(s),t=s-n[i-1];
  return [x+dx*t-dz*d,z+dz*t+dx*d]
 };
 // Local x runs along increasing s and local z to its right.
 const frame=(g,s,d)=>{const [dx,dz]=dir(s);g.at(...at(s,d),atan2(-dz,dx))};
 return {at,dir,frame,length:n.at(-1)}
}

function junction(g,p,paint,{at,dir}){
 const crossings=[...paint.crossings],stops=[...paint.stops];
 for(const s of CROSSINGS){
  const [dx,dz]=dir(s);
  crossings.push([...at(s),atan2(dz,dx),W,0,'stanworth-'+s])
 }
 for(const [s,k] of STOPS){
  const [dx,dz]=dir(s);
  stops.push([...at(s,k*(CURB+.277)),atan2(k*dz,k*dx),W,0]);
  const [x,z]=at(s+k*1.4,k*4);
  g.at(x,z,atan2(-k*dx,-k*dz));
  g.pole(0,.145,0,.038,2.64,0x757778,.035,6);
  const rim=j=>g.xyz(.383*Math.cos((j+.5)*PI/4),2.379+.383*Math.sin((j+.5)*PI/4),.042);
  for(let j=0;j<8;j+=2)g.quad(g.xyz(0,2.379,.042),rim(j),rim(j+1),rim(j+2),0x939593);
  g.wall(0,1.988,.051,.782,.782,0xffffff,p.stopChambers);
  g.trunks.push([x,z,.065])
 }
 g.at();
 return {...paint,crossings,stops}
}

function stalls(mark,{at}){
 for(const [lo,hi,k] of STALLS){
  for(let s=lo;s<=hi+.01;s+=6.1)mark(at(s,k*(CURB-.163)),at(s,k*(CURB-2.04)),.1)
 }
}

function verge(g,{at}){
 const {lo,hi,inner,outer}=GRASS;
 for(let s=lo;s<hi;s+=8){
  const e=min(hi,s+8);
  const q=[at(s,outer),at(s,inner),at(e,inner),at(e,outer)].map(([x,z])=>[x,.15,z]);
  g.quad(...q,0xe0e5bf,'grass',1,1,1,q.flatMap(([x,,z])=>[x/9.45,-z/9.45]))
 }
}

function fence(g,{at}){
 const boards=g.canvas('Stanworth honey boards',128,256,c=>{
  for(let j=0;j<8;j++){
   c.fillStyle=['#d3a566','#c99b5d','#dbb073','#cfa062'][j%4];c.fillRect(j*16,0,16,256);
   c.fillStyle='#8c6a3f';c.fillRect(j*16,0,2,256)
  }
 });
 const lattice=g.canvas('Stanworth lattice',256,64,c=>{
  c.strokeStyle='#e2c088';c.lineWidth=7;c.beginPath();
  for(let x=-64;x<320;x+=32){c.moveTo(x,0);c.lineTo(x+64,64);c.moveTo(x+64,0);c.lineTo(x,64)}
  c.stroke()
 },'cutout');
 const post=0xb78a50,rail=0xc39557;
 FENCE.runs.forEach(([a,b],r)=>{
  const pts=[...(r?[]:[FENCE.join]),at(a,FENCE.d),at(b,FENCE.d)];
  for(let i=1;i<pts.length;i++){
   const [x,z]=pts[i-1],[u,v]=pts[i],len=hypot(u-x,v-z),n=ceil(len/2.44),w=len/n;
   g.at(x,z,atan2(z-v,u-x));
   for(let k=0;k<n;k++){
    const m=(k+.5)*w;
    g.box(k*w,-.1,0,.1,2.05,.1,post);
    g.wall(m,.04,0,w-.1,1.5,0xffffff,boards,(w-.1)/1.12,1);
    g.box(m,1.54,0,w-.1,.05,.07,rail);
    g.wall(m,1.59,0,w-.1,.27,0xffffff,lattice,(w-.1)/.9,1);
    g.box(m,1.86,0,w,.05,.11,rail)
   }
   g.box(len,-.1,0,.1,2.05,.1,post)
  }
 });
 g.at()
}

function furniture(g,{at,dir,frame}){
 const [dx,dz]=dir(HYDRANT[0]);
 g.streetAsset('hydrant',...at(...HYDRANT),atan2(-dz,dx)-PI/2,.235);
 for(const [s,d] of CABINETS){
  frame(g,s,d);
  g.box(0,-.08,0,.62,1.18,.42,0x4c6a4b);
  g.box(0,1.1,0,.68,.05,.48,0x5b7858);
  g.box(0,.22,d>0?-.215:.215,.5,.78,.02,0x56724f)
 }
 // Flat clipped hedges, split in 2 m pieces to follow the ground.
 for(const [lo,hi,d] of HEDGES)for(let s=lo;s<hi;s+=2){
  const e=min(hi,s+2);
  frame(g,(s+e)/2,d);
  g.box(0,-.08,0,e-s,.86,.7,0x3d5634)
 }
 g.at()
}

// Dark framed transit shelter with clear panels and a gently curved roof
// (St06). Local +z faces the road. Size is a visual estimate.
function shelter(g,{frame}){
 const glass=g.canvas('Stanworth shelter frame',256,192,c=>{
  c.strokeStyle='#2f3436';c.lineWidth=12;c.strokeRect(6,6,244,180);
  c.lineWidth=6;c.beginPath();c.moveTo(0,150);c.lineTo(256,150);c.stroke()
 },'cutout');
 const roof=g.canvas('Stanworth shelter roof',4,4,c=>{c.fillStyle='#fff';c.fillRect(0,0,4,4)});
 const dark=0x33383a,L=1.6,D=.7;
 frame(g,...SHELTER);
 for(const x of [-L,L])for(const z of [-D,D])g.pole(x,0,z,.04,2.35,dark,.04,6);
 g.wall(0,.12,-D,2*L,2.05,0xffffff,glass);
 for(const x of [-L,L])g.quad(g.xyz(x,.12,-D),g.xyz(x,.12,D),g.xyz(x,2.17,D),g.xyz(x,2.17,-D),0xffffff,glass);
 const arc=j=>[-D-.12+j*(2*D+.24)/4,2.35+.1*(1-(j/2-1)**2)];
 for(let j=0;j<4;j++){
  const [z,y]=arc(j),[w,t]=arc(j+1);
  g.quad(g.xyz(-L-.1,y,z),g.xyz(L+.1,y,z),g.xyz(L+.1,t,w),g.xyz(-L-.1,t,w),dark,roof)
 }
 g.at()
}

export function stanworthReview(g,p,paint,mark){
 const axis=stanworthAxis();
 g.at();
 stalls(mark,axis);
 verge(g,axis);
 fence(g,axis);
 furniture(g,axis);
 shelter(g,axis);
 return junction(g,p,paint,axis)
}
