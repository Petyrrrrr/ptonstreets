// East Stanworth Drive, mapped way 11647224, from field stations Ea01 and
// Ea02 (June 2026). Distances m run along the mapped path from its South
// Stanworth end. A positive offset d lies to the right of a walker heading
// toward North Stanworth. Ea01 sits at m 39.991 d .427 and Ea02 at
// m 110.239 d 1.14. The only mapped paint, the crossing at the node m 51.02,
// passes through untouched. Every position, size and height below is a
// visual estimate from the two notes. Pano labels that say "N Stanworth" are
// ignored. This module follows the project's East Stanworth geometry only.

const {PI,hypot,atan2}=Math;
export const EAST_WAY=11647224;
const ink='#1f2423',yellow='#ecc23e',grey=0x8f948e,metal=0x989e9d;

export const eastLayout={
 crossing:51.02,
 // Ea01 a: a yellow walking sign with a down arrow beneath, on the right
 // before the crossing. The back of the opposite sign is seen across the
 // road. Both are set about 3 m from the mapped node, in the grass verge.
 signs:[[48,3.9],[54,-3.9]],
 // Ea01 a: diagonal white hatching in the left lane just past the crossing.
 // Extent, stripe angle and spacing are estimates. No outline was noted.
 hatch:{from:53.5,to:59.5,inner:-.55,outer:-3.05,step:1.2,width:.3,y:.026},
 // Two separate sightings, each on the left verge (d<0) as noted.
 // Ea01 b looks back toward m<40 past a short parallel parking row.
 // Ea02 a looks ahead to the hydrant beside the path, before black
 // handrails. The stations along the road are only estimated.
 hydrants:[[33,-3.95],[116,-3.95]]
};

// Mapped node order (no reversal). In g.at(...at(m,d),yaw(m)) local +Z
// faces back down the road, toward traffic travelling to larger m.
export function eastAxis(path){
 const nodes=[0];
 for(let i=1;i<path.length;i++)
  nodes.push(nodes[i-1]+hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
 const reach=m=>{let i=1;while(i<path.length-1&&nodes[i]<m)i++;return i};
 function at(m,d=0){
  const i=reach(m),[x,z]=path[i-1],[u,v]=path[i],l=nodes[i]-nodes[i-1],t=(m-nodes[i-1])/l;
  return [x+(u-x)*t-(v-z)*d/l,z+(v-z)*t+(u-x)*d/l]
 }
 const yaw=m=>{const i=reach(m),[x,z]=path[i-1],[u,v]=path[i];return atan2(x-u,z-v)};
 return {at,yaw,length:nodes.at(-1)}
}

// Diagonal stripes clipped to the hatched box, as [[m,d],[m,d]] pairs.
export function hatchStripes({from,to,inner,outer,step}){
 const rows=[];
 for(let c=from-(inner-outer);c<to;c+=step){
  // The stripe runs m = c + (d - outer), so it rises 45° across the lane.
  const lo=Math.max(outer,outer+from-c),hi=Math.min(inner,outer+to-c);
  if(hi-lo>.3)rows.push([[c+lo-outer,lo],[c+hi-outer,hi]])
 }
 return rows
}

function plates(p){
 const walker=p.plate('East Stanworth walker',256,256,c=>{
  c.fillStyle=yellow;c.strokeStyle=ink;c.lineWidth=6;c.lineJoin='round';
  c.beginPath();for(const q of [[128,5],[251,128],[128,251],[5,128]])c.lineTo(...q);
  c.closePath();c.fill();c.stroke();
  c.fillStyle=ink;c.beginPath();c.arc(138,72,16,0,2*PI);c.fill();
  c.lineCap='round';c.lineWidth=16;
  for(const chain of [[[100,128],[126,102],[158,124]],[[132,94],[120,150]],
                      [[120,150],[94,196]],[[120,150],[148,172],[158,204]]]){
   c.beginPath();for(const q of chain)c.lineTo(...q);c.stroke()
  }
 },true);
 // Plain diagonal arrow pointing down toward the crossing. No lettering.
 const arrow=p.plate('East Stanworth arrow',256,128,c=>{
  c.fillStyle=yellow;c.fillRect(0,0,256,128);c.strokeStyle=ink;c.lineWidth=6;
  c.strokeRect(5,5,246,118);c.translate(128,64);c.rotate(3*PI/4);c.fillStyle=ink;
  c.beginPath();
  for(const q of [[-58,-9],[22,-9],[22,-28],[58,0],[22,28],[22,9],[-58,9]])c.lineTo(...q);
  c.closePath();c.fill()
 });
 return {walker,arrow}
}

// One post with a 0.76 m diamond, a plain metal back and the arrow plate.
export const SIGN={size:.762,bottom:1.98};
function signs(g,p,{at,yaw}){
 const k=plates(p),{size:w,bottom:y}=SIGN,r=w/2;
 for(const [m,d] of eastLayout.signs){
  const [x,z]=at(m,d);
  g.at(x,z,yaw(m)+(d<0?PI:0));
  g.pole(0,.12,0,.034,y+w-.12,grey,.031,6);
  g.wall(0,y,.057,w,w,0xffffff,k.walker);
  const back=(u,v)=>g.xyz(u,y+r+v,.045);
  g.quad(back(-r,0),back(0,r),back(r,0),back(0,-r),metal);
  p.face(k.arrow,0,y-.38,.05,.61,.305,.03,grey);
  g.trunks.push([x,z,.07])
 }
 g.at()
}

// The shared hydrant asset registers its own collision radius.
function hydrants(g,{at,yaw}){
 for(const [m,d] of eastLayout.hydrants){
  g.streetAsset('hydrant',...at(m,d),yaw(m)-Math.sign(d)*PI/2,.24);
  g.at()
 }
}

function hatching(p,mark,{at}){
 const {width,y}=eastLayout.hatch;
 for(const [[a,u],[b,v]] of hatchStripes(eastLayout.hatch))
  mark(at(a,u),at(b,v),width,p.white,y)
}

export function eastReview(g,p,paint,mark){
 const road=g.town.network.roads.find(r=>r.id===EAST_WAY);
 if(!road)throw new Error('East Stanworth way '+EAST_WAY+' is missing');
 const frame=eastAxis(road.path);
 g.at();
 signs(g,p,frame);
 hydrants(g,frame);
 hatching(p,mark,frame);
 g.at();
 // Crossings, stops and lines are returned unchanged for lanes().
 return paint
}
