import * as T from '../streets/three.js';

// A shallow 3D projection for each photograph. The depth is relative within
// a shot, not a metric surface shared by the different captures.
function makeFrame(){
 const uniforms={rgb:{value:null},depthTex:{value:null},aspect:{value:1},offset:{value:new T.Vector3()},opacity:{value:1}};
 const mesh=new T.Mesh(new T.PlaneGeometry(2,2,191,143),new T.ShaderMaterial({
  uniforms, transparent:true,depthWrite:false,depthTest:false,
  vertexShader:`
   uniform sampler2D depthTex;
   uniform float aspect;
   uniform vec3 offset;
   varying vec2 frameUV;
   void main(){
    frameUV=uv;
    float inverseDepth=.035+.405*texture2D(depthTex,uv).r;
    float d=1.0/inverseDepth;
    vec3 object=vec3(position.x*d*1.05, position.y*d*.7875, -d);
    vec3 rel=object-offset;
    vec2 fit=vec2(max(1.,1.33333/aspect),max(1.,aspect*.75));
    vec2 screen=rel.xy/vec2(1.05,.7875)*fit*1.078;
    gl_Position=vec4(screen,0.,-rel.z);
   }`,
  fragmentShader:`
   varying vec2 frameUV;
   uniform float opacity;
   uniform sampler2D rgb;
   void main(){
    gl_FragColor=vec4(texture2D(rgb,frameUV).rgb,opacity);
    #include <colorspace_fragment>
   }`
 }));
 mesh.frustumCulled=false;mesh.visible=false;return mesh
}
export function photographic(renderer,town,redraw){
 const scene=new T.Scene(),camera=new T.Camera(),cache=new Map(),loader=new T.TextureLoader();
 let front=makeFrame(),back=makeFrame(),key='',fade=0,dirty=false;
 scene.add(front,back);
 function read(k,r){
  const id=(r[6]||k)+r[3];
  if(cache.has(id)){let val=cache.get(id);cache.delete(id);cache.set(id,val);return val}
  const item={id,count:0};
  function loaded(){if(++item.count===2&&key===id){dirty=true;redraw()}}
  item.rgb=loader.load('../streets/img/'+id+'.jpg',loaded);item.rgb.colorSpace=T.SRGBColorSpace;
  item.d=loader.load('../streets/depth/'+id+'.png',loaded);
  cache.set(id,item);
  if(cache.size>17)for(const [name,a] of cache){
   if(a.rgb!==front.material.uniforms.rgb.value&&a.rgb!==back.material.uniforms.rgb.value&&name!==key){
    a.rgb.dispose();a.d.dispose();cache.delete(name);break
   }
  }
  return item;
 }
 let prefetch=0;
 function show(k,idx){
  const arr=town.photos[k],id=(arr[idx][6]||k)+arr[idx][3];
  if(key===id)return;
  key=id;dirty=true;read(k,arr[idx]);redraw();
  clearTimeout(prefetch);prefetch=setTimeout(()=>{
   for(let i of [1,-1,2,-2])if(arr[idx+i])read(k,arr[idx+i])
  },65);
 }
 function draw(aspect,dx,dy,advance,dt){
  if(dirty&&cache.get(key)?.count===2){
   dirty=false;
   [front,back]=[back,front];
   front.renderOrder=2;back.renderOrder=1;front.visible=true;
   const u=front.material.uniforms,item=cache.get(key);
   u.rgb.value=item.rgb;u.depthTex.value=item.d;back.material.uniforms.opacity.value=1;
   fade=back.visible?.145:0;
  }
  fade=Math.max(0,fade-dt);if(!fade)back.visible=false;
  const u=front.material.uniforms;
  u.opacity.value=1-fade/.145;
  u.offset.value.set(dx*.112,dy*.086,advance*.085);
  for(const o of [front,back])o.material.uniforms.aspect.value=aspect;
  if(front.visible)renderer.render(scene,camera);
  if(fade>0)redraw();
 }
 return {show,draw};
}
