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
 const {floor,wall,quad,xyz}=h;
 const depth=.287*n;
 for(let i=0;i<n;i++){
  const b=y-(y-.143)*(i+1)/n,t=b+(y-.143)/n;
  floor(u,t,f+.287*(i+.5),w,.29,0xd8cdba,'concrete',1,.191);
  wall(u,b,f+.287*(i+1),w,t-b,ash)
 }
 for(let k of [-1,1]){
  const x=u+k*w/2,p=(y,z)=>xyz(x,y,f+z);
  quad(p(.037,0),p(y,0),p(.143+(y-.143)/n,depth),p(.037,depth),ash);
  if(rail){
   const b=.143+(y-.143)/n;
   for(let v of [.094,.851]){
    quad(p(y+v,0),p(y+v+.051,0),p(b+v+.051,depth),p(b+v,depth),iron)
   }
   for(let j=0;j<n;j++){
    const t=y-j*(y-.143)/n;
    wall(x,t,f+.287*(j+.5),.044,.853,iron)
   }
  }
 }
 if(walk>f+depth){
  const d=walk-f-depth;
  floor(u,.129,f+depth+d/2,w*.869,d+.111,0xd8d1bf,'concrete',1,d/1.869)
 }
}

function foursquare(h){
 const {at,box,wall,pole,boards,slates,xyz,quad}=h;
 const g=bayardFrontage(h,-143.397,-338.879,PI-.0804);
 const {set,block,rail,chimney}=g;
 block(0,0,9.752,9.624,6.794,white,h.limewash,2.078,.932);
 block(-2.176,-9.511,2.933,1.429,3.251,cream,h.limewash,2.033,.577);
 set();
 hip(h,0,.411,10.549,10.424,6.817,9.876);
 // A shallow shed dormer fills the middle of the front roof plane.
 wall(0,6.911,-.763,3.373,1.817,white,boards,2.35,1.271);
 for(const s of [-1,1]){
  const x=s*1.686,p=(y,v)=>xyz(x,y,v);
  quad(p(6.857,-.77),p(8.739,-.77),p(9.211,-4.351),p(6.857,-4.351),cream);
  light(h,s*.579,7.234,.913,1.249,-.763)
 }
 quad(xyz(-1.851,8.794,-.574),xyz(1.851,8.794,-.574),
  xyz(1.851,9.203,-4.316),xyz(-1.851,9.203,-4.316),slate,slates,2,2);
 box(0,8.678,-.613,3.671,.116,.179,trim);
 chimney(-2.973,-7.328,6.79,9.462,.658);
 for(let j of [-1,0,1])light(h,j*3.006,4.408,1.137,1.619,0,false,true);
 for(let k of [-1,1])light(h,k*2.973,1.447,1.205,1.928,0,false,true);
 door(h,0,.987,.051,trim,1.108);
 // A full veranda with paired white Tuscan columns and two rail panels.
 box(0,.054,1.159,9.504,.928,2.355,0xb6ad9e,'masonry',1.618);
 box(0,.885,1.183,9.684,.121,2.446,trim);
 hip(h,0,2.571,9.897,4.851,3.839,4.626,0x555758);
 for(const x of [-4.35,-1.407,1.407,4.35]){
  for(let d of [-.165,.165]){
   const a=x+d;
   pole(a,1.005,2.064,.124,2.693,white,.106,7);
   box(a,1.001,2.064,.297,.119,.291,trim);
   box(a,3.558,2.064,.32,.147,.33,trim)
  }
 }
 for(let k of [-1,1]){
  set();
  rail(k*2.88,2.103,1.011,2.557,.863);
  set(k*4.499,1.045,k*PI/2);
  rail(0,.022,1.011,1.992,.863)
 }
 set();
 steps(h,0,2.362,2.216,1.006,5,5.36,true);
 for(let k of [-1,1]){
  set(k*4.876,-4.844,k*PI/2);
  for(let i=0;i<4;i++){
   const x=(i-1.5)*2.156;
   light(h,x,1.37,1.059,1.882);
   light(h,x,4.388,1.059,1.719)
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

// Low arcade on the long west elevation of the house facing John.
function john(h){
 const {at,box,xyz,quad,privet}=h;
 const g=bayardFrontage(h,-161.797,-373.554,-PI/2-.067);
 const {set,block,lateral}=g;
 const pale=0xd1dcdf;
 block(2.842,0,14.732,8.649,6.052,pale,h.limewash,2.116,.541);
 lateral(2.842,0,14.732,8.649,6.047,8.042,pale);
 block(-7.213,-.477,5.934,8.157,5.341,pale,h.limewash,2.11,.581);
 lateral(-7.213,-.444,5.934,8.14,5.326,6.911,pale);
 set();
 for(const [i,x] of [-7.344,-2.803,.019,2.82,5.563,8.702].entries()){
  const low=x< -5,f=low?-.477:0;
  light(h,x,low?3.291:3.861,1.114,1.417,f);
  if(i===2)door(h,x,.498,f+.047,iron);
  else light(h,x,1.104,1.082,1.555,f)
 }
 set(10.209,-4.324,PI/2);
 for(const x of [-2.747,0,2.747])for(const y of [1.084,3.864])light(h,x,y,1.133,1.553);
 set(-10.182,-4.511,-PI/2);
 for(let k of [-1,1])for(let y of [1.161,3.432])light(h,k*2.251,y,.976,1.368);
 set();
 const center=1.399,r=.978;
 box(center,.02,1.366,5.502,.473,2.749,ash);
 box(center,3.044,1.346,5.507,.621,2.787,white,h.limewash,2.116);
 box(center,3.513,1.412,5.893,.161,2.909,trim);
 for(let i of [-1,0,1])box(center+i*2.441,.486,2.479,.485,2.567,.529,white,h.limewash,2.116);
 for(let k of [-1,1]){
  const u=center+k*1.221;
  for(let j=0;j<12;j++){
   const a=j*PI/12,b=(j+1)*PI/12;
   const p=(v,f,h=0)=>xyz(u+r*cos(v),h||2.227+.824*sin(v),f);
   for(let f of [2.216,2.741]){
    quad(p(a,f),p(b,f),p(b,f,3.066),p(a,f,3.066),white,h.limewash,.167,.396)
   }
   quad(p(a,2.216),p(a,2.741),p(b,2.741),p(b,2.216),cream)
  }
 }
 steps(h,.193,2.759,1.436,.498,2,4.397,true);
 for(let i=0;i<12;i++)h.wall(1.666+i*.163,.472,2.755,.031,.935,iron);
 box(2.568,1.389,2.758,1.987,.047,.046,iron);
 privet(-5.763,.044,3.09,8.132,.743,1.08);
 privet(7.332,.044,3.09,5.682,.743,1.08);
 at()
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
