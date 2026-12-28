// Houses of the former Morven tract. The profiles change at each
// frontage, particularly the mansard just north of Boudinot Street.
const {PI,cos,sin,hypot}=Math;
const trim=0xf4efe0,slate=0x55585b,red=0xdcae96,green=0x263532;
const stone=0xd4c9b5,brick=0xc8957e,roof=0x697371;

function boudinot(h,frontage){
 const {box,quad,xyz,wall,sash}=h;
 const {set,block,ends,window,column,chimney,door,rail,stoop,hedge}=frontage(h,-478.888,-203.935,1.71577);
 const color=0xe4d6bd;
 block(0,0,11.304,13.814,7.653,color);
 block(-.937,-13.682,8.991,4.117,6.411,0xdecdb4);
 ends(0,0,11.304,13.814,4,[1.435,4.993]);
 // Nearly level crown over the four steep sides of the mansard.
 box(0,7.417,-6.906,11.946,.337,14.327,trim);
 box(0,11.233,-6.905,9.213,.184,11.217,slate);
 for(let i=0;i<4;i++){
  const d=i%2?11.304:13.814,w=i%2?13.814:11.304;
  set(sin(i*PI/2)*d/2,-6.907+cos(i*PI/2)*d/2,i*PI/2);
  const p=(s,u,y,f)=>xyz(s*(w/2+u),y,f);
  quad(p(-1,.336,7.737,.277),p(1,.336,7.737,.277),
   p(1,-1.142,11.34,-1.307),p(-1,-1.142,11.34,-1.307),
   slate,h.slates,w/1.857,1.896);
  const count=i%2?3:2;
  for(let j=0;j<count;j++){
   const u=w*((j+.5)/count-.5);
   box(u,8.019,-.436,1.524,2.132,1.201,trim);
   box(u,10.105,-.429,1.738,.174,1.477,0x777061);
   window(u,8.207,1.048,1.658,.124)
  }
 }
 set();
 chimney(-1.412,-9.867,10.822,13.079,1.127);
 // Original address 34 Bayard, mapped as 1 Boudinot. The projecting
 // three-sided bay and entrance porch face the Bayard sidewalk.
 for(let i of [-1,1])for(let u of [1.944,3.715]){
  sash(i*u,4.958,1.061,1.893,.02,{cols:1,rows:2,shutter:0})
 }
 const center=-2.634;
 box(center,.038,.288,2.3,4.061,2.006,color,h.boards,1.489);
 for(let s of [-1,1]){
  const a=center+s*2.192,b=center+s*1.146;
  const p=(u,y,f)=>xyz(u,y,f);
  quad(p(a,.033,.013),p(b,.033,1.287),p(b,4.124,1.287),p(a,4.124,.013),color,h.boards,1.24,2.818);
  set((a+b)/2,.658,s*.882);
  window(0,1.423,1.056,2.111);
  set()
 }
 sash(center,1.427,1.432,2.109,1.312,{cols:1,rows:2});
 box(center,4.113,.654,4.469,.212,1.647,trim);
 const u=2.558;
 door(u,.913,.019,1.411,2.388,0x4b372f);
 box(u,.038,1.041,4.087,.874,2.11,stone,'masonry',1.498);
 box(u,4.079,1.065,4.222,.358,2.346,trim);
 for(const s of [-1,1]){
  column(u+s*1.753,1.794,.886,4.081);
  rail(u+s*1.439,1.793,.938,.664)
 }
 stoop(u,2.063,2.217,.921,4,16.71);
 hedge(-2.903,2.197,5.741,.998,1.114);
 hedge(-2.659,13.584,6.813,1.03,.924);
 h.at()
}

