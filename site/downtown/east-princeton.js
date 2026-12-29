// South of Nassau between the service stations and Harrison. The first
// group sits far behind the sidewalk. East of Princeton Avenue the gap
// narrows from a deep lawn to just enough space for a stoop or porch.
import {anchor,ivory,slate} from './east-houses.js';
import {stone,shutterSlats,tiles} from './east-finishes.js';
import {eastLindenSouth} from './east-linden-south.js';
const {PI}=Math;
const black=0x2e3738,pine=0x31443d,straw=0xecd79c;

export function eastPrinceton(h,e,d,insert){
 frontGardens(h,e,d);
 eastLindenSouth(h,e,d,insert);
 westHouse(h,e,d,insert);
 shadedPair(h,e,d,insert);
 yellowPair(h,e,d,insert);
 doubles(h,e,d,insert);
 porches(h,e,d);
 h.at();
}

// Glazing, projecting sills and dark shutter leaves on public-facing walls.
// The less visible end elevations use the same atlas without projecting trim.
function opening(h,insert,x,y,w,height,kind=1,shade=black,z=.053){
 insert(kind,x,y,z,w,height);
 h.wall(x,y-.077,z+.033,w+.133,.087,ivory);
 if(!shade)return;
 const sw=Math.min(.408,w*.365);
 for(const s of [-1,1])h.wall(x+s*(w*.5+.042+sw*.5),y,z+.019,sw,height,shade,shutterSlats,1,2);
}
function returns(h,insert,w,depth,angle,count,levels,sides=[-1,1]){
 const p=h.xyz(0,0,0);
 for(const s of sides){
  h.at(p[0],p[2],angle);
  const v=h.xyz(s*w/2,0,-depth/2);
  h.at(v[0],v[2],angle+s*PI/2);
  for(let j=0;j<count;j++){
   const x=depth*((j+.5)/count-.5);
   for(const [y,height] of levels)insert(j%3,x,y,.039,1.088,height);
  }
 }
 h.at(p[0],p[2],angle);
}

function frontGardens(h,e,d){
 // Continuous green lawns survive west of Princeton Avenue. Separate
 // concrete paths are generated at 283 and 291 in east-context-lots.
 e.turf(958.167,1049.34,36.245,9.549);
 e.turf(1067.262,1154.66,29.781,9.549);
 e.turf(1154.658,1263.518,16.346,9.549);
 for(const [x,z,u,v,w] of [
  [981.383,9.567,981.62,40.672,2.612],[998.151,9.566,999.494,40.157,2.763],
  [1021.428,9.567,1023.611,43.076,2.562],[1045.288,9.568,1046.632,46.002,3.476],
  [1113.257,9.571,1115.337,41.216,3.271],[1159.714,9.571,1160.062,33.828,2.958]
 ])d.path(x,z,u,v,w,0xb2aaa0,'asphalt',.108);
 d.path(1221.488,9.569,1222.341,32.548,2.765,0xcb9c86,'masonry',.103);
 // A clipped evergreen boundary is prominent in the July 2023 view.
 h.at();
 for(const [l,r] of [[1079.313,1090.098],[1092.707,1111.211],[1115.202,1123.176],[1125.544,1137.763]]){
  h.box((l+r)/2,.041,10.891,r-l,.849,.873,0x98ac7e,'Clipped hedge',1.324);
  const n=Math.ceil((r-l)/.885);
  for(let i=0;i<n;i++)h.plant(l+(i+.5)*(r-l)/n,10.928,.731,.551,0x506d41,5);
 }
 // Tall crowns over both front gardens appear in the summer views
 // as well as in the earlier survey. Leave the paths through the hedge.
 e.gardenTree(1085.271,14.985,19.834,.905,0x819261);
 e.gardenTree(1122.478,16.173,16.057,.888,0x698553);
 e.gardenTree(1134.334,18.549,15.838,1.034,0x738751);
 d.cedar(1080.137,19.091,11.536,3.76);
 d.cedar(1104.388,15.828,12.373,4.035);
}

