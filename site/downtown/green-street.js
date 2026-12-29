// Green Street and the John Street corner. The house at 30 and
// First Baptist share a tax lot but face different streets.
// See evidence/west-returns.md for review positions and source ages.
import {bayardFrontage} from './bayard-lane.js';

const {PI,cos,sin,hypot}=Math;
const trim=0xf8f5ea,cream=0xe8dfce,iron=0x2c3130,slate=0x575b60;
const ash=0xbcb4a9,white=0xfcf9f1,glass=0x505d61;

// The two houses just north on John share the simple porch kit.
export {light,door,hip,steps};

// A simple one-over-one light with its meeting rail. Sills and hoods
// project only at the front, where seen at eye level from Green.
function light({box,wall},u,y,w,t,f=0,shutters=false,hood=false){
 wall(u,y-.068,f+.018,w+.179,t+.174,trim);
 wall(u,y,f+.036,w,t,glass,'lite');
 wall(u,y+t/2,f+.048,w,.057,trim);
 if(shutters)for(let k of [-1,1]){
  wall(u+k*(w/2+.322),y-.054,f+.039,.403,t+.132,iron,'Bayard louvers')
 }
 if(hood){
  box(u,y+t+.104,f+.057,w+.438,.124,.262,trim);
  box(u,y-.136,f+.041,w+.361,.102,.236,trim)
 }
}

function door({wall,box},u,y,f,tint,width=.981){
 box(u,y,f+.033,width+.253,2.276,.149,white);
 wall(u,y+.023,f+.118,width,2.147,tint);
 wall(u,y+1.119,f+.13,width-.159,.866,0x536266,'lite');
 for(let k of [-1,1]){
  box(u+k*.224*width,y+.21,f+.125,width*.294,.746,.045,tint)
 }
 wall(u,y+.04,f+.132,width-.06,.11,0xa88c55);
 box(u+width*.371,y+.987,f+.151,.081,.085,.083,0xa88c55)
}

function hip({box,quad,xyz,slates},u,f,w,d,base,top,tint=slate){
 box(u,base-.141,f-d/2,w,.142,d,trim);
 const a=w/2,b=d/2,r=Math.min(a,b);
 for(const s of [-1,1]){
  const p=(x,t,z)=>xyz(u+x,t,f-b+z);
  const w2=w/1.864,d2=d/1.864,r2=r/1.864,t=hypot(r,top-base)/1.864;
  for(const [v,j,span,side] of [[a,b,w2,false],[b,a,d2,true]]){
   const q=(k,y,z)=>side?p(z,y,k):p(k,y,z);
   quad(q(-v,base,s*j),q(v,base,s*j),q(v-r,top,s*(j-r)),q(r-v,top,s*(j-r)),
    tint,slates,1,1,1,[0,0,span,0,span-r2,t,r2,t])
  }
 }
}

// These small private stoops stop behind the sidewalk. Where the front
// steps are close to the curb the glazed porch sits within the footprint.
function steps(h,u,f,w,y,n,walk,rail=false){
 const {floor,wall,box,quad,xyz}=h;
 const run=.287,depth=run*n,rise=(y-.143)/n,base=-.113;
 wall(u,base,f,w,y-base,ash);
 for(let i=0;i<n;i++){
  const t=y-i*rise,b=i===n-1?base:t-rise,v=f+i*run;
  floor(u,t,v+run/2,w,run,0xd8cdba,'concrete',1,.191);
  wall(u,b,v+run,w,t-b,ash);
  // Each tread needs a full side down to grade. A single diagonal
  // between the landings left triangular holes below the nosings.
  for(const k of [-1,1]){
   const x=u+k*w/2;
   quad(xyz(x,base,v),xyz(x,t,v),xyz(x,t,v+run),xyz(x,base,v+run),ash)
  }
 }
 if(rail)for(const k of [-1,1]){
  const x=u+k*(w/2-.026),a=f+run/2,b=f+depth-run/2;
  for(let j=0;j<n;j++)box(x,y-j*rise,a+j*run,.036,.875,.036,iron);
  // Join the first and last post centers, one half tread in from
  // each end. This keeps every upright touching the sloped bar.
  for(const v of [.117,.851]){
   const top=y+v,end=top-(n-1)*rise;
   const section=(t,z)=>[xyz(x-.021,t,z),xyz(x+.021,t,z),
    xyz(x+.021,t+.051,z),xyz(x-.021,t+.051,z)];
   const near=section(top,a),far=section(end,b);
   quad(...near,iron);quad(...far,iron);
   for(let j=0;j<4;j++){
    const m=(j+1)%4;
    quad(near[j],near[m],far[m],far[j],iron)
   }
  }
 }
 if(walk>f+depth){
  const d=walk-f-depth;
  box(u,base,f+depth+d/2,w*.869,.129-base,d+.111,0xd8d1bf,'concrete',1.869)
 }
}

