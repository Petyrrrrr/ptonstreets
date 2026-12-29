// South side opposite the market. The front pavilion of 253 projects
// more than six metres beyond its western wing. The later Carnevale site
// to the east has an independent entrance. Sources in NASSAU-EAST.md.
import {ivory,slate} from './east-houses.js';
import {tiles,plaster} from './east-finishes.js';
const {PI,sin,cos}=Math;
const frame=0xe4dac8,iron=0x272e2d,paint=0xe3ba98;

export function eastPlaza(h,e,d){
 e.apron(775.561,797.954,9.538,22.062,0xc2c4c6,'masonry',.124);
 e.apron(777.913,785.706,9.539,61.942,0xb7b2a7,'asphalt',.131);
 // Set the open arch and corner tower at one height above the driveway.
 // The apartment door opens directly onto the lower paved court.
 h.level(795.844,12.842,()=>{
  apartmentHouse(h,e,d);
  garageWing(h,e,d);
 });
 h.level(786.243,18.412,()=>apartmentEntrance(h,e,d));
 h.level(796.892,9.819,()=>sideRamp(h,e));
 frontage(h,e);
 e.hedge(776.147,777.781,12.67,.883,1.121);
 carnevale(h,e,d);
 h.level(801.166,16.549,()=>kiosk(h,e));
 convenienceStore(h,e);
 h.at();
}

// 253 Nassau. OSM 141163332. Three stories of warm brick under a broad
// hipped roof. Use the distinct lower ridge on the front projection.
function apartmentHouse(h,e,d){
 const {at,box,wall}=h;
 const {mass,face,arc,gable,buff,sash,rearSash,legend}=e;
 at(787.323,20.432,PI-.014);
 mass(18.139,41.631,10.782,paint,buff,3.573,1.977);
 box(-4.31,-.18,-20.829,9.422,3.784,41.578,paint,buff,1.976);
 box(0,10.462,-20.83,18.342,.31,41.911,frame);
 // The high ridge follows the long axis perpendicular to Nassau.
 for(const s of [-1,1]){
  const x=s*9.302;
  face([x,10.692,.19],[x,10.692,-41.818],[0,17.119,-33.309],[0,17.119,-8.678],slate,tiles,12.582,4.661);
 }
 for(const [z,u] of [[.19,-8.678],[-41.818,-33.309]]){
  face([-9.302,10.692,z],[9.302,10.692,z],[0,17.119,u],[0,17.119,u],slate,tiles,5.56,4.292);
 }
 for(const [x,z,angle] of [[778.252,20.312,-PI/2-.014],[796.391,20.56,PI/2-.014]]){
  at(x,z,angle);
  for(let i=0;i<11;i++){
   const u=(i+.656)*3.654*(x>790?-1:1);
   for(const y of [4.537,7.817])rearSash(u,y,1.312,1.978,ivory,.029,2,2);
   if(x>790)rearSash(u,1.271,1.311,1.854,ivory,.035,2,2);
  }
 }
 at(791.564,13.907,PI);
 mass(8.661,6.832,10.829,paint,buff,0,1.974);
 gable(0,.021,8.686,10.336,10.825,2.307,paint,buff,slate,ivory,.249);
 d.cornice(0,10.554,.017,8.72,ivory,21);
 box(0,-.15,.05,8.754,.872,.204,frame);
 for(const s of [-1,1]){
  for(let i=0;i<22;i++){
   const w=i%2?.358:.513;
   wall(s*(4.351-w/2),.699+i*.449,.043,w,.426,frame);
  }
  for(const y of [3.896,7.258])box(s*4.273,y,-3.343,.349,.146,7.042,frame);
 }
 // A round relief sits above the four pairs of apartment windows.
 for(let i=0;i<16;i++){
  const q=(j,r)=>[r*cos(PI*j/8),11.606+r*sin(PI*j/8),.087];
  face(q(i,.377),q(i,.484),q(i+1,.484),q(i+1,.377),ivory);
  face(q(i,0),q(i,.378),q(i+1,.378),q(i+1,0),0xa68063);
 }
 for(const u of [-2.887,-.973,.973,2.887]){
  for(const y of [4.617,7.824]){
   sash(u,y,1.152,1.986,ivory,.033,2,2,0x5c6c72);
   box(u,y-.08,.09,1.32,.1,.18,frame);
   box(u,y+2.01,.07,1.32,.12,.14,ivory);
  }
  sash(u,1.062,1.266,1.688,ivory,.035,2,2,0x526169);
  arc(u,2.736,.069,.691,.183,frame,0x617575,12,.71);
  wall(u,3.063,.121,.162,.244,ivory);
 }
 for(const y of [3.853,7.247])box(0,y,.064,8.95,.169,.211,frame);
 legend('BERKSHIRE HATHAWAY',-.931,3.514,.124,5.477,.316,null,'#342224','bold','Georgia');
 legend('Fox & Roach, REALTORS',-.931,3.329,.121,3.667,.181,null,'#342224','700','Arial');
 // The two side elevations of the projecting pavilion are visible in the
 // long views down Nassau. Include little Juliet rails at the upper lights.
 for(const s of [-1,1]){
  at(791.564+s*4.333,17.17,s*PI/2);
  for(const x of [-1.522,1.516])for(const y of [4.643,7.821]){
   rearSash(x,y,1.358,2.147,ivory,.016,2,3);
   wall(x,y-.06,.239,1.546,.817,iron,'Garden railings',.731,1);
   box(x,y+.715,.236,1.581,.046,.07,iron);
   box(x,y-.162,.066,1.614,.114,.472,frame);
  }
 }
}

