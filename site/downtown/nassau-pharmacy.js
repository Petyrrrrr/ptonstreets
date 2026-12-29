// From the churchyard to the crossing at 182 Nassau. Primary references in
// evidence/sections/methodist.json. Private service gaps stop at the first
// screen. The public passage next to the Reading Room opens into a court.
const pale=0xe8daca,white=0xf3efdf,brown=0x40332b,black=0x242629,steel=0x777974;
const {PI,sin,cos}=Math;

export function pharmacyBlock(g){
 greene(g);
 mint(g);
 yogurt(g);
 salon(g);
 pharmacy(g);
 readingRoom(g);
 court(g);
 restaurants(g);
 offices(g)
}

function greene(g){
 const {at,xyz,quad,wall,box,pole,building,sash,cornice,awning,
        display,entry,text,addShop,solids}=g;
 const a=277.47,b=284.72,x=(a+b)/2,w=b-a,z=-12.56;
 building(a,b,z,14.134,10.273,0xf3c3ac,{key:'redbrick',base:3.641,frontLevel:true});
 g.level(x,z,()=>{
   // Dressed corners, raised swags and paired urns over a 1–2–1 pattern.
   for(const y of [4.062,6.824]){
     for(const u of [a+1.181,x-.651,x+.651,b-1.181]){
       sash(u,y,.938,1.859,{frame:white,rows:6,cols:3,sill:pale,lintel:pale,blind:u>x?.214:0});
       box(u,y+1.999,.148,.195,.206,.109,pale)
     }
   }
   for(const s of [-1,1]){
     const edge=x+s*w/2;
     for(let j=0;j<16;j++){
       const width=j%2?.273:.451;
       box(edge-s*width*.5,3.598+j*.385,.068,width,.364,.171,pale)
     }
   }
   cornice(a,b,9.976,white,.457,17);
   box(x,9.889,.095,w,.098,.304,pale);
   for(const u of [a+.355,b-.355]){
     for(const [y,l,d] of [[10.273,.413,.097],[10.387,.257,.074],[10.778,.444,.068],[10.864,.327,.084]])
       box(u,y,.116,l,d,l,pale);
     pole(u,10.429,.116,.121,.366,pale,.222,8);
     pole(u,10.925,.116,.126,.223,pale,.027,8)
   }
   for(let j=-1;j<=1;j++){
     const u=x+j*2.257;
     box(u,9.073,.086,1.906,.648,.121,0xe0cdb5);
     wall(u,9.122,.156,1.796,.542,0xb8987d);
     for(let k=0;k<12;k++){
       const p=(i,d)=>xyz(u+(i-6)*.127,9.601-.296*sin(i*PI/12)+d,.184);
       quad(p(k,0),p(k+1,0),p(k+1,.076),p(k,.076),pale)
     }
     for(let k=-1;k<=1;k++)wall(u+.753*k,9.194+.122*Math.abs(k),.193,.096,.251,pale)
   }
   box(x,3.024,.06,w,.671,.233,white);
 });
 const mid=280.507;
 for(let s of [-1,1]){
   const u=mid+s*1.732;
   display(u-1.021,u+1.021,3.165,white,{bottom:.375,panes:1,rail:2.532,glass:'dress'});
   box(u,.35,.12,2.06,.055,.15,pale);
   // A pair of simplified dress forms behind the glass.
   const c=s>0?0xa0755e:0x4c6363;
   const p=(t,h)=>xyz(u+t,h,.108);
   quad(p(-.176,1.135),p(.176,1.135),p(.234,1.699),p(-.234,1.699),c);
   quad(p(-.311,.696),p(.311,.696),p(.169,1.223),p(-.169,1.223),c);
   wall(u,1.674,.106,.141,.199,0xb99975)
 }
 entry(mid,1.363,3.121,white,{z:-.573,flare:.087});
 box(mid,.14,-.52,1.32,.07,.24,pale);
 box(mid,.24,-.52,1.18,.18,.04,0xd6a579,'brass');
 awning(mid,5.906,2.626,black,{reach:1.061,rise:.749,valance:.386});
 text('Greene Street',mid,2.657,1.095,2.587,.32,white,'italic 600 92px Georgia');
 for(const u of [277.577,283.429,284.616])box(u,.115,.045,.196,3.394,.287,white);
 // Detailed side residential/office entry door at 162 with casing, recessed panel, divided lite and kickplate.
 box(284.027,.12,.14,1.12,.09,.28,pale);
 box(284.027,2.98,.08,1.12,.12,.22,white);
 box(284.027,.131,.055,.956,2.926,.171,0x8a2827);
 box(284.027,.22,.145,.88,.18,.03,0xd6a579,'brass');
 box(284.027,.52,.148,.68,.84,.028,0x6e1f1e);
 wall(284.027,.57,.166,.58,.74,0x8a2827);
 wall(284.027,1.563,.153,.748,1.203,0x4c4b47,'lite');
 box(284.027,2.16,.162,.76,.03,.025,white);
 box(284.027,1.563,.162,.03,1.21,.025,white);
 box(284.334,1.022,.193,.053,.126,.097,0xd6a579,'brass');
 text('162',284.027,2.80,.172,.44,.16,white,'600 84px Georgia');
 addShop('Greene Street Consignment',162,a,283.472);
 at();
 g.level(280.593,-35.986,()=>box(280.593,0,-35.986,7.229,7.481,18.642,0xe8c9bc,'brickwork',2.024));
 solids.push([276.978,-45.307,284.208,-26.665])
}

