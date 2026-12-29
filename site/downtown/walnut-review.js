// Walnut Lane: the Hamilton approach (gap 0) and Guyot to the Dempsey
// node (gap 1). The field notes cover the paired views at W01–W09, dated
// September 2019 to June 2026. The Valley team's June 2026 reference,
// looking east from 172 Valley Road, shows the Walnut crossings, stop bars
// and paired stops. Closer June 2026 views, north from 298 Walnut
// (745.379,-1282.19) and south from 327 Walnut (749.661,-1342.497), show
// zebra bars and gaps with no edge rails, and each of the four stops on
// two narrow red posts above a yellow CROSS TRAFFIC DOES NOT STOP plate.
// Distances along the street, setbacks and
// lengths are visual estimates in metres. A positive offset lies east of
// the centerline, which is the right of northbound travel and the outside
// of the bend.
import {overhead} from './approaches.js';

const {PI,hypot,atan2,sin,cos,min,max,abs,ceil}=Math;
const grey=0x8f948e,cream=0xfaf8ed,ink='#232524';

// The mapped centerline chains eight ways from Hamilton (s = 0) to Dempsey.
const ways=[342751227,342751233,342751231,342751224,342751226,342751229,342751232,342751222];
const line=[[715.1,-372.34],[715.51,-381.09],[715.7,-384.64],[717.05,-457.75],[717.3,-465.65],
 [717.78,-475.36],[718.95,-516.08],[720.65,-568.47],[720.92,-576.83],[721.2,-586.39],
 [724.75,-663.38],[725.36,-679.31],[725.76,-689.92],[726.3,-706.25],[729.35,-798.19],
 [729.51,-803.08],[729.77,-810.94],[730.02,-817.85],[730.21,-823.15],[736.7,-1002.49],
 [739.53,-1081.06],[739.81,-1088.62],[740.11,-1097.41],[743.36,-1193.6],[743.64,-1201.01],
 [747.17,-1293.27],[747.3,-1296.46],[747.56,-1303.33],[747.82,-1311.75],[750.97,-1403.95],
 [754.54,-1497.45],[754.87,-1506.23],[755.26,-1516.02],[762.39,-1698.76],[762.74,-1707.81],
 [763.26,-1719.54],[767.66,-1856.69],[766.75,-1864.01],[763.61,-1873.8],[758.62,-1880.27],
 [752.36,-1886.12],[744.54,-1890.85],[737.25,-1893.56],[709.85,-1899.13]];

