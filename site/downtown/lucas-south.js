// Mount Lucas Road, south of Laurel. s is distance along the compiled
// centreline from the north edge of the Valley Road review. Positive
// offsets are on the east side. Widths and striping are visual estimates.
import {overhead} from './approaches.js';

const {atan2,hypot,cos,sin,PI}=Math;
function axis(roads){
 const arms=roads.filter(r=>r.open&&r.name==='Mount Lucas Road').sort((a,b)=>b.path[0][1]-a.path[0][1]);
 const line=[[65.154,-1353.891],...arms.flatMap(r=>r.path.slice(1))];
 const frames=[],length=[0];
 for(let i=1;i<line.length;i++){
  const [a,b]=line[i-1],[x,z]=line[i],n=hypot(x-a,z-b);
  length.push(length[i-1]+n);
  frames.push([(b-z)/n,(x-a)/n])
 }
 // Intersect the adjacent parallels so the paint and paths meet on
 // the outside of the bend as well as the inside.
 const nodes=line.map(([x,z],i)=>{
  const [u,v]=frames[i-1]||frames[i],[a,b]=frames[i]||frames[i-1];
  const q=1+u*a+v*b;
  return [x,z,(u+a)/q,(v+b)/q]
 });
 function point(s,d=0){
  const j=length.findIndex((t,k)=>k&&t>=s);
  const a=nodes[j-1],b=nodes[j],f=(s-length[j-1])/(length[j]-length[j-1]);
  return [0,1].map(i=>(1-f)*(a[i]+d*a[i+2])+f*(b[i]+d*b[i+2]))
 }
 function run(a,b,draw){
  let s=a;
  for(const t of length)if(t>a&&t<b){draw(s,t);s=t}
  draw(s,b)
 }
 return {point,run}
}

// Extend the existing left-turn stencil with a shared through/right
// arrow. All arrows point down a lane, opposite the local positive Z.
function arrows(g,p){
 const arrow=(mode)=>p.plate('Lucas '+mode,288,576,c=>{
  c.fillStyle='#fff';
  const path=points=>{c.beginPath();for(const v of points)c.lineTo(...v);c.closePath();c.fill()};
  if(mode!=='right'){
   path([[99,7],[178,193],[120,172],[120,567],[75,567],[75,172],[20,193]])
  }
  if(mode!=='through'){
   c.beginPath();c.moveTo(75,567);c.lineTo(75,393);
   c.bezierCurveTo(75,295,116,268,183,261);c.lineTo(183,186);c.lineTo(280,296);
   c.lineTo(183,401);c.lineTo(183,344);c.bezierCurveTo(137,346,120,366,120,416);
   c.lineTo(120,567);c.fill()
  }
 },true);
 const sprites={split:arrow('split'),through:arrow('through'),right:arrow('right')};
 const text=p.plate('Lucas only',480,512,c=>{
  c.scale(1,2.71);p.print(c,'ONLY',240,91,468,153,'#fff','Helvetica','900')
 },true);
 return ([x,z],[u,v],mode,only=true)=>{
  const angle=atan2(x-u,z-v);
  if(mode==='left')return p.turn(x,z,1,only,angle);
  g.at(x,z,angle);
  g.floor(mode==='through'?.31:0,.031,0,2.19,4.679,p.white,sprites[mode]);
  if(only)g.floor(0,.031,4.996,2.27,3.411,p.white,text);
  g.at()
 }
}

