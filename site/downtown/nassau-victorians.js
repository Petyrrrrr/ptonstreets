// The paired mansards around the passage to 175, the projecting bays,
// narrow porch and café corner. Sources in evidence/central-campus.md.
import {stairs,balustrade} from './nassau-stoops.js';
const {PI,cos,sin,hypot,atan2}=Math;
const wine=0x733f45,coral=0xb95e55,pearl=0xf1e3cc,mauve=0xc5786c;
const taupe=0xaaa592,slate=0x696c70,iron=0x343932;

export function victorians(g){
 // A repeating sheet of scalloped slates for the steep lower roof pitch.
 const tiles=g.canvas('Nassau fishscale slate',180,160,c=>{
   c.fillStyle='#777779';c.fillRect(0,0,180,160);
   for(let j=-2;j<10;j++)for(let i=-1;i<=6;i++){
     const x=(i+.5*(j&1))*30,y=j*20;
     c.beginPath();c.moveTo(x,y);c.lineTo(x+30,y);
     c.lineTo(x+30,y+12);c.quadraticCurveTo(x+15,y+36,x,y+12);c.closePath();
     c.fillStyle=['#dadbdc','#c4c5c5','#cdcecf'][(i+2*j+24)%3];c.fill();
     c.lineWidth=1.567;c.strokeStyle='#909195';c.stroke()
   }
 });
 g.apron(334.283,9.427,348.217,9.898,0xddd2bf);
 g.apron(353.753,9.367,374.764,9.856,0xd4c7b5,'concrete',.103);
 creamPair(g,tiles);
 shopPair(g,tiles);
 passage(g);
 picnic(g);
 g.at()
}

function cornice(g,w,h,depth,tint,trim){
 const {box,wall,stroke}=g;
 for(const s of [-1,1])
   box(s*(w/2+.059),h-.287,depth*.482,.144,.311,depth*1.133,trim);
 box(0,h-.292,.017,w+.166,.144,.307,trim);
 box(0,h-.166,depth*.43,w+.287,.188,depth+.276,tint);
 const n=Math.round(w/.861);
 for(let i=0;i<n;i++){
   const u=w*((i+.5)/n-.5);
   wall(u,h-.591,depth-.028,.121,.482,trim);
   stroke(u-.088,h-.323,u+.083,h-.156,depth+.018,.113,tint)
 }
}

function mansard(g,w,d,h,peak,front,tiles,trim,centers){
 const {xyz,quad,box,wall,stroke,light}=g;
 const half=w/2+.166,back=-d-.131,rise=peak-h;
 for(const v of [front,back]){
   const t=v+(v>0?-1:1)*1.142;
   quad(xyz(-half,h,v),xyz(half,h,v),xyz(half-.837,peak,t),xyz(-half+.837,peak,t),slate,tiles,w/1.112,rise/1.13)
 }
 for(const s of [-1,1]){
   const a=s*half,b=s*(half-.837);
   quad(xyz(a,h,front),xyz(a,h,back),xyz(b,peak,back+1.142),xyz(b,peak,front-1.142),slate,tiles,d/1.117,rise/1.13);
   quad(xyz(a,h,front),xyz(a-.076*s,h,front+.013),xyz(b-.076*s,peak,front-1.12),xyz(b,peak,front-1.14),iron)
 }
 box(0,peak-.126,(front+back)/2,w-1.203,.154,d+front-1.961,0x5a5756);
 // White sash set back between the two colored faces of each rake.
 for(const u of centers){
   const top=h+rise*.682,t=top+.528,v=front+.172;
   box(u,h+.019,front-.422,1.436,top-h,1.011,trim);
   wall(u,h+.113,v-.061,1.284,top-h-.143,pearl);
   light(u,h+.184,1.028,top-h-.336,3,v);
   quad(xyz(u-.748,top,v-.048),xyz(u+.748,top,v-.048),xyz(u,t,v-.048),xyz(u,t,v-.048),trim);
   for(const s of [-1,1]){
     const x=u+s*.869;
     quad(xyz(x,top,v+.099),xyz(u,t,v+.099),xyz(u,t,v-1.113),xyz(x,top,v-1.113),slate);
     stroke(x,top,u,t,v+.107,.12,pearl);
     stroke(x,top-.113,u,t-.106,v+.118,.098,trim)
   }
   box(u,h+.067,v-.079,1.644,.143,.364,trim)
 }
}