// Same frame as lucasAxis. In g.at(...at(s,d),yaw(s)) local -Z points north
// along Walnut. Offsets are mitered at the vertices.
function axis(path){
 const d=[0],last=path.length-1;
 for(let i=1;i<=last;i++)d.push(d[i-1]+hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
 const clamp=m=>max(0,min(d[last],m));
 const index=m=>max(1,d.findIndex(v=>v>=clamp(m)));
 const angle=i=>atan2(path[i-1][0]-path[i][0],path[i-1][1]-path[i][1]);
 function edge(i,u){
  const a=angle(max(1,i)),b=angle(min(i+1,last)),s=u/(1+cos(a-b));
  return [path[i][0]+s*(cos(a)+cos(b)),path[i][1]-s*(sin(a)+sin(b))]
 }
 function at(m,u=0){
  const i=index(m),t=(clamp(m)-d[i-1])/(d[i]-d[i-1]),[x,z]=edge(i-1,u),[a,b]=edge(i,u);
  return [x+t*(a-x),z+t*(b-z)]
 }
 function span(lo,hi,draw){
  const cuts=[clamp(lo),...d.filter(m=>m>lo&&m<hi),clamp(hi)];
  for(let i=1;i<cuts.length;i++)if(cuts[i]>cuts[i-1])draw(cuts[i-1],cuts[i])
 }
 // Nearest point on the centerline: distance e, station s and signed offset d.
 function project([x,z]){
  let best={e:Infinity,s:0,d:0};
  for(let i=1;i<=last;i++){
   const [a,b]=path[i-1],dx=path[i][0]-a,dz=path[i][1]-b,l=d[i]-d[i-1];
   const t=max(0,min(1,((x-a)*dx+(z-b)*dz)/(l*l))),px=x-a-t*dx,pz=z-b-t*dz,e=hypot(px,pz);
   if(e<best.e)best={e,s:d[i-1]+t*l,d:(pz*dx-px*dz)/l}
  }
  return best
 }
 const node=(x,z)=>d[path.findIndex(p=>p[0]===x&&p[1]===z)];
 return {at,span,project,node,yaw:m=>angle(index(m)),length:d[last]}
}

export const walnut=axis(line);
const {at,span,yaw,project,node}=walnut;
const station=pt=>project(pt).s;
export const nodes={valley:node(747.56,-1303.33),hillside:node(750.97,-1403.95),
 terhune:node(754.87,-1506.23),cuyler:node(762.74,-1707.81),end:walnut.length};

// Generated anchors from paint.json: the Walnut zebras at Valley (south leg
// first) and the stop sign points. Each generated bar is 15 cm nearer the
// junction than its sign. The Valley southbound bar is missing.
export const zebras=[[747.3,-1296.46,-1.53152,7],[747.82,-1311.75,-1.53829,7]];
export const generated=[750.987,-1293.119];
export const bars={
 valleyNB:station(generated)+.152,valleySB:station(zebras[1])+1.153+1.82,
 terhuneNB:station([758.357,-1497.305])+.152,terhuneSB:station([751.443,-1516.17])-.152,
 cuylerNB:station([766.207,-1698.612])+.152,cuylerSB:station([759.443,-1719.686])-.152};

// Short double yellow behind the Hamilton crossing (W01b) and on both
// Walnut arms at Terhune (W05a/b) and Cuyler (W07a/b). The 14.5 m length
// is taken from W07a, where the line ends just past the camera. At Valley
// 14 m runs behind each Walnut stop bar, short of STOP AHEAD (Jun 2026).
// The other team painted only Valley Road's own lanes. All Terhune centre
// lines belong to other teams.
const hamilton=station([715.51,-381.09])+1.6;
export const yellows=[[hamilton,hamilton+14.5],
 [bars.valleyNB-14.35,bars.valleyNB-.35],[bars.valleySB+.35,bars.valleySB+14.35],
 [bars.terhuneNB-14.6,bars.terhuneNB-.35],[bars.terhuneSB+.35,bars.terhuneSB+14.6],
 [bars.cuylerNB-14.6,bars.cuylerNB-.35],[bars.cuylerSB+.35,bars.cuylerSB+14.6]];

// STOP is nearer the approaching driver (W03a, W04b). [word, s, offset, southbound]
export const words=[['STOP',bars.valleyNB-23.65,1.75,false],['AHEAD',bars.valleyNB-19,1.75,false],
 ['STOP',bars.valleySB+23.65,-1.75,true],['AHEAD',bars.valleySB+19,-1.75,true]];

// [kind, s, offset, faces north]. All faces point at approaching traffic.
export const signs=[
 ['school ahead',70,4.8,false],['speed',77.5,4.8,false],           // W01a, Jun 2026
 ['school',760,-4.8,true],                                          // W02b, Sep 2019
 ['no parking',792,4.8,false],['warning',806,4.8,false],            // W02a, Sep 2019
 ['speed',872,-5.2,true],                                           // W03b, Jun 2023
 // Valley, Jun 2026 (298 and 327 Walnut). The first replaces the generated sign at its point.
 ['stop',station(generated),project(generated).d,false],['stop',bars.valleyNB-.152,-3.82,false],
 ['stop',bars.valleySB+.152,-3.82,true],['stop',bars.valleySB+.152,3.82,true],
 ['warning',984,-4.4,true],                                         // W04b, Jun 2026
 ['black speed',1108,-3.95,true],                                   // W05b, Jun 2026
 ['bend',1448,4.5,false]];                                          // W08a, Sep 2019

// The pole line on the east and outer side continues past Guyot in every
// view from W02 to W09. Stations are spaced like the generated line south
// of Guyot and clear the mouths, stop signs and blades.
export const poles=[742,778,814,848,884,918,947,983,1019,1047,1083,1118,1146,1182,1218,1254,
 1290,1322,1350,1386,1422,1458,1492,1522,1552];
export let supports=[];

// From Valley to Terhune the east side is lawn to the curb. North of
// Terhune both sides are (W04a–W09b). Leave the corner returns concrete.
const valleyNorth=station(zebras[1])+1.6;
export const lawns=[[1,valleyNorth,nodes.hillside-5.3],[1,nodes.hillside+5.3,nodes.terhune-6.4],
 ...[-1,1].flatMap(side=>[[side,nodes.terhune+6.4,nodes.cuyler-5.3],[side,nodes.cuyler+5.3,nodes.end]])];

// Loomis (west) and Hillside (east) from the shared node, W04a. The zebra
// crosses Loomis only. Both bars face the junction on the approach lane.
const corner=[750.97,-1403.95];
function toward([x,z],along,side=0){
 const l=hypot(x-corner[0],z-corner[1]),ex=(x-corner[0])/l,ez=(z-corner[1])/l;
 return [corner[0]+ex*along+ez*side,corner[1]+ez*along-ex*side,atan2(ez,ex)]
}
export const sideStreets={crossing:[...toward([612.31,-1412.52],7),7,0,0],
 stops:[[[612.31,-1412.52],10],[[945.15,-1392.59],6.2]].map(([q,l])=>{
  const [x,z,t]=toward(q,l,3.82);return [x,z,t+PI,7,0,0]})};

// Valley stop posts, across the face from the sign point. The roadside
// generator skips its own sign where these posts already stand.
export const stopPosts=[-.14,.14];
const post=(x,z,a,u)=>[x+u*cos(a),z-u*sin(a)];
function clear(g,x,z,r){
 return !g.trunks.some(([a,b,w])=>hypot(x-a,z-b)<w+r)&&
  !g.solids.some(([a,b,c,d])=>x>a-r&&x<c+r&&z>b-r&&z<d+r)
}

function plates(g,p){
 const diamond=(key,draw)=>p.plate(key,256,256,c=>{
  c.fillStyle='#ecb13e';c.strokeStyle=ink;c.lineWidth=4;c.beginPath();
  for(const q of [[128,5],[251,128],[128,251],[5,128]])c.lineTo(...q);
  c.closePath();c.fill();c.stroke();c.fillStyle=ink;draw(c)
 },true);
 const school=(key,text)=>p.plate(key,240,text?352:240,c=>{
  c.lineJoin='round';c.lineCap='round';c.lineWidth=6;c.strokeStyle=ink;c.fillStyle='#e1f332';
  c.beginPath();for(const q of [[120,5],[232,103],[232,237],[8,237],[8,103]])c.lineTo(...q);
  c.closePath();c.fill();c.stroke();
  if(text){c.fillRect(28,256,184,88);c.strokeRect(28,256,184,88);p.print(c,text,120,301,155,42,ink)}
  c.fillStyle=ink;
  for(const [x,y,t] of [[92,113,.73],[151,89,1]]){
   c.beginPath();c.arc(x,y,15*t,0,2*PI);c.fill();c.lineWidth=19*t;
   for(const chain of [[[-37,64],[-14,24],[8,30],[31,61]],[[-6,26],[-12,75],[-42,121]],[[-12,73],[5,91],[11,124]]]){
    c.beginPath();for(const [u,v] of chain)c.lineTo(x+u*t,y+v*t);c.stroke()
   }
  }
 },true);
 return {
  warning:diamond('Walnut stop warning',c=>{
   c.fillRect(119,56,18,27);c.beginPath();c.moveTo(93,62);c.lineTo(128,28);c.lineTo(163,62);c.fill();
   c.beginPath();c.fillStyle='#bb312b';
   for(let j=0;j<8;j++)c.lineTo(128+56*cos((j+.5)*PI/4),151+56*sin((j+.5)*PI/4));
   c.closePath();c.fill()
  }),
  // No advisory plate: its digits are not legible at W08a.
  bend:diamond('Walnut bend',c=>{
   c.strokeStyle=ink;c.lineWidth=22;c.beginPath();c.moveTo(150,202);c.lineTo(150,140);
   c.quadraticCurveTo(150,92,104,88);c.stroke();
   c.beginPath();c.moveTo(64,88);c.lineTo(108,52);c.lineTo(108,124);c.fill()
  }),
  school:school('Walnut school'),ahead:school('Walnut school ahead','AHEAD'),
  cross:p.plate('Walnut cross traffic',256,128,(c,w,h)=>{
   c.fillStyle='#ecb13e';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=5;
   c.strokeRect(6,6,w-12,h-12);p.print(c,'CROSS TRAFFIC',128,45,218,32,ink);
   p.print(c,'DOES NOT STOP',128,88,218,32,ink)
  }),
  noParking:p.plate('Walnut no parking',150,300,(c,w,h)=>{
   c.fillStyle='#f8f6ee';c.fillRect(0,0,w,h);c.strokeStyle='#b0302a';c.lineWidth=6;
   c.strokeRect(8,8,w-16,h-16);p.print(c,'NO',75,100,116,74,'#b0302a');p.print(c,'PARKING',75,196,124,34,'#b0302a')
  }),
  // A plain bicycle. No route text is recorded on the Terhune plaque.
  bike:p.plate('Walnut bike route',192,128,(c,w,h)=>{
   c.fillStyle='#1f6b48';c.fillRect(0,0,w,h);c.strokeStyle='#f6f4ea';c.lineWidth=5;
   c.strokeRect(6,6,w-12,h-12);c.lineWidth=7;c.lineJoin='round';
   for(const x of [58,134]){c.beginPath();c.arc(x,82,24,0,2*PI);c.stroke()}
   c.beginPath();for(const q of [[58,82],[90,82],[120,48],[80,48],[58,82]])c.lineTo(...q);
   c.moveTo(120,48);c.lineTo(134,82);c.moveTo(90,82);c.lineTo(76,38);c.stroke()
  })
 }
}

// The Valley octagons match the generated roadside stop, on two narrow
// red posts with a small yellow plate below (Jun 2026). The diamonds
// follow lucas-middle.js. The school poles are yellow at W02b.
function sign(g,p,k,[kind,s,d,north]){
 const [x,z]=at(s,d),a=yaw(s)+(north?PI:0);
 if(!clear(g,x,z,.2))return;
 if(kind==='speed')return p.standard(x,z,a,p.speed,.557,.715,2);
 if(kind==='no parking')return p.standard(x,z,a,k.noParking,.3,.6,2.05);
 g.at(x,z,a);
 if(kind==='stop'){
  for(const u of stopPosts)g.pole(u,.115,0,.024,2.58,0x9e2f2a,.022,6);
  const rim=j=>g.xyz(.383*cos((j+.5)*PI/4),2.379+.383*sin((j+.5)*PI/4),.042);
  for(let j=0;j<8;j+=2)g.quad(g.xyz(0,2.379,.042),rim(j),rim(j+1),rim(j+2),grey);
  g.wall(0,1.988,.051,.782,.782,cream,p.stopChambers);
  g.box(0,1.62,.034,.61,.305,.02,grey);
  g.wall(0,1.62,.051,.61,.305,cream,k.cross);
  for(const u of stopPosts)g.trunks.push([...post(x,z,a,u),.04]);
  return g.at()
 }else if(kind==='warning'||kind==='bend'){
  g.pole(0,.12,0,.034,2.62,grey,.03,7);
  const back=(u,v)=>g.xyz(u,2.435+v,.045);
  g.quad(back(-.521,0),back(0,.521),back(.521,0),back(0,-.521),0x919594);
  g.wall(0,1.901,.062,1.068,1.068,0xffffff,k[kind])
 }else if(kind==='black speed'){
  g.pole(0,.128,0,.033,2.803,0x2c2e2f,.032,8);
  p.face(p.speed,0,2,.048,.557,.715,.023)
 }else{
  const ahead=kind==='school ahead';
  g.pole(0,.12,0,.031,ahead?3.02:2.82,ahead?grey:0xb3bf4f,.029,7);
  g.wall(0,ahead?2.25:2.047,.05,.878,ahead?1.288:.878,cream,ahead?k.ahead:k.school)
 }
 g.trunks.push([x,z,.065]);g.at()
}

function markings(g,p,mark){
 for(const [lo,hi] of yellows)for(const u of [-.116,.116])span(lo,hi,(a,b)=>mark(at(a,u),at(b,u),.107,p.yellow));
 // The Valley zebras keep their generated bars and gaps, with no rails.
 for(const [word,s,d,south] of words){
  const key=g.canvas('Walnut word '+word,480,512,c=>{
   c.scale(1,2.56);p.print(c,word,240,104,460,164,'#fffef6','Helvetica','900')
  },'leaf');
  g.at(...at(s,d),yaw(s)+(south?PI:0));
  g.floor(0,.031,0,2.28,3.16,p.white,key)
 }
 g.at()
}

// W03b: boards behind the speed plate. W04b: pickets on dark rails beside
// the west path. W05b: tall weathered boards. All stand beyond the walk.
function fences(g){
 const pickets=g.canvas('Walnut pickets',128,128,c=>{
  c.fillStyle='#e3d9c4';
  for(let i=0;i<4;i++){
   c.beginPath();for(const [u,v] of [[6,128],[6,18],[16,4],[26,18],[26,128]])c.lineTo(i*32+u,v);c.fill()
  }
 },'leaf');
 for(const [lo,hi,d,h,boards] of [[862,882,-7.55,1.75,true],[996,1014,-5.6,1.08,false],[1097,1117,-5.6,2,true]]){
  // Omit any bay that would reach a trunk. Share the posts between bays.
  const n=ceil((hi-lo)/2.4),pts=Array.from({length:n+1},(_,i)=>at(lo+(hi-lo)*i/n,d));
  const ok=pts.slice(1).map(([u,v],i)=>{const [x,z]=pts[i];return clear(g,(x+u)/2,(z+v)/2,hypot(u-x,v-z)/2+.1)});
  for(let i=0;i<n;i++){
   if(!ok[i])continue;
   const [x,z]=pts[i],[u,v]=pts[i+1],l=hypot(u-x,v-z);
   g.at(x,z,atan2(z-v,u-x));
   for(const e of ok[i+1]?[0]:[0,l])g.box(e,-.1,0,.1,h+.12,.1,0x6f604c);
   if(boards)g.wall(l/2,-.06,.055,l-.1,h,0xfff8ec,'Weathered boards',l/.923,1);
   else{
    for(const y of [.28,.78])g.box(l/2,y,-.02,l,.07,.045,0x3b3833);
    g.wall(l/2,-.04,.04,l,h,0xffffff,pickets,l/.64,1)
   }
  }
 }
 g.at()
}

// Drive plots meet the street margin. Collect their mouths on each side.
function mouths(buildings=[]){
 const out=[];
 for(const b of buildings)for(const poly of b.garden?.[0]?.[0]||[]){
  const near=poly[0].filter(([x,z])=>x>700&&x<790&&z< -1300&&z> -1910)
   .map(q=>project(q)).filter(q=>q.e<6&&abs(q.d)>4.6);
  if(near.length>1)out.push([Math.sign(near[0].d),min(...near.map(q=>q.s)),max(...near.map(q=>q.s))])
 }
 return out
}

// Lay lawn over the walk strip, keeping a 15 cm pale curb lip. The tint,
// height and UVs match the generated verges. At drives the apron crosses
// to the curb, 8 mm above the verge like the Mount Lucas walks.
function verges(g,drives){
 function strip(side,lo,hi,drive){
  const [y,inner,key,tint,scale]=drive?[.162,3.5,'asphalt',0xccc9c1,10]:[.154,3.65,'grass',0xe0e5bf,9.45];
  span(lo,hi,(a,b)=>{
   const pt=(m,d)=>{const [x,z]=at(m,side*d);return [x,y,z]};
   const q=side>0?[pt(a,inner),pt(a,5.3),pt(b,5.3),pt(b,inner)]:[pt(a,5.3),pt(a,inner),pt(b,inner),pt(b,5.3)];
   g.quad(...q,tint,key,1,1,1,q.flatMap(([x,,z])=>[x/scale,-z/scale]))
  })
 }
 for(const [side,lo,hi] of lawns){
  let m=lo;
  for(const [,a,b] of drives.filter(([k,a,b])=>k===side&&b>lo&&a<hi).sort((u,v)=>u[1]-v[1])){
   if(a>m)strip(side,m,a,false);
   strip(side,max(a,m),min(b,hi),true);m=max(m,min(b,hi))
  }
  if(hi>m)strip(side,m,hi,false)
 }
}

function wires(g,p,[x,z,h],[u,v,y]){
 g.at();const len=hypot(x-u,z-v);
 for(const [dy,side,r] of [[0,.714,.016],[0,-.714,.016],[-2.48,0,.031],[-2.826,.12,.018]]){
  const q=t=>[x+(u-x)*t+(z-v)*side/len,h+(y-h)*t+dy-.076*len*t*(1-t),z+(v-z)*t+(u-x)*side/len];
  for(let k=0;k<8;k++)p.tube(q(k/8),q((k+1)/8),r,0x292d2d,3)
 }
}

function utilities(g,p,k,drives){
 const height=(x,z)=>10.671+.451*cos(.007*x+.02*z),rows=[];
 let lamp=null;
 for(const s0 of poles){
  for(const n of [0,1.5,-1.5,3,-3,4.5,-4.5]){
   const s=s0+n,[x,z]=at(s,4.2);
   if(drives.some(([side,a,b])=>side>0&&s>a-.8&&s<b+.8)||!clear(g,x,z,.45))continue;
   rows.push([x,z,height(x,z),rows.length%5===1]);
   if(s0===1146)lamp=[x,z,s];
   break
  }
 }
 supports=rows.map(([x,z])=>[x,z]);
 if(rows.length<2)return;
 overhead(g,p,rows);
 // Continue from the last generated Walnut pole, south of Guyot.
 wires(g,p,[743.725,-1080.473,height(743.725,-1080.473)],rows[0]);
 // W05a: a lamp arm over the road from the pole north of Terhune.
 if(lamp){
  const [x,z,s]=lamp;g.at(x,z,yaw(s));
  p.tube([0,6.55,0],[-1.7,6.85,0],.035,grey,5);
  g.box(-1.95,6.74,0,.62,.15,.3,0x70746f);g.box(-1.95,6.72,0,.48,.02,.2,0xf3efdc)
 }
 // W05a: green plaque under the generated Terhune blades.
 g.at(759.039,-1500.697,yaw(nodes.terhune-4));
 p.face(k.bike,0,2.02,.04,.42,.28,.02);
 g.at()
}

function mapped(roads){
 const path=ways.flatMap((id,i)=>roads.find(r=>r.id===id)?.path.slice(i?1:0)??[]);
 return path.length===line.length&&path.every((q,i)=>q[0]===line[i][0]&&q[1]===line[i][1])
}

export function walnutReview(g,p,paint,mark){
 if(!mapped(g.town.network.roads)){
  console.warn('Walnut review skipped: the mapped Walnut centerline has changed.');
  return paint
 }
 g.at();
 const k=plates(g,p),drives=mouths(g.town.neighborhood.buildings);
 markings(g,p,mark);
 for(const row of signs)sign(g,p,k,row);
 fences(g);
 verges(g,drives);
 utilities(g,p,k,drives);
 // Valley southbound bar on the west lane, Loomis zebra and side bars.
 const s=bars.valleySB+.152,a=yaw(s);
 const valley=[...at(s,-3.82),atan2(cos(a),sin(a)),7,0,0];
 return {...paint,stops:[...paint.stops,valley,...sideStreets.stops],
  crossings:[...paint.crossings,sideStreets.crossing]}
}
