// The corner of Nassau and Washington. Preserve the irregular mapped
// footprint and the three-storey composition of the two street fronts.
// The short southeastern tower and rear entrance represent the addition.
import {along} from './nassau-boundaries.js';

const {PI,cos,sin,hypot,atan2,ceil}=Math;
const brick=0xeeb998,cap=0xb87d5d,ash=0x89847f,iron=0x303434;
const light=0xe9d8bc,lintel=0xf2e6d1,wood=0x8a4e2e;
const front=[[254.71,22.87],[284.94,18.98]];
// The straightened Washington Road sidewalk runs east of its old line
// near the rear corner. Keep the last metres of this wall clear of it.
const corners=[front[1],front[0],[263.107,55.86],[291.07,51.98]];
const level=.956;

export function aaronBurr(g){
 const {at,xyz,quad,solids}=g;
 const h=15.826;
 const atY=([x,z],y)=>[x,y,z];
 g.level(269.825,20.925,()=>{
   for(let i=0;i<4;i++){
     const [x,z]=corners[i],[u,v]=corners[(i+1)%4];
     const w=hypot(u-x,v-z),angle=atan2(z-v,u-x);
     at((x+u)/2,(z+v)/2,angle);
     elevation(g,i,w,h);
     if(i===0){
       entrance(g);
       g.landmarks.burrWest=xyz(w/2,h,0);
       g.addShop('Aaron Burr Hall','Nassau St at Washington Rd',-w/2,w/2);
       g.directory.at(-1).view=[267.42,.83,-3.029,.202]
     }
   }
   at();
   quad(...corners.map(p=>atY(p,h-.123)),0x7c7268,'concrete',13.667,13.273);
 });
 // Collision follows the western return in short strips. No portion
 // should reach over the public walk at the bend toward Green Hall.
 for(let i=0;i<9;i++){
   const n=22.87+32.99*i/9,s=n+32.99/9;
   const a=254.71+(263.107-254.71)*i/9;
   solids.push([a,n,284.94+(291.07-284.94)*(i+1)/9,s])
 }
 solids.push([269.422,20.551,285.188,22.879]);
 rear(g);
 porchWalk(g);
 g.at()
}

function elevation(g,side,w,h){
 const {box,wall}=g;
 const main=side===0,street=side<2;
 const half=w/2,stone=4.136,n=main?11:street?12:10;
 const spacing=(w-.817)/n;
 wall(0,-.188,0,w,stone+.204,ash,g.ashlar,w/3.763,stone/3.764);
 wall(0,stone,0,w,h-stone,brick,'redbrick',w/2.444,(h-stone)/2.444);
 box(0,0,.056,w+.177,1.108,.334,0x777975,g.ashlar,3.426);
 box(0,1.091,.077,w+.243,.144,.411,0x908f85);
 box(0,stone-.158,.068,w+.181,.241,.324,0xb9aa91);
 for(const [y,r,t,c] of [[8.639,.159,.141,light],[13.488,.148,.139,light],
   [14.017,.161,.269,0xcb9874],[14.173,.211,.415,cap],[14.379,.112,.585,0x946045],
   [15.469,.163,.334,cap],[15.624,.213,.493,0xc38d68]]){
   box(0,y,t*.37,w+t*.43,r,t,c)
 }
 for(let i=0;i<n;i++){
   const t=(i+.5-n/2)*spacing;
   if(!main||i!==5){
     if(street){
       wall(t,1.376,.029,1.559,2.312,0x6d695f);
       opening(g,t,1.529,1.343,1.974,3,4);
       box(t,3.549,.127,1.805,.233,.367,0xbfb49f)
     }else g.light(t,1.487,1.343,2.006,5,.055)
   }
   for(const y of [5.166,10.017]){
     if(street){
       opening(g,t,y,1.624,3.173,3,6);
       box(t,y+3.213,.079,1.989,.391,.226,lintel)
     }else{
       g.light(t,y,1.519,3.058,5,.059);
       wall(t,y+3.137,.159,1.847,.363,light)
     }
   }
 }
 // Hunt's former laboratory exhaust stacks resemble short battlements.
 // Cap the parapet between the windows, carrying it around the return.
 const count=street?n:5;
 for(let j=0;j<count;j++){
   const x=(j-count/2)*(w-.467)/count;
   const top=h+(j===0?1.282:.957);
   box(x,h-.064,-.356,1.017,top-h+.066,.924,brick,'redbrick',2.417);
   box(x,top-.176,-.352,1.088,.177,.987,cap);
   box(x,top-.012,-.352,1.15,.087,1.062,0x946249)
 }
}

