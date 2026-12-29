// The south side from the university buildings opposite Moore Street to
// the two older frame offices just beyond Charlton. See NASSAU-EAST.md.
import {anchor,ivory,slate} from './east-houses.js';
import {shutterSlats,tiles as roofTiles} from './east-finishes.js';
const {PI}=Math;
const red=0xebc0aa,dark=0x303732,pale=0xeae7dc;

export function eastCharlton(h,e,d){
 halls(h,e,d);
 showroom(h,e,d);
 frameOffices(h,e,d);
 h.at();
}

// 199. The narrow clapboard house has an angled two-storey bay. Use
// the local frame of each wall so the shutters also wrap the corner.
function bayHouse(h,e,d){
 const {at,box,xyz,wall}=h;
 const {mass,rearSash,sash,gable}=e;
 const paint=0xc4c5c4,trim=0xf5f2e9,gray=0x656d6b;
 const scales=scallops(h),entry=-1.832;
 const reset=()=>at(497.376,12.144,PI+.047);
 reset();
 // Follow the long west wall beside the narrow service lane. This
 // retains over 40 cm of wall clearance after the camera margin.
 mass(6.304,16.602,8.597,paint,e.lap,0,2.457,.198,'side');
 d.hip(0,.012,6.304,16.602,8.587,2.051);
 d.skirt(6.304,16.593,.917,8.478,trim);
 d.cornice(0,8.252,.035,6.304,trim,16);
 const outline=[[-.534,-.026],[.273,1.052],[1.979,1.052],[2.831,-.026]];
 for(let j=0;j<3;j++){
  const [x,z]=outline[j],[r,s]=outline[j+1],w=Math.hypot(x-r,z-s);
  const [X,,Z]=xyz((x+r)/2,0,(z+s)/2);
  at(X,Z,PI+.047+Math.atan2(z-s,r-x));
  wall(0,.069,0,w,.692,0xaaa698,'concrete');
  wall(0,.741,0,w,7.704,paint,e.lap,1,3.147);
  wall(0,.709,.013,w,.928,0xe2e4e4,scales,w/1.42,.693);
  wall(0,3.833,.015,w,1.284,0xd1d3d4,e.lap,w/2.417,.521);
  for(const y of [.645,1.615,3.804,5.091,7.666,8.17])box(0,y,.011,w+.054,.106,.191,trim);
  box(0,8.417,.036,w+.135,.087,.208,slate);
  const g=w-.312;
  wall(0,1.746,.041,g+.161,2.067,trim);
  wall(0,1.804,.069,g,1.94,0x537165,shutterSlats,1,2.434);
  box(0,2.718,.085,g,.083,.086,trim);
  box(0,3.734,.059,g+.24,.128,.186,trim);
  sash(0,5.297,g*.712,2.147,trim,.024,2,2,0x6d777d,gray,true);
  for(const u of [-w/2,w/2])wall(u,1.717,.028,.081,6.441,trim);
  reset();
 }
 // A small sash breaks the hipped roof immediately above the bay.
 box(1.127,8.389,-.856,1.899,1.26,3.731,paint,scales,1.522);
 gable(1.127,1.007,1.899,3.812,9.629,.674,paint,scales,slate,trim,.114);
 sash(1.127,8.591,.823,.952,trim,1.012,2,2);
 // The six risers on the left face the street, just clear of the alley.
 sash(entry,5.267,1.185,2.088,trim,.036,2,2,0x65717a,gray);
 box(entry,1.077,.067,2.256,2.731,.252,trim);
 for(const u of [entry-.783,entry,entry+.783]){
  const main=u===entry,w=main?.899:.352,y=1.364,t=2.051;
  wall(u,y,.213,w,t,0x526468,'glazing',1,1,.795);
  if(main){
   for(const s of [-1,1])wall(u+s*w/6,y,.243,.036,t,trim);
   wall(u,y-.179,.247,w,.122,trim);
   box(u+.449,2.102,.291,.074,.093,.074,0xae945f,'brass');
  }
  for(let j=1;j<5;j++)wall(u,y+t*j/5,.244,w,.034,trim);
 }
 box(entry,3.463,.166,2.19,.108,.181,trim);
 d.cornice(entry,3.734,.098,2.344,trim);
 d.stoop(entry,1.131,2.124,.782,6,0,0xbab9b4,.283);
 for(const s of [-1,1])box(entry+s*.893,1.963,.499,.046,.051,.922,dark);
 const west=xyz(3.15,0,-8.31);
 at(west[0],west[2],-PI/2+.047);
 for(const u of [-5.779,-2.832,0,2.831,5.78]){
  for(const y of [1.583,5.279])rearSash(u,y,1.069,1.824,trim,.031,2,2);
 }
 at();
 e.apron(494.139,497.837,9.832,11.686,0x887960,'masonry',.151);
 for(const [x,z,r] of [[494.793,10.651,.604],[495.949,10.379,.581],[497.17,10.577,.629]]){
  h.plant(x,z,.627,r,0x84a04f,10);
  h.shadow(x,.154,z,1.953,1.331);
 }
}

