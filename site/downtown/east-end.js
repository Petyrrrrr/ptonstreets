// Scenery visible across Harrison, outside the Nassau review route.
// Shop names here describe signs only. See NASSAU-EAST.md for sources.
import {ivory,slate} from './east-houses.js';
import {shutterSlats} from './east-finishes.js';
const {PI}=Math;
const ink=0x343838,green=0x235940,cream=0xf3ebd4;

export function eastEnd(h,e,d,insert){
 weichert(h,e);
 restaurant(h,e);
 market(h,e,d,insert);
 peck(h,e,d,insert);
 bank(h,e);
 h.at();
}

// OSM 1021158390. The upper floor has seven evenly spaced lights with the
// name between them and the large windows facing the pavement.
function weichert(h,e){
 const {at,box,wall}=h;
 const {mass,apron,legend}=e;
 apron(1328.571,1342.496,-25.146,-9.558,0xe3d4bf,'concrete',.126);
 h.level(1334.876,-10.638,()=>{
  at(1334.876,-10.944);
  mass(11.774,11.328,6.754,0xf9edce,e.buff);
  box(0,6.646,-5.647,11.966,.154,11.571,0xbdaf93);
  for(let i=0;i<7;i++)e.rearSash((i-3)*1.589,4.666,.947,1.5,ivory,.015,2,2);
  legend('Weichert, Realtors',0,3.308,.08,9.712,.861,null,'#21251e','700','Arial');
  box(0,2.993,.121,11.807,.133,.382,0xd6c6aa);
  for(const s of [-1,1]){
   const x=s*3.059;
   wall(x,.639,.058,4.304,2.259,0x586867,'lite');
   for(let u=-2;u<=2;u++)wall(x+1.077*u,.621,.112,.066,2.315,ink);
   wall(x,2.424,.115,4.346,.054,ink);
   box(x,.514,.111,4.445,.133,.292,0xc9bea8);
   // Small listing cards set back from the glass.
   for(let j=-1;j<=1;j+=2)for(let k=0;k<3;k++){
    wall(x+.537*j,1.018+.414*k,.121,.657,.338,ivory);
    wall(x+.537*j,1.123+.414*k,.127,.566,.191,0x859591);
   }
   box(s*5.342,-.127,.634,.786,.794,.734,0xf3ede3);
   h.plant(1334.876+s*5.342,-10.333,.944,.54,0x7b9054,7);
  }
  for(const x of [-.419,.419])e.door(x,.218,.131,.776,2.615,ink);
  at(1333.896,-21.909);
  mass(10.097,6.957,6.611,0xdac9a8,'stucco');
 });
}

// OSM 238350860. Five dark lights under a high flower trough. The three
// small gooseneck lamps are visible from across the intersection.
function restaurant(h,e){
 const {at,box,pole,wall,plant}=h;
 const {mass,face,apron}=e;
 const body=0xdad8d2;
 apron(1342.047,1356.384,-27.148,-9.546,0xcfcbc1,'concrete',.129);
 h.level(1353.351,-14.617,()=>{
  at(1348.781,-16.654);
  mass(12.742,12.356,4.294,body,'stucco');
  box(0,4.11,-6.178,13.036,.203,12.611,0x666b69);
  at(1348.422,-12.148);
  mass(9.743,4.723,4.368,body,'stucco');
  box(0,4.208,-2.379,9.968,.264,5.022,0xb7b5ad);
  for(let i=-2;i<=2;i++){
   const x=i*1.763;
   wall(x,.648,.051,1.696,2.338,ink);
   wall(x,.747,.062,1.588,2.157,0x47514f,'lite');
   wall(x,2.323,.078,1.604,.038,ink);
  }
  box(0,2.963,.244,9.109,.342,.544,0x646960);
  for(let i=-8;i<=8;i++){
   plant(1348.422+i*.513,-11.871,3.373,.314,i%3?0x5a783f:0x788b3c,6);
   wall(i*.523,3.208+.049*(i%2),.514,.152,.144,i%2?0xad565c:0xd79a64);
  }
  for(const x of [-3.237,0,3.237]){
   face([x-.028,4.119,.038],[x+.028,4.119,.038],[x+.028,4.225,.761],[x-.028,4.225,.761],ink);
   pole(x,4.071,.76,.032,.166,ink,.038,5);
   pole(x,3.948,.76,.163,.147,ink,.054,8);
  }
  at(1353.296,-14.441,PI/2);
  e.door(.176,.191,.129,1.184,2.572,ink);
 });
 at();
 box(1348.456,.037,-10.789,8.915,.663,.741,0xc1d592,'Clipped hedge',.975);
 for(let j=0;j<11;j++)plant(1344.447+j*.781,-10.713,.639,.529,0x6a8244,4);
}

