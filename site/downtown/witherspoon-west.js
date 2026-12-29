import {witherspoonPub} from './witherspoon-pub.js';

// Looking west, façade x increases northward. Stations are distances
// from Nassau along negative Z. The mixed material, bay counts and
// storefront names are tied to the dated views in evidence/witherspoon.md.
const {PI,cos,sin,hypot,ceil,atan2}=Math;
const white=0xf7f3e9,cream=0xece3cf,iron=0x2c3030,grey=0x807f78,
 ash=0xc6bca9,slate=0x465258,green=0x29443d,brick=0xf7cebb;
const both=[-1,1],serif='bold 87px Georgia',plain='500 88px Arial';

function shell(g,a,b,x,height,tint,key='brickwork',back=-40.9,y=3.64){
 const {at,box,solids,floor}=g,depth=x-back;
 at(x,0,PI/2);
 const v=(a+b)/2,w=b-a;
 box(v,0,-(depth+.86)/2,w,y,depth-.86,tint,key,2.3);
 box(v,y,-depth/2,w,height-y,depth,tint,key,2.3);
 for(const u of [a+.064,b-.064])box(u,.023,-.417,.128,y,.887,tint,key,2.32);
 box(v,height-.044,-depth/2,w+.081,.105,depth+.085,grey);
 floor(v,.149,-.36,w,1.059,ash,'concrete',w/2.7,.39);
 solids.push([back,-b,x,-a])
}

function store(g,name,n,l,r,entry,frame,what,opts={}){
 const {display,entry:door,addShop,box}=g;
 const {w=1.52,h=3.086,bottom=.53,rail=2.41,plinth=frame,flare=.18,trim=0}=opts;
 const glass={bottom,rail,glass:what,plinth,panes:opts.panes};
 if(entry-w/2>l+.23)display(l,entry-w/2,h,frame,glass);
 if(entry+w/2<r-.23)display(entry+w/2,r,h,frame,glass);
 door(entry,w,h,frame,{flare,doors:w>2.05?2:1,glass:what,transom:rail});
 for(const a of [l,r])box(a,.152,.054,.117,h-.146,.19,trim||frame);
 if(name)addShop(name,typeof n==='string'?n:n+' Witherspoon St',l,r)
}

function lower(g){
 const {at,box,wall,pole,quad,xyz,text,arch,sash,cornice,awning,stroke}=g;
 // The adjoining stepped office and portico are in nassau-ninety.js.
 // 14. A pair of dark canopies over vermilion frames and cream siding.
 const scarlet=0xb82925;
 shell(g,56,66.9,-8.67,10.098,0xf8e4bf,'stucco',-34.52);
 for(let i=0;i<23;i++)wall(61.45,3.71+.268*i,.005,10.871,.011,0xc1b499);
 for(const y of [4.342,7.268])for(const x of [57.43,60.39,62.55,65.528]){
  sash(x,y,1.018,1.637,{shutters:0xc7c8bd,frame:white,rows:2,cols:1,blind:x<60?.27:.1})
 }
 for(let i=0;i<6;i++)for(const d of both)box(56.372+i*2.039+.135*d,9.551,.173,.086,.41,.488,slate);
 cornice(56,66.9,9.934,slate,.52);
 store(g,'Small World Coffee',14,56.165,66.706,61.25,scarlet,'espresso',{w:1.94,rail:2.362});
 box(61.45,3.062,.041,10.851,.589,.22,iron);
 for(const d of both){
  const x=61.448+d*2.687;
  awning(x,5.28,2.711,0x332f32,{reach:1.354,rise:.611,valance:.253});
  text('small world coffee.',x,2.719,1.393,3.882,.234,white,plain);
  box(x,3.58,.143,5.402,.079,.314,scarlet);
  // Gooseneck awning lamps above Small World Coffee
  for(const o of [-1.45,1.45]){
   box(x+o,3.72,.30,.04,.04,.44,iron);
   pole(x+o,3.59,.50,.09,.12,iron,.038,7);
   g.floor(x+o,3.585,.50,.10,-.10,0xfff0cc)
  }
 }
 // A narrow older brick bay. The top three windows have rounded heads.
 shell(g,66.908,72.535,-8.616,9.84,0xdeb398,'brickwork');
 const brown=0x62483b;
 store(g,'',null,68.309,72.212,70.27,cream,'gallery',{w:2.108});
 g.entry(67.548,1.168,2.621,cream,{flare:.063,panel:1.913});
 arch(67.548,2.56,.166,.5,cream,{rays:4});
 cornice(66.96,72.513,3.413,white,.399,21);
 for(let j=0;j<3;j++){
  const x=68.313+1.486*j;
  sash(x,4.027,1.286,1.975,{frame:brown,rows:2,cols:1,blind:.26});
  sash(x,6.955,1.082,1.785,{frame:brown,rows:2,cols:1,blind:.38});
  arch(x,8.676,.128,.612,0xb67452,{width:.17,fill:0x453e36,depth:.084})
 }
 box(69.724,6.345,.029,5.638,.123,.263,0x9d7355);
 cornice(66.92,72.49,9.602,0x81543e);
 // 16, shallow green dormer roof and the black sign above a flat blind.
 shell(g,72.54,81.05,-8.55,9.678,0xe6d8c1,'stucco',-21.19);
 store(g,'Chez Alice','14–16 Witherspoon St',72.764,80.819,74.01,iron,'bakery',{plinth:0x865344});
 awning(76.783,8.142,2.616,0xd5cfc0,{rise:.543,valance:.438,reach:.444});
 box(76.79,3.208,.118,8.443,.219,.56,iron);
 box(76.79,3.41,.198,4.04,.75,.08,0xbcb8ad);
 box(76.79,3.441,.206,3.936,.694,.088,0x333131);
 // Twin gooseneck lamps above Chez Alice plaque
 for(const lx of [75.65,77.93]){
  box(lx,4.22,.28,.04,.04,.38,iron);
  pole(lx,4.10,.46,.085,.11,iron,.035,7);
  g.floor(lx,4.095,.46,.09,-.09,0xfff0cc)
 }
 text('CHEZ   ALICE',76.79,3.656,.266,3.629,.381,white,serif);
 for(let i=0;i<4;i++)for(const y of [4.392,7.194])sash(73.579+i*2.172,y,1.013,1.695,{rows:2,cols:1});
 g.pitched(72.58,81,9.64,12.079,12.26,0x59654b,{ridge:-3.827});
 cornice(72.52,81.056,9.382,white,.442,41);
 for(let j=0;j<3;j++){
  const x=74.161+j*2.632;
  box(x,9.822,-1.944,1.465,1.542,2.645,white);
  sash(x,9.985,.944,1.12,{z:-.608,cols:2,rows:3});
  const p=(u,y)=>xyz(x+u,y,-.58);
  quad(p(-.791,11.341),p(.791,11.341),p(0,11.907),p(0,11.907),cream);
  for(const d of both){
   stroke(x+d*.928,11.294,x,11.914,-.538,.128,white);
   quad(p(d*.916,11.318),p(0,11.932),xyz(x,11.932,-3.72),xyz(x+d*.918,11.318,-3.72),slate)
  }
 }
 at(-8.734,0,PI/2);
 for(let i=0;i<16;i++)box(81.117+.13*i,.143,0,.102,1.826,.071,white);
 for(const y of [.336,1.664])box(82.096,y,-.052,2.081,.108,.062,cream);
 g.solids.push([-8.823,-83.17,-8.673,-81.04]);
 at()
}

