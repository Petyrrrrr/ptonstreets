// The business entrances at Birch and Henry. The old footprint is a
// useful guide to both addresses at 277–281, but the restaurant wing
// was rebuilt after the roof survey. See evidence/central-witherspoon.md.
import {yardTools} from './nassau-yards.js';
import {walkup,returns,porch} from './nassau-porches.js';
import {bends,walk} from './nassau-boundaries.js';

const {PI,cos,sin}=Math;
const pale=0xe6dcc4,white=0xf1eee4,dark=0x252b2e,glass=0x576768;
const slate=0x606568,gray=0x8f908c,rust=0xb8623e,brick=0xe5a982;
const west=-PI/2,east=PI/2;

export function henryAvenue(g){
 const win=punchWindow(g);
 meetingHouse(g);
 office(g,win);
 garage(g);
 homestead(g,win);
 studio(g);
 fellowship(g);
 g.at()
}

// One shared sheet keeps the mullions legible on all four elevations.
// The offices use six panes with a lower, operable sash.
function punchWindow(g){
 const key=g.canvas('Henry Avenue office windows',512,144,c=>{
   const rect=(x,y,w,h,tint)=>{c.fillStyle=tint;c.fillRect(x,y,w,h)};
   for(let i=0;i<4;i++){
     const x=i*128;
     rect(x,0,128,144,'#0f1618');rect(x+2,2,124,140,'#3c4142');
     const top=c.createLinearGradient(0,6,0,138);
     top.addColorStop(0,'#25343a');top.addColorStop(.23,'#536065');
     top.addColorStop(.62,'#657574');top.addColorStop(1,'#242e2d');
     rect(x+6,6,116,132,top);
     const height=[12,34,8,57][i];
     rect(x+6,6,116,height,'#8e92907f');
     for(let j=0;j<15;j++){
       const h=8+13*cos(i+3.9*j)+16;
       rect(x+6+j*7.7,138-h,7.7,h,j%3?'#1823215f':'#17251d73')
     }
     for(const j of [43,84])rect(x+j,4,4,136,'#292e2e');
     rect(x+4,91,120,5,'#303536');
     rect(x+4,89,120,2,'#565e61');
     rect(x+1,140,126,3,'#b2a998')
   }
 });
 return (x,y,z,w,h,i)=>{
   const p=(u,t)=>g.xyz(x+u*w/2,y+t*h,z),k=(i+8)%4,a=(k*128+1)/512,b=a+126/512;
   g.quad(p(-1,0),p(1,0),p(1,1),p(-1,1),0xffffff,key,1,1,.94,[a,.004,b,.004,b,.996,a,.996])
 }
}

