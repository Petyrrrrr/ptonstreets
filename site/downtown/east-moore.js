// Moore Street above Hamilton. The buildings at 99, 121 and 127 have
// distinctive street-facing garages. The west side at 96 has an open
// lawn, a dark blue door and a short two-rail fence along the walk.
import {ivory,slate,streetLot,pave,anchor} from './east-houses.js';
import {tiles,stone,plaster} from './east-finishes.js';
const {PI,cos,sin}=Math;
const white=0xf0ede5,black=0x303032,red=0xf2c3af,walk=0xded1bf;

export function eastMoore(h,e,d,insert){
 nearHamilton(h,e,d,insert);
 contemporary(h,e,d,insert);
 hawthorne(h,e,d,insert);
 stoneGables(h,e,d,insert);
 carriage(h,e,d,insert);
 westernMoore(h,e,d,insert);
 crowns(h,e);
 h.at();
}

// A low white fence with an opening for the drive across the street
// from the arched porch. The lengths of the returns are uncertain.
function westernMoore(h,e,d,insert){
 const {point}=anchor(h,473.531,-409.556,1.539);
 // Break the two rails at each approach as well as the central drive.
 for(const [a,b,n] of [[-13.884,-12.669,1],[-10.852,-1.884,3],[1.884,6.907,2],[8.846,10.756,1]]){
  for(let j=0;j<=n;j++){
   const x=a+(b-a)*j/n;
   h.box(x,-.119,0,.147,1.263,.151,white);
  }
  for(const y of [.446,.934])h.box((a+b)/2,y,-.104,b-a,.126,.092,white);
  const [x,z]=point(a,0),[u,v]=point(b,0);
  h.solids.push([x-.144,v-.112,u+.144,z+.112]);
 }
 pave(e,-1.792,1.792,-15.917,.797,.112);
 palePortico(h,e,d,insert);
 westernNeighbors(h,e,d,insert);
 e.gardenTree(471.649,-413.657,17.625,1.06,0x819352);
}

function palePortico(h,e,d,insert){
 // 96 Moore. The low peak is above the five steps, well below the
 // upper sash. The eaves and ridge heights are estimates under trees.
 const {box}=h;
 const {mass,lap,gable,sash}=e;
 const {lights,sides,bed,strip}=streetLot(h,e,insert,459.64,-417.57,1.573,14.659,.03427);
 const paint=0xefe2b7,blue=0x304461;
 const door=-.149;
 mass(12.345,11.88,7.265,paint,lap);
 d.hip(0,0,12.345,11.88,7.259,2.391,0x56585b);
 d.skirt(12.345,11.88,.929,7.133);
 d.cornice(0,6.957,.011,12.493,ivory,19);
 for(const x of [-3.614,door,3.446]){
  lights(x,4.539,1.229,1.781,6);
  if(x!==door)sash(x,1.473,1.386,1.878,ivory,.048,3,4);
 }
 d.entry(door,.956,{leaf:blue,lights:.215,w:1.062,height:2.308});
 box(door,3.529,.987,2.377,.186,2.048,ivory);
 gable(door,1.977,2.371,2.019,3.684,.781,white,lap,0x494b4f,ivory,.134);
 for(const s of [-1,1])e.post(door+s*1.023,.936,1.763,2.681,ivory,.114,false);
 d.stoop(door,.952,2.417,1.949,5,0,0xd1c3b0,.29);
 strip(door,1.439,3.31);
 bed(-5.908,-1.899,1.117,4,.759);
 bed(1.496,5.735,1.213,5,.712);
 sides(0,0,12.345,11.88,[1.493,4.539],3);
}

