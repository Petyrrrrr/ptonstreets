// North Harrison between the medical offices and the old rescue squad
// building. See evidence/NASSAU-EAST.md. Local +Z faces the northbound
// roadway. Local +X points toward Franklin, to the right from across it.
import {ivory,slate,anchor,pave} from './east-houses.js';
const {PI,cos,sin}=Math;
const trim=0xefece3,cream=0xe4ddd2,brick=0xf2ccb5,iron=0x252c2e,glass=0x445861;
const paving=0xe5dacf;
const chalk=0xf8f4dc;
export function eastHarrisonNorth(h,e,d,insert){
 offices(h,e,d,insert);
 adventist(h,e,insert);
 pantry(h,e,insert);
 h.at();
}

function rail(h,e,x1,x2,y1,y2,z){
 const n=Math.ceil((x2-x1)/1.49);
 for(let j=0;j<=n;j++){
  const t=j/n;
  h.pole(x1+t*(x2-x1),y1+t*(y2-y1)-.043,z,.026,.949,iron,.026,5);
 }
 for(const y of [.459,.876])e.face([x1,y1+y,z],[x2,y2+y,z],[x2,y2+y+.056,z],[x1,y1+y+.056,z],iron);
}

// OSM 1023953882. The low central eaves are around 3.5–3.8 metres.
// A taller area of returns occurs only over the south end.
function offices(h,e,d,insert){
 const {box,wall,floor}=h;
 const {move,point}=anchor(h,1180.253,-790.947,-1.438);
 const w=25.32,y=3.64,depth=19.231;
 move(.109,0);
 e.mass(w,depth,y,brick,'redbrick');
 move(-5.418,-18.656);
 e.mass(14.22,3.574,3.612,brick,'redbrick');
 move();
 d.hip(.105,2.353,25.606,22.131,3.661,1.438,0x515154);
 d.hip(-5.427,-15.11,14.652,7.361,3.634,1.243,0x515154);
 // Sidewalk under the deep eave. The entry gable sits to the right
 // of the center of the one-storey wing.
 box(1.515,.052,.938,22.407,.897,2.229,0xcbc3b9,'concrete',1.579);
 floor(1.519,.981,.972,22.456,2.256,0xe4dccd,'concrete',13.4,1.279);
 const center=6.488;
 for(const u of [-11.259,-7.984,-4.883,-1.785,1.414,10.458]){
  box(u,1.385,.119,2.323,1.773,.209,cream);
  wall(u,1.498,.234,2.165,1.564,0x788997,'glazing',1,1,.827);
  wall(u,1.489,.267,.097,1.588,trim);
  // Transom muntin, lower brick sill & stone lintel for close-up legibility.
  wall(u,2.28,.268,2.16,.048,trim);
  box(u,1.29,.18,2.46,.11,.28,paving);
  box(u,3.16,.15,2.42,.12,.22,cream);
 }
 for(const u of [-9.317,-6.195,-3.016,.134,3.832,9.14,12.338]){
  box(u,.881,1.861,.194,2.734,.213,trim);
  box(u,.921,1.861,.275,.354,.274,cream);
  box(u,3.44,1.861,.29,.18,.29,trim);
 }
 box(.111,3.395,2.263,w+.383,.257,.46,trim);
 // Recessed eave soffit ceiling spanning between wall and colonnade beam.
 floor(.111,3.39,1.12,w+.1,2.2,0xd8d1c5);
 box(center,3.382,-.159,5.28,.369,5.557,trim);
 e.gable(center,2.623,5.251,5.583,3.738,1.727,trim,e.lap,slate,ivory,.219);
 // Decorative louvered oculus vent above the '211' address numerals in the gable.
 box(center,4.72,2.69,.78,.42,.12,ivory);
 wall(center,4.76,2.76,.62,.32,0x585c5e);
 e.legend('211',center,3.992,2.697,1.563,.578,null,'#253134','600','Arial');
 wall(center,.987,.099,4.224,2.365,0x343d45,'glazing');
 for(const s of [-1,1]){
  e.door(center+s*.543,1.019,.241,1.015,2.32,0x363a39,'glazing',.833);
  wall(center+s*1.614,1.198,.237,.928,1.885,0x718690,'glazing');
  e.light(center+s*2.32,2.45,.18,iron);
 }
 e.stair(center,3.76,.133,5,3.575,.341,.169,paving);
 // The ramp parallels the wall. Do not let its near edge cross the
 // mapped service lane along the front.
 const left=-13.469,right=-3.704,t=.972;
 e.face([left,.105,3.69],[right,t,3.69],[right,t,2.057],[left,.105,2.057],paving,'concrete',5.444,.908);
 e.face([left,.092,3.69],[right,.092,3.69],[right,t,3.69],[left,.105,3.69],0xb3ada4);
 rail(h,e,left,right,.104,t,3.682);
 rail(h,e,left,right,.104,t,2.074);
 box(right+.859,.064,2.834,1.729,.906,1.769,paving);
 rail(h,e,right,-1.994,t,t,3.691);
 rail(h,e,-1.979,4.613,t,t,2.092);
 rail(h,e,8.363,12.631,t,t,2.092);
 // South wing. The ground level is dark brick under white clapboard.
 move(18.339,.176);
 e.mass(11.166,8.536,3.136,brick,'redbrick');
 box(0,3.128,-4.281,11.186,2.74,8.595,0xece9e3,e.lap,2.624);
 e.pitched(0,.051,11.217,8.712,5.878,1.598,trim,e.lap,slate);
 for(const s of [-1,1]){
  move(18.339,s>0?.207:-8.413,s>0?0:PI);
  for(const u of [-3.785,-1.271,1.271,3.785]){
   insert(1,u,1.009,.09,1.254,1.686);
   insert(3,u,3.74,.089,1.157,1.493);
   for(const t of [-1,1])wall(u+t*.793,3.745,.057,.345,1.483,iron);
  }
 }
 move(23.967,-4.125,PI/2);
 for(const y of [1.035,3.684])for(const u of [-2.341,2.341]){
  insert(2,u,y,.076,1.157,1.513);
  for(const t of [-1,1])wall(u+t*.807,y,.038,.375,1.513,iron);
 }
 move(-12.604,-10.291,-PI/2);
 for(let i=-2;i<=2;i++)insert(1,i*3.482,1.316,.076,1.91,1.529);
 move(.035,-19.321,PI);
 for(let i=-3;i<=0;i++)insert(2,i*3.546,1.267,.059,1.651,1.569);
 move();
 pave(e,-24.64,-12.21,-28.143,12.93);
 pave(e,-12.427,24.85,3.72,13.39,.113);
 pave(e,-3.312,24.687,-28.64,-22.853,.108);
 pave(e,-24.577,-3.112,-28.677,-22.53,.107);
 pave(e,-24.736,-18.536,12.76,16.92,.103);
 pave(e,23.212,28.372,6.301,17.763,.106);
 // South hedge follows the outer edge of the visitor lot. Leave both
 // sidewalk returns clear and face the low office sign toward the road.
 for(let i=0;i<13;i++){
  const x=-12.693+2.816*i;
  floor(x,.141,10.967,.081,4.698,chalk);
  box(x+1.384,.119,12.945,1.833,.124,.163,0xb0aaa1);
  // Accessible blue stall indicator beside the ramp approach.
  if(i===0||i===1)floor(x+1.4,.143,10.95,1.05,1.05,0x2b679b);
  if([0,2,7,10].includes(i)){
   const [X,Z]=point(x+1.411,10.36);
   h.models.push([i===7?'estate':'sedan',X,.134,Z,-1.438+(i%2?0:PI),[0x39434b,0xbab9ba,0xddd8cd,0x64727b][i%4]]);
   h.shadow(x+1.411,.148,10.359,3.695,5.517);
  }
 }
 for(let i=0;i<14;i++){
  const u=1.102+1.493*i;
  h.plant(...point(u,14.329),.921,.993,0x97ac70,12);
  h.plant(...point(u,14.249),.434,.978,0x99ac64,7);
 }
 // Brick base, coping cap and low uplight housing on the UOA monument sign.
 box(-15.264,.05,12.584,3.02,.32,.76,brick,'redbrick',2.2);
 box(-15.264,.112,12.584,2.777,1.35,.592,0xeae6df);
 box(-15.264,1.45,12.584,2.94,.12,.72,trim);
 e.legend('UOA',-15.264,.623,12.912,2.397,.633,'#f6f3e9','#245971','700','Arial');
 for(const t of [-1,1])h.plant(...point(-15.264+t*1.916,12.594),.639,.823,0xb3b972,9);
}