// Place each chamfer in its own local frame. The side sash and transom
// turn the corner with the wall and stay readable along the sidewalk.
function oriel(g,{x,z,a,h},u,half,rise,tone,trim,subject){
 const {at,xyz,box,wall}=g;
 const p=half*.516;
 for(const [l,v,r,t] of [[u-half,-.025,u-p,rise],[u-p,rise,u+p,rise],[u+p,rise,u+half,-.025]]){
   const middle=v===t,span=hypot(r-l,t-v);
   const [ox,,oz]=xyz((l+r)/2,0,(v+t)/2);
   at(ox,oz,a+atan2(v-t,r-l));
   wall(0,0,.004,span,h-.029,tone,g.siding,span/1.288,h/1.288);
   wall(0,0,.017,span,.613,0x968b7a,g.ashlar,span/2.58,.226);
   const level=h*.536;
   for(const y of [.651,level-.203,h-.239])box(0,y,.044,span+.068,.128,.209,trim);
   for(const s of [-1,1])wall(s*(span/2-.059),.663,.097,.126,h-.741,trim);
   const f=span-.357;
   if(subject){
     wall(0,1.038,.026,f+.162,level-1.474,trim);
     g.picture(0,1.16,.044,f-.038,level-1.715,0xe8d9ce,subject,middle?1:0,.717);
     if(middle)wall(0,1.086,.061,.063,level-1.584,trim);
     wall(0,level-.983,.089,f+.086,.061,trim)
   }else g.light(0,1.173,f,level-1.723,3,.062);
   if(middle){
     for(const s of [-1,1])g.light(s*f*.232,level+.249,f*.464,h-level-.764,3,.063)
   }else g.light(0,level+.249,f,h-level-.764,3,.063);
   box(0,level+.114,.088,f+.184,.146,.239,trim);
   at(x,z,a)
 }
}

function door(g,x,deck,height,trim,tint,number=''){
 const {wall,box}=g;
 box(x,deck,.044,1.154,height,.117,trim);
 wall(x,deck+.056,.124,1.022,height-.104,tint);
 g.picture(x,deck+.739,.146,.878,height-.942,0xe9ddc6,'glazing',3,.621);
 wall(x,deck+.169,.156,.844,.401,trim);
 wall(x,deck+.214,.171,.771,.308,tint);
 wall(x,deck+.07,.138,.96,.12,0xc9a469);
 box(x+.393,deck+.929,.187,.056,.293,.066,0xc9a469);
 if(number){
   wall(x,deck+height+.013,.074,1.141,.302,trim);
   g.text(number,x,deck+height+.046,.098,.455,.236,pearl)
 }
}

