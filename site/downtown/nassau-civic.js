// Civic buildings around Hinds Plaza. The library's corner and upper
// volumes, the housing along the garage and the paving are modeled from
// the public sources in evidence/central-side-streets.md.
const {cos,sin,PI}=Math;
const steel=0x818980,white=0xf1ecdc,stone=0xdbceb4,glass=0x59766f,iron=0x343835;
export function civicBuildings(g){
 library(g);
 hinds(g);
 garage(g);
 plaza(g)
}

// Burgundy brick wrapped around the piers. Use vertical strips so the
// brick courses turn the corner instead of ending at a flat screen.
function column(g,x,z,r,height,steps=10){
 const p=(i,y)=>g.xyz(x+r*cos(2*PI*i/steps),y,z+r*sin(2*PI*i/steps));
 for(let i=0;i<steps;i++)
   g.quad(p(i,.114),p(i+1,.114),p(i+1,height),p(i,height),0xb07c79,'redbrick',r*PI/steps,height/2.101);
 g.pole(x,.123,z,r+.061,.366,stone,r+.06,steps)
}

function library(g){
 const {at,xyz,box,wall,quad,canvas,solids,trunks,text,addShop}=g;
 const front=-203.274,top=13.48;
 // The glazing on Witherspoon mainly shows the dark interior, rails
 // and light strips. A separate bay below carries the angled stair.
 const panels=canvas('Library curtain wall',768,320,c=>{
   const sky=c.createLinearGradient(0,0,0,320);
   sky.addColorStop(0,'#30494e');sky.addColorStop(.34,'#6c9089');
   sky.addColorStop(.62,'#4f6965');sky.addColorStop(1,'#283b38');
   c.fillStyle=sky;c.fillRect(0,0,768,320);
   for(let i=0;i<8;i++){
     const x=i*96;
     c.fillStyle=i%3?'#223937b4':'#2945429a';c.fillRect(x+4,69,88,219);
     c.fillStyle=i%4?'#f1edcea2':'#f3edca69';c.fillRect(x+11,88+(i%2)*3,75,3);
     c.fillStyle='#8da19a9e';c.fillRect(x+2,164,88,6);
     c.fillStyle='#233637df';c.fillRect(x+7,102,6,198);
     if(i%3===2){
       c.fillStyle='#eedf8f96';c.fillRect(x+22,147,32,3)
     }
   }
   for(let j=0;j<27;j++){
     const x=j*29;
     c.fillStyle='#7c83783a';c.fillRect(x+1,197+35*sin(j*4),31,115);
     c.fillStyle='#32443b36';
     c.beginPath();c.ellipse(x,166+82*sin(j),53,37,j,0,PI*2);c.fill()
   }
   for(const x of [-55,144,315,602]){
     c.fillStyle='#b3c7bd20';c.beginPath();
     c.moveTo(x,0);c.lineTo(x+156,0);c.lineTo(x+44,320);c.lineTo(x-107,320);
     c.closePath();c.fill()
   }
 });
 at();
 // Main roof, higher central mass and the high corner on Witherspoon.
 box(34.282,0,-231.28,28.771,13.179,52.336,0x99766c,'brickwork',2.176);
 box(37.189,13.161,-232.948,19.838,4.429,35.659,0x98978d,'stucco',3.271);
 box(37.189,17.517,-232.948,20.057,.335,35.842,0x727d76);
 box(40.727,17.761,-224.191,3.913,1.216,4.393,steel);
 for(let i=0;i<12;i++)wall(37.151,13.961+.204*i,-215.091,17.773,.087,0x56615e);
 // Sloping western lot line. The north wall runs parallel to Wiggins.
 const p=[[16.799,front],[48.636,front],[49.879,-260.476],[19.912,-257.284]];
 const corner=(i,y)=>[p[i][0],y,p[i][1]];
 quad(corner(0,13.191),corner(1,13.191),corner(2,13.191),corner(3,13.191),0x8a8984);
 for(const j of [1,2]){
   quad(corner(j,.073),corner(j+1,.073),corner(j+1,13.196),corner(j,13.196),0xe1afa0,'redbrick',j===1?26:14,6.15);
   const [a,b]=p[j],[u,v]=p[j+1],w=Math.hypot(u-a,v-b);
   at((a+u)/2,(b+v)/2,Math.atan2(b-v,u-a));
   if(j===1){
     for(let k=0;k<3;k++)g.windowsInRow(0,w,1.021+k*4.139,2.651,14,5)
   }else{
     // From Wiggins the library presents a salmon masonry return
     // with a band of smaller square windows above a glazed corner.
     for(let i=0;i<10;i++){
       const x=(i-4.5)*2.862;
       wall(x,5.673,.033,1.607,1.57,iron);
       wall(x,5.758,.058,1.412,1.336,0xaec3be,'lite',1,1,.765);
       wall(x,5.746,.072,.053,1.387,steel);
       wall(x,5.573,.055,1.826,.109,stone)
     }
     for(let i=0;i<6;i++){
       const x=5.24+i*1.712;
       wall(x,.312,.056,1.691,4.162,0xecf5f1,panels,.542,1,.799);
       wall(x-.841,.284,.083,.099,4.243,steel)
     }
     box(0,4.491,.056,w,.216,.315,stone);
     wall(0,8.879,.05,w,3.749,0x86918e);
     for(let i=0;i<16;i++)wall((i-7.5)*w/16,9.117,.09,w/16-.179,3.148,0xb9d0d1,'lite',1,1,.717)
   }
   box(0,13.006,.05,w+.33,.319,.471,stone)
 }
 // Keep collisions along the facade and clear the full plaza in front.
 for(let k=0;k<6;k++)
   solids.push([16.82+k*.517,-212.28-8.998*k,48.857+.196*k,front-8.998*k]);
 // Two levels behind round piers below a broad metal belt. The top
 // floor stands behind a lighter screen and a second projecting brow.
 function curtain(x,z,angle,w,n){
   at(x,z,angle);
   const west=angle!==0;
   // The western spacings contract slightly toward the glazed corner.
   // Use the eight visible piers and continue that rhythm toward Wiggins.
   const axes=west?[-23.617,-18.248,-12.878,-7.624,-2.553,2.34,7.114,11.672,16.06,20.31,24.461]
     :Array.from({length:n+1},(_,i)=>w*(i/n-.5));
   for(let j=0;j<n;j++){
     const pitch=axes[j+1]-axes[j],u=axes[j]+pitch/2;
     for(const y of [.249,4.596,8.932]){
       wall(u,y,.052,pitch+.011,4.11,0xeaf6ed,panels,(j%3?.486:-.533),1,.687);
       if(west&&y<8&&(j===7||j===8)){
         const d=j===8?1:-1;
         for(const dy of [0,1.062]){
           g.stroke(u-pitch/2,y+1.361-d*1.032+dy,
             u+pitch/2,y+1.361+d*1.032+dy,.073,.079,0x94a099)
         }
         for(let i=-4;i<=4;i++){
           const t=i*.103;
           wall(u+t*pitch,y+1.354+d*2.064*t,.07,.041,1.062,0x91a096)
         }
       }
       for(let k=-1;k<=1;k++)wall(u+k*pitch*.248,y,.091,.077,4.071,steel);
       for(const v of [y+.397,y+3.031])wall(u,v,.093,pitch,.09,steel)
     }
     if(west&&j===9){
       const p=u-.541;
       wall(p,1.048,.124,1.617,2.415,0x162321);
       text('FIVE-STAR',p,2.741,.14,1.443,.284,white);
       text('LIBRARY',p,2.381,.14,1.339,.293,white);
       for(let i=0;i<5;i++)wall(p+(i-2)*.237,1.866,.154,.136,.133,0xc7a877);
       g.landmarks.libraryPoster=xyz(p,2.126,.141)
     }
   }
   for(const [j,u] of axes.entries()){
     const r=west?.441:.386;
     column(g,u,.271,r,8.525);
     const p=xyz(u,.293,.271);
     trunks.push([p[0],p[2],r]);
     if(west&&j>=3)g.landmarks['libraryPier'+j]=p;
     box(u,8.703,.133,.177,4.241,.364,steel);
     box(u,12.857,.478,.133,.122,1.231,steel)
   }
   const mid=(axes[0]+axes.at(-1))/2,span=axes.at(-1)-axes[0];
   for(const y of [4.229,8.451,12.912]){
     const reach=y<5?.409:1.648;
     box(mid,y,.223,span+.229,y<5?.276:.524,.791,0x98a59f);
     box(mid,y+.383,.557,span+.628,.133,reach,0xced1c8);
     if(y>5)box(mid+.039,y+.118,1.115,span+.617,.26,.121,0x798783)
   }
   box(mid,13.297,.287,span+.807,.343,1.662,steel)
 }
 curtain(36.049,front,0,25.199,6);
 curtain(18.524,-233.782,-PI/2-.0576,47.235,10);
 at(47.984,front);
 box(0,.088,.092,1.401,13.254,.45,0xe3baa8,'redbrick',2.121);
 box(-.221,4.343,.366,1.028,3.816,.116,0x35566e);
 for(const [i,color] of [0xc3806a,0xd2bb7f,0x648e87].entries())
   wall(-.221,5.147+.566*i,.437,.831,.521,color);
 text('LIBRARY',-.221,7.307,.456,.876,.314,white);
 libraryCorner(g);
 // The planted openings lie between the curb and the western colonnade.
 at();
 for(const [i,x,z,h] of [[0,12.581,-228.398,4.067],[1,12.972,-219.714,3.939]]){
   g.floor(x,.162,z,1.458,1.712,0x89755d);
   box(x,.153,z,.073,3.291,.073,0x605043);
   for(let j=0;j<3;j++){
     const r=[.829,.938,.629][j];
     g.plant(x,z,h-1.94+j*.779,r,0xbacc83,9)
   }
   trunks.push([x,z,.119]);
   g.landmarks['libraryTree'+i]=[x,h,z]
 }
 at(0,-202.163);
 addShop('Princeton Public Library','65 Witherspoon St',20.252,23.512);
 g.directory.at(-1).view=[22.013,-188.613,0,.257];
 at()
}

