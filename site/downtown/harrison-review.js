// North Harrison from Mershon to Terhune. Street angles and
// curb widths follow evidence/network/streets.json. The fence, guardrail
// and crosswalk proportions are estimates from harrison-x-01 to -03.
import {palisade} from './east-palisade.js';

// The 2019 views from 86 and 88 show a left-only lane approaching
// Hamilton. Replace only this center stripe. Preserve both edge lines,
// the existing pair of bicycle markings and the zebra beyond the arrow.
export function hamiltonTurn(path,p,mark){
 if(path.length!==2||path[0][0]!==1232.03||path[0][1]!==-318.83)return false;
 const [[x,z],[u,v]]=path;
 const length=Math.hypot(u-x,v-z),dx=(u-x)/length,dz=(v-z)/length;
 const at=(along,right)=>[x+dx*along-dz*right,z+dz*along+dx*right];
 const lane=1.37;
 for(const d of [-.116,.116]){
  mark(at(0,d),at(14,d-lane),.107,p.yellow);
  mark(at(14,d-lane),at(length,d-lane),.107,p.yellow);
 }
 mark(at(14,lane),at(length,lane),.109);
 p.turn(...at(length-6.75,0),1,true,Math.atan2(-dx,-dz));
 return true;
}

// Shared flexible post in the current road frame. Match the collision
// point to the flared foot on both the curved and straight approaches.
export function harrisonPost(h,x,z,y){
 h.pole(x,.006,z,.128,y+.02,0x3a3937,.094,9);
 h.pole(x,y+.024,z,.042,.811,0xf4f2e9,.037,8);
 for(const dy of [.488,.664])h.pole(x,y+dy,z,.042,.071,0x93999a,.042,8);
 h.pole(x,y+.827,z,.038,.038,0x434344,.023,8);
 h.floor(x,y+.866,z,.045,.045,0x393a3b);
 const [u,,v]=h.xyz(x,0,z);
 h.trunks.push([u,v,.048]);
}

// June 2026 at Clearview. The bicycle crossing runs alongside a
// separate pedestrian zebra. Their spacing follows the two mapped
// curbs. The asphalt on the east side is scenery beyond the walk.
export function clearviewPaint(p,mark){
 const x=1156.05,z=-865.04;
 // The two northbound segments meet at the middle of the junction.
 const lane=(s,d)=>[x+(s<0?6/41.74:1.15/36.79)*s+d,z+s];
 const side=(u,d)=>[x+u,z+u*.08/7.02+d];
 const white=p.white,green=0x74af46;
 // Worn white bars continue east of the bicycle lane. Stop traffic
 // coming out of Clearview short of the walk on the northern half.
 for(let j=-5;j<=5;j++)mark(side(4.39,j*.62),side(6.28,j*.62),.319,white,.027);
 mark(side(6.93,-3.23),side(6.93,-.08),.343,white,.027);
 // Leave asphalt between the green strips and keep the white ends.
 for(let j=-6;j<=6;j++){
  const s=j*.79;
  mark(lane(s,.93),lane(s,1.12),.412,white,.027);
  mark(lane(s,1.12),lane(s,2.75),.412,green,.027);
  mark(lane(s,2.75),lane(s,2.94),.412,white,.027)
 }
 // The painted buffer begins beyond the north corner. Leave the
 // temporary orange barricades out of the permanent layout.
 for(const d of [.12,.93])mark(lane(-14.9,d),lane(-5.43,d),.104);
 for(const s of [-14,-11.28,-8.56])mark(lane(s-.38,.14),lane(s+.38,.91),.086);
 mark(lane(-5.43,.12),lane(-5.43,.93),.104);
 mark(lane(-5.43,1.935),lane(-8.05,1.935),1.91,green,.024);
 mark(lane(5.43,.93),lane(14.6,.93),.106)
}

// The former dashed travel lane divider does not cross this side street.
export const clearviewDash=(x,z)=>x>1153&&x<1158&&z> -880&&z< -850;

