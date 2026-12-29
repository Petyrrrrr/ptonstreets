// Exercise incremental append batches even on a checkout with no additions.
// These fixtures are in memory only and never enter the survey or the player.
import assert from 'node:assert/strict';
import {baselineSize,checkReviewIndex} from '../review-index.mjs';
import {reviewSheets} from '../../site/downtown/audit-areas.js';

export function checkBatches(areas,checkLayout){
 const base=areas.slice(0,baselineSize);
 const initial=reviewSheets(base);
 assert.equal(initial.length,8);
 assert.deepEqual(initial[0].rows,base.slice(0,17),'Palmer Square diagram inset changed');
 const streets=[
  ['harrison','North Harrison Street',17],['state','State Road',1],
  ['ewing','Ewing Street',8],['jefferson','Jefferson Road',9],
  ['lucas','Mount Lucas Road',2],['future','Other streets',9]
 ];
 const extra=[];
 // Interleave streets in source order. Sorting these IDs would put 10 before 2.
 for(let i=1;i<=17;i++)for(const [key,name,n] of streets)if(i<=n){
  const x=1100+i*8,z=-500-i*59;
  extra.push({id:key+'-x-'+i,label:name+' '+i,offset:[-40,15],
   marker:[x,z],segments:[[[x-4,z-29],[x,z],[x+4,z+29]]],pair:[{pose:[x,z,0,0]}]});
 }
 const sheets=reviewSheets([...base,...extra]);
 assert.deepEqual(sheets.slice(0,initial.length),initial,'Appends changed the original sheets');
 const later=sheets.slice(initial.length);
 for(const [key,name,n] of streets){
  const groups=later.filter(g=>g.rows[0].id.startsWith(key+'-x-'));
  const prefix=key+'-x-';
  assert.deepEqual(groups.flatMap(g=>g.rows),extra.filter(a=>a.id.startsWith(prefix)),name+' index order');
  assert.equal(groups.length,Math.ceil(n/8),name+' split');
  for(const [i,group] of groups.entries()){
   assert.equal(group.name,n<=8?name:name+' · '+(i+1));
   assert.equal(group.rows.length,Math.min(8,n-i*8));
   checkLayout(group);
  }
 }
 assert.equal(later.flatMap(g=>g.rows).length,extra.length,'Extra or missing sheet');

 // Prior panoramas may be secondary references, never a second station pair.
 const [a,b]=base;
 assert.throws(()=>checkReviewIndex([b,a,...base.slice(2)]),/Original 100/);
 assert.throws(()=>checkReviewIndex([...base,{...a,id:'extra'}]),/Repeated station panorama/);
 const pair=b.pair.map(p=>({...p,url:p.url.replace(new URL(p.url).searchParams.get('pano'),'_'.repeat(22))}));
 const next={...b,id:'extra',pair,level:'partial',views:[],stop:null,photos:[],panoramas:[{url:a.pair[0].url}]};
 checkReviewIndex([...base,next]);
 assert.throws(()=>checkReviewIndex([...base,{...next,level:'audited'}]),/Missing calibration/);
 assert.throws(()=>checkReviewIndex([...base,{...next,pair:[pair[0],a.pair[1]]}]),/Different station panoramas/);
}