// The tall reading room is nearly square in the roof returns. A short
// eased corner links the two glass faces above the entrance canopies.
function libraryCorner(g){
 const {at,xyz,box,wall,quad,solids,canvas,text}=g;
 const x0=15.569,x1=23.723,s=-202.211,n=-210.394,r=.228;
 const cx=x0+r,cz=s-r,height=17.684;
 const enamel=0x4e6763,blade=0x397162;
 const glazing=canvas('Library reading room',256,384,c=>{
   const tint=c.createLinearGradient(0,0,0,384);
   for(const [y,col] of [[0,'#528084'],[.172,'#9fb4a6'],[.64,'#3f6461'],[1,'#274644']])tint.addColorStop(y,col);
   c.fillStyle=tint;c.fillRect(0,0,256,384);
   for(let j=0;j<6;j++){
     c.fillStyle='#445e56';c.fillRect(14+42*j,101,38,193);
     c.fillStyle='#f7f0cb';c.fillRect(18+42*j,91,26,4);
     c.fillStyle='#879283';c.fillRect(13+42*j,227,42,5)
   }
   c.fillStyle='#608780a8';c.fillRect(0,0,256,384);
   for(let i=0;i<18;i++){
     c.beginPath();c.fillStyle=i%2?'#30493d35':'#8e9b6435';
     c.ellipse((i*71)%292-18,231+47*sin(i),48,34,i,0,PI*2);c.fill()
   }
   c.fillStyle='#ccddce22';c.beginPath();
   c.moveTo(-41,0);c.lineTo(91,0);c.lineTo(190,384);c.lineTo(113,384);c.closePath();c.fill()
 });
 solids.push([cx,-210.426,x1,s],[x0,n,cx,cz],[x0+.38,cz,cx,s-.446]);
 function face(x,z,angle,width,lastDoor){
   at(x,z,angle);
   const door=lastDoor?width*.243:-width*.136;
   for(let j=0;j<2;j++){
     const u=(j-.5)*width/2;
     wall(u,.119,0,width/2,17.556,0xe9f7ef,glazing,j?1:-1,4,.68)
   }
   for(let i=0;i<=6;i++){
     const u=width*(i/6-.5);
     box(u,.083,.05,i%3?.064:.138,height,.123,enamel);
     box(u,17.214,.104,.093,.955,.09,steel)
   }
   for(let j=1;j<=4;j++){
     const y=4.287*j;
     box(0,y-.052,.091,width+.038,.246,.292,steel);
     box(0,y+.211,.187,width+.112,.082,.26,0xbcc6c1);
     for(const dy of [1.294,2.973])wall(0,y-dy,.145,width,.073,enamel)
   }
   // The door frame stands forward of the curtain wall below the blade.
   const opening=lastDoor?3.069:3.735;
   g.entry(door,opening,3.021,enamel,{z:.284,doors:2,flare:.173,tint:0xbed6cc});
   if(!lastDoor){
     column(g,1.127,.193,.421,8.503);
     const p=xyz(1.127,.293,.193);
     g.trunks.push([p[0],p[2],.421]);
     g.landmarks.libraryDoorPier=p;
     g.landmarks.libraryDoorNorth=xyz(door-opening/2,1.661,.28);
     g.landmarks.libraryDoorSouth=xyz(door+opening/2,1.661,.28)
   }
   const widthSign=5.466,center=lastDoor?.537:-.893;
   box(center,3.143,1.349,widthSign+.127,.113,2.749,0x8ea999);
   for(let j=0;j<8;j++){
     const x=center+(j-3.5)*widthSign/7.151;
     box(x,3.098,1.361,.062,.119,2.846,steel);
     box(x,3.214,1.326,.024,.043,2.742,0xc3cebf)
   }
   box(center,3.193,2.647,widthSign,.761,.137,blade);
   box(center,3.925,2.657,widthSign+.108,.069,.21,0x95afa5);
   text('Princeton Public Library',center,3.294,2.737,widthSign-.231,.537,white,'600 92px Arial');
   text('65',door,2.521,.405,.627,.389,white);
   // Narrow, open projecting frame above the flat roof.
   for(let j=0;j<=10;j++){
     const x=width*(j/10-.5);
     box(x,18.017,.351,.077,.118,1.347,enamel)
   }
   for(const z of [.353,.682,1.012])box(0,18.046,z,width+.089,.123,.076,steel)
 }
 face((cx+x1)/2,s,0,x1-cx,true);
 face(x0,(cz+n)/2,-PI/2,cz-n,false);
 at();
 // A single brick pier carries the two beams at the glazed corner.
 column(g,x0-.096,s+.096,.381,8.701,12);
 g.trunks.push([x0-.096,s+.096,.398]);
 box((x0+x1)/2,17.435,(s+n)/2,x1-x0-.047,.236,s-n-.078,0x6f7a75);
 const point=(i,y,extra=0)=>[cx+(r+extra)*cos(PI*.5+PI*i/16),y,cz+(r+extra)*sin(PI*.5+PI*i/16)];
 for(let i=0;i<8;i++){
   quad(point(i,.103),point(i+1,.103),point(i+1,height),point(i,height),0xd7e4de,glazing,.139,4,.685);
   for(const y of [4.235,8.522,12.809,17.096,18.045]){
     const d=y>18?1.011:.233;
     quad(point(i,y,d),point(i+1,y,d),point(i+1,y+.222,d),point(i,y+.222,d),steel);
     quad(point(i,y+.222),point(i+1,y+.222),point(i+1,y+.222,d),point(i,y+.222,d),steel)
   }
   if(i%2===0){
     const [x,,z]=point(i,0,.039);
     g.pole(x,.128,z,.049,17.602,enamel,.051,7)
   }
 }
 for(const [x,z,angle,w] of [[x1,(s+n)/2,PI/2,s-n],[(x0+x1)/2,n,PI,x1-x0]]){
   at(x,z,angle);
   wall(0,.113,0,w,17.523,0xede5d9,glazing,2,4,.66);
   for(let j=0;j<6;j++)wall(w*(j/5-.5),.123,.062,.096,17.559,enamel);
   for(let j=1;j<=4;j++)box(0,j*4.287,.171,w,.219,.372,steel);
   box(0,17.989,.118,w+.203,.123,.421,steel)
 }
 at()
}

