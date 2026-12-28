// Houses at the head of Evelyn Place. The long building reads as one
// roof from Nassau. From the circle its ridges run in different directions
// and a high hedge almost entirely conceals the ground floor.
import {anchor} from './east-houses.js';
import {tiles,hedgeLeaves} from './east-finishes.js';
const {PI,cos,sin}=Math;
const green=0x3d564c,pale=0xb2c4ad,cream=0xe4e2ca,slate=0x494a4b;
export function eastEvelyn(h,e,d,insert){
 const lot=anchor(h,1193.05,-107.51,-.0097);
 // The underlying lawn falls about a metre between the two ends.
 // Align the two elevations independently behind the connecting bay.
 h.level(...lot.point(-7.791,.288),()=>halfTimber(h,e,d,insert,lot.move));
 h.level(...lot.point(4.314,1.61),()=>eastWing(h,e,d,insert,lot.move));
 circle(h,e);
 h.at();
}

function halfTimber(h,e,d,insert,move){
 const {face,mass,gable,sash}=e;
 const {wall,box}=h;
 move(-8.776,-.073);
 mass(16.161,12.127,6.286,pale,e.lap);
 d.hip(0,0,16.183,12.154,6.271,3.579,slate);
 move(-18.392,-.121);
 mass(3.302,12.063,3.864,pale,e.lap);
 e.pitched(0,0,3.294,12.086,3.849,3.933,pale,e.lap,slate,green);
 insert(4,.226,1.43,.037,1.592,1.797);
 move(-20.041,-6.124,-PI/2);
 for(const u of [-4.105,-1.389,1.346,4.117])insert(3,u,1.233,.049,1.013,1.546);
 move(-10.191,-12.195,PI);
 for(const x of [-7.963,-4.921,-1.935,1.532,4.582,7.476]){
  insert(1,x,1.013,.042,1.191,1.563);
  if(x<6)insert(3,x,4.223,.051,1.056,1.598);
 }
 move();
 // Small projecting section with a high, pale infill above three lights.
 const x=-11.849,w=5.534,base=6.887,top=9.969;
 box(x,-.186,-.649,w,base+.187,1.604,pale,e.lap,2.67);
 gable(x,.151,w,11.991,base,top-base,cream,e.lap,slate,green,.175);
 box(x,6.781,.217,w+.103,.243,.18,green);
 for(const s of [-1,1]){
  const a=x+s*1.384;
  face([x+s*2.595,6.981,.217],[x+s*2.297,6.981,.217],[a,8.161,.217],[a,8.389,.217],green);
  face([x+s*1.36,6.978,.241],[x+s*1.19,6.978,.241],[x+s*.095,9.719,.241],[x+s*.095,9.95,.241],green);
  wall(x+s*.669,8.721,.227,.109,.49,green);
 }
 wall(x,8.752,.235,.118,1.189,green);
 for(const u of [-.849,0,.849])sash(x+u,7.159,.712,1.269,green,.247,2,2,0x4b5d59);
 box(x,7.017,.341,2.901,.131,.349,green);
 for(const u of [-1.128,1.128])for(const y of [1.22,4.264])sash(x+u,y,1.116,1.687,green,.182,2,2,0x465860);
 d.chimney(-9.277,-.324,3.38,8.717,.589,.759,0xc98b71);
 // The narrow hipped section and the small shingled gable overlap the
 // broad roof but stand at slightly different depths.
 box(-7.439,3.584,-.691,3.415,3.701,1.634,pale,e.lap,2.293);
 d.hip(-7.439,.154,3.493,3.983,7.274,.946,slate);
 for(const u of [-8.341,-7.44,-6.538])sash(u,4.86,.767,1.731,green,.171,1,2,0x3b5b60);
 const c=-3.647;
 box(c,-.205,-.655,3.209,6.933,1.532,pale,e.lap,2.354);
 gable(c,.109,3.207,4.373,6.716,1.481,pale,e.lap,slate,cream,.134);
 for(const u of [c-.547,c+.547]){
  sash(u,4.87,.947,1.906,green,.154,1,2,0x456162);
  insert(1,u,1.174,.197,.987,1.869);
 }
 box(c,4.719,.172,2.347,.126,.372,green);
 for(const u of [-15.772,-1.371])for(const y of [1.151,4.237])insert(3,u,y,.017,1.186,1.706);
 // Door and sill are conjectural behind the observed hedge.
 insert(8,-7.48,.58,.033,1.209,2.469);
 d.stoop(-7.481,.596,1.771,.715,3);
}

