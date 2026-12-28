// Buildings with distinctive silhouettes visible up the streets from Nassau.
// Way numbers connect the fitted elevations to the eastern exclusion list.
// See NASSAU-EAST.md for the dated views and elevation data.
import {ivory,slate,anchor} from './east-houses.js';
import {tiles,shutterSlats,stone,hedgeLeaves} from './east-finishes.js';
const {sin,cos,PI}=Math;

export function eastReturns(h,e,d){
 schoolWing(h,e);
 moranApproach(h,e);
 engineHouse(h,e,d);
 salonPorch(h,e);
 chestnutGardens(h,e);
 turret(h,e,d);
 pineApproach(h,e);
 h.at();
}

// OSM 490578598. This building closes the background behind the service
// drive at the church. The details on the rear elevation are estimates.
function schoolWing(h,e){
 const {at,box}=h;
 const {shell,pitched,buff,rearSash}=e;
 const brick=0xf5e6cd;
 h.level(547.689,-74.706,()=>{
  shell(535.439,559.936,-69.039,11.322,7.294,brick,buff);
  pitched(0,0,24.497,11.322,7.294,3.056,brick,buff,0x52504c);
  box(0,-.151,-5.663,24.573,.914,11.397,0xcfc4b4,stone,2.714);
  for(const [x,z,ang] of [[547.689,-69.039,0],[547.689,-80.361,PI]]){
   at(x,z,ang);
   for(const u of [-10.17,-7.418,-4.274,-1.276,1.276,4.274,7.418,10.17]){
    for(const y of [1.198,4.411])rearSash(u,y,1.628,1.913,ivory,.01,3,3);
   }
  }
  for(const [x,s] of [[535.439,-1],[559.936,1]]){
   at(x,-74.706,s*PI/2);
   for(const u of [-3.164,0,3.164])for(const y of [1.196,4.384])rearSash(u,y,1.353,1.884,ivory,.017,3,3);
  }
 });
 // The tall east wall of the main school building overlooks the lawn.
 h.level(588.144,-56.172,()=>{
  at(606.59,-63.633,PI/2);
  for(const u of [-5.361,-1.794,1.794,5.361])for(const y of [1.741,5.934]){
   rearSash(u,y,2.336,2.417,ivory,.018,4,4);
   box(u,y-.143,.091,2.487,.132,.286,0xd6cbb6);
  }
  box(0,9.508,.06,15.143,.196,.336,ivory);
 });
}

