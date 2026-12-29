// Called by surfaces.mjs on the same scene as the general walk audit.
// These are model regressions. Field measurements are documented separately.
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from '../../site/streets/three.js';
import {checkGreenStreet} from './green-street-check.mjs';

export function checkBayard({heightAt,allowed,directory,scene,town}){
 function ground(x,z,name,expected){
  assert(allowed(x,z),name+' blocked at '+x+', '+z);
  const y=heightAt(x,z);
  assert(Number.isFinite(y),name+' has no support at '+x+', '+z);
  if(expected!==undefined)assert(Math.abs(y-expected)<.006,name+' height '+y);
  return y
 }
 // The former generic bank parcel projected into the public approach.
 for(let j=0;j<=133;j++)for(let x of [-301.17,-299.67,-298.17]){
  ground(x,-j/10,'Bank Street')
 }
 // The porch can be reached from the sidewalk by the central stair.
 // Keep the stair open between the two handrails up to the landing.
 for(let i=0;i<6;i++)ground(-330.54,-11.72-(i+.5)*1.99/6,'2 Nassau tread '+(i+1),.17+(i+1)*1.237/6);
 ground(-330.54,-14.48,'2 Nassau landing',1.408);
 for(const [r,y] of [[5.08,.238],[4.69,.329],[4.28,.419],[0,.419]]){
  ground(-384.326+Math.cos(.416)*r,19.129-Math.sin(.416)*r,'War memorial',y)
 }
 const row=directory.filter(d=>d.x< -248&&d.x> -338&&d.z> -16&&d.z< -12&&d.nz===1)
  .sort((a,b)=>a.x-b.x);
 assert.deepEqual(row.map(d=>[d.name,d.address?.split(' ')[0]]),[
  ['Callaway Henderson Sotheby’s International Realty','4'],['Princeton Nails','6'],
  ['Coldwell Banker Realty','10'],['CHASE','16'],['Jammin’ Crepes','20'],
  ['Pink Little Cake','20'],['NASSAU BARBERS','20'],['Greek Bites','20'],['SAKRID COFFEE','20']
 ]);
 for(const old of ['MORNING GLORY','MILK & COOKIES']){
  const match=row.filter(d=>d.name===old||d.aliases?.includes(old));
  assert.deepEqual(match.map(d=>d.name),['Pink Little Cake'],old+' historical finder entry')
 }
 // The party line through the Polo awnings had split the window row
 // into two oversized generic shops. The museum is just one bay wide.
 const fronts=directory.filter(d=>d.x> -160.5&&d.x< -129.4&&d.z> -14.46&&d.z< -12.99&&d.nz>.99)
   .sort((a,b)=>a.x-b.x);
 assert.deepEqual(fronts.map(d=>[d.name,d.address]),[
  ['WARBY PARKER','46 Nassau St'],['POLO RALPH LAUREN','54 Nassau St'],
  ['MUSEUM STORE','56 Nassau St']
 ]);
 assert(fronts[1].x-fronts[1].width/2< -147,'Polo spans both buildings');
 assert(fronts[2].width<4.5,'Single museum display on Nassau');
 // The brick row is angled relative to the curb. Test both ends of
 // the exposed walk and the intervening shop normals.
 const corner=directory.find(d=>d.name==='URBAN OUTFITTERS');
 assert(corner&&corner.z< -14.56&&corner.z> -14.96,'John Street corner setback');
 assert([corner,...fronts].every(d=>d.nx< -.03&&d.nx> -.06),'Angled shop entrances');
 for(const {x,z,name} of [corner,...fronts]){
  ground(x,z+1.063,name+' walk');
  assert(!allowed(x,z+.394),'Missing frontage collision at '+name)
 }
 // A second, generic pass once ran a downpipe through both the glass
 // and lettering on Madewell's return and put a door in the blank wall.
 function alleyView(y,z){
  const ray=new Raycaster(new Vector3(-177.49,y,z),new Vector3(-1,0,0),0,3);
  const hit=ray.intersectObjects(scene.children,false)[0];
  assert(hit,'Missing Madewell return at '+z);
  return hit
 }
 assert.equal(alleyView(1.65,-14.375).object.name,'Central shop windows','Madewell side display obstructed');
 assert.match(alleyView(2.9,-14.375).object.name,/^west Madewell/,'Madewell side lettering obstructed');
 assert(alleyView(1.65,-20.7).distance>2.2,'Unexpected door in the cream alley wall');
 const entryRay=new Raycaster(new Vector3(-184.52,1.65,-10.6),new Vector3(0,0,-1),0,3);
 const entry=entryRay.intersectObjects(scene.children,false)[0];
 assert(entry?.object.name==='Central shop windows'&&entry.distance>2.1,'Madewell entry no longer recessed');
 // Keep the aisle in front of the square planters clear. Walking into
 // the planters themselves used to be possible at both shops.
 for(const [x,z] of [[-186.698,-11.497],[-182.342,-11.497],[-173,-13.859],[-160,-13.263],
   [-147.45,-12.688],[-133.98,-12.07]]){
  assert(!allowed(x,z),'Missing planter at '+x);
  assert(allowed(x,-10.558),'Planter pinches the walk at '+x)
 }
 // The hotel destination used to face the last coffee shop window.
 const lobby=directory.filter(d=>d.name==='GRADUATE PRINCETON');
 assert.equal(lobby.length,1,'One hotel destination on Chambers');
 assert.equal(lobby[0].address,'10 Chambers St');
 assert(Math.abs(lobby[0].z+58.5)<1.1&&lobby[0].nx===1,'Hotel door opposite the transept');
 const shops=directory.filter(d=>d.z< -186&&d.z> -198&&d.x< -159&&d.x> -219)
   .sort((a,b)=>a.x-b.x);
 assert.deepEqual(shops.map(d=>[d.address,d.name]),[
  ['53 Hulfish St','SkinSpirit'],['49 Hulfish St','Princeton Corkscrew Wine Shop'],
  ['45 Hulfish St','[solidcore]'],['43 Hulfish St','maman']
 ]);
 function follow(name,route,offsets=[-.27,0,.27]){
  for(let i=1;i<route.length;i++){
   const [a,b]=route[i-1],[u,v]=route[i],dx=u-a,dz=v-b;
   const d=Math.hypot(dx,dz),n=Math.ceil(d/.07);
   for(let j=0;j<=n;j++)for(const t of offsets){
    ground(a+dx*j/n+dz*t/d,b+dz*j/n-dx*t/d,name)
   }
  }
 }
 follow('John Street Alley',[[-177.49,-8.7],[-177.49,-28]],[-1.18,0,1.18]);
 // Bank's angled office wall used to pinch the eastern walk near each
 // change of direction. Follow the railing around the light well, then
 // test both narrow walks and the unparked center of this one-way lane.
 follow('Bank east walk',[[-296.926,-13.47],[-296.926,-26.76],
  [-296.843,-27.47],[-299.699,-45.26],[-314.488,-174]],[0]);
 follow('Bank west walk',[[-306.074,-49.83],[-320.338,-174]],[-.131,0,.131]);
 // The western shop sits directly on the asphalt. A coarse collision
 // rectangle at each change of direction pinched the line past its sash.
 follow('Bank west wall',[[-301.25,-13.5],[-301.25,-27],[-303.87,-43.38]],[0]);
 follow('Bank center',[[-299.67,-13.4],[-299.67,-27],
  [-302.59,-45.26],[-317.65,-176.36],[-316.49,-178.87],[-313.86,-180.41]],[0]);
 checkBankReturn(scene,allowed,heightAt);
 // The two arches are offset. Walk from the Palmer Square portico through
 // the bollards, diagonally across the service lane, then out to Chambers.
 follow('Chambers Walk',[[-154.53,-116.55],[-171.019,-116.55],[-175.52,-113.55],
  [-178.703,-113.55],[-197.413,-115.009],[-242.184,-115.401]]);
 // A grass seam was visible even where the walking line passed. Check
 // the paving near each wall as well as the protected public path.
 for(const [x,n,s] of [[-227.07,-118.456,-112.617],[-210,-117.186,-112.592],
    [-201.52,-116.751,-111.58],[-188.73,-115.882,-111.43]]){
  for(let z=n;z<s;z+=.081)assert(heightAt(x,z)>.14,'Chambers Walk paving at '+x+', '+z)
 }
 // Pass between the garage-facing benches and the shop displays. Then
 // test the narrow covered return beside the outdoor tables.
 follow('Hulfish north',[[-219.12,-189.183],[-199.584,-188.968],[-183.116,-188.298],
  [-170.119,-187.813],[-164.669,-186.713],[-155.584,-186.734]]);
 follow('Hulfish arcade',[[-160.558,-186.741],[-160.426,-188.641],[-159.034,-188.653],
  [-158.997,-190.536],[-159.01,-195.873]],[-.125,0,.125]);
 // The globes near the domes once sat in the middle of the public
 // sidewalk. Follow the side facing Esther Plaza and Michelle Mews,
 // passing behind the curb fixtures along the angled block.
 follow('Robeson south walk',[[-169.69,-298.32],[-138.29,-295.99],
  [-76.63,-291.4],[-63.7,-288.73]],[-6.27]);
 // The splayed stair at First Baptist spans several concrete triangles
 // per tread. Trace both sides of the central rail and the two links to
 // the streets. A gap at the first riser was only a few centimetres wide.
 follow('First Baptist walk',[[-175.116,-330.83],[-175.116,-299.07]],[-.17,0,.17]);
 for(let u of [-.18,1.48]){
  let previous,rises=0;
  for(let i=0;i<=146;i++){
   const f=8.28-i*.036;
   const x=-166.826-u*Math.sin(.0448)-f*Math.cos(.0448);
   const z=-313.069+u*Math.cos(.0448)-f*Math.sin(.0448);
   const level=ground(x,z,'First Baptist stair');
   if(i){
    const rise=level-previous;
    assert(rise>=-.002&&rise<.195,'Step discontinuity at '+x+', '+z);
    if(rise>.1)rises++
   }
   previous=level
  }
  assert.equal(rises,8,'First Baptist riser count')
 }
 const baptist=directory.find(d=>d.address==='119 John St');
 assert(baptist?.view&&baptist.name.includes('First Baptist'),'Church on John Street');
 ground(baptist.view[0],baptist.view[1],'First Baptist view');
 checkGreenStreet(scene,follow,allowed);
 // When the verges on Oak Lane grew wider, the last rail of the
 // private fence across from the crossing still projected nearly a
 // metre into the north sidewalk. Its visual mesh has no collision.
 for(let z of [-534.344,-534.587,-534.83])ground(-487.617,z,'Oak Lane corner');
 for(const {name,geometry} of scene.children){
  if(name!=='base')continue;
  const p=geometry.attributes.position.array;
  for(let i=0;i<p.length;i+=3){
   if(p[i]< -488.02||p[i]> -487.21||p[i+2]< -535.014||p[i+2]> -534.129)continue;
   assert(p[i+1]<.235||p[i+1]>1.52,'Fence crosses the Oak walk at '+p[i]+', '+p[i+2])
  }
 }
 // The four entrance posts and the path to Stockton must leave a
 // continuous approach to the memorial from both public streets.
 follow('Monument Drive',[[-427.91,0],[-434.18,-3.7],[-542.153,-2.02],
  [-552.89,-2.473]],[-.166,0,.166]);
 follow('Stockton park path',[[-542.261,-2.019],[-542.418,5.465],[-543.744,12.737],
  [-545.841,15.544],[-554.128,19.916],[-556.808,20.726],[-558.568,28.195],
  [-559.829,46.565],[-559.833,54.17]]);
 checkPeacock(ground,follow,directory,scene,town.network);
 // The original storefront backing had no collision rectangle. A floor
 // test cannot see that visual obstruction. Intersect an eye-height ray
 // with the actual infill and casing triangles at both openings instead.
 checkArcade(scene);
 checkPyne(scene);
 checkPalmerCourt(ground,follow,allowed,directory);
 checkToyShop(scene,follow);
 checkInnReturn(scene,follow);
 checkWestCampus(ground,allowed,directory,scene,town);
 // plant() expects x,z,height. Exchanging z and height can put foliage
 // above the roadway while leaving the collision and surface tests green.
 let vines=0,ivy=0;
 for(const {name,geometry} of scene.children){
  if(!name.startsWith('leaves'))continue;
  const p=geometry.attributes.position.array;
  for(let i=0;i<p.length;i+=12){
   const x=(p[i]+p[i+6])/2;
   if(x< -428||x> -288)continue;
   const z=(p[i+2]+p[i+8])/2,y=(p[i+1]+p[i+7])/2;
   if(z> -18&&z<18)assert(y> -1.5,'Buried planting at '+x+', '+z);
   if(Math.abs(z)<5.44)assert(y>2.45,'Low planting over western Nassau at '+x+', '+z);
   if(x> -341&&x< -330&&z>9.4&&z<11.6&&y>2.7&&y<4.5)vines++;
   if(x> -416&&x< -341&&z> -15&&z< -13&&y>1&&y<2.5)ivy++
  }
 }
 assert(vines>0&&ivy>0,'Missing foliage on the pavilion or estate wall');
 console.log('Bayard approach, steps, western shops, Bank Street, Chambers Walk, Hulfish and Stockton paths checked.')
}