function creamPair(g,tiles){
 const {at,box,light,wall}=g;
 const x=340.851,z=12.754,a=PI+.03945,w=12.447,d=14.962;
 const h=7.193,deck=.743,tone=0xe8d9b6;
 at(x,z,a);
 g.level(x,z,()=>{
   box(0,0,-d/2,w,h,d,tone,g.siding,1.288);
   for(let i=0;i<5;i++)g.solid(-w/2,w/2,-i*d/5,-(i+1)*d/5);
   box(0,-.032,-d/2,w+.061,deck,d+.071,0x9a8e7d,g.ashlar,2.938);
   mansard(g,w,d,h,10.578,1.227,tiles,wine,[-4.341,-1.413,1.413,4.341]);
   cornice(g,w,h,1.137,coral,wine);
   for(const s of [-1,1]){
     oriel(g,{x,z,a,h},s*4.308,1.749,1.081,tone,wine,s<0?'dress':'office');
     const u=s*1.077;
     light(u,4.481,1.027,2.053,3);
     box(u,4.391,.087,1.294,.124,.229,wine);
     wall(u,6.534,.044,1.317,.161,coral);
     door(g,u,deck,2.337,wine,coral,s>0?'173':'175')
   }
 });
 const top=3.557,depth=1.401;
 box(0,.036,depth/2,4.908,deck-.048,depth+.029,taupe,'masonry',2.264);
 box(0,top,depth/2,5.11,.219,depth+.293,wine);
 for(const u of [-1.077,1.077])box(u,top-.02,depth*.55,.22,.04,.2,0xffe6ad);
 for(const u of [-1.88,0,1.88]){
   box(u,deck+1.82,.11,.12,.3,.12,iron);
   wall(u,deck+1.88,.18,.075,.18,0xffe4a8)
 }
 for(const t of [-2.386,0,2.386]){
   box(t,deck-.032,depth-.154,.152,top-deck+.141,.159,coral);
   box(t,deck-.012,depth-.154,.249,.286,.248,wine);
   box(t,top-.283,depth-.154,.269,.231,.247,wine)
 }
 for(const s of [-1,1]){
   g.arch(s*1.18,3.086,depth-.089,1.101,wine,{fill:0,width:.141,rise:.399,depth:.123,steps:8});
   g.stroke(s*2.348,2.931,s*1.939,3.387,depth-.061,.092,coral)
 }
 stairs(g,0,deck,depth,3.918,4,1.219,{landing:0});
 g.addShop('New York Camera',173,.047,6.047,1.194);
 g.addShop('Hedy Shepard, Ltd.',175,-6.047,-.047,1.194);
 g.landmarks.cameraPorch=g.xyz(0,top+.219,depth+.111);
 for(const s of [-1,1]){
   at(x,z,a);
   const [u,,v]=g.xyz(s*w/2,0,-d/2);
   at(u,v,a+s*PI/2);
   g.windowsInRow(0,d,1.209,1.976,5,2,{skip:s<0?[2]:[]});
   g.level(x,z,()=>g.windowsInRow(0,d,4.565,1.976,5,2));
   if(s<0){
     door(g,0,.302,2.322,wine,coral,'175');
     box(0,2.93,.332,1.923,.124,.837,coral)
   }
 }
 at()
}

