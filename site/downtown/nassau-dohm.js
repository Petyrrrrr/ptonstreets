// South-facing shops between the Tudor oriel and South Tulane. Street View
// dates and the older, less obstructed roof silhouettes are in dohm.json.
const offWhite=0xf5f0e5,ink=0x262728,stone=0xbab2a5,brick=0xf4c4a2,green=0x203d34;
const {PI,cos,sin}=Math;

export function dohmBlock(g){
 coffee(g);
 alley(g);
 mansard(g);
 tacoria(g);
 bookstore(g);
 tulane(g)
}

function coffee(g){
 const {building,box,quad,xyz,wall,entry,display,text,addShop,landmarks}=g;
 const a=31.54,b=37.85,x=(a+b)/2,w=b-a;
 building(a,b,-14.77,28.63,7.94,offWhite,{key:'stucco',base:3.43,frontLevel:true});
 g.level(x,-14.77,()=>{
   // White two-floor return under a black cornice. E33 shows the dark
   // projecting three-light window just before the alley opens up.
   for(const [y,depth,height] of [[3.39,.333,.137],[3.53,.467,.122],[7.79,.373,.265],[8.046,.513,.162],[8.205,.618,.105]])
     box(x,y,.112,w+.094,height,depth,ink);
   landmarks.coffeeCorner=xyz(b,8.31,.405);
   box(x,4.124,.213,3.315,3.075,.661,ink);
   for(let i=-1;i<=1;i++){
     const u=x+.986*i;
     g.reflection(u,4.327,.558,.853,2.624,i===1?0x586060:0x495154,.6);
     wall(u,5.747,.57,.861,.086,ink);
     for(let k=0;k<5;k++)wall(u,6.381+k*.094,.565,.857,.059,0x878478)
   }
   for(let s of [-1,1]){
     const u=x+1.445*s,v=x+1.925*s;
     quad(xyz(u,4.106,.523),xyz(v,4.106,.035),xyz(v,7.152,.035),xyz(u,7.152,.523),ink);
     quad(xyz(u,4.324,.551),xyz(v,4.324,.069),xyz(v,6.996,.069),xyz(u,6.996,.551),0x4b5353,'lite')
   }
   for(let y of [4.071,7.11])box(x,y,.333,3.725,.161,.769,ink);
 });
 const trim=0x2b2b2a;
 display(32.31,35.942,2.63,trim,{bottom:.326,panes:3,rail:0,glass:'espresso'});
 box(34.126,.31,.11,3.66,.05,.15,stone);
 entry(36.729,1.574,2.621,trim,{glass:'counter',flare:.112,z:-.521,panel:.26});
 box(36.729,.14,-.46,1.52,.07,.22,stone);
 box(36.729,.23,-.46,1.38,.16,.04,0xb79c69,'brass');
 for(const [u,width] of [[31.98,.895],[37.678,.337]])box(u,.144,.018,width,3.34,.269,offWhite);
 for(const u of [32.349,35.931,37.537])box(u,.148,.162,.171,3.329,.229,trim);
 box(x,2.538,.019,w,.885,.206,offWhite);
 for(const y of [2.499,3.351])box(x,y,.106,w,.109,.204,trim);
 text('STARBUCKS',34.263,2.956,.142,2.075,.306,green);
 text('C O F F E E',34.263,2.7,.146,1.437,.239,green);
 text('100',36.744,2.209,-.422,.272,.14);
 addShop('Starbucks Coffee',100,a,b)
}

