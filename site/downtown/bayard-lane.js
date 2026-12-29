// US 206 north from Nassau. All west-side houses have their own local
// frame with +u north along the frontage and +f out to the road.
// Footprints, LiDAR profiles and field notes in evidence/bayard-lane.md.
import {bayardInn} from './bayard-inn.js';
import {bayardVillas} from './bayard-villas.js';
import {bayardGrounds} from './bayard-grounds.js';
import {bayardStanworth} from './bayard-stanworth.js';

const {PI,sin,cos,hypot}=Math;
const trim=0xf4f0e7,slate=0x535760,iron=0x273236,stone=0xb9ae99;
const red=0xdca990,green=0x293931;

// A common street coordinate frame keeps attached stoops, dormers,
// clapboards and return windows aligned to the measured wall bearing.
export {frontage as bayardFrontage};
function frontage(h,x,z,ang){
 const {at,xyz,wall,quad,box,pole,floor,boards,slates,rake,solids,plant}=h;
 function set(u=0,f=0,turn=0){
  at(x+u*cos(ang)+f*sin(ang),z-u*sin(ang)+f*cos(ang),ang+turn)
 }
 function block(u,f,w,d,top,tint,key=boards,scale=1.482,plinth=.632){
  set();
  const xs=[],zs=[];
  for(const side of [-1,1])for(const v of [f,f-d]){
   const [a,,b]=xyz(u+side*w/2,0,v);
   xs.push(a);zs.push(b)
  }
  solids.push([Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]);
  const bottom=h.levelAt?.()?-.017:.026;
  box(u,bottom,f-d/2,w,plinth-bottom,d,0xa59884,'masonry',1.591);
  box(u,plinth,f-d/2,w,top-plinth,d,tint,key,scale);
  box(u,top-.187,f-d/2,w+.329,.193,d+.305,trim)
 }
 // A front gable has its ridge perpendicular to the road. For the
 // lateral profiles a second, steeper pitch makes a gambrel knee.
 function gable(u,f,w,d,eave,peak,tint,key=boards,tone=slate){
  set(u,f);
  const a=w/2+.302;
  for(const v of [-d,0]){
   const p=(i,y)=>xyz(i,y,v);
   // Give the peak its own centered texture coordinates. Repeating the
   // corner's UV at the apex pulls brick courses off the horizontal.
   const scale=key===boards?1.482:2.091,W=w/scale,H=(peak-eave)/scale;
   quad(p(-w/2,eave),p(w/2,eave),p(0,peak),p(0,peak),tint,key,1,1,.91,
    [0,0,W,0,W/2,H,W/2,H])
  }
  for(const s of [-1,1]){
   quad(xyz(s*a,eave,.317),xyz(0,peak,.317),xyz(0,peak,-d-.312),xyz(s*a,eave,-d-.312),
    tone,slates,hypot(a,peak-eave)/2.12,d/2.12);
   rake(s*a,eave,0,peak,.326,.201,trim)
  }
  set()
 }
 function lateral(u,f,w,d,eave,peak,tint,knee=0,tone=slate){
  set(u,f-d/2);
  for(const s of [-1,1]){
   const a=s*(d/2+.279);
   const points=[[a,eave]];
   if(knee)points.push([a*.714,knee]);
   points.push([0,peak]);
   for(let j=1;j<points.length;j++){
    const [z,y]=points[j-1],[b,t]=points[j];
    const p=(i,Y,Z)=>xyz(i*(w/2+.321),Y,Z);
    quad(p(-1,y,z),p(1,y,z),p(1,t,b),p(-1,t,b),tone,slates,w/2.137,hypot(y-t,z-b)/1.907);
    for(const i of [-1,1]){
     const q=(Y,Z)=>xyz(i*w/2,Y,Z);
     const width=Math.abs(b-z)/1.482;
     quad(q(eave,z),q(eave,b),q(t,b),q(y,z),tint,boards,1,1,.93,
      [0,0,width,0,width,(t-eave)/1.482,0,(y-eave)/1.482]);
     quad(p(i,y,z),p(i,t,b),p(i,t-.159,b),p(i,y-.159,z),trim)
    }
   }
   box(0,eave-.163,a,w+.674,.211,.173,trim)
  }
  set()
 }
 // Shallow sills and a light casing keep distant windows legible.
 // Short returns reuse the Robeson divided-light drawing.
 function window(u,y,w,t,f=0,shutter=0){
  wall(u,y-.073,f+.046,w+.144,t+.146,trim);
  wall(u,y,f+.067,w,t,0xd8d6ca,'Robeson sash');
  wall(u,y-.14,f+.076,w+.327,.091,trim);
  if(shutter)for(let i of [-1,1])wall(u+i*(w/2+.312),y-.058,f+.055,.432,t+.141,shutter)
 }
 function ends(u,f,w,d,count,ys,shutter=0){
  for(const k of [-1,1]){
   set(u+k*w/2,f-d/2,k*PI/2);
   for(let j=0;j<count;j++)for(const y of ys){
    window(d*((j+.5)/count-.5),y,1.063,1.718,0,shutter)
   }
  }
  set()
 }
 function chimney(u,f,b,t,w=.849){
  box(u,b,f,w,t-b,1.127,red,'redbrick',1.884);
  box(u,t,f,w+.147,.183,1.239,0xb77d60,'brickwork',1.88);
  box(u,t+.178,f,w+.059,.091,1.148,0x9a7465)
 }
 function column(u,f,y,t,r=.142){
  pole(u,y,f,r,t-y,trim,r*.851,8);
  box(u,y,f,r*2.517,.156,r*2.517,trim);
  box(u,t-.156,f,r*2.816,.166,r*2.816,trim)
 }
 function door(u,y,f,w=1.337,t=2.397,tint=green){
  box(u,y-.036,f+.041,w+.312,t+.515,.169,trim);
  wall(u,y,f+.141,w,t,tint);
  wall(u,y+t+.081,f+.156,w,.282,0x4f5551,'lite');
  for(const a of [-1,0,1])wall(u+a*w/4,y+t+.081,f+.179,.028,.282,trim);
  for(const s of [-1,1]){
   const x=u+s*w*.242;
   wall(x,y+.157,f+.162,w*.391,t*.297,0x272c2c);
   wall(x,y+t*.443,f+.164,w*.378,t*.503,0x636962,'lite')
  }
  wall(u,y+.02,f+.155,w-.08,.12,0xb99f6b);
  box(u+w*.289,y+.988,f+.182,.054,.239,.061,0xb99f6b);
  box(u+w*.5+.26,y+t*.75,f+.1,.13,.3,.13,iron);
  wall(u+w*.5+.26,y+t*.75+.06,f+.175,.08,.18,0xffe4a8)
 }
 function rail(u,f,y,w,t=.847){
  for(const b of [y+.097,y+t]){
   box(u,b,f,w,.069,.082,trim)
  }
  const n=Math.ceil(w/.171);
  for(let j=0;j<n;j++)wall(u+w*((j+.5)/n-.5),y+.138,f,.046,t-.137,trim)
 }
 function stoop(u,f,w,y,n,reach,key='concrete',tint=0xcdc3ae){
  const run=.306;
  for(let j=0;j<n;j++){
   const top=y-(j+1)*(y-.138)/(n+1);
   box(u,.029,f+(j+.5)*run,w,top-.029,run+.005,tint,key,1.84)
  }
  const from=f+n*run;
  if(reach>from)floor(u,.117,(reach+from)/2,w*.819,reach-from+.269,tint,key,1.719,(reach-from)/1.825)
 }
 function hedge(u,f,w,height,bush,tint=0x76904d){
  const n=Math.max(1,Math.ceil(w/(bush*1.233)));
  for(let j=0;j<n;j++){
   const [x,,z]=xyz(u+w*((j+.5)/n-.5),0,f);
   plant(x,z,height+.093*sin(j*1.873),bush,tint,7)
  }
 }
 return {set,block,gable,lateral,window,ends,chimney,column,door,rail,stoop,hedge}
}

