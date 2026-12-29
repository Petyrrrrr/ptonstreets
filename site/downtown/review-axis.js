// Distances follow the mapped street. Offsets are in metres.
const {hypot,atan2,min,max}=Math;

// Station s runs along the centreline, d is the offset to the right of
// travel. Reverse a road path first if the walk runs against its node order.
export function axis(path){
 const segs=[];
 let total=0;
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i],len=hypot(u-x,v-z);
  segs.push([x,z,(u-x)/len,(v-z)/len,total,len]);
  total+=len
 }
 const seg=s=>segs.find(r=>s<=r[4]+r[5])||segs.at(-1);
 const at=(s,d=0)=>{
  const [x,z,tx,tz,s0]=seg(s),u=s-s0;
  return [x+tx*u-tz*d,z+tz*u+tx*d]
 };
 const yaw=s=>{const [,,tx,tz]=seg(s);return -atan2(tz,tx)};
 // Nearest station and signed offset for a world point.
 const locate=(px,pz)=>{
  let best;
  for(const [x,z,tx,tz,s0,len] of segs){
   const u=(px-x)*tx+(pz-z)*tz,c=min(len,max(0,u));
   const gap=hypot(px-x-tx*c,pz-z-tz*c);
   if(!best||gap<best[2])best=[s0+c,(pz-z)*tx-(px-x)*tz,gap]
  }
  return best
 };
 return {at,yaw,locate,length:total}
}