function alley(g){
 const {at,box,wall,floor,quad,xyz,pole,pave,trunks,solids,text,landmarks}=g;
 const x=39.35,z=-14.93,r=1.407,grey=0x454951;
 pave(37.85,40.85,z-1.33);
 g.walks?.push([37.85,z-24.28,40.85,z+.43]);
 at(x,z);
 floor(0,.121,-12.392,3.041,25.26,0xb29e88,'masonry',1.72,15.17);
 // The arched gateway and white motifs appear in the June 106 view.
 // The changing displays further in are illustrative.
 for(const s of [-1,1]){
   box(s*1.427,.094,-.15,.192,1.265,.264,grey);
   box(s*1.427,1.34,-.14,.24,.09,.31,stone);
   box(s*1.42,1.88,.04,.13,.32,.16,ink);
   box(s*1.42,1.94,.08,.08,.18,.09,0xffe4ad);
   pole(s*1.37,.104,.47,.047,.914,0xb13737,.047,10);
   pole(s*1.37,1.007,.47,.056,.054,offWhite,.051,10);
   trunks.push([x+s*1.37,z+.47,.079]);
   for(let k=0;k<4;k++)wall(s*1.427,.28+k*.261,.003,.087,.093,offWhite)
 }
 const point=(a,d,y=0)=>xyz(d*cos(a),1.356+d*sin(a),y);
 for(let j=0;j<22;j++){
   const a=j*PI/22,b=(j+1)*PI/22;
   quad(point(a,r-.127),point(a,r+.114),point(b,r+.114),point(b,r-.127),grey);
   quad(point(a,r-.127),point(b,r-.127),point(b,r-.127,-.245),point(a,r-.127,-.245),0x343433);
   quad(point(a,r+.114),point(b,r+.114),point(b,r+.114,-.245),point(a,r+.114,-.245),grey)
 }
 for(let i=1;i<16;i++){
   const a=i*PI/16;
   quad(point(a-.043,r,.014),point(a,r-.084,.014),point(a+.043,r,.014),point(a,r+.093,.014),offWhite)
 }
 landmarks.dohmGateway=point(PI/2,r+.114);
 for(let s of [-1,1]){
   at(x+s*1.495,z-12.292,-s*PI/2);
   box(0,.072,-.049,24.528,2.98,.127,grey);
   for(let i=0;i<7;i++){
     const u=(i-3)*3.19;
     box(u,.544,.051,2.328,1.96,.118,0x23262c);
     wall(u,.597,.125,2.188,1.82,offWhite);
     const tint=[0x3d6263,0x9a7951,0x6b7562,0x6c5b61][(i+2+s)%4];
     wall(u,1.098,.138,1.916,1.21,tint);
     for(let k=0;k<4;k++){
       const v=u-.67+k*.425;
       wall(v,1.243+.28*sin(k+2*i),.148,.283,.376,0xc6b49a);
       wall(v,1.178,.159,.027,1.01,0x4c4642)
     }
     wall(u,.846,.14,1.691,.059,grey);wall(u-.246,.718,.14,1.2,.037,stone)
   }
 }
 at(x,z);
 box(0,.091,-24.4,2.987,3,.126,grey);
 solids.push([x-1.531,z-24.472,x+1.531,z-24.325]);
 for(let i=0;i<6;i++){
   const v=-1.494-i*3.96;
   box(0,2.823,v,2.916,.061,.068,ink);
   for(let j=-2;j<=2;j++)wall(.557*j,2.738,v+.048,.059,.085,0xffe8b8)
 }
 text('DOHM  ALLEY',-1.327,1.102,.12,.299,.082)
}

