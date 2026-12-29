import {streetAtlas,onSquare,avenuePose,avenueLength} from './streets.js';
import {atlasPanel} from './atlas.js';
import {shopEntries,shopView,namedShop,cleanName} from './finder.js';
import {makeWalk,walkTarget} from './walking.js';
import {tourControls} from './tour.js';
import {followRider} from './rider.js';
import {neighborhood} from './neighborhood.js';
import {spatialBatches} from './spatial.js';
import {compassHeading,compassLabel,reviewBar,reviewLens} from './bearings.js';
import {terrain} from './terrain.js';
import {gradeAt,raiseTown} from './relief.js';
import {shadeArcade} from './inn-light.js';
import {makeInnCoach} from './inn-coach.js';
import {coverage} from './coverage.js';
import {traffic} from './traffic.js';
import {pedestrians} from './pedestrians.js';
import * as T from '../streets/three.js';
import {assets,assemble,capture} from './blender.js?nassau=2';
import {build} from './build.js';
import {photographic} from './camera.js';
const $=id=>document.getElementById(id),pi=Math.PI,{sin,cos,abs,hypot,max,min}=Math;
const clamp=(x,a,b)=>min(b,max(a,x));
window.addEventListener('error',e=>{if(!$('loading').hidden)$('status').textContent=e.message});
async function init(){
const params=new URLSearchParams(location.search);
let riding=params.get('view')!=='walk';
const data=assets();let animateCrowd=null, lastAnimation=0, activeCrowd=!matchMedia("(prefers-reduced-motion: reduce)").matches,worldTime=0;
const town=await (await fetch('town.json')).json();
const cv=$('view'),renderer=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
const scene=new T.Scene(),eye=new T.PerspectiveCamera(59,1,.165,455);
scene.background=new T.Color(0xd5e4ee);scene.fog=new T.FogExp2(0xb6c1be,.00313);
const sky=new T.Mesh(new T.SphereGeometry(396,36,26),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v;void main(){
 float a=pow(max(0.,normalize(v).y),.54);
 float cloud=smoothstep(.45,1.,normalize(v).x);
 gl_FragColor=vec4(mix(vec3(.86,.921,.96),mix(vec3(.116,.387,.727),vec3(.62,.68,.765),cloud),a),1.);
 #include <colorspace_fragment>
 }`
}));sky.renderOrder=-1;scene.add(sky);
const sun=new T.DirectionalLight(0xffedcd,2.825);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-51,right:51,top:51,bottom:-51,near:2,far:210});
sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.025;sun.shadow.bias=-.00014;
scene.add(new T.HemisphereLight(0xe7f0ff,0xffe2c2,1.75),sun,sun.target);
let dirty=true;
function redraw(){dirty=true}
const {loads,solids,trunks,walks,directory,models,mats}=build(scene,town);
const ground=terrain(scene);
const grade=gradeAt(town.neighborhood.relief);
raiseTown(scene,grade);
const ready=new Promise(resolve=>{loads.onLoad=resolve});
loads.onError=path=>console.warn('Could not load',path);
let loaded=false,reviewPose=null,reviewFov=88,originalLens=false,previousMotion;
const photo=photographic(renderer,town,redraw);
const stops=[
 ['Chambers',-277.4,3.864,-1.567,-.058,'F'],
 ['The Green',-96.52,-20.7,-.16,.094,'F'],
 ['Arhaus',-66.84,-66.13,-.835,.126,'R'],
 ['Inn arch',...town.survey.inn.view.pose,'F'],
 ['Hulfish',...town.survey.unitsById.soup.view,'F'],
 ['Palmer West',-145.56,-125.89,-2.733,-.082,'B'],
 ['Lindt',...town.survey.unitsById.lindt.view,'B'],
 ['Nassau',...town.survey.nassau.view.pose,'F']
];
const lenses={F:'Ahead',R:'Right rear',B:'Left rear',E:'Eastbound',W:'Westbound'};
let x,z,yaw,pitch,lens='F',s=0,idx=-1,mode=false,origin=null,side=false,goal=null,dt=0;
let elevation=0,stride=0,bob=0,panX=0,panY=0,lean=0,slideX=0,slideY=0,joyX=0,joyY=0;
const keys=new Set();
const paces=[.25,.5,.75,1,1.25,1.5,2];
let pace=1,savedPace=.5;
function setPace(value){
 pace=value;
 if(pace!==1)savedPace=pace;
 $('slower').disabled=pace===paces[0];
 $('faster').disabled=pace===paces.at(-1);
 $('paceValue').textContent=pace+'×';
 const next=pace===1?savedPace:1;
 $('paceToggle').title='Switch to '+next+'× (X)';
 $('paceToggle').setAttribute('aria-label','Speed '+pace+'×. Switch to '+next+'×')
}
const stepPace=step=>setPace(paces[clamp(paces.indexOf(pace)+step,0,paces.length-1)]);
const togglePace=()=>setPace(pace===1?savedPace:1);
$('slower').onclick=()=>stepPace(-1);
$('faster').onclick=()=>stepPace(1);
$('paceToggle').onclick=togglePace;
// Pointer adjustments should leave Space available for the route player.
$('pace').onclick=e=>{if(e.detail)e.target.closest('button')?.blur()};
setPace(1);
for(const rows of Object.values(town.photos))rows.sort((a,b)=>a[0]-b[0]);
const footpath=[[-284,0,0],[-95.5,0,188],[-95,-66.5,253],[-64,-66.5,284],[-64,-180,396]];
function point(d,branch=false){
 if(branch)return [d-284,0,-pi/2];
 for(let i=1;i<footpath.length;i++){
  const [a,b,l]=footpath[i-1],[u,v,h]=footpath[i];
  if(d<=h||i===footpath.length-1){
   const f=(d-l)/(h-l);return [a+f*(u-a),b+f*(v-b),Math.atan2(a-u,b-v)]
  }
 }
}
function locate(a,b){
 let best=Infinity,out=[0,false];
 function segment(ax,az,bx,bz,lo,hi,j){
  let dx=bx-ax,dz=bz-az,p=clamp(((a-ax)*dx+(b-az)*dz)/(dx*dx+dz*dz),0,1);
  let r=hypot(a-ax-p*dx,b-az-p*dz);
  if(r<best){best=r;out=[lo+p*(hi-lo),j]}
 }
 for(let i=1;i<footpath.length;i++){
  let [ax,az,lo]=footpath[i-1],[bx,bz,hi]=footpath[i];segment(ax,az,bx,bz,lo,hi,false)
 }
 segment(-95.5,0,9,0,188,293,true);
 return out;
}
function place(){
 if(!onSquare(x,z))return atlas.label(x,z);
 if(z>-15&&x<-90&&x>-124&&z<-9)return 'Palmer Square';
 if(z<=-98&&z>=-114.4&&abs(x+64)<8)return 'Nassau Inn';
 if(z<-170 || z<-160&&x>-111)return 'Hulfish Street';
 if(z<-10&&abs(x+177.49)<2.6)return 'John Street Alley';
 if(z<-10&&x>-10&&x<10)return 'Witherspoon Street';
 if(z<-62.4&&z>-70.6&&x>=-140&&x<-68)return 'Palmer Square South';
 if(z<-60&&x<-113&&x>-185)return 'Palmer Square West';
 if(z<-15&&x<-113&&x>-140)return 'Palmer Square West';
 if(z<-15&&z>-61&&x<-99&&x>=-113)return 'Palmer Green';
 if(z<-9.8&&x<-210)return 'Chambers Street';
 if(z<-12.6)return 'Palmer Square East';
 return x>-11?'Nassau & Witherspoon':'Nassau Street'
}
let promenade=null,tour=false,paused=false,tourS=0,streetFocus=false,innFocus=false;
const routePlayer=tourControls(toggleTour,pauseTour,seekTour,endTour);
const tourLength=()=>promenade===null?396:avenueLength;
function tourLabel(){
 const active=tour||paused;
 const finish=active&&tourS>=tourLength()-.001;
 $('tour').innerText=tour?'Ⅱ  Pause':finish?'▶  Replay':paused?'▶  Resume':mode?'▶  Play photos':'▶  Walk route';
 $('tour').title=tour?'Pause here (Space)':paused?'Continue this route (Space)':'Start the main route on Nassau Street (Space)';
 routePlayer.show(active,tour,promenade,mode,tourS)
}
function pauseTour(){
 if(!tour)return;
 tour=false;paused=true;tourLabel();redraw()
}
function endTour(){
 if(!tour&&!paused)return;
 tour=paused=false;promenade=null;tourLabel();redraw();
 prevPos=[]
}
function toggleTour(){
 if(tour){pauseTour();return}
 keys.clear();goal=null;hideHint();holdShot=null;origin=null;side=false;
 if(paused){
  paused=false;tour=true;
  if(tourS>=tourLength()-.001)tourS=0;
  tourLabel();tourStep(0);return
 }
 tourS=0;tour=true;streetFocus=innFocus=false;tourLabel();
 if(mode){s=0;setLens('F')}
 else{[x,z,yaw]=point(0);pitch=.082;elevation=sidewalk()}
 redraw()
}
function seekTour(d){
 tourS=clamp(d,0,tourLength());
 tourStep(0);tourLabel()
}
$('tour').onclick=()=>{toggleTour();$('tour').blur()};
function tourStep(elapsed=dt){
 if(promenade!==null){
  tourS=min(avenueLength,tourS+elapsed*5.1);
  [x,z,yaw,pitch]=avenuePose(tourS,promenade);bob=.009*sin(tourS*2.46);
  elevation=sidewalk();
  if(tourS>=avenueLength)pauseTour();
  routePlayer.progress(tourS);redraw();return
 }
 if(mode){
  const r=town.photos.F,gap=(r[idx+1]?.[0]??396)-r[idx][0];
  tourS=min(396,tourS+elapsed*max(4.8,gap*1.17));goPhoto(tourS)
 }else{
  tourS=min(396,tourS+elapsed*3.82);
  const [a,b]=point(tourS-3.8),[u,v]=point(tourS+6.2);
  const [tx,tz]=point(tourS);
  x=tx;z=tz;yaw=Math.atan2(a-u,b-v);
  if(tourS<179)yaw+=.4*(.5+.5*Math.cos((tourS-35)*.063));
  if(tourS>295&&tourS<377)yaw+=.29*sin((tourS-295)*.152);
  pitch=.078+.025*sin(tourS*.061);
  bob=sin(tourS*3.2)*.012;redraw()
 }
 if(!mode&&tourS>388){
   const u=(tourS-388)/8, t=u*u*(3-2*u),dest=town.survey.unitsById.soup.view;
   x+=(dest[0]-x)*t;z+=(dest[1]-z)*t;yaw+=(dest[2]-yaw)*t;pitch+=(dest[3]-pitch)*t;
 }
 if(tourS>=396)pauseTour()
 routePlayer.progress(tourS)
}
const shops=$('shops');
const guide=$('help'),hint=$('hint');
let timer;
function showHint(){
 clearTimeout(timer);hint.style.opacity=1;
 hint.innerHTML=mode?'<kbd>W S</kbd> Follow route <em></em> <kbd>A D</kbd> Switch view <em></em> Drag to lean':'<kbd>W A S D</kbd> '+(riding?'Ride':'Walk')+' <em></em> Drag to look <em></em> <kbd>V</kbd> '+(riding?'Walk':'Ride');
 timer=setTimeout(()=>hint.style.opacity=0,7600);
}
function hideHint(){hint.style.opacity=0}
function finish(){
 renderer.shadowMap.needsUpdate=true;redraw();
 if(!$('loading').hidden){
  $('loading').style.opacity=0;setTimeout(()=>$('loading').hidden=true,390);showHint()
 }
}

const options=()=>side?['E','W']:['B','F','R'];
function btn(parent,name,action){
 const el=document.createElement('button');el.textContent=name;el.onclick=()=>{action();el.blur()};parent.append(el);return el
}
function setLens(k){
 lens=k;idx=-1;panX=panY=0;
 $('lenses').replaceChildren();
 for(const c of options()){
  const b=btn($('lenses'),lenses[c],()=>{endTour();setLens(c)});
  b.setAttribute('aria-pressed',String(c===k))
 }
 updatePhoto()
}
function updatePhoto(){
 const rows=town.photos[lens];
 let near=0;
 for(let i=1;i<rows.length;i++)if(abs(rows[i][0]-s)<abs(rows[near][0]-s))near=i;
 if(idx!==near){
  idx=near;let r=rows[idx];
  $('date').textContent=new Date(r[5]+'T12:00:00').toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric'})+'  ·  Capture '+r[3]+' ↗';
  $('date').href='https://kartaview.org/details/'+town.seq[r[6]||lens]+'/'+r[3];
  photo.show(lens,idx)
 }
 const [a,b,dir]=point(s,side);x=a;z=b;
 let heading=dir;
 if(!side){
  const [u,v]=point(s+6),[p,q]=point(s-6);
  heading=Math.atan2(p-u,q-v)
 }
 yaw=heading+({F:0,R:-2.36,B:2.36,W:pi,E:0})[lens];
 if(lens==='R'&&s>277&&s<284)yaw=2.75;
 pitch=.04;
 for(const [id,sign] of [['prev',-1],['next',1]]){
  $(''+id).disabled=(sign*(lens==='W'?-1:1)<0?s<=0:s>=(side?293:396));
  $(id).style.opacity=$(id).disabled?.42:1
 }
 redraw()
}
function toPhoto(k){
 origin=[x,z,yaw,pitch];[s,side]=locate(x,z);
 if(!k){
  if(side)k=sin(yaw)>0?'W':'E';
  else{
   let rel=yaw-point(s)[2];k=cos(rel)>.48?'F':sin(rel)>0?'B':'R';
   if(x>-80&&x<-60&&z<-62&&z>-74&&cos(yaw)<-.49)k='R';
  }
 }
 if(k==='E'||k==='W'){if(!side)s=clamp(x+284,0,293);side=true}
 if(abs(x+74.35)<1.1&&abs(z+69.2)<1.4&&cos(yaw)<-.65){s=280.61;k='R'}
 if(abs(x+66.84)<.15&&abs(z+66.13)<.15){s=289.1;k='R'}
 setLens(k)
}
function goPhoto(d){
 let dest=clamp(d,0,side?293:396);
 if(abs(s-dest)>.0001)origin=null;
 s=dest;updatePhoto()
}
function advance(v){
 endTour();
 const rows=town.photos[lens],dir=v*(lens==='W'?-1:1);
 let i=idx+dir;
 while(rows[i]&&(rows[i][0]-s)*dir<.08)i+=dir;
 goPhoto(rows[i]?.[0]??(dir<0?0:side?293:396))
}
const proof=$('proof'),shots=town.survey.photos;
let shot=0;
function showProof(i){
 shot=(i+shots.length)%shots.length;
 const r=shots[shot];
 $('proofPhoto').src='survey/'+r.key+'.jpg';$('proofPhoto').alt=r.caption;
 $('shotName').textContent=r.caption;$('shotIndex').textContent=(shot+1)+' / '+shots.length;
 $('sourceLink').href=r.url;
}
$('backShot').onclick=()=>showProof(shot-1);
$('nextShot').onclick=()=>showProof(shot+1);
proof.onkeydown=e=>{
 e.stopPropagation();
 const k=e.key.toLowerCase();
 if(k==='p'){e.preventDefault();proof.close()}
 else if(['a','arrowleft','w','arrowup','s','arrowdown','d','arrowright'].includes(k)){
   e.preventDefault();showProof(shot+(['a','arrowleft','w','arrowup'].includes(k)?-1:1))
 }
};
proof.onclose=()=>{keys.clear();redraw()};
const overlay=$('alignment'),divider=$('split'),reference=town.survey.align;
const [camX,camZ,camYaw,camPitch]=town.survey.unitsById.lindt.view;
let savedCamera=null,innPlate=null;
const inn=town.survey.inn,[innX,innZ]=inn.view.pose;
const innArea=()=>abs(x+64)<8.1&&z< -74&&z> -117.5;
const coachToggle=$('coachToggle');
$('matchInn').onclick=()=>compare('inn',z< -81?inn.near:inn.view);
$('innDoor').onclick=()=>visitInn();
$('cafeDoor').onclick=()=>visitInn('teresa');
$('innPano').href=inn.panorama.url;
let showCoach=false,priorCoach=false;
function toggleCoach(){
 showCoach=!showCoach;coachToggle.textContent=showCoach?'Hide coach':'Show coach';
 coachToggle.setAttribute('aria-pressed',String(showCoach));redraw()
}
coachToggle.onclick=toggleCoach;
$('approach').onclick=()=>compare('inn',inn.view);
$('closeup').onclick=()=>compare('inn',inn.near);
$('entrance').onclick=()=>{
 savedCamera=null;overlay.close();visitInn();
};
function visitInn(key='hotel'){
 endTour();if(mode)setMode(false);keys.clear();goal=null;
 if(showCoach)toggleCoach();
 [x,z,yaw,pitch]=town.survey.unitsById[key].view;
 elevation=bob=0;innFocus=streetFocus=false;hideHint();redraw()
}
const avenue=town.survey.nassau.view, [roadX,roadZ]=avenue.pose;
const still=overlay.querySelector('img'),credit=overlay.querySelector('small');

function split(){
 const value=divider.value;
 overlay.style.setProperty('--split',value+'%');
 divider.setAttribute('aria-valuetext',value+' percent street photograph');
}
divider.oninput=split;
$('modelOnly').onclick=()=>{divider.value=0;split()};
$('photoOnly').onclick=()=>{divider.value=100;split()};
function compare(which,plate=inn.view){
 pauseTour();keys.clear();goal=null;hideHint();
 if(!overlay.open){
  savedCamera=[x,z,yaw,pitch,elevation,bob];priorCoach=showCoach;
  if(which==='inn'&&!showCoach)toggleCoach()
 }
 innPlate=which==='inn'?plate:null;
 const source=innPlate||avenue;
 [x,z,yaw,pitch]=source.pose;elevation=bob=0;
 $('compareAngles').hidden=!innPlate;
 $('approach').setAttribute('aria-pressed',String(plate===inn.view));
 $('closeup').setAttribute('aria-pressed',String(plate===inn.near));
 const label=innPlate?'Nassau Inn arch on Palmer Square East':'Nassau Street eastbound at Palmer Square West';
 overlay.setAttribute('aria-label','Compare '+label);
 still.src=source.image;
 still.alt=label;
 still.style.objectPosition='50% 50%';
 const a=document.createElement('a');a.href=source.url;a.target='_blank';a.rel='noopener';
 a.textContent='July 2024 · Capture '+source.url.split('/').pop()+' ↗';
 credit.replaceChildren('© Grab and KartaView Contributors · ',a);
 if(!overlay.open){divider.value=51;overlay.showModal()}
 split();divider.focus();redraw()
}
overlay.onkeydown=e=>{
 e.stopPropagation();
 if(innPlate&&e.key.toLowerCase()==='b'&&!e.repeat)toggleCoach();
 if(e.key.toLowerCase()==='p'){e.preventDefault();overlay.close()}
};
overlay.onclose=()=>{
 if(savedCamera){
  [x,z,yaw,pitch,elevation,bob]=savedCamera;
  if(showCoach!==priorCoach)toggleCoach()
 }
 savedCamera=null;innPlate=null;keys.clear();redraw()
};
function setMode(want){
 if(want&&!mode&&!onSquare(x,z)){openAudit();return}
 if(want&&!mode&&driveArea()){openAudit('green-west');return}
 if(want&&!mode&&z<-10&&x<-236&&x>-252){openAudit('graduate');return}
 if(want&&!mode&&z<-10&&abs(x+177.49)<2.6){openAudit('alley');return}
 if(want&&!mode&&z<-10&&abs(x)<10){openAudit('side');return}
 if(want&&!mode&&inWest()){openAudit('west');return}
 if(want&&!mode&&x<-132&&x>-157&&z<=-130&&z>=-153){openAudit('lindt');return}
 if(want&&!mode&&x<-127&&z< -153){openAudit('hulfish-west');return}
 if(want&&!mode&&z<-170&&x>-127){
  pauseTour();goal=null;keys.clear();hideHint();
  const forward=cos(yaw)>.1;
  showProof(forward?(x>-72?5:x<-95?7:6):x<-90?3:x>-65?4:0);
  proof.showModal();return
 }
 if(mode===want)return;endTour();
 mode=want;tourLabel();goal=null;keys.clear();
 if(want)toPhoto();
 else{
  if(origin)[x,z,yaw,pitch]=origin;holdShot=null;
  origin=null;panX=panY=slideX=slideY=0
 }
 $('track').hidden=!want;$('date').hidden=!want;$('stick').style.visibility=want?'hidden':'';
 viewButtons();
 showHint();redraw()
}
function jump(i){
 endTour();streetFocus=i===7;innFocus=i===3;elevation=bob=0;
 let k;[,x,z,yaw,pitch,k]=stops[i];goal=null;keys.clear();panX=panY=0;holdShot=null;
 if(i>=4&&mode){setMode(false);[,x,z,yaw,pitch]=stops[i]}else if(mode)toPhoto(k);
 redraw()
}
const jumpBtns=stops.map(([n],i)=>{
 let b=btn($('stops'),n,()=>jump(i));b.title='Jump to '+n+' ('+(i+1)+')';return b;
});
function viewButtons(){
 $('pace').hidden=mode;
 const label=reviewPose?'Review station. Drag to look. Escape returns to the street.':
  mode?'Street photos. W and S move along the route. A and D change lenses.':
  (riding?'Ride with the pelican':'Walk at eye level')+'. W A S D to move. Drag to look. V switches to '+(riding?'walking.':'riding.');
 cv.setAttribute('aria-label',label);
 $('ride').setAttribute('aria-pressed',String(!mode&&riding));
 $('model').setAttribute('aria-pressed',String(!mode&&!riding));
 $('photos').setAttribute('aria-pressed',String(mode))
}
function changeView(bike){
 riding=bike;
 if(mode)setMode(false);
 else{viewButtons();showHint();redraw()}
}
$('ride').onclick=()=>changeView(true);
$('model').onclick=()=>changeView(false);
$('photos').onclick=()=>setMode(true);
viewButtons();
$('prev').onclick=()=>advance(-1);$('next').onclick=()=>advance(1);
$('info').onclick=$('sources').onclick=()=>{keys.clear();goal=null;pauseTour();guide.showModal()};
guide.onclick=e=>{if(e.target===guide&&e.clientX<guide.getBoundingClientRect().left)guide.close()};
function storefront(d){
 const pose=shopView(d,allowed,trunks,solids);
 if(!pose)return false;
 if(shops.open)shops.close();
 arrive(pose);
 return true
}
const allShops=shopEntries(directory).sort((a,b)=>a.name.localeCompare(b.name));
function searchShops(){
 const list=$('shopList');list.replaceChildren();
 const query=cleanName($('search').value);
 for(let item of allShops){
  if(![item.name,item.address,...(item.aliases||[])].some(value=>value&&cleanName(value).includes(query)))continue;
  const b=btn(list,'',()=>{if(!storefront(item))b.textContent='No walkable viewpoint'});
  const label=document.createElement('strong');label.textContent=item.name;b.append(label);
  if(item.aliases?.length){
   const old=document.createElement('small');old.textContent='Formerly '+item.aliases.join(' · ');label.append(old)
  }
  let sub=document.createElement('span');
  sub.textContent=(item.address|| (item.z< -180?'Hulfish St':item.name.includes('GRADUATE')?'Chambers St':item.z>=-15?'Nassau St':item.x< -119?'Palmer Sq W':'Palmer Sq E'))+'  ↗';b.append(sub)
 }
 if(!list.children.length)list.textContent='No matching storefronts.'
}
function openShops(){keys.clear();goal=null;pauseTour();$('search').value='';shops.showModal();searchShops();$('search').focus()}
$('finder').onclick=openShops;$('search').oninput=searchShops;

function toggleHUD(){$('hud').hidden=!$('hud').hidden;$('restore').hidden=!$('hud').hidden}
$('restore').onclick=toggleHUD;
const auditDialog=$('coverage');
const auditData=await (await fetch('coverage.json')).json();
const report=await fetch('survey/ground.json').then(r=>r.ok?r.json():null).catch(()=>null);
const westPanos=auditData.areas.find(a=>a.id==='west').panoramas;
const westViews=[
 ['crossing',...stops[5].slice(1,5)],
 ['stairs',-146.46,-117.86,-1.679,.013],
 ['gallery',-146.44,-104.2,2.69,.046],
 ['bend',-146.4,-75.97,-2.92,.088]
];
const inWest=()=>x< -133&&x> -160&&z> -130&&z< -60;
function visitWest(index){
 jump(5);[,x,z,yaw,pitch]=westViews[index];redraw()
}
for(let i=0;i<westViews.length;i++)$(westViews[i][0]).onclick=()=>visitWest(i);
const driveViews=[['drive',-119.28,-36.14,-2.989,-.072],['faherty',-117.88,-36.764,1.33,.262],['driveNorth',-119.3,-34.2,.245,.021]];
const driveArea=()=>x>-130&&x<-114&&z< -10&&z> -63;
const drivePanos=auditData.areas.find(a=>a.id==='green-west').panoramas;
function visitDrive(i){
 jump(5);[,x,z,yaw,pitch]=driveViews[i];redraw()
}
driveViews.forEach(([id],i)=>$(id).onclick=()=>visitDrive(i));
// Reuse the live compass when the station viewer hides the walking HUD.
const compassHome=$('compass').parentElement;
const review=reviewBar(auditData.areas,(pose,fov,original)=>{
 originalLens=original;
 if(!reviewPose){
  previousMotion=activeCrowd;
  document.body.append($('compass'))
 }
 $('hud').hidden=true;$('restore').hidden=true;activeCrowd=false;
 endTour();if(mode)setMode(false);keys.clear();goal=null;origin=null;streetFocus=innFocus=false;
 reviewPose=pose;viewButtons();reviewFov=fov;[x,z,yaw,pitch]=pose;elevation=sidewalk();bob=0;redraw()
},()=>{
 compassHome.append($('compass'));
 reviewPose=null;viewButtons();$('hud').hidden=false;activeCrowd=previousMotion;
 keys.clear();hideHint();redraw()
});
const audit=coverage(auditData,town,area=>{
 review.quit();endTour();keys.clear();goal=null;
 if(mode)setMode(false);
 if(area.stop){jump(area.stop-1);return}
 origin=null;streetFocus=innFocus=false;[x,z,yaw,pitch]=area.pose;elevation=bob=0;redraw()
},report,review.show);
function openAudit(id){
 pauseTour();keys.clear();goal=null;holdShot=null;joyX=joyY=0;
 audit.open(x,z,yaw,id)
}
$('auditOpen').onclick=()=>openAudit();
auditDialog.onclose=()=>{keys.clear();redraw()};
const {allowed,cameraClear}=makeWalk(solids,trunks,town.network,walks);
const atlas=streetAtlas(town,allowed);
const atlasDialog=$('atlas');
function arrive(pose){
 if(!pose)return;
 if(reviewPose)review.quit();
 endTour();if(mode)setMode(false);
 keys.clear();goal=origin=holdShot=null;joyX=joyY=bob=0;
 streetFocus=innFocus=false;
 [x,z,yaw,pitch]=pose;elevation=sidewalk();hideHint();redraw()
}
$('squareWalk').onclick=()=>{
 atlasDialog.close();endTour();if(mode)setMode(false);toggleTour()
};
function walkNassau(west){
 arrive(avenuePose(0,west));tourS=0;tour=true;promenade=west;tourLabel()
}
const panel=atlasPanel(town,atlas,auditData.areas,stops,allShops,audit,arrive,walkNassau);
function openAtlas(){
 pauseTour();keys.clear();goal=holdShot=null;joyX=joyY=0;
 panel.open(x,z,yaw)
}
$('atlasOpen').onclick=openAtlas;
$('map').onclick=e=>{
 endTour();
 const [gx,gz]=panel.localPoint(e);
 if(!onSquare(gx,gz)){
  const pose=atlas.jump(gx,gz);
  if(pose)arrive(pose);else openAtlas();
  return
 }
 if(!mode&&gz<-8&&gz>-39){
  for(const [u,id]of [[-243.65,'graduate'],[-177.49,'alley'],[0,'side']]){
   if(abs(gx-u)<10){[x,z,yaw,pitch]=auditData.areas.find(a=>a.id===id).pose;goal=null;redraw();return}
  }
 }
 if(!mode&&hypot(gx-innX,gz-innZ)<7){jump(3);return}
 if(!mode&&hypot(gx-roadX,gz-roadZ)<9){jump(7);return}
 if(hypot(gx-camX,gz-camZ)<9){jump(6);return}
 if(!mode&&gx<-132&&gx>-160&&gz>-130&&gz<-61){visitWest(gz<-121?0:gz<-112?1:gz<-86?2:3);return}
 if(!mode&&gx>-138&&gx<-69&&gz>-74&&gz<-60){x=clamp(gx,-135,-70);z=-66.5;yaw=pi;pitch=.056;goal=null;redraw();return}
 if(!mode&&gx<-112&&gx>-130&&gz>=-60&&gz<-15){visitDrive(gz>-32?0:gz>-48?1:2);return}
 if(gz<-166||gx<-129&&gz<-85){
  if(mode)setMode(false);
  let u=gz<-166?clamp(gx,-152,-36):-144,v=gz<-166?-180:clamp(gz,-179,-75);
  if(!allowed(u,v)){jump(gz<-166?4:5);return}
  x=u;z=v;yaw=gz<-166?pi:1.52;pitch=.144;goal=null;redraw();return
 }
 if(gx<-112&&gz<-19){jump(5);return}
 let [d,branch]=locate(gx,gz);
 [x,z,yaw]=point(d,branch);pitch=.065;goal=null;
 if(mode)toPhoto(branch?'E':'F');redraw()
};
let lastHeading;
function hud(){
 if(review.current)review.track(x,z,yaw,pitch);
 if(mode!==prevPos[3])$('compass').hidden=mode;
 if(!mode&&(yaw!==prevPos[2]||mode!==prevPos[3])){
  const {degrees,point}=compassHeading(yaw);
  if(degrees!==lastHeading){
   $('needle').style.transform=`rotate(${degrees}deg)`;
   $('degrees').textContent=degrees+'°';
   $('compass').setAttribute('aria-label',compassLabel(point,degrees));
   lastHeading=degrees
  }
 }
 $('name').textContent=innArea()&&z< -99&&z> -113&&sin(yaw)<-.67?'Teresa Caffé':place();
 $('innLinks').hidden=mode||!innArea();
 $('westLinks').hidden=mode||!inWest();
 $('driveLinks').hidden=mode||!driveArea();
 if(!mode&&driveArea()){
  let best=-2;
  driveViews.forEach(([id,u,v,a],i)=>{
   const f=cos(yaw-a);
   $(id).setAttribute('aria-pressed',String(hypot(x-u,z-v)<2&&f>.93));
   if(f>best){best=f;$('drivePano').href=drivePanos[i].url}
  })
 }
 if(!mode&&inWest()){
  let closest=0,best=Infinity;
  westViews.forEach(([id,u,v,a],i)=>{
   const d=hypot(x-u,z-v),f=cos(yaw-a);
   $(id).setAttribute('aria-pressed',String(d<2&&f>.9));
   const score=d+4*(1-f);
   if(score<best){best=score;closest=i}
  });
  const ref=westPanos[closest];
  $('westPano').href=ref.url;
  $('westPano').title=ref.label+' · June 2026 Street View'
 }
 for(const [key,id] of [['hotel','innDoor'],['teresa','cafeDoor']]){
  const [u,v,a]=town.survey.unitsById[key].view;
  $(id).setAttribute('aria-pressed',String(hypot(u-x,v-z)<1.9&&cos(a-yaw)>.84));
 }
 $('innPano').href=inn.panorama.url.replace('heading=255','heading='+(sin(yaw)<-.67?71:255));
 if(!mode)[s,side]=locate(x,z);
 const west=x<-113&&x>-185&&z<-16&&z>-170;
 $('distance').textContent=west?'West spur':side?'Nassau spur':Math.round(s)+' m';
 $('length').textContent=west?'Shops':side?(mode?'2020 photos':'Witherspoon'):'396 m';
 jumpBtns.forEach((b,i)=>b.setAttribute('aria-pressed',String(hypot(stops[i][1]-x,stops[i][2]-z)<(i===4?16:i===2?6:i===6?3.4:10)&&(i!==6||sin(yaw)<0))));
 if(promenade!==null){
  $('distance').textContent=Math.round(tourS)+' m';
  $('length').textContent=(avenueLength/1000).toFixed(2)+' km'
 }else if(!onSquare(x,z)){
  $('distance').textContent='Princeton';
  $('length').textContent='NJ'
 }
 panel.locator(x,z,yaw,pitch)
}
function sidewalk(){
 // Use the same physical mesh and triangle heights as the ground audit.
 const level=ground(x,z);
 return Number.isFinite(level)?clamp(level-.008,0,1.05):0
}
let holdShot=null;
function blur(){pauseTour();keys.clear();joyX=joyY=0;holdShot=null;gesture=null;goal=null;$('stick').firstChild.style.transform=''}
window.addEventListener('blur',blur);
function cycle(dir){let a=options();setLens(a[(a.indexOf(lens)+a.length+dir)%a.length])}
window.addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey||atlasDialog.open||auditDialog.open||guide.open||shops.open||proof.open||overlay.open)return;
 const k=e.key.toLowerCase();
 if(e.target.closest?.('#journey button,#pace button')&&k===' ')return;
 if(review.current){
  if(k==='escape'){review.quit();return}
  if(k==='v'){review.quit();changeView(true);return}
  if(e.target.tagName==='SELECT')return;
  if(k==='h'){review.quit();return}
  if(k==='c'){e.preventDefault();openAudit(review.current);return}
  if(k==='p'||k===' '||k==='r'||k==='m'||k==='g'||/^[0-9]$/.test(k))review.quit()
 }
 if(k.startsWith('arrow'))e.preventDefault();
 if(e.repeat)return;
 if(!mode&&!review.current){
  if(k==='-'||k==='_'){stepPace(-1);return}
  if(k==='+'||k==='='){stepPace(1);return}
  if(k==='x'){togglePace();return}
 }
 if(k===' '){e.preventDefault();toggleTour();return}
 if(k==='escape'&&(tour||paused)){endTour();return}
 if(['arrowup','arrowdown','w','s','a','d'].includes(k)||mode&&['arrowleft','arrowright'].includes(k))endTour();
 if(k==='arrowleft'||k==='arrowright')pauseTour();
 if(k==='9'||k==='0'){visitInn(k==='9'?'hotel':'teresa');return}
 if(k==='b'&&!mode&&innArea()){toggleCoach();return}
 if(k==='p'){if(!mode&&innArea())compare('inn',z< -81?inn.near:inn.view);else if(!mode&&hypot(x-roadX,z-roadZ)<9)compare('road');else setMode(!mode);return}
 if(k==='h'){toggleHUD();return}
 if(k==='v'){changeView(!riding);return}
 if(k==='t'){activeCrowd=!activeCrowd;return}
 if(k==='?'||k==='/'){pauseTour();guide.showModal();keys.clear();return}
 if(k==='r'){jump(2);return}
 if(k==='c'){e.preventDefault();openAudit();return}
 if(k==='m'){e.preventDefault();openShops();return}
 if(k==='g'){e.preventDefault();openAtlas();return}
 if(/^[1-8]$/.test(k)){jump(+k-1);return}
 if(!['arrowup','arrowdown','arrowleft','arrowright','w','s','a','d','shift'].includes(k))return;
 hideHint();if(k!=='shift')goal=null;
 if(mode){
  if(['a','arrowleft','d','arrowright'].includes(k)){cycle(k==='a'||k==='arrowleft'?-1:1);return}
  if(k!=='shift')holdShot={idx,key:k,sign:k==='w'||k==='arrowup'?1:-1};
 }
 keys.add(k)
});
window.addEventListener('keyup',e=>{
 const k=e.key.toLowerCase();keys.delete(k);
 if(mode&&holdShot?.key===k){
  if(holdShot.idx===idx)advance(holdShot.sign);
  holdShot=null
 }
});
let gesture=null;
cv.onpointerdown=e=>{
 if(gesture||e.button!==0)return;
 pauseTour();hideHint();cv.setPointerCapture(e.pointerId);goal=null;
 gesture={px:e.clientX,py:e.clientY,yaw,pitch,id:e.pointerId,drag:false}
};
cv.onpointermove=e=>{
 if(e.pointerId!==gesture?.id)return;
 const dx=e.clientX-gesture.px,dy=e.clientY-gesture.py;
 if(hypot(dx,dy)>3)gesture.drag=true;
 if(!gesture.drag)return;
 if(!mode){
  yaw=gesture.yaw+dx*2.08/innerHeight;pitch=clamp(gesture.pitch+dy*1.87/innerHeight,-1.13,1.22)
 }else{panX=clamp(-dx/116,-1,1);panY=clamp(dy/116,-1,1)}
 redraw()
};
cv.onpointerup=e=>{
 if(e.pointerId!==gesture?.id)return;
 if(!gesture.drag&&!mode){
  let dir=new T.Vector3(e.clientX/innerWidth*2-1,1-2*e.clientY/innerHeight,.5).unproject(eye).sub(eye.position).normalize();
  goal=walkTarget(eye.position,dir,grade,ground);
  if(goal)endTour()
 }
 if(!gesture.drag&&mode)advance(e.clientX<innerWidth*.33?-1:1);
 gesture=null;panX=panY=0;
};
cv.onpointercancel=()=>{gesture=null;panX=panY=0};
const stick=$('stick');
function joystick(e){
 if(!stick.hasPointerCapture(e.pointerId))return;
 const r=stick.getBoundingClientRect(),a=e.clientX-r.x-r.width/2,b=e.clientY-r.y-r.height/2,l=max(hypot(a,b),r.width/3);
 joyX=a/l;joyY=b/l;stick.firstChild.style.transform='translate('+joyX*25+'px,'+joyY*25+'px)'
}
stick.onpointerdown=e=>{endTour();goal=null;stick.setPointerCapture(e.pointerId);joystick(e)};
stick.onpointermove=joystick;
stick.onpointercancel=stick.onpointerup=()=>{joyX=joyY=0;stick.firstChild.style.transform=''};
const held=(...keysToCheck)=>Number(keysToCheck.some(k=>keys.has(k)));
function update(){
 const sprint=held('shift');
 // Keep the original 1× keyboard speeds and a constant boost at every pace.
 const rate=pace*(sprint?7.1/2.73:1);
 if(tour){tourStep(mode?dt:dt*rate);return}
 let forward=held('w','arrowup')-held('s','arrowdown')-joyY;
 if(mode){
  if(forward){
   const d=forward*(lens==='W'?-1:1),r=town.photos[lens],gap=abs((r[idx+d]||r[idx])[0]-r[idx][0]);
   goPhoto(s+dt*d*max(side?22:7.1,gap*1.36)*(1+sprint*1.7))
  }
  let amount=(s-town.photos[lens][idx][0])*(lens==='W'?-1:1);
  const value=clamp(amount*.42,-1,1),lerp=1-Math.exp(-13*dt);
  if(abs(value-lean)+abs(slideX-panX)+abs(slideY-panY)>.002){
   slideX+=(panX-slideX)*lerp;slideY+=(panY-slideY)*lerp;lean+=(value-lean)*lerp;redraw()
  }
  return
 }
 const turn=held('arrowleft')-held('arrowright');
 if(turn){yaw+=dt*turn*1.59;redraw()}
 const right=held('d')-held('a')+joyX;
 let a=right*cos(yaw)-forward*sin(yaw),b=-right*sin(yaw)-forward*cos(yaw);
 if(goal){
  a=goal[0]-x;b=goal[1]-z;
  if(hypot(a,b)<.16){goal=null;a=b=0}
 }
 const l=hypot(a,b);
 if(l>.001){
  const wasd=held('w','a','s','d')&&!goal;
  const speed=(goal?3.55:2.73)*(wasd?2:1)*rate;
  const d=min(goal?l:Infinity,speed*dt*(goal?1:min(l,1)));
  let ox=x,oz=z;
  // Keep the collision probe shorter than narrow poles and stair treads.
  const steps=Math.max(1,Math.ceil(d/.09)),dx=a/l*d/steps,dz=b/l*d/steps;
  for(let i=0;i<steps;i++){
   if(allowed(x+dx,z))x+=dx;
   if(allowed(x,z+dz))z+=dz;
  }
  const dist=hypot(x-ox,z-oz);
  if(dist<.00001)goal=null;
  stride+=dist*(wasd?2.25:4.5);bob=sin(stride)*.021;redraw()
 }else if(abs(bob)>.001){bob*=.72;redraw()}
 const level=sidewalk();
 if(abs(elevation-level)>.001){elevation+=(level-elevation)*(1-Math.exp(-12*dt));redraw()}
}
let last=performance.now(),sx=NaN,sz=NaN,prevPos=[];
function frame(t){
 requestAnimationFrame(frame);
 dt=clamp((t-last)*.001,.001,.082);last=t;
 if(!atlasDialog.open&&!auditDialog.open&&!guide.open&&!shops.open&&!proof.open&&!overlay.open)update();
 if(!mode&&animateCrowd&&(dirty||activeCrowd&&t-lastAnimation>=43)&&!atlasDialog.open&&!auditDialog.open&&!guide.open&&!shops.open&&!proof.open&&!overlay.open){
 if(activeCrowd)worldTime+=min(.1,(t-lastAnimation)*.001);
 lastAnimation=t;dirty=true
 }
 if(!dirty)return;
 dirty=false;
 if(!mode){
  const delta=hypot(x-roadX,z-roadZ);
  if(delta>6.5||cos(yaw-avenue.pose[2])<.59)streetFocus=false;
  const aligned=overlay.open&&delta<.02;
  const stage=aligned||streetFocus&&delta<.02&&abs(yaw-avenue.pose[2])<.015;
  const crossing=drive(worldTime,x,z,stage);
  animateCrowd(worldTime,x,z,crossing);
  let ax=Math.round(x/10)*10,az=Math.round(z/10)*10;
  if(ax!==sx||az!==sz){
   surroundings.move(x,z);
   sx=ax;sz=az;
   const surface=grade(sx,sz);
   sun.position.set(sx-31,87+surface,sz-46);sun.target.position.set(sx,surface,sz);
   renderer.shadowMap.needsUpdate=true
  }
  // Project the reference and the model through the same viewing rectangle.
  const road=aligned||streetFocus;
  const toInn=hypot(x-innX,z-innZ);
  if(!innPlate&&(toInn>7.8||cos(yaw)<.58))innFocus=false;
  const innShot=innPlate||(innFocus?inn.view:null);
  const shot=innShot||(road?avenue:reference);
  coach.visible=(showCoach&&hypot(x+61.36,Math.max(0,abs(z+106.54)-6.9))>1.55);
  coach.updateMatrixWorld();
  const f=innPlate?1:innShot?clamp(1-toInn/7.8,0,1)*clamp((cos(yaw-inn.view.pose[2])-.6)/.395,0,1):road?clamp(1-hypot(x-roadX,z-roadZ)/6.5,0,1)*clamp((cos(yaw-avenue.pose[2])-.60)/.395,0,1):clamp(1-hypot(x-camX,z-camZ)/1.85,0,1);
  // Use the higher vehicle camera only at the review station. Walking
  // away returns continuously to eye height, including quick direction changes.
  const survey=reviewPose&&!aligned&&!innShot?clamp(1-hypot(x-reviewPose[0],z-reviewPose[1])/2,0,1):0;
  const bike=riding&&!reviewPose&&!overlay.open&&!innPlate;
  const match=bike?0:f*f*(3-2*f)*(1-survey);
  const scale=shot.size[0]/shot.size[1],ratio=eye.aspect;
  const normalized=2*Math.atan(Math.tan(shot.fov*pi/360)*min(1,scale/ratio))*180/pi;
  const F=59+match*(normalized-59)+survey*(reviewLens(reviewFov,ratio,originalLens)-59);
  const shift=(road||innShot)?0:match*max(0,scale-ratio)*.247;
  if(eye.fov!==F||eye.userData.shift!==shift){
   eye.fov=F;eye.userData.shift=shift;eye.updateProjectionMatrix();
   eye.projectionMatrix.elements[8]-=2*shift/ratio;
   eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert()
  }
  if(bike)dirty=rider.follow(eye,x,z,yaw,pitch,dt,worldTime);
  else{
   rider.hide();
   eye.position.set(x,grade(x,z)+1.63+.82*survey+(shot.cameraHeight-1.63)*match+(elevation+bob)*(1-match),z);
   eye.rotation.set(pitch,yaw,(innShot?.roll||0)*match,'YXZ')
  }
  sky.position.copy(eye.position);renderer.render(scene,eye);
 }else{
  rider.hide();
  photo.draw(eye.aspect,slideX,slideY,lean,dt)
 }
 if(x!==prevPos[0]||z!==prevPos[1]||yaw!==prevPos[2]||mode!==prevPos[3]||pitch!==prevPos[4]){
  hud();prevPos=[x,z,yaw,mode,pitch];
 }
}
function resize(){
 renderer.setPixelRatio(min(window.devicePixelRatio,1.44,Math.sqrt(3010000/innerWidth/innerHeight)));
 renderer.setSize(innerWidth,innerHeight,false);eye.aspect=innerWidth/innerHeight;eye.userData.shift=null;
 eye.updateProjectionMatrix();redraw()
}
window.addEventListener('resize',resize);
resize();tourLabel();
const stopParam=new URLSearchParams(location.search).get('stop');
jump(/^[1-8]$/.test(stopParam)?Number(stopParam)-1:5);
if(westViews.some(([key])=>key===stopParam))visitWest(westViews.findIndex(([key])=>key===stopParam));
if(driveViews.some(([key])=>key===stopParam))visitDrive(driveViews.findIndex(([key])=>key===stopParam));
if(['side','alley','graduate','south','hulfish-west','east','witherspoon','hulfish'].includes(stopParam))[x,z,yaw,pitch]=auditData.areas.find(a=>a.id===stopParam).pose;
if(stopParam==='door')visitInn();
if(stopParam==='cafe')visitInn('teresa');
const area=auditData.areas.find(a=>a.id===stopParam);
if(area&&auditData.areas.indexOf(area)>=17)arrive(area.pose||stops[area.stop-1].slice(1,5));
const street=atlas.streets.find(d=>d.name===params.get('street'));
if(street)arrive(street.pose);
const selectedShop=namedShop(allShops,params.get('shop')||'');
if(selectedShop)storefront(selectedShop);
$('status').textContent='Loading storefronts and street furniture…';
const bakeData=await data;
if(new URLSearchParams(location.search).has("preview"))bakeData[0]=[];
assemble(bakeData,scene,models,grade);
shadeArcade(scene);
spatialBatches(scene);
const surroundings=neighborhood(scene,town.neighborhood,mats,grade);
surroundings.move(x,z);
await ready;
$('status').textContent='Lighting Palmer Square…';
sun.position.set(-94,92,-120);sun.target.position.set(-64,0,-75);
renderer.shadowMap.needsUpdate=true;capture(renderer,scene,town.survey.nassau.coach);
const drive=traffic(scene,town.survey.nassau,grade);
const coach=makeInnCoach(scene);
const rider=followRider(scene,mats.get('shade'),grade,ground,cameraClear);
animateCrowd=await pedestrians(scene);loaded=true;finish();$('date').hidden=true;requestAnimationFrame(frame);
const section=new URLSearchParams(location.search).get('review');
if(section)review.show(section,Number(new URLSearchParams(location.search).get('reverse')==='1'));
const reviewId=new URLSearchParams(location.search).get('coverage');
if(reviewId)openAudit(reviewId);
else if(!section){
 if(params.has('map'))openAtlas();
 else if(['east','west'].includes(params.get('walk')))walkNassau(params.get('walk')==='west')
}
}
init().catch(e=>{console.error(e);$('status').textContent='Could not start the walk. '+e.message});
