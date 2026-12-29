// Check pre-relief geometry against the reviewed road and park landmarks.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {gradeAt} from '../../site/downtown/relief.js';
import {buildTile} from '../../site/downtown/neighborhood.js';

export function checkState({scene,town,allowed,heightAt}){
 // Mountain Avenue and Mansgrove Road. Sample the gaps as well as the bars so that a
 // solid white patch or a shifted crossing cannot pass this check.
 const paint=scene.getObjectByName('traffic paint');
 const down=new Vector3(0,-1,0);
 for(const [x,z,white] of [
  [-451.43,-1146.236,true],[-448.463,-1142.489,true],[-445.495,-1138.741,true],
  [-448.197,-1142.089,false],[-448.751,-1142.949,false],
  [427.557,-2095.837,true],[431.137,-2092.838,true],[434.716,-2089.839,true],
  [430.689,-2093.213,false],[431.584,-2092.462,false],
  [431.847,-2093.962,true],[430.427,-2091.713,true]
 ]){
  const r=new Raycaster(new Vector3(x,1,z),down,0,1.08);
  assert.equal(r.intersectObject(paint,false).length>0,white,'State Road ladder at '+[x,z]);
  assert(allowed(x,z)&&Number.isFinite(heightAt(x,z)),'Crossing blocked at '+[x,z])
 }

 // The generic row fits a house here. The park has a low roof with
 // daylight underneath in both streamed versions of this one tile.
 const row=town.neighborhood.buildings.find(b=>b.id==='f87591483');
 const [,,,x,z,a]=row.roof,c=Math.cos(a),s=Math.sin(a);
 const pt=(u,y,v)=>new Vector3(x+c*u-s*v,y,z+s*u+c*v);
 // Ray probes only need the same double-sided material on both layers.
 const flat=scene.getObjectByName('base').material;
 const mats=new Map([['base',flat],['slates',flat]]);
 for(const near of [true,false]){
  const group=buildTile({houses:[row],trees:[]},mats,near,()=>0);
  const roof=new Raycaster(pt(1.52,15,.42),down,0,16).intersectObject(group,true)[0];
  assert(roof&&roof.point.y>2.5&&roof.point.y<5,'Incorrect State Road park roof');
  const ray=new Raycaster(pt(1.52,1.56,-8),new Vector3(-s,0,c),0,16);
  assert.equal(ray.intersectObject(group,true).length,0,'Closed park pavilion');
  for(const mesh of group.children)mesh.geometry.dispose()
 }

 // At Mayflower the approach climbs into the court. As two superposed
 // planes the red strip used to disappear under the blacktop at the
 // terrain break. Check both ends and the original point of overlap.
 const stores=town.neighborhood.buildings.find(b=>b.id===642343233);
 const grade=gradeAt(town.neighborhood.relief);
 for(const key of ['brickwork','openings','Mayflower Cleaners','asphalt','concrete'])mats.set(key,flat);
 const shops=buildTile({houses:[stores],trees:[]},mats,true,grade);
 for(const [u,v] of [[191.986,-1666.449],[192.481,-1664.334],[203.69,-1658.761],[211.29,-1655.699]]){
  const ray=new Raycaster(new Vector3(u,grade(u,v)+1,v),down,0,1.02);
  const hit=ray.intersectObject(shops,true)[0];
  assert(hit&&hit.distance>.81&&hit.distance<1,'Missing or floating shop path');
  assert.notEqual(hit.object.name,'Neighborhood asphalt','Blacktop occludes the shop path')
 }
 for(const mesh of shops.children)mesh.geometry.dispose()
}
