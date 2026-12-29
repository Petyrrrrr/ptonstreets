import {pelican,axle} from './pelican.js';

const {cos,sin,hypot,atan2,max,min,exp}=Math;
const clamp=(x,a,b)=>max(a,min(b,x));
const scale=.6,halfBase=axle*scale;
const turnRate=Math.PI/2; // Radians per second, independent of pace and frame rate.

// Player position and navigation stay at the tyre contacts. Orbiting only
// changes the camera. Pedalling, steering and banking use actual travel,
// so a collision, pause or map jump cannot spin the wheels in place.
export function followRider(scene,shade,grade,ground,clear){
 const {root,pose}=pelican(scene,shade);
 root.scale.setScalar(scale);
 let lastX,lastZ,heading,lean=0,speed=0,total=0,reach=0;
 function surface(x,z){
  return grade(x,z)+clamp(ground(x,z),0,1.058)
 }
 function hide(){
  root.visible=false;lastX=undefined
 }
 function follow(eye,x,z,yaw,pitch,dt,time){
  const dx=x-lastX,dz=z-lastZ,travel=hypot(dx,dz);
  // At 2× pace with Shift, a full 82 ms frame can cover 2.33 m.
  const reset=lastX===undefined||travel>max(1.3,dt*29);
  lastX=x;lastZ=z;
  if(reset){
   heading=yaw-.83;speed=lean=0
  }else{
   let turn=0;
   const moving=travel>1e-5;
   if(moving){
    const delta=atan2(-dx,-dz)-heading;
    turn=atan2(sin(delta),cos(delta));
    const limit=turnRate*dt;
    heading+=clamp(turn*(1-exp(-9*dt)),-limit,limit);
    total+=travel
   }
   const ease=1-exp(-10*dt);
   speed+=(min(1,travel/(dt*2.6))-speed)*ease;
   lean+=(clamp(turn,-.21,.21)*speed-lean)*ease
  }
  root.visible=true;
  const u=halfBase*sin(heading),v=halfBase*cos(heading);
  const front=surface(x-u,z-v),rear=surface(x+u,z+v);
  const y=(front+rear)/2;
  root.position.set(x,y,z);
  root.rotation.set(atan2(front-rear,2*halfBase),heading,0,'YXZ');
  // The local wheel radius and crank lengths are in unscaled model units.
  pose(total/scale,speed,lean,time);

  // Pull in immediately in front of a wall and ease back out on exit.
  // A steeper view in narrow alleys keeps the rider and the ground in view.
  const tilt=clamp(pitch-.31,-1.13,.105);
  const radius=eye.aspect<.72?5.5:4.85;
  const sx=sin(yaw),sz=cos(yaw);
  let limit=radius*cos(tilt);
  for(let d=.15;d<limit+.16;d+=.12){
   if(!clear(x+d*sx,z+d*sz)){
    limit=max(.065,d-.21);break
   }
  }
  reach=reset?limit:min(limit,reach+(limit-reach)*(1-exp(-7*dt)));
  const rise=-radius*sin(tilt)+max(0,radius*cos(tilt)-reach)*.68;
  const cx=x+sx*reach,cz=z+sz*reach;
  const focus=y+1.276*scale,cy=max(focus+rise,surface(cx,cz)+.45);
  eye.position.set(cx,cy,cz);
  eye.rotation.set(atan2(focus-cy,reach),yaw,0,'YXZ');
  // Finish coasting and recovering the camera even with the crowd paused.
  return speed>.003||Math.abs(lean)>.001||limit-reach>.002
 }
 hide();
 return {hide,follow}
}
