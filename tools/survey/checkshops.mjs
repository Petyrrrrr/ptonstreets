import {makeWalk} from '../../site/downtown/walking.js';
import {streetAtlas,avenueLength,avenuePose} from '../../site/downtown/streets.js';
import {landmarks as mapLandmarks} from '../../site/downtown/atlas.js';
import {shopEntries,shopView,namedShop} from '../../site/downtown/finder.js';
import {checkCentral} from './nassau-central-check.mjs';
import {gradeAt} from '../../site/downtown/relief.js';
import {checkEastWalk,checkShoppingArrivals,checkParkingLot,checkPineReturn} from './east-check.mjs';
import {checkShoppingMarket} from './shopping-market-check.mjs';
import {checkHarrisonReview} from './harrison-review-check.mjs';
import {checkJeffersonReview} from './jefferson-review-check.mjs';
import {checkLucasMiddle} from './lucas-middle-check.mjs';
import {checkLucasNorth} from './lucas-north-check.mjs';
import {checkLucasHouse} from './lucas-house-check.mjs';
import {checkResidentialReview} from './residential-review-check.mjs';
import {checkSpruceCircle} from './spruce-circle-check.mjs';
import {checkMansgroveReview} from './mansgrove-review-check.mjs';
import {checkPlaces} from './places-check.mjs';
import {checkDowntownLanes} from './downtown-lanes-check.mjs';
import {checkWigginsReview} from './wiggins-review-check.mjs';
import {checkCourts} from './courts-check.mjs';
import {checkCarnahan} from './carnahan-check.mjs';
import {checkNorthReview} from './north-review-check.mjs';
import {checkSouthReview} from './south-review-check.mjs';
import {checkEastReview} from './east-review-check.mjs';
import {checkSideReview} from './side-review-check.mjs';
import {checkStanworthFronts} from './stanworth-fronts-check.mjs';
import {checkOakland} from './oakland-check.mjs';
import {checkChestnutReview} from './chestnut-review-check.mjs';
import {checkGreenviewReview} from './greenview-review-check.mjs';
import {checkStanworthReview} from './stanworth-review-check.mjs';
import {checkCuylerReview} from './cuyler-review-check.mjs';
import {checkSchoolReview} from './school-review-check.mjs';
import {checkSchoolAvenues} from './school-avenues-check.mjs';
import {checkLeighReview} from './leigh-review-check.mjs';
import {checkHarris} from './harris-check.mjs';
import {checkBirchReview} from './birch-review-check.mjs';
import {checkLaurelReview} from './laurel-review-check.mjs';
import {checkJohn} from './john-check.mjs';
import {checkMooreReview} from './moore-review-check.mjs';
import {checkSpruce} from './spruce-check.mjs';
import {checkWalnutReview} from './walnut-review-check.mjs';
import {checkFranklinReview} from './franklin-review-check.mjs';
import {checkTerhune} from './terhune-check.mjs';
import {checkValley} from './valley-check.mjs';
import {checkLindenReview} from './linden-review-check.mjs';
import fs from 'node:fs';
const {build}=await import('../../site/downtown/build.js'), T=await import('../../site/streets/three.js');
const empty=()=>{}, gradient={addColorStop:empty}, c=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(target,prop)=>target[prop]||empty});
global.document={createElement:()=>({getContext:()=>c})};
T.TextureLoader.prototype.load=function(path){if(!fs.existsSync(path))throw Error(path);return new T.Texture()};
const town=JSON.parse(fs.readFileSync('town.json'));
let scene=new T.Scene(),{solids,trunks,walks,directory,landmarks,models}=build(scene,town);
checkCentral(T,landmarks,gradeAt(town.neighborhood.relief));
// Reproject hand-picked features into the uncropped supplied photograph. This checks
// the same camera used to fit the geometry, not real-world dimensional accuracy.
const {align,unitsById:{lindt}}=town.survey,[w,h]=align.size;
const [cx,cz,yaw,pitch]=lindt.view;
const eye=new T.PerspectiveCamera(align.fov,w/h,.052,490);
eye.position.set(cx,align.cameraHeight,cz);eye.rotation.set(pitch,yaw,0,'YXZ');eye.updateMatrixWorld();
const residuals=Object.entries(align.landmarks).map(([key,[u,v]])=>{
 const p=new T.Vector3(...landmarks[key]).project(eye);
 const error=Math.hypot((1+p.x)*w/2-u,(1-p.y)*h/2-v);
 if(!Number.isFinite(error)||error>25||Math.abs(p.z)>1)throw Error('Check alignment of '+key);
 return [key,+error.toFixed(1)]
});
console.log('Lindt camera residuals (pixels)',Object.fromEntries(residuals));
let script=fs.readFileSync('main.js','utf-8');
const {allowed,areas}=makeWalk(solids,trunks,town.network,walks);
for(const [x,z,r,angle=0] of trunks){
 if(r!==1.27)continue;
 const car=models.find(([model,u,,v])=>u===x&&v===z&&['sedan','estate','delivery'].includes(model));
 if(!car||Math.abs(Math.sin(car[4]-angle))>1e-8)throw Error('Misaligned parked car at '+[x,z])
}
// A parallel parked estate projects along Nassau. Its hood is solid,
// while the sidewalk just beside the driver's window stays open.
if(allowed(-274.46,-7.14)||!allowed(-276.33,-9.14))throw Error('Check parking by Jammin’ Crepes');
checkParkingLot(scene);
checkPineReturn(scene);
checkHarrisonReview(scene,allowed,town);
checkJeffersonReview(scene,allowed);
checkLucasMiddle(scene,allowed);
checkLucasNorth(scene,allowed,town);
checkLucasHouse(town);
checkResidentialReview(scene,allowed,trunks);
checkSpruceCircle(scene,allowed,town);
checkMansgroveReview(scene,allowed);
checkPlaces(scene,allowed,town);
checkDowntownLanes({scene,town,allowed,trunks});
checkWigginsReview(scene,allowed);
checkCourts(scene,allowed,town);
checkCarnahan({scene,allowed,trunks,town});
checkNorthReview(scene,allowed);
checkSouthReview(scene,allowed);
checkEastReview(scene,allowed);
checkSideReview(scene,allowed);
checkStanworthFronts(town);
checkOakland({scene,allowed,trunks});
checkChestnutReview(scene,allowed);
checkGreenviewReview(scene,allowed);
checkStanworthReview(scene,allowed);
checkCuylerReview(scene,allowed);
checkSchoolReview(scene,allowed,town);
checkSchoolAvenues({scene,allowed,trunks});
checkLeighReview(scene,allowed);
checkHarris(scene,allowed,town);
checkBirchReview(scene,allowed);
checkLaurelReview(scene,allowed);
checkJohn({scene,town,allowed,trunks});
checkMooreReview(scene,allowed);
checkSpruce(scene,allowed,town);
checkWalnutReview(scene,allowed);
checkFranklinReview(scene,allowed);
checkTerhune({scene,town,trunks,allowed});
checkValley(scene,allowed);
checkLindenReview(scene,allowed);
checkEastWalk(allowed);
const point=new Function('pi',script.slice(script.indexOf('const footpath'),script.indexOf('function locate'))+';return point')(Math.PI);
const bad=[];
for(let j=0;j<=3960;j++){let [a,b]=point(j/10);if(!allowed(a,b))bad.push([a,b])}
for(let j=-955;j<=88;j++)if(!allowed(j/10,0))bad.push([j/10,0]);

