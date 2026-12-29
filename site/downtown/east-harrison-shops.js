// The two detached addresses at 301 North Harrison. Local u increases
// toward Walgreens and positive v faces the street. The former service
// station is beside the central drive. The bank is north of the market.
// See evidence/shopping-center.md for the June 2026 views and dimensions.
import {anchor} from './east-houses.js';
import {stone,plaster} from './east-finishes.js';
import {blockFootprint} from './east-footprint.js';
import {shoppingFronts} from './east-arcade.js';

const {PI,cos,sin,round}=Math;
const bank=[1096.6,-1374.6,-1.422],pizza=[1124.8,-1197.3,-1.431];
const brick=0xe0a889,ivory=0xfffdf6,metal=0xcbd1d0,ink=0x272d31,blue=0x25467b;
const apron=0xe0d9cb,soil=0x635341,paint=0xf8f4e9;

function solid(h,m,l,r,n,s,maxDepth){
 blockFootprint(h.solids,[[l,s],[r,s],[r,n],[l,n]].map(p=>m.point(...p)),maxDepth);
}

// A folded roof can have one high corner. Heights run clockwise from
// the near left corner. A separate soffit is visible from below.
function cap(h,l,r,n,s,bottom,heights,color){
 const points=[[l,s],[r,s],[r,n],[l,n]];
 const top=points.map(([x,z],i)=>h.xyz(x,heights[i],z));
 const soffit=points.map(([x,z])=>h.xyz(x,bottom,z));
 h.quad(...top,color);
 h.quad(...soffit.slice().reverse(),color);
 for(let i=0;i<4;i++){
  const j=(i+1)%4;
  h.quad(soffit[i],soffit[j],top[j],top[i],color);
 }
}

function laneShelter(h,m){
 // Separate remote teller shelter, mapped way 750111551. The three
 // parallel roofs step up to the south. The bypass has no roof.
 const {box,floor,wall}=h;
 h.level(...m.point(-18.9,-9.9),()=>{
  m.move();
  for(let j=0;j<3;j++){
   const u=-24.85+3.92*j;
   cap(h,u,u+3.904,-14.46,-5.19,3.21,[3.56,4.16,4.16,3.56],metal);
   for(const z of [-5.94,-9.68,-13.55]){
    box(u+.36,-.52,z,.7,3.87,.77,brick,'redbrick',2.18);
    box(u+.36,3.1,z,.735,.11,.804,metal);
    h.trunks.push([...m.point(u+.36,z),.45]);
   }
   box(u+.36,2.64,-5.5,.781,.28,.16,ink);
   for(let k=-1;k<=1;k++)wall(u+.36+k*.165,2.713,-5.407,.131,.114,0x5eb65e);
   box(u+.722,.2,-9.73,.34,1.16,.565,ink);
   box(u+.754,1.34,-9.73,.431,.065,.659,metal);
   floor(u+2.21,3.19,-9.31,.181,-3.849,0xffecc1);
  }
 });
}