// Replace the unbroken generic centre at the two box junctions. The
// Valley zebra and the State Road signal approach are left untouched.
function traffic(g,p,paint,mark,{point,run}){
 const lines=paint.lines.filter(([kind,[[x,z]]])=>{
  if(kind!=='center')return true;
  return !(x===67.841&&z===-1361.418||x===90.33&&z===-1414.77||
    x===105.17&&z===-1449.86||x===121.82&&z===-1483.95)
 });
 const {white,yellow}=p;
 const arrow=arrows(g,p);
 function stripe(a,b,d,e,width,color){
  const edge=s=>point(s,d+(e-d)*(s-a)/(b-a));
  run(a,b,(u,v)=>mark(edge(u),edge(v),width,color,.023))
 }
 function pair(a,b,d,e=d){
  for(const delta of [-.112,.112])stripe(a,b,d+delta,e+delta,.109,yellow)
 }
 function box(a,b,d,e){
  for(let s=a;s<b;s+=2.37){
   const at=t=>d+(e-d)*(t-a)/(b-a),end=Math.min(s+1.21,b);
   pair(s,end,at(s),at(end))
  }
  const edge=4.146;
  for(const sign of [-1,1]){
   stripe(a,b,sign*edge,sign*edge,.121,white);
   mark(point(a,sign*edge),point(b,-sign*edge),.158,white,.029)
  }
  for(const s of [a,b])mark(point(s,-edge),point(s,edge),.134,white,.027)
 }

 pair(8,23.8,1.471);
 pair(23.8,44,1.471,0);
 pair(23.8,34,1.471,-.966);
 pair(34,44,-.966,0);
 stripe(8,23,-1.486,-1.486,.111,white);
 arrow(point(13.6),point(12.6),'left');
 arrow(point(13.6,-2.846),point(12.6,-2.846),'split',false);
 pair(44,62.526,0);
 box(62.526,82.613,0,0);
 pair(82.613,94,0);
 pair(94,112,0,-1.473);
 pair(112,135.775,-1.473);
 stripe(112,135.7,1.477,1.477,.113,white);
 arrow(point(128.27),point(129.27),'left');
 box(135.775,148.16,-1.473,1.473);
 pair(148.16,172.3,1.473);
 pair(172.3,192.638,1.473,0);
 stripe(148.25,172.21,-1.487,-1.487,.117,white);
 arrow(point(157.26),point(156.26),'through');
 arrow(point(157.26,-2.867),point(156.26,-2.867),'right');

 // Cherry Hill Road. A short three-lane approach to the lights,
 // bounded at the west end by the existing signal crossing.
 const west=(s,d)=>[121.82-.7949*s+.6067*d,-1483.95-.6067*s-.7949*d];
 for(const d of [-1.579,-1.355])mark(west(4.494,d),west(30.482,d),.109,yellow);
 mark(west(8,1.478),west(30.482,1.478),.117,white);
 arrow(west(22.088,0),west(23,0),'left');
 arrow(west(22.088,2.86),west(23,2.86),'right',false);
 return {...paint,lines,
  crossings:paint.crossings.filter(c=>c[5]!==8949896407&&c[5]!==9114731776),
  stops:paint.stops.filter(c=>c[5]!==9114731770)}
}

// Use the full radius of the sign, including the gray outside edge.
// The rear face is especially conspicuous beside the bank entrance.
function stopBack(g,r=.421){
 const rim=j=>g.xyz(r*cos((j+.5)*PI/4),2.379+r*sin((j+.5)*PI/4),-.038);
 for(let j=0;j<8;j+=2)g.quad(g.xyz(0,2.379,-.038),rim(j),rim(j+1),rim(j+2),0x909592)
}

