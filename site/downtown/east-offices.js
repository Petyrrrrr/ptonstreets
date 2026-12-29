// Office and service buildings facing the parish and Moran. The summer
// 2026 views resolve the entrance sides and open porch beyond the bus
// that obscured these fronts in 2011. See NASSAU-EAST.md.
import {anchor,ivory,slate} from './east-houses.js';
import {tiles} from './east-finishes.js';
const {PI}=Math;
const brick=0xe7baa4,green=0x2f4a3e;

export function eastOffices(h,e,d){
 whitePorch(h,e,d);
 offices(h,e,d);
 university(h,e,d);
 cleaners(h,e,d);
 corner(h,e,d);
 h.at();
}

// 215. The two wide fan transoms have open spaces between the curved
// white ribs. Leave the door and windows visible through the porch.
function whitePorch(h,e,d){
 const {box}=h;
 const {face,mass,apron,rearSash}=e;
 const {move}=anchor(h,576.958,14.177,PI+.04);
 const dark=0x252b2a;
 move(.141,-5.717);
 mass(7.477,12.916,6.217,brick,'redbrick');
 e.gable(0,0,7.477,12.916,6.217,1.063,brick,'redbrick',slate);
 move();
 mass(7.526,6.043,7.741,brick,'redbrick');
 e.pitched(0,0,7.526,6.043,7.73,1.014,brick,'redbrick',slate);
 d.cornice(0,7.494,.022,7.673,15);
 d.chimney(-2.581,-3.563,7.79,9.517,.54,.716);
 for(const x of [-2.414,0,2.414]){
  rearSash(x,4.623,1.227,2.104,ivory,.039,2,3,0x586260,dark);
  if(x>=0)e.sash(x,1.328,1.221,1.772,ivory,.024,2,3,0x535e62,dark);
 }
 d.entry(-2.292,.724,{leaf:0x3e443d,w:1.113,glass:true,lights:.181});
 d.porch(-3.74,3.74,.696,3.151,2.29,[-3.592,0,3.592],[-3.41,-1.341]);
 box(0,.059,1.124,7.474,.613,2.297,0xd4cfc2);
 d.stoop(-2.329,.703,2.168,.153,4,2.25,0xe6ddd0,.269);
 const z=2.306,y=3.095;
 for(const x of [-1.795,1.795]){
  const pt=(a,r)=>[x+1.669*Math.cos(a)*r,y+.578*Math.sin(a)*r,z];
  for(let j=0;j<12;j++){
   const a=j*PI/12,b=a+PI/12;
   face(pt(a,1),pt(a,1.114),pt(b,1.114),pt(b,1),ivory);
   if(j%2===0&&j)face(pt(a,0),pt(a-.023,1),pt(a+.023,1),pt(a,0),ivory);
  }
  box(x,y-.061,z,3.414,.079,.091,ivory);
 }
 for(const s of [-1,1]){
  move(s*3.759,-3.126,s*PI/2);
  for(const y of [1.342,4.666])for(const u of [-1.305,1.319])rearSash(u,y,1.109,1.767,ivory,.026,2,3);
  move(.141+s*3.74,-12.033,s*PI/2);
  for(const y of [1.197,3.972])for(const u of [-4.47,-1.899,1.038,4.039])rearSash(u,y,.908,1.514,ivory,.022,2,2);
 }
 apron(569.417,573.368,9.548,32.322,0xbcb6ab,'asphalt',.127);
}

