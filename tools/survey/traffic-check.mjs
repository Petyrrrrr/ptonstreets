// Run from downtown after assembling the street asset library.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const T=await import('../../site/streets/three.js');
const {traffic}=await import('../../site/downtown/traffic.js');
const {assemble}=await import('../../site/downtown/blender.js');
const D=JSON.parse(fs.readFileSync('town.json')).survey.nassau;
const scene=new T.Scene(),shade=new T.Mesh();shade.name='shade';scene.add(shade);
const buf=fs.readFileSync('models/street.bin');
assemble([[],new ArrayBuffer(0),JSON.parse(fs.readFileSync('models/street.json')),buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength)],scene,
 ['estate','sedan'].map(k=>[k,0,0,0,0,0xeeeeee]));
const drive=traffic(scene,D),m=new T.Matrix4();
const shadow=scene.getObjectByName('Moving contact shadows');
const vehicles=()=>Array.from({length:shadow.count},(_,i)=>{
 shadow.getMatrixAt(i,m);return [m.elements[12],m.elements[14],m.elements[8]]
});
drive(0,...D.view.pose.slice(0,2),true);
const first=vehicles(),turn=first.at(-1);
assert.ok(turn[0]<-96&&turn[1]<-.8);
let nearest=Infinity,gap=Infinity,stopped=false;
for(let i=1;i<=3600;i++){
 const t=i/24,target=t>12&&t<84;
 const person=drive(t,-138,target?3.77:0,false);
 const v=vehicles(),suv=v.pop();
 for(const [x,z,yaw] of v){
  assert.ok(Math.abs(Math.abs(z)-3.77)<.001&&Math.sign(yaw)===-Math.sign(z));
  if(Math.abs(z-person.z)<1.52)nearest=Math.min(nearest,Math.abs(person.x-x));
  if(target&&z>0&&x< -138&&x> -142.4)stopped=true;
  for(const [u,b] of v)if(z===b&&x!==u)gap=Math.min(gap,Math.abs(x-u));
 }
 if(t>10)assert.ok(Math.hypot(suv[0]+92.89,suv[1]+23)<.02)
}
assert.ok(stopped&&nearest>4&&gap>6.6);
drive(151,...D.view.pose.slice(0,2),true);
assert.deepEqual(vehicles(),first);
console.log('Traffic 150 s, shortest following distance',gap.toFixed(2),'m, crossing clearance',nearest.toFixed(2),'m. Stopping, parking, looping and reset passed.')