// OSM 489962267, the former Andrew West House at 301. The five-bay front
// has an elliptical fanlight below the Palladian opening at the center.
function westHouse(h,e,d,insert){
 const {at,box,pole,wall}=h;
 const {mass,face}=e;
 const x=1091.556,z=28.742,a=PI+.006,w=16.95,depth=13.151;
 d.path(1091.441,9.574,x,z,1.543);
 at(x,z,a);
 mass(w,depth,8.293,0xc4deda,e.lap);
 d.hip(0,0,w,depth,8.264,4.037);
 box(0,.088,-depth/2,w+.17,.717,depth+.161,0xcfc8b9,stone,2.764);
 for(const s of [-1,1]){
  d.chimney(s*5.625,-6.488,8.286,12.648,.793,.991);
  wall(s*(w/2-.263),.792,.025,.401,7.223,ivory);
  for(const y of [1.617,5.072])for(const u of [3.117,6.293]){
   opening(h,insert,s*u,y,1.309,2.063,1,pine);
   wall(s*u,y+2.082,.086,1.487,.151,ivory);
  }
  opening(h,insert,s*1.164,4.821,.717,1.797,0,0);
 }
 opening(h,insert,0,4.821,1.413,1.931,6,0);
 e.arc(0,6.733,.082,.698,.083,ivory,0x51666e,11);
 d.cornice(0,7.921,0,w);
 for(let j=-14;j<=14;j++)wall(j*.551,7.782,.166,.119,.173,ivory);
 d.entry(0,.817,{w:1.349,lights:.344,fan:.561,height:2.464,leaf:0xc1574e});
 for(const s of [-1,1])e.light(s*1.26,2.54,.12,0x2c3230);
 d.stoop(0,.812,4.913,2.331,4);
 for(const x of [-2.188,-1.636,1.636,2.188]){
  pole(x,.83,2.073,.163,3.117,ivory,.132,8);
  box(x,.821,2.073,.415,.196,.413,ivory);
  box(x,3.827,2.073,.443,.218,.443,ivory);
 }
 box(0,3.971,1.157,5.467,.266,2.548,ivory);
 box(0,4.212,1.166,5.548,.083,2.625,slate);
 for(const s of [-1,1])face([s*2.306,.838,.047],[s*2.306,.838,2.117],[s*2.306,1.597,2.117],[s*2.306,1.597,.047],ivory,'Porch balusters',3,1);
 returns(h,insert,w,depth,a,4,[[1.61,2.029],[5.129,1.942]]);
}

// The measured ridges of these houses run close to Nassau. The older
// roof survey also records a change of pitch or a distinct step down
// before the back wall. Keep the rear slope separate from the main one.
function backSection(h,e,insert,frame,x,z,w,depth,height,drop,body,key,sides=[-1,1]){
 const {move}=frame;
 move(x,z);
 e.mass(w,depth,height-drop,body,key);
 const low=height-drop;
 const l=-w/2,r=w/2;
 e.face([l-.114,height,.033],[r+.114,height,.033],[r+.114,low,-depth-.148],[l-.114,low,-depth-.148],slate,tiles,w/3.511,depth/1.861);
 h.box(0,low-.119,-depth-.027,w+.194,.119,.194,ivory);
 for(const u of [l,r]){
  e.face([u,low,0],[u,height,0],[u,low,-depth],[u,low,-depth],body,key,depth/2.6,drop/2.6);
 }
 move(x,z-depth,PI);
 for(const k of [-.329,0,.329]){
  insert(2,k*w,1.014,.056,1.041,1.441);
  if(low>5.34)insert(2,k*w,3.771,.056,1.017,1.345);
 }
 if(depth>2.47)for(const s of sides){
  move(x+s*w/2,z-depth/2,s*PI/2);
  insert(2,0,.994,.052,1.069,1.361);
  if(low>5.34)insert(1,0,3.806,.055,1.041,1.322);
 }
 move();
}

