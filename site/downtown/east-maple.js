// Corner of Maple and Spruce. Both corner houses have distinct public
// elevations on the through street and the return. The small curves are
// built up from a handful of facets to retain depth on a moving approach.
import {ivory,slate,streetLot,pave} from './east-houses.js';
import {tiles,hedgeLeaves,stone} from './east-finishes.js';
const {PI,cos,sin}=Math;
const ash=0xb4b6b6,blue=0x93abb5,black=0x33383a,slab=0xdbcfc2;

export function eastMaple(h,e,d,insert){
 orielHouse(h,e,d,insert);
 foldedFront(h,e,d,insert);
 paleCorner(h,e,d,insert);
 glazedPorch(h,e,d,insert);
 h.at();
}

// An oblique sash on either side of a wider center panel. Orient all three
// openings along the wall itself, including the lip and sill of each light.
function oriel(h,e,move,x,z,y,t,w,depth,color){
 const front=.209*w;
 const edge=w/2;
 const corners=[[-edge,0],[-front,depth],[front,depth],[edge,0]];
 for(let i=0;i<3;i++){
  const [a,b]=corners[i],[c,d]=corners[i+1];
  const width=Math.hypot(c-a,d-b);
  move(x+(a+c)/2,z+(b+d)/2,Math.atan2(b-d,c-a));
  h.wall(0,y,0,width,t,color,e.lap,width/2.61,t/2.61);
  h.wall(0,y+.058,.019,width+.011,.121,ivory);
  h.wall(0,y+t-.115,.013,width+.014,.115,ivory);
  e.sash(0,y+.327,width-.168,t-.673,ivory,.024,1,2,0x4f626b);
 }
 move();
 const p=(q,Y)=>[x+q[0],Y,z+q[1]];
 for(const top of [y,y+t])e.face(...corners.map(c=>p(c,top)),ivory);
}

function marquee(h,e,x,z){
 const {box,wall,pole}=h;
 const {face}=e;
 // The hood continues far enough beyond the face for the upper bay to
 // cast a shadow over the front door. Only the outward half is rounded.
 const left=x-1.632,right=x+1.632,edge=z+1.179;
 box(x,3.117,z+.588,3.261,.874,1.191,ivory,e.lap,2.639);
 const arc=(i,r,y)=>[x+r*1.633*cos(PI*i/10),y,edge+r*.976*sin(PI*i/10)];
 for(let i=0;i<10;i++){
  const band=(a,b,r,color,key='base')=>face(arc(i,r,a),arc(i+1,r,a),arc(i+1,r,b),arc(i,r,b),color,key,.289,(b-a)/2.53);
  band(3.119,3.9,1,ivory,tiles);
  band(3.063,3.182,1.031,ivory);
  band(3.878,4.018,1.051,ivory);
  band(4.018,4.077,1.053,slate);
  for(const y of [3.107,4.073])face(arc(i,1.045,y),arc(i+1,1.045,y),[x,y,edge],[x,y,edge],y<4?0xe5dac5:slate);
 }
 for(const a of [left,right])box(a,3.877,z+.586,.164,.154,1.228,ivory);
 for(const side of [-1,1]){
  const u=x+side*1.261;
  box(u,.894,z+1.303,.311,.175,.311,ivory);
  pole(u,1.027,z+1.303,.136,1.991,ivory,.09,8);
  box(u,2.966,z+1.303,.327,.164,.327,ivory);
  box(x+side*.636,.78,z+.106,.153,2.293,.172,ivory);
 }
 box(x,2.996,z+.13,1.539,.153,.28,ivory);
 wall(x,.961,z+.042,1.267,2.11,black);
 wall(x,.988,z+.063,1.156,2.04,0xe1d7bd);
 const oval=(i,r)=>[x+.292*r*cos(PI*i/16),2.083+.686*r*sin(PI*i/16),z+.104];
 for(let i=0;i<16;i++){
  face(oval(i,1),oval(i+1,1),oval(i+1,.887),oval(i,.887),0xb39b74);
  face(oval(i,.887),oval(i+1,.887),oval(-i-1,.887),oval(-i,.887),0x384349,'glazing');
 }
 box(x+.42,1.608,z+.139,.063,.174,.053,0xa18250);
}