function westernNeighbors(h,e,d,insert){
 const {box}=h;
 const {mass,pitched,lap}=e;
 {
  // 92 Moore. The lower roof projects across the floor below the shutters.
  const {strip,lights,sides,bed}=streetLot(h,e,insert,458.135,-398.845,1.541,15.558,.00223);
  mass(15.261,9.688,6.788,white,lap);
  pitched(0,0,15.261,9.688,6.755,2.668,white,lap,slate);
  d.skirt(15.261,9.688,.784,6.613);
  const door=-.719;
  for(const x of [-6.129,-3.417,door,2.113,4.369,6.636]){
   lights(x,4.218,1.067,1.571,0,black);
   if(x!==door)lights(x,1.207,1.1,1.735,1,black);
  }
  d.entry(door,.813,{w:1.145,leaf:0x4f3934,glass:true});
  box(.041,.077,.799,14.766,.663,1.671,0xc9bea9,stone,2.484);
  d.porch(-7.352,7.436,.809,2.542,1.635,[-7.183,-4.781,-1.818,.437,3.285,5.516,7.284],
   [-1.798,.353],white);
  d.hip(.042,1.719,14.842,3.631,3.484,.783,0x5b5954);
  d.stoop(door,.807,2.016,.203,4,1.62);
  strip(door,1.243,2.966);
  bed(-7.156,-2.053,2.273,6,.65);
  bed(1.066,7.036,2.578,6,.737);
  sides(0,0,15.261,9.688,[1.466,4.306],3);
 }
 {
  // 102 Moore. A full porch is visible through the mature canopy.
  const {lights,strip,sides,bed}=streetLot(h,e,insert,459.325,-433.4,1.563,15.475,.02423);
  const color=0xe3e3dd;
  mass(11.588,10.762,7.153,color,lap);
  pitched(0,0,11.588,10.762,7.132,2.658,color,lap,0x666460);
  d.skirt(11.588,10.762,.742,7.016);
  for(const x of [-4.364,-1.593,1.588,4.266])lights(x,4.497,1.232,1.746,5);
  for(const x of [-4.364,1.588,4.266])lights(x,1.344,1.253,1.806,2);
  d.entry(-1.593,.783,{w:1.126,lights:.214,leaf:0x4a534c,glass:true});
  box(0,.075,1.157,11.381,.632,2.379,0xc4b8a8,stone,2.428);
  d.porch(-5.71,5.71,.779,2.692,2.412,[-5.533,-2.771,-.488,2.764,5.533],
   [-2.751,-.492],ivory,true);
  d.hip(0,2.462,11.526,5.012,3.598,.668,slate);
  d.stoop(-1.593,.777,2.066,.133,4,2.399);
  strip(-1.593,1.406,3.686);
  bed(-5.184,-3.187,3.092,3,.552);
  bed(.216,5.342,3.286,6,.72);
  sides(0,0,11.588,10.762,[1.329,4.436],3);
 }
}

// Open arched porch. The profile continues back to the door. Retain
// the dark inner curve at oblique angles along the sidewalk.
function archedHood(h,e,x,y,r,rise,depth){
 const p=(j,v,z)=>[x+(r+v)*cos(j*PI/14),y+(rise+v)*sin(j*PI/14),z];
 for(let j=0;j<14;j++){
  e.face(p(j,.145,0),p(j+1,.145,0),p(j+1,.145,depth),p(j,.145,depth),slate);
  e.face(p(j,0,0),p(j+1,0,0),p(j+1,0,depth),p(j,0,depth),0xa9a397);
  e.face(p(j,.145,depth),p(j+1,.145,depth),p(j+1,0,depth),p(j,0,depth),white);
 }
}

