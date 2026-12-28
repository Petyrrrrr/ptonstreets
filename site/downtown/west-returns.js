// West of Palmer Square. The network supplies the streets and sidewalks.
// Each roadside elevation here is registered to two ground-plane points.
// See evidence/west-returns.md for the dated views and remaining estimates.
import {westernKit} from './bayard.js';
import {bankHouses} from './bank-houses.js';
import {chambersStreet} from './chambers-street.js';
import {hulfishWest} from './hulfish-west.js';
import {johnReturns} from './john-returns.js';
import {palmerPassage} from './palmer-passage.js';
import {robesonPlace} from './robeson-place.js';
import {stockton} from './stockton.js';
import {bayardLane} from './bayard-lane.js';
import {westCampus} from './west-campus.js';
import {firstBaptist} from './first-baptist.js';
import {greenStreet} from './green-street.js';
import {johnNorth} from './john-north.js';

const {PI,sin,cos,atan2,hypot}=Math;
const limestone=0xc9bbae,rail=0x343b39,light=0xf2ecdd;

function face({at},a,b){
 at((a[0]+b[0])/2,(a[1]+b[1])/2,-atan2(b[1]-a[1],b[0]-a[0]));
 return hypot(b[0]-a[0],b[1]-a[1])
}

// A straight-sided strip can follow a slight skew in the street. Divide
// broad angled faces into short collision spans at ground level.
function strip({quad,solids},points,y,t,tint,key='brickwork',cap=0x84827d){
 const at=(p,h)=>[p[0],h,p[1]];
 const blend=([x,z],[u,v],f)=>[x+(u-x)*f,z+(v-z)*f];
 for(const [i,a] of points.entries()){
  const b=points[(i+1)%4],d=hypot(b[0]-a[0],b[1]-a[1]);
  quad(at(a,y),at(b,y),at(b,t),at(a,t),tint,key,d/2.48,(t-y)/2.48,.79)
 }
 quad(...points.map(p=>at(p,t)),cap);
 if(y>.4){
  quad(...points.map(p=>at(p,y)),0x686661);
  return
 }
 const [a,b,c,d]=points;
 const count=Math.max(1,Math.ceil(Math.max(Math.abs(a[1]-b[1]),Math.abs(c[1]-d[1]))/.49));
 for(let i=0;i<count;i++){
  const corners=[blend(a,b,i/count),blend(a,b,(i+1)/count),blend(d,c,i/count),blend(d,c,(i+1)/count)];
  const xs=corners.map(p=>p[0]),zs=corners.map(p=>p[1]);
  solids.push([Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)])
 }
}

function garage(h){
 const {at,quad,box,wall}=h;
 const color=0xd6b79b;
 // The Hulfish elevation in hulfish.js turns into two separate wings.
 // At the dogleg the west wall steps back to the Chambers curb. Preserve
 // the slot at the mapped through passage under the eastern deck.
 for(const patch of [
  [[-220.7,-174.186],[-176.54,-171.302],[-176.613,-169.51],[-220.91,-169.53]],
  [[-224.4,-169.701],[-176.613,-169.51],[-177.221,-154.944],[-225.016,-154.934]],
  [[-230.507,-155.308],[-177.221,-154.944],[-178.511,-124.3],[-231.779,-124.504]],
  [[-228.7,-124.484],[-178.511,-124.3],[-178.937,-115.539],[-228.916,-118.82]],
  [[-205.163,-111.296],[-179.064,-111.122],[-180.5,-78.44],[-206.531,-80.214]]
 ])strip(h,patch,.021,7.728,color);
 strip(h,[[-197.41,-116.808],[-178.94,-115.591],[-179.064,-111.083],[-197.632,-111.211]],3.244,7.728,color);
 at();
 // Open dark slots and continuous pale sills turn the visible Hulfish
 // treatment around the garage. Exact return bay widths are estimates.
 function vents(a,b,n){
  const w=face(h,a,b);
  for(const y of [.733,3.827,7.617])box(0,y,.036,w,.146,.163,limestone);
  for(let i=0;i<n;i++){
   const u=w*((i+.5)/n-.5);
   for(const [y,ht] of [[1.193,2.422],[4.733,1.457]]){
    wall(u,y,.058,w/n-.326,ht,0x363d3f,'lite',1,1,.74);
    box(u,y,.125,w/n-.275,.178,.287,limestone)
   }
   box(u+w/(2*n)-.123,.117,.085,.353,7.511,.24,0xc8a98b)
  }
 }
 vents([-180.5,-78.44],[-179.064,-111.122],6);
 vents([-178.937,-115.539],[-176.52,-171.6],10);
 vents([-230.507,-155.308],[-231.328,-135.38],4);
 vents([-224.4,-169.701],[-225.016,-154.934],3);
 at()
}

export function westReturns(h){
 const kit=westernKit(h);
 bankHouses(kit);
 chambersStreet(kit);
 garage(kit);
 hulfishWest(kit);
 johnReturns(kit);
 palmerPassage(kit);
 robesonPlace(kit);
 stockton(kit);
 bayardLane(kit);
 westCampus(kit);
 firstBaptist(kit);
 greenStreet(kit);
 johnNorth(kit);
 h.at()
}