// Six pairs of white dormer windows above the shuttered second floor.
// The projecting shop fronts stand in front of the upper wall.
function mansard(g){
 const {building,box,wall,quad,xyz,solids,canvas,entry,display,sash,addShop,
         text,cornice,landmarks}=g;
 const left=40.85,right=61.82,w=right-left,x=(left+right)/2,z=-15.21;
 building(left,right,z,13.17,7.081,0xa7aaa9,{key:'stucco',base:3.375});
 // The addition behind the roofline is a single storey.
 box(x,0,-21.134,w,4.869,15.928,0xd6b8a1,'brickwork',2.1);
 solids.push([left,z-29.098,right,z-13.17]);
 box(x,7.08,-7.041,w,3.414,12.258,0x8d8d89,'stucco',2.373);
 const scallops=canvas('Dohm slate',256,256,c=>{
   c.fillStyle='#514f4b';c.fillRect(0,0,256,256);
   for(let j=0;j<18;j++)for(let i=-1;i<9;i++){
     const u=i*32+16*(j%2),v=256-j*16;
     c.beginPath();c.arc(u,v-2,15,0,PI);c.lineTo(u-15,v-12);c.lineTo(u+15,v-12);c.closePath();
     c.fillStyle=['#666464','#74706a','#7d7d74','#90867c','#76756d','#6d6d70'][(11*j+7*i+i*j+96)%6];
     c.fill();c.strokeStyle='#4b4d4e';c.lineWidth=1.4;c.stroke()
   }
 });
 quad(xyz(left,7.09,.087),xyz(right,7.09,.087),xyz(right,10.142,-.927),xyz(left,10.142,-.927),0xfff3df,scallops,10.56,1.224);
 for(const u of [left,right])quad(xyz(u,7.078,.087),xyz(u,7.078,-.939),xyz(u,10.163,-.928),xyz(u,10.163,-.928),0x84837c);
 cornice(left,right,6.877,offWhite,.384);
 box(x,10.116,-.873,w+.08,.155,.306,offWhite);
 landmarks.dohmRoof=xyz(left,10.253,-.873);
 for(let j=0;j<6;j++){
   const u=left+w*(j+.5)/6;
   box(u,7.51,-.521,1.735,2.567,1.062,offWhite);
   box(u,9.961,-.457,1.948,.183,1.443,offWhite);
   for(let s of [-1,1])sash(u+s*.419,7.706,.638,2.052,{rows:2,cols:1,sill:0,z:.031,blind:(j%3)*.173});
   box(u,7.476,.076,1.832,.139,.348,stone)
 }
 for(const [j,u] of [42.567,45.16,47.891,50.38,52.89,55.531,57.873,60.18].entries()){
   sash(u,4.064,1.038,2.048,{shutters:0x363737,rows:6,cols:2,blind:j%4===2?.41:0})
 }
 const a=46.82,b=48.17,c=53.15,d=54.85,red=0x8f262b;
 const band=(l,r)=>{
   const mid=(l+r)/2;
   box(mid,2.794,.049,r-l,.669,.288,offWhite);
   box(mid,3.404,.132,r-l+.026,.089,.46,stone);
   for(let t of [l+.103,r-.103])box(t,.138,.053,.192,3.315,.286,offWhite)
 };
 for(const [l,r] of [[left,a],[b,c],[d,right]])band(l,r);
 // Two narrow crimson entrances separate the white storefronts.
 for(const [l,r] of [[a,b],[c,d]]){
   const u=(l+r)/2;
   box(u,.151,-.096,r-l,3.302,.222,offWhite);
   box(u,.301,.046,r-l-.325,2.322,.113,red);
   wall(u,2.632,.078,r-l-.314,.191,ink,'lite');
   box(u,.139,.208,r-l-.13,.182,.481,0x847772);
   box(u+.291,1.126,.135,.033,.292,.047,0xb79c69,'brass')
 }
 display(41.04,43.772,2.874,offWhite,{bottom:.593,glass:'wine'});
 entry(44.456,1.368,2.862,red,{glass:'wine',z:-.142,flare:.113});
 display(45.14,46.67,2.874,offWhite,{bottom:.593,glass:'wine'});
 text('CLARIDGE  WINE  &  LIQUOR',43.847,2.963,.212,4.769,.36,0x4e3734);
 box(43.847,2.737,.243,5.773,.115,.297,red);
 addShop('Claridge Wine & Liquor',102,left,a);
 for(const u of [49.261,52.073]){
   display(u-.781,u+.781,2.881,offWhite,{bottom:.644,panes:1,rail:0,glass:'jewels'});
   box(u,.138,.071,1.617,.428,.361,brick,'brickwork',1.83)
 }
 entry(50.665,1.328,2.842,0xb4c6c6,{z:-.426,flare:.103,panel:.801});
 box(50.665,2.826,.162,3.292,.557,.103,0xbdbbb4);
 text('H1912',50.665,2.844,.226,1.6,.493,ink,'500 92px Georgia');
 addShop('H1912',104,b,c);
 for(const u of [56.371,60.302]){
   display(u-1.276,u+1.276,2.869,offWhite,{bottom:.752,rail:0,glass:'footwear',panes:3,rows:3});
   box(u,.133,.076,2.551,.553,.341,brick,'redbrick',2.001)
 }
 entry(58.328,1.393,2.837,offWhite,{z:-.488,flare:.127,panel:.656});
 text('FLEET',57.17,2.951,.212,1.549,.392,0x424546);
 text('FEET',59.386,2.951,.212,1.221,.392,0x424546);
 // A small blue disk and crossed muntins distinguish the eastern bay.
 for(let i=0;i<12;i++){
   const p=k=>xyz(58.323+.226*cos(k*PI/6),3.138+.226*sin(k*PI/6),.222);
   quad(p(i),p(i+1),xyz(58.323,3.138,.222),xyz(58.323,3.138,.222),0x1876b0)
 }
 addShop('Fleet Feet',108,d,right);
 for(const u of [46.841,54.81,61.51]){
   box(u,3.489,.116,.117,3.494,.144,offWhite);
   box(u-.322,3.533,.115,.753,.106,.126,offWhite)
 }
}

