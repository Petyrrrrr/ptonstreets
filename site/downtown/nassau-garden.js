// South Tulane to Vandeventer. See evidence/sections/garden.json for the
// dated views and evidence/nassau-central.md for parcel and roof sources.
const white=0xf1ecdf,ivory=0xe8d6b9,red=0xf0bea6,bronze=0x393734,black=0x222629;
const {PI,sin,cos}=Math;

export function gardenBlock(g){
 bank(g);
 market(g);
 offices(g);
 cafe(g);
 shops(g);
 house(g);
 theater(g)
}

function bank(g){
 const {at,xyz,box,wall,quad,arch,sash,building,pitched,cornice,text,
         landmarks,solids,addShop}=g;
 const a=115.1,b=135.16,x=(a+b)/2,z=-16.24,w=b-a;
 building(a,b,z,9.44,6.576,red,{base:0,key:'redbrick',frontLevel:true});
 g.level(x,z,()=>{
   pitched(a,b,6.575,9.252,9.44,0x625f5a,{ridge:-4.414,over:.196});
   cornice(a,b,6.307,white,.397);

   const flue=121.51;
   box(flue,7.224,-3.343,.706,2.755,.829,red,'redbrick',1.897);
   box(flue,9.979,-3.343,.877,.142,.964,0x735342);
   landmarks.schwabRidge=xyz(a-.196,9.252,-4.414);
   landmarks.schwabEave=xyz(a,6.575,.196);
 });
 box(x,0,.04,w,.389,.231,0xb19e86,'masonry',1.998);
 function arcade(u,door=false){
   const r=door?.894:.748,h=door?.221:.637;
   sash(u,h,2*r,2.404-h,{rows:door?1:4,cols:door?2:3,frame:white,sill:door?0:white,glass:0x526368});
   arch(u,2.412,.189,r,white,{rise:door?.814:.719,rays:5,width:.142});
   box(u,2.412+(door?.814:.719)+.04,.20,.19,.24,.14,ivory);
   box(u,2.346,.135,2*r+.247,.113,.189,white);
   for(let s of [-1,1]){
     box(u+s*(r+.076),h,.121,.103,2.41-h,.136,white);
     if(door){
       box(u+s*.086,1.047,.232,.036,.536,.107,0xbf9865,'brass');
       box(u+s*(r+.26),2.08,.18,.14,.36,.18,black);
       box(u+s*(r+.26),2.14,.21,.09,.22,.11,0xffe4ad)
     }
   }
   if(door){
     box(u,.097,.19,2.011,.111,.621,0xa0998e);
     box(u,.207,.117,1.823,.159,.089,bronze);
     box(u,.24,.18,1.72,.16,.04,0xbf9865,'brass')
   }
 }
 for(let j=0;j<7;j++)arcade(a+w*(j+.5)/7,j===3);
 g.level(x,z,()=>{
   for(let j=0;j<9;j++)sash(a+w*(j+.5)/9,4.179,.876,1.796,{rows:6,shutters:black,blind:j%4===0?.19:0});
   text('CHARLES  SCHWAB',x,3.449,.048,5.906,.455,white,'600 92px Georgia');
 });
 addShop('Charles Schwab',132,a,b);
 // Projecting flag brackets above two of the arches.
 for(let s of [-1,1]){
   const u=x+s*5.64;
   const p=(t,d)=>xyz(u+d,3.228+1.613*t,.092+1.879*t);
   quad(p(0,-.03),p(0,.03),p(1,.03),p(1,-.03),0xb9b6a9);
   for(let j=0;j<4;j++){
     const flag=(i,v)=>xyz(u+s*i*.291,4.778-.209*i-.867*v,1.883-.107*i+.087*sin(1.633*i));
     if(s>0)quad(flag(j,0),flag(j+1,0),flag(j+1,1),flag(j,1),0x2a75a0);
     else for(let k=0;k<9;k++)quad(flag(j,k/9),flag(j+1,k/9),flag(j+1,(k+1)/9),flag(j,(k+1)/9),j<2&&k<5?0x2f4762:k%2?white:0xa04e44)
   }
 }
 // White trim and arched ground windows return up narrow South Tulane.
 at(a,z,-PI/2);
 for(let j=0;j<3;j++){
   const u=-1.556-3.119*j;
   arcade(u);
   g.level(x,z,()=>sash(u,4.172,.951,1.783,{rows:6,shutters:black}))
 }
 g.level(x,z,()=>{
   quad(xyz(-9.456,6.54,.021),xyz(0,6.54,.021),xyz(-4.414,9.248,.021),xyz(-4.414,9.248,.021),red,'redbrick',3.93,1.141);
   g.stroke(-9.6,6.508,-4.414,9.288,.226,.14,white);
   g.stroke(.116,6.541,-4.414,9.288,.226,.14,white);
   box(-4.68,6.353,.144,9.586,.188,.234,white);
   sash(-4.411,7.127,.82,1.209,{rows:3});
 });
 at();
 g.level(125.4,-32.01,()=>{
   box(125.4,0,-32.01,19.424,4.18,12.714,red,'redbrick',2.141);
   box(119.364,4.167,-32.01,7.353,2.85,12.714,red,'redbrick',2.141);
 });
 solids.push([115.688,-38.367,135.112,-25.653]);
 at(115.688,-32.011,-PI/2);
 for(let j=-1;j<=1;j++){
   g.level(125.4,-32.01,()=>sash(j*3.868,4.314,.857,1.863,{rows:4,shutters:black}));
   if(j===-1)g.display(-4.91,-2.871,2.56,bronze,{glass:'office',bottom:.253,rail:0,panes:2});
   else arcade(j*3.868)
 }
}