function shops(g){
 const {at,box,wall,text,sash,cornice,awning,stroke}=g;
 shell(g,83.16,95.37,-8.401,7.417,brick);
 for(const [x,n] of [[85.573,3],[89.294,2],[92.995,3]]){
  for(let j=0;j<n;j++)sash(x+(j-(n-1)/2)*.836,4.858,.745,1.56,{rows:3,cols:1});
  for(const d of both)box(x+d*(n*.422+.245),4.801,.125,.439,1.676,.075,white)
 }
 cornice(83.16,95.343,7.104,cream);
 store(g,'Jules Thin Crust',18,83.35,89.019,85.988,white,'counter');
 awning(86.18,5.58,2.678,0xbd393e,{valance:.293});
 text('JULES THIN CRUST',86.18,2.718,1.178,4.68,.235,white,plain);
 store(g,'Mamoun’s Falafel',20,89.087,95.134,94.137,0x473e35,'grill',{w:1.392,trim:white});
 awning(91.946,5.469,2.473,0x5e3934,{valance:.241,reach:1.327});
 text('MIDDLE EASTERN CUISINE',93.406,2.503,1.366,2.285,.131,white);
 box(91.987,3.572,.088,3.268,.707,.175,0x52362b);
 wall(91.987,3.622,.19,3.12,.606,0xe6ce9d);
 text('MAMOUN’S FALAFEL',91.987,3.739,.211,2.979,.38,0x633a2a,serif);

 // The return above Olive’s is a lower link to the five-bay red block.
 shell(g,95.37,99.40,-8.147,4.082,white,'stucco',-40.87,3.421);
 shell(g,99.404,110.91,-8.144,10.835,0xffdad1,'redbrick');
 for(let i=0;i<5;i++)for(const y of [4.329,7.825]){
  sash(100.56+i*2.302,y,1.066,1.788,{rows:2,cols:1,blind:(i+y)%1*.44})
 }
 cornice(99.45,110.91,10.461,white,.453,57);
 cornice(95.421,110.866,3.554,white,.529,41);
 store(g,'Olives',22,95.521,105.33,100.187,0xd5d5d1,'grocery',{plinth:0x676b6e,bottom:.458});
 for(const x of [97.761,102.99]){
  awning(x,4.118,2.714,0x323138,{reach:.657,valance:.319,rise:.443});
  text('olives',x,2.74,.702,1.21,.294,0xc9b9ee,plain)
 }
 store(g,'Mandalay Trading Co.',26,105.406,110.727,107.221,cream,'clothing',{bottom:.421,plinth:0xb7c9ac,panes:1});
 // Keep one broad, unbroken corner display. The pale green board sits
 // above it on the fascia, clear of both the door and glazing bars.
 box(109.026,3.054,.252,3.361,.716,.592,0xb39254);
 wall(109.026,3.091,.555,3.271,.636,0xc4cfb2);
 text('MANDALAY',109.026,3.239,.569,2.826,.338,0x65512f,serif);
 for(const d of both){
  const a=108.996+d*.794;
  box(a,.157,.924,.037,1.476,.051,iron);
  box(a,.167,.912,.062,.089,.848,iron)
 }
 box(108.995,1.591,.92,1.783,.057,.051,iron);
 for(let i=0;i<10;i++){
  const x=108.334+.145*i;
  stroke(x-.049,1.403,x+.048,1.592,.925,.025,iron);
  const y=.514+.077*(i%3),color=[0xc56458,0xe4d8bc,0x879c84,0x6995a1][i%4];
  // Shoulders, sleeves and flared hems on the temporary rail.
  const edge=[[.034,1.436],[.215,1.369],[.354,1.125],[.246,1.064],[.187,1.18],[.258,y]];
  const p=(s,d,j)=>g.xyz(x+.047*s+.031*(1.4-edge[j][1])*sin(i),edge[j][1],.931+d*edge[j][0]);
  for(const d of both){
   for(let j=0;j<5;j++)g.quad(p(-1,d,j),p(1,d,j),p(1,d,j+1),p(-1,d,j+1),color);
   for(const s of both)g.quad(p(s,d,1),p(s,d,2),p(s,d,3),p(s,d,4),color);
   for(const [a,b] of [[0,1],[1,4],[4,5]])g.quad(p(d,-1,a),p(d,1,a),p(d,1,b),p(d,-1,b),color)
  }
  for(const j of [0,5])g.quad(p(-1,-1,j),p(1,-1,j),p(1,1,j),p(-1,1,j),color)
 }
 g.solids.push([-7.53,-109.91,-6.936,-108.123]);
 at()
}

