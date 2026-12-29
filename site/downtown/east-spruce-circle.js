// The two small rows of parking flank the pedestrian link into the park.
// Estimate the stall widths on the mapped bend rather than straightening
// the road or moving the path to suit the bays.
import {palisade} from './east-palisade.js';
import {anchor} from './east-houses.js';
const {PI,cos,sin,hypot,atan2}=Math;
const white=0xf0ede0,yellow=0xf1b436,post=0x333a3c;
const cx=1191.957,cz=-262.978;

function island(h,e,d){
 const {at,pole,box}=h;
 at(cx,cz);
 // Circle inscribed inside the concrete edge of OSM way 11642984.
 const point=(j,r,y)=>[r*cos(j*PI/16),y,r*sin(j*PI/16)];
 for(let j=0;j<32;j++){
  const a=point(j,4.132,.181),b=point(j+1,4.132,.181);
  const c=point(j,4.263,.182),f=point(j+1,4.263,.182);
  e.face(a,b,[0,.181,0],[0,.181,0],0xe3ebbf,'grass');
  e.face(a,b,f,c,0xbababa);
  e.face(c,f,point(j+1,4.263,-.09),point(j,4.263,-.09),0x99978e);
  // The shaped sidewalk is not a true circle. Fill its crescent gaps
  // below the concrete without changing the road or curb elevations.
  e.face(point(j,4.18,.124),point(j+1,4.18,.124),point(j+1,5.512,.124),point(j,5.512,.124),0xe4eabe,'grass');
 }
 pole(-.722,-.039,.154,.169,8.426,0x655140,.109,9);
 box(-.723,7.454,.803,.079,.072,1.544,0x8d938d);
 box(-.723,7.439,1.599,.413,.183,.782,0x727975);
 box(-.723,7.411,1.626,.368,.049,.675,0xd1cfc1);
 h.trunks.push([cx-.722,cz+.154,.179]);

 // Yellow stripe just beyond the inner kerb. These points follow the
 // chamfers of the road polygon, in metres relative to the island.
 const curve=[
  [-4.731,-5.073],[-4.277,-5.276],[1.527,-6.333],[2.032,-6.300],[2.462,-6.032],
  [6.262,-2.090],[6.503,-1.690],[6.544,-1.226],[5.966,2.962],[5.624,3.599],
  [3.126,5.805],[2.394,6.064],[-2.640,5.853],[-3.089,5.730],[-3.439,5.423],
  [-6.882,.661],[-7.074,.154],[-6.985,-.381],[-5.039,-4.681]
 ];
 for(let i=0;i<curve.length;i++){
  const offset=(j,r)=>{
   const [x,z]=curve[j%curve.length],s=1+r/hypot(x,z);
   return [x*s,.034,z*s];
  };
  e.face(offset(i,.129),offset(i,.278),offset(i+1,.278),offset(i+1,.129),yellow);
 }
 const phi=atan2(4.28,32.01);
 const {point:entrance}=anchor(h,1234.28,-270.19,phi);
 const mark=(s,t,u,v)=>d.path(...entrance(s,t),...entrance(u,v),.117,yellow,'base',.033);
 for(const side of [1,-1]){
  // June 2023. The mouth is bare before the west hatch begins.
  for(let i=2;i<5;i++){
   const x=-i*4.591;
   mark(x,side*3.303,x-4.604,side*3.303);
   mark(x,side*2.449,x-4.604,side*2.449);
  }
  for(let i=6;i<14;i++){
   const x=-i*1.665-.112;
   mark(x,side*3.318,x-.909,side*2.443);
  }
 }
}

function parking(h,e,d){
 const {at,box,wall}=h;
 const point=(a,r)=>[cx-r*cos(a),cz+r*sin(a)];
 // Radius to the outer edge of the wraparound pavement at each stripe.
 for(const [angle,side,radii] of [
  [.047,1,[16.58,16.12,15.24,14.82,14.80]],
  [-.221,-1,[15.64,15.33,15.43,15.96,16.30,15.73]]
 ]){
  const a=i=>angle+i*.163*side;
  const edge=(i,r,y)=>{
   const [x,z]=point(a(i),radii[i]+r);
   return [x,y,z];
  };
  at();
  for(let j=1;j<radii.length;j++){
   e.paving(edge(j-1,5.518,.085),edge(j,5.518,.085),edge(j,-.259,.085),edge(j-1,-.259,.085),
    0xb8b6ae,'asphalt',.328,.568);
  }
  for(let j=0;j<radii.length;j++){
   d.path(...point(a(j),radii[j]+.019),...point(a(j),radii[j]+5.343),.105,white,'base',.109);
  }
  const i=radii.length-1,q=a(i)+.021*side;
  if(side===1){
   palisade(h,e,[point(q,radii[i]+1.438),point(q,radii[i]+5.838),point(a(i-1),radii[i-1]+5.839)],
    {height:1.816,color:0xe7c8b4});
  }
 }
 // The rail screens leave the full mapped width of the footpath clear.
 const path=anchor(h,1177.904,-264.869,atan2(7.989,57.394));
 for(const side of [-1,1]){
  path.move(-6.921,side*1.396);
  wall(0,.136,.021,8.661,1.142,0x303435,'Fence mesh',8.661,1.142);
  for(const y of [.25,1.245])box(0,y,0,8.717,.049,.056,post);
  for(let j=0;j<=4;j++)box(-4.337+j*2.168,-.064,0,.072,1.388,.076,post);
 }
}

function seniorCenter(h,e){
 // Wording dates from the 2023 views and the center's May newsletter.
 const {at,box}=h;
 at(1230.162,-262.646,1.244);
 box(-.969,-.093,0,.193,2.395,.185,white);
 box(-.074,2.053,0,2.218,.159,.157,white);
 box(-.969,2.283,0,.225,.07,.223,white);
 for(const x of [-.563,.681])box(x,1.798,0,.039,.26,.047,post);
 box(.055,1.169,0,1.776,.696,.091,white);
 e.legend('Princeton Senior|Resource Center',.055,1.234,.053,1.652,.564,'#eeede1','#28445a','500');
}

export function eastSpruceCircle(h,e,d){
 island(h,e,d);
 parking(h,e,d);
 seniorCenter(h,e);
 h.at();
}
