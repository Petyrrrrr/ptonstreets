import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {birchAxis,birchLayout} from '../../site/downtown/birch-review.js';

// Pre-relief world coordinates. WAY is the mapped Birch Avenue path,
// Witherspoon first. Two field stations pin the distance and side
// convention independently of the estimated layout.
const WAY=[[27.98,-897.59],[19.61,-897.51],[16.2,-897.46],[-158.61,-894.47],[-164.98,-894.52],
 [-170.01,-894.57],[-342.59,-895.32],[-349.24,-895.29],[-354.18,-895.41],[-525.49,-897.76],
 [-558.05,-896.85],[-563.97,-896.69]];
// Mesh suffix and the height of each face centre.
const FACES={speed:['speed 25',2.295],school:['Birch school',2.331],
 ahead:['Birch school ahead',2.27],cross:['Birch crossing',2.27],stop:['Birch stop',2.331]};

export function checkBirchReview(scene,allowed){
 const {at,yaw}=birchAxis(WAY);
 for(const [m,d,x,z] of [[48.999,.765,-514.997,-896.851],[536.555,2.561,-27.425,-894.152]]){
  const [u,v]=at(m,d);
  assert(Math.hypot(u-x,v-z)<.02,'Birch distances drifted from the station at '+m)
 }
 const named=key=>{
  let found;scene.traverse(o=>{if(!found&&o.name.endsWith(key))found=o});
  assert(found,'Missing mesh '+key);return found
 };
 const paint=named('traffic paint'),down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 const painted=([x,z],y)=>{
  down.ray.origin.set(x,.84,z);
  return down.intersectObject(paint,false).some(h=>Math.abs(h.point.y-y)<.001)
 };
 // Both short pairs are double yellow with an unpainted gap between.
 for(const [a,b] of birchLayout.pairs)for(const m of [a+.5,(a+b)/2,b-.5]){
  for(const d of [-.116,.116])assert(painted(at(m,d),.0225),'Missing Birch yellow at '+[m,d]);
  assert(!painted(at(m,0),.0225),'Birch yellow pair merged at '+m)
 }
 // The Bi02 west view shows unmarked asphalt. Keep both pairs short.
 for(const m of [26,130,150,562])for(const d of [-.116,.116])
  assert(!painted(at(m,d),.0225),'Unexpected Birch centre paint at '+m);
 // A middle bar of each end zebra and the mapped Witherspoon stop bar.
 for(const [x,z] of [[19.6032,-898.069],[-558.0654,-897.4088],[16.41,-895.96]])
  assert(painted([x,z],.027),'Lost Birch end paint at '+[x,z]);
 // Aim at each face from its own traffic. A grey back cannot satisfy this.
 for(const [m,d,kind] of birchLayout.signs){
  const [key,y]=FACES[kind],[x,z]=at(m,d),angle=yaw(m)+(d<0?Math.PI:0);
  const n=new Vector3(Math.sin(angle),0,Math.cos(angle));
  const eye=new Vector3(x,y,z).addScaledVector(n,1.1);
  const hit=new Raycaster(eye,n.clone().negate(),0,1.1).intersectObject(named(key),false)[0];
  assert(hit&&hit.face.normal.dot(n)>.999,'Wrong direction of Birch '+kind+' at '+m)
 }
 // Every post stands in the curb strip and leaves the walk behind it open.
 const posts=[...birchLayout.signs,birchLayout.hydrant,
  ...birchLayout.supports.map(m=>[m,birchLayout.supportOffset])];
 for(const [m,d] of posts){
  assert(!allowed(...at(m,d)),'Missing Birch post at '+[m,d]);
  assert(allowed(...at(m,Math.sign(d)*4.8)),'Birch post blocks the walk at '+[m,d])
 }
 for(const [a,b,d] of birchLayout.hedges)
  assert(a<b&&Math.abs(d)-.6>5.06,'Birch hedge enters the walk at '+a);
 console.log('Birch Avenue yellow pairs, end paint, signs, hydrant, supports and hedges checked.')
}
