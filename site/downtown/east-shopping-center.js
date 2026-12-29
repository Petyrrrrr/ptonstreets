// Princeton Shopping Center (301 N Harrison St), Walgreens, 275 N Harrison St
// (Avalon Princeton on Harrison), the landscaped Walgreens-to-Avalon pedestrian
// paths, and the walkable N Harrison parking lot and 2-acre central courtyard.
// Footprints and road edges follow OpenStreetMap; heights follow the 2015 DVRPC
// LiDAR survey and Street View estimates. See evidence/shopping-center.md.
import {anchor,pave} from './east-houses.js';
import {harrisonFrontage} from './east-harrison-lane.js';
import {pharmacy} from './east-pharmacy.js';
import {westWing,southPavilion} from './east-arcade.js';
import {eastAndNorthWings} from './east-court.js';
import {pncBank,nomadPizza} from './east-harrison-shops.js';
import {avalon275} from './east-avalon.js';
import {mccaffreys} from './east-market.js';
import {courtyard} from './east-green.js';
const {PI,cos,sin,hypot,atan2,ceil,floor:mfloor,min,max,abs}=Math;

const bronze=0x2c3032,iron=0x252a2c;
const asphaltCol=0xa4a19d,walkCol=0xe3dbd0,paverCol=0xd2baa6,curbCol=0xc9c2b7;
const whiteLine=0xf4f1e4,yellowLine=0xe8b93a,adaBlue=0x2a669c;
const walgreensRed=0xa82529;
// East walkable edge of N Harrison St northbound sidewalk (from streets.json):
// straight line from (1153.50, -915) to (1082.75, -1350).
const harrisonEdge=z=>1143.75+.16264*(z+975);
// Common orientation of N Harrison St & Shopping Center west frontage (local +Z
// points west toward N Harrison, local +X points south along the road).
const SC_ANG=-1.409;

export function eastShoppingCenter(h,e,d,insert){
 const sc=makeSigns(h);
 const w=makeWalkHelpers(h,e);

 // 1. Walkable pedestrian paths from N Harrison / Walgreens to 275 N Harrison (Avalon),
 //    plus Walgreens (1327982733) and 275 N Harrison Avalon (1442056593).
 avalonPathsAndDrive(h,e,d,sc,w);
 walgreens(h,e,sc,w);
 avalon275(h,e,d,insert,sc,w);

 // 2. Harrison frontage, parking lot, crossings, lighting, stalls and carts.
 parkingLot(h,e,d,sc,w);

 // 3. Princeton Shopping Center buildings, covered walkways & 2-acre courtyard.
 pncBank(h,e,sc,w);
 southPavilion(h,e,sc,w);
 westWing(h,e,sc,w);
 mccaffreys(h,e,d,sc,w);
 nomadPizza(h,e,sc,w);
 eastAndNorthWings(h,e,sc,w);
 courtyard(h,e,w);

 sc.finish();
 h.at();
}

// Dedicated sign atlas for Shopping Center, Walgreens & Avalon so we never
// crowd the 72-slot Nassau East atlas. Starting with 'Nassau ' opts into the
// polygonOffset + castShadow=false sign pass in build.js.
function makeSigns(h){
 const signs=new Map(),key='Nassau Shopping Center lettering';
 const cols=4,rows=18,W=448,H=128,cellH=112;
 function sign(text,x,y,z,w,height,bg='#1f3c33',ink='#fff8ea',font='700',face='Arial',onFloor=false){
  const id=[text,bg,ink,font,face].join('|');
  if(!signs.has(id))signs.set(id,{n:signs.size,text,bg,ink,font,face});
  const {n}=signs.get(id);
  if(n>=rows*cols)throw Error('Shopping Center sign atlas full');
  const x0=((n%cols)*W+4)/(W*cols),x1=x0+(W-8)/(W*cols);
  const y1=1-(mfloor(n/cols)*H+4)/(rows*H),y0=y1-(H-8)/(rows*H);
  const p=(s,t)=>onFloor?h.xyz(x+s*w,y,z+height*(.5-t)):h.xyz(x+s*w,y+height*t,z);
  h.quad(p(-.5,0),p(.5,0),p(.5,1),p(-.5,1),0xffffff,key,1,1,1,[x0,y0,x1,y0,x1,y1,x0,y1]);
 }
 function finish(){
  if(!signs.size)return;
  h.canvas(key,W*cols,cellH*rows,g=>{
   g.scale(1,cellH/H);
   for(const {n,text,bg,ink,font,face} of signs.values()){
    const x=(n%cols)*W,y=mfloor(n/cols)*H;
    if(bg){g.fillStyle=bg;g.fillRect(x,y,W,H)}
    const lines=text.split('|');
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;
    g.font=font+' '+(lines.length===1?78:48)+'px '+face;
    for(const [i,line] of lines.entries()){
     const base=y+H*.53+(i-(lines.length-1)/2)*52;
     g.fillText(line,x+W/2,base,W-28);
    }
   }
  },'leaf');
 }
 return {sign,finish};
}

