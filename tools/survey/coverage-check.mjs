import {makeWalk} from '../../site/downtown/walking.js';
// Run from site/downtown. Verify the review records against the
// actual street scene. This cannot establish photographic accuracy.
import {strict as assert} from 'node:assert';
import fs from 'node:fs';
import {locateArea} from '../../site/downtown/coverage.js';
import {build} from '../../site/downtown/build.js';
import * as T from '../../site/streets/three.js';

const {levels,areas}=JSON.parse(fs.readFileSync('coverage.json'));
const town=JSON.parse(fs.readFileSync('town.json'));
const noop=()=>{},gradient={addColorStop:noop};
const context=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},
 {get:(obj,key)=>obj[key]||noop});
global.document={createElement:()=>({getContext:()=>context})};
T.TextureLoader.prototype.load=()=>new T.Texture();
const {solids,trunks,walks}=build(new T.Scene(),town);

// Same approach as checkshops.mjs. Use the walk's own stop definitions and
// collision test so coverage links cannot silently drift after a rebuild.
const script=fs.readFileSync('main.js','utf8');
const definition=(a,b)=>script.slice(script.indexOf(a),script.indexOf(b));
const {allowed}=makeWalk(solids,trunks,town.network,walks);
const stops=new Function('town',definition('const stops=','const lenses=')+';return stops')(town);
const ids=new Set();
let refs=0;
for(const a of areas){
 assert.match(a.id,/^[a-z0-9-]+$/);
 assert(!ids.has(a.id),'Repeated area '+a.id);
 ids.add(a.id);
 assert(Object.hasOwn(levels,a.level)&&a.scope&&a.remaining&&a.name,'Incomplete record '+a.id);
 if(a.level==='audited')assert(a.photos.length&&a.stop&&a.views?.length,'Missing comparison at '+a.id);
 const pose=a.pose||stops[a.stop-1].slice(1,5);
 assert(pose.length===4&&pose.every(Number.isFinite)&&allowed(...pose),'Unwalkable destination '+a.id);
 assert(a.radius>0&&a.segments.length,'Empty area '+a.id);
 for(const line of a.segments){
  assert(line.length>=2&&line.every(p=>p.length===2&&p.every(Number.isFinite)),'Invalid coordinates at '+a.id);
  for(let i=1;i<line.length;i++)assert.notDeepEqual(line[i-1],line[i],'Zero length span at '+a.id)
 }
 for(const p of [pose,a.marker])assert.equal(locateArea(areas,...p)?.id,a.id,'Marker or jump outside '+a.id);
 for(const photo of a.photos){
  assert(fs.existsSync(photo.src)&&photo.source&&photo.label,'Missing evidence for '+a.id+' '+photo.src);
  refs++
 }
}
console.log('Audit map verified',ids.size,'areas and destinations,',refs,'reference links.');
import {viewLevel} from '../../site/downtown/coverage.js';
for(const area of areas)for(const pose of area.views||[]){
 const [x,z,yaw,pitch]=pose;
 assert.equal(viewLevel(locateArea(areas,x,z),...pose),'audited');
 assert.equal(viewLevel(area,x,z,yaw+Math.PI,pitch),'partial');
 assert.equal(viewLevel(area,x,z,yaw,pitch+1),'partial');
}
for(const z of [-133,-128,-125.14,-116.55,-102.8]){
 const area=locateArea(areas,-144,z);
 assert.notEqual(viewLevel(area,-144,z,-3.015,-.06),'audited');
}
const panoramas=areas.find(a=>a.id==='west').panoramas;
const poses=new Function('stops',definition('const westViews=','const inWest=')+';return westViews')(stops);
assert.equal(poses.length,panoramas.length);
for(const [i,[key,x,z]] of poses.entries()){
 assert(allowed(x,z),'Camera intersects geometry '+key);
 assert.equal(locateArea(areas,x,z).id,'west');
 assert(new URL(panoramas[i].url).searchParams.has('pano'));
}
console.log('Camera position, heading and four linked west panoramas checked.');
// Review stops are often distinct from the original walking stops. E.g. the
// John Street panorama looks through the alley from the Nassau carriageway.
import {reviewLens} from '../../site/downtown/bearings.js';
// At 1280 by 720 the right corner of the museum shifts from x=639
// to x=781 when turning from 340 to 320 degrees (85 degree lens).
const f=360/Math.tan(reviewLens(85,16/9)*Math.PI/360);
assert(Math.abs(f*Math.tan(Math.PI/9)-142)<3,'Check browser panorama field of view');
assert(Math.abs(reviewLens(90,16/9,true)-58.7155)<.01,'Check original camera framing');
assert.equal(reviewLens(98,16/9),90,'Maps clamps wider requests on desktop');
for(const area of areas){
 assert.equal(area.pair.length,2,area.id);
 const [a,b]=area.pair;
 assert.deepEqual(a.pose.slice(0,2),b.pose.slice(0,2));
 assert.ok(Math.abs(Math.cos(a.pose[2]-b.pose[2])+1)<1e-5);
 for(const p of area.pair){
  const [x,z,yaw]=p.pose,ref=new URL(p.url);
  assert(allowed(x,z),'Blocked review camera at '+area.id+' '+[x,z]);
  assert(p.pose.every(Number.isFinite)&&p.pose.length===4);
  assert.equal(ref.origin,'https://www.google.com');
  assert.equal(ref.searchParams.get('map_action'),'pano');
  assert.match(ref.searchParams.get('pano'),/^[a-zA-Z0-9_-]{22}$/);
  assert(p.observation&&p.date&&area.changes&&area.remaining,area.id);
  assert.equal(ref.searchParams.get('pano'),new URL(a.url).searchParams.get('pano'));
  assert.equal(Number(ref.searchParams.get('fov')),p.horizontalFov||88);
  assert.equal(Number(ref.searchParams.get('pitch')),Math.round(p.pose[3]*180/Math.PI));
  assert(Math.cos((Number(ref.searchParams.get('heading'))+20)*Math.PI/180+yaw)>.99);
 }
}
console.log(areas.length*2,'camera locations and opposite bearings checked.');