// The second pair is wider. The ice cream window and corner steps face
// the picnic tables, just to the left when looking across from Citizens.
function shopPair(g,tiles){
 const {at,xyz,box,wall,quad,text,windowsInRow}=g;
 const x=363.925,z=12.194,a=PI+.03315,w=19.921,d=5.271;
 const gray=0x8a989d,h=6.409,deck=.709;
 at(x,z,a);
 g.level(x,z,()=>{
   g.body(w,d,h,gray);
   box(0,-.081,-d/2,w+.076,.712,d+.073,0x9a8c76,g.ashlar,2.48);
   mansard(g,w,d,h,9.332,1.106,tiles,coral,[-7.617,-2.539,2.539,7.617]);
   cornice(g,w,h,1.129,mauve,wine);
   for(const t of [-8.422,-6.109,-3.742,-1.337,1.264,3.734]){
     box(t,3.887,.054,1.402,1.988,.167,coral);
     g.light(t,3.998,1.142,1.767,3,.158);
     box(t,5.864,.142,1.548,.138,.355,wine);
     box(t,3.763,.152,1.499,.144,.347,wine)
   }
   for(let i=0;i<17;i++){
     const t=(i-8)*1.16;
     box(t,h-.499,.278,.109,.334,.609,coral);
     g.stroke(t,h-.494,t+.19,h-.121,.491,.08,wine)
   }
   oriel(g,{x,z,a,h},7.933,1.786,1.054,gray,coral,'restaurant');
 });
 // A row of coral doors within a gray porch and narrow ornamental braces.
 const l=.159,r=6.061,t=(l+r)/2,depth=1.193,top=3.381;
 box(t,.078,depth/2,r-l,deck-.072,depth+.064,0x828886,g.siding,1.273);
 box(t,deck-.112,depth/2,r-l+.147,.116,depth+.21,taupe);
 for(const u of [1.249,3.111,4.972])door(g,u,deck,2.314,wine,coral);
 box(t,top,depth/2,r-l+.281,.174,depth+.376,coral);
 for(const u of [.291,1.895,4.326,5.927]){
   box(u,deck,depth-.094,.124,top-deck,.151,mauve);
   box(u,deck+.971,depth-.094,.177,.107,.204,wine);
   box(u,top-.148,depth-.094,.244,.15,.227,wine);
   for(const s of [-1,1]){
     if(u+s*.441<l||u+s*.441>r)continue;
     g.stroke(u,top-.499,u+s*.484,top-.016,depth-.066,.104,coral);
     g.stroke(u+s*.089,top-.472,u+s*.089,top,depth-.053,.062,coral)
   }
 }
 balustrade(g,.289,1.915,deck,depth-.045,0xc0c2bc);
 balustrade(g,4.305,5.921,deck,depth-.045,0xc0c2bc);
 stairs(g,t,deck,depth,2.353,4,1.055,{landing:0,rail:0xb5b6b1});
 box(t,3.017,depth+.211,2.781,.492,.143,0x4f4541);
 text('NASSAU SUSHI',t,3.064,depth+.302,2.481,.397,pearl,'600 96px Georgia');
 for(const dx of [-.98,0,.98]){
   box(t+dx,3.62,depth+.26,.05,.05,.36,iron);
   box(t+dx,3.55,depth+.44,.18,.08,.14,iron);
   wall(t+dx,3.53,depth+.46,.12,.04,0xffe4a8)
 }
 g.addShop('Nassau Sushi',179,.081,9.749,1.174);
 // The east shop has larger panes across the lower floor and a bowed
 // corner stair. The display cases are an impression of the interior.
 for(let j=0;j<3;j++){
   const u=-6.42+j*2.354;
   g.display(u-1.164,u+1.164,3.087,0x694841,{bottom:.748,z:.536,
     panes:2,glass:j===1?'bakery':'yogurt',rail:2.619,plinth:coral});
   box(u,3.053,.298,2.374,.162,.792,coral)
 }
 box(-4.067,-.083,.281,7.123,.261,.746,0x764d40);
 for(const e of [-7.622,-.51])
   box(e,.045,.233,.124,3.082,.794,0x834840);
 wall(-4.067,2.586,.701,4.621,.519,0xe6d7b6);
 text('ICE CREAM CAKES',-4.067,2.643,.713,4.141,.422,0x674335,'700 96px Georgia');
 for(const x of [-5.62,-4.067,-2.52]){
   box(x,3.26,.78,.05,.05,.36,iron);
   box(x,3.19,.96,.18,.08,.14,iron);
   wall(x,3.17,.98,.12,.04,0xffe4a8)
 }
 g.addShop('Thomas Sweet Ice Cream',183,-9.873,-.296,.627);
 g.landmarks.sweetWindow=xyz(-4.067,2.866,.721);
 curvedEntry(g,a);
 // Long returns under successively lower roofs toward Nassau Court.
 at(x,z,a);
 const [u,,v]=xyz(-2.365,0,-5.13);
 at(u,v,a+.0471);
 g.level(u,v,()=>{
   g.body(15.333,9.457,6.093,gray);
   box(0,6.002,-4.725,15.687,.213,9.773,slate);
 });
 const [ox,,oz]=xyz(-7.666,0,-4.774);
 at(ox,oz,a+.0471-PI/2);
 for(const y of [1.014,3.792])windowsInRow(0,9.423,y,1.718,4,3);
 at(363.782,26.155,a);
 g.level(363.782,26.155,()=>{
   g.body(22.987,7.159,5.944,gray);
   box(0,5.882,-3.566,23.191,.188,7.466,slate);
 });
 for(const y of [1.075,3.73])windowsInRow(8.366,5.823,y,1.752,2,2);
 at(x,z,a);
 const [cx,,cz]=xyz(-w/2,0,-d/2);
 at(cx,cz,a-PI/2);
 // The display and its awning face the picnic area.
 box(-.044,-.071,.039,3.869,.253,.187,0x6f4c42);
 g.display(-1.97,1.877,3.065,0x65423c,{glass:'bakery',bottom:.751,rail:2.6});
 iceCreamAwning(g,a-PI/2);
 at()
}

