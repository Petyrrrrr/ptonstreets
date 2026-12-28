// Hamilton west of Walnut Lane. Roof heights come from the 2015
// survey, with the lower rear portions separate from the street faces.
// Front details follow the October 2019 and June 2026 views in westminster.
import {streetLot,ivory,slate,pave} from './east-houses.js';
import {hedgeLeaves,tiles,stone} from './east-finishes.js';
const {PI,cos,sin}=Math;
const white=0xeeeae0,green=0x31463c,black=0x292d2d,paving=0xdbd0c1;

export function eastHamilton(h,e,d,insert){
 manse(h,e,d,insert);
 eaves(h,e,d,insert);
 bend(h,e,d,insert);
 south(h,e,d,insert);
 h.at();
}

// The former parsonage at 2 has a conspicuous conical turret at its
// right front. The taller main ridge runs back into the block. A low
// addition and the wrapping porch account for many low roof returns.
function manse(h,e,d,insert){
 const {move,point,strip,sides,bed}=streetLot(h,e,insert,511.365,-331.44,.31,8.695,-.0107);
 const {box,wall,pole}=h;
 const gray=0x89948a,trim=0xe3b763,wood=0x83634a,shadow=0x4c524c,roof=0x615d55;
 move(2.153,-21.401);
 e.mass(8.592,11.762,3.117,gray,e.lap);
 d.hip(0,0,8.592,11.762,3.108,1.304,roof);
 sides(2.153,-21.401,8.592,11.762,[1.15]);
 move(1.321,-4.737);
 e.mass(9.883,16.827,8.034,gray,e.lap);
 d.hip(0,0,9.883,16.827,8.015,4.102,roof);
 move(1.321,-21.57,PI);
 for(const u of [-3.317,-1.15,1.047,3.229])insert(3,u,5.51,.08,1.161,1.691,trim);
 for(const s of [-1,1]){
  const x=s<0?-3.816:6.396,z=s<0?-11.951:-13.177;
  move(x,z,s*PI/2);
  box(0,-.191,-.323,5.183,8.168,.646,gray,e.lap,2.475);
  e.gable(0,0,5.183,5.23,7.963,2.397,gray,e.lap,roof,trim);
  box(0,7.782,.049,5.271,.211,.224,trim);
  for(const u of [-1.016,1.016])for(const y of [1.835,5.299])insert(2,u,y,.079,1.179,1.997,trim);
  insert(3,0,8.336,.071,1.024,1.337,trim);
  for(const y of [1.827,5.287])insert(4,s*5.228,y,s<0?-.139:-.079,1.119,1.84,trim);
 }
 // The pale green front gable has a round light below the peak. A
 // smaller gable marks the steps.
 move(-.214,-2.182);
 e.mass(6.119,3.161,7.798,gray,e.lap);
 e.gable(0,0,6.119,7.881,7.764,2.589,0xadc3a9,e.lap,roof,trim);
 for(const x of [-2.935,2.935])box(x,1.064,.069,.148,6.623,.128,trim);
 d.cornice(0,7.502,.053,6.151,trim,10);
 box(0,4.216,.038,6.214,.174,.196,trim);
 for(const u of [-1.646,1.646]){
  e.rearSash(u,1.814,1.267,2.039,trim,.054,1,2);
  e.rearSash(u,5.047,1.262,2.076,trim,.056,1,2);
 }
 const circle=(a,r,z)=>[r*cos(a),8.737+r*sin(a),z];
 for(let j=0;j<18;j++){
  const a=j*PI/9,b=(j+1)*PI/9;
  const center=[0,8.737,.056];
  e.face(center,circle(a,.579,.056),circle(b,.579,.056),center,0x455759,'lite');
  e.face(circle(a,.572,.082),circle(a,.698,.082),circle(b,.698,.082),circle(b,.572,.082),trim);
  e.face(circle(a,.698,.082),circle(a,.72,.056),circle(b,.72,.056),circle(b,.698,.082),shadow);
 }
 wall(0,8.138,.071,.051,1.163,trim);
 wall(0,8.699,.073,1.177,.046,trim);
 for(const s of [-1,1]){
  for(let j=0;j<2;j++){
   const x=2.956*s,y=7.812+j*.127;
   e.face([x,y,.232],[x,y+.066,.232],[0,y+2.427,.232],[0,y+2.351,.232],j?trim:shadow);
  }
 }
 move(4.294,-2.711);
 box(0,-.126,-1.193,3.264,4.511,2.386,gray,e.lap,2.211);
 d.entry(-.261,1.121,{w:1.251,height:2.556,leaf:0x5c4438,trim,glass:true,lights:.291});
 // The cone is a separate roof. Its peak is estimated between returns
 // in the top metre cells rather than at the highest single point.
 const cx=4.873,cz=-5.824,r=2.129;
 const p=(a,y,t)=>[cx+t*sin(a),y,cz+t*cos(a)];
 move();
 for(let i=0;i<12;i++){
  const a=(i-.5)*PI/6,b=a+PI/6;
  e.face(p(a,-.176,r),p(b,-.176,r),p(b,10.179,r),p(a,10.179,r),gray,e.lap,.438,4.173);
  for(const y of [4.221,7.573,9.937]){
   e.face(p(a,y,r+.076),p(b,y,r+.076),p(b,y+.168,r+.076),p(a,y+.168,r+.076),trim);
  }
  e.face(p(a,10.064,r+.173),p(b,10.064,r+.173),p(b,10.294,r+.173),p(a,10.294,r+.173),trim);
  e.face(p(a,10.276,r+.212),p(b,10.276,r+.212),p(b,13.712,.018),p(a,13.712,.018),roof,tiles,.363,2.156);
 }
 pole(cx,13.611,cz,.056,1.466,shadow,.015,6);
 box(cx,14.499,cz,1.237,.044,.063,shadow);
 e.face([cx-.631,14.331,cz],[cx-.282,14.491,cz],[cx-.631,14.707,cz],[cx-.631,14.707,cz],shadow);
 const vane=(x,y)=>[cx+x,14.671+y,cz];
 e.face(vane(-.281,.117),vane(.034,.02),vane(.225,.195),vane(-.137,.229),shadow);
 e.face(vane(.088,.158),vane(.217,.361),vane(.323,.27),vane(.178,.143),shadow);
 e.face(vane(-.133,.224),vane(-.295,.126),vane(-.452,.398),vane(-.202,.296),shadow);
 for(const j of [-1,0,1,2,3,4]){
  move(cx,cz,j*PI/6);
  const plane=r*cos(PI/12);
  for(const [y,t] of [[1.973,1.985],[5.16,1.952],[8.141,1.264]]){
   if(y<4&&j<1)continue;
   insert(2,0,y,plane+.042,.799,t,0xf4d296);
  }
  wall(.529,4.271,plane+.034,.079,5.773,trim);
 }
 // The front deck continues round a clipped corner and along the
 // western side. The floor and roof share the same turn.
 move();
 const front=.413,deck=1.119;
 const outline=[[-6.163,-9.998],[-6.163,-2.177],[-3.942,front],[6.569,front],[6.569,-3.956]];
 const inner=[[-3.102,-9.998],[-3.102,-3.035],[-2.719,-2.982],[4.496,-2.983],[4.486,-3.956]];
 for(let i=0;i+1<outline.length;i++){
  const [x,z]=outline[i],[u,v]=outline[i+1],[l,n]=inner[i],[r,s]=inner[i+1];
  const w=Math.hypot(x-u,z-v),mid=(x+u)/2;
  e.face([x,deck,z],[u,deck,v],[r,deck,s],[l,deck,n],wood);
  e.face([x,4.052,z],[u,4.052,v],[r,4.677,s],[l,4.677,n],roof,tiles,w/3.62,1.488);
  move(mid,(z+v)/2,Math.atan2(z-v,u-x));
  box(0,-.126,0,w,.987,.184,0xbdb4a1,stone,2.066);
  box(0,.851,0,w+.119,.271,.256,wood);
  box(0,3.886,0,w+.133,.168,.277,trim);
  box(0,3.767,0,w+.077,.123,.198,shadow);
  if(i!==2)e.balusters(-w/2,w/2,deck,0,0xa75c3e,.859);
  move();
 }
 for(const [x,z] of [...outline,[-6.163,-6.141],[-.974,front],[2.431,front],[5.451,front]]){
  e.post(x,deck,z,2.703,trim,.164,z===front);
 }
 e.balusters(-3.94,2.43,deck,front,0xa75c3e,.864);
 e.balusters(5.451,6.566,deck,front,0xa75c3e,.864);
 for(const x of [-3.942,-.974,2.431,5.451])for(const s of [-1,1]){
  if(x===-3.942&&s<0)continue;
  e.face([x,3.269,front],[x+s*.474,3.797,front],[x+s*.632,3.797,front],[x,3.124,front],trim);
 }
 e.gable(3.938,.564,3.751,3.64,4.056,1.177,gray,e.lap,roof,trim,.126);
 d.cornice(3.938,3.852,.505,3.672,trim);
 d.stoop(3.938,deck,2.954,.561,6);
 strip(3.938,1.89,2.294);
 strip(9.218,3.045,-25.12,true);
 // Clipped evergreen hedge between the public walk and the timber porch.
 for(const [l,r] of [[-10.385,2.693],[5.18,7.444]]){
  const n=Math.ceil((r-l)/4.181);
  for(let j=0;j<n;j++)box(l+(j+.5)*(r-l)/n,-.074,6.698,(r-l)/n+.003,1.588,.967,0xe1e3c6,hedgeLeaves,1.13);
  bed(l,r,6.804,Math.ceil((r-l)/.994),.862);
 }
 bed(-5.998,2.093,1.436,8,.726);
 bed(5.718,7.824,1.421,3,.73);
}

