import assert from 'node:assert/strict';
import * as T from '../../site/streets/three.js';
import {followRider} from '../../site/downtown/rider.js';
import {makeWalk} from '../../site/downtown/walking.js';
import {axle,wheelRadius} from '../../site/downtown/pelican.js';

const scene=new T.Scene(),eye=new T.PerspectiveCamera(59,16/9,.165,455);
const {cameraClear}=makeWalk([[-2,2,2,3]],[],{});
const grade=(x,z)=>.05*z;
const rider=followRider(scene,new T.MeshBasicMaterial(),grade,()=>0,cameraClear);
const root=scene.getObjectByName('Pelican rider');
const near=(a,b,eps=.001)=>assert.ok(Math.abs(a-b)<eps,a+' vs '+b);
const frame=(x,z,yaw)=>{
 const settling=rider.follow(eye,x,z,yaw,.04,1/60,0);
 scene.updateMatrixWorld();eye.updateMatrixWorld();
 const middle=root.position.clone();middle.y+=1.276;
 const point=middle.project(eye);
 near(point.x,0);near(point.y,0);
 assert(point.z>-1&&point.z<1);
 return settling
};
frame(0,0,0);
assert(eye.position.z<2,'Camera passed through wall');
const wheel=root.getObjectByName('Front wheel');
const rear=root.getObjectByName('Back wheel');
assert.equal(wheel.geometry,rear.geometry);
const legParts=[],geometry=new Set();
root.traverse(m=>{
 if(m.geometry)geometry.add(m.geometry);
 if(m.name==='Thigh'||m.name==='Shin'||m.name==='Webbed foot')legParts.push(m)
});
for(const g of geometry){
 for(const attr of Object.values(g.attributes))assert(attr.array.every(Number.isFinite));
 assert(g.index.array.every(i=>i<g.attributes.position.count))
}
assert.equal(legParts.length,6);
for(let i=1;i<=90;i++){
 frame(0,-i/12,0);
 near(wheel.rotation.x,-i/12/wheelRadius);
 for(let j=0;j<6;j+=3){
  const [upper,lower,foot]=legParts.slice(j,j+3);
  near(upper.position.distanceTo(lower.position),.39);
  near(lower.position.distanceTo(foot.position),.39);
  near(foot.position.y,.444+(j?1:-1)*.166*Math.cos(root.getObjectByName('Crank').rotation.x))
 }
}
for(const w of [wheel,rear]){
 const pos=w.getWorldPosition(new T.Vector3());
 near(pos.y-grade(pos.x,pos.z),wheelRadius,.003)
}
near(Math.abs(wheel.position.z-rear.position.z),2*axle);
const stopped=wheel.rotation.x;
assert(frame(0,-7.5,Math.PI/2),'Stopping should settle steering and lean');
for(let i=0;i<60;i++)frame(0,-7.5,Math.PI/2);
assert(!frame(0,-7.5,Math.PI/2),'Idle rider should stop requesting frames');
assert(!frame(500,-450,2.15),'Jumps should reset momentum');
near(wheel.rotation.x,stopped);
rider.hide();assert.equal(root.visible,false);
console.log('Rider mesh, slope contact, camera clearance, pedal motion and jumps checked.');
