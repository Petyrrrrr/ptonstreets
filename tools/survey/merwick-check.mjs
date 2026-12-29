// Merwick is scenery beyond the public Bayard sidewalk. The horizontal
// rails are visual geometry and don't appear in the collision index.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

export function checkMerwick({heightAt,allowed,scene}){
 const c=Math.cos(-1.403),s=Math.sin(-1.403);
 const point=(u,f)=>[-468+c*u+s*f,-488.143-s*u+c*f];

 // Keep the east sidewalk usable past the two utility poles and the
 // new tree. The side path must not extend the public walking limit.
 for(let j=0;j<=610;j++)for(const offset of [-.22,0,.22]){
  const u=j*.1-29,p=point(u,14.03+.0342*u+offset);
  assert(allowed(...p)&&Number.isFinite(heightAt(...p)),'Merwick sidewalk blocked at '+p)
 }
 for(const [u,f] of [[.3,12],[.3,5],[27.4,13.3],[27.4,4],[29.9,-11],[29.9,-18]]){
  const p=point(u,f),y=heightAt(...p);
  assert(!allowed(...p),'Private Merwick walk opened at '+p);
  assert(y>.06&&y<.16,'Missing Merwick paving at '+p)
 }
 const deck=heightAt(...point(.6,2.32));
 assert(deck>.15&&deck<.32,'The Bayard pergola should have a low landing');

 // Probe both rails through the southern opening and check the fence
 // remains on either side. A height check alone misses rails over paving.
 const base=scene.children.find(m=>m.name==='base');
 const hits=(u,y)=>{
  const [x,z]=point(u,15);
  const ray=new Raycaster(new Vector3(x,y,z),new Vector3(-s,0,-c),.07,3.5);
  return ray.intersectObject(base,false).length>0
 };
 for(const u of [26.61,27.38,28.15])for(const y of [.491,1.086]){
  assert(!hits(u,y),'Timber rail crosses the south path at '+u+', '+y)
 }
 for(const u of [25.336,29.284])assert(hits(u,1.086),'Missing adjacent Merwick fence at '+u)
}
