// Queenston and the deep front lawns behind the bus stop. See the municipal
// and architectural sources in evidence/NASSAU-EAST.md. These private yards
// are seen from the streets and are outside the walkable route.
import {anchor,ivory,slate,shutter} from './east-houses.js';
import {tiles} from './east-finishes.js';
const {PI}=Math;

export function queenston(h,e,d){
 e.turf(1016.886,1041.629,-9.549,-45.469);
 e.turf(1061.38,1097.116,-9.549,-68.752);
 e.turf(1110.608,1184.465,-9.549,-39.429);
 // Angled lawn edges follow the bend of Barsky Court.
 const {face}=e;
 face([1041.629,.085,-9.55],[1050.369,.085,-9.55],[1042.896,.085,-45.469],[1041.629,.085,-45.469],0xc8d398,'grass',1.762,7.239);
 face([1061.38,.085,-11.76],[1061.38,.085,-46.74],[1053.869,.085,-46.74],[1061.38,.085,-11.76],0xc8d398,'grass',1.535,7.036);
 fanlight(h,e,d);
 barsky(h,e,d);
 captainsHouse(h,e,d);
 queenstonCorner(h,e,d);
 twinGables(h,e,d);
 garage(h,e);
 evelynWest(h,e,d);
 h.at();
}

function fanlight(h,e,d){
 const {at,box}=h;
 const {shell,pitched,lap,sash,pickets,hedge}=e;
 const {chimney,entry,stoop,cornice,skirt,path,cedar}=d;
 // 298. The lower wing is on the west, as seen in both the September
 // panorama and the modern photographs in the Jugtown publication.
 const straw=0xffe6a2,wood=0x333b36,brick=0xb67e61;
 path(1038.617,-9.551,1040.629,-42.73,3.036,brick,'masonry',.127);
 path(1030.356,-9.55,1030.423,-16.107,1.377,brick,'masonry');
 path(1025.063,-13.181,1030.421,-13.179,1.041,brick,'masonry',.13);
 path(1025.064,-12.661,1025.064,-18.479,1.041,brick,'masonry',.132);
 // The tall wing seen along Barsky Court has its ridge perpendicular
 // to Nassau. At its west the laser returns fall to a flat 3 m ledge.
 shell(1023.571,1029.288,-22.716,2.735,3.173,straw,lap);
 shell(1026.191,1029.288,-25.402,5.955,3.038,straw,lap);
 shell(1029.144,1036.108,-23.698,7.718,7.574,straw,lap);
 e.gable(0,0,6.964,7.718,7.574,1.322,straw,lap,slate);
 chimney(.931,-4.783,8.254,10.175,.723,.922);
 at(1036.114,-27.79,PI/2);
 for(const x of [-2.189,.149,2.434]){
  e.rearSash(x,4.442,1.043,1.64,ivory,.043,3,4,0x667578,wood);
  if(x!==.149)e.rearSash(x,1.273,1.074,1.825,ivory,.043,3,4,0x647579,wood);
 }
 shell(1028.892,1036.513,-16.98,7.163,7.656,straw,lap);
 skirt(7.621,7.163,.798,7.596);
 pitched(0,0,7.621,7.163,7.656,1.536,straw,lap,slate);
 cornice(0,7.358,0,7.691,ivory,29);
 for(const s of [-1,1])chimney(s*3.186,-3.477,7.712,10.719,.709,.808);
 for(const x of [-2.283,.072,2.427]){
  sash(x,4.729,1.083,1.628,ivory,.014,3,4,0x62757f,wood);
  if(x>0)sash(x,1.211,1.104,2.061,ivory,.015,3,8,0x657581,wood);
 }
 entry(-2.283,.877,{fan:.444,cap:.443,w:1.136,leaf:0x23322e});
 stoop(-2.283,.861,2.118,.728,5);
 e.light(-3.447,2.511,.169,shutter);
 at(1036.519,-20.563,PI/2);
 for(const y of [1.317,4.727])for(const x of [-2.003,1.951])sash(x,y,1.037,1.616,ivory,.036,3,4,0x67767a,wood);
 shell(1023.433,1028.916,-18.342,4.512,5.312,straw,lap);
 pitched(0,0,5.483,4.512,5.312,1.123,straw,lap,slate);
 skirt(5.483,4.512,.596,5.27);
 entry(-1.108,.632,{leaf:0x334037,w:.896,height:2.094});
 stoop(-1.108,.631,1.558,.492,3);
 sash(1.212,1.126,1.091,1.556,ivory,.016,3,4,0x667684,wood);
 for(const x of [-1.108,1.212])sash(x,3.811,.934,.944,ivory,0,3,2,0x67747a,wood);
 chimney(-1.922,-2.302,5.889,8.034,.512,.657);
 pickets(1018.342,1029.521,-10.114,.128,1.105);
 pickets(1031.174,1036.783,-10.118,.127,1.103);
 hedge(1018.713,1023.401,-11.212,1.334,1.194);
 hedge(1031.833,1035.873,-16.045,.743,.821);
 cedar(1021.957,-20.674,6.471,1.488);
 cedar(1020.583,-24.383,8.811,1.481);
 // The brick drive stays open along the eastern wall. A lower hedge
 // follows the grass strip until the bend, below the taller rear shrubs.
 for(let i=0;i<16;i++){
  const x=1043.357-i*.057,z=-24.427-i*.936;
  h.plant(x,z,i<4?.517:1.061,i<4?.764:1.214,i%2?0x657f47:0x526c40,5);
 }
 hedge(1030.675,1038.449,-42.833,1.823,1.649);
 hedge(1039.288,1042.63,-43.514,1.992,1.777);
 e.gardenTree(1035.514,-46.14,7.242,.594);
}

