// Spruce Street from Moore to the public turnaround. Eight dated pairs in
// spruce-x-01…08. Keep the surveyed road, verges, grades and access limits.
// The parking bays, trees and hardware use estimated sizes and positions.
import {overhead} from './approaches.js';
import {parked} from './nassau-furniture.js';

const {PI,atan2,hypot,cos,sin}=Math;
const island=[1108.5,-265.5,11.5,3.7];

// Replace just the estimated deciduous crown on the traffic island.
// Its measured position, height and approximate spread carry over.
export function spruceTree(row){
 return row[0]!==island[0]||row[1]!==island[1]
}

// Reuse existing, terrain-split faces. Leave the corner ramps and the
// southern walk at Moran intact. At 10 Spruce grass meets both curbs,
// at 32 the south walk is visible and at 54 the north verge is lawn.
export function sprucePaths({walk,grass}){
 const lawn=([x,z])=>{
  if(x>1101.9&&x<1113.8&&z> -271.8&&z< -259.8)return true;
  if(x<490||x>685)return false;
  const d=z+215.38+.32*(x-485.09);
  if(x<635)return (d< -3.05&&d> -6.48)||(x<577&&d>3.25&&d<5.95);
  return x<650?z< -267&&z> -276:z< -271.7&&z> -278
 };
 const keep=[],turf=grass.slice();
 for(const rings of walk)(rings[0].every(lawn)?turf:keep).push(rings);
 return {walk:keep,grass:turf}
}

function street(roads){
 const {path}=roads.find(r=>r.id===11644773);
 const slope=x=>{
  const i=path.findIndex(([u])=>u>=x),[p,q]=path[i-1],[a,b]=path[i];
  return [p,q,(b-q)/(a-p)]
 };
 function point(x,d=0){
  const [p,q,k]=slope(x);
  return [x,q+(x-p)*k+d*hypot(1,k)]
 }
 const angle=x=>atan2(-1,-slope(x)[2]);
 return {point,angle}
}

// The two pairs at Chestnut show red uprights with a stop on each
// side of each Spruce approach. The sign face always addresses traffic.
function stop(g,{point,angle},x,side,reversed,red){
 const [a,b]=point(x,side*3.806),t=angle(x)+(reversed?PI:0);
 g.at(a,b,t);
 g.pole(0,.098,0,.036,2.655,red?0xad382e:0x757b76,.035,7);
 const rim=j=>g.xyz(.393*cos((j+.5)*PI/4),2.38+.393*sin((j+.5)*PI/4),.046);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.38,.046),rim(i+2),rim(i+1),rim(i),0x868e88);
 g.wall(0,1.988,.061,.784,.784,0xfffdf2,'Mount Lucas stop face');
 g.trunks.push([a,b,.064]);g.at()
}

function controls(g,p,axis,mark){
 const {point,angle}=axis;
 for(const [x,side] of [[487.54,-1],[699.54,1],[714.8,-1],[970.07,1],[986.68,-1]]){
  stop(g,axis,x,side,side<0,x>690&&x<720);
  mark(point(x,-.151*side),point(x,3.27*side),.341,p.white,.027)
 }
 stop(g,axis,700.22,-1,false,true);
 stop(g,axis,715.67,1,true,true);
 // The exit from Moran has a wide, skewed ladder across the side road.
 // The red disk and ONE WAY blade share the corner with the street names.
 g.at(610.21,-250.601,angle(610.21)+.389);
 g.pole(0,.125,0,.034,3.026,0x65716e,.032,7);
 p.face(p.doNotEnter,0,2.314,.067,.67,.67,.029);
 p.face(p.oneWay,0,1.929,.067,1.023,.332,.028);
 g.trunks.push([610.21,-250.601,.046]);g.at();
 const block=p.plate('Spruce driveway',256,312,c=>{
  c.fillStyle='#f8f6ef';c.fillRect(0,0,256,312);
  c.strokeStyle='#2e3233';c.lineWidth=5;c.strokeRect(6,6,244,300);
  for(const [text,y] of [['DO NOT',63],['BLOCK',152],['DRIVEWAY',248]])
   p.print(c,text,128,y,226,57,'#25292b')
 });
 p.standard(...point(543.94,3.793),angle(544),block,.451,.544,1.939);
 p.standard(...point(575.31,-3.892),angle(575)+PI,p.speed,.575,.702,1.999);
 p.standard(...point(1050.67,-3.887),angle(1051)+PI,p.noParking,.4,.526,1.95);
 // Pine is one-way out to Spruce. The disk on the west curb is
 // visible looking back from number 102.
 p.standard(826.738,-263.874,2.529,p.doNotEnter,.619,.619,2.132);
 // The yellow pedestrian symbols face the two approaches at Pine.
 for(const [x,side] of [[833.75,1],[839.01,-1]]){
  const [u,v]=point(x,3.777*side);
  g.at(u,v,angle(x)+(side<0?PI:0));
  g.pole(0,.139,0,.035,2.954,0x828886,.033,7);
  p.face('Nassau crossing direction',0,1.939,.055,.619,.31,.033);
  g.wall(0,2.285,.067,.931,.931,0xfffff9,'Nassau walking symbol');
  const pt=(x,y)=>g.xyz(x,2.751+y,.045);
  g.quad(pt(-.451,0),pt(0,.451),pt(.451,0),pt(0,-.451),0x909591);
  g.trunks.push([u,v,.052])
 }
 g.at();
 g.streetAsset('hydrant',...point(717.24,-3.952),angle(717)+PI,.219);
 g.at()
}