// From the east the dark cheek of the single dormer runs back into
// the hip. The shallow cap projects past the cheek and window on three
// sides. Its rear edge disappears into the slope above the sill.
function frontDormer({box,sash,slates}){
 box(0,7.132,-1.729,1.527,1.576,2.012,slate,slates,1.364);
 box(0,7.235,-.699,1.529,1.468,.067,trim);
 sash(0,7.383,.916,1.192,-.671,{cols:2,rows:2,bar:.046,col:white,sill:false,depth:.065});
 box(0,7.282,-.632,1.242,.087,.218,white);
 box(0,8.696,-1.834,1.867,.172,2.547,white);
 box(0,8.864,-1.813,2.021,.159,2.642,trim);
 box(0,9.019,-1.809,2.056,.043,2.681,slate,slates,1.666)
}

// Turned balusters occupy the outer two bays and wrap to the wall.
// Keep the center bay open between the two columns at the stair.
function verandaRail({box,pole},u,f,w,n){
 box(u,1.011,f,w,.054,.081,trim);
 box(u,1.668,f,w,.065,.1,white);
 for(let i=0;i<n;i++){
  const x=u+w*((i+.5)/n-.5);
  pole(x,1.058,f,.045,.103,white,.044,4);
  pole(x,1.161,f,.044,.249,white,.018,4);
  pole(x,1.41,f,.018,.153,white,.041,4);
  pole(x,1.563,f,.041,.106,white,.041,4)
 }
}

const landing=.939,edge=1.715,run=.316,span=1.846;
function verandaSteps({box,quad,xyz,pole}){
 const rise=(landing-.143)/4,front=edge+3*run;
 for(let i=0;i<3;i++){
  const y=landing-(i+1)*rise;
  box(0,.037,edge+(i+.5)*run,span,y-.037,run,0xc6c3bd,'concrete',1.141)
 }
 // Extend the plain approach to the existing sidewalk. The modeled
 // street section leaves more space here than the oblique view does.
 box(0,.036,(front+5.318)/2,span,.107,5.318-front,0xded9ce,'concrete',1.785);
 // Slender scroll ends project beyond the pair of front uprights.
 for(const s of [-1,1]){
  const x=s*.809,b=edge-.093;
  for(let i=0;i<4;i++)pole(x,landing-i*rise,b+i*run,.018,.861,iron,.018,6);
  const p=(side,y,z)=>xyz(x+side*.021,y,z);
  let prev;
  function section(y,z,dy,dz){
   const next=[p(-1,y+dy,z+dz),p(1,y+dy,z+dz),p(1,y-dy,z-dz),p(-1,y-dy,z-dz)];
   if(prev)for(let j=0;j<4;j++){
    const k=(j+1)%4;
    quad(prev[j],prev[k],next[k],next[j],iron)
   }
   else quad(...next,iron);
   prev=next
  }
  const a=Math.atan2(rise,run);
  section(landing+.861,b,.019*cos(a),.019*sin(a));
  const y=landing-3*rise+.861,z=b+3*run;
  for(let i=0;i<=9;i++){
   const t=a+i*PI/6,r=.084-i*.004;
   section(y+r*cos(t)-.084*cos(a),z+r*sin(t)-.084*sin(a),.019*cos(t),.019*sin(t))
  }
  quad(...prev,iron)
 }
}