// A white projecting bay spans the driveway on the western half. The
// vehicle passage is a view into the lot and outside the public route.
function garageWing(h,e,d){
 const {at,box,wall}=h;
 const {face,buff,rearSash}=e;
 const x=782.34,z=20.36;
 at(x,z,PI-.014);
 const w=8.098;
 d.cornice(0,10.498,.06,w+.028);
 for(const s of [-1,1]){
  box(s*3.367,-.165,-3.965,1.306,3.741,8.01,paint,buff,1.986);
  box(s*3.349,-.16,.001,1.381,.731,.352,frame);
  box(s*3.349,2.479,.051,1.402,.217,.27,frame);
  for(const y of [4.664,7.892])rearSash(s*3.128,y,1.043,1.784,ivory,.036,2,2);
 }
 // Real opening below a shallow stone segmental arch.
 for(let i=0;i<16;i++){
  const point=(t,r=.0,d=.071)=>[(2.736+r)*cos(t*PI/16),2.671+(.627+r)*sin(t*PI/16),d];
  const a=point(i,.234),b=point(i+1,.234);
  face(point(i),point(i+1),b,a,frame);
  face(a,b,[b[0],3.579,.068],[a[0],3.579,.068],paint,buff,.419,.372);
  face(point(i),point(i+1),point(i+1,0,-.473),point(i,0,-.473),0x958878);
 }
 // Shade the inside reveal so the brick clearly recedes into the
 // passage in oblique views from the bicycle shop.
 for(const side of [-1,1]){
  const u=side*2.696;
  for(const [a,b,tint] of [[.016,-1.055,0xad866b],[-1.055,-3.292,0x896854],[-3.292,-8.045,0x6c5749]]){
   face([u,-.15,a],[u,-.15,b],[u,3.543,b],[u,3.543,a],tint,buff,(a-b)/1.986,1.859);
  }
 }
 wall(0,-.169,-17.607,6.23,3.899,0x343432);
 for(const s of [-1,1])box(s*3.021,-.135,-11.219,.381,3.734,14.224,0x706b63,'concrete',1.776);
 const q=(j,y,r=2.227)=>[r*sin(PI*(j+.5)/4),y,-.181+r*cos(PI*(j+.5)/4)];
 for(let j=-3;j<2;j++){
  const a=q(j,0),b=q(j+1,0);
  at(x,z,PI-.014);
  face(q(j,3.609),q(j+1,3.609),q(j+1,10.372),q(j,10.372),ivory,e.lap,.751,2.761);
  for(const y of [3.567,6.979,10.141])face(q(j,y,2.29),q(j+1,y,2.29),q(j+1,y+.235,2.29),q(j,y+.235,2.29),frame);
  face(q(j,10.342,2.38),q(j+1,10.342,2.38),[0,11.782,-.181],[0,11.782,-.181],slate);
  if(j===-3||j===1)continue;
  const u=h.xyz((a[0]+b[0])/2,0,(a[2]+b[2])/2);
  at(u[0],u[2],PI-.014+(j+1)*PI/4);
  for(const y of [4.391,7.758])rearSash(0,y,1.082,2.195,ivory,.031,2,2,0x55656b);
 }
}

