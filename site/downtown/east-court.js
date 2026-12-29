// Princeton Shopping Center, Buildings B and C. See evidence/shopping-center-east.md.
// The western edge of each roof is the datum. +u runs south and +v points
// into the garden. The glazed wall is behind the edge of the covered walk.
import {anchor} from './east-houses.js';
import {block,shoppingFronts} from './east-arcade.js';
import {courtDisplays} from './east-court-glass.js';

const {PI,sin,cos}=Math;
const B=[1211.94,-1268.07,-1.2785], C=[1235.32,-1184.31,-1.4095];
const lengthB=76.6,lengthC=121.35,backB=-44.1,backC=-43.45;
const front=-4.8,reach=-front-.14,cut=5.25;
const iron=0x2f3434,aluminum=0x89928e,paving=0xddd6ca;
const script={font:'Georgia',weight:'italic 600'};

// The sign and entrance can be far apart, particularly at the two largest
// shops. Set the camera relative to the door and include the sign in frame.
function courtShops(m,angle,shops){
 return (name,sign,u,width,options={},door=u,distance=10.3,along=0,pitch=.176)=>{
  shops.letters(sign,u,-front,width,options);
  shops.find(m,angle,name,door,front,0,width,distance,along,pitch);
 };
}

function northFront(h,m,shops,art){
 const {bay,door,glass,fascia}=shops;
 const tenant=courtShops(m,B[2],shops);
 m.move(0,front);
 fascia(0,lengthB,reach);
 // Concord Pet and Kids United have double doors. The second pair is
 // unusually close to the joint between the shops.
 bay(.19,12.28,art.pets,.49,{double:true,sill:.094});
 tenant('Concord Pet Foods & Supplies','Concord Pet Foods & Supplies',6.26,12.09,
  {weight:'500',labelWidth:6.86},6.11,9.93,1.65,.186);
 bay(12.28,21.424,art.soccer,.312,{double:true,sill:.111});
 tenant('Kids United','KIDS UNITED',15.24,9.144,{labelWidth:3.22},15.133);
 // A solid panel with irregular inset lights breaks the glass line here.
 for(const [x,y,w,t] of [[21.99,2.29,.43,.81],[23.16,2.31,.68,.58],
   [24.42,2.42,.56,.55],[22.98,1.49,1.67,.44],[24.81,1.88,.25,.32],
   [22.62,.58,.71,.45],[23.68,.38,.34,.93],[24.66,.91,.4,.48]]){
  h.box(x,y,.022,w+.076,t+.074,.082,aluminum);
  h.wall(x,y+.032,.07,w,t,0xc2d0cd,'lite');
 }
 glass(25.44,29.01,2,3.23,.119);
 door(29.62,false,3.23);
 glass(30.24,31.92,2,3.23,.119);
 tenant('Metropolis Spa Salon','METROPOLIS spa salon',27.55,10.63,
  {font:'Georgia',weight:'500',labelWidth:5.41},29.62,10.3,-1.26);
 // A continuous high transom links the workshop to the former suite 140.
 // The leasing plan now draws this as one large unit numbered 130.
 bay(32.08,41.84,'frames',.868,{sill:.11});
 bay(41.84,49.36,'workshop',.629,{sill:.11});
 bay(49.36,58.44,'frames',.49,{double:true,sill:.11});
 tenant('Princeton Makes','PRINCETON MAKES',37.44,26.36,
  {weight:'900',labelWidth:3.42},40.55,10.35,.37);
 bay(58.44,64.81,art.pottery,.43);
 tenant('Color Me Mine','Color Me Mine',60.68,6.37,{...script,labelWidth:2.86},61.18);
 bay(64.81,70.504,art.lacrosse,.503,{double:true});
 tenant('Lacrosse Unlimited','LACROSSE|UNLIMITED',67.68,5.69,{weight:'900',labelWidth:2.31});
 bay(70.504,lengthB-.17,'reception',.412,{double:true});
 tenant('Tranquility Den','Tranquility Den',73.8,6.096,{...script,labelWidth:3.12},72.94);
}

