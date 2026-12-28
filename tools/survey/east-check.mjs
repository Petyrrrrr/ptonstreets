import assert from 'node:assert/strict';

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
 ['Pine west walk',[[807.261,-62.969],[815.073,-145.228]]],
 ['Maple west walk',[[869.526,-43.132],[876.458,-109.407]]],
 ['Chestnut west walk',[[687.144,-88.686],[689.658,-116.458]]],
 ['Chestnut east walk',[[696.72,-93.819],[700.041,-130.518]]]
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
 console.log(samples,'clear samples along the park paths, Spruce Circle, Pine, Maple and Chestnut');
}
