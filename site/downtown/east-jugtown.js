// Evelyn Place to the northwest corner of Nassau and North Harrison.
// The historic inventory and later municipal reports distinguish building
// shapes from former tenants. See evidence/NASSAU-EAST.md.
import {ivory,slate} from './east-houses.js';
import {stone,tiles,hedgeLeaves,plaster} from './east-finishes.js';
const {PI,cos,sin}=Math;

export function jugtown(h,e,d){
 e.turf(1197.435,1277.178,-9.549,-39.714);
 evelyn(h,e,d);
 rearHouse(h,e,d);
 nassau338(h,e,d);
 nassau342(h,e,d);
 harrison(h,e,d);
 h.at();
}

// A change in pitch on the end facing Nassau is visible above the high
// hedge at the corner. The two quarter lights flank the chimney.
function gambrel(h,e,w,depth,y,lower,upper,tint){
 const {face}=e;
 const half=w*.5,knee=half*.631,crown=y+lower+upper;
 for(const s of [-1,1]){
  for(const [a,ya,b,yb] of [[half+.213,y-.341,knee,y+lower],[knee,y+lower,0,crown]]){
   const x=s*a,u=s*b;
   face([x,ya,.206],[x,ya,-depth-.238],[u,yb,-depth-.238],[u,yb,.206],slate,tiles,depth/3.311,Math.hypot(a-b,yb-ya)/1.656);
   for(const z of [.206,-depth-.238])face([x,ya-.133,z],[x,ya,z],[u,yb,z],[u,yb-.133,z],ivory);
  }
  h.box(s*half,y-.43,-depth*.5,.367,.188,depth+.433,ivory);
 }
 for(const z of [.012,-depth-.012]){
  face([-half,y,z],[half,y,z],[knee,y+lower,z],[-knee,y+lower,z],tint,e.lap,w/2.44,lower/2.44);
  face([-knee,y+lower,z],[knee,y+lower,z],[0,crown,z],[0,crown,z],tint,e.lap,knee*.82,upper/2.44);
 }
 for(const s of [-1,1]){
  const X=s*.784,Y=y+1.413;
  const p=(t,r,z)=>[X+s*cos(t)*r,Y+sin(t)*r,z];
  for(let i=0;i<7;i++){
   const a=i*PI/14,b=(i+1)*PI/14;
   face(p(a,0,.052),p(a,.941,.052),p(b,.941,.052),p(b,0,.052),0x65737d,'lite');
   face(p(a,.941,.097),p(a,1.031,.097),p(b,1.031,.097),p(b,.941,.097),ivory);
   if(i===2||i===5)face(p(a,0,.081),p(a-.022,.941,.081),p(a+.022,.941,.081),p(a,0,.081),ivory);
  }
  h.wall(X+.474*s,Y-.077,.106,1.107,.103,ivory);
  h.wall(X,Y-.061,.104,.089,1.069,ivory);
 }
}