// OSM 488978585. The 1949 engine house still had its three white doors
// and cupola in the June 2026 views. The low rear wing is a separate roof.
function engineHouse(h,e,d){
 const {at,wall,box,pole,xyz}=h;
 const {mass,face,sash,legend}=e;
 const brick=0xeec5ae,gray=0xd6d1c2,graphite=0x424343;
 const x=704.442,z=-70.743,ang=-PI/2+.004;
 at(x,z,ang);
 h.level(704.462,-64.178,()=>{
  mass(15.337,14.091,7.444,brick,'redbrick',0,2.177);
  d.cornice(0,7.084,.047,15.384,ivory);
  box(0,-.164,-7.043,15.409,.547,14.164,0xcbbda9,'concrete',1.855);
  // Hipped returns at either end of the roughly eleven-metre ridge.
  const g=7.911,k=6.161,a=.247,b=-14.323,q=-7.052,y=7.407,t=11.442;
  for(const f of [a,b])face([-g,y,f],[g,y,f],[k,t,q],[-k,t,q],slate,tiles,4.435,4.398);
  for(const s of [-1,1]){
   face([s*g,y,a],[s*g,y,b],[s*k,t,q],[s*k,t,q],slate,tiles,4.067,2.412);
   d.chimney(s*6.317,-7.821,8.342,11.788,.686,.763);
  }
  // The ribbon of glazing cuts across the middle of each rolling door.
  for(const [u,w] of [[-5.174,4.064],[-.489,4.088],[3.917,3.397]]){
   wall(u,-.147,.051,w+.113,4.026,graphite);
   wall(u,.079,.063,w,3.689,0xe8e7e2);
   for(let i=0;i<10;i++)wall(u,.183+i*.369,.076,w-.055,.025,0xb0b0a8);
   for(let i=0;i<4;i++){
    const p=u+(i-1.5)*w*.239;
    wall(p,1.738,.097,w*.213,.428,0x252b2c);
    wall(p,1.783,.106,w*.191,.337,0x475554,'lite');
   }
   box(u,3.848,.06,w+.274,.156,.189,gray);
   for(const s of [-1,1])box(u+s*(w*.5+.037),-.087,.072,.086,3.991,.192,gray);
  }
  d.entry(6.571,.185,{w:.916,glass:true,leaf:ivory});
  e.light(5.887,2.561,.108,graphite);
  for(let i=0;i<6;i++)sash((i-2.5)*2.424,5.073,1.029,1.717,ivory,.018,3,4,0x76838a);
  legend('E N G I N E   C O M P A N Y   N O. 1',-.118,4.254,.039,11.637,.443,null,'#252625','700','Arial');
  // The short flagstaff over the south entrance projects above the apron.
  face([6.61,3.129,.127],[6.68,3.129,.127],[6.68,4.641,1.786],[6.61,4.641,1.786],0xc5b5a1);
  for(let j=0;j<13;j++){
   const y=4.605-j*.067;
   face([6.644,y,1.797],[7.873,y-.143,1.623],[7.873,y-.211,1.623],[6.644,y-.068,1.797],j%2?ivory:0xa74141);
  }
  face([6.64,4.61,1.812],[7.171,4.548,1.736],[7.171,4.081,1.736],[6.64,4.143,1.812],0x394971);
  // Square louvered base, open belfry, oxidized metal cap and vane.
  const copper=0x557c73,cx=.155,cz=-6.868;
  box(cx,10.567,cz,2.058,2.361,2.1,ivory);
  box(cx,12.797,cz,2.378,.215,2.37,ivory);
  for(const s of [-1,1])for(const u of [-1,1])box(cx+s*.919,12.961,cz+u*.908,.164,1.088,.168,ivory);
  box(cx,14.03,cz,2.339,.177,2.357,ivory);
  for(const s of [-1,1]){
   face([cx-1.268,14.215,cz+s*1.27],[cx+1.268,14.215,cz+s*1.27],[cx,15.287,cz],[cx,15.287,cz],copper);
   face([cx+s*1.27,14.215,cz-1.268],[cx+s*1.27,14.215,cz+1.268],[cx,15.287,cz],[cx,15.287,cz],copper);
  }
  pole(cx,15.226,cz,.043,.981,graphite,.024,6);
  box(cx,15.813,cz,1.149,.072,.081,graphite);
  face([cx-.64,15.799,cz],[cx-.323,16.016,cz],[cx-.323,15.629,cz],[cx-.323,15.629,cz],graphite);
  const base=xyz(cx,0,cz);
  for(let i=0;i<4;i++){
   at(base[0],base[2],ang+i*PI/2);
   wall(0,11.762,1.065,1.562,.948,0x868a84,shutterSlats);
   wall(0,11.762,1.079,.083,.952,ivory);
  }
  for(const s of [-1,1]){
   at(x,z,ang);
   const p=xyz(s*7.668,0,-7.045);
   at(p[0],p[2],ang+s*PI/2);
   for(const u of [-4.859,-1.557,1.557,4.859])for(const v of [1.371,5.073]){
    e.rearSash(u,v,1.038,1.66,ivory,.038,3,4);
   }
  }
 });
 at(718.491,-70.604,-PI/2);
 h.level(725.548,-70.604,()=>{
  mass(15.191,14.171,3.852,brick,'redbrick');
  box(0,3.814,-7.065,15.422,.124,14.332,0x686863);
 });
 at();
 // The back of the Chestnut sidewalk follows the street's diagonal.
 // A square apron here leaves a wedge of grass beside the south bay.
 face([694.528,.126,-62.023],[704.621,.126,-62.61],[704.551,.126,-78.996],[696.072,.126,-79.079],0xd4cbc0,'concrete',4.612,8.647);
 // The lane between the station and the pale house is visible from Chestnut.
 // The shared parking surface follows way 1061987520. Close the two
 // short gaps from its western edge to the back of the sidewalk.
 face([694.05,.116,-56.735],[709.228,.116,-56.193],[709.558,.116,-61.18],[694.555,.116,-62.318],0xb8b2ab,'asphalt',1.527,.637);
 face([691.597,.116,-32.593],[695.827,.116,-32.282],[696.271,.116,-39.257],[692.335,.116,-39.483],0xaaa7a3,'asphalt',.421,.718);
 at(695.655,-32.155,-PI/2-.062);
 const lattice=h.canvas('Chestnut lattice',128,128,g=>{
  g.fillStyle='white';
  for(const y of [1,118])g.fillRect(0,y,128,9);
  g.strokeStyle='white';g.lineWidth=4;
  for(let i=-128;i<=128;i+=24){
   g.beginPath();g.moveTo(i,0);g.lineTo(i+128,128);g.stroke();
   g.beginPath();g.moveTo(i+128,0);g.lineTo(i,128);g.stroke();
  }
 },'leaf');
 for(const [a,b] of [[-13.534,-7.211],[.121,5.48]]){
  wall((a+b)*.5,.151,0,b-a,1.278,ivory,lattice,(b-a)/1.241,1);
  for(let j=0;j<4;j++)box(a+(b-a)*j/3,.096,.04,.117,1.49,.119,ivory);
 }
}

