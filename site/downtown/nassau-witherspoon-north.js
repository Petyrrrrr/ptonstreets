// Historic row from Green past Quarry to Chapin. House forms and
// entry positions follow Princeton's inventory and the June 2026 review
// near the cemetery entrance. See evidence/central-north.md.
import {stairs} from './nassau-stoops.js';
import {gable,returns,porch} from './nassau-porches.js';
const {PI}=Math;
const cream=0xf2ecd9,white=0xf7f1e6,iron=0x34362f,brick=0xc38767;
const stone=0xb5a797,slate=0x666361;

export function witherspoonNorth(g){
 robeson(g);
 at112(g);
 storefront(g);
 twin(g);
 at120(g);
 presbyterian(g);
 quarryTwins(g);
 at144(g);
 at145(g);
 chapin(g);
 g.at()
}

function robeson(g){
 const {at,box,light,wall}=g;
 const x=-3.195,z=-350.335,a=PI/2-.067,w=11.786,d=8.034;
 const yellow=0xf9e3a9,h=7.641,peak=10.038,deck=1.716;
 at(x,z,a);
 // At Green Street the corner is only a few centimetres behind the
 // sidewalk. Trace the slanted wall with short collision rectangles.
 box(0,0,-d/2,w,h,d,yellow,g.siding,1.287);
 for(let i=0;i<5;i++)g.solid(-w/2,w/2,-i*d/5,-(i+1)*d/5);
 box(0,-.029,-d/2,w+.058,deck+.023,d+.048,brick,'redbrick',2.122);
 box(2.748,.006,-10.314,6.272,6.857,4.628,yellow,g.siding,1.288);
 box(2.748,6.831,-10.314,6.62,.151,4.833,slate);
 returns(g,x,z,a,w,d,h,{base:deck});
 g.pitched(-w/2,w/2,h,peak,d,slate,{end:yellow,key:'masonry',over:.288});
 gable(g,2.29,h-.081,peak,d/2,yellow);
 light(0,h+.166,.986,1.397,3,.121);
 box(0,h-.239,.107,w+.368,.274,.506,cream);
 for(let j=0;j<14;j++){
   const u=(j-6.5)*.88;
   box(u,h-.471,.132,.121,.233,.306,cream)
 }
 for(const u of [-4.202,-1.403,1.403,4.202]){
   g.sash(u,5.167,.998,1.712,{rows:2,cols:1,frame:white,blind:u<0?.23:.117});
   box(u,6.9,.05,1.18,.11,.13,cream);
   if(u!==1.403){
     g.sash(u,2.446,1.017,1.789,{rows:2,cols:1,frame:white,blind:.194});
     box(u,4.25,.05,1.18,.11,.13,cream)
   }
 }
 const step=1.403,width=1.927,d1=2.137;
 wall(step,deck,.052,1.31,2.42,cream);
 wall(step,deck+.037,.069,1.036,2.298,0x80502c);
 for(const s of [-1,1])for(const y of [deck+.169,deck+1.129])
   wall(step+s*.23,y,.078,.367,.817,0xa96e37);
 box(step+.434,2.668,.096,.069,.163,.066,0xc8ae6f);
 // Brass porch sconce beside the main door.
 box(step-.84,deck+1.66,.12,.13,.28,.14,iron);
 wall(step-.84,deck+1.7,.20,.08,.16,0xffe4ab);
 porch(g,{half:5.733,top:4.506,deck,d:d1,step,width,
   posts:[-5.635,-2.356,.345,5.635],postWidth:.2});
 stairs(g,step,deck,d1,width,10,3.094,{landing:2.236});
 g.landmarks.robesonGable=g.xyz(0,peak,.249);
 g.addShop('Paul Robeson House','108–110 Witherspoon St',-w/2,w/2);
 g.directory.at(-1).view=[10.017,-349.921,1.535,.196]
}