function meetingHouse(g){
 const {at,xyz,box,wall,body,text,quad}=g;
 const x=42.943,z=-884.742,a=west-.0292,w=14.653,d=50.438;
 const upper=5.391,head=8.382,h=10.353,deck=1.416;
 at(x,z,a);
 g.level(x,z,()=>{
   body(w,d,h,0x474a4b);
   box(0,h-.107,-d/2,w+.452,.228,d+.382,dark);
   box(0,head,-d/2,w+.614,h-head-.028,d+.524,rust);
   // Two full-height curtain walls, with a finer screen upstairs.
   function screen(width,n,shop,offset=0){
     wall(0,deck,.036,width,upper-deck,0x272e31);
     wall(0,upper,.043,width,head-upper,0x899ba8,'lite');
     for(let j=0;j<n;j++){
       const step=width/n,u=(j+.5)*step-width/2;
       const v=j%4;
       g.picture(u,deck+.197,.088,step-.071,upper-.566-deck,
         j%3?0xafa79c:0x9caba9,shop,j+offset,.587,v*.25,(v+1)*.25);
       wall(u-step/2,deck-.074,.181,.091,head-deck,dark);
       // Blade-like vertical fins in front of the upper glass.
       for(let i=0;i<5;i++)wall(u+step*(i-2)/5,upper+.067,.124,.05,head-upper-.046,dark)
     }
     for(const y of [deck+.116,deck+2.592,upper-.062,upper+2.145])wall(0,y,.147,width,.089,dark);
     for(const y of [head+.641,head+1.306])wall(0,y,.326,width,.031,0x804830);
     // Vertical architectural seam ribs across the Corten steel upper fascia.
     for(let j=1;j<n;j++){
       const u=j*(width/n)-width/2;
       wall(u,head+.02,.325,.038,h-head-.08,0x7f452d);
     }
     box(0,head-.146,.173,width+.291,.156,.323,dark);
     // Warm recessed interior dining ceiling strip behind the lower glass.
     wall(0,upper-.24,.065,width-.36,.11,0xe9cf9e);
   }
   screen(w-.181,9,'restaurant');
   for(const s of [-1,1]){
     const u=s*(w/2-.122);
     box(u,.116,.204,.376,head-.014,.311,rust);
     box(u,.374,.203,.619,deck-.217,.441,gray)
   }
   box(4.012,4.182,.229,3.749,.821,.126,dark);
   box(4.012,4.155,.245,3.82,.045,.15,0x676b6c);
   box(4.012,4.995,.245,3.82,.045,.15,0x676b6c);
   text('THE MEETING HOUSE',4.007,4.449,.308,2.948,.271,white,'600 91px Arial');
   // Recessed entry door framing and brass pulls on the front terrace.
   box(4.012,deck,.16,2.14,2.52,.18,dark);
   for(const s of [-1,1])box(4.012+s*.14,deck+1.05,.27,.045,.52,.07,0xc8a464);
   g.landmarks.meetingHouseLeft=xyz(-w/2,h,.254);
   g.landmarks.meetingHouseRight=xyz(w/2,h,.254);
   g.landmarks.meetingHouse=xyz(4.007,4.582,.308);
   g.addShop('The Meeting House','277 Witherspoon St',-7.021,7.021,.323);
   g.directory.at(-1).view=[26.349,-884.661,west,.166];
   const [u,,v]=xyz(w/2,0,-d/2);
   at(u,v,a+east);
   screen(d-.284,24,'restaurant',1);
   for(const x of [-14.813,12.008]){
     wall(x,deck,.184,2.651,2.587,dark);
     g.picture(x,deck+.196,.197,2.391,2.208,0xb3a99b,'glazing',1,.611);
     for(const u of [-1.153,0,1.153])wall(x+u,deck+.161,.212,.106,2.279,dark)
   }
   // The second tenant shares the address, facing Pauline Drive.
   g.addShop('Elite Five Sushi & Grill','277 Witherspoon St',-21.425,-3.319,.233);
   for(const s of [-1,1])box(s*(d-.299)/2,deck,.173,.324,head-deck,.312,rust);
   at(x,z,a);
   const [p,,q]=xyz(-w/2,0,-d/2);
   at(p,q,a+west);
   for(const y of [2.398,6.237])g.windowsInRow(0,d,y,2.111,13,5);
   at(x,z,a);
   const [r,,t]=xyz(0,0,-d);
   at(r,t,a+PI);
   screen(w-.103,7,'office');
   // Elevated dining terrace. Its southern lip turns to flank a flight
   // of steps leading up from the public walk, just past the end post.
   at(x,z,a);
   box(.01,0,2.784,w+.828,deck-.016,5.796,gray,g.ashlar,2.357);
   box(.01,deck-.1,2.794,w+.914,.148,5.908,0xaaa9a6,'concrete',2.159);
   box(w/2+1.592,0,-22.131,3.712,deck-.011,55.372,0x918c83,g.ashlar,2.738);
   box(w/2+1.592,deck-.092,-22.184,3.786,.154,55.511,0xa7a6a0,'concrete',2.361);
   // Dark steel architectural guardrail around the elevated front terrace.
   const railZ=5.62,rTop=deck+1.02;
   box(0,rTop,railZ,w+.86,.055,.065,dark);
   box(0,deck+.16,railZ,w+.84,.04,.045,dark);
   for(let j=0;j<=10;j++){
     const rx=-w/2-.4+(w+.8)*j/10;
     box(rx,deck,railZ,.055,1.03,.055,dark);
   }
   for(let j=0;j<38;j++){
     const rx=-w/2-.32+(w+.64)*j/37;
     wall(rx,deck+.16,railZ,.022,.84,dark);
   }
   // Return rail on north terrace edge.
   box(-w/2-.4,rTop,2.82,.06,.055,5.64,dark);
   box(-w/2-.4,deck+.16,2.82,.045,.04,5.64,dark);
   for(let j=0;j<=4;j++)box(-w/2-.4,deck,.1+j*1.38,.055,1.03,.055,dark);
   // Terrace planters along the front guardrail.
   for(const px of [-6.1,-3.1,2.6,6.1]){
     box(px,deck+.04,5.08,.96,.52,.42,0x3c4142);
     const [pu,,pv]=xyz(px,0,5.08);
     g.plant(pu,pv,deck+.68,.38,0x648046,5);
   }
   for(let i=0;i<4;i++){
     const offset=[-5.121,-1.842,.94,5.264][i];
     table(g,offset,deck+.046,3.231,true)
   }
   at(u,v,a+east);
   // Guardrail along Pauline Drive side terrace.
   box(0,deck+1.02,3.44,d+4.8,.055,.065,dark);
   box(0,deck+.16,3.44,d+4.8,.04,.045,dark);
   for(let j=0;j<=18;j++)box(-d/2-2.2+(d+4.4)*j/18,deck,3.44,.055,1.03,.055,dark);
   for(let i=0;i<6;i++)table(g,(i-2.5)*7.441,deck+.073,1.818,false);
   at(x,z,a);
 });
 // Keep the sightline through the hedge to the restaurant sign.
 for(let j=0;j<16;j++){
   const [u,,v]=xyz((j-7.5)*.916,0,6.374);
   g.plant(u,v,1.221,1.089,0x83935d,6);
   g.plant(u-.382,v,.613,.864,0x6f804b,4)
 }
 box(0,.161,6.371,14.469,1.024,.874,0x475932);
 const steps=9.216;
 // Flank the terrace entrance stairs with ashlar cheek walls.
 for(const s of [-1,1]){
   box(steps+s*1.82,0,6.92,.28,deck*.62,2.65,gray,g.ashlar,1.8);
   box(steps+s*1.82,deck*.61,6.92,.34,.09,2.74,0xb5afa2);
 }
 walkup(g,steps,deck+.064,5.659,3.358,8,2.507,{tread:0xb5afa2,tone:gray,rail:dark});
 const [f,,b]=xyz(steps,0,8.148);
 at();
 g.apron(32.831,b-1.776,f+.045,b+1.776,0xcdbfa9,'concrete',.098);
 at()
}

