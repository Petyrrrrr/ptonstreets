// The shop row thins out at the Ivy Inn forecourt, then turns around Pine.
// See evidence/NASSAU-EAST.md for addresses, sources and limits.
import {stone} from './east-details.js';
import {plaster,shutterSlats} from './east-finishes.js';
const {PI}=Math;
const cream=0xebe8dc,iron=0x303334,green=0x285041;

export function pine(h,e){
 ivy(h,e);
 noodles(h,e);
 market(h,e);
 thai(h,e);
 wine(h,e);
 maple(h,e);
 h.at();
}

// The planters sit inside the public walk. The projecting rim is a separate
// piece so the edge of each court is visible from either side of the crossing.
function trough(h,x,z,w,d,tall=false){
 const {at,box,plant,shadow}=h;
 at();
 box(x,.126,z,w-.074,.419,d-.043,0xccc4b8,'concrete',1.7);
 box(x,.533,z,w,.08,d,0xe5decc);
 box(x,.611,z,w-.083,.016,d-.081,0x514638);
 const n=Math.max(1,Math.round(w/.55));
 for(let j=0;j<n;j++){
  const X=x+((j+.5)/n-.5)*w;
  plant(X,z,.743,.33,0x80914a,5);
  if(tall&&!(j%2)){
   for(let i=0;i<3;i++)plant(X,z,1.041+i*.306,.41-i*.071,0x678559,6);
  }
 }
 shadow(x,.141,z,w*1.14,d*1.58);
}

function picnic(h,e,x,z,dir){
 const {at,box,shadow}=h;
 const {face}=e;
 const oak=0xa47550;
 at(x,z,dir);
 shadow(0,.147,0,2.38,1.96);
 for(let j=-2;j<=2;j++)box(0,.883,j*.156,1.868,.057,.15,oak);
 for(const s of [-1,1]){
  box(0,.562,s*.673,1.864,.062,.29,0x906546);
  box(s*.615,.474,0,.068,.106,1.583,0x6a4e37);
  for(const t of [-1,1]){
   const p=(v,w)=>[s*.615,.138+v*.749,t*(.661-v*.417+w)];
   face(p(0,0),p(1,0),p(1,.129),p(0,.129),0x734c35);
  }
 }
}

function ivy(h,e){
 const {at,wall,box,pole,shadow}=h;
 const {face,arc,shell,gable,pitched,door,sash,light,apron,hedge,legend,umbrella,visit}=e;
 // The mapped footprint starts almost 12 metres behind the public walk. The
 // lower rear wing is behind the side-gable roof. A narrower front gable cuts
 // through the ridge at the east end.
 apron(748.237,765.73,-32,-9.55,0xd2c5b1,'masonry');
 apron(765.73,770.67,-42,-9.55,0xada9a1,'asphalt',.103);
 // Narrow passage between the tables, including the break in the low fence.
 h.walks?.push([756.405,-19.936,757.859,-9.271]);
 shell(748.93,757.82,-30.32,7.095,3.118,0x766752);
 shell(748.24,759.046,-21.24,9.224,3.141,green);
 pitched(0,0,10.806,9.224,3.141,2.186,green,'stucco',0x44413d,cream);
 // Fanlight above a low, wide window. A narrower entrance sits just to its
 // east under the same low eave.
 for(let j=0;j<14;j++)wall(0,.249+.194*j,.011,10.786,.016,0x1e392c);
 const gold=0xd8b36d;
 sash(0,.777,2.76,1.179,gold,.017,6,2,0x455552);
 arc(0,1.942,.077,1.365,.086,gold,0x374847,18,.668);
 for(const s of [-1,1]){
  box(1.484*s,.673,.082,.144,1.341,.17,cream);
  sash(-3.348+s*.591,.916,.982,1.341,gold,.031,2,4,0x42564e);
 }
 for(const x of [-4.958,2.147])light(x,1.908,.148,0x493e30);
 box(3.997,.094,.236,2.739,2.731,.443,green);
 box(4.002,2.693,.519,3.176,.23,1.105,cream);
 at(757.66,-20.69,-.257);
 door(0,.228,.017,1.415,2.321,0x372e21,'glazing',.676);
 for(const x of [-.838,.838])box(x,.169,.087,.179,2.485,.252,gold);
 shell(759.045,765.738,-20.784,9.556,3.222,green);
 gable(0,0,6.693,9.556,3.222,2.369,green,'stucco',0x544e45,cream,.258);
 for(let j=-3;j<=3;j++){
  const y=3.23+.211*(j+3);
  wall(0,y,.009,6.57-(j+3)*.611,.018,0x203d32);
 }
 box(0,3.088,.095,6.862,.173,.318,gold);
 sash(0,.782,4.939,1.569,cream,.014,7,3,0x55655c);
 sash(0,3.676,.95,.829,gold,0,2,2,0x44504b);
 at(765.738,-25.562,PI/2);
 for(const x of [-3.283,-1.791,.967])sash(x,.927,1.072,1.373,cream);
 door(3.371,.176,.076,.973,2.274,green,'lite',.35);

 at();
 shadow(756.572,.14,-19.862,18.711,4.234);
 hedge(748.539,749.582,-10.467,1.674,1.093);
 for(const z of [-12.69,-16.076,-19.174]){
  box(748.735,.132,z,.264,1.586,3.382,0x535f38);
  for(let i=0;i<5;i++)h.plant(748.74,z-1.358+i*.676,1.419,.786,0x859a53,8);
 }
 // Picnic tables, blue folded parasols and a light rail frame the approach.
 for(const x of [751.197,754.431])for(const z of [-12.482,-15.543,-18.345]){
  picnic(h,e,x,z,x>753?PI/2:0);
  umbrella(x,z,.145,0x145ca1,1.16,true);
 }
 for(const [a,b] of [[749.096,756.105],[758.117,765.431]]){
  box((a+b)*.5,.526,-10.211,b-a,.076,.099,cream);
  box((a+b)*.5,1.038,-10.208,b-a,.079,.113,cream);
  for(let i=0;i<=4;i++)box(a+(b-a)*i/4,.143,-10.211,.093,1.041,.107,cream);
  for(const t of [.158,.5,.842])trough(h,a+(b-a)*t,-9.977,1.922,.542);
 }
 // Square peak, with alternating canvas panels and a hanging valance around
 // all four sides. The poles and roof stand free of the building behind.
 const w=3.444;
 const shades=[0x20583f,0xf4efe0];
 for(const x of [758.351,765.149])for(const z of [-10.941,-17.739]){
  pole(x,.136,z,.041,2.768,cream,.041,6);
  box(x,.139,z,.281,.192,.296,0xb6afa6);
  h.trunks.push([x,z,.148]);
 }
 for(let j=0;j<4;j++){
  at(761.75,-14.34,j*PI/2);
  for(let i=0;i<8;i++){
   const x=-w+i*w/4,t=x+w/4,tint=shades[i%2];
   face([x,2.912,w],[t,2.912,w],[t*.03,4.787,w*.03],[x*.03,4.787,w*.03],tint);
   wall((x+t)/2,2.571,w,t-x,.346,tint);
  }
  box(0,2.729,w-.101,2*w,.097,.086,cream);
 }
 at();
 box(761.75,4.776,-14.34,.233,.063,.233,0xece5d4);
 shadow(761.754,.142,-14.308,9.37,8.98);
 for(const x of [759.706,762.802])for(const z of [-12.335,-15.408])picnic(h,e,x,z,0);
 at();
 box(761.745,2.308,-10.808,2.634,.631,.127,green);
 legend('I V Y   I N N',761.745,2.339,-10.739,2.557,.571,'#efe9d9','#285241');
 // Gooseneck lamps illuminating the Ivy Inn forecourt sign.
 for(const s of [-1,1]){
  box(761.745+s*.85,2.98,-10.62,.04,.04,.38,iron);
  pole(761.745+s*.85,2.86,-10.45,.11,.09,iron,.03,8);
  pole(761.745+s*.85,2.83,-10.45,.07,.025,0xffe4ad,.07,6);
 }
 visit('Ivy Inn','248',757.725,-20.558,17.36,[758.711,.826,-.144,.046]);
}

