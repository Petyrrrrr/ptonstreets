import {strict as assert} from 'node:assert';
import {shopEntries,shopView} from '../../site/downtown/finder.js';

// The former side-door planter interrupted the straight sidewalk at
// z=-72.01. The service crossing must also meet the road at low grade.
export function checkArhaus({heightAt,allowed,directory,trunks,solids}){
 const row=shopEntries(directory).find(r=>r.name==='ARHAUS');
 const [x,z,yaw]=shopView(row,allowed,trunks,solids);
 const gap=-56.7-x;
 assert.ok(-Math.sin(yaw)>.7&&gap>0&&Math.abs(z+gap*Math.cos(yaw)/Math.sin(yaw)+68.582)<.35,
  'Arhaus finder should face the single door beneath the fanlight');
 function path(a,b,c,d){
  const n=Math.ceil(Math.hypot(c-a,d-b)/.05);
  let prev;
  for(let j=0;j<=n;j++){
   const u=a+(c-a)*j/n,v=b+(d-b)*j/n,h=heightAt(u,v);
   assert.ok(allowed(u,v)&&Number.isFinite(h),'Arhaus route interrupted at '+[u,v]);
   if(prev!==undefined)assert.ok(Math.abs(h-prev)<.045,'Arhaus abrupt approach at '+[u,v]);
   prev=h
  }
 }
 path(-58.19,-81.2,-58.19,-62.1);
 path(-58.32,-62.1,-58.32,-76.23);
 path(-70.24,-62.94,-57.74,-62.94);
 assert.ok(heightAt(-59.7,-62.94)<.04&&heightAt(-57.74,-62.94)>.13,'Arhaus crossing grade');
 assert.ok(!allowed(-57.4,-64.55)&&!allowed(-57.5,-80.29),'Missing Arhaus planter collisions');
 assert.ok(!allowed(-56.36,-61.4),'The delivery lane is scenery beyond the sidewalk')
}