// Simplified overhead doors, seen obliquely beyond the two corner shops.
function overhead(h,l,r){
 const center=(l+r)/2;
 h.box(center,-.05,.033,r-l,3.36,.085,0x797f7a);
 const n=Math.ceil((r-l)/1.96);
 for(let j=0;j<5;j++)for(let i=0;i<n;i++){
  const w=(r-l-.1)/n;
  h.wall(l+.05+(i+.5)*w,.171+j*.611,.083,w-.046,.575,0xd9d6cf);
 }
}

function northReturns(h,m,shops){
 const {bay,glass,door,fascia,letters}=shops;
 m.move(0,backB,-PI/2);
 fascia(-.13,-backB);
 glass(.27,3.46,0,3.24,.12);
 overhead(h,3.61,front-backB-.36);
 // The south face looks across the planted walk to Blue Bears.
 m.move(lengthB,front,PI/2);
 fascia(front,-backB+front+.19,1.55,true);
 glass(2.02,7.48,'reception',2.63,.12);
 door(9.91,false,2.72);
 overhead(h,11.64,18.86);
 door(19.74,true,2.77);
 door(24.12,false,2.66);
 overhead(h,26.39,31.75);
 glass(31.78,35.18,'frames',2.74,.19);
 // East loading apron. A few small windows, with a continuous band
 // above them even where there is no public entrance.
 m.move(lengthB,backB,PI);
 fascia(0,lengthB,1.38,true);
 letters('Tranquility Den',2.49,.16,5.8,{...script,labelWidth:2.55});
 letters('LACROSSE|UNLIMITED',6.44,.16,4.8,{weight:'900',labelWidth:1.87});
 letters('Color Me Mine',10.49,.16,5.55,{...script,labelWidth:1.99});
 for(const u of [2.9,4.87,7.18,12.82,14.99,17.24,19.5,21.75,24.03])
  glass(u-.5,u+.5,'reception',2.71,.72);
 for(const u of [1.15,9.86,27.43,44.38,46.88,54.21,58.02])
  door(u,false,2.64);
 glass(28.38,30.2,'frames',2.24,1.01);
 bay(34.13,38.08,'workshop',.48,{double:true,head:2.74});
 overhead(h,39.86,41.78);
 letters('METROPOLIS spa salon',48,.16,9.3,{font:'Georgia',weight:'500',labelWidth:5.11});
 letters('KIDS UNITED',54.4,.16,5.72,{labelWidth:3.04});
 bay(60.1,64.49,0,.41,{double:true,head:2.72});
 bay(67.08,73.49,0,.21,{double:true,head:2.72});
 letters('Concord Pet Foods & Supplies',68.43,.16,11.67,{weight:'500',labelWidth:6.29});
}


// The long blank panel between the former mattress shop and Ace is a
// painted wall. This original garden illustration gives the blind bay a
// different scale from the glass on either side. See the field note.
function gardenPanel(h,a,b){
 const garden=h.canvas('Shopping Center flower bed',1280,320,c=>{
  c.fillStyle='#e8e7d7';c.fillRect(0,0,1280,320);
  function oval(x,y,w,t,theta,fill){
   c.fillStyle=fill;c.beginPath();c.ellipse(x,y,w,t,theta,0,PI*2);c.fill();
  }
  const petals=['#af4745','#eea940','#9d5875','#de7066','#fff5d4'];
  const foliage=['#31635b','#628859','#8eaa6d','#367676'];
  for(let j=0;j<26;j++){
   const x=18+j*51,y=161+93*sin(j*2.37),bend=53*cos(j*.87);
   c.lineWidth=6;c.strokeStyle=foliage[j%4];c.beginPath();c.moveTo(x+bend,334);
   c.quadraticCurveTo(x-34,y+75,x,y);c.stroke();
   for(const s of [-1,1]){
    oval(x+s*29-6,y+83+s*8,37,14,s*.67,foliage[(j+1)%4]);
    oval(x+bend*.25+s*29-8,y+144+s*8,39,17,s*.7,foliage[(j+2)%4]);
   }
   const radius=19+6*cos(j*1.9);
   for(let i=0;i<7;i++){
    const theta=PI*2*i/7+j;
    oval(x+radius*cos(theta),y+radius*sin(theta),radius*1.07,radius*.57,theta,petals[j%5]);
   }
   oval(x,y,13,13,0,j%3?'#643e3f':'#e9ae52');
  }
 });
 const x=(a+b)/2;
 h.box(x,.17,.031,b-a,3.106,.083,aluminum);
 h.wall(x,.247,.079,b-a-.145,2.951,0xffffff,garden);
}

