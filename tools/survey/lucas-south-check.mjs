// Pre-relief checks for the south end of Mount Lucas Road.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {gradeAt} from '../../site/downtown/relief.js';
import {buildTile} from '../../site/downtown/neighborhood.js';

export function checkLucasSouth({scene,town,allowed,heightAt}){
 const paint=scene.getObjectByName('traffic paint'),down=new Vector3(0,-1,0);
 // The stripes used to extend into the Terhune island. Preserve both
 // crossings separately and keep the parking zebra above the drive
 // surface, with unpainted space between consecutive bars.
 for(const [x,z,y] of [
  [101.038,-1422.044,.029],[102.605,-1425.748,.029],[97.109,-1413.153,.029],
  [131.002,-1504.793,.186],[133.788,-1507.565,.186],
  [217.618,-1591.408,.186],[223.386,-1597.232,.186],[217.938,-1591.732,null]
 ]){
  const ray=new Raycaster(new Vector3(x,1,z),down,0,1.018);
  const hit=ray.intersectObject(paint,false)[0];
  assert(y===null?!hit:hit&&Math.abs(hit.point.y-y)<.003,'Mount Lucas stripe at '+[x,z]);
  assert(allowed(x,z)&&Number.isFinite(heightAt(x,z)),'Blocked crossing '+[x,z])
 }

 // Inspect both tile resolutions. The old narrow gable and its porch
 // blocked the view into the car park and across the office approach.
 const rows=town.neighborhood.buildings;
 const grade=gradeAt(town.neighborhood.relief);
 const flat=scene.getObjectByName('base').material;
 const finishes=['base','brickwork','slates','shade','openings','asphalt','concrete','siding'];
 const mats=new Map(finishes.map(k=>[k,flat]));
 for(const near of [true,false]){
  function tile(ids){
   const houses=rows.filter(r=>ids.includes(r.id));
   assert.equal(houses.length,ids.length);
   return buildTile({houses,trees:[]},mats,near,grade)
  }
  // On the bank the mapped outline includes the flat canopy. Its top
  // and underside are separate from the asphalt and the lane is open.
  const bank=tile([642343230]);
  const x=119.25,z=-1519.52,h=grade(x,z);
  const drive=new Raycaster(new Vector3(x,h+6,z),down,0,6.1).intersectObject(bank,true);
  assert(drive[0].point.y>h+4&&drive[1].point.y>h+3.2,'Missing bank canopy');
  assert.equal(drive.at(-1).object.name,'Neighborhood asphalt');
  const side=new Raycaster(new Vector3(115.29,h+1.53,-1521.628),new Vector3(.77,0,.638).normalize(),0,8.8);
  assert.equal(side.intersectObject(bank,true).length,0,'Bank lane filled in');
  const front=new Raycaster(new Vector3(138,h+1.34,-1521),new Vector3(-.771,0,-.636).normalize(),0,12);
  assert.equal(front.intersectObject(bank,true)[0].object.name,'Neighborhood base','Retail windows on bank flank');
  for(const mesh of bank.children)mesh.geometry.dispose();

  const lot=tile(['f84892092']);
  for(const mesh of lot.children){
   const p=mesh.geometry.attributes.position;
   for(let i=0;i<p.count;i++){
    assert(p.getY(i)-grade(p.getX(i),p.getZ(i))<2.1,'Building on office parking lot')
   }
   mesh.geometry.dispose()
  }

  // The office lots descend away from the road. Walkable endpoints
  // are at the sidewalk. The two raised approach decks continue to the doors.
  const offices=tile([642343231,642343232]);
  // Probe the sides too. A simple rectangle used to cut one railing
  // through the angled glass and leave the opposite corner unsupported.
  for(const [a,b,x,z,w,tx,tz,wx,wz] of [
    [185.569,-1560.57,179.681,-1565.432,.783,-.709,.705,-.491,.871],
    [197.22,-1572.23,190.889,-1595.115,.929,-.704,.711,-.509,.861]]){
   for(const d of [-w,0,w]){
    let last;
    for(let i=0;i<11;i++){
     const t=.015+.097*i;
     const u=a+t*(x-a)+d*(tx+t*(wx-tx)),v=b+t*(z-b)+d*(tz+t*(wz-tz));
     const h=grade(u,v);
     const ray=new Raycaster(new Vector3(u,h+3.5,v),down,0,3.47);
     const hit=ray.intersectObject(offices,true)[0];
     assert(hit&&hit.point.y>h+.062,'Buried deck at '+[u,v]);
     assert(hit.face.normal.y>.98,'Inverted deck face at '+[u,v]);
     if(i)assert(Math.abs(hit.point.y-last)<.149,'Broken office deck at '+[u,v]);
     last=hit.point.y
    }
   }
  }
  for(const mesh of offices.children)mesh.geometry.dispose()
 }
}