// The sanctuary faces the lane. The low flat roof behind it and tall
// narrow peak at the front stand out in the 1 m return grid.
function sanctuary(h){
 const {box,quad,xyz,pole,wall,sash,lantern}=h;
 // The low annex follows the mapped rear corners. The peak of the nave
 // and the small high returns on its tower sit about one grid cell north
 // of the mapped front midpoint.
 const ann=frontage(h,-465.924,-90.697,1.68446);
 ann.block(-.047,-12.517,19.854,15.943,3.598,0xd5ad96,'redbrick',2.183,.283);
 box(-.047,3.578,-20.49,20.13,.106,16.146,slate);
 ann.ends(-.047,-12.517,19.854,15.943,4,[.883]);
 const {set,block,gable,window,chimney}=frontage(h,-465.236,-91.804,1.68446);
 const entry=.537;
 block(0,.673,14.424,17.041,5.196,red,'redbrick',2.091,entry);
 gable(0,.673,14.424,17.041,5.19,9.917,red,'redbrick');
 chimney(-4.278,-14.038,6.211,11.168);
 // White belfry beneath a small octagonal spire.
 box(0,8.969,.053,2.159,3.917,2.158,trim,h.boards,1.378);
 for(let [y,t,w] of [[9.984,.155,2.424],[10.175,.114,2.341],[12.633,.223,2.381],[12.865,.212,2.604]]){
  box(0,y,.053,w,t,w,trim)
 }
 for(let j=0;j<4;j++){
  set(0,.053,j*PI/2);
  box(0,10.354,1.081,1.241,2.113,.104,0xe5e1d4);
  wall(0,10.427,1.151,.932,1.912,0x545b5b,'Bayard louvers');
  for(const k of [-1,1])box(k*.869,10.281,1.079,.128,2.338,.163,trim)
 }
 set();
 pole(0,13.039,.053,1.368,.464,0x525959,.907,8);
 pole(0,13.481,.053,.96,.116,trim,.916,8);
 pole(0,13.581,.053,.923,.438,trim,.923,8);
 pole(0,13.997,.053,.93,.113,trim,.993,8);
 pole(0,14.096,.053,.986,3.29,0x41474e,.047,8);
 pole(0,17.351,.053,.048,.638,0x6b6049,.027,6);
 for(const k of [-1,1]){
  set(k*7.212,-5.807,k*PI/2);
  for(let i=-2;i<=2;i++)window(i*2.539,1.669,1.172,2.669);
  set();
  for(const u of [3.553,5.674])sash(k*u,1.698,1.073,2.918,.676,{cols:4,rows:8});
  box(k*6.878,entry,.693,.303,4.111,.197,trim)
 }
 // Concentric trim follows the head of the arch. The warm hanging
 // lantern is set well away from the white recessed doors.
 set(0,.681);
 const arch=(r,t,f,col)=>{
  const p=(a,b)=>xyz(b*cos(a),3.928+b*sin(a),f);
  for(let j=0;j<20;j++){
   const a=j*PI/20,b=a+PI/20;
   quad(p(a,r),p(a,r+t),p(b,r+t),p(b,r),col)
  }
 };
 box(0,.493,.126,3.783,3.488,.343,trim);
 wall(0,entry,.313,2.58,3.364,0xe2dfd5);
 for(let s of [-1,1]){
  const u=.607*s;
  wall(u,entry+.066,.329,1.122,3.026,trim);
  for(let j=0;j<3;j++)for(let k of [-1,1]){
   wall(u+k*.235,entry+.288+j*.923,.352,.397,.751,0xe0ddd3)
  }
  box(.134*s,1.981,.394,.033,.261,.078,iron);
  for(let i of [1.438,1.851]){
   box(i*s,entry,.359,.269,3.413,.461,trim);
   box(i*s,3.815,.384,.421,.189,.578,0xe9e6d9);
   box(i*s,entry,.34,.411,.22,.515,trim)
  }
 }
 arch(0,1.34,.286,0xd6d2c6);
 arch(1.322,.685,.389,trim);
 arch(1.393,.066,.571,0xd6d1bf);
 arch(1.525,.069,.569,0xe7e1cf);
 arch(1.928,.141,.601,0xefe9db);
 for(let j=0;j<20;j++){
  const a=j*PI/20,b=a+PI/20;
  const v=(r,t,f)=>xyz(r*cos(t),3.928+r*sin(t),f);
  quad(v(1.328,a,.278),v(1.328,b,.278),v(1.328,b,.39),v(1.328,a,.39),0xd0cbbf);
  quad(v(2.064,a,.019),v(2.064,b,.019),v(2.064,b,.599),v(2.064,a,.599),0xe1dacc)
 }
 box(0,5.719,.491,.345,.428,.342,trim);
 lantern(0,3.962);
 box(0,4.38,.385,.164,.972,.144,iron);
 box(0,-.032,.884,4.514,entry+.032,1.794,stone,'masonry',1.55);
}

