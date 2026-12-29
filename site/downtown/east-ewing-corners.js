// The changes of scale opposite the apartments and at the bend of Ewing.
// The older farm building and later development are documented separately
// because they postdate the height survey in different ways.
import {anchor,ivory,slate,streetLot} from './east-houses.js';
import {stone} from './east-details.js';
import {hedgeLeaves,shutterSlats,tiles} from './east-finishes.js';
import {palisade} from './east-palisade.js';
const {PI,cos,sin}=Math;

export function eastEwingCorners(h,e,d,insert){
 yellowHouse(h,e,d,insert);
 whiteHouse(h,e,d,insert);
 gardenWall(h,e);
 farmHouse(h,e,insert);
 ewingDuet(h,e,d,insert);
 harrison152(h,e,d,insert);
 palisade(h,e,[[1118.21,-505.71],[1103.32,-506.228],[1096.085,-503.684]],
  {height:1.446,color:0xddd5c2,green:true,mulch:.873});
 for(const [x,z,r] of [[1117.38,-505.79,.884],[1114.31,-506.136,1.117],[1102.232,-505.641,1.21],[1098.613,-504.965,1.05]]){
  h.plant(x,z,r*.916,r,0xa5b56d,12);
 }
 h.at();
}

function yellowHouse(h,e,d,insert){
 const {at,box,wall}=h;
 const X=1128.397,Z=-495.092,a=PI-.0534;
 const yellow=0xf3dda1,paint=0xf1ebdd;
 const local=(u=0,v=0,t=0)=>at(X+u*cos(a)+v*sin(a),Z-u*sin(a)+v*cos(a),a+t);
 local();
 // The garage is on the viewer's left. The narrow raised entrance and
 // its black handrail lie just to the right of the driveway.
 const w=11.572,depth=10.313,y=3.16;
 e.mass(w,depth,y,yellow,e.lap);
 e.pitched(0,0,w,depth,y,2.217,yellow,e.lap,0x5a5352);
 wall(0,.034,.034,w,.347,0xc4b8a1);
 wall(0,2.891,.142,w+.338,.207,ivory);
 const bay=-2.843;
 box(bay,.115,.061,3.811,2.603,.172,paint);
 wall(bay,.136,.164,3.541,2.419,0x827d72);
 wall(bay,.181,.186,3.478,2.341,ivory);
 for(let j=0;j<4;j++){
  const v=.217+j*.568;
  wall(bay,v,.198,3.474,.041,0xc3bbae);
  for(let i=0;i<4;i++){
   const p=bay+(i-1.5)*.824;
   wall(p,v+.094,.215,.729,.394,0xd4cdc2);
   wall(p,v+.147,.226,.641,.306,0xe7e2db);
  }
 }
 d.entry(.542,.334,{leaf:0x39231c,w:1.032,height:2.275});
 e.light(1.36,2.08,.11,0x272525);
 box(.55,.096,.644,1.838,.242,1.264,0xd6c9b6);
 for(const s of [-1,1]){
  const u=.547+s*.83;
  for(const z of [.341,1.151])h.pole(u,.302,z,.024,.879,0x272525,.024,5);
  box(u,1.122,.731,.058,.046,.947,0x272525);
 }
 for(const i of [-1,1])insert(1,3.51+i*.638,.872,.085,1.285,1.536);
 for(const i of [-1,1])box(i*5.697,.304,.074,.17,2.649,.171,paint);
 d.chimney(5.379,-3.15,3.097,6.94,.743,1.056);
 for(const s of [-1,1]){
  local(s*w/2,-depth/2,s*PI/2);
  for(const u of [-2.938,1.431])insert(2,u,1.114,.068,1.263,1.489);
  insert(2,0,3.372,.067,1.101,.896);
 }
 local(0,-depth,PI);
 for(const x of [-4.073,.13,4.073])insert(1,x,1.172,.042,1.433,1.476);
 local();
 const width=2.041;
 e.face([bay-width,.12,.051],[bay+width,.12,.051],[bay+width,.12,12.772],[bay-width,.12,12.826],0xa8a299,'asphalt',.558,1.236);
 // The south side of Ewing has grass out to the curb, without a walk.
 e.face([bay-width,.12,12.826],[bay+width,.12,12.772],[bay+width,.177,13.062],[bay-width,.177,13.116],0xa8a299,'asphalt',.558,.03);
 e.face([bay-width,.177,13.116],[bay+width,.177,13.062],[bay+width,.177,14.918],[bay-width,.177,14.971],0xa8a299,'asphalt',.558,.188);
 e.face([bay+1.665,.139,.444],[1.441,.139,.444],[1.441,.139,2.551],[bay+1.665,.139,2.551],0xd9cbb8,'concrete',1.572,1.228);
 for(const [x,z] of [[2.518,.95],[3.958,.866],[5.496,1.042],[-5.391,1.31]]){
  const [u,,v]=h.xyz(x,0,z);
  h.plant(u,v,.493,.688,0xb3c173,8);
 }
}