function at112(g){
 const {at,body,light,box,plant}=g;
 const x=-3.54,z=-359.995,a=PI/2-.064,w=6.271,d=12.767;
 const beige=0xe0c796,h=7.117,peak=9.372,deck=1.362;
 at(x,z,a);
 body(w,d,h,beige);
 box(0,.017,-d/2,w+.066,deck-.071,d+.089,brick,'redbrick',2.06);
 returns(g,x,z,a,w,d,h,{base:deck});
 gable(g,w/2,h,peak,d+.193,beige);
 light(0,h+.22,.823,1.109,3,.115);
 for(const u of [-1.921,0,1.921]){
   g.sash(u,4.899,.761,1.624,{rows:2,cols:1,frame:white,blind:u<0?.437:.355});
   if(u<1)g.sash(u,2.032,.786,1.786,{rows:2,cols:1,frame:white,blind:.292})
 }
 light(1.921,deck,1.145,2.343,10);
 porch(g,{half:3.037,top:4.138,deck,d:1.886,step:1.921,width:1.811,
   posts:[-2.939,-.997,.926,2.939],round:true,angle:.409});
 stairs(g,1.921,deck,1.886,1.811,8,2.389,{red:true,landing:3.985});
 plant(.481,-357.776,1.157,1.544,0x618145,19)
}

function storefront(g){
 const {at,body,light,box,wall,text}=g;
 const x=-2.155,z=-367.05,a=PI/2-.065,w=5.837,d=12.256;
 const charcoal=0x6f7477,h=6.846,peak=8.656,deck=.622;
 // Paved strip all the way to the three steps. Stop the walk short of
 // the raised shop floor and the separate apartment door to the north.
 g.apron(-1.484,-369.695,4.679,-364.422,0xd2c6b8);
 at(x,z,a);
 body(w,d,h,charcoal);
 returns(g,x,z,a,w,d,h);
 gable(g,w/2,h,peak,d+.16,charcoal);
 light(0,h+.107,.901,1.182,3,.115);
 for(const s of [-1,1])g.sash(s*1.291,4.182,.953,1.622,{rows:2,cols:1,frame:white,blind:.134});
 box(0,3.169,.086,w+.11,.192,.357,cream);
 box(0,3.338,.146,w+.196,.098,.467,white);
 wall(0,.437,.058,w-.147,2.731,white);
 for(const s of [-1,1])light(s*1.992,deck,1.076,2.332,6,.079);
 box(0,1.025,.102,2.641,2.008,.129,cream);
 wall(0,1.168,.179,2.406,1.757,0x414b4c,'lite');
 wall(0,2.546,.198,2.392,.079,white);
 wall(0,1.612,.213,1.052,.485,0x212421);
 text('OPEN',0,1.634,.23,.974,.412,0xff5242,'500 96px Arial');
 // Pair of dark gooseneck lamps over the storefront fascia.
 for(const s of [-1,1]){
   box(s*1.55,3.44,.34,.045,.045,.42,iron);
   g.pole(s*1.55,3.29,.52,.12,.1,iron,.035,8);
   g.pole(s*1.55,3.25,.52,.07,.03,0xffe4ad,.07,6)
 }
 stairs(g,0,deck,.037,5.397,3,1.065,{landing:0,rails:false});
 g.solid(-2.693,2.693,1.099,.012);
 g.addShop('Conexion Latina Multiservices','114 Witherspoon St',-2.684,2.684,1.139)
}

function twin(g){
 const {at,body,light,box}=g;
 const x=-6.485,z=-376.35,a=PI/2-.066,w=8.981,d=10.937;
 const blue=0xb1cbd1,h=6.121,peak=7.455,deck=.672;
 at(x,z,a);
 body(w,d,h,blue);
 box(2.298,.023,-13.793,4.256,5.65,5.915,blue,g.siding,1.288);
 box(2.298,5.649,-13.793,4.571,.158,6.043,slate);
 returns(g,x,z,a,w,d,h,{base:deck});
 g.pitched(-w/2,w/2,h,peak,d,slate,{end:blue,key:'masonry'});
 box(0,h-.197,.096,w+.242,.223,.303,cream);
 for(const u of [-3.312,-1.117,1.117,3.312]){
   light(u,3.832,1.036,1.709,3);
   if(Math.abs(u)>2)light(u,1.263,1.042,1.729,3);
   else light(u,deck,1.143,2.256,9)
 }
 porch(g,{half:3.992,top:3.216,deck,d:1.861,step:0,width:3.303,posts:[-3.894,0,3.894]});
 stairs(g,0,deck,1.861,3.303,4,1.288,{landing:1.426});
 for(const s of [-1,1])for(let i=0;i<5;i++){
   const [u,,v]=g.xyz(s*(1.989+.495*i),0,2.637);
   g.plant(u,v,.378,.455,0x6b8443,5)
 }
 const p=g.xyz(0,0,4.412);
 g.path([[p[0],p[2]],[4.937,-375.642]],1.696,{height:.069})
}