function forty(h,frontage){
 const {box,quad,xyz,wall,fanlight,rake,sash}=h;
 const {set,block,ends,window,chimney,lateral,door,stoop,hedge}=frontage(h,-481.2,-231.833,1.70135);
 block(-.452,-10.383,11.643,7.678,6.836,0xebe1d1);
 set(-.452,-14.222);
 h.roof(0,0,11.641,7.682,6.834,2.872,slate);
 block(.946,-17.89,5.082,3.388,6.941,0xe9deca);
 block(0,0,12.72,10.58,7.843,0xebe4d4);
 lateral(0,0,12.72,10.58,7.843,11.012,0xece3d5);
 ends(0,0,12.72,10.58,3,[1.548,4.976],green);
 chimney(-2.116,-7.265,8.799,12.062);
 chimney(3.694,-3.694,8.934,11.682);
 box(0,7.416,.145,12.814,.117,.352,trim);
 for(let j=-18;j<=18;j++)wall(j*.339,7.534,.203,.147,.167,trim);
 for(let k=-1;k<=1;k++){
  const u=k*4.358;
  if(k)sash(u,1.536,1.409,2.194,.018,{shutter:green,rows:6});
  sash(u,4.971,1.416,2.107,.018,{shutter:green,rows:6})
 }
 // A broad fanlight sits beneath the oversized triangular head.
 door(0,.839,.017,1.514,2.287,green);
 fanlight(0,3.545,.199,1.115,.716,trim,7);
 for(let k of [-1,1]){
  box(k*1.531,.802,.199,.41,3.529,.358,trim);
  for(let y of [.833,4.122])box(k*1.529,y,.207,.554,.189,.481,stone)
 }
 box(0,4.245,.174,3.912,.208,.486,trim);
 const p=(u,y)=>xyz(u,y,.35);
 quad(p(-2.033,4.42),p(2.033,4.42),p(0,5.197),p(0,5.197),stone);
 for(let k of [-1,1])rake(k*2.12,4.43,0,5.249,.389,.181,trim);
 box(0,.022,.476,3.674,.822,.964,stone);
 stoop(0,.954,3.312,.844,4,15.735);
 hedge(-4.883,1.21,5.134,.947,1.051);
 hedge(4.442,1.76,4.592,1.014,1.217);
 h.at()
}

function fortySix(h,frontage){
 const {box,wall,sash}=h;
 const {set,block,ends,window,chimney,gable,door,stoop,hedge}=frontage(h,-484.433,-264.38,1.68741);
 const shingles='Bank scalloped shingles',color=0xd6c6ac;
 block(1.47,-11.831,7.695,4.969,6.482,0xe6d8be);
 gable(1.47,-11.831,7.695,4.969,6.482,9.297,color,shingles);
 block(1.873,-6.187,11.758,5.843,7.329,color);
 h.roof(1.873,-9.109,11.758,5.843,7.328,3.89,slate);
 block(1.074,0,10.951,7.644,6.634,color);
 gable(1.074,0,10.951,7.644,6.634,11.319,0xd5bda0,shingles);
 ends(1.074,0,10.951,6.208,2,[1.06,4.263]);
 chimney(-1.032,-9.957,7.133,13.061);
 wall(1.074,3.385,.016,10.927,.604,0xd5bda0,shingles,7.187,.49);
 wall(1.074,6.371,.119,11.131,.108,trim);
 for(let i of [-1,1])sash(1.074+i*.658,7.134,1.076,1.684,.018,{cols:2,rows:4});
 for(let u of [-2.98,-1.39,3.091,4.377,5.663])window(u,4.156,.952,1.784);
 for(let i of [-1,0,1])sash(3.875+i*1.309,1.123,1.009,2.166,.017,{cols:2,rows:4});
 door(-1.657,.831,.015,1.322,2.239,0x443431);
 box(-2.747,.041,1.07,7.93,.789,2.139,stone,'masonry',1.48);
 box(-2.747,3.777,1.07,8.266,.279,2.515,trim);
 h.roof(-2.747,1.07,8.416,2.516,4.053,.714,slate);
 for(let u of [-6.462,-3.532,.966])box(u,.812,1.841,.207,2.997,.205,0xe2d5be);
 stoop(-1.657,2.123,2.539,.821,4,15.08);
 hedge(4.688,1.684,5.873,.866,.984);
 hedge(-5.49,5.19,4.012,1.082,1.638,0x77915f);
 set();h.at()
}