function curvedEntry(g,a){
 const {xyz,at,quad,box}=g;
 const u=-8.865,v=.346,n=14,r=1.582,rise=.149;
 const p=(i,h,b)=>xyz(u-b*cos(i*2.269/n),h,v+b*sin(i*2.269/n));
 for(let j=0;j<4;j++){
   const outer=r-j*.293,inner=j===3?0:outer-.293;
   const y=.117+(j+1)*rise;
   for(const i of [0,n])quad(p(i,y-rise-.018,outer),p(i,y-rise-.018,0),
     p(i,y,0),p(i,y,outer),0x928a7d);
   for(let i=0;i<n;i++){
     quad(p(i,y-rise-.018,outer),p(i+1,y-rise-.018,outer),p(i+1,y,outer),p(i,y,outer),0x948d82);
     quad(p(i,y,outer),p(i+1,y,outer),p(i+1,y,inner),p(i,y,inner),0xc2b8a7,'concrete',.184,.177)
   }
 }
 // The landing follows the two angled door leaves, below.
 g.landmarks.sweetStep=p(7,.266,r);
 // Black central handrail at an angle to both door leaves.
 for(const [b,y] of [[1.493,.247],[.579,.708]])
   g.pole(u-b*cos(1.1345),y,v+b*sin(1.1345),.037,.944,iron,.037,6);
 for(const i of [6.839,7.161])
   quad(p(i,1.123,1.542),p(i,1.203,1.542),p(i,1.707,.552),p(i,1.627,.552),iron);
 quad(p(6.839,1.203,1.542),p(7.161,1.203,1.542),p(7.161,1.707,.552),p(6.839,1.707,.552),iron);
 const [x,,z]=xyz(u,0,.512);
 at(x,z,a-.386);
 box(0,-.056,-.416,2.385,.769,1.266,taupe,'concrete',2.143);
 box(0,.704,-.478,2.319,2.535,.998,0x65514a);
 box(0,3.092,-.408,2.492,.176,1.331,coral);
 box(0,3.06,.06,.24,.04,.2,0xffe6ad);
 for(const s of [-1,1]){
   door(g,s*.573,.714,2.395,0x91382a,0xd8552d);
   box(s*1.23,2.44,.08,.12,.28,.12,iron);
   g.wall(s*1.23,2.5,.15,.075,.16,0xffe4a8)
 }
}

function passage(g){
 const {at,quad,box}=g;
 at();
 // The passage on the east of 175 reaches the side door. Both a level
 // strip and the raised surface join the Nassau sidewalk at the mouth.
 g.apron(347.099,9.281,353.793,21.241,0xbdb6a6,'concrete',.097);
 g.solids.push([346.683,11.54,347.086,12.753],[347.203,10.369,347.828,18.841]);
 const start=10.422,end=19.057,ystart=.103,yend=.271;
 const point=(s,t,h=0)=>[349.112+.329*t+s*.803,ystart+(yend-ystart)*t+h,start+(end-start)*t];
 quad(point(1,0),point(-1,0),point(-1,1),point(1,1),0xd5c9b5,'concrete',.877,4.214);
 for(const s of [-1,1]){
   const a=point(s,0),b=point(s,1);
   quad(a,b,[b[0],.092,b[2]],[a[0],.092,a[2]],taupe);
   for(const y of [.342,.916]){
     const q=(t,v,h)=>{const [x,l,z]=point(s,t,y+h);return [x+v,l,z]};
     quad(q(0,0,0),q(1,0,0),q(1,0,.043),q(0,0,.043),iron);
     quad(q(0,-.025,.043),q(1,-.025,.043),q(1,.025,.043),q(0,.025,.043),iron)
   }
   for(let i=0;i<=5;i++){
     const [x,y,z]=point(s,i/5);
     box(x,y-.024,z,.047,1.027,.057,iron)
   }
   // Use the same round clearance as narrow poles. Full wall margins
   // on both sides would leave a gap too thin for the player to follow.
   for(let i=0;i<=23;i++){
     const [x,,z]=point(s,i/23);
     g.trunks.push([x,z,.041])
   }
 }
 box(348.753,.097,19.99,3.07,yend-.097,1.894,0xd5c9b5,'concrete',2.126);
 box(350.263,.264,19.962,.044,.957,.047,iron);
 for(let j=0;j<6;j++)g.trunks.push([350.264,19.057+j*.381,.04]);
 at(350.263,20.008,-PI/2);
 box(0,1.181,0,1.935,.047,.056,iron);
 at();
 g.path([[350.718,20.988],[350.942,26.097],[350.826,32.659]],2.138,
   {height:.037,color:0xcac5b9});
 g.landmarks.hedyRamp=point(0,1)
}