function at120(g){
 const {at,light,body,wall,box}=g;
 const x=-.055,z=-388.295,a=PI/2-.066,w=7.471,d=8.281;
 const tone=0x66766d,h=6.294,peak=7.784,deck=.879;
 at(x,z,a);
 body(w,d,h,tone);
 box(.397,.029,-10.864,6.56,5.819,5.41,tone,g.siding,1.288);
 box(.397,5.824,-10.864,6.861,.146,5.573,slate);
 returns(g,x,z,a,w,d,h,{base:deck,skipSouth:true});
 g.pitched(-w/2,w/2,h,peak,d,slate,{end:tone,key:'masonry'});
 box(0,h-.296,.124,w+.295,.314,.481,white);
 for(let j=0;j<9;j++)
   box((j-4)*.875,h-.562,.148,.147,.319,.475,white);
 box(w*.397,h-.102,-7.166,.611,1.483,.796,brick,'redbrick',2.106);
 for(const u of [-2.343,0,2.343]){
   g.sash(u,4.063,.976,1.623,{rows:2,cols:1,frame:white,blind:u<1?.153:0});
   if(u>-2)g.sash(u,1.478,.961,1.584,{rows:2,cols:1,frame:white})
 }
 wall(-2.343,deck,.049,1.223,2.417,0xbfb9a9);
 wall(-2.343,deck+.027,.057,1.076,2.229,white);
 for(const s of [-1,1])for(const [p,r] of [[.192,.609],[.91,.631],[1.689,.427]]){
   wall(-2.343+s*.231,deck+p,.067,.398,r,0xbcb4a1);
   wall(-2.343+s*.231,deck+p+.046,.073,.313,r-.086,cream)
 }
 wall(-2.343,deck+2.289,.063,1.103,.184,0x4b5754);
 porch(g,{half:3.643,top:3.397,deck,d:1.844,step:-2.343,width:1.852,
   posts:[-3.545,-1.183,1.183,3.545],brackets:true,hip:true});
 stairs(g,-2.343,deck,1.844,1.852,5,1.51,{landing:2.104});
 // Projecting second-storey bay over the shared drive on the south.
 const [u,,v]=g.xyz(-w/2,0,-d/2);
 at(u,v,a-PI/2);
 g.windowsInRow(0,d,1.447,1.77,3,3);
 box(2.582,3.571,.328,3.037,2.577,.722,tone,g.siding,1.288);
 for(const j of [-1,1]){
   light(2.582+j*.653,3.947,.938,1.804,3,.729);
   box(2.582+j*1.177,3.118,.275,.161,.465,.541,cream)
 }
 box(2.582,3.482,.391,3.22,.139,.855,cream)
}

// Two pointed windows are visible from the road beside the wider central
// recess. Draw and clip a diamond lattice built from a single repeating grid.
function lancet(g){
 return g.canvas('Presbyterian church lancets',224,512,c=>{
   c.beginPath();
   c.moveTo(13,501);c.lineTo(13,148);
   c.quadraticCurveTo(13,66,112,11);
   c.quadraticCurveTo(211,66,211,148);
   c.lineTo(211,501);c.closePath();
   c.lineJoin='round';c.lineWidth=22;c.strokeStyle='#cdc7b8';c.stroke();
   c.lineWidth=8;c.strokeStyle='#676660';c.stroke();
   c.clip();
   const grad=c.createLinearGradient(0,25,0,494);
   grad.addColorStop(0,'#394840');grad.addColorStop(.41,'#728489');
   grad.addColorStop(.61,'#484a55');grad.addColorStop(1,'#353f3f');
   c.fillStyle=grad;c.fillRect(16,10,192,484);
   c.strokeStyle='#b8b8ab';c.lineWidth=2.161;
   for(const s of [-1,1])for(let t=-336;t<865;t+=34){
     c.beginPath();c.moveTo(14,t);c.lineTo(210,t+294*s);c.stroke()
   }
   c.fillStyle='#dfd9c7';c.fillRect(109,11,6,490);
   for(const y of [149,318])c.fillRect(13,y,198,7)
 },'cutout')
}

