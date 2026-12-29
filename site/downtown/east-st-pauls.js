// Moore Street to Moran Avenue. The parish describes its materials, belfry,
// sculpture and nave windows. Mapped footprints and LiDAR profiles guide the
// main volumes. Profiles, tracery and sculpture are interpretations.
// References and dates are in evidence/NASSAU-EAST.md.
import {stone} from './east-details.js';
const {PI,cos,sin,acos}=Math;
const limestone=0xe1daca,ash=0xa7a69d,roof=0x4b5054;
const wallScale=3.84;

export function stPauls(h,e){
 const X=517.256,Z=-31.441;
 // The approach keeps the terrain slope. The nave, belfry, portals
 // and entrance steps all stand on one sill at the first riser.
 h.level(X,Z+4.349,()=>church(h,e,X,Z));
 churchyard(h,e,X,Z);
 school(h,e);
 h.at();
}

// A two-center pointed arch. Each half follows an arc with its center on
// the spring line. The reveal between the voussoirs and the glass has depth.
function head(e,x,spring,z,half,rise,t,trim,fill,depth=.109,n=6){
 const {face}=e;
 for(const side of [-1,1]){
  function p(f,off,d){
   const w=half+off,h=rise+off,r=(w*w+h*h)/(2*w),angle=acos(1-w/r)*f;
   return [x+side*(w+r*(cos(angle)-1)),spring+r*sin(angle),z+d];
  }
  for(let i=0;i<n;i++){
   const a=i/n,b=(i+1)/n;
   if(fill!=null)face([x,spring,z],p(a,0,0),p(b,0,0),[x,spring,z],fill,'lite');
   face(p(a,0,0),p(a,0,depth),p(b,0,depth),p(b,0,0),ash);
   face(p(a,0,depth),p(a,t,depth),p(b,t,depth),p(b,0,depth),trim);
   face(p(a,t,depth),p(a,t,0),p(b,t,0),p(b,t,depth),ash);
  }
 }
}
function lancet(h,e,x,base,z,w,height,rise,n=3){
 const {wall,box}=h;
 const half=w/2,top=base+height;
 wall(x,base,z,w,height,0x3e464e,'lite');
 const t=n===1?.097:.135,trim=0xcac6b7;
 head(e,x,top,z,half,rise,t,trim,0x46515c,.123,4);
 for(const s of [-1,1])box(x+s*(half+t/2),base,z+.046,t,height,.153,trim);
 for(let j=1;j<n;j++){
  const X=x-half+j*w/n;
  wall(X,base,z+.078,.072,height+rise*.69,trim);
 }
 for(let j=0;j<n;j++){
  const X=x-half+(j+.5)*w/n;
  const colors=[0x776462,0x45606a,0x606b70,0x625855,0x6f7373];
  for(let i=0;i<5;i++)wall(X,base+height*(i+.037)/5,z+.012,w/n-.084,height*.187,colors[(j+i)%5],'lite',1,1,.73);
 }
 box(x,base-.092,z+.041,w+2*t+.086,.155,.341,limestone);
}

// Circular oculus with a cut-stone outer band and smaller lobes. The exterior
// glass is deliberately quieter than the colors of the illuminated interior.
function rose(h,e,x,y,z,r){
 const {face}=e;
 const p=(a,k,d,X=x,Y=y)=>[X+k*cos(a),Y+k*sin(a),z+d];
 const tau=2*PI;
 function ring(X,Y,k,t,D,segments,tint){
  for(let i=0;i<segments;i++){
   const a=i*tau/segments,b=a+tau/segments;
   face(p(a,k,D,X,Y),p(a,k+t,D,X,Y),p(b,k+t,D,X,Y),p(b,k,D,X,Y),tint);
  }
 }
 for(let i=0;i<48;i++){
  const a=i*tau/48,b=a+tau/48;
  face(p(a,0,.018),p(a,r,.018),p(b,r,.018),p(b,0,.018),0x38424a,'lite');
  face(p(a,r,.016),p(b,r,.016),p(b,r,.251),p(a,r,.251),0x9e9e97);
  face(p(a,r+.362,.248),p(b,r+.362,.248),p(b,r+.362,0),p(a,r+.362,0),ash);
 }
 ring(x,y,r,.37,.249,48,limestone);
 ring(x,y,r+.283,.076,.273,48,0xc3bfb1);
 ring(x,y,r-.106,.109,.161,48,0xddd9ce);
 ring(x,y,r*.589,.083,.12,36,limestone);
 ring(x,y,r*.235,.083,.149,24,limestone);
 for(let i=0;i<12;i++){
  const a=i*tau/12,b=a+PI/12;
  const X=x+cos(b)*r*.783,Y=y+sin(b)*r*.783;
  ring(X,Y,r*.145,.079,.139,10,0xdad6cc);
  face(p(a-.055,r*.254,.132),p(a-.019,r*.966,.132),p(a+.019,r*.966,.132),p(a+.055,r*.254,.132),limestone);
  face(p(b-.175,r*.291,.049),p(b-.118,r*.489,.049),p(b+.118,r*.489,.049),p(b+.175,r*.291,.049),
   [0x6f504f,0x37576a,0x7f7365][i%3],'lite');
 }
}

