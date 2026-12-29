// Two entrances on the Paul Robeson Place frontage east of Chambers.
// The western promenade is between projecting bays at ground level.
// The eastern one rises under a separate arch to a much higher court.
import {robesonEdge} from './robeson-edge.js';

const {PI,sin,cos,hypot}=Math;
const brick=0xdaa98d,red=0xcea188,ivory=0xf5efe1,stone=0xe3d3bb;
const iron=0x262b2c,ash=0xb8ad9d,roof=0x697174;
const front=x=>-281.072+(x+126.421)*.03507;

// A broad cornice and a single shadow line turn each setback.
function crown({box,wall},u,y,f,w){
 box(u,y-.182,f+.037,w,.217,.359,stone);
 wall(u,y-.286,f+.073,w,.092,0x7d6553);
 box(u,y+.033,f+.046,w+.13,.102,.46,ivory)
}

function gable({xyz,quad,rake,slates},u,y,f,w,h,cream=false){
 const p=(x,t,z=f)=>xyz(u+x,y+t,z);
 const v=w/2.147,t=h/2.147;
 quad(p(-w/2,0),p(w/2,0),p(0,h),p(0,h),cream?ivory:brick,cream?'stucco':'redbrick',
  1,1,1,[0,0,v,0,v/2,t,v/2,t]);
 for(const s of [-1,1]){
  const x=s*(w/2+.139);
  rake(u+x,y-.1,u,y+h+.078,f+.162,.172,ivory);
  quad(p(x,-.037,f+.2),p(0,h+.151,f+.2),p(0,h+.151,f-4.137),p(x,-.037,f-4.137),
   roof,slates,hypot(w/2,h)/1.64,2.159)
 }
}

function dome(g,x,z,t){
 const {at,wall,win,xyz,quad,solids}=g;
 const r=2.883;
 // An octagon has a flat face toward the street. Its pale metal roof
 // curves in four short pitches. Both domes sit below the inland wings.
 const profile=[[.086,r,.579,r,ash],[.579,r,t-.402,r,brick],
  [t-.402,r,t-.263,r+.125,stone],[t-.263,r+.125,t-.071,r+.154,ivory],
  [t-.071,r+.154,t+.727,r-.084,0x959992],[t+.727,r-.084,t+1.611,2.301,0xa3a79c],
  [t+1.611,2.301,t+2.246,1.291,0xaaa99a],[t+2.246,1.291,t+2.435,.002,0xa4a895]];
 for(let k=-4;k<4;k++){
  const a=PI-.041+k*PI/4;
  at(x,z,a);
  const p=(s,y,r)=>xyz(r*s*sin(PI/8),y,r*cos(PI/8));
  for(const [y,d,h,q,c] of profile){
   quad(p(-1,y,d),p(1,y,d),p(1,h,q),p(-1,h,q),c,c===brick?'redbrick':'base',1.017,(h-y)/2.157)
  }
  if(Math.abs(k)>2)continue;
  const f=r*cos(PI/8)+.023;
  for(const y of [1.192,4.527,7.842])win(0,y,f,1.251,1.936);
  wall(0,.537,f,2.262,.158,stone)
 }
 at();
 g.pole(x,t+2.398,z,.126,.357,iron,.033,6);
 solids.push([x-r,z-r,x+r,z+r])
}