function presbyterian(g){
 const {at,xyz,box,body,quad,wall,pole,windowsInRow,addShop}=g;
 const x=-.82,z=-408.305,a=PI/2-.065,w=14.461,half=w/2;
 const h=6.962,peak=8.914,d=21.911,tint=0xf8f4e8;
 const deck=1.186,span=5.011,recess=1.477,rear=9.637;
 at(x,z,a);
 body(w,d-recess,h,tint,g.siding,{z:-recess});
 // Two wings border the recessed porch. Preserve the actual recess so
 // the paired doors and columns separate when seen obliquely.
 for(const s of [-1,1]){
   const u=s*(w+span)/4;
   box(u,0,-recess/2,(w-span)/2,h,recess,tint,g.siding,1.288);
   box(u,.026,-recess/2,(w-span)/2+.043,deck-.094,recess+.042,stone,'masonry',2.226);
   box(s*(half-.218),deck-.069,.018,.417,h-deck+.015,.183,white);
   box(s*(span/2+.203),deck-.081,.036,.405,h-deck+.044,.172,white);
   box(s*(span/2+.208),deck-.119,.082,.486,.313,.228,cream)
 }
 box(0,0,-recess/2,span,deck,recess,stone,'concrete',2.129);
 box(0,5.753,-recess/2,span,h-5.753,recess,cream);
 wall(0,deck,-recess+.036,span,4.566,0xb7b5a9);
 for(const s of [-1,1]){
   const u=s*1.097;
   box(u,deck,-recess+.092,1.633,3.144,.187,white);
   wall(u,deck+.053,-recess+.204,1.342,2.611,0xe0dbcf);
   for(const dir of [-1,1])for(const [y,r] of [[.198,.52],[.858,.866],[1.861,.656]]){
     wall(u+dir*.299,deck+y-.036,-recess+.228,.521,r+.071,0xbcb6aa);
     wall(u+dir*.299,deck+y,-recess+.246,.446,r,white)
   }
   wall(u,deck+2.719,-recess+.211,1.341,.284,0x454d47);
   for(let j=0;j<3;j++)wall(u+(j-1)*.32,deck+2.713,-recess+.231,.037,.312,cream);
   box(u-s*.507,deck+1.184,-recess+.267,.067,.167,.068,0xb49155);
   pole(u,deck+.185,-.229,.166,4.126,white,.132,10);
   for(const [y,t,r] of [[deck,.177,.237],[deck+.172,.124,.193],[5.462,.183,.177],[5.631,.141,.24]])
     box(u,y,-.229,r*2,t,r*2,cream)
 }
 const glass=lancet(g);
 for(const s of [-1,1]){
   const u=s*4.827;
   wall(u,1.608,.134,1.702,4.008,0xffffff,glass,1,1,.957);
   box(u,1.515,.139,1.804,.122,.248,cream)
 }
 stairs(g,0,deck,.017,span+.192,8,2.537,{landing:4.187});
 // Pendant centered in the recessed porch and a square inset under the ridge.
 pole(0,5.083,-.721,.026,.694,iron,.026,5);
 pole(0,4.978,-.721,.217,.126,iron,.057,5);
 pole(0,4.579,-.721,.139,.409,0xbeb591,.197,5);
 pole(0,4.478,-.721,.068,.118,iron,.172,5);
 for(const s of [-1,1])box(s*.147,4.572,-.613,.025,.437,.041,iron);
 wall(0,7.189,.083,1.058,1.063,0xbbb8ae);
 wall(0,7.262,.099,.918,.911,white);
 // East pediment, plain frieze and flanking pilasters.
 gable(g,half,h,peak,d,tint,white);
 for(const [y,r,d] of [[5.931,.776,.134],[6.678,.131,.316],[6.802,.177,.477]])
   box(0,y,d*.234,w+d,r,d,white);
 g.landmarks.presbyterianPediment=xyz(0,peak,.249);
 addShop('Witherspoon Street Presbyterian Church','124 Witherspoon St',-half,half);
 g.directory.at(-1).view=[14.37,-405.93,1.42,.272];

 // Four tall lights on each side up to the later perpendicular volume.
 for(const s of [-1,1]){
   at(x,z,a);
   const [u,,v]=xyz(s*half,0,-d/2);
   at(u,v,a+s*PI/2);
   box(0,.021,.044,d,deck-.061,.159,stone,'masonry',2.281);
   wall(0,5.996,.049,d,.851,cream);
   for(let j=0;j<4;j++){
     const t=(j-1.5)*4.745;
     g.light(t,1.602,1.743,4.118,2,.099);
     box(t,1.469,.123,1.928,.135,.297,white)
   }
   box(0,h-.159,.116,d,.19,.316,white)
 }
 at(x,z,a);
 const [u,,v]=xyz(0,0,-d+.074);
 at(u,v,a);
 body(w,rear,8.343,tint);
 g.pitched(-half,half,8.343,10.729,rear,slate,{end:tint,key:'masonry'});
 for(const s of [-1,1]){
   const [a1,,b1]=xyz(s*half,0,-rear/2);
   at(a1,b1,a+s*PI/2);
   for(const y of [1.126,5.048])windowsInRow(0,rear,y,2.48,3,2);
   at(u,v,a)
 }
 at(x,z,a);
 const z0=-1.876;
 box(0,8.367,z0,3.438,2.152,3.428,tint,g.siding,1.288);
 box(0,10.417,z0,3.658,.227,3.659,cream);
 box(0,10.627,z0,3.126,2.247,3.125,white);
 box(0,12.724,z0,3.492,.265,3.488,cream);
 const [cx,,cz]=xyz(0,0,z0);
 for(let j=0;j<4;j++){
   at(cx,cz,a+j*PI/2);
   for(const s of [-1,1]){
     wall(s*.537,10.776,1.578,.858,1.869,iron);
     for(let i=0;i<12;i++)
       wall(s*.537,10.816+i*.152,1.596,.813,.066,0x777b75)
     wall(s*1.329,10.673,1.571,.24,2.069,cream)
   }
 }
 at(cx,cz,a);
 const top=16.974;
 for(let i=0;i<4;i++){
   const [x1,z1]=[[1,1],[1,-1],[-1,-1],[-1,1]][i];
   const [x2,z2]=[z1,-x1];
   quad(xyz(x1*1.798,12.975,z1*1.798),xyz(x2*1.798,12.975,z2*1.798),
        xyz(0,top,0),xyz(0,top,0),0x565853,'masonry',1.516,2.436)
 }
 pole(0,top-.059,0,.042,.669,iron,.037,6);
 box(0,top+.374,0,.451,.061,.061,iron);
 g.landmarks.presbyterianSpire=xyz(0,top+.611,0);
 at()
}

