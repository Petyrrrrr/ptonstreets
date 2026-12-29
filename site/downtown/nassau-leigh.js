// House fronts, corner retail and the porches across from Avalon.
// The municipal historic district inventory supplies the opening order.
// The December and June panoramas are dated separately in the evidence.
import {yardTools} from './nassau-yards.js';
import {frameHouse,gable,porch,returns,walkup} from './nassau-porches.js';
const {PI}=Math;
const pale=0xeee6d3,white=0xf3efe5,slate=0x626465,iron=0x353b38;
const stone=0xb5ac9e,brick=0xcc8f6e,coal=0x5a6269;

export function leighAvenue(g){
 clay(g);
 byFranklin(g);
 at244(g);
 at246(g);
 at254(g);
 tigerDeli(g);
 beforeBirch(g);
 afterBirch(g);
 g.at()
}

function shed(g,x,w,y,reach,over=.355,tint=white){
 const {xyz,quad}=g,l=x-w/2,r=x+w/2;
 quad(xyz(l,y,reach),xyz(r,y,reach),xyz(r,y+over,0),xyz(l,y+over,0),slate);
 g.wall(x,y-.114,reach,w,.126,tint);
 for(const u of [l,r])quad(xyz(u,y,0),xyz(u,y,reach),xyz(u,y+over,0),xyz(u,y+over,0),tint)
}

// A narrow cap with hips at both ends. Use two equal setbacks on the
// short sides to carry a continuous ridge down the long axis.
function hips(g,w,d,h,peak,z=.192){
 const {xyz,quad}=g,edge=w/2+z,rear=-d-z,s=Math.min(w,d)*.399;
 const corners=[[-edge,z],[edge,z],[edge,rear],[-edge,rear]];
 const p=(j,top)=>{
   const [u,v]=corners[j];
   return xyz(u-(top?s*Math.sign(u):0),top?peak:h,v+(top?s*Math.sign(-d/2-v):0))
 };
 for(let i=0;i<4;i++){
   const j=(i+1)%4;
   quad(p(i,0),p(j,0),p(j,1),p(i,1),slate,'masonry',(i%2?d:w)/2.317,(peak-h)/1.888)
 }
 quad(p(0,1),p(1,1),p(2,1),p(3,1),slate,'masonry',w/3.795,d/3.795)
}

function clay(g){
 const {at,xyz,box,body,light,wall}=g;
 const x=10.631,z=-722.934,a=PI/2-.027,w=7.789,d=5.694;
 const h=6.314,peak=8.348,tint=0xd18d7f,deck=.496;
 frameHouse(g,x,z,a,w,d,h,peak,tint,{base:deck,side:true,key:g.plaster});
 // Two separate entries under the long pent roof, alternating with sash.
 for(let j=0;j<4;j++){
   const u=(j-1.5)*1.816;
   if(j%2)light(u,1.022,1.011,1.721,0);
   else{
     light(u,deck,1.121,2.28,7);
     walkup(g,u,deck,.067,1.441,2,.689,{landing:4.553})
   }
 }
 for(const s of [-1,1])light(1.811*s,4.013,1.091,1.681,0);
 shed(g,0,w+.211,3.046,.894,.415);
 for(const i of [-3.561,-1.877,0,1.877,3.561]){
   box(i,2.981,.382,.091,.082,.732,white);
   const p=(y,v)=>xyz(i,y,v);
   g.quad(p(2.504,.051),p(2.578,.051),p(3.024,.704),p(2.949,.704),white)
 }
 const [u,,v]=xyz(-1.556,0,-d+.13);
 at(u,v,a);
 body(4.618,11.194,6.252,tint,g.plaster);
 gable(g,2.309,6.221,7.683,11.261,tint,white,.063,g.plaster);
 const [p,,q]=xyz(-2.309,0,-5.645);
 at(p,q,a-PI/2);
 for(const y of [1.068,4.148])g.windowsInRow(0,11.141,y,1.731,3,3);
 at(x,z,a);
 const [f,,t]=xyz(2.986,0,-d+.067);
 at(f,t,a);
 body(5.319,7.904,6.273,tint,g.plaster);
 wall(2.258,.208,.071,.801,2.077,iron);
 at();
 const fence={flat:true,pitch:.128,tint:iron};
 g.rails([[14.627,-719.044],[14.732,-719.592]],.817,fence);
 g.rails([[14.747,-720.96],[14.879,-723.112]],.817,fence);
 g.rails([[14.883,-724.714],[14.931,-726.806]],.817,fence)
}