// The former short rail left the front half of the well open. Check the
// barrier separately from the public walk and the narrow seam at Nassau.
function checkBankReturn(scene,allowed,heightAt){
 for(let z=-15.52;z> -27.72;z-=.085)assert(!allowed(-296.487,z),'Bank railing gap at '+z);
 for(let z=-13.53;z> -15.45;z-=.137)assert(heightAt(-296.08,z)>.14,'Bank sidewalk seam at '+z);
 // At eye level the middle light must project farther than both angled
 // ones. A repeated flat sash or a pipe through the glass fails the test.
 function glass(z){
  const ray=new Raycaster(new Vector3(-297.25,1.81,z),new Vector3(1,0,0),0,2);
  const hit=ray.intersectObjects(scene.children,false)[0];
  assert.equal(hit?.object.name,'lite','Bank bay glass obscured at '+z);
  return hit.distance
 }
 const center=glass(-19.092);
 for(const side of [-17.1,-21.103])assert(glass(side)-center>.13,'Flat bank bay at '+side);
 // The original side jamb clipped the south face of the office sign.
 for(const [x,z] of [[-299.9,-23.14],[-300.492,-33.378]]){
  const direction=new Vector3(-296.355-x,0,-27.652-z);
  const ray=new Raycaster(new Vector3(x,1.96,z),direction.normalize(),0,8);
  const hit=ray.intersectObjects(scene.children,false)[0];
  assert.equal(hit?.object.name,'Nassau western lettering','Gund sign obscured from '+z)
 }
}