function market(g){
 const {at,box,wall,arch,building,sash,entry,display,cornice,solids,text,
        addShop}=g;
 const a=135.16,b=146.45,w=b-a,x=(a+b)/2;
 building(a,b,-15.873,12.57,10.28,0xf0c0a8,{key:'redbrick',base:3.583,frontLevel:true});
 g.level(x,-15.873,()=>{
   for(const y of [4.066,7.179])for(let j=0;j<6;j++){
     const u=a+w*(j+.5)/6;
     sash(u,y,.877,1.675,{cols:2,rows:4,frame:0xdecfb5,sill:ivory,glass:0x4b5154,blind:(j*7%4)*.085});
     arch(u,y+1.699,.167,.439,ivory,{width:.105,rise:.254,steps:8});
     box(u,y+1.903,.084,.166,.179,.192,white)
   }
   cornice(a,b,10.075,0x573e33,.488);
   for(let j=0;j<16;j++){
     const u=a+w*(j+.5)/16;
     box(u,9.711,.136,.159,.438,.314,0x684736);
     box(u,9.894,.227,.184,.171,.381,0x583d32)
   }
 });
 // Ivory ground floor. Dark signboard and separate shop lights.
 g.level(x,-15.873,()=>box(x,2.412,.051,w,1.317,.234,ivory,'stucco',1.793));
 for(const u of [a+.204,b-.204,x-1.139,x+1.139])box(u,.145,.038,.382,3.371,.284,ivory,'stucco',1.73);
 for(const u of [x-3.263,x+3.263]){
   display(u-1.918,u+1.918,2.682,bronze,{bottom:.38,rail:2.318,glass:'grocery',panes:3,plinth:ivory});
   box(u,.35,.12,3.86,.055,.16,0xd6cbb6);
   wall(u,.974,.181,3.772,.113,0x714232)
 }
 entry(x,1.986,2.668,bronze,{glass:'grocery',doors:2,z:-.481,flare:.096});
 box(x,.14,-.42,1.92,.07,.22,0xd6cbb6);
 box(x,.23,-.42,1.76,.17,.04,0xbf9865,'brass');
 g.level(x,-15.873,()=>{
   box(x,2.706,.169,5.033,.701,.112,0x2f2c29);
   box(x,2.71,.222,4.94,.028,.025,0xc7a368);
   box(x,3.38,.222,4.94,.028,.025,0xc7a368);
   text('MARUICHI',x,2.99,.236,2.734,.392);
   text('JAPANESE FOOD & DELI',x,2.766,.236,2.437,.164);
   for(const u of [x-3.759,x-1.673,x,x+1.673,x+3.759]){
     box(u,3.506,.429,.049,.045,.666,bronze);
     box(u,3.407,.712,.219,.111,.236,bronze);
     box(u,3.392,.712,.183,.026,.198,0xffe5b4)
   }
 });
 addShop('Maruichi Japanese Food & Deli',136,a,b);
 at();
 // Two lower roof planes are visible behind the street wall. The
 // taller one falls from the shop to the short final service wing.
 g.level(x,-28.439,()=>{
   const rear=144.779;
   box(x,0,-45.718,w,3.711,34.557,0xe9c7b3,'brickwork',2.41);
   box((a+rear)/2,3.708,-38.617,rear-a,2.619,20.372,0xe9c7b3,'brickwork',2.41);
   const point=(x,t)=>[x,7.542-t*1.195,-28.439-t*20.364];
   g.quad(point(a,0),point(rear,0),point(rear,1),point(a,1),0x756f63);
   for(const u of [a,rear])g.quad([u,6.31,-28.439],[u,6.31,-48.803],point(u,1),point(u,0),0xbe9881)
 });
 solids.push([a,-62.997,b,-28.439])
}

function offices(g){
 const {box,wall,quad,xyz,entry,display,awning,arch,sash,cornice,
        pot,text,addShop}=g;
 const a=146.45,b=158.32,w=b-a,x=(a+b)/2;
 const front=-16.389,back=-47.292,opening=a+1.898;
 g.pave(a,b,front-.9);
 g.solids.push([a,-93.349,b,front]);
 g.at(0,front);
 g.floor(x,.149,-.425,w,.961,0xc7bcaa,'concrete',w/2.3,.43);
 g.level(x,front,()=>{
   // The white dormers are only on the tall front volume. The return
   // grid falls by six meters beyond its rear parapet, then rises to a
   // narrow ridge that continues almost to the south line of the court.
   box(x,0,(back-front-.85)/2,w,3.415,front-back-.85,0xeec5ad,'redbrick',2.24);
   for(const u of [a+.05,b-.05])box(u,0,-.425,.101,3.414,.851,0xeec5ad,'redbrick',2.24);
   box(x,3.103,(back-front)/2,w,7.695,front-back,0xeec5ad,'redbrick',2.24);
   box(x,10.768,(back-front-1.369)/2,w,3.448,front-back-1.369,0xe0bda6,'brickwork',2.41);
   cornice(a,b,10.544,white,.498);
   // A pale, seamed mansard projects above this taller red wall.
   const seam=(u,t,d=0)=>xyz(u,10.818+3.541*t,.282-1.69*t+d);
   quad(seam(a,0),seam(b,0),seam(b,1),seam(a,1),0xe8e3d6);
   for(let j=0;j<=24;j++){
     const u=a+w*j/24;
     quad(seam(u,0),seam(u+.028,0,.056),seam(u+.028,1,.056),seam(u,1),0xcac8be)
   }
   for(let j=0;j<5;j++){
     const u=a+w*(j+.5)/5;
     box(u,11.117,-.684,1.549,2.169,1.514,white);
     for(const s of [-1,1])sash(u+s*.368,11.268,.568,1.723,{frame:white,rows:3,cols:1,z:.091,sill:0});
     box(u,11.063,.106,1.708,.094,.327,white);
     box(u,13.202,-.267,1.796,.159,1.166,white)
   }

   box(opening,3.54,.032,2.915,5.772,.126,0xe5dcca);
   for(let j=-1;j<=1;j++)g.reflection(opening+.899*j,3.732,.111,.784,5.461,0x465359,.688);
   arch(opening,9.158,.218,1.338,white,{rays:7,width:.185,rise:1.141});
   for(let j=0;j<11;j++)wall(opening,3.853+.508*j,.143,2.671,j===5?.135:.032,white);
   for(let j=0;j<4;j++){
     const u=151.026+j*1.923;
     for(const y of [4.034,7.389])sash(u,y,.952,2.047,{rows:4,lintel:ivory,blind:j%3===1?.21:0})
   }
 });
 // The office address and the awning are clearer than the allocation
 // of suites. Locate the two directory entries at the common frontage.
 box(opening,2.631,.064,3.664,.84,.271,0xe5dcca);
 box(opening,2.793,.242,2.347,.436,.124,bronze);
 text('138  NASSAU',opening,2.817,.329,1.826,.359,white,'500 92px Georgia');
 entry(opening,2.17,2.773,bronze,{glass:'office',doors:2,z:-.457,flare:.119});
 box(opening,.14,-.40,2.10,.07,.22,ivory);
 box(opening,.23,-.40,1.94,.16,.04,0xbf9865,'brass');
 for(let s of [-1,1]){
   box(opening+1.433*s,.146,.036,.727,2.537,.319,0xe5dcca);
   box(opening+1.433*s,1.98,.23,.14,.32,.16,bronze);
   box(opening+1.433*s,2.04,.26,.09,.18,.10,0xffe4ad)
 }
 const y=153.997;
 display(150.112,153.013,3.436,black,{glass:'office',bottom:.489,panes:2,rail:2.618});
 display(154.992,b-.216,3.436,black,{glass:'office',bottom:.489,panes:2,rail:2.618});
 entry(y,2.023,3.436,black,{glass:'office',z:-.436,doors:2,flare:.119});
 box(y,.14,-.38,1.96,.07,.22,ivory);
 box(y,.23,-.38,1.82,.16,.04,0xbf9865,'brass');
 box(154.262,3.232,.139,8.147,.225,.34,ivory);
 awning(154.222,7.951,2.672,0x203d68,{rise:.762,reach:1.357,valance:.276});
 text('WELLS  FARGO  ADVISORS',154.236,2.695,1.397,4.393,.226,white,'500 92px Georgia');
 for(const u of [150.496,157.741])pot(u,.713,.345,{tub:0x59554f,square:true,flowers:true});
 addShop('MacLean Agency',138,a,150.078);
 addShop('Wells Fargo Advisors',138,150.078,b);
 g.at();
 g.level(x,-47.301,()=>{
   box(x,0,-51.691,w,7.584,8.849,0xe0bda6,'brickwork',2.24);
   box(155.746,7.527,-51.966,4.831,1.501,7.876,0xbbac93);
   box(x,0,-74.704,w,7.119,37.309,0xd1af98,'brickwork',2.34);
   box(155.837,8.082,-85.553,3.876,2.183,7.308,0x978b7d);
   g.at(b,-74.704,PI/2);
   g.pitched(-18.648,18.648,7.111,9.728,w,0x716b65,{ridge:-4.947,over:.079,end:0xe0bda6})
 });
 g.at()
}