function stripes(g,p,axis,paint,mark){
 // The east side of Pine has a crossing across Spruce in addition to
 // the one across Pine. At Chestnut, seven short bars face number 54.
 const {point,angle}=axis;
 const bars=(x,z,t,w,n)=>{
  const end=(a,d)=>[x+a*cos(t)-d*sin(t),z+a*sin(t)+d*cos(t)];
  for(let j=0;j<n;j++){
   const d=(j-(n-1)/2)*(w-.153)/n;
   mark(end(-1.116,d),end(1.116,d),.497,p.white,.026)
  }
 };
 bars(...point(836.31),.02279,7,7);
 const count=new Map([[8950179475,7],[8950181724,8],[8945165617,7]]);
 const crossings=paint.crossings.filter(([x,z,t,w,style,id])=>{
  if(!count.has(id))return true;
  bars(x,z,t,w,count.get(id));return false
 });
 const blvd=g.canvas('Spruce BLVD',512,512,c=>{
  c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';
  c.font='bold 464px Arial';c.fillText('BLVD',256,272,461)
 },'leaf');
 for(const [x,s,d] of [[499,1,.598],[590,-1,-1.86],[634.55,1,.79],
   [691.43,-1,-1.81],[726,1,.575],[812.36,-1,-1.818],[847.35,1,.651],
   [879.6,-1,-1.841],[914.42,1,.597],[960.66,-1,-1.784],[1085.55,-1,-1.616]]){
  const yaw=angle(x)+(s<0?PI:0);
  p.sharrow(...point(x,d),s,yaw);
  g.at(...point(x-s*3.225,d),yaw);
  g.floor(0,.03,0,1.43,1.929,0xd9d7ca,blvd);
  g.at()
 }
 return {...paint,crossings}
}

// Parking is scene dressing. The T marks and breaks are permanent
// details. Occupancy and car colors do not reproduce an individual car.
function bays(g,p,{point,angle},mark){
 // Leave the cemetery driveway, intersections and individual drives clear.
 for(const [left,right,n,used] of [[499.6,539.5,6,[0,2,4]],[553.4,590.8,6,[1,2,4]],
   [734.4,755.9,3,[1]],[764.3,771.4,1,[]],[778.6,817.76,6,[1,3]],
   [840.64,855.2,2,[0]],[866.07,886.49,3,[0,1]],[912.01,932.41,3,[1]],
   [944.4,951.54,1,[]],[1029.68,1048.14,3,[]],[1076.21,1089.6,2,[0]]]){
  const w=(right-left)/n;
  for(let i=0;i<=n;i++){
   const x=left+i*w;
   mark(point(x,1.459),point(x,3.371),.084);
   mark(point(x-(i?.417:0),1.459),point(x+(i<n?.417:0),1.459),.082);
   if(used.includes(i)){
    const mid=x+w*.5;
    parked(g,p,...point(mid,2.385),angle(mid));
    g.at()
   }
  }
 }
}

