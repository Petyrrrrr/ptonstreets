// The two blocks facing each other above Franklin Avenue. The east-side
// brick houses and the smaller offices opposite are split at the setbacks
// and the changes of roof height visible in the survey. See NASSAU-EAST.md.
import {ivory,slate,anchor,pave} from './east-houses.js';
import {shutterSlats,tiles} from './east-finishes.js';
const {PI}=Math;
const brick=0xf4ceba,pale=0xeae6dc,dark=0x24282a,stone=0xcbbfaa,blue=0x536272;
const walk=0xddd4c5,asphalt=0xb2aca5;

export function eastProfessional(h,e,d,insert){
 eastSide(h,e,d,insert);
 opposite(h,e,d,insert);
 dental(h,e,d,insert);
 divided(h,e,d,insert);
 h.at();
}

// Cross the grass verge at the local tangent. The verge is .154 m
// high. A small lip conceals its front edge and meets the asphalt
// well inside the shoulder, away from the traffic line.
function vergeDrive(e,l,r,start,edge,slope,verge=1.65){
 const corner=(x,depth,y)=>[x,y,edge+slope*x+depth];
 const strips=[[-.951,.114,0],[-.057,.184,0],[verge-.011,.184,.409],[verge+.261,.028,.46]];
 let prev=[[l,.114,start],[r,.114,start]];
 for(const [z,y,extra] of strips){
  const next=[corner(l-extra,z,y),corner(r+extra,z,y)];
  e.face(...prev,next[1],next[0],asphalt,'asphalt',(r-l)/10.284,(next[0][2]-prev[0][2])/10.284);
  prev=next;
 }
}

// Return walls on the low wings have small casements. Individual openings
// hidden by the adjacent buildings are less certain than the roof outlines.
function flanks(insert,move,x,z,w,depth,levels,cell=1,n=3){
 for(const sign of [-1,1]){
  move(x+w/2*sign,z-depth/2,sign*PI/2);
  for(let i=0;i<n;i++)for(const y of levels){
   insert(cell,depth*((i+.5)/n-.5)*.92,y,.061,1.126,1.319);
  }
 }
 move(x,z-depth,PI);
 for(const t of [-.32,0,.32])for(const y of levels)insert(cell,w*t,y,.067,1.15,1.313);
 move();
}

function lights(h,insert,x,y,w,t,cell,shutters=false,z=.075){
 insert(cell,x,y,z,w,t);
 if(shutters)for(const s of [-1,1]){
  h.wall(x+s*(w/2+.216),y+.011,z-.011,.384,t-.022,dark,shutterSlats,1,2.21);
 }
 h.wall(x,y-.089,z+.023,w+.129,.096,ivory);
}

function bed(h,point,l,r,d,n,t=.913,shade=0x92ab66){
 for(let i=0;i<n;i++){
  const [x,z]=point(l+(r-l)*(i+.5)/n,d);
  h.plant(x,z,t*.838,t,shade,9);
  h.plant(x,z,t*.409,t*.727,0x95a474,5);
 }
}
function garage(h,x,y,z,w,t){
 const {box,wall}=h;
 box(x,y,z,w+.275,t+.174,.193,pale);
 wall(x,y+.014,z+.106,w,t,0x88837b);
 wall(x,y+.063,z+.127,w-.091,t-.117,0xeee9df);
 for(let i=1;i<4;i++)wall(x,y+t*i*.251,z+.141,w,.043,0xbcb5ab);
 for(let i=0;i<4;i++){
  const u=x+(i-1.5)*w*.229;
  wall(u,y+t*.807,z+.154,w*.183,t*.116,0x575c5b,'lite');
 }
}

