// One photo can constrain the screen projection, not recover depth unaided.
// Observations below refer to the original uncropped KartaView 1280×960 frames.
export function inn(town){
 const frame=(key,pose,height,points)=>({
  key,pose,cameraHeight:height,size:[1280,960],fov:33.17,
  image:'../streets/img/'+key+'.jpg',
  url:'https://kartaview.org/details/'+town.seq[key[0]]+'/'+key.slice(1),
  landmarks:points
 });
 const view=frame('F1514',[-64.6815,-78.096,-.00744,-.00332],1.928,{
  leftFoot:[359,595],rightFoot:[991,609],leftSpring:[355,342],rightSpring:[1007,362],
  crown:[675,291],cornice:[685,214],leftLamp:[328,374],rightLamp:[1031,388]
 });
 const near=frame('F1522',[-63.962,-82.01,-.00349,-.00512],1.845,{
  leftFoot:[243,611],rightFoot:[1016,626],leftSpring:[237,299],rightSpring:[1025,324],
  crown:[635,231],cornice:[643,157],leftLamp:[207,342],rightLamp:[1060,359]
 });
 // Camera roll fitted from the left and right lamps and pier bases.
 view.roll=.02198;near.roll=.02223;
 // Reposition only the forward lens, using the portal width as a common scale.
 // s=284 at z=-66.5. Row fields 1 and 2 keep the original mapped coordinates.
 const anchors=[[1500,280.16],[1507,288.2],[1514,295.5],[1522,299.49],[1535,302.1],[1541,311.45],[1547,319.1],[1552,328.1],[1564,352.8]];
 for(const r of town.photos.F){
  const f=+r[3],j=anchors.findIndex(([id])=>f<=id);
  if(j<=0)continue;
  const [a,x]=anchors[j-1],[b,y]=anchors[j];
  r[0]=+(x+(f-a)/(b-a)*(y-x)).toFixed(3)
 }
 return {view,near,anchors,
  panorama:{date:'2026-06',label:'10 Palmer Sq E',url:'https://www.google.com/maps/@?api=1&map_action=pano&pano=BOWCgRxeTa9TqkgJHivohg&heading=255&pitch=-5&fov=90',
   notes:'Visual check only. Hotel doors on the west, restaurant 23 on the east. Two pedestrian galleries, chain lanterns, inset ramps, bicycle at northeast pier, parking signs, brick and fieldstone transition.'},
  evidence:{approach:['F1500','F1507','F1514','F1522'],passage:['F1541','B1565','B1569','R1568'],north:['F1552','B1574','R1575','R1597','R1614']},
  limits:'Entrances and openings checked against the drive. Hand-fitted dimensions, roof and detail behind vehicles remain estimates. Temporary activity is illustrative.'}
}
