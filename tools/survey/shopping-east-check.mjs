import assert from 'node:assert/strict';

// Two strips span the bend in the arcade. The old box intersections
// blocked both the mullion side and parts of the apron near the benches.
const lanes=[
 [[1215.913,-1262.885],[1235.475,-1197.874],[1238.702,-1178.781],[1257.01,-1066.261]],
 [[1212.339,-1261.81],[1231.918,-1196.80],[1234.95,-1178.17],[1253.26,-1065.65]]
];

export function checkEastCourt(rows,allowed){
 let samples=0;
 for(const line of lanes)for(let j=1;j<line.length;j++){
  const [x,z]=line[j-1],[u,v]=line[j],length=Math.hypot(u-x,v-z);
  const n=Math.ceil(length/.125);
  for(let i=0;i<=n;i++)for(const d of [-.22,0,.22]){
   const a=x+(u-x)*i/n-d*(v-z)/length,b=z+(v-z)*i/n+d*(u-x)/length;
   assert.ok(allowed(a,b),'Shopping Center east arcade blocked at '+a.toFixed(2)+', '+b.toFixed(2));
   samples++;
  }
 }
 const entries=['Concord Pet Foods & Supplies','Kids United','Metropolis Spa Salon','Princeton Makes',
  'Color Me Mine','Lacrosse Unlimited','Tranquility Den','Innovative Physical Therapy',
  'Princeton Family Adventure Center','Costello’s Ace Hardware','Princeton Nassau Pediatrics',
  'Form By Two','Mathnasium','Princeton Pizza Star'];
 let last=-Infinity;
 for(const name of entries){
  const row=rows.find(shop=>shop.name===name);
  assert.ok(row?.view&&row.z>last&&row.nx<-.94,name+' out of order in the east arcade');
  assert.ok(!allowed(row.x,row.z),name+' wall is passable');
  if(name==='Costello’s Ace Hardware'){
   assert.ok(row.z>-1154&&row.z<-1113&&row.x>1240,'Ace must face the garden from suite 230');
  }
  last=row.z;
  const [x,z,yaw]=row.view,dx=row.x-x,dz=row.z-z,len=Math.hypot(dx,dz);
  assert.ok(-dx*Math.sin(yaw)-dz*Math.cos(yaw)>len-.1,name+' camera misses its storefront');
  for(let i=0;i<len-1.36;i+=.1){
   assert.ok(allowed(x+i*dx/len,z+i*dz/len),'Blocked finder approach to '+name);
   samples++;
  }
 }
 console.log(samples,'clear east arcade and storefront approach samples');
}
