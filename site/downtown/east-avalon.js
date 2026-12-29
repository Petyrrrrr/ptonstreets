// 275 N Harrison. See evidence/shopping-center-avalon.md for the bearings,
// camera checks and limits of the older six-corner outline.
import {anchor,pave} from './east-houses.js';
import {roomKey,hedgeLeaves} from './east-finishes.js';
import {blockFootprint} from './east-footprint.js';

const {PI,cos,sin,hypot,atan2}=Math;
const outline=[[1241.68,-1048.87],[1353.86,-1060.05],[1361.8,-1007.18],
 [1354.41,-990.37],[1335.83,-981.28],[1260.63,-949.67]];
const white=0xfaf8f3,iron=0x232931,graphite=0x434751,grey=0x969da2;
const copper=0xd67c43,cedar=0xe59c68,walkCol=0xe3dbd0;
const lobby=17.65,second=4.53,rise=3.14,roof=14.21;
function edge(i){
 const [u,v]=outline[i],[x,z]=outline[(i+1)%outline.length];
 return [x,z,atan2(z-v,u-x)];
}
const north=edge(0),south=edge(4),west=edge(5);

// The existing pedestrian surfaces are independent of the building. The
// south ribbon centre is 0.84 to 1.30 m inside the old OSM envelope.
function paths(w){
 w.ribbon([[1264,-952.5],[1298,-966.5],[1333,-981.0]],3.6,.142,walkCol,'concrete',true,.34);
 w.ribbon([[1285,-960.5],[1295,-965.0]],3.8,.142,walkCol,'concrete',true,.34);
 w.ribbon([[1243,-1006.5],[1251,-1006.5]],4.2,.142,walkCol,'concrete',true,.34);
 w.ribbon([[1246,-1024.0],[1251,-990.0]],3.0,.142,walkCol,'concrete',true,.34);
}

// The backing plane is behind the balcony recesses on both visible faces.
// Cap it at the two offset intersections and add the individual bays below.
function core(h,e){
 const p=[[1244.907,-1049.192],outline[1],outline[2],[1357.278,-996.894],
  [1333.926,-985.47],[1262.792,-955.568]];
 blockFootprint(h.solids,p);
 h.at();
 const top=i=>[p[i][0],roof-.034,p[i][1]];
 h.quad(top(3),top(2),top(1),top(0),0xb9b5af);
 h.quad(top(5),top(4),top(3),top(0),0xb9b5af);
 for(let i=0;i<p.length;i++){
  const [a,b]=p[i],[x,z]=p[(i+1)%p.length];
  const len=hypot(x-a,z-b);
  h.at(x,z,atan2(z-b,a-x));
  h.wall(len/2,-1.25,0,len,roof+1.25,grey,e.lap,len/1.88,8.1);
  // The short wooded return and rear are seen only in the distance.
  if(i<1||i>3)continue;
  h.wall(len/2,-1.24,.016,len,second+1.24,white,e.painted,len/1.45,3.98);
  h.box(len/2,roof-.077,0,len+.12,.123,.179,graphite);
  const count=Math.floor(len/4.1);
  for(let j=0;j<count;j++)for(let k=0;k<4;k++){
   windowPair(h,(j+.5)*len/count,k===0?1.87:second+.66+(k-1)*rise,.028,1.81,1.76,j+2*k);
  }
 }
}

// The upper storeys catch sky and blinds more often than the trees
// reflected at eye level. Keep the warmer panes scattered and subdued.
function shades(h){
 const key=h.canvas('Harrison apartment blinds',576,384,g=>{
  function rect(x,y,w,t,c){g.fillStyle=c;g.fillRect(x,y,w,t)}
  for(let i=0;i<6;i++){
   const u=i%3*192,v=Math.floor(i/3)*192;
   const high=['#5c778a','#48403c','#445462','#6b8187','#79756d','#354854'][i];
   const low=['#293745','#d4995d','#797974','#293d4a','#b0acad','#567788'][i];
   const bg=g.createLinearGradient(u,v,u,v+192);
   bg.addColorStop(0,high);bg.addColorStop(1,low);
   rect(u,v,192,192,bg);
   const top=[72,51,162,8,119,141][i];
   rect(u,v,192,top,i===4?'#ccd4d1ad':'#9eaab69e');
   for(let j=0;j<top;j+=5)rect(u,v+j,192,1.68,'#293b4546');
   rect(u,v+top,192,4,'#31465270');
   if(i===1){
    rect(u+35,v+109,5,83,'#725032');rect(u+12,v+104,51,24,'#ffdd98');
   }
   for(const x of [7,158]){
    rect(u+x,v,26,192,'#f4f8ea23');
    rect(u+x+11,v,4,192,'#172b3628');
   }
   rect(u,v,192,9,'#17243477');
   rect(u+3,v,4,192,'#e9f6ff54');
  }
 });
 const mat=h.mats.get(key);
 mat.emissiveMap=mat.map;
 mat.emissive.setHex(0x747a85);
}

