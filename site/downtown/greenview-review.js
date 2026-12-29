// Greenview Avenue beside Princeton Cemetery, from the June 2026 notes at
// Gr01 (5), Gr02 (23) and Gr03 (188). The cemetery fence along the west
// reach, the open main gate and its drive are in nassau-cemetery.js and are
// not repeated here. Centrelines are the mapped OSM ways 11644126 and
// 690910957. Pole spacing, heights, fence and hedge extents are visual
// estimates. The cemetery gate and stones retain their existing detail.
import {overhead} from './approaches.js';

const {hypot,atan2,min,max,cos,sin,PI}=Math;

import {axis} from './review-axis.js';

// North from the Wiggins node (7 m road, 1.8 m verge), ending at the bend.
// The one-way reach is reversed to run east from the bend towards Humbert
// (5.4 m road, 1.05 m verge) and stops short of its final return.
export const greenviewAxes={
 wiggins:axis([[189.19,-287.61],[188.56,-291.41],[175.04,-371.67],[163.52,-440.05]]),
 humbert:axis([[164.45,-443.62],[167.02,-446.5],[169.31,-447.58],[172.31,-448.42],
               [222.29,-460.83],[250.19,-466.67]])
};
const {wiggins,humbert}=greenviewAxes;

// Brown timber poles on the cemetery side, just in front of the fence
// (about d -5.8). Four spans to the last pole before the bend (Gr02).
// [station, height, lamp, box]. Positions and heights are estimates, not
// survey. Lamps only where confirmed: Gr01 a near Wiggins and Gr02 a at the
// bend. The June 2026 view looking north (8 degrees) shows a
// box but no lamp on the middle pole (x about 175) and the tall lamp only
// at the bend, so the intervening poles carry no arm.
export const greenviewPoles=[[39,10.6,1],[75,10.9,0,1],[111,10.5],[147,10.8,1]];
const POLE_D=-5.35;

// Pure retinter for network.js. On the cemetery side the notes show grass
// between curb and fence (Gr01 a/b, Gr02 b) and pickets right behind the
// curb east of the long shed (Gr03 b). Tiles entirely inside those bands
// become grass. Polygons and heights are kept. The east and south walks,
// the Wiggins corner and the bend at the cemetery drive are left alone.
// Accepts a ring list or the {walk,grass} of earlier passes. Earlier grass
// is kept as is, and a ring already present is not emitted again.
export function greenviewPaths(input){
 const prev=Array.isArray(input)?{walk:input,grass:[]}:input;
 const grass=[...(prev.grass||[])],walk=[];
 const key=rings=>rings.map(r=>r.map(([x,z])=>x.toFixed(3)+','+z.toFixed(3)).join(' ')).join('|');
 const seen=new Set(grass.map(key));
 function cemetery([x,z]){
  if(x<150||x>262||z<-475||z>-290)return false;
  const [s,d]=wiggins.locate(x,z);
  if(s>=8.8&&s<=150&&d>=-5.45&&d<=-3.35)return true;
  const [t,e]=humbert.locate(x,z);
  return t>=46&&t<=85.5&&e>=-3.9&&e<=-2.55
 }
 for(const rings of prev.walk||[]){
  const k=key(rings);
  if(seen.has(k))continue;
  seen.add(k);
  const [ring]=rings;
  if(ring.every(cemetery)){grass.push(rings);continue}
  // Two verge tiles share the approach and gate apron. Cut at the
  // last straight station so the gate's paved return stays intact.
  if(rings.length===1&&ring.every(([x,z])=>x>154&&x<166&&z< -412&&z> -452)&&
    ring.some(p=>cemetery(p)&&wiggins.locate(...p)[0]>129)){
   const [a,b]=wiggins.at(150),[u,v]=wiggins.at(149);
   const dist=([x,z])=>(x-a)*(u-a)+(z-b)*(v-b);
   const split=sign=>{
    const points=[];
    for(let i=0;i<ring.length;i++){
     const p=ring[(i+ring.length-1)%ring.length],q=ring[i],s=dist(p),t=dist(q);
     if(s*t<0)points.push(p.map((value,j)=>value+(q[j]-value)*s/(s-t)));
     if(sign*t>=0)points.push(q)
    }
    return points
   };
   const bank=split(1),drive=split(-1);
   if(bank.length>=3&&drive.length>=3){grass.push([bank]);walk.push([drive]);continue}
  }
  walk.push(rings)
 }
 return {walk,grass}
}

// Arm height and length are estimates.
function utilities(g,p){
 overhead(g,p,greenviewPoles.map(([s,h,,box])=>[...wiggins.at(s,POLE_D),h,box?1:0]));
 const arm=0x585b57;
 for(const [s,h,lamp] of greenviewPoles){
  if(!lamp)continue;
  g.at(...wiggins.at(s,POLE_D),wiggins.yaw(s));
  const y=h-3.15;
  g.box(0,y,1.02,.07,.07,1.9,arm);
  p.tube(g.xyz(0,y-.72,.08),g.xyz(0,y,.95),.025,arm,4);
  g.box(0,y-.12,2.08,.3,.17,.64,0x6b6e69);
  g.box(0,y-.15,2.08,.22,.03,.46,0xe6e3d2)
 }
 g.at();
 // Gr02 a: red hydrant beside the last lamp pole, cemetery side.
 const [s]=greenviewPoles.at(-1);
 g.streetAsset('hydrant',...wiggins.at(s+1.2,-4.7),wiggins.yaw(s),.25)
}

