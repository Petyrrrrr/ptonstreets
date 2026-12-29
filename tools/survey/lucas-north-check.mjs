import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {lucasAxis} from '../../site/downtown/lucas-middle.js';

// These checks use pre-relief world coordinates. The two street arms
// and the four speed panels have independent reference positions.
export function checkLucasNorth(scene,allowed,town){
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 function hit(x,z,key='traffic paint',height){
  ray.ray.origin.set(x,.84,z);
  return ray.intersectObject(scene.getObjectByName(key),false)
   .some(p=>height===undefined||Math.abs(p.point.y-height)<.001)
 }
 for(const [x,z,wanted] of [[569.412,-1951.432,true],[564.935,-1955.62,true],
     [769.831,-2167.64,true],[790.989,-2194.273,false],[786.208,-2198.109,true],
     [798.644,-2213.762,false],[807.858,-2216.833,true],[804.353,-2219.623,false]]){
  assert.equal(hit(x,z),wanted,'Mount Lucas edge or stop stripe at '+[x,z])
 }
 // Ten gaps across each arm. Probe the centre of each bar and
 // require pavement underneath, including the closed scenery arm.
 for(const [x,z] of [[807.72,-2220.26],[818.49,-2233.77]]){
  for(let i=-10;i<=10;i++){
   const u=x+.3141*i,v=z+.2504*i;
   assert.equal(hit(u,v),i%2===0,'Lucas zebra bar or gap at '+[u,v]);
   assert(hit(u,v,'asphalt',.0065),'Floating Lucas zebra at '+[u,v])
  }
 }
 assert(hit(818.7,-2237.634)&&!hit(822.202,-2234.843),'Far stop line must face incoming lane');
 assert(!allowed(820.455,-2236.251),'Closed scenery arm must stay outside the walk');
 for(const [x,z] of [[619.032,-1999.088],[719.749,-2101.24],[781.006,-2177.904],[804.039,-2206.897]])
  assert(hit(x,z,'asphalt',.162),'Missing dark path at '+[x,z]);
 assert(hit(676.036,-2067.826,'Nassau Lucas bicycle')&&hit(674.245,-2066.011,'Nassau Lucas cycle arrow'),
  'Southbound bicycle and arrow must stay in the west bike lane');
 assert(!hit(679.515,-2060.788,'Nassau Lucas cycle arrow'),'No mirrored arrow on the east');
 // Aim at each speed panel from the direction of travel. A gray back
 // or a misplaced panel cannot satisfy this test.
 const speed=scene.getObjectByName('Nassau Lucas 30');
 for(const [x,z,angle] of [[610.441,-1991.672,-.79662],[605.748,-2000.529,Math.PI-.79662],
     [674.162,-2067.41,Math.PI-.77863],[694.941,-2074.941,-.77863]]){
  const n=new Vector3(Math.sin(angle),0,Math.cos(angle));
  const eye=new Vector3(x,2.34,z).addScaledVector(n,1.1);
  const face=new Raycaster(eye,n.clone().negate(),0,1.1).intersectObject(speed,false)[0];
  assert(face&&face.face.normal.dot(n)>.999,'Wrong direction of Lucas speed panel at '+[x,z]);
  assert(!allowed(x,z),'Missing speed panel post at '+[x,z])
 }
 const frame=lucasAxis(town.network.roads);
 // From the road the highest branch sprays need a visible stem.
 // Check the lone pine and all four beside the bungalow above the
 // end of the generic trunk. Ignore the transparent foliage layer.
 for(const [s,d,h] of [[856.32,12.49,13.21],[982.43,-9.372,11.521],
     [984.56,-9.434,12.759],[986.71,-9.395,12.232],[988.45,-9.513,11.293]]){
  const [x,z]=frame.at(s,d);
  const stem=new Raycaster(new Vector3(x+.21,h*.99,z+.004),new Vector3(-1,0,0),0,.21);
  assert(stem.intersectObject(scene.getObjectByName('base'),false).length,
   'Detached pine crown at '+s)
 }
 for(let j=7900;j<=11460;j++)for(const d of [-5.563,0,5.46]){
  const [x,z]=frame.at(j/10,d);
  assert(allowed(x,z),'Blocked Mount Lucas route at '+[x,z])
 }
 console.log('Mount Lucas bike lanes, speed panels, walks and both signal crossings checked.')
}