// Garden boundaries and hedges beyond the public walk. The stone course
// at the playground reuses the material on the existing western wall.
function frontages(g,axis){
 const {point,angle}=axis;
 function rail(a,b,d,wood){
  const [x,z]=point(a,d),[u,v]=point(b,d),len=hypot(x-u,z-v);
  g.at(x,z,atan2(z-v,u-x));
  if(wood==='closed'){
   const n=Math.ceil(len/2.042);
   for(let i=0;i<n;i++){
    g.box((i+.5)*len/n,-.012,0,len/n,1.521,.106,0x938679);
    g.box(i*len/n,.005,0,.121,1.609,.18,0x73685d);
    for(let j=1;j<8;j++)g.box((i+j/8)*len/n,.109,0,.014,1.389,.112,0x685e57)
   }
  }else{
   const n=Math.ceil(len/2.386);
   for(const h of [.355,.826])g.box(len/2,h,0,len,.082,.062,0xd7d6c6);
   for(let i=0;i<=n;i++){
    g.box(i*len/n,0,0,.119,1.141,.119,0xe4dfd0);
    if(i<n)for(let j=1;j<12;j++)g.box((i+j/12)*len/n,.151,.049,.08,.861,.041,0xf5f2e6)
   }
  }
 }
 rail(489.1,508.2,-4.91,'open');
 rail(713.87,725.3,-5.74,'open');
 rail(1028.87,1059.86,-5.737,'closed');
 function wall(a,b,d,h){
  const [x,z]=point(a,d),[u,v]=point(b,d),len=hypot(x-u,z-v);
  g.at(x,z,atan2(z-v,u-x));
  g.box(len*.5,.018,0,len,h,.379,0x796f63,'Coursed granite',len/1.738);
  g.box(len*.5,h+.022,0,len,.114,.404,0x948d81)
 }
 wall(742.25,767.19,5.967,.279);
 wall(774.47,822.84,5.967,.374);
 wall(1027.61,1063.95,5.87,.628);
 wall(1076.89,1090.05,5.847,.671);
 for(const x of [1074.08,1076.99,1090.09]){
  g.at(...point(x,5.85));g.box(0,.032,0,.497,1.112,.473,0x746857,'Coursed granite');
  g.box(0,1.131,0,.561,.105,.522,0xa59e8c)
 }
 g.at();
 g.streetAsset('litter',...point(1073.49,5.388),angle(1073),.265);g.at();
 for(const [a,b,d,h] of [[490,505,-6,1.741],[550,606,6.16,1.37],
  [675.1,689.65,5.988,.639],[685.2,700.219,-6.056,1.016],
  [737,765.84,6.25,1.34],[775.4,822.77,6.254,1.545],[868.01,878.1,5.894,1.379]]){
  for(let x=a;x<b;x+=1.145)g.plant(...point(x,d),h*.671,.791,0x668b44,7)
 }
 // Narrow asphalt strip between the two fence ends at the cemetery.
 g.at();
 g.quad([545.502,.160,-229.012],[550.049,.160,-230.415],
  [550.498,.092,-226.103],[545.354,.092,-224.67],0xb7b8af,'asphalt');
 g.at()
}

function wires(g,p,{point}){
 // The pole run switches to the south side by Chestnut. Leave the
 // north sidewalk free at Pine. Heights and spacing are estimates.
 const line=(xs,d)=>overhead(g,p,xs.map(x=>[...point(x,d),9.273+.243*cos(x)]));
 line([490.5,505.3,538.67,570.66,603.36,639.7,664.8,701.04],-3.86);
 line([715.05,745.6,776.8,808.1,837.1,872.43,891.28,922.34,955.01,970.8,1004.35,
       1035.3,1048.09,1084.7],3.876);
 g.at();
 for(const [x,d,h,w] of [[514,-5.38,11.3,.811],[536.52,-5.8,13.396,.899],[556,6.449,12.6,.752],
   [584,-5.46,7.9,.816],[607,6.166,11.86,.838],[627,-5.4,12.2,.834],
   [670.21,-5.37,12.7,.851],[691.37,3.952,11.62,.918],[713.85,3.919,13.16,.818],
   [737.04,-3.88,11.82,.73],[759.43,-3.93,10.67,.713],[789.8,-3.941,12.341,.857],
   [798,7.76,14.8,.92],[841.12,3.932,12.526,.818],[865.9,-3.932,10.88,.858],
   [883.06,-3.944,10.21,.746],[906.14,-3.866,11.73,.827],[936.13,-3.839,12.68,.879],
   [958.42,-3.884,12.21,.877],[1041.98,-3.875,15.11,.912],[1068.1,-3.875,10.6,.818],
   [1079.51,5.469,13.89,.713],[1086.2,5.608,14.71,.855],[1091.88,-3.861,9.3,.762]]){
  const [a,b]=point(x,d);
  g.tree(a,b,h,w,0x80a164);
  if(Math.abs(d)<5)g.trunks.push([a,b,h*.018])
 }
 g.at()
}

