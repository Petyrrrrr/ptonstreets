// Smaller linked blocks, following the actual road nodes. Review origins
// are clipped to the start of the unreviewed run. All fixture distances
// and fence lengths are estimates from the dated pairs in evidence/sections.
import {axis} from './review-axis.js';
import {overhead} from './approaches.js';
const {PI,min}=Math;

// Start to end as walked in the first view. North along Bayard, Pine,
// Moran and Humbert, west on the four side streets.
export const edges={
 bayard:axis([[-525.791,-688.932],[-541.98,-774.37],[-549.53,-815.1],
  [-550.89,-822.17],[-556.14,-852.07],[-563.97,-896.69],[-566.543,-913.599]]),
 pine:axis([[813.589,-81.614],[830.5,-259.68],[830.67,-261.64],[831.35,-269.06]]),
 lytle:axis([[11.392,-649.959],[-158.5,-657.17],[-160.384,-657.267]]),
 clay:axis([[13.772,-709.679],[11.36,-709.75],[-26.52,-711],[-39.55,-712.81],
  [-59.74,-720.7],[-97.93,-736.72],[-111.21,-741.22],[-123.68,-743.39],
  [-157.96,-744.53],[-163.11,-744.7]]),
 moran:axis([[623.027,-82.779],[622.7,-88.99],[622,-104.06],[621.9,-106.26],[615.605,-251.72]]),
 quarry:axis([[4.742,-425.652],[-22.82,-426.95],[-33.56,-427.44],
  [-63.75,-428.89],[-139.65,-431.49],[-164.947,-432.544]]),
 humbert:axis([[275.08,-294.73],[274.57,-299.56],[270.53,-336.34],[264.83,-388.47],[259.46,-439.72]]),
 maclean:axis([[-23.989,-565.975],[-56.87,-567.74],[-98.33,-569.19],[-162.231,-571.972]])
};
const {bayard,pine,lytle,clay,moran,quarry,humbert,maclean}=edges;
const face=(road,m)=>road.yaw(m)-PI/2;

// The western edge of Moran has vegetation against the curb, opposite
// a continuous pavement. Preserve the drive return and both junctions.
export function residentialPaths({walk,grass}){
 const keep=[],lawn=grass.slice();
 for(const rings of walk){
  const [ring]=rings;
  if(ring.every(([x,z])=>{
   if(x<608||x>621||z> -105||z< -249)return false;
   const [m,d]=moran.locate(x,z);
   return m>24&&m<166&&d< -3.36&&d> -5.54
  }))lawn.push(rings);
  else keep.push(rings)
 }
 return {walk:keep,grass:lawn}
}

function wireRun(g,p,street,d,stations){
 const row=stations.map(m=>[...street.at(m,d),9.45]);
 overhead(g,p,row);
 g.at()
}

// Boundary styles seen from the public walk. Short lengths bend with
// the sidewalk. Keep all garden pieces outside the walking corridor.
function edge(g,r,from,to,d,style,height=1.05){
 const mesh=style==='mesh'&&g.canvas('Green verge mesh',48,48,c=>{
  c.strokeStyle='#375044';c.lineWidth=3;
  c.beginPath();c.moveTo(0,0);c.lineTo(48,48);c.moveTo(0,48);c.lineTo(48,0);c.stroke()
 },'cutout');
 for(let a=from;a<to;a+=1.8){
  const w=min(1.8,to-a),m=a+w/2;
  g.at(...r.at(m,d),r.yaw(m));
  if(style==='mesh'){
   g.box(-w/2,-.05,0,.052,height+.15,.052,0x45594c);
   g.box(0,height,0,w,.05,.05,0x344d3c);
   g.wall(0,0,0,w,height,0xffffff,mesh,w/.14,height/.14)
  }else if(style==='rail'||style==='metal'){
   const tint=style==='rail'?0x907454:0x282f30;
   g.box(-w/2,-.06,0,.09,height+.12,.09,tint);
   for(const y of [.34,height-.09])g.box(0,y,0,w,.063,.062,tint);
   if(style==='metal')for(let j=.16;j<w;j+=.16)g.box(j-w/2,.08,0,.029,height,.029,tint)
  }else if(style==='boards'){
   g.box(0,-.1,0,w,height+.1,.078,0x846549);
   for(let j=.21;j<height;j+=.215)g.box(0,j,0,w,.015,.09,0x65513e);
   g.box(-w/2,-.04,0,.1,height+.13,.12,0x9d8465)
  }else if(style==='hedge'){
   g.box(0,-.08,0,w,height+.1,.49,0x475f33)
  }else{
   g.box(0,-.12,0,w,height+.12,.21,0x868276,'concrete');
   g.box(0,height,0,w,.052,.252,0xb5ada0)
  }
 }
 g.at()
}