// OSM 1021158391. The old house is taller than the west shop extension.
// The grocery ramp follows that extension beside the driveway, with a
// raised landing under the awning and two tiers of painted rails.
function market(h,e,d,insert){
 const {at,box,wall,xyz}=h;
 const {face,apron,mass,legend}=e;
 const paint=0xe6dbb8,purple=0x574263;
 apron(1363.642,1388.457,-30.329,-9.544,0xe0d8ca,'concrete',.123);
 h.level(1375.691,-28.351,()=>{
  at(1377.833,-24.629,.023);
  mass(15.108,29.997,4.672,0xcebda1,e.buff);
  box(0,4.593,-15.063,15.176,.106,30.225,slate);
  at(1364.083,-37.847,.025);
  mass(13.087,10.747,4.119,0xdac7ac,e.buff);
  at(1367.673,-48.388,.023);
  mass(5.648,5.994,4.375,0xc1b498,'stucco');
 });
 h.level(1381.052,-11.533,()=>{
  at(1381.052,-11.533,.044);
  mass(11.581,13.516,6.786,paint,e.lap);
  e.gable(-1.397,0,8.783,13.539,6.771,2.923,paint,e.lap,slate,ivory,.276);
  // A narrow single-slope roof carries the eave over the eastern return.
  face([2.992,6.856,.118],[5.984,6.016,.118],[5.984,6.016,-13.664],[2.992,6.856,-13.664],slate);
  for(const x of [-4.238,-1.365,1.349,4.177]){
   insert(3,x,4.399,.057,1.303,1.543);
   wall(x,4.308,.082,1.448,.091,ivory);
  }
  insert(3,-1.403,7.103,.044,1.047,1.269);
  e.display(.008,.178,.159,10.719,2.831,purple,[9,6,4],8,.519,0xb19d7b);
  h.awning(0,2.761,11.757,'',green,'',1.283);
  legend('WHOLE EARTH CENTER',.032,2.778,1.336,7.821,.214,null,'#f8f5e7','700','Arial');
 });
 h.level(1368.642,-18.316,()=>{
  at(1372.183,-9.873,.045);
  mass(6.321,16.673,4.087,cream,e.lap);
  d.seamRoof(0,0,6.321,16.673,4.046,1.633,cream,0x717977);
  e.display(0,.192,.15,5.864,2.897,purple,[2,9],5,.41,cream);
  h.awning(0,2.873,6.401,'',green,'',.796);
  legend('WHOLE EARTH CENTER',0,2.891,.86,5.584,.207,null,'#f8f5e7','700','Arial');
  const side=xyz(-3.159,0,-8.322);
  at(side[0],side[2],-PI/2+.045);
  h.awning(.003,2.867,16.76,'',green,'',2.042);
  for(const [x,w,text] of [[-5.421,5.152,'LOCAL ORGANIC PRODUCE'],[0,4.618,'WHOLE EARTH CENTER'],[5.394,5.112,'NATURAL FOODS SINCE 1970']]){
   legend(text,x,2.878,2.107,w,.217,null,'#f8f5e7','700','Arial');
  }
  for(const x of [-6.368,-3.242,2.691,5.965]){
   e.display(x,.756,.134,2.783,2.176,purple,[6,9],2,.241,0x786070);
  }
  for(const x of [-.845,.195])e.door(x,.782,.141,.959,2.216,purple,'lite',.82);
 });
 // The ends of the long ramp follow the verge. The central landing
 // belongs to the level threshold set into the side wall.
 const landing=x=>{
  const p=xyz(x,0,.742);
  return .788+(h.grade?.(1368.642,-18.316)??0)-(h.grade?.(p[0],p[2])??0);
 };
 const heights=[[8.05,.149],[.916,landing(.916)],[-1.751,landing(-1.751)],[-7.95,.164]];
 for(let i=0;i<heights.length-1;i++){
  const [r,y]=heights[i],[l,t]=heights[i+1];
  face([l,t,1.927],[r,y,1.927],[r,y,.031],[l,t,.031],0xcdc6b7,'concrete',(r-l)/1.74,1.08);
  face([l,.115,1.925],[r,.115,1.925],[r,y,1.925],[l,t,1.925],0xbdb8aa);
  for(const d of [.489,.903])face([l,t+d,1.861],[r,y+d,1.861],[r,y+d+.073,1.861],[l,t+d+.073,1.861],ivory);
  const n=Math.ceil((r-l)/1.485);
  for(let j=0;j<n;j++)box(r+(l-r)*j/n,y+(t-y)*j/n,1.862,.091,.963,.091,ivory);
 }
 box(-7.953,.163,1.863,.092,.973,.094,ivory);
}