// The two pairs have side gables and a brick stack at the main ridge.
// Recessed upper sash differ between the two houses. Rear wings turn
// the ridge across the property and are visible down Quarry Street.
function quarryTwins(g){
 const {at,body,xyz,box,light,pitched}=g;
 for(const [x,z,w,d,h,peak,deck,depth,tone,first] of [
   [3.193,-435.893,7.177,16.384,6.039,7.921,.573,1.646,0xe9e2d0,true],
   [3.147,-443.506,6.328,10.303,5.829,7.711,.588,1.492,0xf2e6c8,false]
 ]){
   const a=PI/2-.029,main=first?6.604:5.117;
   at(x,z,a);
   body(w,main,h,tone);
   box(0,-.06,-main/2,w+.034,deck+.031,main+.083,stone,g.ashlar,2.311);
   pitched(-w/2,w/2,h,peak,main,slate,{end:tone,over:.161});
   box(0,peak-.388,-main/2,.572,1.247,.642,brick,'redbrick',1.814);
   box(0,peak+.795,-main/2,.671,.1,.734,0x875c49);
   for(const s of [-1,1]){
     g.wall(s*(w/2-.06),deck,.053,.127,h-deck,white);
     light(s*.623,deck,1.116,2.192,first?9:7,.068);
     light(s*w*.344,deck+.596,.956,1.685,first?3:2,.068)
   }
   for(const u of first?[-1.779,1.779]:[-2.051,-.374,1.814])
     light(u,h-2.041,1.018,1.682,first?3:2);
   box(0,h-.157,.036,w+.052,.163,.207,white);
   porch(g,{half:w/2-.044,top:deck+2.391,deck,d:depth,step:0,width:2.604,
     posts:[-w/2+.147,0,w/2-.147],postWidth:.134,hip:true,angle:.319});
   stairs(g,0,deck,depth,2.604,3,.877,{landing:1.347,rail:white});
   const [u,,v]=xyz(0,0,-main+.081);
   const rear=d-main+.081,rh=h-.266;
   at(u,v,a);
   body(w-.144,rear,rh,tone);
   gable(g,w/2-.072,rh,rh+1.519,rear+.162,tone);
   box(0,.01,-rear/2,w-.102,.462,rear+.057,stone,g.ashlar,2.181);
   for(const s of [-1,1]){
     const [p,,q]=xyz(s*(w/2-.072),0,-rear/2);
     at(p,q,a+s*PI/2);
     for(const y of [1.121,3.717])g.windowsInRow(0,rear,y,1.596,2,2);
     at(u,v,a)
   }
   if(first){
     box(0,rh+.953,-rear+.621,.587,1.421,.548,brick,'redbrick',2.08);
     const [p,,q]=xyz(-w/2,0,main/2);
     at(p,q,a-PI/2);
     for(const y of [1.043,3.986])g.windowsInRow(0,main,y,1.562,2,2);
     light(0,h+.158,.697,.894,2,.079)
   }
 }
 at();
 g.path([[7.126,-452.013],[1.779,-452.161],[-11.162,-452.424]],3.501,
        {key:'asphalt',height:.048,color:0xbdbbb9,scale:5.219})
}

