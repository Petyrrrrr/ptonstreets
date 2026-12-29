// Check against the mapped ways, including both branches of the split.
// Every clipped centreline node stays within 1 mm of its source position.
import assert from 'node:assert/strict';
import {ewingPaint} from '../../site/downtown/ewing-street.js';
const distance=([x,z],[u,v])=>Math.hypot(u-x,v-z);

function checkRibbon(rows,line,ways,allowed){
 const spans=rows.flatMap(a=>a.segments);
 assert.deepEqual(spans[0][0],line[0]);
 assert.deepEqual(spans.at(-1)[1],line.at(-1));
 for(const r of ways)for(const a of rows)assert.equal(a.radius,r.width/2+r.verge,a.id+' exceeds modeled verge');
 let length=0;
 for(const [i,[a,b]] of spans.entries()){
  if(i)assert.deepEqual(a,spans[i-1][1],'Break in Ewing review');
  length+=distance(a,b);
 }
 const mapped=line.slice(1).reduce((total,b,i)=>total+distance(line[i],b),0);
 assert(Math.abs(mapped-length)<.001,'Ewing clips length');
 for(const p of line)assert(spans.some(([a,b])=>distance(a,p)<.001||distance(b,p)<.001),'Missing Ewing node '+p);
 for(const a of rows){
  const len=a.segments.reduce((total,[u,v])=>total+distance(u,v),0);
  assert(Math.abs(len-mapped/rows.length)<.001,a.id+' span');
  for(const {pose:[x,z,yaw]} of a.pair)for(let s=0;s<=7;s+=.25)
   assert(allowed(x-Math.sin(yaw)*s,z-Math.cos(yaw)*s),a.id+' longitudinal walk at '+s)
 }
}

export function checkEwingStreet({areas,town,allowed,trunks}){
 const road=id=>town.network.roads.find(r=>r.id===id);
 const batch=start=>Array.from({length:5},(_,j)=>{
  const id='ewing-x-'+String(start+j).padStart(2,'0');
  const row=areas.find(a=>a.id===id);
  assert(row,'Missing review '+id);
  return row
 });
 const ways=[586098993,11648137].map(road);
 const [southern,northern]=ways.map(way=>way.path.toReversed());
 const valley=northern.findIndex(([x,z])=>x===966.2&&z===-1290.65);
 const line=[...southern,...northern.slice(1,valley+1)];
 assert.deepEqual(line[0],areas.find(a=>a.id==='ewing').segments[0][0]);
 checkRibbon(batch(1),line,ways,allowed);
 const middle=batch(6),fork=middle.at(-1);
 const branches=[500296558,500296559].map(road);
 const extra=branches.flatMap(({path})=>path.slice(1).map((p,j)=>[path[j],p]));
 assert.deepEqual(fork.segments.slice(-extra.length),extra,'North Harrison fork');
 for(const r of branches)assert.equal(fork.radius,r.width/2+r.verge);
 middle[4]={...fork,segments:fork.segments.slice(0,-extra.length)};
 checkRibbon(middle,northern.slice(valley),[ways[1]],allowed);
 const upper=[48787153,365779147,630413850].map(road);
 checkRibbon(batch(11),[...upper[0].path,...upper[1].path.slice(1),...upper[2].path.slice(1)],upper,allowed);
 // Trim only the two white shoulders beyond Lucas and the three
 // lines meeting State. No change to paint on the intersecting roads.
 const before=town.neighborhood.paint,after=ewingPaint(before);
 const clipped=after.lines.filter((row,i)=>row!==before.lines[i]);
 assert.equal(clipped.length,5,'Unexpected Ewing lane changes');
 const edges=clipped.filter(([type,line])=>type==='white'&&[657.54,662.44].includes(line.at(-1)[0]));
 assert.equal(edges.length,2,'Missing shoulder approaches to State');
 for(const [,segment] of edges)
  assert(segment.length===2&&Math.abs(distance(...segment)-20.25)<.01,'White edge passing Laurel');
 const mouth=upper[2].path.at(-1);
 for(const [,segment] of clipped.filter(([,line])=>![657.54,662.44].includes(line.at(-1)[0])))
  assert(distance(segment.at(-1),mouth)>8&&distance(segment.at(-1),mouth)<9.4,'Line endpoint by State');
 const post=(paint,id)=>paint.blades.find(row=>row[7]===id)[6][0];
 assert.deepEqual(post(after,440197295),post(before,440197295),'State street post moved');
 assert(distance(post(after,440197292),[728.391,-2324.265])<.01,'Missing west-side Laurel post');
 // A path through the SLOW, 601 and parking sign positions must
 // stay clear. Probe the actual scene in both directions of the bend.
 for(const [x,z] of [[853.795,-2018.156],[841.715,-2120.914],[841.555,-2122.406],[660.74,-2392.622]]){
  assert(trunks.some(p=>distance([x,z],p)<.015),'Missing upper Ewing object at '+[x,z]);
  assert(!allowed(x,z),'Walk through Ewing object at '+[x,z])
 }
 for(const [x,z,u,v] of [[855.554,-2011.318,853.862,-2025.216],[843.833,-2110.588,842.237,-2124.497],
  [841.873,-2127.564,840.97,-2134.505],[835.054,-2179.357,833.522,-2188.226],
  [831.882,-2196.472,829.724,-2205.21]]){
  for(let i=0;i<=88;i++)assert(allowed(x+(u-x)*i/88,z+(v-z)*i/88),'Blocked upper Ewing path at '+[x,z,i])
 }
 // Speed posts belong on the grass, not on the through walk.
 for(const [x,z] of [[1032.634,-844.706],[1018.673,-983.734],[935.523,-1451.796]]){
  assert(trunks.some(p=>distance([x,z],p)<.015),'Missing Ewing sign at '+[x,z]);
  assert(!allowed(x,z),'Walk through Ewing sign');
 }
 for(const [x,z] of [[1037.618,-845.607],[1014.863,-983.113]])
  for(let s=-8;s<=8;s+=.2)
   assert(allowed(x+.16*s+4.56*.987,z+.987*s-4.56*.16),'Blocked east walk at '+[x,z,s]);
 // Two surveyed flare-outs. Check both collisions, the deck through
 // the street and the unbroken pedestrian route along the west curb.
 for(const [x,z,d] of [[960.39,-1351.18,3.104],[956.71,-1373.998,2.753]]){
  assert(trunks.some(p=>distance([x,z],p)<.012),'Missing striped curb marker');
  assert(!allowed(x,z)&&!allowed(x+.787,z-1.883),'Ewing tree or marker has no collision');
  for(const r of [-4.58,-1.69,0,1.69])for(let s=-7;s<7;s+=.19)
   assert(allowed(x+.98968*(r-d)-.14421*s,z-.14421*(r-d)-.98968*s),'Blocked Hillside approach')
 }
 console.log('Ewing Street clips, paired walks and speed-sign clearances checked.')
}
