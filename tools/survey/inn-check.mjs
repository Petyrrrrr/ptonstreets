// From site/downtown run node --no-warnings ../../tools/survey/inn-check.mjs.
// The two marked photographs constrain screen-space framing only. Visibility
// and walkability are separate checks against the built, static scene.
import fs from 'node:fs';
const T=await import('../../site/streets/three.js');
const {build}=await import('../../site/downtown/build.js');
const noop=()=>{},gradient={addColorStop:noop};
const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},
 {get:(obj,k)=>obj[k]||noop});
global.document={createElement:()=>({getContext:()=>ctx})};
T.TextureLoader.prototype.load=path=>{
 if(!fs.existsSync(path))throw Error('Missing '+path);
 return new T.Texture()
};
const town=JSON.parse(fs.readFileSync('town.json','utf8'));
const scene=new T.Scene();
const {landmarks,solids,trunks,directory}=build(scene,town);
scene.updateMatrixWorld();
const model=landmarks.inn,inn=town.survey.inn;
const problems=[];
const check=(ok,why)=>{if(!ok)problems.push(why)};
const round=n=>Number(n.toFixed(2));
const report={area:'Nassau Inn',limitPx:15,frames:{},routes:{},overhead:{},entrance:{},problems};
const source=fs.readFileSync('main.js','utf8');
// Same player footprint and static exclusions as the production walk.
const allowed=new Function('solids','trunks','abs','pi','max','min',
 source.slice(source.indexOf('const areas='),source.indexOf('function sidewalk'))+';return allowed'
)(solids,trunks,Math.abs,Math.PI,Math.max,Math.min);
function camera([x,z,yaw,pitch],height,fov,aspect,roll=0){
 const eye=new T.PerspectiveCamera(fov,aspect,.052,490);
 eye.position.set(x,height,z);eye.rotation.set(pitch,yaw,roll,'YXZ');eye.updateMatrixWorld();
 return eye
}
const keys=['leftFoot','rightFoot','leftSpring','rightSpring','crown','cornice','leftLamp','rightLamp'];
for(const shot of [inn.view,inn.near]){
 const {key,pose,cameraHeight,size:[w,h],fov}=shot;
 const eye=camera(pose,cameraHeight,fov,w/h,shot.roll),errors={};
 check(fs.existsSync(shot.image),key+' missing photograph');
 check(allowed(...pose),key+' camera is outside the walkable area');
 for(const k of keys){
  const [u,v]=shot.landmarks[k];
  const p=new T.Vector3(...model[k]).project(eye);
  const error=Math.hypot((1+p.x)*w/2-u,(1-p.y)*h/2-v);
  check(error<=report.limitPx && Math.abs(p.z)<=1,key+' '+k+' residual '+round(error)+'px');
  errors[k]=round(error)
 }
 report.frames[key]={errors,max:Math.max(...Object.values(errors))}
}
function segment(name,x,z,u,v){
 const n=Math.ceil(Math.hypot(x-u,z-v)*10-1e-8);
 let count=0,first;
 for(let j=0;j<=n;j++){
  const a=x+(u-x)*j/n,b=z+(v-z)*j/n;
  if(!allowed(a,b)){count++;first??=[round(a),round(b)]}
 }
 report.routes[name]={samples:n+1,blocked:count,first};
 check(count===0,name+' blocked at '+first)
}
for(const [name,x] of [['west',-70.13],['center',-64],['east',-58.04]])
 segment(name,x,-100.3,x,-112.5);