function opening(g,u,y,w,h,n,m){
 const {wall,box}=g;
 wall(u,y-.086,.046,w+.216,h+.186,0x53443a);
 wall(u,y-.033,.069,w+.067,h+.067,iron);
 g.reflection(u,y,.079,w,h,0x738083,.787);
 for(let i=1;i<n;i++)wall(u+w*(i/n-.5),y,.101,.04,h,iron);
 for(let j=1;j<m;j++)wall(u,y+h*j/m,.105,w,.033+(j*2===m?.051:0),iron);
 box(u,y-.122,.127,w+.243,.117,.338,light)
}

function entrance(g){
 const {wall,box,quad,xyz}=g;
 // Deep square stone surround with a single brown panelled door.
 const a=1.194,b=.977;
 wall(0,level,.057,2.823,3.313,0x524333);
 wall(0,level+.051,.071,1.943,2.943,wood);
 for(const s of [-1,1]){
   box(s*a,level-.196,.253,.467,3.453,.612,light);
   box(s*a,level-.121,.321,.564,.468,.769,0xc2b49e);
   box(s*b,level,.393,.074,3.134,.198,0xe3cfad);
   box(s*a,3.917,.327,.579,.216,.733,lintel);
   quad(xyz(s*b,level,.092),xyz(s*b,level,.383),xyz(s*b,4.092,.383),xyz(s*b,4.092,.092),0xaa997e);
   for(const [offset,height] of [[.236,.913],[1.326,1.544]]){
     wall(s*.437,level+offset-.061,.092,.789,height+.115,0x623a25);
     wall(s*.437,level+offset,.101,.693,height,0xa6653c);
     wall(s*.437,level+offset+.092,.109,.547,height-.184,0x915534)
   }
 }
 box(.718,1.934,.151,.083,.338,.091,0xc49d61);
 box(0,4.073,.319,3.288,.327,.697,light);
 box(0,4.396,.372,3.462,.137,.811,lintel);
 box(0,level-.237,.703,3.094,.24,1.612,0xc5b5a0,'concrete',2.041)
}

function rear(g){
 const {at,xyz,quad,wall,box}=g;
 // The southeast elevation includes a short tower and a glazed canopy.
 g.level(269.825,20.925,()=>{
   at(287.369,49.663,.139);
   box(0,8.01,0,5.142,9.632,5.857,brick,'redbrick',2.417);
   for(const y of [10.076,13.667,16.421,17.532])
     box(0,y,0,5.379,.193,6.041,light);
   for(let j=0;j<3;j++)wall((j-1)*.991,14.062,2.948,.668,2.163,iron);
 });
 at(277.428,53.959,.139);
 wall(0,.104,.117,5.377,3.442,0x535e60,'lite',1,1,.749);
 for(let j=0;j<=6;j++)box((j-3)*.87,.104,.113,.059,3.503,.087,iron);
 quad(xyz(-3.3,3.543,.007),xyz(3.3,3.543,.007),xyz(3.3,3.341,2.315),xyz(-3.3,3.341,2.315),0x869d99);
 box(0,3.271,2.315,6.613,.137,.153,iron);
 at();
 g.path([[258.644,58.399],[259.79,58.89],[289.46,55.42],[297.09,55.24],[302.95,55.56],[310.26,58.11]],2.091)
}