function apartmentEntrance(h,e,d){
 const {at,box}=h;
 at(786.243,18.611,PI);
 box(0,-.176,-1.013,2.031,4.989,2.039,paint,e.buff,2.029);
 d.entry(0,.205,{leaf:0x423a35,w:1.182,glass:true,height:2.637});
 for(const s of [-1,1]){
  box(s*.82,2.14,.09,.1,.22,.12,iron);
  h.wall(s*.82,2.18,.16,.06,.13,0xffe4ad);
 }
 box(0,-.189,.121,1.737,.394,.348,0xc5beb3,'concrete',1.783);
 box(0,2.963,.27,2.29,.137,.684,0x8b7053);
 for(let i=0;i<7;i++)box(i*.343-1.029,3.109,.288,.093,.125,.879,0x816041);
 e.legend('253',0,3.386,.042,1.286,.554,null,'#eee5d1','600','Georgia');
}

// Both lines of rail run away from the sidewalk into the gap between
// the projection and the kiosk. Nothing crosses the front windows.
function sideRamp(h,e){
 const {at,box,wall}=h;
 const {face}=e;
 const X=796.896,z=9.913,d=6.997,start=.181,top=.779,half=.776;
 at(X,z);
 const y=t=>start+t*(top-start);
 const point=(s,t,h=0)=>[s*half,y(t)+h,t*d];
 face(point(-1,0),point(1,0),point(1,1),point(-1,1),0xd4d0c7,'concrete',.811,3.414);
 for(const s of [-1,1]){
  face([s*half,-.153,0],[s*half,-.153,d],point(s,1),point(s,0),0xbcb8b1);
  for(const b of [.134,.954]){
   face(point(s,0,b),point(s,1,b),point(s,1,b+.045),point(s,0,b+.045),iron);
  }
  at(X+s*half,z,PI/2);
  for(let i=0;i<=39;i++)wall(-d*i/39,y(i/39),0,i%6?.022:.045,.978,iron);
  const cap=(i,r)=>[r*sin(i*PI/8),start+.832+r*cos(i*PI/8),0];
  for(let i=0;i<8;i++)face(cap(i,.121),cap(i+1,.121),cap(i+1,.168),cap(i,.168),iron);
  wall(-.051,start+.666,.012,.128,.048,iron);
  at(X,z);
 }
 // Short level return to the east wall. The opening behind the rails
 // and the precise depth of the landing are obscured from the street.
 box(-.084,-.183,d+.954,1.744,top+.183,1.918,0xc8c3b9,'concrete',1.738);
 for(const h1 of [.131,.955]){
  box(half,top+h1,d+.951,.048,.043,1.936,iron);
  box(-.063,top+h1,d+1.906,1.701,.043,.043,iron);
 }
 for(let i=1;i<=10;i++)box(half,top+.045,d+i*.19,.026,.935,.028,iron);
 for(let i=0;i<9;i++)wall(-.816+i*.178,top+.047,d+1.91,.027,.927,iron);
 at(795.898,17.814,PI/2);
 e.door(0,.792,.062,1.344,2.315,0x48413d,'glazing',.796);
}

// Grille windows look over a long, low raised bed. The brick apron
// and meter-length hoop rack sit clear of the sidewalk and bench.
function frontage(h,e){
 const {at,box,floor,pole}=h;
 at();
 const l=787.843,r=795.307,w=r-l;
 e.paving([l-.326,.132,10.41],[r+.324,.132,10.41],[r+.324,.132,13.861],[l-.326,.132,13.861],0xcaccce,'masonry',4.181,1.988);
 box((l+r)/2,-.143,12.208,w,.614,1.317,0xcabeb2,'concrete',1.814);
 box((l+r)/2,.461,12.207,w+.09,.124,1.399,0xe3d9ca);
 floor((l+r)/2,.59,12.207,w-.174,1.106,0x765c49);
 for(let j=0;j<11;j++)h.plant(l+.402+j*.668,12.217,.738,.436,j%3?0x628042:0x738859,6);
 h.models.push(['bench',799.483,.124,11.223,PI,iron]);
 h.trunks.push([799.483,11.223,.393]);
 for(let j=0;j<3;j++){
  const x=802.341+.669*j,z=10.992;
  for(const s of [-1,1])pole(x,.101,z+s*.399,.033,.722,iron,.033,5);
  const p=(i,r)=>[x,.799+r*.624*sin(i*PI/8),z+r*cos(i*PI/8)];
  for(let i=0;i<8;i++)e.face(p(i,.362),p(i,.439),p(i+1,.439),p(i+1,.362),iron);
  h.trunks.push([x,z,.344]);
 }
}