function picnic(g){
 const {at,box,solids}=g;
 // A clear strip to the east of the tables meets the walk toward 185.
 g.apron(374.518,9.278,381.801,30.039,0xc6bcab,'concrete',.112);
 g.solids.push([373.584,10.116,374.884,12.086]);
 for(let i=0;i<6;i++){
   const x=376.093+i*.204,z=14.321+i*2.614;
   at(x,z,.039);
   for(let i=0;i<4;i++)box(0,.839,(i-1.5)*.19,1.893,.056,.166,0xae8055);
   for(const s of [-1,1]){
     box(0,.515,s*.673,1.894,.078,.257,0xa8754d);
     box(s*.676,.395,0,.089,.11,1.584,iron);
     for(const j of [-1,1])box(s*.676,.112,j*.312,.095,.737,.093,iron)
   }
   solids.push([x-1.604,z-1.302,x+1.482,z+1.311]);
   if(i<2)umbrella(g);
   // Tan slats separate the outdoor tables from the through path.
   at(x+1.611,z,PI/2+.0779);
   for(let k=0;k<11;k++){
     const t=(k-5)*.239;
     g.wall(t,.169,.014,.225,.924,k%2?0xb49266:0xad875d)
   }
   for(const y of [.289,1.003])box(0,y,0,2.624,.097,.129,0x9a7449);
   box(-1.261,.125,0,.107,1.067,.112,0x9c774b)
 }
 at()
}

function umbrella(g){
 g.pole(0,.883,0,.038,1.809,0x555450,.036,6);
 const p=(t,y,r)=>g.xyz(cos(t*PI/4)*r,y,sin(t*PI/4)*r);
 for(let j=0;j<8;j++){
   const tone=j%2?0xe98033:0xf58a3a;
   g.quad(p(j,2.246,1.343),p(j+1,2.246,1.343),p(j+1,2.79,.026),p(j,2.79,.026),tone);
   g.quad(p(j,2.246,1.343),p(j+1,2.246,1.343),p(j+1,2.104,1.339),p(j,2.104,1.339),0xd5732a)
 }
}

function iceCreamAwning(g,a){
 const {box,xyz,quad,wall}=g;
 // Blue-gray oriel over the orange awning at the east end.
 box(0,3.578,.383,3.491,2.648,.802,0x8799a5,g.siding,1.277);
 box(0,3.479,.438,3.714,.173,.964,coral);
 box(0,6.142,.462,3.687,.19,.923,coral);
 for(const s of [-1,1]){
   g.light(s*.717,3.949,1.084,1.932,3,.827);
   wall(s*1.526,3.623,.822,.162,2.562,coral);
   box(s*.717,3.812,.849,1.283,.142,.147,coral)
 }
 const w=2.169;
 quad(xyz(-w,2.94,1.164),xyz(w,2.94,1.164),xyz(w,3.471,.048),xyz(-w,3.471,.048),0xed8a37);
 for(const s of [-1,1])quad(xyz(s*w,2.94,.048),xyz(s*w,2.94,1.164),
   xyz(s*w,3.471,.048),xyz(s*w,3.471,.048),0xce6f31);
 box(0,2.713,1.154,w*2,.241,.076,0xfa9646);
 for(let i=0;i<7;i++){
   const t=(i-3)*.588;
   wall(t,2.811,1.211,.336,.062,i%2?0x38795b:0xb4432e);
   g.pole(t,2.633,1.154,.065,.099,0xfff3ba,.059,7)
 }
 box(1.848,3.542,1.056,.064,.061,2.103,iron);
 box(1.848,2.817,1.691,.113,.743,.895,pearl);
 // The blade carries a two-line approximation of the shop name.
 const [x,,z]=xyz(1.848,0,1.692);
 for(const s of [-1,1]){
   g.at(x,z,a+s*PI/2);
   g.text('Thomas',0,3.163,.066,.821,.342,0xae382b,'italic 700 96px Georgia');
   g.text('Sweet',0,2.894,.066,.773,.344,0x3e704a,'italic 700 96px Georgia')
 }
}
