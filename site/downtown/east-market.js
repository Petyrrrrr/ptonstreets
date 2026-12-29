// Building A, 301 North Harrison. See evidence/shopping-center-market.md.
// Edges go from the second point to the first so +v always faces outside.
import {anchor} from './east-houses.js';
import {roomKey,stone,hedgeLeaves} from './east-finishes.js';
import {blockFootprint} from './east-footprint.js';
import {shoppingFronts} from './east-arcade.js';

const {PI,atan2,hypot}=Math;
const white=0xfffefb,iron=0x272b2e,silver=0xaeb4b2,roof=10.48;
const paving=0xdfd8cb,road=0xa4a19d,green=0x3c685c;
const plan=[[1162.53,-1307.77],[1222.26,-1323.68],[1235.78,-1278.83],
 [1187.76,-1266.46],[1187.44,-1251.61],[1164.28,-1247.9],
 [1157.72,-1278.02],[1170.15,-1281.84]];
function edge(i){
 const [u,v]=plan[i],[x,z]=plan[(i+1)%8];
 return [x,z,atan2(z-v,u-x)];
}
const north=edge(0),court=edge(2),inside=edge(3),south=edge(4),west=edge(5),turn=edge(7);
const lot=[1142,-1165,-1.409];
const door=16,front=4.76;

// A single bounding box would reach through the arcade of B. Split the
// concave footprint at the two inside corners. Each convex piece supplies
// its own roof and thin collision slices. The canopies stay outside them.
function shell(h,e,n,t){
 const p=plan,N=n.point,T=t.point;
 const corner=(a,y)=>[a[0],y,a[1]];
 function part(a,b,c,d,f){
  const points=f?[a,b,c,d,f]:[a,b,c,d];
  blockFootprint(h.solids,points);
  h.quad(...[d,c,b,a].map(q=>corner(q,roof)),0x747779);
  if(f){
   const mid=[(d[0]+a[0])/2,(d[1]+a[1])/2];
   h.quad(...[f,d,mid,a].map(q=>corner(q,roof)),0x747779);
  }
 }
 part(p[0],p[1],p[2],p[3],p[7]);
 part(p[7],p[3],p[4],p[5],p[6]);
 // The north wall and the two-column lobby project beyond the older plan.
 const a=N(42.95,0),b=N(36.96,front),c=N(13.06,front),d=N(11.81,5.86),f=N(0,5.86);
 const j=T(11.55,0),k=T(11.55,5.45),l=T(0,5.45);
 part(p[1],a,b,N(0,front));
 part(N(0,front),c,d,f);
 part(p[0],j,k,l);
 const outline=[p[0],a,b,c,d,f,p[1],p[2],p[3],p[4],p[5],p[6],p[7],j,k,l];
 for(let i=0;i<outline.length;i++){
  const from=outline[i],to=outline[(i+1)%outline.length];
  const dx=from[0]-to[0],dz=from[1]-to[1],width=hypot(dx,dz);
  h.quad(corner(to,-.39),corner(from,-.39),corner(from,roof),corner(to,roof),
   white,e.painted,width/1.34,(roof+.39)/1.34,.92);
  h.at(...to,atan2(-dz,dx));
  h.box(width/2,roof-.077,0,width+.052,.134,.207,0x585d5b);
 }
}

// Use the neighborhood's sky and blind variations in the taller office panes.
function pane(h,u,y,v,w,ht,i){
 const a=i%3/3+.005,b=1-Math.floor(i/3)/2-.006;
 const p=(s,t)=>h.xyz(u+w*s,y+ht*t,v);
 h.quad(p(-.5,0),p(.5,0),p(.5,1),p(-.5,1),0xd4e5eb,roomKey,1,1,.927,
  [a,b-.488,a+.323,b-.488,a+.323,b,a,b]);
}

function sash(h,u,v,court=false){
 const {box,wall}=h;
 const y=5.54,w=court?1.65:1.38,ht=3.18;
 box(u,y,v+.024,w+.18,ht+.16,.16,0xd5d6d2);
 wall(u,y+.06,v+.114,w+.06,ht+.04,iron);
 pane(h,u,y+.091,v+.123,w,ht,[0,3,1,0][Math.floor(u)%4]);
 box(u,y+.103+(court?ht/2:.74),v+.14,w+.04,.064,.07,white);
 if(court)box(u,y+.063,v+.14,.062,ht+.03,.067,white);
 box(u,y-.057,v+.124,w+.31,.105,.318,white);
}