// The front range has high paired windows with individual sunshades.
// A narrow glazed band and a white metal roof rise above the brick.
function bankBuilding(h,sc,m,shops){
 const glazing=bankGlass(h);
 const {box,wall}=h;
 const south=15.77,west=8.77,cut=-3.41,north=-8.66;
 solid(h,m,north,west,-17.76,0);
 solid(h,m,west,south,-17.76,cut,.12);
 function name(x,y){
  sc.sign('PNC BANK',x,y,.153,4.03,.986,null,'#f7f7ef','600','Georgia');
  const cx=x-2.345;
  // Small round color accent beside the lettering.
  for(let j=0;j<12;j++){
   const p=a=>h.xyz(cx+.258*cos(a*PI/6),y+.49+.258*sin(a*PI/6),.148);
   const center=h.xyz(cx,y+.49,.148);
   h.quad(center,p(j),p(j+1),center,0xea9354);
  }
 }
 h.level(...m.point(12.3,cut),()=>{
  m.move();
  box(.055,-.91,-8.88,17.43,5.76,17.76,brick,'redbrick',2.31);
  box(12.27,-.91,-10.585,7,5.751,14.35,brick,'redbrick',2.31);
  box(-.75,-.17,.039,13.2,2.965,.112,0xd2bca0,plaster,2.4);
  for(const x of [-5.89,-.78,4.33]){
   const sill=1.05-x*.022;
   box(x,sill,.125,2.79,2.77-sill,.121,ink);
   for(const d of [-.81,.81]){
    wall(x+d,sill+.048,.198,1.051,2.67-sill,0xe4e3db,glazing,.392,1,.84);
    box(x+d*.25,sill,.196,.34,2.775-sill,.152,0xd2bda1);
   }
   box(x,2.414,.491,2.999,.072,.97,metal);
   for(let i=-3;i<=3;i++)box(x+i*.423,2.487,.5,.039,.031,.817,ivory);
   box(x,sill,.225,2.8,.056,.344,metal);
  }
  name(5.68,3.16);
  // Projecting brick return on the parking side of the lobby.
  box(15.09,-.82,-13.815,1.65,5.84,7.92,brick,'redbrick',2.3);
  m.move(15.915,-13.815,PI/2);
  name(.11,3.17);
  for(const side of [-1,1])box(side*3.35,3.72,.204,.284,.21,.41,ink);
  // The entrance turns the corner under the blue folded canopy.
  m.move(west,cut);
  shops.bay(.07,6.97,'reception',.52,{sill:.07,double:true,head:3.1});
  m.move(south,cut,PI/2);
  shops.glass(.026,6.41,'reception',3.109,.082);
  m.move();
  cap(h,8.74,17.87,-9.86,-.17,3.18,[4.14,3.46,3.62,4.06],blue);
  for(const [u,v] of [[17.6,-.49],[17.6,-9.58]]){
   box(u,-.37,v,.163,3.591,.165,blue);
   h.trunks.push([...m.point(u,v),.15]);
  }
  // The clerestory steps back behind the walls. Clear corners allow a
  // glimpse of the pale piers above the blue canopy from both approaches.
  box(3.05,4.555,-7.46,19.64,1.478,11.416,0x7b8786);
  wall(3.05,4.58,-1.744,19.64,1.436,0xffffff,glazing,4,1);
  m.move(12.88,-7.46,PI/2);
  wall(0,4.58,0,11.404,1.436,0xffffff,glazing,2.27,1);
  m.move();
  box(3.05,5.219,-1.697,19.74,.061,.093,metal);
  for(const u of [-7.1,-2.06,3.09,8.12,13.14]){
   box(u,4.703,-1.618,.099,1.273,.099,ink);
   box(u,4.703,-13.3,.099,1.273,.099,ink);
  }
  for(const u of [-7.7,13.82])for(const v of [-1.28,-12.36]){
   const y=u>13&&v>-4?3.4:4.41;
   box(u,y,v,.358,6.09-y,.364,metal);
  }
  cap(h,-8.22,15.13,-14.14,-.313,5.92,[6.75,7.72,6.74,6.09],0xe5e8e6);
  box(3.455,5.87,-7.226,23.41,.135,13.96,metal);
 });
}