function belfry(h,e){
 const {at,box,wall,pole,solids}=h;
 const X=509.494,Z=-34.037,w=4.771;
 at(X,Z);
 box(0,0,0,w,17.538,w,0xf7f3ed,stone,wallScale);
 solids.push([X-w/2,Z-w/2,X+w/2,Z+w/2]);
 for(const y of [.792,5.515,10.549,16.965,17.448]){
  box(0,y,0,w+.172,y>16?.234:.148,w+.172,limestone);
 }
 // Open upper stage. Its paired arches have a deep sill, slender mullions
 // and a central hanging bell glimpsed through the stonework.
 box(0,22.839,0,w,1.025,w,0xf4f2ed,stone,wallScale);
 box(0,23.746,0,w+.214,.239,w+.214,limestone);
 box(0,23.967,0,w+.331,.164,w+.331,0xc5c2b8);
 pole(0,21.329,0,.089,1.576,0x37342e,.088,6);
 pole(0,20.408,0,.528,1.046,0x68543e,.236,9);
 pole(0,20.242,0,.744,.199,0x7a6743,.541,9);
 for(const i of [-1,1])for(const j of [-1,1]){
  const x=i*2.072,z=j*2.072;
  box(x,.017,z,.947,5.376,.947,0xf8f3e9,stone,wallScale);
  box(x,5.348,z,.986,.209,.986,limestone);
  box(x,5.508,z,.793,11.929,.793,0xfff7ee,stone,wallScale);
  box(x,17.381,z,.922,6.542,.922,0xfbf4eb,stone,wallScale);
  box(x,23.834,z,.984,.284,.984,limestone);
  box(x,24.091,z,.624,.632,.624,0xd2cfc2);
  pole(x,24.693,z,.467,1.785,limestone,.06,4);
  pole(x,26.431,z,.088,.372,limestone,.075,6);
 }
 for(let k=0;k<4;k++){
  const a=k*PI/2;
  at(X+sin(a)*w*.5,Z+cos(a)*w*.5,a);
  for(const side of [-1,1]){
   lancet(h,e,side*.521,12.488,.031,.464,2.431,.496,1);
   box(side*1.558,17.589,-.148,.392,5.322,.438,limestone);
   const c=side*.749;
   head(e,c,21.151,-.286,.667,1.316,.195,limestone,null,.433);
   wall(c,22.436,-.154,1.512,.426,0x929390);
   box(c,19.991,-.219,.069,1.68,.276,0xc7c2b3);
   box(c,21.546,-.166,1.397,.093,.378,0xc7c2b3);
  }
  box(0,17.556,-.148,.24,4.873,.398,limestone);
  box(0,17.556,-.176,3.314,.397,.565,limestone);
  for(const x of [-1.344,0,1.344])box(x,17.927,-.166,.341,.275,.543,limestone);
  box(0,22.817,-.025,3.616,.169,.364,limestone);
 }
 at(X,Z+w*.5);
 lancet(h,e,0,1.732,.017,.892,2.291,.909,1);
 lancet(h,e,0,6.763,.017,.547,1.821,.628,1);
 at(X-w*.5,Z,-PI/2);
 lancet(h,e,0,1.729,.017,.851,2.26,.883,1);
 lancet(h,e,0,6.763,.017,.547,1.821,.628,1);
}

