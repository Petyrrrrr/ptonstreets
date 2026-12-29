import {frontageLimits,backOfWalk} from './nassau-corridor.js';

// Rectangle limits of the original walk. Keep the established route, spurs and
// entrance margins independent of the new Nassau sidewalk and street network.
const original=[
 [-151.8,-69.99,-115,-60.17],[-156.06,-180,-141.1,-61.36],[-128.2,-60,-125,-14],
 [-288,-13.32,23.95,15.7],[-155.6,-185.96,-35.14,-172.04],[-89.23,-180,-68.39,-171.48],
 [-155.81,-190.84,-126.35,-182],[-127.7,-73.85,-91.12,0],[-124,-74.13,-57.36,-59.82],
 [-71.37,-184,-57.45,-60.42],[-8.5,-34.4,9.21,0],[-247.7,-31,-239,0],
 [-145,-170,-138.2,-75],[-145,-117.77,-113.22,-115.33],[-145,-76,-130.2,-68.12],
 [-158.17,-75.1,-146,-62.01],[-140,-138.12,-134.28,-136.34]
];
const {abs,min,max,floor,ceil}=Math;
const cellSize=12;
const cell=v=>floor(v/cellSize);
const id=(i,j)=>i*65536+j;

export function makeWalk(solids,trunks,network,walks=[]){
 const bins=new Map();
 const areas=[];
 function index(x0,z0,x1,z1,type,value){
  for(let i=cell(x0);i<=cell(x1);i++)for(let j=cell(z0);j<=cell(z1);j++){
   const key=id(i,j);
   let bin=bins.get(key);
   if(!bin){bin={floor:[],walls:[],objects:[]};bins.set(key,bin)}
   bin[type].push(value)
  }
 }
 function region(x0,z0,x1,z1,contains){
  areas.push([x0,z0,x1,z1]);
  index(x0,z0,x1,z1,'floor',contains)
 }
 for(const [l,n,r,s] of original)region(l,n,r,s,(x,z)=>x>l&&x<r&&z>n&&z<s);
 // Adjacent paved forecourts share their edges.
 for(const [l,n,r,s] of walks)region(l,n,r,s,(x,z)=>x>=l&&x<=r&&z>=n&&z<=s);
 for(const [l,r] of frontageLimits){
  region(l,-13.5,r,13.5,(x,z)=>x>=l&&x<=r&&abs(z)<-backOfWalk(x)-.15)
 }
 // Network roads retain the bearing of each straight reach. A walkable
 // capsule never protrudes past the corresponding pavement at a dead end.
 for(const {path,width,verge=0,open=true,name} of [...network?.roads||[],...network?.footways||[]]){
  if(!open)continue;
  for(let j=1;j<path.length;j++){
   const [a,b]=path[j-1],[u,v]=path[j],dx=u-a,dz=v-b,ds=dx*dx+dz*dz;
   if(!ds)continue;
   // The grating at Chambers pinches the near curb and the first part
   // of John Street Alley is a service lane with no raised sidewalk.
   const throat=name==='Chambers Street'&&b> -94?4.024:width/2;
   const h=throat+verge-.24;
   const alley=name==='John Street Alley',bank=name==='Bank Street';
   region(min(a,u)-h,min(b,v)-h,max(a,u)+h,max(b,v)+h,(x,z)=>{
    const t=max(0,min(1,((x-a)*dx+(z-b)*dz)/ds));
    const rx=x-a-t*dx,rz=z-b-t*dz;
    const flush=alley&&z> -52||bank&&z> -49&&rx<0;
    const bound=flush?throat-.24:h;
    return rx*rx+rz*rz<bound*bound
   })
  }
 }
 for(const rect of solids){
  const [l,n,r,s]=rect;
  index(l-.62,n-.62,r+.62,s+.62,'walls',rect)
 }
 for(const item of trunks){
  const [x,z]=item;
  index(x-3.1,z-3.1,x+3.1,z+3.1,'objects',item)
 }
 function allowed(u,v){
  const bin=bins.get(id(cell(u),cell(v)));
  if(!bin)return false;
  let inside=false;
  for(const covers of bin.floor)if(covers(u,v)){inside=true;break}
  if(!inside)return false;
  if(u<-149.2&&v>-62&&v<-39&&u>-154)return false;
  if(u<-99.7&&u>-116.5&&v<-22&&v>-54&&abs(u+108.2)>6.65)return false;
  const margin=abs(u+64)<8&&v<-96&&v>-117?.284:.62;
  for(const [a,b,c,d] of bin.walls)if(u>a-margin&&u<c+margin&&v>b-margin&&v<d+margin)return false;
  for(const [a,b,r,angle=0] of bin.objects){
   if(abs(u-a)>3.1||abs(v-b)>3.1)continue;
   if(r===1.27){
    // Axes follow the rendered vehicle, including angled parking bays.
    const dx=u-a,dz=v-b,c=Math.cos(angle),s=Math.sin(angle);
    if(abs(dx*c-dz*s)<1.32&&abs(dx*s+dz*c)<2.58)return false
   }else if((u-a)**2+(v-b)**2<(r+.28)**2)return false
  }
  return true
 }
 // Only walkable tiles are visited by the surface audit. Each grid centre
 // belongs to exactly one tile, including on negative grid coordinates.
 function scan(step,visit){
  const first=i=>ceil(i*cellSize/step-.5);
  for(const [k,bin] of bins){
   if(!bin.floor.length)continue;
   const a=Math.round(k/65536),b=k-65536*a;
   const x1=first(a+1),z0=first(b),z1=first(b+1);
   for(let i=first(a);i<x1;i++)for(let j=z0;j<z1;j++){
    const x=(i+.5)*step,z=(j+.5)*step;
    if(allowed(x,z))visit(x,z,i,j)
   }
  }
 }
 // A camera may cross the walk boundary. Use only solid obstructions,
 // excluding signs and other narrow objects a rider can look past.
 function cameraClear(x,z){
  const bin=bins.get(id(cell(x),cell(z)));
  if(!bin)return true;
  for(const [l,n,r,s] of bin.walls){
   if(x>l-.12&&x<r+.12&&z>n-.12&&z<s+.12)return false
  }
  for(const [a,b,r,t=0] of bin.objects){
   const dx=x-a,dz=z-b;
   if(r===1.27){
    if(abs(dx*Math.cos(t)-dz*Math.sin(t))<1.1&&abs(dx*Math.sin(t)+dz*Math.cos(t))<2.36)return false
   }else if(r>.24&&dx*dx+dz*dz<(r+.12)**2)return false
  }
  return true
 }
 return {allowed,areas,scan,cameraClear}
}

// Intersect a click ray with the same slopes, steps and kerbs the camera
// follows. Plane y=0 can be many metres above or below the player.
// A miss beyond 28 m keeps the previous short forward walk. The caller
// still checks collisions in substeps, including the path to the target.
export function walkTarget(eye,dir,grade,paving){
 if(!(dir.y<-.035))return null;
 const xy=t=>[eye.x+t*dir.x,eye.z+t*dir.z];
 function clear(t){
  const [x,z]=xy(t),h=paving(x,z);
  const level=Number.isFinite(h)?max(0,min(h,1.058)):0;
  return eye.y+t*dir.y>grade(x,z)+level
 }
 for(let t=.25;t<=28;t+=.25){
  if(clear(t))continue;
  let low=t-.25,high=t;
  for(let j=0;j<9;j++){
   const mid=(low+high)*.5;
   if(clear(mid))low=mid;else high=mid
  }
  return xy((low+high)*.5)
 }
 return xy(28)
}