function at144(g){
 const {at,body,box,pitched,light,wall}=g;
 const x=1.595,z=-460.057,a=PI/2-.029,w=8.067,d=5.932,deck=1.381,h=7.037;
 const grey=0x929590,cap=0x694637;
 at(x,z,a);
 body(w,d,h,white);
 box(0,-.058,-d/2,w+.039,deck+.081,d+.036,stone,g.ashlar,2.731);
 returns(g,x,z,a,w,d,h,{base:deck,trim:grey});
 pitched(-w/2,w/2,h,8.702,d,slate,{end:white,over:.183});
 box(3.781,6.99,-d/2,.552,2.351,.488,brick,'redbrick',1.686);
 box(0,h-.202,.104,w+.066,.212,.239,grey);
 for(const u of [-2.409,0,2.409]){
   for(const y of [2.084,4.979]){
     if(!u&&y<4)continue;
     box(u,y-.061,.039,1.172,1.847,.105,grey);
     light(u,y,1.048,1.721,3,.116);
     box(u,y-.132,.088,1.209,.116,.203,grey)
   }
 }
 light(0,deck,1.235,2.242,9,.098);
 const depth=1.439,top=3.861;
 box(0,.041,depth/2,2.348,deck-.041,depth+.027,0xb2ab9c,'concrete',1.937);
 box(0,top,depth/2,2.664,.241,depth+.372,cap);
 box(0,top+.19,depth/2,2.783,.112,depth+.465,grey);
 for(const u of [-1.051,1.051]){
   box(u,deck,depth-.108,.114,top-deck,.144,white);
   box(u,top-.142,depth-.103,.211,.169,.234,grey);
   g.stroke(u,top-.54,u*.577,top,depth-.052,.076,grey)
 }
 stairs(g,0,deck,depth,1.926,7,2.014,{landing:1.211});
 wall(-2.187,.177,.048,.926,1.264,0x473d36);
 for(const s of [-1,1]){
   const u=-2.201+s*.632;
   box(u,.055,.892,.168,.379,1.927,stone);
   box(u,.397,.866,.057,.663,.071,iron);
   box(u,.981,.874,.062,.069,1.927,iron)
 }
 wall(-3.091,.534,.078,.56,.441,iron);
 at();
 g.apron(4.959,-461.217,7.126,-459.064,0xd8d0be,'concrete',.104)
}

