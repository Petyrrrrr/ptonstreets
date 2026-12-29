import assert from 'node:assert/strict';

// Stay on both sides of the two diagonal forks and sample between their
// ends. An early court revision placed hedge collisions in several paths.
const walks=[
 ['Market diagonal',[1204.561,-1251.856],[1192.901,-1235.201]],
 ['North diagonal',[1193.947,-1218.448],[1223.777,-1194.339]],
 ['B and C passage',[1231.185,-1194.165],[1205.539,-1158.364]],
 ['Fountain path',[1236.036,-1173.033],[1215.62,-1144.533]],
 ['LilliPies fork',[1207.391,-1152.558],[1243.548,-1126.658]],
 ['Long south diagonal',[1246.25,-1106.326],[1220.139,-1060.89]],
 ['South tip',[1216.728,-1078.033],[1236.212,-1062.624]],
 ['Harrison to the fountain',[1157.578,-1144.315],[1224.293,-1155.342]],
 ['Market lawn',[1206.865,-1233.81],[1213.713,-1192.372]],
 ['Southern lawn',[1224.965,-1124.296],[1231.65,-1083.844]],
 ['West arcade',[1192.704,-1234.003],[1218.305,-1079.105]],
 ['Clocktower approach',[1230.748,-1187.424],[1214.272,-1184.7]]
];

export function checkCourtyard({allowed,heightAt,scene,directory}){
 let samples=0;
 for(const [name,[x,z],[a,b]] of walks){
  const dx=a-x,dz=b-z,len=Math.hypot(dx,dz),n=Math.ceil(len/.1);
  for(let i=0;i<=n;i++)for(const d of [-.27,0,.27]){
   const u=x+dx*i/n-dz*d/len,v=z+dz*i/n+dx*d/len;
   assert.ok(allowed(u,v)&&Number.isFinite(heightAt(u,v)),
    name+' blocked or unsupported at '+u.toFixed(2)+', '+v.toFixed(2));
   samples++;
  }
 }
 // The solid is the kiosk. The canopy extends over the public walk.
 const row=directory.find(r=>r.name==='Clocktower Cabana');
 assert.ok(row?.view&&allowed(...row.view),'No clocktower sightline');
 const [x,z,yaw]=row.view,d=Math.hypot(row.x-x,row.z-z);
 assert.ok(Math.hypot(row.x-x+d*Math.sin(yaw),row.z-z+d*Math.cos(yaw))<.18,
  'Finder misses the cabana');
 assert.ok(!allowed(1209.862,-1183.972)&&!allowed(1229.068,-1155.705),
  'The service counter and fountain must block a walk');
 assert.ok(allowed(1214.272,-1184.7)&&allowed(1224.293,-1155.342),
  'The canopy and fountain apron must be walkable');
 const faces=scene.getObjectByName('Harrison courtyard dial')?.geometry.attributes.position;
 assert.equal(faces?.count,16,'Keep four clock faces');
 for(let i=0;i<faces.count;i++){
  const y=faces.getY(i);
  assert.ok(y>9&&y<13&&Math.hypot(faces.getX(i)-1209.86,faces.getZ(i)+1183.97)<2.32,
   'The clock face must be on the tower above the kiosk');
 }
 console.log(samples,'clear Shopping Center garden and passage samples');
}