// The common narrow lower sash and raised black reveal read even where
// adjacent apartments have quite different blinds.
function windowPair(h,u,y,v,w,ht,index){
 const blind=y>6||Math.round(u*7+y*3)%4===0;
 const cell=blind?Math.floor(u*3.46+y*.967+index*1.84)%6:index%6;
 const a=cell%3/3+.004,b=1-Math.floor(cell/3)/2-.006;
 const p=(s,t)=>h.xyz(u+s*w,y+t*ht,v+.071);
 h.wall(u,y-.071,v+.029,w+.166,ht+.158,iron);
 h.quad(p(-.5,0),p(.5,0),p(.5,1),p(-.5,1),0xe6eff2,blind?'Harrison apartment blinds':roomKey,1,1,.96,
  [a,b-.488,a+.325,b-.488,a+.325,b,a,b]);
 h.wall(u,y,v+.085,.055,ht,iron);
 h.wall(u,y+ht*.315,v+.087,w,.047,iron);
 h.box(u,y-.095,v+.073,w+.242,.069,.199,0x323940);
}

// Vertical standing seams on charcoal panels and copper towers. Grey
// horizontal siding and white painted brick use the neighborhood sheets.
function panel(h,e,a,b,back,v,y,t,color){
 const w=b-a,x=(a+b)/2;
 const material=color===white?e.painted:color===grey||color===cedar?e.lap:'base';
 h.box(x,y,(v+back)/2,w,t-y,v-back,color,material,color===white?1.34:1.86);
 if(color===graphite||color===copper){
  const n=Math.round(w/.36);
  for(let i=1;i<n;i++)h.wall(a+i*w/n,y,v+.009,.017,t-y,color===copper?0x95502e:0x31363e);
 }
}

function balcony(h,e,a,b,back,v,ground,first=0){
 const x=(a+b)/2,w=b-a,depth=v-back;
 const y0=first?second+(first-1)*rise:ground;
 h.wall(x,y0-.09,back,w,roof-y0+.085,0x404348,e.lap,w/1.95,(roof-y0)/1.95,.67);
 for(const u of [a+.093,b-.093])h.box(u,y0-.082,(v+back)/2,.186,roof-y0+.071,depth,graphite);
 for(let k=first;k<4;k++){
  const y=k?second+(k-1)*rise:ground;
  h.box(x,y-.144,(v+back)/2,w-.28,.144,depth,graphite);
  windowPair(h,x,y+.149,back+.023,Math.min(w*.6,2.02),2.22,2+k);
  if(k===0){
   h.box(x,y-.27,v-.167,w-.232,1.024,.227,white,e.painted,1.37);
   h.box(x,y+.75,v-.167,w-.198,.076,.293,0xcac7be);
  }else{
   h.wall(x,y,v-.135,w-.306,1.033,iron,'Garden railings',(w-.306)/2.127,1);
   h.box(x,y+1.025,v-.135,w-.33,.061,.081,iron);
   h.wall(x,y+.078,v-.136,w-.358,.038,iron);
   for(let i=1;i<5;i++)h.wall(a+.19+i*(w-.378)/5,y,v-.128,.032,1.033,iron);
  }
 }
 h.box(x,roof-.296,(v+back)/2,w,.296,depth,graphite);
}

function blockBay(h,frame,a,b,back,v){
 blockFootprint(h.solids,[frame.point(a,back),frame.point(b,back),frame.point(b,v),frame.point(a,v)]);
}

