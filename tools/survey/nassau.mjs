// Stationing along the existing rectified street axis. Values in metres are
// visual estimates from the local OSM junctions and the cited drive sequences.
export function nassau(town){
 const shot=(k,n)=>'https://kartaview.org/details/'+town.seq[k]+'/'+n;
 const approaches=[
  // B1401 sees the Graduate corner clearly. W625 is the Bank Street
  // signal further west. Only the Chambers mouth is striped at this corner.
  {name:'Chambers St',x:-243.65,opening:9.5,signal:false,source:[shot('F',1385),shot('B',1401),shot('B',1403),shot('B',1404)]},
  {name:'John St Alley',x:-177.49,opening:4.5,source:[shot('F',1398),shot('B',1415),shot('B',1416),shot('W',615)]},
  {name:'Palmer Sq W',x:-121,opening:8.4,exit:true,source:[shot('F',1412),shot('B',1431)]},
  {name:'Palmer Sq E',x:-95,opening:8.75,entry:true,source:[shot('F',1415),shot('F',1420),shot('F',1435)]},
  {name:'Witherspoon St',x:0,opening:10.6,signal:true,source:[shot('E',30),shot('E',31),shot('E',32),shot('W',602),shot('W',603),shot('W',604)]}
 ];
 const view={pose:[-134.6,.388,-1.543,-.005],cameraHeight:1.925,fov:33.35,size:[1280,960],image:'../streets/img/F1415.jpg',url:shot('F',1415)};
 // Camera clocks differ by lens. Fit the forward shots to the two marked
 // crossings and the turning point, retaining original GPS in fields 1,2.
 const knots=[[1385,-230],[1388,-219],[1398,-190],[1405,-167],[1412,-145],[1415,view.pose[0]],[1420,-115],[1421,-113.78]];
 for(const r of town.photos.F){
  const frame=+r[3],j=knots.findIndex(([n])=>n>=frame);
  if(j<0)continue;
  const [n,x]=knots[j],[m,u]=knots[j?j-1:0];
  r[0]=+(284+(j?u+(x-u)*(frame-m)/(n-m):x)).toFixed(2);
 }
 // The July forward sequence starts east of Chambers. Use available older
 // eastbound captures for that approach, with the original date and link.
 for(const [n,x] of [[15,-284],[16,-270],[17,-253],[18,-237]]){
  const row=town.photos.E.find(r=>+r[3]===n);
  if(row)town.photos.F.push([x+284,...row.slice(1),'E']);
 }
 town.photos.F.sort((a,b)=>a[0]-b[0]);
 return {view,approaches,source:'KartaView, July 2024 and January 2020. Interpretive model for the walk. Signs, counts, markings and vehicle positions represent the reference scenes, not current traffic guidance.',knots,
  evidence:{center:[shot('F',1388),shot('F',1398),shot('F',1405),shot('W',614)],crossing:[shot('F',1415),shot('F',1420),shot('E',24),shot('W',609)],east:[shot('W',606),shot('E',28),shot('E',31),shot('E',34)]},
  curb:8.5,throughLanes:{east:1,west:1},crossings:[-127.28,-88.42,-8.64,8.5,108.7],
  // Each pocket has a painted separator between the turning and through lanes.
  pockets:[[-291,-253,-264],[-207,-184,-191],[-139.7,-102.4,-107.37],[-66,-11.1,-25.8]],
  paintIslands:[[-232,-203,-1],[-174,-139,1],[-103,-78,1]],
  // North- and south-side stall rows stop before intersections and bus bays.
  parking:[[-291,-268,-1],[-231.5,-184,-1],[-171,-133,-1],[-66.2,-14.2,-1],[14,66,-1],[-287,-258,1],[-231,-144,1],[-73,-27,1],[15,67,1]],
  lamps:[[-278,-253,-222,-196,-169,-142,-104.25,-85.05,-58,-12,17,42],[-283,-256,-235,-207,-181,-155,-117,-91.7,-69,-46,-24,13,37]],
  // F1415, F1435 and F1437 place the waiting shelter between the
  // curved banner mast and the lower globe with a flower basket.
  coach:[-113.04,7.035,13.55],shelter:[-78.45,-10.11],shelterLamp:[-74.57,-9.45],
  pedestrianMarker:[-91.41,1.164]};
}