const lookup=d=>shopView(d,allowed,trunks,solids);
const rows=shopEntries(directory);
console.log('blocked path points',bad.length,'shops',rows.length);
for(const row of rows){
 const view=lookup(row);
 if(view?.length!==4||!view.every(Number.isFinite)||!allowed(...view))
  throw Error('Invalid shop view for '+row.name);
 if(row.view&&row.view!==view)throw Error('Obstructed finder position for '+row.name);
 if(Math.hypot(view[0]-row.x,view[1]-row.z)<6)console.log(row.name,row.x,row.z,view);
 for(const name of [row.name,...(row.aliases||[])])
  if(namedShop(rows,name)!==row)throw Error('Wrong shop destination for '+name)
}
for(const [alias,name]of [['Milk & Cookies','Pink Little Cake'],['Morning Glory','Pink Little Cake'],['PROOF','Ooika']])
 if(namedShop(rows,alias)?.name!==name)throw Error('Check former shop '+alias);
// Keep the meter and its collision disk out of the 190 Witherspoon approach.
for(let i=0;i<=10;i++)if(!allowed(12.04+i*.302,-611.157))throw Error('Blocked Studio Hillier driveway');
for(const [a,b,c,d] of town.neighborhood.paint.curbside){
 if(a>12&&a<16&&Math.max(b,d)>-614.52&&Math.min(b,d)<-607.79)
  throw Error('Parking space across the drive at 190 Witherspoon')
}
fs.writeFileSync('directory.json',JSON.stringify(rows,null,1));
// Flood from the original reference view on the same 0.5 m lattice.
// A dense byte grid avoids a Set and a coordinate array per reached point.
const left=Math.floor(2*Math.min(...areas.map(p=>p[0])))-3;
const top=Math.floor(2*Math.min(...areas.map(p=>p[1])))-3;
const width=Math.ceil(2*Math.max(...areas.map(p=>p[2])))-left+4;
const depth=Math.ceil(2*Math.max(...areas.map(p=>p[3])))-top+4;
const seen=new Uint8Array(width*depth);
const address=(x,z)=>(Math.round(2*z)-top)*width+Math.round(2*x)-left;
let queue=new Uint32Array(65536),count=1;
seen[queue[0]=address(-70,-180)]=1;
const moves=[1,-1,width,-width];
for(let i=0;i<count;i++)for(const d of moves){
 const k=queue[i]+d;
 if(seen[k])continue;
 if(!allowed((k%width+left)/2,(Math.floor(k/width)+top)/2)){seen[k]=2;continue}
 if(count===queue.length){
  const more=new Uint32Array(count*2);more.set(queue);queue=more
 }
 seen[k]=1;
 queue[count++]=k
}
const reached=(x,z)=>[-.5,0,.5].some(a=>[-.5,0,.5].some(b=>seen[address(x+a,z+b)]===1));
// Search results must arrive on the named public street. Test both
// guided directions independently of the legacy photographic route.
const atlas=streetAtlas(town,allowed);
checkShoppingArrivals(atlas,rows,allowed);
checkShoppingMarket(rows,allowed);
const stops=new Function('town',script.slice(script.indexOf('const stops='),script.indexOf('const lenses='))+';return stops')(town);
const locations=mapLandmarks(JSON.parse(fs.readFileSync('coverage.json')).areas,stops,rows);
for(const {name,pose} of locations){
 if(pose.length!==4||!pose.every(Number.isFinite)||!allowed(...pose)||!reached(...pose))
  throw Error('Map landmark is off the connected walk at '+name+' '+pose.slice(0,2))
}
console.log(locations.length,'map landmark jumps on the connected walk.');
for(const name of new Set(atlas.roads.map(r=>r.name))){
 const pose=atlas.streets.find(r=>r.name===name)?.pose;
 if(!pose||!allowed(...pose)||!reached(...pose)||atlas.label(...pose)!==name)
  throw Error('Check street jump for '+name)
}
for(const reverse of [false,true]){
 const n=Math.ceil(avenueLength/.087);
 for(let j=0;j<=n;j++){
  const pose=avenuePose(j*avenueLength/n,reverse);
  if(!allowed(...pose)||!reached(...pose))throw Error('Nassau tour cannot reach '+pose.slice(0,2))
 }
}
console.log(atlas.streets.length,'named street and path destinations and both Nassau tours checked.');
const missing=rows.filter(d=>!lookup(d)||!reached(...lookup(d)));
let loop=[[-144,-66.5],[-144,-180],[-64,-180],[-64,-66.5],[-144,-66.5]],bumps=[];
for(let j=1;j<loop.length;j++)for(let i=0;i<500;i++){
 let [x,z]=loop[j-1].map((v,k)=>v+(loop[j][k]-v)*i/500);
 if(!allowed(x,z))bumps.push([x,z]);
}
console.log(count,'connected walkable samples, unreachable',missing.map(d=>d.name),'blocked loop samples',bumps.length,bumps.slice(0,3));
if(missing.length||bumps.length||bad.length)process.exitCode=1
const walk=[[-140.46,-169],[-140.46,-126],[-139.72,-125],[-139.72,-121.4]];
const blocked=[];
for(let i=1;i<walk.length;i++){
 const [x,z]=walk[i-1],[u,v]=walk[i],n=Math.ceil(Math.hypot(u-x,v-z)*10);
 for(let j=0;j<=n;j++)if(!allowed(x+(u-x)*j/n,z+(v-z)*j/n))blocked.push([x+(u-x)*j/n,z+(v-z)*j/n]);
}
for(const [x,z] of [[-139.14,-144.3],[-136,-137.29],[-139.67,-160.81]])
 if(!allowed(x,z)||!reached(x,z))blocked.push([x,z]);
