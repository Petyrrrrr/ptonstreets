// Mansgrove Road either side of Laurel Road. Westbound distances
// start at the mapped east end. The lane, garden paths and drive
// positions come from town.json. Fence lengths and heights are estimates.
import {overhead} from './approaches.js';
const {atan2,hypot,PI,cos,sin}=Math;

function axis(path,loop=false){
 const lengths=[0],angles=[];
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i];
  lengths.push(lengths[i-1]+hypot(x-u,z-v));
  angles.push(atan2(x-u,z-v))
 }
 // Miter the offsets at the tight curve so adjacent panels meet.
 const edges=path.map(([x,z],i)=>{
  const a=angles[i-1]??(loop?angles.at(-1):angles[0]);
  const b=angles[i]??(loop?angles[0]:angles.at(-1)),k=1+cos(a-b);
  return [x,z,(cos(a)+cos(b))/k,-(sin(a)+sin(b))/k]
 });
 const index=m=>lengths.findIndex((s,i)=>i&&s>=m);
 function at(m,d=0){
  const i=index(m),a=edges[i-1],b=edges[i];
  const f=(m-lengths[i-1])/(lengths[i]-lengths[i-1]);
  return [0,1].map(j=>(a[j]+a[j+2]*d)*(1-f)+(b[j]+b[j+2]*d)*f)
 }
 function span(lo,hi,draw){
  for(const m of lengths)if(m>lo&&m<hi){draw(lo,m);lo=m}
  if(hi>lo)draw(lo,hi)
 }
 return {at,span,end:lengths.at(-1),yaw:m=>angles[index(m)-1]}
}

// The lawns meet the curb. Chainages for the breaks are taken from
// compiled path and driveway ends, not a measurement of each garden.
function margins(g,stem){
 function verge({at,span},start,end,side,paths,drives){
  function fill(a,b,key='grass'){
   const [y,tint,size]=key==='grass'?[.154,0xe0e5bf,9.45]:
    key==='asphalt'?[.162,0xccc9c1,10]:[.162,0xe1d9cb,1.8];
   span(a,b,(s,t)=>{
    const pt=(m,d)=>{const [x,z]=at(m,side*d);return [x,y,z]};
    const q=[pt(s,3.65),pt(s,5.3),pt(t,5.3),pt(t,3.65)];
    if(side<0)q.reverse();
    g.quad(...q,tint,key,1,1,1,q.flatMap(([x,,z])=>[x/size,-z/size]))
   })
  }
  const gaps=paths.map(m=>[m,.56]).concat(drives.map(m=>Array.isArray(m)?m:[m,1.34]));
  for(const [m,w] of gaps.sort(([a],[b])=>a-b)){
   fill(start,m-w);
   fill(m-w,m+w,w>1?'asphalt':'concrete');
   start=m+w
  }
  fill(start,end)
 }


 verge(stem,6.9,35.5,1,[21.39],[28.4]);
 verge(stem,50.5,111.8,-1,[93.56],[86.91]);
 verge(stem,50.5,111.8,1,[82.48],[])
}

function rails(g,{at,yaw},a,b,d,white=true){
 const n=Math.ceil((b-a)/2.26),w=(b-a)/n,color=white?0xece9dd:0x95856d;
 for(let i=0;i<n;i++){
  g.at(...at(a+i*w,d),yaw(a));
  for(const z of i===n-1?[0,-w]:[0])g.box(0,-.103,z,.105,1.284,.105,color);
  for(const h of [.314,.796])g.box(0,h,-w/2,.064,.072,w,color);
  if(white)for(let j=0;j<12;j++)g.box(-Math.sign(d)*.051,.065,-(j+.5)*w/12,.034,.985,.081,color)
 }
 g.at()
}

export function mansgroveReview(g,p,paint){
 const road=axis(g.town.network.roads.find(r=>r.id===619264977).path);
 margins(g,road);
 rails(g,road,17.22,34.67,-6.12,false);
 // Keep each end clear of the return on Laurel and leave openings
 // for both frontage paths and the paved drive on the south.
 for(const [a,b,d]of [[51.16,84.96,-5.79],[89.03,92.39,-5.79],[51.24,81.26,5.81],[83.82,94.65,5.81]]){
  rails(g,road,a,b,d)
 }
 overhead(g,p,[56.13,91.46].map(m=>[...road.at(m,4.77),10.19,m>89]));
 g.at();
 return paint
}