// 255. This building postdates the 2015 elevation grid. A center gable
// and a pair of stacked balconies frame a much lower line of green awnings.
function carnevale(h,e,d){
 const {at,wall,box,floor,awning}=h;
 const {mass,face,apron,legend,sash,gable,rearSash}=e;
 const tan=0xf1d1ac,trim=0xf7f0e3,green=0x188452;
 apron(797.951,820.919,9.545,27.448,0xd4b69d,'masonry',.122);
 h.level(810.108,24.426,()=>{
  at(809.423,26.229,PI-.014);
  mass(22.176,42.572,10.944,tan,e.buff,0,2.032);
  box(0,10.813,-21.338,22.629,.164,42.713,slate);
  box(0,-.151,.071,22.285,.842,.234,frame);
  box(0,3.816,.112,22.382,.269,.487,trim);
  d.cornice(0,10.493,.066,22.476,trim);
  for(const s of [-1,1]){
   // The two balcony stacks sit next to the central shallow projecting bay.
   const u=s*6.389;
   for(const y of [4.253,7.443]){
    for(const j of [-1,1])sash(u+j*.681,y,1.22,2.348,trim,.051,2,3);
    box(u,y-.239,.732,3.493,.255,1.788,trim);
    wall(u,y+.027,1.529,3.324,1.028,iron,'Garden railings',1.746,1);
    box(u,y+1.014,1.524,3.393,.067,.071,iron);
    box(u,y+.127,1.524,3.319,.047,.049,iron);
    for(let i=-6;i<=6;i++)wall(u+i*.232,y+.143,1.551,.038,.894,iron);
    for(const j of [-1,1]){
     const x=u+j*1.623;
     box(x,y+.021,1.521,.086,1.05,.081,iron);
     box(x,y+1.014,.773,.071,.067,1.501,iron);
     face([x,y,.027],[x,y,1.539],[x,y+1.031,1.539],[x,y+1.031,.027],iron,'Garden railings',.782,1);
    }
    rearSash(s*9.469,y+.167,1.427,1.964,trim,.043,2,3);
   }
  }
  const c=-.71;
  box(c,-.14,.826,7.181,11.231,1.711,tan,e.buff,2.049);
  gable(c,1.669,7.237,6.846,11.052,2.869,tan,e.buff,slate,trim,.228);
  d.cornice(c,10.758,1.688,7.271,trim);
  for(const u of [c-2.138,c,c+2.138]){
   for(const y of [4.713,7.901]){
    sash(u,y,1.337,2.027,trim,1.698,2,3);
    box(u,y-.08,1.75,1.5,.1,.18,frame);
    box(u,y+2.05,1.74,1.5,.13,.15,trim);
   }
  }
  for(const s of [-1,1])box(c+s*3.474,.14,1.702,.264,10.751,.218,trim);
  rearSash(c,11.49,1.234,1.272,trim,1.689,2,2);
  bankBay(c,1.73,6.144,3,true);
  for(const [u,width] of [[-7.582,5.329],[5.737,4.697]])bankBay(u,.052,width,3,false);
  function bankBay(x,z,w,n,entrance){
   wall(x,.654,z+.087,w,2.524,0x435c5f,'lite');
   for(let j=0;j<=n;j++)box(x+w*(j/n-.5),.571,z+.111,.079,2.591,.124,trim);
   for(const y of [.54,2.406,3.016])box(x,y,z+.128,w+.106,.099,.117,trim);
   if(entrance){
    for(const s of [-1,1])e.door(x+.511*s,.442,z+.147,1.011,2.016,0x596766,'lite',.792);
   }
   const p=h.xyz(x,0,z+.022);
   at(p[0],p[2],PI-.014);
   awning(0,2.541,w+.167,'',green,'',.958);
   if(entrance){
    legend('TD',-.033,3.36,.319,.597,.461,'#138344','#f7f9ed','bold','Arial');
    legend('TD Bank',0,2.558,1.019,1.708,.201,null,'#ffffff','bold','Arial');
   }
   at(809.423,26.229,PI-.014);
  }
 });
 // West stair and lobby form an offset wing facing Nassau.
 h.level(800.637,22.657,()=>{
  at(800.637,22.657,PI-.035);
  mass(4.637,4.231,10.119,tan,e.buff);
  for(const y of [4.621,7.499])sash(0,y,1.788,1.891,trim,.034,3,3);
  d.entry(0,.445,{leaf:iron,w:1.344,lights:.398,height:2.231,glass:true});
  d.cornice(0,9.874,.001,4.854);
 });
 h.level(810.108,24.426,()=>{
  at(813.32,68.339,PI-.028);
  mass(18.177,13.885,10.114,tan,e.buff);
  const lengths=[42.114,40.525];
  for(const s of [-1,1]){
   const x=s>0?820.512:798.339;
   at(x,26.229+s*.153,s*PI/2-.014);
   for(let j=0;j<12;j++){
    const u=-(.59+j)*lengths[(s+1)/2]*s/12;
    for(const y of [4.771,7.88])rearSash(u,y,1.49,1.891,trim,.018,2,3);
    if(j<4)rearSash(u,1.053,1.468,1.987,trim,.022,2,3);
   }
  }
 });
 at();
 // Low limestone edging on a raised garden, leaving a direct approach to
 // the doors. The edge of the drive is also the edge of the public plaza.
 // Two steps to the paving and a lower, railed return from the east.
 box(807.762,.054,18.901,19.536,.391,13.738,0xcdb39c,'masonry',1.756);
 for(let j=0;j<2;j++)box(810.338,.107,11.521+j*.352,4.074,.173+j*.162,.363,0xc0bbb4,'concrete',1.844);
 for(const [l,r] of [[804.771,808.164],[812.609,817.644]]){
  const p=(i,y,radius)=>[(l+r)/2+(r-l)*.5*cos(i*PI/9),y,12.292-radius*sin(i*PI/9)];
  for(let j=0;j<9;j++){
   face(p(j,.109,1.982),p(j+1,.109,1.982),p(j+1,.752,1.982),p(j,.752,1.982),0xe2daca,'concrete',.341,.318);
   face(p(j,.752,2.018),p(j+1,.752,2.018),p(j+1,.752,1.733),p(j,.752,1.733),trim);
   face(p(j,.716,1.738),p(j+1,.716,1.738),[(l+r)/2,.716,12.344],[(l+r)/2,.716,12.344],0x776a52);
  }
  for(let j=l+.57;j<r-.31;j+=.763)h.plant(j,11.693,.876,.597,0x7f9354,7);
 }
 for(const x of [806.144,815.719])e.planter(x,20.806,.733,.445);
 for(const x of [805.733,815.269])h.models.push(['bench',x,.447,13.121,0,0x343b39]);
 // Low bronze plaza light bollards flanking the raised garden steps.
 for(const x of [808.15,812.55]){
  h.pole(x,.12,11.65,.065,.88,iron,.065,8);
  h.pole(x,.82,11.65,.072,.12,0xffe4ad,.072,8);
  h.pole(x,.94,11.65,.08,.045,iron,.05,8);
 }
 for(const x of [817.687,819.621]){
  for(const y of [.454,.918])face([x,.122+y,9.882],[x,.186+y,9.882],[x,.503+y,16.636],[x,.442+y,16.636],iron);
  for(let j=0;j<5;j++)box(x,.112+j*.079,9.928+1.659*j,.057,.982,.063,iron);
 }
 face([817.592,.132,9.86],[819.728,.132,9.86],[819.728,.441,16.684],[817.592,.441,16.684],0xd1c5b3,'concrete',1.13,3.337);
 box(818.643,.056,18.11,2.217,.387,2.826,0xd1c5b3,'concrete',2.049);
 e.visit('TD Bank','255',810.108,24.426,17.931,[808.316,3.13,PI+.084,.092]);
}