function esther(g){
 const {at,face,box,wall,win,shell,privet,floor,streetAsset,entry,steps}=g;
 // The two masonry returns face one another across the narrower walk.
 shell(-144.184,-138.393,-281.837,-274.486,11.446,brick,'redbrick',2.173);
 shell(-138.972,-138.371,-277.61,-270.148,11.454,red,'redbrick',2.177);
 shell(-126.38,-115.328,-280.741,-269.406,10.754,brick,'redbrick',2.155);
 shell(-127.373,-115.526,-269.479,-236.947,11.587,red,'redbrick',2.169);
 for(const [x,z,s,t] of [[-138.341,-258.975,1,11.519],[-127.482,-258.799,-1,11.706]]){
  at(x,z,s*PI/2);
  const w=43.139;
  box(0,.032,-1.216,w,t,2.407,red,'redbrick',2.182);
  crown(g,0,t,.021,w);
  for(let i=-5;i<=5;i++){
   const u=i*3.836,door=(i+6)%3===(s<0?1:2);
   if(door){
    entry(u,.794,.034,false,iron,true);steps(u,.794,.262,1.891,4);
    for(const k of [-1,1]){
     box(u+k*.86,.794+1.82,.10,.14,.28,.12,iron);
     wall(u+k*.86,.794+1.855,.165,.085,.19,0xffe4b3)
    }
   }
   for(const y of [1.341,4.733,8.078]){
    if(y<2&&door)continue;
    if(Math.abs(i)>3)win(u,y,.044,1.287,2.056);
    else{
     wall(u,y-.073,.044,1.425,2.224,ivory);
     wall(u,y,.056,1.287,2.071,0xe1e1dc,g.glass)
    }
   }
  }
 }
 dome(g,-141.302,-281.716,11.789);
 dome(g,-123.384,-280.906,10.929);
 const span=face([-132.841,-279.797],[-133.411,-238.075]);
 floor(0,.065,0,span,2.693,0xdbccaf,'concrete',span/1.959,1.338);
 at(-132.446,-282.203,PI-.063);
 floor(0,.132,1.824,8.672,9.712,0xe1d5bf,'concrete',4.571,4.563);
 for(const k of [-1,1]){
  const u=k<0?-4.391:3.684;
  box(u,.069,.012,.815,2.133,.812,brick,'redbrick',2.133);
  box(u,2.177,.012,.931,.139,.936,stone);
  box(u,2.299,.012,.77,.096,.778,ivory);
  box(k*2.197,.1,1.331,1.655,.434,5.624,ash,'masonry',1.916);
  box(k*2.197,.51,1.331,1.764,.099,5.736,ivory);
  privet(k*2.199,.611,1.458,1.461,.451,5.212);
  floor(k*1.906,.136,-2.716,1.589,4.517,0xe1d5bf,'concrete',1,2.394)
 }
 at();
 for(const [x,z,a] of [[-130.121,-278.115,-PI/2],[-134.792,-278.366,PI/2]]){
  streetAsset('bench',x,z,a,.671)
 }
 // In the distance the path rises to the level of the rear court.
 at(-133.412,-237.772,PI);
 steps(0,3.821,-6.015,3.784,21,.286,true);
 at()
}

// The handling of the two arches is different below their spring lines.
// The vehicle door is recessed but closed. The other soffit continues
// over a wide stair, with open air and the second pair of wings behind.
function opening({box,quad,xyz},w,r,spring,rise,top,depth){
 const jamb=w/2-r,face=spring+rise;
 for(const s of [-1,1]){
  box(s*(r+jamb/2),.027,-depth/2,jamb,face-.022,depth,brick,'redbrick',2.171);
  box(s*(r+.122),.071,.064,.244,spring,.173,stone);
  box(s*(r+.144),spring-.113,.085,.379,.171,.213,ivory)
 }
 box(0,face,-depth/2,w,top-face,depth,brick,'redbrick',2.171);
 const n=20;
 for(let i=0;i<n;i++){
  const a=i*PI/n,b=(i+1)*PI/n;
  const p=(t,q,f)=>xyz((r+q)*cos(t),spring+(rise+q)*sin(t),f);
  const cap=(t,f)=>xyz(r*cos(t),face,f);
  const u=t=>(r*cos(t)+r)/2.171,v=t=>rise*sin(t)/2.171;
  const t=rise/2.171;
  quad(p(a,0,-depth),p(a,0,0),p(b,0,0),p(b,0,-depth),0x9d806c,'brickwork',depth/2.171,.145);
  for(let z of [0,-depth]){
   quad(p(a,0,z),p(b,0,z),cap(b,z),cap(a,z),brick,'redbrick',1,1,1,
    [u(a),v(a),u(b),v(b),u(b),t,u(a),t])
  }
  quad(p(a,0,.143),p(b,0,.143),p(b,.244,.143),p(a,.244,.143),i%2?stone:ivory);
  quad(p(a,0,.143),p(b,0,.143),p(b,0,-.005),p(a,0,-.005),ash)
 }
 box(0,face-.04,.16,.38,.46,.22,ivory);
 box(0,face+.40,.175,.46,.085,.25,stone)
}