// Four separate bushes against the lattice, with open ground between
// them. Use a fixed set of leaf cards to leave the canopy seed intact.
function verandaGarden({box,privet,xyz,quad}){
 for(const s of [-1,1]){
  box(s*2.557,.036,3.392,3.245,.041,3.425,0x785842,'Shopping garden gravel',.614);
  for(const [x,r] of [[1.721,.675],[3.29,.789]]){
   const u=x*s,f=2.647+.1*s;
   privet(u,.075,f,r*1.019,r*.894,r*1.052);
   for(let i=0;i<14;i++){
    const a=i*2.411+s*x,dx=r*cos(a),df=r*sin(a),radius=i<7?.237:.553;
    const p=(d,y)=>xyz(u+d*dx-radius*df,y*r+.075,f+d*df+radius*dx);
    const w=i<7?.992:.713,top=i<7?1.319:1.154;
    quad(p(-w,-.13),p(w,-.13),p(w,top),p(-w,top),0x99b77b,'leaves'+(i%4),1,1,.52)
   }
  }
 }
}

function veranda(h,{set,column}){
 const {box,pole}=h;
 const end=3.791,middle=1.059,f=1.486;
 box(0,.03,.821,7.867,.193,1.655,0x9a9996);
 box(0,.215,.821,7.853,.418,1.664,white,'Bank porch lattice',.557);
 box(0,.626,.851,7.982,landing-.626,edge+.013,0xb1b2ae);
 hip(h,0,1.832,8.356,3.732,3.629,4.113,slate);
 for(const s of [-1,1]){
  set();
  for(const x of [end,middle])column(x*s,f,landing,3.491,.105);
  pole(s*3.978,.027,1.527,.045,3.472,trim);
  verandaRail(h,s*(end+middle)/2,f,end-middle-.164,14);
  set(s*end,.706,s*PI/2);
  verandaRail(h,0,0,1.423,8)
 }
 set();
 verandaSteps(h);
 verandaGarden(h)
}

function foursquare(h){
 const {at,box,sash,floor}=h;
 const g=bayardFrontage(h,-143.397,-338.879,PI-.0804);
 const {set,block}=g;
 block(0,0,9.752,9.624,6.628,0xc6c5c1,h.limewash,2.078,.889);
 block(-2.176,-9.511,2.933,1.429,3.251,cream,h.limewash,2.033,.577);
 set();
 hip(h,0,.279,10.326,10.182,6.655,10.242);
 frontDormer(h);
 box(-2.973,6.791,-7.328,.658,2.652,.658,0xdca990,'redbrick',1.884);
 box(-2.973,9.438,-7.328,.761,.168,.761,0xb77d60,'brickwork',1.88);
 for(let j of [-1,0,1])light(h,j*2.253,4.503,.872,1.524);
 for(let k of [-1,1])light(h,k*2.253,1.773,.869,1.559,0,false,true);
 door(h,0,landing,.018,white,.944);
 veranda(h,g);
 // Pale gravel along the visible part of the gap to the east.
 floor(-6.013,.062,-.639,2.247,11.294,0xd8d9db,'Shopping garden gravel',2.341,11.768);
 // Two windows per floor on each side. The eastern pair is visible
 // in the gap to 28. The western spacing is inferred from that side.
 for(let k of [-1,1]){
  for(const f of [-1.873,-6.384]){
   set(k*4.876,f,k*PI/2);
   for(const y of [1.732,4.503])sash(0,y,.871,1.531,0,{cols:1,rows:2,col:trim})
  }
 }
 set(0,-9.625,PI);
 for(let j of [-1,0,1]){
  light(h,j*3.023,4.413,1.106,1.641);
  if(j!==1)light(h,j*3.023,1.463,1.159,1.841)
 }
 at()
}

// Both sides of Green have an enclosed porch with delicate radial
// glazing. The brown frame belongs on the south side, opposite 33.
function enclosed(h,g,w,bottom,f,caseTint,doorSide,reach){
 const {box,wall,fanlight}=h;
 g.set();
 box(0,.027,f-1.08,w,bottom-.027,2.181,ash,'masonry',1.71);
 box(0,bottom,f-1.074,w,2.426,2.151,caseTint);
 const dw=1.181,u=doorSide*(w/2-dw/2-.218);
 door(h,u,bottom,f+.101,trim,.948);
 const pane=(x,y,z,span)=>{
  wall(x,y-.138,z,span+.14,1.364,trim);
  wall(x,y-.071,z+.014,span,1.263,0x525e63,'lite');
  for(let j=1;j<=2;j++)wall(x+span*(j/3-.5),y-.08,z+.032,.042,1.27,white);
  fanlight(x,y+1.246,z+.029,span/2,.36,trim,7,0x667479)
 };
 const span=(w-dw-.643)/2;
 for(let k of [-1,1])pane(-doorSide*dw/2+k*span/2,bottom+.614,f+.079,span-.175);
 for(let k of [-1,1]){
  g.set(k*w/2,f-1.048,k*PI/2);
  pane(0,bottom+.614,.049,1.729)
 }
 g.set();
 box(0,bottom+2.387,f-1.021,w+.261,.149,2.433,trim);
 h.quad(h.xyz(-w/2-.187,bottom+2.536,f+.293),h.xyz(w/2+.187,bottom+2.536,f+.293),
  h.xyz(w/2+.187,bottom+2.932,f-2.387),h.xyz(-w/2-.187,bottom+2.932,f-2.387),
  slate,h.slates,w/1.977,1.231);
 steps(h,u,f+.247,1.373,bottom,3,reach)
}