// A single original drawing continues across the lobby mullions. Only the
// light rings, timber and general seating arrangement are observations.
function lobbyGlass(h){
 const key=h.canvas('Harrison common room',1024,320,g=>{
  const rect=(x,y,w,t,c)=>{g.fillStyle=c;g.fillRect(x,y,w,t)};
  const ring=(x,y,w,t,c)=>{
   g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.ellipse(x,y,w,t,0,0,2*PI);g.stroke();
  };
  rect(0,0,1024,320,'#d2ac74');
  for(let j=0;j<85;j++){
   rect(12*j,46,11,238,['#a36443','#9a603b','#a26946','#a7744e'][j%4]);
   rect(12*j+1,46,1,234,'#67381c');
  }
  for(const x of [57,364,860]){
   rect(x,88,102,163,'#604431');rect(x+7,94,88,151,'#e2c598');
   for(const y of [120,148,182]){
    rect(x+7,y,88,7,'#c79362');rect(x+7,y+6,88,2,'#f4e2a4');
    for(let j=0;j<6;j++)rect(x+10+j*13,y-9-j%4*3,8,9+j%4*3,j%2?'#627466':'#80634c');
   }
  }
  rect(482,0,268,310,'#644334');rect(496,63,230,212,'#946c4e');
  rect(540,72,148,206,'#453832');rect(563,88,116,170,'#a3734e');
  rect(602,98,56,147,'#d7ab76');rect(0,268,1024,56,'#b1a18f');
  for(const x of [100,307,811,954]){
   rect(x-29,258,4,20,'#49382e');rect(x+25,258,4,20,'#49382e');
   rect(x-32,217,64,45,'#8f785e');rect(x-41,224,82,29,'#cebc96');
   rect(x-32,212,64,32,'#e7cea2');rect(x-32,245,64,7,'#b79c76');
  }
  for(const x of [207,885]){
   rect(x-3,232,6,49,'#392d27');rect(x-35,277,70,4,'#544639');
   rect(x-63,229,126,8,'#d6a46d');rect(x-58,227,116,4,'#f8c691');
   rect(x,0,2,61,'#755339');
   ring(x,64,74,12,'#734a31');ring(x,67,72,12,'#fff5bf');
   ring(x,98,46,8,'#ffeab0');
   const glow=g.createRadialGradient(x,74,0,x,74,152);
   glow.addColorStop(0,'#ffed9198');glow.addColorStop(1,'#ffb54300');
   rect(x-153,0,306,234,glow);
  }
  const sky=g.createLinearGradient(0,0,0,320);
  sky.addColorStop(0,'#8eb0c598');sky.addColorStop(.43,'#81a4c05a');sky.addColorStop(1,'#3b506149');
  rect(0,0,1024,320,sky);
  for(let j=0;j<47;j++)rect(19+21*j,0,2,320,'#fffced0a');
 });
 const mat=h.mats.get(key);
 mat.emissiveMap=mat.map;
 mat.emissive.setHex(0xa4896a);
 return key;
}

function entrance(h,e,sc,W){
 const {wall,box}=h;
 const glass=lobbyGlass(h);
 W.move(lobby,0);
 const pane=(a,b,v,n)=>{
  const p=(u,y)=>h.xyz(u,y,v),l=(a+6.5)/11.37,r=(b+6.5)/11.37;
  h.quad(p(a,.163),p(b,.163),p(b,3.607),p(a,3.607),white,glass,1,1,1,
   [l,0,r,0,r,1,l,1]);
  for(let i=0;i<=n;i++)box(a+(b-a)*i/n,.147,v+.045,.066,3.47,.101,iron);
  for(const y of [.147,2.48,3.562])box((a+b)/2,y,v+.052,b-a,.065,.103,iron);
 };
 // Black vestibule with sidelights, twin pull bars and street number.
 panel(h,e,-6.5,4.87,-3.305,-.439,-.72,second,iron);
 pane(-6.5,-1.92,-.301,5);
 pane(1.92,4.87,-.277,3);
 pane(-1.39,1.39,-.398,1);
 for(const s of [-1,1]){
  box(s*1.666,-.14,-.216,.499,3.84,.45,0x303841);
  box(s*.921,.155,-.3,.08,3.472,.108,iron);
  box(s*.453,.15,-.304,.92,.183,.126,iron);
  box(s*.459,2.389,-.306,.918,.099,.118,iron);
  box(s*.123,.665,-.162,.048,1.183,.055,0xb8b4a7);
  for(const y of [.797,1.706])box(s*.123,y,-.216,.044,.042,.124,0x817872);
 }
 box(0,.157,-.3,.098,2.301,.106,iron);
 box(0,.141,-.169,2.018,.027,.475,0xadaea8);
 box(-1.111,1.024,-.279,.161,.286,.17,iron);
 wall(-1.111,1.211,-.184,.057,.019,0xb1e28a);
 sc.sign('275',0,2.711,-.218,1.119,.361,null,'#fff9ed','500');
 // Four round metal posts support a thin canopy with a timber soffit.
 const canopy=-.73;
 box(canopy,3.648,.961,12.74,.241,3.168,iron);
 box(canopy,3.869,.961,12.784,.064,3.235,0x434d58);
 box(canopy,3.619,.993,12.596,.032,2.934,0xb3855d,e.lap,1.67);
 for(const x of [-4.968,-1.667,1.667,4.968]){
  h.pole(x,.068,1.998,.147,3.578,0xaf6544,.147,12);
  h.pole(x,.14,1.998,.15,.053,0x815036,.15,12);
 }
 for(const x of [-5.68,-3.24,0,3.34])h.floor(x,3.61,1.783,.156,.156,0xfff7cf);
 box(0,3.921,2.298,3.285,.565,.333,iron);
 // Small square address mark and widely spaced white sans serif letters.
 wall(-1.357,3.953,2.471,.492,.492,white);
 wall(-1.357,4.006,2.481,.385,.385,iron);
 const p=(x,y)=>h.xyz(-1.357+x,4.194+y,2.493);
 h.quad(p(-.18,-.134),p(-.126,-.173),p(.172,.159),p(.108,.183),white);
 wall(-1.289,4.154,2.495,.24,.048,white);
 sc.sign('A V A L O N',.244,3.905,2.479,2.729,.602,null,'#fffff2','700');
 W.move();
}

