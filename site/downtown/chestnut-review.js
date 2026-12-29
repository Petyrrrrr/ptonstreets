// Chestnut Street between the Nassau frontage and Hamilton, from the
// June 2026 field notes at Ch01 (21), Ch02 (42) and Ch03 (51 Chestnut).
// Distances m use the field stations: m is the distance along mapped way
// 11640344 from its first node, less 82.718 (Ch01 37.137, Ch02 138.963,
// Ch03 228.291). A positive offset d lies to a northbound walker's right,
// the east side. The mapped curb is at |d| = 3.5. The 1.8 m verge behind it
// is the walkable path (to |d| = 5.06 in walking.js), so every solid below
// stands against the curb or behind the path.
// Mapped: the way, the Spruce zebras at m 174.32 and 186.11, the Hamilton
// zebra at m 274.28, the west tree at m 269.4 and house lots in east-lots.js.
// Everything else here is a visual estimate from the three camera poses
// and the June 2026 follow-up views at 28, 44 and 53 Chestnut below.
// The Spruce and Hamilton junctions keep their existing blades, stop pole
// and zebras. No sign is added at the Spruce crossing.
import {overhead} from './approaches.js';

const {PI,hypot,atan2}=Math;
const WAY=11640344,ZERO=82.718,CURB=3.5;

// Stall ends along the east curb [first m, stall count]. Bays are 6.1 m,
// like the mapped Hamilton curbside. Ch01 shows L and T marks ahead and
// toward Nassau past a dark pole. Ch02 shows bays south by a garden wall.
// Ch03 shows bars south toward the Spruce zebra. The run ends, continuity
// between stations and any driveway breaks are not resolved.
export const BAYS=[[6,20],[195,4]];
// Wood poles on the east curb. Seen: 17.5 (Ch01 south), 49 (Ch01 ahead),
// 152 (Ch02 by the white house), 207 (Ch03 south), 247 (Ch03 ahead).
// 84 and 118 are inferred to carry the wires seen between the stations.
export const POLES=[17.5,49,84,118,152,207,247];
export const POLE_D=3.72,HYDRANT=[44,-3.8];
// The slatted fence under the tall hedge, left of Ch03 looking north. Kept
// short of the house lot at m 255 to 266 and of the mapped tree at 269.4.
export const FENCE={lo:235.5,panels:6,span:2.333,d:-5.42,height:1.55,lean:.07};
// June 2026 supplementary stations projected onto the mapped road at
// 77.75 m, 149.23 m and 248.25 m. Feature offsets are visual estimates.
// 28 Chestnut, heading 168: SPEED LIMIT 20 on the west verge about 10 m
// toward Nassau. The post stands against the curb like the hydrant.
export const SPEED=[67.75,-3.8];
// 44 Chestnut, heading 344: BLVD, a bicycle, then two chevrons in the west
// (southbound) lane, 10 to 16 m short of the near Spruce zebra. The words
// read for southbound traffic, so they are upside down from the camera.
// The note does not give the chevron direction. They point toward Nassau.
export const BLVD={lo:158.3,hi:164.3,d:-1.75,width:.9};
// 53 Chestnut, heading 358: a double yellow over the last 20 m ends at a
// stop bar before the Hamilton zebra (stripes from m 273.13). Neither runs
// through the crossing. The mapped zebra and Hamilton's own center line
// stay unchanged, and no other center line exists on this way.
export const STOP=272.3,YELLOW=[252.1,272.116];