function speed(p,road,m,d,value,opposite=false){
 const panel=p.plate('Residential speed '+value,312,384,(c,w,h)=>{
  c.fillStyle='#fffef4';c.fillRect(0,0,w,h);c.strokeStyle='#252726';c.lineWidth=6;
  c.strokeRect(10,10,w-20,h-20);
  for(const [label,y,size] of [['SPEED',63,74],['LIMIT',139,74],[String(value),267,182]])
   p.print(c,label,156,y,264,size,'#252726')
 });
 p.standard(...road.at(m,d),face(road,m)+(opposite?PI:0),panel,.55,.7,2.02)
}

function parkingTs(p,mark,r,first,last,d){
 const inner=d-1.92;
 for(let m=first;m<=last;m+=6.15){
  mark(r.at(m,inner),r.at(m,d),.09,p.white);
  mark(r.at(m-.49,inner),r.at(m+.49,inner),.09,p.white)
 }
}

function westernBlocks(g,p,mark){
 // 103 US-206 and the turn at North Stanworth. Leave the mapped Bayard
 // crossing in place. The north-facing sign is on the wooded edge.
 edge(g,bayard,9,29,9.25,'rail');
 edge(g,bayard,37,67,9.25,'rail');
 speed(p,bayard,33,6.49,30);
 speed(p,bayard,109,-6.61,30,true);
 g.streetAsset('hydrant',...bayard.at(124,-6.5),bayard.yaw(124),.23);
 // Short white bent arrows at the two observed turn pockets. The
 // highway markings under the arrows are handled in road-markings.js.
 for(const [m,s] of [[54,1],[106,-1]]){
  const pt=(u,d)=>bayard.at(m+u*s,d*s);
  mark(pt(-1.95,0),pt(.7,0),.197,p.white,.029);
  mark(pt(.63,0),pt(.63,-1.02),.197,p.white,.029);
  for(const v of [-1,1])mark(pt(.63,-1.12),pt(.63+.4*v,-.62),.185,p.white,.029)
 }
 // Clay, December 2021. Retaining edge under the fence above the
 // junction, open lawns and crossing on the opposite end.
 wireRun(g,p,clay,-5.39,[19,56,93,133]);
 edge(g,clay,11,38,5.68,'wall',.72);
 edge(g,clay,11,38,5.68,'mesh',1.67);
 edge(g,clay,145,156,5.81,'boards',1.22);
 speed(p,clay,111,5.22,20,true);
 p.standard(...clay.at(123,-5.21),face(clay,123)+PI,p.noParking,.365,.536);
 // Lytle, September 2019. A broad trunk and the wall interrupt the
 // view from the lower side. The wall stops before the corner.
 wireRun(g,p,lytle,-5.39,[31,70,105,141]);
 edge(g,lytle,10,33,-5.64,'wall',.59);
 edge(g,lytle,136,164,5.72,'metal',1.18);
 p.standard(...lytle.at(137,-5.23),face(lytle,137),p.noParking,.34,.54);
 // Quarry, June 2026. Keep both existing crossings and John Street's
 // corner frontage. The brick side has the black rail opposite the hydrant.
 wireRun(g,p,quarry,-5.39,[23,54,87,122,151]);
 g.streetAsset('hydrant',...quarry.at(119,-3.98),quarry.yaw(119),.21);
 edge(g,quarry,108,129,5.64,'metal',.91);
 edge(g,quarry,45,54,5.84,'hedge',.9);
 p.standard(...quarry.at(142,5.25),face(quarry,142),p.noParking,.369,.535);
 // Maclean. The side-street one-way plate in the 2019 photo points
 // right. Do not substitute the existing left-pointing Nassau decal.
 wireRun(g,p,maclean,5.39,[30,65,99,128]);
 edge(g,maclean,18,29,-5.72,'mesh',.94);
 edge(g,maclean,104,118,-5.66,'metal',1.12);
 for(let j=0;j<5;j++)g.plant(...maclean.at(106+j*1.65,-6.29),1.96,.55,0x385433,9);
 const arrow=p.plate('Maclean one way right',512,177,(c,w,h)=>{
  c.fillStyle='#25282a';c.fillRect(0,0,w,h);c.fillStyle='#fffdf7';c.beginPath();
  for(const [x,y] of [[481,88],[382,21],[382,41],[40,41],[40,135],[382,135],[382,156]])c.lineTo(x,y);
  c.fill();p.print(c,'ONE WAY',231,94,304,69,'#242827')
 });
 p.standard(...maclean.at(34,5.18),face(maclean,34)+PI,arrow,.87,.305,1.72)
}