// The arched opening on 201 is a pair of glass doors under a solid
// carved panel. The fan of leaves here suggests the relief at street level.
function archedEntry(h,e,x){
 const {box,wall}=h;
 const cream=0xd5c9b5,brown=0x393838,r=.916,y=2.926;
 for(const s of [-1,1]){
  box(x+s*1.034,.232,.081,.326,y-.169,.316,cream);
  box(x+s*1.034,.067,.088,.487,.798,.386,cream);
  box(x+s*1.034,y-.254,.117,.491,.238,.42,cream);
  const u=x+s*.433;
  wall(u,.265,.077,.874,2.598,brown);
  wall(u,.494,.108,.717,2.264,0x9caab0,'glazing');
  box(u-s*.278,1.281,.167,.043,.436,.128,0xb29251,'brass');
 }
 box(x,.112,.126,1.936,.174,.42,cream);
 box(x,y-.098,.127,1.904,.115,.193,cream);
 const point=(a,t,z)=>[x+Math.cos(a)*t,y+Math.sin(a)*t,z];
 for(let i=0;i<17;i++){
  const a=PI*i/17,b=PI*(i+1)/17;
  const R=i===8?1.316:1.207,z=i===8?.331:.282;
  e.face(point(a,r,.061),point(a,r,z),point(b,r,z),point(b,r,.061),0xb3a488);
  e.face(point(a+.004,r,z),point(a+.004,R,z),point(b-.004,R,z),point(b-.004,r,z),cream);
  e.face(point(a,R,.041),point(a,R,z),point(b,R,z),point(b,R,.041),0xb8ad99);
 }
 const relief=h.canvas('Charlton carved arch',256,128,g=>{
  g.fillStyle='#d9cdb8';g.beginPath();g.arc(128,128,128,PI,2*PI);g.fill();
  for(let i=0;i<13;i++){
   g.save();
   g.translate(128,128);g.rotate((i-6)*.221);
   g.fillStyle='#a3937a';g.beginPath();g.ellipse(2,-68,8,46,0,0,PI*2);g.fill();
   g.fillStyle='#ece3d2';g.beginPath();g.ellipse(0,-69,7,44,0,0,PI*2);g.fill();
   g.fillStyle='#c8b99e';g.fillRect(-1,-107,2,78);
   g.restore();
  }
  for(const r of [32,27,20,12]){
   g.fillStyle=r===32||r===20?'#b3a088':'#eee4d3';
   g.beginPath();g.arc(128,128,r,PI,2*PI);g.fill();
  }
 },'leaf');
 wall(x,y-.018,.144,1.867,.951,0xffffff,relief);
 e.light(x+1.597,2.375,.097,0x302e2a);
 box(x+1.594,1.399,.101,.418,.474,.119,0x2d2c29);
 wall(x+1.594,1.533,.177,.279,.115,0xafa38d);
}