function marketName(sc,x,y,z,width){
 sc.sign('McCAFFREY’S',x,y+.341,z,width,1.49,null,'#93233a','700','Georgia');
 sc.sign('F O O D   M A R K E T S',x,y,z,width*.78,.691,null,'#28282c','700');
}

// Original, small-scale display behind the sidelights. The tour puts produce
// on the left of this doorway and flowers between it and the registers.
function produce(h){
 const key=h.canvas('Market produce',512,384,g=>{
  function rect(x,y,w,t,c){g.fillStyle=c;g.fillRect(x,y,w,t)}
  function oval(x,y,w,t,a,c){
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,t,a,0,2*PI);g.fill();
  }
  const fruit=['#ce533e','#cc8b39','#99a349','#e3b856','#973636','#c8bc51'];
  rect(0,0,512,384,'#3d3732');
  rect(0,0,512,88,'#242326');
  for(let i=0;i<3;i++){
   const y=182+76*i;
   rect(0,y-58,256,54,'#594334');
   for(let j=0;j<4;j++){
    const x=j*64;
    for(let k=0;k<9;k++){
     const u=x+13+19*(k%3),v=y-57+17*Math.floor(k/3);
     oval(u,v,10.7,11,k*.57,fruit[(i*3+j)%6]);
     oval(u-3,v-4,4,3,.92,'#fff4ca72');
    }
    rect(x,y-3,62,13,'#906543');
    rect(x+21,y-4,25,12,'#e1d3ad');
    rect(x+26,y,14,4,'#483b2e');
   }
  }
  for(let i=0;i<8;i++){
   const x=288+(i%4)*64,y=206+Math.floor(i/4)*111;
   rect(x-26,y-53,52,62,'#252c30');
   for(let j=0;j<11;j++){
    const a=2.4*j;
    oval(x+19*Math.sin(a),y-62+7*Math.cos(a),9,21,a,'#638046');
    oval(x+23*Math.sin(a),y-88+17*Math.cos(a),9,10,a,
     ['#ecd07d','#cd766c','#f6e9dd','#b97d99'][(i+j)%4]);
   }
  }
  for(const x of [34,170,289,420]){
   rect(x,38,61,6,'#fffadf');
   const glow=g.createRadialGradient(x+31,41,1,x+31,41,74);
   glow.addColorStop(0,'#ffdfa891');glow.addColorStop(1,'#ffdfa800');
   rect(x-45,0,149,122,glow);
  }
  const sky=g.createLinearGradient(0,0,0,384);
  sky.addColorStop(0,'#aabcc54b');sky.addColorStop(1,'#18212f65');
  rect(0,0,512,384,sky);
 });
 for(const s of [-1,1]){
  const u=s*1.751,a=s<0?.003:.503;
  const p=(x,y)=>h.xyz(u+x,y,.139);
  h.quad(p(-.566,.261),p(.566,.261),p(.566,3.162),p(-.566,3.162),
   0xffffff,key,1,1,1,[a,0,a+.494,0,a+.494,1,a,1]);
 }
}

// Four framed panes, a pair of sliding leaves in the middle and a
// transom. The shop jump faces their joint rather than a canopy post.
function sliders(h,e,northEntry=false){
 const {box,wall}=h;
 e.display(0,.137,.153,4.67,3.116,iron,[8,1],4,.128,iron);
 if(northEntry)produce(h);
 box(0,-.22,.15,4.74,.397,.352,silver);
 for(const s of [-1,1]){
  const u=s*.58;
  wall(u,.236,.245,1.155,2.197,iron);
  wall(u,.294,.262,1.042,2.067,0xb4cbcb,'glazing');
  box(u,1.027,.267,1.118,.085,.059,silver);
  wall(u,1.524,.27,.181,.136,0xf5bc4e);
 }
 box(0,2.428,.225,4.71,.155,.198,iron);
 box(0,2.465,.341,.273,.067,.125,0x121615);
}