function tacoria(g){
 const {at,building,box,wall,quad,xyz,canvas,text,addShop,display,entry,awning,sash,
         stroke,cornice,landmarks,solids}=g;
 const z=-14.79,a=61.82,b=67.91,x=(a+b)/2,hearth=0xbda887;
 const face=canvas('110 split stone',512,256,c=>{
   c.fillStyle='#d4c4ad';c.fillRect(0,0,512,256);
   for(let j=0;j<12;j++){
     const step=j%3===1?128:64;
     for(let i=-1;i<512/step;i++){
       const u=step*(i+j%2*.5),v=j*256/12;
       c.fillStyle=['#b7a289','#c6ae96','#b79479','#dabda1','#ba927c','#c2a388'][(i*11+j*43+i*j+84)%6];
       c.fillRect(u+1,v+1,step-2,19.74);
       c.fillStyle='#edd4b64f';c.fillRect(u+1,v+2,step-2,4);
       c.fillStyle='#59413535';c.fillRect(u+1,v+19,step-2,2)
     }
   }
 });
 building(a,b,z,10.29,10.576,offWhite,{key:'stucco',base:3.476});
 wall(x,3.432,.012,b-a,7.136,0xffffff,face,1.47,3.228);
 const roof=canvas('110 slate',192,192,c=>{
   c.fillStyle='#454139';c.fillRect(0,0,192,192);
   for(let j=0;j<12;j++)for(let i=-1;i<6;i++){
     c.fillStyle=['#6a6258','#72675a','#6f6b61','#84786d','#8d8177'][(i*31+7*j+i*j+50)%5];
     c.fillRect(i*32+16*(j%2),j*16,31,15)
   }
 });
 const peak=14.861,top=10.612,ridge=-5.015;
 quad(xyz(a-.11,top,.384),xyz(b+.148,top,.384),xyz(b+.148,peak,ridge),xyz(a-.11,peak,ridge),0xffffff,roof,2,1.959);
 quad(xyz(b+.148,top,-10.358),xyz(a-.11,top,-10.358),xyz(a-.11,peak,ridge),xyz(b+.148,peak,ridge),0xd2cec5,roof,2,1.959);
 for(const u of [a,b]){
   quad(xyz(u,top-.078,.369),xyz(u,peak,ridge),xyz(u,top-.078,-10.33),xyz(u,top-.078,-10.33),offWhite,'stucco',4,2);
   quad(xyz(x+(u-x)*.731,top,.244),xyz(x,12.877,.244),xyz(x,12.877,-2.966),xyz(x+(u-x)*.731,top,-2.966),0xffffff,roof,1,1.227);
   stroke(x+(u-x)*.751,top-.091,x,12.948,.334,.187,offWhite);
   box(x+(u-x)*.861,10.432,.162,.997,.181,.672,offWhite)
 }
 quad(xyz(x-2.237,10.467,.163),xyz(x+2.237,10.467,.163),xyz(x,12.81,.163),xyz(x,12.81,.163),0xffffff,face,1.16,.981);
 for(let i=-1;i<=1;i++){
   const u=x+1.893*i;
   sash(u,4.059,1.106,1.876,{frame:hearth,rows:2,cols:1,sill:offWhite,lintel:offWhite,blind:i===-1?.315:0});
   sash(u,7.645,1.106,2.049,{frame:hearth,rows:2,cols:1,sill:offWhite,lintel:offWhite,blind:i===0?.243:0});
   sash(x+.684*i,10.487,i?.473:.698,i?1.005:1.435,{frame:hearth,z:.184,rows:2,cols:1,sill:offWhite})
 }
 box(x,10.312,.167,2.465,.137,.389,offWhite);
 for(const u of [a+.097,b-.097])box(u,3.397,.104,.15,7.171,.186,offWhite);
 const frame=0x252832;
 for(const u of [a+1.181,b-1.181]){
   display(u-1.057,u+1.057,2.59,frame,{bottom:.654,panes:1,rail:0,glass:'counter',plinth:0xc3cab0});
   box(u,.566,.136,2.217,.092,.315,0x88aaa1)
 }
 entry(x,1.625,2.587,frame,{glass:'grill',doors:2,z:-.485,flare:.069});
 box(x,.14,-.42,1.58,.07,.22,stone);
 box(x,.23,-.42,1.44,.16,.04,0xb79c69,'brass');
 box(x,2.457,.082,b-a,.993,.298,frame);
 box(x,2.555,.249,b-a-.166,.827,.062,offWhite);
 text('tacoria',x,2.614,.29,3.793,.777,ink,'800 92px Arial');
 box(x,2.411,.295,b-a,.114,.691,ink);
 for(const dl of [-1.8,0,1.8])box(x+dl,2.39,.44,.22,.025,.14,0xffe6b3);
 addShop('Tacoria',110,a,b);
 landmarks.tacoriaPeak=xyz(x,12.948,.334);
 landmarks.tacoriaRidge=xyz(a-.11,peak,ridge);
 landmarks.tacoriaLeft=xyz(a,top,.384);
 landmarks.tacoriaRight=xyz(b,top,.384);
 landmarks.tacoriaSign=xyz(a+.083,3.382,.278);
 const c=75.32,mid=(b+c)/2,grey=0x595b5c;
 building(b,c,z,45.684,10.018,grey,{key:'stucco',base:3.421,frontLevel:true});
 g.level(mid,z,()=>{
   cornice(b,c,9.92,0xb1a58e,.404,15);
   box(mid,3.344,.076,c-b,.209,.357,0x34333a);
   for(const u of [b+.117,c-.117])box(u,0,.109,.207,10.009,.222,grey);
   for(const y of [3.962,7.287])for(let i=-1;i<=1;i++){
     const u=mid+i*2.11;
     wall(u,y-.081,.044,.991,2.116,0x8c5139);
     sash(u,y,.773,1.928,{frame:0x814a37,rows:2,cols:1,sill:0x878077,z:.049})
   }
 });
 display(68.171,71.87,2.987,0x44413b,{bottom:.416,panes:2,rail:0,glass:'clothing'});
 awning(70.004,3.649,2.432,0x3d3935,{rise:.659,reach:1.138,valance:.152});
 box(73.427,2.602,.028,3.002,.476,.254,offWhite);
 for(const u of [72.201,74.692])box(u,.131,.048,.548,2.536,.26,offWhite);
 entry(73.446,1.961,2.63,0x55544f,{glass:'clothing',doors:2,z:-.601,flare:.093});
 box(73.424,3.038,.123,3.279,.687,.288,0x343435);
 text('PRINCETON',73.424,3.344,.293,2.969,.327,offWhite,'600 92px Georgia');
 text('UNIVERSITY STORE',73.424,3.06,.295,3.026,.243,offWhite,'600 92px Georgia');
 addShop('Princeton University Store',114,68.15,79.282);
 // Lower rear face between 110 and the three-storey building.
 at();
 g.level(x,-35.16,()=>box(x,0,-35.16,b-a,4.82,20.175,0xd4b296,'brickwork',2.24));
 solids.push([a,-45.247,b,-25.072]);
 landmarks.universityCornice=[c,10.229,z+.404];
 landmarks.universityStore=[c,3.553,z+.243]
}