function eastSide(h,e,d,insert){
 const {box,wall}=h;
 // 181. The short outer wing is lower than the narrow forward gable.
 // A shallow pitched addition spans the full rear of the plan.
 {
  const {move,point}=anchor(h,1193.85,-681.845,-1.432);
  const w=8.141,depth=12.721,t=4.062;
  e.mass(w,depth,t,pale,e.lap);
  e.gable(0,0,w,depth,t,2.538,pale,e.lap,slate);
  flanks(insert,move,0,0,w,depth,[1.192]);
  move(-.311,-12.378);
  e.mass(13.091,5.476,2.919,0xeee8dd,e.lap);
  e.pitched(0,0,13.091,5.476,2.908,.832,pale,e.lap,slate);
  move(5.001,-6.124);
  e.mass(2.231,6.61,3.217,pale,e.lap);
  insert(2,0,1.031,.073,1.299,1.587);
  move();
  for(const u of [-.516,.713,1.942])lights(h,insert,u,1.141,1.229,1.759,0);
  lights(h,insert,.027,4.269,1.379,1.259,3);
  insert(8,-2.531,.451,.085,1.218,2.227);
  box(-2.494,.034,.751,2.191,.414,1.592,stone);
  box(-2.477,2.741,.698,2.514,.186,1.541,pale);
  for(const s of [-1,1])box(-2.479+s*1.067,.443,1.318,.161,2.382,.166,ivory);
  pave(e,-3.217,-1.797,1.456,18.072,.132,walk,'concrete');
  bed(h,point,-.871,3.764,1.014,5,.745);
 }
 // 187. The right-hand cross gable rises above a broad window and a
 // lower entrance. The mapped asphalt drive runs along each side.
 {
  const {move,point}=anchor(h,1186.295,-702.155,-1.433);
  const brown=0x705344;
  move(-3.339,-10.018);
  e.mass(12.336,8.877,2.936,pale,e.lap);
  d.hip(0,0,12.336,8.877,2.972,1.206,slate);
  flanks(insert,move,-3.339,-10.018,12.336,8.877,[1.016],1,2);
  move(-6.542,-1.944);
  e.mass(6.256,8.509,3.426,brick,'redbrick');
  e.pitched(0,0,6.258,8.473,3.411,2.063,brick,'redbrick',brown);
  e.sash(-1.033,1.066,3.341,1.723,ivory,.028,3,2);
  d.entry(1.811,.474,{leaf:0x554034,w:1.022,glass:true});
  box(1.771,.08,1.199,1.93,.392,2.424,stone);
  box(1.772,2.898,1.139,2.282,.185,2.426,ivory);
  move();
  const w=7.242,depth=10.127;
  e.mass(w,depth,4.706,brick,'redbrick');
  e.gable(0,0,w,depth,4.691,1.368,brick,'redbrick',brown);
  flanks(insert,move,0,0,w,depth,[.816,2.886],3,2);
  box(0,-.176,-depth/2,w+.039,.658,depth+.134,0xb8ac99);
  for(const u of [-1.763,1.763]){
   lights(h,insert,u,2.838,1.548,1.459,0);
   lights(h,insert,u,.765,1.492,1.505,3);
  }
  box(0,2.434,.045,w,.194,.158,ivory);
  pave(e,-5.56,-3.906,.162,12.949,.127,walk,'concrete');
  bed(h,point,-2.729,3.167,1.051,6,.689);
 }
 // 193. Two pairs of shutters over the brick ground floor, a pediment
 // above the left-hand door and an evergreen screen to the right.
 {
  const {move,point}=anchor(h,1186.625,-729.47,-1.44885);
  move(.124,-10.212);
  e.mass(11.556,6.047,3.226,pale,e.lap);
  d.hip(0,0,11.556,6.047,3.208,.789,slate);
  move(-5.263,-15.774);
  e.mass(7.129,6.953,3.141,blue,e.lap);
  d.hip(0,0,7.129,6.953,3.118,.937,slate);
  move(-8.823,-19.277,-PI/2);
  for(const x of [-1.617,1.617])garage(h,x,.076,.034,2.603,2.347);
  move();
  const w=11.321,depth=10.522;
  e.mass(w,depth,3.128,brick,'redbrick');
  box(0,3.094,-depth/2,w+.051,3.035,depth+.091,blue,e.lap,2.736);
  d.hip(0,0,w,depth,6.123,1.847,slate);
  flanks(insert,move,0,0,w,depth,[1.192,4.022]);
  for(const s of [-1,1]){
   box(s*(w/2-.068),3.093,.074,.172,2.948,.12,pale);
   for(const i of [-1,1]){
    const x=2.848*s+i*1.081;
    lights(h,insert,x,3.952,1.149,1.593,0,true);
    if(x>-3.5)lights(h,insert,x,1.126,1.216,1.666,2);
   }
  }
  box(0,3.027,.066,w+.093,.161,.187,ivory);
  d.entry(-3.942,.567,{leaf:0x404547,w:1.173,lights:.249,cap:.482,glass:true});
  d.stoop(-3.942,.567,2.316,.979,3);
  pave(e,-4.722,-3.162,1.676,16.432,.131,walk,'concrete');
  bed(h,point,-2.546,5.201,1.562,8,1.096,0x88a76a);
  bed(h,point,-6.387,-5.756,1.545,1,.878);
  // Low red maple at the left, separate from the taller canopy behind.
  const [x,z]=point(-6.837,6.981);
  h.pole(-6.837,-.192,6.981,.112,3.142,0x594331,.052,6);
  h.plant(x,z,3.036,1.932,0xe67576,17);
 }
}