function portal(h,e,sc,n){
 const {box,wall}=h;
 n.move(door,front);
 sliders(h,e,true);
 box(0,3.205,.056,4.785,3.951,.091,iron);
 for(let i=-1;i<=1;i++){
  pane(h,i*1.57,3.286,.113,1.482,3.768,0);
  box(i*1.57,5.459,.14,1.525,.105,.136,iron);
 }
 for(const sign of [-1,1]){
  box(sign*2.594,-.12,.866,.46,10.56,1.772,white);
  for(let j=0;j<5;j++)box(sign*(2.398+j*.098),-.08,1.788,.053,10.459,.096,0xe5e5df);
 }
 box(0,7.152,.852,5.78,3.296,1.924,white);
 box(0,10.393,.876,5.91,.1,1.992,silver);
 marketName(sc,0,7.914,1.829,5.046);
 for(let i=0;i<8;i++){
  box(-2.09+i*.597,7.042,1.574,.139,.136,.208,iron);
  h.floor(-2.09+i*.597,7.038,1.574,.103,-.13,0xffedc3);
 }
 n.move(0,front);
 // The planks stop at the upper sills. The six windows form three groups.
 box(27.95,-.32,.016,17.86,5.799,.112,0x3b3029);
 const timber=[0x715441,0x785945,0x7e604c,0x6c5043,0x886651];
 for(let j=0;j<33;j++)wall(27.95,-.127+j*.169,.083,17.86,.157,timber[(j*3)%5]);
 for(const u of [20.88,23.31,26.48,28.94,31.4,34.83])sash(h,u,0);
 for(const u of [24.91,33.12])box(u,5.459,.057,.327,4.96,.322,white,e.painted,1.34);
 e.door(21.97,.147,.159,1.269,2.47,iron,'glazing',.91);
 for(const [j,x] of [26.41,29,31.58].entries()){
  box(x,.924,.233,2.053,2.013,.155,iron);
  pane(h,x,1.011,.325,1.918,1.85,[3,0,1][j]);
 }
 n.move(0,5.86);
 sash(h,10.2,0);
 for(const u of [2.56,6.9,11.47])box(u,-.25,.117,.333,10.685,.289,white,e.painted,1.34);
 // Silver fascia, dark underside and slim white posts in front of the glass.
 n.move();
 box(20.07,3.407,6.74,26.26,.203,3.949,silver);
 box(20.07,3.569,8.704,26.325,.068,.103,white);
 h.floor(20.07,3.397,6.736,26.21,-3.957,0x3d4141);
 for(const u of [7.24,13.32,18.51,23.50,28.05,32.65]){
  box(u,-.239,8.24,.215,3.651,.216,white);
  box(u,.019,8.24,.248,.387,.249,silver);
  h.trunks.push([...n.point(u,8.24),.168]);
 }
 for(let j=0;j<13;j++)h.floor(7.75+j*2.032,3.384,7.53,.229,-.193,0xffefcf);
}

function carts(h,m,x,z,count){
 const {box,wall}=h;
 const width=.438*(count-1)+.89;
 m.move(x,z);
 h.shadow(0,.17,0,width+.57,1.12);
 for(let i=0;i<count;i++){
  const u=(i-(count-1)/2)*.438;
  // Nested side panels, rising at the handle end.
  box(u,.551,0,.412,.341,.555,0x454d4e);
  box(u,.873,0,.454,.046,.601,silver);
  box(u-.194,.323,.283,.036,.717,.042,iron);
  box(u-.194,.997,0,.057,.052,.623,iron);
  for(let j=0;j<3;j++)wall(u,.601+.091*j,.284,.414,.017,0x99a2a0);
  box(u-.194,.169,.245,.113,.146,.078,iron);
  h.trunks.push([...m.point(x+u,z),.357]);
 }
 box(0,.294,0,width-.24,.055,.495,silver);
 box((width-.6)/2,.563,0,.418,.309,.537,0x495252);
 for(const side of [-1,1]){
  box(width/2-.133,.254,side*.186,.056,.334,.049,silver);
  box(width/2-.133,.165,side*.186,.15,.122,.084,iron);
  box(width/2-.336,.873,side*.263,.426,.054,.057,iron);
 }
}