function byFranklin(g){
 const {at,box,light,wall}=g;
 const x=12.112,z=-734.514,a=PI/2-.028,deck=.938,w=6.357;
 frameHouse(g,x,z,a,w,12.03,6.528,8.572,0xf3e6c7,{base:deck,key:g.plaster});
 for(const s of [-1,1])light(s*1.452,4.129,1.158,1.777,0);
 light(0,6.866,.754,1.009,4,.134);
 light(-1.278,1.473,1.207,1.807,0);
 light(1.476,deck,1.15,2.294,7);
 porch(g,{half:3.088,top:3.497,deck,d:1.376,step:1.476,width:1.763,
   posts:[-2.911,.431,2.921],round:true,angle:.322});
 walkup(g,1.476,deck,1.376,1.763,5,1.487,{rail:white,landing:1.614});
 // A pair of large divided picture openings between smaller sash.
 frameHouse(g,10.727,-745.738,PI/2+.025,6.513,8.789,6.371,7.694,0xb6cbd1,
    {side:true,key:g.plaster,base:.569,chimney:-2.909});
 for(const y of [1.016,3.865]){
   for(const s of [-1,1])light(-.843+1.503*s,y,.845,1.754,0);
   g.sash(-.843,y+.063,2.128,1.599,{cols:5,rows:2,frame:white})
 }
 light(1.962,.569,1.086,2.327,6);
 shed(g,1.962,1.861,3.047,.916);
 walkup(g,1.962,.569,.027,1.571,3,.878,{rail:iron,landing:4.665});
 at(2.029,-745.067,PI/2+.024);
 g.body(7.432,10.721,6.207,0xb6cbd1,g.plaster);
 box(0,6.089,-5.331,7.59,.157,10.962,slate);
 at(-3.174,-741.361);
 for(const y of [1.059,3.818])g.windowsInRow(0,10.411,y,1.786,4,3);
 at();
 g.path([[16.107,-740.267],[8.843,-740.156],[-5.839,-738.947]],2.979,
   {height:.056,key:'asphalt',scale:4.197,color:0xc9c2ba})
}

function at244(g){
 const {at,box,body,light,wall,xyz}=g;
 const x=10.453,z=-763.609,a=PI/2+.019,w=5.972,d=8.994,h=7.292;
 const deck=.958,blue=0xb8c0bd;
 at(x,z,a);
 body(w,d,h,blue);
 returns(g,x,z,a,w,d,h,{base:deck});
 hips(g,w,d,h,9.37);
 for(const s of [-1,1])light(s*1.424,4.619,1.147,1.799,3);
 box(0,h-.174,.021,w+.187,.194,.338,white);
 box(0,h+.122,-1.497,1.379,1.112,1.749,blue,g.siding,1.296);
 light(0,h+.239,.824,.879,3,-.606);
 const dTop=xyz(0,h+1.709,-1.762);
 g.quad(xyz(-.819,h+1.187,-.482),xyz(.819,h+1.187,-.482),dTop,dTop,slate);
 const front=1.853;
 box(0,.032,.934,w-.057,deck-.018,front,stone,g.ashlar,1.892);
 box(0,deck,.935,w-.068,2.867,front,blue,g.siding,1.293);
 box(0,3.754,.911,w+.236,.156,front+.218,white);
 light(-1.974,deck,1.231,2.353,9,front+.034);
 for(let i=0;i<5;i++){
   const u=-.762+i*.758;
   light(u,1.461,.796,1.891,3,front+.044);
   wall(u,3.38,front+.052,.651,.281,0x5f686a,'lite')
 }
 walkup(g,-1.974,deck,front,1.749,5,1.488,
        {rail:iron,tone:brick,tread:0xbcb5a2,red:true,landing:2.727});
 const [u,,v]=xyz(0,0,-d+.161);
 at(u,v,a);
 body(5.592,5.53,3.897,blue);
 at()
}