// The path has a narrow open-air reach and then passes under the upper
// storeys at Palmer Square East. OSM ways 966570594 and 1328149124 give the
// alignment, adjusted to pass between the two surveyed Inn jambs.
function passage(g){
 const {at,box,pole,wall,floor,solids,walks,sash,quad}=g;
 at();
 const route=[[-57.576,-114.399,4.018],[-40.954,-114.399,4.018],
              [-37.16,-112.481,2.709],[-25.882,-112.471,2.727],
              [-8,-112.193,2.866],[-3.3,-112.16,2.861]];
 for(let i=1;i<route.length;i++){
  const [x,z,w]=route[i-1],[u,v,b]=route[i];
  const a=Math.min(z-w/2,v-b/2),c=Math.max(z+w/2,v+b/2);
  walks.push([x,a+.151,u,c-.151]);
  // Gray sidewalk setts cross the mouth. Start the warmer paving level
  // with the shop corners, leaving the existing walk and curb intact.
  if(i===route.length-1)continue;
  box((x+u)/2,0,(a+c)/2,u-x+.026,.142,c-a,ash);
  const depth=c-a+.579;
  floor((x+u)/2,.151+i*.0009,(a+c)/2,u-x+.025,depth,0xc6b7a6,'masonry',(u-x)/2.782,depth/2.524)
 }
 // The masonry across the short covered section remains above the walk.
 box(-48.8,3.614,-114.425,15.80,1.132,4.05,0xf5daba,'brickwork',2.61);
 for(const x of [-55.02,-51.12,-46.79,-42.41]){
  box(x,3.536,-114.394,.207,.106,1.012,0x61594b);
  floor(x,3.532,-114.394,.15,-.91,0xfff3ca)
 }
 eastArch(g);
 // Temper the monotony of the long shop returns. The patio itself is
 // outside the path. No passable door is inferred for rear shops.
 // Leave the turn through the east arch clear on both diagonals.
 const left=-40.905,right=-36.655,a=-115.986,b=-113.919;
 quad([left,.002,a],[right,.002,b],[right,3.421,b],[left,3.421,a],0xe1bca3,'brickwork',2.02,1.44);
 quad([left,3.421,a],[right,3.421,b],[right,3.421,-124.81],[left,3.421,-124.81],grey);
 for(let i=0;i<13;i++){
  const x=left+(right-left)*i/13;
  solids.push([x,-124.806,x+(right-left)/13,a+(b-a)*i/13])
 }
 at(right,b);
 box(5.35,0,-5.49,10.7,3.421,10.972,0xe1bca3,'brickwork',2.38);
 solids.push([right,-124.806,-25.957,b]);
 for(const x of [1.527,4.161,6.781]){
  g.display(x-1.1,x+1.1,2.864,green,{glass:'restaurant',panes:3,rows:2});
  box(x,2.869,.226,2.705,.251,.609,green)
 }
 for(const u of [9.412]){
  box(u,.154,.162,1.13,2.293,.149,slate);
  wall(u,.956,.241,.929,1.151,0x485448,'glazing')
 }
 // The low bench sits against the painted portion of the south return.
 at(-8.21,-110.903,PI);
 wall(16.493,.127,.026,32.408,3.467,white,'Pale painted brick',17.453,1.864);
 box(11.992,.535,.182,2.375,.062,.321,0x695c4a);
 for(const d of both)box(11.992+d*.941,.15,.194,.071,.396,.253,iron);
 solids.push([-21.389,-111.249,-19.018,-110.935]);
 for(let i=0;i<8;i++){
  const x=2.19+i*4.017;
  for(const y of [4.433,7.724])sash(x,y,1.195,1.668,{cols:2,rows:2,blind:.43});
  if(i===3||i===6){
   box(x,.127,.061,1.187,2.336,.127,green);
   wall(x,.919,.139,.887,1.212,0x464843,'glazing')
  }
 }
 // Strings supported on the facing masonry above head level.
 at();
 for(let i=0;i<5;i++){
  // The last runs meet a lower wall, then its diagonal by the arch.
  const u=-9.362-i*5.883,x=i===2?-25.72:u-4.906;
  const end=i<3?-114.106:b-.009+Math.max(0,(right-x)/(right-left))*(a-b);
  const pos=(k,dy=0,dz=0)=>[u+(x-u)*k/11,3.927-(i<3?0:.578)*k/11-.0066*k*(11-k)+dy,
    -110.899+(end+110.899)*k/11+dz];
  for(let j=0;j<11;j++){
   quad(pos(j),pos(j+1),pos(j+1,.023),pos(j,.023),iron);
   quad(pos(j),pos(j+1),pos(j+1,0,.024),pos(j,0,.024),iron);
   if(!(j%2))pole(...pos(j+.5,-.121),.043,.134,0xffeaba,.032,5)
  }
 }
 passagePlanters(g)
}

// The brick arch frames the turn into the covered part of the passage.
// Close the daylight gap between the bent lintel and the flat ceiling,
// including the underside seen on the return walk.
function eastArch({at,box,wall,quad,xyz,arch}){
 at(-40.941,-114.416,PI/2);
 const plaster=0xeee5cf,finish='Limewashed stucco';
 wall(-.741,3.607,.059,5.545,10.889,plaster,finish,2.611,5.01);
 wall(-2.548,.103,.057,1.931,3.512,plaster,finish,.924,1.58);
 for(const d of both){
  box(d*1.823,.131,-.128,.418,3.493,.377,plaster,finish,2.57);
  box(1.807*d,2.627,-.142,.508,.155,.503,cream)
 }
 const r=1.641,steps=36;
 arch(0,2.782,.104,r,0xb67256,{rise:.526,width:.191,fill:0,depth:.423,steps});
 for(let i=0;i<steps;i++){
  const point=(j,z,top,t=0)=>xyz((r+t)*cos(j*PI/steps),top?3.623:2.782+(.526+t)*sin(j*PI/steps),z);
  const joint=(d,t)=>point(i+d,.108,false,t);
  if(i)quad(joint(-.061,0),joint(.061,0),joint(.061,.191),joint(-.061,.191),ash);
  for(const z of [.063,-.318])
   quad(point(i,z),point(i+1,z),point(i+1,z,true),point(i,z,true),plaster,finish,.168,.328)
 }
}