function doubleLight(h,insert,x,y,w,height,shade){
 for(const s of [-1,1]){
  insert(0,x+s*w*.248,y,.064,w*.501,height);
  h.wall(x+s*(w/2+.236),y+.027,.093,.396,height-.037,shade,shutterSlats,1,2.231);
 }
 h.wall(x,y-.067,.107,w+.122,.094,ivory);
}

function oval(e,x,y,z,rx,ry){
 const p=(a,r,d)=>[x+rx*r*Math.cos(a),y+ry*r*Math.sin(a),z+d];
 for(let i=0;i<16;i++){
  const a=i*PI/8,b=(i+1)*PI/8;
  e.face(p(a,0,0),p(a,.842,0),p(b,.842,0),p(b,0,0),0x657079,'lite');
  e.face(p(a,.839,.014),p(a,1,.014),p(b,1,.014),p(b,.839,.014),ivory);
 }
}

// The two views from July resolve the large oval lights above the porch
// at 303 and the intervening setback before the pale yellow front of 315.
function shadedPair(h,e,d,insert){
 const {at,box,wall}=h;
 const blue=0xb8c9d1;
 const main=anchor(h,1125.278,21.817,PI+.032);
 const {move,point}=main;
 const w=12.688,depth=10.186;
 const px=.544,pw=3.882,deck=.696;
 h.level(...point(px,3.159),()=>{
  e.mass(w,depth,6.687,blue,e.lap);
  d.hip(0,0,w,depth,6.683,3.479,0x645a55);
  for(const x of [-4.331,4.441]){
   for(const y of [1.109,4.131])doubleLight(h,insert,x,y,2.009,1.721,pine);
  }
  for(const x of [-1.112,1.298]){
   oval(e,x,5.491,.074,.456,.608);
   wall(x,4.997,.11,.031,1.014,ivory);
   wall(x,5.481,.11,.769,.046,ivory);
  }
  // White lattice, dark side screens and a slender open truss.
  for(const s of [-1,1])d.entry(px+s*.883,deck,{w:.916,height:2.139,leaf:0x543c33,glass:true,lights:.186});
  box(px,-.123,1.082,pw,.761,2.133,0x887a70);
  box(px,deck-.133,1.129,pw+.081,.134,2.246,ivory);
  wall(px,.036,2.166,pw,.544,ivory,'Chestnut lattice',3.89,.591);
  box(px,3.586,1.138,pw+.104,.154,2.387,ivory);
  for(const s of [-1,1]){
   const u=px+s*1.813;
   e.post(u,deck,2.108,2.923,ivory,.177,false);
   // Thin screened sides leave both doors legible from across the
   // yellow neighbor's yard. The strong rails define the enclosure.
   e.face([u,.779,.091],[u,.779,2.071],[u,3.524,2.071],[u,3.524,.091],0x666768,'Fence mesh',3.713,5.552);
   for(const y of [.756,1.573,3.453])box(u,y,1.077,.105,.097,1.962,ivory);
   for(const v of [.112,1.038])box(u,.772,v,.079,2.835,.095,ivory);
   e.balusters(px+(s<0?-1.789:1.038),px+(s<0?-1.029:1.78),deck,2.096,ivory,.907);
   const side=px+s*2.108;
   e.face([side,3.696,-.07],[side,3.696,2.534],[px,4.766,2.534],[px,4.766,-.07],0x554f4b,tiles,1.13,1.372);
   e.face([side,3.582,2.537],[side,3.696,2.537],[px,4.766,2.537],[px,4.653,2.537],ivory);
   e.face([px,3.68,2.401],[px,3.783,2.401],[px+s*1.219,4.154,2.401],[px+s*1.219,4.043,2.401],ivory);
  }
  box(px,3.688,2.414,.103,.971,.097,ivory);
  e.stair(px,3.159,.143,3,1.947,.306,.184);
  returns(h,insert,w,depth,PI+.032,3,[[1.217,1.586],[4.269,1.588]]);
  backSection(h,e,insert,main,-.517,-depth+.093,7.939,2.751,3.87,.427,blue,e.lap);
 });
 d.path(1124.364,9.567,...point(px,3.066),1.623);
 // The nearer yellow house has an eave facing Nassau. The earlier
 // corner view shows its chimney between the two west attic windows.
 const angle=PI-.046,wallWidth=14.111,dpt=8.392,navy=0x273040;
 const east=anchor(h,1145.235,13.908,angle);
 const door=.31;
 h.level(...east.point(door,1.899),()=>{
  e.mass(wallWidth,dpt,6.437,straw,e.lap);
  e.pitched(0,0,wallWidth,dpt,6.411,2.828,straw,e.lap,0x47484c);
  d.skirt(wallWidth,dpt,.519,6.353);
  box(0,6.174,.099,wallWidth+.198,.202,.248,ivory);
  for(const y of [1.017,4.085]){
   for(const s of [-1,1]){
    doubleLight(h,insert,s*5.146,y,2.086,1.782,navy);
    opening(h,insert,s*2.247,y,1.044,1.782,1,navy);
   }
  }
  opening(h,insert,door,4.085,1.12,1.781,0,navy);
  d.entry(door,.691,{leaf:navy,w:1.088,lights:.343});
  d.stoop(door,.687,2.311,.993,3);
  const l=door-1.412,r=door+1.412;
  e.face([l,3.476,.014],[r,3.476,.014],[r,3.106,1.06],[l,3.106,1.06],0x41444a,tiles,1.137,.824);
  box(door,3.003,1.011,2.897,.127,.112,navy);
  for(const s of [-1,1]){
   const u=door+s*1.219;
   e.face([u,2.527,.003],[u,2.647,.003],[u,3.083,.844],[u,2.976,.844],ivory);
   east.move(s*wallWidth/2,-dpt/2,s*PI/2);
   for(const x of [-2.142,2.127]){
    for(const y of [1.112,4.25])opening(h,insert,x,y,1.052,1.64,0,navy);
   }
   for(const u of [-1.28,1.28])insert(2,u,6.745,.058,.74,.897);
   east.move();
  }
  // The external stack continues to the ground between both floors
  // of sash. The masonry shoulders in just below the two attic lights.
  const clay=0xc6947a;
  box(7.166,-.107,-dpt/2,.759,5.396,1.432,clay,'redbrick',2.118);
  box(7.158,5.287,-dpt/2,.711,.249,1.213,clay,'redbrick',2.118);
  d.chimney(7.139,-dpt/2,5.479,10.333,.642,.938,clay);
  backSection(h,e,insert,east,.142,-dpt+.166,13.301,3.919,6.44,.334,straw,e.lap);
 });
 d.path(1144.975,9.557,...east.point(door,.617),1.637);
 for(const [a,b] of [[1137.956,1143.791],[1146.093,1152.63]]){
  at();
  e.balusters(a,b,.132,10.338,ivory,.966,true);
  for(let i=0;i<=3;i++)box(a+(b-a)*i/3,.059,10.348,.126,1.214,.126,ivory);
 }
}