// OSM 1023953881. A narrow steeple return is visible about five metres
// behind the front edge of the roof at 223.
function adventist(h,e,insert){
 const {wall,box,pole}=h;
 const {move,point}=anchor(h,1174.864,-842.499,-1.563);
 const w=10.891,depth=22.801,base=4.654,rise=3.793;
 move(.408,.128);
 e.mass(w,depth,base,brick,'redbrick');
 e.gable(0,0,w,depth,base,rise,brick,'redbrick',slate,trim,.287);
 box(0,.005,-depth/2,w+.033,.855,depth+.114,0xb3a896,'concrete',2.221);
 wall(0,.831,.058,w,.148,paving);
 box(0,8.011,-4.734,2.176,1.946,2.165,ivory);
 box(0,9.864,-4.734,2.368,.192,2.374,trim);
 // Corner pilasters and lower collar molding on the square belfry base.
 box(0,7.92,-4.734,2.34,.18,2.34,trim);
 for(const sx of [-1,1])for(const sz of [-1,1]){
  box(sx*1.04,8.02,-4.734+sz*1.04,.16,1.88,.16,trim);
 }
 for(let j=0;j<4;j++){
  move(.408,-4.606,j*PI/2);
  wall(0,8.852,1.101,1.164,.932,0x484744);
  for(let k=0;k<5;k++)wall(0,8.931+k*.171,1.127,1.201,.043,0x938878);
 }
 move(.408,.128);
 pole(0,9.991,-4.734,1.158,1.012,trim,.722,8);
 pole(0,10.928,-4.734,.845,4.329,trim,.083,8);
 // Brass/gold collar at the spire apex beneath the cross.
 pole(0,15.05,-4.734,.14,.15,0xc4a45c,.12,8);
 box(0,15.176,-4.734,.099,1.128,.11,trim);
 box(0,15.874,-4.734,.838,.099,.11,trim);
 for(const u of [-3.594,3.594]){
  box(u,1.639,.099,1.486,2.461,.134,trim);
  wall(u,1.751,.176,1.296,2.242,0x212a2e,'lite');
  for(const s of [-1,1])wall(u+s*.221,2.836,.211,.052,1.176,trim);
  for(const t of [2.823,3.408])wall(u,t,.221,1.297,.073,trim);
  box(u,1.566,.104,1.611,.116,.243,trim);
  const s=Math.sign(u);
  box(s*4.734,4.328,.132,2.112,.193,.455,trim);
  e.face([s*3.71,4.535,.399],[s*5.784,4.535,.399],[s*5.296,4.801,-.19],[s*3.71,4.801,-.19],slate);
 }
 const doorBase=1.881;
 box(0,doorBase,.092,2.78,2.337,.188,trim);
 for(const s of [-1,1]){
  const u=.57*s;
  wall(u,doorBase+.034,.191,1.122,2.168,0xd2cfca);
  for(const x of [u-.227,u+.227])for(const [y,t] of [[1.996,.911],[3.069,.919]]){
   wall(x,y,.207,.381,t,0xaaa59a);
   wall(x,y+.036,.216,.328,t-.072,trim);
  }
  box(.119*s,2.763,.239,.072,.284,.074,0x947345);
  box(1.29*s,1.842,.167,.178,2.38,.207,trim);
  const x=1.757*s;
  box(x,2.894,.089,.118,.496,.299,iron);
  box(x,3.071,.199,.228,.359,.225,ivory);
  pole(x,3.415,.195,.194,.159,iron,.032,4);
 }
 e.arc(0,4.139,.149,1.175,.186,trim,0x31383d,18,.858);
 box(0,4.068,.171,2.673,.126,.226,trim);
 wall(2.363,2.425,.086,.414,.548,ivory);
 // Two runs of steps separated by a broad level garden walk.
 box(0,.041,.69,3.792,doorBase-.041,1.511,paving);
 e.stair(0,3.723,.753,7,3.495,.333,(doorBase-.753)/7,paving);
 box(0,.049,5.507,3.201,.688,8.486,0xc5bdb1);
 pave(e,-1.633,1.633,3.522,9.746,.751,paving,'concrete');
 e.stair(0,11.001,.133,4,3.343,.33,.155,paving);
 pave(e,-1.679,1.679,10.976,13.442,.135,paving,'concrete');
 for(const s of [-1,1]){
  const l=1.612*s,r=5.807*s;
  e.face([l,.682,0],[r,.164,0],[r,.088,9.611],[l,.689,9.611],0xf6faee,'grass');
  e.face([l,.689,9.61],[r,.088,9.61],[r,.019,11.193],[l,.022,11.193],0xf6faee,'grass');
 }
 for(const s of [-1,1]){
  move(.408+s*w/2,.128-depth/2,s*PI/2);
  for(const u of [-8.477,-4.211,0,4.211,8.477]){
   insert(1,u,1.672,.054,1.379,2.255);
   for(const t of [-1,1])wall(u+t*.903,1.685,.04,.456,2.221,iron);
   wall(u,1.561,.063,1.668,.129,paving);
  }
 }
 move(-5.747,-16.511);
 e.mass(1.713,6.205,4.32,brick,'redbrick');
 move();
 // The asphalt on the south side joins the northern office drive.
 pave(e,6.717,22.228,-26.471,.215,.071);
 pave(e,10.223,22.227,.15,9.591,.074);
 pave(e,9.556,14.336,9.427,13.012,.085,paving,'concrete');
 // Striped church parking spaces and concrete wheel stops along the south lot.
 for(let i=0;i<5;i++){
  const pz=-22.0+i*3.1;
  h.floor(19.6,.085,pz,4.8,.08,chalk);
  box(21.4,.07,pz+1.55,.16,.12,1.75,0xb8b2a8);
 }
 // Framed double-post church bulletin sign with brick plinth and decorative caps.
 box(6.531,.05,8.894,2.45,.34,.44,brick,'redbrick',2.2);
 for(const s of [-1,1]){
  box(6.531+s*1.12,.064,8.894,.162,1.98,.172,trim);
  box(6.531+s*1.12,2.04,8.894,.23,.09,.23,ivory);
 }
 box(6.531,.757,8.873,2.184,.978,.16,trim);
 box(6.531,1.74,8.873,2.38,.12,.26,slate);
 e.legend('Princeton|Seventh-day Adventist',6.531,.813,8.986,2.069,.798,'#f5f3e7','#2a453f','600');
 for(const s of [-1,1]){
  for(const u of [2.638,4.093])h.plant(...point(.404+s*u,1.167),.98,.989,0xa1b778,10);
  for(let j=0;j<7;j++)h.plant(...point(.402+s*2.371,2.417+1.023*j),.836,.625,0x9ab260,7);
 }
 const [mx,mz]=point(8.535,5.78);
 h.at(mx,mz);
 pole(0,.032,0,.262,5.511,0x574b43,.104,7);
 for(let i=0;i<6;i++){
  const x=2.05*cos(2.39*i),z=2.08*sin(2.39*i);
  const y=4.982+i*.237;
  e.face([-.084,2.461,0],[.084,2.461,0],[x+.04,y,z],[x-.04,y,z],0x4b423b);
  h.plant(mx+x,mz+z,y+.924,2.563,0xde8787,12);
 }
 h.plant(mx,mz,7.372,3.445,0xf59387,22);
 h.shadow(0,.103,0,9.672,7.345);
}