// Two small outdoor dining areas appear under very different awnings.
// Leave a clear route past the front of each terrace and to its doors.
function seating(g,x,z,colour){
 const {box,pole,xyz,trunks}=g;
 pole(x,.128,z,.064,.696,colour,.055);
 pole(x,.771,z,.376,.065,colour,.376,12);
 box(x,.789,z,.708,.061,.677,colour);
 const [u,,v]=xyz(x,0,z);
 trunks.push([u,v,.451]);
 for(const s of [-1,1]){
   const a=x+s*.628;
   box(a,.548,z,.398,.066,.383,colour);
   for(const t of [-1,1])for(const k of [-1,1])box(a+s*t*.159,.125,z+k*.163,.041,t>0?.846:.457,.039,colour);
   for(let j=0;j<3;j++)box(a+s*.158,.722+j*.092,z,.038,.051,.413,colour);
   const [p,,q]=xyz(a,0,z);
   trunks.push([p,q,.261])
 }
}

function cafe(g){
 const {at,xyz,box,quad,wall,entry,display,sash,arch,awning,pitched,pot,
         building,cornice,solids,addShop,text}=g;
 const a=158.32,b=174.27,w=b-a,x=(a+b)/2,z=-17.122;
 building(a,b,z,9.247,6.768,0xf7efd4,{key:'stucco',base:3.407,frontLevel:true});
 g.level(x,z,()=>{
   pitched(a,b,6.798,8.765,9.247,0x99513e,{metal:true,ridge:-3.084});
   cornice(a,b,6.495,white,.429,27);
   for(let j=0;j<6;j++){
     const u=a+w*(j+.5)/6;
     sash(u,4.042,1.012,1.829,{shutters:0x272729,rows:6,cols:3,blind:j%4===1?.245:0})
   }
 });
 const green=0x1c453a;
 box(x,.131,.037,2.094,3.272,.201,white);
 box(x,.153,.108,1.318,2.488,.137,green);
 for(let j=0;j<3;j++)for(const s of [-1,1]){
   const u=x+s*.301,v=.338+j*.719;
   wall(u,v,.184,.506,.621,0x193129);
   wall(u,v+.043,.191,.418,.537,0x2c5347)
 }
 arch(x,2.654,.262,.636,white,{rays:5,fill:0x597475,rise:.593});
 box(x-.472,1.134,.237,.062,.084,.125,0xba9661,'brass');
 for(const s of [-1,1]){
   const u=x+s*.897;
   box(u,1.987,.211,.082,.618,.317,black);
   box(u,2.083,.361,.188,.289,.172,0xffebbe);
   for(const t of [-1,1])box(u,2.204+t*.18,.357,.271,.057,.236,black)
 }
 // Scalloped pale cloth over the cafe, plain dark cloth over the bakery.
 for(const [mid,cake] of [[162.026,false],[170.569,true]]){
   const trim=cake?0x363233:white;
   box(mid,3.054,.037,6.991,.655,.289,white);
   for(const s of [-1,1]){
     const u=mid+s*2.081;
     display(u-1.228,u+1.228,3.164,trim,{bottom:.571,panes:2,rail:2.625,glass:cake?'bakery':'salad',plinth:ivory});
     box(u,.54,.12,2.48,.055,.15,white)
   }
   entry(mid,1.716,3.116,trim,{glass:'counter',z:-.573,flare:.168});
   box(mid,.14,-.51,1.66,.07,.22,ivory);
   box(mid,.23,-.51,1.50,.16,.04,0xbf9865,'brass');
   awning(mid,6.784,2.499,trim,{reach:1.446,rise:.754,valance:.369,side:false});
   if(!cake)for(let i=0;i<23;i++){
     const u=mid+(i-11)*.295;
     for(let j=0;j<4;j++){
       const p=k=>xyz(u+.147*cos(k*PI/4),2.505-.099*sin(k*PI/4),1.462);
       quad(p(j),p(j+1),xyz(u,2.527,1.462),xyz(u,2.527,1.462),trim)
     }
   }
   if(cake)text('HOUSE  OF  CUPCAKES',mid,2.538,1.485,3.583,.273,white,'500 92px Georgia');
   else text('Alfalfa',mid,2.499,1.485,1.397,.379,0xbc615e,'italic 600 92px Georgia')
 }
 for(const u of [159.748,164.34])seating(g,u,1.777,white);
 for(const u of [158.644,165.165])pot(u,.464,.259,{tub:ivory,foliage:0x649662});
 addShop('Alfalfa',140,a,x-.951);
 addShop('House of Cupcakes',142,x+.951,b);
 at();
 g.level(x,-31.445,()=>box(x,0,-31.445,w,6.171,10.211,ivory,'stucco',2.187));
 g.level(162.638,-47.82,()=>box(162.638,0,-47.82,8.653,5.41,22.716,ivory,'stucco',2.187));
 solids.push([a,-36.551,b,-26.34],[158.312,-59.178,166.964,-36.463])
}