function mint(g){
 const {at,xyz,wall,box,quad,stroke,building,sash,display,entry,cornice,
        text,addShop,solids,pot}=g;
 const a=284.72,b=292.62,x=(a+b)/2,z=-15.928;
 building(a,b,z,10.654,8.49,0xf6ebce,{key:'stucco',base:3.647,frontLevel:true});
 g.level(x,z,()=>{
   for(let i=0;i<33;i++)wall(x,3.588+i*.145,.022,b-a,.012,0xbcae98);
   cornice(a,b,8.241,white,.389);
   box(x,8.489,-6.13,b-a,3.057,9.047,0x9c8c7b,'stucco',2.064);
   quad(xyz(a,8.51,.241),xyz(b,8.51,.241),xyz(b,11.554,-1.643),xyz(a,11.554,-1.643),0x836e58,'masonry',3.863,1.926);
   for(let i=-1;i<=1;i++){
     const u=x+i*2.487;
     sash(u,4.645,1.173,2.151,{rows:4,cols:2,sill:white,lintel:white});
     box(u,8.741,-.851,1.518,1.791,1.567,0xe3d3bc,'stucco',2.069);
     sash(u,8.873,.871,1.462,{frame:white,rows:4,cols:2,z:-.046});
     quad(xyz(u-.781,10.494,-.026),xyz(u+.781,10.494,-.026),xyz(u,11.092,-.026),xyz(u,11.092,-.026),pale);
     for(const s of [-1,1]){
       const d=u+s*.871;
       quad(xyz(d,10.447,.077),xyz(u,11.166,.077),xyz(u,11.166,-1.747),xyz(d,10.447,-1.747),0x877669);
       stroke(d,10.447,u,11.166,.091,.102,white)
     }
   }
 });
 for(const s of [-1,1]){
   const u=x+s*2.28;
   display(u-1.327,u+1.327,3.164,brown,{bottom:.668,panes:2,rail:2.54,glass:'restaurant'});
   box(u,.64,.12,2.66,.055,.16,pale);
   pot(u,1.607,.296,{tub:0x7d664f,flowers:true})
 }
 entry(x,1.942,3.134,brown,{glass:'restaurant',z:-.344,doors:2,flare:.121});
 box(x,.14,-.30,1.90,.07,.22,pale);
 box(x,.23,-.30,1.76,.17,.04,0xd6a579,'brass');
 for(const s of [-1,1]){
   const lx=x+s*1.08;
   box(lx,2.14,.15,.12,.32,.16,black);
   box(lx,2.19,.18,.08,.20,.10,0xffe4ad)
 }
 box(x,3.044,.077,b-a,.621,.242,0x365647);
 box(x,3.05,.202,b-a-.16,.035,.03,0xd6a579);
 box(x,3.62,.202,b-a-.16,.035,.03,0xd6a579);
 text('The Mint',x,3.109,.214,2.485,.457,white,'italic 600 92px Georgia');
 text('164',x,2.64,-.26,.42,.20,white,'600 84px Georgia');
 addShop('The Mint',164,a,b);
 // Narrow fire escape on the exposed east wall. The bend beyond the
 // service opening is intentionally closed to the walking path.
 g.pave(b,295.58,-16.304);
 at(b,-18.887,PI/2);
 g.level(x,z,()=>{
   for(const y of [4.144,7.718]){
     box(-.281,y,.641,3.781,.119,1.347,steel);
     for(let j=0;j<17;j++)wall(-2.051+.224*j,y,1.293,.033,.924,black);
     for(let k=0;k<2;k++)box(-.264,y+.167+k*.729,1.288,3.817,.061,.081,black);
     for(let j=0;j<12;j++)box(-2.025+.305*j,y-3.417+.289*j,.724,.317,.076,.732,steel);
     stroke(-2.041,y-2.617,1.354,y+.783,1.109,.068,black)
   }
 });
 at();
 box(294.103,.081,-16.325,3.031,1.924,.11,0x65665e);
 for(let j=0;j<14;j++)wall(292.731+j*.21,.116,-16.245,.05,1.846,0x393c3a);
 solids.push([b,-16.396,295.58,-16.254])
}

