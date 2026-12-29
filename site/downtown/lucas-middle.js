// Mount Lucas, from the Laurel approach through Red Hill. The June 2026
// views at 103, 121, 151 and 171 establish the order of the sidewalks,
// fences and markings. The Red Hill approach uses December 2021 views.
// All offsets and dimensions below are visual estimates in metres.
const {PI,hypot,atan2,sin,cos}=Math;

// Distances start just north of Valley. Anchor to the mapped Jefferson
// junction. A positive offset lies to a northbound walker's right.
// In g.at(...at(m,d),yaw(m)) the local -Z axis points up Mount Lucas.
export function lucasAxis(roads){
 const runs=roads.filter(r=>r.open&&r.name==='Mount Lucas Road').sort((a,b)=>b.path[0][1]-a.path[0][1]);
 const path=runs.flatMap((r,i)=>r.path.slice(i?1:0));
 const d=[0];
 for(let i=1;i<path.length;i++)d.push(d[i-1]+hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
 const zero=d[path.findIndex(([x,z])=>x===477.35&&z===-1850.19)]-653.02151;
 const nodes=d.map(v=>v-zero),last=nodes.length-1;
 const clamp=m=>Math.max(nodes[0],Math.min(nodes[last],m));
 const index=m=>Math.max(1,nodes.findIndex(v=>v>=clamp(m)));
 const angle=i=>atan2(path[i-1][0]-path[i][0],path[i-1][1]-path[i][1]);
 // Miter the offsets at bends to keep the edges of the path continuous.
 function edge(i,u){
  const a=angle(Math.max(1,i)),b=angle(Math.min(i+1,last)),s=u/(1+cos(a-b));
  return [path[i][0]+s*(cos(a)+cos(b)),path[i][1]-s*(sin(a)+sin(b))]
 }
 function at(m,u=0){
  const i=index(m),t=(clamp(m)-nodes[i-1])/(nodes[i]-nodes[i-1]);
  const [x,z]=edge(i-1,u),[a,b]=edge(i,u);
  return [x+t*(a-x),z+t*(b-z)]
 }
 function span(lo,hi,draw){
  const cuts=[clamp(lo),...nodes.filter(m=>m>lo&&m<hi),clamp(hi)];
  for(let i=1;i<cuts.length;i++)if(cuts[i]>cuts[i-1])draw(cuts[i-1],cuts[i])
 }
 return {at,span,yaw:m=>angle(index(m)),length:nodes[last]}
}

// Dark path against the east curb. Use the same coordinates and UVs
// on both sides of the join at 790. Leave the crossing ramps exposed.
export function lucasWalk(g,{at,span},lo,hi){
 const vertex=(m,d)=>{const [x,z]=at(m,d);return [x,.162,z]};
 span(lo,hi,(a,b)=>{
  const corners=[vertex(a,4.46),vertex(a,6.39),vertex(b,6.39),vertex(b,4.46)];
  g.quad(...corners,0x999995,'asphalt',1,1,1,corners.flatMap(([x,,z])=>[x/10,-z/10]))
 })
}

function stop(g,p,[x,z],angle,post=0x828985){
 g.at(x,z,angle);
 g.pole(0,.113,0,.038,2.62,post,.035,7);
 // The shared plate has a polygon offset that can show the words
 // through its back at a glancing angle. Keep that material unchanged.
 const face='Mount Lucas stop face';
 if(!g.mats.has(face)){
  const material=g.mats.get(p.stopChambers).clone();
  material.side=g.T.FrontSide;
  g.mats.set(face,material)
 }
 const rim=i=>g.xyz(.423*cos((i+.5)*PI/4),2.346+.423*sin((i+.5)*PI/4),.043);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.346,.043),rim(i+2),rim(i+1),rim(i),0x949b98);
 g.wall(0,1.953,.053,.786,.786,0xfffdf4,face);
 g.trunks.push([x,z,.064]);
 g.at()
}

