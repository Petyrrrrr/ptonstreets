import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import * as W from '../../site/downtown/walnut-review.js';

const {abs,sin,cos,hypot,sign,PI}=Math;
// Layer and plate centre height for each kind of Walnut sign face.
const faces={'stop':['Nassau Chambers stop',2.379],'warning':['Nassau Walnut stop warning',2.435],
 'bend':['Nassau Walnut bend',2.435],'speed':['Nassau speed 25',2.357],'black speed':['Nassau speed 25',2.357],
 'no parking':['Nassau Walnut no parking',2.35],'school':['Nassau Walnut school',2.486],
 'school ahead':['Nassau Walnut school ahead',2.894]};
const offset=(x,z,t,a,b)=>[x+a*cos(t)-b*sin(t),z+a*sin(t)+b*cos(t)];

// Pre-relief coordinates. Offsets are positive east of Walnut and on the
// outside of the Dempsey bend.
export function checkWalnutReview(scene,allowed){
 const {walnut:{at,yaw,project},nodes,bars}=W;
 const down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 const count=(key,[x,z],y)=>{
  down.ray.origin.set(x,.84,z);
  return down.intersectObject(scene.getObjectByName(key),false).filter(h=>abs(h.point.y-y)<.001).length
 };
 const has=(key,p,y)=>count(key,p,y)>0;
 const face=(key,x,z,h,a,label)=>{
  const n=new Vector3(sin(a),0,cos(a)),eye=new Vector3(x,h,z).addScaledVector(n,1.1);
  const hit=new Raycaster(eye,n.clone().negate(),0,1.1).intersectObject(scene.getObjectByName(key),false)[0];
  assert(hit&&hit.face.normal.dot(n)>.999,'Walnut '+label+' must face approaching traffic')
 };
 // The walking line inside the outer edge of each mapped verge.
 const walk=s=>s>nodes.valley?4.9:6.5;

 for(let s=700;s<=nodes.end;s+=.25)assert(allowed(...at(s,0)),'Walnut route at '+s.toFixed(2));
 // Generated posts must survive beside the new ones. The Valley northbound
 // sign is replaced at its own point by a paired stop, checked below.
 for(const [x,z] of [[759.039,-1500.697],[758.357,-1497.305]])
  assert(!allowed(x,z),'Generated Walnut post missing at '+[x,z]);
 const post=(x,z,a,u)=>[x+u*cos(a),z-u*sin(a)];

 for(const [kind,s,d,north] of W.signs){
  const [x,z]=at(s,d),[key,h]=faces[kind],a=yaw(s)+(north?PI:0);
  if(kind==='stop')for(const u of W.stopPosts)
   assert(!allowed(...post(x,z,a,u)),'Missing Walnut stop post '+u+' at '+s.toFixed(1));
  else assert(!allowed(x,z),'Missing Walnut '+kind+' post at '+s.toFixed(1));
  face(key,x,z,h,a,kind+' at '+s.toFixed(1));
  for(const k of [-1.5,0,1.5])
   assert(allowed(...at(s+k,sign(d)*walk(s+k))),'Walnut walk beside '+kind+' at '+s.toFixed(1))
 }
 face('Nassau Walnut bike route',759.039,-1500.697,2.16,yaw(nodes.terhune-4),'Terhune bike plaque');

 // Valley, Jun 2026: a stop on each side of both Walnut approaches, each
 // with a cross traffic plate and one octagon. The first row stands at the
 // generated northbound point, which must not keep its own sign as well.
 const stops=W.signs.filter(([kind])=>kind==='stop');
 assert.equal(stops.length,4,'Four Walnut stops at Valley');
 const [gx,gz]=W.generated,{d:gd}=project(W.generated);
 assert(stops.some(([,s,d,north])=>!north&&hypot(...at(s,d).map((v,i)=>v-[gx,gz][i]))<.05&&sign(d)===sign(gd)),
  'Valley northbound stop must replace the generated sign');
 for(const north of [false,true])
  assert.deepEqual(stops.filter(r=>r[3]===north).map(r=>sign(r[2])).sort((a,b)=>a-b),[-1,1],
   'Valley stops on both sides '+(north?'southbound':'northbound'));
 for(const [,s,d,north] of stops){
  const [x,z]=at(s,d),a=yaw(s)+(north?PI:0),n=new Vector3(sin(a),0,cos(a));
  face('Nassau Walnut cross traffic',x,z,1.7725,a,'cross traffic plate at '+s.toFixed(1));
  const eye=new Vector3(x,2.379,z).addScaledVector(n,1.1);
  const hits=new Raycaster(eye,n.clone().negate(),0,1.15).intersectObject(scene.getObjectByName('Nassau Chambers stop'),false);
  assert.equal(hits.length,1,'Single Valley stop sign at '+s.toFixed(1))
 }

 const poles=W.supports;
 assert(poles.length>=W.poles.length-2,'Walnut pole line has only '+poles.length+' supports');
 for(const [i,[x,z]] of poles.entries()){
  const {s,d}=project([x,z]);
  assert(!allowed(x,z)&&d>3.9&&d<4.5,'Walnut support at '+s.toFixed(1));
  if(i)assert(hypot(x-poles[i-1][0],z-poles[i-1][1])<50,'Long Walnut wire span at '+s.toFixed(1));
  assert(allowed(...at(s,walk(s))),'Walnut walk beside support at '+s.toFixed(1))
 }

 const paint='traffic paint';
 for(const [lo,hi] of W.yellows)for(const s of [lo+.5,(lo+hi)/2,hi-.5]){
  for(const u of [-.116,.116])assert(has(paint,at(s,u),.0225),'Walnut double yellow at '+s.toFixed(1));
  assert(!has(paint,at(s,0),.0225),'Walnut yellow pair split at '+s.toFixed(1))
 }
 // W06a: unpainted asphalt mid-block.
 for(const u of [-.116,.116])assert(!has(paint,at(1240,u),.0225),'Walnut paint at 385');
 // Valley, Jun 2026: 14 m of double yellow behind each Walnut stop bar,
 // one strip per line, clear of the junction and of STOP AHEAD.
 for(const [bar,dir] of [[bars.valleyNB,-1],[bars.valleySB,1]]){
  for(const u of [-.116,.116]){
   for(let k=.6;k<14.2;k+=1)
    assert.equal(count(paint,at(bar+dir*k,u),.0225),1,'Single Valley yellow at '+(bar+dir*k).toFixed(1));
   for(const k of [-.6,15,17,19,21])
    assert(!has(paint,at(bar+dir*k,u),.0225),'Valley yellow too long at '+(bar+dir*k).toFixed(1))
  }
 }
 // Valley, Jun 2026: generated bars and gaps only, with no edge rails.
 for(const [x,z,t] of W.zebras){
  for(const a of [-1.353,1.353])for(const b of [-3,-1.118,0,1.118,3])for(const y of [.027,.028])
   assert(!has(paint,offset(x,z,t,a,b),y),'Walnut ladder rail at Valley '+[a,b]);
  for(let i=-5;i<=5;i++){
   const n=Math.min(...[-.3,.3].map(a=>count(paint,offset(x,z,t,a,.559*i),.027)));
   assert.equal(n,i%2?1:0,'Walnut zebra bar or gap '+i+' at '+z)
  }
 }
 for(const [s,lane] of [[bars.valleyNB,1.9],[bars.valleySB,-1.9]]){
  assert.equal(count(paint,at(s,lane),.027),1,'Single Valley stop bar at '+s.toFixed(1));
  assert(!has(paint,at(s,-lane),.027),'Valley stop bar crosses the centre at '+s.toFixed(1))
 }
 const [cx,cz,ct]=W.sideStreets.crossing;
 for(let i=-5;i<=5;i++)assert.equal(has(paint,offset(cx,cz,ct,0,.559*i),.027),i%2!==0,'Loomis zebra '+i);
 for(const [x,z,t] of W.sideStreets.stops)assert(has(paint,offset(x,z,t,.152,-1.9),.027),'Side street bar at '+[x,z]);
 for(const [word,s,d] of W.words){
  assert(has('Walnut word '+word,at(s,d),.031),'Walnut '+word+' at '+s.toFixed(1));
  assert(!has('Walnut word '+word,at(s,-d),.031),'Walnut '+word+' must stay in its lane')
 }

 // Lawn or a drive apron covers every assigned strip. The west path
 // between Valley and Terhune remains concrete.
 let aprons=0;
 for(const [side,lo,hi] of W.lawns)for(let s=lo+.4;s<hi-.4;s+=1){
  const p=at(s,side*4.7),lawn=has('grass',p,.154),apron=has('asphalt',p,.162);
  assert(lawn!==apron,'Walnut verge surface at '+[s.toFixed(1),side]);
  aprons+=apron
 }
 assert(aprons>0,'No drive apron crosses the Walnut lawns');
 // Skip the Loomis mouth, where that street's own verge crosses the line.
 for(let s=W.lawns[0][1]+.4;s<nodes.terhune-7;s+=1)if(abs(s-nodes.hillside)>6)
  assert(!has('grass',at(s,-4.7),.154),'West Walnut path must stay concrete at '+s.toFixed(1));
 console.log('Walnut stops, plates, yellows, zebra crossings, lawns, poles, signs and walking lines checked.')
}