function portal(h,e,x,y){
 const {box,wall}=h;
 const w=2.754,z=.13,top=y+2.891;
 const oak=0xad5c2b,dark=0x251f19;
 wall(x,y,z,w,2.89,0x412a20);
 for(const side of [-1,1]){
  const u=x+side*.689;
  for(let i=0;i<6;i++)wall(u-.551+i*.219,y+.085,z+.021,.208,2.648,i%2?oak:0xb26738);
  for(const j of [.317,1.553,2.465])wall(u,y+j,z+.048,1.286,.077,dark);
  wall(u,y+1.803,z+.056,.58,.461,0x465257,'lite');
  for(const j of [-1,0,1])wall(u+j*.139,y+1.79,z+.066,.031,.509,dark);
  box(x+side*.132,y+.931,z+.105,.054,.372,.083,0xc7ae74,'brass');
  box(x+side*1.555,y,.191,.383,2.897,.476,limestone);
  box(x+side*1.855,y,.153,.238,2.901,.315,0xcac5b6);
  box(x+side*1.674,top-.047,.231,.659,.154,.548,limestone);
 }
 head(e,x,top,z,w/2,1.681,.323,limestone,0x393d40,.296,8);
 head(e,x,top,.095,w/2+.331,2.014,.202,0xd0cab9,null,.218,8);
 wall(x,top,z+.031,.072,1.698,limestone);
 for(const j of [-1,1])wall(x+j*.536,top,z+.031,.053,1.13,limestone);
 box(x,y-.063,.189,3.673,.122,.691,0xbcb4a3);
}

// Simplified marble figure. Turned sections describe the robe, head and
// pedestal. The different arm angles hold the scroll and the long sword.
function paul(h,e,x,y,z){
 const {pole,box}=h;
 const {face}=e;
 const marble=0xeee9dd,shaded=0xcac9c0;
 box(x,y,z,1.341,.21,1.238,limestone);
 box(x,y+.209,z,1.098,.842,1.045,0xd1c9b8);
 box(x,y+1.045,z,1.252,.18,1.242,limestone);
 const base=y+1.22;
 pole(x,base,z,.531,.1,marble,.515,10);
 pole(x,base+.084,z,.469,1.479,marble,.301,10);
 pole(x,base+1.531,z,.311,.744,marble,.391,10);
 pole(x,base+2.23,z,.393,.213,marble,.201,9);
 pole(x,base+2.42,z,.138,.167,shaded,.153,7);
 pole(x,base+2.528,z+.042,.141,.33,marble,.215,8);
 pole(x,base+2.837,z+.043,.213,.207,marble,.089,8);
 pole(x,base+2.417,z+.15,.05,.269,shaded,.184,6);
 for(const i of [-2,-1,0,1,2]){
  const a=i*.637,p=(angle,b,r)=>[x+sin(angle)*r,base+b,z+cos(angle)*r];
  face(p(a-.075,.129,.469),p(a+.075,.129,.469),p(a+.351,1.508,.313),p(a+.246,1.518,.351),shaded);
 }
 // Narrow sleeves and the raised forearm share the same pale material.
 for(const s of [-1,1]){
  const q=x+s*.388;
  pole(q,base+1.565,z+.023,.143,.763,marble,.114,7);
  pole(q,base+1.568,z+.143,.134,s===1?.535:.25,marble,.09,7);
 }
 pole(x+.372,base+1.963,z+.238,.113,.46,shaded,.116,7);
 box(x-.452,base+.133,z+.243,.047,1.771,.044,shaded);
 box(x-.452,base+1.557,z+.239,.395,.073,.077,marble);
}