function fiftyTwo(h,frontage){
 const {box,wall,floor,quad,xyz,sash}=h;
 const {set,block,ends,window,chimney,door,column,rail,stoop,hedge}=frontage(h,-491.127,-291.283,1.69198);
 block(3.862,-11.297,10.392,6.781,7.866,red,'redbrick',2.122);
 h.roof(3.862,-14.689,10.397,6.811,7.868,3.995,slate);
 block(-6.984,-4.437,9.073,9.182,4.418,red,'redbrick',2.128);
 h.roof(-6.984,-9.034,9.073,9.182,4.416,1.762,slate);
 block(0,0,18.091,11.518,8.018,red,'redbrick',2.122,1.019);
 h.roof(0,-5.761,18.284,11.597,8.019,4.031,slate);
 ends(0,0,18.091,11.518,3,[1.614,5.209],green);
 // Slightly darker projecting courses at the two front corners.
 for(let s of [-1,1]){
  chimney(s*5.63,-5.368,9.076,13.721,1.019);
  for(let j=0;j<17;j++){
   const w=j%2?.647:.923;
   box(s*(9.072-w/2),1.061+j*.389,.075,w,.279,.18,brick,'redbrick',2.213)
  }
 }
 for(let [y,t,c] of [[1.022,.133,stone],[4.389,.166,stone],[7.678,.293,trim],[8.007,.091,slate]]){
  box(0,y,.073,18.492,t,.334,c)
 }
 // The middle dormer has three lights. Preserve the narrow outer pair.
 for(let j of [-1,0,1]){
  const u=j*5.544,w=j?1.781:3.646;
  box(u,8.042,-1.176,w,1.719,2.088,trim);
  box(u,9.614,-1.173,w+.21,.124,2.42,stone);
  h.roof(u,-1.181,w+.163,2.342,9.741,.664,slate);
  if(j)sash(u,8.161,1.153,1.294,-.117,{cols:3,rows:4,sill:false});
  else for(let i of [-1,0,1])window(i*1.024,8.187,.896,1.221,-.116)
 }
 // Pale voussoirs and shutters frame the large windows.
 function lintel(u,y,w,z){
  const t=y+.094,a=w/2;
  wall(u,t,z,w+.329,.21,0xb28972);
  const p=(a,b)=>xyz(u+a,y+b,z+.028);
  quad(p(-.164,.045),p(.164,.045),p(.238,.473),p(-.238,.473),stone)
 }
 for(let s of [-1,1]){
  const u=s*5.584;
  for(let y of [1.658,5.051]){
   sash(u,y,1.64,2.243,.041,{rows:6,shutter:green});
   lintel(u,y+2.242,1.641,.212)
  }
 }
 sash(0,5.153,1.703,2.221,.051,{rows:6,shutter:green});
 lintel(0,7.384,1.697,.194);
 door(0,1.249,.016,1.609,2.49,0x293c35);
 box(0,.028,1.181,5.359,1.214,2.384,0xbba995,'masonry',1.88);
 box(0,4.502,1.16,5.489,.369,2.694,trim);
 box(0,4.885,1.16,5.649,.137,2.837,0xbbb3a0);
 for(let s of [-1,1]){
  for(let d of [1.664,2.326]){
   column(d*s,2.101,1.242,4.51,.173);
   box(d*s,4.163,2.101,.459,.109,.431,trim)
  }
  const u=s*1.574;
  rail(s*1.979,2.084,1.26,.757);
  for(let j=0;j<=6;j++){
   box(u,1.241-j*.16,2.306+j*.313,.066,.913,.067,trim)
  }
  for(let t of [.113,.897]){
   const p=(j,d)=>xyz(u,1.241-j*.16+t+d,2.306+j*.313);
   quad(p(0,0),p(6,0),p(6,.079),p(0,.079),trim)
  }
 }
 stoop(0,2.363,3.269,1.25,6,18.438);
 for(let s of [-1,1]){
  hedge(s*6.023,1.491,5.843,.863,1.059);
  h.privet(s*6.908,.051,16.493,10.523,.986,1.128);
  hedge(s*6.908,16.893,10.389,.858,.349,0x617e48)
 }
 floor(14.33,.052,-1.368,3.429,39.381,0x998f7d,'asphalt',1.931,17.212);
 h.at()
}

