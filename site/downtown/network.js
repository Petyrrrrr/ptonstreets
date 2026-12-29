// Pavement cut from the road network, including the actual joins between
// angled streets. The approach from Nassau is built in nassau-corridor.js.
import {resolution} from './relief.js';
import {sprucePaths} from './spruce-review.js';
import {harrisPaths} from './harris-review.js';
import {statePaths} from './state-review.js';
import {placesPaths} from './places-review.js';
import {residentialPaths} from './residential-review.js';
import {courtsPaths} from './courts-review.js';
import {greenviewPaths} from './greenview-review.js';
import {schoolPaths} from './school-review.js';

export function networkGround({town,T,row,col,quad}){
 const {asphalt,paths,curbs,rims}=town.network;
 const sizeAt=resolution(town.neighborhood.relief);
 // Share vertices within a level patch. UVs refer to model metres, so
 // the concrete and asphalt patterns continue across every tile line.
 function patches(polygons,key,h,scale,tint){
  const layer=row(key),color=col(tint);
  const vector=([x,z])=>new T.Vector2(x,z);
  for(const rings of polygons){
   const [outer,...holes]=rings.map(p=>p.map(vector));
   const faces=T.ShapeUtils.triangulateShape(outer,holes);
   const start=layer.p.length/3;
   for(const ring of [outer,...holes])for(const {x,y:z} of ring){
    layer.p.push(x,h,z);
    layer.color.push(...color);
    layer.uv.push(x/scale,-z/scale)
   }
   for(const [a,b,c] of faces)layer.i.push(start+a,start+c,start+b)
  }
 }
 patches(asphalt,'asphalt',.0065,11,0xbdbbb9);
 const {walk,grass}=placesPaths(residentialPaths(courtsPaths(greenviewPaths(schoolPaths(harrisPaths(sprucePaths(statePaths(paths))))))));
 patches(walk,'concrete',.145,1.75,0xf3eee3);
 patches(grass,'grass',.145,9.45,0xe0e5bf);
 patches(town.neighborhood.paint.verges,'grass',.154,9.45,0xe0e5bf);
 // The gravel promenade is an extension of the path from Bayard.
 // Use the mapped centre line and extend through the paved crossing.
 for(let j=0;j<16;j++){
  const pt=(n,d)=>[-437-(542.26-437)*n/16,.034,-3.65+1.63*n/16+d*2.35];
  quad(pt(j,-1),pt(j,1),pt(j+1,1),pt(j+1,-1),0xd3bea1,'concrete',2,2.89)
 }
 // Split long kerbs at changes of terrain. The road ends have no sill.
 for(const [lines,c] of [[curbs,0xccc7bb],[rims,0xb7b1a6]]){
  for(const line of lines)for(let j=1;j<line.length;j++){
   const [x,z]=line[j-1],[a,b]=line[j],dx=a-x,dz=b-z;
   const cuts=[0,1],step=sizeAt(Math.min(z,b),Math.max(z,b));
   for(const [u,v] of [[x,a],[z,b],[x-z,a-b]]){
    for(let m=step*Math.ceil(Math.min(u,v)/step);m<Math.max(u,v);m+=step)cuts.push((m-u)/(v-u))
   }
   cuts.sort((u,v)=>u-v);
   for(let k=1;k<cuts.length;k++){
    const l=cuts[k-1],r=cuts[k];
    if(r-l<1e-6)continue;
    const p=x+dx*l,q=z+dz*l,u=x+dx*r,v=z+dz*r;
    quad([p,-.092,q],[u,-.092,v],[u,.145,v],[p,.145,q],c)
   }
  }
 }
}