// Housing above two plaza-facing restaurants screens the west side of
// the parking decks. One narrow wing extends north beside the library.
function hinds(g){
 const {at,xyz,box,wall,quad,pole,solids,entry,display,text,addShop,
        windowsInRow,light,awning,cornice}=g;
 const face=44.789,front=-182.767,red=0xf5d3b8;
 at();
 box(54.82,0,-182.769,18.634,16.521,27.138,red,'redbrick',2.22);
 box(58.174,0,-206.467,10.808,16.634,20.728,red,'redbrick',2.22);
 box(54.003,16.519,-182.698,19.638,.513,27.43,0xa89582);
 solids.push([face,-196.333,64.099,-169.202],[52.77,-216.827,63.582,-196.317]);
 at(face,front,-PI/2);
 // Lower street wall and slightly set-back top floor.
 box(0,3.69,-.408,27.059,9.997,1.016,red,'redbrick',2.177);
 for(let j=0;j<4;j++){
   const z=j===3?-.674:.125,height=4.491+j*3.13;
   windowsInRow(0,26.315,height,1.858,10,j,{z});
   box(.048,height-.214,z+.041,26.278,.142,.196,stone)
 }
 cornice(-13.599,13.599,13.573,stone,.412,35);
 for(const u of [-13.394,-7.088,-.031,7.112,13.481])
   box(u,.13,.067,.614,13.491,.426,red,'redbrick',2.187);
 for(const [name,address,left,right,tint] of [
   ['Witherspoon Grill','57 Witherspoon St',-13.117,5.748,0x323632],
   ['Kristine’s','51 Witherspoon St',5.868,13.181,0x344959]
 ]){
   const u=(left+right)/2,w=right-left;
   display(left,u-1.135,3.297,tint,{glass:'restaurant',panes:Math.max(1,Math.round(w/4)),bottom:.461,rail:2.596});
   display(u+1.135,right,3.297,tint,{glass:'restaurant',panes:Math.max(1,Math.round(w/4)),bottom:.461,rail:2.596});
   g.floor(u,.134,-.211,2.256,.729,0xcda889,'masonry',1.017,.336);
   entry(u,2.27,3.236,tint,{glass:'diner',doors:2,flare:.217,z:-.448});
   box(u,3.212,.138,w,.531,.285,tint);
   awning(u,w-.2,2.681,name==='Witherspoon Grill'?0x96342f:tint,{rise:.666,reach:1.617,valance:.267});
   // The narrower sign sits between a brick pier and the corner tower.
   const narrow=name==='Kristine’s';
   text(name.toUpperCase(),narrow?u-.786:u,3.371,.299,narrow?2.693:6.016,.328,white,'600 92px Georgia');
   addShop(name,address,left,right)
 }
 at(54.716,-169.243);
 for(let j=0;j<4;j++)windowsInRow(0,18.617,4.502+j*3.165,1.853,6,j+2,{z:.092});
 cornice(-9.356,9.356,16.441,stone,.367,22);
 // The short octagonal corner projection appears in plan and in the
 // higher returns above the southern end of the restaurant frontage.
 const x=46.358,z=-170.629,r=2.57;
 at();
 for(let j=0;j<8;j++){
   const a=Math.PI*j/4;
   at(x+r*cos(a),z+r*sin(a),PI/2-a);
   box(0,0,-.438,2.176,17.419,.932,red,'redbrick',2.133);
   for(let k=0;k<5;k++)light(0,.771+k*3.242,1.287,2.188,k,.061);
   box(0,17.208,.047,2.252,.332,.432,stone)
 }
 at();pole(x,17.474,z,r+.226,.824,0x69645c,.024,8);
 solids.push([x-2.533,z-1.962,x+2.425,z+2.477]);
 at(52.748,-206.574,-PI/2);
 for(let j=0;j<4;j++)windowsInRow(0,19.568,4.454+3.166*j,1.872,6,j);
 at()
}