// Helpers that emit terrain-following ground meshes AND strictly-interior
// axis-aligned [l,n,r,s] entries in h.walks so every allowed sample on the
// 0.15 m grid in surfaces.mjs is 100% supported by build() geometry.
function makeWalkHelpers(h,e){
 // Draw a continuous paved ribbon along world-space polyline pts (with smooth
 // joint quads) and push strictly-interior overlapping walkable squares.
 function ribbon(pts,width,y=.142,tint=walkCol,key='concrete',walkable=true,inset=.34,trimStart=0){
  const hw=width/2;
  const scale=key==='asphalt'?10.2:key==='masonry'?2.1:1.9;
  h.at();
  for(let i=1;i<pts.length;i++){
   const [x0,z0]=pts[i-1],[x1,z1]=pts[i];
   const dx=x1-x0,dz=z1-z0,len=hypot(dx,dz);
   if(len<.05)continue;
   const nx=-dz/len,nz=dx/len;
   // Extend ends by hw so bends and endpoints have full-width overlapping coverage.
   const ext=hw;
   const start=ext-(i===1?trimStart:0);
   const ax=x0-dx/len*start,az=z0-dz/len*start;
   const bx=x1+dx/len*ext,bz=z1+dz/len*ext;
   e.paving([ax-nx*hw,y,az-nz*hw],[ax+nx*hw,y,az+nz*hw],
            [bx+nx*hw,y,bz+nz*hw],[bx-nx*hw,y,bz-nz*hw],
            tint,key,width/scale,(len+2*ext)/scale);
   if(walkable){
    // Square of half-size r has corner distance r*sqrt(2) <= hw - inset.
    const r=max(.28,(hw-inset)/Math.SQRT2);
    const step=max(.35,r*.95);
    const n=ceil(len/step);
    for(let j=0;j<=n;j++){
     const cx=x0+dx*j/n,cz=z0+dz*j/n;
     h.walks.push([cx-r,cz-r,cx+r,cz+r]);
    }
   }
  }
 }

 // Draw an angled paved rectangle in local frame (X,Z,ang) and push strictly
 // interior walkable slices into h.walks. Local bounds: x in [l,r], z in [n,s].
 function deck(X,Z,ang,l,r,n,s,y=.045,tint=asphaltCol,key='asphalt',walkable=true,inset=.45,sliceH=1.8){
  const {move,point}=anchor(h,X,Z,ang);
  move();
  if(key!==null)pave(e,l,r,n,s,y,tint,key);
  if(!walkable)return;
  // Convert the inset local rectangle to world polygon and slice along world Z.
  const c0=point(l+inset,n+inset),c1=point(r-inset,n+inset);
  const c2=point(r-inset,s-inset),c3=point(l+inset,s-inset);
  const poly=[c0,c1,c2,c3];
  const zMin=min(c0[1],c1[1],c2[1],c3[1]);
  const zMax=max(c0[1],c1[1],c2[1],c3[1]);
  // Intersection of horizontal line z=zc with convex quad.
  function xSpan(zc){
   let lo=Infinity,hi=-Infinity;
   for(let i=0;i<4;i++){
    const [x0,z0]=poly[i],[x1,z1]=poly[(i+1)%4];
    if((z0<=zc&&z1>=zc)||(z1<=zc&&z0>=zc)){
     const t=abs(z1-z0)<1e-9?.5:(zc-z0)/(z1-z0);
     const x=x0+(x1-x0)*t;
     if(x<lo)lo=x;if(x>hi)hi=x;
    }
   }
   return [lo,hi];
  }
  // Shorter slices preserve narrow return walks around oblique corners.
  for(let z=zMin+.15;z<zMax-.15;z+=sliceH){
   const za=z,zb=min(zMax-.1,z+sliceH+.12);
   const [la,ra]=xSpan(za),[lb,rb]=xSpan(zb);
   const xL=max(la,lb)+.12,xR=min(ra,rb)-.12;
   if(xR-xL>.4&&zb-za>.3)h.walks.push([xL,za,xR,zb]);
  }
 }

 // Add a world-space bollard / pedestrian post light.
 function bollard(x,z,hgt=1.05){
  h.at();
  h.pole(x,.13,z,.085,hgt,iron,.08,8);
  h.pole(x,.13+hgt-.16,z,.078,.11,0xfff2cc,.078,8);
  h.pole(x,.13+hgt,z,.092,.05,iron,.06,8);
  h.trunks.push([x,z,.14]);
 }

 // Add a pedestrian street lamp (~4.0m black post with glass lantern).
 function pedLamp(x,z){
  h.at();
  h.pole(x,.13,z,.11,.52,iron,.08,8);
  h.pole(x,.64,z,.055,2.95,iron,.042,8);
  h.pole(x,3.58,z,.09,.12,iron,.14,8);
  h.pole(x,3.70,z,.15,.42,0xffefd0,.20,6);
  h.pole(x,4.12,z,.23,.14,iron,.03,6);
  h.shadow(x,.15,z,1.3,1.3);
  h.trunks.push([x,z,.16]);
 }

 // Tall parking-lot twin-head light pole on concrete pedestal.
 function lotLight(x,z){
  h.at();
  h.pole(x,.05,z,.28,.75,curbCol,.26,10);
  h.pole(x,.80,z,.095,6.8,bronze,.068,8);
  h.box(x,7.55,z,1.55,.11,.12,bronze);
  for(const s of [-1,1]){
   h.box(x+s*.66,7.48,z,.46,.14,.32,bronze);
   h.floor(x+s*.66,7.46,z,.38,.24,0xfff6dc);
  }
  h.trunks.push([x,z,.32]);
 }

 // Painted crosswalk across a drive/aisle (centered at X,Z with stripes along ang).
 function crosswalk(X,Z,ang,span,depth=2.8){
  const {move}=anchor(h,X,Z,ang);
  move();
  const n=max(4,roundEven(span/.95));
  for(let i=0;i<n;i++){
   const u=(i-(n-1)/2)*(span/n);
   h.floor(u,.058,0,.44,depth,whiteLine);
  }
  h.at();
 }

 return {ribbon,deck,bollard,pedLamp,lotLight,crosswalk};
}