function barsky(h,e,d){
 const {at,box}=h;
 const {shell,lap,gable,sash,hedge,gardenTree}=e;
 const {path,skirt,entry,porch,stoop,chimney}=d;
 // 302. The older property remained well back when the residential court
 // was laid out. Keep the broad lawn clear between the two groups of trees.
 const white=0xe6e4d8;
 // A curved drive across the front lawn joins Barsky. Its precise bend
 // is visually estimated from the view across the winter lawn.
 const curve=[[1056.553,-33.351],[1061.778,-34.147],[1065.467,-36.82],[1066.136,-40.479],
  [1064.119,-43.968],[1059.926,-45.784],[1053.604,-45.108]];
 at();
 let prior;
 for(let j=0;j<curve.length;j++){
  const [x,z]=curve[j],a=curve[Math.max(0,j-1)],b=curve[Math.min(curve.length-1,j+1)];
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const p=[-1,1].map(s=>[x+s*1.382*(b[1]-a[1])/len,.116,z-s*1.382*(b[0]-a[0])/len]);
  if(prior)e.face(prior[0],prior[1],p[1],p[0],0xb6afa2,'asphalt',.274,.428);
  prior=p;
 }
 path(1061.696,-45.817,1061.866,-49.756,1.344);
 shell(1055.381,1064.993,-63.514,12.258,3.035,white,lap);
 gable(0,0,9.612,12.258,3.035,1.347,white,lap,0x67605b);
 shell(1054.728,1068.928,-52.371,11.317,6.618,white,lap);
 skirt(14.2,11.317,.669,6.558);
 // Behind the porch the roof flattens quickly, leaving the front wall
 // gable higher than the flanks. Trees obscure the center from Nassau.
 const lower=[[-7.309,.218],[7.309,.218],[7.309,-11.529],[-7.309,-11.529]];
 const upper=[[-6.095,-1.821],[6.059,-1.821],[6.059,-10.236],[-6.095,-10.236]];
 for(let j=0;j<4;j++){
  const pt=([x,z],y)=>[x,y,z],k=(j+1)%4;
  e.face(pt(lower[j],6.634),pt(lower[k],6.634),pt(upper[k],8.967),pt(upper[j],8.967),slate,tiles,j%2?2.967:3.657,1.797);
 }
 box(0,6.471,-5.658,14.688,.184,11.764,ivory);
 box(-.018,8.853,-6.029,12.161,.152,8.437,slate);
 chimney(-6.382,-3.056,6.957,10.633,.781,.837);
 chimney(2.136,-1.225,7.469,10.611,.736,.663);
 for(const x of [-5.549,-2.76,0,2.761,5.548]){
  sash(x,4.365,1.106,1.526,ivory,.013,3,4,0x65767d,shutter);
  if(x)sash(x,1.173,1.099,1.811,ivory,.018,3,4,0x687d89,shutter);
 }
 entry(0,.786,{w:1.103,lights:.361,glass:true,leaf:0x3c463e});
 porch(-3.833,3.833,.782,2.996,2.374,[-3.672,-1.189,1.189,3.672],[-1.189,1.189],ivory,true);
 stoop(0,.783,2.278,.337,4,2.368);
 box(0,.057,1.129,7.562,.677,2.257,0x97948b);
 box(.082,6.018,-.752,4.736,1.119,4.375,white,lap,2.388);
 gable(.082,1.451,4.746,5.962,7.121,2.777,white,lap,slate,ivory,.223);
 sash(.082,7.414,1.171,1.281,ivory,1.466,2,3);
 for(const s of [-1,1])for(const x of [1.873,2.157])box(.082+x*s,5.941,.813,.126,.253,1.431,ivory);
 at(1054.728,-58.026,-PI/2);
 for(const [x,w] of [[-3.603,1.052],[-1.371,.881],[1.092,.963],[3.688,1.16]]){
  for(const y of [1.289,4.053])sash(x,y,w,1.443,ivory,.023,3,4,0x677984,shutter);
 }
 box(0,6.647,-.689,3.258,1.672,1.666,white,lap,2.452);
 gable(0,.142,3.263,1.911,8.317,.891,white,lap,slate);
 for(const x of [-.711,.711])e.arc(x,7.709,.172,.491,.088,ivory,0x48575d,10,.941);
 at(1068.929,-58.026,PI/2);
 for(const x of [-3.676,-1.224,1.256,3.791])for(const y of [1.262,4.317])e.rearSash(x,y,1.078,1.621,ivory,.023,2,3);
 gardenTree(1059.491,-29.227,15.209,.831);
 gardenTree(1065.119,-16.171,19.193,.946);
 gardenTree(1073.031,-29.471,23.796,1.058);
 gardenTree(1071.743,-50.074,10.353,.769);
 hedge(1061.887,1067.875,-11.309,1.308,1.423);
}