function yogurt(g){
 const {at,box,wall,building,display,sash,pitched,awning,cornice,
         entry,addShop,text,solids}=g;
 const a=295.58,b=304.21,x=(a+b)/2,z=-11.888,grey=0x50575c;
 building(a,b,z,10.477,13.293,grey,{key:'stucco',base:3.677,frontLevel:true});
 g.level(x,z,()=>{
   pitched(a,b,13.268,14.733,10.377,0x625d56,{ridge:-4.906,over:.146,end:grey});
   cornice(a,b,12.98,white,.381,18);
   for(let y of [4.809,8.926])for(let i=-1;i<=1;i++){
     const u=x+i*2.651;
     sash(u,y,1.177,2.332,{frame:white,sill:white,rows:2,cols:1,blind:(i+1)*.146});
     box(u,y+2.553,.158,1.692,.204,.331,white);
     box(u,y+2.779,.14,1.842,.133,.447,white);
     for(let s of [-1,1]){
       box(u+s*.618,y+2.296,.112,.146,.338,.297,white);
       box(u+s*.642,y-.245,.111,.132,.187,.204,white)
     }
   }
 });
 for(const s of [-1,1]){
   const u=x+2.549*s;
   display(u-1.549,u+1.549,3.433,0x4a4843,{bottom:.485,rail:2.684,glass:'yogurt',panes:2});
   for(let j=-1;j<=1;j++)wall(u+j*.448,1.193,.181,.287,.273,[0xe9b397,0xd7daab,0xf8dfa6][j+1])
 }
 entry(x,2.011,3.422,0x393834,{glass:'counter',doors:2,z:-.439,flare:.149});
 for(const u of [a+.113,b-.113])box(u,.117,.088,.241,3.704,.3,white);
 cornice(a,b,3.497,white,.346);
 awning(x,8.323,2.592,0xe58161,{reach:1.206,rise:.956,valance:.389});
 text('Fruity Yogurt',x,2.618,1.248,3.646,.345,white,'600 92px Georgia');
 addShop('Fruity Yogurt',166,a,b);
 at();
 g.level(x,-25.377,()=>box(x,0,-25.377,b-a,11.738,6.04,grey,'stucco',2.129));
 solids.push([a,-28.397,b,-22.357])
}

function salon(g){
 const {at,box,quad,xyz,wall,arch,stroke,building,entry,display,sash,
        cornice,awning,addShop,text,solids}=g;
 const a=304.21,b=316.71,x=(a+b)/2,z=-11.617,w=b-a;
 building(a,b,z,14.017,7.435,white,{key:'stucco',base:3.711,frontLevel:true});
 g.level(x,z,()=>{
   for(let j=0;j<23;j++)wall(x,3.819+j*.146,.017,w,.014,0xc2b9a9);
   cornice(a,b,7.151,white,.442,21);
   for(let i=-2;i<=2;i++)sash(x+i*2.387,4.41,1.215,2.094,{rows:4,cols:2,lintel:white});
   // A three-window cross gable interrupts the broad gray roof.
   box(x,7.419,-7.122,w,3.609,13.634,0xcec3b8,'stucco',2.462);
   quad(xyz(a,7.411,.387),xyz(b,7.411,.387),xyz(b,12.065,-2.627),xyz(a,12.065,-2.627),0x767574,'masonry',5.223,2.383);
   quad(xyz(a,12.065,-2.627),xyz(b,12.065,-2.627),xyz(b,12.444,-9.426),xyz(a,12.444,-9.426),0x777772);
   box(x,7.427,-1.265,7.042,3.158,2.734,white,'stucco',2.149);
   for(let i=-1;i<=1;i++)sash(x+i*2.172,7.978,1.073,1.914,{rows:4,cols:2,z:.114,lintel:white});
   quad(xyz(x-3.51,10.508,.115),xyz(x+3.51,10.508,.115),xyz(x,12.335,.115),xyz(x,12.335,.115),white);
   for(const s of [-1,1]){
     quad(xyz(x+s*3.679,10.397,.287),xyz(x,12.413,.287),xyz(x,12.413,-3.541),xyz(x+s*3.679,10.397,-3.541),0x6e6864);
     stroke(x+s*3.639,10.412,x,12.371,.313,.134,white)
   }
   wall(x,10.748,.137,.636,.547,0x484843);
   for(let j=0;j<4;j++)wall(x,10.819+j*.116,.153,.632,.031,0x948674);
   arch(x,11.302,.256,.322,white,{rise:.276,width:.083,steps:9});
   box(x,10.657,.188,1.011,.095,.287,white);
   box(x,3.052,.043,w,.663,.211,0xe4e2db);
 });
 for(const u of [a+.139,x,b-.139])box(u,.117,.047,.277,3.608,.273,white);
 display(a+.252,308.731,3.127,white,{glass:'salon',bottom:.539,panes:3});
 box((a+.252+308.731)/2,.50,.11,308.731-(a+.252)+.04,.06,.16,pale);
 entry(309.51,1.459,3.119,white,{glass:'salon',z:-.541,flare:.113});
 box(309.51,.14,-.48,1.40,.07,.22,pale);
 box(309.51,.23,-.48,1.26,.17,.04,0xd6a579,'brass');
 text('170',309.51,2.60,-.45,.42,.20,white,'600 84px Georgia');
 // Brighten the adjacent black-framed 170B storefront with stone bulkhead sill, interior backing and transoms.
 display(310.682,314.966,3.274,black,{glass:'gallery',bottom:.509,panes:3,rail:2.54,tint:0xdad5c8,plinth:0x393c40});
 box((310.682+314.966)/2,.48,.12,314.966-310.682+.04,.06,.16,0x7e8184);
 entry(315.734,1.457,3.243,black,{glass:'office',z:-.397,flare:.129});
 box(315.734,.14,-.34,1.40,.07,.22,pale);
 box(315.734,.23,-.34,1.26,.17,.04,0xb4b8ba);
 box(316.12,1.06,-.32,.04,.28,.06,0xd0d4d6);
 awning(307.357,5.943,2.546,0x1f334d,{reach:1.333,rise:.942,valance:.451});
 text('C O S M O   B L E U',307.357,2.607,1.369,3.647,.314,white);
 addShop('Cosmo Bleu Salon',170,a,x);
 g.pave(b,318.72,-15.324);
 at();
 box(317.697,.088,-15.251,2.068,2.313,.176,0x4f554f);
 solids.push([b,-15.348,318.72,-15.153]);
 for(let j=0;j<11;j++)wall(316.767+j*.182,.161,-15.133,.034,2.171,0x252e28)
}

