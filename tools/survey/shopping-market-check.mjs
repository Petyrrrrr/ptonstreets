// Building A of Princeton Shopping Center. Coordinates here are independent
// of the moving local frames used to draw the five public approaches.
import {strict as assert} from 'node:assert';

export function checkShoppingMarket(rows,allowed){
 const name='McCaffrey’s Market';
 const market=rows.filter(r=>r.name===name);
 assert.equal(market.length,1,'Keep one finder record for both market entrances');
 const [{x,z,nx,nz,view}]=market;
 const [a,b,yaw]=view,dist=Math.hypot(a-x,b-z);
 assert.ok(Math.hypot(x-1205.57,z+1324.16)<.55&&nz<-.95&&nx<-.2,
  'The main grocery doors must face the north parking lot');
 assert.ok(dist>10&&Math.hypot(a-dist*Math.sin(yaw)-x,b-dist*Math.cos(yaw)-z)<.25,
  'The market finder must face the sliding doors across the aisle');

 function walk(route,...points){
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[u,v]=points[i];
   const count=Math.ceil(Math.hypot(u-x,v-z)/.1);
   for(let j=0;j<=count;j++){
    const p=x+(u-x)*j/count,q=z+(v-z)*j/count;
    assert.ok(allowed(p,q),route+' blocked at '+p.toFixed(2)+', '+q.toFixed(2));
   }
  }
 }
 const north=[1205.22,-1325.49],court=[1207.16,-1270.19];
 walk('Market finder',[a,b],[x+(a-x)*1.31/dist,z+(b-z)*1.31/dist]);
 walk('Valley Road entrance',[1102.31,-1290.24],[1152.64,-1298.46],
  [1148.94,-1321.16],[1203.33,-1333.07],north);
 walk('Under the north canopy',[1185.59,-1321.49],[1216.51,-1329.72]);
 walk('Turnaround lobby',[1157.3,-1314.57],[1159.5,-1308.36]);
 walk('West return past kiosk',[1151.77,-1302.37],[1158.21,-1262.89],
  [1159.7,-1261.11],[1162.12,-1246.3],[1165.2,-1244.8]);
 walk('Court arcade',[1165.2,-1244.8],[1186.5,-1248.17],[1190.19,-1249.15],
  [1189.42,-1264.41],[1207.46,-1269.06],court);
 walk('Across the garden',[1192.85,-1248.04],[1199.29,-1255.35],[1208.28,-1265.86],court);
 // The old rectangular collision reached across the north end of B.
 walk('Building B to market',[1217.7,-1256.23],[1213.46,-1270.3],[1207.39,-1269.3],court);
 for(const p of [[1205.57,-1324.16],[1206.89,-1271.24],[1159.95,-1306.5],
  [1207.27,-1328.21],[1157.94,-1258.01],[1193.06,-1264.51]]){
  assert.ok(!allowed(...p),'Walk enters a market door, column or kiosk at '+p.join(', '));
 }
}