function shops(g){
 const {at,box,wall,quad,xyz,entry,display,sash,building,
        cornice,awning,text,pot,pitched,addShop,solids}=g;
 const a=174.27,b=184.7,x=(a+b)/2,w=b-a;
 // The four-bay block is also described in Princeton's preservation
 // review of the proposed repaint at 150 (January 2026).
 building(a,b,-16.312,24.049,9.581,white,{base:3.329,key:'stucco',frontLevel:true});
 g.level(x,-16.312,()=>{
   cornice(a,b,9.314,white,.358);
   for(let j=0;j<=4;j++){
     const u=a+.264+(w-.528)*j/4;
     box(u,8.857,.137,.217,.578,.266,white);
     box(u,9.076,.242,.225,.309,.374,white);
     box(u,9.301,.301,.293,.148,.412,white)
   }
   box(x,9.594,.104,w+.203,.223,.733,0x9b4e3a);
   for(const y of [3.856,6.782])for(let i=0;i<4;i++){
     const u=a+w*(i+.5)/4;
     sash(u,y,1.091,1.926,{shutters:0x27282b,rows:2,cols:1,glass:0x4a5455,blind:i%3===1?.348:0})
   }
 });
 const sep=179.535;
 for(const [l,r,hot] of [[a,sep,false],[sep,b,true]]){
   const mid=(l+r)/2,u=hot?l+.849:r-.846,frame=hot?0x332c2b:0xf4f0df;
   box(mid,2.529,.022,r-l,.937,.263,hot?0xf1eeeb:0xefe6d1);
   display(hot?u+.69:l+.196,hot?r-.207:u-.696,2.658,frame,{bottom:.561,panes:2,rail:2.217,glass:hot?'grill':'grocery'});
   entry(u,1.434,2.611,frame,{glass:hot?'counter':'grocery',z:-.536,flare:.141});
   for(const v of [l+.109,r-.109])box(v,.131,.028,.229,3.33,.341,white);
   if(hot){
     text('HOTBIRDS',mid,2.798,.187,3.547,.554,0xbf3026,'800 92px Arial');
     wall(mid+1.33,1.094,.156,1.447,.139,0xbb3d29)
   }else{
     box(l+.582,2.624,.16,.771,.748,.113,0xeab736);
     text('P',l+.573,2.71,.234,.381,.551,bronze);
     text('PRINCETON',mid+.383,3.001,.189,2.944,.289,bronze);
     text('CONVENIENCE',mid+.38,2.709,.189,3.498,.256,bronze)
   }
 }
 box(x,3.384,.133,w,.14,.378,ivory);
 addShop('Princeton Convenience',148,a,sep);
 addShop('Hotbirds',150,sep,b);
 const c=193.42,mid=(b+c)/2,z=-17.24;
 building(b,c,z,7.6,7.046,0xe5d0ac,{base:3.372,key:'stucco'});
 pitched(b,c,7.051,8.55,7.6,0xa84e37,{ridge:-3.03,metal:true});
 cornice(b,c,6.793,white,.419);
 for(let k=0;k<26;k++)wall(mid,3.418+k*.129,.022,c-b,.013,0xb7a787);
 for(let i=-1;i<=1;i++)sash(mid+i*2.698,4.144,1.186,1.984,{rows:6,cols:3,shutters:0x403431,glass:0x4c4f48});
 g.pole(191.84,7.368,-2.457,.184,1.798,0x989994,.171,10);
 g.pole(191.84,9.101,-2.457,.306,.134,0xb0b3b4,.114,10);
 const cocoa=0x493731;
 box(mid,2.878,.029,c-b,.625,.296,ivory);
 for(const s of [-1,1]){
   const u=mid+s*2.565;
   display(u-1.566,u+1.566,3.017,cocoa,{bottom:.479,rail:2.309,panes:3,glass:'diner'});
   box(u,.45,.12,3.16,.055,.16,ivory)
 }
 entry(mid,2.098,2.97,cocoa,{glass:'restaurant',doors:2,z:-.453,flare:.161});
 box(mid,.14,-.40,2.02,.07,.22,ivory);
 box(mid,.23,-.40,1.86,.16,.04,0xbf9865,'brass');
 for(let gl=-2;gl<=2;gl++){
   box(mid+gl*1.45,2.68,1.75,.14,.14,.14,0xffe4ad)
 }
 const width=8.503,l=mid-width/2,reach=3.39;
 awning(mid,width,2.342,cocoa,{reach,rise:1.032,valance:.359,side:false});
 for(let i=0;i<23;i+=2){
   const u=l+width*i/23,v=u+width/23;
   quad(xyz(u,2.719,reach+.02),xyz(v,2.719,reach+.02),xyz(v,3.392,.118),xyz(u,3.392,.118),0xead5b5);
   if(i<4||i>=19)wall((u+v)/2,2.342,reach+.033,v-u,.372,0xead5b5)
 }
 text('PJ’S  PANCAKE  HOUSE',mid,2.391,reach+.044,5.282,.281,0xf7e0b7,'600 92px Georgia');
 for(const s of [-1,1]){
   const u=mid+s*3.943;
   box(u,.121,3.247,.103,2.456,.102,cocoa);
   box(u,.117,1.74,.419,.43,2.97,red,'redbrick',2.113);
   for(let k=0;k<3;k++)pot(u,.851+k*.829,.271,{tub:0x99644e,base:.528,flowers:true});
   seating(g,mid+s*2.586,1.889,0x443d35)
 }
 addShop('PJ’s Pancake House',154,b,c);
 at();
 box(mid,0,-30.438,c-b,6.698,11.211,ivory,'brickwork',2.13);
 solids.push([b,-36.044,c,-24.833]);
 g.pave(c,197.07,-18.5);
 box(195.238,.11,-18.372,3.651,.809,.239,red,'redbrick',2.13);
 solids.push([c,-18.513,197.07,-18.241]);
 for(let i=0;i<4;i++)g.plant(193.977+.839*i,-18.375,1.156,.851,0x708655,8)
}