// The northern parking rows sit between the market drop-off and the bank.
// C-01 fixes the drive orientation. This scenery beyond the last surveyed
// path does not extend the walking boundary.
function northLot(h,w){
 const basis=[1142,-1165,-1.409],m=anchor(h,...basis);
 const {floor,box}=h;
 w.deck(...basis,-248,-171.29,-105.41,-8,.041,0xa4a29c,'asphalt',false);
 w.deck(...basis,-188.52,-166.5,-54.4,-24.4,.042,0xa4a29c,'asphalt',false);
 const colors=[0x4f5760,0x863a2c,0xe0dfd7,0x43444a,0xaaa097,0x555c64];
 for(let row=0;row<4;row++){
  const v=-36.54-row*18.03;
  m.move();
  for(let i=0;i<=22;i++){
   const u=-241.29+2.863*i;
   floor(u,.063,v,.104,10.7,paint);
   if(i===22)break;
   for(const side of [-1,1]){
    const k=i*5+row*7+side;
    if(k%4!==0&&k%13!==0)continue;
    const x=u+1.432,z=v+side*2.694;
    const [X,Z]=m.point(x,z);
    h.models.push([i%2?'estate':'sedan',X,.052,Z,basis[2]+(side===1?PI:0),colors[(row*2+i)%6]]);
    h.shadow(x,.059,z,2.6,4.88);
   }
  }
  floor(-209.798,.064,v,63,.105,paint);
  for(const u of [-243.31,-176.29]){
   m.move();
   box(u,.021,v,2.861,.192,10.65,0xccc2ad,'concrete',1.9);
   floor(u,.22,v,2.523,10.35,soil);
   h.tree(...m.point(u,v+1.913),6.34+row*.68,.858);
   for(let i=0;i<4;i++)h.plant(...m.point(u,v-3.984+1.145*i),.65,.77,0x809b58,6);
  }
 }
 for(let i=0;i<5;i++){
  m.move();
  const u=-229.44+10.59*i;
  box(u,.009,-26.78,8.862,.231,3.782,apron,'concrete',1.8);
  floor(u,.248,-26.78,8.621,3.521,0x94aa61,'grass',1.97,.81);
  h.tree(...m.point(u-1.32,-26.691),6.82+i%3,.92);
  h.plant(...m.point(u+1.69,-26.69),.651,.894,0x688446,9);
 }
}

function bankGlass(h){
 return h.canvas('Harrison bank glazing',512,192,c=>{
  const sky=c.createLinearGradient(0,0,0,192);
  sky.addColorStop(0,'#687a7c');sky.addColorStop(.44,'#475754');sky.addColorStop(1,'#272720');
  c.fillStyle=sky;c.fillRect(0,0,512,192);
  for(let i=0;i<15;i++){
   c.fillStyle=i%3?'#23312877':'#2a363655';
   c.beginPath();c.ellipse(i*41-9,81+31*sin(i+1),53,57,0,0,2*PI);c.fill();
  }
  for(let i=0;i<6;i++){
   c.fillStyle='#bfb39b6d';c.fillRect(i*97,42,62,4);
   c.fillStyle='#1e282778';c.fillRect(8+i*97,0,7,192);
  }
  c.fillStyle='#30757233';c.fillRect(0,10,512,151);
 });
}