// Tapered potted evergreens beside the shop returns. Keep the walk
// between them clear and avoid shifting the planting on other blocks.
function passagePlanters({at,pole,trunks,quad}){
 at();
 for(const [x,z,h] of [[-8.011,-111.154,1.76],[-7.789,-113.846,1.93],[-17.579,-113.728,1.237]]){
  pole(x,.151,z,.157,.449,iron,.214,10);
  pole(x,.551,z,.223,.075,slate,.223,10);
  pole(x,.618,z,.132,h-.676,0x344931,.021,7);
  for(let i=0;i<16;i++){
   const a=i*2.4,t=(i%5)*.155,r=.254-t*.148;
   const pt=(s,y)=>[x+s*r*cos(a),.541+y*(h-.541),z+s*r*sin(a)];
   quad(pt(-1,t),pt(1,t),pt(.69,t+.37),pt(-.69,t+.37),i%2?0x627649:0x4f6c43,'leaves'+(i%4))
  }
  trunks.push([x,z,.222])
 }
}

function spring(g){
 const {at,box,wall,cornice,awning,text,sash,entry}=g;
 witherspoonPub(g);

 // The short storefront with a recessed side door separates the pub
 // from the pair of attic boxes and black steel fire escape at Spring.
 shell(g,124.776,130,-7.29,4.681,0xb9b19d,'stucco',-40.9,3.237);
 store(g,'Purinsu Ramen',32,124.963,129.78,128.989,iron,'diner',{w:1.302,plinth:white});
 for(let i=0;i<6;i++)box(124.843+i*1.011,3.441,.081,.092,1.26,.144,iron);
 for(const y of [3.523,4.573])box(127.401,y,.094,5.221,.122,.336,iron);
 box(127.403,2.627,.186,5.046,.569,.416,iron);
 text('PURINSU  RAMEN',127.41,2.741,.412,4.096,.322,white,plain);
 shell(g,130,146.411,-7.023,7.473,0xead8b7,'stucco',-34.372,3.53);
 const bag=0x254533;
 store(g,'O’Bagel',34,130.157,139.423,134.768,iron,'vacant',{w:2.363,plinth:cream});
 for(let j=0;j<2;j++){
  const u=[131.896,137.706][j];
  wall(u,.584,.168,3.324,1.994,0xe9e8e3);
  for(const [i,a] of (j?['JERSEY’S','FAVORITE','BAGEL']:['O’BAGEL','IS COMING TO','PRINCETON']).entries())
   text(a,u,1.914-.423*i,.188,2.216+.056*a.length,.371,bag,'bold 94px Arial')
 }
 awning(134.707,9.414,2.716,iron,{valance:.258,reach:.973,rise:.553});
 entry(140.059,1.073,2.89,slate,{flare:.071,panel:1.48});
 store(g,'Dvaraka Indian Cuisine',36,140.684,146.202,141.642,slate,'restaurant');
 awning(143.468,5.411,2.558,0xc45e30,{reach:1.025,valance:.359});
 text('DVARAKA',143.559,2.586,1.067,2.683,.295,cream,serif);
 text('Indian Cuisine',144.311,1.335,.153,2.285,.244,white,plain);
 box(138.131,3.396,.096,16.401,.183,.421,0x575044);
 cornice(130,146.414,7.216,white,.636,26);
 for(let i=0;i<6;i++)sash(131.61+2.628*i,4.558,.934,1.542,{rows:2,cols:1,blind:.296});
 for(const d of both){
  const u=138.237+d*3.132;
  box(u,7.293,-1.863,2.488,1.904,3.672,0x58534f);
  sash(u,7.461,1.915,1.643,{rows:2,cols:2});
  box(u,9.144,-1.7,2.972,.162,4.132,white);
  box(u,7.19,.384,1.25,.135,.977,iron);
  for(let j=0;j<=6;j++)box(u-.612+.204*j,7.287,.836,.028,.837,.033,iron);
  box(u,8.08,.834,1.269,.048,.059,iron);
  for(let j=0;j<=14;j++){
   const x=u-d*j*.132,y=7.117-j*.205;
   box(x,y,.592,.153,.049,.685,iron);
   for(const h of [.267,.918])g.stroke(x,y,x-d*.152,y-.233,h,.066,iron)
  }
 }
 box(138.229,4.221,.421,4.51,.123,1.126,iron);
 for(let j=0;j<21;j++)box(135.992+.223*j,4.327,1.026,.027,.915,.036,iron);
 box(138.229,5.251,1.028,4.532,.055,.055,iron);
 at()
}