function wing(g,u,f){
 const {box,wall,win,entry,steps,rail}=g;
 const w=5.281,top=10.555;
 box(u,.061,f-.91,w,top,1.862,brick,'redbrick',2.182);
 box(u,.064,f+.069,w,.641,.22,ash,'masonry',1.831);
 box(u,.687,f+.156,w,.096,.263,stone);
 entry(u,.802,f+.045,false,iron,true);
 for(const k of [-1,1]){
  box(u+k*.86,.802+1.82,f+.11,.14,.28,.12,iron);
  wall(u+k*.86,.802+1.855,f+.175,.085,.19,0xffe4b3)
 }
 steps(u,.802,f+.312,2.082,4);
 for(let y of [4.04,7.434]){
  for(let k of [-1,0,1])win(u+k*1.015,y,f+.055,.93,2.303);
  box(u,y-.128,f+.253,3.616,.18,.489,stone);
  rail(u,y-.016,f+.513,3.426,.87);
  wall(u,y-.128,f+.511,3.578,.064,ash)
 }
 crown(g,u,top-.443,f+.021,w);
 gable(g,u,top-.067,f+.082,w,2.153)
}

function garage(g){
 const {at,box,wall,win,shell,pole,privet,solids,quad,xyz}=g;
 // The middle part of 494316216 is only three stories high. The first
 // four-storey block begins just west of the stair arch.
 const x=-104.948,z=front(x),w=30.147;
 shell(-120.39,-90.32,-277.222,-265.173,10.518,red,'redbrick',2.147);
 at(x,z,PI-.03508);
 const full=6.731;
 opening(g,full,2.683,2.718,.671,6.891,2.829);
 // Slatted door set behind the stone arch.
 box(0,.033,-2.744,5.379,3.416,.24,0x454744);
 for(let j=0;j<14;j++)wall(0,.176+j*.216,-2.613,5.331,.066,0x535652);
 for(let k=-1;k<=1;k++)wall(k*1.663,.151,-2.591,.036,2.98,iron);
 box(0,3.77,.212,.225,.401,.144,iron);
 pole(0,3.674,.276,.103,.336,0xf5d69c,.171,6);
 pole(0,3.984,.276,.191,.147,iron,.028,6);
 const far=7.048;
 for(let k of [-1,1]){
  const p=(t,f)=>xyz(k*(2.699+t),.121,f);
  quad(p(0,-2.53),p(0,far),p(.374,far),p(.197,-2.53),stone);
  box(k*(w+full)/4,.033,-2.136,(w-full)/2,6.863,4.278,brick,'redbrick',2.171);
  for(const y of [1.128,4.412,7.735]){
   win(k*4.703,y,.051,1.101,1.986);
   for(let i of [-1,1])win(k*(13.137+i*.843),y,.059,1.139,1.927)
  }
  privet(k*4.693,.042,1.028,2.31,.873,1.263);
  privet(k*13.372,.042,1.186,3.105,.862,1.663);
  wing(g,k*8.561,1.006)
 }
 box(0,6.871,-2.134,w,3.642,4.265,ivory,'stucco',2.183);
 box(0,6.86,.027,w,.143,.189,stone);
 for(const y of [4.463,7.766])for(let k of [-1,1])win(k*.883,y,.075,1.184,1.831);
 crown(g,0,10.479,.02,w);
 const p=(t,f)=>xyz(t,.106,f);
 quad(p(-2.754,-2.561),p(2.754,-2.561),p(2.861,far),p(-2.861,far),
  0xa49f92,'concrete',2.516,3.94);
 solids.push([-120.123,z-.427,-89.91,-277.592]);
 at()
}

function oriel(g,x,z,y){
 const {at,box,win,rail,wall,privet}=g;
 at(x,z,PI-.035);
 const w=4.573;
 box(0,.033,-1.054,w,10.93,2.237,red,'redbrick',2.16);
 box(0,10.916,-1.054,w,y-10.916,2.237,ivory,'stucco',2.155);
 box(0,3.54,.733,3.398,7.984,1.437,ivory);
 for(let a of [4.416,8.085]){
  for(let j of [-1,0,1])win(j*.971,a,1.455,.89,2.276);
  box(0,a-.234,1.419,3.492,.171,.293,stone)
 }
 for(const k of [-1,1]){
  win(k*.734,1.005,.081,1.008,2.088);
  win(k*.585,12.097,.081,1.011,2.369);
  const [u,,v]=g.xyz(1.709*k,0,.749);
  at(u,v,PI-.035+k*PI/2);
  for(let a of [4.427,8.095])win(0,a,0,.956,2.273);
  at(x,z,PI-.035)
 }
 box(0,11.439,.755,3.583,.25,1.587,stone);
 box(0,11.689,.771,3.661,.086,1.652,ivory);
 rail(0,11.77,1.568,3.424,.949);
 crown(g,0,y-.054,.036,w);
 gable(g,0,y-.022,.081,w,2.251,true);
 wall(0,y+.388,.092,.755,.674,ash,'Bayard louvers');
 privet(0,.055,1.149,3.928,.871,1.398)
}