// Deep stone piers and silver fans tie the two apartment floors together.
// The lower orange-red cloth is distinct from the cut letters on the stone.
function pharmacy(g){
 const {at,box,wall,stroke,building,display,entry,text,addShop,awning,
        solids,canvas}=g;
 const a=318.72,b=332.06,x=(a+b)/2,w=b-a,z=-11.31;
 const stone=0xffefd5,silver=0xd8dad6,red=0xf43e24;
 const limestone=canvas('Carved pharmacy limestone',128,128,c=>{
   c.fillStyle='#f7f4eb';c.fillRect(0,0,128,128);
   let seed=172;
   const jitter=()=>((seed=seed*16807%2147483647)/2147483647);
   for(let j=0;j<1500;j++){
     c.fillStyle=j%2?'#fffcf267':'#b3a78926';
     c.fillRect(128*jitter(),128*jitter(),1+3*jitter(),.6+1.4*jitter())
   }
 });
 building(a,b,z,10.05,11.965,stone,{key:limestone,base:4.261,frontLevel:true});
 const rope=canvas('Pharmacy cable moulding',32,256,c=>{
   for(let i=-1;i<=8;i++){
     const y=i*32,d=c.createLinearGradient(0,y,19,y+27);
     d.addColorStop(0,'#74634c');d.addColorStop(.32,'#f5e6c9');
     d.addColorStop(.71,'#cebb9a');d.addColorStop(1,'#83745e');
     c.beginPath();c.moveTo(0,y);c.lineTo(32,y-16);c.lineTo(32,y+16);c.lineTo(0,y+32);
     c.closePath();c.fillStyle=d;c.fill()
   }
 });
 const center=324.553;
 g.level(x,z,()=>{
   const lights=[2,3,3,2],d=.707,step=(w-.426-5*d)/10;
   let u=a+.213+d/2;
   for(let i=0;i<=lights.length;i++){
     box(u,4.219,.124,d,7.719,.277,stone,limestone,2.415);
     for(let j=0;j<13;j++)wall(u,4.347+j*.581,.274,d,.014,0xafa38f);
     for(const s of [-1,1]){
       box(u+s*(d/2-.074),4.684,.263,.139,7.085,.157,0xb4aa91);
       wall(u+s*(d/2-.074),4.768,.352,.117,6.895,0xffffff,rope,s,3.73)
     }
     box(u,11.658,.179,d+.054,.332,.363,stone);
     if(i===lights.length)break;
     const slot=lights[i]*step,v=u+(d+slot)/2;
     u+=d+slot;
     wall(v,4.591,.034,slot,6.732,0x4d4840);
     for(const y of [5.666,8.817]){
       g.reflection(v,y,.048,slot-.128,2.034,0x66716e);
       wall(v,y+.953,.087,slot-.11,.072,0x393939);
       for(let j=0;j<lights[i];j++){
         const p=v-slot/2+(j+.5)*step;
         const blind=((i*5+j*3+(y>8?3:1))%7)*.091;
         if(blind)wall(p,y+2.007-blind,.064,step-.103,blind,0xbcb8a8,'lite');
         if(j)wall(p-step/2,y,.082,.066,2.045,0x323536)
       }
       box(v,y-.118,.087,slot,.134,.259,silver);
       // Embossed fan spreads to the underside of the sill.
       wall(v,y-1.042,.052,slot-.082,.928,0x797f7b);
       const r=(slot-.169)/2;
       for(let j=0;j<=8;j++){
         const angle=PI*j/8;
         stroke(v,y-.918,v+r*cos(angle),y-.918+.713*sin(angle),.097,.049,silver)
       }
       for(const s of [-1,1])for(let j=0;j<3;j++){
         const bottom=y-.991+j*.133;
         stroke(v,bottom,v+s*r,bottom+.432,.114,.059,0x545954);
         stroke(v,bottom+.027,v+s*r,bottom+.459,.126,.037,0xd4d6cf)
       }
     }
     for(let j=-2;j<=2;j++)wall(v+j*.227,10.991,.092,.088,.529,0xa89a83)
   }
   box(x,11.811,.118,w+.076,.183,.362,stone);
   box(x,3.289,.088,w,1.316,.298,stone,limestone,2.28);
   for(let k=0;k<9;k++)wall(a+(k+.5)*w/9,3.291,.241,.014,1.191,0xcfc1a8);
   box(x,4.494,.199,w,.144,.228,0xfbedd1);

   text('CVS/pharmacy',center,3.609,.293,5.942,.807,0xcb201c);
 });

 // The wider June view places both doors at the west end and a single
 // continuous display above the tiled plinth to their east.
 const tile=0x292827,metal=0xaead9f;
 entry(320.466,3.191,3.331,metal,{glass:'pharmacy',doors:2,flare:.279,z:-.522,tint:0xedece4});
 const left=322.062,right=330.291;
 display(left,right,3.361,metal,{bottom:.699,rail:2.618,panes:5,
    glass:'pharmacy',tint:0xfefdf8,plinth:tile});
 for(const y of [.332,.514])wall((left+right)/2,y,.133,right-left,.013,0x776e67);
 for(let u=left+.19;u<right;u+=.302)wall(u,.152,.136,.013,.442,0x6d6864);
 for(const u of [319.924,321.007])wall(u,1.251,-.464,.919,.095,red);
 for(const u of [a+.062,330.387,b-.061])box(u,.118,.073,.154,3.281,.224,tile);
 entry(331.191,1.348,3.282,red,{z:-.179,flare:.109,panel:.589,transom:2.424});
 text('172',331.192,2.579,-.112,.519,.311,white);
 awning(center,11.544,2.579,red,{valance:.435,rise:.945,reach:1.223});
 for(const s of [-1,1])text('CVS/pharmacy',center+s*2.886,2.604,1.264,4.071,.413,white);
 addShop('CVS Pharmacy',172,a,330.387);
 // The apartments step back at the eastern lot line. The lower retail
 // wing behind them reaches the block's parking court.
 at();
 for(const [l,n,r,s,h] of [[318.476,-38.631,330.579,-21.36,12.723],[317.927,-57.187,330.17,-38.631,6.826]]){
   g.level((l+r)/2,(n+s)/2,()=>box((l+r)/2,0,(n+s)/2,r-l,h,s-n,0xd8c2a6,'brickwork',2.085));
   solids.push([l,n,r,s])
 }
 at(332.06,-16.221,PI/2);
 g.level(x,z,()=>{
   for(const y of [5.687,8.83])for(const u of [-2.551,.482,3.101])
     g.sash(u,y,.837,1.836,{frame:brown,cols:1,rows:2,sill:stone})
 });
}