function offices(h,e,d){
 const {at,box,xyz}=h;
 const {apron,mass,lap,rearSash}=e;
 apron(571.511,591.358,9.539,16.287,0xe5dcce,'concrete',.122);
 apron(581.749,583.811,14.114,34.148,0xb5b1a9,'asphalt',.126);
 // The narrow 217 property remains partly hidden by a street tree.
 {
  const x=586.831,z=14.371,w=5.227,depth=14.571,t=7.664,color=0xe3d5bf;
  at(x,z,PI+.04);
  mass(w,depth,t,color,lap);
  box(0,t-.071,-depth/2,w+.328,.196,depth+.309,slate);
  d.cornice(0,t-.327,0,w+.119);
  for(let j=-1;j<=1;j++)rearSash(j*w*.309,4.955,1.051,1.599,ivory,.051,2,2,0x50656c,green);
  const u=-w/2+1.046;
  d.entry(u,.479,{leaf:0x435146,glass:true,w:1.073});
  d.stoop(u,.486,1.671,.735,2);
  d.bay(.906,.042,.473,w-2.297,3.163,2.218,0xe0d8c9,ivory,3);
  box(0,3.622,1.123,w+.127,.117,2.567,ivory);
  const side=xyz(w*.502,0,-depth/2);
  at(side[0],side[2],-PI/2+.04);
  for(let j=-2;j<=2;j++)for(const y of [1.231,4.861])rearSash(j*depth*.177,y,.983,1.571,ivory,.018,2,2);
 }
 // 219. Three floors of red brick and a short flight to the right door.
 apron(591.32,600.533,9.544,20.657,0xd6c6ae,'concrete',.119);
 apron(592.036,594.646,9.541,15.733,0xbf8e78,'masonry',.13);
 at(595.568,15.695,PI+.018);
 mass(7.543,22.013,10.341,brick,'redbrick');
 box(0,10.264,-11.006,7.688,.171,22.321,0x625e58);
 d.cornice(0,10.034,.033,7.723,ivory,17);
 for(const x of [-2.404,0,2.404]){
  for(const y of [1.319,4.341,7.493]){
   if(x>0&&y<2)continue;
   rearSash(x,y,1.071,y<3?1.947:1.731,ivory,.037,3,4,0x536973,green);
  }
 }
 d.entry(2.262,.755,{leaf:ivory,w:1.272,glass:true,lights:.203});
 d.stoop(2.262,.741,2.31,.791,4,0,0xb98b74);
 for(const s of [-1,1])e.light(2.262+1.237*s,2.608,.099,0x31383a);
 const side=xyz(-3.771,0,-11.029);
 at(side[0],side[2],PI/2+.018);
 for(let i=-3;i<=3;i++)for(const y of [1.349,4.354,7.512])rearSash(i*3.034,y,.976,1.711,ivory,.037,3,4);
 fireEscape(h,e);
 for(const x of [591.783,594.981,598.032]){
  const z=x>595?14.303:13.586;
  e.planter(x,z,.427,.128);
  h.plant(x+.064,z-.133,1.103,.223,x>594?0xffd9d2:0xf06851,5);
 }
}

// A narrow handrail and open treads leave sky and brick visible across
// the drive. The actual flight count behind the front trees is uncertain.
function fireEscape(h,e){
 const {box,wall}=h;
 const {face}=e;
 const iron=0x333434,top=6.983,base=3.902,left=3.133,right=7.937;
 for(const y of [base,top]){
  box(5.538,y-.173,.567,5.288,.158,1.164,iron);
  for(let i=0;i<=24;i++)wall(2.933+.217*i,y,1.126,.024,.898,iron);
  box(5.538,y+.858,1.117,5.281,.064,.071,iron);
  for(const x of [2.933,8.144]){
   for(const v of [.116,.59,1.104])box(x,y,v,.049,.888,.047,iron);
   box(x,y+.856,.577,.067,.061,1.168,iron);
   face([x,y-1.277,.024],[x,y-1.14,.024],[x,y-.144,1.098],[x,y-.251,1.098],iron);
  }
 }
 for(const z of [.195,.989])for(const v of [0,.855]){
  face([left,base+v,z],[left,base+v+.081,z],[right,top+v+.081,z],[right,top+v,z],iron);
 }
 for(let i=0;i<17;i++){
  const u=(i+.5)/17,x=left+(right-left)*u,y=base+(top-base)*u;
  face([x-.146,y,.117],[x+.146,y,.117],[x+.146,y,1.01],[x-.146,y,1.01],iron);
  if(i%3===0)wall(x,y,.986,.037,.911,iron);
 }
}