// Base and sides share one structural datum. Raise the ground-floor
// window sill locally as the ground climbs towards the southern corner.
function apartments(h,e,frame,base,back,a,b,v,kind,count=1){
 const x=(a+b)/2,grade=h.grade(...frame.point(x,v))-base;
 blockBay(h,frame,a,b,back,v);
 if(kind==='recess'){
  balcony(h,e,a,b,back+.038,v,grade+.26);
  return;
 }
 const brick=kind==='brick',timber=kind==='timber';
 const high=kind==='tower',light=kind==='light';
 const split=brick?second+2*rise:second;
 if(high||light)panel(h,e,a,b,back,v,-1.16,roof,high?copper:white);
 else{
  panel(h,e,a,b,back,v,-1.16,split,white);
  panel(h,e,a,b,back,v-.094,split,roof,grey);
  h.box(x,split-.066,v-.015,b-a,.094,.188,0xe1deda);
 }
 if(timber)panel(h,e,a+.157,b-.157,v-.113,v+.411,second-.217,second+2*rise-.077,cedar);
 for(let j=0;j<count;j++){
  const pos=a+(j+.5)*(b-a)/count;
  for(let k=0;k<4;k++){
   const y=k?second+.59+(k-1)*rise:grade+.948;
   const front=timber&&(k===1||k===2)?v+.411:y>split&&!light&&!high?v-.094:v;
   windowPair(h,pos,y,front,1.867,k?1.906:1.958,(Math.floor(pos*1.33)+k*5)%6);
   if(k&&(b-a)/count>3.299&&(k===1||Math.floor(pos)%3===1)){
    const u=pos+1.301,y0=y-.305;
    h.box(u,y0,front+.093,.176,.167,.157,timber&&k<3?0xb77446:0xb4b4b0);
    h.wall(u,y0+.022,front+.177,.148,.037,0x54595c);
   }
  }
 }
 h.box(x,roof-.047,v-.126,b-a,.085,.286,high?0xb57448:0x9b9da0);
}

