import fs from 'node:fs';
const {build}=await import('../../site/downtown/build.js'), T=await import('../../site/streets/three.js');
const empty=()=>{}, gradient={addColorStop:empty}, c=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(target,prop)=>target[prop]||empty});
global.document={createElement:()=>({getContext:()=>c})};
T.TextureLoader.prototype.load=function(path){if(!fs.existsSync(path))throw Error(path);return new T.Texture()};
const town=JSON.parse(fs.readFileSync('town.json'));
let scene=new T.Scene(),{solids,trunks,directory,landmarks}=build(scene,town);
// Reproject hand-picked features into the uncropped supplied photograph. This checks
// the same camera used to fit the geometry, not real-world dimensional accuracy.
const {align,unitsById:{lindt}}=town.survey,[w,h]=align.size;
const [cx,cz,yaw,pitch]=lindt.view;
const eye=new T.PerspectiveCamera(align.fov,w/h,.052,490);
eye.position.set(cx,align.cameraHeight,cz);eye.rotation.set(pitch,yaw,0,'YXZ');eye.updateMatrixWorld();
const residuals=Object.entries(align.landmarks).map(([key,[u,v]])=>{
 const p=new T.Vector3(...landmarks[key]).project(eye);
 const error=Math.hypot((1+p.x)*w/2-u,(1-p.y)*h/2-v);
 if(!Number.isFinite(error)||error>25||Math.abs(p.z)>1)throw Error('Check alignment of '+key);
 return [key,+error.toFixed(1)]
});
console.log('Lindt camera residuals (pixels)',Object.fromEntries(residuals));
let script=fs.readFileSync('main.js','utf-8');
const test=new Function('solids','trunks','abs','pi','max','min',script.slice(script.indexOf('const footpath'),script.indexOf('function locate'))+script.slice(script.indexOf('const areas='),script.indexOf('function sidewalk'))+';return {allowed,point}');
let {allowed,point}=test(solids,trunks,Math.abs,Math.PI,Math.max,Math.min),bad=[];
for(let j=0;j<=3960;j++){let [a,b]=point(j/10);if(!allowed(a,b))bad.push([a,b])}
for(let j=-955;j<=88;j++)if(!allowed(j/10,0))bad.push([j/10,0]);

let jump=script.slice(script.indexOf('function storefront(d)'),script.indexOf('const allShops')).replace(/shops.close\(\)[^]*$/,'return best}');
let lookup=new Function('allowed','trunks','solids',jump+';return storefront')(allowed,trunks,solids);
const rows=Array.from(new Map(directory.filter(d=>d.name&&d.name!=='ARHAUS STUDIO'&&d.name!=='PRINCETON UNIVERSITY ART MUSEUM').map(d=>[d.name,d])).values());
console.log('blocked path points',bad.length,'shops',rows.length)
for(const d of rows){let n=lookup(d);if(!n||Math.hypot(n[0]-d.x,n[1]-d.z)<6)console.log(d.name, d.x,d.z,n)}
fs.writeFileSync('directory.json',JSON.stringify(rows,null,1));// Flood the walkable region from the reference view, then test all finder jumps for reachability.
const seen=new Set(),queue=[[-70,-180]];
for(let i=0;i<queue.length;i++){
 const [x,z]=queue[i];
 for(const [u,v] of [[x+.5,z],[x-.5,z],[x,z+.5],[x,z-.5]]){
  const id=u*10000+v;
  if(!seen.has(id)&&allowed(u,v)){seen.add(id);queue.push([u,v])}
 }
}
const reached=(x,z)=>[-.5,0,.5].some(a=>[-.5,0,.5].some(b=>seen.has(1e4*(Math.round(2*x)*.5+a)+Math.round(2*z)*.5+b)));
const missing=rows.filter(d=>!lookup(d)||!reached(...lookup(d)));
let loop=[[-144,-66.5],[-144,-180],[-64,-180],[-64,-66.5],[-144,-66.5]],bumps=[];
for(let j=1;j<loop.length;j++)for(let i=0;i<500;i++){
 let [x,z]=loop[j-1].map((v,k)=>v+(loop[j][k]-v)*i/500);
 if(!allowed(x,z))bumps.push([x,z]);
}
console.log(queue.length,'connected walkable samples, unreachable',missing.map(d=>d.name),'blocked loop samples',bumps.length,bumps.slice(0,3));
if(missing.length||bumps.length||bad.length)process.exitCode=1
const walk=[[-140.46,-169],[-140.46,-126],[-139.72,-125],[-139.72,-121.4]];
const blocked=[];
for(let i=1;i<walk.length;i++){
 const [x,z]=walk[i-1],[u,v]=walk[i],n=Math.ceil(Math.hypot(u-x,v-z)*10);
 for(let j=0;j<=n;j++)if(!allowed(x+(u-x)*j/n,z+(v-z)*j/n))blocked.push([x+(u-x)*j/n,z+(v-z)*j/n]);
}
for(const [x,z] of [[-139.14,-144.3],[-136,-137.29],[-139.67,-160.81]])
 if(!allowed(x,z)||!reached(x,z))blocked.push([x,z]);
console.log('Blocked west sidewalk / entrance samples',blocked.length,blocked.slice(0,3));
if(blocked.length)process.exitCode=1;

// Nassau. Keep the matched landmark tied to the same full-resolution photo,
// and check both through lanes and each zebra crossing in the walkable map.
const D=town.survey.nassau,[nx,nz]=D.view.pose;
const nearest=town.photos.F.slice().sort((a,b)=>Math.abs(a[0]-284-nx)-Math.abs(b[0]-284-nx))[0];
if(+nearest[3]!==1415||!allowed(nx,nz)||!reached(nx,nz))throw Error('Nassau viewpoint registration failed');
const obstructions=[];
let samples=0;
const probe=(x,z)=>{samples++;if(!allowed(x,z))obstructions.push([x,z])};
for(const x of D.crossings.filter(v=>v<23.95)){
 for(let j=-86;j<=86;j++)probe(x,j/10)
}
for(const z of [-3.77,3.77])for(let j=-2840;j<=230;j++)probe(j/10,z);
console.log('Nassau lane and crossing samples',samples,'blocked',obstructions.length,obstructions.slice(0,5));
if(obstructions.length)process.exitCode=1;