// The existing floor plans show three single doors grouped at the center.
// Use the plan proportions within the established lot line, local +X north.
function paper(g){
 const {at,box,wall,quad,xyz,entry,display,text,stroke,arch,solids}=g;
 const stone=0xe4d7bf,brass=0xbf9b60,umber=0x493c2e;
 at(-6.64,-154.034,PI/2);
 box(0,0,-10.195,15.231,4.126,19.49,stone);
 box(0,3.175,-.298,15.231,.952,.589,stone);
 box(0,4.109,.103,15.253,.107,.396,cream);
 solids.push([-26.58,-161.65,-6.64,-146.419]);
 for(const d of both){
  const x=d*4.739,u=d*2.113;
  for(const [a,w] of [[1.121,.887],[7.198,.834]]){
   box(d*a,.143,-.186,w,3.052,.593,stone);
   for(let i=1;i<6;i++)wall(d*a,.152+.509*i,.114,w,.012,0xb8a892)
  }
  // Black marble ends at the storefront jamb, clear of all three doors.
  display(x-2.07,x+2.07,3.194,brass,{bottom:.679,rail:2.519,panes:3,
    glass:d<0?'vacant':'gallery',plinth:iron});
  box(x,.15,.131,4.115,.48,.128,0x252728);
  for(let j=-2;j<=2;j++){
   const a=x+j*.743+.164*sin(x*j+1.6);
   let u=a;
   for(let i=0;i<6;i++){
    const v=u+.053*cos(i*4.31+a)+.092*sin(4.37*a),y=.154+i*.078;
    stroke(u,y,v,y+.078,.199,.006+.005*cos(a+i*1.634)**2,i%3?grey:ash);
    if(i===2)stroke(u,y,u-.175,y+.127,.199,.004,grey);
    u=v
   }
  }
  if(d<0)for(let j=-1;j<=1;j++)wall(x+j*1.317,.696,.124,1.267,1.81,0xbcb7a9,'lite');
  entry(u,1.121,3.192,d<0?cream:brass,{z:-.084,flare:.039,transom:2.517,panel:.317});
  if(d<0){
   wall(u,.256,.023,.923,2.22,0xcac2b4);
   box(u,2.581,.136,.866,.431,.334,ash);
   for(let i=0;i<6;i++)wall(u,2.641+i*.051,.306,.731,.022,grey)
  }else{
   wall(u,2.609,.108,.994,.472,0x999995);
   // Rolled fabric and a small pink mark between the two lines of lettering.
   box(4.179,3.107,.19,5.461,.172,.296,0x304e3d);
   box(4.177,3.086,.28,5.463,.044,.178,green);
   text('PAPER',x,1.978,.123,1.117,.193,white,serif);
   text('SOURCE',x,1.567,.123,1.166,.19,white,serif);
   for(let j=0;j<7;j++){
    const a=j*PI*2/7;
    stroke(x,1.87,x+.084*cos(a),1.87+.084*sin(a),.125,.049,0xe48b9a)
   }
  }
 }
 // A separate passage to the upper floors, recessed behind a stone arch.
 entry(0,1.368,2.682,umber,{z:-.331,flare:.142,transom:0,panel:.47,tint:0x766357});
 box(0,2.639,-.201,1.755,.926,.456,stone);
 arch(0,2.661,.209,.603,stone,{rise:.695,width:.14,depth:.173,fill:0x36322a,rays:7});
 box(0,2.589,.193,1.339,.092,.152,brass);
 for(const d of both){
  box(d*.748,.147,.148,.236,2.488,.25,stone);
  box(d*.754,2.586,.184,.352,.128,.358,cream)
 }
 box(0,3.488,.129,2.685,.162,.516,cream);
 const apex=xyz(0,4.185,.289);
 quad(xyz(-1.305,3.643,.289),xyz(1.305,3.643,.289),apex,apex,stone);
 for(const d of both){
  const x=d*1.377;
  quad(xyz(x,3.621,.405),xyz(0,4.208,.405),xyz(0,4.208,.05),xyz(x,3.621,.05),cream);
  stroke(x,3.621,0,4.208,.409,.096,cream);
  stroke(d*1.061,3.651,0,4.113,.307,.033,0xb5a381)
 }
 g.addShop('Paper Source','42 Witherspoon St',1.548,6.809);
 // Look back along the same sidewalk, clear of the tree and parking post.
 g.directory.at(-1).view=[-2.055,-160.876,2.089,.168];
 paperUpper(g,stone,umber)
}

// The two upper floors have light courts above both party walls. A1.02
// shows two single sashes each side of a paired opening with three columns.
function paperUpper(g,stone,umber){
 const {at,box,wall,quad,xyz,arch,sash,pole,cornice}=g;
 const buff=0xffefd1;
 function wing(x,z,w,d,over=0){
  box(x,4.126,z,w,7.635,d,buff,'brickwork',2.3);
  box(x,11.757,z+over/2,w+.037,.081,d+.036+over,grey)
 }
 wing(0,-2.294,15.231,3.992,.309);
 wing(0,-9.942,11.394,11.304);
 wing(0,-17.767,15.231,4.346);
 for(const d of both){
  box(d*4.374,4.125,-.155,6.483,7.637,.315,buff,'brickwork',2.3)
 }
 box(0,9.984,-.142,2.28,1.779,.352,buff,'brickwork',2.3);
 function diamond(x,z,r){
  const p=(a,b,f)=>xyz(x+a,7.125+b,z+f);
  for(const [w,t,c] of [[r,0,0xb09166],[r*.81,.006,cream],[r*.56,.012,0xac8054]])
   quad(p(-w,0,t),p(0,-w,t),p(w,0,t),p(0,w,t),c)
 }
 for(const d of both){
  const band=d*5.932;
  box(band,4.199,.04,1.646,6.042,.132,stone);
  diamond(band,.121,.331);
  for(const y of [4.539,7.697]){
   for(const u of [d*2.862,band]){
    sash(u,y,1.012,2.047,{z:u===band?.104:0,rows:2,cols:1,
      frame:white,blind:.096+.252*(.5+.5*sin(u+3.36*y)),sill:stone})
   }
   sash(d*.418,y-.085,.664,2.127,{rows:2,cols:1,z:-.292,frame:cream,sill:stone})
  }
  box(d*1.029,4.198,-.037,.214,6.055,.617,stone);
  diamond(d*.416,.271,.207)
 }
 for(const y of [4.242,7.433]){
  box(0,y-.116,.018,2.336,.186,.667,cream);
  box(0,y+2.421,.019,2.338,.166,.648,stone);
  for(const u of [-.611,0,.611]){
   pole(u,y+.161,.187,.116,2.173,cream,.094,10);
   for(const b of [y+.053,y+2.302]){
    box(u,b,.185,.308,.077,.302,stone);
    pole(u,b+.074,.185,.159,.077,cream,.134)
   }
  }
 }
 box(0,6.814,-.015,2.069,.62,.563,stone);
 box(0,10.323,.096,15.242,.113,.267,stone);
 function checker(x,n){
  for(let j=-n;j<=n;j++)for(let k=0;k<3;k++)
   wall(x+j*.185,10.646+k*.194,.051,.181,.189,(j+k)%2?0xc79b6e:0xf2ddbb)
 }
 function panel(x,n){
  box(x,9.995,.119,n*.397+.09,.321,.219,stone);
  for(let i=0;i<n;i++)arch(x+(i-(n-1)/2)*.397,10.087,x?.287:.396,.151,cream,
   {rise:.154,width:.032,fill:0x947553,depth:.042,steps:7});
  checker(x,n)
 }
 for(const x of [-5.932,0,5.932])panel(x,x?4:5);
 cornice(-7.616,7.605,11.444,cream,.391,41);
 // The two blind panels above the salon are on the projecting ends,
 // clear of the pale inset wall and its window groups.
 at(-6.64,-161.651,PI);
 for(const x of [2.143,17.762]){
  box(x,4.231,.043,1.688,6.012,.114,stone);
  box(x,10.323,.096,4.336,.113,.267,stone);
  box(x,11.566,.066,4.341,.147,.256,cream);
  panel(x,4)
 }
 at(-10.93,-159.731,PI);
 wall(5.652,4.132,.012,11.303,7.612,stone);
 box(5.652,10.323,.096,11.302,.113,.267,stone);
 box(5.652,11.566,.066,11.302,.147,.256,cream);
 checker(5.652,5);
 for(const d of both){
  at(-10.93,-154.034-d*5.697,d>0?PI:0);
  const groups=[1.492,2.608,8.716,9.817];
  if(d>0)groups.push(5.652);
  for(const x of groups)for(const y of [4.539,7.697])
   sash(d*x,y,.902,2.047,{rows:2,cols:1,frame:umber,sill:stone})
 }
 at()
}

