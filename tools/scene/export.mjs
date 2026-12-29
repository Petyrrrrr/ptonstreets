import fs from 'node:fs';
import {gradeAt,raiseTown} from '../../site/downtown/relief.js';
const {build}=await import('../../site/downtown/build.js'), T=await import('../../site/streets/three.js');
const empty=()=>{}, gradient={addColorStop:empty}, c=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(target,prop)=>target[prop]||empty});
global.document={createElement:()=>({getContext:()=>c})};
T.TextureLoader.prototype.load=function(path){if(!fs.existsSync(path))throw Error(path);return new T.Texture()};
const scene=new T.Scene(),town=JSON.parse(fs.readFileSync('town.json'));
build(scene,town);
raiseTown(scene,gradeAt(town.neighborhood.relief));
fs.mkdirSync('../../workbench',{recursive:true});
// Preserve the bake order without allocating a second town-sized buffer.
const catalog=[],file=fs.openSync('../../workbench/townmesh.bin','w');
try{
 for(const m of scene.children){
  if(/^shade|^leaves/.test(m.name))continue;
  const {attributes,index}=m.geometry;
  const positions=attributes.position.array;
  const indices=index.array instanceof Uint32Array?index.array:new Uint32Array(index.array);
  catalog.push([m.name,positions.length/3,indices.length]);
  fs.writeFileSync(file,positions);
  fs.writeFileSync(file,indices)
 }
}finally{fs.closeSync(file)}
fs.writeFileSync('../../workbench/objects.json',JSON.stringify(catalog));
console.log(catalog.length,'layers')
