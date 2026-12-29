import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

export function checkSpruceCircle(scene,allowed,town){
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 const hit=(x,z,key,y)=>{
  const mesh=scene.getObjectByName(key);
  assert(mesh,'Missing material '+key);
  ray.ray.origin.set(x,.823,z);
  return ray.intersectObject(mesh,false).some(p=>Math.abs(p.point.y-y)<.001)
 };
 // Test midpoints of the spokes, not the original continuous stripe.
 const ring=town.network.curbs.find(r=>r.every(([x,z])=>Math.hypot(x-1191.957,z+262.978)<8));
 for(const [j,n] of [[3,6],[6,5],[9,4],[13,5],[16,5]]){
  const [a,b]=ring[j-1],[u,v]=ring[j];
  const l=Math.hypot(u-a,v-b);
  assert.equal(Math.ceil(l/1.176),n,'Changed island curb');
  for(let k=0;k<n;k++){
   const t=(k+.5)/n,x=a+t*(u-a),z=b+t*(v-b);
   const dx=x-1191.957,dz=z+262.978,r=Math.hypot(dx,dz);
   assert(hit(x+.819*dx/r,z+.819*dz/r,'traffic paint',.031),'Missing island bar '+[j,k])
  }
 }
 assert(hit(1193.3,-263.7,'concrete',.194),'Lost pole pad');
 for(const {name,path} of town.network.roads)if(name==='Spruce Circle')
  for(const [x,z] of path)assert(allowed(x,z),'Blocked Spruce Circle '+[x,z]);
}
