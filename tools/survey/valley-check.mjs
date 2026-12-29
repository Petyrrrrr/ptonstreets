import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';

// Check the emitted player geometry before relief. Keep samples in map
// coordinates so accidental changes to the Valley frame remain detectable.
export function checkValley(scene,allowed){
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 function hit(x,z,key='traffic paint'){
  ray.ray.origin.set(x,.8,z);
  const layer=scene.getObjectByName(key);
  assert(layer,'Missing Valley material '+key);
  return ray.intersectObject(layer,false).length>0
 }
 // Both edges along the playing field, the uninterrupted side at
 // Harris, the residential bike strips and the turn lane at Harrison.
 for(const [x,z] of [[125,-1347.616],[125,-1341.745],[157.12,-1338.566],
   [284.44,-1340.12],[311,-1331.718],[625,-1308.455],[625,-1314.498],
   [805,-1296.988],[820,-1302.148],[962.54,-1293.817],[969.65,-1287.432],
   [1036,-1292.22],[1036,-1292.452],[1055,-1290.727],[1069.44,-1292.886]]){
  assert(hit(x,z),'Missing Valley stripe at '+[x,z])
 }
 // Missing paint is important here. The old center pair ran through
 // the school drive and four junctions, then bisected the turn pocket.
 for(const [x,z] of [[159,-1343.814],[159,-1341.076],[157.69,-1338.555],
   [284.44,-1336.984],[289.34,-1333.639],[457.96,-1321.956],[747.56,-1303.214],
   [968.4,-1287.504],[1001,-1286.618],[1036,-1290.823],[1055,-1292.339],
   [1069.44,-1293.197]]){
  assert(!hit(x,z),'Unexpected through paint on Valley at '+[x,z])
 }
 // Bars and spaces on the west arm of Walnut. The approach from 172
 // shows ten stripes. Keep the crossing aligned to its original skew.
 for(let i=-9;i<=9;i++){
  const d=i*.4324;
  assert.equal(hit(741.51-.064595*d,-1303.71+.997912*d),i%2!==0,'Walnut zebra '+i)
 }
 for(const [x,z,key] of [[6.38,-1351.166,'Valley right'],[11.21,-1350.979,'road ONLY'],
  [35.8,-1347.386,'Valley left and through'],[165.25,-1341.829,'shared lane'],
  [297.1,-1332.236,'Harrison cycle stencil'],[430.77,-1327.893,'Harrison cycle stencil'],
  [762.4,-1298.773,'Harrison cycle stencil'],[918.88,-1289.56,'Harrison cycle stencil'],
  [1054.6,-1295.113,'shared lane'],[1044.66,-1291.502,'road left'],
  [1059.34,-1289.58,'Valley right and through']]){
  assert(hit(x,z,key),'Missing '+key+' on Valley at '+x)
 }
 // Valley and North Harrison share one set of masts, with only low
 // repeaters on the median. The former inner mast sites must be clear.
 const signs=scene.getObjectByName('Nassau Valley no turn').geometry.attributes.position;
 assert.equal(signs.count,16,'Four single-sided turn signs');
 // Each turn sign hangs over an approach, several metres from its post.
 for(const [x,z] of [[1085.27,-1299.57],[1075.47,-1288.78],[1069,-1293.28],[1091.68,-1295.14]]){
  let count=0;
  for(let i=0;i<signs.count;i+=4){
   const dx=(signs.getX(i)+signs.getX(i+1))/2-x;
   const dz=(signs.getZ(i)+signs.getZ(i+1))/2-z;
   if(signs.getY(i)>5&&Math.hypot(dx,dz)<.35)count++
  }
  assert.equal(count,1,'Missing or duplicated overhead signal at '+[x,z])
 }
 for(const [x,z] of [[1079.2,-1300.18],[1081.5,-1288.35],[1092.185,-1290.023],
   [1090.492,-1300.417],[1068.653,-1298.411],[1070.236,-1287.983]]){
  assert(!allowed(x,z),'Signal footing missing at '+[x,z])
 }
 for(const pos of [[1076.824,-1298.957],[1078.407,-1288.529],[1082.355,-1299.617],[1084.048,-1289.223]]){
  assert(allowed(...pos),'Redundant inner mast at '+pos)
 }
 // Earlier paint-only tests passed even with the approach hidden by the
 // higher shopping center apron. Inspect the first visible surface.
 const surfaces=['traffic paint','asphalt','concrete'].map(k=>scene.getObjectByName(k));
 for(let i=-6.5;i<7;i++){
  for(const [x,z] of [[1066.35,-1292.99+i*.618],[1069.44,-1293.197+i*.622]]){
   ray.ray.origin.set(x,.8,z);
   assert.equal(ray.intersectObjects(surfaces,false)[0]?.object.name,'traffic paint',
    'Buried crossing stripe at '+[x,z])
  }
 }
 // A pedestrian on the public walk can pass each base and walk both
 // sides of the field gate. The rail lies entirely beyond the sidewalk.
 for(const [x,z,side] of [[4.932,-1353.981,-1],[277.68,-1332.677,1],
   [447.72,-1317.811,1],[469.16,-1325.931,-1],[739.15,-1299.137,1],
   [757.79,-1307.525,-1],[800.5,-1295.52,1],[957.121,-1286.307,1]]){
  assert(!allowed(x,z)&&allowed(x,z+.953*side),'Valley post or bypass at '+[x,z])
 }
 const fence=scene.getObjectByName('Fence mesh');
 for(const [x,z,covered] of [[231,-1332.634,true],[214.06,-1333.561,false]]){
  const out=new Raycaster(new Vector3(x,.668,z-2),new Vector3(0,0,1),0,2.34);
  assert.equal(out.intersectObject(fence,false).length>0,covered,'Field fence or opening at '+x);
  assert(allowed(x,z-1.94),'Blocked Valley sidewalk by field at '+x)
 }
}
