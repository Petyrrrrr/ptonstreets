// Index actual low, nearly horizontal triangles. All three fallback surfaces
// (terrain −.080, footpaths −.037 and roads −.055) are below street grade.
// Exclude shadows, small painted markings, walls and furniture. The specific
// grass patch atop the pedestrian green is above grade and remains legitimate.
export function terrain(scene){
// A sidewalk can cross dozens of two-metre cells. Keep a single
// double-precision record per triangle and store its index in each
// touched cell. This avoids retaining a JS array for every square of
// pavement in the neighborhood. Grow the temporary blocks on demand.
const tile=2,blockSize=4096,stride=9,blocks=[],bounds=[];
let count=0,left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
for(const object of scene.children){
 const ground=['asphalt','concrete','grass','masonry','brickwork','West crossing','John Street setts','Witherspoon setts'].includes(object.name);
 if(!ground&&object.name!=='base')continue;
 const p=object.geometry.attributes.position.array,idx=object.geometry.index.array;
 for(let k=0;k<idx.length;k+=3){
  const a=idx[k]*3,b=idx[k+1]*3,c=idx[k+2]*3;
  const min=Math.min(p[a+1],p[b+1],p[c+1]),max=Math.max(p[a+1],p[b+1],p[c+1]);
  // Limit elevated ground to the garden steps, slope, and the concrete
  // treads at specific front doors. Never lift the camera onto furniture.
  const stair=object.name==='concrete'&&[a,b,c].every(i=>p[i]>=-135.1&&p[i]<=-113.99&&Math.abs(p[i+2]+116.55)<1.79);
  if(min<-.0001||max-min>(stair?.93:.18)||(!ground&&min<.078))continue;
  if(max>(stair?1.05:.32)){
   if(object.name!=='concrete')continue;
   const u=(p[a]+p[b]+p[c])/3,v=(p[a+2]+p[b+2]+p[c+2])/3;
   // A marked ramp can opt into small changes in height over a single
   // triangle. Ordinary treads still require a horizontal surface.
   if(!scene.userData.stepRegions?.some(([l,n,r,s,h,rise=.001])=>
    l<=u&&u<=r&&n<=v&&v<=s&&max<=h&&max-min<=rise))continue
  }
  const x=p[a],z=p[a+2],u=p[b]-x,v=p[b+2]-z,s=p[c]-x,t=p[c+2]-z,det=u*t-v*s;
  if(Math.abs(det)<.001)continue;
  const i0=Math.floor(Math.min(x,p[b],p[c])/tile),i1=Math.floor(Math.max(x,p[b],p[c])/tile);
  const j0=Math.floor(Math.min(z,p[b+2],p[c+2])/tile),j1=Math.floor(Math.max(z,p[b+2],p[c+2])/tile);
  const block=Math.floor(count/blockSize),slot=count%blockSize;
  if(!slot){
   blocks.push(new Float64Array(blockSize*stride));
   bounds.push(new Int32Array(blockSize*4))
  }
  const q=blocks[block],n=slot*stride;
  q[n]=x;q[n+1]=z;q[n+2]=u/det;q[n+3]=v/det;q[n+4]=s/det;q[n+5]=t/det;
  q[n+6]=p[a+1];q[n+7]=p[b+1]-p[a+1];q[n+8]=p[c+1]-p[a+1];
  const rect=bounds[block],r=slot*4;
  rect[r]=i0;rect[r+1]=i1;rect[r+2]=j0;rect[r+3]=j1;
  left=Math.min(left,i0);top=Math.min(top,j0);
  right=Math.max(right,i1);bottom=Math.max(bottom,j1);
  count++;
 }
}
if(!count)return ()=>-Infinity;
const width=right-left+1,offsets=new Uint32Array((bottom-top+1)*width+1);
function visit(write){
 for(let k=0;k<count;k++){
  const rect=bounds[Math.floor(k/blockSize)],r=(k%blockSize)*4;
  const start=rect[r]-left,end=rect[r+1]-left;
  for(let j=rect[r+2];j<=rect[r+3];j++){
   const row=(j-top)*width;
   for(let i=start;i<=end;i++)write(row+i,k)
  }
 }
}
// Prefix sums give each cell its end. Filling backwards changes
// these to starts and leaves the final sentinel at the full count.
visit(i=>offsets[i]++);
for(let k=1;k<offsets.length;k++)offsets[k]+=offsets[k-1];
const indices=new Uint32Array(offsets.at(-1));
visit((i,k)=>{indices[--offsets[i]]=k});
bounds.length=0;
return function heightAt(x,z){
 const i=Math.floor(x/tile),j=Math.floor(z/tile);
 if(i<left||i>right||j<top||j>bottom)return -Infinity;
 const cell=(j-top)*width+(i-left);
 let level=-Infinity;
 for(let k=offsets[cell];k<offsets[cell+1];k++){
  const id=indices[k],q=blocks[Math.floor(id/blockSize)],n=(id%blockSize)*stride;
  const dx=x-q[n],dz=z-q[n+1],a=dx*q[n+5]-dz*q[n+4],b=dz*q[n+2]-dx*q[n+3];
  if(a>=-1e-5&&b>=-1e-5&&a+b<=1.00001)level=Math.max(level,q[n+6]+a*q[n+7]+b*q[n+8])
 }
 return level
}
}