// OSM 489962264. The three bays of 321 sit higher than those at 319.
// Looking south through an arched passage the entrances turn inward.
function yellowPair(h,e,d,insert){
 const {at,box,wall,plant}=h;
 const {mass,face}=e;
 const color=0xeee0b1,z=14.157,x0=1176.258;
 d.path(x0,9.557,x0,16.016,1.942,0xd2b198,'masonry');
 h.level(x0,z,()=>{
  // The front ridges are about three metres behind the cornices.
  // Farther back two lower runs break to one-storey extensions.
  const eastern=anchor(h,x0+4.384,z,PI);
  mass(6.772,6.016,6.283,color,e.lap);
  e.pitched(0,0,6.772,6.016,6.277,1.312,color,e.lap,slate);
  d.cornice(0,5.989,.055,6.852);
  d.chimney(-2.972,-2.947,6.635,9.283,.654,.862,ivory,e.painted);
  for(const x of [-2.158,0,2.153]){
   for(const y of [1.136,4.029])opening(h,insert,x,y,1.024,1.628,1,black);
  }
  returns(h,insert,6.772,6.016,PI,2,[[1.217,1.51],[4.011,1.542]],[-1]);
  backSection(h,e,insert,eastern,.071,-5.901,6.632,4.181,5.948,.219,color,e.lap,[-1]);
  const western=anchor(h,x0-5.295,z-.057,PI);
  mass(8.619,6.103,5.778,color,e.lap);
  // One continuous roof also covers the arch. A pair of overlapping
  // roofs here would leave a false valley at the break between bays.
  e.pitched(-.997,0,10.619,6.108,5.778,1.588,color,e.lap,0x5b5a56);
  d.cornice(-.997,5.482,.058,10.629);
  d.chimney(4.365,-3.024,3.032,8.739,.554,.837,ivory,e.painted);
  for(const x of [-3.075,-.592,.592,3.074]){
   opening(h,insert,x,3.644,.998,1.506,1,Math.abs(x)>.998?black:0);
  }
  for(const x of [-1.318,1.318])wall(x,3.651,.069,.336,1.496,black,shutterSlats,1,2);
  box(.092,.454,.195,7.453,2.588,.489,color,e.lap,2.478);
  for(const x of [-2.348,.104,2.539]){
   for(const s of [-1,1])opening(h,insert,x+s*.477,1.028,.934,1.743,2,0,.486);
  }
  box(.084,2.938,.248,7.654,.154,.651,ivory);
  returns(h,insert,8.619,6.103,PI,2,[[3.609,1.443]],[1]);
  backSection(h,e,insert,western,-.957,-5.939,10.569,2.569,5.71,.23,color,e.lap,[1]);
  backSection(h,e,insert,western,.636,-8.429,7.303,2.137,3.524,.388,color,e.lap);
  // The low roof beside the west chimney runs down toward the drive.
  western.move(5.665,-.303);
  mass(2.716,5.743,2.979,color,e.lap);
  face([-1.456,3.827,.167],[1.482,2.947,.167],[1.482,2.947,-5.842],[-1.456,3.827,-5.842],slate,tiles,.793,3.186);
  face([-1.358,2.952,.003],[1.358,2.952,.003],[-1.358,3.812,.003],[-1.358,3.812,.003],color,e.lap,1.054,.339);
  wall(0,2.814,.045,2.779,.156,ivory);
  insert(2,.07,1.018,.042,1.283,1.384);
  at(x0,z-.038,PI);
  mass(2.018,6.081,5.778,color,e.lap,2.934);
  wall(0,.11,-3.823,1.802,2.83,0x302d27);
  opening(h,insert,0,3.644,.985,1.502,1,black);
  // A swept reveal leaves the arch open and shades the inner walls.
  const arc=(i,r,z)=>[.879*r*Math.cos(PI*i/12),2.091+.777*r*Math.sin(PI*i/12),z];
  for(let i=0;i<12;i++){
   const a=arc(i,1,.062),b=arc(i+1,1,.062);
   face(a,b,[b[0],2.99,.066],[a[0],2.99,.066],color);
   face(a,b,arc(i+1,1,-3.866),arc(i,1,-3.866),0xb2a992);
   face(arc(i,1,.096),arc(i+1,1,.096),arc(i+1,1.187,.096),arc(i,1.187,.096),ivory);
  }
  for(const s of [-1,1]){
   box(s*.943,-.116,.057,.144,2.227,.148,ivory);
   wall(s*.938,2.014,.152,.283,.118,ivory);
   e.legend(s<0?'321':'319',s*1.367,1.713,.081,.574,.259,null,'#322d28','600','Georgia');
   // The two gate leaves dip toward the center latch.
   for(let i=0;i<8;i++){
    const x=s*(i+.537)*.109,t=1.091+.317*(i/7)**2;
    wall(x,.184,.053,.076,t-.18,ivory);
    face([x-.038,t,.053],[x+.038,t,.053],[x,t+.076,.053],[x,t+.076,.053],ivory);
   }
   for(const y of [.353,.984])wall(s*.439,y,-.014,.897,.077,ivory);
  }
 });
 // The low shrubs are continuous only on the west side of the passage.
 at();
 box(1170.988,.052,12.618,7.785,.585,.818,0x9cb578,'Clipped hedge',1.098);
 for(let i=0;i<10;i++)plant(1167.623+i*.774,12.551,.603,.527,0x618142,4);
 for(const x of [1178.229,1179.862,1181.501,1183.126]){
  plant(x,12.483,.585,.699,0x6b8448,8);
  plant(x+.026,12.471,.888,.564,0x648045,5);
 }
}