function eastWing(h,e,d,insert,move){
 const {box}=h;
 const {face,mass,sash}=e;
 const l=-1.122,r=20.051,x=3.316,v=-2.773,k=12.003;
 const z=-8.091,y=3.829;
 move((r+l)/2,-.031);
 mass(r-l,8.063,y,pale,e.lap);
 move(3.697,-8.041);
 mass(9.797,4.127,6.425,pale,e.lap);
 for(const s of [-1,1]){
  move(3.694+s*4.904,-10.146,PI/2*s);
  for(const a of [1.174,4.214])insert(1,0,a,.054,1.064,1.593);
 }
 move(3.697,-12.159,PI);
 for(const u of [-3.422,0,3.363])for(const a of [1.027,4.231])insert(2,u,a,.044,1.221,1.554);
 move();
 // A long sloping wing drops to the eastern eave. It is lower along
 // the front, leaving the taller shingled gable a few metres farther in.
 const a=[l,6.177,.027],b=[x,8.167,.027],c=[r,3.803,.027];
 const A=[l,6.759,v],B=[x,k,v],C=[r,4.281,v];
 const D=[l,6.759,z],E=[x,k,z],F=[r,4.281,z];
 for(const [p,q] of [[a,b],[b,c],[D,E],[E,F]]){
  face([p[0],y-.026,p[2]],[q[0],y-.026,q[2]],q,p,pale,e.lap,(q[0]-p[0])/2.634,2.17);
 }
 for(const [p,q,U,V] of [[a,b,A,B],[b,c,B,C],[A,B,D,E],[B,C,E,F]]){
  face(p,q,V,U,slate,tiles,Math.hypot(q[0]-p[0],q[1]-p[1])/2.121,Math.abs(p[2]-U[2])/2.314);
  if(p[2]>-.5){
   const lower=t=>[t[0],t[1]-.146,.074];
   face([p[0],p[1],.074],[q[0],q[1],.074],lower(q),lower(p),green);
  }
 }
 for(const [p,q,s] of [[a,A,D],[c,C,F]]){
  face([p[0],y-.061,p[2]],[s[0],y-.061,s[2]],s,q,pale,e.lap,3.169,1.254);
  face([p[0],y-.061,p[2]],q,p,p,pale,e.lap);
 }
 // The high triangular light sits on the forward pitch. Its peak is
 // distinct from the lower hipped band in the foreground.
 const u=2.141;
 box(u,7.103,-.827,2.802,1.958,1.831,pale,e.lap,2.134);
 e.gable(u,.087,2.796,2.749,9.047,1.24,pale,e.lap,slate,green,.14);
 for(const t of [-.764,0,.764])sash(u+t,7.933,.634,1.127,green,.121,1,2,0x455860);
 box(.789,-.173,-.398,4.146,7.015,1.911,pale,e.lap,2.588);
 d.hip(.618,.582,4.501,3.016,6.795,2.699,slate);
 for(const t of [-.242,1.523])sash(t,4.685,1.454,1.657,green,.579,3,2,0x425e60);
 box(.79,4.536,.642,4.274,.118,.311,green);
 for(const t of [3.333,4.249,5.161])sash(t,5.351,.773,1.689,green,.071,1,2,0x344c52);
 sash(7.59,6.071,1.279,.737,green,.074,2,1,0x3d4e54);
 for(const t of [-.144,1.693])insert(3,t,1.321,.615,1.235,1.461);
 for(const t of [6.849,9.248,12.863,15.502,18.136])insert(4,t,1.281,.081,1.364,1.598);
 insert(9,4.307,.587,.09,1.378,2.412);
 d.stoop(4.307,.587,1.881,.926,3);
 move(20.037,-4.021,PI/2);
 for(const t of [-2.517,0,2.519])insert(2,t,1.027,.051,1.201,1.482);
 move(14.397,-8.098,PI);
 for(const t of [-4.329,-1.45,1.397,4.271])insert(2,t,1.107,.051,1.218,1.458);
}

function circle(h,e){
 // The hedge is set back from the full arc of the public walk. Its two
 // short flanks turn away toward paver drives outside the circle.
 const {at,box,plant}=h;
 const cx=1189.529,cz=-85.891,r=14.482;
 const points=[];
 for(let j=-6;j<=6;j++)points.push([cx+r*sin(j*.17),cz-r*cos(j*.17)]);
 points.unshift([1169.48,-94.922],[1173.93,-93.913]);
 points.push([1206.202,-94.567],[1211.483,-95.472]);
 for(let j=0;j+1<points.length;j++){
  const [x,z]=points[j],[u,v]=points[j+1],w=Math.hypot(x-u,z-v);
  const height=j<5?3.881:j<6?3.217:j>11?3.178:2.759;
  at((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x));
  box(0,-.151,0,w+.162,height+.226,1.056,0x809467,hedgeLeaves,1.247);
  const n=Math.ceil(w/.837);
  for(let k=0;k<n;k++){
   const t=(k+.5)/n;
   plant(x+(u-x)*t,z+(v-z)*t,height-.147,.354,k%2?0x718d50:0x657d46,4);
  }
 }
 at();
 for(const [s,x] of [[-1,1165.372],[1,1214.713]]){
  const a=cx+s*10.798,b=cx+s*14.326;
  e.paving([a,.123,-87.749],[x,.123,-88.152],[x,.123,-91.884],[a-s*1.437,.123,-91.467],0xcbb19b,'masonry',6.72,2.117);
  e.paving([x,.122,-91.769],[x,.122,-102.739],[x-s*3.439,.122,-102.739],[x-s*3.439,.122,-91.737],0xcab4a1,'masonry',2.035,6.41);
  e.paving([b,.131,-91.243],[b+s*1.656,.131,-91.325],[b+s*1.656,.131,-94.121],[b,.131,-94.118],slabColor,'concrete',1.01,1.689);
 }
}
const slabColor=0xccbea9;