function evelyn(h,e,d){
 const {at,box}=h;
 const {shell,lap,sash,gable,hedge,gardenTree}=e;
 const {path,entry,stoop,bay,porch,skirt,cornice}=d;
 const gray=0xa4b1b7,wine=0x713938;
 // 1 Evelyn faces the side street. Its gable end, shutters and dominant
 // hedge are the elements seen from Nassau. The porch turns west.
 path(1197.162,-20.079,1212.745,-19.576,1.476,0xc9b8a5);
 h.level(1210.256,-19.638,()=>{
  shell(1213.252,1222.937,-13.982,15.038,6.987,gray,lap);
  skirt(9.685,15.038,.86,6.935);
  gambrel(h,e,9.685,15.038,6.987,2.653,1.366,gray);
  for(const z of [-.839,-14.163]){
   box(0,7.34,z,.921,4.413,.856,0xc2b29e,stone,2.579);
   box(0,11.634,z,1.057,.171,.997,0xc7b8a4);
  }
  for(const x of [-3.089,0,3.089])for(const y of [1.281,4.363])sash(x,y,1.101,1.784,ivory,.016,3,4,0x73818a,wine);
  cornice(0,6.623,.011,9.713);
  at(1213.251,-21.501,-PI/2);
  for(const x of [-5.817,-2.821]){
   for(const y of [1.288,4.401])sash(x,y,1.107,1.614,ivory,.019,3,4,0x687782,wine);
  }
  porch(-7.432,-1.688,.857,2.869,1.617,[-7.274,-4.642,-1.853],null,ivory,true);
  box(1.864,-.136,.446,7.536,7.175,.932,gray,lap,2.398);
  gable(1.864,.903,7.536,4.331,7.037,3.231,gray,lap,slate,ivory,.217);
  for(const x of [-.506,1.864,4.234]){
   sash(x,4.428,1.091,1.577,ivory,.924,3,4,0x70808a,wine);
   if(x!==1.864)sash(x,1.259,1.086,1.713,ivory,.928,3,4,0x697882,wine);
  }
  sash(1.87,7.338,.986,1.36,ivory,.918,2,3);
  entry(1.864,.838,{z:1.009,w:1.101,lights:.231,cap:.53,leaf:0x674239});
  stoop(1.864,.833,2.247,.902,4,.938);
  bay(6.546,.018,.86,1.867,3.071,1.521,gray,ivory,2);
  e.dormer(-4.128,-1.235,7.756,2.017,1.677,.856,gray);
  at(1222.934,-21.509,PI/2);
  for(const x of [-5.526,-2.931,-.1,2.973,5.421])for(const y of [1.262,4.548])sash(x,y,1.011,1.491,ivory,.013,3,4);
 });
 hedge(1198.247,1223.563,-10.528,1.963,1.473);
 hedge(1223.563,1246.521,-10.517,1.986,1.482);
 gardenTree(1204.729,-18.694,13.427,.916);
 gardenTree(1228.221,-21.768,15.038,.851);
 gardenTree(1234.988,-16.184,13.231,.965);
}

function rearHouse(h,e,d){
 const {at,box}=h;
 const {shell,gable,sash,dormer}=e;
 const {entry,stoop,chimney,path,bay}=d;
 // The end of the next stone house shows up the lane, behind the main
 // garden. Its gabled dormers and western portico are less well constrained.
 const body=0xe3dacc;
 h.level(1209.874,-52.415,()=>{
  shell(1212.331,1223.631,-40.274,19.617,5.58,body,stone,0,3.141);
  gable(0,0,11.3,19.617,5.58,3.644,body,e.lap,slate,ivory);
  chimney(2.678,-11.874,6.275,9.711);
  for(const x of [-3.432,0,3.432])sash(x,1.179,1.099,1.858,ivory,.026,3,4);
  sash(0,6.144,1.073,1.443,ivory,.034,3,4);
  at(1212.329,-50.082,-PI/2);
  for(const x of [-7.08,-2.411,2.206,6.874]){
   if(x!==-2.411)sash(x,1.396,1.421,2.025,ivory,.026,3,4);
   dormer(x,-1.215,6.083,2.228,1.918,.619,body);
  }
  entry(-2.411,.938,{w:1.171,lights:.297,leaf:0x49453c,glass:true});
  stoop(-2.411,.926,2.321,.921,5);
  bay(6.875,0,.644,4.524,3.638,1.367,body,ivory,4);
 });
 path(1196.317,-52.413,1210.558,-52.415,1.296);
 // Low mapped garden outbuilding east of the lane.
 shell(1232.147,1240.366,-30.773,6.993,3.538,0xc7c5bb,e.lap);
 gable(0,0,8.219,6.993,3.538,2.557,0xc7c5bb,e.lap,slate,ivory);
 box(0,.127,.046,5.605,2.569,.105,0x9e9a8f);
}