// Vehicle access and landscaped islands separate the bank from the single
// storey commercial block. The back of the eastern wing follows a diagonal.
function convenienceStore(h,e){
 const {at,box,wall,floor,awning}=h;
 const {mass,apron,display,door,face,legend}=e;
 const cream=0xf2e7cf,teal=0x447764,jade=0x448878;
 apron(820.881,871.253,9.542,32.323,0xb1ada4,'asphalt',.108);
 apron(837.803,844.629,32.315,83.122,0x9e9894,'asphalt',.102);
 apron(844.168,862.735,22.83,26.011,0xe8dfd5,'concrete',.124);
 at();
 // The two drives flank the long island. Leave the mapped pedestrian
 // connection and the cross aisle by the smaller eastern bed open.
 for(const [a,b,z,d] of [[826.384,836.982,12.888,5.722],[846.491,850.423,10.602,1.518]]){
  box((a+b)/2,.051,z,b-a,.246,d,0xc9bfb5,'concrete',1.936);
  floor((a+b)/2,.299,z,b-a-.337,d-.364,0xb9bf7f,'grass',(b-a)/4.99,d/5);
  for(let i=a+.755;i<b-.521;i+=1.179)h.plant(i,z-d*.166,.747,d<2?.521:.746,0x798e4e,7);
 }
 e.gardenTree(828.376,13.149,6.114,.844);
 e.gardenTree(834.566,12.714,5.458,.816);
 face([844.636,.129,9.542],[846.154,.129,9.542],[846.411,.129,22.87],[844.891,.129,22.87],0xe0d6c7,'concrete',.74,6.499);
 for(let j=0;j<6;j++)floor(846.023+j*2.766,.115,20.134,.088,4.98,ivory);
 for(const x of [828.266,830.918,833.602,836.277])floor(x,.116,25.404,.082,5.613,ivory);
 // Illustrative parked cars leave the entry, signs and corner walk visible.
 h.models.push(['sedan',832.26,.112,25.336,.034,0x67686f],['estate',859.198,.114,20.131,PI-.024,0xb2ad9f]);
 h.shadow(832.26,.124,25.336,2.854,5.478);
 h.shadow(859.198,.123,20.131,2.878,5.469);
 // The stop bar faces traffic leaving the car park, toward Nassau.
 at(823.604,12.234,PI);
 floor(0,.131,1.867,3.73,.243,ivory);
 legend('STOP',0,.136,.867,2.919,1.404,null,'#f0eadb','bold','Arial',true);
 h.level(855.391,25.271,()=>{
  at(853.708,25.206,PI-.019);
  mass(17.211,37.28,5.633,cream,plaster,3.16);
  box(0,5.609,-18.578,17.326,.154,37.38,0x6d6961);
  box(0,5.386,.049,17.384,.213,.285,ivory);
  box(0,3.225,.143,17.431,.437,.482,teal);
  box(0,-.146,-.086,17.186,.363,.184,0xd8ceb7);
  for(const x of [-8.316,-4.944,1.431,8.242])box(x,-.144,.085,.493,3.469,.618,cream);
  display(-6.612,.17,.004,2.921,2.836,0x414a47,8,2,.414);
  display(4.795,.17,.004,6.339,2.836,0x414a47,[4,8],4,.413);
  display(-3.883,.17,.007,1.985,2.836,0x414a47,4,2,.413);
  box(-1.804,-.142,.07,2.438,.348,.358,0xd2c7b8);
  // The glazed doors stop short of the fascia. Close the head and
  // the outer jambs behind the dark framing, leaving the lights clear.
  box(-1.804,2.881,.008,2.277,.193,.146,0x414a47);
  wall(0,-.167,-.238,17.126,3.372,0x414a47);
  for(const x of [-2.36,-1.248])door(x,.209,-.022,1.067,2.635,0x434b48,'glazing',.831);
  display(.262,.174,.004,1.873,2.833,0x414a47,7,2,.413);
  for(const [y,c] of [[3.157,0xc86437],[3.276,0x9d3d2f],[3.393,0x246748]])wall(0,y,.433,16.756,.121,c);
  const x=-1.806,y=5.49;
  box(x,3.697,.279,4.712,1.789,.645,0xe9dfc5);
  legend('7-ELEVEN',x,4.109,.651,3.636,.829,null,'#215643','bold','Arial');
  for(const s of [-1,0,1]){
   box(x+s*1.45,5.16,.8,.04,.04,.46,iron);
   h.pole(x+s*1.45,5.03,1.0,.12,.09,iron,.035,8);
   h.pole(x+s*1.45,5.0,1.0,.07,.025,0xffe4ad,.07,6);
  }
  for(const s of [-1,1]){
   face([x-2.629,y,s*2.489-1.632],[x+2.629,y,s*2.489-1.632],[x,6.924,-1.632],[x,6.924,-1.632],jade);
   face([x+s*2.629,y,.857],[x+s*2.629,y,-4.121],[x,6.924,-1.632],[x,6.924,-1.632],jade);
  }
 });
 // The green canvas over the narrow eastern unit appears to the right
 // of the brick repair station when looking back from Maple.
 h.level(866.958,19.418,()=>{
  at(865.242,19.721,PI+.041);
  mass(5.687,12.055,5.697,cream,plaster);
  box(0,5.426,.044,5.836,.221,.278,ivory);
  awning(0,2.669,5.176,'',0x376a50,'',1.117);
  display(.733,.145,.158,3.446,2.479,0x415447,1,3,.63);
  box(-1.729,-.138,.163,1.468,.372,.586,0xd8cbb9);
  door(-1.729,.236,.17,1.123,2.372,0x415447,'lite',.775);
 });
 h.level(865.871,31.151,()=>{
  at(865.871,31.151,PI-.137);
  mass(5.627,28.815,5.179,cream,plaster);
 });
 e.visit('7-Eleven','259',855.391,25.271,16.996,[855.39,7.961,-PI,.157]);
}

