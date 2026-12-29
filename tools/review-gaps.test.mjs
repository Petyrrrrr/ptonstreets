// node --test tools/review-gaps.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {analyze,capsuleInterval,buildCapsules,coverPart,load,EPS} from './review-gaps.mjs';

const part=(x0,z0,x1,z1)=>({x:x0,z:z0,dx:x1-x0,dz:z1-z0,length:Math.hypot(x1-x0,z1-z0)});
const cap=(x0,z0,x1,z1,r)=>({x0,z0,x1,z1,r});
let serial=0;
const area=(segments,radius,level='partial')=>({id:'s'+ ++serial,name:'Station '+serial,level,radius,segments});
const route=(parts,areas)=>analyze([{name:'R',parts}],areas).routes[0];
const near=(a,b,tol=1e-12)=>assert.ok(Math.abs(a-b)<=tol,`${a} ≠ ${b}`);
const span=(got,[a,b],tol)=>{assert.ok(got,'expected an interval');near(got[0],a,tol);near(got[1],b,tol)};

test('perpendicular and diagonal crossings',()=>{
 span(capsuleInterval(part(0,0,10,0),cap(5,-3,5,3,1)),[4,6]);
 // Distance from (t, 0) to the line z = x - 5 is |t - 5| / √2.
 span(capsuleInterval(part(0,0,10,0),cap(0,-5,10,5,1)),[5-Math.SQRT2,5+Math.SQRT2],1e-12);
 // A crossing beyond the far end of the stroke only reaches its cap.
 span(capsuleInterval(part(0,0,10,0),cap(5,1.5,5,6,2)),[5-Math.sqrt(1.75),5+Math.sqrt(1.75)]);
});

test('vertical routes and vertical capsules',()=>{
 span(capsuleInterval(part(0,0,0,10),cap(-2,5,2,5,1)),[4,6]);
 const h=Math.sqrt(.75);
 span(capsuleInterval(part(0,0,0,10),cap(.5,2,.5,4,1)),[2-h,4+h]);
 span(capsuleInterval(part(0,10,0,0),cap(.5,2,.5,4,1)),[6-h,8+h]);
 assert.equal(capsuleInterval(part(0,0,0,10),cap(1.5,2,1.5,4,1)),null);
});

test('zero-length capsules, single points and zero-length parts',()=>{
 span(capsuleInterval(part(0,0,10,0),cap(5,0,5,0,2)),[3,7]);
 const r=route([part(0,0,10,0)],[area([[[5,0]]],2)]);
 near(r.reviewed,4);assert.equal(r.gaps.length,2);
 assert.equal(capsuleInterval(part(3,3,3,3),cap(3,3,4,3,1)),null);
 const empty=route([part(3,3,3,3)],[area([[[3,3],[4,3]]],1)]);
 assert.deepEqual([empty.metres,empty.gap,empty.gaps.length,empty.reviewedPct],[0,0,0,null]);
});

test('tangent contact adds no length but a parallel edge is covered',()=>{
 assert.equal(capsuleInterval(part(0,0,10,0),cap(5,1,5,3,1)),null);
 const r=route([part(0,0,10,0)],[area([[[5,1],[5,3]]],1)]);
 assert.equal(r.gaps.length,1);near(r.gap,10);
 // The route runs along the closed boundary for 4 m.
 span(capsuleInterval(part(0,0,10,0),cap(2,1,6,1,1)),[2,6]);
 near(route([part(0,0,10,0)],[area([[[2,1],[6,1]]],1)]).reviewed,4);
});

test('overlapping stations are united once',()=>{
 const r=route([part(0,0,10,0)],[area([[[1,0],[4,0]]],1),area([[[3,0],[6,0]]],1),area([[[2,0],[2.5,0]]],.2)]);
 near(r.reviewed,7);assert.equal(r.gaps.length,1);
 span([r.gaps[0].from[0],r.gaps[0].to[0]],[7,10]);
 assert.equal(r.gaps[0].fromStation.name,'Station '+(serial-1));
 assert.equal(r.gaps[0].toStation,null);
 // Consecutive segments of one polyline meet exactly at the shared disc.
 near(route([part(0,0,10,0)],[area([[[0,1],[3,.2],[7,.9],[10,0]]],1)]).gap,0);
});

test('a gap between two offset caps is exact',()=>{
 // Route at z = .6: each cap reaches .8 m past its centre.
 const a=area([[[0,0],[3,0]]],1),b=area([[[6,0],[10,0]]],1);
 const r=route([part(0,.6,10,.6)],[a,b]);
 assert.equal(r.gaps.length,1);
 near(r.gaps[0].length,1.4,1e-12);near(r.gaps[0].from[0],3.8,1e-12);near(r.gaps[0].to[0],5.2,1e-12);
 assert.deepEqual([r.gaps[0].fromStation.id,r.gaps[0].toStation.id],[a.id,b.id]);
 near(r.gaps[0].nearest.distance,Math.hypot(1.5,.6)-1,1e-12);
 near(r.reviewedPct,86,1e-10);
});