function eaves(h,e,d,insert){
 const {box,wall}=h;
 // Number 4. The chimney against the left eave, the size of the
 // upper bays and the small gate distinguish this from its neighbor.
 {
  const {move,lights,strip,picks,sides,bed}=streetLot(h,e,insert,532.735,-343.39,.337,13.306,.0163);
  const w=11.265,depth=9.514,y=6.186;
  e.mass(w,depth,y,white,e.lap);
  e.pitched(0,0,w,depth,y-.019,2.652,white,e.lap,0x69625b);
  sides(0,0,w,depth,[1.233,4.173],2);
  d.skirt(w,depth,.528,y-.126);
  d.chimney(-5.655,-4.489,-.172,9.756,.716,1.059);
  for(const u of [-3.574,0,3.574]){
   lights(u,4.032,1.187,1.612,0,green);
   if(u)lights(u,1.156,1.427,1.759,1,green);
  }
  d.entry(0,.588,{w:1.089,lights:.224,leaf:0x4c5349,glass:true});
  d.stoop(0,.588,2.099,.985,3);
  strip(0,1.405,1.827);
  strip(-7.376,2.929,-19.674,true);
  picks(-4.614,-.798,11.226,.874);
  picks(.798,4.547,11.226,.874);
  e.balusters(-.702,.702,.208,11.237,ivory,.951,true);
  for(const x of [-.714,.714])box(x,.196,11.19,.114,1.073,.128,ivory);
  bed(-5.468,-1.293,1.135,4,.862);
  bed(1.273,5.544,1.115,4,.791);
 }
 // Number 6. The oblique June 2026 view resolves the brown stoop
 // in the older image as six brick steps descending to the east.
 {
  const {move,point,lights,strip,sides,bed}=streetLot(h,e,insert,548.345,-346.13,.326,10.982,.0053);
  const w=9.064,depth=14.618,y=7.271,brick=0xe9b99f;
  move(-.122,-14.022);
  e.mass(8.853,2.629,3.337,white,e.lap);
  d.hip(0,0,8.853,2.629,3.321,.489,slate);
  move();
  e.mass(w,depth,y,white,e.lap);
  e.pitched(0,0,w,depth,y-.021,4.469,white,e.lap,0x565654);
  d.skirt(w,depth,.937,y-.136);
  sides(0,0,w,depth,[1.537,4.956],4);
  for(const s of [-1,1]){
   move(w*.5*s,-7.336,s*PI/2);
   for(const x of [-1.106,1.106])insert(0,x,7.846,.066,1.273,1.777);
  }
  move();
  for(const u of [-3.492,-1.746,0,1.746,3.492]){
   lights(u,4.631,.916,1.928,1,black);
   if(u)lights(u,1.594,.926,2.074,2,black);
  }
  d.entry(0,1.081,{leaf:white,w:1.116,fan:.348,lights:.214,height:2.285});
  box(0,-.166,1.032,2.403,1.245,2.089,brick,'redbrick',2.388);
  box(0,1.022,1.028,2.455,.081,2.117,0x9e5b47);
  for(const x of [-1.118,1.118])for(const z of [.277,1.981]){
   box(x,1.084,z,.042,.879,.041,black);
  }
  for(const y of [1.467,1.943]){
   box(0,y,1.981,2.254,.044,.049,black);
   box(-1.118,y,1.137,.043,.044,1.772,black);
  }
  move(1.183,1.127,PI/2);
  for(let j=0;j<6;j++){
   const top=.133+.158*(j+1),z=1.836-(j+.5)*.306;
   box(0,-.143,z,1.693,top+.143,.313,brick,'redbrick',2.323);
   box(0,top-.038,z,1.739,.042,.327,0xa05c46);
  }
  for(const x of [-.781,.781]){
   for(const [z,y] of [[.149,1.086],[1.683,.288]])box(x,y,z,.043,.874,.043,black);
   for(const t of [1.461,1.936])e.face([x,t,.114],[x,t+.048,.114],[x,t-.791,1.738],[x,t-.838,1.738],black);
  }
  move();
  pave(e,2.911,8.451,.426,1.891,.127,paving,'concrete');
  // Access to the small rear structure between 6 and 8.
  strip(10.448,4.873,-28.031,true);
  bed(-4.657,-1.502,1.076,4,.78);
  for(let j=0;j<4;j++)d.cedar(...point(5.389+.607*j,3.011),2.882+.133*j,.82,0x74876b);
 }
 // Number 8. Broad porch with a projecting dormer in the lower half
 // of the pitch. Tree cover masks the eastern end of the roof.
 {
  const {move,lights,strip,sides,bed}=streetLot(h,e,insert,567.96,-354.05,.3,12.319,-.0207);
  const gray=0x99a9b4;
  move(-4.902,-.322);
  e.mass(3.079,12.611,3.635,gray,e.lap);
  e.pitched(0,0,3.079,12.611,3.627,.712,gray,e.lap);
  insert(1,0,1.437,.078,1.836,1.669);
  move(.946,0);
  e.mass(10.764,12.638,7.123,gray,e.lap);
  d.hip(0,0,10.764,12.638,7.117,4.056,slate);
  sides(.946,0,10.764,12.638,[1.537,4.837],3);
  d.skirt(10.764,12.638,.934,7.071);
  box(.612,7.029,-1.621,2.984,1.621,3.883,gray,e.lap,2.466);
  e.gable(.612,.321,3.017,4.029,8.621,1.264,gray,e.lap,slate,ivory);
  for(const s of [-1,1])insert(1,.612+s*.557,7.218,.393,1.045,1.254);
  for(const x of [-3.617,-.661,2.448,3.673]){
   lights(x,4.784,1.218,1.786,1);
   if(x>-3)lights(x,1.641,1.198,1.979,2);
  }
  d.entry(-3.613,.966,{leaf:0x4e4941,glass:true,w:1.087});
  // Porch ends before the last pair of windows.
  box(-1.071,-.185,1.098,7.94,1.153,2.251,0xbaa997,stone,2.657);
  d.porch(-5.087,2.932,.987,2.903,2.201,[-4.981,-2.371,.215,2.812],[-4.738,-2.543]);
  d.stoop(-3.624,.991,2.335,2.211,5);
  strip(-2.682,1.491,3.663);
  strip(9.062,3.384,-21.146,true);
  bed(-.879,4.218,3.156,6,.763);
  bed(4.382,6.423,1.027,3,.672);
 }
 // Numbers 10 and 12. The building between them in perspective
 // is a low wing of 10. The next roof steps up twice toward Walnut.
 {
  const {move,lights,strip,sides,bed}=streetLot(h,e,insert,591.665,-364.245,.365,14.533,.0443);
  const paint=0xdcd5c7;
  move(4.465,.131);
  e.mass(3.408,5.789,3.327,paint,e.lap);
  e.pitched(0,0,3.408,5.789,3.317,1.103,paint,e.lap,0x696459);
  lights(0,1.112,2.256,1.595);
  move(-1.638,-.053);
  e.mass(9.117,8.713,6.263,paint,e.lap);
  e.pitched(0,0,9.117,8.713,6.245,2.466,paint,e.lap,0x696459);
  sides(-1.638,-.053,9.117,8.713,[1.195,4.27],2);
  for(const u of [-2.94,0,2.94]){
   lights(u,4.036,1.138,1.577,2,green);
   if(u)lights(u,1.131,1.295,1.698,3,green);
  }
  d.entry(0,.489,{leaf:0x554d45,glass:true,cap:.386});
  d.stoop(0,.489,1.93,.87,2);
  strip(-1.638,1.412,1.32);
  strip(7.967,2.862,-17.531,true);
  bed(-5.822,-2.97,1.205,3,.832);
  bed(-.516,2.18,1.073,3,.877);
 }
 {
  const {move,lights,strip,sides,bed}=streetLot(h,e,insert,611.425,-371.04,.325,14.737,.0043);
  const pale=0xd9d7ca,b=0xf4cdb9;
  move(-8.132,-6.868);
  e.mass(5.937,6.095,2.939,pale,e.lap);
  e.gable(0,0,5.937,6.095,2.921,.735,pale,e.lap);
  wall(-.318,.174,.057,3.926,2.372,0x948a7d);
  wall(-.318,.198,.071,3.838,2.289,ivory);
  for(let j=1;j<5;j++)wall(-.318,.197+j*.462,.085,3.841,.033,0xafab9e);
  move(-2.793,-1.506);
  e.mass(8.933,7.821,3.183,b,'redbrick');
  e.pitched(0,0,8.933,7.821,3.158,2.699,pale,e.lap,0x696057);
  for(const u of [-2.974,-1.746,-.518])lights(u,1.105,1.187,1.511,2);
  d.entry(2.103,.455,{w:1.108,height:2.103,leaf:0x58433b,glass:true});
  box(2.026,-.167,.881,3.089,.611,1.843,0xb6a896);
  box(2.019,2.826,.887,3.437,.185,1.892,ivory);
  for(const u of [.524,3.347])box(u,.436,1.583,.176,2.413,.161,ivory);
  move(6.095,.102);
  e.mass(10.076,11.539,4.523,pale,e.lap);
  e.gable(0,0,10.076,11.539,4.497,1.948,pale,e.lap,0x696057);
  sides(6.095,.102,10.076,11.539,[1.455],3);
  box(0,-.16,-5.779,10.141,1.216,11.621,b,'redbrick',2.407);
  for(const x of [-3.33,-2.127,1.618,2.808]){
   lights(x,1.782,1.144,1.785,2);
   wall(x,.373,.079,1.056,.49,0x555b5a,'lite');
  }
  strip(-8.671,3.038,-6.896,true);
  strip(-.72,1.278,.314);
  bed(1.324,10.546,1.111,10,.888);
 }
}