function southFront(h,m,shops,art){
 const {bay,door,glass,fascia}=shops;
 const tenant=courtShops(m,C[2],shops);
 m.move(0,front);
 fascia(0,lengthC,reach);
 glass(cut+.11,14.08,'reception',3.129,.134);
 tenant('Innovative Physical Therapy','INNOVATIVE PHYSICAL THERAPY',10.42,14.08,
  {weight:'500',labelWidth:6.73},8.62,10.33,-1.22);
 // Bridge the missing wedge above the chamfer. The wall collision
 // follows the diagonal doors, while the two fascias meet at 90 degrees.
 h.box(cut/2,3.391,-cut/2,cut,1.766,cut,0xe1ddd4);
 h.box(1.54,3.335,-1.53,.76,.048,.165,aluminum);
 h.floor(1.54,3.329,-1.53,.698,-.134,0xfff2cb);
 m.move(0,front-cut,-PI/4);
 bay(1.61,cut*Math.SQRT2-1.61,'reception',.5,{double:true,head:2.78});
 m.move(0,front);
 glass(14.27,19.89,art.gym,3.13,.094);
 bay(20.23,28.89,art.gym,.502,{double:true,head:3.13,sill:.094});
 tenant('Princeton Family Adventure Center','PRINCETON FAMILY|ADVENTURE CENTER',24.63,15.91,
  {ink:'#2f4d60',labelWidth:4.24},24.59);
 // Suite 230 spans most of the middle third. Keep the single leaf,
 // mural panel and lettering toward its north end. The extent of the
 // shop windows beyond the panel is estimated.
 door(29.76,false,2.86);
 gardenPanel(h,31.43,44.72);
 bay(45.02,53.58,art.tools,.251,{double:true,sill:.354});
 glass(54.35,62.28,art.paint,2.79,.71);
 glass(63.41,71.82,art.tools,2.79,.71);
 tenant('Costello’s Ace Hardware','ACE Hardware',38.82,43.21,
  {weight:'900',ink:'#ad3333',labelWidth:3.72},47.17,10.83,-11.95,.152);
 // Smaller bays at the south end. The zoning report gives 17 and
 // 34 feet for Mathnasium and Pizza Star on this side.
 door(73.85,false,2.72);
 glass(75.07,77.36,'reception',3.14,.51);
 glass(79.24,84.84,'reception',3.14,.49);
 glass(85.07,90.67,'reception',3.14,.49);
 tenant('Princeton Nassau Pediatrics','Princeton Nassau|PEDIATRICS',76.32,17.84,
  {font:'Georgia',ink:'#37604d',labelWidth:3.11},73.85,10.44,1.23);
 glass(90.98,94.67,'studio',3.19,.103,true);
 bay(95.18,100.11,'studio',.86,{sill:.104});
 tenant('Form By Two','FORM BY TWO',97.61,9.41,{weight:'500',labelWidth:3.62},99.43);
 // The Toobydoo store locator directs visitors to 520 across the
 // garden. Preserve the smaller 263 bay without a second finder pin.
 bay(100.17,104.56,'clothes',.157,{sill:.113});
 // C-01 marks a cash machine near the solid pier before Mathnasium.
 h.box(105.22,.173,.084,.86,1.94,.236,iron);
 h.wall(105.22,1.31,.211,.592,.449,0x87adae);
 h.box(105.22,1.029,.261,.693,.075,.218,aluminum);
 h.wall(105.22,.704,.217,.45,.071,0xa3aca8);
 bay(105.805,110.987,art.math,.141,{sill:.113});
 tenant('Mathnasium','MATHNASIUM',108.66,5.182,{weight:'500',labelWidth:3.18},106.54);
 bay(110.987,lengthC-.13,[10,11],.881,{double:true,sill:.102});
 tenant('Princeton Pizza Star','PRINCETON|PIZZA STAR',117.06,10.363,
  {font:'Georgia',weight:'900',labelWidth:3.487},119.08,10.34,-1.77);
}