function university(h,e,d){
 const {box,wall,plant}=h;
 const {mass,rearSash,apron,face}=e;
 const buff=0xebd4b9,blue=0x788e97;
 // 221–223. Both projecting windows sit to the right of the red door.
 // The copper hoods are visible even in the earlier view past the bus.
 apron(600.522,603.568,9.542,43.961,0xaaa49d,'asphalt',.116);
 apron(603.552,616.843,9.541,21.37,0xdad2c5,'concrete',.124);
 const front=anchor(h,609.146,13.514,PI+.014);
 const w=9.832,depth=5.928;
 mass(w,depth,10.683,brick,'redbrick');
 d.cornice(0,10.382,.067,w+.167,21);
 box(0,10.52,-2.957,w+.107,.198,depth+.155,0x655d58);
 for(const x of [-3.242,0,3.242]){
  for(const y of [4.523,7.618]){
   rearSash(x,y,1.401,1.928,ivory,.044,3,4,0x536263,blue);
   wall(x,y+1.948,.058,1.657,.147,buff);
  }
 }
 for(const u of [-.032,3.101]){
  d.bay(u,.017,.449,2.687,2.957,1.131,ivory,ivory,3);
  const edge=1.478;
  face([u-edge,3.551,1.317],[u+edge,3.551,1.317],[u+1.102,4.013,.02],[u-1.102,4.013,.02],0x648070);
  for(const t of [-1,1]){
   face([u+edge*t,3.551,1.317],[u+edge*t,3.55,.02],[u+1.102*t,4.013,.02],[u+1.102*t,4.013,.02],0x627969);
  }
  box(u,3.448,.663,2.958,.123,1.314,0x4f6b60);
 }
 const door=-3.198;
 for(const s of [-1,1]){
  box(door+1.044*s,.243,.101,.278,2.744,.222,buff);
  box(door+1.044*s,2.927,.117,.385,.171,.303,buff);
 }
 d.entry(door,.721,{z:.128,leaf:0xa33e31,w:1.144,trim:buff,lights:.263});
 e.arc(door,3.108,.17,.951,.248,buff,0x516166,14,.89);
 for(const s of [-1,1]){
  box(door+s*1.28,2.24,.16,.11,.24,.13,0x2a2e2e);
  wall(door+s*1.28,2.28,.23,.065,.14,0xffe4ad);
 }
 d.stoop(door,.715,2.463,.811,4);
 front.move(w/2,-2.946,PI/2);
 for(const x of [-1.286,1.587])for(const y of [1.102,4.438,7.524])rearSash(x,y,1.146,1.816,ivory,.019,2,4);
 const back=anchor(h,610.208,19.186,PI+.017);
 mass(11.37,25.172,10.252,brick,'redbrick');
 box(0,10.199,-12.573,11.624,.144,25.337,0x646462);
 for(const s of [-1,1]){
  back.move(s*5.688,-12.592,s*PI/2);
  for(let j=0;j<8;j++)for(const y of [1.267,4.414,7.603])rearSash((j-3.5)*3.179,y,1.072,1.732,ivory,.019,3,4);
 }
 // Keep the ivy off the windows and allow gaps between the runners.
 for(const [u,height] of [[-4.759,7.782],[-1.791,3.327],[4.719,5.417]]){
  for(let j=0;j<height/.456;j++){
   const [x,z]=front.point(u+.132*Math.sin(j),.075);
   plant(x,z,.343+j*.456,.339+.081*Math.cos(j),j%2?0x577445:0x406335,6);
  }
 }
}