function table(g,x,y,z,shade){
 const {box,pole}=g;
 box(x,y,z,.193,.743,.186,dark);
 box(x,y+.737,z,1.178,.094,.923,0xb4997b);
 for(const s of [-1,1]){
   box(x+s*.789,y+.411,z,.451,.071,.421,dark);
   g.wall(x+s*.789,y+.006,z,.097,.428,dark);
   g.wall(x+s*.973,y+.446,z,.071,.412,dark)
 }
 if(!shade)return;
 pole(x,y+.801,z,.047,2.48,0x675b4d,.041,6);
 // Tied parasol fabric with alternating narrow folds.
 for(const [bottom,top,r,R,tint] of [
   [1.166,1.517,.279,.114,0xf0e4ca],[1.517,1.633,.114,.113,0x685a49],
   [1.633,2.858,.114,.241,0xf1e7d0],[2.858,3.213,.241,.041,0xe1d4ba]
 ])pole(x,y+bottom,z,r,top-bottom,tint,R,7)
}

function office(g,win){
 const {at,body,box,wall,xyz}=g;
 const x=44.569,z=-906.962,a=west-.0311,w=21.859,d=49.531,h=12.319;
 at(x,z,a);
 g.level(x,z,()=>{
   body(w,d,h,brick,'redbrick');
   box(0,h-.161,-d/2,w+.316,.234,d+.389,0xc2ac94);
   box(0,h+.057,-d/2,w+.391,.083,d+.448,dark);
   box(.286,h+.012,-d*.531,7.774,1.365,16.891,gray);
   // The central brick pier interrupts three horizontal window bands.
   function punched(width,count){
     for(let j=0;j<3;j++){
       const y=1.668+3.432*j;
       for(const s of [-1,1]){
         const n=(width/2-1.845)/count;
         wall(s*(1.212+count*n/2),y,.041,n*count,2.112,dark);
         box(s*(1.212+count*n/2),y-.115,.09,n*count+.19,.135,.18,pale);
         box(s*(1.212+count*n/2),y+2.12,.075,n*count+.16,.13,.13,0xc2ac94);
         for(let i=0;i<count;i++)win(s*(1.212+n*(i+.5)),y+.066,.076,n-.106,1.987,i*7+j)
       }
     }
   }
   punched(w,5);
   // Subtle brick pilasters framing the corners and center pier.
   for(const px of [-w/2+.32,0,w/2-.32])box(px,.05,.07,.72,h-.22,.16,0xdc9f78,'redbrick',2.05);
   // Continuous limestone base plinth course along the front elevation.
   box(0,.02,.06,w+.12,.58,.14,0xc2b7a3,'concrete',2.2);
   g.landmarks.henryLeft=xyz(-w/2,h,.178);
   g.landmarks.henryRight=xyz(w/2,h,.178);
   g.addShop('Herring Properties','281 Witherspoon St, Suite 105',-9.253,9.253,.124);
   g.directory.at(-1).view=[28.893,-905.557,west+.089,.167];
   for(const s of [-1,1]){
     at(x,z,a);
     const [u,,v]=xyz(s*w/2,0,-d/2);
     at(u,v,a+s*east);
     punched(d,12);
     g.level(u,v,()=>g.entry(0,2.422,2.987,dark,{doors:2,z:.218,glass:'office'}))
   }
   at(x,z,a);
   const [p,,q]=xyz(0,0,-d);
   at(p,q,a+PI);
   punched(w,5);
   // Elevated glazed link to the second building.
   at(45.882,-893.992,west-.029);
   box(0,3.689,-3.102,4.158,2.967,6.335,dark);
   box(0,3.58,-3.102,4.34,.22,6.52,0x363b3e);
   box(0,6.62,-3.102,4.38,.18,6.56,0x363b3e);
   wall(0,3.895,.091,4.196,2.516,glass,'lite');
   wall(0,6.12,.098,4.12,.14,0xdfd1ad);
   for(let j=-2;j<=2;j++)wall(j*.879,3.847,.109,.081,2.582,dark);
 });
 // The brick ramp wall, planting and low directory near Birch.
 at(x,z,a);
 box(0,.034,4.973,22.355,.839,.435,brick,'redbrick',2.017);
 box(0,.851,4.973,22.394,.121,.574,pale);
 for(const px of [-11.0,-5.5,0,5.5,11.0]){
   box(px,.034,4.973,.54,.92,.54,brick,'redbrick',1.9);
   box(px,.94,4.973,.64,.1,.64,pale);
 }
 box(0,.093,2.537,22.151,.398,4.733,0xbab6ac);
 g.floor(0,.04,5.76,22.2,1.18,0x5a4c3d);
 for(let i=0;i<13;i++){
   const [u,,v]=xyz(-9.6+1.6*i,0,5.76);
   g.plant(u,v,.52+.08*Math.sin(i*1.9),.68,i%3?0x728a4f:0x8e9b64,6)
 }
 const [u,,v]=xyz(9.204,0,5.691);
 at(u,v,a);
 box(0,.02,0,2.14,.22,.46,0xbcb4a2);
 box(0,.211,0,1.886,2.305,.236,dark);
 box(0,.22,0,1.96,2.31,.18,0x464b4d);
 const tip=xyz(.877,2.957,.131);
 g.quad(xyz(-.911,2.497,.131),xyz(.911,2.497,.131),tip,tip,0xf67837);
 g.text('281',-.428,2.158,.134,.666,.312,white,'700 92px Arial');
 g.text('WITHERSPOON',.32,2.13,.134,.92,.14,0xd6d2c7,'600 72px Arial');
 for(let i=0;i<6;i++){
   wall(0,.54+i*.235,.129,1.56,.065,0x343a3d);
   wall(-.13,.564+i*.235,.134,1.34,.045,0xc6cbc1);
 }
 g.tree(36.882,-901.103,9.898,.844);
 at()
}