const ray=new T.Raycaster();
const up=new T.Vector3(0,1,0);
let measured=0,minimum=Infinity;
for(const z of [-100.442,-103,-105,-109,-112.376]){
 for(const x of [-71,-70.2,-68,-67,-65,-64,-63,-60,-58.3,-57.5]){
  const road=Math.abs(x+64)<4.325,ground=road?.006:.146;
  ray.set(new T.Vector3(x,1.6,z),up);
  const hit=ray.intersectObjects(scene.children,false)[0];
  const clearance=(hit?.point.y??NaN)-ground;
  check(clearance>=(road?3.65:2.19)&&clearance<=(road?4.62:3.69),
   'Check ceiling at '+x+', '+z+' ('+round(clearance)+' m)');
  if(hit){measured++;minimum=Math.min(minimum,clearance)}
 }
}
report.overhead={samples:50,measured,minimum:round(minimum)};
// Confirm that the finder resolves to the actual gallery doorway and that
// the approach is clear between the curbside piers, all the way to the mat.
const hotels=directory.filter(d=>d.name===town.survey.unitsById.hotel.name);
check(hotels.length===1,'Expected one Nassau Inn entrance');
const hotel=hotels[0];
if(hotel?.view){
 const [x,z]=hotel.view;
 check(Math.abs(hotel.x+71.9)<.05&&Math.abs(hotel.z+106.4)<.05&&hotel.nx===1&&hotel.nz===0,'Hotel entrance shifted off the west arcade');
 segment('toDoor',x,z,hotel.x+.93,hotel.z);
 // Test both leaves at handle height, independent of the sign above them.
 const eye=camera(hotel.view,1.63,59,1);
 for(const side of [-1,1]){
  const target=new T.Vector3(hotel.x+.36,1.17,hotel.z+side*.087);
  ray.set(eye.position,target.clone().sub(eye.position).normalize());
  const hit=ray.intersectObjects(scene.children,false)[0];
  check(hit&&hit.point.distanceTo(target)<.06,'Check the entrance and handle at z='+round(target.z))
 }
 const sign=scene.children.find(m=>m.name.split('#')[0].replaceAll(' ','')==='NASSAUINN' &&
  new T.Box3().setFromObject(m).getSize(new T.Vector3()).z>3);
 if(sign){
  const box=new T.Box3().setFromObject(sign),center=box.getCenter(new T.Vector3());
  const size=box.getSize(new T.Vector3());
  check(size.z>3&&Math.abs(center.z-hotel.z)<.1&&Math.abs(center.x-hotel.x)<.5,'Check the main sign location');
  let visible=0,samples=0,firstBlocker;
  for(let j=-8;j<=8;j++)for(const v of [-.36,0,.36]){
   const target=center.clone().add(new T.Vector3(0,size.y*v,size.z*j/18));
   const ndc=target.clone().project(eye);
   ray.set(eye.position,target.sub(eye.position).normalize());
   const hit=ray.intersectObjects(scene.children,false)[0];
   if(hit?.object===sign&&Math.max(Math.abs(ndc.x),Math.abs(ndc.y),Math.abs(ndc.z))<1)visible++;
   else firstBlocker??={mesh:hit?.object.name,position:hit?.point.toArray().map(round)};
   samples++
  }
  report.entrance={samples,visible,firstBlocker};
  check(visible===samples,'Hotel lettering obscured or out of frame')
 }else problems.push('Missing main hotel sign')
}else problems.push('Missing hotel finder viewpoint');
const cafe=directory.find(d=>d.name===town.survey.unitsById.teresa.name);
if(cafe?.view){
 check(Math.abs(cafe.z-hotel.z)<.15&&cafe.nx===-1,'Cafe should face the hotel');
 segment('toCafe',...cafe.view.slice(0,2),cafe.x-1.04,cafe.z)
}else problems.push('Missing Teresa Caffé finder viewpoint');
segment('crosswalk',-70.13,-98.72,-58.04,-98.72);
const garage=scene.getObjectByName('Hulfish Garage');
if(garage){
 const target=new T.Box3().setFromObject(garage).getCenter(new T.Vector3());
 const stations=[...([inn.view,inn.near].map(s=>[s.pose[0],s.cameraHeight,s.pose[1]])),[-64,1.63,-106.4],[-64,1.63,-165],[-64,1.63,-180]];
 report.garage=stations.map(pos=>{
  const eye=new T.Vector3(...pos);
  ray.set(eye,target.clone().sub(eye).normalize());
  const hit=ray.intersectObjects(scene.children,false)[0];
  check(hit?.object===garage,'Garage masked from '+pos+' by '+hit?.object?.name);
  return hit?.object===garage
 })
}else problems.push('Missing garage sign');
report.pass=!problems.length;
const frameSummary=Object.entries(report.frames).map(([k,f])=>k+' '+f.max+' px').join(', ');
const routes=Object.values(report.routes);
console.log('Nassau Inn '+(report.pass?'PASS':'FAIL')+' | peak residuals '+frameSummary+
 ' | '+routes.reduce((n,r)=>n+r.blocked,0)+' blocked of '+routes.reduce((n,r)=>n+r.samples,0)+
 ' walk samples | '+measured+'/50 ceiling hits | '+(report.entrance.visible??0)+'/51 sign points visible');
console.log(JSON.stringify(report));
if(!report.pass)process.exitCode=1;