function roundEven(v){return Math.max(4,Math.round(v))}

// ============================================================================
// SECTION 1: WALGREENS-TO-275-AVALON PEDESTRIAN PATHS, DRIVE, WALGREENS, AVALON
// ============================================================================
function avalonPathsAndDrive(h,e,d,sc,w){
 // --- A. South landscaped pedestrian path from N Harrison beside Walgreens to 275 N Harrison (Avalon) ---
 // Exact OSM mapped footpath connecting N Harrison east walk (1147,-923) along the
 // south side of Walgreens past the apartments on the south side of 275 N Harrison.
 const southPath=[
  [1146.5,-922.8],[1164,-923.2],[1184,-923.8],[1206,-924.4],[1226,-925.8],
  [1242,-930.5],[1258,-937.8],[1276,-945.8],[1296,-954.2],[1318,-963.0],
  [1340,-971.5],[1358,-977.8]
 ];
 // Wide lawn & landscaped mulch buffer flanking the path (non-walkable scenery).
 w.ribbon(southPath,6.6,.075,0xbad08e,'grass',false);
 // Main concrete footpath (3.0m wide, walkable, y=0.142) + decorative brick paver border.
 w.ribbon(southPath,3.5,.134,paverCol,'masonry',false);
 w.ribbon(southPath,3.0,.142,walkCol,'concrete',true,.32);

 // Cross-connection spur from south path directly across the Avalon entry drive to
 // the residential terrace. The signed lobby is on the west side.
 const terraceSpur=[[1268,-942.5],[1284,-954.5],[1295,-962.0]];
 w.ribbon(terraceSpur,3.8,.142,walkCol,'concrete',true,.34);
 // South connector from N Harrison walk into the Avalon entry drive.
 const entryDrive=[
  [1143.5,-936.8],[1166,-937.8],[1196,-938.5],[1228,-939.2],
  [1246,-941.0],[1268,-949.5],[1296,-960.5],[1330,-974.0],[1355,-985.5]
 ];
 w.ribbon(entryDrive,7.4,.045,asphaltCol,'asphalt',true,.55);
 // Crosswalk where the pedestrian spur crosses the Avalon drive.
 w.crosswalk(1274,-951.8,.39,6.2,2.4);
 // Connector walk between south path (z=-923) and Avalon drive (z=-937) near N Harrison.
 w.ribbon([[1152,-923.0],[1150,-937.0]],3.0,.142,walkCol,'concrete',true,.34);
 // Median crossing at Avalon/Walgreens entrance (z=-936.8) connecting southbound & northbound N Harrison!
 w.ribbon([[1128.5,-936.8],[1146.0,-936.8]],5.4,.045,asphaltCol,'asphalt',true,.38);
 w.crosswalk(1137.5,-936.8,SC_ANG,4.4,9.0);

 // Decorative black aluminum perimeter fence + evergreen/shrub hedge along the
 // south side of the Walgreens-to-275-Avalon path (separating residential lots).
 h.at();
 const fencePts=[
  [1156,-919.6],[1184,-920.3],[1216,-921.2],[1238,-923.4],
  [1260,-932.2],[1286,-943.2],[1314,-954.8],[1344,-966.6],[1362,-973.8]
 ];
 for(let i=1;i<fencePts.length;i++){
  const [x0,z0]=fencePts[i-1],[x1,z1]=fencePts[i];
  const dx=x1-x0,dz=z1-z0,len=hypot(dx,dz),ang=atan2(-dz,dx);
  h.at((x0+x1)/2,(z0+z1)/2,ang);
  // Horizontal rails + posts (clean black iron perimeter fence).
  h.box(0,.28,0,len,.045,.045,iron);
  h.box(0,1.18,0,len,.05,.05,iron);
  const posts=max(2,ceil(len/2.6));
  for(let k=0;k<=posts;k++){
   const u=(k/posts-.5)*len;
   h.box(u,.04,0,.07,1.28,.07,iron);
   if(k<posts){
    for(let p=1;p<=6;p++)h.wall(u+p*(len/posts)/7,.28,.01,.026,.92,iron);
   }
  }
  // Shrubbery & ornamental trees backing the fence.
  const shrubs=ceil(len/2.4);
  for(let s=0;s<shrubs;s++){
   const t=(s+.5)/shrubs;
   const sx=x0+dx*t+(dz/len)*1.15,sz=z0+dz*t-(dx/len)*1.15;
   h.plant(sx,sz,.68,.78,s%2?0x6d8749:0x7f9a58,7);
  }
 }
 // Pedestrian bollard lights & bench pocket along the south path.
 for(const [bx,bz] of [
  [1160,-925.1],[1178,-925.6],[1196,-926.1],[1214,-926.7],[1232,-928.5],
  [1250,-936.1],[1268,-944.0],[1288,-952.5],[1308,-960.8],[1328,-968.8],[1348,-976.5]
 ])w.bollard(bx,bz,1.02);
 // Keep ornamental trees in the verge between the 7.4 m drive and the path.
 // The verge narrows east of Walgreens. See evidence/shopping-center-avalon.md.
 for(const [tx,tz,ht] of [
  [1172,-931.2,7.2],[1202,-931.8,7.8],[1228,-932.5,6.8],[1256,-940,6.5],[1314,-963.4,7.4]
 ]){
  h.tree(tx,tz,ht,.72);
  h.trunks.push([tx,tz,.14]);
 }
 // Rest bench pocket overlooking the landscaped south path.
 h.at(1210,-922.4,0);
 h.floor(0,.144,0,2.8,1.5,paverCol,'masonry',1.5,.8);
 h.models.push(['bench',1210,.145,-922.1,0,iron]);
 h.trunks.push([1210,-922.1,.42]);
 // Finished landscaped garden turnaround at the east end of the Avalon path (near 1355,-977).
 h.at(1356,-977.5,.38);
 h.floor(0,.144,0,4.8,3.6,paverCol,'masonry',2.2,1.6);
 h.models.push(['bench',1357.5,.145,-976.5,.38+PI,iron]);
 h.trunks.push([1357.5,-976.5,.42]);
 for(const [tx,tz,ht] of [[1364,-980,8.4],[1368,-974,7.6],[1362,-970,6.8]]){
  h.tree(tx,tz,ht,.82);
  h.plant(tx-1.5,tz,.65,.85,0x6d8749,7);
 }

 // --- B. North-of-Walgreens pedestrian walkway (N Harrison -> Walgreens doors -> 275 N Harrison west front & SC South) ---
 // Keep the clear sidewalk past the pharmacy entrance and across the pickup exit.
 const northWalgreensPath=[
  [1139.0,-980.5],[1158,-982.0],[1178,-983.0],[1195,-984.5],
  [1201.0,-990.0],[1202.0,-1006.0],[1222,-1006.5],[1245,-1006.5]
 ];
 // End the concrete at the mapped sidewalk. The original west tip
 // extended through the bike lane. Keep its walking samples on asphalt.
 w.ribbon(northWalgreensPath,3.6,.142,walkCol,'concrete',true,.34,5.08);
 // Walkable connection from north Walgreens path south along Walgreens east drive-thru apron
 // to join the Avalon entry drive, forming a complete walkable loop around Walgreens!
 const eastWalgreensLink=[[1201.0,-990.0],[1205,-964.0],[1206,-939.0]];
 w.ribbon(eastWalgreensLink,3.4,.142,walkCol,'concrete',true,.34);
 // Walkable connection north from Walgreens path into the Shopping Center south lot!
 w.ribbon([[1176,-983.0],[1171,-1018.0]],3.6,.142,walkCol,'concrete',true,.34);
 w.ribbon([[1202,-1006.0],[1197,-1026.0]],3.6,.142,walkCol,'concrete',true,.34);

 // Pedestrian post lights along the north-of-Walgreens path (set clear of the walkable centerline).
 for(const [lx,lz] of [[1154,-985.2],[1178,-986.2],[1204.5,-987.5],[1218,-1009.5],[1238,-1009.5]]){
  w.pedLamp(lx,lz);
 }

 h.at();
}