function nearHamilton(h,e,d,insert){
 const {box}=h;
 {
  // 85 Moore. The 2015 roof runs up to about 8.2 m and levels out
  // behind the steep face at the road. The right addition is lower.
  const {move,lights,strip,sides,bed}=streetLot(h,e,insert,501.715,-383.1,-1.6365,11.829,-.0338);
  const body=0xbdbdb6,depth=9.746;
  move(-.203,0);
  e.mass(12.116,depth,5.967,body,plaster);
  sides(-.203,0,12.116,depth,[1.346,3.847],2);
  const L=-6.277,R=6.277;
  e.face([L,5.911,.223],[R,5.911,.223],[R,8.181,-4.951],[L,8.181,-4.951],slate,tiles,3.47,3.122);
  box(0,5.941,-7.343,12.084,2.181,4.876,body,plaster,2.73);
  box(0,8.098,-7.425,12.554,.091,5.049,slate);
  box(0,5.751,.095,12.555,.213,.294,ivory);
  for(const x of [-6.038,6.038]){
   e.face([x,5.942,.055],[x,5.942,-4.99],[x,8.173,-4.99],[x,8.173,-4.99],body);
  }
  for(const x of [-4.575,-1.536,1.536,4.575])lights(x,3.699,1.249,1.559,1);
  for(const s of [-1,1]){
   lights(s*3.668,1.207,1.918,1.72,2);
   box(s*1.207,.808,1.312,.197,2.546,.199,white);
  }
  d.entry(0,.803,{leaf:0x3c423c,lights:.226,glass:true});
  d.stoop(0,.803,2.829,1.539,4);
  archedHood(h,e,0,3.282,1.165,.638,1.703);
  move(7.049,-1.879);
  e.mass(2.535,6.713,3.397,body,plaster);
  e.face([-1.407,4.179,.226],[1.433,3.356,.226],[1.433,3.356,-6.949],[-1.407,4.179,-6.949],slate,tiles,1.167,3.524);
  e.face([-1.268,3.365,0],[1.267,3.365,0],[-1.268,4.119,0],[-1.268,4.119,0],body);
  lights(0,1.263,1.478,1.652,3);
  strip(-.203,1.438,2.653);
  strip(-8.378,3.216,-16.263,true);
  bed(-5.981,-1.896,1.263,4,.886);
  bed(1.399,5.712,1.063,5,.819);
 }
 {
  // At 91 the high side gable returns above a low wing close to 85.
  const {move,lights,strip,sides,bed}=streetLot(h,e,insert,502.905,-401.105,-1.5994,12.437,.0033);
  move(5.463,-.762);
  e.mass(4.181,8.261,3.648,white,e.lap);
  d.hip(0,0,4.181,8.261,3.611,.655,slate);
  lights(0,1.379,2.534,1.793,2);
  move(-1.911,0);
  e.mass(11.168,9.081,6.887,white,e.lap);
  e.pitched(0,0,11.168,9.081,6.863,3.728,white,e.lap,0x656059);
  sides(-1.911,0,11.168,9.081,[1.324,4.552],2);
  for(const x of [-3.487,0,3.487]){
   lights(x,4.459,1.214,1.78,3,black);
   if(x)lights(x,1.366,1.263,1.984,1,black);
  }
  d.entry(0,.766,{w:1.073,leaf:0x2a3b42,lights:.211,cap:.39});
  d.stoop(0,.766,2.27,.981,4);
  d.chimney(5.439,-4.578,3.231,10.977,.731,.99);
  strip(-1.911,1.411,2.082);
  strip(-10.298,2.931,-17.225,true);
  bed(-7.052,-3.006,1.282,4,.784);
  bed(-.589,3.379,1.228,5,.773);
 }
}