function garage(g){
 const {at,box,wall,solids,text,quad,xyz}=g;
 const concrete=0xe2d5bf,brick=0xdeaa8c,shadow=0x424947;
 const l=69.271,r=103.102,z=-148.211;
 at();
 // Ramp elevations follow two opposing runs of the 2015 roof returns.
 // The sloping decks meet the north landing at the same elevation. The
 // front openings, rear parapet and portals have their own level heads.
 const structure=draw=>g.level(84.91,-147.54,draw);
 const ramp=t=>Math.max(0,Math.min(1,(-t-165.837)/32.854));
 const east=t=>12.671+ramp(t)*1.568,west=t=>15.714-ramp(t)*1.475;
 const landing=east(-212.171);
 const padY=12.554,parapet=1.227;
 function slab(a,b,n,s,deck){
   const h=deck(n),k=deck(s),c=0x99988b;
   quad([a,k,s],[b,k,s],[b,h,n],[a,h,n],c);
   for(const x of [a,b])
     quad([x,padY,n],[x,padY,s],[x,k,s],[x,h,n],concrete);
   for(const [t,y] of [[s,k],[n,h]])
     quad([a,padY,t],[b,padY,t],[b,y,t],[a,y,t],concrete)
 }
 structure(()=>{
   box(83.086,0,-181.958,38.028,padY,53.606,concrete,'stucco',3.116);
   box(85.514,0,-210.377,33.172,padY,3.791,concrete,'stucco',3.116);
   box(82.812,0,-214.562,27.754,landing,4.878,concrete);
   box(84.087,2.368,-151.799,29.632,east(z)-2.368,7.136,concrete,'stucco',3.138);
   box(78.629,0,-151.799,18.716,3.932,7.136,brick,'redbrick',2.183);
   for(const [n,s] of [[-208.761,-198.691],[-198.691,-165.837],[-165.837,-155.153]]){
     slab(64.072,84.191,n,s,west);
     slab(84.191,102.1,n,s,east);
     for(const [x,deck] of [[64.057,west],[84.14,west],[102.13,east]]){
       const h=deck(n),k=deck(s);
       quad([x,h-.12,n],[x,k-.12,s],[x,k+parapet,s],[x,h+parapet,n],concrete)
     }
   }
   slab(68.928,102.1,-212.268,-208.761,east);
   box(74.198,west(z)-.113,-155.179,20.223,parapet+.114,.379,stone);
   box(82.832,landing-.112,-216.872,27.837,parapet+.114,.429,stone);
   box(99.337,landing-.091,-212.08,5.733,parapet+.093,.427,stone);
   // The glazed stair enclosure projects past the east wall. Its roof
   // is behind the trees in the street views.
   box(100.976,2.571,-153.596,4.252,14.583,10.06,concrete,'stucco',3.116);
   box(100.976,16.877,-153.596,4.483,.376,10.311,white);
 });
 solids.push([64.016,-208.761,102.1,-155.126],[68.917,-212.27,102.1,-208.735],
             [68.917,-217.06,96.725,-212.227],[l,-155.186,99.456,z],
             [99.456,-155.186,r,-152.752],[102.863,-152.752,r,-148.792]);
 function bays(a,b,y,n,reach=.021){
   const w=(b-a)/n;
   for(let j=0;j<n;j++){
     const u=a+(j+.5)*w;
     wall(u,y,reach,w-.696,1.665,shadow);
     wall(u,y+.219,reach+.014,w-.742,1.078,0x292e2d);
     wall(u,y+.906,reach+.027,w-.84,.076,steel);
     wall(u,y+.219,reach+.032,.127,1.36,steel);
     box(u,y-.171,reach+.068,w-.399,.171,.231,stone)
   }
 }
 garageShops(g,z);
 garageDoors(g,z);
 garageStair(g,z);
 garageScreens(g,structure,z);
 structure(()=>{
   // The open side follows the ramp. At the north end the top deck is
   // roughly a half-storey above its level at the entrance.
   at(102.108,-183.729,PI/2);
   const band=(a,b,y,h,reach,color)=>{
     const end=u=>east(-183.729-u)-east(z)+y;
     const left=end(a),right=end(b);
     quad(xyz(a,left,reach),xyz(b,right,reach),xyz(b,right+h,reach),xyz(a,left+h,reach),color)
   };
   const count=13,step=56.715/count;
   for(let k=0;k<4;k++){
     const y=1.134+k*2.973;
     for(let j=0;j<count;j++){
       const u=-28.348+(j+.5)*step,a=u-(step-.697)/2,b=u+(step-.697)/2;
       band(a,b,y,1.665,.052,shadow);
       band(a+.024,b-.024,y+.219,1.078,.064,0x292e2d);
       band(a+.042,b-.042,y+.906,.076,.074,steel);
       band(u-.063,u+.063,y+.219,1.36,.081,steel);
       band(a-.136,b+.136,y-.171,.171,.089,stone)
     }
     const stops=[-28.456,-17.892,14.962,28.501];
     for(let i=1;i<stops.length;i++)band(stops[i-1],stops[i],y+1.914,.285,.091,0xbeb3a0)
   }
   at(82.878,-217.071,PI);
   for(let k=1;k<4;k++)bays(-13.844,13.834,1.296+3.192*k,7);
   box(0,14.953,.041,27.852,.406,.324,white)
 });
 wall(-5,.176,.04,7.693,2.979,0x343838);
 box(-5,2.827,.147,7.861,.551,.341,0x375143);
 text('PARKING',-5,2.912,.337,3.457,.386,white);
 at()
}