function bookstore(g){
 const {at,xyz,wall,box,quad,pole,building,canvas,display,entry,awning,text,cornice,
         landmarks,addShop}=g;
 const a=75.32,b=97.32,x=(a+b)/2,z=-14.889,y=5.828;
 const cap=0xe3d7be,slate=0x989387;
 building(a,b,z,41.17,y,0xffd0bc,{base:3.593,key:'redbrick',frontLevel:true});
 // The low roof drops again behind the cupola. E35 and E36 constrain
 // the two chimneys and the break to the lower white facade at 124.
 const ridge=-4.18,h=9.089;
 g.level(x,z,()=>{
   quad(xyz(a,y,.368),xyz(b,y,.368),xyz(b,h,ridge),xyz(a,h,ridge),slate,'masonry',7.4,2.001);
   quad(xyz(b,y,-9.252),xyz(a,y,-9.252),xyz(a,h,ridge),xyz(b,h,ridge),0x807e71,'masonry',7.4,2.001);
   box(x,h-.062,ridge,b-a,.124,.195,0x736c62);
   for(const u of [a,b]){
     quad(xyz(u,y-.082,.374),xyz(u,h,ridge),xyz(u,y-.082,-9.251),xyz(u,y-.082,-9.251),brick,'redbrick',4,1.48);
     const v=u+(x-u)*.038;
     box(v,5.753,ridge,.966,4.672,1.439,brick,'redbrick',1.944);
     box(v,10.361,ridge,1.074,.204,1.557,0x844431);
     box(v,10.551,ridge,.894,.119,1.286,0x8c6450)
   }
   cornice(a,b,5.483,cap,.415);
   box(x,5.296,.131,b-a,.207,.293,cap);
 });
 box(x,3.391,.012,b-a,.551,.136,brick,'redbrick',2.04);
 g.level(x,z,()=>box(x,3.377,.124,b-a,.353,.315,cap));
 // Original illustrated jacket and spine colors behind the shop glazing.
 const books=canvas('Labyrinth book cases',768,448,c=>{
   const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
   const covers=['#8b453a','#64583c','#dbbc87','#855333','#53796c','#b88966','#315660','#84312f','#f0dac0'];
   const gradient=c.createLinearGradient(0,0,0,448);
   gradient.addColorStop(0,'#282829');gradient.addColorStop(.56,'#614530');gradient.addColorStop(1,'#302d2b');
   rect(0,0,768,448,gradient);
   for(let s=0;s<4;s++){
     const x=192*s;
     rect(x,57,173,287,'#49331f');
     for(let j=0;j<4;j++){
       const y=113+j*58;
       for(let i=0;i<14;i++){
         const u=x+i*11+7,h=26+(i*7+s*11+j*3)%21;
         rect(u,y-h,10,h,covers[(s*3+i*7+j*5)%covers.length]);
         rect(u+2,y-h+4,7,4,'#dfdecb7f');rect(u+2,y-11,7,2,'#352e2d8f')
       }
       rect(x,y,173,9,'#2e221a');rect(x,y,173,3,'#d5a46a')
     }
     rect(x+41,25,73,5,'#fff0c1')
   }
   rect(0,322,768,126,'#2b221d');rect(0,319,768,5,'#dfc994');
   for(let i=0;i<10;i++){
     const x=12+76*i,y=224+(7*i)%28;
     rect(x-2,y+2,65,90,'#302624');rect(x,y,62,90,covers[(i*13)%9]);
     rect(x+4,y+5,54,4,'#ddd4bf');rect(x+10,y+12,42,2,'#ddd4bf');
     rect(x+8,y+25,46,41,covers[(i*13+3)%9]);rect(x+10,y+73,37,3,'#f3dec4')
   }
   rect(0,0,768,448,'#31454a67');rect(0,31,768,56,'#abbbbc1c');
   for(const x of [75,327,529,712])rect(x,1,16,448,'#bac5c627')
 });
 for(const l of [75.653,78.821,81.989]){
   display(l,l+2.847,3.467,0x40362e,{bottom:.369,rail:2.702,panes:1,glass:'clothing'});
   box(l-.134,.116,.089,.306,3.739,.311,brick,'redbrick',2.04)
 }
 awning(81.135,7.719,2.697,0x393b3e,{rise:.712,reach:1.256,side:false});
 text('PRINCETON  UNIVERSITY  STORE',81.908,2.711,1.289,3.889,.196);
 const frame=0x48433b;
 display(85.188,89.063,3.441,frame,{bottom:.57,rail:2.889,glass:books,panes:1});
 display(91.254,96.948,3.444,frame,{bottom:.57,rail:2.889,glass:books,panes:2});
 entry(90.152,2.194,3.424,frame,{doors:2,z:-.633,flare:.102});
 box(90.152,.14,-.56,2.12,.07,.24,cap);
 box(90.152,.23,-.56,1.96,.16,.04,0xb79c69,'brass');
 for(const u of [84.99,97.13])box(u,.115,.111,.364,3.574,.424,brick,'redbrick',2.04);
 for(const [u,w] of [[87.111,3.837],[94.026,5.716]])box(u,.124,.046,w,.345,.33,brick,'redbrick',2.04);
 awning(91.074,11.923,2.903,0x75747a,{rise:.574,reach:1.171,valance:.226});
 text('LABYRINTH BOOKS',91.163,3.971,.059,5.968,.438,0x4a3028,'600 92px Georgia');
 for(const lx of [88.6,91.16,93.7]){
  box(lx,4.52,.24,.045,.045,.42,ink);
  box(lx,4.44,.43,.16,.09,.16,ink);
  box(lx,4.42,.43,.11,.025,.11,0xffe4ad)
 }
 text('LABYRINTH',91.102,2.916,1.207,2.134,.198,cap,'500 92px Georgia');
 addShop('Labyrinth Books',122,85.173,b);
 g.level(x,z,()=>{
   // Octagonal lantern, circular louvres and an eight-face slate cap.
   for(let i=0;i<8;i++){
     const a=i*PI/4,u=sin(a),v=cos(a),r=1.586,w=2*r*Math.tan(PI/8);
     at(x+u*r,z+ridge+v*r,a);
     box(0,8.564,0,w+.077,1.897,.187,offWhite);
     for(let k=0;k<7;k++)wall(0,8.748+.21*k,.099,w,.024,0xd3cec8);
     for(const [base,depth] of [[8.53,.387],[10.253,.255],[10.448,.451]])box(0,base,.057,w+.138,.114,depth,offWhite);
     for(let j=0;j<14;j++){
       const p=(t,r)=>xyz(r*cos(t*PI/7),9.48+r*sin(t*PI/7),.135);
       quad(p(j,.316),p(j+1,.316),xyz(0,9.48,.135),xyz(0,9.48,.135),0x434949);
       quad(p(j,.316),p(j,.384),p(j+1,.384),p(j+1,.316),0xd1c8b7)
     }
     for(let k=-2;k<=2;k++)wall(0,9.47+k*.108,.154,.568-.047*k*k,.042,0x918e83);
     quad(xyz(-.765,10.504,.256),xyz(.765,10.504,.256),xyz(0,11.889,-r),xyz(0,11.889,-r),0x807d73)
   }
   at();
   pole(x,11.872,z+ridge,.064,.268,0x66584a,.012);
   landmarks.booksCornice=[b,y,z+.368];
   landmarks.booksStore=[b,3.669,z+.283];
   landmarks.booksChimney=[b-.418,10.67,z+ridge];
   landmarks.booksCupola=[x,11.889,z+ridge];
   // The rear volume rises above the front cornice but is screened by the pitched roof.
   box(x,5.805,z-31.402,b-a,1.428,19.515,0xc0a794,'brickwork',2.08)
 });
}

