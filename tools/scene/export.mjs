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
let out=[],catalog=[];
for(let m of scene.children){
 if(/^shade|^leaves/.test(m.name))continue;
 const g=m.geometry,P=g.attributes.position.array;
 let I=new Uint32Array(g.index.array);
 catalog.push([m.name,P.length/3,I.length]);
 out.push(Buffer.from(P.buffer,P.byteOffset,P.byteLength),Buffer.from(I.buffer));
}
fs.writeFileSync('../../workbench/townmesh.bin',Buffer.concat(out));
fs.writeFileSync('../../workbench/objects.json',JSON.stringify(catalog));
console.log(catalog.length,'layers')
