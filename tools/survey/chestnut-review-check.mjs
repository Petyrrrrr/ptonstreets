import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {chestnutAxis,BAYS,POLES,POLE_D,HYDRANT,FENCE,SPEED,BLVD,STOP,YELLOW} from '../../site/downtown/chestnut-review.js';

// Mapped way 11640344 as filtered for this review. Pre-relief coordinates.
const PATH=[[683.67,-9.5],[683.67,-11.6],[686.98,-36.54],[705.1,-236.74],[707.7,-265.4],
 [708.26,-271.63],[708.75,-277.14],[712.82,-323.06],[714.82,-365.08],[715.1,-372.34]];
const CAMERAS=[[694.385,-128.845],[702.696,-230.335],[711.472,-319.232]];

export function checkChestnutReview(scene,allowed){
 const {at}=chestnutAxis(PATH);
 // The axis must reproduce the field stations and their west offsets.
 for(const [[x,z],m,d] of [[CAMERAS[0],37.137,-.945],[CAMERAS[1],138.963,-1.817],[CAMERAS[2],228.291,-1.005]]){
  const [u,v]=at(m,d);
  assert(Math.hypot(u-x,v-z)<.05,'Chestnut axis drifts from the camera at '+m)
 }
 const paint=scene.getObjectByName('traffic paint');
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 const hit=(m,d)=>{
  const [x,z]=at(m,d);ray.ray.origin.set(x,.84,z);
  return ray.intersectObject(paint,false).length>0
 };
 // Upright ticks, T feet and the L feet that turn into each run only.
 // Bays stay on the east and short of the Spruce zebra at 186.11.
 const [[a,n],[b]]=BAYS,mid=a+6.1*Math.floor(n/2);
 for(const [m,d,wanted,what] of [[mid,2.4,true,'mid-run tick'],[mid+3.05,2.4,false,'open stall'],
     [mid+.3,1.459,true,'T foot'],[a+.3,1.459,true,'first L foot'],[a-.3,1.459,false,'reversed L foot'],
     [b+.3,1.459,true,'north run L foot'],[b-1.5,2.4,false,'paint before Spruce bays'],
     [mid,-2.4,false,'west curb paint']]){
  assert.equal(hit(m,d),wanted,'Chestnut '+what+' at m '+m)
 }
 // The double yellow and the stop bar both end short of the Hamilton
 // zebra, whose stripes begin at m 273.13. The bar spans only the
 // northbound approach and the yellow keeps its central gap.
 for(const [m,d,wanted,what] of [[YELLOW[0]+10,.116,true,'east yellow'],[YELLOW[0]+10,-.116,true,'west yellow'],
     [YELLOW[0]+10,0,false,'gap between yellows'],[YELLOW[0]-.5,.116,false,'yellow before its start'],
     [STOP,1.8,true,'Hamilton stop bar'],[STOP,-1.8,false,'stop bar in the southbound lane'],
     [STOP+.3,.116,false,'yellow into the crossing'],[STOP+.3,1.8,false,'stop bar into the crossing']]){
  assert.equal(hit(m,d),wanted,'Chestnut '+what+' at m '+m)
 }
 // The stencil stays in the southbound lane and 10 m short of the zebra.
 assert(BLVD.d+BLVD.width/2<0&&BLVD.hi<=174.32-10,'Chestnut boulevard stencil left its lane');
 // One horizontal probe through the slats from the walk side.
 const [x,z]=at(FENCE.lo+4,-4.9),[u,v]=at(FENCE.lo+4,FENCE.d-.3);
 const dir=new Vector3(u-x,0,v-z).normalize();
 const fence=new Raycaster(new Vector3(x,.8,z),dir,0,.9).intersectObject(scene.getObjectByName('base'),false);
 assert(fence.length,'Missing Chestnut fence at m '+(FENCE.lo+4));
 // Solids block their own footprint but leave the sidewalk passable.
 for(const [m,d] of [...POLES.map(m=>[m,POLE_D]),HYDRANT,SPEED]){
  assert(!allowed(...at(m,d)),'Missing Chestnut collider at m '+m);
  assert(allowed(...at(m,Math.sign(d)*4.75)),'Chestnut sidewalk blocked beside m '+m)
 }
 for(const c of CAMERAS)assert(allowed(...c),'Chestnut camera blocked at '+c);
 for(let m=0;m<=270;m+=.5)for(const d of [-1.8,0,1.2]){
  assert(allowed(...at(m,d)),'Blocked Chestnut roadway at m '+m+' d '+d)
 }
 console.log('Chestnut east bays, poles, hydrant, speed sign, Hamilton paint, fence and clear walk checked.')
}
