// Between Ewing and Franklin the houses have similar depth and height,
// but different street faces. The red door is visible in the June 2026
// reference. Farther doors and rear elevations are contextual.
import {ivory,slate,anchor,pave} from './east-houses.js';
import {shutterSlats,stone,tiles} from './east-finishes.js';
import {palisade} from './east-palisade.js';
import {harrisonCorners} from './harrison-review.js';
const {PI}=Math;
const brick=0xf8d0b6,cladding=0xe9e5dd,iron=0x292b2a;

export function eastHarrisonBlock(h,e,d,insert){
 harrisonCorners(h,e);
 bungalow(h,e,d,insert);
 // Street number, front center and normal, width, depth, eaves, rise,
 // distance to the walk, change in distance per m and driveway center.
 // OSM 489483387 to 489483391, in order.
 const rows=[
  [143,1217.4,-552.48,-1.438,11.78,9.45,6.217,2.187,15.345,-.0833,8.43],
  [149,1213.445,-574.915,-1.396,10.06,12.33,6.015,1.978,16.231,-.0411,9.34],
  [155,1209.06,-595.545,-1.3618,12.06,10.61,6.21,1.941,16.347,-.007,10.691],
  [159,1204.83,-616.915,-1.3965,12.34,8.91,6.117,1.91,16.814,-.0417,9.996],
  [165,1202.05,-636.665,-1.4278,9.26,11.59,6.09,2.003,18.374,-.073,9.21]
 ];
 for(const row of rows)home(h,e,d,insert,...row);
 h.at();
}

// 139. Upper leaves obscure the ridge in June. The central strip of
// 2015 returns is much cleaner and falls towards both long eaves.
// Keep the street face low and allow for a taller space behind it.
function bungalow(h,e,d,insert){
 const {move,point}=anchor(h,1218.345,-529.425,-1.3978);
 const {box,wall}=h;
 const straw=0xe9cb8d,trim=0xefe6d4,roof=0x655d54,w=11.708;
 move(6.168,-1.816);
 e.mass(5.516,9.715,3.539,straw,e.lap);
 e.pitched(0,0,5.516,9.715,3.519,1.672,straw,e.lap,roof);
 insert(2,0,1.499,.066,2.518,1.404);
 move(8.953,-6.621,PI/2);
 for(const x of [-2.018,1.908])insert(3,x,1.444,.047,1.037,1.333);
 move(-2.184,0);
 e.mass(w,9.622,5.593,straw,e.lap);
 e.pitched(0,0,w,9.622,5.581,1.727,straw,e.lap,roof);
 box(0,-.189,-4.841,w+.087,1.186,9.838,0xafa599,stone,2.451);
 for(const x of [-3.916,3.906]){
  wall(x,.422,.121,1.177,.354,0x606462,'lite');
  for(const s of [-1,1])insert(3,x+s*.611,1.667,.109,1.222,1.914);
 }
 for(const s of [-1,1]){
  move(-2.184+s*w*.5,-4.821,s*PI/2);
  insert(4,0,5.347,.083,1.325,1.194);
  if(s<0)for(const x of [-2.783,0,2.811])insert(2,x,1.723,.079,1.285,1.682);
 }
 move(-2.184,-9.632,PI);
 for(const x of [-4.19,-1.403,1.403,4.19])insert(3,x,1.692,.078,1.218,1.719);
 move(-2.184,0);
 d.entry(0,1.027,{w:1.152,height:2.351,lights:.235,glass:true,leaf:0x5e4839});
 d.stoop(0,1.027,2.963,1.426,5);
 for(const s of [-1,1]){
  box(1.39*s,-.181,1.184,.411,1.599,.411,0xcab9a5,stone,2.234);
  e.post(1.39*s,1.414,1.184,2.618,trim,.215,false);
 }
 e.face([-2.016,3.992,1.733],[2.016,3.992,1.733],[2.016,4.672,0],[-2.016,4.672,0],roof,tiles,1.179,.997);
 box(0,3.846,1.684,4.076,.148,.161,trim);
 // Follow the curve from the steps to the pavement with a joined
 // ribbon. Both ends meet the next surface slightly below its top.
 move();
 const at=v=>[-2.184+3.985*v*v*(3-2*v),.132,2.838+9.685*v];
 const side=(v,s)=>{
  const [x,y,z]=at(v),a=Math.atan2(23.91*v*(1-v),9.685);
  return [x+s*.664*Math.cos(a),y,z-s*.664*Math.sin(a)];
 };
 for(let i=0;i<11;i++){
  const l=i/11,r=(i+1)/11;
  e.face(side(l,-1),side(l,1),side(r,1),side(r,-1),0xcebfab,stone,1,1);
 }
 for(const x of [-7.453,-6.043,-4.686,.274,1.537,2.631,4.191,5.644,7.297]){
  const [u,v]=point(x,x<3.6?1.123:-.736);
  h.plant(u,v,.721,.839,0x8ba35c,8);
 }
 palisade(h,e,[point(10.461,-12.406),point(10.461,5.716),point(15.179,5.716)],{height:1.871});
 e.gardenTree(...point(7.596,3.715),12.811,.832,0x85975e);
}