// Three narrow double houses and the broader white brick building. All
// but the first are seen principally at an angle from the junction.
function peck(h,e,d,insert){
 const {at,box,wall,xyz}=h;
 const {mass,apron,legend,face}=e;
 const dark=0x2f3741;
 apron(1330.128,1343.717,9.542,19.262,0xcfa590,'masonry',.121);
 h.level(1337.596,10.559,()=>{
  at(1337.596,12.136,PI+.038);
  mass(10.882,15.497,6.546,0xf3e7c9,'stucco');
  d.hip(0,0,10.882,15.497,6.541,1.636);
  for(const u of [-4.016,-1.545,1.539,4.042])insert(2,u,4.044,.047,1.231,1.821);
  for(const s of [-1,1]){
   const x=s*3.427;
   e.display(x,.437,.142,3.563,2.386,dark,s===-1?[10,3]:[3,6],3,.522);
   h.awning(x,2.648,3.765,'',dark,'',1.073);
   e.door(s*.769,.436,.131,1.175,2.329,s<0?0x943936:ink,'lite');
  }
  legend('The Cloak & Dagger',-3.427,2.662,1.124,3.393,.221,null,'#f4ead2','600','Georgia');
  box(0,-.123,.677,11.039,.536,1.463,0xdcbaa5,'redbrick',1.839);
  box(0,.125,1.606,3.476,.146,.416,0xcec4b1);
  const east=xyz(-5.441,0,-7.734);
  at(east[0],east[2],PI/2+.038);
  for(const x of [-4.768,-.243,4.362]){
   insert(6,x,3.981,.038,1.117,1.786);
   if(x>0)insert(1,x,1.127,.035,1.204,1.559);
  }
  for(const x of [-1.247,-.811,.366]){
   box(x,.161,.078,.067,2.367,.104,0xa1a6a8);
   box(x,1.161,.181,.376,.598,.265,0x939da1);
  }
 });
 apron(1347.237,1362.555,9.552,17.026,0xd2cbbc,'concrete',.122);
 h.level(1356.571,10.771,()=>{
  at(1355.458,12.649,PI+.014);
  mass(13.498,20.34,7.386,0xffffff,e.painted,0,1.572);
  box(0,7.193,-10.093,13.771,.241,20.705,0xd4ccbc);
  for(let i=0;i<6;i++){
   const x=(i-2.5)*2.181;
   for(const y of [1.392,4.753]){
    if(i===2&&y<2){e.door(x,.544,.163,1.297,2.537,dark);continue}
    insert((i+5)%8,x,y,.041,1.142,1.69);
    for(const s of [-1,1])wall(x+s*.766,y,.059,.358,1.69,dark,shutterSlats,1,2);
   }
  }
  for(const [a,b] of [[-6.647,-2.371],[.219,6.625]]){
   box((a+b)/2,.092,1.408,b-a,.538,.958,0xece9df,e.painted,1.993);
   e.balusters(a,b,.61,1.771,dark,.945);
   const n=Math.round((b-a)/1.084);
   for(let j=0;j<n;j++){
    const [X,,Z]=xyz(a+(j+.5)*(b-a)/n,0,1.096);
    for(let k=0;k<3;k++)h.plant(X,Z,.717+.557*k,.594,0x536941,5);
   }
  }
  box(-1.079,-.13,.597,2.402,.673,1.214,0xd7cdbc);
  box(-1.079,-.13,1.391,2.41,.53,.387,0xccc3b9);
  box(-1.079,-.13,1.824,2.423,.403,.465,0xccc3b9);
 });
 // Peck Place is only about five metres wide between the buildings.
 at();
 e.paving([1362.77,.104,9.541],[1366.651,.104,9.541],[1369.415,.104,51.46],[1365.493,.104,51.46],0x9c9892,'asphalt',.399,4.274);
 for(const [X,Z,a,w,depth,H,rise,color,double] of [
  [1373.348,12.013,PI+.049,10.852,16.948,7.192,3.421,0xb2b7b9,true],
  [1390.076,12.098,PI+.029,8.458,15.787,6.276,1.645,0xf6f1e3,false]]){
  apron(X-w/2,X+w/2,9.552,15.937,0xd7cbbe,'concrete',.119);
  at(X,Z,a);
  h.level(X,Z,()=>{
   mass(w,depth,H,color,e.lap);
   e.pitched(0,0,w,depth,H,rise,color,e.lap,slate);
   const n=double?4:3;
   for(let i=0;i<n;i++){
    const x=w*(i-(n-1)/2)/n;
    for(const y of [1.211,H*.5+1.052]){
     if(y<2&&Math.abs(x)<w/n){insert(i===1?8:11,x,.354,.069,1.327,2.321);continue}
     insert(3+i,x,y,.044,1.172,1.636);
     for(const s of [-1,1])wall(x+s*.806,y,.076,.413,1.636,dark,shutterSlats,1,2);
    }
   }
   box(0,-.135,.644,double?4.911:1.831,.485,1.353,0xd5ccbf);
   const p=xyz(w/2,0,-depth/2);
   at(p[0],p[2],a+PI/2);
   for(const x of [-5.327,-1.789,1.787,5.312])for(const y of [1.391,H*.5+1.082])insert(2,x,y,.031,1.085,1.607);
   if(rise>2)for(const x of [-1.175,1.148])insert(3,x,H+.254,.032,.904,1.301);
  });
 }
}

// The front of the bank has a low continuous overhang. Most of the mapped
// footprint is a single story, with a recessed drive-through on the east.
function bank(h,e){
 const {at,box,wall}=h;
 const {mass,apron,legend}=e;
 apron(1411.87,1444.42,-37.28,-9.549,0xc2bcb3,'asphalt',.1);
 at(1424.404,-18.039,-.026);
 mass(21.683,14.67,4.704,0xe7b59e,'redbrick');
 box(3.516,4.567,-5.965,29.916,.562,13.225,0xe1d5bd);
 for(const x of [11.974,17.125])for(const z of [-1.264,-9.771])box(x,.082,z,.732,4.538,.847,0xe6bda3,'redbrick');
 for(let i=-4;i<=4;i++){
  const x=i*2.164;
  if(!i)e.door(x,.152,.121,1.474,3.117,ink);
  else wall(x,.663,.063,1.866,2.726,0x52666a,'lite');
 }
 legend('BANK OF AMERICA',0,3.647,.124,7.63,.69,null,'#ecebe6','700','Arial');
 at(1426.324,-32.231,.063);
 mass(16.635,25.714,4.237,0xd8ae97,'redbrick');
}