// Retain the asymmetric front of the old Packet works. The north
// return and the long lower wing face the drive off Witherspoon.
function homestead(g,win){
 const {at,xyz,body,box,wall,text,quad}=g;
 const x=16.184,z=-968.227,a=east+.0271,w=15.124,d=45.336,h=7.535;
 const rubble='Vandeventer rubble';
 at(x,z,a);
 body(w,d,h,0xb5b5b2,g.plaster);
 box(0,h-.16,-d/2,w+.304,.236,d+.431,0xb5b4ac);
 box(0,h+.044,-d/2,w+.382,.105,d+.453,slate);
 box(-3.799,.041,.158,7.478,h-.123,.464,0xe0f0ff,rubble,4.472);
 box(-3.812,3.451,.452,7.555,.134,.211,0xb6b6b4);
 box(-3.817,4.083,.518,6.073,1.404,.145,0xcdcbc0);
 wall(-3.817,4.142,.598,5.972,1.289,0x1b3047);
 text('HOMESTEAD',-3.817,4.647,.608,5.034,.691,white,'600 95px Georgia');
 text('GIFTS  •  HOME  •  DESIGN',-3.817,4.247,.608,4.351,.318,white,'500 92px Arial');
 // Three dark architectural gooseneck sign lamps above the Homestead board.
 for(const lx of [-5.85,-3.82,-1.78]){
   box(lx,5.72,.52,.11,.11,.18,dark);
   box(lx,5.74,.78,.045,.045,.52,dark);
   g.pole(lx,5.58,1.02,.15,.14,dark,.05,8);
   g.pole(lx,5.54,1.02,.11,.04,0xf4e3b5,.11,7);
 }
 g.landmarks.homestead=xyz(-3.811,4.818,.608);
 const glass=0x3b4348;
 for(const level of [0,1]){
   const y=.588+level*3.439;
   g.picture(3.281,y,.115,6.431,2.987,level?0xb7bfbd:0xd6d6ca,level?'office':'home',1,.776);
   for(let i=0;i<7;i++)wall(.078+i*1.064,y-.137,.154,.109,3.606,glass);
   wall(3.269,y+2.224,.171,6.475,.084,glass);
   wall(3.269,y+2.879,.159,6.482,.582,glass)
 }
 wall(3.274,.038,.162,6.51,.671,glass);
 box(7.057,.076,.135,1.095,7.362,.364,0x93999b);
 for(const v of [-.361,.361])wall(7.051+v,.487,.328,.034,6.825,slate);
 g.addShop('Homestead Princeton','300 Witherspoon St',-7.334,7.147,.589);
 g.directory.at(-1).view=[27.734,-968.116,east,.143];
 // Fabric extends out from a diagonal bracket at the north edge.
 flag(g,[7.074,4.274,.372],[7.317,5.922,3.473],[-.628,-1.765,1.013]);
 // Raised stone planter bed with limestone cap, layered greenery and fuller pink flowers.
 box(.127,.06,.92,14.42,.42,.74,0x7d766b,g.ashlar,2.4);
 box(.127,.46,.92,14.54,.08,.84,0xc8c0b0);
 g.floor(.127,.545,.92,14.24,.58,0x4c4034);
 for(let j=0;j<38;j++){
   const p=-6.76+j*.375;
   const [u,,v]=xyz(p,0,.92);
   g.plant(u,v,.64+.06*sin(j*1.7),.34,j%3?0x5c7c42:0x7c964f,5);
   g.plant(u+.08,v,.84+.07*cos(j*2.3),.16,j%3===0?0xe86b84:j%3===1?0xf29cb0:0xf7e8ec,4);
 }
 for(const s of [-1,1]){
   at(x,z,a);
   const [u,,v]=xyz(w*s/2,0,-d/2);
   at(u,v,a+s*east);
   const start=s>0?1.351:-18.361;
   for(let i=0;i<6;i++){
     const f=start+i*3.281;
     if(s>0&&i===3)continue;
     for(const y of [.927,4.316])win(f,y,.084,2.785,2.279,i+1)
   }
   if(s>0){
     box(11.203,3.402,1.227,4.543,.201,2.524,slate);
     box(11.203,3.58,1.227,4.66,.08,2.62,dark);
     g.entry(11.203,3.211,3.039,dark,{z:.224,doors:2,tint:0xc8d3cc});
     text('300',11.203,2.702,.327,.531,.254,white);
     for(const ps of [-1,1]){
       box(11.203+ps*2.02,2.15,.22,.14,.32,.14,dark);
       wall(11.203+ps*2.02,2.22,.3,.09,.18,0xf5e5ba);
       g.pot(11.203+ps*2.05,.08,.75,{base:.08,tub:0x4a4d4e,foliage:0x5f7d46,flowers:true});
     }
   }
 }
 // The west return broadens behind the row houses on Witherspoon.
 at(-31.512,-937.021,-.029);
 g.level(-31.512,-937.021,()=>{
   body(35.424,22.962,6.361,0xaa9787,'brickwork');
   box(0,6.031,-11.422,35.966,.442,23.104,slate);
   for(let j=0;j<8;j++)win(-14.897+j*4.252,2.637,.074,2.442,1.767,j);
 });
 at(-39.469,-959.417,PI-.027);
 for(const i of [-1,0,1]){
   const u=i*5.946;
   wall(u,.141,.129,4.352,4.523,dark);
   wall(u,.179,.141,4.205,4.417,gray);
   for(let j=1;j<10;j++)wall(u,.137+.439*j,.148,4.123,.032,slate)
 }
 at();
 const {paving,row}=yardTools(g);
 paving(-29.248,-987.994,22.524,-975.201);
 row(-22.588,-979.195,0,[1,null,null,4,null,null],{wheel:false});
 row(10.963,-979.045,0,[null],{wheel:false});
 g.path([[22.846,-988.978],[19.618,-984.411],[16.396,-982.674]],5.182,
   {key:'asphalt',height:.063,color:0xbebab6,scale:4.173});
 walk(g,bends([[26.277,-982.156],[18.497,-982.342],[4.866,-982.464],[4.747,-976.352]]),
   2.062,.082,0xd2cabf)
}

