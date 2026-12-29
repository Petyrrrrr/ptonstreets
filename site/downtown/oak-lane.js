// Oak Lane at the Bayard entrance to Merwick and Stanworth.
// See evidence/bayard-lane.md for the 2015–26 construction sequence.
const {PI}=Math;
const chalk=0xf7f2e8,cream=0xf1e7d4,dark=0x393332,clay=0xb75e36;
const slate=0x555251,porch=0x997966;

// Keep the dark frames in silhouette. Vary the daylight and shade
// depth behind them so adjacent panes read separately along the street.
export function stanworthGlass({wall,xyz},u,y,f,w,t){
 const [x,,z]=xyz(u,y,f);
 const i=Math.round(Math.abs(13*x+9*z+y*7))%7;
 const tone=[0x82918e,0x768481,0x797a70,0x68706d,0x8f958f,0x838783,0x778580][i];
 wall(u,y,f,w,t,tone,'lite',1,1,.39);
 if(i===1||i===4||i===5){
  const h=t*(i===4?.384:i===5?.21:.121);
  wall(u,y+t-h,f+.006,w,h,0xbab4a6,'lite',1,1,.878)
 }
}

export function casement(h,u,y,f,w,t){
 const {wall}=h;
 wall(u,y-.083,f+.039,w+.259,t+.201,chalk);
 wall(u,y-.034,f+.056,w+.131,t+.113,dark);
 stanworthGlass(h,u,y,f+.073,w,t);
 wall(u,y+t*.521,f+.087,w,.059,dark);
 wall(u,y,f+.091,.042,t,dark)
}

export function doors({box,wall},u,f,base,tint){
 box(u,base-.022,f+.062,1.421,2.509,.161,chalk);
 wall(u,base,f+.149,1.166,2.367,dark);
 wall(u,base+.041,f+.158,1.069,2.218,tint);
 wall(u,base+1.113,f+.174,.867,1.051,0x847f72,'lite',1,1,.478);
 for(const side of [-1,1])wall(u+side*.228,base+.187,f+.172,.355,.752,tint,undefined,1,1,.811);
 wall(u,base+.05,f+.172,1.02,.12,0xaf926e);
 box(u+.417,base+.976,f+.17,.076,.187,.076,0xaf926e);
 box(u+.83,base+1.78,f+.1,.12,.3,.12,dark);
 wall(u+.83,base+1.84,f+.17,.075,.18,0xffe4a8)
}

// Two front gables flank the paired stoops. The low roof has a
// shallow metal standing seam and white vertical ends.
export function duplex(h,frontage,x,z,a,w,d,end,slope=.095){
 const {box,xyz,quad,boards}=h;
 const home=frontage(h,x,z,a);
 const t=6.939,y=.663;
 home.block(0,0,w,d,t,cream,boards,1.368,y);
 for(const k of [-1,1]){
  const u=k*w*.25;
  home.gable(u,.004,w/2,d,t,t+3.087,cream,boards,slate);
  for(const s of [-1,1]){
   casement(h,u+s*.689,4.417,.003,1.062,1.663);
   casement(h,u+k*.717+s*.693,1.317,.003,1.061,1.697)
  }
  casement(h,u,7.237,.002,.889,1.262);
  const e=k*1.64;
  doors(h,e,0,y,k>0?clay:0x4b4942);
  box(e,.028,.821,2.936,y-.027,1.672,0xbbac95,'masonry',1.716);
  home.stoop(e,1.653,1.938,y,3,end+slope*e);
  for(const post of [.267,2.948]){
   box(k*post,y,1.478,.168,2.871,.169,chalk);
   box(k*post,y,1.478,.223,.496,.229,chalk)
  }
  h.privet(k*w*.324,.027,.958,w*.264,.917,1.14)
 }
 const p=(u,f)=>xyz(u,4.007-f*.276,f);
 quad(p(-3.392,1.917),p(3.392,1.917),p(3.392,-.044),p(-3.392,-.044),porch);
 for(let j=-8;j<=8;j++){
  const u=j*.404;
  quad(p(u-.013,1.932),p(u+.013,1.932),p(u+.013,.007),p(u-.013,.007),0x614d41)
 }
 box(0,3.332,1.903,6.813,.161,.126,chalk);
 for(let k of [-1,1]){
  const u=k*3.331;
  const top=xyz(u,4.008,0);
  quad(xyz(u,3.349,0),xyz(u,3.349,1.91),xyz(u,3.485,1.91),top,chalk)
 }
 home.ends(0,0,w,d,2,[1.293,4.451]);
 home.set(0,-d,PI);
 for(let j=-2;j<=2;j++)for(const y of [1.302,4.425])casement(h,w*j*.182,y,0,1.116,1.676);
 h.at()
}