function noodles(h,e){
 const {at,box,wall,awning,streetAsset}=h;
 const {apron,shell,sash,door,legend,display,gable,face,patio,umbrella,visit}=e;
 const creamWall=0xede0c1,store=0x292a2a;
 apron(770.597,783.371,-13.47);
 // 252 is a long building with a low center ridge. Its stepped street wall
 // rises above the eaves and carries the street number over the windows.
 h.level(780.411,-12.099,()=>{
  shell(770.57,783.373,-12.115,23.021,7.299,creamWall,'stucco',3.648);
  gable(0,-.081,12.803,23.022,7.299,1.593,creamWall,'stucco',0x66645c,cream,.091);
  box(0,3.602,.059,12.864,4.244,.375,creamWall,'stucco',2.48);
  box(0,7.798,.067,12.923,.229,.572,0xbdae8f);
  // Carry the infill and its returns through the full cap. Stopping short
  // of the rake leaves a thin opening to the sky from across Nassau.
  const l=-5.113,r=5.113;
  for(const z of [.258,-.101]){
   face([l,7.76,z],[r,7.76,z],[r,8.026,z],[l,8.026,z],creamWall,'stucco',3.805,.105);
   face([l,8.026,z],[r,8.026,z],[0,9.215,z],[0,9.215,z],creamWall,'stucco',3.805,.467);
  }
  for(const s of [-1,1]){
   const b=s*r;
   face([b,7.781,.258],[b,7.781,-.101],[b,8.026,-.101],[b,8.026,.258],creamWall);
   face([b,7.923,.36],[b,7.923,-.194],[b,8.123,-.194],[b,8.123,.36],0xbcae93);
   face([b,7.923,.36],[0,9.121,.36],[0,9.312,.36],[b,8.123,.36],0xbcae93);
   face([b,7.923,.36],[0,9.121,.36],[0,9.121,-.194],[b,7.923,-.194],0xa99d87);
   face([b,7.923,-.194],[0,9.121,-.194],[0,9.312,-.194],[b,8.123,-.194],0xbcae93);
   face([b,8.123,.36],[0,9.312,.36],[0,9.312,-.194],[b,8.123,-.194],0x918779);
  }
  legend('252  NASSAU',0,8.036,.294,3.034,.429,'#e2d8bf','#302f2a','600','Arial');
  // Four high banks of panes, separated by narrow masonry pilasters.
  for(const x of [-4.546,-1.51,1.51,4.546]){
   sash(x,4.342,2.391,2.301,0x484a47,.247,3,3,0x64767c);
   box(x,4.129,.358,2.723,.156,.389,0xd9ccaa);
   box(x,6.763,.354,2.701,.157,.224,0xe8dcc2);
  }
  for(const x of [-6.105,-3.026,0,3.026,6.105]){
   box(x,3.936,.284,.309,3.491,.299,creamWall);
   box(x,7.399,.317,.451,.131,.381,0xd3c5aa);
  }
  box(0,3.551,.184,12.858,.367,.591,cream);
  box(0,3.828,.214,12.955,.122,.752,0xb4a88b);
  box(0,-.146,-.426,12.649,3.786,.473,store);
  for(const x of [-6,-2.214,2.398,4.516,6.108]){
   box(x,-.154,.048,.357,3.73,.574,creamWall,'stucco',2.22);
   box(x,-.163,.068,.395,.797,.633,0x9a8d75);
   box(x,3.288,.096,.43,.264,.656,0xd3c8b0);
  }
  display(-4.107,.14,.057,3.534,2.746,store,11,3,.48);
  display(.092,.14,.057,4.244,2.746,store,[5,11],3,.48);
  door(3.451,.178,-.099,1.557,2.587,store,'glazing',.852);
  door(5.321,.199,-.074,1.093,2.501,store,'glazing',.744);
  for(const [x,w] of [[-4.083,3.503],[.102,4.424],[3.451,1.947],[5.28,1.343]]){
   awning(x,2.67,w,null,0x242628,null,1.188);
  }
  legend('TIGER   NOODLES',.096,2.689,1.231,3.023,.217,'#242628','#ecd6a4','600','Arial');
  for(const x of [-4.6,-1.6,1.6,4.6]){
   box(x,3.52,.44,.045,.045,.52,iron);
   h.pole(x,3.38,.66,.12,.1,iron,.035,8);
   h.pole(x,3.35,.66,.075,.028,0xffe4ad,.075,6);
  }
  // Further along the vehicle passage the upper wall and service entrances remain
  // visible, even when the two umbrellas mask the restaurant from the street.
  at(770.57,-23.626,-PI/2);
  box(.016,-.136,-.028,22.975,3.755,.071,0xb4aea4,'brickwork',2.21);
  for(const x of [9.363,5.363,1.363,-2.637,-6.637]){
   sash(x,4.534,1.973,1.936,0x585550,.006,2,3,0x5f7072);
   if(x>0){
    display(x,.133,.139,3.19,2.633,store,x<4?5:11,3,.547);
    awning(x,2.624,3.496,null,0x25272a,null,.944);
   }
  }
 });
 h.level(770.57,-25.709,()=>door(-2.083,.176,.063,1.333,2.394,0x45423d,'lite',.263));
 h.level(779.291,-35.118,()=>{
  shell(772.89,785.694,-35.118,31.486,7.605,0xd2c9b6);
  gable(0,0,12.804,31.486,7.605,1.486,creamWall,'stucco',0x66645c,cream,.088);
 });
 // Tables sit parallel to the storefront, leaving the east entrance open.
 for(const x of [772.928,776.249]){
  patio(x,-10.951,.139);
  umbrella(x,-10.951,.14,0x25282a,1.173);
 }
 for(const x of [771.148,774.548,777.836])trough(h,x,-10.625,.817,.594,true);
 streetAsset('bench',779.356,-10.456,0,.559);
 visit('Tiger Noodles','252',776.932,-12.01,11.651,[778.961,.68,.158,.139]);
}