// Looking south from the parking lot, the dark green porch fascia and
// white lattice appear just ahead of the buff corner. The lot is private.
function salonPorch(h,e){
 const {at,box,wall,floor}=h;
 const {rearSash,face}=e;
 const pale=0xffedb6,green=0x315348;
 at(675.119,-30.093,PI/2);
 wall(0,.062,.007,9.664,6.457,pale,e.lap,3.761,2.538);
 for(const x of [-3.136,2.911])rearSash(x,1.053,1.081,1.739,ivory,.031,2,3);
 face([-4.886,.117,6.887],[4.886,.117,6.887],[4.886,.117,0],[-4.886,.117,0],0xc5b7a7,'concrete',4.131,3.459);
 box(.3,.107,1.09,7.867,.228,2.19,0xb4aaa0,'concrete',1.587);
 face([-3.727,3.894,.03],[4.321,3.894,.03],[4.321,3.426,2.339],[-3.727,3.426,2.339],0x495347,tiles,2.481,1.231);
 box(.293,3.143,2.269,8.061,.288,.142,green);
 box(.293,3.077,2.244,8.033,.071,.197,ivory);
 for(const x of [-3.591,-1.209,1.214,4.134]){
  box(x,.338,2.067,.131,2.779,.149,ivory);
  box(x,2.984,2.067,.209,.123,.21,ivory);
 }
 for(const [a,b] of [[-3.586,-1.211],[1.217,4.141]]){
  wall((a+b)/2,.348,2.104,b-a,1.329,ivory,'Chestnut lattice',(b-a)/1.337,1);
  box((a+b)/2,1.658,2.083,b-a,.061,.159,ivory);
 }
 box(.006,.059,2.351,2.196,.146,.39,0xa89e97);
 at(677.213,-26.011,PI);
 wall(1.012,.347,.012,2.012,2.749,ivory,'Chestnut lattice',1.537,2);
}