function whiteHouse(h,e,d,insert){
 const {at,box}=h;
 // The two storeys over the turn are taller than the shallow rear wing.
 // The porch projects below the eastern gable, facing the short leg.
 const a=1.733,x=1078.73,z=-519.481,y=6.549,dpt=11.515,w=8.724;
 const local=(u=0,v=0,t=0)=>at(x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a),a+t);
 local();
 e.mass(w,dpt,y,0xe8e4db,e.lap);
 e.gable(0,0,w,dpt,y,2.779,0xe8e4db,e.lap,slate);
 d.skirt(w,dpt,.741,y,ivory);
 d.entry(.052,.818,{leaf:0x543a30,lights:.143});
 e.light(1.06,2.52,.12,0x272a28);
 d.chimney(-3.65,-4.8,y-.2,y+2.55,.68,.84,0xe8c4ad,'redbrick');
 d.porch(-4.267,4.267,.817,2.469,2.147,[-4.061,-1.243,1.218,4.05],[-1.22,1.21]);
 box(0,.057,.918,w-.236,.616,1.889,0x93826e);
 e.stair(0,3.418,.136,4,2.084,.32,.17);
 for(const u of [-2.645,0,2.645]){
  insert(2,u,4.042,.071,1.216,1.859);
  if(u)insert(1,u,1.38,.064,1.301,1.779);
 }
 insert(2,0,6.788,.043,1.116,1.232);
 for(const s of [-1,1]){
  local(s*w/2,-dpt/2,s*PI/2);
  for(let j=-1;j<=1;j++)for(const h of [1.214,4.123])insert(2,j*3.385,h,.076,1.258,1.694);
 }
 local(0,-dpt+.241);
 e.mass(8.298,5.934,3.03,0xeae6db,e.lap);
 e.gable(0,0,8.298,5.934,3.031,1.314,0xeae6db,e.lap,slate);
 local();
 e.face([-1.069,.13,3.128],[1.074,.13,3.128],[1.074,.13,11.951],[-1.069,.13,11.951],0xd7c7b8,'concrete',1.171,4.52);
}

function gardenWall(h,e){
 // Gray wall, weathered pales and high solid fencing opposite 145. The
 // exact ends are hidden in the plantings flanking both neighboring lots.
 h.at(1149.284,-504.641,PI-.041);
 const w=15.593,r=w/2;
 h.box(0,0,0,w,.804,.422,0xcac8bc,stone,2.914);
 h.box(0,.796,0,w+.063,.104,.486,0xa29b8a);
 e.balusters(-r,r,.845,-.027,0x918470,1.023,true);
 for(let i=0;i<=6;i++){
  const u=(i/6-.5)*w;
  h.box(u,.849,.026,.144,1.136,.146,0x7e725e);
  h.box(u,1.944,.032,.191,.064,.187,0x847765);
 }
 e.face([-r,.767,0],[r,.767,0],[r,.006,-4.991],[-r,.008,-4.991],0xc8d6b2,'grass');
 for(let i=0;i<24;i++){
  const x=r*(2*i/24-1),f=.216+.337*(.5+.5*cos(i*.716));
  const [u,,v]=h.xyz(x,0,.183);
  h.plant(u,v,.859,f,0x90a95d,6);
  if(i%4===0)h.plant(u,v,.43,f*.716,0xb1bb7c,6);
 }
 // The high screen rounds away from the street. The low wall continues
 // underneath the bend, above a sloping strip of ivy.
 const path=[[1157.07,-504.319],[1161.56,-504.04],[1163.1,-503.648],[1164.346,-502.743],[1164.961,-501.521],[1165.233,-497.113]];
 palisade(h,e,path.slice().reverse(),{height:2.32,green:true,color:0xf8dfbf});
 for(let j=1;j<path.length;j++){
  const [x,z]=path[j-1],[u,v]=path[j];
  h.at((x+u)/2,(z+v)/2,Math.atan2(v-z,x-u));
  h.box(0,.044,.029,Math.hypot(x-u,z-v)+.059,.593,.448,0xb3b09f,stone,2.411);
 }
 h.at();
}