// A steel deck spans the Nassau shops and turns over the first Pine window.
// The deck edge, stair stringers and handrails share the same line in profile.
const deck=3.561,edge=1.522,steel=0x9da6ad,cap=0x674733;
function beam(e,a,b,y,t,z,width,height,color){
 const f=z+width/2,r=z-width/2;
 const A=[a,y,f],B=[b,t,f],C=[b,t,r],D=[a,y,r];
 const up=([x,h,d])=>[x,h+height,d];
 e.face(A,B,up(B),up(A),color);
 e.face(C,D,up(D),up(C),color);
 e.face(up(A),up(B),up(C),up(D),color);
 e.face(D,C,B,A,color);
 e.face(D,A,up(A),up(D),color);
 e.face(B,C,up(C),up(B),color);
}

function railing(h,e,a,b,y,t,z){
 const bars=Math.ceil((b-a)/.139);
 for(let j=0;j<=bars;j++){
  const f=j/bars,w=j%9===0||j===bars?.046:.021;
  h.box(a+(b-a)*f,y+(t-y)*f,z,w,.948,w,steel);
 }
 beam(e,a,b,y+.068,t+.068,z,.047,.031,steel);
 beam(e,a,b,y+.937,t+.937,z,.076,.052,cap);
}

function diningTerrace(h,e,w,d,slant){
 const {box,wall}=h;
 const frame=0x687178,n=9,q=w/n;
 // The back corner follows the Pine wall. Keep the soffit level underneath.
 for(const y of [deck-.172,deck]){
  e.face([0,y,0],[w,y,0],[w+slant*d,y,-d],[0,y,-d],y===deck?0x9d9083:0x63686b);
 }
 for(let i=0;i<=n;i++){
  const x=i*q;
  if(i!==6){ // Wider opening in front of the grill.
   box(x,0,0,.124,deck-.121,.129,frame);
   box(x,2.654,.004,.166,.071,.167,steel);
  }
  if(i===n)continue;
  wall(x+q*.5,2.759,-.031,q,.357,0x788789,'lite');
  box(x+q*.5,2.746,.005,.036,.376,.062,frame);
  if(i%2){
   box(x+q*.5,2.636,-.37,.025,.773,.025,frame);
   h.pole(x+q*.5,2.526,-.37,.14,.11,frame,.05,8);
   box(x+q*.5,2.4,-.37,.134,.14,.132,0xffe8b3);
  }
 }
 box(w/2,2.684,.014,w+.078,.079,.157,frame);
 box(w/2,3.096,.008,w+.104,deck-3.108,.151,steel);
 box(w/2,deck-.049,.037,w+.119,.058,.173,frame);
 // The end panel has a horizontal grid. Keep the dining room visible through it.
 for(let j=1;j<4;j++)box(w-q,.115+.623*j,-.066,q*2,.084,.069,cream);
 for(let j=1;j<6;j++)box(w-j*q/3,0,-.073,.027,2.715,.041,cream);
 railing(h,e,0,w,deck,deck,0);
}

