import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {checkEastCourt} from './shopping-east-check.mjs';

// A light pole changes the drawing frame. A missing reset once painted the
// shopping lot across Nassau Street and left cart barriers invisible on site.
// Check the geometry actually emitted by build(), before it follows terrain.
export function checkParkingLot(scene){
 const c=Math.cos(-1.409),s=Math.sin(-1.409);
 const probes=[
  ['stall stripe','base',12.03,.068,18],
  ['blue bay','base',50.9,.057,-4.3],
  ['island soil','concrete',52.5,.245,13.1],
  ['cart handle','base',30.325,.84,-2.855],
  ['car shadow','shade',12.225,.058,12.9]
 ];
 for(const layer of new Set(probes.map(row=>row[1]))){
  const a=scene.getObjectByName(layer).geometry.attributes.position.array;
  const targets=probes.filter(q=>q[1]===layer).map(([name,,u,h,v])=>
   ({name,u,h,v,x:1142+c*u+s*v,z:-1165+c*v-s*u}));
  for(let i=0;i<a.length;i+=3){
   const y=a[i+1];
   if(y>.841||y<.056)continue;
   for(const t of targets){
    if(Math.abs(y-t.h)>.0001)continue;
    const x=a[i],z=a[i+2];
    assert.ok(Math.abs(x-t.u)>.006||Math.abs(z-t.v)>.006,t.name+' leaked onto Nassau');
    if(Math.abs(x-t.x)<.006&&Math.abs(z-t.z)<.006)t.found=true;
   }
  }
  for(const t of targets)assert.ok(t.found,'Missing '+t.name+' at the Shopping Center');
 }
}

// At 5 Pine the exterior stair rises toward Nassau. Probe the actual
// horizontal surfaces before terrain, independent of the rotated wall frame.
export function checkPineReturn(scene){
 const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,5);
 const layers=['base','concrete','asphalt'].map(name=>scene.getObjectByName(name));
 function top(x,z){
  ray.ray.origin.set(x,4.86,z);
  return ray.intersectObjects(layers,false)[0]?.point.y;
 }
 const deck=top(798.496,-11.532),landing=top(800.74,-13.62);
 assert.ok(deck>3.3&&deck<3.8&&Math.abs(deck-landing)<.025,'Join the Pine stair to the Nassau terrace');
 const high=top(800.89,-15.57),mid=top(801.056,-17.733),low=top(801.216,-19.544);
 assert.ok(high>mid+.8&&mid>low+.8&&low>.36&&low<.85,'Pine stair must descend away from Nassau');
 const door=top(801.47,-21.35),ramp=top(801.59,-22.543),toe=top(801.86,-24.804);
 assert.ok(door>ramp&&ramp>toe&&toe>.11&&toe<.165,'Slope the Pine service ramp down to the walk');
 assert.ok(Math.abs(top(798.84,-35.194)-.109)<.024,'Keep the stair out of the rear drive');
 assert.ok(top(803.47,-32.5)>.11,'Bridge the gap behind the Pine sidewalk');
 for(const x of [805.39,813.178]){
  assert.ok(top(x,-36.6)>.154,'Carry the Pine driveway over the grass strip at '+x);
 }

 // Opposite the stair only the end bay is glazed. A blank stretch of
 // blond brick separates it from the duct that rises over the roof.
 assert.ok(top(813.04,-18.629)>.11,'Pave the east edge of Pine up to the brick return');
 ray.ray.origin.set(813.708,9,-23.33);
 assert.ok(ray.intersectObjects(layers,false)[0]?.point.y>7.8,'Kitchen exhaust must clear the parapet');
 ray.ray.direction.set(1,0,0);
 const facade=['East shop displays','Blond brick','base'].map(name=>scene.getObjectByName(name));
 for(const [z,key] of [[-15.296,'East shop displays'],[-19.324,'Blond brick']]){
  ray.ray.origin.set(811,1.62,z);
  assert.equal(ray.intersectObjects(facade,false)[0]?.object.name,key,'Check the Pine dining bay at '+z);
 }
}