function captainsHouse(h,e,d){
 const {at,box,pole,wall}=h;
 const {face,shell,lap,sash,hedge,gardenTree}=e;
 const {path,chimney,entry,seamRoof,stoop,cedar}=d;
 // 306. The three open tiers stand in front of the brick facade.
 // The main door is at the right, with an upper door at center.
 const red=0xe8c0ad,green=0x30443a;
 path(1086.854,-9.55,1086.82,-46.897,1.489,0xcac4b9,'concrete');
 // The lighter rear wing has its own low ridge running away from
 // Nassau. At the front the broad upper porch masks the metal roof.
 shell(1079.254,1088.331,-57.927,12.974,6.487,0xdad1c7,lap);
 e.gable(0,0,9.077,12.974,6.487,1.425,0xdcd5cc,lap,slate);
 at(1088.332,-64.417,PI/2);
 for(const x of [-4.101,-.323,3.428])for(const y of [1.242,4.222])e.rearSash(x,y,1.042,1.447,ivory,.043,2,3);
 shell(1077.999,1089.073,-47.728,10.474,9.706,red,'redbrick',0,2.258);
 seamRoof(0,0,11.074,10.474,9.706,1.526,red,0x605f59,'redbrick');
 box(0,9.648,-1.907,11.076,1.121,3.816,red,'redbrick',2.258);
 for(const s of [-1,1])chimney(4.788*s,-4.537,9.783,12.184,.763,.892);
 for(const x of [-3.273,0,3.273]){
  if(x<3)sash(x,1.082,1.271,2.117,ivory,.017,2,4,0x607179,green);
  sash(x,4.385,1.216,1.673,ivory,.033,2,4,0x61747b,green);
  box(x,6.113,.047,1.395,.215,.182,0xbc8664,'redbrick',2.23);
  box(x,6.099,.123,.196,.256,.142,ivory);
  if(x)sash(x,7.534,1.187,1.446,ivory,.012,2,4,0x6a7276,green);
 }
 entry(3.273,.947,{leaf:0x35433a,lights:.271,glass:true,w:1.142});
 for(const s of [-1,1])e.light(3.273+s*1.04,2.56,.12,0x2a312e);
 entry(0,7.012,{leaf:0x365045,lights:.272,glass:true,height:2.161});
 box(0,.059,1.711,11.343,.858,3.494,0xd3b09a,'redbrick',2.24);
 stoop(3.273,.919,2.517,.159,5,3.474);
 const piers=[-5.383,-1.714,1.714,5.383];
 for(const [y,top] of [[.937,4.014],[4.014,7.008],[7.008,10.796]]){
  box(0,top-.226,1.768,11.482,.235,3.788,ivory);
  for(const x of piers){
   pole(x,y,3.416,.155,top-y-.093,ivory,.144,7);
   box(x,y,3.416,.377,.174,.373,ivory);
   box(x,top-.393,3.416,.453,.179,.444,ivory);
  }
  if(y>3){
   for(const q of [.117,.898])box(0,y+q,3.417,10.913,.064,.102,ivory);
   for(let i=0;i<9;i++){
    const a=-5.339+i*1.187,b=a+1.187;
    for(const [u,v] of [[a,b],[b,a]])face([u,y+.136,3.42],[v,y+.876,3.42],[v,y+.962,3.42],[u,y+.214,3.42],ivory);
   }
  }
 }
 box(0,10.768,-.121,11.722,.131,7.821,slate);
 at(1089.075,-52.972,PI/2);
 for(const x of [-3.488,-.175,3.18])for(const y of [1.609,4.58,7.492])sash(x,y,1.007,1.433,ivory,.012,2,4);
 for(const x of [-1.312,1.312])e.arc(x,10.116,.034,.457,.078,ivory,0x4b555b,10,.712);
 // Garden foliage forms the backdrop to the municipal bench and path. The
 // bench and waste basket themselves are part of the shared streetscape.
 hedge(1068.217,1078.54,-12.637,1.737,1.548);
 hedge(1080.439,1085.838,-10.961,1.219,1.305);
 hedge(1087.89,1096.387,-11.073,1.618,1.447);
 // The hedge turns back into the lawn past the bench. The edge of
 // the path is pale gravel, with long blades between the larger stones.
 at(1095.743,-15.641,PI/2-.091);
 box(0,.086,-.021,7.741,1.422,1.193,0x9cb579,'Clipped hedge',1.173);
 at();
 for(let j=0;j<11;j++){
  h.plant(1095.407+.081*j,-11.86-j*.702,1.24,.788,0x87a750,6);
 }
 for(const s of [-1,1])for(let j=0;j<18;j++){
  const u=1086.84+s*(.813+.144*Math.sin(2.157*j)),v=-9.911-j*.303;
  const r=.058+.024*Math.cos(j*1.636);
  box(u,.098,v,r*2.104,r*1.186,r*1.937,j%2?0xaba28e:0xbfb6a1);
  face([u-.046,.106,v],[u+.044,.106,v],[u+.108*s,.305+r,v+.085],[u+.108*s,.305+r,v+.085],0x7c9e48);
 }
 for(const [x,z,height,r] of [[1078.33,-17.509,9.171,1.969],[1080.679,-16.43,8.128,1.84],
   [1093.684,-18.754,10.322,1.763],[1095.453,-24.124,8.251,1.611]])cedar(x,z,height,r);
 gardenTree(1093.824,-15.887,13.511,.758);
 gardenTree(1095.041,-57.63,18.71,.91);
}