// Southbound from Terhune to the south drive. This side has a painted
// buffer with just two posts beside the green strip at the north zebra.
export function westHarrison(path,h,p,mark){
 const [x,z]=path[0];
 const bank=x===1042.224&&z===-1487.8||x===1062.38&&z===-1362.59;
 if(!(bank||x===1075.576&&z===-1280.027||x===1120.52&&z===-997.87||x===1124.23&&z===-974.52))return false;
 // Dashed edges follow the driveways in the model. Only the pattern,
 // not the width of each opening, is visible in the two approach views.
 const drives=bank?[-1460.06,-1432.12,-1411.55,-1379.84]:
  [-1167.8,-1156,-1120.7,-1113.2,-1087.9,-1069.5,-1027.7,-1005.8,-982.5,-974,-954.4,-914.9];
 for(let i=1;i<path.length;i++){
  const [a,b]=path[i-1],[u,v]=path[i],length=Math.hypot(u-a,v-b);
  const dx=(u-a)/length,dz=(v-b)/length;
  const at=(s,d)=>[a+(s-b)*dx/dz-dz*d,s+dx*d];
  const lines=(lo,hi,hatched)=>{
   if(hi-lo<.01)return;
   for(const d of [.64,1.42,2.96])mark(at(lo,d),at(hi,d),.106);
   if(!hatched||hi-lo<2)return;
   const count=Math.max(1,Math.round((hi-lo)/(bank?3.35:lo> -1000?3.1:4.9)));
   for(let j=0;j<count;j++){
    const mid=lo+(j+.5)*(hi-lo)/count;
    mark(at(mid+.48,.69),at(mid-.48,1.36),.139);
   }
  };
  let start=b;
  for(const drive of drives){
   if(drive+2.35<=b||drive-2.35>=v)continue;
   lines(start,Math.min(v,drive-2.35),true);
   for(const offset of [-1.54,0,1.54]){
    lines(Math.max(b,drive+offset-.39),Math.min(v,drive+offset+.39),false);
   }
   start=Math.max(b,drive+2.35);
  }
  lines(start,v,true);
  // From 392 the painted buffer reaches a short green patch just
  // before the crossing. Keep both posts clear of the carriageway axis.
  if(b===-1487.8){
   mark(at(-1487.64,2.19),at(-1482.05,2.19),1.41,0x74af46,.025);
   h.at();
   for(const s of [-1486.22,-1482.87])harrisonPost(h,...at(s,1.03),.025);
  }
  for(const s of [-1484.85,-1401,-1342,-1269,-1199,-1142,-1097,-1043,-966]){
   if(s<=b||s>=v)continue;
   h.at(...at(s,2.19),Math.atan2(dz,-dx));
   h.floor(0,.038,0,3.07,1.32,0xffffff,'Harrison cycle stencil');
  }
  // The turn lane fits in the mapped median opening, outside the
  // west through lane. The signal approach farther north is separate.
  if(b===-974.52){
   for(let s=-971;s<-943;s+=5.2)mark(at(s,-2.85),at(s+2.86,-2.85),.122);
   const facing=Math.atan2(-dx,-dz);
   p.turn(...at(-959,-5.43),1,true,facing);
   h.at(...at(-948.3,-5.43),facing);
   h.floor(0,.029,0,2.32,3.44,p.white,'road ONLY');
  }
 }
 h.at();
 return true;
}

export function harrisonCorners(h,e){
 // The two drive mouths are outside the walking perimeter. Keep the
 // stripes on their asphalt, parallel to each side road. Their 7 m
 // carriageways leave a short unpainted margin alongside either curb.
 for(const [x,z,a] of [[1262.93,-195.5,.09312],[1216.84,-466.79,.03152]]){
  h.at(x,z,a);
  for(let i=0;i<6;i++)h.floor(0,.027,(i-2.5)*1.118,2.306,.491,0xece9db,'traffic paint',1,.307);
 }
 // At Hamilton the boards follow the west pavement before turning
 // behind a triangle of lawn. Retain the modeled path to 488903253
 // between panels. The 2019 views do not resolve that path.
 palisade(h,e,[[1222.642,-330.7],[1220.92,-342.1]],{height:1.84});
 palisade(h,e,[[1220.542,-344.6],[1218.578,-357.6],[1212.6,-361.63],[1205.1,-362.05]],{height:1.84});

 // Low folded steel beam behind the opposite walk. Separate spans let
 // the beam follow the fall of the verge between the two approaches.
 const x=1237.175,z=-330.7,dx=1232.915-x,dz=-358.9-z;
 h.at(x,z,Math.atan2(-dz,dx));
 const step=Math.hypot(dx,dz)/15;
 const profile=[[.575,-.011],[.643,-.091],[.727,-.022],[.804,-.091],[.887,-.011]];
 for(let j=0;j<=15;j++){
  const u=j*step;
  h.box(u,-.119,.079,.141,1.053,.153,0x898a83);
  if(j===15)break;
  for(let i=1;i<profile.length;i++){
   const [y,v]=profile[i-1],[t,w]=profile[i];
   e.face([u,y,v],[u+step,y,v],[u+step,t,w],[u,t,w],i%2?0xb2b4b3:0xe1e1d9);
  }
 }
 h.at();
}