// Only where the cemetery fence line in nassau-cemetery.js stops (x 206.7).
function boundaries(g){
 // Gr03 b: black pickets immediately behind the north curb, stopping at
 // the drive before the bend (Gr03 a). Set just outside the verge band so
 // the generic walkable strip stays clear. Extent t 46.5-84.5 estimated.
 const iron=0x232624,a=46.5,b=84.5,n=Math.round((b-a)/2.4),len=(b-a)/n;
 for(let i=0;i<=n;i++){
  const s=a+len*min(i+.5,n);
  g.at(...humbert.at(s,-3.8),humbert.yaw(s));
  g.box(i===n?0:-len/2,-.08,0,.07,1.45,.07,iron);
  if(i===n)break;
  for(const y of [.12,1.14])g.box(0,y,0,len,.045,.03,iron);
  for(let k=1;k<15;k++)g.box(-len/2+k*len/15,.02,0,.022,1.26,.022,iron)
 }
 // Gr02 a, Gr03 b: weathered grey timber panels just past the bend on the
 // north side. Five panels, height 1.6 m, both estimates.
 for(let i=0;i<5;i++){
  const s=12+2.4*(i+.5);
  g.at(...humbert.at(s,-3.85),humbert.yaw(s));
  g.box(-1.2,-.1,0,.11,1.78,.11,0x6f6a61);
  g.box(0,-.06,0,2.36,1.66,.045,i%2?0x8e897e:0x989284);
  g.box(0,1.6,0,2.4,.06,.09,0x7c776d)
 }
 g.at(...humbert.at(24,-3.85),humbert.yaw(24));
 g.box(0,-.1,0,.11,1.78,.11,0x6f6a61);
 g.at()
}

// Clipped hedges behind the east walk (residences). Kept beyond the walk
// band (5.3 m) so neither the path nor any drive apron is narrowed.
// Drive positions are not in the notes, so each run is short.
function planting(g){
 const hedge=(a,b,d,h,r,tint)=>{
  for(let s=a;s<b;s+=.7)
   g.plant(...wiggins.at(s,d+.06*g.rnd()),h+.08*g.rnd(),r+.04*g.rnd(),tint,9)
 };
 hedge(47,60,5.95,.86,.5,0x5f7a45);      // Gr01 a: level clipped hedge
 hedge(122,135,5.95,.82,.5,0x5b7642);    // Gr02 b: hedge beside the path
 hedge(143,150.5,5.9,.55,.44,0x6a8250);  // Gr02 a: low hedge inside the curve
 // Gr03 b: dense greenery behind the north pickets. No tall evergreen
 // positions are inferred. Shrub sizes are estimates.
 for(let s=47.5;s<84;s+=1.75)
  g.plant(...humbert.at(s,-4.95-.3*g.rnd()),1.6+.7*g.rnd(),.95+.15*g.rnd(),0x4d6b3c,9)
}

// Both red stop plates face traffic travelling toward lower stations.
function stopSign(g,p,axis,s,d){
 const [x,z]=axis.at(s,d),[u,w]=axis.at(s+1,d);
 g.at(x,z,atan2(u-x,w-z));
 g.pole(0,0,0,.038,2.51,0x646663);
 const rim=j=>g.xyz(.383*cos((j+.5)*PI/4),2.33+.383*sin((j+.5)*PI/4),.042);
 for(let j=0;j<8;j+=2)g.quad(g.xyz(0,2.33,.042),rim(j),rim(j+1),rim(j+2),0x999997);
 g.wall(0,1.939,.051,.782,.782,0xffffff,p.stopChambers);
 g.trunks.push([x,z,.06]);
 g.at()
}

// Hook before lanes(), e.g.
//   const greenview=g.withSeed(SEED,()=>greenviewReview(g,p,north,mark));
// Returns paint unchanged. The short double yellow is drawn here so the
// shared lines data and the rest of Greenview remain unmarked (Gr02 b).
export function greenviewReview(g,p,paint,mark){
 g.at();
 utilities(g,p);
 boundaries(g);
 planting(g);
 // Gr01 b: a short double yellow ends before the stop and the mapped
 // zebra (node at s 3.85, bars to s 5.0). Length and gap are estimates.
 for(const d of [-.116,.116])mark(wiggins.at(7.4,d),wiggins.at(21,d),.107,p.yellow);
 // Parent-reported June 2026 view: the southbound Wiggins approach has a
 // white bar just short of the zebra and a STOP in front of the cemetery
 // fence. The westbound one-way reach has a STOP on the north side against
 // the weathered pointed fence near the open gate (oblique h282). Bar
 // width, sign stations and offsets are estimates; both posts stay at the
 // back of the verge so the side paths remain passable.
 mark(wiggins.at(5.55,-.2),wiggins.at(5.55,-3.35),.363,p.white,.027);
 stopSign(g,p,wiggins,6.6,-5.25);
 stopSign(g,p,humbert,12.8,-3.72);
 g.at();
 return paint
}