// 199 Spruce faces back at a single low-branched evergreen. Reuse the
// needle texture on the choir pines, with lower, drooping branch tiers.
function islandSpruce(g){
 const [x,z,h,r]=island;
 // The generic sidewalk left a second curb inside the loop. Match the
 // surrounding turf at the old inner rim with a level fan to that ring.
 const rim=g.town.network.rims.find(r=>r.every(([u,v])=>hypot(u-x,v-z)<4.97));
 const q=i=>[rim[i][0],.145,rim[i][1]];
 for(let i=1;i<rim.length-1;i+=2){
  g.quad([x,.145,z],q(i-1),q(i),q(i+1),0xd5d5b4,'grass',.681,.381)
 }
 g.at(x,z);
 g.pole(0,0,0,.214,h,0x59483c,.039,10);
 for(let j=0;j<13;j++){
  const f=j/13,n=12-Math.floor(f*6);
  const reach=r*(1.079-.929*f*f);
  for(let i=0;i<n;i++){
   const a=2*PI*i/n+j*2.396;
   const y=h*(.218+.836*f)+.291*cos(4.91*i+j);
   const v=sin(a),u=cos(a),len=reach*(.881+.121*sin(25*i-j));
   const point=(d,w,b)=>g.xyz(u*len*d-v*w,y+b,v*len*d+u*w);
   const tip=-.23*len+(f-.27)*.387;
   const w=len*.203;
   g.quad(point(.01,-.037,0),point(.95,-.02,tip),point(.95,.02,tip),point(.01,.036,.041),0x5a4c43);
   for(const t of [.24,1.02,2.08]){
    const p=(d,k)=>point(d,k*w*cos(t),tip*d+k*w*sin(t));
    g.quad(p(0,-1),p(1,-1),p(1,1),p(0,1),j<5?0x93a692:0xd8dfc3,'Pine bough')
   }
  }
 }
 g.at()
}

function park(g,p){
 islandSpruce(g);
 // Timber and wire around the newly planted area beside the path. Only
 // the near edges can be placed with confidence from the 2026 panorama.
 for(const [x,z,u,v] of [[1123.58,-272.939,1123.58,-260.531],[1123.58,-260.531,1146.79,-263.79]]){
  const len=hypot(u-x,v-z),n=Math.ceil(len/3.29);
  g.at(x,z,atan2(z-v,u-x));
  for(let i=0;i<n;i++){
   const w=len/n;
   g.pole(i*w,.029,0,.077,1.733,0x96784f,.069,7);
   if(i===0||i===n-1)g.box((i+.5)*w,.998,0,w,.081,.081,0xa7895d);
   g.wall((i+.5)*w,.078,0,w,1.486,0x8a8580,'Fence mesh',w,.99)
  }
 }
 g.at();
 for(let i=0;i<13;i++)for(let j=0;j<5;j++){
  const x=1124.53+1.452*i,z=-262.523-.149*i-1.662*j;
  g.plant(x,z,.237,.299,0x89a454,4)
 }
 const sign=p.plate('Spruce habitat',320,324,c=>{
  c.fillStyle='#483328';c.fillRect(0,0,320,324);
  c.strokeStyle='#fffce7';c.lineWidth=5;c.strokeRect(6,6,308,312);
  for(const [text,y] of [['Habitat',95],['Restoration',163],['in Progress',227]])
   p.print(c,text,160,y,289,52,'#fffdf4')
 });
 g.at(1122.41,-259.49,-1.53);
 g.pole(0,.025,0,.039,2.086,0x29473a,.036,6);
 p.face(sign,0,1.576,.057,.536,.545,.045);
 g.box(0,.823,0,.239,.326,.097,0xf0ebdb);
 g.at();
 for(const [x,z,h] of [[1119,-281.98,10.73],[1128.69,-286.87,13.67],
  [1151.86,-275.97,14.6],[1146.36,-246.28,6.57],[1137.71,-247.89,6.31],
  [1132.49,-250.69,5.46],[1170,-237.62,14.51],[1154,-232.61,13.17]]){
  g.tree(x,z,h,.796,0x7f985c)
 }
 g.at()
}

export function spruceReview(g,p,paint,mark){
 const axis=street(g.town.network.roads);
 g.at();
 const result=stripes(g,p,axis,paint,mark);
 controls(g,p,axis,mark);
 bays(g,p,axis,mark);
 frontages(g,axis);
 wires(g,p,axis);
 park(g,p);
 return result
}