function westFace(h,e,sc,W,base){
 W.move();
 const back=-3.252;
 // North end. White arcade below an upper corner lounge and two projecting
 // storeys of charcoal metal. The lobby lies under the next copper stack.
 panel(h,e,.061,11.15,back,.25,-.92,second,white);
 for(const u of [2.15,5.43,8.73]){
  h.box(u,.087,.304,2.26,3.13,.16,0xb2774a,e.lap,1.4);
  h.wall(u,.21,.402,1.996,2.594,iron);
  const p=(s,t)=>h.xyz(u+1.852*s,.29+2.432*t,.417),l=u*.089-.072;
  h.quad(p(-.5,0),p(.5,0),p(.5,1),p(-.5,1),0xc2c5c9,lobbyGlass(h),1,1,1,
   [l,.015,l+.208,.015,l+.208,.975,l,.975]);
  h.box(u,2.853,.414,1.81,.247,.092,0x92908a);
 }
 h.box(5.58,3.276,.303,11.16,.92,.163,white,e.painted,1.34);
 h.box(5.58,4.167,.3,11.175,.078,.269,0xd3d1cb);
 panel(h,e,.062,15.6,back,-.714,second,second+rise,grey);
 h.wall(4.22,second+.13,-.658,6.89,2.89,0xe9d8ba,lobbyGlass(h));
 for(let i=0;i<=7;i++)h.box(.76+i*.985,second+.085,-.586,.077,3.011,.179,iron);
 for(const u of [9.42,13.98])windowPair(h,u,second+.51,-.714,u<10?.951:1.797,1.97,1);
 panel(h,e,.073,11.536,back,-.027,second+rise,roof,graphite);
 for(let k=0;k<2;k++){
  for(const x of [2.11,5.76,9.42])windowPair(h,x,second+(1+k)*rise+.596,-.027,1.92,1.936,k+Math.floor(x)%3);
 }
 balcony(h,e,11.536,15.6,-2.012,.01,second,2);
 panel(h,e,15.6,19.7,back,.206,3.932,roof+.187,copper);
 for(let k=0;k<3;k++)windowPair(h,lobby,second+k*rise+.535,.206,1.94,1.984,k+1);
 panel(h,e,19.7,24.413,back,-.854,second,second+rise,grey);
 windowPair(h,21.859,second+.475,-.854,1.851,2.008,3);
 panel(h,e,19.7,24.413,back,-.01,second+rise,roof+.061,graphite);
 for(const k of [1,2])windowPair(h,21.583,second+k*rise+.602,-.01,1.751,1.914,k+2);
 h.box(23.854,second,-.082,.16,rise,.162,iron);
 panel(h,e,22.52,24.413,back,-.793,-.71,second,white);
 blockBay(h,W,.073,11.15,back,.397);
 blockBay(h,W,11.15,22.52,back,0);
 blockBay(h,W,22.52,24.413,back,-.787);
 entrance(h,e,sc,W);

 // The central recess coincides with the tee in the existing west path.
 const bays=[
  [32.95,-1.16,'lap',2],[36.49,-1.17,'lap'],[40.055,-.91,'brick'],
  [45.337,-2.281,'recess'],[51.794,-.902,'brick',2],[55.198,-.94,'recess'],
  [59.147,-1.13,'lap'],[62.811,-.806,'brick'],[66.0,-.806,'recess'],
  [69.574,-1.159,'recess'],[73.039,-.568,'brick'],[76.871,-.852,'lap'],
  [80.94,-.852,'timber'],[84.602,-.852,'lap'],[88.219,-.561,'timber'],
  [90.984,-.492,'light'],[94.569,-.351,'tower']
 ];
 let start=24.413;
 for(const [end,v,kind,count] of bays){
  apartments(h,e,W,base,back,start,end,v,kind,count);
  start=end;
 }
 // Shorter side wall at the last stack. A full-depth square would
 // extend through the angled south return and hide the corner balcony.
 const tip=97.237;
 balcony(h,e,start,tip,-2.624,-.376,h.grade(...W.point(tip,-.389))-base+.24);
 blockBay(h,W,start,tip,-2.697,-.377);
 h.box(tip-.091,-.839,-1.659,.193,roof+.85,2.58,graphite);
 for(const y of [second,second+rise,second+2*rise,roof]){
  h.box((start+tip)/2,y-.356,-.395,tip-start,.354,.152,copper);
 }
 h.box(start+.094,1.39,-.399,.245,roof-1.39,.172,copper);
 h.box(tip-.195,1.39,-.392,.177,roof-1.39,.147,copper);
 h.box(94.07,roof-.002,-.381,6.413,.176,.284,graphite);
 h.box(91.04,.511,-.397,.192,roof-.494,.232,graphite);
 // The fifth level is set back and breaks off well before either corner.
 panel(h,e,39.46,73.22,-16.135,-3.87,roof-.116,roof+2.841,graphite);
 h.box(56.34,roof+2.786,-9.97,34.027,.139,12.69,0x858b8e);
 for(let i=0;i<10;i++)windowPair(h,41.299+3.309*i,roof+.438,-3.857,1.671,1.739,i);
}

// The southern drive has apartments, not the signed public canopy. This
// return is an estimate from the corner. Keep the existing terrace clear.
function southFace(h,e,S,base){
 S.move();
 const bays=[
  [7.078,-3.219,'tower'],[10.367,-3.325,'recess'],[16.363,-3.44,'light',2],
  [24.455,-3.711,'lap',2],[28.13,-3.651,'recess'],[35.28,-3.44,'brick',2],
  [39.281,-3.44,'recess'],[52.61,-3.72,'lap',3],[56.276,-3.72,'recess'],
  [64.127,-3.42,'brick',2],[68.246,-3.56,'recess'],[81.473,-3.742,'lap',3]
 ];
 let start=3.455;
 for(const [end,v,kind,count] of bays){
  apartments(h,e,S,base,-4.626,start,end,v,kind,count);
  start=end;
 }
}