// 145 Ewing. Two sight lines suggest a break in height after the third
// upper sash and a smaller setback at the open porch. Neither the old
// rectangular footprint nor the pre-renovation roof heights resolve these.
function farmHouse(h,e,insert){
 const {at,box,wall}=h;
 const white=0xece9e3,black=0x272d2d;
 function sash(x,y,z,w=.817,t=1.437){
  box(x,y,z+.027,w+.238,t+.225,.143,ivory);
  wall(x,y+.052,z+.119,w+.084,t+.073,black);
  wall(x,y+.113,z+.136,w-.034,t-.062,0x77868c,'lite');
  wall(x,y+t*.538,z+.153,w+.033,.063,black);
  wall(x,y+.084,z+.151,.032,t-.047,black);
  box(x,y-.038,z+.059,w+.273,.072,.221,white);
 }
 function leaf(x,y,z){
  box(x,y,z+.039,1.122,2.255,.144,ivory);
  wall(x,y+.035,z+.143,.963,2.092,black);
  wall(x,y+.853,z+.165,.717,1.121,0x65737c,'glazing');
  for(const t of [1.173,1.614])wall(x,y+t,z+.194,.744,.038,black);
  for(const s of [-1,1])wall(x+s*.143,y+.867,z+.195,.034,1.083,black);
  box(x+.36,y+.92,z+.218,.053,.188,.07,0xbca367);
 }
 // Both flights have short level landings. The earlier front was nearly
 // on the sidewalk and would have left no room for the lower flight.
 function stair(x,y,z,count,width){
  const step=.293,rise=.163;
  box(x,.066,z+.439,width+.053,y-.066,.911,0xc4b6a3);
  e.stair(x,z+.889+count*step,y-count*rise,count,width,step,rise,0xdbcfc0);
  const lower=z+.889+count*step;
  box(x,.062,lower+.444,width+.048,y-.062-count*rise,.928,0xc1b09f);
  e.stair(x,lower+.883+count*step,.124,count,width,step,rise,0xd4c8b9);
 }
 // Front widths use the paired June bearings after matching the
 // vertical camera angle. The angle of the walls loosely follows Ewing.
 const main=anchor(h,1151.53,-522.992,-.019);
 const w=6.842,depth=9.132,y=6.859;
 e.mass(w,depth,y,white,e.lap);
 e.pitched(0,0,w,depth,y,2.083,white,e.lap,slate);
 box(0,.044,-depth/2,w+.029,1.315,depth+.056,0xc6beb0,'concrete',1.873);
 box(0,1.323,.087,w+.065,.122,.193,ivory);
 wall(0,6.575,.097,w+.211,.22,ivory);
 for(const x of [-2.134,-.074,1.953]){
  sash(x,4.358,.038,1.052,1.639);
  if(x<.5){
   sash(x,1.913,.03,1.122,1.707);
   wall(x,.554,.074,1.143,.447,black);
   wall(x,.613,.091,1.013,.326,0x485055,'lite');
   wall(x,.586,.113,.043,.351,black);
  }
 }
 leaf(1.953,1.428,.055);
 stair(1.953,1.428,.086,4,1.69);
 for(const s of [-1,1])e.light(1.953+s*.841,3.047,.163,black);
 e.face([1.11,.137,4.116],[2.798,.137,4.116],[2.798,.137,5.247],[1.11,.137,5.205],0xe2d6c5,'concrete',1,.63);
 main.move(-w/2,-depth/2,-PI/2);
 for(const u of [-3.106,.217,3.753])for(const t of [1.834,4.314])sash(u,t,.073);
 // A recessed first storey under the adjacent pair of upstairs lights.
 const wing=anchor(h,1157.412,-523.311,-.022);
 e.mass(4.973,8.533,6.137,0xe9e6e1,e.lap,3.725);
 box(0,-.163,-4.995,4.938,3.934,7.054,0xc1bdb6,e.lap,2.387);
 e.pitched(0,0,4.973,8.539,6.137,1.698,white,e.lap,slate);
 for(const x of [-1.133,1.133])sash(x,4.169,.036,1.071,1.553);
 box(0,3.453,.038,5.081,.327,.195,ivory);
 box(0,-.113,-.641,5.002,1.228,1.837,0xbcaf9e,stone,2.232);
 for(const x of [-2.169,2.169]){
  e.post(x,1.106,.059,2.441,white,.172,false);
  box(x,1.097,.061,.272,.136,.272,ivory);
  box(x,3.343,.061,.269,.113,.269,ivory);
 }
 leaf(.178,1.102,-1.409);
 stair(.178,1.102,.181,3,1.743);
 e.face([-.699,.124,3.541],[1.053,.124,3.541],[1.053,.124,5.792],[-.699,.124,5.753],0xdbcdbf,'concrete',1,1.238);
 wing.move(2.487,-4.266,PI/2);
 for(const u of [-1.89,1.796])sash(u,4.169,.056,1.015,1.539);
 // From North Harrison, the high rear gable is clearly separate
 // from the two lower ridges. Its position follows two westward rays.
 // The span along the ridge and distant glazing are visual estimates.
 const rear=anchor(h,1154.623,-531.698,-.019);
 const rw=11.024,rd=8.661;
 e.mass(rw,rd,6.923,white,e.lap);
 e.pitched(0,0,rw,rd,6.923,3.391,white,e.lap,slate);
 for(const s of [-1,1]){
  rear.move(s*rw/2,-rd/2,s*PI/2);
  for(const x of [-2.312,.016,2.344])for(const t of [1.468,4.324])sash(x,t,.041,.974,1.502);
  sash(0,7.192,.061,.895,1.288);
 }
 rear.move(0,-rd,PI);
 for(const x of [-3.828,-1.309,1.327,3.819])for(const t of [1.374,4.457])insert(1,x,t,.061,1.094,1.575);
 // Roof deck at the driveway end.
 const deck=anchor(h,1161.509,-523.231,-.02);
 e.mass(3.339,8.528,3.524,white,e.lap);
 sash(0,1.376,.045,1.239,1.684);
 box(0,3.437,-4.286,3.519,.176,8.647,ivory);
 e.balusters(-1.664,1.664,3.583,-.033,black,.972);
 deck.move(1.67,-4.264,PI/2);
 leaf(-.96,.391,.048);
 box(-.962,-.132,.421,1.427,.526,.855,0xc3b6a5);
 e.face([-1.677,.136,.805],[-.249,.136,.805],[-.249,.136,2.008],[-1.677,.136,2.008],0xe2d6c5,'concrete');
 e.balusters(-4.241,4.263,3.578,.08,black,.979);
 // The later two-bay garage is partly visible across the driveway.
 at(1167.751,-544.337,-.043);
 e.mass(6.567,6.514,2.963,white,e.lap);
 e.gable(0,0,6.567,6.514,2.964,1.674,white,e.lap,slate);
 for(const x of [-1.496,1.496]){
  wall(x,.138,.062,2.786,2.443,0xb9b6ae);
  wall(x,.156,.097,2.66,2.314,white);
  for(const y of [.713,1.312,1.895])wall(x,y,.121,2.666,.041,0xb9b6ae);
  for(const j of [-1,0,1])wall(x+.772*j,1.995,.129,.691,.313,0x3e4850,'lite');
 }
 insert(1,0,3.166,.076,.716,.816);
 at();
 e.face([1164.642,.121,-517.254],[1168.218,.121,-517.109],[1171.089,.121,-544.351],[1164.406,.121,-544.616],0xa39f99,'asphalt',.516,2.626);
 for(let i=0;i<13;i++){
  const x=1145.35+1.314*sin(i*2.41),z=-521.979-i*.853,y=5.606+1.718*cos(i*2.57);
  h.pole(x,.042,z,.039,y-.779,0x6e7d3f,.027,5);
  h.plant(x,z,y*.717,1.581,0xa4bb5e,9);
  h.plant(x,z,y*.366,1.49,0x93ae55,8);
 }
 // A screen with ivy behind the trees facing North Harrison.
 palisade(h,e,[[1188.532,-519.872],[1184.224,-541.084],[1181.351,-554.445]],
  {height:1.613,green:true,color:0xeeddbd});
 for(const [x,z] of [[1186.5,-540.5],[1185.734,-541.194]]){
  if(x<1186)h.pole(x,-.076,z,.173,8.617,0x463d32,.103,6);
  for(let i=0;i<11;i++){
   h.plant(x+.156*sin(i*2.341),z+.293*cos(i*1.742),i*.762+.429,.706+.189*cos(i),0x83a35d,7);
  }
 }
 h.at();
}