function orielHouse(h,e,d,insert){
 // OSM 488980887. The block behind the projecting gable has a much
 // longer ridge running the other way. Only the lower wing reaches the
 // north end of the footprint, where a level change is especially clear.
 const {move,point,strip,lights,bed}=streetLot(h,e,insert,882.96,-246.46,1.4637,7.026,-.003);
 const {box}=h;
 const {mass,face,gable,pitched}=e;
 const center=-3.261,body=0xb0b4b9,cover=0x584f4d;
 h.level(...point(center,2.818),()=>{
  move(-3.962);
  mass(9.152,11.586,6.727,body,e.lap);
  d.skirt(9.152,11.586,.732,6.708);
  move(1.775,-.945);
  mass(2.407,10.639,6.713,body,e.lap);
  box(0,6.532,.476,2.413,.205,.982,ivory);
  move(-2.782);
  pitched(0,0,11.513,11.586,6.728,3.864,body,e.lap,cover);
  move();
  // Secondary crossing gable. The horizontal sill is set below the
  // tucked-in sash rather than flush with its lower frame.
  const l=-7.062,r=.457,bottom=6.733,top=10.946;
  gable(center,.507,r-l,9.443,bottom,top-bottom,body,e.lap,cover,ivory,.172);
  box(center,6.392,.207,r-l,.354,.611,body,e.lap);
  for(const s of [-1,1]){
   const u=center+(r-l)*s/2;
   box(u,6.383,.538,.423,.209,.473,ivory);
   face([u,6.603,.541],[center,10.835,.541],[center,10.607,.541],[u-.195*s,6.603,.541],ivory);
  }
  e.sash(center,6.997,1.205,1.479,ivory,.534,1,2,0x51616c);
  oriel(h,e,move,center,.023,3.867,2.627,2.659,.901,body);
  marquee(h,e,center,.029);
  d.stoop(center,.965,2.974,1.802,3,.02,slab,.335);
  for(const [u,kind] of [[-6.723,2],[-.647,1]]){
   for(const y of [1.348,4.582])lights(u,y,.982,1.57,kind);
  }
  // The open lot in the 2019 view reveals the cone above the three
  // turret lights that show through the canopy in the more recent view.
  mapleTurret(h,e,move);
  move(-8.531,-5.777,-PI/2);
  for(const y of [1.227,4.579])for(const u of [-3.903,0,3.904])lights(u,y,1.138,1.611,1);
  move(-2.774,-11.598,PI);
  for(const y of [1.157,4.438])for(const u of [-3.913,-1.443,1.159,3.618])insert(2,u,y,.048,1.078,1.639);
  move();
  d.chimney(-4.824,-6.529,6.474,11.367,.961,1.143);
 });
 h.level(...point(5.602,-1.641),()=>{
  move(5.512,-2.709);
  mass(5.926,13.273,3.657,ash,e.lap);
  d.hip(0,0,5.921,13.27,3.656,.782,cover);
  lights(-1.375,1.277,1.341,1.667);
  insert(10,.897,.605,.059,1.056,2.326);
  d.stoop(.897,.617,1.659,.765,3);
  move(8.476,-9.377,PI/2);
  for(const x of [-4.69,-1.548,1.558,4.671])lights(x,1.266,1.117,1.655);
 });
 strip(center,1.367,2.649);
 strip(6.417,1.209,-1.095);
 // Hedges bracket the approach. Leave the junction sightline and the
 // return's public walk clear where Maple meets Spruce.
 for(const [l,r] of [[-9.759,-4.138],[-2.394,5.119]]){
  move();
  box((l+r)/2,-.124,4.089,r-l,1.513,.893,0x9aac73,hedgeLeaves,1.518);
  bed(l,r,4.327,Math.ceil((r-l)/.749),.639);
 }
 move();
 for(let i=0;i<4;i++)box(7.376+i*.419,-.153,3.99-i*2.254,.122,1.173,.122,0xae9c84);
 for(let i=0;i<3;i++){
  move(7.585+i*.419,2.863-i*2.254,1.387);
  for(const y of [.398,.806])box(0,y,0,2.352,.107,.084,0xaea08d);
 }
 e.gardenTree(887.01,-255.116,13.127,.992);
}