function bend(h,e,d,insert){
 const {box,wall}=h;
 {
  // Number 14. The street-facing white gable and paired attic lights
  // are at the far left of the view from the next lot.
  const {move,lights,strip,sides,bed}=streetLot(h,e,insert,633.755,-378.795,.377,15.087,.0564);
  e.mass(10.733,11.407,7.012,white,e.lap);
  e.pitched(0,0,10.733,11.407,6.989,3.382,white,e.lap,0x665e57);
  sides(0,0,10.733,11.407,[1.371,4.667]);
  for(const x of [1.732,3.973])lights(x,4.712,1.207,1.717,1);
  lights(3.981,1.463,1.264,1.893,1);
  d.entry(1.626,.898,{w:1.087,leaf:0x465449,glass:true});
  d.porch(.087,5.376,.889,2.789,2.019,[.216,2.969,5.264],[.519,2.788]);
  d.stoop(1.637,.896,2.153,2.111,5);
  move(-2.734,1.967);
  e.mass(5.384,2.446,7.072,white,e.lap);
  e.gable(0,0,5.384,7.026,7.056,2.795,white,e.lap,0x645e58);
  d.cornice(0,6.783,.047,5.331);
  for(const x of [-1.154,1.154]){
   lights(x,4.729,1.223,1.729,1);
   lights(x,1.454,1.245,1.924,2);
   lights(x*.476,7.416,.989,1.267,3);
  }
  strip(1.631,1.48,3.552);
  strip(7.684,3.166,-20.421,true);
  bed(-5.369,-.067,3.23,6,.837);
  bed(3.174,5.269,3.104,3,.776);
 }
 {
  // At 20 the upper windows belong to a much more distant wing.
  // A nearly flat group of returns to the left corresponds to a
  // small garage partly screened by a tree.
  const {move,lights,strip,sides,bed,picks}=streetLot(h,e,insert,655.995,-383.355,.34,12.38,.0193);
  const cream=0xe7d7b7,roof=0x655c53;
  move(.967,-12.382);
  e.mass(8.141,8.177,5.643,cream,e.lap);
  e.gable(0,0,8.141,8.177,5.612,1.344,cream,e.lap,roof);
  sides(.967,-12.382,8.141,8.177,[1.179,3.897],2);
  for(const u of [-2.036,2.036])lights(u,3.987,1.183,1.374,2);
  move(-8.808,-4.358);
  e.mass(5.261,4.42,2.604,cream,e.lap);
  box(0,2.512,-2.188,5.605,.161,4.788,ivory);
  box(0,2.665,-2.188,5.716,.066,4.921,roof);
  wall(-.568,.172,.04,2.938,2.124,0x605a4f);
  wall(-.568,.217,.054,2.779,2.031,ivory);
  for(let j=1;j<5;j++)wall(-.568,.201+j*.417,.067,2.78,.035,0xa9a69f);
  move();
  e.mass(10.419,12.631,3.037,cream,e.lap);
  e.gable(0,0,10.419,12.631,3.011,1.495,cream,e.lap,roof);
  sides(0,0,10.419,12.631,[1.012],4);
  lights(-3.372,1.015,2.079,1.501,1,green);
  for(const x of [1.337,2.514,3.686])lights(x,.973,1.173,1.553,3);
  d.entry(-.772,.443,{leaf:0x5e5143,w:1.031,glass:true,height:2.128});
  box(-.771,-.119,.556,1.839,.567,1.201,0xc6b6a3);
  box(-.772,2.781,.637,2.145,.174,1.455,ivory);
  strip(-.777,1.368,1.053);
  strip(-10.113,3.014,-4.383,true);
  // The two fence ends sit near the fifths of the view across the
  // street. Leave the grass strip between the pickets and the walk.
  picks(-7.621,-1.579,11.414,1.061);
  picks(.043,8.36,11.414,1.061);
  e.balusters(-1.45,-.089,.171,11.419,white,.999,true);
  move(8.351,5.104,PI/2);
  picks(-6.307,6.307,0,1.061);
  bed(-5.591,-1.871,1.055,4,.784);
  bed(.312,5.536,1.125,6,.731);
  bed(6.934,7.797,6.967,2,.946);
  bed(-5.237,-2.716,7.921,4,1.314);
 }
 {
  // 28 and 30 share a plan but the west end is distinctly taller.
  // The sidewalk turns toward Walnut near the center of this house.
  const {move,lights,strip,sides,bed}=streetLot(h,e,insert,681.205,-393.4,-.044,14.95,-.3817);
  const paint=0xe1ded4;
  move(-5.974,-.072);
  e.mass(7.716,8.858,5.703,paint,e.lap);
  e.pitched(0,0,7.716,8.858,5.676,1.423,paint,e.lap);
  sides(-5.974,-.072,7.716,8.858,[.987,3.477],2);
  for(const x of [-2.126,0,2.126])lights(x,3.576,1.083,1.526,1);
  lights(-1.196,1.064,2.716,1.567,2);
  insert(8,2.059,.424,.073,1.213,2.179);
  box(2.06,-.136,.566,1.938,.561,1.266,paving);
  move(3.734,.066);
  e.mass(11.94,8.857,3.039,paint,e.lap);
  e.pitched(0,0,11.94,8.857,3.01,1.313,paint,e.lap);
  sides(3.734,.066,11.94,8.857,[1.186]);
  for(const x of [-4.431,.664,2.066,4.511])lights(x,1.076,1.312,1.449,2);
  insert(9,-2.154,.437,.077,1.147,2.215);
  box(-2.157,-.142,.537,1.851,.588,1.173,paving);
  strip(-3.918,1.308,1.022);
  move();
  const edge=x=>15.122-.245*x;
  e.face([.936,.133,1.016],[2.209,.133,1.016],[2.209,.133,edge(2.209)+.077],[.936,.133,edge(.936)+.077],paving,'concrete',.767,7.114);
  bed(-9.657,-5.259,.996,4,.827);
  bed(-2.789,.169,1.113,4,.742);
  bed(2.765,9.789,1.269,7,.952);
 }
 garden(h,e);
}