// A short raised path arcs away from the door before descending at the
// outside edge of the garden. Coarse terrain covers the larger change
// in level across the lot. Keep the walk and its five steps on that grade.
function churchWalk(h,set){
 const {box,quad,xyz}=h;
 set();
 const u=1.198,v=12.151,t=.858,angle=-.559;
 const bands=[
  [0,2.307,.556,1.764,0],[.067,3.655,.569,1.378,.15],
  [.813,5.549,.61,1.162,.482],[1.781,7.457,.658,1.149,.396],
  [2.128,8.746,.689,1.142,.112],[2.055,9.753,.731,1.145,-.217],
  [1.757,10.876,.807,1.123,-.379],[u,v,t,1.089,angle]
 ];
 // Keep a narrow lawn on both sides of the path, sloping down to the
 // surrounding turf. In the bend the upper edge uses a tighter radius.
 const p=([x,z,y,r,a],k,e=0)=>{
  const offset=k*(r+(e===2?(k>0?1.873:1.147):0));
  return xyz(x+offset*cos(a),e===2?.018:e===1?y-.092:y,z-offset*sin(a))
 };
 for(let i=1;i<bands.length;i++){
  const a=bands[i-1],b=bands[i];
  quad(p(a,-1),p(a,1),p(b,1),p(b,-1),0xd6cdbc,'concrete',1.229,1.034);
  for(let k of [-1,1]){
   quad(p(a,k),p(b,k),p(b,k,1),p(a,k,1),stone);
   quad(p(a,k,1),p(b,k,1),p(b,k,2),p(a,k,2),0xbccd92,'grass',1.176,1.018)
  }
 }
 set(u,v,angle);
 const run=.342;
 // Close the upper riser and taper the lawn into the staircase. The
 // vertical return is visible below the path from the lower walk.
 box(0,.018,-.019,2.179,t-.019,.049,stone);
 box(0,t-.043,-.003,2.229,.052,.069,0xd1cbbc);
 for(let side of [-1,1]){
  const d=side<0?1.147:1.873;
  quad(xyz(side*1.087,t-.092,0),xyz(side*(1.089+d),.018,0),
   xyz(side*(1.089+d*.27),.021,1.653),xyz(side*1.087,.135,1.698),
   0xbccd92,'grass',1.181,.884)
 }
 for(let j=0;j<5;j++){
  const f=run*(j+.5),y=t-(j+1)*.121;
  box(0,.027,f,2.178,y-.028,run+.006,stone,'concrete',1.852);
  box(0,y-.042,f+.012,2.229,.063,run+.027,0xd1cbbc)
 }
 for(let side of [-1,1]){
  const x=side*1.021;
  for(let k=0;k<3;k++)box(x,t-.156-k*.248,.177+k*.667,.061,1.013,.059,iron);
  const bar=(f,y)=>xyz(x,y,f);
  quad(bar(-.162,1.768),bar(1.751,1.088),bar(1.751,1.155),bar(-.162,1.835),iron);
  for(let z of [-.214,1.731])box(x,z<0?1.794:1.09,z,.089,.081,.417,iron)
 }
 // The apron flares into the footway along the west verge.
 const foot=side=>xyz(1.095*side,.167,1.704);
 set(-.229,14.552,-.023);
 const edge=side=>xyz(1.636*side,.163,0);
 const left=edge(-1),right=edge(1);
 set(u,v,angle);
 quad(foot(-1),foot(1),right,left,0xd6cdbc,'concrete',1.333,.737)
}