// The Witherspoon wing of Lower Pyne once had an unsupported flat
// roof visible above Agricola. Probe the rake and the flat end at
// the north wall, including the exposed upper corner near the court.
function checkPyne(scene){
 const probes=[[11.56,10.97],[14.089,13.046],[17.918,12.928]];
 for(const {name,geometry} of scene.children){
  if(name!=='stucco')continue;
  const p=geometry.attributes.position.array,ix=geometry.index.array;
  for(let i=0;i<ix.length;i+=3){
   const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3;
   if(Math.abs(p[a+2]+35)>.01||Math.abs(p[b+2]+35)>.01||Math.abs(p[c+2]+35)>.01)continue;
   const dx=p[b]-p[a],dy=p[b+1]-p[a+1],ex=p[c]-p[a],ey=p[c+1]-p[a+1];
   const det=dx*ey-dy*ex;
   if(Math.abs(det)<1e-7)continue;
   for(let j=probes.length-1;j>=0;j--){
    const [x,y]=probes[j],u=x-p[a],v=y-p[a+1];
    const s=(u*ey-v*ex)/det,t=(v*dx-u*dy)/det;
    if(s>=0&&t>=0&&s+t<=1)probes.splice(j,1)
   }
   if(!probes.length)return
  }
 }
 assert.fail('Open roof above Agricola at '+probes[0])
}