function twentyEight(h){
 const g=bayardFrontage(h,-132.485,-338.719,PI-.0681);
 const {set,block}=g;
 block(0,0,7.468,15.637,6.226,0xe9ddc5);
 hip(h,0,.329,7.998,16.182,6.261,7.81);
 for(let j of [-1,0,1])light(h,j*2.294,4.391,.957,1.418,0,false,true);
 enclosed(h,g,7.283,.716,1.914,0x685044,1,5.045);
 for(let k of [-1,1]){
  set(k*3.734,-7.401,k*PI/2);
  for(let j of [-2,-1,0,1,2]){
   light(h,j*2.926,1.139,1.071,1.624);
   light(h,j*2.926,4.181,1.071,1.584)
  }
 }
 set(0,-15.638,PI);
 for(let i of [-1,0,1])for(let y of [1.172,4.27])light(h,i*2.283,y,1.021,1.527);
 h.at()
}

function thirtyThree(h){
 const g=bayardFrontage(h,-148.554,-356.588,-.08);
 const {set,block,lateral}=g;
 const siding=0xc2c4be;
 block(0,-1.993,5.878,7.723,5.673,siding);
 lateral(0,-1.992,5.878,4.886,5.673,6.855,siding);
 block(0,-9.574,5.746,2.468,2.876,siding);
 set();
 h.box(2.588,5.439,-4.082,.666,2.008,.782,0xd7caba,'stucco',1.866);
 h.box(2.588,7.443,-4.082,.81,.163,.897,cream);
 for(let x of [-.948,1.513])light(h,x,3.809,1.069,1.439,-1.993,false,true);
 enclosed(h,g,5.733,.641,.024,white,-1,2.302);
 for(let k of [-1,1]){
  set(k*2.946,-5.787,k*PI/2);
  for(let x of [-2.418,0,2.418])for(let y of [1.118,3.992])light(h,x,y,.861,1.263)
 }
 h.at()
}

function thirtyOne(h){
 const g=bayardFrontage(h,-140.594,-356.427,-.0826);
 const {set,block,lateral,gable}=g;
 block(0,0,8.289,12.037,6.309,white);
 lateral(0,-.302,8.289,11.744,6.297,9.764,white);
 gable(0,.034,8.286,5.984,6.286,9.784,white);
 set();
 for(let k of [-1,1])light(h,k*.488,6.618,.844,1.334,.056);
 for(let j of [-1,0,1]){
  const u=j*2.557;
  light(h,u,4.264,1.11,1.541,0,false,true);
  if(j!==-1)light(h,u,1.452,1.152,1.644,0,false,true)
 }
 const x=-2.878,y=1.009;
 door(h,x,y,.061,iron,1.033);
 h.box(x+.78,y+1.68,.11,.13,.3,.13,iron);
 h.wall(x+.78,y+1.74,.185,.08,.18,0xffe4a8);
 h.box(x,.035,.376,1.883,y-.036,.854,0xb3aca2);
 hip(h,x,1.222,2.062,2.116,3.665,4.272,iron);
 for(let k of [-1,1])h.box(x+k*.813,y,.651,.113,2.59,.121,trim);
 steps(h,x,.799,1.631,y,5,2.621,true);
 for(let k of [-1,1]){
  set(k*4.145,-5.772,k*PI/2);
  for(let j of [-1,0,1]){
   const u=j*3.671;
   light(h,u,4.208,1.069,1.541);
   if(j!==k)light(h,u,1.433,1.067,1.644)
  }
 }
 h.at()
}