function home(h,e,d,insert,n,X,Z,a,w,depth,y,rise,gap,slope,drive){
 const {move,point}=anchor(h,X,Z,a),{box,wall}=h;
 const lower=n!==143,upper=n===149;
 const tint=lower?brick:cladding,k=lower?'redbrick':e.lap;
 const soffit=ivory;
 const top=upper?brick:cladding;
 const red=n===155;
 e.mass(w,depth,y,tint,k,0,2.331);
 if(lower&&!upper)box(0,3.171,-depth/2,w+.053,y-3.162,depth+.074,top,e.lap,2.537);
 e.pitched(0,.011,w,depth,y,rise,top,upper?'redbrick':e.lap,slate,soffit);
 box(0,-.163,-depth/2,w+.044,.588,depth+.056,0xada597,'concrete',2.014);
 box(0,y-.221,-depth/2,w+.343,.17,depth+.377,soffit);
 for(const s of [-1,1]){
  const u=s*(w/2-.08);
  if(!upper)box(u,lower?3.163:.425,.034,.168,lower?y-3.203:y-.482,.143,soffit);
 }
 // Paired upper openings with dark shutters. Some units across the
 // apartment lawns are brick on both floors, others only below the belt.
 const shutterWidth=.379;
 function lights(x,base,width,t,cell,shutter){
  insert(cell,x,base,.091,width,t);
  if(shutter)for(const s of [-1,1]){
   wall(x+s*(width/2+.211),base+.039,.074,shutterWidth,t-.078,n===143?0x2c394c:iron,shutterSlats,1,2);
  }
  wall(x,base-.067,.122,width+.137,.078,ivory);
 }
 for(const s of [-1,1]){
  const x=s*w*.253;
  for(const i of [-1,1]){
   lights(x+i*w*.097,y-2.147,1.052,1.495,n%6,true);
   lights(x+i*.587,1.072,1.162,1.704,n%4+1,false);
  }
 }
 const leaf=red?0x932f22:n===149?0xf1eee7:n===143?0x26282a:0x424542;
 d.entry(0,.643,{w:1.04,height:2.207,leaf,lights:.211,glass:n!==149});
 // Porch lantern beside front door & wrought-iron handrail flanking brick steps.
 e.light(.98,2.24,.12,iron);
 // A shallow porch overhang at 155 shades the entrance and brick steps.
 const width=red?4.204:2.513,over=red?1.646:1.219;
 box(0,2.964,over/2,width,.214,over+.031,ivory);
 box(0,3.181,over/2,width+.08,.049,over+.13,slate);
 box(0,.077,over*.491,width-.334,.553,over,brick,'redbrick',2.339);
 box(0,.592,over*.491,width-.273,.057,over+.068,0xb2664b);
 if(red)for(const s of [-1,1])e.post(s*(width/2-.302),.643,over-.21,2.387,ivory,.161,false);
 for(let j=0;j<3;j++){
  const z=over+.153+j*.311,t=.486-j*.164;
  box(0,.079,z,2.005,t-.079,.321,brick,'redbrick',2.323);
  box(0,t-.035,z,2.06,.038,.333,0xb16b52);
 }
 for(const s of [-1,1]){
  const rx=s*.92;
  h.pole(rx,.58,over-.08,.024,.86,iron,.024,5);
  h.pole(rx,.12,over+.86,.024,.86,iron,.024,5);
  e.face([rx,1.42,over-.08],[rx,.96,over+.86],[rx,1.01,over+.86],[rx,1.47,over-.08],iron);
 }
 // Brick end chimney rising above the roof ridge on alternating houses.
 if(n===143||n===155||n===165)d.chimney(w/2-.42,-depth/2,y-.2,y+rise+.92,.64,.78,brick,'redbrick');
 for(const s of [-1,1]){
  move(s*(w/2+.026),-depth/2,s*PI/2);
  for(const u of [-depth*.241,depth*.241]){
   insert(1,u,1.244,.063,1.032,1.539);
   insert(2,u,y-2.117,.064,1.054,1.419);
  }
  insert(3,0,y+.285,.062,.919,.859);
 }
 move(0,-depth,PI);
 for(const x of [-w*.314,0,w*.314]){
  insert(x===0?8:3,x,x===0?.438:1.219,.085,1.269,x===0?2.207:1.607);
  insert(1,x,y-2.213,.09,1.247,1.574);
 }
 move();
 const edge=x=>gap+.074+slope*x;
 const strip=(x,width,start,key,color)=>{
  const l=x-width/2,r=x+width/2;
  const scale=key==='asphalt'?9.3:1.73,y=key==='asphalt'?.112:.134;
  e.face([l,y,start],[r,y,start],[r,y,edge(r)],[l,y,edge(l)],color,key,width/scale,(gap-start)/scale);
 };
 strip(drive,3.392,-depth-2.262,'asphalt',0x9e9a96);
 // The trunks opposite 149 and 165 are a few metres off the center
 // line of the approach. Keep the footpath clear of both.
 strip(0,1.513,over+.872,'concrete',0xdccfbe);
 pave(e,.703,drive-1.601,over+1.021,over+2.239,.129,0xdacfbf,'concrete');
 for(const s of [-1,1])for(let i=0;i<4;i++){
  const [x,z]=point(s*(width/2+.43+i*.863),1.017);
  h.plant(x,z,.584,.751+i*.024,0xa0b86b,8);
 }
}