function checkToyShop(scene,follow){
 // Follow the inside of the street furniture to the primary door.
 follow('jaZams sidewalk',[[-57.935,-119.07],[-57.935,-158.17]],[-.08,0,.08]);
 // The former third arch erased the brick pier and an unrelated belt
 // course crossed it at 4.4 m. Look into both display cases and up.
 const ray=new Raycaster(new Vector3(),new Vector3(1,0,0),0,2);
 function face(y,z){
  ray.ray.origin.set(-58.5,y,z);
  return ray.intersectObjects(scene.children,false)[0]?.object.name
 }
 for(const z of [-134.41,-125.77]){
  assert.equal(face(1.72,z),'Inn glass','jaZams display obstructed at '+z)
 }
 for(const y of [2.1,4.4])assert.equal(face(y,-130.09),'Inn buff brick','Missing pier between toy displays');
 for(const z of [-140.56,-119.62]){
  assert.equal(face(4.7,z),'Inn buff brick','End display should have a square head')
 }
 assert.match(face(5.78,-119.62),/1985$/,'Date stone above the southern case')
}

function checkInnReturn(scene,follow){
 follow('Inn gallery to the Tap Room case',[[-70.83,-100.3],[-70.83,-131.32]],[-.24,0,.24]);
 const ray=new Raycaster(new Vector3(),new Vector3(-1,0,0),0,3);
 function look(z,y=1.95){
  ray.ray.origin.set(-70.9,y,z);
  return ray.intersectObjects(scene.children,false)
 }
 // The low white door used to be missing. Each bay stands proud of the
 // case, and the door beneath the hood sits well back from its posts.
 assert.equal(look(-115.171,1.848)[0]?.object.name,'Inn glass','Missing service door');
 const entry=look(-120.709)[0],post=look(-119.8)[0];
 assert(entry?.object.name==='Inn glass'&&post&&entry.distance-post.distance>.48,'Inn porch lost its recess');
 for(const z of [-117.58,-123.13]){
  const window=look(z,1.848)[0];
  assert(window?.object.name==='Inn glass'&&entry.distance-window.distance>.18,'Missing bowed bay at '+z)
 }
 for(const z of [-126.02,-128.4]){
  const [glass,board]=look(z);
  assert(glass?.object.name==='Inn glass'&&board?.object.name==='Inn courtyard directory',
   'Check both panels of the Tap Room case at '+z)
 }
 ray.ray.direction.set(0,-1,0);
 for(const [x,y] of [[-71.78,.299],[-72.001,.451],[-72.438,.603]]){
  ray.ray.origin.set(x,1.355,-120.615);
  const tread=ray.intersectObjects(scene.children,false)[0];
  assert(tread&&Math.abs(tread.point.y-y)<.006,'Inn porch tread at '+x)
 }
}