function at145(g){
 const {at,body,box,light,wall,xyz,quad,plant}=g;
 const x=24.16,z=-463.777,a=-PI/2+.064,w=12.624,d=26.164,h=7.613;
 at(x,z,a);
 body(w,d,h,0xe9b095,'redbrick',{scale:2.03});
 box(0,h-.166,-d/2,w+.166,.211,d+.218,0x887b6b);
 box(0,.018,.029,w+.167,.353,.197,stone);
 for(const u of [-4.63,-1.789,1.789,4.63]){
   box(u,4.617,.051,1.503,1.661,.127,cream);
   light(u,4.733,1.294,1.461,3,.124);
   box(u,4.527,.105,1.639,.114,.344,white);
   box(u,6.3,.07,1.62,.14,.18,cream);
   box(u,6.28,.12,.22,.22,.16,white)
 }
 // Two white doors between dark triplets, behind six square porch piers.
 const deck=.465,depth=1.806,top=3.139;
 for(const s of [-1,1]){
   const t=s*3.981;
   box(t,.929,.058,3.463,1.782,.153,iron);
   for(const j of [-1,0,1])light(t+j*1.121,1.017,1.039,1.609,5,.148);
   box(t,.866,.125,3.672,.124,.32,cream);
   const u=s*.934;
   box(u,deck,.07,1.286,2.402,.17,white);
   wall(u,deck+.868,.163,.89,1.232,0x49525a,'lite');
   for(const k of [-1,1])wall(u+.212*k,deck+.131,.166,.352,.58,0xcfcbbf);
   box(u+s*.434,deck+.999,.186,.046,.169,.051,0xa28b59);
   // Carriage lantern sconce flanking the paired white doors.
   box(s*1.76,deck+1.65,.12,.12,.26,.14,iron);
   wall(s*1.76,deck+1.69,.20,.07,.16,0xffe6b0)
 }
 box(0,.017,depth/2,w-.331,deck-.017,depth+.065,0xb7a590,'concrete',1.947);
 for(const u of [-5.965,-3.431,-1.927,1.927,3.431,5.965]){
   box(u,deck,depth-.144,.218,top-deck,.228,white);
   for(const y of [deck,top-.146])box(u,y,depth-.144,.282,.173,.284,cream)
 }
 const edge=6.278;
 box(0,top,depth/2,w+.112,.184,depth+.361,white);
 quad(xyz(-edge,top+.144,depth+.237),xyz(edge,top+.144,depth+.237),
   xyz(edge-.926,top+.794,.004),xyz(-edge+.926,top+.794,.004),slate,'masonry',6.732,1.19);
 for(const s of [-1,1])
   quad(xyz(s*edge,top+.144,depth+.237),xyz(s*edge,top+.144,.001),
     xyz(s*(edge-.926),top+.794,.004),xyz(s*(edge-.926),top+.794,.004),slate);
 stairs(g,0,deck,depth,3.623,2,.737,{rails:false,landing:1.956});
 for(const s of [-1,1]){
   for(let i=0;i<6;i++){
     const [u,,v]=xyz((2.228+i*.647)*s,0,2.584);
     plant(u,v,.496,.43+.06*Math.sin(i),i%2?0x8d5265:0x59788b,7)
   }
   at(x,z,a);
   const [u,,v]=xyz(s*w/2,0,-d/2);
   at(u,v,a+s*PI/2);
   for(const y of [1.054,4.669])g.windowsInRow(0,d,y,1.619,8,5);
   at(x,z,a)
 }
 g.landmarks.eastPorch=xyz(0,top+.13,depth+.248);
 at();
 // A separate transparent spray keeps the pale flowers from taking
 // on the green tint of the leaves underneath.
 const blooms=g.canvas('Quarry flower sprays',256,128,c=>{
   for(let j=0;j<31;j++){
     const u=19+(j*27)%214,v=62+j%3*9+36*Math.sin(j*.887);
     c.fillStyle=j%2?'#ffebdc':'#ffb6c4';
     for(let k=0;k<5;k++){
       const t=2.5133*k+j*.51,r=2.91+(j*k)%3;
       c.beginPath();c.arc(u+4.59*Math.cos(t),v+4.59*Math.sin(t),r,0,2*PI);c.fill()
     }
     c.fillStyle='#d99353';c.fillRect(u-1.939,v-1.939,3.878,3.878)
   }
 },'cutout');
 for(let i=0;i<27;i++){
   const u=20.981-.018*i,v=-453.25+.794*i;
   plant(u,v,.617,.457,0x618245,6);
   if(i%2){
     at(u-.291,v,-PI/2+.463*Math.sin(i));
     wall(0,.641,.027,.873,.495,0xffffff,blooms)
   }
 }
 at()
}