function firstChurch(h){
 const {box,quad,xyz,wall,mark,directory}=h;
 h.level(-464.218,-91.917,()=>sanctuary(h));
 const {set,hedge}=frontage(h,-465.236,-91.804,1.68446);
 churchWalk(h,set);
 set();
 for(let k of [-1,1]){
  hedge(k*4.798,2.015,4.429,1.161,.92,0x64804b);
  hedge(k*5.395,3.319,3.715,.871,.778,0x879751)
 }
 for(const [u,f] of [[-1.997,4.108],[-1.304,5.238],[-.621,6.491],[-.184,7.722],
  [-.143,8.964],[-.251,10.013],[4.197,6.629],[4.493,7.946],[4.865,9.178],[4.923,10.431]]){
  const [x,,z]=xyz(u,0,f);
  h.plant(x,z,.986+.103*sin(f),.802,0x6b7d4c,9)
 }
 // Permanent notice on two pale posts. Omit the temporary banner.
 set(-4.546,8.704,.062);
 for(let u of [-.522,.522])box(u,.037,0,.097,1.877,.126,trim);
 box(0,.637,0,1.043,1.126,.119,trim);
 box(0,.697,.059,.924,1.009,.053,0x293934);
 mark('church',0,1.469,.105,.86,.103,trim);
 mark('scientist',0,1.353,.105,.584,.107,trim);
 for(let j=0;j<3;j++)wall(0,.896+j*.149,.104,.551+j*.083,.029,0xe9e4d8);
 // The finder stays on the street side of the garden.
 directory.push({name:'First Church of Christ, Scientist',address:'16 Bayard Ln',
  x:-464.566,z:-91.88,nx:sin(1.68446),nz:cos(1.68446),width:14.424,
  view:[-442.335,-92.426,1.642,.157]});
 h.at()
}

