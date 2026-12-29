// Birch Avenue from Bayard Lane to Witherspoon Street. Distances m run
// east from the mapped Bayard node and match field stations Bi01-Bi06
// (June 2023, December 2021 and June 2026). A positive offset d lies to an
// eastbound walker's right, the south verge. The nodes, both end crossings
// and the Witherspoon stop bar and sign are mapped and pass through intact.
// Every position, size and height below is a visual estimate from the
// notes. The transverse bars near Race and John await closer views.
import {overhead} from './approaches.js';

const {PI,hypot,atan2,cos,sin,ceil}=Math;
export const BIRCH_WAY=11647879;
const ink='#242927',lime='#d9ef3c',cream=0xfaf8ed,grey=0x8f948e,metal=0x989e9d;

export const birchLayout={
 // Bi01 west and Bi06 east. Each short pair ends at the mapped Witherspoon
 // stop bar or about 1.2 m short of the Bayard zebra, which has no mapped
 // stop bar. Both 15 m lengths are estimates.
 pairs:[[8.3,23.3],[565.2,580.23]],
 // Every view puts the wires on the south side. Spacing is inferred.
 // Bi02, Bi03, Bi04 and Bi06 place poles near 172, 266, 334 and 566.
 // From Bi06 the transformer is visible to the west above the low hedge.
 supports:[24,61,99,137,172,233,266.5,300,334,370,418,455,492,528,566],
 supportOffset:3.95,
 transformer:528,
 signs:[
  [58,3.9,'speed'],      // Bi01 east, white 25 plate on the south verge
  [264.3,3.9,'speed'],   // Bi03 east, close to a pole by a small porch
  [331.5,3.9,'school'],  // Bi03 east crossing warning, back seen from Bi04 west
  [388.5,3.9,'cross'],   // Bi04 east, after the hydrant, short of John
  [407.6,-3.9,'cross'],  // Westbound, opposite corner in September 2019
  [432,-3.9,'ahead'],    // Bi05 west, yellow post over an AHEAD plate
  [9.6,-3.9,'stop']      // Bi01 west, Bayard stop for westbound traffic
 ],
 hydrant:[384,4],        // Bi04 east and Bi05 west, before the John corner
 // [from, to, offset, top, tint] behind the walk. Garden paths are unmapped.
 hedges:[[188,206,5.85,1.2,0x5d7744],[228,248,5.85,1.8,0x4f6a3c],
         [228,248,-5.85,1.8,0x4f6a3c],[518,552,5.85,.85,0x6a8450]]
};

