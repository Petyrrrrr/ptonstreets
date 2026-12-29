import assert from 'node:assert/strict';
import {FrontSide,Raycaster,Vector3} from '../../site/streets/three.js';

// Probe the emitted surfaces before relief. These are independent model
// coordinates from the two Lucas approaches and the view at 476 Jefferson.
export function checkLucasMiddle(scene,allowed){
 const down=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1);
 function hits(x,z,key='traffic paint',height){
  down.ray.origin.set(x,.85,z);
  return down.intersectObject(scene.getObjectByName(key),false).some(hit=>
   height===undefined||Math.abs(hit.point.y-height)<.001)
 }
 // Nine oblique bars, with clear gaps and no trace of the old six-bar set.
 for(let i=-8;i<=8;i++){
  const marked=hits(476.8+.3965*i,-1840.31-.189*i);
  assert.equal(marked,i%2===0,'Jefferson crossing bar or gap '+i)
 }
 assert(!hits(477.568,-1842.49),'Old square crossing survived at Jefferson');
 for(const [x,z] of [[467.472,-1837.528],[467.878,-1834.312],[487.385,-1865.902]]){
  assert(hits(x,z),'Missing stop bar at '+[x,z])
 }
 for(const [x,z] of [[469.327,-1835.928],[473.909,-1846.527],[479.314,-1852.43]]){
  assert(!hits(x,z),'Straight stop bar or through stripe in the junction at '+[x,z])
 }
 // Both sign faces must look along Mount Lucas towards arriving traffic.
 const plate=scene.getObjectByName('Mount Lucas stop face');
 assert.equal(plate.material.side,FrontSide,'Lettering visible on the back of a stop');
 for(const [x,z,a] of [[467.126,-1831.72,-.73108],[485.556,-1867.821,Math.PI-.68356],[300.808,-1673.46,-2.62]]){
  const n=new Vector3(Math.sin(a),0,Math.cos(a));
  const view=new Raycaster(new Vector3(x,2.35,z).addScaledVector(n,2),n.clone().negate(),0,2);
  const hit=view.intersectObject(plate,false)[0];
  assert(hit&&hit.face.normal.dot(n)>.99,'Missing or reversed stop at '+[x,z]);
  assert(!allowed(x,z),'Stop post has no collision at '+[x,z])
 }
 // Five transverse bars in the southbound lane only. Sample the gaps
 // and the opposite lane too. The crossing itself is farther southwest.
 for(let i=0;i<9;i++){
  const x=502.245+.2096*i,z=-1883.574-.25735*i;
  assert.equal(hits(x,z),i%2===0,'Red Hill approach bar or gap '+i);
  assert(!hits(x+2.663,z+2.241),'Warning paint crosses the opposing lane')
 }
 assert(hits(516.574,-1900.751,'Lucas word AHEAD')&&hits(519.721,-1904.18,'Lucas word STOP'),
  'Check the order of the southbound warning');
 for(const [x,z] of [[407.827,-1775.494],[412.409,-1771.422],[537.439,-1925.661],[542.003,-1921.568]]){
  assert(hits(x,z),'Missing edge line at '+[x,z])
 }
 for(const [x,z] of [[321.187,-1686.729],[463.002,-1839.801]]){
  assert(hits(x,z,'Harrison cycle stencil'),'Missing bicycle marking at '+[x,z])
 }
 for(const [x,z] of [[414.23,-1769.804],[543.816,-1919.942]]){
  assert(hits(x,z,'asphalt',.162),'Check east walk at '+[x,z])
 }
 // The apron at 121 breaks both the dark walk and the stone wall.
 assert(hits(329.966,-1682.188,'concrete',.162),'Missing pale drive apron');
 assert(hits(324.215,-1675.444,'Witherspoon fieldstone')&&!hits(330.77,-1681.331,'Witherspoon fieldstone'),
  'Check east wall and driveway opening');
 const fence=new Raycaster(new Vector3(410.118,1.2,-1773.458),new Vector3(-.755,0,-.656).normalize(),0,7.23);
 assert(fence.intersectObject(scene.getObjectByName('Weathered boards'),false).length,
  'Missing plank fence opposite 151');
 // Looking across the lawn at 197, one ray meets the pale front and
 // the second meets only the return. Leave the neighboring drive open.
 const pale=scene.getObjectByName('Lucas pale boards');
 for(const z of [-1921.5,-1941.2,-1951]){
  const sight=new Raycaster(new Vector3(539,1.25,z),new Vector3(-1,0,0),0,26);
  assert.equal(sight.intersectObject(pale,false).length>0,z!==-1951,'Pale fence at 197, z='+z)
 }
 for(const [x,z] of [[528.573,-1919.602],[536.032,-1927.73],[321.913,-1689.74],[329.966,-1682.188],[467.712,-1831.207],
  [484.96,-1868.307],[492.879,-1860.612],[414.23,-1769.804]]){
  assert(allowed(x,z),'Blocked walk by a post or fence at '+[x,z])
 }
}