function northApron(h,e,n,w){
 // Continue the asphalt at the existing lot edge. Do not open the loading
 // road beyond the corner. The crosswalk and the finder line up with the gap
 // between the two rows of carts and the gap in the low curb.
 w.deck(...lot,-171.5,-136.5,-104.96,-54,.052,road,'asphalt',true,.28,.64);
 w.deck(...lot,-151,-77,-56,-30,.053,road,'asphalt',true,.28,.64);
 w.deck(...lot,-152.24,-137,-105,-60,.143,paving,'concrete',true,.178,.42);
 const {floor,box}=h;
 const m=anchor(h,...lot);
 for(const [a,b] of [[-105,-89.46],[-86.28,-60]]){
  box(-152.171,.039,(a+b)/2,.163,.116,b-a,0xcac6ba);
 }
 floor(-152.69,.079,-82.48,.194,45.1,0x399dc4);
 for(let i=0;i<10;i++)floor(-152.85-i*.909,.086,-87.86,.424,2.93,0xfffcef);
 // Stalls opposite the entrance. Leave the striped aisle itself empty.
 for(let i=0;i<=14;i++)floor(-165.25,.07,-103.19+2.86*i,5.71,.105,0xe5e3d2);
 floor(-168.13,.07,-83.17,.101,40.15,0xe5e3d2);
 for(const z of [-90.31,-84.61]){
  floor(-165.05,.072,z,4.59,2.153,0x396d97);
  for(const dx of [-.519,0,.519])floor(-165.024+dx,.077,z,.149,1.903,0xf2efe4);
 }
 for(const [i,z] of [-101.76,-96.04,-73.16,-70.3,-64.58].entries()){
  const [x,zWorld]=m.point(-165.19,z);
  h.models.push([i%2?'sedan':'estate',x,.057,zWorld,lot[2]+PI/2,
   [0xafb7b9,0x444c5a,0x744543,0xe3e2dc,0x647b79][i]]);
  h.shadow(-165.19,.082,z,4.93,2.61);
  h.trunks.push([x,zWorld,1.27,lot[2]+PI/2]);
 }
 carts(h,n,9.61,6.347,8);
 carts(h,n,34.32,5.85,7);
 n.move();
 // Long bed between the third and fifth columns, outside the covered walk.
 box(23.31,.137,9.427,9.39,.364,1.07,0xb6ab97,'concrete',1.96);
 floor(23.31,.506,9.427,9.16,.921,0x574439);
 for(let i=0;i<12;i++){
  const u=19.179+i*.751;
  h.plant(...n.point(u,9.427),.765,.416,i%2?0x8a9a57:0x6d8749,7);
  h.trunks.push([...n.point(u,9.427),.606]);
 }
 h.trunks.push([...n.point(18.729,8.926),.37]);
 for(const u of [12.42,19.54,24.75]){
  const p=n.point(u,5.684+(u<13?.757:0));
  e.planter(...p,.422,.144);
  h.trunks.push([...p,.38]);
 }
 const bench=n.point(40.81,8.56);
 h.models.push(['bench',bench[0],.146,bench[1],north[2]+PI,iron]);
 for(const dx of [-.61,0,.61])h.trunks.push([...n.point(40.81+dx,8.56),.369]);
}