function house(g){
 const {at,xyz,box,wall,quad,building,sash,stroke,pitched,
        pot,text,solids,addShop,landmarks}=g;
 const a=197.07,b=210.27,x=(a+b)/2,z=-16.247,w=b-a;
 g.level(x,z,()=>{
   building(a,b,z,13.307,6.191,0xf2c0aa,{base:0,paving:false,key:'redbrick'});
   pitched(a,b,6.202,9.072,13.307,0x555457,{ridge:-6.177,end:0x9a5948});
   box(x,6.014,.077,w+.232,.233,.438,white);
   box(x,0,.024,w,.703,.142,0xc4af9d,'masonry',2.037);
   box(x,.69,.072,w+.04,.075,.18,0xd6cbb6);
   const eaves=0x594034;
   for(let s of [-1,1]){
     const u=x+s*(w/2-.712);
     box(u,7.72,-6.143,.924,3.102,1.173,red,'redbrick',2.1);
     box(u,10.789,-6.143,1.053,.236,1.328,eaves);
     box(u,11.013,-6.143,.872,.108,1.143,0xb79177)
   }
   landmarks.bainbridgeStack=xyz(b-.712,11.121,-6.143);
   // Five bays, panelled shutters, light jack arches and keystones.
   const offsets=[-5.178,-2.847,0,2.847,5.178];
   for(const y of [1.056,3.969])for(let j=0;j<5;j++){
     if(j===2&&y<2)continue;
     const u=x+offsets[j],height=y<2?1.758:1.568;
     sash(u,y,.953,height,{rows:6,cols:3,shutters:black,frame:white,glass:0x465456});
     const top=y+height+.085;
     quad(xyz(u-.561,top,.093),xyz(u+.561,top,.093),xyz(u+.687,top+.191,.093),xyz(u-.687,top+.191,.093),white);
     quad(xyz(u-.069,top-.049,.117),xyz(u+.069,top-.049,.117),xyz(u+.151,top+.258,.117),xyz(u-.151,top+.258,.117),0xd9cdb3)
   }
   box(x,.298,.08,1.661,2.574,.203,white);
   box(x,.329,.179,1.166,2.293,.128,0x382826);
   box(x,.34,.255,1.08,.15,.03,0xbf9865,'brass');
   box(x,1.52,.268,.10,.14,.04,0xbf9865,'brass');
   box(x+.42,1.14,.265,.05,.18,.05,0xbf9865,'brass');
   for(let j=0;j<3;j++)for(let s of [-1,1]){
     const u=x+s*.27,y=.471+.668*j;
     wall(u,y,.249,.428,.558,0x251d1b);
     wall(u,y+.041,.258,.357,.465,0x513934)
   }
   wall(x,2.646,.231,1.201,.218,0x36444a,'lite');
   for(let j=-2;j<=2;j++)wall(x+j*.245,2.645,.251,.025,.211,white);
   for(const s of [-1,1]){
     box(x+s*.771,.312,.21,.188,2.613,.301,white);
     box(x+s*.771,2.746,.246,.242,.15,.34,white);
     box(x+s*1.08,1.98,.16,.14,.34,.18,black);
     box(x+s*1.08,2.04,.19,.09,.20,.11,0xffe4ad)
   }
   box(x,2.889,.219,2.161,.178,.436,white);
   quad(xyz(x-1.023,3.037,.312),xyz(x+1.023,3.037,.312),xyz(x,3.573,.312),xyz(x,3.573,.312),0xd0c3ae);
   for(const s of [-1,1])stroke(x+1.061*s,3.039,x,3.609,.437,.121,white);
 });
 // Keep the center line clear between the low wall, benches and railings.
 box(x,.016,.937,1.879,.277,2.181,0xcac5b8,'concrete',2.169);
 for(const s of [-1,1])box(x+s*3.764,.016,1.193,5.65,.277,3.228,0xcac5b8,'concrete',2.169);
 g.walks?.push([a,-16.244,b,-13.203]);
 for(let s of [-1,1]){
   const u=x+4.223*s;
   box(x+3.894*s,.112,2.626,5.39,.325,.263,0xc3b3a0);
   box(x+3.894*s,.414,2.626,5.474,.057,.295,0xd1c4ad);
   solids.push([x+3.894*s-2.694,z+2.501,x+3.894*s+2.694,z+2.767]);
   for(let j=0;j<5;j++)box(u,.711,.968+.094*j,2.218,.072,.083,0x997053);
   for(let t of [-1,1])box(u+t*.852,.284,1.151,.118,.448,.419,black);
   for(let j=0;j<4;j++)box(u,.854+.097*j,.934,2.208,.072,.079,0x976d4f);
   solids.push([u-1.113,z+.9,u+1.113,z+1.382]);
   pot(x+s*1.574,1.119,.337,{base:.286,tub:0x353434,flowers:true});
   for(let j=0;j<4;j++)box(x+s*.899,.224,.658+.534*j,.039,.76-.034*j,.042,black);
   for(let j=0;j<3;j++)box(x+s*.899,.973-.034*j,.921+.534*j,.057,.054,.572,black)
 }
 for(let j=0;j<3;j++)box(x,.064,2.639-.255*j,1.882,.128+.049*j,.278,0xd0c6b7);
 box(x-5.644,.311,2.012,1.226,1.267,.147,0x393b3c);
 text('ART@BAINBRIDGE',x-5.644,1.244,2.095,1.157,.196,white);
 text('Princeton University Art Museum',x-5.644,1.133,2.095,1.19,.103,white,'500 92px Georgia');
 addShop('Art@Bainbridge',158,a,b);
 g.level(x,z,()=>{
   for(const s of [-1,1]){
     at(s>0?b:a,z-6.653,s*PI/2);
     for(let j=-1;j<=1;j++)for(let y of [1.117,4.025])sash(j*3.982,y,.942,1.568,{rows:6,cols:3,shutters:black});
     box(0,6.027,.079,13.629,.162,.322,white)
   }
 });
}