function queenstonCorner(h,e,d){
 const {at,box}=h;
 const {shell,gable,sash,lap,hedge,gardenTree}=e;
 const {entry,chimney,skirt,cedar}=d;
 // The Nassau side of 1 Queenston is heavily screened. Use the frame and
 // roof class from the National Register inventory without modeling private
 // features that cannot be established from the street.
 const neutral=0xd6d1c4;
 shell(1110.553,1120.548,-21.139,13.102,5.682,neutral,lap);
 gable(0,0,9.995,13.102,5.682,1.938,neutral,lap,0x4a4b4c);
 skirt(9.995,13.102,.307,5.646);
 chimney(2.778,-6.062,6.189,8.893,.632,.69);
 for(const x of [-2.686,.111,2.908])for(const y of [1.091,3.792])sash(x,y,1.052,1.449,ivory,.022,3,4);
 at(1110.548,-27.684,-PI/2);
 for(const x of [-4.654,0,4.654]){
  if(x)sash(x,1.088,1.073,1.424,ivory,.01,3,4);
  sash(x,3.793,1.043,1.381,ivory,.011,3,4);
 }
 // A single shallow stoop fits the narrow strip between wall and sidewalk.
 entry(0,.338,{w:.948,leaf:0x3c4844,cap:.279});
 box(0,.076,.281,1.765,.251,.615,0xd9d2c6,'concrete',1.518);
 hedge(1108.742,1125.414,-11.124,1.686,1.393);
 for(const [x,z,t,r] of [[1110.554,-16.929,7.434,1.338],[1112.185,-15.403,9.767,1.646],
   [1115.414,-14.28,9.224,1.721],[1117.834,-14.28,9.524,1.481],[1120.122,-16.414,10.162,1.735]])cedar(x,z,t,r);
 gardenTree(1111.923,-19.76,18.823,.957);
}