export function chestnutAxis(path){
 const nodes=[0],last=path.length-1;
 for(let i=1;i<=last;i++)nodes.push(nodes[i-1]+hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
 const index=m=>{let i=1;while(i<last&&nodes[i]<m+ZERO)i++;return i};
 function at(m,d=0){
  const i=index(m),[x,z]=path[i-1],[u,v]=path[i],l=nodes[i]-nodes[i-1];
  const s=m+ZERO-nodes[i-1],dx=(u-x)/l,dz=(v-z)/l;
  return [x+dx*s-dz*d,z+dz*s+dx*d]
 }
 // In g.at(...at(m,d),yaw(m)) local -Z points toward Hamilton, +X east.
 const yaw=m=>{const i=index(m);return atan2(path[i-1][0]-path[i][0],path[i-1][1]-path[i][1])};
 return {at,yaw}
}

// L marks at each run end with the foot into the bay, T marks between.
function bays(mark,{at}){
 const inner=CURB-2.041;
 for(const [lo,n] of BAYS)for(let k=0;k<=n;k++){
  const m=lo+6.1*k;
  mark(at(m,CURB-.163),at(m,inner),.092);
  mark(at(k===0?m:m-.481,inner),at(k===n?m:m+.481,inner),.093)
 }
}

// Red hydrant with a silver top, left of Ch01 looking north, by a pale
// trunk that is not mapped and is not added. Distance ahead is estimated.
function hydrant(g,{at,yaw}){
 const [m,d]=HYDRANT;
 g.streetAsset('hydrant',...at(m,d),yaw(m)+PI/2,.235);
 g.at()
}

// Ch03 also shows a pale box on the pole ahead. Its type is unclear, so
// it is not modeled as a transformer.
function poles(g,p,{at}){
 overhead(g,p,POLES.map(m=>[...at(m,POLE_D),9.4,0]))
}

// Vertical slats lean slightly toward the walk. Lean, height and slat
// spacing are visual estimates. The hedge rises behind it.
function fence(g,{at,yaw}){
 const {lo,panels,span,d,height:h,lean}=FENCE,len=panels*span;
 g.at(...at(lo,d),yaw(lo));
 const wood=[0x8a6f52,0x7c6249,0x957a5b],n=17,w=span/n;
 const face=(a,b,c,e,tint)=>{g.quad(a,b,c,e,tint);g.quad(e,c,b,a,tint)};
 for(let i=0;i<panels*n;i++){
  const z0=-i*w-.012,z1=-(i+1)*w+.012,top=h-.04*((i%n)%2);
  face(g.xyz(0,-.05,z0),g.xyz(0,-.05,z1),g.xyz(lean*top/h,top,z1),g.xyz(lean*top/h,top,z0),wood[i%3])
 }
 for(let k=0;k<=panels;k++)g.box(lean*.5,-.13,-k*span,.09,h+.2,.09,0x6c5640);
 for(const y of [.32,1.2])g.box(lean*y/h-.05,y,-len/2,.04,.08,len,0x6c5640);
 g.at();
 for(let m=lo-.4;m<lo+len+.4;m+=.7){
  const [x,z]=at(m,d-.75+.08*g.rnd());
  g.plant(x,z,1.05,.62+.06*g.rnd(),0x4d6a3c,9);
  g.plant(x,z,2.15+.15*g.rnd(),.55,0x56713f,8)
 }
 g.at()
}

// The stop bar spans the northbound approach from the double yellow to
// the curb, 0.6 m short of the zebra, at the width of the mapped stops.
function hamiltonApproach(p,mark,{at}){
 const [lo,hi]=YELLOW;
 for(const d of [-.116,.116])mark(at(lo,d),at(hi,d),.107,p.yellow);
 mark(at(STOP,.2),at(STOP,CURB-.15),.368,p.white,.027)
}

// The plate repeats the Witherspoon 20 layout. Its face turns toward
// Hamilton, to oncoming southbound traffic and the camera behind it.
function speedSign(p,{at,yaw}){
 const [m,d]=SPEED,ink='#252726';
 const plate=p.plate('Chestnut speed 20',312,384,(c,w,h)=>{
  c.fillStyle='#fffef4';c.fillRect(0,0,w,h);c.lineWidth=6;c.strokeStyle=ink;
  c.strokeRect(10,10,w-20,h-20);
  for(const [label,y,s] of [['SPEED',63,74],['LIMIT',139,74],['20',267,182]])
   p.print(c,label,156,y,264,s,ink)
 });
 p.standard(...at(m,d),yaw(m)+PI,plate,.549,.718,2.1)
}

// One stretched stencil. Canvas top points toward Nassau, the direction
// of travel in this lane, as for the Lucas symbol toward Valley.
function boulevard(g,p,{at,yaw}){
 const {lo,hi,d,width}=BLVD,m=(lo+hi)/2,ink='#fffdf4';
 const key=p.plate('Chestnut boulevard',192,1280,c=>{
  c.fillStyle=ink;c.strokeStyle=ink;c.lineCap='round';c.lineJoin='round';
  c.save();c.scale(1,3);p.print(c,'BLVD',96,40,180,62,ink);c.restore();
  c.save();c.translate(8,330);c.scale(176/336,420/344);c.lineWidth=26;
  for(const x of [72,264]){c.beginPath();c.arc(x,227,55,0,2*PI);c.stroke()}
  for(const row of [[[72,227],[154,227],[227,128],[126,128],[72,227]],
                    [[154,227],[111,90]],[[86,90],[135,90]],[[264,227],[212,73],[256,73]]]){
   c.beginPath();for(const q of row)c.lineTo(...q);
   c.stroke()
  }
  c.restore();c.lineWidth=28;c.lineCap='butt';
  for(const y of [870,1060]){
   c.beginPath();c.moveTo(18,y+130);c.lineTo(96,y);c.lineTo(174,y+130);c.stroke()
  }
 },true);
 g.at(...at(m,d),yaw(m)+PI);
 g.floor(0,.028,0,width,hi-lo,0xe5e2d9,key);
 g.at()
}

export function chestnutReview(g,p,paint,mark){
 const road=g.town.network.roads.find(r=>r.id===WAY);
 if(!road)throw new Error('Chestnut Street way '+WAY+' is missing');
 const frame=chestnutAxis(road.path);
 g.at();
 bays(mark,frame);
 hydrant(g,frame);
 poles(g,p,frame);
 fence(g,frame);
 hamiltonApproach(p,mark,frame);
 speedSign(p,frame);
 boulevard(g,p,frame);
 // Line paint is only added through mark and the stencil is a textured
 // floor. The shared records stay unchanged.
 return paint
}