function at246(g){
 const {at,xyz,box,light,body}=g;
 const x=8.195,z=-774.715,a=PI/2+.018,w=9.281,d=14.43,h=6.535;
 g.level(x,z,()=>{
   frameHouse(g,x,z,a,w,d,h,7.822,coal,{side:true,base:.626});
   // A front gable, separate side entrance and shallow-roofed north part.
   const [u,,v]=xyz(1.632,0,1.576);
   at(u,v,a);
   body(5.964,1.699,5.412,coal);
   gable(g,2.982,5.368,7.668,6.512,coal);
   for(const j of [-1,0,1])light(.992*j,1.145,.979,1.711,0);
   for(const s of [-1,1])light(.556*s,3.503,1.027,1.595,0);
   light(0,5.746,.76,1.034,3,.12);
   box(-2.691,0,-3.482,.632,8.203,.642,brick,'redbrick',2.213);
   at(x,z,a);
   for(const y of [1.166,3.994])for(const s of [-1,1])light(-3.124+.553*s,y,.961,1.774,0);
   const [j,,k]=xyz(w/2,0,-6.166);
   at(j,k,a+PI/2);
   body(4.677,1.052,3.572,coal);
   gable(g,2.344,3.571,4.798,1.322,coal);
   light(0,.594,1.067,2.297,6);
   for(const s of [-1,1])light(1.343*s,1.148,.978,1.644,0);
 });
 at();
 for(let i=0;i<10;i++)g.plant(14.192,-770.842-i*.911,.819,1.059,0x52683b,7);
 g.path([[16.858,-784.26],[9.718,-784.203],[-6.883,-784.196]],5.616,
   {height:.047,key:'asphalt',scale:4.421,color:0xbab4ae})
}

function at254(g){
 const {at,xyz,light,box,wall}=g;
 const x=9.286,z=-794.957,a=PI/2-.007,w=11.074,d=9.729,h=6.765,peak=9.752;
 const deck=.916;
 g.level(x,z,()=>{
   frameHouse(g,x,z,a,w,d,h,peak,white,{side:true,key:g.plaster,base:deck});
   for(const s of [-1,1]){
     const u=3.323*s;
     for(const y of [1.394,4.297])for(const j of [-1,1]){
       light(u+j*.548,y,.986,1.797,3);
       box(u+j*.548,y-.06,.06,1.06,.08,.12,white);
     }
     // The side dormers have shallow sheds over paired sash.
     box(u,h+.264,-1.931,2.289,1.264,2.294,white);
     for(const j of [-1,1])light(u+j*.491,h+.467,.911,1.018,3,-.763);
     g.quad(xyz(u-1.244,h+1.524,-.659),xyz(u+1.244,h+1.524,-.659),
       xyz(u+1.244,h+1.971,-3.54),xyz(u-1.244,h+1.971,-3.54),slate);
     wall(u,h+1.452,-.652,2.498,.112,white)
   }
   light(0,deck,1.255,2.331,8);
   light(0,4.432,1.016,1.517,3);
   wall(.82,2.38,.07,.12,.26,iron);
   wall(.82,2.44,.085,.08,.13,0xf6e6b8);
   porch(g,{half:5.358,top:3.512,deck,d:1.884,step:0,width:2.208,
     posts:[-5.216,-1.717,1.717,5.216],angle:.397,hip:true});
   // Foundation garden shrubs flanking the 254 porch steps.
   for(const s of [-1,1])for(let k=0;k<4;k++){
     const [pu,,pv]=xyz(s*(1.75+k*1.05),0,2.52);
     g.plant(pu,pv,.46,.48,k%2?0x5d7a42:0x769150,5);
     if(k===1)g.plant(pu,pv,.72,.2,0xe8c78a,4);
   }
 });
 walkup(g,0,deck,1.884,2.208,5,1.488,{rail:white,tread:0xb39a79,landing:4.431});
 g.level(x,z,()=>{
   const [r,,s]=xyz(0,0,-.786);
   at(r,s,a);
   box(0,h+.266,-1.183,1.38,1.255,2.372,white);
   gable(g,.692,h+1.501,h+2.217,2.967,white,white,.074,g.plaster);
   light(0,h+.469,.839,.963,3,.061);
 });
 at();
 g.path([[16.561,-805.732],[11.342,-805.913],[-3.609,-806.462]],3.22,
   {height:.054,key:'asphalt',scale:4.893,color:0xc3beb6})
}