function twinGables(h,e,d){
 const {at,box,wall,plant}=h;
 const {sash,mass,gable,hedge,gardenTree}=e;
 const {path,entry,stoop,chimney,cedar}=d;
 // At 310 the two peaks are almost in line. The upper half-round light
 // belongs well behind the low front ridge. Its width follows the narrower
 // July view, while the rear cross wing follows the older height grid.
 const {point,move}=anchor(h,1136.001,-17.678,-.182);
 const gray=0xcbd0cf,wood=0x292f30,roof=0x515252;
 move(1.225,-4.261);
 mass(5.274,8.032,6.454,gray,tiles,0,1.857);
 gable(0,0,5.274,8.032,6.454,2.316,gray,tiles,roof,ivory,.134);
 e.arc(0,6.586,.043,.687,.116,ivory,0x53656b,14,.878);
 box(0,6.492,.122,1.693,.112,.216,ivory);
 for(const s of [-1,1])box(s*2.551,.262,.038,.155,6.192,.119,ivory);
 move(1.225,-12.293,PI);
 for(const u of [-1.272,1.298])for(const y of [.932,3.645])e.rearSash(u,y,1.044,1.433,ivory,.051,3,4);
 // A single sash above the two principal windows. The entrance is
 // reached past the east corner by a separate narrow path.
 move(1.586,1.006);
 mass(6.071,5.395,3.414,gray,tiles,0,1.827);
 gable(0,0,6.071,5.393,3.414,2.61,gray,tiles,roof,ivory,.161);
 d.skirt(6.071,5.391,.524,3.325);
 for(const u of [-1.304,.822])sash(u,.886,.973,1.678,ivory,.073,3,4,0x687278,wood);
 sash(.059,3.784,.876,1.207,ivory,.043,3,4,0x687278,wood);
 for(const s of [-1,1]){
  move(1.586+s*3.034,-1.678,s*PI/2);
  for(const x of [-1.393,1.313])e.rearSash(x,1.224,.941,1.368,ivory,.079,2,3);
 }
 move(5.044,-1.246);
 mass(2.428,10.85,5.764,gray,tiles,0,1.83);
 box(0,5.653,-5.425,2.634,.182,11.056,ivory);
 box(0,5.833,-5.425,2.644,.052,11.062,roof);
 sash(.269,3.714,.905,1.329,ivory,.054,2,3);
 entry(.31,.489,{w:.968,leaf:0x414843,glass:true});
 e.light(-.38,2.14,.11,0x2a2f30);
 stoop(.31,.49,1.447,.844,2);
 move(6.258,-6.563,PI/2);
 for(const u of [-3.087,.511,3.561])for(const y of [1.092,3.857])e.rearSash(u,y,.974,1.346,ivory,.022,2,3);
 // Left of the forecourt the older cross wing is behind a white fence.
 // The altered openings are visual estimates under the tree canopy.
 move(-4.632,-5.974);
 mass(6.622,6.193,4.963,gray,tiles,0,1.868);
 e.pitched(0,0,6.622,6.193,4.963,2.221,gray,tiles,roof);
 chimney(1.581,-3.241,4.972,9.209,.717,.91);
 for(const u of [-1.831,1.2])sash(u,3.084,1.017,1.328,ivory,.055,2,3,0x697881,wood);
 for(const u of [-1.65,-.803,.044,.891]){
  box(u,.252,.033,.857,2.386,.111,ivory);
  wall(u,.504,.107,.746,1.966,0x687a7d,'lite');
  wall(u,.514,.129,.047,1.941,ivory);
  for(const y of [.993,1.475,1.951])wall(u,y,.124,.756,.047,ivory);
 }
 box(-.395,.067,.299,3.832,.219,.652,0xcbbcaa);
 move();
 e.face([-7.943,.128,-6.035],[-1.473,.128,-6.035],[-1.473,.128,2.578],[-7.943,.128,2.578],0xc3b9a3,'concrete',3.132,4.518);
 e.balusters(-4.317,-2.087,.126,1.969,ivory,1.024,true);
 for(const u of [-7.795,-4.317,-2.113])box(u,.108,1.966,.143,1.178,.141,ivory);
 const [ax,az]=point(-5.173,-2.227);
 e.umbrella(ax,az,.135,0xe8e2d3,1.332);
 path(1128.119,-9.55,1129.733,-18.207,2.827,0xc1b6a2,'concrete',.108);
 path(1141.033,-9.551,...point(5.334,-.63),1.133);
 hedge(1121.548,1126.211,-12.351,1.108,1.19);
 hedge(1130.122,1133.261,-11.081,.754,.812);
 hedge(1136.052,1140.047,-11.337,.829,.838);
 hedge(1142.016,1144.916,-11.337,.834,.844);
 at();
 for(let i=0;i<5;i++){
  const [x,z]=point(-.941+1.074*i,1.731);
  plant(x,z,.514,.731,0x839f54,8);
  for(const s of [-1,1])plant(x+s*.227,z+.203,.942+s*.078,.188,0xdacdd9,4);
 }
 gardenTree(1144.234,-14.526,10.442,.78);
 cedar(1147.613,-13.444,7.192,1.582);
}