// Keep the crossings on the arms of Terhune, separated by the raised
// two-point refuge. Existing signals, street blades and stop sign stay.
function refuge(g,p,mark,{point},paint){
 const dots=p.plate('Terhune landing',144,96,c=>{
  c.fillStyle='#ad553d';c.fillRect(0,0,144,96);
  for(let i=6;i<144;i+=12)for(let j=6;j<96;j+=12){
   c.fillStyle='#cd7451';c.beginPath();c.arc(i,j,3.34,0,PI*2);c.fill()
  }
 });
 const at=(s,d,y=.139)=>{const [x,z]=point(s,d);return [x,y,z]};
 const edge=[[70.774,5.436],[74.341,5.448],[75.604,7.232],[76.312,10.779],[77.126,14.246],
  [76.4,14.512],[70.578,8.426],[70.405,6.431]];
 const top=edge.map(q=>at(...q));
 for(let i=0;i<edge.length;i++){
  const next=(i+1)%edge.length;
  g.quad(at(...edge[i],-.028),at(...edge[next],-.028),top[next],top[i],0xb7b2a6)
 }
 // The three slabs share their diagonals, including at the sloping nose.
 for(const q of [[0,7,6,1],[6,5,2,1],[5,4,3,2]]){
  const pts=q.map(i=>top[i]);
  g.quad(...pts,0xe5ddca,'concrete',1,1,1,pts.flatMap(([x,,z])=>[x/1.75,-z/1.75]))
 }
 for(const [s,t,d,e] of [[70.902,71.626,6.164,7.891],[73.613,74.372,6.085,7.846]]){
  g.quad(at(s,e,.152),at(t,e,.152),at(t,d,.152),at(s,d,.152),0xffffff,dots,1.5,1)
 }
 // Three broad bars at the stop, a longer ladder on the outbound arm.
 for(let i=0;i<3;i++){
  const s=76.735+i*2.011;
  mark(point(s,5.923),point(s+.057,8.141),.763,p.white,.029)
 }
 mark(point(76.677,9.349),point(81.849,9.338),.356,p.white,.029);
 for(let i=0;i<7;i++){
  const s=63.952+i*.916;
  mark(point(s,5.863),point(s+.682,7.884),.469,p.white,.029)
 }
 const keep=p.plate('Terhune keep right',224,315,c=>{
  c.fillStyle='#f4f4eb';c.fillRect(0,0,224,315);
  c.strokeStyle='#242a28';c.lineWidth=6;c.strokeRect(6,6,212,303);
  c.lineWidth=17;c.beginPath();c.moveTo(114,286);c.lineTo(114,234);
  c.bezierCurveTo(114,199,172,185,172,133);c.lineTo(172,82);c.stroke();
  c.fillStyle='#242a28';c.beginPath();c.moveTo(172,29);c.lineTo(205,98);c.lineTo(139,98);
  c.closePath();c.fill();c.fillRect(37,124,62,86);
  c.beginPath();c.arc(68,124,31,PI,2*PI);c.fill()
 });
 p.standard(...point(73.077,9.167),-1.746,keep,.643,.878,1.529);
 const [x,z]=point(84.618,10.614);
 g.pole(x,-.175,z,.037,.315,0x838782);
 p.standard(x,z,-1.861,p.doNotEnter,.794,.794,1.744);
 // The mapped stop faces out of Terhune. From the island the small
 // backing and decal otherwise read as a reversed STOP beside No Entry.
 const stop=paint.stops.find(c=>c[5]===9114731770);
 if(stop){
  const [a,b,t]=stop;
  g.at(a,b,atan2(-cos(t),-sin(t)));
  stopBack(g)
 }
 g.at()
}

function rescue(g,p){
 // Pier centers from the two opposing views on Mount Lucas. The title
 // curves above the two straight lines of the squad name on both faces.
 const [x,z]=[72.805,-1408.328],a=atan2(-.954,2.768);
 const sign=p.plate('Rescue monument',768,399,c=>{
  c.fillStyle='#efe6ce';c.fillRect(0,0,768,399);
  const ink='#203653',word='PRINCETON';
  for(let j=0;j<word.length;j++){
   const t=(j-4)*.095;
   c.save();c.translate(384+494*sin(t),65+494*(1-cos(t)));c.rotate(t);
   p.print(c,word[j],0,0,47,64,ink,'Georgia');c.restore()
  }
  p.print(c,'FIRST AID &',384,162,622,76,ink,'Georgia','normal');
  p.print(c,'RESCUE SQUAD',384,245,716,77,ink,'Georgia','normal');
  p.print(c,'2 MT. LUCAS RD.',384,340,448,44,ink,'Georgia','normal')
 });
 g.at(x,z,a);
 g.level(x,z,()=>{
  for(const u of [-1.464,1.464]){
   g.box(u,-.165,0,.425,2.073,.452,0xcb896e,'redbrick',1.776);
   g.box(u,1.896,0,.511,.126,.538,0xe6dcc5)
  }
  g.box(0,-.147,0,2.553,.611,.295,0xbe7656,'redbrick',1.788);
  g.box(0,.453,0,2.552,1.342,.174,0xefe4ca);
  for(const r of [0,PI]){
   g.at(x,z,a+r);
   g.wall(0,.471,.093,2.498,1.288,0xfffffb,sign)
  }
 });
 // Tie the pale steps to the narrow lot path. End before the driveway.
 g.at(75.841,-1408.522,-.399);
 g.box(.229,-.144,0,.373,.349,1.096,0xe3d8c7,'concrete');
 g.box(-.733,-.124,0,1.554,.482,1.096,0xe3d8c7,'concrete');
 // Blend the landing back into the mapped path instead of leaving a
 // single high step facing the parking stalls.
 const start=-1.51,end=-7.496;
 for(const sign of [-1,1]){
  const v=sign*.548;
  g.quad(g.xyz(start,-.11,v),g.xyz(end,-.11,v),g.xyz(end,.026,v),g.xyz(start,.358,v),0xb2a998)
 }
 g.quad(g.xyz(start,.358,-.548),g.xyz(end,.026,-.548),
       g.xyz(end,.026,.548),g.xyz(start,.358,.548),0xe3d8c7,'concrete',3.33,.613);
 g.at();
 g.pole(77.238,-.213,-1409.438,.249,.361,0x272a26);
 g.lamp(77.238,-1409.438);
 g.at()
}

