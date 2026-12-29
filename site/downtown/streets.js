// World coordinates in metres. The on-screen locator, street finder,
// overview map and their jump targets share the same connected routes.
import {bayardX,harrisonX} from './nassau-corridor.js';

const {abs,atan2,hypot,min,max,PI}=Math;
export const avenueLength=harrisonX-bayardX;
export const onSquare=(x,z)=>x>=-288&&x<=23.95&&z>=-186&&z<=15.7&&
 !(x> -56.7&&x< -20&&z> -116.46&&z< -110.86)&&
 (z>=-12||x>=-155&&x<=-32||x< -155&&z>=-38||abs(x)<10&&z>=-34.4);

export function avenuePose(distance,west=false){
 const x=west?harrisonX-distance:bayardX+distance;
 // Both through lanes are checked over their entire length in surfaces.mjs.
 const look=.47+.265*Math.sin(.051*x)+.14*Math.cos(.123*x);
 return [x,west?-2.91:2.91,(west?1:-1)*(PI/2-look),.067+.043*Math.cos(.047*x)]
}

export function streetAtlas(town,allowed){
 const roads=town.network.roads.filter(r=>r.open).map(r=>r.id===736539048?
  {...r,name:'195 Nassau service lane'}:{...r});
 const link=(name,width,path,kind='residential')=>roads.push({name,width,path,kind,open:true});
 link('Nassau Street',14,[[bayardX,0],[harrisonX,0]],'primary');
 link('Hulfish Street',9.1,[[-152,-180],[-37,-180]]);
 link('Palmer Square West',7,[[-144,-180],[-144,-75],[-136,-66.5]]);
 link('Palmer Square East',7,[[-64,-180],[-64,-66.5]]);
 link('Palmer Square South',7,[[-136,-66.5],[-64,-66.5]]);
 link('Palmer Green',6,[[-95.5,-66.5],[-95.5,-13]]);
 link('Palmer Square West',6,[[-119.3,-66.5],[-119.3,-13]]);
 link('Witherspoon Street',10.6,[[0,-32],[0,0]]);
 link('John Street Alley',4.5,[[-177.49,-31],[-177.49,0]]);
 link('Chambers Street',8,[[-242.924,-29],[-243.65,0]]);
 link('Monument Drive',4.6,[[-542.14,-2.02],[-434,-3.7]],'path');
 link('Palmer Square passage',2.66,[[-58.11,-114.399],[-40.954,-114.399],
   [-37.16,-112.481],[-25.882,-112.471],[-8,-112.193],[-4.28,-112.16]],'path');
 link('Chambers Walk',2.8,[[-242,-115.4],[-197.41,-115.01],[-178.7,-113.55],
   [-175.52,-113.55],[-171.02,-116.55],[-144,-116.55]],'path');
 link('Princeton Shopping Center',6,[[1110,-1168],[1164,-1158]],'path');
 link('Avalon Walk',2.4,[[1146.5,-922.8],[1226,-925.8],[1258,-937.8],
   [1296,-954.2],[1326,-966.0]],'path');
 for(const r of roads){
  const [x,z]=r.path[0];
  if(z<0&&z> -13.5&&r.name!=='Monument Drive')r.path=[[x,0],...r.path]
 }
 const byName=new Map(),lines=[];
 for(const road of roads){
  if(!byName.has(road.name))byName.set(road.name,[]);
  for(let i=1;i<road.path.length;i++){
   const [x,z]=road.path[i-1],[u,v]=road.path[i],dx=u-x,dz=v-z,length=hypot(dx,dz);
   if(length<.01)continue;
   const segment={x,z,dx,dz,length,road};
   lines.push(segment);byName.get(road.name).push(segment)
  }
 }
 // Pick a point on the through lane, away from kerbs, parked cars
 // and roadside furniture. Never silently move to another street.
 function safe(segment,t){
  const {x,z,dx,dz,length}=segment;
  const heading=abs(dx)>=abs(dz)?(dx<0?-1:1):(dz>0?-1:1);
  const yaw=atan2(-heading*dx,-heading*dz);
  for(const d of [0,1.45,-1.45,.78,-.78,2.62,-2.62]){
   if(abs(d)+.16>segment.road.width*.5)continue;
   const a=x+dx*t+dz*d/length,b=z+dz*t-dx*d/length;
   if(allowed(a,b))return [a,b,yaw,.068]
  }
 }
 function nearest(a,b,range=Infinity){
  let lane,at,d=range*range;
  for(const item of lines){
   const {x,z,dx,dz,length}=item;
   const t=min(1,max(0,((a-x)*dx+(b-z)*dz)/(length*length)));
   const e=(a-x-dx*t)**2+(b-z-dz*t)**2;
   if(e<d){lane=item;at=t;d=e}
  }
  return lane&&{lane,t:at,distance:Math.sqrt(d)}
 }
 function jump(a,b,range=40){
  const hit=nearest(a,b,range);
  if(!hit)return;
  const {lane,t}=hit;
  for(const delta of [0,1,-1,2,-2,4,-4,6,-6]){
   const q=t+delta/lane.length;
   if(q<0||q>1)continue;
   const pose=safe(lane,q);
   if(pose)return pose
  }
 }
 const streets=[];
 for(const [name,parts] of byName){
  const sorted=[...parts].sort((a,b)=>b.length-a.length);
  let pose;
  for(const part of sorted){
   pose=safe(part,.5)||safe(part,.25)||safe(part,.75);
   if(pose)break
  }
  if(!pose)continue;
  streets.push({name,pose,parts,meters:Math.round(parts.reduce((n,r)=>n+r.length,0))})
 }
 streets.sort((a,b)=>a.name.localeCompare(b.name));
 function label(x,z){
  if(x< -432&&abs(z+3.23)<5.21&&x> -550)return 'Monument Drive';
  if(x< -540&&z<14&&z> -24)return 'Monument Park';
  if(x< -157&&x> -241&&abs(z+115)<2.3)return 'Chambers Walk';
  if(x> -208&&x< -155&&z< -172&&z> -190)return 'Hulfish Street';
  if(x>=bayardX&&x<=harrisonX&&z>=-9.64&&z<9.64)return 'Nassau Street';
  return nearest(x,z)?.lane.road.name||'Princeton'
 }
 return {roads,streets,nearest,jump,label}
}