// The two edges visible looking into Chestnut. The pale porch rail
// stands behind a low clipped screen on the west. Across the street a
// higher loose hedge follows the turn from the conservatory to the lot.
function chestnutGardens(h,e){
 const {box}=h;
 function strip(x,z,u,v,height,loose){
  const len=Math.hypot(x-u,z-v);
  const {point}=anchor(h,x,z,Math.atan2(z-v,u-x));
  const depth=loose?.965:.815,step=loose?.537:.411,n=Math.ceil(len/step);
  box(len/2,.104,0,len,.166,depth+.187,0xb4a998,stone,1.784);
  box(len/2,.255,0,len+.037,.054,depth+.242,0xd9cdb9);
  box(len/2,.219,0,len-.019,height-.289,depth,loose?0xb3c285:0x98b27b,hedgeLeaves,1.172);
  for(let j=0;j<n;j++){
   const size=loose?.575+.102*sin(j*2.716):.42;
   const t=len*(j+.5)/n;
   h.plant(...point(t,.039),height-size*.37,size,loose?0x93aa51:0x729151,7);
   h.plant(...point(t,depth*.386),height*.648,size*.613,loose?0xb8cc71:0x7b9b53,5);
  }
 }
 // The path through the hedge leads to the opening in the lattice.
 // The light drive beyond it is distinct from the dark parking aisle.
 strip(679.624,-26.773,679.966,-30.094,1.057,false);
 strip(680.152,-31.227,681.004,-39.638,1.087,false);
 h.at();
 e.face([679.744,.102,-34.884],[681.529,.102,-34.884],[681.995,.102,-39.48],[680.431,.102,-39.48],0xc7bcae,'concrete',1,2.49);
 e.face([668.183,.109,-43.081],[682.409,.109,-42.159],[682.077,.109,-39.235],[668.117,.109,-40.187],0xdac7b0,'concrete',7.157,1.642);
 // Keep the tree on the garden side of the narrow clear walk.
 h.at(679.458,-25.613,1.439);
 box(0,.128,0,1.467,.057,1.317,0x664c33,'concrete',1.327);
 for(const s of [-1,1]){
  box(s*.708,.145,0,.076,.107,1.379,0x3c5940);
  box(0,.145,s*.663,1.396,.103,.069,0x3c5940);
 }
 h.at();
 e.gardenTree(679.458,-25.613,6.449,.787);
 strip(692.778,-32.217,691.415,-23.288,1.397,true);
 strip(694.446,-45.299,693.787,-39.95,1.054,true);
 h.at();
 e.face([690.258,.117,-21.931],[692.481,.117,-21.931],[693.215,.117,-32.502],[691.632,.117,-32.502],0xd7cdbd,'concrete',1.194,5.701);
 h.at(691.592,-23.479,-PI/2-.126);
 box(.096,.065,-.649,.414,1.467,1.973,0xdeb3a4,'redbrick',2.067);
 box(.096,1.493,-.654,.459,.08,2.009,0xd7c6b2);
 h.pole(.103,1.562,.067,.148,.099,0x282826,.147,8);
 h.pole(.103,1.656,.067,.147,.105,0x29282c,.033,8);
 h.at();
}