function buttress(h,x,z,height,w=.694){
 const {box}=h;
 for(const [f,span] of [[0,1],[.36,.81],[.72,.56]]){
  const high=(f>.7?.277:.359)*height;
  const foot=f===0?.19:0;
  box(x,.011+f*height-foot,z+.275*span,w*span,high+foot,.723*span,0xf6f3eb,stone,wallScale);
  box(x,f*height+high-.037,z+.269*span,(w+.128)*span,.131,.776*span,limestone);
 }
}
function church(h,e,X,Z){
 const {at,box,wall,quad,xyz}=h;
 const {shell,gable}=e;
 const depth=39.483,width=18.913;
 const eave=10.337,peak=16.733;
 // The sanctuary is narrower than the nave. The high gable and the two
 // lower aisle roofs are visible from the sides of the front lawn.
 h.level(516.211,-70.838,()=>{
  shell(510.061,522.361,-70.838,6.36,11.384,0xf4f2ec,stone,0,wallScale);
  gable(0,0,12.3,6.36,11.384,4.714,0xede8df,stone,roof,limestone,.101);
 });
 shell(X-width/2,X+width/2,Z,depth,eave,0xffffff,stone,0,wallScale);
 gable(0,-.054,width,depth,eave,peak-eave-.311,0xe9e4dd,stone,roof,limestone,.075);
 box(.003,-.172,-depth*.5,width+.145,1.319,depth+.113,0xd9d6cd,stone,wallScale);
 box(.003,1.115,-depth*.5,width+.234,.158,depth+.245,limestone);
 // Front masonry has true planar UVs, keeping its courses horizontal right
 // up to the ridge. A short succession of limestone offsets caps each slope.
 // The stone parapet at the street rises above the roof of the nave.
 const parapet=peak+.512,l=-width/2,r=width/2,t=parapet-eave;
 for(const z of [.006,-.171]){
  quad(xyz(l,eave,z),xyz(r,eave,z),xyz(0,parapet,z),xyz(0,parapet,z),0xffffff,stone,1,1,1,
   [0,eave/wallScale,width/wallScale,eave/wallScale,r/wallScale,parapet/wallScale,r/wallScale,parapet/wallScale]);
 }
 for(const s of [-1,1]){
  for(let j=0;j<7;j++){
   const p=(u,y,z)=>[s*(1-u/7)*r,eave+t*u/7+y,z];
   e.face(p(j,-.078,.21),p(j+1,-.078,.21),p(j+1,.196,.21),p(j,.196,.21),limestone);
   e.face(p(j,-.078,-.203),p(j+1,-.078,-.203),p(j+1,.196,-.203),p(j,.196,-.203),ash);
   e.face(p(j,.196,.21),p(j+1,.196,.21),p(j+1,.196,-.203),p(j,.196,-.203),ash);
  }
  for(const j of [0,2,4]){
   const d=eave+t*j/7;
   box(s*(1-j/7)*r,d-.246,.048,.566,.689,.407,0xf4efe6,stone,wallScale);
   box(s*(1-j/7)*r,d+.417,.077,.629,.154,.517,limestone);
  }
  portal(h,e,s*2.624,1.116);
  buttress(h,s*5.005,.049,11.677,.729);
 }
 buttress(h,8.641,.031,9.61,.854);
 lancet(h,e,6.813,1.941,.047,1.197,2.838,.959,2);
 lancet(h,e,6.813,6.236,.047,.881,1.941,.756,1);
 box(0,5.963,.116,7.926,.242,.462,limestone);
 for(let i=-3;i<=3;i++)lancet(h,e,i*.809,6.366,.114,.596,1.063,.531,1);
 rose(h,e,0,11.396,.023,2.808);
 paul(h,e,0,1.108,1.03);
 box(0,parapet-.207,.014,.523,.536,.601,limestone);
 box(0,parapet+.235,.071,.171,1.963,.164,limestone);
 box(0,parapet+1.448,.071,1.228,.205,.172,limestone);
 // The six tall windows on each side of the nave have three panes apiece.
 for(const s of [-1,1]){
  at(X+s*width/2,Z-depth/2,s*PI/2);
  for(let j=0;j<6;j++){
   const x=s*(-11.272+4.691*j);
   lancet(h,e,x,3.071,.035,2.368,4.343,1.598);
   buttress(h,x-s*2.346,.014,9.215);
  }
  buttress(h,s*14.527,.012,9.24);
  box(-s*10.629,0,.951,10.807,3.721,2.073,0xf4f2ed,stone,wallScale);
  box(-s*10.629,3.702,.963,10.929,.164,2.168,limestone);
  for(let j=0;j<4;j++)lancet(h,e,s*(-14.254+j*2.412),1.019,2.025,.673,1.534,.545,1);
  box(s*11.215,0,1.123,11.631,4.747,2.281,0xdedcd7,stone,wallScale);
  box(s*11.215,4.721,1.145,11.711,.182,2.379,limestone);
 }
 belfry(h,e);
}