function readingRoom(g){
 const {at,xyz,box,wall,quad,stroke,building,cornice,display,entry,text,addShop,awning,solids}=g;
 const a=332.06,m=339.428,b=344.63,z=-10.67,x=(a+m)/2,y=(m+b)/2;
 const timber=0xb49568,green=0x315941,ink=0x35261c;
 building(a,b,z,13.562,4.446,white,{key:'stucco',base:3.522,frontLevel:true});
 g.level(341.536,-27.583,()=>box(341.536,0,-16.913,6.188,4.439,6.702,0xcfad89,'brickwork',2.112));
 solids.push([338.442,-30.934,b,-24.232]);
 g.level((a+b)/2,z,()=>{
   cornice(a,b,4.207,pale,.254);
   // The white sign, clerestory and short dormers all sit over the UPS
   // store. Their back slopes are hidden in the street view.
   box(x,2.859,.038,m-a-.084,.941,.204,white);
   box(x,3.733,.143,m-a-.092,.081,.248,0xc9c1b2);
   text('The UPS Store',x,2.991,.169,4.772,.693,ink);
   box(x,3.824,.068,m-a-.117,.396,.175,0xabaca0);
   for(let j=0;j<10;j++){
     const u=a+.406+.724*j;
     wall(u,3.87,.181,.651,.284,0x63706b,'lite');
     wall(u,3.87,.194,.034,.284,white)
   }
   quad(xyz(a,4.469,.213),xyz(m,4.469,.213),xyz(m,5.578,-1.339),xyz(a,5.578,-1.339),0x74746d);
   quad(xyz(m,4.426,-3.314),xyz(a,4.426,-3.314),xyz(a,5.578,-1.339),xyz(m,5.578,-1.339),0x696760);
   for(const s of [-1,1]){
     const u=x+1.711*s;
     box(u,4.441,-.648,1.556,.816,1.317,white,'stucco',1.85);
     wall(u,4.506,.039,1.252,.621,0x5a6462,'lite');
     for(const j of [-1,0,1])wall(u+.307*j,4.508,.053,.039,.621,white);
     wall(u,4.793,.055,1.239,.042,white);
     quad(xyz(u-.783,5.196,.021),xyz(u+.783,5.196,.021),xyz(u,5.68,.021),xyz(u,5.68,.021),white);
     for(const t of [-1,1]){
       quad(xyz(u+t*.881,5.163,.169),xyz(u,5.711,.169),xyz(u,5.711,-1.708),xyz(u+t*.881,5.163,-1.708),0x74746d);
       stroke(u+t*.881,5.163,u,5.711,.197,.082,white)
     }
   }
 });
 for(const [l,r] of [[a+.182,335.488],[337.09,m-.092]]){
   display(l,r,2.951,white,{glass:'courier',bottom:.512,rail:2.465,panes:2,tint:0xc2c5bf,plinth:0xe9e3d2});
   wall((l+r)/2,.653,.118,r-l-.186,.414,0x65533d);
   wall((l+r)/2,1.048,.124,r-l-.186,.056,0xe9ae36)
 }
 entry(336.289,1.588,2.924,white,{glass:'courier',z:-.369,flare:.165});
 for(const u of [a+.072,m-.052])box(u,.114,.098,.168,3.904,.285,white);
 text('174',336.291,2.517,-.306,.472,.277,white);
 addShop('The UPS Store',174,a,m);

 // The Reading Room is narrower. The window surround projects past the
 // pale wall and the door recess, with a green fabric shade above.
 box(y,3.083,.059,b-m,1.011,.273,white);
 box(y,3.266,.196,b-m-.291,.643,.137,green);
 text('CHRISTIAN SCIENCE',y,3.566,.279,3.743,.272,white,'600 92px Georgia');
 text('READING ROOM',y,3.295,.279,3.216,.263,white,'600 92px Georgia');
 entry(343.705,1.425,3.146,timber,{z:-.28,flare:.126,panel:.677});
 display(m+.19,342.953,3.167,timber,{glass:'reading',bottom:.694,z:.155,panes:3,rail:2.409,plinth:green});
 for(const u of [m+.124,342.942,b-.108]){
   box(u,.119,.163,.212,3.118,.437,white);
   box(u,.125,.177,.268,.326,.458,green)
 }
 for(let j=0;j<3;j++){
   const u=340.229+j*1.074;
   wall(u,.221,.296,.855,.284,0x213e32);
   wall(u,.248,.309,.796,.228,green);
   for(let k=-1;k<=1;k++){
     const v=u+.225*k;
     wall(v,.846,.262,.174,.248,[0xdac5a4,0x376458,0xe5dfd2][k+1]);
     wall(v,1.036,.272,.143,.019,0xa89572)
   }
 }
 box(341.278,.76,.251,3.228,.057,.079,timber);
 awning(y,b-m-.131,2.414,green,{rise:.819,reach:1.156,valance:.237});
 text('178',343.711,2.446,1.194,.435,.205,white);
 addShop('Christian Science Reading Room',178,m,b);
 at()
}

