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
 const glass={bottom,rail,glass:what,plinth};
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
  box(x,3.58,.143,5.402,.079,.314,scarlet)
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
 box(76.79,3.441,.206,3.936,.694,.088,0x333131);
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
 store(g,'Mandalay Trading Co.',26,105.406,110.727,107.221,cream,'clothing',{bottom:.421});
 text('MANDALAY',108.909,2.561,.161,2.68,.239,cream,serif);
 for(const d of both){
  const a=108.996+d*.794;
  box(a,.157,.924,.037,1.476,.051,iron);
  box(a,.167,.912,.062,.089,.848,iron)
 }
 box(108.995,1.591,.92,1.783,.057,.051,iron);
 for(let i=0;i<10;i++){
  const x=108.334+.145*i;
  stroke(x-.049,1.403,x+.048,1.592,.925,.025,iron);
  box(x,.511+.026*(i%3),.931,.145,.898+.034*sin(i),.512,[0xc56458,0xe4d8bc,0x879c84,0x6995a1][i%4])
 }
 g.solids.push([-7.53,-109.91,-6.936,-108.123]);
 at()
}

// The path has a narrow open-air reach and then passes under the upper
// storeys at Palmer Square East. OSM ways 966570594 and 1328149124 give the
// alignment, adjusted to pass between the two surveyed Inn jambs.
function passage(g){
 const {at,box,pole,wall,floor,solids,walks,sash,quad,xyz}=g;
 at();
 const route=[[-57.576,-114.399,4.018],[-40.954,-114.399,4.018],
              [-37.16,-112.481,2.709],[-25.882,-112.471,2.727],
              [-8,-112.193,2.866],[-3.3,-112.16,2.861]];
 for(let i=1;i<route.length;i++){
  const [x,z,w]=route[i-1],[u,v,b]=route[i];
  const a=Math.min(z-w/2,v-b/2),c=Math.max(z+w/2,v+b/2);
  walks.push([x,a+.151,u,c-.151]);
  box((x+u)/2,0,(a+c)/2,u-x+.026,.142,c-a,ash);
  floor((x+u)/2,.151+i*.0009,(a+c)/2,u-x+.025,c-a+.465,0xb7a19b,'masonry',(u-x)/2.619,(c-a+.465)/2.167)
 }
 // The masonry across the short covered section remains above the walk.
 box(-48.8,3.614,-114.425,15.80,1.132,4.05,0xf5daba,'brickwork',2.61);
 for(const x of [-55.02,-51.12,-46.79,-42.41]){
  box(x,3.536,-114.394,.207,.106,1.012,0x61594b);
  floor(x,3.532,-114.394,.15,-.91,0xfff3ca)
 }
 at(-40.941,-114.416,PI/2);
 for(const d of both){
  box(d*1.823,.131,-.13,.418,3.673,.363,0xf0ceaa,'brickwork',2.57);
  box(1.807*d,2.627,-.142,.508,.121,.503,cream)
 }
 g.arch(0,2.784,.076,1.641,0xbe937e,{rise:.526,width:.191,fill:0});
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
 at(-26.041,-113.472);
 for(let j=0;j<7;j++){
  const x=1.473+j*2.494;
  sash(x,4.36,1.076,1.493,{cols:2,rows:2});
  if(j===4||j===6)sash(x,.925,1.241,1.879,{cols:3,rows:3})
 }
 at(-8.21,-110.903,PI);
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
  const u=-9.362-i*5.883;
  for(let j=0;j<11;j++){
   const pos=(k,dy=0,dz=0)=>[u-k*.446,3.927-.0066*k*(11-k)+dy,-110.899-.275*k+dz];
   quad(pos(j),pos(j+1),pos(j+1,.023),pos(j,.023),iron);
   quad(pos(j),pos(j+1),pos(j+1,0,.024),pos(j,0,.024),iron);
   if(!(j%2))pole(...pos(j+.5,-.121),.043,.134,0xffeaba,.032,5)
  }
 }
 g.at()
}