// Two different roof profiles outside the Ewing bend. The lower house
// faces closer to the road's bearing. Its south gable is visible nearly
// to the rear eave from the same viewpoint as the projecting upper floor.
function ewingDuet(h,e,d,insert){
 const {box,wall}=h;
 const green=0x2b3c30;
 {
  // OSM 496762388. The flat line across the survey breaks at about
  // nine metres of depth where the one-storey rear roof starts.
  const {move,point,strip,lights,sides}=streetLot(h,e,insert,1070.705,-558.035,1.5224,13.868,-.23505);
  const w=10.136,depth=8.934,base=3.314,proj=.737,top=6.591;
  e.mass(w,depth,base,0xe0bda8,'redbrick');
  box(0,base-.013,(proj-depth)/2,w+.022,top-base+.021,depth+proj,0xf2e9ce,e.lap,2.516);
  box(0,base-.108,proj-.418,w+.077,.167,.934,ivory);
  d.hip(0,proj,w+.113,depth+proj,top,1.516,0x6c5547);
  for(const x of [-3.358,0,3.358])lights(x,4.113,1.276,1.815,2,green,proj+.066);
  for(const s of [-1,1])e.rearSash(s*3.122,.984,2.444,1.646,ivory,.059,4,3,0x748087);
  d.entry(0,.617,{w:1.056,height:2.157,trim:ivory,leaf:0x313236,lights:.244,cap:.186});
  e.light(1.08,2.24,.11,0x272b2a);
  box(0,.112,.554,1.976,.508,1.127,0xc2b19c);
  e.stair(0,2.011,.137,3,1.975,.3,.16);
  sides(0,0,w,depth,[1.028,4.257]);
  move(.329,-depth+.19);
  e.mass(9.212,5.037,3.257,0xe9dfc5,e.lap);
  d.hip(0,0,9.212,5.037,3.256,1.149,0x725a4c);
  move(.329,-depth-4.844,PI);
  for(const x of [-2.78,.021,2.766])insert(1,x,1.062,.071,1.143,1.478);
  // The light paved drive and clipped screens end before the sidewalk.
  strip(0,1.591,1.885);
  e.face([5.184,.118,-6.981],[8.579,.118,-6.981],[8.579,.118,11.948],[5.184,.118,12.724],0xc6b69f,'concrete',1.771,10.12);
  for(const s of [-1,1]){
   box(s*3.034,.124,1.398,3.792,1.195,.952,0xb4c38a,hedgeLeaves,1.159);
   for(let i=0;i<7;i++){
    const x=s*(1.435+.535*i);
    h.plant(...point(x,1.473),1.066,.608,0x899e58,6);
    h.plant(...point(x,1.744),.597,.419,0x759444,5);
   }
  }
 }
 {
  // OSM 496762386. A continuous porch recessed into the ground
  // floor leaves the full slope in view above the white rail.
  const {move,strip,bed,lights}=streetLot(h,e,insert,1069.645,-575.09,1.7625,11.447,.0093);
  const w=8.417,depth=9.626,top=4.084,yellow=0xf2d589;
  const porch=2.112,y=.919;
  move(0,-porch);
  e.mass(w,depth-porch,top,yellow,e.lap);
  d.entry(.036,y,{leaf:0x434b3c,w:1.123,glass:true});
  for(const x of [-2.646,2.641])for(const s of [-1,1])lights(x+s*.554,1.378,1.125,1.687,3);
  move();
  box(0,-.178,-porch/2,w,y+.073,porch+.096,0xb4a794,stone,2.549);
  box(0,y-.123,-porch/2,w+.053,.122,porch+.176,ivory);
  box(0,3.586,-porch/2,w,top-3.586,porch+.033,yellow,e.lap,2.691);
  box(0,3.52,-porch/2,w+.098,.164,porch+.226,ivory);
  e.pitched(0,0,w,depth,top,3.194,yellow,e.lap,0x575456);
  for(const x of [-3.958,-1.089,1.089,3.958])e.post(x,y,-.165,2.654,ivory,.162,false);
  for(const s of [-1,1]){
   e.balusters(s<0?-3.95:1.097,s<0?-1.098:3.95,y,-.156,ivory,.894);
   move(s*w/2,-depth/2,s*PI/2);
   for(const x of [-3.243,.416,3.244])if(Math.abs(x-s*.942)<3.052)insert(2,x,1.319,.072,1.122,1.697);
   for(const x of [-.54,.54])insert(2,x,4.596,.061,1.042,1.217);
   move(s*3.966,-porch/2,s*PI/2);
   e.balusters(-.937,.941,y,0,ivory,.894);
  }
  move(0,-depth,PI);
  for(const x of [-2.392,.137,2.413])insert(2,x,1.281,.061,1.104,1.714);
  move();
  e.stair(0,1.551,.119,5,1.961,.301,.16);
  strip(0,1.623,1.321);
  bed(-4.341,-1.193,.911,4,.637);
  bed(1.231,4.278,1.043,4,.664);
 }
 h.at();
}