// 237. The apparatus bays survive from the old first aid station. The
// June 2026 view identifies the current use on a sign in the office wing.
function pantry(h,e,insert){
 const {wall,box,floor}=h;
 const {move,point}=anchor(h,1166.947,-898.146,-1.43);
 const w=18.837,left=-16.001,right=left+w;
 const orange=0xffc397;
 move(left+w/2);
 e.mass(w,13.822,4.283,orange,'redbrick');
 box(-w/2+2.66,4.167,-4.384,5.452,.795,8.895,orange,'redbrick',2.526);
 floor(-w/2+2.656,4.966,-4.376,5.598,9.097,0x555b5a);
 floor(0,4.329,-6.915,w+.475,14.225,0x635a53);
 box(2.559,4.137,.359,w-4.989,.207,.835,paving);
 box(-w/2+2.672,4.785,.36,5.628,.185,.873,paving);
 move(9.427,-.207);
 e.mass(13.221,11.331,3.766,orange,'redbrick');
 box(0,3.726,-5.411,13.624,.233,12.181,paving);
 floor(0,3.965,-5.407,13.658,12.206,slate);
 move();
 // First bay is noticeably taller. Horizontal leaves and a narrow
 // soffit read separately on the approach from the north.
 for(const [i,u] of [-13.308,-8.683,-4.301,.129].entries()){
  const width=i===0?4.016:3.46,height=i===0?4.205:3.364;
  wall(u,.122,.038,width+.347,height+.224,0x584e47);
  wall(u,.164,.077,width,height,0xd9d7cc);
  const count=i===0?8:7;
  for(let j=1;j<count;j++){
   const y=.161+height*j/count;
   wall(u,y,.107,width,.033,0x968f84);
   wall(u,y+.034,.107,width,.026,0xf3f1ed);
  }
  // Glazed vision-panel row in the upper-middle leaf of each apparatus bay door.
  const winY=.161+height*(i===0?4.15:3.15)/count,winH=height/count*.62;
  for(let k=-1.5;k<=1.5;k++){
   const wx=u+k*(width*.225);
   wall(wx,winY,.118,width*.185,winH,0x495c66,'glazing');
   wall(wx,winY-.015,.124,width*.195,.024,0x6e6961);
  }
  // Bottom rubber weatherseal and central lift handle.
  wall(u,.145,.115,width,.06,iron);
  box(u,.82,.14,.28,.05,.06,iron);
  for(const s of [-1,1]){
   box(u+s*(width*.5+.064),.091,.108,.137,height+.266,.235,paving);
   // Yellow steel guard bollards flanking each bay jamb.
   h.pole(u+s*(width*.5+.26),.12,.52,.072,.96,0xdca62c,.068,8);
   h.pole(u+s*(width*.5+.26),1.07,.52,.074,.05,0xb88622,.05,8);
  }
  box(u,.102,.097,width,.097,.142,0x655e56);
  box(u,height+.223,.194,width+.435,.181,.347,0xc8baa6);
 }
 for(const x of [-15.872,-10.994,-6.506,-2.065,2.431]){
  box(x,.01,.104,.63,x< -12?4.853:4.153,.318,orange,'redbrick',2.475);
  // Exterior wall-pack lights mounted on the brick piers between bays.
  if(x>-15&&x<3)e.light(x,3.35,.28,iron);
 }
 // Aluminum downspout on the north outer corner pier & rooftop HVAC unit set back.
 h.pole(-16.12,.12,.16,.045,4.65,0xc7c4bc,.045,6);
 box(-5.2,4.35,-8.5,2.6,.95,2.1,0x8f9496);
 // Office lights stack four high in each narrow painted surround.
 const red=0x90392b;
 for(const u of [4.012,9.192,12.451]){
  wall(u,.343,-.138,1.305,3.187,red);
  for(let j=0;j<4;j++){
   const wy=.441+j*.771;
   wall(u,wy,-.104,1.112,.652,0x6d7e87,'glazing');
   wall(u,wy,-.092,.042,.652,red);
  }
  box(u,.251,-.093,1.441,.179,.334,paving);
  box(u,3.53,-.093,1.441,.11,.26,paving);
 }
 box(14.923,.095,-.06,1.625,2.795,.275,red);
 wall(14.924,.81,.102,1.208,1.731,0x666e70,'glazing');
 box(14.461,.809,.162,.057,.91,.088,cream);
 box(14.933,2.807,.121,1.846,.195,.566,paving);
 e.light(13.85,2.35,-.02,iron);
 // Concrete wheel stops and low shrub bed beside the north end of 237.
 for(let i=0;i<3;i++)box(5.2+i*2.9,.13,8.9,1.7,.13,.18,0xb4aea4);
 for(let i=0;i<5;i++)h.plant(...point(-17.6,1.2+i*1.15),.58,.72,0x7d9754,7);
 // An original re-typesetting of the cream and yellow panel. Small print
 // isn't legible enough in the available view to include here.
 box(6.531,1.33,-.134,3.326,1.492,.192,ivory);
 e.legend('PRINCETON ♡',6.53,1.913,-.008,3.272,.873,'#f3eee1','#232527','700','Arial');
 e.legend('MOBILE FOOD PANTRY',6.53,1.383,-.008,3.272,.542,'#e9bb45','#252624','700','Arial');
 e.legend('237',-2.076,2.349,.299,.615,.339,null,'#fbf3d9','700','Arial');
 wall(-2.075,1.671,.289,.451,.548,0xebe8de);
 wall(-2.075,1.699,.302,.395,.493,0x396690);
 move(16.1,-5.965,PI/2);
 for(const u of [-3.581,0,3.581])insert(1,u,1.183,.01,1.313,1.722);
 move(-16.016,-6.865,-PI/2);
 for(const u of [-4.352,4.127])wall(u,1.436,.022,1.616,1.138,glass,'lite');
 move();
 // A broad concrete apron leads into the four bays. Leave the through
 // sidewalk unobstructed, including the north end near the street tree.
 pave(e,-16.648,3.837,-.36,10.758,.128,0xc3bfb9,'concrete');
 pave(e,3.798,16.724,-.413,4.165,.132,paving,'concrete');
 pave(e,13.477,16.676,4.109,10.669,.127,paving,'concrete');
 pave(e,-20.801,-16.591,-14.452,7.891,.095);
}