export function pncBank(h,e,sc,w){
 const {box,floor}=h;
 const m=anchor(h,...bank),shops=shoppingFronts(h,e,sc);
 // Keep the old walkable lot and the approach from the Harrison sidewalk.
 // The other two drive lanes and the vehicle turnaround stay in the scenery.
 northLot(h,w);
 w.deck(...bank,-18,26,-20,19.5,.045,0xaaa8a3,'asphalt',true,.42,.45);
 w.deck(...bank,-36,-17.99,-20,1.04,.048,0xaaa8a3,'asphalt',false);
 w.deck(...bank,26,39,-20,5.61,.046,0xaaa8a3,'asphalt',false);
 w.deck(...bank,-9.85,18.46,-18.64,2.42,.145,apron,'concrete',true,.32);
 w.deck(...bank,14.16,17.38,2.42,13.53,.141,apron,'concrete',false);
 w.deck(...bank,-17.06,14.17,2.4,13.54,.108,0x9cb26b,'grass',false);
 w.deck(...bank,17.39,25.82,6.067,13.54,.108,0x9cb26b,'grass',false);
 w.deck(...bank,-17,25.65,13.49,15.52,.139,apron,'concrete',false);
 w.ribbon([[1076.5,-1372],[1094,-1372]],5,.046,0xaaa8a3,'asphalt',true,.38);
 h.tree(...m.point(-4.1,11.56),9.94,.957);
 h.trunks.push([...m.point(-4.1,11.56),.203]);
 for(const [u,v] of [[-10,10.67],[4,11.009],[8.98,10.781],[22,10.154]]){
  for(let i=-2;i<=2;i++)h.plant(...m.point(u+1.156*i,v),.516,.734,0x839555,7);
 }
 m.move();
 for(let i=0;i<=8;i++)floor(21.65,.067,5.23-i*2.93,5.6,.139,paint);
 for(let i=0;i<4;i++)floor(-24.78+3.92*i,.062,-10,.11,17,paint);
 for(let i=0;i<8;i++)floor(19.194+.664*i,.07,3.734,.105,2.6,paint);
 for(const [v,col] of [[.835,0x859195],[-14.266,0x5f3e3e]]){
  const [x,z]=m.point(21.63,v),yaw=bank[2]+PI/2;
  h.models.push(['sedan',x,.056,z,yaw,col]);
  h.trunks.push([x,z,1.27,yaw]);
  h.shadow(21.63,.063,v,4.923,2.68);
 }
 // The horizontal timber fence runs beside the lanes only.
 for(let k=0;k<8;k++){
  const u=-30.12+2.886*k;
  box(u,.041,2.31,.135,1.236,.142,0x67523f);
  if(k<7)for(let j=0;j<3;j++)box(u+1.443,.298+j*.35,2.31,2.89,.113,.096,0x977e62);
 }
 solid(h,m,-30.15,-9.92,2.23,2.38);
 for(const [a,b] of [[-30.8,-10.24],[-8.64,8.25]]){
  const v=b>0?1.03:3.55;
  box((a+b)/2,.03,v,b-a,.181,1.7,0xd0c9ba,'concrete',1.2);
  floor((a+b)/2,.22,v,b-a-.21,1.46,soil);
  for(let u=a+.4;u<b;u+=.896)h.plant(...m.point(u,v),.57,.631,0x839750,8);
  solid(h,m,a,b,v-.83,v+.83);
 }
 bankBuilding(h,sc,m,shops);
 laneShelter(h,m);
 shops.find(m,bank[2],'PNC Bank · Shopping Center',12.39,-3.41,0,17.43,16.27,7.97,.124);
 h.at();
}

// Original warm-lit restaurant display, drawn behind the two pairs of
// steel-framed garage windows. The tables and fittings are illustrative.
function diningRoom(h){
 const key=h.canvas('Harrison restaurant glazing',512,384,c=>{
  const rect=(x,y,w,d,color)=>{c.fillStyle=color;c.fillRect(x,y,w,d)};
  const tone=c.createLinearGradient(0,0,0,384);
  tone.addColorStop(0,'#322d2a');tone.addColorStop(.41,'#a1774e');tone.addColorStop(1,'#302826');
  rect(0,0,512,384,tone);
  for(let j=0;j<13;j++){
   const x=j*41;
   rect(x,0,3,210,'#2d262280');
   rect(x+8,56,(j%3+1)*6,130,'#ffd88d48');
  }
  for(let j=0;j<3;j++){
   const x=41+j*172;
   rect(x,61,75,86,'#45352d');rect(x+7,67,61,74,'#f5cb89');rect(x+15,75,45,58,'#965535');
   rect(x+38,0,2,80,'#2e241c');
   c.fillStyle='#fbeabb';c.beginPath();c.arc(x+39,77,9,0,2*PI);c.fill();
   rect(x+23,66,32,9,'#402e23');
  }
  rect(0,187,512,73,'#8d4230');rect(0,254,512,65,'#5e3025');
  for(let j=0;j<5;j++){
   const x=j*123-3;
   rect(x+53,242,8,119,'#352b28');rect(x+25,354,64,7,'#483936');rect(x,236,113,9,'#e2b676');
   for(const d of [6,82]){
    rect(x+d,205,17,30,'#ede4c6');
    rect(x+d-2,275,31,36,'#372d28');rect(x+d-2,311,5,70,'#352d29');rect(x+d+24,311,5,70,'#352d29');
   }
  }
  const sky=c.createLinearGradient(0,0,0,384);
  sky.addColorStop(0,'#9db6ca99');sky.addColorStop(.34,'#64818c77');sky.addColorStop(1,'#131b23a3');
  rect(0,0,512,384,sky);rect(81,0,13,384,'#fff8e916');rect(262,0,32,384,'#fff8e90f');
 });
 return function glass(x,w,columns,rows,head=3.06,base=.18,z=.072){
  const {wall,box}=h;
  wall(x,base,z,w,head-base,0xffffff,key,1,1,.91);
  for(let j=0;j<=columns;j++)box(x-w/2+j*w/columns,base,z+.046,.064,head-base,.091,ink);
  for(let i=0;i<=rows;i++)box(x,base+(head-base)*i/rows-.031,z+.049,w,.062,.094,ink);
 };
}