function lobby(h,e,sc,t){
 const {box,wall}=h;
 t.move(0,0,-PI/2);
 box(2.72,-.22,.035,4.34,3.941,.139,iron);
 for(const u of [2.165,3.277])e.door(u,.154,.124,1.022,2.443,iron,'glazing',.906);
 for(const u of [1.11,4.332])wall(u,.264,.147,.886,2.317,0x9eafb6,'glazing');
 for(const u of [1.365,2.722,4.078])wall(u,2.728,.155,1.273,.802,0x77868e,'lite');
 box(2.723,3.617,1.841,5.423,.259,3.877,white);
 box(2.723,3.844,1.899,5.544,.064,3.973,iron);
 for(const u of [.71,4.787]){
  h.pole(u,-.248,3.353,.151,3.898,white);
  h.trunks.push([...t.point(-3.353,u),.174]);
  sash(h,u,.04);
 }
 box(2.723,6.338,.151,2.184,1.832,.344,iron);
 sc.sign('PRINCETON|BALLET SCHOOL',2.723,6.496,.336,2.044,1.513,null,'#f9f7f0','500','Georgia');
 // The drop-off is distinct from the food market's north doors.
 t.move(0,5.45);
 // The stair reads as a full-height teal grid from the Valley entrance.
 box(2.61,-.3,.12,4.882,10.584,.248,white);
 for(let j=0;j<5;j++)for(let i=0;i<2;i++){
  const x=1.463+i*2.288,y=.266+j*1.862;
  wall(x,y,.251,2.17,1.739,j%2?0x539194:0x52858b,'lite');
  wall(x,y+.058,.264,2.156,.272,j%2?0x538182:0x436f7a,'lite');
  const edge=j%2?1:-1;
  const q=(s,t)=>h.xyz(x+1.061*s*edge,y+t,.277);
  h.quad(q(-1,.292),q(1,1.32),q(1,1.472),q(-1,.444),0x6a9393,'lite');
 }
 box(4.212,9.629,.211,8.425,.736,.731,green);
 for(const x of [6.088,7.245])e.door(x,.273,.142,1.066,2.351,iron,'glazing',.858);
 box(6.633,2.959,1.146,3.374,.282,2.436,green);
 box(6.633,3.217,1.151,3.45,.067,2.489,silver);
 box(9.137,-.211,.228,1.56,10.66,.79,white,stone,3.32);
 for(const y of [3.345,6.755])box(9.137,y,.239,1.604,.294,.824,0x596061);
 t.move();
 for(const x of [13.41,15.69,17.97,21.51,23.79,26.07])sash(h,x,0,true);
}

// West of the return, C-01 places the walk between the retaining wall and
// the drive. At the south end it turns under the flat canopy toward F.
function westApron(h,e,w,t){
 // Round the curb from the long lot line into the drop-off. The asphalt
 // already supports this part of the walk, including the connector to F.
 const bend=[[-152.24,-60],[-151.97,-57.92],[-151.33,-56.18],[-150.28,-54.71],
  [-146.83,-51.13],[-145.68,-49.22],[-145.03,-46.88],[-144.98,-39.1],
  [-144.34,-36.85],[-143.11,-34.89],[-140.37,-32.21],[-136.79,-30.76],[-134,-30.31]];
 const curb=anchor(h,...lot);
 for(let j=1;j<bend.length;j++){
  const [a,b]=bend[j-1],[x,z]=bend[j],length=hypot(x-a,z-b);
  curb.move();
  e.paving([a,.143,b],[x,.143,z],[-132,.143,z],[-132,.143,b],
   paving,'concrete',length/1.919,(-132-(x+a)/2)/1.919);
  curb.move((a+x)/2,(b+z)/2,atan2(b-z,x-a));
  h.box(0,.043,0,length+.047,.114,.163,0xcac6ba);
 }
 w.deck(...lot,-132,-110.99,-38.61,-30.31,.145,paving,'concrete',false);
 w.deck(...lot,-111,-75.46,-35.8,-28.4,.142,paving,'concrete',false);
 w.deck(...lot,-130.14,-111.21,-47.88,-38.2,.114,0x87a46a,'grass',false);
 const m=anchor(h,...west);
 // The narrow end of the kiosk faces the parking lot. Leave both sides open.
 for(const side of [-1,1]){
  m.move(19.86,4.08,side*PI/2);
  if(side<0){
   h.box(0,.14,0,2.612,2.127,1.391,iron);
   h.box(0,2.251,0,2.963,.098,1.744,silver);
  }
  h.wall(0,.553,.708,2.355,1.592,0xd0c8ae);
  for(let i=0;i<4;i++)h.wall(0,.781+i*.318,.722,1.961,.058,0x606960);
 }
 for(const v of [3.326,4.08,4.834])h.trunks.push([...m.point(19.86,v),.79]);
 // Clipped beds follow the blank first storey. Low retaining walls
 // stop short of the entrances on the two projecting corners.
 for(const [a,l,r,z,ht] of [[t,9.98,11.58,5.964,.73],[t,11.9,26.96,.817,.972],
  [m,.68,16.91,.796,.818],[anchor(h,...north),43.61,55.71,1.47,.927]]){
  a.move();
  const width=r-l,x=(l+r)/2;
  h.box(x,.043,z,width,.362,1.22,0xc3bcaf,'concrete',1.89);
  h.box(x,.384,z,width-.18,ht,.961,0xa4bc76,hedgeLeaves,1.064);
  for(let u=l+.511;u<r;u+=1.097)h.trunks.push([...a.point(u,z),.638]);
 }
 for(const [x,z] of [[1175.23,-1312.81],[1153.07,-1304.91],[1153.54,-1274.93]]){
  h.at(x,z);
  h.floor(0,.174,0,1.339,1.571,0x836d53,'concrete');
  h.tree(x,z,5.657,.833,0x7f9b4c);
  h.trunks.push([x,z,.331]);
 }
}