// OSM 488513479. The projecting octagonal tower is on the northern
// corner. Its pointed cap and the white gable are visible above the rail.
function turret(h,e,d){
 const {at,box,wall,xyz}=h;
 const {mass,face,pitched,gable,sash}=e;
 const color=0xaeb7ba,trim=0xf2eee7,angle=PI/2-.081;
 const x=679.989,z=-50.384;
 at(x,z,angle);
 mass(12.332,10.496,7.082,color,e.lap);
 pitched(0,0,12.332,10.496,7.082,3.161,color,e.lap,0x625349);
 d.skirt(12.332,10.496,.676,6.937);
 gable(-1.993,.603,7.846,7.766,7.059,3.332,trim,e.lap,0x68594e,trim);
 box(-1.991,6.724,.294,7.791,.335,.621,color,e.lap,2.37);
 d.cornice(-1.993,6.856,.592,7.779);
 sash(-2.001,7.438,1.18,1.538,trim,.621,2,3);
 for(const u of [-4.833,-2.241,.727]){
  sash(u,4.47,1.072,1.586,trim,.013,2,2);
  if(u===-4.833)sash(u,1.255,1.165,1.701,trim,.014,2,2);
 }
 for(const u of [-2.506,.234])d.entry(u,.782,{w:.972,leaf:0x9b3936,glass:true});
 d.porch(-5.952,1.956,.784,2.725,1.506,[-5.839,-3.392,-.935,1.833],[-3.294,1.079]);
 d.stoop(-1.172,.787,4.26,1.506,4);
 const center=xyz(4.043,0,-.131),r=2.078;
 const point=(a,y,radius)=>[4.043+cos(a)*radius,y,-.131+sin(a)*radius];
 for(let i=0;i<8;i++){
  const a=i*PI/4-PI/8,b=a+PI/4;
  face(point(a,.101,r),point(b,.101,r),point(b,9.19,r),point(a,9.19,r),color,e.lap,.689,3.647);
  face(point(a,8.913,r+.092),point(b,8.913,r+.092),point(b,9.242,r+.092),point(a,9.242,r+.092),trim);
  face(point(a,9.208,r+.242),point(b,9.208,r+.242),point(b,11.833,.025),point(a,11.833,.025),0x68483a,tiles,.574,1.873);
 }
 for(let j=-2;j<=2;j++){
  at(center[0],center[2],angle+j*PI/4);
  const depth=r*cos(PI/8);
  // The side faces of the turret emerge above the main cornice.
  for(const y of Math.abs(j)===2?[7.354]:[1.323,4.411,7.354])e.rearSash(0,y,.838,1.381,trim,depth+.009,1,2);
  wall(.752,.105,depth+.024,.092,8.978,trim);
 }
 at(x,z,angle);
 const p=xyz(-6.166,0,-5.249);
 at(p[0],p[2],angle-PI/2);
 for(const u of [-3.318,.007,3.318])for(const y of [1.37,4.487])e.rearSash(u,y,1.058,1.492,trim,.009,2,2);
 at(x,z,angle);
 for(const [a,b] of [[-6.319,-3.414],[1.104,6.433]]){
  e.balusters(a,b,.086,2.613,0xcbb99b,1.194,true);
  for(const u of [a,b])box(u,.044,2.619,.129,1.298,.132,0xb2a489);
 }
}

// The school recreation area and the parking court on the opposite side
// frame the narrow opening of Moran. Both remain outside the public walk.
function moranApproach(h,e){
 const {at,box,wall,floor}=h;
 const {face,gardenTree}=e;
 const iron=0x303332,blue=0x325a75;
 const edge=PI/2+.0527;
 at(619.732,-38.647,edge);
 wall(0,.146,0,52.964,.932,iron,'Garden railings',22,1);
 for(const y of [.285,.926])box(0,y,0,53.063,.052,.053,iron);
 for(let i=-11;i<=11;i++)box(i*2.406,.084,0,.066,1.145,.075,iron);
 face([-26.362,.077,.018],[26.362,.077,.018],[26.362,.077,-5.395],[-26.362,.077,-5.395],0xc6d096,'grass',10.72,1.163);
 for(const z of [-22.841,-28.438,-35.87,-40.307]){
  at(615.227+(z+30)*.085,z,.14);
  box(0,.774,0,2.161,.073,.836,blue);
  for(const s of [-1,1]){
   box(0,.474,s*.713,2.139,.071,.279,blue);
   box(s*.749,.469,0,.077,.052,1.58,iron);
   for(const side of [-1,1]){
    const x=s*.749;
    face([x,.085,side*.832],[x,.085,side*.941],[x,.777,side*.239],[x,.777,side*.156],iron);
   }
  }
 }
 for(const [x,z,y,r] of [[613.182,-17.131,10.631,1.079],[616.577,-25.358,12.438,.944],
  [611.181,-32.212,14.061,1.105],[616.07,-37.212,9.739,.962],[612.492,-45.234,12.375,.987]])gardenTree(x,z,y,r);
 // Return of the rounded, blue-gray shingled bay at the buff-brick corner.
 h.level(642.084,-16.483,()=>{
  at(635.018,-23.606,-PI/2);
  const panel=(i,y)=>[1.977*cos(i*PI/8),y,1.664*sin(i*PI/8)];
  for(let j=0;j<8;j++){
   const a=j*PI/8,b=(j+1)*PI/8;
   face(panel(j,-.153),panel(j+1,-.153),panel(j+1,1.244),panel(j,1.244),0xd9c9b2,stone,.347,.42);
   face(panel(j,1.244),panel(j+1,1.244),panel(j+1,3.428),panel(j,3.428),0x5c7274,'lite');
   face(panel(j,3.411),panel(j+1,3.411),panel(j+1,4.262),panel(j,4.262),0x7f9098,tiles,.206,.421);
   face(panel(j,4.227),panel(j+1,4.227),[0,4.805,-.04],[0,4.805,-.04],0x727d81);
   const q=y=>[2.004*cos(a),y,1.698*sin(a)];
   const u=y=>[2.004*cos(b),y,1.698*sin(b)];
   face(q(2.362),u(2.362),u(2.433),q(2.433),ivory);
   box(q(0)[0],1.17,q(0)[2],.081,2.342,.08,ivory);
  }
  at();
 });
 face([630.127,.104,-48.221],[645.611,.104,-48.221],[649.998,.104,-34.019],[631.535,.104,-34.019],0xa6a29c,'asphalt',1.589,1.44);
 at(631.199,-35.388,edge-PI);
 box(0,.106,-.076,10.71,1.086,.72,0xccd8ad,'Clipped hedge',1.14);
 for(let k=0;k<8;k++)h.plant(631.846-.076*k,-30.881-1.28*k,1.079,.631,0x6e8b46,7);
 at();
 for(let i=0;i<4;i++)floor(639.241+2.706*i,.114,-36.719,.084,4.682,0xd6d5c8);
}