// OSM 489962263 and 489962262. Both ridges are about three metres from
// the street wall. A single tall gable spread over the full footprint
// would obscure the chimney profiles from the crossing at Evelyn.
function doubles(h,e,d,insert){
 const {box,wall}=h;
 for(const [x,z,w,depth,H,rise,paint,brick] of [
  [1195.939,13.971,11.764,6.033,7.011,1.302,0xf2cebc,true],
  [1211.729,14.143,10.264,5.423,6.284,1.516,0xe7d5aa,false]
 ]){
  const a=PI+(brick?-.011:.011),key=brick?'redbrick':e.lap;
  const frame=anchor(h,x,z,a);
  const {move,point}=frame;
  e.mass(w,depth,H,paint,key,0,brick?2.166:2.625);
  e.pitched(0,0,w,depth,H,rise,paint,key,slate);
  box(0,.021,-depth/2,w+.061,.497,depth+.106,0xb9afa0,brick?stone:'stucco',2.537);
  d.cornice(0,H-.301,.049,w+.082);
  if(brick){
   d.chimney(0,-depth/2,7.172,9.556,.861,1.116);
   backSection(h,e,insert,frame,.035,-depth+.124,10.873,4.377,3.638,.447,paint,key);
   for(const s of [-1,1]){
    move(s*w/2,-depth/2,s*PI/2);
    insert(3,0,H+.05,.062,.617,.803);
    for(const u of [-2.555,2.555])box(u,H-.191,.117,.939,.202,.359,ivory);
   }
   move();
  }else{
   backSection(h,e,insert,frame,0,-depth+.096,10.226,3.096,5.964,1.072,paint,key);
   backSection(h,e,insert,frame,-.714,-8.397,5.837,1.308,3.395,.291,paint,key);
   for(const side of [-1,1]){
    d.chimney(side*(w/2+.1),-depth/2,.145,8.521,.517,.852,ivory,e.painted);
    for(const t of [.147,.416])box(side*(w/2-t),H-.488,.113,.115,.226,.288,ivory);
   }
  }
  const bases=brick?[1.113,4.366]:[1.048,3.968];
  for(const side of [-1,1])for(const outer of [false,true]){
   const u=side*(outer?(brick?.319:.356):.12)*w;
   const kind=brick?0:3,shade=brick?0x5d7480:0;
   opening(h,insert,u,bases[1],1.109,1.706,kind,shade);
   if(!outer)opening(h,insert,u,bases[0],1.165,1.789,kind,shade);
   else{
    const sill=brick?1.064:.726;
    d.entry(u,sill,{w:1.112,height:2.215,glass:!brick,leaf:brick?0x353c3b:0x35393f});
    if(brick){
     wall(u,sill+.167,.183,.934,1.928,0x52666e,'glazing');
     wall(u-.409,sill+.187,.198,.029,1.894,0x869494);
    }
    d.stoop(u,sill,1.809,.733,brick?6:4,0,brick?0xc59e87:0xccc5b7);
    if(brick){
     for(const s of [-1,1]){
      const edge=u+s*.836;
      box(edge,.037,.483,.135,.995,.931,0xe2b3a2,'redbrick',1.817);
      for(let j=0;j<6;j++)box(edge,.072,.906+j*.296,.133,.896-j*.142,.298,0xe7b49a,'redbrick',1.768);
     }
    }
    const [tx,tz]=point(u,brick?2.362:1.575);
    d.path(tx,9.551,tx,tz,1.272,brick?0xccafa1:0xd3c8b9,brick?'masonry':'concrete');
    move();
   }
   if(brick)for(const y of [outer?3.498:3.121,6.186]){
    wall(u,y,.111,1.538,.181,0xb5886c);
    for(const k of [-2,-1,0,1,2])wall(u+k*.291,y,.124,.022,.181,0xe3c7b6);
   }
  }
  returns(h,insert,w,depth,a,2,[[1.042,1.666],[bases[1],1.554]]);
 }
 h.at();
 for(const [l,r] of [[1189.838,1191.292],[1193.121,1198.775],[1200.617,1202.233]]){
  e.balusters(l,r,.097,10.377,ivory,.859,true);
  const n=Math.ceil((r-l)/2.268);
  for(let i=0;i<=n;i++)box(l+(r-l)*i/n,.043,10.387,.135,1.029,.132,ivory);
 }
 d.path(1204.293,9.557,1204.564,26.447,2.628,0xc69d87,'masonry',.112);
}