// A low studio stands behind extensive parking at the opposite corner.
// The finder covers the studio address. Lettering above the display
// is too small to read in the June view and is omitted.
function studio(g){
 const {at,xyz,body,box,wall}=g;
 const {paving,row}=yardTools(g);
 const x=53.04,z=-959.154,a=west-.068,w=13.251,d=9.277;
 at(x,z,a);
 body(w,d,4.429,0xf5f4eb,g.paleBrick);
 box(0,4.303,-d/2,w+.167,.171,d+.177,0xc3c2b9);
 box(0,4.45,-d/2,w+.24,.09,d+.24,dark);
 box(0,.02,.04,w+.08,.44,.12,0x9b9890);
 for(const t of [-3.246,.917]){
   wall(t,.164,.045,2.802,2.923,dark);
   g.picture(t,1.184,.055,2.591,1.812,0x859494,'glazing',2,.674);
   wall(t,.166,.084,.077,2.882,dark);
   wall(t,2.38,.085,2.74,.065,dark);
   box(t,1.08,.09,2.86,.11,.14,0x9b9890);
 }
 g.display(3.141,6.266,3.017,dark,{bottom:.614,glass:'gallery',panes:2});
 wall(4.643,3.132,.062,2.514,.391,0x999e9a);
 wall(4.604,3.224,.097,2.289,.098,0x3c494b);
 g.entry(-5.611,1.416,3.026,dark,{z:.113,flare:.124});
 // Dark metal entry canopy, address plaque, and architectural gooseneck lamps.
 box(-5.611,3.12,.52,1.86,.12,1.08,dark);
 g.text('287',-5.611,3.34,.12,.48,.22,dark,'700 84px Arial');
 for(const lx of [-3.25,.92,4.64]){
   box(lx,3.62,.14,.09,.09,.16,dark);
   box(lx,3.64,.36,.04,.04,.46,dark);
   g.pole(lx,3.5,.56,.13,.12,dark,.045,7);
 }
 g.pot(-4.48,.08,.42,{base:.08,tub:0x3e4244,foliage:0x607c45});
 g.pot(2.68,.08,.42,{base:.08,tub:0x3e4244,foliage:0x607c45});
 g.addShop('Locomotion','287 Witherspoon St',-6.201,6.042,.182);
 g.directory.at(-1).view=[35.108,-962.298,-1.744,.082];
 g.landmarks.henryStudio=xyz(-3.246,1.891,.063);
 for(const s of [-1,1]){
   at(x,z,a);
   const [u,,v]=xyz(s*w/2,0,-d/2);
   at(u,v,a+s*east);
   for(const f of [-1,1])g.light(f*2.338,1.306,2.469,1.632,5)
 }
 paving(36.641,-969.817,52.671,-950.871);
 paving(36.483,-950.871,78.329,-939.282);
 paving(62.16,-966.157,78.329,-950.871);
 // Parking lot perimeter concrete curb and light pole.
 at();
 box(36.64,.06,-954.8,.22,.16,30.2,0xbeb7aa);
 box(57.4,.06,-939.3,41.8,.16,.24,0xbeb7aa);
 for(const [px,pz] of [[52.2,-940.1],[68.5,-940.1]]){
   g.pole(px,.08,pz,.09,5.4,dark,.065,6);
   box(px,5.42,pz-.28,.34,.14,.72,dark);
 }
 row(39.18,-946.582,west,[-6,2,null],{step:2.971});
 row(59.772,-942.321,PI,[2,null,-1,0,null,-3],{step:2.865});
 row(49.16,-956.992,east,[null,-4,null,null],{step:2.851});
 row(66.181,-964.518,west,[-3,null,null,6,null,1,null],{step:2.772,wheel:false});
 // A few low tables and seats are visible outside the last display.
 at(x,z,a);
 for(const u of [3.879,5.733])table(g,u,.065,1.537,false);
 at();
 g.path([[37.717,-964.479],[41.983,-964.212],[46.311,-963.416],[53.309,-964.474]],
   1.847,{height:.087,color:0xd3cbbf});
 g.rails([[36.938,-969.847],[46.553,-969.582]],.626,{tint:dark,flat:true});
 for(let j=0;j<9;j++)g.plant(37.66+j*1.022,-970.338,.777,.869,0x718546,5)
}