function spring(g){
 const {at,xyz,box,wall,pole,quad,cornice,awning,text,sash,entry,display}=g;
 const blue=0x5d7585,red=0x653634;
 // Two shallow four-light oriels on the upper floor of the pub.
 shell(g,113.482,124.764,-7.619,7.156,blue,'stucco',-25.973,3.619);
 for(let j=0;j<38;j++)wall(119.13,.224+.177*j,j<20?-.841:.008,11.205,.012,0x415361);
 for(const u of [113.789,117.983,120.287,124.458])box(u,.143,-.127,.531,3.476,.284,blue,'stucco',2.25);
 for(const x of [115.802,122.457]){
  display(x-1.74,x+1.74,3.082,white,{bottom:.783,panes:3,rows:2,glass:'restaurant',plinth:white});
  for(const y of [.362,3.123])box(x,y,.135,3.484,.146,.158,white);
  for(let j=0;j<4;j++){
   const a=j===0?.581:j===3?-.581:0;
   const u=x+(j-1.5)*(a?.914:.963);
   const [s,,z]=xyz(u,0,a?.279:.571);
   at(s,z,PI/2+a);
   box(0,4.213,-.48,1.068,2.417,.962,cream);
   sash(0,4.384,.87,2.002,{rows:2,cols:1,frame:white,blind:j?.115:.572});
   box(0,6.576,0,1.148,.131,.336,red);
   at(-7.619,0,PI/2)
  }
  box(x,4.073,.204,4.086,.168,.806,white)
 }
 sash(119.103,4.344,.945,1.974,{rows:3});
 box(119.091,.142,.056,1.766,2.993,.164,white);
 box(119.091,.182,.188,1.415,2.497,.133,0xb88a52);
 for(const y of [.337,1.583])box(119.091,y,.262,1.28,1.014,.021,0xd49d62);
 box(119.091,1.419,.301,1.381,.103,.111,0x775033);
 box(119.091,3.178,.208,3.234,.444,.287,red);
 text('Alchemist & Barrister',119.091,3.211,.361,3,.292,cream,serif);
 box(119.103,3.624,.322,11.456,.139,.973,white);
 cornice(113.45,124.798,6.982,cream);
 g.addShop('The Alchemist & Barrister','28 Witherspoon St',113.53,124.652);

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


// The cast-stone lintels, tiled spandrels and long buff brick parapet
// belong to one façade even though the two display bays differ.
function paper(g){
 const {at,box,xyz,wall,quad,text,sash,display,entry,arch,stroke,cornice,addShop}=g;
 const buff=0xffefd1,brass=0xb59863,stone=0xe8d5b4,umber=0x514236;
 shell(g,146.419,161.65,-6.64,10.98,buff,'brickwork',-26.58,3.72);
 const mid=154.034;
 for(const d of both){
  const x=mid+d*4.352;
  box(x,.151,.006,6.322,.639,.332,iron);
  for(let i=0;i<3;i++)box(x,.263+i*.156,.175,6.324,.011,.016,0x61605c);
  if(d<0){
   display(x-2.946,x+2.946,3.457,iron,{bottom:.746,glass:'vacant',panes:3});
   wall(x,1.67,.195,5.797,1.704,0x87877d,'lite');
   box(x,3.31,.184,5.88,.165,.184,iron)
  }else{
   store(g,'Paper Source',42,x-2.925,x+2.933,x-1.854,iron,'gallery',{h:3.453,bottom:.74,rail:2.743});
   wall(x+.907,2.794,.143,3.965,.523,0x566956,'lite');
   text('PAPER SOURCE',x+1.092,2.216,.193,2.513,.253,white,plain)
  }
  for(let j=-1.5;j<2;j++){
   const u=x+1.375*j;
   for(const y of [4.068,7.063])sash(u,y,1.023,1.898,{rows:2,cols:1,frame:umber,blind:.096+.252*(.5+.5*sin(u+3.36*y)),sill:stone});
   const h=6.521;
   const p=(du,dy,z)=>xyz(u+du,h+dy,z);
   for(const [r,t,z] of [[.345,stone,.046],[.268,0xa87648,.054],[.19,cream,.061]]){
    quad(p(-r,0,z),p(0,-r,z),p(r,0,z),p(0,r,z),t)
   }
  }
  for(const y of [3.721,6.88,9.136])box(x,y,.133,5.975,.126,.246,stone);
  for(const u of [-2.918,2.918])box(x+u,3.58,.08,.243,5.683,.248,buff,'brickwork',2.052)
 }
 box(mid,.151,.025,2.762,3.597,.412,stone);
 // Door leaves stand proud of a dark inset and under a rounded fanlight.
 wall(mid,.187,.242,1.98,2.519,umber);
 for(const d of both){
  const x=mid+d*.469;
  box(x,.195,.279,.921,2.361,.071,brass);
  wall(x,.536,.321,.789,1.923,0x645a48,'glazing');
  box(mid+d*.091,1.076,.374,.043,.429,.106,brass);
  box(mid+d*1.161,.157,.309,.273,2.593,.354,stone);
  box(mid+d*1.162,2.636,.328,.462,.165,.439,cream);
  for(const y of [4.117,7.057])sash(mid+d*.575,y,.846,1.885,{rows:2,cols:1,frame:umber,blind:.379});
  box(mid+d*1.147,3.785,.115,.237,5.464,.35,stone)
 }
 box(mid,3.762,.148,.232,5.545,.381,stone);
 arch(mid,2.646,.361,1.02,stone,{rays:7,fill:0x584d3f,rise:.784,width:.174});
 box(mid,2.563,.356,2.167,.101,.108,brass);
 box(mid,3.537,.165,3.16,.188,.534,cream);
 box(mid,6.199,.126,2.352,.613,.173,stone);
 for(const d of both)for(const i of both)for(const j of both)
  stroke(mid+d*.537+i*.301,6.477,mid+d*.537,6.477+j*.247,.232,.082,brass);
 box(mid,9.412,.106,15.188,.092,.24,stone);
 for(let j=0;j<41;j++)for(let k=0;k<2;k++){
  const x=mid+(j-20)*.361;
  wall(x,9.802+k*.274,.019,.345,.254,(j+k)%2?0xae8664:0xf2d9ab)
 }
 cornice(146.404,161.62,10.612,cream,.391,41);

 // The corner of Hulfish steps back for the raised salon entrance. Its
 // shallow street-level windows turn the corner at the top of the stairs.
 const clay=0xc89680,steel=0x424141;
 at(-6.35,0,PI/2);
 box(163.54,0,-10.117,3.781,5.457,20.234,clay,'redbrick',2.61);
 box(167.941,0,-11.289,5.037,5.452,17.908,clay,'redbrick',2.61);
 box(163.55,4.903,.038,3.928,.706,.297,steel);
 box(163.538,5.552,-9.902,4.099,.097,20.512,iron);
 display(162.025,165.018,4.277,iron,{panes:2,glass:'salon',bottom:1.451,rail:3.762,plinth:0x777972});
 wall(163.509,.36,.181,2.875,.835,0x778587,'glazing');
 box(163.523,1.296,.14,3.363,.16,.36,grey);
 g.solids.push([-26.57,-165.42,-6.35,-161.65],[-26.58,-170.45,-8.68,-165.42]);
 at(-8.68,0,PI/2);
 const door=167.106;
 wall(door,1.29,.022,2.789,2.44,iron);
 for(const d of both){
  g.picture(door+d*.624,1.41,.043,1.056,2.215,0xcac5bd,'salon',d,.69,0,1);
  box(door+d*.126,2.19,.104,.047,.324,.13,steel)
 }
 for(let j=0;j<8;j++)box(door,.135,2.038-.259*j,2.897,.143*(j+1),.294,ash);
 for(const a of [door-1.473,door+1.473]){
  for(let i=0;i<8;i++)box(a,.158,2.086-.271*i,.048,1.014+.142*i,.048,iron);
  depthRail(g,a,1.163,2.12,2.241,.04,.064,steel)
 }
 g.solids.push([-8.715,-168.617,-6.452,-165.584]);
 box(167.871,4.935,1.18,5.372,.674,2.689,steel);
 text('CASA AZIZ',door,4.286,.179,2.651,.388,cream,plain);
 box(167.631,3.079,1.762,4.460,.141,3.61,iron);
 box(167.632,3.195,3.469,4.481,.387,.196,iron);
 text('THE HULFISH BUILDING',167.635,3.253,3.581,4.114,.273,white,serif);
 for(const x of [165.633,169.529])depthRail(g,x,3.31,3.38,5.03,.078,.036,iron);
 addShop('Casa Aziz Salon','4 Hulfish St',165.61,169.423,2.18);

 at(-8.679,-170.464,PI);
 for(let j=0;j<5;j++){
  const x=1.836+3.479*j;
  display(x-1.517,x+1.517,4.45,iron,{glass:'salon',panes:2,bottom:1.403,rail:3.721,plinth:steel});
  wall(x,.351,.139,2.811,.865,0x9baba9,'glazing');
  box(x,1.273,.163,3.185,.19,.307,grey);
  box(x-1.702,.056,.108,.362,4.887,.353,clay,'redbrick',2.63)
 }
 box(9.063,4.913,.095,18.427,.683,.346,steel);
 box(9.032,5.544,.028,18.434,.096,.519,iron);
 for(const [j,c] of [0x9f4689,0x4f5995,0x398b65,0xf4c349,0xda682e,0xb03233].entries())
  wall(1.26,2.003+j*.111,.133,1.103,.111,c);
 // The restaurant is below grade. Only its entrance canopy and railings
 // meet the walk. The player cannot enter this stairwell.
 at(-26.58,-171.43,PI);
 box(7.163,0,-10.227,14.317,7.591,20.457,brick,'brickwork',2.36);
 box(7.169,7.291,.032,14.452,.353,.374,cream);
 for(let j=0;j<6;j++)sash(1.235+2.364*j,4.33,1.184,1.884,{rows:4,cols:3});
 for(let j=0;j<3;j++)sash(6.392+2.919*j,.838,2.013,2.18,{rows:3,cols:3});
 wall(2.254,.149,.078,3.455,2.652,0x403b39,'glazing');
 g.awning(2.232,4.183,2.511,iron,{rise:.616,reach:1.551,valance:.396});
 text('LAN RAMEN',2.224,2.534,1.604,2.716,.331,cream,plain);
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
    [-2.968,-126.767,5.811],[-1.877,-142.335,6.754],[-1.472,-156.114,6.539]]){
  tree(x,z,h,.657);at();
  floor(x,.158,z,1.343,2.405,0x635143,'concrete',.71,1.262);
  for(let j=0;j<11;j++)g.plant(x+.501*cos(j*2.43),z+.994*sin(j*2.43),.241,.214,0x98a864,5)
 }
 for(const [x,z] of [[-4.76,-95.051],[-3.355,-121.517],[-1.328,-148.728],[-.943,-161.381]])lamp(x,z);
 for(const [k,x,z,r] of [['litter',-4.899,-72.971,.311],['litter',-4.446,-105.376,.322],
     ['litter',-3.424,-119.711,.311],['bench',-4.941,-84.133,.631],['bench',-1.614,-151.887,.631],
     ['litter',-1.015,-165.307,.322]])streetAsset(k,x,z,PI/2,r);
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

export function witherspoonWest(g){
 lower(g);
 shops(g);
 passage(g);
 spring(g);
 paper(g);
 pavement(g);
 g.at()
}