function truss(h,x0,x1){
 const {box,quad,xyz}=h;
 const center=(x0+x1)/2,width=x1-x0;
 const eave=3.309,ridge=4.104;
 for(const x of [x0,x1]){
  const p=(u,y,z)=>xyz(u,y,z);
  const tint=x===x0?0x9d4f39:0x874733;
  quad(p(x,eave,3.634),p(center,ridge,3.634),p(center,ridge,.015),p(x,eave,.015),tint);
  // Narrow diagonal members show daylight through the open triangular end.
  const bar=(a,b,y,t)=>{
   const q=(u,v)=>p(u,v,3.692);
   quad(q(a,y),q(b,t),q(b,t+.089),q(a,y+.089),white);
  };
  bar(x,center,eave,ridge);
  bar(center,(center+x)/2,eave,(ridge+eave)/2);
 }
 box(center,eave-.106,3.646,width+.052,.165,.129,white);
 box(center,eave,3.636,.072,ridge-eave+.04,.133,white);
 box(x0,eave-.064,1.813,.119,.159,3.636,white);
}

function courtEntrance(h,e,sc,m){
 const {box,wall,pole}=h;
 m.move();
 // Horizontal courses turn the corner under the canopy.
 for(let j=0;j<10;j++)wall(12.06,-.12+j*.484,.027,24.1,.474,j%2?0xdeddd7:0xcececb,e.painted,12,1);
 for(const x of [1.85,4.52,7.19,9.86,12.53,15.2])sash(h,x,0,true);
 m.move(19.72);
 sliders(h,e);
 box(0,3.223,.073,4.685,1.479,.159,iron);
 for(let k=-1;k<=1;k++)wall(k*1.54,3.272,.161,1.472,1.297,0x606e71,'lite');
 m.move();
 const posts=[4.65,10.76,16.52,22.992];
 for(const [i,x] of posts.entries()){
  pole(x,-.19,3.214,.096,3.559,white);
  h.trunks.push([...m.point(x,3.214),.111]);
  if(i)truss(h,posts[i-1],x);
 }
 box(posts.at(-1),3.245,1.813,.119,.159,3.636,white);
 box(19.72,3.543,3.803,5.795,2.034,.204,white);
 box(19.72,5.548,3.8,5.856,.054,.249,silver);
 marketName(sc,19.72,3.657,3.925,5.034);
 pole(19.72,2.974,1.689,.017,.98,iron);
 pole(19.72,2.72,1.689,.197,.262,0xffbb4f,.098,10);
 h.floor(19.72,2.701,1.689,.226,-.226,0xffeeb5);
}