// At the corner with Hodge the paired towers rise above a stone porch.
// The long ridge runs across the house, roughly 12 m behind its front.
function shingleHouse(h,frontage){
 const {box,quad,xyz,sash,floor,pole}=h;
 const {set,block,ends,window,chimney,lateral,column,door,rail,stoop,hedge}=frontage(h,-489.684,-321.567,1.71164);
 const timber=0x745541,pale=0xeadeb6,tiles='Bank scalloped shingles';
 block(0,-3.339,12.084,17.109,7.281,timber,tiles,1.613,.822);
 lateral(0,-3.339,12.084,17.109,7.281,13.873,timber,0,0x5f5349);
 ends(0,-3.339,12.084,17.109,5,[1.321,4.452]);
 chimney(3.351,-12.646,10.691,14.991,1.072);
 chimney(-3.961,-8.821,9.217,15.658,1.124);
 // Set the outer faces on an octagon so that the lights turn with the wall.
 for(let k of [-1,1]){
  const x=k*3.48,z=-4.476,r=2.035;
  set(x,z);
  const p=(j,y,d=r)=>xyz(d*sin((j-.5)*PI/4),y,d*cos((j-.5)*PI/4));
  for(let j=0;j<8;j++){
   quad(p(j,4.16),p(j+1,4.16),p(j+1,9.154),p(j,9.154),timber,tiles,1.017,3.061);
   quad(p(j,9.128,r+.174),p(j+1,9.128,r+.174),p(j+1,9.334,r+.174),p(j,9.334,r+.174),pale);
   quad(p(j,9.324,r+.243),p(j+1,9.324,r+.243),p(j+1,11.256,.318),p(j,11.256,.318),
    0x514943,h.slates,1.134,1.959)
  }
  pole(0,11.242,0,.371,.168,0x494941,.001,8);
  for(let j=-1;j<=1;j++){
   const a=j*PI/4,R=r*cos(PI/8);
   set(x+R*sin(a),z+R*cos(a),a);
   window(0,4.762,1.098,1.891);
   window(0,7.83,.85,.844)
  }
 }
 set();
 door(0,.828,-3.314,1.468,2.242,0x45352b);
 for(let k of [-1,1]){
  for(let u of [2.463,4.536])sash(k*u,1.314,1.159,2.13,-3.321,{col:pale,cols:2,rows:4});
  sash(k*.698,4.726,1.024,1.973,-3.314,{col:pale,cols:2,rows:4});
  box(k*1.427,4.14,-1.721,.122,2.936,.122,pale);
 }
 box(0,7.037,-2.594,3.582,.207,2.353,timber);
 h.roof(0,-2.612,3.616,2.361,7.239,.833,0x483e38);
 rail(0,-1.724,4.149,2.911,.814);
 box(0,.019,-1.382,12.736,.808,4.15,0xa39680,'masonry',1.576);
 box(0,3.624,-1.264,13.036,.241,4.653,0x958364);
 box(0,3.838,-1.286,13.186,.329,4.778,timber);
 for(let side of [-1,1]){
  box(side*3.672,.827,.416,4.987,.697,.452,0xa59783,'masonry',1.566);
  box(side*3.672,1.499,.433,5.002,.169,.527,stone);
  for(let u of [1.549,3.968,5.791])for(let j of [-1,1]){
   const x=side*u+j*.134;
   pole(x,1.656,.454,.077,2.006,pale,.067,7);
   box(x,1.652,.454,.209,.147,.201,pale);
   box(x,3.519,.454,.221,.133,.224,pale)
  }
  // The clipped hedge rises above eye height in the June view.
  const x=side*6.352;
  h.privet(x,.044,11.262,10.174,1.993,1.148);
  hedge(x,11.381,10.112,1.888,.393,0x61834b);
  hedge(x,11.827,10.239,.623,.481,0x647d45)
 }
 stoop(0,.653,2.261,.836,4,13.208);
 floor(-12.806,.042,-5.927,3.441,37.757,0xa09582,'asphalt',1.741,18.112);
 const out=frontage(h,-516.267,-322.533,1.70001);
 out.block(0,0,7.807,5.956,3.239,timber,tiles);
 out.gable(0,0,7.807,5.956,3.239,5.076,timber);
 for(let a of [-1,1])out.window(a*1.852,1.289,1.692,1.11);
 h.at()
}

export function bayardVillas(h,frontage){
 boudinot(h,frontage);
 forty(h,frontage);
 fortySix(h,frontage);
 fiftyTwo(h,frontage);
 shingleHouse(h,frontage)
}