function cedar(h){
 return h.canvas('Harrison cedar',768,384,c=>{
  c.fillStyle='#533221';c.fillRect(0,0,768,384);
  let seed=12321;
  const random=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<15;i++){
   const y=i*25.6;
   for(let x=-random()*590;x<768;){
    const w=161+549*random();
    c.fillStyle=['#b5784b','#95502e','#8e5434','#a26842','#af663b','#cd8456'][Math.floor(random()*6)];
    c.fillRect(x,y,w-1,24.2);
    for(let k=0;k<31;k++){
     c.fillStyle=k%2?'#3b201317':'#fff6ce18';
     c.fillRect(x+w*random()*.4,y+random()*23,w*.59*random(),.7);
    }
    x+=w;
   }
  }
 });
}

function pizzaBuilding(h,e,sc,m,glass,wood){
 const {box,wall,floor,pole}=h;
 const white=0xf8f6ef;
 // The former bay openings are on Harrison. A low glass enclosure and
 // the walk-in project from opposite corners of the old building.
 solid(h,m,-8.24,8.27,-11.51,0);
 solid(h,m,8.27,12.71,-8.54,-1.68,.10); // Tighter slices at the angled entry.
 solid(h,m,-8.19,-2.68,-13.04,-11.51);
 h.level(...m.point(1,-6.4),()=>{
  m.move();
  box(.015,-.291,-5.755,16.51,4.452,11.51,ivory,plaster,2.34);
  box(10.49,-.29,-5.11,4.44,3.69,6.86,white);
  box(-5.435,-.28,-12.275,5.51,3.84,1.53,0xffecd9,wood,4.17);
  floor(.015,4.173,-5.76,16.53,11.51,0x7a7773);
  box(.01,4.13,-5.66,16.66,.119,11.94,white);
  // Louvered mechanical screen, two round stacks and cap rings.
  for(let i=0;i<8;i++){
   const y=4.215+i*.149;
   for(const v of [-2.13,-8.84])box(-.83,y,v,11.31,.127,.08,metal);
   for(const u of [-6.46,4.8])box(u,y,-5.49,.087,.127,6.76,metal);
  }
  for(const u of [-6.45,-2.71,1.025,4.78])
   for(const v of [-2.14,-8.85])box(u,4.16,v,.087,1.299,.107,metal);
  for(const u of [-5.01,-2.73]){
   pole(u,4.13,-1.84,.116,1.98,0x919695,.116,12);
   pole(u,6.067,-1.84,.146,.122,ink,.167,12);
   pole(u,6.175,-1.84,.218,.042,0x47474a,.129,12);
  }
  // Recess under the white frame with a face of horizontal cedar boards.
  wall(-1.076,-.05,.03,13.94,4.025,0xfff3de,wood,2.08,1.12,.91);
  box(-8.087,-.14,.596,.299,4.304,1.249,white);
  box(-1.037,3.976,.732,14.411,.192,1.492,white);
  for(const u of [-.486,3.221])glass(u,3.49,3,5,2.973,.232);
  for(const u of [-2.684,5.423]){
   wall(u,.222,.071,.822,2.73,0xbabdb4,'lite');
   for(let j=0;j<=5;j++)box(u,.199+j*.547,.112,.866,.053,.076,ink);
   box(u+(u<0?-.429:.429),.21,.109,.064,2.793,.085,ink);
  }
  box(1.36,-.141,.163,.07,3.15,.17,white);
  const label='NOMAD|P I Z Z A';
  box(7.041,-.173,.122,2.479,4.693,.343,white);
  sc.sign(label,7.043,3.282,.309,2.163,1.129,null,'#202426','600');
  // South addition. Glass wraps around the entry under a projecting lip.
  box(11.214,3.364,-5.071,6.304,.148,8.934,white);
  box(11.137,3.31,-5.127,6.211,.061,8.763,0x969692);
  glass(11.251,2.863,2,1,3.285,.183,-1.626);
  box(11.255,2.471,-1.471,2.933,.082,.073,ink);
  for(const y of [.89,1.694,2.504])wall(9.013,y,-1.65,.363,.389,0xcecdc6);
  m.move(12.71,-5.11,PI/2);
  for(const side of [-1,1]){
   glass(side*1.991,2.68,2,1,3.273,.166);
   box(side*1.988,2.476,.142,2.716,.096,.098,ink);
  }
  e.door(0,.139,.102,1.105,2.31,ink,'glazing',.899);
  wall(0,2.501,.135,1.166,.746,0x768890,'glazing');
  // The north service door is partly hidden from the street.
  m.move(-8.24,-8.1,-PI/2);
  e.door(0,.165,.04,1.14,2.196,0x736052);
  cap(h,-2.16,2.16,0,1.79,2.536,[2.765,2.765,3.19,3.19],0x9b513d);
  // East side, facing the main shops. Reflect the operating bays and
  // the short corner window beyond the edge of the fabric awning.
  m.move(0,-11.51,PI);
  wall(-2.61,.06,.016,10.739,4.091,0xffecd9,wood,2.06,1.15);
  for(const u of [-3.773,.481])glass(u,4.12,4,6,3.11,.185);
  glass(-7.081,2.077,2,1,2.651,.183);
  box(-7.094,2.64,.676,2.297,.145,1.401,white);
  box(-7.051,3.182,.106,2.419,1.249,.277,white);
  sc.sign(label,-7.067,3.241,.262,2.124,1.1,null,'#343938','600');
  // Three columns carry a thin terracotta retractable shade and two
  // strings of warm bulbs. The fabric pitches away from the glazing.
  for(const u of [-5.883,-1.686,2.579]){
   box(u,-.16,5.724,.112,3.293,.112,0x554840);
   h.trunks.push([...m.point(-u,-17.234),.09]);
   box(u,3.049,2.861,.126,.129,5.72,0x554840);
  }
  box(-1.652,3.052,5.725,8.641,.159,.145,0x57473c);
  box(-1.652,3.449,.253,8.839,.242,.633,0xc2aea0);
  for(let i=0;i<2;i++){
   const l=-5.822+4.223*i,r=l+4.125;
   const a=h.xyz(l,3.384,.183),b=h.xyz(l,3.163,5.717);
   const c=h.xyz(r,3.163,5.717),d=h.xyz(r,3.384,.183);
   h.quad(a,b,c,d,0xbe7955);
   h.quad(d,c,b,a,0xd28a58);
  }
  for(const z of [1.55,4.384]){
   box(-1.65,2.881,z,8.395,.022,.02,ink);
   for(let j=0;j<13;j++){
    const x=-5.505+j*.636;
    pole(x,2.76,z,.017,.123,ink,.017,6);
    pole(x,2.693,z,.036,.081,0xffedb4,.05,7);
   }
  }
 });
}