// Spring Street. The paired June stations put EXIT west of ENTRY.
// The stair door and its lower ramp are beyond both drive lanes.
function garageShops(g,z){
 const {at,box,display,entry,text,pole,trunks}=g;
 at(0,z);
 const centers=Array.from({length:7},(_,i)=>70.499+2.632*i);
 for(const [i,x] of centers.entries()){
   // The four last awnings and the edge of the preceding one are
   // visible from across the store. Continue their spacing to the west.
   g.level(x,z,()=>{
     if(i===3)entry(x,2.114,3.046,iron,{doors:2,z:.142,flare:.088});
     else{
       display(x-1.054,x+1.054,3.072,iron,{glass:i>4?'office':i%2?'courier':'reading',
               bottom:.439,rail:2.442,panes:2,plinth:stone});
       box(x,0,.081,2.135,.371,.184,stone)
     }
     const h=i<4?2.249:2.249+(i-3)*.076;
     g.awning(x,2.174,h,0x803c43,{rise:3.193-h,valance:.228,reach:.909});
     if(i===2)text('THE OFFICE STORE',x,h+.028,.956,1.823,.158,0xeadfc3,'500 90px Georgia');
     if(i>1)g.landmarks['hinksonCanopy'+i]=g.xyz(x,h,.922);
     if(i===3)text('Hinkson’s',x,h+.019,.952,1.355,.204,0xeadfc3,'italic 600 90px Georgia')
   })
 }
 for(let j=0;j<8;j++){
   const u=69.235+j*2.632;
   box(u,0,.002,.396,3.246,.179,0xc69379,'redbrick',2.196);
   box(u,.119,.093,.476,.371,.244,stone);
   box(u,2.652,.166,.046,.059,.312,iron);
   pole(u,2.418,.291,.148,.221,white,.069,8);
   pole(u,2.639,.291,.069,.094,iron,.047,7)
 }
 g.addShop('Hinkson’s The Office Store','28 Spring St',72.772,83.952);
 // This is a concrete crossing bollard, separate from the four yellow
 // posts guarding the driveway. Keep a clear line to the shop.
 pole(87.47,.119,.981,.142,.766,0xbeb8a7,.122,9);
 trunks.push([87.47,z+.981,.142])
}

function garageDoors(g,z){
 const {at,box,floor,wall,quad,xyz,text,trunks,pole}=g,brick=0xdeaa8c;
 const lanes=[[88.337,92.724,'EXIT'],[93.963,98.246,'ENTRY']];
 at(0,z);
 for(const [x,w] of [[87.975,.722],[93.343,1.237],[98.794,1.082]]){
   box(x,0,-3.654,w,3.807,7.629,brick,'redbrick',2.347);
   box(x,.105,.144,w+.076,.453,.266,stone)
 }
 for(const [a,b,s] of lanes){
   const u=(a+b)/2,w=b-a;
   floor(u,.131,-3.238,w+.109,7.687,0x555650,'asphalt',w*.57,4.023);
   box(u,0,-6.862,w+.079,3.918,.057,0x202322);
   for(const sign of [-1,1]){
     // The dark opening recedes between the brick piers. Side walls
     // catch the daylight only at the first part of the entrance.
     const x=u+sign*(w*.5-.011);
     quad(xyz(x,.135,-.993),xyz(x,.135,-6.816),xyz(x,3.478,-6.816),xyz(x,3.478,-.993),0x48443d);
     wall(u+sign*w*.436,.107,-6.818,.102,2.507,0x626563);
     box(u+sign*w*.283,2.929,-2.476,.126,.067,1.658,0xdad5b4)
   }
   g.level(u,z,()=>{
     box(u,2.787,-.126,w+.17,.453,.557,0x323736);
     box(u,3.228,-.013,w+.279,.072,.813,0x444743);
     text(s,u,2.852,.165,1.199,.331,0xede9d8,'600 92px Arial');
     g.landmarks[s+'SpringL']=xyz(a,3.018,.165);
     g.landmarks[s+'SpringR']=xyz(b,3.018,.165);
     const x=s==='EXIT'?b-.563:a+.563;
     box(x,0,-1.653,.411,1.302,.439,0x929890);
     box(x,.779,-1.402,.34,.394,.106,iron);
     box(x,1.143,-1.347,.26,.036,.037,0xd1a046);
     if(s==='EXIT'){
       box(u,1.108,-1.315,w-.942,.087,.089,white);
       for(let i=-3;i<=3;i++)wall(u+.442*i,1.11,-1.265,.206,.084,0xb6423e)
     }
   })
 }
 for(const x of [88.504,92.616,94.113,98.048]){
   pole(x,.113,.379,.088,.896,0xe2a925,.089,7);
   pole(x,.928,.379,.094,.133,0xf5c547,.076,7);
   trunks.push([x,z+.379,.102])
 }
 for(const x of [92.006,94.596]){
   box(x,.13,.239,.329,.051,.329,0x594439);
   pole(x,.18,.239,.139,.468,0xbd5224,.028,7);
   pole(x,.384,.239,.095,.095,0xefdfc3,.072,7);
   trunks.push([x,z+.239,.133])
 }
 g.addShop('Spring Street Garage','24 Spring St',88.337,98.246)
}