function marketStair(h,e,slant,turn,reach){
 const {box,wall}=h;
 const gray=0x859699,top=2.628,foot=8.141,base=.358,screen=3.599;
 const rise=u=>deck-(u-top)*(deck-base)/(foot-top);
 // A single blue-gray wall runs from the corner pier to the service drive.
 wall(reach/2,-.113,.013,reach+.016,5.057,gray,plaster,reach/2.56,2);
 box(reach/2,4.919,0,reach,.094,.195,0xb8a891);
 for(const y of [deck-.172,deck]){
  e.face([slant*edge,y,edge],[top,y,edge],[top,y,0],[0,y,0],y===deck?0x9d9083:0x63686b);
 }
 beam(e,turn,top,deck-.431,deck-.431,edge,.144,.421,steel);
 railing(h,e,turn,top,deck,deck,edge);
 // Short glazed corner, brick pier, then a recessed restaurant window.
 box(-1.121,2.977,.104,2.095,.421,.183,0x61696d);
 wall(-1.121,2.509,.139,2.093,.469,0x91a2a1,'lite');
 for(const u of [-2.138,-.747,-.087])box(u,0,.159,.077,2.997,.132,cream);
 box(-1.124,2.428,.192,2.105,.108,.122,cream);
 box(.192,.068,.112,.422,3.385,.294,0xb77761,'brickwork',2.136);
 box(.188,1.932,.326,.187,.241,.164,iron);
 box(.188,1.955,.407,.134,.134,.053,0xffdfa4);
 e.display(2,.134,.131,3.231,2.597,iron,6,3,.391);
 box(2,2.722,.118,3.263,.692,.235,0x494847);
 // Close the triangle below the flight, leaving the seating recess clear.
 const f=edge-.189;
 e.face([screen,.107,f],[foot,.107,f],[foot,.251,f],[screen,rise(screen)-.188,f],gray,plaster,1.86,1.02);
 e.face([screen,.107,0],[screen,.107,f],[screen,rise(screen)-.188,f],[screen,rise(screen)-.188,0],gray,plaster,.54,1.02);
 const step=(foot-top)/19;
 for(let j=0;j<19;j++){
  const u=top+j*step;
  box(u+step/2,rise(u+step)-.071,.794,step+.008,.071,1.381,0x747b7c);
 }
 for(const z of [.111,edge]){
  beam(e,top,foot,deck-.378,base-.378,z,.104,.394,steel);
  railing(h,e,top,foot,deck,base,z);
 }
 // The tall grille below the sloping handrail wraps the foot of the flight.
 const gate=rise(5.821)+.958;
 for(let j=1;j<=16;j++){
  const x=5.821+(foot-5.821)*j/16,y=rise(x)+.958;
  box(x,y,edge-.045,.023,gate-y+.027,.024,steel);
 }
 for(let j=0;j<=10;j++)box(foot+.028,base,.103+j*.141,.027,gate-base,.028,steel);
 box((foot+5.821)/2,gate,edge-.036,foot-5.821,.048,.069,cap);
 box(foot+.031,gate,.803,.073,.046,1.488,cap);
 marketEntrance(h,e,foot,base,gray);
}

function marketEntrance(h,e,foot,base,gray){
 const {box,wall,pole}=h;
 const concrete=0xd3c7b4,sill=9.843,toe=12.614;
 box((foot+sill)/2-.241,.063,.792,sill-foot+.486,base-.063,1.579,concrete,'concrete',1.8);
 // Concrete apron slopes back to the existing sidewalk along Pine.
 e.face([sill,base,1.581],[toe,.11,1.581],[toe,.11,0],[sill,base,0],concrete,'concrete',1.63,.866);
 e.face([sill,.074,1.581],[toe,.074,1.581],[toe,.11,1.581],[sill,base,1.581],0xb2a48f);
 for(const [x,y] of [[sill,base],[toe,.134]])pole(x,y,1.496,.023,.793,steel,.023,6);
 beam(e,sill,toe,base+.781,.915,1.496,.046,.044,steel);
 // Glazed sliding panel and solid return under a shallow white hood.
 box(9.485,.314,.052,2.504,2.365,.16,0xc7c4b7);
 wall(8.884,.486,.141,1.125,1.981,0x555d60,'lite');
 wall(10.082,.398,.141,1.134,2.075,gray);
 box(8.884,1.427,.162,1.156,.071,.077,0xcdc9bc);
 box(9.494,2.526,.275,2.562,.195,.561,0xcccac3);
 e.face([8.213,2.721,.556],[10.775,2.721,.556],[10.775,2.863,.025],[8.213,2.863,.025],cream);
 box(8.764,3.046,.112,.199,.321,.191,iron);
 wall(8.764,3.088,.213,.164,.154,0xffe9be);
 // Two rain heads, the offset around the hood, and paired pipes at the meters.
 for(const [x,y,tint] of [[9.689,3.128,cream],[18.444,.124,0xc3ad89]]){
  box(x,4.285,.156,.402,.396,.281,0x514c46);
  box(x,y,.116,.138,4.332-y,.165,tint);
 }
 beam(e,9.633,11.728,3.081,2.581,.117,.165,.132,cream);
 box(11.657,.08,.116,.142,2.607,.165,cream);
 for(const x of [12.193,15.761,15.923]){
  box(x,.081,.093,.083,4.951,.11,cream);
  for(const y of [1.049,3.747])box(x,y,.101,.126,.04,.166,steel);
 }
 for(const x of [13.879,15.299]){
  box(x,.127,.343,.054,1.179,.057,iron);
  box(x,.123,.859,.103,1.174,.109,0xe6b549);
  box(x,1.297,.859,.039,.19,.042,iron);
 }
 box(14.589,1.212,.343,1.461,.056,.061,iron);
 for(const x of [14.175,14.607,15.039]){
  for(const u of [x-.117,x+.117])box(u,.111,.31,.048,1.119,.046,steel);
  box(x,.421,.321,.335,.29,.271,0x686f70);
  wall(x,.524,.469,.199,.094,0xc0c2b7);
 }
}