function returns(h,e,d,t){
 const {box,wall,pole}=h;
 const ramp=anchor(h,...inside);
 // A flat white canopy meets the truss and wraps back toward the lot.
 for(const [m,a,b,posts] of [
  [ramp,-4.36,14.96,[-3.43,5.89,11.76]],
  [anchor(h,...south),-.57,23.832,[.38,7.52,11.95,16.26,21.68]]
 ]){
  m.move();
  const x=(a+b)/2;
  box(x,3.192,2.146,b-a,.228,4.386,white);
  box(x,3.394,2.146,b-a+.147,.076,4.516,silver);
  for(const u of posts){
   pole(u,-.19,3.945,.117,3.469,white);
   h.trunks.push([...m.point(u,3.945),.143]);
   h.floor(u,3.18,2.753,.745,-.211,0xffeed8);
  }
 }
 ramp.move();
 for(const x of [2.27,5.18,8.09,11])sash(h,x,0,true);
 e.door(5.956,.135,.122,1.13,2.261,iron);
 t.move();
 for(const x of [2.83,5.51,10.72,13.4,17.76,20.44])sash(h,x,0,true);
 for(const x of [2.35,7.52,11.95,16.26,21.68])box(x,-.19,.229,.293,3.413,.641,white);
 for(const x of [4.94,14.11,18.94])wall(x,1.147,.053,3.16,1.654,0x798a8e,'glazing');
 e.door(9.711,.16,.133,1.124,2.335,iron);
 h.at(...west);
 for(const x of [2.47,4.89,7.31,12.31,14.73,17.15,20.84,23.15,25.46,27.77])sash(h,x,0,true);
 for(const x of [1.04,9.63,18.9,29.37])box(x,-.16,.031,.284,10.559,.357,white,e.painted,1.34);
 e.door(27.592,.273,.129,1.081,2.288,iron);
 // The green gable faces the lot. Its east end overlaps the flat canopy.
 const m=anchor(h,...west);
 m.move(30.76,0,-PI/2);
 d.seamRoof(2.61,4.12,5.74,8.24,3.417,1.134,green,green,'base');
 m.move();
 box(30.76,3.138,2.68,8.39,.213,5.611,white);
 for(const u of [27.13,34.28]){
  pole(u,-.132,4.973,.097,3.41,white);
  h.trunks.push([...m.point(u,4.973),.117]);
 }
}

function courtApron(h,m,w){
 // Stay on the garden side of B. The last strip carries the covered route
 // past the narrow corner without opening the loading apron behind it.
 w.deck(...court,-.8,28.91,-.7,6.41,.149,paving,'concrete',true,.18,.33);
 w.deck(...inside,-4.94,15.96,-.63,6.229,.153,paving,'concrete',true,.18,.36);
 w.deck(...south,-4.673,23.9,-.8,4.763,.151,paving,'concrete',true,.18,.39);
 w.deck(...court,1.22,22.56,5.82,21.56,.109,0x92ab66,'grass',true,.137,.41);
 w.ribbon([[1191.22,-1247.29],[1201.65,-1257.28],[1210.52,-1266.08]],
  3.36,.156,paving,'concrete',true,.119);
 carts(h,m,13.576,.961,9);
 carts(h,m,7.325,.946,7);
 m.move();
 h.pole(22.525,.151,1.135,.351,.784,iron,.371,12);
 h.pole(22.525,.925,1.135,.381,.067,silver,.373,12);
 h.trunks.push([...m.point(22.525,1.135),.387]);
 // Two seats look into the garden along its diagonal path.
 const seat=anchor(h,1201.9,-1251.1,.705);
 for(const u of [0,6.56]){
  const [x,z]=seat.point(u,0);
  h.models.push(['bench',x,.155,z,.705,iron]);
  for(const dx of [-.61,0,.61])h.trunks.push([...seat.point(u+dx,0),.371]);
  seat.move(u);
  h.floor(0,.149,0,2.754,1.463,0xc1ad92,'concrete');
 }
 for(const [x,z] of [[1194.8,-1255.46],[1199.63,-1261.192],[1205.76,-1258.11]]){
  h.at(x,z,.705);
  h.floor(0,.131,0,2.292,2.591,0xa19075,'concrete');
  h.tree(x,z,6.11,.731,0x7f9654);
  h.trunks.push([x,z,.396]);
 }
}

export function mccaffreys(h,e,d,sc,w){
 const n=anchor(h,...north),t=anchor(h,...turn),m=anchor(h,...court);
 northApron(h,e,n,w);
 westApron(h,e,w,t);
 courtApron(h,m,w);
 h.level(1194.3,-1284.8,()=>{
  shell(h,e,n,t);
  portal(h,e,sc,n);
  lobby(h,e,sc,t);
  courtEntrance(h,e,sc,m);
  returns(h,e,d,anchor(h,...south));
 });
 shoppingFronts(h,e,sc).find(n,north[2],'McCaffrey’s Market',door,front,0,25.68,17.21,-1.181,.183);
 h.at();
}