// One raised window on Witherspoon, five on Hulfish. The low frosted
// panes belong to the basement, below the heavy projecting stone sill.
function salon(g){
 const {at,box,wall,display,solids}=g;
 const clay=0xc89680,steel=0x424141;
 function windowBay(x,frosted){
  display(x-1.512,x+1.512,3.956,iron,{glass:'salon',panes:2,bottom:1.403,rail:3.427,plinth:steel});
  wall(x,.342,.146,2.844,.857,0xced5d1,'lite');
  if(frosted)for(const d of both)wall(x+d*.729,1.436,.113,1.398,.651,0xe7e8dd,'lite');
  box(x,1.273,.163,3.185,.19,.307,grey)
 }
 at(-6.35,0,PI/2);
 box(163.54,0,-10.117,3.781,4.843,20.234,clay,'redbrick',2.61);
 box(167.941,0,-11.289,5.037,4.841,17.908,clay,'redbrick',2.61);
 box(163.55,4.109,.038,3.928,.761,.297,steel);
 box(163.538,4.831,-9.902,4.099,.097,20.512,iron);
 windowBay(163.53,true);
 solids.push([-26.57,-165.42,-6.35,-161.65],[-26.58,-170.45,-8.68,-165.42]);
 at(-8.679,-170.464,PI);
 for(let j=0;j<5;j++){
  const x=1.836+3.479*j;
  windowBay(x,j===0||j===4);
  box(x-1.702,.056,.108,.362,4.071,.353,clay,'redbrick',2.63)
 }
 box(9.063,4.108,.095,18.427,.764,.346,steel);
 box(9.032,4.833,-2.403,18.434,.096,5.381,iron);
 // The flag hangs inside the first bay, above the privacy band.
 for(const [j,c] of [0x9f4689,0x4f5995,0x398b65,0xf4c349,0xda682e,0xb03233].entries())
  wall(1.836,2.402+j*.134,.116,1.352,.134,c);
 g.quad(g.xyz(1.183,2.724,.117),g.xyz(1.338,2.804,.117),
        g.xyz(1.183,2.884,.117),g.xyz(1.183,2.884,.117),white);
 for(const [j,c] of [0x262629,0x805237,0x82c1d5,0xf1afc3,white].entries())
  for(const d of both)g.stroke(1.185,2.804+d*(.388-j*.063),1.598-j*.069,2.804,.118+j*.002,.057,c);
 salonEntry(g)
}

// Stair and canopy are on the Witherspoon face. CASA AZIZ is read
// across the steps, while the building name faces the road.
function salonEntry(g){
 const {at,box,wall,text,picture,stroke,floor,solids}=g;
 at(-8.68,-166.922,PI/2);
 box(.994,4.107,1.198,5.154,.765,2.641,0x424141);
 box(.994,4.831,1.225,5.176,.095,2.736,iron);
 wall(0,1.307,.028,2.607,2.416,white);
 for(const d of both){
  picture(d*.899,1.481,.061,.689,2.144,0xd5ded8,'glazing',0,.819,d<0?0:.713,d<0?.287:1);
  box(d*.515,1.317,.092,.067,2.376,.091,cream)
 }
 picture(0,1.486,.062,.914,2.148,0xf1f2e4,'glazing',0,.824,.287,.713);
 box(.384,2.013,.174,.035,.402,.076,iron);
 for(let j=0;j<11;j++){
  const a=j*.16-.88,b=a+.16;
  stroke(.14+.31*sin(a),2.317+.45*cos(a),.14+.31*sin(b),2.317+.45*cos(b),.082,.019,white)
 }
 for(let i=0;i<8;i++){
  const y=.152+(i+1)*.145,z=2.187-.235*i;
  box(0,.143,z,2.656,y-.159,.237,0x726c65,'concrete',1.42);
  box(0,y-.043,z+.012,2.693,.043,.268,0x595650)
 }
 box(0,.152,.225,2.682,1.16,.458,0x6e6860,'concrete',1.37);
 for(const x of [-1.276,1.276]){
  for(let i=0;i<8;i++)box(x,.254+.145*i,2.156-.235*i,.041,.974,.041,iron);
  depthRail(g,x,1.177,2.233,2.249,.489,.06,iron);
  box(x,2.22,.289,.06,.061,.453,iron)
 }
 solids.push([-8.715,-168.284,-6.357,-165.549]);
 // Shared transparent material from the Nassau shelters leaves the
 // canopy rafters visible both from the walk and through the top.
 floor(.337,3.897,1.475,3.531,2.945,white,'shelter glass');
 for(const z of [.092,2.936])box(.339,3.769,z,3.612,.153,.091,iron);
 for(let j=0;j<6;j++)box(-1.412+j*.699,3.751,1.493,.059,.141,2.854,iron);
 for(const x of [-1.329,1.984])depthRail(g,x,3.912,2.847,4.138,.058,.036,iron);
 for(const [i,str] of ['THE','HULFISH','BUILDING'].entries())
  text(str,2.247,3.228-i*.285,.045,i?1.367:.607,.208,cream,serif);
 box(2.172,1.226,.084,.281,.344,.172,0x923f34);
 for(const d of both)box(2.174+d*.084,1.314,.194,.093,.132,.076,0xc55740);
 g.addShop('Casa Aziz Salon','4 Hulfish St',-1.301,1.331,2.271);
 g.directory.at(-1).view=[-3.74,-170.423,2.188,.123];
 salonWell(g);
 at(-7.491,-165.444,PI);
 for(const [i,str] of ['CASA','AZIZ','SALON'].entries())
  text(str,0,3.201-i*.398,.042,1.23,i===2?.235:.349,cream,plain);
 at()
}