// The taller iron fence visible from Moore follows the angled corner.
// Keep the clipped hedge behind it and clear of the sidewalk.
function garden(h,e){
 const points=[[489.483,-362.843],[488.83,-340.692],[486.941,-319.575],[490.199,-318.005],[503.212,-321.336]];
 for(let j=1;j<points.length;j++){
  const [x,z]=points[j-1],[u,v]=points[j];
  const w=Math.hypot(u-x,v-z),n=Math.ceil(w/2.854);
  h.at(x,z,Math.atan2(z-v,u-x));
  for(let i=0;i<n;i++){
   const mid=(i+.5)*w/n;
   h.wall(mid,.041,0,w/n,1.136,0x363932,'Garden railings',1,1);
   for(const y of [.238,1.016])h.box(mid,y,0,w/n,.054,.065,black);
   h.box(i*w/n,-.147,0,.084,1.389,.083,black);
   h.box(mid,-.093,-.934,w/n+.013,1.873,1.514,0xdce1b8,hedgeLeaves,1.115);
  }
 }
 // The conifer on the corner is among the measured pines in east-canopy.
 for(const [x,z,y,w] of [
  [489.815,-328.896,16.583,.854],[490.95,-342.408,13.861,.929],
  [534.486,-331.817,12.434,.933],[557.477,-339.064,22.421,.981],
  [566.514,-341.67,23.447,.862],[573.153,-343.96,7.692,.873],
  [590.07,-350.008,15.76,.856]
 ])e.gardenTree(x,z,y,w);
}