function twentyNine(h){
 const g=bayardFrontage(h,-130.393,-355.536,-.09);
 const {set,block,lateral,gable}=g;
 const blue=0x545f65,w=7.593;
 block(0,-1.396,w,20.532,6.011,blue);
 gable(0,-1.396,w,20.537,5.994,7.959,blue);
 lateral(0,-6.421,w+.038,7.541,5.85,8.253,blue);
 set();
 // A later view directly opposite 29 shows a full white porch.
 for(let j of [-1,0,1]){
  const x=j*2.372;
  h.wall(x,3.862,-1.372,1.321,1.802,trim);
  h.wall(x,3.974,-1.351,1.123,1.592,iron);
  for(let i=0;i<2;i++)h.wall(x,4.041+i*.758,-1.332,1.001,.697,glass,'lite');
  for(let k of [-1,1])h.sash(x+k*.411,.908,.621,1.893,-1.386,
   {cols:2,rows:4,col:trim,sill:false,tone:glass});
 }
 h.box(0,.057,-.39,w,.511,2.014,ash);
 h.box(0,.535,-.39,w+.085,.086,2.066,trim);
 hip(h,0,.914,w+.167,4.367,3.276,3.716);
 for(let x of [-3.518,-1.165,1.165,3.518])h.box(x,.611,.399,.152,2.555,.152,white);
 for(let k of [-1,1])g.rail(k*2.302,.397,.611,2.242,.783);
 steps(h,0,.636,1.87,.62,3,2.041);
 for(let k of [-1,1]){
  set(k*w/2,-10.946,k*PI/2);
  for(let i=-3;i<=3;i++){
   const x=i*2.931;
   light(h,x,3.887,1.002,1.442);
   if(k===1&&i===1)door(h,x,.755,.044,iron);
   else light(h,x,1.144,1.002,1.506)
  }
 }
 set(0,-21.934,PI);
 for(let i of [-1,1])for(let y of [1.122,3.956])light(h,i*1.781,y,1.031,1.494);
 h.at()
}

// Three openings in the low west porch of 123 John. From Green the
// nearer opening is the south end. Both flights turn along the house.
function john(h){
 const {set,block,lateral}=bayardFrontage(h,-161.797,-373.554,-PI/2-.067);
 const pale=0xd1dcdf;
 block(2.842,0,14.732,8.649,6.052,pale,h.boards,1.59,.541);
 lateral(2.842,0,14.732,8.649,6.047,8.042,pale);
 block(-7.213,-.477,5.934,8.157,5.341,pale,h.boards,1.59,.581);
 lateral(-7.213,-.444,5.934,8.14,5.326,6.911,pale);
 set();
 for(const [i,x] of [-7.344,-2.803,.019,2.82,5.563,8.702].entries()){
  const low=x< -5,f=low?-.477:0;
  light(h,x,low?3.291:3.861,1.114,1.417,f);
  if(i===3)door(h,x,.577,f+.047,iron);
  else light(h,x,1.104,1.082,1.555,f)
 }
 set(10.209,-4.324,PI/2);
 for(const x of [-2.747,0,2.747])for(const y of [1.084,3.864])light(h,x,y,1.133,1.553);
 set(-10.182,-4.511,-PI/2);
 for(let k of [-1,1])for(let y of [1.161,3.432])light(h,k*2.251,y,.976,1.368);
 set();
 johnPorch(h,set);
 h.at()
}