function jefferson(g,p,paint,mark,{at,yaw}){
 // Viewed from 476 Jefferson the east end is farther north. Keep the
 // bars parallel to Jefferson and shift their centers along the skew.
 for(let i=-4;i<=4;i++){
  const x=476.8+i*.793,z=-1840.31-i*.378;
  mark([x-.042,z+1.074],[x+.042,z-1.074],.433,p.white,.027)
 }
 // A kink in the approach bar at 171 brings its outer end back to the
 // curb drain. The far stop sits before the existing Mount Lucas zebra.
 // Join the 37 cm stripes on a common miter to close the bend.
 const edge=(m,d)=>{const [x,z]=at(m,d);return [x,.028,z]};
 const a=edge(636.666,2.131),b=edge(637.014,2.349);
 g.quad(edge(636.915,.157),a,b,edge(637.285,.203),p.white,'traffic paint',.9,.232);
 g.quad(a,edge(633.823,3.984),edge(634.027,4.296),b,p.white,'traffic paint',1.51,.232);
 mark(at(671.54,-.18),at(671.54,-4.147),.372,p.white,.028);
 stop(g,p,at(632.39,4.721),yaw(632),0xa42c29);
 stop(g,p,at(671.87,-4.73),yaw(672)+PI);
 g.streetAsset('hydrant',...at(670.91,4.76),yaw(671),.237);
 g.at();
 // Clip just the center stripe arriving from Laurel. The shared data
 // retains the other zebra and both Jefferson arms for their own passes.
 const lines=paint.lines.map(row=>{
  const [type,path]=row;
  if(type!=='center'||path.at(-3)?.[0]!==459.61||path.at(-2)[0]!==477.35)return row;
  return [type,[...path.slice(0,-2),at(636.94)]]
 });
 return {...paint,lines,crossings:paint.crossings.filter(c=>c[5]!==8949756660)}
}

function redHill(g,p,mark,{at,yaw}){
 // Southbound only. From the opposite direction AHEAD is nearer the
 // junction, upside down. The five bars stop short of the bike strip.
 for(const [word,m] of [['STOP',721.6],['AHEAD',716.95]]){
  const key=g.canvas('Lucas word '+word,480,512,c=>{
   c.scale(1,2.56);
   p.print(c,word,240,104,460,164,'#fffef6','Helvetica','900')
  },'leaf');
  g.at(...at(m,-1.594),yaw(m)+PI);
  g.floor(0,.031,0,2.28,3.16,p.white,key)
 }
 g.at();
 for(let i=0;i<5;i++){
  const m=694.6+i*.663;
  mark(at(m,-.547),at(m,-2.93),.176,p.white,.027)
 }
}

function shoulders(g,mark,{at,yaw,span}){
 const edge=(lo,hi,d)=>span(lo,hi,(a,b)=>mark(at(a,d),at(b,d),.109));
 // Short gaps for the two zebras, the Laurel and Red Hill mouths and
 // the stop lines. The northern offsets continue into lucas-x-07.
 for(const u of [-3.065,3.065])edge(358,395.69,u);
 edge(398.86,635.48,3.065);
 edge(398.86,399.78,-3.065);
 for(let i=0;i<4;i++)edge(410.7+i*2.57,411.91+i*2.57,-3.065);
 edge(420.98,636.94,-3.065);
 edge(670.47,790,3.065);
 edge(671.75,708.9,-3.065);
 edge(720.66,790,-3.065);
 for(const m of [426.51,635.76]){
  g.at(...at(m,-3.745),yaw(m)+PI/2);
  g.floor(0,.033,0,2.946,1.205,0xffffff,'Harrison cycle stencil')
 }
 g.at()
}

// The west path in the model is continuous. Put both kinds of fence
// beyond its outer edge instead of blocking part of the walking line.
function westSide(g,p,{at,yaw}){
 function fence(lo,hi,boards){
  const d=boards?-6.985:-9.311;
  const [x,z]=at(lo,d),[u,v]=at(hi,d),length=hypot(u-x,v-z);
  const n=Math.round(length/2.66),size=length/n;
  g.at(x,z,atan2(z-v,u-x));
  for(let i=0;i<=n;i++){
   g.box(i*size,-.106,0,.142,boards?1.962:1.217,.142,0x796a57);
   if(i===n)break;
   const center=(i+.5)*size;
   if(boards)g.wall(center,.039,.027,size-.089,1.726,0xfff8ec,'Weathered boards',3,1);
   for(const h of boards?[.325,1.39]:[.356,.816]){
    g.box(center,h,-.04,size-.074,.105,.102,0x81705a)
   }
  }
 }
 fence(415.32,441.03,false);
 fence(527.14,575.93,true);
 // Existing pedestrian plates from roadside.js. Viewed looking back
 // toward Laurel from 121, they stand in front of the split rails.
 const [x,z]=at(429.1,-6.303);
 g.at(x,z,yaw(429.1)+PI);
 g.pole(0,.123,0,.034,3.451,0x909490,.032,6);
 p.face('Nassau pedestrian ahead',0,2.154,.051,.647,.321,.034);
 g.wall(0,2.523,.061,1.076,1.076,0xfffdf4,'Nassau walking symbol');
 const diamond=(u,h)=>g.xyz(u,3.061+h,.045);
 g.quad(diamond(-.528,0),diamond(0,.528),diamond(.528,0),diamond(0,-.528),0x959a97);
 g.trunks.push([x,z,.056]);
 // The stop at the eight-bar crossing belongs to Laurel Road.
 stop(g,p,[300.808,-1673.46],-2.62)
}