// The short wing at the back of the Mann–Osborn House reads only a
// little above four metres. Keep the pair of 4-over-4 sashes together.
function mannOsborn(h){
 const {box,pole,sash,roof}=h;
 const {set,block,ends,chimney,lateral,column,door,rail,stoop,hedge}=frontage(h,-471.842,-151.668,1.67666);
 const tint=0xe7e0d4;
 block(-4.118,-12.151,5.258,5.966,4.066,tint);
 block(.179,-11.733,13.151,3.978,3.974,0xe5ded2);
 block(0,.276,13.552,12.421,7.984,tint);
 lateral(0,.276,13.552,12.421,7.984,10.672,tint);
 ends(0,.276,13.552,12.421,4,[1.442,5.083]);
 for(let k of [-1,1]){
  chimney(k*5.793,-5.747,8.77,11.67);
  for(let s of [-1,1])for(let y of [1.517,5.084]){
   box(k*4.393+s*1.684,y,.337,.493,2.072,.136,green);
   h.wall(k*4.393+s*1.684,y+.044,.418,.45,1.983,green,'Bayard louvers')
  }
 }
 for(let j of [-1,0,1])for(let u of [-.717,.717]){
  if(j)sash(j*4.393+u,1.542,1.149,2.02,.291,{cols:2,rows:4});
  sash(j*4.393+u,5.117,1.143,1.939,.297,{cols:2,rows:4})
 }
 door(0,.922,.28,1.524,2.366,0x623932);
 box(0,.026,1.262,4.671,.891,2.013,stone,'masonry',1.343);
 box(0,4.173,1.286,4.717,.237,2.233,trim);
 roof(0,1.286,4.717,2.254,4.41,.777,slate);
 for(let k of [-1,1]){
  column(k*1.908,2.126,.916,4.189,.147);
  rail(k*1.576,2.092,.921,.746);
  hedge(k*4.914,1.647,4.871,.902,1.347)
 }
 stoop(0,2.242,2.396,.917,4,15.58);
 // Small gabled outbuilding just off the driveway to the inn.
 const garage=frontage(h,-489.216,-137.41,1.69775);
 garage.block(0,0,6.674,6.294,3.18,0xe1dbca);
 garage.gable(0,0,6.674,6.294,3.18,5.37,0xe1dbca);
 for(let k of [-1,1]){
  box(k*1.554,.088,.088,2.642,2.496,.175,trim);
  for(let i=0;i<5;i++)h.wall(k*1.554,.291+.454*i,.185,2.42,.027,0xaaafa9)
 }
 h.at()
}

export function bayardLane(h){
 firstChurch(h);
 bayardInn(h,frontage);
 mannOsborn(h);
 bayardVillas(h,frontage);
 bayardGrounds(h,frontage);
 bayardStanworth(h,frontage);
 h.at()
}