function porchWalk(g){
 const {at,xyz,box,quad,plant,path,tree}=g;
 const top=[269.462,17.208],west=[254.317,18.997];
 // Two flights meet the same raised axis, one straight off Nassau and
 // the other leading east from the Washington sidewalk.
 function flight(x,z,angle,w,d){
   at(x,z,angle);
   const rise=(level-.087)/5;
   for(let i=0;i<5;i++){
     const run=d-i*d/5;
     box(0,.077+i*rise,run/2,w,rise+.013,run,0xc5beac,'concrete',2.17);
     g.floor(0,.092+(i+1)*rise,run-.075,w+.034,.174,0xcfc8b8)
   }
   for(const s of [-1,1]){
     const u=s*(w/2-.141);
     for(let i=0;i<3;i++)
       g.pole(u,level-.122-i*.349,.104+(d-.228)*i/2,.041,1.038,iron,.041,6);
     for(const r of [.493,.973]){
       quad(xyz(u,level+r-.034,0),xyz(u,level+r+.034,0),xyz(u,.185+r,d),xyz(u,.119+r,d),iron);
       quad(xyz(u-.034,level+r,0),xyz(u+.034,level+r,0),xyz(u+.034,.149+r,d),xyz(u-.034,.149+r,d),iron)
     }
   }
 }
 function raised(a,b,w){
   along(g,[a,b],s=>{
     box(0,.035,0,s+.016,level-.058,w,0xbeb19a,g.ashlar,2.998);
     box(0,level-.117,0,s+.033,.126,w+.048,0xc5b8a6,'concrete',2.182)
   },4.322)
 }
 raised(west,top,2.073);
 raised([269.247,15.616],[269.742,20.265],2.51);
 flight(269.247,15.616,PI+.106,2.533,1.717);
 flight(...west,-PI/2+.103,2.224,1.926);
 at();
 path([[269.09,14.069],[268.577,11.401]],2.657,{height:.087});
 path([[252.557,19.186],[248.74,19.528]],2.328,{height:.077});
 // Lawn grades and the bend of the clipped hedge are visual estimates.
 for(const [a,b,c,d] of [
   [[254.17,.077,15.018],[267.482,.044,13.159],[268.069,.821,19.22],[254.669,.811,20.81]],
   [[270.409,.068,13.268],[285.447,.068,12.077],[286.291,.571,19.389],[270.938,.77,21.513]]
 ]){
   const turf=0xb9c995;
   quad(a,b,c,d,turf,'grass',2.622,1.104);
   // Bring the grade back to the ground at either side of each lawn.
   // Most visible from the east, on the walk past 159.
   const e=[c[0]+.742,-.061,c[2]+.089],f=[d[0]-.524,-.061,d[2]+.063];
   quad(b,[b[0]+.221,-.061,b[2]],e,c,turf,'grass',.162,1.105);
   quad(a,d,f,[a[0]-.211,-.061,a[2]],turf,'grass',.157,1.106);
   quad(d,c,e,f,turf,'grass',2.622,.19)
 }
 for(const line of [
   [[251.408,20.914],[253.349,26.698],[254.789,31.24]],
   [[250.719,17.712],[251.074,16.357],[251.762,15.425],[253.25,14.689],[255.724,14.313],[267.327,13.126]],
   [[270.734,12.914],[285.553,12.013],[287.421,12.64]]
 ]){
   along(g,line,w=>{
     box(0,.064,0,w+.123,.899,.784,0x8c6643,'grass',1.817);
     const n=ceil(w/.618);
     for(let i=0;i<n;i++){
       const [x,,z]=xyz(w*((i+.5)/n-.5),0,0);
       plant(x,z,.667,.448,i%3?0x9b6942:0xb17755,5)
     }
   },3.881)
 }
 for(const [x,z,h,k] of [[254.218,16.213,11.821,.946],[266.193,14.839,14.838,1.127],
       [276.247,16.761,4.852,.941],[282.282,15.107,5.597,1.022],[253.804,23.533,7.861,.764]])
   tree(x,z,h,k)
}