function churchyard(h,e,X,Z){
 const {at,box,pole,shadow,models,plant}=h;
 const {turf,hedge,apron,stair,face,legend}=e;
 turf(497.814,618.184,-9.548,-72.436);
 // The public approach follows the paving-stone footpath. The perpendicular
 // path to the drive and the upper landing are scenery beyond the walking area.
 apron(514.794,520.867,-29.514,-9.55,0xd8b1a2,'masonry',.135);
 apron(509.452,532.813,-29.187,-26.922,0xd5afa3,'masonry',.141);
 h.walks?.push([515.105,-26.942,520.58,-9.256]);
 h.level(X,Z+4.349,()=>{
  at(X,Z);
  box(0,.032,1.133,10.776,1.062,2.61,0xdbd4c4,'concrete',1.782);
  stair(0,4.349,.139,6,10.646,.32,.159);
  // Central and outer wrought-iron handrails along the broad church entrance steps.
  for(const u of [-4.6,0,4.6]){
   pole(u,1.06,2.35,.025,.92,0x2a2c2b,.025,6);
   pole(u,.16,4.28,.025,.92,0x2a2c2b,.025,6);
   face([u-.022,1.95,2.35],[u+.022,1.95,2.35],[u+.022,1.05,4.28],[u-.022,1.05,4.28],0x2a2c2b);
  }
  for(const s of [-1,1]){
   box(s*5.478,.073,1.818,.417,1.251,4.202,0xefebe4,stone,wallScale);
   box(s*5.481,1.298,1.817,.488,.103,4.304,limestone);
   box(s*5.476,1.393,3.71,.103,.292,.114,0x353533);
   pole(s*5.472,1.669,3.711,.184,.381,0xe6d3a7,.166,6);
   pole(s*5.473,2.043,3.711,.235,.196,0x383533,.055,6);
  }
 });
 // Two low brick-edged garden beds beside the broad paver walk.
 for(const [a,b] of [[498.174,514.286],[521.352,530.895],[539.322,557.811]]){
  hedge(a,b,-10.413,1.119,1.112);
 }
 for(const [a,b] of [[510.213,514.364],[521.331,525.576]]){
  hedge(a,b,-25.894,.962,.833);
  box((a+b)/2,.072,-26.374,b-a,.123,.116,0x936751);
 }
 // An asphalt drive separates the parish lawn from the school grounds.
 const a=535.038,b=532.27,w=3.033;
 face([a-w,.117,-9.546],[a+w,.117,-9.546],[b+w,.117,-74.144],[b-w,.117,-74.144],0xb1afae,'asphalt',2.157,23.291);
 for(const s of [-1,1]){
  const p=(x,t,y)=>[x+s*(w+t),y,x===a?-9.551:-74.14];
  face(p(a,0,.116),p(b,0,.116),p(b,0,.193),p(a,0,.193),0x9a9892);
  face(p(a,0,.193),p(b,0,.193),p(b,.2,.193),p(a,.2,.193),0xd0c8bb);
  const u=a+s*3.546;
  box(u,.069,-10.799,.852,1.427,.828,0xe7e5dd,stone,wallScale);
  box(u,1.478,-10.799,1.014,.112,.963,limestone);
  pole(u,1.586,-10.798,.148,.308,0x43403a,.064,6);
  pole(u,1.886,-10.801,.191,.432,0xf0ead0,.229,6);
  pole(u,2.311,-10.799,.267,.289,0x302e2a,.054,6);
  shadow(u,.143,-10.801,1.815,1.772);
 }
 at(534.776,-15.684,Math.atan(.043)-PI/2);
 legend('FIRE   LANE',0,.129,0,4.533,.768,null,'#eadfc7','800','Arial',true);
 // Bicycle parking beside the Moore-side oak.
 at();
 apron(503.486,506.557,-24.319,-19.504,0xe1e0dd,'concrete',.11);
 for(let i=0;i<4;i++){
  const z=-20.446-i*.931;
  for(const s of [-1,1])pole(505.069+s*.403,.114,z,.029,.862,0x524e47,.029,5);
  box(505.069,.936,z,.841,.057,.056,0x524e47);
 }
 models.push(['bike',505.166,.127,-21.542,PI/2,0xffffff]);
 // The smaller tree is beside the front stair, beyond both drive lamps.
 // Keep the view of the paired portals open from the Charlton approach.
 for(const [x,z,height,width] of [[500.681,-23.37,17.717,.928],[528.645,-24.254,5.217,.965],
   [543.188,-32.722,20.764,1.077],[543.447,-44.741,18.437,.968],[612.885,-20.339,18.694,.951]]){
  e.gardenTree(x,z,height,width);
  for(let i=0;i<6;i++)plant(x+cos(i*PI/3)*.606,z+sin(i*PI/3)*.606,.445,.417,0x87965a,4);
 }
}