// The plaza used to be a solid 1.28 m lip facing Nassau. Check each
// lane of the drive stair, the shorter kiosk flight and the full grade
// through to the clothing-store entrance.
function checkPalmerCourt(ground,follow,allowed,directory){
 const row=directory.filter(d=>d.x> -72&&d.x< -24.7&&d.nz===1&&d.z> -15&&d.z< -14)
  .sort((a,b)=>a.x-b.x);
 assert.deepEqual(row.map(d=>[d.name,d.address]),[
  ['PNC BANK','76 Nassau St'],['KUNG FU TEA','80 Nassau St'],
  ['The Nassau Diner','82 Nassau St'],['Ooika','84 Nassau St'],['MTea','86 Nassau St']
 ]);
 assert(row[3].aliases?.includes('PROOF'),'Former pizzeria at 84 Nassau');
 for(const {x,z,name} of row){
  ground(x,z+1.139,name+' approach');
  assert(!allowed(x,z+.27),'Missing shop collision at '+name)
 }
 for(const [name,address] of [['The Kiosk','1 Palmer Square'],['J.CREW','1 Palmer Square East']]){
  const store=directory.find(d=>d.name===name);
  assert.equal(store?.address,address);
  assert(store.view&&store.nz===1,'Finder orientation for '+name);
  ground(store.view[0],store.view[1],name+' finder');
  if(name==='J.CREW'){
   assert(store.z< -37&&store.z> -37.5&&store.x> -88&&store.x< -82,'J.Crew on the terrace');
   ground(store.x,store.z+.875,'J.Crew doors',1.437)
  }
 }
 for(const [z,l,n,w,h] of [[-36,-90.284,8,.338,1.437],[-34.132,-90.284,8,.338,1.437],
  [-23.157,-90.226,3,.358,.631]]){
  follow('Palmer Square East steps',[[-91.426,z],[-85.82,z]],[-.196,0,.196]);
  for(let i=0;i<n;i++)ground(l+(i+.5)*w,z,'Palmer tread '+(i+1),.145+(i+1)*(h-.145)/n);
  ground(-85.82,z,'Palmer landing',h)
 }
 for(const [x,z] of [[-88.9,-35.124],[-86.897,-28.811],[-72.439,-28.451],
   [-82.753,-23.757],[-83.739,-15.14],[-87.155,-16.524]]){
  assert(!allowed(x,z),'Missing rail, planter or bench at '+x+', '+z)
 }
 follow('J.Crew terrace',[[-85.092,-36.531],[-85.092,-31],[-77.472,-31],[-77.472,-13.11]]);
 let y=.145;
 for(let i=0;i<=209;i++){
  const h=ground(-77.472,-15.6-.1*i,'Palmer Square incline');
  assert(h>=y-.001&&h<=y+.016,'Drop on the plaza at '+i+' from '+y+' to '+h);
  y=h
 }
 assert(Math.abs(y-1.437)<.006,'Plaza ramp misses landing');
 // Preserve the walk outside the two PNC street trees and continue from
 // the bank arches on Witherspoon to the existing Small World route.
 // F1435 and F1437 looking east put the waiting bay between the
 // curved lamp and the shorter globe. Both ends open to the walk.
 for(const [x,z] of [[-85.05,-9.07],[-78.45,-10.11],[-74.57,-9.45]]){
  assert(!allowed(x,z),'Missing lamp or waiting shelter by the kiosk at '+x)
 }
 for(const x of [-82.357,-76.03])ground(x,-9.892,'Bus stop approach');
 follow('Walk behind the shelter',[[-86.948,-12.141],[-72.937,-12.141]]);
 follow('PNC cycle stand',[[-71.031,-10.914],[-62.375,-10.914]],[-.191,0,.191]);
 follow('Witherspoon west portico',[[-6.978,-16.3],[-6.978,-31.414],[-6.311,-36.721],[-6.311,-41.621],
  [-6.67,-42.693],[-6.992,-51.7],[-6.977,-56.712]],[-.197,0,.197]);
 ground(-7.336,-39.81,'Between portico columns');
 for(const [x,z] of [[-75.94,-18.76],[-65.356,-9.527],[-7.148,-38.164],
  [-7.148,-41.452],[-5.33,-42.72],[-5.441,-50.452],[-5.893,-55.024]]){
  assert(!allowed(x,z),'Missing tree box, cycle rack or Witherspoon fixture at '+x+', '+z)
 }
 console.log('Palmer Square East steps, kiosk benches, plaza slope, Nassau shop order and Witherspoon portico checked.')
}