function cleaners(h,e,d){
 const {at,box,wall,floor}=h;
 const {apron,mass,door,legend}=e;
 // 225. The older height grid shows an 8.6 m peak across the first
 // seven metres and a long independent workroom roof at 5 m behind it.
 apron(616.836,639.115,9.539,30.281,0xb9b4ad,'asphalt',.108);
 apron(629.362,639.098,30.239,54.746,0xb0aaa3,'asphalt',.109);
 apron(616.906,629.107,26.952,29.453,0xe0d5c6,'concrete',.131);
 at();
 for(let j=0;j<5;j++)floor(617.843+j*2.768,.132,24.244,.087,5.187,ivory);
 for(let j=0;j<6;j++)floor(636.249,.132,14.252+j*2.718,4.911,.083,ivory);
 h.models.push(['sedan',636.227,.115,18.334,PI/2,0xd5d4ce],['estate',636.271,.116,23.819,-PI/2,0x424d54]);
 // NJ tax mapping identifies a single commercial storey. Tall glazed
 // openings and the narrow light-brick piers read across the open lot.
 const pale=0xece2d0;
 const {move}=anchor(h,623.051,29.162,PI+.011);
 h.level(623.051,28.788,()=>{
  mass(11.717,7.571,7.157,pale,e.painted);
  d.hip(0,0,11.717,7.571,7.149,1.591,slate);
  box(0,-.129,.104,11.703,.753,.264,0xc2b8a7,'concrete',1.897);
  for(const s of [-1,1]){
   for(const x of [2.041,4.278]){
    const u=x*s;
    wall(u,.522,.037,1.919,4.74,0x3d4649,'lite');
    for(const y of [1.496,3.666])wall(u,y,.053,1.918,.071,0xa9aaa4);
    wall(u,.541,.059,.057,4.698,0x7f827f);
    box(u,.496,.156,2.035,.131,.374,ivory);
   }
   for(const x of [.929,3.147,5.404])box(x*s,-.133,.154,.277,5.461,.31,pale,e.painted,2.037);
  }
  box(0,-.133,.178,1.829,.356,.479,0xe2d3bf);
  door(0,.223,.104,1.434,2.746,ivory,'lite',.843);
  wall(0,3.006,.068,1.527,2.264,0x455154,'lite');
  box(0,2.917,.327,2.074,.127,.763,ivory);
  box(0,5.263,.153,11.782,1.551,.311,ivory,e.painted,2.243);
  box(0,6.712,.207,11.884,.198,.413,ivory);
  legend('CRAFT  CLEANERS',0,5.537,.327,8.734,.881,null,'#a33e35','bold','Arial');
  for(const u of [-3.2,0,3.2]){
   box(u,6.54,.44,.045,.045,.48,0x333434);
   h.pole(u,6.4,.64,.12,.1,0x333434,.035,8);
   h.pole(u,6.37,.64,.075,.028,0xffe4ad,.075,6);
  }
 });
 move(-5.851,-3.776,-PI/2);
 for(const x of [-2.87,-.657,1.508,2.991]){
  for(let j=0;j<10;j++){
   const p=h.xyz(x+.214*Math.cos(j*1.37),0,.068);
   h.plant(p[0],p[2],.453+.487*j,.532,0x4d733d,7);
  }
 }
 h.level(623.246,37.022,()=>{
  at(623.244,36.611,PI+.01);
  mass(11.758,30.126,3.261,pale,e.painted);
  e.gable(0,0,11.758,30.126,3.239,1.983,pale,e.painted,slate);
 });
 e.visit('Craft Cleaners','225',623.067,28.753,11.583,[623.728,4.916,PI-.028,.113]);
}