// Across from the north end of Avalon. The clipped roof and one-story
// entrance pavilion at 272 distinguish it from the porch at 276.
function beforeBirch(g){
 const {at,xyz,body,box,wall,light}=g;
 const x=13.787,z=-864.933,w=9.371,d=10.542,h=6.451,deck=.692;
 const tint=0xd6d6c9;
 at(x,z,PI/2);
 body(w,d,h,tint);
 returns(g,x,z,PI/2,w,d,h,{base:deck});
 // A short upper slope cuts back each end of the ridge.
 const half=w/2,peak=8.623,cut=.956;
 for(const s of [-1,1]){
   const front=s<0?.181:-d-.181,back=-d/2;
   g.quad(xyz(-half-.134,h,front),xyz(half+.134,h,front),
          xyz(half-cut,peak,back),xyz(-half+cut,peak,back),slate,'masonry',3.36,2.141);
   const u=s*half;
   g.quad(xyz(u,h,-d),xyz(u,h,0),xyz(u,peak-.381,back),
          xyz(u,peak-.381,back),tint,g.siding,6.88,1.654);
   g.quad(xyz(u+s*.134,h,-d-.181),xyz(u+s*.134,h,.181),
          xyz(u-s*cut,peak,back),xyz(u-s*cut,peak,back),slate,'masonry',2.195,1.434);
   light(s*2.136,4.236,1.167,1.728,3)
 }
 box(.541,6.173,-d/2,.553,3.107,.597,brick,'redbrick',2.06);
 box(0,.018,.753,w-.078,3.491,1.728,tint,g.siding,1.293);
 const [p,,q]=xyz(-w/4,0,1.628);
 at(p,q,PI/2);
 gable(g,w/4,3.439,4.287,2.416,tint);
 for(const s of [-1,1])light(s*.851,1.231,1.544,1.818,3,.083);
 at(x,z,PI/2);
 shed(g,w/4,w/2+.136,3.54,1.803);
 light(2.118,deck,1.139,2.336,6,1.658);
 for(const s of [-1,1])light(2.127+s*1.362,1.293,.894,1.653,3,1.672);
 walkup(g,2.118,deck,1.627,1.557,4,1.142,{rail:iron,landing:4.126});
 const house=0xf2dd98;
 frameHouse(g,13.501,-875.933,PI/2,7.196,9.736,6.213,8.514,house,{base:.746});
 for(const s of [-1,1]){
   light(1.456*s,4.061,1.006,1.593,3,.053,0x68767a);
   light(-1.216+.526*s,1.357,.968,1.747,3)
 }
 light(0,6.632,.801,.839,3,.116);
 light(1.924,.746,1.212,2.331,6);
 porch(g,{half:3.526,top:3.286,deck:.746,d:1.882,step:1.924,width:1.841,
   posts:[-3.42,.581,3.409],postWidth:.169,hip:true,angle:.384});
 for(const u of [-3.42,.581,3.409]){
   box(u,.15,1.762,.49,1.099,.478,brick,'redbrick',2.096);
   box(u,1.214,1.762,.559,.123,.548,white)
 }
 walkup(g,1.924,.746,1.882,1.841,4,1.163,{rail:white,landing:5.073});
 for(let i=0;i<9;i++)g.plant(18.621-i*.033,-883.44-i*.904,.883,1.193,0x4c632c,7);
 at();
 for(const [p,q,size] of [[16.2,-905.83,6.64],[12.1,-906.14,7.79]]){
   g.pole(p,0,q,.143,size*.914,0x5a513f,.052,5);
   for(let j=0;j<4;j++)g.plant(p,q,size*(.27+.216*j),size*(.279-.045*j),0x708852,7)
 }
 at()
}