function opposite(h,e,d,insert){
 const {box,wall}=h;
 // 182. A one-storey white gable hides a taller structure at the rear.
 {
  const {move,point}=anchor(h,1142.13,-685.905,1.686);
  move(-.393,-9.64);
  e.mass(8.101,9.894,5.953,pale,e.lap);
  e.gable(0,0,8.101,9.894,5.928,1.412,pale,e.lap);
  flanks(insert,move,-.393,-9.64,8.101,9.894,[1.161,3.813]);
  move(-.393,-9.64);
  for(const x of [-2.604,0,2.604])lights(h,insert,x,4.071,1.167,1.443,3);
  move();
  e.mass(10.203,10.018,3.109,pale,e.lap);
  e.gable(0,0,10.203,10.018,3.091,1.441,pale,e.lap);
  flanks(insert,move,0,0,10.203,10.018,[.997],1,3);
  for(const x of [-3.119,3.119])e.rearSash(x,.975,2.211,1.62,ivory,.063,3,2);
  d.entry(0,.376,{leaf:0x405261,glass:true});
  box(0,.066,.676,1.966,.308,1.426,stone);
  pave(e,-.714,.714,1.271,20.057,.132,walk,'concrete');
  bed(h,point,-4.919,-1.698,1.262,4,.835);
  bed(h,point,1.611,4.834,1.221,4,.813);
 }
 // 188. The low taupe wing is nearest the street. The garage returns at
 // the north with a pair of windows under the front gable.
 {
  const {move,point}=anchor(h,1148.095,-705.345,1.69);
  const taupe=0xbab1a0,shingle=0x645f58;
  move(.244,0);
  e.mass(8.161,17.056,3.183,taupe,e.lap);
  // The ridge rises slowly from the leading edge to a peak well behind
  // the tree. Each flank has one unbroken sloping eave.
  const l=-4.289,r=4.29,mid=-10.883,y=3.154,rise=2.742;
  for(const end of [.203,-17.271]){
   e.face([l,y,end],[r,y,end],[r,y+rise,mid],[l,y+rise,mid],shingle,tiles,2.647,4.643);
   for(const u of [-4.08,4.08]){
    e.face([u,y,end],[u,y,mid],[u,y+rise,mid],[u,y+rise,mid],taupe,e.lap,3.123,1.021);
    e.face([u,y-.096,end],[u,y+.056,end],[u,y+rise+.074,mid],[u,y+rise-.091,mid],pale);
   }
  }
  box(0,2.974,.093,8.46,.214,.292,pale);
  for(const x of [-2.577,-.623])lights(h,insert,x,1.037,1.314,1.57,1);
  d.entry(2.125,.443,{leaf:0x665648,w:1.139,glass:true});
  box(2.132,.107,.643,2.294,.337,1.466,stone);
  flanks(insert,move,.244,0,8.161,17.056,[1.162],2,4);
  move(7.36,-1.924);
  e.mass(7.363,11.714,4.839,taupe,e.lap);
  e.gable(0,0,7.363,11.714,4.824,1.137,taupe,e.lap,shingle);
  for(const x of [-1.626,1.626]){
   lights(h,insert,x,2.998,1.287,1.366,1);
   garage(h,x,.125,.053,2.82,2.452);
  }
  flanks(insert,move,7.36,-1.924,7.363,11.714,[2.921]);
  pave(e,4.146,10.421,-1.939,11.883,.107,asphalt);
  pave(e,1.154,4.193,1.231,2.672,.131,walk,'concrete');
  bed(h,point,-3.824,1.115,1.282,4,.747);
  // The driveway behind the garage is mapped separately as OSM
  // 976659506. The white arrow points inward, parallel to the drive.
  h.at(1152.889,-718.298,PI/2+.009);
  const chalk=0xe5e2d7;
  h.floor(0,.057,.627,.278,1.87,chalk);
  e.face([-.778,.057,-.279],[.778,.057,-.279],[0,.057,-1.651],[0,.057,-1.651],chalk);
 }
 // 194. Tall trees obscure much of the grey side gable. Keep the two
 // volumes distinct, one shifted almost two metres toward the street.
 {
  const {move,point}=anchor(h,1141.175,-737.745,1.7224);
  const grey=0xc0c3bf;
  move(-6.566,-1.864);
  e.mass(6.194,8.157,5.926,grey,e.lap);
  e.pitched(0,0,6.194,8.157,5.91,1.728,grey,e.lap);
  flanks(insert,move,-6.566,-1.864,6.194,8.157,[1.091,3.819]);
  move(-6.566,-1.864);
  for(const x of [-1.673,1.673]){
   lights(h,insert,x,3.851,1.228,1.557,1);
   lights(h,insert,x,1.112,1.297,1.624,2);
  }
  move();
  e.mass(7.544,9.916,6.183,grey,e.lap);
  e.pitched(0,0,7.544,9.916,6.162,1.688,grey,e.lap);
  flanks(insert,move,0,0,7.544,9.916,[1.057,3.913]);
  for(const x of [-2.349,0,2.349]){
   lights(h,insert,x,4.087,1.123,1.526,3);
   if(x)lights(h,insert,x,1.144,1.258,1.729,1);
  }
  d.entry(0,.481,{leaf:0x3d494b,glass:true});
  d.stoop(0,.481,1.88,.821,2);
  pave(e,-.686,.686,1.294,14.989,.133,walk,'concrete');
  bed(h,point,-3.491,-1.171,1.526,3,.849);
  bed(h,point,1.171,3.35,1.526,3,.846);
  // Red lawn sign. Only the street number is reproduced.
  move(-9.661,11.088,-.071);
  for(const s of [-1,1])box(s*.879,-.143,0,.085,1.683,.093,pale);
  box(0,.487,0,1.674,1.015,.116,0x9c3328);
  e.legend('194',0,1.053,.079,.898,.381,null,'#f1eadf','600','Arial');
  for(const y of [.723,.848,.953])wall(0,y,.089,1.117,.057,pale);
 }
 // 204. The portico is on the taller timber-clad block, over 27 m
 // from the sidewalk. A lower red-brick ell projects to the left.
 {
  const {move,point}=anchor(h,1126.195,-760.365,1.72875);
  move(-7.59,-2.453);
  e.mass(5.79,14.292,3.143,brick,'redbrick');
  e.pitched(0,0,5.79,14.292,3.12,1.194,brick,'redbrick',0x726255);
  for(const x of [-1.093,1.095])lights(h,insert,x,.981,1.28,1.482,2);
  flanks(insert,move,-7.59,-2.453,5.79,14.292,[1.127],1,4);
  move();
  e.mass(10.131,16.871,5.954,0x846657,e.lap);
  e.gable(0,0,10.131,16.871,5.929,1.893,0x846657,e.lap,0x71685f);
  flanks(insert,move,0,0,10.131,16.871,[1.109,3.917],2,4);
  for(const x of [-3.16,0,3.16]){
   lights(h,insert,x,3.811,1.27,1.444,1);
   if(x)lights(h,insert,x,1.117,1.364,1.59,1);
  }
  d.entry(0,.488,{leaf:0x3e3833,lights:.23,glass:true});
  box(0,.061,.878,2.997,.423,1.836,stone);
  for(const s of [-1,1])e.post(s*1.186,.486,1.461,2.593,ivory,.199,false);
  box(0,3.012,.867,3.131,.184,1.879,pale);
  d.pediment(0,3.191,1.819,2.931,.548);
  pave(e,-.843,.843,1.681,6.336,.126,walk,'concrete');
  pave(e,-13.012,-.693,4.791,6.358,.124,walk,'concrete');
  vergeDrive(e,-15.217,-11.943,-13.929,27.178,.0413,2);
  bed(h,point,-4.877,-1.919,1.443,3,.966);
  bed(h,point,1.923,4.916,1.454,3,.917);
 }
}