function southReturns(h,m,shops,art){
 const {bay,glass,door,fascia,letters}=shops;
 // Blue Bears and the other face of suite 200 look north into the
 // passage. The fascia bridges the cut corner over the glass doors.
 m.move(0,backC,-PI/2);
 fascia(-.14,-backC);
 bay(.56,5.37,[3,6],.5,{head:2.65,double:true});
 overhead(h,6.67,8.47);
 door(9.98,false,2.73);
 bay(11.04,18.87,[6,11],.62,{head:2.78,double:true});
 letters('THE BLUE BEARS',3.09,.14,6.16,{ink:'#3d677c',labelWidth:4.08});
 overhead(h,19.39,26.31);
 glass(27.09,32.15,'reception',2.73,.65);
 letters('INNOVATIVE PHYSICAL THERAPY',27.44,.14,13.42,{weight:'500',labelWidth:6.73});
 // The pizza shop wraps the near corner, followed by the laundry,
 // cleaners and two raised take-away windows at the far end.
 m.move(lengthC,front,PI/2);
 const depth=front-backC,ice=depth-6.706;
 fascia(front,depth+.12,1.44,true);
 bay(.16,15.53,[10,11],.84,{head:2.76,sill:.116});
 letters('PRINCETON|PIZZA STAR',13.09,.16,15.36,{font:'Georgia',weight:'900',labelWidth:3.487});
 bay(18.39,25.77,art.laundry,.86,{head:2.76,sill:.111});
 letters('LAUNDROMAT|OF PRINCETON',24.06,.16,6.3,{labelWidth:3.03});
 bay(25.77,ice,'clothes',.456,{head:2.76,sill:.155});
 letters('Signature|Cleaners',29.36,.16,5.53,{...script,ink:'#814345',labelWidth:2.28});
 letters('Rita’s',35.21,.16,6.706,{font:'Georgia',weight:'900',labelWidth:1.87});
 for(const u of [ice+1.55,depth-1.53]){
  glass(u-1.116,u+1.116,8,2.579,1.087);
  h.box(u,1.14,.193,2.34,.078,.48,aluminum);
 }
 m.move(lengthC,backC,PI);
 fascia(0,lengthC,1.43,true);
 bay(.21,5.08,8,.86,{head:2.75});
 letters('Rita’s',4.34,.16,6.76,{font:'Georgia',weight:'900',labelWidth:1.87});
 overhead(h,5.56,9.52);
 for(const u of [12.8,14.21,17.87,93.68,105.31])door(u,false,2.69);
 bay(20.37,29.87,'studio',.78,{double:true,head:2.78});
 for(const u of [32.91,37.32,43.98,47.01])glass(u-1.47,u+1.47,'reception',2.78,.804);
 door(41.31,true,2.76);
 letters('Princeton Nassau|PEDIATRICS',41.31,.16,9.21,{font:'Georgia',ink:'#37604d',labelWidth:3.11});
 bay(55.61,60.93,art.tools,.36,{double:true,head:2.78});
 for(const [a,b] of [[49.26,55.42],[61.21,63.04],[68.27,72.43],[74.33,76.36],
  [78.03,80.12],[82.41,88.03],[108.12,115.81]])overhead(h,a,b);
 letters('ACE Hardware',70.42,.16,24.17,{weight:'900',ink:'#ad3333',labelWidth:3.72});
 bay(89.47,93.07,art.paint,.51,{double:true,head:2.73});
 letters('SHERWIN-WILLIAMS',91.33,.16,9.47,{ink:'#244e72',labelWidth:4.17});
 glass(115.97,120.41,6,2.63,.581);
 letters('THE BLUE BEARS',118.27,.16,5.87,{ink:'#3d677c',labelWidth:4.08});
}


// Seat locations come from C-01. Keep a clear lane on each side of
// the bench line and model the whole seat in the collision map.
function courtSeats(h,m,angle,positions){
 for(const u of positions){
  const [x,z]=m.point(u,-.68);
  h.models.push(['bench',x,.153,z,angle,iron]);
  for(const d of [-.61,0,.61])h.trunks.push([...m.point(u+d,-.68),.353]);
 }
}