// The brick path is continuous from the sidewalk to the rear court. The
// street view establishes the opening. Only the mapping constrains the
// change in width, and the rear restaurant entrance is an approximation.
function court(g){
 const {at,box,wall,floor,solids,pave,entry,display,text,addShop,
        awning,pot,pole,trunks}=g;
 const l=344.63,r=346.75,d=349.2,end=-36.61,open=-25.53;
 pave(l,r,end,'masonry',0xc59176);
 g.walks?.push([r-.1,end,d,open+.067]);
 floor((r+d)/2,.095,(end+open)/2,d-r,open-end,0xc59176,'masonry',(d-r)/2.2,(open-end)/2.2);
 at();
 // Service fence at the far end and behind the Reading Room.
 box((l+d)/2,.102,end,d-l+.117,2.187,.131,0x625b4c);
 box(l-.013,.081,-33.792,.132,2.044,5.776,0x5b5547);
 solids.push([l-.149,end-.114,d+.144,end+.127],[l-.098,end,l+.052,-30.926]);
 for(let j=0;j<19;j++)wall(l+.113+j*.242,.131,end+.081,.221,2.119,j%2?0x837862:0x706758);
 for(const [s,x] of [[1,l],[-1,r]]){
   at(x,-18.184,s*PI/2);
   g.level(x,-10.81,()=>box(0,3.921,.04,14.844,.226,.236,pale));
   box(0,.077,.036,14.917,.312,.143,0x846657);
   for(const u of [-6.036,.167,6.069]){
     box(u,2.656,.082,.199,.27,.19,black);
     box(u,2.557,.174,.249,.184,.229,0xe9dcb1);
     box(u,2.736,.157,.298,.066,.294,brown)
   }
   for(const u of [-4.878,4.449])pole(u,.116,.11,.051,3.987,steel,.051,7)
 }
 at(d,-32.88,-PI/2);
 floor(0,.147,-.271,5.48,.947,0xc2b699,'concrete',2.543,.41);
 const green=0x225e55;
 display(-2.601,-.749,2.947,green,{bottom:.733,panes:2,rail:2.299,glass:'restaurant'});
 display(.749,2.601,2.947,green,{bottom:.733,panes:2,rail:2.299,glass:'diner'});
 entry(0,1.491,2.949,0x834431,{z:-.257,flare:.163});
 box(0,2.864,.023,5.424,.694,.213,white);
 text('TASTE OF MEXICO',0,2.966,.151,4.307,.486,green,'700 92px Georgia');
 awning(0,5.391,2.348,green,{reach:.793,rise:.576,valance:.205});
 for(const s of [-1,1])pot(2.743*s,.572,.35,{tub:0xa95b42,flowers:true});
 addShop('Taste of Mexico',180,-2.601,2.601);
 g.directory.at(-1).view=[345.682,-26.552,-.507,.061];
 at(0,-25.53);
 // A small directional blade faces the entrance to the passage.
 box(346.223,2.337,-.054,1.435,.444,.076,green);
 box(346.98,2.324,-.057,.129,.532,.148,black);
 text('Taste of Mexico',346.216,2.421,-.002,1.271,.269,white,'600 92px Georgia');
 at();
 for(const x of [344.942,348.866]){
   pole(x,.088,-35.968,.08,.918,black,.079);
   trunks.push([x,-35.968,.089])
 }
}