function garageScreens(g,structure,z){
 const {at,wall,box}=g;
 const louver=g.canvas('Spring perforated aluminum shades',192,192,c=>{
   c.fillStyle='#303432';c.fillRect(0,0,192,192);
   for(let i=0;i<12;i++){
     c.fillStyle='#787b71';c.fillRect(0,i*16,192,7);
     c.fillStyle='#adae9d';c.fillRect(0,i*16,192,3)
   }
   c.fillStyle='#999c8f';
   for(let i=0;i<3;i++)c.fillRect(i*94,0,4,192)
 });
 at(0,z);
 structure(()=>{
   box(84.077,12.583,-.239,29.611,1.159,.436,0xe2d5bf);
   box(69.396,12.543,-3.736,.279,1.196,7.346,0xe2d5bf);
   const vent=(x,y,w,dy)=>{
     wall(x,y+dy,.026,w,2.327-dy,0x353633);
     wall(x,y+dy,.041,w-.163,1.558-dy,0x222522);
     wall(x,y+1.477,.064,w-.053,.824,white,louver);
     wall(x,y+1.019,.082,w,.068,0xa87667);
     wall(x,y+dy,.085,.061,1.464-dy,steel);
     box(x,y+dy-.097,.053,w+.243,.125,.267,stone)
   };
   for(let k=0;k<3;k++){
     const y=3.304+k*3.223;
     for(let j=0;j<11;j++){
       const x=70.499+2.632*j;
       vent(x,y,j>=7?1.651:1.934,k?0:Math.max(0,(84.718-x)*.066))
     }
     box(84.073,y+2.318,.016,29.799,.143,.153,stone)
   }
   box(84.086,13.526,.131,29.934,.362,.435,white);
   for(const x of [87.948,93.326,98.626]){
     box(x,3.123,.054,.891,10.319,.298,stone);
     wall(x,3.187,.212,.713,10.169,0xcecfc8,louver,1,5);
     for(const d of [-.386,0,.386])wall(x+d,3.177,.238,.055,10.189,white)
   }
 });
}

function garageStair(g,z){
 const {at,xyz,quad,wall,box,floor,solids,trunks,text,entry}=g;
 // Keep the public approach open through the two handrails under
 // the projecting concrete landing. The lobby and doors stop the walk.
 const x=101.437,door=-152.752,front=-147.132;
 const left=100.549,right=102.666;
 g.apron(99.378,door,103.122,z,0xc3bdad,'concrete',.149);
 // The gates beside the stair screen the private rear lot. Keep the
 // sidewalk and the short apron in front of them continuous.
 const gate=-150.379;
 g.apron(102.719,-148.254,107.52,-147.569,0xcfc5b3,'concrete',.132);
 g.apron(103.114,gate,107.52,-148.237,0xbbad9a,'concrete',.128);
 floor(105.311,.051,-155.491,4.526,10.246,0x777369,'asphalt',2.136,4.827);
 g.rails([[103.12,gate],[107.457,gate]],1.811,{base:.203,pitch:.143,flat:true,tint:steel});
 solids.push([103.073,gate-.078,107.492,gate+.078]);
 at();
 const point=(u,t,h)=>xyz(u,.153+.158*t+h,front+(door-front)*t);
 quad(point(left,0,0),point(right,0,0),point(right,1,0),point(left,1,0),
      0xd9d4c9,'concrete',.983,2.681);
 for(const u of [left,right]){
   quad(point(u,0,-.014),point(u,1,-.181),point(u,1,.003),point(u,0,.003),0xbcb8a9);
   for(const h of [.482,.916]){
     for(const i of [-1,1])
       quad(point(u+i*.021,0,h-.021),point(u+i*.021,1,h-.021),
            point(u+i*.021,1,h+.021),point(u+i*.021,0,h+.021),iron);
     quad(point(u-.021,0,h+.021),point(u-.021,1,h+.021),point(u+.021,1,h+.021),point(u+.021,0,h+.021),iron)
   }
   for(let k=0;k<=5;k++)box(u,.146,front+(door-front)*k/5,.044,.933+.158*k/5,.044,iron);
   solids.push([u-.023,door,u+.023,front+.021])
 }
 at(x,door);
 box(-.147,0,-1.412,3.668,4.517,2.827,0x706e67,'stucco',1.731);
 // The address belongs below the concrete landing.
 entry(.119,1.935,2.361,steel,{doors:2,z:.096,flare:.094,panel:.537,glass:'glazing',transom:2.072});
 box(.119,2.129,.184,.593,.213,.046,steel);
 text('24',.119,2.137,.222,.398,.196,white);
 at(102.911,-150.628,PI/2);
 box(0,0,-.021,4.238,3.849,.188,0x526565);
 box(0,0,.071,4.291,.402,.085,steel);
 for(let i=0;i<4;i++)g.reflection((i-1.5)*1.008,.346,.096,.966,2.724,0x78969a,.814);
 at();
 g.level(x,z,()=>{
   box(101.26,2.421,-150.468,5.012,.743,4.837,0xd2c5ad,'stucco',3.167);
   box(101.314,3.134,-150.468,5.028,.204,4.942,white);
   g.landmarks.springSlabWest=xyz(98.8,3.338,-147.997);
   g.landmarks.springSlabEast=xyz(103.766,2.421,-148.049);
   box(100.96,3.318,-150.961,4.294,.631,4.669,0xabaab0);
 });
 // A glazed vertical bay on the long wall, wrapping the corner. The
 // exact stair flights cannot be recovered through the reflection.
 g.level(84.91,-147.54,()=>{
   for(const [u,t,a,w,m] of [[102.194,-148.537,0,1.723,2],[103.135,-151.091,PI/2,4.936,5]]){
     at(u,t,a);
     for(let i=0;i<4;i++){
       const b=2.592+3.429*i;
       for(let j=0;j<m;j++)g.reflection(w*((j+.5)/m-.5),b+.028,.081,w/m-.057,3.335,0x728588,.796);
       wall(0,b,.118,w,.077,steel);
       wall(0,b+1.763,.119,w,.055,steel);
       if(i>0)g.stroke(-w/2,b+.346,w/2,b+1.978,.123,.086,0x697471)
     }
   }
 });
 at(100.463,-147.757);
 g.landmarks.springStairSign=xyz(0,1.391,.055);
 box(0,0,0,.065,1.281,.071,iron);
 box(0,1.037,0,1.139,.695,.092,0x285048);
 for(const [s,y,w,h] of [['SPRING STREET',1.439,.941,.154],['GARAGE',1.174,.767,.217]])
   text(s,0,y,.059,w,h,white);
 trunks.push([100.463,-147.757,.206]);
 at()
}

