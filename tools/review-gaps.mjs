// Exact reviewed coverage (yellow or better) of every named street finder
// route. A station covers the union of round-ended capsules of its radius
// around each polyline segment. Each route part is clipped against them
// analytically, so there is no sampling step. This report is independent
// of tools/coverage.mjs, whose sampled yellow-only metric stays unchanged.
//
//   node tools/review-gaps.mjs [--json] [--root <checkout>]
import {readFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

// Metres. Capsule boundaries are closed within EPS, uncovered runs no longer
// than EPS count as joined, and gaps under SLIVER are grouped in text output.
export const EPS=1e-9,SLIVER=.01;
export const REVIEWED=['partial','audited'];
const {abs,hypot,max,min,sqrt}=Math;

// Interval of t in a + k t ∈ [lo, hi], treating a parallel line as all or nothing.
function band(a,k,lo,hi){
 if(abs(k)<1e-12)return a>=lo-EPS&&a<=hi+EPS?[-Infinity,Infinity]:null;
 const p=(lo-a)/k,q=(hi-a)/k;
 return k>0?[p,q]:[q,p]
}

// Arc-length interval [t0, t1] ⊆ [0, length] of a route part inside one
// capsule. The capsule is convex, so the hits on its two end discs and its
// central band form a single interval. Point contacts return null.
export function capsuleInterval({x,z,dx,dz,length:L},{x0,z0,x1,z1,r}){
 if(!(L>0))return null;
 const ux=dx/L,uz=dz/L;
 let lo=Infinity,hi=-Infinity;
 const disc=(cx,cz)=>{
  const px=cx-x,pz=cz-z,b=px*ux+pz*uz,h=abs(ux*pz-uz*px);
  if(h>r+EPS)return;
  const s=sqrt(max(0,(r-h)*(r+h)));
  lo=min(lo,b-s);hi=max(hi,b+s)
 };
 disc(x0,z0);
 const qx=x1-x0,qz=z1-z0,lq=hypot(qx,qz);
 if(lq>0){
  disc(x1,z1);
  const vx=qx/lq,vz=qz/lq,ax=x-x0,az=z-z0;
  const along=band(ax*vx+az*vz,ux*vx+uz*vz,0,lq);
  const across=along&&band(vx*az-vz*ax,vx*uz-vz*ux,-r,r);
  if(across){
   const a=max(along[0],across[0]),b=min(along[1],across[1]);
   if(a<=b){lo=min(lo,a);hi=max(hi,b)}
  }
 }
 lo=max(lo,0);hi=min(hi,L);
 return hi>lo?[lo,hi]:null
}

export function buildCapsules(areas){
 const list=[];let skipped=0,degenerate=0;
 for(const area of areas){
  if(!REVIEWED.includes(area.level)){skipped++;continue}
  const r=area.radius;
  if(!(r>=0))throw new Error(`Area ${area.id} has no valid radius`);
  for(const line of area.segments){
   const pairs=line.length===1?[[line[0],line[0]]]:line.slice(1).map((p,i)=>[line[i],p]);
   for(const [[x0,z0],[x1,z1]] of pairs){
    if(x0===x1&&z0===z1)degenerate++;
    list.push({area,r,x0,z0,x1,z1,
     minX:min(x0,x1)-r,maxX:max(x0,x1)+r,minZ:min(z0,z1)-r,maxZ:max(z0,z1)+r})
   }
  }
 }
 return {list,skipped,degenerate}
}

// Covered runs and uncovered gaps along one part, with the stations that
// bound each gap (null at an open part end).
export function coverPart(part,caps){
 const {x,z,dx,dz,length:L}=part;
 const lx=min(x,x+dx)-EPS,hx=max(x,x+dx)+EPS,lz=min(z,z+dz)-EPS,hz=max(z,z+dz)+EPS;
 const hits=[];
 for(const c of caps){
  if(c.maxX<lx||c.minX>hx||c.maxZ<lz||c.minZ>hz)continue;
  const span=capsuleInterval(part,c);
  if(span)hits.push([span[0],span[1],c.area])
 }
 hits.sort((a,b)=>a[0]-b[0]);
 const runs=[];
 for(const [t0,t1,area] of hits){
  const last=runs.at(-1);
  if(last&&t0<=last.t1+EPS){if(t1>last.t1){last.t1=t1;last.last=area}}
  else runs.push({t0,t1,first:area,last:area})
 }
 const gaps=[];let at=0,prev=null;
 for(const run of runs){
  if(run.t0-at>EPS)gaps.push({t0:at,t1:run.t0,from:prev,to:run.first});
  at=max(at,run.t1);prev=run.last
 }
 if(L-at>EPS)gaps.push({t0:at,t1:L,from:prev,to:null});
 return {runs,gaps}
}

const pointAt=({x,z,dx,dz,length},t)=>t===length?[x+dx,z+dz]:[x+dx*t/length,z+dz*t/length];
const ref=area=>area?{id:area.id,name:area.name}:null;
function segmentDistance(px,pz,{x0,z0,x1,z1}){
 const dx=x1-x0,dz=z1-z0,l2=dx*dx+dz*dz;
 const t=l2>0?max(0,min(1,((px-x0)*dx+(pz-z0)*dz)/l2)):0;
 return hypot(x0+dx*t-px,z0+dz*t-pz)
}
function nearestStation([px,pz],caps){
 let best=null,d=Infinity;
 for(const c of caps){
  const e=segmentDistance(px,pz,c)-c.r;
  if(e<d){d=e;best=c.area}
 }
 return best&&{...ref(best),distance:max(0,d)}
}
function midpoint(path,length){
 let left=length/2;
 for(let i=1;i<path.length;i++){
  const [a,b]=path[i-1],[u,v]=path[i],l=hypot(u-a,v-b);
  if(left<=l||i===path.length-1){const f=l>0?min(1,left/l):0;return [a+(u-a)*f,b+(v-b)*f]}
  left-=l
 }
 return path[0]
}

// Gaps that run across the shared end of consecutive parts are joined.
function measureRoute({name,parts},caps){
 let metres=0,open=null;const raw=[];
 parts.forEach((part,i)=>{
  metres+=part.length;
  const joined=open&&open.part===i-1&&hypot(part.x-open.at[0],part.z-open.at[1])<=EPS;
  open=null;
  for(const g of coverPart(part,caps).gaps){
   const b=pointAt(part,g.t1),length=g.t1-g.t0;
   if(g.t0===0&&joined){
    const m=raw.at(-1);
    m.path.push(b);m.length+=length;m.parts.push(i);m.to=g.to
   }else raw.push({length,path:[pointAt(part,g.t0),b],parts:[i],from:g.from,to:g.to});
   if(g.t1===part.length)open={part:i,at:b}
  }
 });
 const gaps=raw.map(({length,path,parts,from,to})=>({length,from:path[0],to:path.at(-1),
  fromStation:ref(from),toStation:ref(to),nearest:nearestStation(midpoint(path,length),caps),parts,path}))
  .sort((a,b)=>b.length-a.length);
 const gap=gaps.reduce((s,g)=>s+g.length,0),reviewed=max(0,metres-gap);
 return {name,metres,reviewed,gap,reviewedPct:metres>0?100*reviewed/metres:null,gaps}
}

export function analyze(streets,areas){
 const {list,skipped,degenerate}=buildCapsules(areas);
 const named=streets.filter(s=>typeof s.name==='string'&&s.name.trim());
 const routes=named.map(s=>measureRoute(s,list))
  .sort((a,b)=>b.gap-a.gap||a.name.localeCompare(b.name,'en'));
 const sum=key=>routes.reduce((s,r)=>s+r[key],0);
 const metres=sum('metres'),reviewed=sum('reviewed'),all=routes.flatMap(r=>r.gaps);
 const summary={routes:routes.length,unnamedSkipped:streets.length-named.length,metres,reviewed,
  gap:metres-reviewed,reviewedPct:metres>0?100*reviewed/metres:null,gaps:all.length,
  slivers:all.filter(g=>g.length<SLIVER).length,
  fullyReviewed:routes.filter(r=>!r.gaps.length).length,
  unreviewed:routes.filter(r=>r.metres>0&&r.reviewed<=EPS).length,
  levels:REVIEWED,areasSkipped:skipped,capsules:list.length,degenerateSegments:degenerate,eps:EPS};
 return {summary,routes}
}

export async function load(root){
 const dir=join(root,'site','downtown');
 const read=name=>JSON.parse(readFileSync(join(dir,name+'.json'),'utf8'));
 const {streetAtlas}=await import(pathToFileURL(join(dir,'streets.js')).href);
 // As in tools/coverage.mjs, the predicate only affects jump poses.
 return {streets:streetAtlas(read('town'),()=>true).streets,areas:read('coverage').areas}
}

const xy=([x,z])=>`(${x.toFixed(2)}, ${z.toFixed(2)})`;
function print({root,summary:s,routes}){
 const km=m=>(m/1000).toFixed(3)+' km';
 console.log(`Exact reviewed coverage (${s.levels.join(' or ')}) · ${root}`);
 console.log(`${s.routes} routes · ${km(s.metres)} · reviewed ${km(s.reviewed)} (${(s.reviewedPct??0).toFixed(3)}%) · `+
  `${km(s.gap)} unreviewed in ${s.gaps} gaps`);
 console.log(`${s.capsules} capsules · ${s.areasSkipped} areas below yellow ignored · `+
  `${s.degenerateSegments} zero-length segments · ${s.unnamedSkipped} unnamed routes skipped\n`);
 for(const r of routes.filter(r=>r.gaps.length)){
  console.log(`${r.gap.toFixed(2).padStart(9)} m  ${r.reviewedPct.toFixed(2).padStart(6)}% reviewed  ${r.name} · ${r.gaps.length} gap${r.gaps.length>1?'s':''}`);
  const small=r.gaps.filter(g=>g.length<SLIVER);
  for(const g of r.gaps.filter(g=>g.length>=SLIVER)){
   const bound=[g.fromStation&&'after '+g.fromStation.name,g.toStation&&'before '+g.toStation.name].filter(Boolean).join(', ');
   const near=g.nearest?`nearest ${g.nearest.name} ${g.nearest.distance.toFixed(1)} m`:'no reviewed station';
   console.log(`  ${g.length.toFixed(2).padStart(9)} m  ${xy(g.from)} → ${xy(g.to)}  ${near}${bound?' · '+bound:''}`)
  }
  if(small.length)console.log(`  + ${small.length} sliver${small.length>1?'s':''} under ${SLIVER*100} cm · `+
   `${small.reduce((n,g)=>n+g.length,0).toExponential(2)} m`)
 }
 console.log(`\nFully reviewed: ${s.fullyReviewed} routes · not reviewed at all: ${s.unreviewed} routes`)
}

async function main(argv){
 const at=argv.indexOf('--root');
 const extra=argv.filter((a,i)=>a!=='--json'&&i!==at&&!(at>=0&&i===at+1));
 if(extra.length||(at>=0&&!argv[at+1])){
  console.error('Usage: node tools/review-gaps.mjs [--json] [--root <checkout>]');
  process.exitCode=2;return
 }
 const root=resolve(at>=0?argv[at+1]:fileURLToPath(new URL('..',import.meta.url)));
 const {streets,areas}=await load(root);
 const result={root,...analyze(streets,areas)};
 if(argv.includes('--json'))console.log(JSON.stringify(result,null,1));
 else print(result)
}

const self=fileURLToPath(import.meta.url).toLowerCase();
if(process.argv[1]&&resolve(process.argv[1]).toLowerCase()===self)await main(process.argv.slice(2));