console.log('Blocked west sidewalk / entrance samples',blocked.length,blocked.slice(0,3));
if(blocked.length)process.exitCode=1;

// Nassau. Keep the matched landmark tied to the same full-resolution photo,
// and check both through lanes and each zebra crossing in the walkable map.
const D=town.survey.nassau,[nx,nz]=D.view.pose;
const nearest=town.photos.F.slice().sort((a,b)=>Math.abs(a[0]-284-nx)-Math.abs(b[0]-284-nx))[0];
if(+nearest[3]!==1415||!allowed(nx,nz)||!reached(nx,nz))throw Error('Nassau viewpoint registration failed');
const obstructions=[];
let samples=0;
const probe=(x,z)=>{samples++;if(!allowed(x,z))obstructions.push([x,z])};
for(const x of D.crossings.filter(v=>v<23.95)){
 for(let j=-86;j<=86;j++)probe(x,j/10)
}
for(const z of [-3.77,3.77])for(let j=-2840;j<=230;j++)probe(j/10,z);
console.log('Nassau lane and crossing samples',samples,'blocked',obstructions.length,obstructions.slice(0,5));
if(obstructions.length)process.exitCode=1;

// Track detached streets separately from doors. Each centreline should be
// reachable on foot from Palmer Square, including the tips of cul-de-sacs.
const disconnected=new Map(),attention=new Map();
let metres=0,probes=0;
for(const {open,name,path,id} of town.network.roads){
 if(!open)continue;
 for(let j=1;j<path.length;j++){
  const [x,z]=path[j-1],[u,v]=path[j],d=Math.hypot(x-u,z-v),n=Math.ceil(d);
  metres+=d;
  for(let k=0;k<=n;k++){
   const a=x+(u-x)*k/n,b=z+(v-z)*k/n;
   const target=allowed(a,b)?reached(a,b)?null:disconnected:attention;
   if(target&&!target.has(id))target.set(id,[name,+a.toFixed(2),+b.toFixed(2)]);
   probes++
  }
 }
}
console.log('Street network',Math.round(metres),'m,',probes,'probes, disconnected',[...disconnected.values()],'blocked',[...attention.values()]);
if(disconnected.size||attention.size)process.exitCode=1;