function restaurants(g){
 const {at,wall,box,building,display,entry,text,addShop,
        pitched,sash,solids}=g;
 const a=346.75,b=358.58,m=352.686,x=(a+b)/2,z=-10.81;
 const slate=0x8d8c81;
 building(a,b,z,14.72,4.462,slate,{key:'stucco',base:3.488,frontLevel:true});
 g.level(x,z,()=>{
   for(const y of [3.853,4.209])wall(x,y,.021,b-a,.022,0x5c5b55);
   for(let j=0;j<9;j++)wall(a+.537+1.407*j,3.529,.023,.022,.707,0x595850);
   box(x,4.367,.048,b-a,.154,.272,0xb4b1a1);
 });
 for(const u of [a+.138,m,b-.138]){
   box(u,.104,.062,.286,3.672,.276,slate);
   for(let j=0;j<9;j++)wall(u,.473+.371*j,.217,.276,.017,0x4f4f4c)
 }
 const gold=0xeac055,tangerine=0xdc762f,leaf=0x306147;
 display(a+.276,350.927,3.167,black,{glass:'restaurant',bottom:.518,panes:3,rail:2.404,tint:0x9fadaa});
 entry(351.743,1.49,3.072,black,{glass:'restaurant',z:-.47,flare:.098});
 box(349.715,2.673,.137,5.632,.842,.297,gold);
 text('Thai Delight',349.716,2.756,.303,4.302,.677,0x6e3425,'italic 700 92px Georgia');
 addShop('Thai Delight',180,a,m);
 display(352.867,356.653,3.142,black,{bottom:.473,panes:2,rail:2.404,glass:'counter'});
 entry(357.483,1.618,3.113,black,{glass:'grill',z:-.495,flare:.164});
 box(355.652,2.718,.131,5.699,.862,.296,white);
 text('MADRAS',354.459,2.897,.298,2.483,.561,leaf);
 text('DOSA CO.',357.036,2.897,.298,2.411,.561,tangerine);
 addShop('Madras Dosa Company',180,m,b);
 // A gabled structure behind the one-storey shops. Its western wall has
 // an opening for the side door modeled in court().
 at(349.2,-32.335,-PI/2);
 g.level(349.2,-32.335,()=>{
   box(0,0,-5.051,13.61,3.334,8.658,0xcab196,'brickwork',2.088);
   box(0,3.334,-4.69,13.61,4.498,9.38,0xe6d8bf,'stucco',2.12);
   for(const [p,q] of [[-6.805,-3.153],[2.093,6.805]])
     box((p+q)/2,0,-.36,q-p,3.334,.726,0xcab196,'brickwork',2.088);
   for(let j=-2;j<=2;j++)sash(j*2.509,4.886,.951,1.827,{rows:4,cols:2});
   pitched(-6.805,6.805,7.711,11.875,9.38,0x695d55,{over:.123});
 });
 solids.push([349.2,-39.14,b,-25.53])
}