// Short raised pavement beside the public sidewalk. Let the player
// walk the whole strip, stopping just short of the splayed store steps.
function chapin(g){
 const {at,body,box,wall,text,quad,xyz,light}=g;
 const deck=.259,x=5.358,z=-466.631,a=PI/2-.027,w=4.313,d=12.898,h=3.982;
 g.apron(5.297,-480.498,7.407,-463.905,0xc4b7a5,'concrete',deck);
 at();
 box(7.389,.053,-472.199,.095,deck-.051,16.607,stone);
 for(const v of [-480.468,-463.942])box(6.29,.036,v,2.24,.204,.143,stone);
 for(let i=1;i<9;i++)g.floor(6.567,deck+.004,-463.899-i*1.842,1.588,.019,0x9d9485);
 at(x,z,a);
 body(w,d-.538,h,0xeeeae3,g.plaster,{scale:1.872,z:-.538});
 box(0,h-.172,-d/2,w+.17,.182,d+.211,0xbdbab0);
 box(0,3.147,-.187,w,.661,.807,white);
 box(0,3.692,-.113,w+.137,.112,.912,0xe6e1d5);
 const level=.858,top=3.166;
 for(const s of [-1,1]){
   const u=s*1.395;
   box(u,.152,-.243,1.538,top-.152,.649,white);
   box(u,1.077,.026,1.354,2.003,.189,iron);
   g.picture(u,1.165,.131,1.258,1.81,0x757778,'restaurant',s,.523);
   wall(u,2.111,.164,1.253,.54,0x292a26);
   text('Chapin',u,2.156,.181,1.142,.451,white,'italic 700 94px Georgia');
   box(u,.924,.071,1.614,.179,.291,0xbfb4a0);
   // Gooseneck sign lamp above each Chapin storefront bay.
   box(u,3.46,.32,.045,.045,.42,iron);
   g.pole(u,3.31,.5,.12,.1,iron,.035,8);
   g.pole(u,3.27,.5,.07,.03,0xffe4ad,.07,6);
   const t=u-s*.754;
   quad(xyz(t,level,.083),xyz(s*.534,level,-.521),
     xyz(s*.534,top,-.521),xyz(t,top,.083),0x716150)
 }
 // Entry lantern sconces flanking the splayed Chapin door.
 for(const s of [-1,1]){
   box(s*.74,level+1.55,-.36,.1,.22,.12,iron);
   wall(s*.74,level+1.59,-.29,.06,.13,0xffe5b0)
 }
 light(0,level,1.209,2.309,11,-.49);
 box(0,.067,-.167,1.355,level-.067,.877,0x674738);
 for(let i=0;i<4;i++){
   const wide=1.429+i*.219,depth=.118+i*.219;
   box(0,deck,depth,wide,.589-i*.145,.238,0x694733);
   box(0,level-.032-i*.145,depth,wide+.065,.047,.264,0x926044)
 }
 g.solid(-w/2,w/2,.147,-.598);
 g.solid(-.971,.971,.897,.132);
 g.addShop('Chapin Restaurant','146 Witherspoon St',-w/2,w/2,.912);
 g.landmarks.chapin=xyz(1.395,2.406,.196);
 at()
}