function johnPorch(h,set){
 const {box,privet,pole,quad,xyz}=h;
 const pitch=2.631,pier=.397,half=(pitch*3+pier)/2,deck=.577,green=0x476957;
 const front=2.741,back=2.291;
 box(0,-.113,1.366,half*2,.574,2.768,ash);
 box(0,.461,1.373,half*2+.055,deck-.461,2.797,green);
 box(0,3.065,1.346,half*2,.568,2.789,white,h.limewash,2.12);
 box(0,3.558,1.385,half*2+.293,.122,2.912,trim);
 for(const k of [-1.5,-.5,.5,1.5]){
  box(k*pitch,deck,(front+back)/2,pier,3.065-deck,front-back,white,h.limewash,2.12)
 }
 for(const k of [-1,0,1])johnArch(h,pitch*k,(pitch-pier)/2,back,front,deck);
 // Downpipe at the north end of the parapet.
 pole(-half+.1,-.104,front+.047,.046,3.711,white);
 for(const y of [.846,2.527])box(-half+.1,y,front+.041,.123,.04,.128,ash);
 // The ends open toward the steps. In plan the upper tread shares
 // its whole edge with the deck, with no slit down to the lawn.
 for(const k of [-1,1]){
  const end=half+.0275;
  set(k*end,1.145,k*PI/2);
  steps(h,0,0,1.409,deck,3,0);
  sideHandrail(h,-k*.673,deck);
  set();
  const far=4.385-k*.248;
  const path=k*(end+1.46);
  box(path,-.113,(far+.441)/2,1.238,.243,far-.441,0xd0c6b7,'concrete',1.61);
  for(let j=1;j<5;j++)h.floor(path,.133,.441+j*(far-.441)/5,1.238,.013,0x96887a);
  privet(k*8.209,-.091,3.09,3.781,.881,1.08)
 }
 // A low planted border runs below the fixed ironwork.
 privet(.016,-.091,3.008,7.991,.439,.442);
 // A rounded shrub sits between the south pier and the paving.
 const shrub=(a,b)=>xyz(4.515+.457*cos(a)*cos(b),.354+.492*sin(b),2.72+.457*sin(a)*cos(b));
 for(let i=0;i<16;i++)for(let j=-3;j<3;j++){
  const a=i*PI/8,b=(i+1)*PI/8,v=j*PI/6,t=(j+1)*PI/6;
  quad(shrub(a,v),shrub(b,v),shrub(b,t),shrub(a,t),0xb2c48e,'Green boxwood',.207,.262)
 }
}

function johnArch(h,u,r,back,front,deck){
 const {xyz,quad,box,rake}=h;
 const pt=(a,f,t)=>xyz(u+r*cos(a),t??(2.227+.813*sin(a)),f);
 for(let j=0;j<16;j++){
  const a=j*PI/16,b=(j+1)*PI/16;
  for(const f of [front,back]){
   quad(pt(a,f),pt(b,f),pt(b,f,3.065),pt(a,f,3.065),white,h.limewash,.111,.399)
  }
  quad(pt(a,back),pt(a,front),pt(b,front),pt(b,back),cream)
 }
 // The rails sit between the piers, behind the outer face.
 const f=front-.096,step=2*r/12;
 box(u,deck+.078,f,2*r+.006,.036,.048,iron);
 box(u,deck+.873,f,2*r+.006,.048,.064,iron);
 for(let j=0;j<12;j++){
  const x=u-r+(j+.5)*step;
  box(x,deck+.103,f,.019,.788,.023,iron);
  if(j%2===0)for(const k of [-1,1]){
   const mid=deck+.528,tip=mid+k*.164;
   rake(x,mid,x+step/2,tip,f,.017,iron);
   rake(x+step/2,tip,x+step,mid,f,.017,iron)
  }
 }
}

function sideHandrail(h,x,deck){
 const {box,xyz,quad}=h,run=.287,rise=(deck-.143)/3;
 for(let j=0;j<3;j++)box(x,deck-j*rise,(j+.5)*run,.036,.875,.036,iron);
 const pt=(j,k,v)=>xyz(x+k*.024,deck-j*rise+.851+v,(j+.5)*run);
 for(const k of [-1,1])quad(pt(0,k,0),pt(2,k,0),pt(2,k,.044),pt(0,k,.044),iron);
 for(const v of [0,.044])quad(pt(0,-1,v),pt(0,1,v),pt(2,1,v),pt(2,-1,v),iron);
 for(const j of [0,2])quad(pt(j,-1,0),pt(j,1,0),pt(j,1,.044),pt(j,-1,.044),iron)
}

function trees(h){
 // The broad canopies are visible in the paired street views but the
 // general canopy sample leaves a gap on this side of each road.
 for(let [x,z,t] of [[-139.785,-355.362,16.788],[-57.123,-304.178,17.431],
   [-128.355,-354.035,14.651],[-165.49,-372.38,13.722]]){
  h.tree(x,z,t,1.111);
  h.trunks.push([x,z,t*.018])
 }
 h.at()
}

export function greenStreet(h){
 foursquare(h);
 twentyEight(h);
 thirtyThree(h);
 thirtyOne(h);
 twentyNine(h);
 john(h);
 trees(h)
}