function corner(h,e,d){
 const {box,wall}=h;
 const {mass,apron,rearSash,lap}=e;
 const yellow=0xf1e4b6,pearl=0xd5d4ca,trim=0x48504e;
 // 229–231. The 3.4 m ledge extends in front of the two-storey wall,
 // then the taller main ridge continues across to Olden.
 apron(639.097,654.441,9.542,16.304,0xdbd2c4,'concrete',.121);
 apron(651.146,654.412,16.281,34.197,0xa9a59e,'asphalt',.103);
 for(const [l,r] of [[640.306,643.429],[646.113,650.822]]){
  const x=(l+r)*.5,w=r-l;
  apron(l,r,9.696,12.452,0xf8f3e7,'concrete',.168);
  box(x,.112,9.824,w,.151,.166,0xd2987b,'redbrick',1.116);
  for(const a of [l,r])box(a,.105,11.116,.129,.152,2.719,0xd2987b,'redbrick',1.116);
 }
 const {move}=anchor(h,645.638,14.994,PI);
 h.level(644.724,11.681,()=>{
  move(-.051,-8.843);
  mass(10.538,5.117,6.649,yellow,lap);
  box(0,6.579,-2.616,10.777,.18,5.423,0x6a6863);
  move();
  mass(10.676,9.138,6.499,yellow,lap);
  d.hip(0,0,10.676,9.138,6.536,2.953,0x454441);
  d.skirt(10.676,9.138,.622,6.415,trim);
  // The smaller roof occupies the left bay. Its peak and the dormer on
  // the right appear at almost the same height from the crossing.
  const bay=-2.834;
  box(bay,3.366,-.884,3.921,3.162,3.292,pearl,lap,2.477);
  e.gable(bay,.746,3.921,5.248,6.506,1.837,pearl,lap,slate,trim,.136);
  box(bay,6.418,.759,4.012,.147,.141,trim);
  rearSash(bay,6.722,.704,.851,trim,.797,2,2);
  for(const s of [-1,1])e.sash(bay+s*.768,4.143,1.085,1.646,trim,.791,2,3);
  rearSash(.423,4.103,.973,1.688,trim,.038,2,3);
  roundBay(e,move,3.289,3.687,3.287,2.889,pearl,trim);
  move(3.505,-.675);
  box(0,6.411,-1.399,2.11,2.03,2.848,yellow,lap,2.477);
  e.gable(0,.034,2.115,3.497,8.421,.817,yellow,lap,slate,trim,.13);
  rearSash(0,7.073,1.042,1.112,trim,.063,2,2);
  move();
  for(const x of [-3.719,-2.239,-.949,2.658,4.157])rearSash(x,1.037,1.037,1.841,trim,.049,2,3,0x536365);
  d.entry(.911,.649,{leaf:green,lights:.183,glass:true,trim,height:2.213});
  box(0,-.173,1.24,10.301,.674,2.487,0x635f5a,'masonry',1.566);
  d.porch(-5.084,5.074,.645,2.776,2.512,[-4.928,-2.408,-.241,2.083,4.931],[-.241,2.083],ivory,true);
  d.hip(0,2.523,10.176,3.094,3.587,.493,0x666864);
  d.stoop(.913,.644,2.324,.178,4,2.473,0xcabaae,.287);
  wall(0,3.304,2.638,10.408,.122,ivory);
  for(const s of [-1,1]){
   move(s*5.327,-4.441,s*PI/2);
   for(const x of [-3.221,-1.219,1.252,3.557])for(const y of [1.153,4.157])rearSash(x,y,1.079,1.519,trim,.032,2,3,0x657173);
   move(-.051+s*5.267,-11.407,s*PI/2);
   for(const x of [-1.232,1.23])for(const y of [1.223,4.183])rearSash(x,y,.971,1.429,trim,.024,2,3);
  }
 });
}

// Project the second-floor windows around a shallow segmented bay.
// The returns meet the clapboard directly above the flat porch roof.
function roundBay(e,move,x,y,width,height,wall,trim){
 const r=width/2,top=y+height,arc=1.393;
 const pt=(j,h,z=0)=>{
  const t=arc*(2*j/5-1);
  return [x+r*Math.sin(t),h,r*(Math.cos(t)-Math.cos(arc))+z];
 };
 for(let j=0;j<5;j++){
  const a=pt(j,y),b=pt(j+1,y),u=pt(j,top),v=pt(j+1,top);
  move();
  e.face(a,b,v,u,wall,e.lap,.328,.991);
  e.face(pt(j,top-.147,.037),pt(j+1,top-.147,.037),pt(j+1,top,.037),pt(j,top,.037),trim);
  e.face([x,top,-.077],u,v,[x,top,-.077],slate,tiles);
  const w=Math.hypot(b[0]-a[0],b[2]-a[2]);
  move((a[0]+b[0])/2,(a[2]+b[2])/2,-Math.atan2(b[2]-a[2],b[0]-a[0]));
  if(j>0&&j<4)e.rearSash(0,y+.411,w-.077,height-.947,trim,.022,2,2);
 }
 move();
}
