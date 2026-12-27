import * as T from '../streets/three.js';
// Low-poly figures share rig parts, with two-link leg IK to hold the stance foot.
export async function pedestrians(scene){
 const [index,bytes]=await Promise.all([fetch('models/pedestrians.json').then(r=>r.json()),fetch('models/pedestrians.bin').then(r=>r.arrayBuffer())]);
 const people=[
 [-283,10.6,-245,10.6],[-282,-10.44,-253,-10.44],[-226,11.2,-163,11.2],[-208,-10.55,-181,-10.55],
 [-174,-10.91,-131,-10.91],[-191,10.67,-120,10.67],[-140,11.7,-57,11.7],[-74,-10.59,-10,-10.59],
 [-108.55,-21,-108.55,-52],[-103.65,-49,-103.65,-25],[-127,-55,-127,-18],[-88.5,-61.58,-61.96,-61.58],
 [-78.12,-72.61,-91.56,-72.61],[-58.19,-76.03,-58.19,-92.64],[-70.01,-87.83,-70.01,-79.4],
 [-70.11,-116.1,-70.11,-160.4],[-58.47,-139,-58.47,-151],[-82,-185.11,-57,-185.11],
 [-139.37,-108,-139.37,-76],[-153.23,-65.5,-153.23,-113.3],[-130.49,-61.91,-139.44,-61.91],[-85.72,-173.014,-72.51,-173.014],[-120,-185.91,-86,-185.91],[-153.61,-125,-153.61,-167],[-142,-186.82,-134.51,-186.82]
 ];
 // Seats in the café model, with the same centre and orientation as the Blender sets.
 const seated=[[-76.01,-171.731,0],[-71.874,-165.7,Math.PI/2],[-82.04,-170.031,.16],[-142,-189.21,0]];
 people.push([-115.4,-10.42,-100.2,-10.42],[-113.7,-12.04,-101,-12.04],
  [-87,-11.72,-69,-11.72],[-125,11.17,-88,11.17],[-141,-11.4,-129,-11.4]);
 // The brick crossing between the paired ramps in F1514 and F1522.
 const eastbound=people.length;
 people.push([-69.83,-98.83,-58.14,-98.83],[-69.83,-98.29,-58.14,-98.29],
  [-58.05,-100.02,-58.05,-117.49],[-70.17,-102.72,-70.17,-99.57]);
 const capacity=people.length+1+2*seated.length;
 const shirts=[0x657b68,0xf3cba0,0x3e6174,0xa63d2d,0xd4af6c,0x284848,0x83749e,0x39476a,0xcad7db,0xc38876];
 const trousers=[0x424b57,0x2e363c,0x43647e,0x90765f,0x5b5a50],skin=[0x6a4233,0xd68d65,0x996343,0xf4cdb7,0xdfaa83];
 const groups={},mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 mat.onBeforeCompile=p=>{
  p.vertexShader='attribute vec3 pigment; attribute vec3 surface;\n'+p.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb*=mix(vec3(1.),pigment,surface.x);')
 };
 for(let [k,[start,n,count]]of Object.entries(index)){
  const g=new T.InstancedBufferGeometry(),a=new T.InterleavedBuffer(new Float32Array(bytes,start,n*12),12);
  for(let [name,j]of [['position',0],['normal',3],['color',6],['surface',9]])g.setAttribute(name,new T.InterleavedBufferAttribute(a,3,j));
  g.setIndex(new T.BufferAttribute(new Uint32Array(bytes,start+n*48,count),1));
  g.setAttribute('pigment',new T.InstancedBufferAttribute(new Float32Array(capacity*6),3));
  const batch=new T.InstancedMesh(g,mat,capacity*2);
  batch.frustumCulled=false;batch.instanceMatrix.setUsage(T.DynamicDrawUsage);batch.receiveShadow=true;batch.count=0;
  groups[k]=batch;scene.add(batch)
 }
 const shade=scene.children.find(m=>m.name==='shade').material;
 const shadows=new T.InstancedMesh(new T.PlaneGeometry(1.31,.88).rotateX(-Math.PI/2),shade,capacity);
 shadows.renderOrder=4;shadows.frustumCulled=false;scene.add(shadows);
 const {PI,cos,sin,hypot,min,acos,atan2}=Math,root=new T.Matrix4(),a=new T.Matrix4(),b=new T.Matrix4(),color=new T.Color(),tmp=new T.Matrix4();
 function part(k,idx,mat,cloth,tone){
  const o=groups[k],i=o.count++;
  o.setMatrixAt(i,mat);o.setColorAt(i,color.set(cloth));
  const [r,g,h]=color.set(tone).toArray(),m=o.geometry.attributes.pigment;
  const tint=color.set(cloth);
  m.setXYZ(i,r/Math.max(.001,tint.r),g/Math.max(.001,tint.g),h/Math.max(.001,tint.b))
 }
 return (t,px,pz,crossing)=>{
  for(let batch of Object.values(groups))batch.count=0;
  shadows.count=0;
  for(let i=0;i<people.length+(crossing?1:0);i++){
   let x,z,heading,dist;
   if(i===people.length){
    ({x,z,yaw:heading,walk:dist}=crossing)
   }else{
    const [x1,z1,x2,z2]=people[i],dx=x2-x1,dz=z2-z1,l=hypot(dx,dz);
    dist=((i*.3171)%1*l*2+t*(1.01+.086*(i%5)))%(2*l);
    const dir=dist<l?1:-1,u=1-Math.abs(1-dist/l);
    x=x1+dx*u;z=z1+dz*u;heading=atan2(-dir*dx,-dir*dz)
   }
   // Pedestrians walk along the curb between turns, leaving gaps in the crossing.
   const pair=i-eastbound;
   if(pair===0||pair===1){
    const t0=(t+6.8+pair*1.48)%58.2;
    const s=t0*58/58.2;
    const east=s<29, progress=east?s:58-s;
    if(progress<8.2){x=-70.31;z=-90.63-pair*.43-progress;heading=east?0:PI}
    else if(progress<20.36){x=-70.31+progress-8.2;z=-98.83-pair*.43;heading=east?-PI/2:PI/2}
    else{x=-58.15;z=-98.83-pair*.43+progress-20.36;heading=east?PI:0}
    dist=s
   }
   if(hypot(px-x,pz-z)>58||hypot(px-x,pz-z)<.59)continue;
   const scale=.914+.028*(i%6),phase=(dist/(1.32*scale))%1,hip=.885-.022*cos(phase*4*PI);
   const y=pair===0||pair===1?.024+.124*Math.min(1,Math.max(0,x+59.67,-68.355-x)/1.16):Math.abs(z)<8.5?.028:.148,shirt=shirts[(7*i)%shirts.length],tone=skin[(i*3+2)%skin.length],pants=trousers[(i*7+1)%trousers.length];
   root.makeRotationY(heading).scale(new T.Vector3(scale,scale,scale)).setPosition(x,y+hip*scale,z);
   a.makeRotationY(.081*sin(phase*2*PI));a.premultiply(root);
   part('torso'+i%3,i,a,shirt,tone);
   tmp.makeTranslation(x,y+.011,z);shadows.setMatrixAt(shadows.count++,tmp);
   for(let side of [-1,1]){
    let f=(phase+(side>0?.5:0))%1;
    const step=f<.5?.329-1.316*f:-.329*cos((f-.5)*2*PI),lift=f<.5?0:.116*sin((f-.5)*2*PI);
    const up=hip-.047-lift,q=min(.865,hypot(up,step)),polar=atan2(step,up);
    const upper=polar+acos(min(1,(.432**2+q*q-.435**2)/(.864*q))),lower=polar-acos(min(1,(.435**2+q*q-.432**2)/(.87*q)));
    a.makeRotationX(upper).setPosition(side*.095,0,0).premultiply(root);
    part('thigh',i,a,pants,tone);
    b.makeRotationX(lower).setPosition(side*.095,-.432*cos(upper),-.432*sin(upper)).premultiply(root);
    part('shin',i,b,pants,tone);
    let arm=-.292*cos(2*PI*f)-.115;
    a.makeRotationX(arm).setPosition(side*.208,.463,.01).premultiply(root);
    b.makeRotationX(.32).setPosition(0,-.292,0).premultiply(a);
    part('arm',i,a,shirt,tone);part('forearm',i,b,0xffffff,tone)
   }
  }
  for(let k=0;k<seated.length;k++)for(let side of [-1,1]){
   const [cx,cz,h]=seated[k],x=cx+side*.783*cos(h),z=cz-side*.783*sin(h);
   if(hypot(px-x,pz-z)>50||hypot(px-x,pz-z)<.52)continue;
   let i=k*2+(side+1)/2, shirt=shirts[(i*7+5)%shirts.length],tone=skin[i%skin.length],pants=trousers[(i+2)%trousers.length];
   root.makeRotationY(h+side*PI/2).setPosition(x,.704,z);
   a.makeRotationX(-.104-.025*sin(t*1.47+i)).premultiply(root);
   part('torso'+i%3,i,a,shirt,tone);
   tmp.makeTranslation(x,.164,z);shadows.setMatrixAt(shadows.count++,tmp);
   for(let j of [-1,1]){
    a.makeRotationX(1.507).setPosition(.101*j,0,0).premultiply(root);
    part('thigh',i,a,pants,tone);
    b.makeRotationX(.115+j*.132).setPosition(.101*j,-.032,-.43).premultiply(root);
    part('shin',i,b,pants,tone);
    const arm=.62+.072*sin(t*1.12+j+i);
    a.makeRotationX(arm).setPosition(j*.211,.461,-.046).premultiply(root);
    b.makeRotationX(1.729-arm+.102*sin(i+t*.71)).setPosition(0,-.294,0).premultiply(a);
    part('arm',i,a,shirt,tone);part('forearm',i,b,0xffffff,tone)
   }
  }
  for(const obj of Object.values(groups)){
   if(!obj.count)continue;
   obj.instanceColor.needsUpdate=true;obj.geometry.attributes.pigment.needsUpdate=true;obj.instanceMatrix.needsUpdate=true;
  }
  shadows.instanceMatrix.needsUpdate=true
 }
}