// At 197 the pale screen stands farther back than the boards at 151.
// Its turn is visible from both the southbound and westward views.
// Keep the end on the lawn, clear of house 651473733 and its drive.
function redHillFence(g,{at}){
 const key=g.canvas('Lucas pale boards',256,256,c=>{
  c.fillStyle='#988e7d';
  c.fillRect(0,0,256,256);
  for(let i=0;i<8;i++){
   c.fillStyle=['#d9cdb6','#ddd1be','#d5c8b7'][i%3];
   c.fillRect(32*i+1,0,30,256);
   c.fillStyle='#807669';
   for(const y of [51,202])c.fillRect(32*i+14,y,3,2)
  }
 });
 const bend=at(750.5,-11.81);
 for(const [[x,z],[u,v],first] of [[at(728.2,-9.81),bend,0],[bend,at(750.5,-35.2),1]]){
  const length=hypot(u-x,v-z),n=Math.round(length/2.56),step=length/n;
  g.at(x,z,atan2(z-v,u-x));
  for(let i=first;i<=n;i++)g.box(step*i,-.109,0,.151,2.403,.151,0xd2c3ac);
  for(let i=0;i<n;i++)g.wall(step*(i+.5),-.07,0,step-.073,2.282,0xfffdf9,key,2)
 }
 g.at()
}

// 121 Mount Lucas, June 2026. The drive interrupts the wall and dark
// path. Dense growth conceals its destination. Model only its apron.
function laurelEdge(g,{at}){
 const vertex=(m,d,y)=>{const [x,z]=at(m,d);return [x,y,z]};
 const path=vertex(426.17,4.46,.162),north=vertex(433.28,4.46,.162);
 const a=vertex(426.17,6.39,.162),b=vertex(433.28,6.39,.162);
 g.quad(path,a,b,north,0xece6dc,'concrete',1.128,4.18);
 const c=vertex(427.03,8.82,.024),d=vertex(432.42,8.82,.024);
 g.quad(a,c,d,b,0xddd7cc,'concrete',1.52,3.68);
 for(const [u,v] of [[a,c],[b,d]])g.quad(u,v,[v[0],-.07,v[2]],[u[0],-.07,u[2]],0xb6b1a7);
 for(const [lo,hi] of [[408.62,426.17],[433.28,448.74]]){
  const [x,z]=at(lo,6.674),[u,v]=at(hi,6.674);
  const length=hypot(x-u,z-v),n=Math.ceil(length/1.65),w=length/n;
  g.at(x,z,atan2(z-v,u-x));
  for(let j=0;j<n;j++){
   g.box((j+.5)*w,-.109,0,w,.687,.366,0xc69889,'Witherspoon fieldstone',1.809);
   g.box((j+.5)*w,.576,0,w-.009,.051,.397,j%2?0x876252:0x735346)
  }
  g.at();
  for(let s=lo+.42;s<hi;s+=1.21){
   const [a,b]=at(s,8.117);
   g.plant(a,b,1.13+.186*cos(s),1.169,0x91af6e,9)
  }
 }
}

export function lucasMiddle(g,p,paint,mark){
 const frame=lucasAxis(g.town.network.roads);
 const reviewed=jefferson(g,p,paint,mark,frame);
 redHill(g,p,mark,frame);
 shoulders(g,mark,frame);
 westSide(g,p,frame);
 redHillFence(g,frame);
 laurelEdge(g,frame);
 for(const [lo,hi] of [[358,395.64],[398.89,426.17],[433.28,638.91],[656.4,666.9],[670.3,790]])lucasWalk(g,frame,lo,hi);
 return reviewed
}