// Parking structure south of Henry. This follows the two notches in
// 1020009966. The ramp, parapet and two open bands are most visible
// where Carnahan Place meets Henry. Higher deck and bays are scenery.
function garage(g){
 const {at,xyz,box,wall,quad,solid}=g;
 const cx=169.525,cz=-914.365,a=PI-.03193;
 const fx=156.084,fz=-914.748;
 const slab=0xcdc1ac,red=0xe4b69b,deck=5.507,step=19.133;
 const origin=()=>at(cx,cz,a);
 const ratio=(u,l,r)=>Math.max(0,Math.min(1,(u-l)/(r-l)));
 // Two ramps meet on the west landing. Relative to Witherspoon at
 // Nassau the lower floor rises from -8.3 to -7.1 m and the higher
 // one falls from -5.1 m. The parapet at Henry stays level longer.
 const lower=u=>deck+1.208*ratio(u,6.742,50.716);
 const higher=u=>deck+1.208+1.958*(1-ratio(u,4.04,50.716));
 const front=u=>deck+1.208*ratio(u,23.548,45.177);
 function floorRun(l,n,r,s,top){
   const p=(u,d)=>xyz(u,top(u),-d);
   quad(p(l,n),p(r,n),p(r,s),p(l,s),0xa19f97,'concrete',(r-l)/4.917,(s-n)/4.917)
 }
 function face(x,d,X,D,top,piers,edge=.269){
   const w=Math.hypot(X-x,D-d),dx=(X-x)/w,dz=(D-d)/w;
   function p(t,y,v){
     const u=x+dx*t;
     return xyz(u+dz*v,y===null?0:top(u)+y,-d-dz*t+dx*v)
   }
   function band(l,r,b,h,v,tone,key='base'){
     const height=b===null?top(x)+h:h-b;
     quad(p(l,b,v),p(r,b,v),p(r,h,v),p(l,h,v),tone,key,(r-l)/2.181,height/2.181)
   }
   // Recess reveals behind the continuous pale strips at the edges
   // of both openings. Extend the bottom course to the local grade.
   band(0,w,null,.911,0,0x232728);
   for(const [b,t] of [[null,-5.271],[-3.907,-2.095],[-.718,1.219]]){
     band(0,w,b,t,edge,red,'redbrick');
     band(0,w,t-.164,t,edge+.016,slab);
     quad(p(0,t,-.081),p(0,t,edge+.032),p(w,t,edge+.032),p(w,t,-.081),slab);
     if(b!==null){
       band(0,w,b,b+.203,edge+.016,slab);
       quad(p(0,b,0),p(0,b,edge+.026),p(w,b,edge+.026),p(w,b,0),0x887e6f)
     }
     if(edge>.5)for(const j of [0,w])
       quad(p(j,b,.217),p(j,b,edge),p(j,t,edge),p(j,t,.217),red,'redbrick',.241,.884)
   }
   band(0,w,1.114,1.241,edge+.076,0xd8cbb5);
   for(const t of piers){
     const l=Math.max(0,t-.514),r=Math.min(w,t+.514),v=edge+.165;
     band(l,r,null,1.103,v,red,'redbrick');
     for(const j of [l,r])
       quad(p(j,null,-.072),p(j,null,v),p(j,1.103,v),p(j,1.103,-.072),red,'redbrick',.256,3.167);
     for(const b of [-3.907,-.718])band(l,r,b,b+.203,v+.012,slab)
   }
   const n=Math.max(1,Math.round(w/6.291));
   for(let i=0;i<n;i++){
     const u=w*(i+.5)/n;
     for(const b of [-5.271,-2.095]){
       band(u-.147,u+.147,b,b+1.355,.037,0x3e413e);
       band(u+.177,u+.711,b+1.126,b+1.164,.048,0x777970)
     }
   }
 }
 origin();
 g.level(fx,fz,()=>{
   for(const [l,n,r,s] of [[-56.541,0,56.541,6.251],[-56.541,6.251,61.014,46.953],
                              [-51.496,46.953,61.014,53.794]]){
     // Subdivide the collider on the skewed edge at Albert Way.
     const k=Math.ceil((s-n)/7.64);
     for(let j=0;j<k;j++)solid(l,r,-n-j*(s-n)/k,-n-(j+1)*(s-n)/k)
   }
   for(const [l,r] of [[-56.541,6.742],[6.742,50.716],[50.716,56.541]])floorRun(l,0,r,step,lower);
   floorRun(56.541,6.251,61.014,step,lower);
   for(const [l,r] of [[-51.496,4.04],[4.04,50.716],[50.716,61.014]])floorRun(l,step,r,53.794,higher);
   floorRun(-56.541,step,-51.496,46.953,higher);
   for(const [l,r] of [[-56.541,4.04],[4.04,6.742],[6.742,50.716]]){
     const p=(u,y)=>xyz(u,y,-step);
     quad(p(l,lower(l)),p(r,lower(r)),p(r,higher(r)+1.109),p(l,higher(l)+1.109),red,'redbrick',(r-l)/2.181,1.723);
     quad(p(l,higher(l)+1.109),p(r,higher(r)+1.109),p(r,higher(r)+1.204),p(l,higher(l)+1.204),slab)
   }
   face(-56.541,0,23.548,0,front,[.514,27.26,55.043,79.575]);
   face(23.548,0,45.177,0,front,[.514,21.115],.674);
   face(45.177,0,56.541,0,front,[10.85]);
   face(56.541,0,56.541,6.251,lower,[.514,5.737]);
   face(56.541,6.251,61.014,6.251,lower,[3.959]);
   face(61.014,6.251,61.014,53.794,lower,[.514,16.664,32.616,47.029]);
   face(61.014,53.794,50.716,53.794,higher,[.514,9.784]);
   face(50.716,53.794,4.04,53.794,higher,[15.421,31.227,46.162]);
   face(4.04,53.794,-51.496,53.794,higher,[18.145,36.793,55.022]);
   face(-51.496,53.794,-51.496,46.953,higher,[.514,6.327]);
   face(-51.496,46.953,-56.541,46.953,higher,[4.531]);
   face(-56.541,46.953,-56.541,step,higher,[.514,14.411,27.306]);
   face(-56.541,step,-56.541,0,lower,[.514,18.619]);
   g.landmarks.henryGarageEast=xyz(-1.498,deck+1.209,.413);
   g.landmarks.henryGarageWest=xyz(23.548,deck+1.209,.413);
   g.landmarks.henryGarageBase=xyz(-.912,deck-5.271,.288);
   g.landmarks.henryGarageSill=xyz(24.062,front(24.062)-2.095,.689);
   g.landmarks.albertParapet=xyz(61.447,lower(61.447)+1.218,-6.251);
   g.landmarks.albertEnd=xyz(61.447,lower(61.447)+1.218,-53.794);
   box(-1.241,deck,-19.353,6.926,5.671,6.157,red,'redbrick',2.113);
   box(-1.241,deck+5.632,-19.353,7.329,.225,6.537,gray);
   for(const t of [-3.698,1.268])wall(t,deck+.507,-16.219,.899,3.037,dark)
 });
 // Instanced cars receive the terrain elevation individually. Compensate
 // for the difference between it and the floor at each parking place.
 for(const [u,v,k] of [[17.782,-3.212,0xe1e1da],[39.611,-3.263,0x495160],
                       [-7.166,-50.34,0xededeb],[-12.313,-50.238,0x434443]]){
   const [x,,z]=xyz(u,0,v),y=(-v<step?lower:higher)(u);
   const offset=g.grade?g.grade(fx,fz)-g.grade(x,z):0;
   g.models.push(['sedan',x,y+.031+offset,z,a,k])
 }
 at();
 const border=[[111.427,-917.766],[145.419,-916.739],[188.554,-915.301],[224.432,-914.208]];
 g.path(border,3.214,{height:.034,color:0x8e9a6f,key:'grass',scale:2.584});
 for(let i=0;i<37;i++)g.plant(112.413+3.071*i,-917.726+.098*i,.357+.084*sin(i),1.041,0x6e8054,5);
 // A low, dense mat of ivy below the first open parking deck.
 for(let i=0;i<57;i++){
   const x=112.414+i*1.986,z=-917.186+.062*i,h=.492+.114*sin(1.5*i);
   g.quad([x-1.124,0,z-.318],[x+1.124,0,z-.226],[x+1.124,h,z+.638],
     [x-1.124,h,z+.548],0x829862,'leaves'+i%4,1,1,.667)
 }
 albertCorner(g)
}