function theater(g){
 const {at,box,wall,quad,xyz,stroke,entry,text,building,display,
         canvas,pot,addShop,solids,landmarks}=g;
 const a=212.386,b=222.404,x=(a+b)/2,z=-24.737,w=b-a;
 const dark=0x274f44,pine=0x477263,paint=0xf1e1c1;
 g.pave(210.27,231.44,-25.598,'concrete',0xd5cbbb);
 // Front planes are independent. The reader, poster wings and posts
 // stand about 1.9 m forward of the recessed pair of doorways.
 g.level(x,z,()=>{
   building(a,b,z,7.287,3.294,paint,{key:'base',base:2.718,paving:false});
   box(x,0,-.358,w,.148,.977,0xbcb6a7,'concrete',2.224);
   box(211.278,0,-29.556-z,2.22,3.742,4.922,paint);
   solids.push([210.168,-32.017,212.39,-27.095]);
   const point=(u,y,d)=>xyz(x+u,y,d);
   const peak=5.301,span=3.481,eave=4.157,face=1.391;
   quad(point(-span,eave,face),point(span,eave,face),point(0,peak,face),point(0,peak,face),paint);
   box(x,3.201,-2.973,span*2,.961,8.664,paint);
   const ceiling=3.168;
   box(x,ceiling,-2.962,w+.131,.136,8.743,dark);
   box(x,ceiling+.121,-2.984,w+.187,.073,8.832,pine);
   for(const s of [-1,1]){
     const r=s*span,v=s*(w/2+.136);
     quad(point(r,eave,face+.104),point(0,peak+.068,face+.104),
          point(0,peak+.068,-7.35),point(r,eave,-7.35),0x426357);
     quad(point(r,eave-.024,face-.072),point(v,ceiling+.18,face-.072),
          point(v,ceiling+.18,-7.36),point(r,eave-.024,-7.36),0x5c6759);
     quad(point(r,eave,face-.081),point(v,ceiling+.171,face-.081),
          point(r,ceiling+.171,face-.081),point(r,ceiling+.171,face-.081),paint);
     stroke(x+r,eave-.019,x,peak+.046,face+.135,.118,dark);
     stroke(x+r*.954,eave-.094,x,peak-.108,face+.116,.069,pine);
     box(x+s*4.034,0,.223,1.954,ceiling,2.166,paint);
     box(x+s*4.034,0,1.343,1.946,.432,.108,0xb3a28a);
     solids.push([x+s*4.034-.977,z-.853,x+s*4.034+.977,z+1.306]);
     box(x+s*4.921,.073,1.367,.123,3.091,.159,pine);
     // The clear opening of the east door is about 85 cm after
     // allowing for the frame. Keep both side lights inside the reveal.
     entry(x+s*1.978,2.1,2.761,dark,{doors:1,z:-.491,flare:.591,glass:'glazing',panel:.456});
     box(x+s*.853,.147,.027,.099,2.425,.163,pine);
     box(x+s*3.069,0,1.331,.162,3.191,.172,dark);
     box(x+s*3.069,0,1.331,.224,.421,.228,pine);
     box(x+s*3.069,2.91,1.331,.222,.26,.236,pine)
   }
   box(x,eave-.077,face-.069,2*span+.136,.127,.281,dark);
   box(x,eave+.017,face-.052,2*span+.281,.046,.299,pine);
   box(x,peak-.051,-2.904,.128,.159,8.703,pine);
   landmarks.gardenLobby=point(0,peak+.046,face+.135);
   landmarks.gardenCanopyLeft=point(-span,eave,face+.104);
   landmarks.gardenCanopyRight=point(span,eave,face+.104);
   // Take the sloping pavement up to the east threshold, where
   // the rising ground on the west would leave a lip at this level.
   const ramp=(u,y,v)=>xyz(x+u,y,v);
   const top=.148,mid=.054,edge=.038+17*(top-mid);
   const edgeY=[.084,mid,mid,.025],sides=[1.079,1.519,2.437,2.806];
   for(let j=0;j<3;j++){
     const l=sides[j],r=sides[j+1];
     quad(ramp(l,top,.038),ramp(r,top,.038),ramp(r,edgeY[j+1],edge),ramp(l,edgeY[j],edge),
          0xbeb5a5,'concrete',(r-l)/2.066,.792)
   }
   landmarks.gardenThreshold=ramp(1.978,top,.038);
   landmarks.gardenApproach=ramp(1.978,mid,edge);
   box(x,.146,.062,1.587,2.541,.28,dark);
   display(x-.766,x+.766,2.42,pine,{bottom:1.232,rail:1.894,panes:2,z:.25,glass:'tickets'});
   const counter=top+1.09;
   box(x,counter-.119,.463,1.662,.119,.336,0x5c5542);
   landmarks.gardenCounter=xyz(x,counter,.631);
   text('TICKETS',x,2.47,.214,.86,.141,white);
   // Fixed lettering on the gable, with changing listings on the
   // separate white reader below. Use broken lines for the film names.
   text('PRINCETON',x,4.565,face+.055,1.564,.224,0x38483e,'700 88px Georgia');
   text('GARDEN THEATRE',x,4.286,face+.057,2.186,.241,0x354539,'700 88px Georgia');
   box(x,3.32,1.41,4.099,.789,.258,0x35483e);
   box(x,3.369,1.561,3.993,.683,.071,0xfff8df);
   // Warm marquee soffit downlights along the front portico ceiling.
   for(let b=-3;b<=3;b++){
     box(x+b*.86,3.13,1.18,.14,.04,.14,0xffe9b5)
   }
   for(const y of [3.589,3.819])wall(x,y,1.609,3.974,.013,0xada588);
   for(let row=0;row<3;row++){
     const y=3.437+.228*row;
     for(let i=0;i<3;i++)for(let j=0;j<10;j++){
       if((i*3+j*5+row+5)%11===2)continue;
       const u=x+(i-1)*1.142+(j-4.5)*.095;
       wall(u,y,1.618,.042+.024*sin(i+j),.092,0x393933)
     }
   }
   landmarks.gardenMarquee=point(0,4.053,1.596);
   landmarks.gardenReaderWest=point(-1.996,4.053,1.596);
   landmarks.gardenReaderEast=point(1.996,3.369,1.596);
   landmarks.gardenDoorWest=point(-3.021,2.646,-.491);
   landmarks.gardenDoorEast=point(3.021,.149,-.491);
   // Under the canopy, the glazed booth projects beyond the doors.
   for(const s of [-1,1]){
     box(x+s*.776,.153,.278,.081,2.345,.214,pine);
     wall(x+s*1.984,1.496,-.429,.501,.194,0xd3c39e);
     wall(x+s*1.984,1.538,-.42,.284,.049,0x61604f)
   }
   box(x,.189,.229,1.369,.676,.104,pine);
   box(x,.217,.297,1.282,.593,.033,dark);
   box(x,.281,.324,1.177,.465,.035,0x395f51);
   // Two original poster drawings, independent of the rotating program.
   const posters=canvas('Garden lobby posters',512,384,c=>{
     const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
     const disk=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()};
     rect(0,0,256,384,'#184957');
     disk(154,119,86,'#e7995c');
     for(let i=0;i<12;i++){
       const y=155+33*cos(i*4.48);
       rect(i*22,y,24,316-y,i%2?'#183235':'#112b3d');
       for(let j=0;j<4;j++)rect(i*22+4,y+j*18+14,7,6,'#eed08d')
     }
     rect(48,330,160,11,'#f8e4ad');rect(73,352,114,4,'#f8e4ad');
     rect(256,0,256,384,'#ddce9b');
     c.save();c.translate(256,0);c.beginPath();c.rect(0,0,256,384);c.clip();
     disk(136,147,97,'#bb553c');
     for(let i=0;i<10;i++){
       c.beginPath();c.moveTo(-3,287-i*10);
       c.quadraticCurveTo(159,323-i*13,263,61+i*17);
       c.lineTo(260,320);c.lineTo(-3,320);c.closePath();
       c.fillStyle=i%2?'#26525b':'#191f2a';c.fill()
     }
     for(const s of [-1,1]){
       c.strokeStyle='#f1e1b3';c.lineWidth=6;c.beginPath();
       c.moveTo(125,148);c.quadraticCurveTo(125+s*29,106,125+s*69,111);c.stroke()
     }
     rect(36,289,181,14,'#eedabc');rect(54,337,148,9,'#44322b');rect(88,355,84,4,'#44322b');
     c.restore()
   });
   for(const s of [-1,1]){
     const u=x+s*4.094;
     box(u,.984,1.378,.895,1.419,.143,dark);
     wall(u,1.034,1.459,.824,1.306,0xecdebe);
     const left=s>0?.506:.006,right=left+.488;
     const p=(i,y)=>xyz(u+i*.388,y,1.472);
     quad(p(-1,1.048),p(1,1.048),p(1,2.323),p(-1,2.323),0xffffff,posters,1,1,.911,
         [left,.008,right,.008,right,.992,left,.992]);
     box(u,2.402,1.41,.931,.078,.236,pine);
     landmarks[s<0?'gardenPosterWest':'gardenPosterEast']=p(0,1.691)
   }
 });
 for(const s of [-1,1])pot(x+s*3.946,1.996,.241,{base:.099,tub:dark,flowers:true});
 addShop('Princeton Garden Theatre',160,a,b);
 at();
 solids.push([x-.831,z,x+.831,z+.631]);
 auditorium(g,pine);
 sideExit(g,dark,pine);
 theaterBeds(g)
}