// 201. The brick corner and rear block are separate hipped volumes.
function halls(h,e,d){
 const {at,box,xyz,wall}=h;
 const {mass,apron,rearSash,sash}=e;
 apron(493.992,513.103,9.539,16.714,0xd8cec0,'concrete',.122);
 bayHouse(h,e,d);
 at(505.456,10.944,PI+.046);
 mass(9.837,13.718,9.24,red,'redbrick',0,2.101);
 d.hip(0,0,9.837,13.718,9.229,2.192);
 d.cornice(0,8.789,.073,9.945,ivory,19);
 // Continue the base up to each jamb. A continuous plinth across
 // the whole wall would obscure the bottoms of both doors.
 for(const [l,r] of [[-4.956,1.575],[3.534,4.956]]){
  box((l+r)/2,-.097,.051,r-l,.779,.187,0xd7cdc0,'concrete',1.96);
  box((l+r)/2,.665,.077,r-l+.029,.096,.251,0xd4cab8);
 }
 const stone=0xd2c6b0;
 for(const x of [-2.794,-.013,2.757]){
  sash(x,5.212,1.468,2.347,ivory,.051,3,4);
  box(x,7.686,.074,1.781,.252,.221,red,'redbrick',1.903);
  box(x,5.021,.122,1.812,.175,.322,stone);
  e.face([x-.143,7.641,.219],[x+.143,7.641,.219],[x+.206,8.014,.219],[x-.206,8.014,.219],stone);
 }
 for(const s of [-1,1])for(let i=0;i<20;i++){
  const w=i%2?.691:.428;
  box((4.94-w/2)*s,.781+.401*i,.037,w,.363,.154,red,'redbrick',2.155);
 }
 // A broad papered pair to the left catches very little reflected color.
 box(-1.479,.838,.061,4.541,3.11,.233,stone);
 box(-1.479,.783,.08,4.635,.159,.363,stone);
 for(const s of [-1,1]){
  const u=-1.479+s*1.041;
  wall(u,1.036,.194,2.018,2.657,0x605851);
  wall(u,1.082,.207,1.916,2.554,0xdce2db);
  wall(u-.357,1.082,.218,.031,2.558,0xd3d7d0);
 }
 archedEntry(h,e,2.557);
 const p=xyz(-4.916,0,-6.889);
 at(p[0],p[2],PI/2+.046);
 for(const x of [-5.207,-2.569,0,2.563,5.193]){
  for(const y of [1.374,5.294])rearSash(x,y,1.33,2.422,ivory,.041,3,4);
 }
 at(507.492,24.564,PI+.047);
 mass(7.226,23.221,9.146,red,'redbrick');
 d.hip(0,0,7.226,23.221,9.124,1.952);
 for(const s of [-1,1]){
  const q=xyz(3.612*s,0,-11.611);
  at(q[0],q[2],PI+.047+s*PI/2);
  for(let j=0;j<8;j++)for(const y of [1.327,5.265])rearSash((j-3.5)*2.779,y,1.302,2.274,ivory,.023,3,4);
  at(507.492,24.564,PI+.047);
 }
}