// The framed dining shelter ends before the service stair. The west wall
// has a drainpipe and a lean steel stair, the opposite brick has utility boxes.
function pineApproach(h,e){
 const {at,box,wall,pole,floor}=h;
 const {face}=e;
 const gray=0x78868c,steel=0x474f52;
 at(801.257,-9.829,PI/2-Math.atan(.083));
 wall(22.568,.08,-1.662,4.081,4.884,gray);
 for(const x of [20.568,24.515]){
  pole(x,.161,-1.522,.062,4.833,ivory,.062,6);
  for(const y of [1.025,3.735])box(x,y,-1.525,.191,.044,.214,steel);
 }
 at(801.637,-34.552,PI);
 wall(4.59,.076,.038,9.21,4.884,gray);
 const start=.332,end=5.543;
 for(let i=0;i<19;i++){
  const u=start+(end-start)*(i+.5)/19;
  floor(u,.269+i*.229,.646,.284,1.095,steel);
 }
 box(6.264,4.336,.661,1.588,.138,1.213,steel);
 for(const z of [.15,1.174]){
  for(const y of [0,.574,1.014])face([start,.142+y,z],[start,.239+y,z],[end,4.497+y,z],[end,4.396+y,z],steel);
  for(let j=0;j<=5;j++)box(start+(end-start)*j/5,.178+.848*j,z,.054,1.074,.043,steel);
  box(6.958,.129,z,.071,5.266,.069,steel);
  box(6.269,5.332,z,1.511,.069,.054,steel);
 }
 at(817.259,-12.394,-.099);
 const p=h.xyz(-4.186,0,-9.395);
 at(p[0],p[2],-.099-PI/2);
 for(const x of [-8.726,-4.773,.327]){
  box(x,.137,.161,.079,2.794,.08,0x9faaa8);
  box(x,1.187,.193,.463,.562,.284,0x8c9090);
  wall(x,1.393,.354,.232,.224,0x465450,'lite');
 }
 for(const x of [-7.676,-5.792]){
  box(x,3.011,.162,1.009,.731,.329,0xb1ada4);
  wall(x,3.127,.335,.876,.521,0x66625b,shutterSlats);
 }
 at();
 face([814.154,.113,-31.671],[824.988,.113,-31.671],[825.239,.113,-39.173],[814.892,.113,-39.173],0xc5bbab,'concrete',5.388,3.901);
 face([802.828,.109,-35.221],[785.911,.109,-35.221],[785.911,.109,-38.744],[803.476,.109,-38.744],0xa5a19e,'asphalt',1.928,.413);
}