function tulane(g){
 const {at,xyz,wall,box,quad,pole,building,canvas,display,entry,awning,text,addShop,
         sash,stroke,landmarks}=g;
 const a=97.32,b=108.9,x=(a+b)/2,z=-14.867;
 building(a,b,z,38.781,4.391,offWhite,{key:'stucco',base:3.384,frontLevel:true});
 const bands=canvas('Tulane weatherboards',128,128,c=>{
   c.fillStyle='#e9e6df';c.fillRect(0,0,128,128);
   for(let i=0;i<8;i++){
     c.fillStyle='#bbb8b0';c.fillRect(0,16*i,128,1.7);
     c.fillStyle='#fffefb';c.fillRect(0,16*i+2,128,1.1)
   }
 });
 g.level(x,z,()=>{
   wall(x,2.881,.014,b-a,1.549,offWhite,bands,9.132,1.07);
   box(x,4.335,.083,b-a,.176,.395,offWhite);
 });
 const ridge=-3.67,top=6.876;
 g.level(x,z,()=>{
   quad(xyz(a,4.498,.236),xyz(b+.161,4.498,.236),xyz(b+.161,top,ridge),xyz(a,top,ridge),0x676a65,'masonry',6,2.289);
   quad(xyz(b+.161,4.498,-7.309),xyz(a,4.498,-7.309),xyz(a,top,ridge),xyz(b+.161,top,ridge),0x615f5d);
 });
 for(const [l,r] of [[a+.184,99.436],[100.871,102.451],[102.912,105.533],[106.921,b-.132]]){
   display(l,r,3.138,0x524c44,{bottom:.306,rail:2.494,panes:1,glass:l<102.5?'grill':'glazing'})
 }
 entry(100.15,1.448,3.104,0x4c4a45,{glass:'counter',z:-.46,flare:.071});
 entry(106.221,1.389,3.104,0x53534e,{z:-.302,flare:.095});
 for(const u of [a+.112,102.684,b-.103])box(u,.14,.067,.276,3.411,.332,offWhite);
 box(x,3.054,.063,b-a,.38,.152,offWhite);
 awning(100.031,5.169,2.814,0x8b8981,{rise:.473,reach:.869,valance:.133,side:false});
 g.level(x,z,()=>{
   text('7TH  STREET  BURGER',100.051,3.674,.059,3.794,.339,0xb33731);
 });
 addShop('7th Street Burger',124,a,102.558);
 // Facing across South Tulane. Low, louvred cupola with a weathervane.
 g.level(x,z,()=>{
   at(b,z+ridge,PI/2);
   quad(xyz(-3.855,4.332,.057),xyz(3.71,4.332,.057),xyz(0,top,.057),xyz(0,top,.057),offWhite,bands,4.41,1.84);
   for(let s of [-1,1])stroke(3.893*s,4.418,0,top+.06,.207,.151,offWhite);
   wall(15.718,0,.019,38.69,4.427,offWhite,bands,25.77,3.041);
   for(let i=0;i<3;i++)sash(-2.245+2.317*i,1.302,1.49,1.726,{frame:offWhite,z:.035,rows:3,cols:3});
   for(let i=0;i<4;i++){
     at(x,z+ridge,PI*i/2);
     box(0,6.491,.554,1.171,1.13,.103,offWhite);
     wall(0,6.81,.619,.819,.666,0x314638);
     for(let j=0;j<7;j++)wall(0,6.838+j*.084,.637,.811,.046,0x627962);
     box(0,7.531,.596,1.327,.114,.192,offWhite);
     quad(xyz(-.729,7.619,.729),xyz(.729,7.619,.729),xyz(0,8.388,0),xyz(0,8.388,0),0x5d7266)
   }
   at(x,z+ridge);
   pole(0,8.328,0,.026,.809,ink,.019,6);
   wall(0,8.913,0,.652,.029,ink);
   quad(xyz(.059,8.909,0),xyz(.301,8.822,0),xyz(.307,9.067,0),xyz(.059,8.909,0),ink);
   landmarks.tulaneGable=[b,top,z+ridge];
   landmarks.tulaneCorner=[b,4.511,z+.212]
 });
}
