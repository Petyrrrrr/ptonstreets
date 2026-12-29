import assert from 'node:assert/strict';

// Parking lot coordinates in metres. South points toward Walgreens.
// Test the emitted terrain independently of the paint generator.
const c=Math.cos(-1.409),s=Math.sin(-1.409);
const point=(u,v)=>[1142+c*u+s*v,-1165+c*v-s*u];

export function checkHarrisonLane({heightAt,allowed,scene}){
 let samples=0;
 // The old sign solids and tree trunks fell across these paths. The
 // north Walgreens walk also raised a concrete slab in the cycle lane.
 for(const [name,a,b,v,margin,low,high] of [
  ['Cycle lane',-172,216,31.09,.23,.005,.058],
  ['Northbound lane',-172,216,35.4,.23,.005,.058],
  ['Sidewalk past the signal posts',-174,162,29.69,.08,.13,.18]
 ]){
  for(let i=a*10;i<=b*10;i++)for(const d of [-margin,0,margin]){
   const p=point(i/10,v+d),y=heightAt(...p);
   assert.ok(allowed(...p)&&y>=low&&y<=high,
    name+' blocked or wrong grade near '+p.map(x=>x.toFixed(2)).join(', ')+' at height '+y);
   samples++;
  }
 }
 const paint=scene.getObjectByName('Harrison cycle stencil')?.geometry.attributes.position;
 assert.ok(paint,'Missing cycle lane markings');
 // Relief can split a single decal into several polygons. Check the
 // span of each observed entry instead of relying on vertex counts.
 for(const [a,b] of [[-159,-153],[-22,-16],[127,134],[212,219]]){
  let found=false;
  for(let i=0;i<paint.count;i++){
   const x=paint.getX(i)-1142,z=paint.getZ(i)+1165;
   const u=c*x-s*z,v=s*x+c*z;
   if(u>a&&u<b&&v>30&&v<33&&paint.getY(i)>.06)found=true;
  }
  assert.ok(found,'Missing Harrison bicycle stencil near '+a);
 }
 // The old slab covered the corner where the bank and lot diverge.
 // This is still a walking connection even though it now crosses lawn.
 for(const u of [-180.55,-180.31,-180.07]){
  const p=point(u,22.86);
  assert.ok(allowed(...p)&&Number.isFinite(heightAt(...p)),'Gap in the lawn near the bank');
 }
 assert.ok(!allowed(...point(-116.24,23.38)),'301 sign must block the walk');
 assert.ok(allowed(...point(-116.24,29.14)),'301 sign must clear the sidewalk');
 assert.ok(!allowed(...point(145.41,26.81)),'Missing one-way sign post');
 console.log(samples,'clear Harrison sidewalk, cycle lane and road samples');
}