// Richardson Smith's street front at 99 uses redwood across the garage
// and a horizontal band that carries through to the porch. The different
// slopes are apparent from the line of heights across the narrower wings.
function contemporary(h,e,d,insert){
 const {move,strip,bed}=streetLot(h,e,insert,502.265,-421.285,-1.5841,11.156,.0185);
 const {box,wall}=h;
 const redwood=0x935337,frame=0x4c4541,metal=0x5c6260;
 const slope=(A,B,a,b,t)=>{
  e.face([A,a,.143],[B,b,.143],[B,b,-t-.142],[A,a,-t-.142],metal);
  const low=Math.min(a,b);
  for(const z of [0,-t])e.face([A,low,z],[B,low,z],[B,b,z],[A,a,z],white);
  box(a>b?B:A,low-.073,-t/2,.147,.092,t+.283,frame);
  box(a>b?A:B,low-.067,-t/2,.084,Math.abs(a-b)+.067,t+.047,white);
 };
 move(-2.462,-5.932);
 e.mass(6.848,11.799,4.521,white,plaster);
 slope(-3.482,3.482,4.493,6.314,11.799);
 move(3.78,-11.575);
 e.mass(6.776,6.988,7.474,white,plaster);
 slope(-3.466,3.466,8.064,7.447,6.988);
 move(5.167,-1.073);
 e.mass(3.518,10.654,6.731,white,plaster);
 slope(-1.846,1.846,7.221,6.695,10.654);
 move(2.241,-5.912);
 e.mass(3.644,5.797,7.155,white,plaster);
 slope(-1.905,1.905,7.491,7.138,5.797);
 // Continuous wood band along the entry wall and across the doors.
 move(-.481,-.662);
 e.mass(11.793,5.534,3.51,redwood,e.lap,0,1.739);
 move();
 const c=-.538;
 box(c,3.517,-3.078,9.483,3.391,6.316,white,plaster,2.73);
 box(-.396,3.363,-.494,12.142,.236,1.878,frame);
 box(-.401,3.509,-.471,12.296,.098,2.08,white);
 box(c,6.811,-3.087,9.628,.113,6.516,frame);
 e.face([-5.488,6.904,.263],[4.379,6.904,.263],[4.379,9.328,-6.089],[-5.488,9.328,-6.089],metal);
 for(const x of [-5.267,4.192]){
  e.face([x,6.889,.079],[x,6.889,-6.239],[x,9.335,-6.239],[x,9.335,-6.239],white);
 }
 box(-.556,6.772,-6.166,9.56,2.606,.1,white);
 const glass=(x,y,z,w,t)=>{
  wall(x,y,z,w,t,frame);
  wall(x,y+.066,z+.021,w-.112,t-.122,0x809397,'lite');
 };
 for(const x of [-5.471,-4.431])glass(x,.601,-.603,.632,2.305);
 // Two horizontal-board doors and a recessed entry toward the right.
 for(const x of [-1.993,1.025]){
  wall(x,.142,-.612,2.983,2.682,frame);
  wall(x,.171,-.59,2.902,2.602,0xa65c3b,e.lap,1,1.074);
  for(let i=1;i<=3;i++)wall(x,.168+.648*i,-.574,2.913,.025,0x642e21);
 }
 glass(4.493,.279,-.582,1.41,2.614);
 box(4.916,1.037,-.463,.052,.755,.054,0xc1b499);
 for(const [x,w] of [[-3.384,2.071],[-.198,2.745],[2.651,1.111]]){
  glass(x,4.371,.105,w,1.501);
  if(w>1.5)wall(x,4.384,.156,.068,1.476,frame);
 }
 for(const s of [-1,1]){
  move(s<0?-5.917:6.931,-8.798,s*PI/2);
  for(const u of [-2.113,0,2.113])glass(u,1.263,.042,1.154,1.677);
 }
 move(3.911,-18.578,PI);
 for(const x of [-2.172,0,2.172])for(const y of [1.232,4.476])glass(x,y,.033,1.876,2.166);
 strip(-.512,6.143,-.748,true);
 strip(4.454,1.512,-.647);
 bed(-6.852,-3.998,1.213,4,.725);
 bed(5.836,7.713,1.344,3,.879);
}

// The two houses above Hawthorne have different garage openings. At
// 121 the lamps flank the white doors. At 127 the doors sit under a
// single shallow arch and have the proportions of carriage doors.
function doors(h,mid,w,y,top,trim,carriage){
 const {box,wall}=h;
 box(mid,y,-.09,w+.258,top-y+.128,.31,trim);
 wall(mid,y,.08,w,top-y,0x504b43);
 for(const s of [-1,1]){
  const x=mid+s*w*.249,b=w*.476;
  wall(x,y+.047,.091,b,top-y-.084,white);
  wall(x,y+.116,.106,b-.163,top-y-.242,0xc9c4b8);
  if(carriage){
   for(const dx of [-.215,.215]){
    wall(x+dx*b,y+.179,.117,b*.411,1.492,white);
    for(let j=1;j<=4;j++)wall(x+dx*b+(j-2.5)*b*.079,y+.181,.124,.015,1.485,0xc8c6c3);
   }
   for(const t of [-1,1])box(x+t*.096,1.017,.153,.036,.228,.041,black);
  }else{
   for(let i=0;i<3;i++)for(const t of [-1,1]){
    wall(x+t*b*.223,y+.177+i*.484,.118,b*.397,.428,white);
   }
  }
  for(let j=0;j<6;j++){
   wall(x+(j-2.5)*b*.143,y+1.745,.119,b*.128,top-y-1.927,0x535958,'lite');
  }
 }
 box(mid,y,.132,.092,top-y,.11,trim);
}