// Curve the iron guard around the corner well, terminating at the
// brick pier beside the first Hulfish bay. Its depth is hidden.
function salonWell(g){
 const {box,quad,xyz,solids}=g;
 const p=(i,r,y)=>xyz(1.356+(2.096+r)*sin(i*PI/28),y,(2.138+r)*cos(i*PI/28));
 for(let i=0;i<14;i++){
  const [a,b]=[p(i,0,.173),p(i+1,0,.173)],o=xyz(1.356,.173,0);
  quad(o,a,b,o,0x3c3936);
  for(const y of [.193,1.061]){
   quad(p(i,.029,y),p(i+1,.029,y),p(i+1,.029,y+.061),p(i,.029,y+.061),iron);
   quad(p(i,.029,y+.061),p(i+1,.029,y+.061),p(i+1,-.029,y+.061),p(i,-.029,y+.061),iron)
  }
 }
 for(let j=0;j<=14;j++){
  const u=1.356+2.096*sin(j*PI/28),v=2.138*cos(j*PI/28);
  box(u,.159,v,.035,.936,.035,iron)
 }
 solids.push([-8.68,-170.387,-7.403,-168.244],[-7.417,-169.822,-6.523,-168.244])
}

// Plant after pavement() so the earlier Witherspoon trees keep their
// established crowns. These pots use the same random sequence as the
// former tree and planting strip outside Paper Source.
function salonPlants({at,pole,plant,trunks}){
 at();
 for(const [x,z,y,r] of [[-6.317,-168.651,.157,.312],[-8.401,-167.891,1.312,.175],
     [-8.262,-169.782,.18,.228],[-7.922,-169.032,.18,.286],[-7.328,-168.599,.18,.232]]){
  pole(x,y,z,r*.698,1.819*r,0x544b40,r,10);
  pole(x,y+1.73*r,z,1.05*r,.184*r,0x332c23,1.029*r,10);
  plant(x,z,y+2.641*r,r*1.066,0x9caa70,r>.3?21:19);
  trunks.push([x,z,r])
 }
}

function lanRamen(g){
 const {at,box,wall,text,addShop,sash}=g;
 // The restaurant is below grade. Only its entrance canopy and railings
 // meet the walk. The player cannot enter this stairwell.
 at(-26.58,-171.43,PI);
 box(7.163,0,-10.227,14.317,7.591,20.457,brick,'brickwork',2.36);
 box(7.169,7.291,.032,14.452,.353,.374,cream);
 for(let j=0;j<6;j++)sash(1.235+2.364*j,4.33,1.184,1.884,{rows:4,cols:3});
 for(let j=0;j<3;j++)sash(6.392+2.919*j,.838,2.013,2.18,{rows:3,cols:3});
 wall(2.254,.149,.078,3.455,2.652,0x403b39,'glazing');
 g.awning(2.232,4.183,2.511,iron,{rise:.616,reach:1.551,valance:.396});
 // Keep LAN RAMEN centered cleanly inside the valance band and add flanking wall lanterns
 text('LAN RAMEN',2.224,2.578,1.585,2.45,.26,cream,plain);
 for(const lx of [.22,4.24]){
  box(lx,2.08,.12,.11,.34,.13,iron);
  wall(lx,2.14,.19,.07,.22,0xffe8ba)
 }
 for(const x of [.564,3.872]){
  box(x,1.035,.759,.052,.066,1.703,iron);
  for(let j=0;j<8;j++)box(x,.157,.171+j*.187,.037,.907,.04,iron)
 }
 addShop('Lan Ramen','4 Hulfish St',.354,4.264);
 g.solids.push([-40.895,-171.43,-26.58,-150.979],[-30.52,-173.061,-30.403,-171.364],[-27.212,-173.061,-27.095,-171.391]);
 at()
}


function depthRail({xyz,quad},x,y,z,h,u,w,color){
 const p=(d,i,j)=>xyz(x+i*w/2,(d?h:y)+j*w/2,d?u:z);
 for(const d of both){
  quad(p(0,d,1),p(1,d,1),p(1,d,-1),p(0,d,-1),color);
  quad(p(0,1,d),p(1,1,d),p(1,-1,d),p(0,-1,d),color)
 }
}