function market(h,e){
 const {at,box,wall,pole,shadow,solids}=h;
 const {face,apron,display,door,legend,visit,patio}=e;
 const pale=0xede9df,pink=0xe0aa94,sea=0x19717a;
 const front=-12.016,L=783.379,R=799.768,depth=22.528;
 const slant=.083,north=front-depth,end=R+depth*slant;
 apron(L,801.886,front-.184);
 // This side wall follows the bearing of Pine. It has its own return because
 // the two streets are not perpendicular past the crossing.
 at();
 // Overlap the back of the sidewalk slightly. It diverges from the wall by
 // a quarter metre over the length of the building.
 e.paving([R-.105,.132,front],[801.819,.132,front],[803.958,.132,north],[end-.105,.132,north],0xd9d2c5,'concrete',1.19,9.71);
 box((L+R)*.5,3.088,front-depth*.5,R-L,1.785,depth,pink,'stucco',2.37);
 box((L+R)*.5,4.858,front-depth*.5,R-L+.037,.136,depth+.037,0x89837c);
 box((L+R)*.5,4.537,front-.053,R-L,.431,.266,0xddab94,'stucco',2.11);
 box((L+R)*.5,4.973,front-.052,R-L,.078,.313,0xbbafa0);
 wall((L+R)*.5,.087,north+.016,R-L,3.131,pink,'stucco',6.128,1.36);
 solids.push([L,north,R,front],[R-.04,north,end,front-depth*.6]);
 face([R,4.954,front],[end,4.954,north],[R-.047,4.954,north],[R-.047,4.954,front],0x938d83);
 for(const x of [L+.057,787.451,792.159,R-.057])box(x,.061,front-.054,.137,3.043,.292,pink);
 // Small World, the seafood counter and the dining room, in street order.
 display(784.893,.13,front,2.587,2.692,iron,9,2,.364);
 door(786.77,.153,front-.052,1.084,2.721,cream,'glazing',.86);
 box(785.38,2.796,front+.025,3.986,.316,.181,0x273032);
 legend('SMALL WORLD COFFEE',784.819,2.286,front+.122,2.284,.261,'#273032','#f5eee0','600','Arial');
 display(788.826,.13,front,2.531,2.689,pale,8,2,.286);
 door(790.712,.147,front-.053,1.175,2.693,pale,'glazing',.83);
 display(791.715,.131,front,.752,2.653,pale,8,1,.331);
 box(789.817,2.764,front+.028,4.625,.349,.192,sea);
 legend('NASSAU STREET|SEAFOOD',789.462,1.967,front+.088,1.121,.517,'#19717a','#f5f2de','700','Arial');
 door(792.974,.14,front-.048,1.329,2.673,pale,'glazing',.823);
 display(796.664,.124,front,5.931,2.719,0x415455,[6,7,6],5,.361);
 box(795.977,2.782,front+.042,7.524,.337,.18,0x232c30);
 legend('BLUE  POINT  GRILL',796.688,2.292,front+.14,3.127,.271,'#232c30','#ffefdd','500');
 // Low rooftop service equipment interrupts the salmon-colored fascia.
 for(const [x,z,w,y] of [[791.66,-17.62,2.855,1.086],[796.647,-20.627,2.146,1.391],[795.518,-26.823,3.458,.967]]){
  box(x,4.983,z,w,y,2.388,0xd6d1c5);
  for(let j=0;j<5;j++)wall(x,5.136+.118*j,z+1.198,w*.772,.054,0x86847c);
  box(x,4.959+y,z,w+.096,.09,2.488,0xc2c0b9);
 }
 // Both deck edges meet at the same post and elevation. Let the columns
 // extend down to the pavement as it falls past the storefronts.
 const side=PI/2-Math.atan(slant),scale=Math.hypot(1,slant);
 const left=783.487,d=-9.727-front,width=R-left+edge*scale-d*slant;
 h.level(R,front,()=>{
  at(left,front+d);
  diningTerrace(h,e,width,d,slant);
  at(R,front,side);
  marketStair(h,e,slant,slant*edge-d*scale,depth*scale);
 });
 patio(800.803,-13.937,.134,side);
 for(const x of [785.236,795.847,798.493])patio(x,-10.977,.139);
 // Produce bins and a portable board outside the market.
 for(const x of [788.363,789.381]){
  box(x,.146,-10.549,.915,.579,.652,0x72553d);
  for(let j=0;j<3;j++)box(x,.597+j*.186,-10.564-j*.132,.949,.162,.316,0x957145);
  for(let k=0;k<5;k++){
   const X=x-.373+k*.181;
   pole(X,.721,-10.375,.069,.129,k%2?0xc5aa47:0x759642,.041,5);
   pole(X,.901,-10.51,.075,.122,k%2?0xc1774a:0x8c964b,.048,5);
  }
 }
 for(const x of [784.147,791.522,797.256])trough(h,x,-10.001,.944,.41);
 at(794.127,-10.081,-.13);
 box(0,.145,0,.669,1.044,.094,0x837967);
 wall(0,.249,.059,.586,.854,0x282e31);
 for(let i=0;i<7;i++)wall(0,.509+i*.073,.07,i===6?.422:.345,i===6?.055:.019,0xd0cbb5);
 face([-.26,.144,-.478],[.26,.144,-.478],[.26,1.13,-.024],[-.26,1.13,-.024],0x62574b);
 at();shadow(792.169,.144,-11.22,20.934,4.261);
 visit('Small World Coffee – Nassau Café','254',785.414,-11.996,3.991,[782.88,-2.43,-.259,.095]);
 visit('Nassau Street Seafood & Produce Co.','256',789.714,-11.941,4.514,[791.3,-2.06,.159,.083]);
 visit('Blue Point Grill','258',795.982,-11.973,7.354,[791.57,-2.38,-.407,.091]);
}