function showroom(h,e,d){
 const {at,box,wall,xyz}=h;
 const {mass,apron,sash,rearSash,door,legend,visit}=e;
 // 203–205. The shop is on the Charlton side. The brick and white
 // fanlight entrance continue east toward the separate driveway.
 apron(523.719,540.137,9.539,13.134,0xdfcdb8,'concrete',.124);
 // The grass along the drive widens around the tree, then tapers again
 // beyond the showroom wing. Keep a clear strip along the east side.
 at();
 const edge=[[9.54,540.126],[19.184,540.126],[22.644,541.421],[24.852,541.421],[28.242,540.361],[41.778,540.361]];
 for(let j=1;j<edge.length;j++){
  const [z,l]=edge[j-1],[end,r]=edge[j];
  e.face([l,.109,z],[544.814,.109,z],[544.814,.109,end],[r,.109,end],0xaaa69d,'asphalt',.436,(end-z)/10.263);
 }
 // A second angle near the drive puts the fanlight beneath sash three.
 // Preserve the return by Charlton even where the apparent awning edge
 // projects across the back of that walk in the close view.
 const fan=.684,outer=7.191,shop=4.901;
 at(531.5,10.46,PI+.018);
 mass(2*outer,7.328,7.325,red,'redbrick',3.746,2.149,.187,'side');
 box(-2.625,-.17,-.113,9.104,3.959,.224,red,'redbrick',2.149);
 box(0,6.515,.032,14.462,.687,.184,ivory);
 box(0,6.417,.087,14.553,.141,.237,0xdedacf);
 d.cornice(0,7.146,.083,14.578,ivory,32);
 // An upward view reveals a second roof behind the strong white edge.
 // Only two shingled front gables can be resolved through the branches.
 pitchedShowroom(h,e,d);
 box(-2.628,.071,.025,9.161,.568,.191,0xd1c4ae);
 const bays=[-4.771,-1.936,fan,3.418,6.106];
 for(const x of bays){
  sash(x,4.327,1.058,1.619,ivory,.034,3,4,0x5d737e,dark,true);
  box(x,4.24,.09,1.22,.1,.17,ivory);
  box(x,5.96,.07,1.22,.11,.14,0xe0d6c2);
 }
 for(const x of bays.slice(0,2)){
  sash(x,1.081,1.167,1.916,ivory,.047,3,4,0x61767f,dark);
  box(x,3.011,.099,1.321,.168,.146,ivory);
 }
 d.entry(fan,.364,{leaf:0x3f3734,lights:.223,w:1.148,height:2.447,fan:.488,glass:true});
 for(const s of [-1,1]){
  box(fan+s*1.04,2.14,.14,.11,.25,.13,dark);
  wall(fan+s*1.04,2.18,.21,.065,.15,0xffe4ad);
 }
 d.stoop(fan,.362,1.913,.273,1,0,0xcaaba0,.246);
 // Keep the broad shop glass distinct from the taller residential lights.
 const tiles=h.canvas('Charlton tile showroom',512,256,g=>{
  const rect=(x,y,w,d,c)=>{g.fillStyle=c;g.fillRect(x,y,w,d)};
  rect(0,0,512,256,'#5d6765');
  const colors=['#a7a49b','#d2c3ac','#bdac9c','#a79e89','#d9cfb7','#c2ab92'];
  for(let j=0;j<6;j++){
   const x=11+j*84;
   rect(x,38,68,4,'#ddd2bc');
   rect(x,74,67,12,'#c9b891');
   for(let i=0;i<3;i++)rect(x,94+i*33,67,30,colors[(j*2+i)%6]);
   rect(x,198,68,18,'#534e43');
   rect(x+9,205,49,2,'#a9a69b');
  }
  rect(0,86,512,119,'rgba(58,79,92,.23)');
  rect(0,0,512,13,'#40494c');
 });
 // Two broad display windows turn into a recessed glass entrance.
 // The door is in shadow under the metal canopy when seen from the east.
 for(const [a,b] of [[1.823,shop-.838],[shop+.838,outer]]){
  const u=(a+b)/2,w=b-a;
  box(u,-.124,-.257,w,3.813,.872,ivory);
  wall(u,.637,.19,w-.158,2.794,0xffffff,tiles);
  const n=u<shop?3:2;
  for(let j=1;j<n;j++)wall(a+w*j/n,.637,.219,.042,2.794,ivory);
  box(u,.557,.221,w-.032,.097,.237,ivory);
  wall(u,2.942,.219,w-.041,.049,ivory);
 }
 box(shop,.141,-.689,1.706,3.551,.151,0x928e86);
 door(shop,.251,-.584,1.387,2.668,0xc9c6bc,'glazing',.823);
 wall(shop,3.001,-.574,1.401,.422,0x60747b,'glazing');
 box(shop,.079,-.141,1.719,.164,1.153,0xcfc4b5,'concrete');
 box(shop,3.431,-.234,1.704,.266,.827,ivory);
 const c=4.532;
 box(c,3.583,.105,5.389,.522,.319,0x55524d);
 legend('GARDEN STATE TILE',4.721,3.664,.273,4.671,.372,null,'#f4f3ec','600','Arial');
 for(const u of [2.95,4.72,6.48]){
  box(u,4.18,.38,.04,.04,.46,dark);
  h.pole(u,4.05,.58,.11,.09,dark,.03,8);
  h.pole(u,4.02,.58,.07,.025,0xffe4ad,.07,6);
 }
 box(c,4.082,.171,5.426,.079,.36,ivory);
 const p0=(x,y,z)=>[x,3.664-z*.282+y,z];
 e.face(p0(1.797,0,.105),p0(7.281,0,.105),p0(7.281,0,.881),p0(1.797,0,.881),0x505153);
 for(let j=0;j<=13;j++){
  const u=1.802+j*.419;
  e.face(p0(u,.023,.105),p0(u+.024,.023,.105),p0(u+.024,.023,.881),p0(u,.023,.881),0x717578);
 }
 box(c,3.343,.882,5.559,.086,.114,0x434544);
 legend('203',shop,3.057,-.552,.548,.312,null,'#f8edd6','bold','Georgia');
 visit('Garden State Tile','203',526.597,10.332,5.361,[527.221,-.963,PI-.054,.131]);
 const p=xyz(outer,0,-3.674);
 at(p[0],p[2],-PI/2+.018);
 for(const x of [-2.291,.121,2.468])rearSash(x,4.327,1.059,1.619,ivory,.015,3,4,0x617278,dark);
 for(const x of [-1.894,1.605])sash(x,1.184,2.411,1.861,ivory,.028,3,3);
 at(530.814,17.481,PI+.034);
 mass(12.069,4.187,7.268,red,'redbrick');
 at(528.802,21.589,PI+.038);
 mass(7.732,4.414,7.151,red,'redbrick');
 // Two wings with their own roofs stand back from the main corner.
 for(const [x,z,w,t,depth] of [[533.144,30.511,13.51,7.328,12.876],[535.167,44.804,15.26,7.139,13.768]]){
  at(x,z,PI+.024);
  mass(w,depth,t,red,'redbrick');
  // Differing ridge positions show in the height cells along Charlton.
  // The first tall gable crosses the central ridge toward that street.
  if(depth<13){
   e.gable(.144,0,10.741,depth,t-.011,3.649,red,'redbrick',slate,ivory,.153);
   e.pitched(3.628,-2.188,6.227,8.549,t-.019,3.233,red,'redbrick',slate);
   box(-5.621,7.251,-depth/2,2.191,.42,depth,red,'redbrick',2.1);
   d.hip(-5.621,-.049,2.191,depth-.117,7.66,.557);
  }else{
   e.gable(2.284,0,10.653,depth,t-.012,2.819,red,'redbrick',slate,ivory,.148);
   d.hip(-4.902,0,5.456,depth,t-.026,1.153);
  }
  const q=xyz(w*.501,0,-depth/2);
  at(q[0],q[2],-PI/2+.024);
  for(let j=-2;j<=2;j++)for(const y of [1.339,4.537])rearSash(j*2.523,y,1.073,1.873,ivory,.021,3,4);
  if(depth<13)rearSash(.032,7.643,1.061,1.678,ivory,.021,3,4);
 }
}