function mews(g){
 const {at,box,wall,rail,steps,solids,mark,floor}=g;
 const x=-79.011,z=-277.811;
 at(x,z,PI-.029);
 const width=9.144,depth=7.093,top=8.662;
 opening(g,width,3.438,4.592,1.958,top,depth);
 for(const zc of [-1.6,-3.55,-5.5]){
  box(0,6.44,zc,.26,.09,.26,iron);
  box(0,6.39,zc,.20,.05,.20,0xfff0cc)
 }
 crown(g,0,top,.018,width);
 rail(0,top+.087,.043,width-.165,.979);
 // The daylight opening looks through to the raised promenade.
 // The rise follows the older return grid. The tread count is estimated.
 // Start the rise inside the portal. The upper landing is beyond
 // the back of the bridge so the stairs clear even the low spring line.
 steps(0,4.206,-11.279,6.445,24,.37,true);
 floor(0,.142,2.668,6.641,10.259,0xddd5bd,'concrete',3.524,5.089);
 for(let k of [-1,1]){
  const u=k*4.107;
  box(u,.021,.085,.855,.712,.226,stone);
  box(u,.736,.093,.973,.179,.33,ivory);
  box(u,.885,.033,.789,top-1.232,.165,brick,'redbrick',2.171);
  box(u,top-.437,.096,.926,.291,.281,stone);
  box(u,3.835,.189,.291,.633,.176,iron);
  wall(u,3.924,.282,.221,.411,0xf4e2bd)
 }
 box(-4.034,2.919,.172,.881,.549,.09,stone);
 wall(-4.034,2.951,.227,.82,.491,iron);
 mark('sixHundred',-4.034,3.176,.239,.431,.197);
 mark('mews',-4.034,3.051,.239,.732,.099);
 solids.push([x-width/2,z-.235,x+width/2,z+depth+.182]);
 at()
}

function eastSide(g){
 const {at,box,wall,win,shell,steps,entry,face,quad,xyz,solids,privet,rail}=g;
 // A cream corner rises above each side of Michelle Mews. Their height
 // steps up from the three-storey garage frontage, then drops again as
 // the last wall turns southeast toward Witherspoon Street.
 shell(-90.718,-83.461,-279.337,-264.169,14.573,red,'redbrick',2.248);
 shell(-74.681,-65.878,-276.211,-263.716,14.266,red,'redbrick',2.248);
 for(const [x,z,t,w,bays] of [[-87.086,-279.611,14.469,7.257,[-3.001,3.001]],
   [-70.279,-276.397,14.136,8.803,[-1.287,-3.027]]]){
  at(x,z,PI-.035);
  box(0,10.842,-.453,w,t-10.783,1.279,ivory,'stucco',2.283);
  crown(g,0,t,.157,w);
  for(const u of bays)for(let y of [1.211,4.569,7.841,11.481])win(u,y,.194,x< -75?.79:1.13,2.03)
 }
 oriel(g,-87.064,-279.925,15.491);
 oriel(g,-71.992,-277.003,15.087);
 // Upper returns on either side of the raised terrace are exposed
 // from the approach. The lower part lies behind the arched bridge.
 for(const [x,z,a] of [[-83.461,-270.494,PI/2],[-74.681,-269.906,-PI/2]]){
  at(x,z,a);
  for(let u of [-4.326,-.131,3.841])win(u,11.302,.032,1.116,1.958);
  box(0,14.045,.025,12.57,.159,.261,stone)
 }
 const a=[-65.965,-276.186],b=[-48.774,-266.27],c=[-48.774,-263.336],d=[-66.189,-263.529];
 const p=([x,z],y)=>[x,y,z];
 const cap=14.546;
 for(const [u,v] of [[a,b],[b,c],[c,d]]){
  const width=hypot(v[0]-u[0],v[1]-u[1]);
  quad(p(u,.037),p(v,.037),p(v,10.731),p(u,10.731),brick,'redbrick',width/2.166,4.943,.823);
  quad(p(u,10.731),p(v,10.731),p(v,cap),p(u,cap),ivory,'stucco',width/2.277,1.719)
 }
 quad(p(a,cap),p(b,cap),p(c,cap),p(d,cap),roof);
 const w=face(b,a);
 crown(g,0,cap,.022,w);
 box(0,10.691,.107,w,.23,.318,stone);
 box(0,.029,.034,w,.629,.136,ash,'masonry',1.837);
 for(let j=0;j<5;j++){
  const u=(2-j)*w/5;
  if(!j){
   entry(u,.866,.071,true,0x562d2d,true);
   steps(u,.866,.321,2.224,4)
  }else privet(u,.039,1.044,3.312,.853,1.628);
  for(let y of [1.17,4.524,7.847,11.386]){
   if(!j&&y<4)continue;
   const balcony=(j===1||j===4)&&y>4&&y<11;
   for(let i of [-1,1])win(u+i*.672,y,.022,1.041,balcony?2.347:1.969);
   if(balcony){
    box(u,y-.118,.218,2.91,.172,.493,stone);
    rail(u,y,.442,2.838)
   }
  }
 }
 // Split the collision along the angled wall so its empty northeast
 // corner never reaches the curved public sidewalk.
 for(let i=0;i<7;i++){
  const [x,,z]=xyz(w*(i/7-.5),.037,0);
  const [u,,v]=xyz(w*((i+1)/7-.5),.037,0);
  solids.push([u,v,x,-263.311])
 }
 at()
}