// Separate low beds flank a continuous path from the street to the
// box office. The west bed ends just beyond the museum garden wall.
function theaterBeds(g){
 const {at,box,floor,tree,solids,landmarks}=g;
 at();
 for(const [l,r,n,s] of [[210.351,213.349,-20.53,-14.423],[220.627,225.976,-19.08,-14.286]]){
   const x=(l+r)/2,z=(n+s)/2,w=r-l,d=s-n;
   for(const t of [-1,1]){
     box(x+t*w/2,.059,z,.219,.532,d+.118,0xb7a897,'concrete',1.953);
     box(x+t*w/2,.58,z,.268,.061,d+.201,0xcec5b1);
     box(x,.059,z+t*d/2,w-.176,.531,.216,0xbaad9c,'concrete',1.953);
     box(x,.582,z+t*d/2,w-.214,.059,.267,0xccc6b7)
   }
   floor(x,.542,z,w-.169,d-.188,0x726047,'grass',1.198,1.411);
   for(let j=0;j<4;j++){
     const bz=n+.8+j*(d-1.6)/3;
     g.plant(x+(j%2?-.45:.45),bz,.78,.42,j%2?0x68864f:0x7b985c,5)
   }
   solids.push([l-.11,n-.11,r+.11,s+.11])
 }
 tree(211.331,-17.589,4.163,.797);
 tree(223.693,-17.799,12.013,1.028);
 landmarks.gardenBedWest=[213.349,.619,-14.423];
 landmarks.gardenBedEast=[220.627,.618,-19.08]
}

// The main ridge is nearly level. Roof returns rise from about 10.5 m
// above the lawn at the lobby to 12 m near the end on Vandeventer.
function auditorium(g,pine){
 const {box,quad,solids}=g,mid=212.563,half=9.957,back=-60.039,front=-31.917;
 const roof=0x665e55,paint=0xeedfc2,centre=(front+back)/2;
 g.level(mid,-45.49,()=>{
   box(mid,0,centre,half*2,7.683,front-back,paint);
   solids.push([mid-half,back,mid+half,front]);
   for(const s of [-1,1]){
     const u=mid+half*s;
     quad([u,7.683,front+.075],[mid,11.127,front+.075],[mid,11.127,back-.078],[u,7.683,back-.078],roof);
     box(u,7.48,centre,.243,.281,front-back+.174,pine)
   }
   for(const v of [front+.031,back-.028])
     quad([mid-half,7.668,v],[mid+half,7.668,v],[mid,11.127,v],[mid,11.127,v],paint);
   for(const v of [-55.322,-41.916])box(mid,11.068,v,1.207,.473,1.223,pine);
   highGable(g,mid,front,half,pine);
   box(204.193,7.889,-59.829,1.072,3.817,1.026,paint);
   box(204.193,11.69,-59.829,1.224,.171,1.18,0x9e978c);
   // Two views locate the blind arch on the short north return.
   // The lower curve begins just west of it. Two dark wall lamps
   // bracket the centre of the return when seen from 9 Vandeventer.
   const points=[[219.14,-60.031],[218.955,-61.16],[218.462,-62.742],
     [217.352,-63.781],[215.491,-64.523],[213.46,-64.972],
     [212.107,-65.019],[209.674,-64.59],[207.226,-63.51],[205.77,-61.949],[205.009,-59.92]];
   const ridge=212.216;
   for(let i=1;i<points.length;i++){
     const p=(j,y,k=1)=>{
       const [x,z]=points[j];
       return [ridge+(x-ridge)*k,y,back+(z-back)*k]
     };
     const l=i-1;
     quad(p(l,0),p(i,0),p(i,6.184),p(l,6.184),paint);
     quad(p(l,6.127,1.017),p(i,6.127,1.017),p(i,6.312,1.017),p(l,6.312,1.017),pine);
     quad(p(l,6.308,1.017),p(i,6.308,1.017),[ridge,7.114,back+.009],[ridge,7.114,back+.009],pine)
   }
   solids.push([205.868,-62.573,218.476,back],[207.739,-63.946,217.011,-62.567],
     [209.652,-64.62,215.026,-63.941]);
   for(const i of [2,6]){
     const [x,z]=points[i],[u,v]=points[i+1];
     g.at(x,z,Math.atan2(z-v,u-x));
     box(0,2.141,.089,.286,.116,.208,0xe2d4b3);
     box(0,2.238,.132,.391,.177,.359,bronze);
     g.landmarks[i===2?'theatreLampEast':'theatreLampWest']=g.xyz(0,2.296,.124)
   }
   deck(g)
 })
}