function pavement(g){
 const {at,box,quad,xyz,wall,pole,floor,trunks,solids,streetAsset,models,tree,lamp,walks}=g;
 at();
 // Fill between the curving edge of the unit pavers and the individual
 // doorways. Match the laid direction and size on the adjoining lane.
 const rows=[[102.208,-4.126],[110,-3.67],[119,-2.862],[124,-2.017],[130.35,-1.73],
             [133.52,-1.712],[138.71,-.78],[166.24,-.15],[169.73,-.09],[175.38,.023]];
 for(let i=1;i<rows.length;i++){
  const [z,l]=rows[i-1],[v,r]=rows[i];
  const pts=[[-9.407,.152,-z],[l,.152,-z],[r,.152,-v],[-9.407,.152,-v]];
  quad(...pts,0xf9f8f1,'Witherspoon setts',1,1,1,pts.flatMap(([x,,u])=>[x/2.59,-u/2.59]));
  walks.push([-9.366,-v,Math.min(l,r),-z]);
  const p=(x,h,s)=>[x,h,-s];
  quad(p(l,.152,z),p(l-.153,.152,z),p(r-.153,.152,v),p(r,.152,v),0xccc6bb);
  if(i>5)quad(p(l,.151,z),p(l,.005,z),p(r,.005,v),p(r,.151,v),0xbdb9af)
 }
 walks.push([-32.525,-175.372,-9.361,-170.283]);
 box(-20.9,.005,-172.814,23.212,.138,5.17,ash);
 floor(-20.909,.151,-172.839,23.223,5.118,0xe3d9c6,'concrete',8.6,1.895);
 box(-20.879,.011,-175.308,23.241,.146,.155,ash);
 for(let j=0;j<13;j++)floor(-10.121-j*1.782,.155,-172.809,.015,4.812,grey);

 // Parking end-caps and the row of inverted U racks by the deli.
 at(-2.898,-96.61,PI/2);
 for(let j=0;j<7;j++){
  const u=(j-3)*1.212;
  box(u,.734,0,.049,.047,1.285,iron);
  for(const d of both){
   pole(u,.027,.627*d,.026,.711,iron,.026,6);
   box(u,.029,.627*d,.133,.038,.133,iron)
  }
  if(![0,4].includes(j))models.push(['bike',-2.961,.029,-96.504-u,(j%3-1)*.136+PI/2,white])
 }
 for(const x of [-4.138,4.138])box(x,.023,0,.191,.12,1.965,0xe6a638);
 solids.push([-3.591,-100.473,-2.203,-92.7]);
 // Two green shades on the terrace. Keep the alley mouth clear.
 for(const x of [98.14,103.448]){
  at(-8.149,0,PI/2);
  const z=1.289,r=1.094;
  pole(x,.152,z,.038,2.431,grey,.033,6);
  pole(x,.153,z,.275,.086,iron,.249,8);
  for(let j=0;j<8;j++){
   const p=(k,b,y)=>xyz(x+b*cos(k*PI/4),y,z+b*sin(k*PI/4));
   quad(p(j,r,2.345),p(j+1,r,2.345),p(j+1,.062,2.684),p(j,.062,2.684),j%2?0xb0bf44:0xa7b93e)
  }
  pole(x,.834,z,.424,.053,0x776047,.424,10);
  trunks.push([-8.149+z,-x,.434])
 }
 for(const [x,z,h] of [[-5.096,-76.88,6.172],[-5.188,-89.373,6.613],[-4.783,-108.307,6.918],
    [-2.968,-126.767,5.811],[-1.877,-142.335,6.754]]){
  tree(x,z,h,.657);at();
  floor(x,.155,z,1.52,2.58,0xd5cec0,'concrete',.8,1.35);
  floor(x,.159,z,1.343,2.405,0x635143,'concrete',.71,1.262);
  for(let j=0;j<11;j++)g.plant(x+.501*cos(j*2.43),z+.994*sin(j*2.43),.241,.214,0x98a864,5)
 }
 for(const [x,z] of [[-4.76,-95.051],[-3.355,-120.537],[-1.328,-148.728],[-2.21,-165.11],
     [-7.771,-172.649],[-19.65,-171.29]])lamp(x,z);
 for(const [k,x,z,r] of [['litter',-4.899,-72.971,.311],['litter',-4.446,-105.376,.322],
     ['litter',-3.424,-119.711,.311],['bench',-4.941,-84.133,.631],
     ['litter',-6.532,-172.693,.322]])streetAsset(k,x,z,PI/2,r);
 for(const [x,z] of [[-4.835,-58.408],[-2.972,-124.539]]){
  at(x,z,-PI/2);
  box(0,.159,0,.387,1.624,.323,iron);
  box(0,1.52,0,.396,.472,.362,slate);
  wall(0,1.602,.191,.336,.336,0x37547d);
  g.text('P',0,1.644,.205,.171,.221,white);
  wall(0,1.05,.172,.241,.372,0x90aabe);
  trunks.push([x,z,.29])
 }
 at()
}

// The meter pair stands south of the numbered post. Keep the cluster
// at the Hulfish crossing curbside, out of the walk to the steps.
function cornerPosts({at,pole,wall,box,text,xyz,quad,trunks}){
 at(-2.671,-151.812,PI/2);
 pole(0,.142,0,.04,1.082,slate);
 box(0,1.073,0,.394,.087,.106,iron);
 for(const d of both){
  box(d*.135,1.112,0,.21,.307,.176,slate);
  pole(d*.135,1.409,0,.122,.113,0x96968b,.057,8);
  box(d*.135,1.253,.094,.143,.077,.026,iron)
 }
 trunks.push([-2.671,-151.812,.216]);
 at(-2.499,-158.799,PI/2);
 pole(0,.147,0,.031,2.993,grey);
 box(0,2.172,.056,.434,.925,.036,white);
 wall(0,2.211,.078,.39,.463,0x306545);
 text('P',0,2.423,.082,.176,.211,white);
 text('6098',0,2.239,.082,.331,.148,white);
 wall(0,2.778,.078,.376,.256,0xb64237);
 wall(0,2.889,.081,.197,.038,white);
 trunks.push([-2.499,-158.799,.063]);
 at(-6.906,-173.041,-PI/2);
 pole(0,.154,0,.034,2.552,grey);
 const rim=(i,r,f)=>xyz(r*cos(i*PI/4+PI/8),2.473+r*sin(i*PI/4+PI/8),f);
 for(const [r,f,c] of [[.413,.048,grey],[.409,.053,white],[.378,.056,0xa63028]])
  for(let i=1;i<7;i++)quad(rim(0,r,f),rim(i,r,f),rim(i+1,r,f),rim(0,r,f),c);
 text('STOP',0,2.387,.065,.617,.188,white);
 trunks.push([-6.906,-173.041,.066]);
 at()
}

export function witherspoonWest(g){
 lower(g);
 shops(g);
 passage(g);
 spring(g);
 paper(g);
 salon(g);
 lanRamen(g);
 pavement(g);
 cornerPosts(g);
 salonPlants(g);
 g.at()
}