export function oakCorner(h,frontage,face){
 const {box,roof,wall}=h;
 // Four shallow screened bays along US 206, without a drive on this
 // side. A hedge conceals the lower edge from Oak Lane.
 const u=15.792,w=7.802;
 face.block(u,-.831,w,3.789,4.087,cream,h.boards,1.312,1.04);
 roof(u,-2.112,w,4.987,4.033,1.045,0x736b64);
 box(u,.047,-.377,w,1.04,.947,0xb1a18b,'masonry',1.712);
 box(u,3.853,.061,w+.119,.215,.319,chalk);
 for(let j=0;j<5;j++){
  const v=u+(j-2)*1.898;
  box(v,1.047,.027,.19,2.837,.196,chalk);
  if(!j)continue;
  wall(v-.949,1.137,-.752,1.664,2.639,0xd4cbb8);
  face.rail(v-.949,.064,1.071,1.782,.853)
 }
 h.privet(u,.041,.989,w,1.066,1.248);
 h.privet(u+3.459,.041,-1.806,1.053,1.061,4.618);
 // The duplex faces Oak. A second wing steps behind this block.
 face.set(19.429,-14.468,PI/2);
 const [x,,z]=h.xyz(0,0,0);
 duplex(h,frontage,x,z,.193796,19.798,7.996,4.621)
}

// Merwick at 112 Oak Lane. Small offsets in the mapped south row
// align with the porches from the 2015 height grid.
function merwickRow(h,frontage){
 const {box,wall,roof,boards}=h;
 const row=frontage(h,-397.08,-525.036,-3.017);
 const {block,ends,set,lateral,gable,stoop,window}=row;
 const base=.638,t=6.021;
 block(2.19,-.561,22.843,8.936,t,cream,boards,1.334,base);
 lateral(2.19,-.561,22.843,8.936,t,8.455,cream);
 block(-15.689,1.213,13.031,9.357,t+.057,0xf8f0db,boards,1.334,base);
 lateral(-15.689,1.213,13.031,9.357,t+.057,8.418,cream);
 block(17.928,1.529,8.679,9.382,t+.027,cream,boards,1.334,base);
 lateral(17.928,1.529,8.679,9.382,t+.027,8.619,cream);
 block(26.764,2.066,9.092,20.552,t+.022,0xf7eeda,boards,1.334,base);
 gable(26.764,2.066,9.092,20.552,t+.022,9.219,0xf7eeda);
 ends(26.764,2.066,9.092,20.552,6,[1.216,3.983]);
 set(-22.221,-3.477,-PI/2);
 for(let j=-1;j<=1;j++)for(let y of [1.204,3.989])window(j*2.927,y,1.074,1.569);
 set();
 // The three front projections share the low ridge established above.
 for(const [u,f,w,tint] of [[-16.018,1.231,6.971,0xf8f0db],[2.206,-.542,7.114,cream],
   [17.51,1.547,5.616,cream]]){
  box(u,t-.061,f-1.147,w,.172,2.587,tint,boards,1.334);
  gable(u,f+.031,w,4.476,t+.089,8.695,tint)
 }
 for(const [u,f,d,w,n] of [[-15.69,1.213,9.357,13.031,5],[2.19,-.561,8.936,22.843,8],
  [17.928,1.529,9.382,8.679,3],[26.764,2.066,20.552,9.092,3]]){
  set(u,f-d,PI);
  for(let i=0;i<n;i++)for(let y of [1.241,4.028])window(w*((i+.5)/n-.5),y,1.047,1.468)
 }
 set();
 for(const [x,f] of [[-20.516,1.213],[-12.328,1.213],[-7.327,-.561],
   [-1.661,-.561],[5.972,-.561],[11.607,-.561],[15.328,1.529],[24.166,2.066],[29.288,2.066]]){
  for(let y of [1.103,3.907])for(const s of [-1,1])casement(h,x+s*.595,y,f,1.008,1.62)
 }
 // Individual entries alternate with the paired flights. The handrails
 // are narrow black steel, independent of the pale canopy posts.
 for(const [u,f,pair] of [[-16.402,1.213,true],[-4.689,-.561,false],[2.217,-.561,true],
   [9.078,-.561,false],[19.871,1.529,true],[26.719,2.066,false]]){
  const w=pair?3.471:1.961;
  if(pair)for(let i of [-1,1])doors(h,u+i*.814,f,base,i>0?0x884030:0x3e4947);
  else doors(h,u,f,base,0x3e4947);
  box(u,.018,f+.648,w,base-.018,1.357,0xb8a58d,'masonry',1.703);
  box(u,3.098,f+.703,w+.209,.194,1.548,chalk);
  roof(u,f+.675,w+.169,1.543,3.27,.381,porch);
  const half=w/2-.116;
  for(const k of [-1,1]){
   box(u+k*half,base,f+1.203,.119,2.459,.121,chalk);
   row.set(u+k*half,f+1.189,PI/2);
   for(const z of [.118,.571,1.014]){
    const y=base-.508*z;
    wall(-z,y,0,.041,.897,0x2b3031)
   }
   h.rake(0,base+.871,-1.096,base+.321,0,.053,0x2b3031);
   row.set()
  }
  stoop(u,f+1.324,w-.089,base,3,5.998+.0062*u);
  casement(h,u,3.968,f,1.161,1.459)
 }
 h.at()
}