function passage(h,w,m){
 // The space widens toward the delivery road. Show both sides of the
 // planted island. The service end remains beyond the walking boundary.
 w.deck(...C,-17.16,5.6,-44.37,-5.47,.147,paving,'concrete',false);
 w.deck(...C,-11.68,5.6,-5.62,3.24,.149,paving,'concrete',true,.22,.37);
 m.move();
 const corners=[[-7.93,-5.83],[-3.44,-5.83],[-3.44,-42.45],[-12.67,-42.45]];
 const p=([u,v])=>h.xyz(u,.177,v);
 h.quad(...corners.map(p),0x809052,'grass',2.5,12);
 for(let i=0;i<4;i++){
  const [u,v]=corners[i],[s,t]=corners[(i+1)%4];
  m.move((u+s)/2,(t+v)/2,Math.atan2(v-t,s-u));
  h.box(0,.094,0,Math.hypot(s-u,t-v),.123,.157,aluminum);
 }
 for(const [i,v] of [-8.6,-19.43,-25.14,-39.56].entries()){
  const u=i%2?-7.19:-5.94,[x,z]=m.point(u,v);
  h.tree(x,z,6.54+sin(v)*.82,.735,i%2?0x6b8648:0x739251);
  h.trunks.push([x,z,.378]);
  for(let j=0;j<8;j++){
   const t=j*PI/4;
   h.plant(...m.point(u+1.19*cos(t),v+1.11*sin(t)),.42,.541,j%2?0x91a965:0x5b7449,7);
  }
 }
 // Two banks of bicycle stands and a pair of seats at the far end.
 for(const v of [-33.67,-37.31])for(const u of [-10.51,-8.65,-6.79,-4.93]){
  m.move(u,v);
  for(const d of [-.46,.46])h.box(0,.167,d,.058,.74,.057,iron);
  h.box(0,.891,0,.058,.055,.97,iron);
 }
 for(const v of [-15.91,-22.47]){
  const [x,z]=m.point(-3.91,v);
  h.models.push(['bench',x,.179,z,C[2]+PI/2,iron]);
 }
}

export function eastAndNorthWings(h,e,sc,w){
 const shops=shoppingFronts(h,e,sc),art=courtDisplays(h);
 const north=anchor(h,...B),south=anchor(h,...C);
 // No extra entrances or walkable road along the rear loading apron.
 w.deck(...B,-.87,lengthB+.97,-5.57,3.25,.151,paving,'concrete',true,.19,.38);
 // The north apron continues past the narrow end of the court.
 w.deck(...B,-.63,17.91,2.56,6.17,.148,paving,'concrete',true,.12,.24);
 w.deck(...C,-.65,lengthC+1.53,-5.57,3.25,.151,paving,'concrete',true,.19,.38);
 for(const [basis,length,back] of [[B,lengthB,backB],[C,lengthC,backC]]){
  w.deck(...basis,-.15,length+.15,back-2.46,back+.53,.141,paving,'concrete',false);
 }
 w.deck(...C,lengthC-.12,lengthC+4.33,backC-.35,-5.45,.143,0xd5c3ad,'masonry',false);
 w.deck(...B,-5.52,.31,backB-.31,-5.45,.143,paving,'concrete',false);
 h.level(...north.point(lengthB/2,front),()=>{
  block(h,north,0,lengthB,backB,front);
  northFront(h,north,shops,art);
  northReturns(h,north,shops);
 });
 h.level(...south.point(lengthC/2,front),()=>{
  // The cut in block() is at the low-u, low-v corner. Rotating this
  // plan keeps the diagonal glass, roof and collision on the same line.
  const corner=anchor(h,...south.point(0,front),C[2]+PI/2);
  block(h,corner,0,front-backC,0,lengthC,cut);
  southFront(h,south,shops,art);
  southReturns(h,south,shops,art);
 });
 courtSeats(h,north,B[2],[35.79,63.51]);
 courtSeats(h,south,C[2],[36.22,54.18,87.96,115.08]);
 passage(h,w,south);
 h.at();
}
