import assert from 'node:assert/strict';
import {STANWORTH_PATH} from '../../site/downtown/stanworth-review.js';
import {stanworthMaterial,STANWORTH_FRONTS} from '../../site/downtown/stanworth-fronts.js';

export function checkStanworthFronts(town){
const luma=c=>.2126*(c>>16&255)+.7152*(c>>8&255)+.0722*(c&255);
for(const id of STANWORTH_FRONTS){
 const m=stanworthMaterial(id);
 assert.deepEqual(Object.keys(m).sort(),['color','key','sash'],'Shape for '+id);
 assert.equal(m.key,'siding',id+' must be clapboard, not brickwork');
 assert(luma(m.color)>215,id+' siding must stay pale');
 assert(luma(m.sash)<60,id+' trim must stay near black');
}
// Unconfirmed neighbours, the picnic shelter and string IDs stay generic.
for(const id of [1020038637,1020038604,1020038615,1342265648,'f85174426','1020038636',undefined])
 assert.equal(stanworthMaterial(id),null,'Unexpected override for '+id);

// Confirm the selected fronts against the unchanged survey footprints.
 const rows=new Map(town.neighborhood.buildings.map(r=>[r.id,r]));
 const gap=([x,z])=>Math.min(...STANWORTH_PATH.slice(1).map(([u,v],i)=>{
  const [a,b]=STANWORTH_PATH[i],dx=u-a,dz=v-b;
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));
  return Math.hypot(x-a-t*dx,z-b-t*dz)
 }));
 for(const id of STANWORTH_FRONTS){
  const r=rows.get(id);
  assert(r,'Missing footprint '+id);
  assert.equal(r.type,'block',id+' is not a block');
  assert(Math.min(...r.plan[0].map(gap))<20,id+' does not front Stanworth Lane');
 }
}
