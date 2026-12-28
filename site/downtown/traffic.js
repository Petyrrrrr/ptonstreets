import * as T from '../streets/three.js';
import {roadFrame} from './relief.js';

// Reuse the car models and paint shader. Keep moving transforms separate from
// the parked cars in the Blender bake and the cached directional shadow map.
function vehicleBatch(scene,key,cars){
 const model=scene.getObjectByName('Blender '+key);
 const g=new T.InstancedBufferGeometry();
 g.setIndex(model.geometry.index);
 for(const [name,attr] of Object.entries(model.geometry.attributes))
  if(name!=='tint')g.setAttribute(name,attr);
 const tint=new Float32Array(3*cars.length);
 cars.forEach((car,i)=>new T.Color(car.color).toArray(tint,i*3));
 g.setAttribute('tint',new T.InstancedBufferAttribute(tint,3));
 g.instanceCount=cars.length;
 const batch=new T.InstancedMesh(g,model.material,cars.length);
 batch.name='Traffic '+key;batch.receiveShadow=true;scene.add(batch);
 cars.forEach((car,i)=>{car.batch=batch;car.slot=i});
 return batch
}
const {PI,min,max,hypot,sin,cos,abs}=Math;
const start=-352,end=141,length=end-start;
const wrap=x=>start+((x-start)%length+length)%length;
const smooth=u=>u*u*(3-2*u);
export function traffic(scene,D,grade){
 const cars=[];
 function lane(direction,positions){
  positions.forEach(([home,key,color,v])=>cars.push({home,key,color,v,direction,z:direction*3.77,yaw:-direction*PI/2}))
 }
 lane(1,[[-302,'sedan',0x7b827c,7.5],[-216,'estate',0x25282c,7.4],[-190,'sedan',0xacc4ca,7.6],
         [-69,'estate',0xf7f3eb,7.5],[-45,'sedan',0xb1b5b3,7.7],[-16,'sedan',0x28343b,7.5],[61,'estate',0x645f57,7.2]]);
 lane(-1,[[-247,'estate',0xd7dbd2,7.2],[-194,'sedan',0x3e5c68,7.3],[-54,'sedan',0xc5beb2,6.9],
          [-33,'estate',0x2d3438,7.4],[38,'sedan',0xa64236,7.5],[97,'estate',0xfff9ee,7.6]]);
 const suv={key:'estate',color:0x232028};
 const all=[...cars,suv],batches=['estate','sedan'].map(k=>vehicleBatch(scene,k,all.filter(c=>c.key===k)));
 const shade=new T.InstancedMesh(new T.PlaneGeometry(3.49,6.58).rotateX(-PI/2),scene.getObjectByName('shade').material,all.length);
 shade.name='Moving contact shadows';shade.renderOrder=4;scene.add(shade);
 batches.push(shade);
 for(const b of batches){b.frustumCulled=false;b.instanceMatrix.setUsage(T.DynamicDrawUsage)}
 const matrix=new T.Matrix4();
 const entry=D.approaches.find(j=>j.entry).x-.48;
 const crossX=D.crossings.find(a=>a>entry);
 const radius=7.57,arc=radius*PI/2,finish=arc+23-radius;
 // Tangent arc into Palmer East, followed by a shallow pull-in at the first stall.
 function turn(s){
  const a=min(s/radius,PI/2),north=radius*(1-cos(a))+max(0,s-arc);
  const u=max(0,min(1,(north-13)/10));
  suv.x=entry-radius*(1-sin(a))+2.59*smooth(u);
  suv.z=-north;suv.yaw=a-PI/2-Math.atan(2.59*.6*u*(1-u))
 }
 let last=0,elapsed=0,dist=0;
 function reset(){
  for(const car of cars){car.x=car.home;car.speed=car.v}
  dist=radius*.699;elapsed=0;turn(dist)
 }
 reset();
 return (time,x,z,pose)=>{
  const dt=min(.1,max(0,time-last));last=time;
  if(pose)reset();
  else elapsed+=dt;
  // One pedestrian finishes crossing while the dark car completes the turn.
  const walk=elapsed*1.214,rest=max(0,walk-11.91),leg=rest%16;
  const person={x:crossX+min(leg,16-leg),z:max(-11.21,.7-walk),
   yaw:rest===0?0:leg<8?-PI/2:PI/2,walk};
  if(!pose&&dt>0){
   const toPlayer=(x-suv.x)*(-sin(suv.yaw))+(z-suv.z)*(-cos(suv.yaw));
   const d=hypot(x-suv.x,z-suv.z);
   if(toPlayer<=0||d>4||abs((x-suv.x)*cos(suv.yaw)-(z-suv.z)*sin(suv.yaw))>1.75)
    dist=min(finish,dist+dt*min(4.15,Math.sqrt(4.8*(finish-dist))));
   turn(dist);
   for(const car of cars){
    const k=car.direction;
    let free=length;
    for(const b of cars)if(b!==car&&k===b.direction)
     free=min(free,((b.x-car.x)*k+length)%length-6.65);
    if(abs(car.z-z)<1.65&&(x-car.x)*k>0)free=min(free,(x-car.x)*k-4.35);
    if(abs(car.z-person.z)<3.45&&(person.x-car.x)*k>0)free=min(free,(person.x-car.x)*k-5.7);
    if(k<0&&abs(car.z-suv.z)<3.8&&car.x>suv.x)free=min(free,car.x-suv.x-7.2);
    free=max(0,free);
    car.speed=min(car.v,car.speed+2.2*dt,Math.sqrt(5.2*free),free*1.43);
    car.step=dt*k*car.speed
   }
   for(const car of cars)car.x=wrap(car.x+car.step)
  }
  all.forEach(({batch,slot,x:a,z:b,yaw},i)=>{
   const y=roadFrame(matrix,a,b,yaw,grade);
   // The camera can teleport or walk into a parked/paused vehicle.
   if(abs((x-a)*cos(yaw)-(z-b)*sin(yaw))<1.12&&abs((x-a)*sin(yaw)+(z-b)*cos(yaw))<2.56)
    matrix.makeScale(0,0,0);
   batch.setMatrixAt(slot,matrix.setPosition(a,y+.017,b));
   shade.setMatrixAt(i,matrix.setPosition(a,y+.045,b))
  });
  for(const b of batches)b.instanceMatrix.needsUpdate=true;
  return person
 }
}