// The fence is interrupted at the stoop. Although the earlier inventory
// counted an extra opening, the restored south wall reads as five bays.
function nassau338(h,e,d){
 const {at,box,wall}=h;
 const {shell,sash,lap,face,apron,pickets,legend,light}=e;
 const {path,entry,stoop,chimney,cornice,skirt,seamRoof}=d;
 const straw=0xe8d79c,navy=0x253544,metal=0x727577;
 const cx=1256.955;
 h.level(cx,-12.468,()=>{
  shell(1249.16,1264.75,-14.835,7.925,6.557,straw,lap);
  seamRoof(0,0,15.59,7.925,6.557,2.415,straw,metal);
  skirt(15.59,7.925,.88,6.431);
  cornice(0,6.274,.009,15.701);
  for(const s of [-1,1]){
   chimney(s*6.934,-3.919,7.262,10.237,.837,.994);
   light(s*1.09,2.624,.169,navy);
  }
  for(const x of [-6.107,-3.073,0,3.073,6.107]){
   sash(x,4.375,1.072,1.592,ivory,.019,3,4,0x728486,navy);
   if(x)sash(x,1.319,1.124,1.83,ivory,.019,3,4,0x667981,navy);
  }
  entry(0,.96,{w:1.231,height:2.168,fan:.608,leaf:navy});
  stoop(0,.952,2.112,.863,5);
  for(const [x,s] of [[1249.16,-1],[1264.75,1]]){
   at(x,-18.7975,s*PI/2);
   for(const u of [-2.217,2.217])for(const y of [1.362,4.391])sash(u,y,1.068,1.593,ivory,.011,3,4,0x6b767f,navy);
   for(const u of [-1.144,1.144])sash(u,6.783,.613,.889,ivory,.011,2,2);
  }
  shell(1252.129,1260.03,-22.682,8.578,6.113,straw,lap);
  e.gable(0,0,7.901,8.578,6.113,2.636,straw,lap,metal,ivory);
  for(const [x,s] of [[1252.129,-1],[1260.03,1]]){
   at(x,-26.971,s*PI/2);
   for(const u of [-2.805,0,2.805])for(const y of [1.183,4.119])sash(u,y,1.123,1.598,ivory,.009,3,4);
  }
 });
 path(cx,-9.553,cx,-13.872,1.641,0xe2c9b0,'masonry');
 pickets(1246.985,cx-.92,-10.361,.105,1.061,ivory);
 pickets(cx+.92,1265.093,-10.361,.105,1.061,ivory);
 // Only a street number is certain here. The small board behind the fence
 // deliberately omits former office names.
 for(const x of [1262.482,1263.997])box(x,.082,-10.913,.108,1.916,.108,navy);
 box(1263.238,1.214,-10.941,1.579,.682,.113,navy);
 wall(1263.238,1.266,-10.854,1.382,.56,ivory);
 legend('338',1263.238,1.293,-10.829,1.324,.51,'#243540','#eee7ce');
 const a=1265.65,b=1269.917,f=-9.55,r=-21.55,y=.173;
 face([a,.137,f],[b,.137,f],[b,y,r],[a,y,r],0xe2d8c2,'concrete',2.36,6.953);
 for(const x of [a,b]){
  face([x,.064,f],[x,.137,f],[x,y,r],[x,.064,r],0xbfb2a1,stone,4,.174);
  box(x,.056,-27.089,.137,.151,11.15,0xc0b6a7,stone,2.511);
 }
 apron(a,b,-32.547,r,0xe2d8c2,'concrete',y);
 apron(1248.31,1270.03,-47.986,-32.528,0xd7c8b4,'concrete',y-.008);
}