function afterBirch(g){
 const {at,xyz,body,box,wall,light}=g;
 const x=13.335,z=-914.686,w=10.649,d=10.189,h=7.067,peak=9.722;
 const tone=0xc5ccc2,deck=.627;
 frameHouse(g,x,z,PI/2,w,d,h,peak,tone,{side:true,base:deck});
 box(0,h-.187,.045,w+.185,.237,.328,white);
 box(0,h+.189,-1.816,1.862,1.253,2.563,white);
 light(0,h+.426,1.257,.914,3,-.511);
 g.quad(xyz(-1.041,h+1.344,-.404),xyz(1.041,h+1.344,-.404),
        xyz(1.041,h+1.986,-3.557),xyz(-1.041,h+1.986,-3.557),slate);
 for(const s of [-1,1]){
   const u=s*4.013;
   for(const j of [-1,1])light(2.696*s+.574*j,4.567,1.043,1.812,3);
   light(1.473*s,1.223,1.053,1.772,3);
   light(u,deck,1.105,2.228,7);
   const [p,,q]=xyz(u,0,0);
   at(p,q,PI/2);
   porch(g,{half:1.342,top:3.194,deck,d:1.657,step:0,width:1.695,
     posts:[-1.193,1.193],hip:true,angle:.412});
   walkup(g,0,deck,1.657,1.695,3,.916,{rail:white,landing:8.056});
   at(x,z,PI/2)
 }
 at(3.259,z,PI/2);
 body(w,2.787,4.18,tone);
 // Three different roof profiles fit in the short run to number 300.
 const trim=0x718590,place=0xe9e4d2;
 frameHouse(g,14.856,-926.671,PI/2,6.253,11.401,6.625,8.637,place,{base:.884});
 for(const s of [-1,1]){
   light(1.253*s,4.219,1.168,1.756,0);
   light(1.109+.564*s,1.421,1.023,1.697,0)
 }
 wall(0,7.047,.136,.747,.783,iron);
 for(let i=0;i<7;i++)wall(0,7.091+i*.109,.148,.688,.047,white);
 light(-1.712,.884,1.171,2.278,6);
 porch(g,{half:3.079,top:3.411,deck:.884,d:1.495,step:-1.712,width:1.639,
    posts:[-2.973,-.569,2.974],hip:true,angle:.461});
 walkup(g,-1.712,.884,1.495,1.639,5,1.437,{rail:white,landing:5.91});
 box(1.686,7.473,-9.285,.465,1.638,.518,brick,'redbrick',2.124);
 // Three stories and a shallow gable at 290.
 frameHouse(g,14.613,-936.817,PI/2,7.357,13.294,9.263,10.338,0xe4dbc2,{base:.578});
 for(const y of [3.878,6.811]){
   const upper=y>6;
   for(const j of upper?[-1,1]:[-1,0,1])light(j*(upper?1.339:1.058),y,1.032,upper?1.981:1.686,0)
 }
 box(0,.036,.732,7.318,.556,1.537,brick,'redbrick',2.131);
 box(-1.232,.581,.731,4.813,2.698,1.489,0xe4dbc2,g.siding,1.29);
 for(const j of [-1,0,1])light(-1.196+j*1.269,1.181,1.114,1.722,3,1.489);
 light(2.335,.571,1.184,2.33,6);
 box(3.466,.582,1.339,.174,2.756,.187,white);
 shed(g,0,7.523,3.279,1.72,.328);
 walkup(g,2.335,.574,1.521,1.682,3,.887,{rail:iron,landing:6.047});
 // The two Dutch Colonial houses have near-vertical rakes over the
 // second-floor windows and a shallower plane running over each porch.
 for(const [x,z,width,tint,left] of [[14.553,-945.01,5.747,0xbcc4c1,true],
                                    [15.147,-951.934,5.562,0xeee5d4,false]]){
   const span=x-2.167,top=6.973,ridge=9.125,u=left?-1.394:1.336,door=u*.987;
   at(x,z,PI/2);
   body(width,span,top,tint);
   returns(g,x,z,PI/2,width,span,top,{base:.688});
   const edge=width/2+.187;
   const profile=[[.231,top],[-span*.112,7.755],[-span*.516,ridge],[-span*.892,7.617],[-span-.135,top]];
   const atPoint=(side,i)=>xyz(side*edge,profile[i][1],profile[i][0]);
   for(let i=1;i<profile.length;i++){
     g.quad(atPoint(-1,i-1),atPoint(1,i-1),atPoint(1,i),atPoint(-1,i),slate,'masonry',2.457,1.788);
     for(const dir of [-1,1]){
       const x=width*dir/2;
       g.quad(xyz(x,top,profile[i-1][0]),xyz(x,top,profile[i][0]),atPoint(dir,i),
         atPoint(dir,i-1),tint)
     }
   }
   for(const s of [-1,1]){
     light(s*1.282,4.318,1.017,1.761,3);
     light(-u*.816+s*.541,1.241,1.047,1.712,left?3:0);
     const q=s*(width/2-.008),v=(x,y,z)=>xyz(q+x,y,z);
     g.quad(v(-.121,3.518,1.721),v(.121,3.518,1.721),v(.121,7.012,.188),
       v(-.121,7.012,.188),slate)
   }
   box(width*.37,6.695,-1.821,.597,2.233,.613,0xb3aa99);
   light(door,.688,1.131,2.346,7);
   porch(g,{half:width/2-.071,top:3.193,deck:.688,d:1.533,step:door,width:1.661,
     posts:[-width/2+.212,u*.254,width/2-.212],postWidth:.132,tint:left?white:0xdeccae});
   wall(door-Math.sign(door)*.82,2.25,.07,.11,.24,iron);
   for(let k=0;k<3;k++){
     const px=left?(.65+k*.92):(-.65-k*.92);
     const [pu,,pv]=xyz(px,0,2.14);
     g.plant(pu,pv,.44,.44,k%2?0x628048:0x7c9655,5);
   }
   walkup(g,door,.688,1.533,1.661,4,1.181,{rail:left?trim:white,landing:6.396})
 }
 at()
}