// A brick-floored vestibule recedes at the east end of 182.
// The three sets of four windows are on the same plane as the banks of
// glass below. A level upper storey rises behind the front parapet.
function offices(g){
 const {at,box,wall,floor,pave,display,sash,entry,text,addShop,
        solids}=g;
 const a=358.58,b=379.47,z=-10.43,w=b-a,x=(a+b)/2;
 const tan=0xd6c3a4,sand=0xa38e71,ink=0x282828,green=0x137856;
 pave(a,b,z-1.03);
 at(0,z);

 g.level(x,z,()=>{
   box(x,3.648,-16.799,w,7.552,33.598,tan,'stucco',2.971);
   // Measured against the entrance, the upper roof is close to 14.17 m
   // for most of its length, even where the ground drops over 2 m.
   for(const [start,stop,height] of [[3.188,29.638,14.171],[29.638,33.598,11.538]])
     box(x,11.2,-(start+stop)/2,w-.319,height-11.2,stop-start,0xbaa98c,'stucco',2.88);
   box(366.26,14.159,-14.943,9.024,1.073,7.684,0xa39d8d);
   for(const y of [3.399,6.468,10.742]){
     box(x,y,.127,w,.148,.429,sand);
     box(x,y+.141,.181,w+.099,.286,.498,tan);
     box(x,y+.426,.228,w+.107,.117,.362,0xe7d8bb)
   }
   for(let j=0;j<3;j++){
     const u=a+(.5+j)*w/3;
     for(const y of [4.349,7.794]){
       wall(u,y-.087,.035,5.723,1.839,0x625b4e);
       for(let k=0;k<4;k++){
         const v=u+(k-1.5)*1.388;
         sash(v,y,1.253,1.666,{frame:ink,glass:0x66716e,sill:0,rows:1,cols:1,blind:((j*5+k*2+(y>5?4:0))%9)*.097})
       }
       box(u,y-.157,.134,5.919,.131,.379,tan)
     }
   }
   // The broad restaurant frontage has a service door, angled entrance
   // and two banks of three lights. The next green sign is much narrower.
   const split=369.419,passage=372.977,wallEnd=378.436;
   box(x,0,-18.105,w,3.648,30.986,0xcab79c,'stucco',2.407);
   box((a+passage)/2,0,-1.784,passage-a,3.648,1.675,0xcab79c,'stucco',2.407);
   solids.push([a,-44.028,b,z]);
   for(const [u,d] of [[359.486,1.788],[366.191,.727],[split,.486],[passage-.182,.421],
                        [375.756,.181],[378.947,1.045]]){
     box(u,0,.066,d,3.609,.568,tan);
     box(u,.089,.092,d+.019,.483,.616,sand)
   }
   wall(360.933,.138,.031,1.131,3.211,ink);
   wall(360.933,.183,.044,.983,2.413,0x6b655b);
   box(361.283,1.135,.072,.132,.047,.086,steel);
   entry(362.487,1.918,3.196,ink,{glass:'diner',doors:1,z:-.603,flare:.278});
   for(const [l,r] of [[363.476,365.818],[366.58,369.199]]){
     display(l,r,3.247,ink,{glass:'restaurant',bottom:.392,rail:2.404,tint:0xcfccb6,panes:3});
     for(let i=0;i<3;i++)wall(l+(r-l)*(i+.5)/3,.832,.089,.543,.419,0x767aa3)
   }
   box(363.033,2.463,.143,3.617,.883,.251,0x294467);
   text('ASPENDOS',363.033,2.859,.282,2.527,.384,white,'600 92px Georgia');
   text('MEDITERRANEAN CUISINE',363.033,2.654,.282,3.019,.199,white,'500 92px Georgia');
   addShop('Aspendos Mediterranean Cuisine',182,360.431,split);
   display(split+.256,passage-.393,3.221,ink,{glass:'office',bottom:.47,rail:2.38,panes:3,tint:0xbcc3bf});
   box(371.114,2.404,.128,2.908,.755,.241,green);
   text('Citizens',371.023,2.592,.261,2.136,.411,white);
   addShop('Citizens',182,split,375.686);
   g.landmarks.citizensSign=g.xyz(371.023,2.798,.261);
   g.landmarks.mediterraneanSign=g.xyz(363.033,2.754,.282);
   g.landmarks.office182West=g.xyz(passage,2.794,.063);
   g.landmarks.office182East=g.xyz(wallEnd,2.794,-.334);
   // Seen from 188, the dark cutout ends in an enclosed brick-floored
   // vestibule with a directory. The ATM and bank doors are on the left.
   for(const u of [passage,375.749,wallEnd])
     box(u,0,-1.347,.162,3.487,2.679,tan,'stucco',2.341);
   box(375.685,2.823,-1.265,5.454,.833,2.722,0x635a4c);
   box(373.451,0,-.236,.804,2.881,.523,0x3d4c4a);
   box(373.451,.791,.047,.661,.894,.131,0x898f85);
   wall(373.451,1.193,.119,.481,.327,0x1a2b31);
   wall(373.451,1.22,.124,.40,.24,0x76b4c2);
   box(373.451,.96,.122,.22,.14,.025,0xc6cac7);
   box(373.62,1.02,.124,.09,.04,.025,0x274038);
   wall(373.451,1.989,.059,.726,.433,green);
   text('ATM',373.451,2.088,.072,.454,.224,white);
   entry(374.758,1.788,2.846,ink,{doors:2,z:-.655,flare:.097});
   for(const vl of [374.35,377.08]){
     box(vl,2.78,-1.25,.42,.05,.42,ink);
     box(vl,2.75,-1.25,.30,.04,.30,0xffe8ba)
   }

   wall(377.085,.116,-2.521,2.66,2.724,0x7a766c);
   box(376.313,.626,-2.463,.769,1.545,.159,0x3c3731);
   for(let i=0;i<9;i++)wall(376.309,.817+i*.142,-2.367,.646,.018,0xb9b3a5);
   at(0,z-2.498);
   entry(377.548,1.512,2.702,ink,{z:.117,flare:.064});
   at(0,z);
   text('182',377.057,2.914,.122,.875,.397,white)
 });
 // Follow the forecourt slope to the door. The projecting offices
 // above sit on a separate level datum.
 floor(377.089,.161,-1.325,2.552,2.711,0xc99f88,'masonry',1.228,1.346);
 // The planters follow the sidewalk. Their exact planting is illustrative.
 for(const x of [363.981,366.12,368.219]){
   box(x,.115,.414,1.922,.486,.572,0x674f41);
   box(x,.552,.414,1.995,.095,.633,0x825d47);
   g.plant(x,z+.414,.749,.571,0x749050,7);
   for(let j=0;j<11;j++){
     const u=x+(j-5)*.169,y=.738+.115*sin(j*5.943+x);
     wall(u,y,.702,.164,.117,j%4?0x8c3440:0xf0d7c3)
   }
 }
 solids.push([363.044,z+.114,369.164,z+.732])
}