function stoneGables(h,e,d,insert){
 // The replacement at 121 postdates the height survey. Keep the
 // outline's long axis and step the two stone gables from the front.
 const {move,point,bed}=streetLot(h,e,insert,505.55,-530.575,-1.6101,10.856,-.0065);
 const {box,wall}=h;
 const shingle=0x4c4e50,taupe=0xded5c4,slateGray=0xc3c6c3;
 // The main hip returns behind all three front projections.
 move(.317,-4.928);
 e.mass(13.171,20.978,6.324,taupe,e.lap);
 d.hip(0,0,13.171,20.978,6.301,2.826,shingle);
 move(.317,-25.942,PI);
 for(const x of [-4.745,-1.751,1.751,4.745])for(const y of [1.332,4.234])insert(1,x,y,.065,1.23,1.624);
 // Five sash windows along the north return. The lower openings
 // and the less visible side are a looser estimate.
 for(const s of [-1,1]){
  move(.317+s*6.586,-15.386,s*PI/2);
  for(let i=0;i<5;i++){
   const x=(i-2)*3.772;
   insert(2,x,4.078,.08,1.238,1.716);
   if(i!==3)insert(1,x,1.159,.08,1.239,1.839);
  }
  box(0,6.063,.078,20.831,.196,.235,white);
 }
 move();
 const p=(u,v,dy=0)=>[-6.485+u,6.346+u*.416+dy,-15.799+v];
 e.face(p(1.526,0),p(3.075,0),p(3.075,1.264),p(1.526,1.264),black);
 e.face(p(1.609,.101,.016),p(2.98,.101,.016),p(2.98,1.157,.016),p(1.609,1.157,.016),0x3f5560,'lite');
 // Overlapping gable faces are set roughly a metre apart in depth.
 for(const [x,z,w,y,rise,tint,k] of [
  [-2.854,-1.056,6.972,6.157,3.259,0xe8dfcf,stone],
  [-4.354,.023,4.583,5.921,2.236,0xeee5d4,stone],
  [3.782,-.104,5.823,6.048,2.071,slateGray,e.lap]
 ]){
  move(x,z);
  e.mass(w,6.112,y,tint,k,0,2.112);
  e.gable(0,0,w,8.093,y-.024,rise,tint,k,shingle,white,.246);
  for(const s of [-1,1]){
   box(s*(w*.5-.189),y-.304,.097,.904,.18,.446,white);
   box(s*(w*.5-.189),y-.143,.083,1.011,.062,.495,shingle);
  }
 }
 move(-4.354,.023);
 for(const s of [-1,1]){
  e.rearSash(s*.662,4.22,1.216,1.664,white,.053,2,2);
  e.rearSash(s*.734,1.298,1.335,1.897,white,.06,2,2);
 }
 move(-1.178,-1.056);
 e.rearSash(0,4.364,1.077,1.736,white,.043,2,2);
 d.entry(.611,.736,{w:1.166,height:2.288,glass:true,leaf:0x354345});
 box(.605,-.154,.784,2.494,.891,1.629,0xcac0ad,stone,2.287);
 box(.605,3.193,.81,2.837,.189,1.836,white);
 for(const u of [-.479,1.744])box(u,.737,1.391,.197,2.468,.187,white);
 d.stoop(.611,.736,2.142,1.639,4);
 move(3.782,-.104);
 for(const u of [-.727,.727])e.rearSash(u,3.933,1.344,1.826,white,.047,2,2);
 doors(h,0,5.133,.134,2.658,white,false);
 for(const s of [-1,1])e.light(s*2.754,2.201,.183);
 // Light cobbles border the asphalt and flare toward the walk.
 move();
 const bounds=[[.883,6.734,-.103],[.814,6.901,6.637],[-.402,7.213,9.327],[-1.414,7.663,10.978]];
 for(let i=1;i<bounds.length;i++){
  const [l,r,z]=bounds[i-1],[L,R,Z]=bounds[i];
  e.face([l,.116,z],[r,.116,z],[R,.116,Z],[L,.116,Z],0x9f9d99,'asphalt',.629,.584);
  for(const s of [-1,1]){
   const u=s<0?l:r,v=s<0?L:R;
   e.face([u,.127,z],[u+s*.319,.127,z],[v+s*.319,.127,Z],[v,.127,Z],0xf7f1e5,stone,.307,(Z-z)/1.569);
  }
 }
 pave(e,-1.479,1.153,1.632,3.573,.133,walk,'concrete');
 bed(-6.647,-2.018,1.241,6,.733);
 for(let i=0;i<6;i++){
  const [x,z]=point(-6.012+i*.678,3.191);
  h.plant(x,z,.578,.836,0xa35867,9);
  h.plant(x,z,1.119,.847,0xe6798d,11);
 }
}