// Brick and pale stone underfoot. Furniture and tree centers are visual
// estimates. Both the public square and the library approach are walkable.
function plaza(g){
 const {at,box,floor,solids,trunks}=g;
 at();
 g.apron(10.093,-203.312,44.808,-161.512,0xcda889,'masonry',.141);
 g.apron(44.745,-168.778,64.077,-161.409,0xd9cab5,'concrete',.123);
 g.apron(44.616,-203.203,52.828,-196.292,0xd8cbaf,'concrete',.116);
 g.apron(10.984,-229.242,20.416,-203.241,0xe0d4bb,'concrete',.128);
 g.apron(12.036,-258.326,20.416,-229.194,0xe0d4bb,'concrete',.127);
 g.apron(49.151,-256.75,53.664,-217.062,0xcac3b1,'concrete',.097);
 g.apron(64.086,-155.107,69.486,-146.328,0xe0d2bd,'concrete',.121);
 g.apron(69.273,-148.319,103.196,-146.38,0xd6c4ab,'concrete',.12);
 // Clip the angled stone strips to the edge of the brick square.
 for(const a of [.217,PI/2+.217])for(let j=-5;j<=5;j++){
   const x=27.412+j*5.348*sin(a),z=-182.113+j*5.348*cos(a);
   const range=(center,slope,l,r)=>[(l-center)/slope,(r-center)/slope].sort((a,b)=>a-b);
   const [l,r]=range(x,cos(a),10.336,44.569),[n,s]=range(z,-sin(a),-202.857,-161.772);
   const b=Math.max(l,n),e=Math.min(r,s);
   if(e-b<.47)continue;
   at(x,z,a);
   floor((e+b)/2,a<1?.148:.151,0,e-b,.274,0xe0d1b6,'concrete',(e-b)/2.088,.132)
 }
 at();
 // Open pergola to the south side of the central path.
 for(const x of [18.121,23.261,28.398,33.663])for(const z of [-166.876,-172.049]){
   box(x,.123,z,.229,3.197,.229,0x546255);
   box(x,.125,z,.384,.506,.384,stone);
   trunks.push([x,z,.178])
 }
 for(let j=0;j<22;j++)box(17.784+j*.78,3.351,-169.49,.081,.197,6.018,0x777767);
 for(const z of [-166.876,-172.049])box(25.889,3.153,z,16.718,.241,.217,0x515947);
 for(const [x,z,h] of [[18.037,-195.768,8.851],[29.686,-195.331,7.841],[37.914,-195.17,8.561],
                          [18.214,-180.748,8.659],[33.421,-179.531,8.397]]){
   at();floor(x,.154,z,2.421,2.453,0xb99e86,'concrete',1.29,1.29);
   floor(x,.159,z,2.19,2.224,0x9aab73,'grass',.561,.568);
   floor(x,.162,z,1.081,1.095,0x705442);
   for(let j=0;j<9;j++)g.plant(x+.79*sin(j*2.33),z+.793*cos(j*2.33),.237,.203,0x9fb86f,4);
   g.tree(x,z,h,.894);
   if(!trunks.some(([u,v])=>u===x&&v===z))trunks.push([x,z,.018*h])
 }
 for(const [k,x,z,a,r] of [
   ['bike',14.993,-216.555,PI/2,.583],['bike',15.354,-219.784,PI/2,.583],
   ['bench',29.436,-194.125,0,.621],['bench',32.17,-180.524,-PI/2,.621],
   ['bench',20.246,-171.321,0,.621],['bench',30.695,-171.354,0,.621],
   ['cafe',40.153,-174.219,0,.787],['cafe',40.383,-178.472,PI/2,.787],
   ['cafe',40.325,-183.336,0,.787],['cafe',40.259,-188.411,PI/2,.787],
   ['litter',16.642,-193.237,0,.327]
 ])g.streetAsset(k,x,z,a,r);
 at();
 // Red terrace umbrellas sit on the restaurant side of the plaza.
 for(const [x,z] of [[40.383,-178.472],[40.325,-183.336],[40.259,-188.411]]){
   g.pole(x,.832,z,.037,1.908,0x544343,.029,7);
   const p=(j,r,y)=>[x+r*cos(PI*.25*j),y,z+r*sin(PI*.25*j)];
   for(let j=0;j<8;j++){
     const color=j%2?0xb63f36:0xae352d;
     g.quad(p(j,.002,2.764),p(j+1,.002,2.764),p(j+1,1.538,2.173),p(j,1.538,2.173),color);
     g.quad(p(j,1.53,2.181),p(j+1,1.53,2.181),p(j+1,1.53,2.057),p(j,1.53,2.057),color)
   }
 }
 // The clipped hedge and steel rail stop at the Spring Street passages.
 for(const [l,r] of [[14.428,29.39],[35.017,43.922],[47.397,60.632]]){
   const x=(l+r)/2,w=r-l,z=-163.046,n=Math.ceil(w/1.585);
   box(x,.139,z,w,.196,1.193,0xceb598,'concrete',1.837);
   box(x,.323,z,w-.279,.591,.734,0x405a32);
   solids.push([l,z-.6,r,z+.6]);
   for(let j=0;j<w/.401;j++)
     g.plant(l+.195+j*.401,z+.074*sin(j),.789,.451,0x729347,6);
   for(let j=0;j<=n;j++)box(l+j*w/n,.156,z-.624,.051,1.024,.052,iron);
   for(const y of [.32,.954,1.154])box(x,y,z-.624,w+.083,.044,.045,iron)
 }
 at()
}