// Shoot along X by testing the YZ projection of a triangle, then recover
// the X coordinate with barycentric weights. Ignore coplanar surfaces.
function checkArcade(scene){
 const y=1.68;
 for(const {name,geometry} of scene.children){
  if(!['base','brickwork','redbrick','stucco','display','glazing'].includes(name))continue;
  const p=geometry.attributes.position.array,idx=geometry.index.array;
  for(let i=0;i<idx.length;i+=3){
   const a=3*idx[i],b=3*idx[i+1],c=3*idx[i+2];
   if(Math.min(p[a],p[b],p[c])> -155||Math.max(p[a],p[b],p[c])< -188)continue;
   if(Math.min(p[a+1],p[b+1],p[c+1])>y||Math.max(p[a+1],p[b+1],p[c+1])<y)continue;
   const lo=Math.min(p[a+2],p[b+2],p[c+2]),hi=Math.max(p[a+2],p[b+2],p[c+2]);
   if(lo> -113.55||hi< -116.55)continue;
   const sy=p[b+1]-p[a+1],sz=p[b+2]-p[a+2],ty=p[c+1]-p[a+1],tz=p[c+2]-p[a+2];
   const det=sy*tz-sz*ty;
   if(Math.abs(det)<1e-7)continue;
   for(const z of [-116.55,-113.55]){
    if(z<lo||z>hi)continue;
    const s=((y-p[a+1])*tz-(z-p[a+2])*ty)/det,t=((z-p[a+2])*sy-(y-p[a+1])*sz)/det;
    if(s<0||t<0||s+t>1)continue;
    const x=p[a]+s*(p[b]-p[a])+t*(p[c]-p[a]);
    if(z===-116.55?x> -171&&x< -155:x> -188&&x< -176){
     assert.fail(name+' blocks the daylight through the arcade at '+x+', '+z)
    }
   }
  }
 }
}

