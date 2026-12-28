import fs from 'node:fs';
const {build}=await import('../../site/downtown/build.js'), T=await import('../../site/streets/three.js');
const empty=()=>{}, gradient={addColorStop:empty}, c=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(target,prop)=>target[prop]||empty});
global.document={createElement:()=>({getContext:()=>c})};
T.TextureLoader.prototype.load=function(path){if(!fs.existsSync(path))throw Error(path);return new T.Texture()};
let scene=new T.Scene(),{solids,trunks,directory}=build(scene,JSON.parse(fs.readFileSync('town.json')));
const ranges=[['Nassau',-284,22,0,0],['PSE',-179,-66,-64,1],['Green',-66,-5,-95,1],['PSW',-66,-5,-121,1],['West',-177,-65,-144,1],['Square',-150,-61,-66,0],['Hulfish',-155,-35,-180,0],['Chambers',-30,-8,-244,1],['Witherspoon',-33,-8,0,1]];
// Ground patches and facade quads share a vertex buffer. Slice the actual
// indexed triangles at eye height and raycast outward at 10 cm intervals.
const spans=[];
for(const obj of scene.children){
 if(obj.name.startsWith('leaves'))continue;
 const {attributes,index}=obj.geometry,p=attributes.position.array,idx=index.array;
 const height=1.62;
 const point=(i,j)=>{
  const d=(height-p[i+1])/(p[j+1]-p[i+1]);
  return [p[i]+(p[j]-p[i])*d,p[i+2]+(p[j+2]-p[i+2])*d]
 };
 const width=(i,j)=>Math.hypot(p[i]-p[j],p[i+2]-p[j+2]);
 const bare=['brickwork','redbrick','stucco','masonry','base'].includes(obj.name);
 for(let i=0;i<idx.length;i+=3){
  let u=idx[i]*3,v=idx[i+1]*3,w=idx[i+2]*3;
  if(p[u+1]>p[v+1])[u,v]=[v,u];
  if(p[v+1]>p[w+1])[v,w]=[w,v];
  if(p[u+1]>p[v+1])[u,v]=[v,u];
  if(p[u+1]>height||p[w+1]<height||p[w+1]-p[u+1]<.2)continue;
  const len=Math.max(width(u,v),width(u,w),width(v,w));
  if(len<.05)continue;
  const [x,z]=point(u,w),[a,b]=p[v+1]>height?point(u,v):point(v,w);
  spans.push({x,z,a,b,k:obj.name,plain:bare&&len>=3.5});
 }
}
let result=[];
for(const [road,lo,hi,start,vertical] of ranges)for(const dir of [-1,1]){
 let hit=[];
 for(const s of spans){
  let {x,z,a,b,k,plain}=s;
  if(vertical)[x,z,a,b]=[z,x,b,a];
  if(Math.abs(x-a)<.01)continue;
  for(let i=Math.max(Math.ceil(10*(Math.min(x,a)-lo)),0);i<10*(hi-lo)&&lo+i/10<=Math.max(x,a);i++){
   const pos=lo+i/10,depth=(z+(b-z)*(pos-x)/(a-x)-start)*dir;
   if(depth<1.4||depth>26||(hit[i]&&hit[i].depth<depth))continue;
   hit[i]={depth,plain,k};
  }
 }
 for(let i=0;i<hit.length;i++)if(hit[i]?.plain){
  let j=i;
  while(hit[j]?.plain&&Math.abs(hit[i].depth-hit[j].depth)<.3)j++;
  if(j-i>=35)result.push([road,vertical?(dir<0?'W':'E'):(dir<0?'N':'S'),lo+i/10,lo+j/10,Math.round((start+dir*hit[i].depth)*100)/100,hit[i].k]);
  i=j-1;
 }
}
console.log('Exposed wall scan',JSON.stringify(result));
// The two remaining long runs were reviewed from the sidewalk.
// Check location and material so a new wall across an opening still fails.
const unexpected=result.filter(([road,side,x,y,z,k])=>!(
 road==='Hulfish'&&k==='base'&&((side==='N'&&z===-200.42&&x>=-61&&y<=-52)||(side==='S'&&z===-169.11&&x>=-99&&y<=-88))));
if(unexpected.length)throw Error('Review exposed elevations: '+JSON.stringify(unexpected));
if(directory.filter(d=>d.name==='Princeton Soup & Sandwich Company'&&d.nz===-1&&d.z===-170.8).length!==1)throw Error('Missing Hulfish café');