// The former generic row-house treatment opened windows across what are
// blind brick panels at 15 Wiggins. Keep the door on the eastern end.
export function wigginsBlock(g,[, ,x,z,angle,w,d,h]){
 const {at,xyz,quad,wall,box,body,rails}=g;
 const brick=0xcd9683,brown=0x8f6554,sand=0xd2c09e;
 const shift=(w-1.243)/4;
 at(x,z,angle);
 g.level(x,z,()=>{
   body(w,d,h,brick,'redbrick',{near:true});
 });
 box(0,.03,.055,w+.158,.677,.294,brown,'redbrick',2.1);
 box(0,.707,.056,w+.192,.126,.333,sand);
 for(let j=0;j<4;j++){
   const u=(j-1.5)*shift;
   g.level(x,z,()=>{
     box(u,1.177,.018,3.182,6.764,.067,0x735349,'redbrick',2.165);
     wall(u,1.247,.064,3.017,6.507,j?0xc08c73:brick,'redbrick',1.398,3.015);
     box(u,1.024,.074,3.267,.153,.207,brown);
     wall(u,7.942,.042,3.363,.182,0xab7763);
   });
   if(j)continue;
   box(u,.132,.119,1.621,2.928,.214,sand);
   wall(u,.169,.238,1.386,2.904,0x241f1c);
   wall(u,.198,.247,1.138,2.459,0x3c3831);
   box(u+.386,1.12,.263,.046,.396,.067,0xe5c884);
   for(const s of [-1,1]){
     box(u+s*.807,2.704,.182,.186,.462,.354,sand);
     box(u+s*.807,2.953,.223,.296,.212,.452,sand)
   }
   box(u,3.112,.221,2.173,.233,.557,sand);
   g.level(x,z,()=>{
     g.light(u,5.618,1.198,2.066,5,.129);
     box(u,5.479,.151,1.431,.156,.333,sand);
     const p=(i,r,v)=>xyz(u+r*cos(i*PI/8),4.406+r*sin(i*PI/8),v);
     for(let i=0;i<16;i++){
       quad(p(i,.68,.114),p(i+1,.68,.114),p(i+1,.529,.131),p(i,.529,.131),sand);
       quad(p(i,.529,.092),p(i+1,.529,.092),p(0,0,.092),p(0,0,.092),0x8b7664)
     }
   });
   // A short tongue of paving under the public-facing entrance.
   const [a,,b]=xyz(u,0,0);
   g.path([[a,b],[a-.308,b-3.981]],2.341,{height:.094})
 }
 g.level(x,z,()=>{
   for(const [y,t,f,r] of [[h-.982,.223,.222,brown],[h-.76,.241,.321,sand],[h-.53,.12,.401,stone],[h-.166,.17,.217,sand]])
     box(0,y,-d/2,w+f,t,d+f,r);
 });
 for(const s of [-1,1]){
   at(x,z,angle);
   const [a,,b]=xyz(s*w/2,0,-d/2);
   at(a,b,angle+s*PI/2);
   for(let i=0;i<3;i++){
     const u=(i-1)*4.107;
     wall(u,1.117,.031,3.397,6.817,0x976955,'redbrick',1.49,3.15);
     wall(u,1.192,.059,3.234,6.571,0xb9856b,'redbrick',1.425,3.026)
   }
 }
 at();
 // Only model what can be seen from the public way. The fence turns
 // back from both returns and leaves the main facade clear.
 rails([[88.413,-264.883],[95.251,-265.566],[95.36,-260.844],
   [98.901,-261.019],[99.376,-225.104],[65.493,-222.468],
   [60.348,-263.777],[71.281,-264.041]],2.763,{pitch:.135});
 const a=[60.348,.027,-263.738],b=[98.892,.027,-260.952],c=[99.375,.027,-225.11],e=[65.518,.027,-222.496];
 quad(a,b,c,e,0xb5afa2,'asphalt',6.513,6.831);
 for(const [a,b,l,r,t] of [[91.27,-252.473,3.122,4.162,2.91],
     [68.231,-248.55,3.732,5.12,2.256],[81.268,-238.643,13.56,8.126,3.763]]){
   box(a,.046,b,l,t,r,0x7a807a);
   box(a,t,b,l+.236,.169,r+.233,0x555b54)
 }
}