// The garage faces the service lane north of the apartments. It is visible
// beyond the end of the shopping row, outside the existing walk.
function northFace(h,e,N,base){
 N.move();
 const {box,wall}=h;
 apartments(h,e,N,base,-.092,.166,4.41,.72,'lap');
 apartments(h,e,N,base,-.092,4.41,7.547,.72,'recess');
 apartments(h,e,N,base,-.092,7.547,12.674,.836,'tower');
 apartments(h,e,N,base,-.092,12.674,15.931,.678,'lap');
 const garage=0xb1b4b9;
 wall(33.728,-1.219,.078,35.612,roof+1.219,0x2c3038);
 for(const u of [17.611,49.811]){
  box(u,-1.167,.397,3.34,roof+2.766,.726,garage);
  box(u,roof+1.549,.132,3.47,.155,2.331,0xdad8cd);
 }
 box(33.676,-.89,.539,.794,roof+.91,.54,garage);
 for(let k=0;k<4;k++){
  const y=3.291+k*3.255;
  box(33.697,y,.514,29.172,k===3?1.179:.984,.587,garage);
  for(let j=0;j<6;j++)box(19.55+j*5.65,y-2.299,.576,.116,2.33,.122,0x93949a);
  if(k===3)continue;
  for(const j of [0,1,3,4,6,7]){
   const x=21.87+3.208*j;
   const paint=[0x525960,0xb7bab8,0x384150,0x484949][(k+j)%4];
   box(x,y+1,.296,1.923,.46,.278,paint);
   wall(x,y+1.45,.38,1.683,.65,0x222831);
   box(x,y+2.08,.289,1.789,.079,.188,paint);
  }
 }
 box(25.139,3.255,1.201,16.531,.149,2.712,0x484f56);
 box(25.139,3.392,1.21,16.656,.154,2.717,0xcdd0cf);
 // East block opening, flower colours along the projecting service wall
 // and a recessed balcony tower. The mural itself is not transcribed.
 panel(h,e,51.482,66.849,-.08,.719,-1.079,roof,grey);
 for(const x of [54.94,62.278,64.83])for(let i=0;i<3;i++){
  windowPair(h,x,second+i*rise+.651,.729,.93,1.726,i+1);
 }
 box(56.57,-.395,1.864,16.557,4.529,3.12,white,e.painted,1.34);
 const colors=h.canvas('North garage wildflowers',512,128,g=>{
  const bg=g.createLinearGradient(0,0,0,128);
  bg.addColorStop(0,'#fcf9ed');bg.addColorStop(1,'#98c8d0');
  g.fillStyle=bg;g.fillRect(0,0,512,128);
  for(let j=0;j<19;j++){
   const x=13+j*27,y=26+47*(.5+.5*sin(4.739*j));
   g.fillStyle='#6e924b';g.fillRect(x,y,2,128-y);
   g.fillStyle=['#b63869','#e67750','#d84775','#97679f'][j%4];
   for(let k=0;k<7;k++){
    const a=k*PI*2/7;
    g.beginPath();g.ellipse(x+cos(a)*11,y+sin(a)*11,11,4,a,0,2*PI);g.fill();
   }
   g.fillStyle='#f5b138';g.beginPath();g.arc(x,y,6,0,2*PI);g.fill();
  }
 });
 wall(56.57,.267,3.449,16.431,3.636,white,colors);
 blockBay(h,N,15.93,66.849,-.1,.814);
 blockBay(h,N,48.283,64.855,.724,3.442);
 let start=66.849;
 for(const [end,v,kind] of [
  [70.343,1.11,'recess'],[73.974,1.31,'brick'],[78.285,1.27,'timber'],
  [81.738,1.234,'recess'],[85.66,1.205,'brick'],[89.046,1.04,'recess'],
  [92.781,1.26,'brick'],[96.484,1.254,'recess'],[100.106,1.201,'timber']
 ]){
  apartments(h,e,N,base,-.092,start,end,v,kind);
  start=end;
 }
 // The lounge at the corner is double height under a dark frame.
 const end=112.79;
 blockBay(h,N,start,end,-.96,.442);
 panel(h,e,start,end,-1.129,.153,-.798,second+rise,iron);
 for(const [y,t] of [[.204,3.62],[second+.035,2.9]]){
  wall(106.408,y,.195,12.353,t,0xd8b785,lobbyGlass(h));
  for(let k=0;k<=12;k++)box(100.272+k*1.024,y,.317,.101,t,.171,iron);
 }
 box(106.44,second-.326,.654,12.665,.317,2.311,graphite);
 wall(106.419,second,1.724,12.464,1.02,iron,'Garden railings',5,1);
 box(106.415,second+1.02,1.725,12.594,.058,.063,iron);
 panel(h,e,start,end,-1.079,1.491,second+rise,roof,graphite);
 panel(h,e,100.591,112.211,1.474,1.615,second+rise+.39,roof-.354,copper);
 for(let j=0;j<2;j++)for(let k=0;k<4;k++){
  const wide=(j+k)%2;
  windowPair(h,102.09+k*2.848,second+(1+j)*rise+.71,1.615,wide?2.163:1.133,1.724,j*2+k);
 }
 for(const x of [100.684,112.027])box(x,.122,1.593,.166,second+rise,.176,iron);
 box(106.442,roof-.028,.173,12.829,.134,3.211,0x676e77);
}