// The mapped way starts at Witherspoon. Reverse it so m grows eastward.
// In g.at(...at(m,d),yaw(m)) the local -Z axis points east, so a face on
// local +Z is read by eastbound traffic.
export function birchAxis(path){
 const pts=[...path].reverse(),nodes=[0];
 for(let i=1;i<pts.length;i++)
  nodes.push(nodes[i-1]+hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
 const reach=m=>{let i=1;while(i<pts.length-1&&nodes[i]<m)i++;return i};
 function at(m,d=0){
  const i=reach(m),[x,z]=pts[i-1],[u,v]=pts[i],l=nodes[i]-nodes[i-1],t=(m-nodes[i-1])/l;
  return [x+(u-x)*t-(v-z)*d/l,z+(v-z)*t+(u-x)*d/l]
 }
 const yaw=m=>{const i=reach(m),[x,z]=pts[i-1],[u,v]=pts[i];return atan2(x-u,z-v)};
 return {at,yaw,length:nodes.at(-1)}
}

// Canvas outlines, anticlockwise as seen from the front.
const PENTAGON=[[232,237],[232,103],[120,5],[8,103],[8,237]];
const PLATE=[[212,344],[212,256],[28,256],[28,344]];
const OCTAGON=[...Array(8)].map((_,j)=>[128+126*cos((j+.5)*PI/4),128-126*sin((j+.5)*PI/4)]);
const outline=(pts,w,h)=>pts.map(([x,y])=>[x/w-.5,1-y/h]);

function plates(p){
 const children=c=>{
  c.lineCap='round';c.fillStyle=c.strokeStyle=ink;
  for(const [x,y,t] of [[92,113,.73],[151,89,1]]){
   c.beginPath();c.arc(x,y,15*t,0,2*PI);c.fill();c.lineWidth=19*t;
   for(const chain of [[[-37,64],[-14,24],[8,30],[31,61]],[[-6,26],[-12,75],[-42,121]],[[-12,73],[5,91],[11,124]]]){
    c.beginPath();for(const [u,v] of chain)c.lineTo(x+u*t,y+v*t);c.stroke()
   }
  }
 };
 const pentagon=c=>{
  c.lineJoin='round';c.lineWidth=6;c.strokeStyle=ink;c.fillStyle=lime;
  c.beginPath();for(const q of PENTAGON)c.lineTo(...q);c.closePath();c.fill();c.stroke();
  children(c)
 };
 return {
  school:p.plate('Birch school',240,240,pentagon,true),
  cross:p.plate('Birch crossing',240,352,c=>{
   pentagon(c);c.fillStyle=lime;c.strokeStyle=ink;c.lineWidth=6;
   c.fillRect(28,256,184,88);c.strokeRect(28,256,184,88);
   c.fillStyle=ink;c.beginPath();
   for(const q of [[173,269],[187,284],[109,320],[125,331],[59,331],[92,279],[94,302]])c.lineTo(...q);
   c.closePath();c.fill()
  },true),
  ahead:p.plate('Birch school ahead',240,352,c=>{
   pentagon(c);c.fillStyle=lime;c.strokeStyle=ink;c.lineWidth=6;
   c.fillRect(28,256,184,88);c.strokeRect(28,256,184,88);
   p.print(c,'AHEAD',120,301,155,42,ink)
  },true),
  stop:p.plate('Birch stop',256,256,c=>{
   for(const [r,color] of [[126,'#f4f2ea'],[116,'#b8282a']]){
    c.fillStyle=color;c.beginPath();
    for(let j=0;j<8;j++)c.lineTo(128+r*cos((j+.5)*PI/4),128+r*sin((j+.5)*PI/4));
    c.fill()
   }
   p.print(c,'STOP',128,131,190,78,'#f4f2ea')
  },true)
 }
}

// One post and face. A plain metal back follows each outline, wound in
// reverse so it faces away from the print.
function mount(g,[x,z],angle,key,w,h,y,shapes,post=grey){
 g.at(x,z,angle);
 g.pole(0,.12,0,.034,y+.8*h-.12,post,.031,6);
 g.wall(0,y,.057,w,h,cream,key);
 for(const s of shapes){
  const n=s.length,q=([u,v])=>g.xyz(u*w,y+v*h,.045);
  const c=q(s.reduce(([a,b],[u,v])=>[a+u/n,b+v/n],[0,0]));
  for(let j=0;j<n;j+=2)g.quad(c,q(s[(n-j)%n]),q(s[(2*n-j-1)%n]),q(s[(2*n-j-2)%n]),metal)
 }
 g.trunks.push([x,z,.07]);g.at()
}

function signs(g,p,{at,yaw}){
 const k=plates(p);
 const tall=[outline(PENTAGON,240,352),outline(PLATE,240,352)];
 for(const [m,d,kind] of birchLayout.signs){
  const pos=at(m,d),angle=yaw(m)+(d<0?PI:0);
  if(kind==='speed')p.standard(...pos,angle,p.speed,.457,.61,1.99);
  else if(kind==='stop')mount(g,pos,angle,k.stop,.762,.762,1.95,[outline(OCTAGON,256,256)]);
  else if(kind==='school')mount(g,pos,angle,k.school,.762,.762,1.95,[outline(PENTAGON,240,240)]);
  else mount(g,pos,angle,k[kind],.762,1.118,1.6,tall,0xd8bf3a)
 }
}

// Low yellow barrel with side outlets and a pumper nozzle toward the road.
function hydrant(g,{at,yaw}){
 const [m,d]=birchLayout.hydrant,[x,z]=at(m,d),y=.147,yellow=0xdcb32c;
 g.at(x,z,yaw(m)+(d>0?-PI/2:PI/2));
 g.pole(0,y,0,.13,.05,yellow,.13,10);
 g.pole(0,y+.05,0,.1,.5,yellow,.094,10);
 g.pole(0,y+.55,0,.125,.05,yellow,.125,10);
 g.pole(0,y+.6,0,.105,.12,yellow,.04,10);
 g.pole(0,y+.72,0,.025,.05,0x6f6a55,.02,5);
 g.box(0,y+.36,0,.34,.075,.075,yellow);
 g.box(0,y+.33,.07,.11,.11,.1,yellow);
 g.trunks.push([x,z,.17]);g.at()
}

// Clipped hedges in one or two layers. Plants add no collision.
function planting(g,{at}){
 for(const [a,b,d,top,tint] of birchLayout.hedges){
  const layers=ceil((top-.4)/.7);
  for(let m=a;m<b;m+=.7)for(let k=1;k<=layers;k++)
   g.plant(...at(m,d+.08*(g.rnd()-.5)),(top-.45)*k/layers+.06*g.rnd(),.52+.06*g.rnd(),tint,9)
 }
}

export function birchReview(g,p,paint,mark){
 const road=g.town.network.roads.find(r=>r.id===BIRCH_WAY);
 if(!road)throw new Error('Birch Avenue way '+BIRCH_WAY+' is missing');
 const frame=birchAxis(road.path),{supports,supportOffset,transformer}=birchLayout;
 g.at();
 overhead(g,p,supports.map(m=>[...frame.at(m,supportOffset),10.6,m===transformer?1:0]));
 signs(g,p,frame);
 hydrant(g,frame);
 planting(g,frame);
 g.at();
 // lanes() draws each added centre run as a double yellow. All other
 // entries, including both end crossings, are passed through unchanged.
 const pairs=birchLayout.pairs.map(([a,b])=>['center',[frame.at(a),frame.at(b)]]);
 return {...paint,lines:[...paint.lines,...pairs]}
}