// Seen broadside from 5 and 7 Pine. The single dark storefront ends at
// the downpipe. The paired upper lights continue over the service wall.
function thaiReturn(h,e,sand,black){
 const {box,wall}=h;
 const {sash,buff}=e;
 e.paving([-9.642,.132,.889],[9.456,.132,.889],[9.456,.132,-.149],[-9.642,.132,-.149],0xe5dbca,'concrete',10.56,.568);
 box(0,6.538,-.119,18.791,.274,.284,sand,buff,2.346);
 box(0,6.79,-.119,18.823,.084,.357,0x6a675e);
 for(const x of [-6.791,-2.743,1.871,6.174]){
  box(x,6.757,-.132,1.893,.431,.261,sand,buff,2.346);
  box(x,7.153,-.133,1.958,.083,.335,0x6a675e);
 }
 for(const x of [-8.053,-5.657,-2.626,.238,3.961,7.205]){
  const single=x< -7;
  sash(x,4.097,single?.731:1.624,1.395,cream,.013,single?1:2,2);
  if(!single)box(x,4.095,.104,.127,1.397,.074,cream);
 }
 e.display(7.131,.145,.171,3.333,2.392,black,10,3,.412);
 box(7.434,2.497,.107,3.948,.491,.293,black);
 box(7.438,2.976,.091,3.999,.103,.372,cream);
 box(9.249,.104,.175,.119,2.937,.131,black);
 for(const x of [-4.232,5.308]){
  box(x,.109,.104,.089,5.859,.138,cream);
  h.pole(x,5.944,.101,.059,.211,cream,.149,6);
  for(const y of [1.394,3.648])box(x,y,.098,.136,.034,.171,steel);
 }
 // A glazed white entry, a pair of sashes, the paneled door and the
 // dark service entry with a light infill above it lead to the meters.
 for(const [x,w,tint] of [[-8.569,1.084,cream],[-4.946,.936,cream],[-3.053,1.128,0x364951]]){
  box(x,.144,.043,w,2.169,.109,tint);
  box(x,.067,.124,w+.083,.137,.289,0xbfb4a3);
  box(x+w*.354,1.156,.131,.067,.102,.072,0xa59575);
 }
 wall(-8.569,2.303,.062,1.064,.626,cream);
 wall(-8.569,2.396,.081,.91,.493,0x818783,'lite');
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)wall(-8.874+.305*i,1.389+.39*j,.11,.253,.339,0x657676,'lite');
 sash(-6.747,.914,1.624,1.382,cream,.012,2,2);
 box(-6.747,.914,.093,.119,1.384,.081,cream);
 for(const x of [-5.158,-4.734])for(const [y,v] of [[.368,.429],[.931,1.047]])box(x,y,.102,.337,v,.041,0xd9d8cb);
 wall(-3.053,2.314,.071,1.128,.644,cream);
 for(const x of [-2.211,4.578])e.light(x,2.149,.093);
 for(const [x,y] of [[-7.132,.91],[-3.017,4.094],[.629,4.094]]){
  box(x,y,.19,.491,.297,.374,0xc0beb3);
  wall(x,y+.035,.383,.413,.22,0x575c5b,shutterSlats);
 }
 kitchenExhaust(h,e);
}

function kitchenExhaust(h,e){
 const {box,pole}=h;
 const duct=0xcbb38d,metal=0xa1a9ab;
 // Two separate details are visible here. A box duct jogs across the wall
 // below the sills, beside a shallow round fan on a rectangular backplate.
 box(-1.122,2.897,.26,.526,4.655,.518,duct);
 box(-.179,2.897,.258,1.431,.541,.512,duct);
 box(.264,2.602,.252,.543,.312,.507,duct);
 for(const y of [3.43,5.288,7.018])box(-1.122,y,.261,.547,.027,.537,0xa08c71);
 box(-1.122,7.412,.267,.792,.274,.742,metal);
 pole(-1.122,7.682,.267,.259,.298,0x888e8c,.452,12);
 pole(-1.122,7.978,.267,.456,.197,metal,.413,12);
 pole(-1.122,8.174,.267,.413,.058,0x686d6f,.012,12);
 box(.986,1.932,.064,1.771,1.038,.108,0xc4b698);
 box(1.371,2.237,.149,.731,.713,.154,iron);
 const ring=(i,r,d)=>[1.371+r*Math.cos(i*PI/8),2.591+r*Math.sin(i*PI/8),d];
 for(let j=0;j<16;j++){
  for(const [r,d,s,f,tint] of [[.384,.202,.444,.347,steel],[.444,.347,.328,.512,metal],[.328,.512,.216,.523,0xd3d6d8],[.216,.523,.018,.62,steel]]){
   e.face(ring(j,r,d),ring(j+1,r,d),ring(j+1,s,f),ring(j,s,f),tint);
  }
 }
 for(const x of [-1.867,-.395])box(x,.098,.204,.038,1.407,.058,iron);
 for(const y of [.388,1.049]){
  box(-1.131,y+.411,.201,1.528,.041,.054,iron);
  for(let i=0;i<4;i++){
   const x=-1.671+i*.359;
   box(x,y-.252,.192,.044,.67,.05,steel);
   box(x,y,.281,.232,.257,.196,0x757b7c);
   h.wall(x,y+.121,.383,.154,.076,0xd5cfc0);
  }
 }
}