function pizzaOutside(h,e,m){
 const {box,floor}=h;
 // Paved south entry and the east terrace share the lot's slope.
 m.move();
 box(.228,.066,.832,16.506,.181,1.298,0xbdb8a9,'concrete',1.2);
 floor(.228,.253,.841,16.273,1.032,soil);
 solid(h,m,-8.01,8.46,.175,1.491);
 for(let i=0;i<27;i++)h.plant(...m.point(-7.44+i*.592,.975),.423,.245+i%4*.063,
  [0x91a65c,0x898c66,0x728552][i%3],6);
 box(10.71,.044,-.647,4.287,.171,1.533,0xb8ab99,'concrete',1.2);
 floor(10.71,.223,-.645,4.08,1.329,soil);
 for(let u=9.071;u<12.912;u+=.481)h.plant(...m.point(u,-.63),.441,.344,0x7e934e,7);
 solid(h,m,8.63,12.89,-1.32,.122);
 // Keep the public side of the planter clear. The photographs show a low
 // stone edge, with a way around the end and a separate south door.
 for(const [u,v,w,d] of [[2.877,-18.217,11.893,.774],[-2.761,-15.412,.638,4.969]]){
  box(u,.058,v,w,.537,d,0xc5b9a4,stone,1.31);
  box(u,.598,v,w+.034,.061,d+.034,0xdbc9b4);
  box(u,.657,v,w-.127,.031,d-.127,soil);
  solid(h,m,u-w/2,u+w/2,v-d/2,v+d/2);
  const n=round((w+d)/.524);
  for(let i=0;i<n;i++){
   const t=(i+.5)/n-.5;
   const [x,z]=m.point(u+(w>d?w*t:0),v+(d>w?d*t:0));
   h.plant(x,z,.819,.322+i%4*.043,[0x5a8244,0x9eac77,0x859c55][i%3],6);
   if(i%3===1)h.plant(x,z,1.033,.139,i%2?0xd28d62:0xf0e1aa,4);
  }
 }
 for(const u of [-.912,1.644,4.324])for(const v of [-13.04,-16.19]){
  const p=m.point(u,v);
  e.patio(...p,.161,pizza[2]+PI/2);
  h.trunks.push([...p,.67]);
 }
 // The single row between the service station and the Harrison sidewalk
 // has 13 spaces on the site plan. Cars are illustrative.
 m.move();
 for(let j=0;j<=13;j++)floor(-16.106+j*2.672,.067,12.51,.101,5.214,paint);
 for(const [j,color] of [[1,0x35444d],[3,0x612d2a],[5,0xcfcfcd],[6,0x25282f],[8,0x4c535a],[11,0x798687]]){
  const u=-16.106+(j+.5)*2.672,v=12.508;
  const [x,z]=m.point(u,v),yaw=pizza[2]+(j%2?PI:0);
  h.models.push([j%2?'sedan':'estate',x,.06,z,yaw,color]);
  h.shadow(u,.06,v,2.6,4.88);
  h.trunks.push([x,z,1.27,yaw]);
 }
 // A clear sidewalk from the south entrance to the shop-side crosswalk.
 for(let j=0;j<10;j++)floor(15.182,.07,-16.88-j*.768,2.223,.373,paint);
 for(let j=0;j<=7;j++)floor(17.26,.069,-.214-j*2.552,4.89,.107,paint);
}

export function nomadPizza(h,e,sc,w){
 const m=anchor(h,...pizza),glass=diningRoom(h),wood=cedar(h);
 w.deck(...pizza,-8.74,14.09,-18.52,.081,.147,apron,'concrete',true,.31);
 w.deck(...pizza,-2.36,11.46,-17.915,-10.56,.159,0xc1ad99,'masonry',false);
 w.deck(...pizza,11.976,14.783,-10.53,-1.53,.153,apron,'concrete',false);
 w.deck(...pizza,6.979,12.968,-19.882,-8.366,.169,apron,'concrete',false);
 pizzaBuilding(h,e,sc,m,glass,wood);
 pizzaOutside(h,e,m);
 // A three-quarter look from the south includes the original bay windows,
 // the stepped sign and the public entrance at the end of the glass room.
 const shops=shoppingFronts(h,e,sc);
 shops.find(m,pizza[2],'Nomad Pizza',12.71,-5.11,PI/2,6.859,9.78,-12.48,.085);
 h.at();
}