// Bayard's western footway runs behind the grass verge. Its route
// stayed technically walkable even with the garden walls, shrubs and
// banner in the middle. Check emitted geometry as well as collisions.
function checkPeacock(ground,follow,directory,scene,network){
 const inn=directory.find(d=>d.name==='The Peacock Inn');
 assert(inn?.view&&inn.address==='20 Bayard Ln','Peacock Inn finder');
 ground(inn.view[0],inn.view[1],'Inn approach');
 const {path,width}=network.footways.find(d=>d.name==='Bayard Lane');
 const i=path.findIndex(([,z])=>z< -122.5);
 const [a,b]=path[i-1],[u,v]=path[i],dx=u-a,dz=v-b,d=Math.hypot(dx,dz);
 follow('Peacock Inn to drive',path.slice(i-1,i+2),[-.45,0,.45]);
 let sign=false;
 for(const {name,geometry} of scene.children){
  if(!['base','masonry','concrete','Bayard Lane signs'].includes(name)&&!name.startsWith('leaves'))continue;
  const p=geometry.attributes.position.array;
  for(let j=0;j<p.length;j+=3){
   const x=p[j],y=p[j+1],z=p[j+2];
   if(x< -459||x> -449||z< -141||z> -110.1||y<.191||y>2.17)continue;
   const across=((z-b)*dx-(x-a)*dz)/d;
   assert(Math.abs(across)>width/2,name+' in Bayard footway at '+[x,z]);
   if(name==='Bayard Lane signs'&&z< -124&&across>width/2&&across<2.96)sign=true
  }
 }
 assert(sign,'Peacock Inn banner belongs on the road side of the walk')
}