function thai(h,e){
 const {at,box,wall,awning}=h;
 const {apron,mass,buff,sash,display,door,legend,visit,planter,patio,umbrella,gardenTree}=e;
 const sand=0xffecd0,black=0x202226;
 apron(812.254,830.016,-13.561,-9.546);
 // The setback grows as the wall follows the slight angle of Pine Street.
 // Two separately capped raised panels break the flat shop parapet.
 const angle=-.099;
 at(817.259,-12.394,angle);
 mass(8.369,18.791,6.573,sand,buff,3.099,2.346);
 box(0,6.533,-9.385,8.462,.17,18.889,0x696868);
 box(0,6.549,-.124,8.36,.362,.372,sand,buff,2.346);
 for(const s of [-1,1]){
  box(2.038*s,6.819,-.105,3.69,.389,.332,sand,buff,2.346);
  box(2.038*s,7.147,-.095,3.796,.109,.478,0xc5b598);
  for(const t of [-1,1])sash(2.033*s+.561*t,4.145,.994,1.391,cream,.005,1,1,0x555f63);
  box(2.039*s,4.006,.057,2.426,.144,.311,0xe9dabe);
  box(2.039*s,5.625,.051,2.383,.151,.134,0xd1b086);
 }
 for(const x of [-4.024,-.452,2.259,4.004])box(x,-.117,-.052,.379,3.25,.339,sand,buff,2.346);
 display(-2.246,.149,.013,3.244,2.664,black,10,2,.483);
 display(.898,.149,.013,2.354,2.664,black,6,2,.483);
 door(3.129,.207,-.082,1.319,2.452,black,'glazing',.839);
 box(0,2.742,-.131,8.006,.361,.23,black);
 awning(0,2.601,8.319,null,black,null,1.269);
 legend('A M A Z I N G   T H A I',0,2.617,1.311,3.813,.229,'#202226','#f6dea4','600','Georgia');
 for(const x of [-2.8,0,2.8]){
  box(x,3.34,.36,.045,.045,.48,black);
  h.pole(x,3.2,.56,.12,.1,black,.035,8);
  h.pole(x,3.17,.56,.075,.028,0xffe4ad,.075,6);
 }
 // The Pine-side wall does not stop at the face of the awning.
 const west=h.xyz(-4.186,0,-9.395);
 at(west[0],west[2],angle-PI/2);
 thaiReturn(h,e,sand,black);
 for(const x of [814.537,817.374]){
  patio(x,-11.013,.136,0);
  umbrella(x,-11.013,.136,0xe1d3ac,1.112);
 }
 for(const x of [813.238,815.998,818.711,821.296])planter(x,-10.322,.433);
 // 262 is the garden and patio between the building and the drive.
 at();
 box(826.11,.031,-15.321,7.621,.468,10.629,0xb59c87,'masonry',1.511);
 for(const side of [-1,1]){
  box(826.119+side*3.763,.072,-15.342,.264,.634,10.636,0xb1ab9f,stone,3.291);
  box(826.119+side*3.763,.674,-15.342,.318,.123,10.736,0xd5cbbd);
 }
 box(826.107,.058,-10.112,7.629,.623,.283,0xa8a399,stone,3.214);
 box(826.107,.664,-10.086,7.828,.112,.377,0xd3c6b3);
 for(const x of [824.381,827.666]){
  for(const z of [-13.871,-17.09]){
   patio(x,z,.502);
   if(z>-16)umbrella(x,z,.503,0xe6d9bd,1.356);
  }
 }
 gardenTree(824.31,-11.147,5.085,.741);
 gardenTree(828.164,-11.162,5.829,.661);
 e.hedge(822.106,829.933,-20.422,1.464,1.085);
 visit('Amazing Thai','260',817.544,-12.315,7.837,[819.055,1.331,.115,.129]);
}

function wine(h,e){
 const {at,box,pole,wall}=h;
 const {face,turf,shell,pitched,sash,door,gable,legend,visit}=e;
 const slate=0xa14a3e;
 turf(829.956,850.148,-9.551,-36.417);
 // The forecourt is raised relative to the public pavement. The short
 // sloping drive sits between stone walls with a continuous coping.
 const t=.872;
 at();
 face([834.112,.129,-9.544],[840.934,.129,-9.544],[840.934,t,-16.715],[834.112,t,-16.715],0xb6b1ad,'asphalt',2.047,2.318);
 face([831.004,t,-16.708],[849.971,t,-16.708],[849.971,t,-23.778],[831.004,t,-23.778],0xaca5a0,'asphalt',5.951,2.294);
 for(const [a,b] of [[830.161,834.063],[841.006,849.866]]){
  const w=b-a;
  box((a+b)/2,.087,-13.539,w,.772,6.431,0xe6dda9,'grass',4.7);
  box((a+b)/2,.068,-10.335,w,.839,.357,0x9f968c,stone,2.88);
  box((a+b)/2,.872,-10.311,w+.083,.136,.444,0xd2c5b3);
  const u=a>836?a:b;
  box(u,.066,-13.509,.345,.832,6.468,0xa99b88,stone,2.866);
  box(u,.874,-13.497,.391,.124,6.511,0xcfc9b9);
  for(let j=0;j<Math.floor(w/.818);j++)h.plant(a+.52+j*.818,-11.193,1.232,.53,0x839358,5);
 }
 // Red and white exit disc at the mouth of the uphill drive.
 at(841.064,-10.391,-.179);
 pole(0,.92,0,.041,1.861,0x747575,.037,6);
 for(let i=0;i<14;i++){
  const p=j=>[.323*Math.cos(j*PI/7),2.632+.323*Math.sin(j*PI/7),.036];
  face([0,2.632,.036],p(i),p(i+1),[0,2.632,.036],0xb12730);
 }
 wall(0,2.569,.055,.516,.114,0xfbf8ed);
 // Roof ridge and chimney are prominent from Nassau. The lower red
 // entrance gable belongs to the shop, west of the neighboring porch.
 shell(835.736,849.925,-22.714,8.477,4.305,0xccc3af,stone,0,3.554);
 pitched(0,0,14.189,8.477,4.305,4.221,0xd5c8b5,stone,slate,cream);
 box(1.729,5.491,-4.316,.659,3.873,.814,0xb6a68b,stone,2.774);
 box(1.729,9.294,-4.316,.848,.177,.954,0xb0a594);
 for(const x of [-4.654,-.266]){
  for(const d of [-.83,.83])sash(x+d,1.521,1.537,1.992,cream,.016,3,4,0x51646c);
  box(x,1.349,.089,3.476,.157,.298,0xece3cf);
 }
 legend('NASSAU LIQUORS',-4.651,2.217,.151,2.971,.441,'#fbf9e8','#184a77','600','Arial');
 legend('GRAPE & GRAIN',-.264,2.22,.151,2.931,.439,'#285780','#fcf5df','600');
 for(const x of [-5.5,-3.8,-1.1,.6]){
  box(x,3.72,.28,.04,.04,.4,iron);
  pole(x,3.59,.45,.11,.09,iron,.03,8);
  pole(x,3.56,.45,.068,.025,0xffe4ad,.068,6);
 }
 box(4.173,.161,1.027,3.961,3.777,2.171,cream,'stucco',1.773);
 gable(4.171,2.148,4.09,2.564,3.937,2.282,cream,'stucco',slate,cream,.183);
 door(4.171,.943,2.187,1.42,2.427,0xf2eee4,'glazing',.773);
 for(const s of [-1,1]){
  box(4.171+s*.92,2.52,2.26,.11,.24,.13,iron);
  wall(4.171+s*.92,2.56,2.33,.065,.14,0xffe4ad);
 }
 for(const u of [2.897,5.445])sash(u,1.219,.663,2.211,cream,2.148,1,4);
 for(const u of [2.24,6.132])box(u,.862,2.207,.215,3.26,.256,cream);
 box(4.169,.871,2.398,4.075,.108,.643,0xc4bbaa);
 visit('Nassau Liquors Grape & Grain','264',843.142,-22.58,14.058,[840.132,.496,-.061,.115]);
}