// Walgreens (OSM 1327982733). See the June 2026 Harrison views in the field note.
function walgreens(h,e,sc,w){
 const {floor}=h;
 // West face from (1161.43,-974.38) to (1166.41,-944.80).
 const X=1163.9,Z=-959.6,ang=-1.403;
 // Walkable parking apron on the north side of Walgreens (between Walgreens & SC South drive).
 w.deck(1158.0,-998.0,SC_ANG,-20.5,20.5,-36.0,18.0,.045,asphaltCol,'asphalt',true,.5);
 // The west pickup lane connects to the south service apron.
 w.deck(X,Z,ang,-18.5,19.5,-36.5,10.5,.045,asphaltCol,'asphalt',true,.5);

 // Walgreens parking stalls north of the building (local +Z faces north into lot).
 const {move,point}=anchor(h,1176.3,-976.4,ang-PI/2);
 move();
 // Include the pavement between the north path and the doors in the walk.
 w.deck(1176.3,-976.4,ang-PI/2,-16.5,16.5,-2.5,7.6,.138,walkCol,'concrete',true,.24);
 // Parking stripes across the Walgreens front lot.
 for(let i=-5;i<=5;i++){
  const u=i*2.85;
  floor(u,.056,12.5,.09,5.2,whiteLine);
  floor(u,.056,22.5,.09,5.2,whiteLine);
  if(i===-2||i===-1)floor(u+1.42,.057,12.5,1.2,1.2,adaBlue);
 }
 // Parked cars in Walgreens lot (clear of aisles & walkways).
 for(const [u,zCar,clr] of [[-10.0,12.5,0x3c4b57],[4.2,12.5,0xbec2c4],[-4.2,22.5,0x8a332d],[10.0,22.5,0x2f3539]]){
  const [cx,cz]=point(u,zCar);
  h.models.push(['sedan',cx,.05,cz,ang-PI/2,clr]);
  h.shadow(u,.06,zCar,2.8,5.2);
  h.trunks.push([cx,cz,1.27,ang-PI/2]);
 }

 pharmacy(h,e,sc,X,Z,ang);
 h.at();
}