// Reach the two park paths from existing street pavement at both ends.
// Sample the center and a narrow band on either side. A clear midpoint
// alone would miss a break between adjacent walkable patches.
const paths=[
 ['Sigmund garden',[[718.14,-359.16],[719.06,-358.98],[738.39,-355.18],[755.91,-350.55],[773.35,-346.11],[829.26,-345.54],[829.3,-353.27]]],
 ['Quarry link',[[1102.15,-255.19],[1102.11,-254.45],[1108.22,-252.94],[1115.84,-253.76],[1120.51,-256.88],[1178.61,-264.97]]],
 // The near corner of the north wing and the wooden parking screen
 // once projected oversized collision boxes onto these pavements.
 ['Spruce Circle north walk',[[1232.192,-274.491],[1207.412,-271.178]]],
 ['Spruce Circle outer bend',[[1177.151,-259.556],[1183.234,-251.139]]],
 // Walk past the front steps on the first two blocks. The corner of
 // the projecting gable at 18 Pine used to block the inner test lane.
 ['Pine market walk',[[802.65,-12.1],[805.1,-38.1]]],
 ['Pine restaurant walk',[[811.36,-12.1],[813.81,-38.1]]],
 ['Pine west walk',[[807.261,-62.969],[815.073,-145.228]]],
 ['Maple west walk',[[869.526,-43.132],[876.458,-109.407]]],
 ['Chestnut west walk',[[687.144,-88.686],[689.658,-116.458]]],
 ['Chestnut east walk',[[696.72,-93.819],[700.041,-130.518]]],
 ['Walgreens-Avalon south path',[[1146.5,-922.8],[1184,-923.8],[1226,-925.8],[1242,-930.5],[1258,-937.8],[1276,-945.8],[1296,-954.2],[1355,-976.8]]],
 ['Walgreens-Avalon north path',[[1139.0,-980.5],[1178,-983.0],[1195,-984.5],[1201.0,-990.0],[1202.0,-1006.0],[1243,-1006.5]]],
 // The apparent pavement at the entrance used to stop short of the door.
 ['Walgreens north doors',[[1173,-985],[1179.25,-978.8]]],
 ['Walgreens pickup lane',[[1162.5,-945.6],[1158,-973.3]]],
 ['Shopping Center central entry',[[1110,-1168],[1164,-1158]]],
 ['Shopping Center N Harrison direct entry',[[1104.4,-1096.755],[1174.4,-1096.755]]],
 ['Harrison breezeway',[[1157.578,-1144.315],[1209.494,-1152.896]]],
 ['Nomad street aisle',[[1121.725,-1176.67],[1116.708,-1212.319]]],
 ['Nomad south door',[[1133.483,-1172.266],[1131.755,-1184.545]]],
 ['Nomad covered patio',[[1139.098,-1200.322],[1140.631,-1189.429],[1147.993,-1190.364]]],
 ['Nomad north return',[[1119.167,-1208.626],[1145.904,-1212.388]]],
 ['Nomad shop side',[[1144.495,-1215.219],[1149.930,-1176.60]]],
 ['Bank street walk',[[1092.543,-1353.768],[1087.206,-1389.371]]],
 ['Bank lobby',[[1083.108,-1360.049],[1100.84,-1362.707]]],
 ['Bank south return',[[1106.092,-1351.755],[1105.024,-1358.875]]],
 ['Bank bypass',[[1094.969,-1385.478],[1112.77,-1388.147]]],
 ['Starbucks north return',[[1153.667,-1232.923],[1193.132,-1239.446]]],
 ['Mi España south return',[[1221.674,-1073.682],[1180.927,-1066.947]]],
 ['Lot arcade',[[1157.352,-1227.248],[1182.863,-1072.892]]],
 ['Court arcade',[[1218.362,-1078.759],[1192.85,-1233.115]]],
 ['Building D north apron',[[1191.528,-1054.086],[1226.942,-1060.56]]],
 ['Building D south apron',[[1197.709,-1020.277],[1233.122,-1026.75]]],
 ['North tree walk',[[1153.325,-1234.995],[1192.395,-1241.453]]],
 ['South tree walk',[[1222.013,-1066.724],[1184.423,-1060.511]]]
];