// The moved kitchen is lower than the stone house. The handrail, raised bed
// and six risers sit entirely behind the walking line around the corner.
function nassau342(h,e,d){
 const {at,box,wall,plant}=h;
 const {shell,face,lap,sash,apron,hedge,gardenTree}=e;
 const {entry,stoop,chimney,cornice,seamRoof,porch,path}=d;
 const gray=0xd4d5d1,graphite=0x626463,black=0x252a2b,cap=0x9c958a;
 at();
 face([1277.17,.085,-9.55],[1289.49,.085,-9.55],[1280.388,.085,-45.644],[1277.17,.085,-45.644],0xc8d398,'grass',2.197,6.864);
 h.level(1275.909,-12.567,()=>{
  shell(1273.47,1278.353,-12.567,10.213,3.427,graphite,lap);
  seamRoof(0,0,4.883,7.812,3.427,2.044,graphite,0x555959);
  face([-2.446,3.652,-7.386],[2.446,3.652,-7.386],[2.446,3.429,-10.325],[-2.446,3.429,-10.325],0x585b59);
  for(const x of [-1.128,1.128])sash(x,1.022,1.213,1.71,ivory,.022,3,4,0x637782,black);
  cornice(0,3.17,.016,4.923,graphite);
  at(1273.47,-17.674,-PI/2);
  for(const x of [-2.733,1.947])sash(x,1.211,1.077,1.484,ivory,.027,3,4);
  sash(1.164,3.724,.827,1.076,ivory,.018,2,3);
 });
 // The wider gray main body has paneled shutters downstairs, louvered above.
 const cx=1282.045;
 h.level(cx,-10.149,()=>{
  shell(1278.33,1285.76,-12.565,10.235,7.148,gray,plaster);
  box(0,-.147,-5.114,7.533,1.149,10.306,0xb7ad9e,stone,2.836);
  seamRoof(0,0,7.43,10.235,7.148,2.738,gray,0x585a59,plaster);
  chimney(2.995,-5.129,8.031,10.833,.735,.92,0xb89785);
  cornice(0,6.857,.005,7.497,ivory);
  for(const x of [-2.41,0,2.41]){
   sash(x,4.773,1.084,1.619,ivory,.016,3,4,0x767f7e,black);
   box(x,4.68,.07,1.22,.09,.15,ivory);
   if(!x)continue;
   sash(x,1.553,1.141,1.923,ivory,.022,3,4,0x697c81);
   box(x,1.46,.07,1.28,.09,.15,ivory);
   for(const s of [-1,1]){
    const u=x+s*.843;
    box(u,1.498,.061,.388,2.038,.083,black);
    for(const y of [1.592,2.555])wall(u,y,.108,.286,.874,0x393d3b);
   }
  }
  // A shallow reveal keeps the rectangular transom below the small cornice.
  box(0,1.058,.049,1.861,2.843,.107,0x888980);
  entry(0,1.11,{w:1.043,z:.147,height:2.236,leaf:black});
  box(0,3.383,.187,1.48,.421,.121,ivory);
  wall(0,3.431,.267,1.292,.297,0x6b7a7c,'lite');
  cornice(0,3.738,.153,1.621);
  for(const s of [-1,1])e.light(s*1.095,2.739,.191,black);
  stoop(0,1.105,2.024,.747,6,.072,0xc8bfac,.283);
  at(1285.76,-17.6825,PI/2);
  for(const x of [-3.414,-.088,3.347])for(const y of [1.635,4.814])sash(x,y,1.074,1.562,ivory,.039,3,4,0x758381,black);
  for(const x of [-1.373,1.373])sash(x,7.485,.713,1.031,ivory,.025,2,3);
  at(cx,-22.801,PI);
  porch(-1.335,1.335,.637,2.677,1.073,[-1.201,1.201],[-.882,.882]);
 });
 h.level(cx,-24.814,()=>{
  entry(0,.633,{glass:true,leaf:graphite});
  stoop(0,.638,1.795,1.112,3);
 });
 path(cx,-9.533,cx,-11.384,1.779);
 for(const [a,b] of [[1273.039,1280.943],[1283.128,1286.984]]){
  box((a+b)/2,.061,-10.301,b-a,.369,.434,0xcac1b2,stone,2.514);
  box((a+b)/2,.398,-10.301,b-a+.081,.087,.51,cap);
  hedge(a+.049,b-.025,-11.085,1.04,1.165,0xa1ad7a);
  for(let x=a+.433;x<b;x+=.876)plant(x,-11.783,1.126,.566,0x6e8754,7);
 }
 path(cx,-25.021,cx,-30.34,1.412,0xd0a68a,'masonry');
 // A strip of compact upright hornbeams marks the boundary of the drive.
 box(1271.43,.089,-24.928,.927,2.12,28.411,0xbec69a,hedgeLeaves,1.354);
 for(let i=0;i<29;i++){
  const z=-10.981-i*.992;
  plant(1271.423,z,1.349,.724,0x6b864d,5);
  plant(1271.489,z,2.213+.177*sin(i*1.7),.664,0x6d8a4b,5);
 }
 gardenTree(1277.859,-26.182,5.778,.944);
 gardenTree(1283.596,-26.348,5.141,.783);
 apron(1272.036,1280.233,-40.569,-29.51,0xd5c9b8,'concrete');
 face([1280.229,.136,-29.51],[1284.682,.136,-29.51],[1283.289,.136,-34.673],[1280.229,.136,-34.673],0xd5c9b8,'concrete',2.121,3.125);
}