// ============================================================================
// SECTION 2: NORTH HARRISON STREET AND SHOPPING CENTER PARKING
// ============================================================================
function parkingLot(h,e,d,sc,w){
 const {box,floor,pole}=h;
 // Continuous terrain-following asphalt deck covering the ENTIRE N Harrison side
 // parking lot from Walgreens (z=-980) north to McCaffrey's & North Entrance (z=-1350),
 // anchored parallel to N Harrison (SC_ANG = -1.409).
 // Local frame origin at central lot point (1142.0, -1165.0):
 //   local +X = south (+0.161, +0.987) -> x in [-188 (north, z~-1350) .. +178 (south, z~-989)]
 //   local +Z = west (-0.987, +0.161). The road curb is near v=30.
 const OX=1142.0,OZ=-1165.0;
 const {move,point}=anchor(h,OX,OZ,SC_ANG);

 // Main walkable asphalt field (x: -180..+168, z: -34..+29.5).
 // The parking deck stops under the mapped east sidewalk.
 w.deck(OX,OZ,SC_ANG,-180.0,168.0,-34.0,29.5,.045,asphaltCol,'asphalt',true,.45);

 // Extra north asphalt wrap behind/north of McCaffrey's (local x: -190..-142, z: -60..-26).
 w.deck(OX,OZ,SC_ANG,-188.0,-142.0,-58.0,-26.0,.045,asphaltCol,'asphalt',true,.45);

 // Keep the existing five connections across the lot edge. Two of the
 // walk links cross lawns, so only the three observed drives get paint.
 const connections=[
  [141,13.5,-1025],
  [66,16,-1096.8],
  [-3,15.5,-1168],
  [-130,16.5,-1294],
  [-172,12,null]
 ];
 for(const [u,width,median] of connections){
  w.deck(OX,OZ,SC_ANG,u-width/2,u+width/2,22,37,.045,asphaltCol,'asphalt',true,.35);
  if(median!==null){
   const right=harrisonEdge(median)-2.5;
   w.ribbon([[right-21,median],[right+14,median]],7.2,.045,asphaltCol,'asphalt',true,.38);
  }
  // Retain the same walk mask at the tee. The previous long concrete
  // slab ran through the bike lane and into the northbound traffic lane.
  const side=u-width/2-1.8;
  w.deck(OX,OZ,SC_ANG,side-1.3,side+1.3,22,36.5,.142,walkCol,null,true,.28);
 }
 harrisonFrontage(h,e,sc,OX,OZ,SC_ANG);
 // --- Parking Rows, Curbed Landscaped Islands, Light Poles, Cart Corrals & Parked Cars ---
 // Two main double-loaded parking banks running north-south parallel to N Harrison:
 //   Outer bank centered at local z = +18.0 (stalls z = +12.8..+23.2)
 //   Inner bank centered at local z = -2.0  (stalls z = -7.2..+3.2)
 //   Wide drive aisles at z = +26.5 (perimeter), z = +8.0 (middle), z = -14.0 (storefront fire lane!)
 // Keep the entrance aisles and the space around Nomad clear.
 const banks=[
  // South section (between South entrance +141 and Central entrance -3, wide cross-aisle at +66):
  {x0:10,x1:54,z:18.0},{x0:78,x1:124,z:18.0},
  {x0:10,x1:54,z:-2.0},{x0:78,x1:124,z:-2.0},
  // Between Nomad Pizza and Valley Road.
  {x0:-114,x1:-54,z:18.0},
  {x0:-114,x1:-54,z:-2.0},
  // McCaffrey's front parking bays (between Valley Rd -130 and North entrance -172):
  {x0:-164,x1:-142,z:16.0},
  {x0:-164,x1:-142,z:-4.0}
 ];
 const carColors=[0x35434f,0xc9c6bc,0x7d2f2b,0x272b2e,0x5e6b73,0xe5e3dc,0x374c45,0x8a8377];
 let carIdx=0;
 for(const bk of banks){
  // Trees and lamps reset the drawing frame to the world axes. Restore
  // the parking row before each island and again before the stall paint.
  for(const ex of [bk.x0,bk.x1]){
   move();
   box(ex,.03,bk.z,3.4,.21,10.2,curbCol,'concrete',1.8);
   floor(ex,.245,bk.z,3.0,9.8,0x6e5947,'concrete',1.6,4.0);
   const [ix,iz]=point(ex,bk.z);
   // Register island footprint in solids so POV walks smoothly around curbed islands.
   h.solids.push([ix-4.8,iz-1.8,ix+4.8,iz+1.8]);
   // Shade tree & low shrubs on each island.
   h.tree(...point(ex,bk.z-2.2),7.8,.68);
   h.plant(...point(ex,bk.z+2.6),.58,.72,0x77914e,7);
   // Twin-head parking lot light pole centered on alternating islands.
   w.lotLight(...point(ex,bk.z+.2));
  }
  move();
  // Center divider line + crisp 0.15m white parking stall stripes (raised to y=.068
  // and split into 2 segments per bay so terrain relief never hides any stripe).
  const span=bk.x1-bk.x0-4.2;
  const stalls=mfloor(span/2.85);
  const startX=bk.x0+2.1;
  const divSegs=ceil(span/8);
  for(let s=0;s<divSegs;s++){
   const xa=startX+s*span/divSegs,xb=startX+(s+1)*span/divSegs;
   floor((xa+xb)/2,.068,bk.z,xb-xa,.15,whiteLine);
  }
  for(let i=0;i<=stalls;i++){
   const ux=startX+i*2.85;
   for(const half of [-2.6,2.6])floor(ux,.068,bk.z+half,.14,5.2,whiteLine);
   // Place realistic parked cars in ~28% of stalls (skipping cart corral bays).
   if(i<stalls){
    const corral=(bk.z<0&&(i===mfloor(stalls/2))&&(bk.x0<-40||bk.x0===10));
    if(corral){
     // Tubular steel shopping cart corral with nested red/silver carts!
     const cx=ux+1.425,cz=bk.z-2.6;
     for(const s of [-1,1]){
      box(cx+s*1.05,.05,cz,.06,.98,4.6,0x7c8285);
      for(const y of [.38,.88])box(cx+s*1.05,y,cz,.07,.06,4.6,0x7c8285);
     }
     box(cx,.05,cz+2.28,2.14,.98,.06,0x7c8285);
     // Nested shopping cart silhouettes inside corral.
     for(let c=0;c<4;c++){
      box(cx,.42,cz+1.4-c*.65,.58,.48,.82,0x9fa6aa);
      box(cx,.84,cz+1.78-c*.65,.60,.08,.07,walgreensRed);
     }
     const [wx,wz]=point(cx,cz);
     h.solids.push([wx-2.2,wz-1.1,wx+2.2,wz+1.1]);
    }else if((++carIdx)%4===1||(carIdx%7===0)){
     for(const side of (carIdx%2?[-1]:[1])){
      const sx=ux+1.425,sz=bk.z+side*2.65;
      const [cx,cz]=point(sx,sz);
      const kind=carIdx%5===0?'estate':'sedan';
      const rot=SC_ANG+(side>0?0:PI);
      h.models.push([kind,cx,.05,cz,rot,carColors[carIdx%carColors.length]]);
      h.shadow(sx,.058,sz,2.6,4.9);
      h.trunks.push([cx,cz,1.27,rot]);
     }
    }
   }
  }
 }

 // Storefront fire-lane yellow stripe & zebra crosswalks linking parking banks to West Wing & McCaffrey's!
 move();
 floor(-6,.056,-25.2,300.0,.18,yellowLine);
 for(const cx of [-130,-84,-34,-3,34,66,92,141]){
  const [wx,wz]=point(cx,-19.2);
  w.crosswalk(wx,wz,SC_ANG+PI/2,10.5,2.6);
 }
 // crosswalk() also returns to the world axes.
 move();
 for(const [ax,az] of [[52,-2.0],[-48,-2.0],[-124,-4.0]]){
  floor(ax,.057,az,2.2,4.6,adaBlue);
  floor(ax,.058,az,.9,.9,whiteLine);
 }
 h.at();
}