// The clipped map feature just behind the sidewalk at Moore corresponds
// to open lawn in the view. Kimble is farther back, between two lower hips.
function south(h,e,d,insert){
 const {box,wall}=h;
 const brick=0xf0c9b6;
 {
  const {move,point,lights,strip,sides,bed}=streetLot(h,e,insert,497.53,-284.22,-2.824,17.89,-.0031);
  move(-3.604,-9.682);
  e.mass(10.751,4.921,3.575,brick,'redbrick');
  d.hip(0,0,10.751,4.921,3.557,.899,slate);
  for(const [x,z,w,depth,y,rise] of [[-10.443,-1.528,5.043,8.352,3.327,1.191],[6.562,-.951,5.14,9.165,3.237,.809]]){
   move(x,z);
   e.mass(w,depth,y,brick,'redbrick');
   d.hip(0,0,w,depth,y-.017,rise,slate);
   for(const u of [-1.131,0,1.131])lights(u,1.119,1.108,1.632,1);
   sides(x,z,w,depth,[1.157],2);
  }
  const mid=-2.025,w=12.283,depth=10.044;
  move(mid,-.519);
  e.mass(w,depth,3.151,brick,'redbrick');
  box(0,3.108,-depth/2,w+.029,2.82,depth+.054,white,e.lap,2.425);
  e.pitched(0,0,w,depth,5.891,2.706,white,e.lap,slate);
  d.chimney(-5.995,-5.287,.153,10.287,.928,1.083);
  for(const x of [-4.324,-1.513,1.513,4.324]){
   lights(x,3.735,1.294,1.537,1,black);
   if(Math.abs(x)>3)lights(x,1.053,1.371,1.606,2,black);
  }
  for(const s of [-1,1]){
   move(mid+s*w*.5,-5.557,s*PI/2);
   for(const u of [-3.254,3.254])lights(u,3.761,1.147,1.476,2);
   if(s>0)lights(0,6.113,1.044,1.235,3);
  }
  move(mid,-10.563,PI);
  for(const u of [-4.195,-1.532,1.532,4.195])insert(3,u,4.192,.067,1.282,1.348);
  move(mid,-.519);
  // Two narrow posts and a triangular cap above the fanlight.
  d.entry(0,.342,{w:1.433,height:2.126,leaf:white,fan:.455,trim:ivory});
  box(0,-.146,.929,3.136,.484,1.937,0xd5c8b7,'concrete',1.963);
  box(0,.154,1.946,2.983,.102,.369,0xcbbfb0);
  for(const s of [-1,1]){
   e.post(s*1.346,.327,1.714,2.874,ivory,.171,false);
   e.light(s*1.594,2.009,.164);
  }
  box(0,3.104,.959,3.362,.152,2.081,ivory);
  d.pediment(0,3.268,1.982,3.312,.551,ivory,white);
  strip(mid,1.917,1.536);
  bed(-12.628,-8.289,-.391,5,.846);
  bed(-7.984,-3.736,.683,5,.757);
  bed(-.281,3.971,.711,5,.772);
  bed(4.715,9.118,.336,5,.917);
  for(const [u,v,y,r] of [[-7.862,.631,3.496,.921],[-4.516,.683,3.894,.91],[.571,.712,3.814,.981],[3.866,.754,3.452,.971]]){
   d.cedar(...point(u,v),y,r,0x6d8262);
  }
  // The green and gold lawn sign turns slightly toward Moore.
  move(6.567,11.653,.197);
  const gold=0xdbb775,emerald=0x315045;
  for(const x of [-.817,.817])box(x,-.153,0,.141,1.164,.14,emerald);
  box(0,.316,0,2.114,1.004,.176,emerald);
  wall(0,.376,.104,1.995,.951,gold);
  wall(0,.416,.118,1.914,.909,emerald);
  const arc=(t,r,z)=>[r*cos(t),1.317+.262*r*sin(t),z];
  for(let i=0;i<14;i++){
   const a=i*PI/14,b=a+PI/14;
   e.face(arc(a,0,.089),arc(a,1.054,.089),arc(b,1.054,.089),arc(b,0,.089),emerald);
   e.face(arc(a,.903,.107),arc(a,1.003,.107),arc(b,1.003,.107),arc(b,.903,.107),gold);
   e.face(arc(a,1.054,-.089),arc(a,1.054,.089),arc(b,1.054,.089),arc(b,1.054,-.089),emerald);
  }
  e.legend('KIMBLE|FUNERAL HOME',0,.594,.132,1.681,.628,null,'#efcc7f','600','Georgia');
 }
 {
  // Number 3. The right-hand gable is the tallest part of the roof.
  // The slight drop and setback on the left accommodate the garage.
  const {move,lights,strip,sides,bed}=streetLot(h,e,insert,527.53,-294.51,-2.7872,17.595,.0337);
  const gray=0xdededa;
  move(-7.117,-1.737);
  e.mass(7.501,8.417,4.586,gray,e.lap);
  e.pitched(0,0,7.501,8.417,4.563,1.741,gray,e.lap,0x605957);
  sides(-7.117,-1.737,7.501,8.417,[2.987],2);
  box(0,.106,.043,6.106,2.621,.209,ivory);
  for(const s of [-1,1]){
   const x=s*1.491;
   wall(x,.157,.166,2.881,2.455,0x797873);
   wall(x,.212,.176,2.783,2.334,white);
   for(let j=0;j<4;j++)wall(x,.679+j*.477,.19,2.774,.031,0x938f84);
   lights(x,2.966,1.425,1.273,3);
  }
  move(.227,-.232);
  e.mass(7.417,8.901,5.288,gray,e.lap);
  e.pitched(0,0,7.417,8.901,5.277,1.772,gray,e.lap);
  d.chimney(-3.487,-3.9,3.612,8.233,.823,.957);
  for(const x of [-2.426,0,2.426])lights(x,3.365,1.179,1.34,3);
  d.entry(-2.414,.267,{leaf:0x20384b,glass:true,height:2.139});
  for(const x of [0,2.426])lights(x,1.028,1.317,1.527,2);
  move(7.254,.031);
  e.mass(7.734,10.269,5.981,gray,e.lap);
  e.gable(0,0,7.734,10.269,5.962,2.127,gray,e.lap);
  sides(7.254,.031,7.734,10.269,[1.187,3.918]);
  box(0,-.178,-5.128,7.819,1.011,10.403,brick,'redbrick',2.394);
  for(const x of [-2.363,0,2.363]){
   lights(x,3.891,1.227,1.496,2);
   lights(x,1.241,1.392,1.478,3);
  }
  box(0,-.145,.571,7.766,.813,1.216,brick,'redbrick',2.396);
  box(0,.632,.583,7.89,.116,1.294,0xbfb5a5);
  strip(-7.101,5.613,-1.634,true);
  strip(-2.184,1.556,-.113);
  bed(-.567,3.075,.934,4,.714);
  bed(3.787,11.663,2.203,8,.927);
 }
}