// The original 330 m inset clipped every distant review out of sight.
// Exercise every district, including long north–south sequences and the
// clustered shop markers, using the same layout as the browser.
import {reviewSheets,chartLayout} from '../../site/downtown/audit-areas.js';
const districts=reviewSheets(areas),displayed=districts.flatMap(group=>group.rows.map(item=>item.id));
assert.deepEqual(displayed.slice().sort(),[...ids].sort(),'Review group omissions or duplicates');
assert.equal(new Set(areas.map(a=>a.name)).size,areas.length,'Ambiguous review picker name');
for(const {name,rows} of districts){
 const {X,Y,labels,meters,f}=chartLayout(rows);
 assert(f>0&&meters*f<=110,name+' scale');
 for(const {id,pair} of rows){
  const camera=pair[0].pose;
  const active=chartLayout(rows,[],camera);
  assert.equal(active.f,f,'Camera changed the scale of '+name);
  for(const {area,u,v,w,h} of active.labels){
   const dx=Math.abs(X(camera[0])-u),dy=Math.abs(Y(camera[1])-v);
   assert(dx>=w/2+12||dy>=h/2+12,id+' camera covers the label at '+area.id)
  }
 }
 for(const {area:a,u,v,w,h} of labels){
  assert(u>=w/2&&u+w/2<=660&&v>=h/2&&v+h/2<=450,a.id+' clipped label');
  for(const b of labels)if(a!==b.area){
   assert(Math.abs(b.u-u)>(b.w+w)/2||Math.abs(b.v-v)>(b.h+h)/2,a.id+' overlaps '+b.area.id)
  }
  for(const [x,z] of [a.marker,...a.segments.flat(),...(a.views||[])]){
   assert(X(x)>=0&&X(x)<=660&&Y(z)>=0&&Y(z)<=450,a.id+' outside '+name)
  }
 }
}
console.log(displayed.length,'labels inside',districts.length,'review maps without overlap.');