function roadside(g,p,{point}){
 const block=p.plate('Lucas do not block',368,341,c=>{
  c.fillStyle='#f6f4e9';c.fillRect(0,0,368,341);
  c.lineWidth=6;c.strokeStyle='#262923';c.strokeRect(7,7,354,327);
  for(const [i,label] of ['DO NOT','BLOCK','INTERSECTION'].entries()){
   p.print(c,label,184,65+i*104,319,87,'#242723')
  }
 });
 // In the view back to the squad, the sign sits to the right of
 // the monument. Only the northern sign has an orange panel.
 for(const [s,d,a,w,h,y,tab] of [
   [75.647,-7.511,2.6,.692,.862,2.319,false],
   [131.74,-6.973,-.217,.816,.767,1.987,true]]){
  const [x,z]=point(s,d);
  g.at(x,z,a);g.pole(0,-.157,0,.034,y+h+.221,0x969696);
  p.face(block,0,y,.048,w,h,.036);
  if(tab){
   g.box(0,1.743,.051,.679,.191,.048,0x969996);
   g.wall(0,1.743,.081,.679,.191,0xde7837)
  }
 }
 const both=p.plate('Cherry Hill two ways',424,219,c=>{
  c.fillStyle='#ffd02b';c.fillRect(0,0,424,219);c.lineWidth=6;c.strokeStyle='#282723';c.strokeRect(7,7,410,205);
  c.fillStyle='#262725';c.fillRect(85,88,254,43);
  for(const x of [0,424]){
   const t=x?-1:1;
   c.beginPath();c.moveTo(x+19*t,110);c.lineTo(x+128*t,35);c.lineTo(x+105*t,110);
   c.lineTo(x+128*t,184);c.closePath();c.fill()
  }
 });
 const [x,z]=point(141.653,6.937);
 g.at(x,z,-2.213);
 g.pole(0,-.18,0,.042,2.422,0x8e928f);
 p.face(both,0,1.621,.057,1.423,.722,.034);
 g.at()
}

// Stone returns at the northern Terhune corner and along the east bank.
// Keep gaps for each existing path and driveway.
function banks(g,{point}){
 function wall([x,z],[u,v],h){
  const n=Math.ceil(hypot(u-x,v-z)/1.523),w=hypot(u-x,v-z)/n;
  const colors=[0x918779,0x847d75,0xa69784,0x776e60,0x918782];
  g.at((x+u)/2,(z+v)/2,atan2(z-v,u-x));
  for(let j=0;j<4;j++){
   const pitch=(h+.139)/4;
   for(let i=0;i<n+(j%2);i++){
    const a=Math.max(0,i-(j%2)*.5),b=Math.min(n,i+1-(j%2)*.5);
    g.box((a+b-n)*w/2,j*pitch-.139,0,(b-a)*w-.008,pitch-.008,.347,colors[(i+j*2)%5])
   }
  }
  g.box(0,h,.002,n*w,.089,.431,0xb4a999);
  g.at()
 }
 wall(point(85.711,7.614),point(85.444,14.417),.753);
 wall(point(85.444,14.417),point(87.892,25.323),.788);
 for(const [a,b] of [[148.17,153.88],[164.42,185.57],[191.4,204.1]]){
  wall(point(a,7.39),point(b,7.39),.711);
  for(let s=a+.67;s<b;s+=1.347)g.plant(...point(s,8.503),1.204,1.421,0x82946b,10)
 }
 // Trees at the corner and along the side road stay behind the walk.
 for(const s of [86.18,90.28,94.31,98.35,102.39]){
  g.tree(...point(s,-8.895),7.992,.412,0x899c70)
 }
 for(const s of [234.48,235.74,237,238.26,244.23,245.49,246.75,248.01]){
  g.plant(...point(s,-8.625),.694,1.044,0x718454,10)
 }
 g.tree(...point(277.42,-9.083),6.61,.977,0xad5482);
 const poles=[228.86,266.5,308.86,349.2].map(s=>{
  const [x,z]=point(s,7.164);
  g.pole(x,-.192,z,.151,.289,0x6d5846);
  return [x,z,10.703]
 });
 return poles
}