// OSM 496762378. A low garage gable and a matching canopy over the
// picture window sit forward of the shingled upper wall. The two paired
// banks of windows are a clearer height guide than the tree-covered end.
function harrison152(h,e,d,insert){
 const {box,wall}=h;
 const {move,strip,bed}=streetLot(h,e,insert,1164.015,-561.605,1.72,22.12,-.0668);
 const w=12.927,depth=11.672,brick=0xe4b6a5,roof=0x625a57,wood=0xa48369;
 e.mass(w,depth,2.979,brick,'redbrick');
 const upper=1.263,uw=9.528,ud=8.534;
 box(upper,2.923,-depth+ud*.5,uw,2.474,ud,wood,e.lap,2.566);
 e.pitched(upper,-3.136,uw,ud,5.397,1.825,wood,e.lap,roof);
 box(upper,5.193,-3.065,uw+.139,.163,.227,ivory);
 for(const center of [-1.226,3.759]){
  for(const s of [-1,1]){
   insert(2,center+.581*s,3.427,-3.062,1.194,1.452);
   wall(center+1.39*s,3.454,-3.09,.373,1.405,ivory,shutterSlats,1,2.217);
  }
  wall(center,3.384,-3.034,2.526,.091,ivory);
 }
 // A shallow lower roof spans the entry between the two forward gables.
 e.face([-6.642,2.957,.192],[6.623,2.957,.192],[6.623,3.347,-3.177],[-6.642,3.347,-3.177],roof,tiles,3.71,1.884);
 e.face([-6.642,3.347,-3.177],[6.623,3.347,-3.177],[6.623,2.932,-11.831],[-6.642,2.932,-11.831],roof,tiles,3.71,4.851);
 for(const s of [-1,1]){
  const a=s*w/2;
  e.face([a,2.93,.029],[a,2.93,-depth],[a,3.34,-3.177],[a,3.34,-3.177],ivory);
 }
 box(0,2.842,.076,w+.242,.145,.203,ivory);
 const car=-4.511;
 for(const [x,width,over] of [[car,4.047,.436],[3.325,4.533,.213]]){
  box(x,-.16,over*.5,width,3.213,over+.077,brick,'redbrick',2.517);
  e.gable(x,over+.041,width,x===car?10.281:3.742,3.057,1.132,wood,e.lap,roof);
  box(x,2.883,over+.101,width+.053,.198,.176,ivory);
 }
 wall(car,.084,.496,3.471,2.584,0x56514d);
 wall(car,.128,.523,3.346,2.451,ivory);
 for(const y of [.621,1.106,1.598,2.093])wall(car,y,.541,3.328,.044,0xb9aea1);
 e.rearSash(3.332,.783,3.712,1.571,ivory,.313,6,2,0x64727c);
 d.entry(-.834,.468,{w:1.106,height:2.129,lights:.195,leaf:0x523430});
 e.light(.16,2.14,.11,0x272a29);
 box(-.837,.098,.586,1.913,.371,1.196,0xc8b7a6);
 e.stair(-.837,1.754,.136,2,1.863,.294,.166);
 for(const s of [-1,1]){
  move(s*w/2,-depth/2,s*PI/2);
  for(const x of [-3.835,.041,3.813])insert(2,x,.983,.069,1.229,1.431);
  move(upper+s*uw/2,-depth+ud/2,s*PI/2);
  for(const x of [-1.939,1.922])insert(3,x,3.427,.062,1.107,1.467);
 }
 move(0,-depth,PI);
 for(const x of [-3.293,-.482,2.571])for(const y of [1.027,3.422])insert(2,x,y,.082,1.151,1.361);
 strip(car,3.819,.221,true);
 e.face([-3.168,.13,1.449],[.087,.13,1.449],[.087,.13,2.794],[-3.168,.13,2.794],0xddccba,'concrete',1.72,.774);
 bed(.634,6.342,1.181,7,.764);
 h.at();
}