function scallops(h){
 return h.canvas('Charlton scallops',256,256,g=>{
  g.fillStyle='#e7e5dc';g.fillRect(0,0,256,256);
  g.fillStyle='#f5f4ee';g.strokeStyle='#c8c7c1';g.lineWidth=2.1;
  for(let j=0;j<=8;j++)for(let i=-1;i<=8;i++){
   const x=i*32+(j%2)*16,y=256-j*32;
   g.beginPath();g.moveTo(x-16,y-22);g.lineTo(x-16,y);
   g.arc(x,y,16,PI,0,true);
   g.lineTo(x+16,y-22);g.closePath();g.fill();g.stroke();
  }
 });
}

function pitchedShowroom(h,e,d){
 const {box}=h;
 const {face}=e;
 const shingle=scallops(h);
 // The crest lies behind the forward half of the brick corner. It falls
 // more quickly toward the stepped service wings than toward Nassau.
 const crest=-4.823,peak=9.803,y=7.3;
 for(const z of [.019,-7.448]){
  face([-7.344,y,z],[7.344,y,z],[7.344,peak,crest],[-7.344,peak,crest],
   slate,roofTiles,4.115,Math.hypot(z-crest,peak-y)/1.786);
  face([-7.344,y-.144,z],[7.344,y-.144,z],[7.344,y,z],[-7.344,y,z],ivory);
  for(const x of [-7.344,7.344])face([x,y-.124,z],[x,y,z],[x,peak,crest],[x,peak-.124,crest],ivory);
 }
 for(const x of [-7.188,7.188]){
  face([x,y,0],[x,y,-7.328],[x,peak,crest],[x,peak,crest],red,'redbrick',3.429,1.169);
 }
 // West return over the stair-step rear footprint. The heights suggest a
 // lower ridge parallel to Charlton, though the valley is partly obscured.
 e.gable(2.756,-5.884,7.211,9.631,7.189,1.426,red,'redbrick',slate,ivory,.112);
 // The valley comes nearly to the cornice. Keep the two fan arches
 // inside the corresponding rake as the pitch becomes steeper.
 for(const x of [.607,4.782]){
  box(x,7.244,-2.251,4.109,.307,4.468,ivory,shingle,1.637);
  e.gable(x,-.017,4.109,4.489,7.546,2.512,ivory,shingle,slate,ivory,.066);
  for(const s of [-1,1]){
   const u=x+s*.406;
   e.sash(u,7.647,.628,1.081,ivory,.009,2,3);
   e.arc(u,8.698,.036,.333,.088,ivory,0x59666a,10);
  }
  d.pediment(x,7.505,.087,1.816,.039,ivory,ivory);
 }
 for(let i=0;i<14;i++)box(-6.912+1.063*i,6.596,.149,.161,.551,.316,ivory);
}