// At the east corner the mapped house number belongs to
// Spruce, but the visible pediment and stairs face the Maple sidewalk.
function paleCorner(h,e,d,insert){
 const {point,move,lights,strip,bed}=streetLot(h,e,insert,907.978,-246.601,-1.6782,7.242,-.00333);
 const tint=0xe1dfce,c=-.912,door=-4.572;
 const {box}=h;
 h.level(...point(door,2.386),()=>{
  move(c,-.239);
  e.mass(11.557,12.114,6.297,tint,e.lap);
  d.skirt(11.557,12.114,.651,6.206);
  d.hip(0,0,11.563,12.117,6.229,2.348,0x605e57);
  for(const u of [-3.814,-.907,1.981,3.717]){
   lights(u,4.023,1.009,1.575,1,black);
   if(u> -2)lights(u,1.07,1.048,1.622,1,black);
  }
  move();
  const b=.769;
  d.entry(door,b,{z:-.167,w:1.145,leaf:0x283e37,lights:.205});
  d.stoop(door,b,2.597,1.519,3,-.183,slab);
  for(const s of [-1,1])e.post(door+s*1.087,b,1.184,2.596,ivory,.164,false);
  box(door,3.251,.532,2.754,.161,1.818,ivory);
  e.gable(door,1.423,2.645,1.694,3.396,.575,tint,e.lap,slate,ivory,.107);
  // Windows turn onto Spruce. Carry the apron and window rhythm along
  // the whole return, including the part visible through the trees.
  move(-6.697,-6.284,-PI/2);
  for(const u of [-4.457,-1.441,1.477,4.462]){
   lights(u,4.132,1.038,1.538,1,black);
   lights(u,1.101,1.063,1.592,1,black);
  }
  move(4.863,-6.264,PI/2);
  for(const u of [-3.902,-.132,3.912])for(const y of [1.135,4.133])insert(2,u,y,.056,1.128,1.493);
  move(c,-12.331,PI);
  for(const u of [-4.037,-1.38,1.372,4.037])for(const y of [1.216,4.131])insert(4,u,y,.053,1.057,1.511);
 });
 strip(door,1.573,2.166);
 // A red paver drive separates the two porches. Defer to the sidewalk
 // surface for a few centimetres at the join.
 move();
 pave(e,5.096,9.573,-11.562,7.315,.128,0xc68364,'masonry');
 bed(-1.858,4.166,1.049,6,.744);
 for(const u of [-6.676,-2.418]){
  const [x,z]=point(u,2.247);
  pave(e,u-1.158,u+1.158,1.71,2.968,.119,slab,'concrete');
  h.models.push(['bench',x,.116,z,-1.6782]);
 }
 e.gardenTree(902.699,-252.874,13.227,1.095);
 e.gardenTree(903.355,-247.303,14.789,1.079);
}