// A separate pair of doors stands between the gray house and the open
// lawn. The FEMA outline locates its street-facing gable.
function garage(h,e){
 const {at,box,wall}=h;
 const {mass,gable,lap,apron}=e;
 const brown=0x865c45;
 apron(1152.664,1158.261,-14.569,-9.546,0xb3b0aa,'asphalt',.128);
 at(1155.405,-13.765,.036);
 mass(5.174,9.914,2.86,brown,lap);
 gable(0,0,5.174,9.914,2.86,1.461,brown,lap,0x5e5853,ivory,.172);
 box(0,2.628,.084,5.306,.209,.219,ivory);
 for(const x of [-1.248,1.248]){
  wall(x,.112,.017,2.35,2.371,0x54524c);
  wall(x,.15,.037,2.268,2.292,0xf1eee7);
  for(let i=0;i<4;i++){
   const u=x+.548*(i-1.5);
   wall(u,1.973,.061,.473,.372,0x4d575c,'lite');
   wall(u,1.977,.069,.027,.371,ivory);
   wall(u,2.117,.071,.482,.029,ivory);
   for(let j=0;j<3;j++){
    wall(u,.277+.557*j,.058,.449,.413,0xdbd8cd);
    wall(u,.305+.557*j,.062,.409,.386,0xebe9e1);
   }
  }
 }
 for(const x of [-2.483,0,2.483])box(x,.101,.104,.119,2.446,.137,ivory);
}

function evelynWest(h,e,d){
 const {at}=h;
 const {shell,gable,lap,sash,gardenTree,hedge}=e;
 const {path,skirt,chimney,entry,stoop,cedar}=d;
 // 2 Evelyn. The three-bay entrance faces the side street.
 path(1185.684,-24.311,1174.609,-24.268,1.248);
 const paint=0xb3b3a8;
 shell(1165.74,1174.051,-18.541,11.843,5.954,paint,lap);
 gable(0,0,8.311,11.843,5.954,1.961,paint,lap,slate);
 skirt(8.311,11.843,.647,5.897);
 chimney(.336,-10.931,6.029,8.206);
 for(const x of [-2.057,2.062])for(const y of [1.191,3.912])sash(x,y,1.048,1.362,ivory,.017,3,4,0x6c777b,shutter);
 at(1174.048,-24.46,PI/2);
 for(const x of [-3.733,0,3.733]){
  sash(x,3.881,1.117,1.471,ivory,.025,3,4,0x6d7374,shutter);
  if(x)sash(x,1.147,1.11,1.539,ivory,.023,3,4,0x68757d,shutter);
 }
 entry(0,.703,{leaf:0x50433b,cap:.36});
 stoop(0,.706,2.009,.769,4);
 hedge(1164.934,1179.778,-11.104,1.224,1.437);
 for(const [x,z,t,r] of [[1160.115,-15.128,7.681,1.814],[1163.234,-16.347,8.116,1.946],[1165.162,-16.771,6.538,1.316],
  [1173.673,-17.341,8.563,1.857],[1176.224,-15.633,7.397,1.851]])cedar(x,z,t,r);
 gardenTree(1169.367,-15.217,19.989,.993);
 gardenTree(1161.076,-33.653,17.194,1.154);
}