// Fixed planting clusters leave the shared tree generator untouched.
function foliage(h,u,v,y,r,tint){
 for(let k=0;k<5;k++){
  const a=2.391*k+u,b=2.277*k+v;
  const p=(s,t)=>h.xyz(u+r*(.264*cos(b)+s*cos(a)),y+r*t,v+r*(.271*sin(b)-s*sin(a)));
  h.quad(p(-.84,-.72),p(.84,-.72),p(.786,.775),p(-.786,.775),tint,'leaves'+k%4,1,1,.64);
 }
}
function planting(h,a,b,v,width){
 const x=(a+b)/2,count=Math.ceil((b-a)/.783);
 h.floor(x,.149,v,b-a,width,0x816b59,'concrete',(b-a)*.38,.53);
 h.box(x,.154,v,(b-a)*.987,.107,width*.455,0x9abd76,hedgeLeaves,1.32);
 for(let i=0;i<count;i++){
  const u=a+(i+.5)*(b-a)/count;
  foliage(h,u,v+.19*sin(i),.392,.38+.102*sin(i*8.43),[0x85965a,0x637746,0x92a35c][i%3]);
  if(width>1.3)foliage(h,u+.15,v+width*.339,.315,.239+.066*cos(3.86*i),
   i%2?0x789b53:0x99a871);
 }
}
function sapling(h,W,u,v){
 h.pole(u,.109,v,.079,3.74,0x6f5341,.037,7);
 for(let i=0;i<7;i++){
  const a=i*2.741;
  const x=u+.798*sin(a),z=v+.634*cos(a),y=2.69+.31*i;
  h.quad(h.xyz(u-.031,1.336,v),h.xyz(u+.031,1.336,v),h.xyz(x+.021,y,z),h.xyz(x-.021,y,z),0x715443);
  foliage(h,x,z,y,.881+.133*cos(i),i%2?0x7f9753:0x95a66a);
 }
 h.shadow(u,.165,v,3.48,3.26);
 h.trunks.push([...W.point(u,v),.102]);
}