// Stanworth was built later. Keep its dark paired casements, lighter
// projecting gables and short pale individual walks visible across the lawn.
function stanworthRow(h,frontage){
 const {box,roof,boards}=h;
 const t=6.913;
 const mid=frontage(h,-381.816,-563.66,.1197);
 for(const [u,f,w,d,c] of [[-19.914,-.147,13.693,8.746,cream],
   [-5.519,-.618,15.182,8.927,0xf8eed9],[9.294,-.835,14.512,9.38,cream],
   [22.443,-.466,11.954,8.712,0xefe4ca]]){
  const base=.647;
  mid.block(u,f,w,d,t,c,boards,1.319,base);
  mid.lateral(u,f,w,d,t,9.511,c);
  const g=w*.426;
  for(const s of [-1,1]){
   const a=u+s*w*.283;
   mid.gable(a,f+.121,g,4.638,t,9.362,c);
   for(let y of [1.274,4.395])for(let k of [-1,1])casement(h,a+.644*k,y,f,1.093,1.596);
   casement(h,a,7.153,f+.126,.797,1.007);
   const e=u+s*1.276;
   doors(h,e,f,base,s>0?clay:0x394042);
   box(e,.031,f+.685,2.337,base-.026,1.391,0xb8a593,'masonry',1.641);
   mid.stoop(e,f+1.376,1.874,base,3,6.761-e*.0261);
   box(e+s*.969,base,f+1.134,.139,2.612,.144,chalk);
   casement(h,e,4.407,f,1.101,1.572)
  }
  box(u,3.13,f+.578,5.11,.161,1.367,chalk);
  roof(u,f+.571,5.041,1.297,3.269,.441,porch);
  mid.set(u,f-d,PI);
  for(let i=-1;i<=1;i++)for(let y of [1.277,4.509])mid.window(i*w*.336,y,1.186,1.581)
 }
 for(const [u,f,k] of [[-26.783,-4.531,-1],[28.447,-4.877,1]]){
  mid.set(u,f,PI*k/2);
  for(let i of [-1,1])for(let y of [1.299,4.479])casement(h,i*1.864,y,0,1.213,1.592)
 }
 // The wing across the gap at the pedestrian crossing turns back
 // toward South Stanworth Drive. Its inner court is less visible.
 duplex(h,frontage,-420.781,-559.918,-.022,15.968,9.282,7.521);
 const arm=frontage(h,-433.886,-565.682,.191);
 arm.block(0,0,7.946,29.279,t,cream,boards,1.32);
 arm.gable(0,.005,7.946,29.279,t,9.576,cream);
 arm.ends(0,0,7.946,29.279,8,[1.316,4.443]);
 for(let s of [-1,1])for(const y of [1.273,4.431])casement(h,s*1.784,y,0,1.281,1.649);
 const x=-431.06,z=-602.351,a=-3.016;
 // Meet the bend in the public walk at the foot of each short path.
 duplex(h,frontage,x,z,a,13.968,8.116,7.711,-.144);
 const low=frontage(h,x,z,a);
 for(const k of [-1,1]){
  const u=k*8.44;
  low.block(u,-.381,3.024,6.909,3.528,cream,boards,1.373);
  roof(u,-3.763,2.977,6.923,3.534,.975,slate);
  for(let i of [-1,1])casement(h,u+i*.61,1.179,-.381,1.078,1.699);
  // Two rails follow each short flight down from the entrance.
  for(let s of [-1,1]){
   low.set(k*1.64+s*.885,1.6,PI/2);
   for(let j=0;j<3;j++)h.wall(-j*.456,.608-j*.195,0,.044,.825,dark);
   h.rake(0,1.421,-1.004,.988,.01,.052,dark)
  }
  low.set()
 }
 // A low timber boundary gives way to the sheltered seating west
 // of the gables. Keep the opening clear of the mapped footpath.
 for(let i=0;i<7;i++){
  const u=-10.162-i*1.533;
  box(u,.023,.346,.143,1.859,.143,0xb19674);
  if(i<6)box(u-.769,.132,.354,1.476,1.679,.106,0xc7ac8b,boards,1.901)
 }
 for(let i=0;i<=8;i++)box(10.201+i*2.067,.024,.411,.128,1.317,.154,0xa48668);
 for(let y of [.468,1.008])box(18.451,y,.443,16.514,.132,.097,0xb39371);
 low.set(15.016,-1.951);
 h.floor(0,.134,0,4.921,3.431,0xe1d4bc,'concrete',2.843,1.982);
 box(0,2.742,0,4.892,.224,3.373,chalk);
 roof(0,0,4.786,3.337,2.943,.947,0x918371);
 for(const k of [-1,1])for(const i of [-1,1])box(k*2.189,.13,i*1.48,.168,2.613,.164,chalk);
 h.at()
}