function deck(g){
 const {at,box,wall,stroke,landmarks,xyz}=g;
 const wood=0xb49775,posts=0xc0a17b;
 // The larger returns above the rounded wall occupy the same area
 // as the raised platform. Only the outside rail and supports are
 // clear in the two views. Keep the space behind the rail open.
 at(215.188,-62.745,PI/2);
 box(0,8.016,-2.766,5.303,.171,5.746,wood);
 for(const u of [-2.535,0,2.535]){
   box(u,5.81,0,.108,2.304,.108,bronze);
   box(u,7.835,-2.756,.131,.193,5.688,bronze)
 }
 for(const s of [-1,1]){
   stroke(s*2.579,5.779,0,7.979,.044,.146,bronze);
   stroke(s*2.579,5.779,s*2.572,7.988,.044,.143,bronze)
 }
 const rail=width=>{
   for(let j=0;j<=4;j++)box(width*(j-2)/4,8.149,0,.084,1.071,.101,posts);
   for(const y of [8.291,9.184])box(0,y,0,width+.191,.089,.107,wood);
   for(let i=-14;i<=14;i++)wall(width*i/30,8.319,.018,.042,.879,posts)
 };
 box(0,5.592,-.019,5.392,.192,.148,bronze);
 rail(5.165);
 landmarks.theatreDeckSouth=xyz(-2.645,8.038,0);
 landmarks.theatreDeckNorth=xyz(2.645,8.038,0);
 at(212.418,-65.342,PI);
 rail(5.526);
 landmarks.theatreDeckWest=xyz(2.763,8.038,0);
 for(const u of [-2.746,0,2.746])box(u,5.632,-.041,.112,2.461,.112,bronze);
 for(const s of [-1,1])stroke(s*2.703,5.664,0,7.941,.019,.126,bronze);
 // Continue the low roof beneath the projecting corner brackets.
 box(0,5.581,-.464,5.653,.171,.937,bronze);
 for(const s of [-1,1])box(s*2.704,5.151,-.368,.149,.547,.977,bronze);
 at()
}

function sideExit(g,dark,pine){
 const {level,at,box,wall,arch,landmarks,xyz,floor}=g;
 const end=-58.082,x=222.52;
 at(x,end,PI/2);
 level(x,-59.55,()=>{
   // The ashlar base dies out at the start of the curve. Keep the
   // tall blind arch and the glazed fanlight on separate centres.
   for(const [u,length] of [[-13.398,25.496],[1.377,1.318]]){
     box(u,0,.061,length,.973,.136,0xb7a78e,'masonry',1.93);
     box(u,.946,.084,length+.018,.126,.178,0xd4c8b2)
   }
   box(0,0,.059,1.413,2.491,.122,pine);
   wall(0,.132,.132,1.165,2.276,dark);
   for(const s of [-1,1])for(const y of [.316,1.39])wall(s*.267,y,.15,.469,.916,0x335a4e);
   wall(.409,1.127,.159,.071,.163,0xc1a978);
   arch(0,2.462,.128,.596,pine,{rays:5});
   landmarks.theatreSideDoor=xyz(0,2.463,.128)
 });
 at(220.411,-60.039,PI);
 level(212.563,-45.49,()=>{
   const y=5.418;
   wall(0,.461,.026,.916,y-.461,0xd7c7a8);
   for(const s of [-1,1])box(.492*s,.413,.054,.094,y-.408,.087,0xf2e5c9);
   arch(0,y,.111,.455,0xf2e5c9,{width:.097,fill:0xd7c7a8});
   landmarks.theatreBlindArch=xyz(0,y+.552,.111)
 });
 level(x,-59.55,()=>{
   box(-.489,0,.062,3.441,.974,.138,0xb7a78e,'masonry',1.93);
   box(-.489,.943,.086,3.462,.136,.181,0xd4c8b2);
   landmarks.theatreBaseEnd=xyz(1.23,1.062,.136)
 });
 at();
 floor(224.516,.084,end,4.211,1.836,0xc5baac,'concrete',1.892,.875);
 g.walks?.push([x,-58.953,226.563,-57.203])
}

// The upper light, vent and large gable share an axis about five metres
// west of the covered entrance. At 158 Nassau they line up over the
// poster on the left, with the arched centre clear above the lobby roof.
function highGable(g,x,z,half,pine){
 const {at,box,sash,arch,stroke,landmarks,xyz}=g;
 at(x,z);
 const dark=0x284c42;
 for(const s of [-1,1]){
   stroke(s*half,7.688,0,11.136,.123,.157,dark);
   stroke(s*(half-.352),7.609,0,10.929,.153,.081,pine);
   sash(s*.947,6.852,.522,1.619,{frame:pine,rows:4,cols:2,sill:0,z:.069});
   box(s*1.274,6.771,.188,.139,1.86,.162,dark);
   box(s*.621,6.771,.201,.128,1.831,.157,pine)
 }
 sash(0,6.827,1.048,1.778,{frame:pine,rows:4,cols:3,sill:0,z:.093});
 arch(0,8.639,.227,.518,pine,{width:.1,rise:.433,rays:5});
 box(0,6.729,.158,2.783,.133,.324,dark);
 box(0,8.461,.183,2.732,.111,.181,pine);
 box(0,10.727,-2.781,1.058,1.729,1.209,pine);
 for(let i=0;i<7;i++)g.wall(0,11.222+.153*i,-2.157,.856,.089,dark);
 box(0,12.401,-2.781,1.301,.147,1.467,dark);
 landmarks.gardenGable=xyz(0,11.136,.123);
 landmarks.gardenVent=xyz(0,12.548,-2.046);
 landmarks.gardenWindowHead=xyz(-1.244,9.172,.192);
 landmarks.gardenWindowSill=xyz(1.244,6.764,.192);
 at()
}