// Scenery below the existing walks. No new walk rectangles, parking
// access or entry through the private doors are implied by these surfaces.
function grounds(h,e,W,N,S){
 const {floor,box}=h;
 N.move();
 // The covered walk on the opposite side ends at v=12.56 to 13.10
 // in this frame. Tuck the lower asphalt underneath its oblique edge.
 pave(e,.12,113.6,-.32,13.18,.041,0xaaa49b);
 pave(e,64.87,113.8,-.77,4.89,.127,walkCol,'concrete');
 for(let i=0;i<8;i++)floor(45.16+i*.822,.061,9.619,.429,5.021,0xece8dd);
 for(let j=0;j<9;j++){
  const u=33.836+1.389*j;
  h.quad(h.xyz(u,.062,6.562),h.xyz(u+.121,.062,6.562),
   h.xyz(u+3.27,.062,.816),h.xyz(u+3.152,.062,.816),0xecac3e);
 }
 planting(h,67.72,96.72,2.247,1.616);
 for(const x of [70.2,82.119,95.447]){
  h.pole(x,.156,3.3,.092,.86,iron,.092,8);
  h.pole(x,1.016,3.3,.093,.181,0xffebbf,.093,8);
 }
 W.move();
 // Double row of stalls opposite the projecting two-storey timber bays.
 pave(e,19.13,96.97,2.28,44.565,.039,0xaba9a8);
 pave(e,-10.94,24.025,-.158,10.556,.084,0xbbb8b2);
 pave(e,-.818,27.3,-1.356,3.044,.127,walkCol,'concrete');
 pave(e,24.251,96.547,-2.925,3.431,.119,walkCol,'concrete');
 pave(e,13.644,21.476,1.273,10.029,.131,0xd7d3c7,'concrete');
 for(let i=0;i<9;i++)floor(17.55,.136,1.654+i*.933,7.733,.023,0xb0aaa1);
 for(let i=0;i<9;i++)floor(13.764+i*.945,.137,5.429,.023,8.419,0xb0aaa1);
 planting(h,.712,14.72,1.31,2.345);
 planting(h,20.631,24.434,1.25,2.378);
 planting(h,63.114,96.191,.32,1.403);
 for(const [a,b] of [[22.332,37.779],[45.863,96.19]]){
  box((a+b)/2,.039,3.489,b-a,.1,.169,0xd5cfc5);
 }
 for(const [u,n,v] of [[23.742,4,6.293],[46.12,11,6.293],[46.12,16,21.782],[46.12,16,27.338],[46.12,16,40.638]]){
  for(let i=0;i<=n;i++)floor(u+2.766*i,.058,v,.091,5.315,0xefece3);
 }
 floor(68.244,.06,24.558,44.34,.116,0xefece3);
 const parked=[
  [25.125,6.293],[27.891,6.293],[33.423,6.293],[47.503,6.293],[53.035,6.293],
  [55.801,6.293],[61.333,6.293],[72.397,6.293],[69.631,21.782],[58.567,27.338],
  [80.695,21.782],[47.503,40.638],[50.269,40.638],[75.163,40.638],[83.461,40.638]
 ];
 for(const [i,[u,v]] of parked.entries()){
  const [x,z]=W.point(u,v),angle=west[2]+(i%3?0:PI);
  h.models.push([i%2?'sedan':'estate',x,.052,z,angle,[0xe7e4db,0x363e45,0x6d7882,0x3c4044][i%4]]);
  h.shadow(u,.073,v,2.658,4.91);
  h.trunks.push([x,z,1.27,angle]);
 }
 // The two rows in the middle stop at planted islands.
 for(const [u,v,length] of [
  [35.99,6.889,5.426],[45.077,24.542,10.87],[72.397,24.542,10.87],
  [91.532,24.542,10.87],[78.57,6.312,5.426],[89.719,6.4,5.426],
  [45.037,40.64,5.426],[72.397,40.64,5.426],[91.501,40.64,5.426]
 ]){
  box(u,.052,v,1.935,.104,length,0xd3cfbf);
  floor(u,.161,v,1.777,length-.172,0xa5b36e,'grass');
  sapling(h,W,u,v);
  for(const sign of [-1,1])foliage(h,u+.17*sign,v+length*.298*sign,.444,.454,0x99b373);
 }
 box(68.202,.043,43.482,48.674,.13,.222,0xd1cabc);
 floor(68.202,.123,44.139,48.674,1.115,0x9ca760,'grass');
 for(const [a,b] of [[45.335,63.991],[67.03,90.507]])planting(h,a,b,44.133,.893);
 // Joint lines on the edge of the existing walk stop beneath its surface.
 for(let u=24.72;u<96;u+=1.898)floor(u,.124,1.186,.022,4.375,0xb5ab9f);
 S.move();
 pave(e,1.131,82.71,-4.747,-.558,.116,walkCol,'concrete');
 for(let u=3.47;u<82;u+=1.898)floor(u,.121,-2.645,.022,4.121,0xb5ab9f);
 h.at();
}

export function avalon275(h,e,d,insert,sc,w){
 paths(w);
 const W=anchor(h,...west),N=anchor(h,...north),S=anchor(h,...south);
 const [x,z]=W.point(lobby,0),angle=west[2],base=h.grade(x,z);
 grounds(h,e,W,N,S);
 h.level(x,z,()=>{
  shades(h);
  core(h,e);
  northFace(h,e,N,base);
  westFace(h,e,sc,W,base);
  southFace(h,e,S,base);
 });
 // Outside the end wall of Building D, on the original paved return.
 h.directory.push({
  name:'Avalon Princeton on Harrison',address:'275 N Harrison St',
  x,z,nx:sin(angle),nz:cos(angle),width:12.74,
  view:[...W.point(lobby,10.49),angle,.213]
 });
 h.at();
}