export function checkEastWalk(allowed){
 let samples=0;
 for(const [name,points] of paths){
  for(let j=1;j<points.length;j++){
   const [x,z]=points[j-1],[u,v]=points[j],dx=u-x,dz=v-z;
   const len=Math.hypot(dx,dz),n=Math.ceil(len/.125);
   for(let i=0;i<=n;i++)for(const offset of [-.22,0,.22]){
    const a=x+dx*i/n-offset*dz/len,b=z+dz*i/n+offset*dx/len;
    assert.ok(allowed(a,b),name+' blocked near '+a.toFixed(2)+', '+b.toFixed(2));
    samples++;
   }
  }
 }
 console.log(samples,'clear samples along the park paths, residential walks and Shopping Center approaches');
}

// A quarter turn from the actual street bearing differs from grid east by
// about 9 degrees. Check both that route and the fixed east line above.
export function checkShoppingArrivals(atlas,rows,allowed){
 checkEastCourt(rows,allowed);
 const [x,z,yaw]=atlas.streets.find(r=>r.name==='North Harrison Street').pose;
 for(let i=0;i<=560;i++){
  const d=i/8;
  assert.ok(allowed(x+d*Math.cos(yaw),z-d*Math.sin(yaw)),
   'Right turn into the Shopping Center blocked after '+d+' m');
 }
 const store=rows.find(row=>row.name==='Walgreens');
 const [u,v,heading]=store.view;
 const dx=store.x-u,dz=store.z-v,dist=Math.hypot(dx,dz);
 assert.ok(store.nz<-.95&&v<store.z&&Math.abs(dx*Math.cos(heading)-dz*Math.sin(heading))<1.3&&
  -dx*Math.sin(heading)-dz*Math.cos(heading)>0,'Walgreens finder must face the north entrance');
 for(let d=0;d<dist-1.55;d+=.1)assert.ok(allowed(u+d*dx/dist,v+d*dz/dist),'Blocked pharmacy finder approach');

 // The old collision rectangles ran across both paved returns. The
 // breezeway used to be part of a solid wall. Guard both sides of it
 // so that a missing building cannot masquerade as a walkable passage.
 for(const [u,v] of [[1179.757,-1152.522],[1181.156,-1144.056]]){
  assert.ok(!allowed(u,v),'Walk enters glass beside the Shopping Center passage');
 }
 const gate=rows.find(row=>row.name==='Princeton Shopping Center');
 const [a,b,angle]=gate.view;
 for(let i=0;i<=420;i++){
  const d=i/8;
  assert.ok(allowed(a-d*Math.sin(angle),b-d*Math.cos(angle)),
   'Shopping Center finder cannot continue through the passage at '+d+' m');
 }
 const star=rows.find(row=>row.name==='Starbucks · Shopping Center');
 assert.ok(star.z<gate.z-70,'The coffee shop is at the north end beside the grocery store');
 // Both sites always passed a generic finder test, even when exchanged.
 const pnc=rows.find(r=>r.name==='PNC Bank · Shopping Center');
 const nomad=rows.find(r=>r.name==='Nomad Pizza');
 assert.ok(pnc.x<1110&&pnc.z< -1355&&pnc.nx<-.96&&!allowed(pnc.x,pnc.z),
  'PNC must face Harrison on the lot north of the market');
 assert.ok(nomad.z> -1206&&nomad.z< -1182&&nomad.x>1126&&nomad.nz>.97&&!allowed(nomad.x,nomad.z),
  'Nomad must face south beside the central drive');
 for(const name of [pnc.name,nomad.name,'Starbucks · Shopping Center','The Bagel Nook','LilliPies','Chopt',
  '4 Elements Wellness','Center Barber Shop','Verizon · Shopping Center']){
  const row=rows.find(r=>r.name===name);
  const [x,z,yaw]=row.view;
  const distance=Math.hypot(x-row.x,z-row.z);
  assert.ok(Math.hypot(x-Math.sin(yaw)*distance-row.x,z-Math.cos(yaw)*distance-row.z)<.25,
   name+' finder faces away from the storefront');
  for(let d=0;d<distance-1.45;d+=.1){
   assert.ok(allowed(x-Math.sin(yaw)*d,z-Math.cos(yaw)*d),name+' walk blocked near '+d.toFixed(1)+' m');
  }
 }
}