// A single weather vane on the eastern half of the ridge. The flat
// dark silhouette and two wheel cutouts are cues from the street.
function cart(h,e,x,y,z){
 h.pole(x,y,z,.029,1.169,black,.022,5);
 h.box(x,y+.448,z,1.771,.037,.041,black);
 const p=(u,v)=>[x+u,y+v,z+.017];
 const line=(u,v,r,s,w=.031)=>e.face(p(u,v),p(r,s),p(r+w,s+.019),p(u+w,v+.019),black);
 for(const x0 of [-.564,-.229]){
  for(let i=0;i<8;i++){
   const a=i*PI*.25,b=a+PI*.25;
   const q=(a,r)=>p(x0+cos(a)*r,.686+sin(a)*r);
   e.face(q(a,.123),q(a,.158),q(b,.158),q(b,.123),black);
  }
 }
 e.face(p(-.761,1.013),p(-.605,.802),p(-.164,.802),p(-.097,1.023),black);
 e.face(p(.087,.966),p(.441,.823),p(.632,1.04),p(.236,1.124),black);
 e.face(p(.429,.982),p(.661,1.081),p(.827,1.211),p(.534,1.346),black);
 line(-.193,.873,.321,.911);
 for(const [u,t] of [[.188,.06],[.283,.204],[.492,.547],[.524,.724]])line(u,.951,t,.562,.045);
}

function carriage(h,e,d,insert){
 const {move,point,lights,sides,bed}=streetLot(h,e,insert,505.945,-550.265,-1.5931,10.607,.0104);
 const {box,wall}=h;
 const cream=0xe3d1af,roof=0x818388;
 move(4.754,-11.713);
 e.mass(5.928,5.419,3.304,cream,plaster);
 box(0,3.291,-2.68,6.192,.136,5.762,roof);
 move(-2.042,-8.874);
 e.mass(8.481,8.644,5.535,cream,plaster);
 e.gable(0,0,8.481,8.644,5.512,2.984,cream,plaster,roof);
 sides(-2.042,-8.874,8.481,8.644,[1.141,3.621],2);
 move(.037,-.346);
 e.mass(14.707,11.773,5.382,cream,plaster);
 e.pitched(0,0,14.707,11.773,5.364,4.016,cream,plaster,roof,white);
 sides(.037,-.346,14.707,11.773,[1.082,3.537]);
 // Dark snow stops cross the narrow courses above the garage.
 for(let i=0;i<13;i++)for(let j=0;j<2;j++){
  const x=-.337+i*.574+j*.209,z=.751+j*.377;
  box(x,5.341+.683*z,-z,.094,.093,.124,black);
 }
 cart(h,e,4.886,9.363,-5.872);
 move(-3.315,.011);
 e.mass(6.981,6.486,5.542,cream,plaster,3.731);
 e.gable(0,0,6.981,6.921,5.516,2.991,cream,plaster,roof,white);
 for(const x of [-1.007,1.007])lights(x,4.016,1.359,1.795,1);
 // The left arch is a sheltered porch. Its depth is estimated. Keep
 // the inner jambs and soffit distinct in the oblique view from 121.
 const opening=1.877;
 for(const s of [-1,1]){
  box(s*2.662,-.184,-.813,1.579,3.917,1.646,cream,plaster,2.523);
  box(s*1.96,-.107,.064,.166,2.791,.168,0xeadcc4);
  const x=opening*s;
  e.face([x,.268,.127],[x,.268,-1.639],[x,2.677,-1.639],[x,2.677,.127],0x82745a);
 }
 for(let i=0;i<16;i++){
  const point=(j,x,z)=>[x*cos(j*PI/16),2.677+x*.472*sin(j*PI/16),z];
  const p=point(i,opening,.139),q=point(i+1,opening,.139);
  e.face(p,q,point(i+1,opening,-1.635),point(i,opening,-1.635),0x756953);
  e.face(p,q,point(i+1,2.046,.139),point(i,2.046,.139),0xeadcc4);
  e.face(point(i,opening,0),point(i+1,opening,0),
   [q[0],3.731,0],[p[0],3.731,0],cream,plaster);
 }
 box(0,.097,-.546,4.231,.198,2.268,0xb8ad9a);
 wall(0,.198,-1.591,4.087,3.612,0x574738);
 insert(9,0,.292,-1.555,1.555,2.431,0x75604c);
 move(3.727,-.346);
 doors(h,0,6.121,.116,2.688,white,true);
 for(let j=0;j<16;j++){
  const arc=(t,r)=>[r*cos(t),2.654+.133*r*sin(t),.132];
  const a=j*PI/16,b=(j+1)*PI/16;
  e.face(arc(a,0),arc(a,3.081),arc(b,3.081),arc(b,0),white);
  e.face(arc(a,3.067),arc(a,3.327),arc(b,3.327),arc(b,3.067),0xf5e8cd);
 }
 for(const s of [-1,1]){
  const x=s*1.58;
  for(const q of [-1,1]){
   const u=x+.529*q;
   e.rearSash(u,3.434,.954,1.487,white,.083,1,2);
   for(const d of [-.163,.163])wall(u+d,4.195,.159,.023,.694,white);
   wall(u,4.536,.165,.927,.025,white);
  }
 }
 e.face([3.16,-.136,.011],[3.969,-.136,.011],[3.637,1.763,.011],[3.16,1.763,.011],cream);
 move();
 e.face([-.077,.129,-.357],[7.598,.129,-.357],[7.77,.129,10.814],[-.881,.129,10.814],0xdcc5a0,'masonry',4.378,7.116);
 pave(e,-4.725,.114,.487,2.596,.133,0xdbc3a3,'masonry');
 bed(-7.298,-5.673,1.024,2,.866);
 bed(-7.873,-2.191,4.329,6,.779);
 const [x,z]=point(-6.757,3.219);
 e.gardenTree(x,z,10.673,.781,0x82a16d);
}