function mapleTurret(h,e,move){
 const {face}=e;
 const n=10,x=2.797,z=-1.764,r=2.018;
 move(x,z);
 const p=(u,r,y)=>[r*sin(u),y,r*cos(u)];
 for(let j=0;j<n;j++){
  const a=(2*j-1)*PI/n,b=(2*j+1)*PI/n;
  face(p(a,r,-.165),p(b,r,-.165),p(b,r,7.418),p(a,r,7.418),ash,e.lap,.489,2.932);
  face(p(a,r+.141,7.219),p(b,r+.141,7.219),p(b,r+.141,7.472),p(a,r+.141,7.472),ivory);
  face(p(a,r+.181,7.443),p(b,r+.181,7.443),[0,10.677,0],[0,10.677,0],0x595355,tiles,.524,1.911);
 }
 for(let j=-1;j<=3;j++){
  move(x,z,j*PI*2/n);
  for(const y of [1.219,4.662])e.sash(0,y,.899,1.679,ivory,r*cos(PI/n)+.014,1,2,0x546c76);
  h.wall(.554,.318,r*cos(PI/n)+.036,.094,6.963,ivory);
 }
 move();
}

// The newer house facing Maple sits where the roof sample is obsolete.
// Keep a lower foundation and a recessed band behind the projecting box.
function foldedFront(h,e,d,insert){
 const {box,wall}=h;
 const {face,mass}=e;
 const {point,move,strip,lights,bed}=streetLot(h,e,insert,882,-230.25,1.4178,6.302,-.04877);
 const graphite=0x444a4c,panel=0xe4e5e4,glass=0x343d45;
 h.level(...point(.623,.878),()=>{
  move(-.194,-4.375);
  mass(9.967,7.779,6.327,panel,e.lap);
  e.gable(0,0,9.963,7.757,6.317,2.522,panel,e.lap,0x646365,ivory,.131);
  move(0,-1.178);
  mass(9.704,4.687,7.053,0x969b9d,e.lap);
  // Continuous near-black plinth. The upper white box reaches past it.
  box(-1.829,-.222,.455,5.94,3.721,1.146,graphite,e.lap);
  move();
  box(-1.936,3.211,-1.247,5.913,4.376,2.783,panel,e.lap);
  box(-1.936,3.174,.107,5.972,.157,.266,0xc6c7c2);
  // The edge above the slit falls toward the rear. Continue it over
  // the northern return instead of closing the front with a triangle.
  const slope=(x,z)=>[x,9.376+z*.507-.104*(x+1.991),z];
  const l=-4.926,r=1.061,v=.229,b=-4.611;
  face(slope(l,v),slope(r,v),slope(r,b),slope(l,b),slate,tiles,1.924,1.698);
  for(const x of [l+.061,r-.061]){
   face([x,3.237,.124],[x,3.237,b],slope(x,b),slope(x,.124),panel,e.lap,2.131,2.581);
  }
  face([l,7.49,.162],[r,7.49,.162],slope(r,.162),slope(l,.162),panel,e.lap,2.324,.752);
  {
   const u=-.478;
   wall(u,5.071,.177,.853,4.057,graphite);
   wall(u,5.141,.205,.717,3.934,0x2d373b,'lite');
   wall(u,6.448,.221,.756,.058,graphite);
  }
  wall(-2.144,.876,-.096,3.877,1.814,glass,'lite');
  for(const t of [-3.872,-2.64,-1.407])wall(t,.859,-.062,.068,1.859,graphite);
  // Glazing wraps the recessed corner, with one uninterrupted vertical
  // mullion at the junction between the two planes.
  box(2.907,-.144,-2.528,3.998,6.463,3.337,ash,e.lap);
  box(2.906,6.249,-2.456,4.231,.159,3.526,black);
  for(const v of [0,1]){
   move(v?4.929:4.163,v?-1.646:-.837,v?PI/2:0);
   wall(0,2.164,.017,1.538,4.043,graphite);
   for(const x of [-.366,.366])wall(x,2.244,.036,.662,3.91,glass,'lite');
   wall(0,4.149,.063,1.432,.053,graphite);
  }
  move();
  insert(9,1.818,.572,-.796,1.201,2.336);
  box(2.582,1.923,-.721,.173,.448,.139,graphite);
  box(2.582,2.031,-.623,.089,.227,.093,0xc6bc9f);
  d.stoop(1.82,.586,1.693,.921,3,-.757,0xaaa69f,.333);
  move(-5.181,-8.176,-PI/2);
  for(const x of [-2.476,.04,2.564])for(const y of [1.492,4.451])lights(x,y,1.066,1.437,2);
  move(4.788,-8.176,PI/2);
  for(const x of [-2.393,.084,2.578])for(const y of [1.452,4.403])lights(x,y,1.113,1.535,1);
  move(-.187,-12.173,PI);
  for(const x of [-3.279,-.048,3.196])for(const y of [1.145,4.113])insert(2,x,y,.043,1.291,1.654);
 });
 strip(1.827,1.335,1.027);
 bed(-4.958,.694,1.213,5,.699);
 bed(2.936,4.907,.764,3,.878);
}

