// Moore Street. Distances follow the mapped road north from Nassau.
// Sign offsets, pole spacing and paint dimensions are visual estimates.
// The dated approach views live in evidence/sections/moore-x-*.json.
import {overhead} from './approaches.js';
import {meter} from './nassau-furniture.js';
const {PI,hypot,atan2,cos,sin}=Math;

function axis(roads){
 const path=roads.filter(r=>r.open&&r.name==='Moore Street')
  .sort((a,b)=>b.path[0][1]-a.path[0][1]).flatMap((r,i)=>r.path.slice(i?1:0));
 const lengths=[0];
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i];
  lengths.push(lengths[i-1]+hypot(u-x,v-z))
 }
 const index=m=>lengths.findIndex(s=>s>=m);
 const angle=i=>atan2(path[i-1][0]-path[i][0],path[i-1][1]-path[i][1]);
 function at(m,d=0){
  const i=index(m),[x,z]=path[i-1],s=m-lengths[i-1],a=angle(i);
  return [x-s*sin(a)+d*cos(a),z-s*cos(a)-d*sin(a)]
 }
 return {at,yaw:m=>angle(index(m))}
}

// Reuse the front-only plate registered by
// lucasMiddle. Registering each support in trunks keeps roadside.js
// from also placing a double-sided stop at the same location.
function stop(g,[x,z],angle){
 g.at(x,z,angle);
 g.pole(0,.117,0,.038,2.58,0x757d76,.035,7);
 const rim=i=>g.xyz(.423*cos((i+.5)*PI/4),2.346+.423*sin((i+.5)*PI/4),.043);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.346,.043),rim(i+2),rim(i+1),rim(i),0x949b98);
 g.wall(0,1.953,.053,.786,.786,0xfffdf4,'Mount Lucas stop face');
 g.trunks.push([x,z,.064]);
 g.at()
}

// The three T junctions on the west side have blades on the far corner
// of the side road. Move only the post, retaining both names and bearings.
export function mooreBlades(paint){
 const positions=new Map([[104041985,[480.847,-114.442]],
  [104041991,[476.981,-181.18]],[104000735,[493.495,-908.019]]]);
 const blades=paint.blades.map(row=>{
  const point=positions.get(row[7]);
  if(!point)return row;
  return [...row.slice(0,6),[[...point,...row[6][0].slice(2)]],row[7]]
 });
 return {...paint,blades}
}

function approaches(g,p,paint,mark,{at,yaw}){
 // White T marks and paired meters opposite the church lot. Stop the
 // run before the Park Place crossing and leave the mouth unpainted.
 for(let i=0;i<=6;i++){
  const m=46.8+i*6.26;
  mark(at(m,-4.341),at(m,-2.395),.097,p.white,.026);
  mark(at(i?m-.455:m,-2.437),at(i===6?m:m+.455,-2.437),.095,p.white,.026)
 }
 for(const m of [53.06,65.58,78.1])meter(g,...at(m,-4.785),yaw(m)+PI/2);
 g.at();
 // Moore ends its yellow pair at the northbound stop line. Wiggins
 // and Hamilton do not carry a center stripe across the intersection.
 for(const d of [-.116,.116])mark(at(259.3,d),at(284.33,d),.107,p.yellow);
 mark(at(284.59,-.124),at(284.59,4.293),.397,p.white,.027);
 stop(g,at(284.86,4.805),yaw(284.86));
 // Ten bars south of Guyot. Keep the separate side-road crossing.
 for(let i=0;i<10;i++){
  const d=(i-4.5)*.874;
  mark(at(1089.62,d),at(1091.822,d),.476,p.white,.027)
 }
 for(const [x,z,t,,,id] of paint.stops){
  if(id===9405171139||id===9405171134)stop(g,[x,z],atan2(-cos(t),-sin(t)))
 }
 const center=([x,z])=>x===476.37&&z===-305.31;
 return {...paint,crossings:paint.crossings.filter(r=>r[5]!==8950113407),
  lines:paint.lines.filter(([kind,path])=>!(kind==='center'&&path.length===2&&path.some(center)))}
}

