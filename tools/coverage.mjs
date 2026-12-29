// Measure the centerlines used by the street finder, including the downtown
// links that are separate from the imported street network.
import {readFileSync} from 'node:fs';
import {streetAtlas} from '../site/downtown/streets.js';
import {locateArea} from '../site/downtown/coverage.js';

const read=name=>JSON.parse(readFileSync(new URL('../site/downtown/'+name+'.json',import.meta.url),'utf8'));
const {areas}=read('coverage');
// The predicate only controls the jump pose. Measure each entire path.
const {streets}=streetAtlas(read('town'),()=>true);
const step=.01;

function measure({name,parts}){
 let metres=0,yellow=0,reviewed=0;
 for(const {x,z,dx,dz,length} of parts){
  const n=Math.ceil(length/step);
  let partial=0,hits=0;
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,area=locateArea(areas,x+dx*t,z+dz*t);
   if(!area)continue;
   // Exclude each station with calibrated views from the yellow count.
   // In the player only individual matching camera poses can show green.
   if(area.level==='partial')partial++;
   hits++
  }
  metres+=length;
  yellow+=length*(partial/n);
  reviewed+=length*(hits/n)
 }
 return {name,metres,yellow,reviewed,gap:metres-reviewed}
}

const routes=streets.map(measure).sort((a,b)=>b.gap-a.gap||a.name.localeCompare(b.name,'en'));
const sum=key=>routes.reduce((s,r)=>s+r[key],0);
const metres=sum('metres'),yellow=sum('yellow'),reviewed=sum('reviewed');
const pct=n=>100*n/metres;
const summary={routes:routes.length,step,metres,yellow,reviewed,yellowPct:pct(yellow),reviewedPct:pct(reviewed)};
if(process.argv.includes('--json')){
 console.log(JSON.stringify({summary,routes},null,2))
}else{
 console.log(`${routes.length} routes · ${(metres/1000).toFixed(3)} km · up to ${step*100} cm between samples`);
 for(const [label,value] of [['Yellow stations only',yellow],['All reviewed stations',reviewed]]){
  console.log(`${label}  ${(value/1000).toFixed(3)} km (${pct(value).toFixed(2)}%)`)
 }
 console.log('\nLongest gaps by total unreviewed length per route');
 for(const {name,gap} of routes.filter(row=>row.gap>0).slice(0,5)){
  console.log(`  ${gap.toFixed(1).padStart(7)} m  ${name}`)
 }
}
