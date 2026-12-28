import * as T from '../streets/three.js';
import {propTiles} from './spatial.js';
import {roadFrame} from './relief.js';
const json=path=>fetch('models/'+path).then(r=>r.json());
const buffer=path=>fetch('models/'+path).then(r=>r.arrayBuffer());
export function assets(){return Promise.all([json('map.json'),buffer('map.ao'),json('street.json'),buffer('street.bin')])}
export function assemble([manifest,occlusion,library,bytes],scene,models,grade){
 const shadows=new Uint8Array(occlusion);let start=0;
 for(const [key,size]of manifest){
  let m=scene.children.find(o=>o.name===key&&o.isMesh);
  if(m?.geometry.attributes.color.count!==size)throw Error('Scene geometry has changed. Rebuild shading for '+key);
  const c=m.geometry.attributes.color.array;const weight=key==='Inn buff brick'?.42:key==='Inn fieldstone'?.47:key==='Inn painted soffit'?.19:key==='inset'?0:key==='base'?.362:key==='lite'?.14:key==='brickwork'||key==='redbrick'?.21:key==='asphalt'||key==='concrete'?.082:.155;
  for(let j=0;j<size;j++){
   let factor=1-weight+weight*Math.sqrt(shadows[start+j]/255);
   c[j*3]*=factor;c[j*3+1]*=factor;c[j*3+2]*=factor
  }
  start+=size
 }
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.045,roughness:.59});
 mat.onBeforeCompile=shader=>{
  const varying='varying vec3 vSurface;\n';
  shader.vertexShader=varying+'attribute vec3 surface; attribute vec3 tint;\n'+shader.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\nvSurface=surface;vColor.rgb*=mix(vec3(1.),tint,surface.z);');
  shader.fragmentShader=varying+shader.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(.68-vSurface.x*.534-vSurface.y*.35-vSurface.z*.384,.08,1.);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=.03+.41*vSurface.x+.54*vSurface.y+.31*vSurface.z;')
 };
 for(const [key,[offset,n,idxCount]]of Object.entries(library)){
  const instances=models.filter(row=>row[0]===key);
  if(!instances.length)continue;
  const data=new Float32Array(bytes,offset,n*12),ib=new T.InterleavedBuffer(data,12);
  const index=new T.BufferAttribute(new Uint32Array(bytes,offset+n*48,idxCount),1);
  for(const poses of propTiles(instances)){
  const g=new T.InstancedBufferGeometry();
  for(const [k,i]of [['position',0],['normal',3],['color',6],['surface',9]])g.setAttribute(k,new T.InterleavedBufferAttribute(ib,3,i));
  g.setIndex(index);
  const tint=new Float32Array(poses.length*3);
  g.setAttribute('tint',new T.InstancedBufferAttribute(tint,3));g.instanceCount=poses.length;
  const obj=new T.InstancedMesh(g,mat,poses.length);
  for(let i=0;i<poses.length;i++){
   const [,x,y,z,a,c]=poses[i],m=new T.Matrix4();
   const h=['sedan','estate','delivery','coach'].includes(key)?
    roadFrame(m,x,z,a,grade):(m.makeRotationY(a),grade?.(x,z)||0);
   obj.setMatrixAt(i,m.setPosition(x,y+h,z));
   new T.Color(c).toArray(tint,i*3)
  }
  obj.name='Blender '+key;obj.castShadow=obj.receiveShadow=true;scene.add(obj)
  }
 }
}
export function capture(renderer,scene,stop){
 const target=new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 const probe=new T.CubeCamera(.14,365,target);probe.position.set(-64,2.1,-72);
 probe.update(renderer,scene);scene.environment=target.texture;scene.environmentIntensity=.438;
 // Capture the actual north-side storefronts, sky and trees from the coach
 // window. This static probe avoids six extra scene renders per frame.
 const coach=scene.getObjectByName('Blender coach');
 if(coach&&stop){
  const curb=new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
  const camera=new T.CubeCamera(.15,355,curb);
  camera.position.set(stop[0],2.79,stop[1]-1.36);
  coach.visible=false;camera.update(renderer,scene);coach.visible=true;
  // Window film reflects the environment at the angle of the viewer.
  // Leave the body, pillars and trim in the original Blender material.
  const glass=new T.ShaderMaterial({
   uniforms:{nassauSky:{value:curb.texture}},
   vertexShader:`
    varying vec3 incident;
    varying vec2 coords;
    void main(){
      vec4 pos=modelMatrix*vec4(position,1.);
      incident=pos.xyz-cameraPosition;
      coords=uv;
      gl_Position=projectionMatrix*viewMatrix*pos;
    }`,
   fragmentShader:`
    uniform samplerCube nassauSky;
    varying vec3 incident;
    varying vec2 coords;
    void main(){
      vec3 ray=normalize(incident);
      ray.z=-ray.z;
      float grazing=1.-abs(ray.z);
      vec3 color=textureCube(nassauSky,ray).rgb;
      vec3 tint=mix(vec3(.019,.027,.030),vec3(.032,.046,.052),coords.y);
      color=mix(tint,color*vec3(.82,.92,.94),.31+.33*grazing*grazing);
      gl_FragColor=vec4(color,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
   side:T.DoubleSide
  });
  const pane=new T.PlaneGeometry(12.41,1.301);
  for(let dir of [-1,1]){
   const film=new T.Mesh(pane,glass);
   film.position.set(stop[0]-.065,2.803,stop[1]+dir*1.245);
   film.name='Coach window reflection';scene.add(film)
  }
 }
}
