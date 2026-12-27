import fs from 'node:fs';
const {build}=await import('../../site/downtown/build.js'), T=await import('../../site/streets/three.js');
const empty=()=>{}, gradient={addColorStop:empty}, c=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(target,prop)=>target[prop]||empty});
global.document={createElement:()=>({getContext:()=>c})};
T.TextureLoader.prototype.load=function(path){if(!fs.existsSync(path))throw Error(path);return new T.Texture()};
let scene=new T.Scene(),{solids,trunks}=build(scene,JSON.parse(fs.readFileSync('town.json')));
let script=fs.readFileSync('main.js','utf-8');
const test=new Function('solids','trunks','abs','pi','max','min',script.slice(script.indexOf('const footpath'),script.indexOf('function locate'))+script.slice(script.indexOf('const areas='),script.indexOf('function sidewalk'))+';return {allowed,point}');
let {allowed,point}=test(solids,trunks,Math.abs,Math.PI,Math.max,Math.min),bad=[];
for(let j=0;j<=3960;j++){let [a,b]=point(j/10);if(!allowed(a,b))bad.push([a,b])}
for(let j=-955;j<=88;j++)if(!allowed(j/10,0))bad.push([j/10,0]);
let cnt=0;for(const m of scene.children){cnt+=m.geometry.index.count/3;for(const x of m.geometry.attributes.position.array)if(!Number.isFinite(x))throw Error('bad geometry')}
console.log(scene.children.length+' batches',cnt+' triangles',bad.length+' blocked points in 5005 tests',bad.slice(0,2));

if(bad.length)throw Error('Route has blocked points');