function school(h,e){
 const {at,box,pole,wall,plant}=h;
 const {apron,railFence,shell,door,sash,gable,stair,hedge,buff}=e;
 const brick=0xfff4df,trim=0xeee9de;
 // The two wings stand forward of a glazed link by nearly twenty metres.
 // The long west wing has a pitched roof. The taller eastern roof is flat.
 h.level(588.144,-56.172,()=>{
  shell(569.7,606.587,-56.172,14.922,9.855,brick,buff,0,2.461);
 });
 h.level(564.173,-23.438,()=>{
  shell(558.886,569.46,-23.438,32.789,6.196,brick,buff,0,2.461);
  gable(0,0,10.574,32.817,6.196,3.453,brick,buff,roof,trim,.138);
  for(const [x,w] of [[-3.241,1.069],[-1.951,1.069],[1.955,1.069],[3.241,1.069]]){
   for(const y of [1.055,3.95]){
    sash(x,y,w,1.627,trim,.007,2,3,0x68747a);
    box(x,y-.08,.07,w+.16,.09,.16,limestone);
    box(x,y+1.65,.05,w+.14,.11,.13,0xd8cbb4);
   }
  }
  sash(0,6.736,1.267,.861,trim,.011,3,2,0x4a5b68);
  box(0,.029,.022,10.531,.696,.121,0xcfbfa1);
  box(0,5.973,.026,10.713,.174,.268,trim);
  for(const x of [-4.981,4.981])box(x,.031,.098,.654,6.208,.513,0xf4efe0,buff,2.398);
  for(const side of [-1,1]){
   at(564.173+side*5.287,-39.832,side*PI/2);
   for(const j of [-13,-8.79,-4.577,-.36,3.852,8.067,12.278]){
    for(const y of [1.079,3.948])sash(j,y,2.133,1.628,trim,0,4,3,0x61727c);
   }
   box(0,5.98,.03,32.878,.19,.243,trim);
  }
 });
 // Split clerestory and the lower screen of the atrium.
 h.level(574.941,-40.118,()=>{
  shell(569.441,580.441,-40.118,16.226,7.149,brick,buff,0,2.415);
  gable(0,0,10.982,16.161,7.149,2.732,brick,buff,0x687378,0xd9d3c3,.161);
  for(const s of [-1,1]){
   sash(s*4.059,.426,2.415,6.29,0x9eabae,.019,3,7,0x566f80);
   box(s*2.698,.044,.036,.268,6.885,.211,trim);
   door(s*.618,.259,.11,1.196,2.274,0x52616a,'glazing',.815);
   box(s*1.58,1.98,.16,.11,.26,.13,0x2c3233);
   wall(s*1.58,2.02,.23,.065,.15,0xffe4ad);
  }
  box(0,-.179,.21,2.781,.437,.566,limestone);
  box(0,2.545,.098,5.271,1.106,.281,0xeadcc6);
  sash(0,3.778,5.031,3.696,0x9fa9ab,.266,6,5,0x718794);
  box(0,2.482,.521,5.45,.128,1.064,0xa9a398);
 });

 // A lighter portico and slightly raised central parapet distinguish the
 // older school entrance from the courtyard doors.
 h.level(589.659,-17.98,()=>{
  shell(580.352,598.966,-22.62,33.641,10.917,brick,buff,0,2.4);
  box(0,10.894,-16.817,18.638,.126,33.665,0x767370);
  box(0,10.365,.063,18.697,.196,.392,0xe3d6ba);
  box(0,10.532,.008,18.673,.806,.291,brick,buff,2.4);
  box(0,11.286,.015,18.727,.154,.463,limestone);
  box(0,10.438,.019,6.393,1.522,.677,brick,buff,2.433);
  box(0,11.902,.036,6.511,.197,.74,limestone);
  box(0,.083,.144,18.612,1.188,.371,limestone);
  for(const s of [-1,1]){
   for(const x of [3.498,8.871]){
    box(s*x,.061,.11,.613,10.365,.381,brick,buff,2.406);
    box(s*x,10.274,.138,.831,.204,.462,limestone);
   }
   for(const y of [1.772,6.257]){
    for(const x of [4.618,6,7.382])sash(s*x,y,1.225,2.704,trim,.031,3,4,0x687b87);
    box(s*6.011,y-.132,.067,4.499,.147,.349,limestone);
    box(s*6.011,y+2.786,.066,4.441,.193,.298,0xdacdb4);
   }
   box(s*2.423,1.157,.803,.712,5.511,1.307,0xe4d8bf);
   box(s*2.423,1.156,.831,.951,.418,1.469,0xc6b9a6);
   box(s*2.423,6.444,.892,.928,.293,1.622,limestone);
   door(s*.721,1.312,.415,1.357,2.773,0x594938,'glazing',.582);
   sash(s*.841,7.675,1.483,1.745,trim,.056,3,3);
  }
  box(0,6.622,.688,6.247,.448,2.066,0xede4d3);
  box(0,7.049,.726,6.463,.154,2.157,0xb4a797);
  box(0,4.105,.473,4.173,2.523,.437,0xd0c4ae);
  e.arc(0,4.094,.742,1.491,.162,trim,0x4d5c63);
  box(0,.039,1.133,6.359,1.251,2.583,0xcdc3af,'concrete',1.842);
  stair(0,4.64,.139,7,5.5,.32,.165);
  for(const s of [-1,1]){
   box(s*3.084,.084,3.551,.709,1.376,2.351,brick,buff,2.387);
   box(s*3.084,1.441,3.536,.803,.113,2.489,limestone);
   pole(s*3.088,1.528,4.162,.143,.401,0x2d3736,.069,6);
   pole(s*3.088,1.904,4.162,.121,.237,0xf1e8cd,.237,7);
   pole(s*3.088,2.14,4.162,.231,.23,0xf1e8cd,.109,7);
   pole(s*3.088,2.35,4.162,.19,.168,0x263532,.04,6);
  }
  for(const s of [-1,1]){
   at(589.659+9.307*s,-39.441,PI*s/2);
   for(const x of [-14,-9.331,-4.662,.007,4.675,9.343,14.011]){
    for(const y of [1.781,6.274])sash(x,y,2.758,2.653,trim,0,4,4,0x6b777e);
   }
   box(0,10.895,.031,33.702,.44,.267,brick,buff,2.4);
   box(0,11.288,.013,33.78,.153,.399,limestone);
  }
 });
 // The school grounds are visible through the fence from the public walk.
 // They do not extend the walkable area.
 apron(587.958,591.377,-19.837,-9.545,0xb6907d,'masonry');
 apron(573.188,576.499,-41.039,-9.545,0xd4c9b9,'concrete');
 railFence(558.308,573.082,-10.144,1.169);
 railFence(576.635,587.823,-10.144,1.169);
 railFence(591.487,608.106,-10.144,1.169);
 hedge(580.73,586.065,-20.414,.883,.941);
 hedge(593.26,598.637,-20.419,.968,.948);
 hedge(559.078,569.712,-21.361,1.257,1.23);
 for(const [x,z] of [[560.496,-15.429],[582.401,-18.369],[597.814,-18.929]]){
  at();
  pole(x,.075,z,.077,2.749,0x664b37,.042,6);
  for(let j=0;j<6;j++){
   const a=2*PI*j/6;
   plant(x+.841*cos(a),z+.86*sin(a),2.723+j*.057,1.171,x>590?0x9b5141:0x839756,8);
  }
  plant(x,z,3.673,1.21,x>590?0x8b493f:0x6f9854,11);
  h.shadow(x,.104,z,4.284,3.47);
 }
}