// The two plates are visible from Henry. Individual lettering and the
// exact shape of the walk behind the large tree remain uncertain.
function albertCorner(g){
 const {at,xyz,box,wall,pole,landmarks}=g;
 at(108.141,-910.417,PI-.03193);
 box(0,1.128,0,.621,1.716,.13,0x60476f);
 for(const y of [1.381,1.647,2.389,2.543])wall(0,y,.082,.39,.054,white);
 landmarks.albertPurple=xyz(0,1.971,.082);
 at(107.804,-902.041,west-.03193);
 box(0,2.467,0,1.892,1.352,.164,white);
 box(0,2.593,.087,1.633,.198,.024,0x505554);
 for(const h of [3.163,3.349,3.503])wall(0,h,.092,1.167,.067,0x413e3b);
 landmarks.albertWhite=xyz(0,3.143,.092);
 at();
 const route=bends([[107.406,-914.329],[111.326,-919.552],[117.443,-926.122]]);
 walk(g,route,1.69,.081,0xd6cbbb);
 for(let i=0;i<5;i++){
   const x=117.196+2.628*i,z=-918.883+.064*i,h=3.379+.45*sin(i*2.615);
   pole(x,0,z,.071,h*.756,0x47433b,.055,5);
   for(let j=0;j<3;j++)pole(x,h*(.144+.233*j),z,.689-.129*j,h*.481,
     [0x435f3d,0x4d683a,0x527644][j],.097,7)
 }
 landmarks.albertTree=xyz(108.917,0,-917.829);
 g.tree(108.917,-917.829,13.726,1.147);
 at()
}