function maple(h,e){
 const {at,box}=h;
 const {shell,apron,turf,lap,sash,door,gable,post,balusters,stair,face}=e;
 // Corner house. Its western bay and the front of the upper gallery are
 // seen from the raised drive. No unverified commercial label on this house.
 const taupe=0xb8ada2,shutter=0x793830,white=0xf3efe7;
 turf(850.018,865.421,-9.549,-32.804);
 apron(856.244,859.337,-11.82);
 shell(852.566,863.049,-13.377,9.245,7.103,taupe,lap,0,2.446);
 gable(0,-.029,10.483,9.216,7.103,4.038,taupe,lap,0x554a47,white,.198);
 box(-2.483,6.793,-6.281,.769,4.969,.822,0xd1a994,'redbrick',2.41);
 box(-2.483,11.691,-6.281,.893,.221,.985,0xa39a8b);
 for(const x of [-3.573,-1.316,1.316,3.573]){
  sash(x,4.642,1.013,1.608,white,.017,2,3,0x71828a,shutter);
  if(Math.abs(x)>2)sash(x,1.443,1.077,1.736,white,.017,2,3,0x71828a,shutter);
 }
 for(const x of [-.598,.598])sash(x,8.021,.892,1.261,white,.066,2,2);
 door(0,1.081,.142,1.246,2.477,white,'glazing',.686);
 for(const x of [-1.143,1.143])sash(x,1.343,.498,2.034,white,.091,1,4);
 // Roof and walls above the western porch turn down the Maple side.
 at(852.566,-17.999,-PI/2);
 for(const y of [1.407,4.632])for(const x of [-3.229,-.098,3.018])sash(x,y,1.077,1.624,white,.064,2,3,0x737f84,shutter);
 at(863.049,-17.999,PI/2);
 for(const y of [1.481,4.672])for(const x of [-3.125,.027,3.218])sash(x,y,1.077,1.624,white,0,2,3,0x737f84,shutter);
 gable(-1.508,.013,5.911,5.07,7.118,3.163,taupe,lap,0x594f4b,white,.131);
 sash(-1.508,7.813,.977,1.345,white,.051,2,2);
 // White two-story veranda, open where the stair meets the lower rail.
 at(856.723,-11.202);
 const left=-6.443,right=6.371;
 for(const [y,high] of [[1.027,2.927],[3.989,2.862]]){
  box(0,y-.237,-1.094,12.906,.23,2.379,white);
  for(const x of [left,-3.107,-.355,2.491,5.423,right])post(x,y,.023,high,white,.141);
  if(y<2){
   balusters(left,-.355,y,.023,white);
   balusters(2.491,right,y,.023,white);
  }else balusters(left,right,y,.023,white);
 }
 box(0,6.752,-1.156,13.191,.224,2.799,white);
 box(0,6.957,-1.156,13.304,.116,2.878,0x6d625b);
 face([-6.561,7.065,.203],[6.481,7.065,.203],[6.481,7.582,-2.419],[-6.561,7.582,-2.419],0x76695d);
 stair(1.063,1.54,.135,5,2.787,.294,.178);
 at(850.281,-16.939,-PI/2);
 for(const [y,high] of [[1.027,2.927],[3.989,2.862]]){
  box(-1.131,y-.235,-1.132,9.174,.229,2.524,white);
  for(const x of [-5.614,-2.72,.174,3.068])post(x,y,0,high,white,.144);
  balusters(-5.647,5.744,y,0,white);
 }
 box(-1.102,6.677,-1.105,9.393,.203,2.691,white);
 face([-5.859,6.878,.217],[3.716,6.878,.217],[3.716,7.805,-2.762],[-5.859,7.805,-2.762],0x6b5f5a);
 at();
 box(856.724,.083,-12.329,12.921,.748,2.291,0xb1a89b,'concrete',1.79);
 box(851.375,.083,-17.999,2.31,.748,9.194,0xaba598,'concrete',1.777);
 e.hedge(850.086,856.088,-10.491,.722,.839);
 e.hedge(859.531,863.113,-10.488,.742,.833);
}
