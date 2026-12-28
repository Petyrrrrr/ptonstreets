// Cut a roof into planar pieces over a footprint. Courtyard holes and
// re-entrant corners are kept by cutting each triangulated face separately.
// The plane of lowest height at a point is the visible pitch there.
import * as T from '../streets/three.js';
const {sin,cos,min,max,abs,hypot}=Math;
const at=([a,b,c],x,z)=>a*x+b*z+c;
const mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
const sub=(p,q)=>[p[0]-q[0],p[1]-q[1],p[2]-q[2]];

function planes([h,rise,type,x,z,angle,a,b]){
 if(type==='flat'||!rise)return [[0,0,h]];
 const cs=cos(angle),sn=sin(angle),s=rise/b,roof=[];
 for(const t of [-s,s])roof.push([-sn*t,cs*t,h+rise+t*(sn*x-cs*z)]);
 if(type==='hip'){
  const tip=min(a*.82,b),r=rise/tip;
  for(const t of [-r,r])roof.push([cs*t,sn*t,h+a*r-t*(cs*x+sn*z)])
 }
 return roof
}

function clip(polygon,plane){
 let points=[],p=polygon[polygon.length-1],u=at(plane,...p);
 for(const q of polygon){
  const v=at(plane,...q);
  if(u<0!==v<0)points.push(mix(p,q,u/(u-v)));
  if(v>=0)points.push(q);
  u=v;p=q
 }
 return points
}

// A roof vertex at every pitch break prevents daylight above a gable.
export function envelope(plan,roof,cap,wall){
 const [eave,,type]=roof,pitches=planes(roof);
 const rings=plan.map(ring=>ring.map(([x,z])=>new T.Vector2(x,z)));
 const faces=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1));
 const points=plan.flat();
 for(const plane of pitches){
  const tests=pitches.filter(q=>q!==plane).map(q=>sub(q,plane));
  for(const [i,j,k] of faces){
   let p=[points[i],points[k],points[j]];
   for(const test of tests){
    p=clip(p,test);
    if(p.length<3)break
   }
   if(p.length>=3)cap(p.map(([x,z])=>[x,max(eave,at(plane,x,z)),z]))
  }
 }
 for(const ring of plan)for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length];
  if(hypot(a[0]-b[0],a[1]-b[1])<.007)continue;
  const u=pitches.map(q=>at(q,...a)),v=pitches.map(q=>at(q,...b)),cuts=[0,1];
  const height=t=>max(eave,min(...u.map((y,j)=>y+(v[j]-y)*t)));
  for(let j=0;j<u.length;j++)for(let k=0;k<j;k++){
   const d=u[j]-u[k],e=v[j]-v[k];
   if(abs(d-e)<1e-5)continue;
   const t=d/(d-e);
   if(t>.00001&&t<.99999&&u[j]+t*(v[j]-u[j])<=height(t)+1e-4)cuts.push(t)
  }
  cuts.sort((a,b)=>a-b);
  let last=0;
  for(let j=1;j<cuts.length;j++){
   const t=cuts[j];
   if(t-last<1e-6)continue;
   wall(mix(a,b,last),mix(a,b,t),height(last),height(t),type);
   last=t
  }
 }
}