function frameOffices(h,e,d){
 const {box}=h;
 const {mass,apron,sash,rearSash,pitched,gable}=e;
 const yellow=0xf1dfad;
 apron(544.807,571.526,9.538,16.304,0xd4c9b9,'concrete',.126);
 // White gable at 209. The shallow porch roof projects independently of
 // the upper wall. A narrower separate entrance sits beside the porch.
 const white=anchor(h,550.581,13.682,PI+.014);
 // A second ridge turns across the first. Carry only the low entrance
 // wing to the full eastern edge of the mapped outline near Nassau.
 white.move(0,-5.812);
 mass(10.202,5.949,7.057,pale,e.lap);
 pitched(0,0,10.202,5.949,7.057,2.695,pale,e.lap,slate);
 d.chimney(-2.766,-2.486,8.899,11.173,.663,.752);
 white.move(-1.835,-11.673);
 mass(6.588,1.243,6.425,pale,e.lap);
 box(0,6.371,-.622,6.812,.159,1.322,slate);
 white.move(-3.983,-.026);
 mass(2.184,5.873,3.79,pale,e.lap);
 box(0,3.718,-2.878,2.317,.193,6.023,ivory);
 white.move(.386,-.12);
 mass(8.212,8.396,7.143,pale,e.lap);
 gable(0,0,8.212,8.398,7.143,3.462,pale,e.lap,slate);
 box(0,6.962,-4.201,8.456,.236,8.679,ivory);
 d.skirt(8.212,8.396,.721,6.969);
 white.move(0,-.12);
 for(const x of [-1.261,1.051,3.327])rearSash(x,4.612,1.061,1.745,ivory,.036,2,2,0x5a7076,dark);
 for(const x of [-1.261,1.051])sash(x,1.336,1.087,1.936,ivory,.023,2,2);
 sash(.391,7.828,.961,1.326,ivory,.043,2,2);
 white.move();
 d.entry(-3.711,.728,{leaf:0x4c413b,glass:true,w:.994});
 d.entry(3.327,.728,{leaf:0x213f32,glass:true,w:1.116,z:-.043});
 for(const u of [-2.95,2.45,4.15]){
  box(u,2.38,.09,.1,.22,.12,dark);
  h.wall(u,2.42,.16,.06,.13,0xffe4ad);
 }
 d.porch(-2.514,4.816,.724,2.715,1.245,[-2.337,.123,2.201,4.673],[2.272,4.427],ivory,true);
 d.hip(1.151,1.163,7.113,2.828,3.582,.463);
 d.stoop(3.327,.723,2.024,.211,4,1.245);
 d.stoop(-3.711,.725,1.817,.816,4);
 white.move(4.493,-2.984,PI/2);
 for(const u of [-1.39,1.46])for(const y of [1.263,4.618])rearSash(u,y,1.122,1.719,ivory,.031,2,2);
 for(const s of [-1,1]){
  white.move(s*5.102,-8.718,s*PI/2);
  for(const y of [1.271,4.53])for(const u of [-1.443,1.415])rearSash(u,y,1.033,1.716,ivory,.029,2,2);
 }
 // 211 and 213 share a broad white porch and front steps. The rear
 // section levels off behind the two street-facing dormers.
 const pair=anchor(h,562.959,15.291,PI+.049);
 pair.move(.012,-8.677);
 mass(12.224,5.476,6.607,yellow,e.lap);
 box(0,6.601,-2.737,12.379,.173,5.603,slate);
 d.chimney(2.432,-4.928,6.195,8.277,.571,.643);
 pair.move();
 mass(12.286,8.881,7.227,yellow,e.lap);
 pitched(0,0,12.286,8.881,7.218,2.378,yellow,e.lap,0x61625d);
 d.skirt(12.286,8.881,.696,7.209);
 d.cornice(0,6.933,.033,12.411);
 for(const s of [-1,1]){
  e.dormer(s*3.042,-.681,7.517,1.73,1.441,.764,ivory);
  d.chimney(s*5.488,-4.531,8.394,10.918,.642,.891);
 }
 const blue=0x354857;
 for(const u of [-5.039,-3.024,-1.008,1.008,3.024,5.039]){
  rearSash(u,4.618,1.048,1.624,ivory,.036,3,4,0x576d6e,blue);
  if(Math.abs(u)>1.2)rearSash(u,1.197,1.039,1.825,ivory,.016,3,4,0x576d6e,blue);
  else d.entry(u,.813,{leaf:0x40554c,w:1.013,glass:true});
 }
 d.porch(-6.057,6.057,.807,2.869,1.746,[-5.876,-3.91,-1.959,1.959,3.91,5.876],[-1.96,1.96]);
 d.stoop(0,.806,3.615,.274,4,1.739);
 box(0,.09,.873,11.997,.557,1.769,0xb9afa0);
 box(-2.962,2.981,1.733,1.42,.391,.071,0x564635);
 e.legend('TAILORBIRD',-2.962,3.021,1.777,1.321,.291,'#523b2d','#f5e7c6','600','Arial');
 for(const s of [-1,1]){
  box(s*1.74,2.48,.09,.1,.22,.12,dark);
  h.wall(s*1.74,2.52,.16,.06,.13,0xffe4ad);
 }
 for(const s of [-1,1]){
  pair.move(s*6.147,-6.634,s*PI/2);
  for(const u of [-5.041,-2.747,-.207,2.318,4.947]){
   for(const y of [1.204,4.573])rearSash(u,y,.984,1.631,ivory,.031,2,3);
  }
  rearSash(-s*2.224,7.524,.933,1.119,ivory,.033,2,2);
 }
 e.hedge(557.673,560.781,11.417,.836,.813);
 e.hedge(565.199,568.435,11.618,.873,.811);
}