// The wider setbacks at 283 make room for tall clipped shrubs and a flat
// portico. Its two dormers sit symmetrically on the slope facing Nassau.
function porches(h,e,d){
 const {at,box,wall,plant}=h;
 for(const [l,r] of [[983.653,989.339],[991.019,997.625]]){
  at();
  box((l+r)/2,.083,11.402,r-l,1.591,1.603,0x92ac76,'Clipped hedge',1.487);
  for(let j=0;j<5;j++)plant(l+(j+.5)*(r-l)/5,12.185,1.219,.818,0x52683d,6);
 }
 for(const x of [985.405,994.192])d.cedar(x,22.793,5.053,1.794,0x576a4f);
 h.level(989.718,27.132,()=>{
  at(989.673,28.68,3.1126);
  for(const x of [-3.551,3.551])e.dormer(x,-.747,6.696,1.847,1.521,.821,ivory);
  for(const x of [-1.179,1.179])e.post(x,.193,1.373,2.983,ivory,.171,false);
  box(0,3.101,.821,2.921,.177,1.826,ivory);
  box(0,3.262,.804,3.041,.097,1.923,slate);
 });
 // A short flagstaff and flowers are visible from the walk at 333.
 h.level(1228.298,11.308,()=>{
  at(1230.79,12.71,-3.0814);
  e.face([1.499,2.203,.01],[1.566,2.203,.01],[1.566,3.486,1.321],[1.499,3.486,1.321],0xc9be9f);
  for(let i=0;i<13;i++){
   const y=3.461-i*.052;
   e.face([1.542,y,1.323],[.591,y-.243,1.658],[.591,y-.301,1.658],[1.542,y-.055,1.323],i%2?ivory:0xa33b36);
  }
  e.face([1.541,3.467,1.334],[1.097,3.354,1.483],[1.097,2.981,1.483],[1.541,3.089,1.334],0x32466a);
 });
 for(const x of [1230.471,1231.89,1233.524]){
  plant(x,11.258,.497,.617,0x63854b,6);
  plant(x+.059,11.249,.805,.327,0xc78391,6);
 }
 at(1224.089,21.426,PI/2-.021);
 wall(0,.091,.029,19.433,1.367,0xdcc6a0,'Picket pales',28,1);
 for(const y of [.305,1.228])box(0,y,-.046,19.562,.085,.097,0xe0cbaa);
}