// 214 is turned about forty degrees relative to the street. The two
// shallow hips have tall louvred boxes near their ridges. They account
// for much of the difference between median and peak roof height.
function dental(h,e,d,insert){
 const {move,point}=anchor(h,1131.355,-779.83,.91031);
 const {box,wall}=h,taupe=0xc8bbb3,plum=0x896f78,trim=0xe6d6c8,roof=0x68686d;
 function vent(u,v){
  for(let j=0;j<4;j++){
   move(u,v,j*PI/2);
   wall(0,6.233,1.021,2.051,1.826,plum);
   wall(0,6.776,1.036,1.782,1.188,0x524c4f);
   for(let i=0;i<7;i++)wall(0,6.828+.161*i,1.049,1.733,.042,0xa59d99);
  }
  move(u,v);
  box(0,8.039,0,2.276,.151,2.248,roof);
 }
 function wing(x,z,w,depth,y,rise){
  move(x,z);
  e.mass(w,depth,y,taupe,e.lap);
  box(0,-.145,-depth/2,w+.084,1.158,depth+.116,0xb6998b,'redbrick',2.366);
  d.hip(0,0,w,depth,y,rise,roof);
  box(0,y-.283,-depth/2,w+.437,.289,depth+.464,plum);
 }
 wing(4.638,-5.141,9.476,9.716,4.543,2.066);
 move(9.387,-9.996,PI/2);
 for(const x of [-3.427,-1.151,1.151,3.427]){
  lights(h,insert,x,1.665,1.536,1.742,2);
  wall(x,3.416,.088,1.758,.183,plum);
 }
 move(7.467,-5.139);
 for(const x of [-.839,.839])lights(h,insert,x,1.627,1.394,1.709,4);
 move(4.677,-14.892,PI);
 for(const x of [-3.284,-1.126,1.126,3.284])lights(h,insert,x,1.613,1.326,1.852,4);
 wing(0,0,11.142,11.524,4.752,1.948);
 move(5.579,-2.513,PI/2);
 for(const x of [-1.261,1.261])lights(h,insert,x,1.607,1.584,1.827,4);
 move(-5.571,-5.752,-PI/2);
 for(const x of [-4.232,-1.459,1.459,4.232])lights(h,insert,x,1.666,1.578,1.779,3);
 move(-2.836,-11.551,PI);
 for(const x of [-1.417,1.417])lights(h,insert,x,1.659,1.555,1.736,2);
 move();
 for(const s of [-1,1]){
  const u=3.542*s;
  box(u,1.49,.079,2.833,2.044,.182,plum);
  for(const t of [-1,1])insert(3,u+t*.617,1.623,.191,1.233,1.738);
  box(u,1.402,.057,2.971,.132,.356,trim);
  wall(u,.337,.067,2.121,.462,0x584d4f,'lite');
  wall(u,.328,.079,.066,.469,ivory);
 }
 box(0,.847,.093,2.326,2.537,.167,plum);
 e.door(0,.884,.208,1.051,2.323,plum,'glazing',.851);
 for(const s of [-1,1]){
  wall(s*.817,1.087,.216,.406,1.964,0x7a8993,'glazing');
  e.post(s*1.389,.866,1.691,2.567,plum,.211,false);
 }
 box(0,-.064,.891,3.386,.944,1.996,stone,'concrete',1.773);
 box(0,3.387,.962,3.751,.204,2.192,plum);
 d.hip(0,2.048,3.561,2.124,3.599,.729,roof);
 e.stair(0,3.358,.127,5,2.869,.306,.151,walk);
 pave(e,-1.364,1.364,3.208,7.49,.13,walk,'concrete');
 pave(e,-1.365,13.71,6.192,7.482,.129,walk,'concrete');
 pave(e,12.402,13.713,-9.694,6.204,.128,walk,'concrete');
 vent(-.452,-5.796);
 vent(4.629,-10.06);
 // Several low rounded shrubs and flowering pockets face the road.
 move();
 for(const s of [-1,1])bed(h,point,1.938*s,5.781*s,1.151,4,1.034,0x88a158);
 bed(h,point,7.815,11.658,-2.341,4,.893);
 bed(h,point,14.194,16.787,-2.341,3,.844);
 for(let j=0;j<18;j++){
  const a=j*PI/17;
  const [x,z]=point(8.278+3.112*Math.cos(a),1.629+3.211*Math.sin(a));
  h.plant(x,z,.412,.529,0x9ba768,7);
  if(j%2===1)h.plant(x,z,.784,.299,j%3?0xf7b378:0xf792a8,5);
 }
 // The existing lot joins the access running behind the other offices.
 // Keep its entrance and the grass verge separate.
 h.at(1134.799,-797.588,1.69);
 vergeDrive(e,-1.829,4.836,-15.49,14.281,.0025,2);
 h.at(1147.336,-788.418,1.684);
 for(const s of [-1,1])box(s*.846,-.184,0,.103,1.626,.113,plum);
 box(0,.484,0,1.941,.902,.144,0xe9c962);
 wall(0,.524,.085,1.819,.823,0xffdf87);
 for(const [y,w] of [[.677,1.02],[.82,.86],[1.034,1.469]])wall(0,y,.103,w,y>1?.134:.077,0x8e724b);
}