// Two porches separated by the dark drive opposite Homestead. The
// hipped house appears at the right in the June view. The roof grid
// supports a full-width, lower porch across the house to its left.
function fellowship(g){
 const {at,xyz,box,light,body,quad,wall}=g;
 const x=48.083,z=-977.879,w=11.963,d=8.281,a=west-.03,h=6.523;
 at(x,z,a);
 body(w,d,h,0xaaaead);
 returns(g,x,z,a,w,d,h,{base:.714,trim:white});
 g.roof(0,-d/2,w,d,h,2.837,slate);
 box(0,h-.183,-d/2,w+.519,.222,d+.516,white);
 box(3.986,h-.167,-3.467,.562,2.869,.789,brick,'redbrick',2.179);
 box(3.986,h+2.637,-3.467,.663,.181,.872,0x955c4b);
 box(0,h+.121,-1.422,3.072,1.371,2.556,0xbfc1b8,g.siding,1.386);
 for(const u of [-.648,.648])light(u,h+.241,1.169,1.008,3,-.111);
 quad(xyz(-1.698,h+1.493,-.015),xyz(1.698,h+1.493,-.015),
   xyz(1.698,h+2.307,-3.72),xyz(-1.698,h+2.307,-3.72),slate);
 wall(0,h+1.396,.004,3.395,.164,white);
 wall(0,.011,.026,w,.706,0xb9b3a5);
 for(const u of [-4.305,-1.431,1.431,4.305]){
   light(u,3.988,1.057,1.788,2);
   if(u!==-1.431)light(u,1.039,1.061,1.928,2)
 }
 light(-1.431,.723,1.184,2.251,7);
 porch(g,{half:5.558,top:3.157,deck:.712,d:1.981,step:-1.431,width:1.865,
   posts:[-5.447,-2.455,-.421,2.507,5.447],hip:true,tint:white});
 walkup(g,-1.431,.712,2.045,1.861,4,1.233,{landing:6.531});
 // Porch lantern and foundation shrubs along 291 Witherspoon.
 wall(-2.22,2.24,.07,.11,.24,dark);
 wall(-2.22,2.3,.085,.07,.12,0xf6e6b8);
 for(const sx of [-4.6,-3.5,1.1,2.4,3.8,4.9]){
   const [pu,,pv]=xyz(sx,0,2.52);
   g.plant(pu,pv,.44,.48,sx>0?0x607c45:0x768f52,5);
 }
 g.addShop('Fellowship in Prayer','291 Witherspoon St',-5.503,5.503,2.171);
 g.directory.at(-1).view=[33.24,-978.21,west,.124];
 at();
 g.path([[37.98,-986.671],[48.639,-986.623],[68.653,-985.882]],3.657,
   {height:.063,color:0xbfb9b5,key:'asphalt',scale:4.618});
 const cx=46.78,cz=-994.581,b=west-.0196,W=9.683,D=13.478,y=5.972;
 const gray=0x919a9a;
 at(cx,cz,b);
 body(W,D,y,gray);
 returns(g,cx,cz,b,W,D,y,{base:.638,trim:white});
 const profile=[[-5.111,y],[-3.891,8.028],[0,9.319],[3.891,8.028],[5.111,y]];
 g.landmarks.gambrelNorth=xyz(-W/2,y,.051);
 g.landmarks.gambrelSouth=xyz(W/2,y,.051);
 const pt=(i,z)=>xyz(profile[i][0],profile[i][1],z);
 for(let j=0;j<4;j++){
   quad(pt(j,.216),pt(j+1,.216),pt(j+1,-D-.16),pt(j,-D-.16),slate,'masonry',1.719,6.441);
   for(const v of [.051,-D-.042])quad(xyz(profile[j][0],y,v),xyz(profile[j+1][0],y,v),
     pt(j+1,v),pt(j,v),gray,g.siding,(profile[j+1][0]-profile[j][0])/1.275,1.941);
   g.stroke(...profile[j],...profile[j+1],.231,.178,white)
 }
 for(const s of [-1,1]){
   const u=s*1.556;
   for(const k of [-1,1])light(u+k*.557,4.536,1.022,2.009,3,.093);
   const vent=(r,i)=>xyz(1.466*s+r*cos(i*PI/6),7.541+r*sin(i*PI/6),.121);
   for(let i=0;i<12;i++){
     quad(vent(.327,i),vent(.412,i),vent(.412,i+1),vent(.327,i+1),white);
     quad(vent(.327,i),vent(.327,i+1),vent(0,0),vent(0,0),glass)
   }
   for(const k of [-1,0,1])light(s*2.766+k*.774,1.011,.769,1.842,3)
 }
 light(0,.64,1.248,2.308,7);
 porch(g,{half:5.228,top:3.116,deck:.637,d:1.942,step:0,width:1.908,hip:true,
   posts:[-5.079,-2.921,-1.056,1.056,2.921,5.079],tint:white});
 walkup(g,0,.642,2.011,1.888,3,.959,{landing:5.464});
 flag(g,[1.054,2.739,1.989],[1.363,3.806,3.661],[-.268,-1.239,.737]);
 for(const s of [-1,1]){
   at(38.91,cz,west-.0428);
   for(const y of [.187,.703])wall(3.616*s,y,0,5.1,.083,white);
   for(let i=0;i<27;i++){
     const u=s*(1.103+i*.191);
     wall(u,.046,.041,.114,.803,white);
     quad(xyz(u-.057,.841,.041),xyz(u+.057,.841,.041),
       xyz(u,.944,.041),xyz(u,.944,.041),white)
   }
   for(const u of [1.053,6.113])box(s*u,.028,0,.144,.963,.166,white)
 }
 at()
}

// The house, shop and fire station use one small cloth material. On an
// inclined staff the short edge of the flag follows the last part of it.
export function flag(g,foot,tip,sweep,fraction=.338){
 const key='Witherspoon stars and stripes';
 if(!g.mats?.has(key))g.canvas(key,380,200,c=>{
   c.fillStyle='#fcf6eb';c.fillRect(0,0,380,200);
   c.fillStyle='#b93f43';
   for(let j=0;j<13;j+=2)c.fillRect(0,200*j/13,380,200/13);
   c.fillStyle='#33436c';c.fillRect(0,0,152,1400/13);
   c.fillStyle='#fcf8f0';
   for(let j=0;j<9;j++)for(let i=j%2;i<11;i+=2){
     const x=(i+1)*152/12,y=(j+1)*140/13;
     c.beginPath();
     for(let n=0;n<10;n++){
       const r=n%2?1.71:4.188,a=n*PI/5;
       if(!n)c.moveTo(x,y-r);
       else c.lineTo(x+r*sin(a),y-r*cos(a))
     }
     c.closePath();c.fill()
   }
 });
 const {xyz,quad}=g;
 const [x,y,z]=foot,[u,v,w]=tip,[a,b,d]=sweep;
 const reach=Math.hypot(a,b,d);
 const pt=(s,t)=>xyz(u+(x-u)*fraction*t+s*a+.013*reach*sin(7*s+t)*s,
   v+(y-v)*fraction*t+s*b-.037*reach*sin(s*PI),
   w+(z-w)*fraction*t+s*d+.081*reach*sin(11*s+t)*s);
 for(let i=0;i<8;i++){
   const q=i/8,r=(i+1)/8;
   quad(pt(q,1),pt(r,1),pt(r,0),pt(q,0),0xffffff,key,1,1,.972,[q,0,r,0,r,1,q,1])
 }
 for(const [p,q] of [[.027,0],[0,.027]])quad(xyz(x-p,y,z-q),xyz(x+p,y,z+q),
   xyz(u+p,v,w+q),xyz(u-p,v,w-q),0xd6d5c8)
}