// OSM 1020062762. The loading bay, tower and shop are each set
// back by different amounts. A narrow penthouse rises over the shop.
function tigerDeli(g){
 const {at,xyz,body,box,wall,light,text}=g;
 const {paving,row}=yardTools(g);
 const a=PI/2+.021,brickWhite=0xfffdf7;
 const red=0xc02f25,green=0x1c6842,dark=0x252928;
 paving(5.893,-847.622,20.482,-828.359);
 row(8.956,-837.343,-PI/2,[-1,null,6],{step:2.901,wheel:false});
 g.apron(15.438,-859.3,20.604,-847.508,0xc9bfb0,'concrete',.101);
 // White corner wall and two small factory windows in the return.
 at(6.159,-833.894,a);
 body(10.528,5.463,4.361,brickWhite,g.paleBrick);
 box(0,4.272,-2.709,10.697,.123,5.667,slate);
 for(const v of [-3.172,2.715])wall(v,1.286,.034,.627,.651,0x565d59,'lite');
 at(11.541,-843.288,a);
 body(8.243,11.051,5.074,brickWhite,g.paleBrick);
 box(0,4.949,-5.457,8.439,.172,11.328,slate);
 const [p,,q]=xyz(-4.122,0,-2.781);
 at(p,q,a-PI/2);
 for(const s of [-1,1])g.sash(s*1.342,1.967,1.623,1.62,
   {frame:0x969992,glass:0x384442,cols:4,rows:3,sill:0});
 at(11.541,-843.288,a);
 // The old wall lettering is distinct from the neighboring deli.
 // It describes the facade and does not supply an active shop name.
 box(-1.13,.071,.056,4.639,3.566,.179,iron);
 for(const s of [-1,1]){
   wall(-1.13+s*1.104,.112,.155,2.166,3.374,0x92968e);
   wall(-1.13+s*.147,1.174,.173,.056,.441,white)
 }
 box(-1.151,3.735,.094,4.607,.861,.143,0x9f9b90);
 wall(-1.151,3.794,.171,4.453,.734,0xd1cec3);
 text('WITHERSPOON',-1.148,4.126,.192,3.228,.314,dark);
 text('MEAT MARKET',-1.148,3.841,.192,2.768,.247,0x9c3932);
 for(const s of [-1,1]){
   const u=-1.148+s*1.892;
   wall(u,4.008,.177,.468,.31,0xb0aa9c);
   text(s<0?'1901':'1930',u,4.079,.187,.427,.185,dark)
 }
 g.landmarks.witherspoonMarket=xyz(-1.148,4.149,.192);
 light(2.391,.893,1.341,2.348,7,.071);
 box(2.391,.07,.684,2.077,.831,1.377,stone);
 walkup(g,2.391,.893,1.369,2.071,5,1.585,{rail:white});
 for(const u of [1.487,3.271]){
   box(u,1.779,.696,.062,.077,1.343,white);
   for(const v of [.128,.702,1.294])box(u,.89,v,.057,.948,.068,white)
 }
 at(16.538,-850.404,a);
 body(5.807,5.165,6.468,brickWhite,g.paleBrick);
 box(0,6.418,-2.528,5.978,.11,5.432,slate);
 box(0,.107,-10.617,5.846,4.949,11.028,brickWhite,g.paleBrick,2.121);
 g.sash(-.587,4.423,.921,1.003,{frame:0x858587,glass:0x364440,cols:2,rows:2});
 for(const [u,tint] of [[-1.277,0xe0bd84],[1.269,0xc5652a]]){
   for(const s of [-1,1])box(u+s*.733,.11,.576,.091,.495,.529,dark);
   box(u,.549,.579,2.013,.114,.557,tint);
   for(let j=0;j<4;j++)wall(u,.694+j*.118,.366,2.004,.091,tint);
   g.solid(u-.973,u+.973,.836,.259)
 }
 at(15.529,-856.269,a);
 body(5.997,15.153,4.473,0xe9a77a,'redbrick');
 box(0,4.377,-7.482,6.086,.136,15.392,green);
 box(-.203,4.423,-9.611,4.615,1.919,6.375,0xc2c1ae,g.siding,1.299);
 box(-.203,6.327,-9.611,4.776,.131,6.536,slate);
 wall(0,.161,.028,5.674,2.846,green);
 for(const s of [-1,1]){
   const x=s*1.714;
   g.display(x-1.014,x+1.014,2.873,dark,{z:.061,glass:s<0?'grocery':'counter',
      bottom:.684,panes:1,rail:2.365,plinth:green});
   wall(x,.561,.198,2.041,.116,dark)
 }
 g.entry(0,1.344,2.87,dark,{z:.081,flare:.086,panel:.371});
 box(0,2.959,.069,5.874,.991,.207,green);
 wall(0,3.022,.189,5.723,.847,white);
 text("TIGER'S DELI",0,3.144,.199,4.802,.595,red,'900 98px Arial');
 // Gooseneck sign lamps and flanking storefront planters at Tiger's Deli.
 for(const lx of [-1.85,0,1.85]){
   box(lx,4.06,.12,.09,.09,.16,dark);
   box(lx,4.08,.34,.04,.04,.44,dark);
   g.pole(lx,3.96,.52,.12,.11,dark,.04,7);
 }
 g.pot(-2.65,.12,.38,{base:.1,tub:0x4a433d,foliage:0x5f7d45,flowers:true});
 g.pot(2.65,.12,.38,{base:.1,tub:0x4a433d,foliage:0x5f7d45,flowers:true});
 g.addShop("Tiger's Deli",'266 Witherspoon St',-2.862,2.862,.113);
 g.landmarks.tigerDeli=xyz(0,3.444,.198);
 at()
}