// West side opposite 223. The dark crown and garage interrupt the
// sequence of low houses as seen across the divided carriageway.
function divided(h,e,d,insert){
 const {box}=h;
 {
  const {move,point}=anchor(h,1129.015,-834.005,1.707);
  // 222. The rear outbuilding has its own short ridge. Its door
  // direction and the exact extent of turning space are inferred.
  move(2.772,-19.676);
  e.mass(7.899,10.981,3.121,pale,e.lap);
  e.gable(0,0,7.899,10.981,3.097,1.418,pale,e.lap);
  move(6.732,-25.193,PI/2);
  for(const u of [-1.873,1.883])garage(h,u,.114,.052,3.272,2.354);
  move();
  pave(e,6.652,8.638,-28.901,-19.61,.113,asphalt);
  vergeDrive(e,8.621,11.943,-28.901,12.407,-.0103);
  move(5.11,-8.896);
  e.mass(6.428,7.181,3.109,brick,'redbrick');
  d.hip(0,0,6.428,7.181,3.092,1.272,slate);
  move(.893,-8.862);
  e.mass(2.881,3.102,2.831,brick,'redbrick');
  move();
  e.mass(15.841,9.082,3.128,brick,'redbrick');
  d.hip(0,0,15.841,9.082,3.109,1.074,slate);
  flanks(insert,move,0,0,15.841,9.082,[1.087],2,2);
  for(const x of [-6.143,-3.359,4.8,6.142]){
   lights(h,insert,x,1.113,1.249,1.511,3);
  }
  for(const x of [-7.011,-5.289,-4.216,-2.521,3.948,7.013]){
   h.wall(x,1.114,.067,.387,1.479,0x324c40,shutterSlats,1,2.607);
  }
  lights(h,insert,-.117,.979,2.739,1.668,5);
  d.entry(2.582,.359,{w:1.067,height:2.136,leaf:0x3b4137,glass:true});
  box(2.587,-.124,.613,2.118,.489,1.311,stone);
  pave(e,1.868,3.31,1.251,3.672,.13,walk,'concrete');
  pave(e,3.287,8.715,2.281,3.672,.134,walk,'concrete');
  bed(h,point,-7.346,1.219,1.104,10,.771);
  bed(h,point,4.093,7.656,1.043,5,.749);
  const x=-.903,z=7.131;
  move(x,z);
  h.pole(0,-.174,0,.251,5.339,0x584131,.147,7);
  h.trunks.push([...point(x,z),.243]);
  h.shadow(0,.073,0,7.872,6.416);
  for(let i=0;i<8;i++){
   const a=i*PI*.25,r=2.162-.467*(i%3);
   const [u,v]=point(x+r*Math.cos(a),z+r*Math.sin(a));
   h.plant(u,v,5.358+.598*(i%3),2.279,i%2?0x96696c:0xa56a65,11);
  }
 }
 {
  // 228. The garage projects about a metre in front of the taller
  // wall and carries a lower eave than the main gable.
  const {move,point}=anchor(h,1123.041,-853.872,1.749);
  move(5.213,.651);
  e.mass(5.456,10.517,4.128,pale,e.lap);
  e.pitched(0,0,5.456,10.517,4.11,1.412,pale,e.lap);
  garage(h,0,.119,.039,3.412,2.748);
  flanks(insert,move,5.213,.651,5.456,10.517,[1.376],1,2);
  vergeDrive(e,3.354,7.172,.636,15.519,.0035);
  move(-2.526,-.485);
  e.mass(10.056,9.38,6.073,pale,e.lap);
  e.pitched(0,0,10.056,9.38,6.051,2.212,pale,e.lap);
  box(0,-.198,-4.679,10.124,.688,9.496,stone,'concrete',2.416);
  flanks(insert,move,-2.526,-.485,10.056,9.38,[1.162,3.892],2,2);
  move(-2.526,-.485);
  for(const u of [-3.257,0,3.257]){
   lights(h,insert,u,3.956,1.266,1.481,2,true);
   if(u)lights(h,insert,u,1.137,1.419,1.643,1,true);
  }
  d.entry(0,.513,{w:1.063,lights:.276,leaf:0x283332,glass:true});
  d.stoop(0,.513,2.233,.846,2);
  box(0,3.034,.634,2.513,.163,1.398,ivory);
  move();
  pave(e,-3.219,-1.809,.936,3.318,.129,walk,'concrete');
  pave(e,-1.827,3.461,1.937,3.318,.131,walk,'concrete');
  bed(h,point,-7.279,-3.841,.613,4,.881);
  bed(h,point,-1.183,2.087,.659,4,.898);
 }
 {
  // 234, the white gabled house just behind the side street.
  const {move,point}=anchor(h,1118,-873,1.734);
  move(7.626,-4.628);
  e.mass(4.446,6.401,2.787,pale,e.lap);
  e.pitched(0,0,4.446,6.401,2.776,1.243,pale,e.lap);
  garage(h,0,.119,.068,2.981,2.354);
  move();
  vergeDrive(e,5.814,9.469,-4.665,17.165,-.0107);
  move(-1.751,4.164);
  e.mass(5.687,9.596,3.138,pale,e.lap);
  e.pitched(0,0,5.687,9.596,3.112,1.698,pale,e.lap);
  flanks(insert,move,-1.751,4.164,5.687,9.596,[1.066],2,2);
  move(3.011,4.068);
  e.mass(4.051,7.66,3.226,pale,e.lap);
  e.pitched(0,0,4.051,7.66,3.199,1.688,pale,e.lap);
  flanks(insert,move,3.011,4.068,4.051,7.66,[1.043],3,2);
  move(0,4.164);
  for(const u of [-3.408,-1.983,2.146,3.589])lights(h,insert,u,1.036,1.292,1.539,3,false,u>0?-.014:.066);
  d.entry(.156,.462,{leaf:0x545d58,height:2.114,glass:true});
  box(.156,-.151,.694,2.128,.617,1.422,stone);
  box(.156,2.801,.692,2.297,.238,1.512,ivory);
  move();
  pave(e,-.535,.846,5.526,7.93,.134,walk,'concrete');
  pave(e,.833,5.862,6.652,7.93,.133,walk,'concrete');
  bed(h,point,-4.112,-1.261,5.329,4,.947);
  bed(h,point,1.635,4.716,5.371,4,.955);
 }
}