function signs(g,p,{at,yaw}){
 const grey=0x969b99;
 function post([x,z],a,h){
  g.at(x,z,a);
  g.pole(0,.112,0,.034,h,0x696e64,.033,7);
  g.trunks.push([x,z,.056])
 }
 function diamond(key,size){
  const q=(x,y)=>g.xyz(x*size/2,2.437+y*size/2,.038);
  g.quad(q(-.961,0),q(0,-.961),q(.961,0),q(0,.961),grey);
  g.wall(0,2.437-size/2,.053,size,size,0xffffff,key)
 }
 // Two yellow diamonds face the entrance to Willow from opposite
 // corners. Omit the small parking text obscured in the June views.
 const outlet=p.plate('Moore no outlet',256,256,c=>{
  c.fillStyle='#f6b438';c.strokeStyle='#332b20';c.lineWidth=4;
  c.beginPath();c.moveTo(128,5);c.lineTo(251,128);c.lineTo(128,251);
  c.lineTo(5,128);c.closePath();c.fill();c.stroke();
  for(const [s,y,w] of [['NO',105,87],['OUTLET',148,176]])p.print(c,s,128,y,w,39,'#332b20')
 },true);
 for(const [x,z,a] of [[474.55,-173.126,1.949],[474.164,-180.765,1.154]]){
  post([x,z],a,2.561);diamond(outlet,1.034);
  g.box(0,1.352,.046,.337,.53,.027,0xdddcd0)
 }
 g.streetAsset('hydrant',...at(159.12,-4.806),yaw(159)+PI/2,.24);
 g.streetAsset('hydrant',...at(901.68,-4.811),yaw(901)+PI/2,.24);
 // At 189 Moore the short plaque reads 150 FT. Reuse the plain
 // pentagon and walking figure registered in roadside.js.
 const dist=p.plate('Moore school distance',224,105,c=>{
  c.fillStyle='#e1f332';c.fillRect(0,0,224,105);c.strokeStyle='#242927';c.lineWidth=5;
  c.strokeRect(4,4,216,97);p.print(c,'150 FT',112,55,186,53,'#242927')
 });
 post(at(762.36,-4.794),yaw(762)+PI,2.623);
 g.box(0,2.083,.026,.808,.474,.026,grey);
 g.quad(g.xyz(-.404,2.557,.039),g.xyz(.404,2.557,.039),g.xyz(0,2.91,.039),g.xyz(0,2.91,.039),grey);
 g.wall(0,2.069,.054,.859,.859,0xffffff,'Nassau Jefferson bend');
 p.face(dist,0,1.77,.043,.57,.267,.029);
 for(const [m,side] of [[888.9,1],[906.65,-1],[1060.69,1],[1103.02,-1]]){
  post(at(m,side*4.79),yaw(m)+(side===1?0:PI),2.525);
  diamond('Nassau walking symbol',1.048)
 }
 // Looking north from 265 Moore, two black chevrons turn left.
 const chevron=p.plate('Moore chevron',192,260,c=>{
  c.fillStyle='#f4bf38';c.fillRect(0,0,192,260);c.fillStyle='#252526';
  c.beginPath();for(const [x,y] of [[183,4],[90,4],[9,130],[90,256],[183,256],[103,130]])c.lineTo(x,y);
  c.closePath();c.fill()
 });
 for(const m of [1109.33,1112.45]){
  post(at(m,4.79),.117,1.439);
  g.box(0,1.13,.053,.511,.681,.033,grey);
  const q=(x,y)=>g.xyz(x*.255,1.13+y*.68,.079);
  g.quad(q(-1,0),q(1,0),q(1,1),q(-1,1),0xffffff,chevron,1,1,1,[0,0,1,0,1,1,0,1])
 }
 g.at()
}

function wires(g,p,{at}){
 // 10 and 22 show the east run and twin transformer at Park.
 // North of Franklin the wire row is west. At Guyot it crosses
 // Moore before following the right-hand sidewalk to Jefferson.
 function line(ms,d,cans=[]){
  return ms.map(m=>[...at(m,d),10.66,m===96.9?2:cans.includes(m)])
 }
 overhead(g,p,line([19.4,57.82,96.9,132,159.43,195.5,231.65,266.4,289.96],4.806));
 overhead(g,p,[...line([733.4,767.8,804.6,844.2,887.56,911.55,944,977.4,1013.8,1041.7,1081.2],-4.806,[767.8,887.56,1041.7]),
  ...line([1119.67,1145.03,1171.8,1198.3],4.806)])
}

// 21 and 25 Moore, June 2026. Leave the mesh and headstones in
// view through the gaps. The far end of the street is more wooded.
// 291 and 297 show the screen ending before the Jefferson grass corner.
// Keep both rows behind the existing walks, including the west path
// where the photographs do not resolve the edge beneath the trees.
function verges(g,{at}){
 const {plant,rnd}=g;
 const green=[0x71954e,0x88a65e,0x62884b];
 for(let m=116;m<170;m+=1.29+.45*rnd()){
  const r=.79+.236*rnd();
  plant(...at(m,8.521+.005*(m-116)),r*.78,r,green[Math.floor(rnd()*3)],10)
 }
 for(const m of [121,127,146,151,155,166]){
  plant(...at(m,9.28),1.28,1.33,0x648347,11)
 }
 for(let m=1127;m<1197;m+=1.43+.79*rnd()){
  const r=1.055+.432*rnd();
  plant(...at(m,-9.53-.49*rnd()),r*.74,r,green[Math.floor(rnd()*3)],11);
  if(rnd()<.72)plant(...at(m+.39,-11.31),1.67+.47*rnd(),2.196,0x637f48,15)
 }
}

export function mooreReview(g,p,paint,mark){
 const frame=axis(g.town.network.roads);
 g.at();
 const revised=approaches(g,p,paint,mark,frame);
 signs(g,p,frame);
 wires(g,p,frame);
 verges(g,frame);
 return revised
}