// The measured Oak centerline shifts slightly at the west junction.
// Leave a gap at the two marked crossings and along both curb returns.
function oakVerge(h){
 const {tree,trunks,at,box,rake,floor}=h;
 const north=[-478.02,-465.1,-453.75,-424.38,-411.51,-398.2,-384.32,-369.59,-355.75];
 const south=[-474.76,-460.63,-421.17,-407.82,-394.62,-381.27,-366.49,-351.76];
 for(const [side,list] of [[-1,north],[1,south]]){
  for(const [i,x] of list.entries()){
   const west=x< -446;
   const k=west?(528.46-532.54)/(480.01-446.71):(534.42-545.33)/(434.17-342.41);
   const z=(west?-528.46+(x+480.01)*k:-534.42+(x+434.17)*k)+side*5.394*Math.hypot(1,k);
   const size=5.851+.375*((i*3+side+2)%5);
   tree(x,z,size,.801);trunks.push([x,z,size*.018])
  }
 }
 // A short row of bicycle stands in the lawn north of the 112 Oak view.
 at(-388.479,-551.534,.119);
 const iron=0x353a36;
 floor(0,.047,0,4.685,1.711,0xc8beb0,'concrete',2.433,1.14);
 for(let i=-2;i<=2;i++){
  const x=i*.923;
  for(const k of [-1,1]){
   box(x+k*.308,.046,0,.045,.732,.043,iron);
   for(let j=0;j<5;j++){
    const p=v=>x+k*(.182+.126*Math.cos(PI*v/10));
    const y=v=>.766+.126*Math.sin(PI*v/10);
    rake(p(j),y(j),p(j+1),y(j+1),.01,.048,iron)
   }
  }
  box(x,.871,0,.379,.046,.046,iron)
 }
 h.at()
}

export function oakLane(h,frontage){
 merwickRow(h,frontage);
 stanworthRow(h,frontage);
 oakVerge(h)
}