// The view through the narrow drive terminates at the row of dormers at
// 14 North Harrison. The mansard and its returns wrap both visible sides.
function harrison(h,e,d){
 const {at,box,wall,xyz}=h;
 const {face,sash,mass,dormer}=e;
 const {entry,stoop,cornice,path}=d;
 const brick=0xf3c9b3,w=18.367,depth=15.845,ang=.031;
 const cx=1263.565,front=-55.48;
 at(cx,front,ang);
 const east=xyz(w/2,0,-depth/2);
 h.level(east[0]+2.073,east[2],()=>{
  mass(w,depth,6.942,brick,'redbrick',0,2.179);
  const rect=(t,y)=>[
   [-w/2+t,y,-t],[w/2-t,y,-t],[w/2-t,y,-depth+t],[-w/2+t,y,-depth+t]
  ];
  const eaves=rect(-.215,6.889),crest=rect(1.278,10.691);
  for(let i=0;i<4;i++){
   const j=(i+1)%4;
    face(eaves[i],eaves[j],crest[j],crest[i],0x9e6444,tiles,4.137,2.277);
  }
  face(...crest,0x837c6d);
  for(const [x,z,f,width,count] of [[cx,front,ang,w,6],[east[0],east[2],ang+PI/2,depth,5]]){
   at(x,z,f);
   cornice(0,6.607,.024,width-.028);
   box(0,-.14,.002,width+.102,.784,.151,0xb3ad9e,stone,2.606);
   for(let j=0;j<count;j++){
    const u=(j-(count-1)*.5)*(width-.491)/count;
    dormer(u,-.056,7.436,1.701,2.016,.473,ivory);
    for(const y of [1.033,4.044]){
     if(!u&&y<3)continue;
     sash(u,y,1.204,1.862,ivory,.015,3,4);
     box(u,y-.08,.07,1.34,.09,.15,ivory);
     wall(u,y+1.952,.027,1.411,.203,0xf0cab6,'redbrick',.647,.118);
    }
   }
  }
  entry(0,.702,{leaf:0x454344,lights:.409,cap:.586,glass:true});
  for(const s of [-1,1])e.light(s*1.28,2.48,.14,0x303334);
  stoop(0,.702,2.661,1.131,4);
 });
 path(east[0],east[2],1276.739,-63.555,1.884,0xd9b298,'masonry');
 e.gardenTree(1275.241,-50.82,12.103,.816);
 e.hedge(1253.663,1269.651,-54.278,1.213,1.345);
}