// The inland buildings have broad paired wings and short projecting ends.
// A repeated sash and a continuous upper course suffice at this distance.
// The podium and its paths are scenery, outside the public street surface.
function inland(g){
 const {at,box,floor,wall,face,glass,solids}=g;
 at();
 box(-81.439,.031,-235.563,65.779,4.15,62.13,ash,'masonry',2.47);
 solids.push([-114.329,-266.628,-48.55,-204.498]);
 floor(-79.614,4.21,-235.95,5.334,61.421,0xe0d4bd,'concrete',2.876,30.641);
 for(const [ring,y] of [
  [[[-110.27,-260.21],[-111.61,-207.64],[-84.33,-207.06],[-84.1,-215.94],
    [-88.1,-216.02],[-87.22,-250.57],[-83.21,-250.49],[-82.97,-259.64]],18.627],
  [[[-76.28,-259.6],[-76.5,-250.16],[-72.2,-250.06],[-73,-216.08],
    [-76.88,-216.17],[-77.09,-207.64],[-50,-207.02],[-48.78,-258.96]],19.411]
 ]){
  for(let i=0;i<ring.length;i++){
   const a=ring[i],b=ring[(i+1)%ring.length];
   const w=face(a,b),band=y-3.603;
   wall(0,4.16,0,w,band-4.16,red,'redbrick',w/2.264,(band-4.16)/2.264);
   wall(0,band,0,w,3.603,ivory,'stucco',w/2.08,1.686);
   wall(0,band-.12,.064,w,.219,stone);
   box(0,y-.144,.049,w+.17,.229,.302,stone);
   const n=Math.max(1,Math.round(w/3.466));
   for(let j=0;j<n;j++){
    const u=(j+.5)*w/n-w/2;
    for(const h of [5.158,8.588,11.98,band+.859]){
     wall(u,h-.073,.031,1.746,2.1,ivory);
     wall(u,h,.052,1.593,1.932,0xdddfdb,glass)
    }
   }
  }
  // The top of each stepped plan is the union of two end bars and
  // the longer, narrower bar that joins them.
  const east=ring[0][0]> -82;
  at(east?-63.132:-97.28,east?-233.304:-233.643,east?-.02326:-.0256);
  floor(east?2.067:-2.05,y,0,23.38,52.03,roof);
  for(const k of [-1,1])floor(0,y+.011,k*21.616,27.314,9.108,roof);
  box(0,y,-1.523,15.331,1.651,31.718,roof)
 }
 at()
}

export function promenades(g,wire){
 esther(g);
 garage(g);
 mews(g);
 eastSide(g);
 inland(g);
 robesonEdge(g,wire);
 g.at()
}