// OSM 1061987514. The eight sides and the small finial project above the
// garden. Papered windows were visible in June 2026, so there is no shop
// entry for the older tenant recorded on the map.
function kiosk(h,e){
 const {at,box,wall,pole,solids}=h;
 const {face,buff}=e;
 const x=801.166,z=16.549,metal=0x42474a;
 const outline=[[799.39,12.91],[802.63,12.94],[804.24,14.24],[804.32,18.69],[802.85,20.19],[799.61,20.15],[798.14,18.8],[798.01,14.31]];
 solids.push([798.029,13.003,804.334,20.121]);
 for(let j=0;j<8;j++){
  const a=outline[j],b=outline[(j+1)%8],length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const p=(v,y,r)=>[x+r*(v[0]-x),y,z+r*(v[1]-z)];
  at();
  for(const [t,y,r,c,k] of [[-.061,1.07,1.016,ivory,'base'],[1.055,3.414,1,0xf7dfc0,buff],[3.391,3.541,1.033,ivory,'base'],[3.486,3.604,1.174,ivory,'base']]){
   face(p(a,t,r),p(b,t,r),p(b,y,r),p(a,y,r),c,k,length/1.811,(y-t)/1.811);
  }
  face(p(a,3.485,1.174),p(b,3.485,1.174),p(b,3.485,.995),p(a,3.485,.995),ivory);
  face(p(a,3.596,1.185),p(b,3.596,1.185),p(b,4.684,.192),p(a,4.684,.192),metal);
  const m=Math.ceil(length/.529);
  for(let i=0;i<m;i++){
   const q=f=>a.map((v,k)=>v+(b[k]-v)*f/m);
   face(p(q(i),3.621,1.185),p(q(i+.056),3.621,1.185),
    p(q(i+.056),4.711,.186),p(q(i),4.711,.186),0x676a6c);
  }
  at((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(b[1]-a[1],a[0]-b[0]));
  const w=Math.min(2.777,length-.531);
  wall(0,1.203,.022,w,1.921,iron);
  for(const s of [-1,1])for(const t of [0,1])wall(s*w*.239,1.291+t*.899,.031,w*.449,.842,t?0xc9b493:0xb6a286);
  box(0,1.156,.042,w+.199,.108,.184,ivory);
 }
 at(x,z);
 box(0,4.608,0,1.442,.182,1.363,ivory);
 box(0,4.781,0,1.074,.529,1.063,ivory);
 box(0,5.241,0,1.207,.124,1.193,ivory);
 for(const s of [-1,1]){
  face([-.703,5.342,s*.689],[.703,5.342,s*.689],[0,5.876,0],[0,5.876,0],metal);
  face([s*.703,5.342,-.689],[s*.703,5.342,.689],[0,5.876,0],[0,5.876,0],metal);
 }
 pole(0,5.788,0,.048,.187,metal,.041,7);
 pole(0,5.953,0,.04,.104,metal,.114,8);
 pole(0,6.036,0,.114,.102,metal,.023,8);
 at();
}