// The intervening houses have older and simpler roof profiles. Their
// sash positions and colors are estimates where hidden by street trees.
function hawthorne(h,e,d,insert){
 const {box}=h;
 {
  const {move,lights,sides,strip,bed}=streetLot(h,e,insert,503.7,-439.57,-1.63887,12.013,-.0361);
  const cladding=0xdfdfdc;
  move(5.319,-.347);
  e.mass(2.41,8.312,3.319,cladding,e.lap);
  d.hip(0,0,2.41,8.312,3.296,.477,slate);
  lights(0,1.091,1.562,1.577,2);
  move(-.47,0);
  e.mass(10.402,9.122,5.911,cladding,e.lap);
  e.pitched(0,0,10.402,9.122,5.887,2.698,cladding,e.lap);
  sides(-.47,0,10.402,9.122,[1.102,3.91],2);
  for(const x of [-3.163,0,3.163]){
   lights(x,3.791,1.184,1.56,3,0x3a4343);
   if(x)lights(x,1.161,1.324,1.725,1,0x3a4343);
  }
  d.entry(0,.576,{leaf:0x62463b,glass:true});
  d.stoop(0,.576,2.091,.938,3);
  strip(-.47,1.269,1.766);
  strip(8.523,2.798,-16.129,true);
  bed(-5.343,-1.628,.963,5,.76);
  bed(.789,4.557,.989,4,.882);
 }
 {
  // Number 107. The south-facing lean-to and the lower roof wrapping
  // round toward Hawthorne are distinguishable in the height profiles.
  const {move,lights,sides,strip,bed}=streetLot(h,e,insert,504.335,-458.345,-1.6216,12.023,-.0171);
  const paint=0xd5cebb;
  move(7.337,-3.167);
  e.mass(3.102,6.167,3.674,paint,e.lap);
  e.pitched(0,0,3.102,6.167,3.657,.539,paint,e.lap);
  lights(0,1.149,1.716,1.744,1);
  move(-5.197,.048);
  e.mass(3.112,9.787,3.285,paint,e.lap);
  d.hip(0,0,3.112,9.787,3.283,.872,slate);
  sides(-5.197,.048,3.112,9.787,[1.316],3);
  lights(0,1.216,1.779,1.617,1);
  move(.923,-.667);
  e.mass(9.99,10.409,5.399,paint,e.lap);
  e.pitched(0,0,9.99,10.409,5.378,2.119,paint,e.lap);
  sides(.923,-.667,9.99,10.409,[.996,3.376],2);
  for(const u of [-3.32,-1.099,1.104,3.31]){
   lights(u,3.484,1.096,1.394,3);
   if(u!==-1.099)lights(u,1.014,1.17,1.509,1);
  }
  d.chimney(4.866,-5.491,2.189,9.076,.795,.867);
  insert(8,-1.099,.469,.056,1.131,2.265);
  d.porch(-3.962,1.981,.469,2.537,1.829,[-3.794,-2.065,.112,1.807],[-2.02,.003]);
  strip(-.182,1.331,1.09);
  bed(-5.757,-1.278,2.163,5,.726);
  bed(.907,3.527,2.147,4,.841);
 }
 {
  // 4 Hawthorne presents its flank to Moore. A tall narrow return
  // and the brick gable close the view to the right of number 121.
  const {move,lights,sides,bed}=streetLot(h,e,insert,513.605,-497.045,-.0865,8.103,-.0075);
  const roof=0x676767;
  move(-.084,-6.589);
  e.mass(7.331,10.811,5.063,red,'redbrick');
  e.gable(0,0,7.331,10.811,5.046,2.734,0xd9c6a9,'stucco',roof);
  sides(-.084,-6.589,7.331,10.811,[1.179,3.282],3);
  move();
  e.mass(11.469,8.027,5.823,red,'redbrick');
  e.pitched(0,0,11.469,8.027,5.796,2.974,0xd9c6a9,'stucco',roof);
  sides(0,0,11.469,8.027,[1.104,3.786],2);
  d.chimney(5.532,-3.634,.369,10.416,.741,.997);
  for(const x of [-4.427,-2.225,0,2.225,4.427]){
   lights(x,3.792,1.18,1.548,1,black);
   if(x)lights(x,1.191,1.345,1.728,2);
  }
  d.entry(0,.617,{w:1.107,leaf:black,cap:.252,lights:.181});
  d.stoop(0,.617,2.119,.961,3);
  pave(e,-.731,.731,1.775,8.223,.123,0xd1b59a,'masonry');
  bed(-5.228,-1.164,1.341,5,.823);
  bed(1.164,5.035,1.224,5,.819);
  // No separate footprint for this garage. Approximate the rear
  // position with an offset from the clearer near end of the drive.
  pave(e,6.664,10.379,-9.638,8.171,.111,0xc3846c,'masonry');
  e.face([6.664,.111,-9.638],[10.379,.111,-9.638],
   [12.729,.111,-15.341],[8.918,.111,-15.341],0xc3846c,'masonry',2.089,3.119);
  move(10.807,-15.172);
  e.mass(4.276,6.477,2.673,white,e.lap);
  e.gable(0,0,4.276,6.477,2.661,1.421,white,e.lap,roof,white);
  h.wall(0,.118,.068,3.512,2.351,0x686661);
  h.wall(0,.167,.082,3.38,2.231,white);
  for(let i=-2;i<=2;i++)h.wall(i*.632,1.887,.109,.561,.324,0x3a4043);
  move(-5.742,-4.016,-PI/2);
  e.rearSash(0,6.065,1.274,1.715,white,.016,2,2);
 }
 {
  const {lights,sides,strip,bed}=streetLot(h,e,insert,506.445,-568.58,-1.6231,10.509,-.0196);
  const tint=0xd5d6cf;
  e.mass(12.361,9.343,3.392,tint,e.lap);
  e.pitched(0,0,12.361,9.343,3.364,3.483,tint,e.lap);
  sides(0,0,12.361,9.343,[1.105],2);
  for(const x of [-4.19,-1.433,4.082])lights(x,1.156,1.513,1.671,3,0x424b48);
  d.entry(1.365,.473,{leaf:0x404947,glass:true});
  box(1.365,-.127,.641,1.928,.609,1.363,walk);
  strip(1.365,1.351,1.213);
  strip(-8.227,2.913,-13.374,true);
  bed(-5.887,.006,1.094,7,.725);
  bed(2.597,5.94,1.227,4,.775);
 }
}

function crowns(h,e){
 // Match the larger crown groups, keeping their estimated trunk
 // positions outside the through route and clear of the entrances.
 for(const [x,z,y,w] of [
  [491.16,-388.456,22.422,.955],[490.628,-379.084,19.941,.904],
  [491.444,-399.259,20.784,.961],[491.936,-414.396,19.925,.896],
  [492.395,-429.251,17.612,.831],[492.674,-449.38,10.933,.853],
  [507.636,-486.131,16.828,.858],[518.988,-485.24,15.326,.804],
  [491.533,-532.484,6.449,.751],[496.697,-563.554,14.247,.826]
 ])e.gardenTree(x,z,y,w);
}