// A duplicate brick hall can hide all the entrance geometry while the
// footpaths remain usable. Test the daylight opening in the wall itself
// and count the distinct high corners of the tower in its surveyed slot.
function checkWestCampus(ground,allowed,directory,scene,town){
 // Automatic scenery is assembled after the survey scene. Reserving
 // the four footprints prevents it from obscuring the hand-built fronts.
 const {detailed,buildings}=town.neighborhood;
 for(const id of [141297740,141297741,141253165,141233381]){
  assert(detailed.some(row=>row[0]===id),'Missing campus footprint '+id);
  assert(!buildings.some(b=>b.id===id),'Campus facade obscured by '+id)
 }
 const targets=['Madison Hall','Holder Memorial Tower','Holder Hall',
   'Nassau Presbyterian Church','Maclean House'];
 for(const name of targets){
  const hits=directory.filter(d=>d.name===name);
  assert.equal(hits.length,1,'Campus finder '+name);
  const [x,z]=hits[0].view;
  ground(x,z,'Finder '+name)
 }
 for(const [x,n,s,num,low,high] of [[-253.108,17.16,18.848,5,.157,.96],
   [-208.091,19.319,20.446,3,.157,.667],[-102.411,21.087,22.942,5,.159,1.089],
   [-113.497,24.233,26.086,5,.157,1.089]]){
  for(let i=0;i<num;i++)ground(x,n+(i+.5)*(s-n)/num,'Campus tread '+(i+1),low+(i+1)*(high-low)/num);
  ground(x,s+.717,'Campus landing',high+.002)
 }
 // Trace the approaches at normal walking height, then through each
 // riser and onto the landing. Test either side of the central line.
 for(const [x,n,s,w] of [[-253.108,8.87,19.79,.749],[-208.091,10.36,21.38,.634],
   [-102.411,9.847,26.825,.451],[-113.497,15.54,28.689,.077]]){
  for(const dx of [-w,0,w]){
   let last;
   for(let z=n;z<s;z+=.047){
    const level=ground(x+dx,z,'Campus approach');
    if(last!==undefined)assert(Math.abs(level-last)<.205,'Unexpected riser at '+x+', '+z);
    last=level
   }
  }
 }
 assert(!allowed(-253.108+1.326,18.032),'Missing Madison handrail');
 assert(!allowed(-253.108,20.537),'Madison door collision');
 for(let i=0;i<=60;i++){
  const run=7.37*i/60;
  for(const dx of [-.241,0,.241])ground(-235.013+dx,16.124+run,'Madison ramp',.157+run/12)
 }
 ground(-235.013,24.135,'Madison office landing',.157+7.37/12);
 assert(!allowed(-235.013+.664,18.409),'Missing office handrail');
 assert(!allowed(-102.411+1.749,23.752),'Missing Ionic column');
 assert(!allowed(-208.091,24),'Unsurveyed interior of Holder passage');
 const peaks=new Set();
 const y=2.148;
 for(const {name,geometry} of scene.children){
  if(!['base','coursed stone','brickwork','redbrick','stucco','masonry'].includes(name))continue;
  const p=geometry.attributes.position.array,idx=geometry.index.array;
  for(let i=0;i<p.length;i+=3){
   if(p[i]< -282||p[i]> -150||p[i+2]<17||p[i+2]>34)continue;
   // A previous placeholder at the east gable left two unsupported
   // piers sticking up nearly 7 m above the surveyed roof.
   if(p[i+1]<(p[i]>=-166&&p[i+2]<26?17:23))continue;
   assert(p[i]>=-219&&p[i]<=-209&&p[i+2]>=20&&p[i+2]<=31,'Unexpected campus tower at '+p[i]+', '+p[i+2]);
   if(p[i+1]>41)peaks.add((p[i]< -214?1:0)+(p[i+2]<25.6?2:0))
  }
  for(let i=0;i<idx.length;i+=3){
   const a=3*idx[i],b=3*idx[i+1],c=3*idx[i+2];
   const l=Math.min(p[a],p[b],p[c]),r=Math.max(p[a],p[b],p[c]);
   if(l> -207.496||r< -208.685)continue;
   if(Math.min(p[a+1],p[b+1],p[c+1])>y||Math.max(p[a+1],p[b+1],p[c+1])<y)continue;
   const sx=p[b]-p[a],sy=p[b+1]-p[a+1],tx=p[c]-p[a],ty=p[c+1]-p[a+1];
   const det=sx*ty-sy*tx;
   if(Math.abs(det)<1e-7)continue;
   for(const x of [-208.685,-208.091,-207.496]){
    if(x<l||x>r)continue;
    const s=((x-p[a])*ty-(y-p[a+1])*tx)/det,t=((y-p[a+1])*sx-(x-p[a])*sy)/det;
    if(s<0||t<0||s+t>1)continue;
    const z=p[a+2]+s*(p[b+2]-p[a+2])+t*(p[c+2]-p[a+2]);
    assert(z<20||z>32.25,name+' blocks the Holder arch at '+x+', '+z)
   }
  }
 }
 assert.equal(peaks.size,4,'Holder corner pinnacles');
 console.log('West campus ramp, portico, steps, finder views, tower and daylight opening checked.')
}