function eastBlocks(g,p,mark){
 // Pine. White tees at the south station, short yellow taper at the
 // far curb in September 2019. Both features are on the east edge.
 wireRun(g,p,pine,5.37,[18,58,90,130,154]);
 parkingTs(p,mark,pine,15,64.3,3.38);
 for(const d of [2.47,3.36])mark(pine.at(124,d),pine.at(137,d),.107,p.yellow);
 mark(pine.at(132.6,3.36),pine.at(137,2.47),.11,p.yellow);
 edge(g,pine,127,139,-5.83,'hedge',1.84);
 edge(g,pine,143,163,-5.68,'boards',1.5);
 // Moran. No painted bays or dividing stripe in these June views.
 wireRun(g,p,moran,-5.39,[35,77,109,142]);
 edge(g,moran,29,154,-5.49,'mesh',1.58);
 g.streetAsset('hydrant',...moran.at(65,-3.96),moran.yaw(65),.22);
 // Humbert's narrower verge meets the curb. Position fixtures at the
 // outer edge of the path to keep the longitudinal walking line open.
 wireRun(g,p,humbert,4.41,[16,41,71,99,125]);
 edge(g,humbert,15,29,4.78,'hedge',1.7);
 // The September 2019 view looks along the return beyond the hydrant.
 // June 2026 still shows it on the north edge, opposite the excavation.
 // Restrict the estimate to the first gable. The survey is 3.6 m wide.
 edge(g,humbert,97.05,109,4.63,'boards',1.37);
 const corner=humbert.at(97.05,4.63);
 const laneFence=axis([corner,[281.75,-392.13]]);
 const panel=laneFence.length/7;
 for(let i=0;i<7;i++){
  const m=(i+.5)*panel;
  g.at(...laneFence.at(m),laneFence.yaw(m));
  g.box(0,-.09,0,panel,1.46,.071,0x715347);
  const w=panel/12;
  for(let j=0;j<12;j++){
   const shade=[0x876b5e,0x85685a,0x896d60,0x8a6d5c][(j+i)%4];
   g.box((j-5.5)*w,-.075,0,w-.006,1.465,.084,shade)
  }
  g.box(-panel/2,-.08,0,.098,1.51,.116,0x775948);
  g.box(0,1.385,0,panel,.027,.109,0x987c6c)
 }
 g.at(...laneFence.at(laneFence.length),laneFence.yaw(laneFence.length));
 g.box(0,-.08,0,.098,1.51,.116,0x775948);
 g.at();
 g.streetAsset('hydrant',...humbert.at(96,4.15),humbert.yaw(96),.204);
 for(const m of [90,96]){
  g.at(...humbert.at(m,-4.58),humbert.yaw(m));
  g.box(0,-.055,0,.08,1.09,.082,0x252c2f);
  g.box(0,1.013,0,.228,.191,.441,0x282d2d)
 }
 g.at()
}

// Short approaches at the two sides of Birch, and the June 2026 Green
// views. The Birch crossing on the north side is clear in both directions.
function shortBlocks(g,p,mark){
 const green=axis([[2.042,-338.824],[-.44,-338.91],[-29.66,-341.21],[-120.454,-347.565]]);
 wireRun(g,p,green,-5.39,[30,58,96]);
 edge(g,green,19,28,5.69,'boards',1.37);
 edge(g,green,101,112,5.92,'hedge',.73);
 p.standard(...green.at(85,5.23),face(green,85)+PI,p.noParking,.355,.51);
 const race=axis([[-347.51,-824.84],[-349.21,-887.17],[-349.27,-889.23],
  [-349.24,-895.29],[-349.08,-900.83],[-349.09,-903.22],[-350.1,-950.85]]);
 for(const d of [-.119,.119])for(const [a,b] of [[2,13],[39,61.4],[79,94]])
  mark(race.at(a,d),race.at(b,d),.108,p.yellow);
 for(let j=-2.5;j<=2.5;j++)
  mark(race.at(75.3,1.117*j),race.at(77.54,1.117*j),.504,p.white,.027);
 mark(race.at(78,-3.35),race.at(78,-.16),.36,p.white,.027);
 p.standard(...race.at(80,-5.22),face(race,80)+PI,p.stopChambers,.738,.738,2.1);
 edge(g,race,48,61,-5.89,'hedge',1.04);
 edge(g,race,102,117,5.69,'boards',1.03);
 edge(g,race,109,118,-5.77,'rail');
 wireRun(g,p,race,-5.43,[53,101]);
 // The opposite-side drive views identify a line of timber utility
 // poles beyond the separate walk. Preserve the new apartment massing.
 const walk=axis([[1155.56,-923.14],[1226,-925.8],[1258,-937.8],[1296,-954.2],[1326,-966]]);
 wireRun(g,p,walk,3.52,[35,67,100,138,169]);
 const [x,z]=walk.at(147,2.62);
 g.at(x,z,walk.yaw(147));
 g.box(0,0,0,.5,.77,.5,0xbdbbb1);
 g.pole(0,.7,0,.061,3.36,0x292c29,.05,8);
 g.box(0,4,0,.195,.104,.96,0x333533);
 g.box(0,3.94,-.16,.161,.026,.59,0xfff6d7);
 g.at()
}

export function residentialReview(g,p,paint,mark){
 g.at();
 westernBlocks(g,p,mark);
 eastBlocks(g,p,mark);
 shortBlocks(g,p,mark);
 g.at();
 return paint
}