// The brick piers are visible below the glazed porch from across the
// drive. The round central attic light rises above the flanking pair.
function glazedPorch(h,e,d,insert){
 const {box}=h;
 const {move,point,lights,sides,bed,strip}=streetLot(h,e,insert,904.81,-228.73,-1.7053,5.953,-.0302);
 const brick=0xefba9d;
 h.level(...point(-7.144,-.986),()=>{
  move(0,-2.211);
  e.mass(8.434,13.677,6.831,blue,e.lap);
  d.skirt(8.434,13.677,.991,6.591);
  sides(0,-2.211,8.434,13.677,[1.438,4.736],4);
  d.hip(0,0,8.434,13.676,6.747,2.229,0x5a5453);
  for(const u of [-2.354,1.058])for(const s of [-1,1])lights(u+s*.481,4.458,.903,1.729,1);
  const c=-.617;
  box(c,6.941,-1.147,3.106,1.252,2.599,blue,e.lap);
  e.gable(c,.139,3.123,2.716,8.17,1.117,blue,e.lap,slate,ivory,.102);
  for(const s of [-1,1])e.rearSash(c+s*.853,7.183,.574,.831,ivory,.17,1,2);
  e.sash(c,7.196,.865,1.047,ivory,.177,2,2);
  e.arc(c,8.251,.276,.436,.077,ivory,0x49626c);
  move();
  box(0,-.097,-.985,8.367,1.237,1.991,0x706c65);
  for(const u of [-4.035,-1.831,.591,2.473,4.003]){
   box(u,-.201,-.074,.476,1.496,.539,brick,'redbrick',2.063);
   box(u,1.11,-.061,.571,.119,.658,ivory);
  }
  box(0,1.185,-.938,8.463,.723,2.391,ivory,e.lap,2.475);
  box(0,3.811,-.94,8.511,.171,2.404,ivory);
  for(let i=0;i<6;i++){
   const u=(i-2.5)*1.374;
   e.rearSash(u,1.951,1.226,1.274,ivory,.245,2,2,0x5b7279);
   e.arc(u,3.237,.293,.574,.083,ivory,0x526d75);
  }
  d.hip(0,.355,8.483,3.434,3.962,.551,0x565657);
  for(const s of [-1,1]){
   move(s*4.128,-.986,s*PI/2);
   if(s<0)e.door(0,1.259,.163,1.286,2.489,ivory,'glazing',.794);
   else e.sash(0,1.954,1.764,1.743,ivory,.142,3,2);
   for(const u of [-1.099,1.071])box(u,1.231,.083,.184,2.625,.216,ivory);
  }
  move(-4.297,-.985,-PI/2);
  d.stoop(0,1.219,1.861,1.083,6,.062,slab,.302);
 });
 strip(-6.421,1.264,-1.619);
 move();
 pave(e,-7.39,-4.017,-1.782,-.13,.105,slab,'concrete');
 const l=-5.279,r=4.686;
 box((l+r)*.5,-.144,4.281,r-l,.739,.427,0xc9b7a2,stone,1.748);
 box((l+r)*.5,.589,4.275,r-l+.102,.102,.509,0xe0d9cc);
 bed(-3.816,4.024,2.739,8,.948);
}
