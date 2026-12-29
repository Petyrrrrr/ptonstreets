// Paired with the main surfaces audit so the rays use actual model faces.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

export function checkAvalon({heightAt,allowed,directory,scene}){
 const row=directory.find(d=>d.name==='Avalon Princeton on Harrison');
 assert.equal(row?.address,'275 N Harrison St');
 const {x,z,nx,nz,view}=row;
 const [a,b,yaw]=view,distance=Math.hypot(a-x,b-z);
 assert(Math.hypot(x-1245,z+1031.5)<1.6&&nx<-.96&&nz>.14&&nz<.22,
  'Harrison lobby moved away from the two west-wall bearings');
 assert(allowed(a,b)&&Number.isFinite(heightAt(a,b))&&!allowed(x,z),
  'Avalon must be viewed from the existing walk opposite the lobby');
 assert(Math.hypot(a-x-distance*Math.sin(yaw),b-z-distance*Math.cos(yaw))<.21,
  'Avalon finder misses lobby');
 // The former finder stood on a valid walk but faced an invented south
 // canopy. A sign should now be above the door and closer than the glass.
 const origin=new Vector3(a,1.77,b),dir=new Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
 const ray=new Raycaster(origin,dir,.06,distance+1);
 const first=y=>{
  ray.ray.origin.y=y;
  return ray.intersectObjects(scene.children,false)[0];
 };
 const door=first(1.77),sign=first(4.2);
 assert(door&&Math.abs(door.distance-distance)<.65,'Harrison lobby hidden at eye height');
 assert(sign?.object.name==='Nassau Shopping Center lettering'&&sign.distance<door.distance-1.5,
  'Canopy sign missing from west arrival');
 // A coarse solid used to block the western tee. The southern route was
 // allowed through the old wall, so also check its nearest real surface.
 const lines=[
  [[1246,-1024],[1251,-990]],
  [[1243,-1006.5],[1251,-1006.5]],
  [[1264,-952.5],[1298,-966.5],[1333,-981]],
  [[1285,-960.5],[1295,-965]]
 ];
 for(const line of lines)for(let j=1;j<line.length;j++){
  const [x0,z0]=line[j-1],[x1,z1]=line[j];
  const n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.1);
  for(let i=0;i<=n;i++){
   const u=x0+(x1-x0)*i/n,v=z0+(z1-z0)*i/n;
   assert(allowed(u,v)&&Math.abs(heightAt(u,v)-.142)<.006,
    'Avalon terrace blocked or unsupported at '+u+', '+v);
  }
 }
 // The end of the east arcade meets the service road at a slight angle.
 // Probe both sides of the joint, which is just outside the walking mask.
 for(const v of [-5.25,-3.4,-1,1,3.1])for(const u of [122.81,122.97,123.2,123.59]){
  const c=Math.cos(-1.4095),s=Math.sin(-1.4095);
  const y=heightAt(1235.32+u*c+v*s,-1184.31+v*c-u*s);
  assert(Math.abs(y-(u<122.88?.151:.041))<.005,'Gap or raised asphalt beside the service arcade');
 }
 // Trees along this verge used to stand in the carriageway, one
 // on each side of its centre. Sample the two affected bends separately.
 for(const [x0,z0,x1,z1] of [[1246,-941,1268,-949.5],[1296,-960.5,1330,-974]]){
  const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz);
  for(const offset of [-1.8,-1.2,-.6,0,.6,1.2,1.8]){
   for(let d=0;d<=len;d+=.1){
    const u=x0+(d*dx-offset*dz)/len,v=z0+(d*dz+offset*dx)/len;
    assert(allowed(u,v)&&Number.isFinite(heightAt(u,v)),
     'Obstruction in the Avalon drive at '+u+', '+v);
   }
  }
 }
 const south=new Raycaster(new Vector3(1298,2.24,-966.5),
  new Vector3(-.3875,0,-.9219).normalize(),.01,4.3);
 const facade=south.intersectObjects(scene.children,false)[0];
 assert(facade&&facade.distance>1.42,'South wall crosses the terrace');
}