// Follow the existing walk surface and split long patches at every
// change in bearing. Keep concrete over the short Terhune crossings.
function paving(g,p,mark,{point,run}){
 function patch(a,b,left,right,y=.164,color=0xaaa9a4){
  run(a,b,(s,t)=>{
   const at=(a,d)=>{const [x,z]=point(a,d);return [x,y,z]};
   const q=[at(s,right),at(t,right),at(t,left),at(s,left)];
   g.quad(...q,color,'asphalt',1,1,1,q.flatMap(([x,,z])=>[x/11,-z/11]))
  })
 }
 patch(145.31,357.99,4.599,6.416);
 patch(208.2,357.99,-6.416,-4.599);
 // West parking and its clear entrance. The stalls live with the
 // streamed buildings. No vehicle or tree sits in the crossing.
 patch(278.513,315.72,-27.89,-11.32,.021,0xb9b7b1);
 patch(287.361,315.72,-32.844,-27.89,.021,0xb9b7b1);
 patch(285.43,294.527,-11.32,-8,.021,0xb9b7b1);
 const lip=(s,d,y)=>{const [x,z]=point(s,d);return [x,y,z]};
 for(let j=0;j<10;j++){
  const s=285.43+j*.9097,t=s+.9097;
  const q=[lip(s,-6.406,.17),lip(t,-6.406,.17),lip(t,-8,.021),lip(s,-8,.021)];
  g.quad(...q,0xb9b7b1,'asphalt',1,1,1,q.flatMap(([x,,z])=>[x/11,-z/11]))
 }
 function crossing(a,b,n){
  patch(a,b,-6.42,-4.457,.171,0x989893);
  const step=(b-a)/n;
  for(let i=0;i<n;i++){
   const s=a+(i+.5)*step;
   mark(point(s,-6.311),point(s,-4.536),step*.521,p.white,.186)
  }
 }
 crossing(285.43,294.527,10);
 crossing(163.44,167.97,7)
}

function lotSigns(g,p,{point}){
 // Retain just the structure of the office directory. Tenant names
 // cannot be read from these views.
 const gray=0x939997;
 const [a,b]=point(282.411,-8.231);
 g.at(a,b,1.048);
 for(const u of [-.75,.75])g.box(u,-.199,0,.119,2.382,.127,0x46403b);
 g.box(0,.512,0,1.649,1.526,.105,0x473e3a);
 for(let j=0;j<5;j++)g.box(0,.589+j*.233,.057,1.318,.188,.022,0xdbd6c5);
 g.at();
 const [x,z]=point(280.411,-7.28);
 g.pole(x,-.142,z,.061,3.067,gray);
 const [u,v]=point(296.682,-7.286);
 g.pole(u,-.139,v,.211,.286,0x918b7f);
 g.streetAsset('hydrant',u,v,1.008,.267);
 g.at();

 // In the views toward the bank, the back of the octagon and the
 // hydrant stand on the near side of the crossing. The white panel
 // under the No Entry face farther back is intentionally unlettered.
 g.pole(123.4,-.139,-1505.38,.211,.286,0x918b7f);
 g.streetAsset('hydrant',123.4,-1505.38,1.008,.267);
 g.at(125.774,-1504.864,-2.28);
 g.pole(0,-.184,0,.038,3.021,gray);
 stopBack(g);
 g.wall(0,1.988,.051,.782,.782,0xfaf8ed,p.stopChambers);
 g.at(...point(169.4,-17.79),.942);
 g.pole(0,-.173,0,.038,3.088,gray);
 p.face(p.doNotEnter,0,2.019,.054,.736,.736,.037);
 g.box(0,1.509,.057,.608,.427,.055,0xeeeae2);
 g.at();
 const at=(s,d)=>{const [x,z]=point(s,d);return [x,.037,z]};
 g.quad(at(168.028,-16.04),at(175.63,-16.243),at(175.63,-18.587),at(168.028,-18.587),0x46392d);
 for(const s of [170.44,171.591,172.896,174.014])g.plant(...point(s,-17.53),.362,.76,0x768a58,9)
}

export function lucasSouth(g,p,paint,mark){
 const road=axis(g.town.network.roads);
 g.at();
 const next=traffic(g,p,paint,mark,road);
 refuge(g,p,mark,road,paint);
 rescue(g,p);
 roadside(g,p,road);
 paving(g,p,mark,road);
 lotSigns(g,p,road);
 const poles=banks(g,road);
 overhead(g,p,poles);
 g.at();
 return next
}
