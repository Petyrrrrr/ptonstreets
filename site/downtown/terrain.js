// Index actual low, nearly horizontal triangles. All three fallback surfaces
// (terrain −.080, footpaths −.037 and roads −.055) are below street grade.
// Exclude shadows, small painted markings, walls and furniture. The specific
// grass patch atop the pedestrian green is above grade and remains legitimate.
export function terrain(scene){
const cells=new Map(),tile=2;
const cell=(x,z)=>Math.floor(x/tile)*65536+Math.floor(z/tile);
for(const object of scene.children){
 const ground=['asphalt','concrete','grass','masonry','brickwork','West crossing','John Street setts','Witherspoon setts'].includes(object.name);
 if(!ground&&object.name!=='base')continue;
 const p=object.geometry.attributes.position.array,idx=object.geometry.index.array;
 for(let k=0;k<idx.length;k+=3){
  const a=idx[k]*3,b=idx[k+1]*3,c=idx[k+2]*3;
  const min=Math.min(p[a+1],p[b+1],p[c+1]),max=Math.max(p[a+1],p[b+1],p[c+1]);
  // Only the seven limestone treads, landing and sloping garden path rise
  // above curb height. Keep tables, window sills and handrails out of the index.
  const stair=object.name==='concrete'&&[a,b,c].every(i=>p[i]>=-135.1&&p[i]<=-113.99&&Math.abs(p[i+2]+116.55)<1.79);
  if(min<-.0001||max>(stair?1.05:.32)||max-min>(stair?.93:.18)||(!ground&&min<.078))continue;
  const x=p[a],z=p[a+2],u=p[b]-x,v=p[b+2]-z,s=p[c]-x,t=p[c+2]-z,det=u*t-v*s;
  if(Math.abs(det)<.001)continue;
  const tri={h:p[a+1],du:p[b+1]-p[a+1],dv:p[c+1]-p[a+1],x,z,u:u/det,v:v/det,s:s/det,t:t/det};
  const i0=Math.floor(Math.min(x,p[b],p[c])/tile),i1=Math.floor(Math.max(x,p[b],p[c])/tile);
  const j0=Math.floor(Math.min(z,p[b+2],p[c+2])/tile),j1=Math.floor(Math.max(z,p[b+2],p[c+2])/tile);
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
   const key=i*65536+j;
   if(!cells.has(key))cells.set(key,[]);
   cells.get(key).push(tri)
  }
 }
}
return function heightAt(x,z){
 let level=-Infinity;
 for(const q of cells.get(cell(x,z))||[]){
  const dx=x-q.x,dz=z-q.z,a=dx*q.t-dz*q.s,b=dz*q.u-dx*q.v;
  if(a>=-1e-5&&b>=-1e-5&&a+b<=1.00001)level=Math.max(level,q.h+a*q.du+b*q.dv)
 }
 return level
}
}