test('micrometre slivers are kept while rounding joints close',()=>{
 const r=route([part(0,0,10,0)],[area([[[0,0],[4,0]]],1),area([[[6.000001,0],[10,0]]],1)]);
 assert.equal(r.gaps.length,1);near(r.gaps[0].length,1e-6,1e-12);
 const closed=route([part(0,0,10,0)],[area([[[0,0],[4,0]]],1),area([[[6+EPS/10,0],[10,0]]],1)]);
 assert.equal(closed.gaps.length,0);
});

test('stations below yellow are ignored and gaps join across parts',()=>{
 const parts=[part(0,0,10,0),part(10,0,10,10),part(10,10,20,10)];
 const r=route(parts,[area([[[0,0],[6,0]]],1),area([[[10,5],[20,5]]],1,'base'),
  area([[[14,10],[20,10]]],1,'audited')]);
 assert.equal(r.gaps.length,1);
 const [g]=r.gaps;
 near(g.length,3+10+3);assert.deepEqual(g.parts,[0,1,2]);
 assert.deepEqual(g.path,[[7,0],[10,0],[10,10],[13,10]]);
 near(r.reviewed,30-16);
 const {summary}=analyze([{name:'R',parts},{name:'',parts}],[area([[[0,0],[1,0]]],1,'base')]);
 assert.deepEqual([summary.areasSkipped,summary.unnamedSkipped,summary.unreviewed],[1,1,1]);
});

test('random cases agree with dense sampling',()=>{
 let seed=12345;
 const rand=(a,b)=>a+(b-a)*((seed=seed*16807%2147483647)/2147483647);
 const inside=(x,z,c)=>{
  const dx=c.x1-c.x0,dz=c.z1-c.z0,l2=dx*dx+dz*dz;
  const t=l2?Math.max(0,Math.min(1,((x-c.x0)*dx+(z-c.z0)*dz)/l2)):0;
  return Math.hypot(c.x0+dx*t-x,c.z0+dz*t-z)<=c.r
 };
 for(let k=0;k<20;k++){
  const p=part(rand(-50,50),rand(-50,50),0,0),angle=rand(0,2*Math.PI),L=rand(5,20);
  Object.assign(p,{dx:L*Math.cos(angle),dz:L*Math.sin(angle),length:L});
  if(k===0)Object.assign(p,{dx:0,dz:L});
  const areas=[];
  for(let n=rand(1,6)|0;n--;){
   const t=rand(-.2,1.2),x=p.x+p.dx*t+rand(-3,3),z=p.z+p.dz*t+rand(-3,3);
   const flat=n%3===0,u=flat?x:x+rand(-6,6),v=flat?z:z+rand(-6,6);
   areas.push(area([[[x,z],[u,v]]],rand(.3,3)))
  }
  const caps=buildCapsules(areas).list,N=100000;
  let hit=0;
  for(let i=0;i<N;i++){
   const t=(i+.5)/N,x=p.x+p.dx*t,z=p.z+p.dz*t;
   if(caps.some(c=>inside(x,z,c)))hit++
  }
  const r=route([p],areas);
  near(r.reviewed,L*hit/N,4*caps.length*L/N);
  for(const g of r.gaps){
   const [x,z]=[(g.from[0]+g.to[0])/2,(g.from[1]+g.to[1])/2];
   assert.ok(!caps.some(c=>inside(x,z,c)),'gap midpoint is covered')
  }
 }
});

const root=fileURLToPath(new URL('..',import.meta.url));
test('checkout totals agree with the player locator',{skip:!existsSync(root+'site/downtown/coverage.json')},async()=>{
 const {locateArea}=await import('../site/downtown/coverage.js');
 const {streets,areas}=await load(root);
 const {summary,routes}=analyze(streets,areas);
 near(summary.metres,routes.reduce((s,r)=>s+r.metres,0),1e-6);
 near(summary.gap,routes.reduce((s,r)=>s+r.gaps.reduce((n,g)=>n+g.length,0),0),1e-6);
 for(const r of routes)assert.ok(r.reviewedPct>=0&&r.reviewedPct<=100+1e-9,r.name);
 const caps=buildCapsules(areas).list;
 let checked=0;
 for(const {parts} of streets)for(const p of parts){
  const {runs}=coverPart(p,caps);
  for(const f of [.11,.37,.63,.89]){
   const t=f*p.length;
   if(runs.some(u=>Math.abs(t-u.t0)<1e-6||Math.abs(t-u.t1)<1e-6))continue;
   const mine=runs.some(u=>t>=u.t0&&t<=u.t1),found=locateArea(areas,p.x+p.dx*f,p.z+p.dz*f);
   assert.equal(mine,!!found&&found.level!=='base',`${p.road.name} at ${p.x+p.dx*f}, ${p.z+p.dz*f}`);
   checked++
  }
 }
 assert.ok(checked>0)
});
