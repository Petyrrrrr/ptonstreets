// Eastern grounds and northern junction of Bayard Lane. Preserve the
// breaks for the Palmer House, Greenholm and Lewis School drives.
const {PI,cos,sin,hypot,atan2}=Math;
const trim=0xeee8da,metal=0x353b3a,ash=0xb3a799;

function edge(h,p,q){
 const dx=q[0]-p[0],dz=q[1]-p[1];
 h.at((p[0]+q[0])/2,(p[1]+q[1])/2,-atan2(dz,dx));
 return hypot(dx,dz)
}

function boundaries(h){
 const {at,xyz,plant,quad,box,solids}=h;
 // The long brick return in mercer-fork.js carries loose ivy. Keep the
 // densest clumps on the estate side of the coping.
 edge(h,[-442.12,-173.211],[-424.132,-37.23]);
 for(let k=0;k<35;k++){
  const u=k*3.842-65.83;
  if(sin(k*1.135)<-.444)continue;
  const [x,,z]=xyz(u,0,-.187);
  plant(x,z,1.609,.845+.236*sin(k*1.313),0x5b7842,7);
  for(let j=-2;j<3;j++){
   const [a,,b]=xyz(u+j*.644,0,.078);
   plant(a,b,1.536+.081*sin(j*2.12),.542,0x708351,5)
  }
 }
 // Fieldstone at the school, with upright uneven slabs along its top.
 // Both the masonry and its collision bounds turn back into each drive.
 function stoneWall(p,q,teeth=true){
  const d=edge(h,p,q),m=d/2;
  const n=Math.ceil(d/.281);
  box(0,.027,0,d,.835,.397,0xb9a991,'masonry',1.171);
  if(teeth)for(let j=0;j<n;j++){
   const u=d*j/n-m,v=u+d/n-.014;
   const y=.994+.139*sin(j*2.471)+.068*cos(j*1.749);
   const lean=.032*sin(j*1.231);
   const a=xyz(u,.816,.193),b=xyz(v,.816,.193);
   const c=xyz(v+lean,y,.187),e=xyz(u+lean+.018,y+.048,.188);
   const tint=[0xa09381,0x998c79,0xae9e87,0xb3a699][j%4];
   quad(a,b,c,e,tint,'masonry',.273,.221,.867);
   quad(e,c,xyz(v+lean,y,-.147),xyz(u+lean+.018,y,-.147),0xbcae9d)
  }
  const dx=q[0]-p[0],dz=q[1]-p[1];
  const segments=Math.max(1,Math.ceil(Math.min(Math.abs(dx),Math.abs(dz))/.367));
  for(let k=0;k<segments;k++){
   const a=p[0]+dx*k/segments,b=p[1]+dz*k/segments;
   const u=a+dx/segments,v=b+dz/segments;
   solids.push([Math.min(a,u)-.193,Math.min(b,v)-.193,Math.max(a,u)+.193,Math.max(b,v)+.193])
  }
 }
 function pier([x,z]){
  at();
  box(x,.014,z,.748,1.534,.762,0xb5a58c,'masonry',1.184);
  box(x,1.532,z,.857,.156,.853,0xb6aa96);
  box(x,1.684,z,.738,.08,.731,0xc8bba4);
  solids.push([x-.387,z-.389,x+.387,z+.389])
 }
 const a=[-458.462,-313.476],b=[-450.743,-252.756],c=[-459.486,-320.838];
 stoneWall(a,b);
 stoneWall(c,[-458.327,-323.08],false);
 stoneWall([-455.751,-312.974],a,false);
 stoneWall(b,[-447.118,-252.613],false);
 for(let p of [a,b,c])pier(p);
 // Shaded, loosely clipped garden boundary south of Greenholm.
 const d=edge(h,[-449.327,-243.789],[-442.931,-183.231]);
 for(let i=0;i<d;i+=1.43){
  if(i>26&&i<32)continue;
  const [x,,z]=xyz(i-d/2,0,-1.126+.381*sin(i*.232));
  plant(x,z,.993+.213*cos(i*.24),1.349,0x70834e,8)
 }
 at()
}

function greenholm(h,frontage){
 const {box,floor,wall,sash,fanlight}=h;
 // A narrow end of the southern house faces Bayard.
 const a=frontage(h,-438.361,-225.004,-1.637);
 a.block(0,0,9.571,20.218,6.709,0xe0d6b8);
 a.gable(0,0,9.571,20.218,6.709,10.146,0xe0d6b8);
 a.ends(0,0,9.571,20.218,6,[1.131,4.287],0x3d4742);
 for(let j of [-1,1])for(let y of [1.223,4.289])a.window(j*2.387,y,1.314,1.737,0,0x3d4742);
 a.window(0,7.163,1.289,1.521);
 a.block(0,-20.043,9.413,9.867,5.797,0xe1d7c5);
 a.gable(0,-20.043,9.413,9.867,5.797,8.021,0xe1d7c5);
 a.ends(0,-20.043,9.413,9.867,3,[.806,3.521]);
 // A second roof appears in the laser grid just beyond the Greenholm
 // turn. The drive curves around its west edge. No separate pin here
 // since a street address has not been established.
 const b=frontage(h,-433.215,-264.362,-1.721);
 b.block(0,0,12.022,13.346,7.798,0xd49479,'redbrick',2.208);
 b.lateral(0,0,12.022,13.346,7.798,11.958,0xdbc2ae,0,0x708678);
 b.ends(0,0,12.022,13.346,3,[1.227,4.943],trim);
 for(let k of [-1,1]){
  b.chimney(k*5.233,-6.699,9.866,12.695,.896);
  for(let j of [1.869,4.389]){
   for(let y of [1.726,4.957])sash(k*j,y,1.087,2.016,.018,{rows:6,shutter:trim})
  }
 }
 b.door(0,1.013,.036,1.43,2.44,metal);
 b.stoop(0,.168,2.304,1.014,5,3.421);
 b.window(0,4.986,1.139,1.936);
 for(let j=-1;j<=1;j++){
  const u=j*3.58;
  // The arched heads project above the slate. Run each barrel back
  // into the slope so its sill remains visible from the road.
  box(u,8.056,-2.118,1.406,1.493,3.892,trim);
  b.window(u,8.247,1.049,1.267,-.173);
  fanlight(u,9.528,-.094,.611,.517,trim,4);
  const p=(t,f)=>h.xyz(u+.714*cos(t),9.516+.628*sin(t),f);
  for(let k=0;k<12;k++){
   const a=k*PI/12,c=a+PI/12;
   h.quad(p(a,-.097),p(c,-.097),p(c,-4.11),p(a,-4.11),0x5d7165)
  }
 }
 // Lower porch projection at the Lewis School. The principal
 // gambrels and rounded bays are in west-landmarks.js.
 const c=frontage(h,-424.001,-299.58,-1.536);
 c.block(0,0,6.727,5.886,6.317,0xecd6a3);
 c.gable(0,0,6.727,5.886,6.317,9.023,0xecd6a3);
 for(let j of [-1,0,1])c.window(j*2.027,4.092,1.068,1.664);
 for(let j of [-1,1])c.window(j*1.992,1.089,1.192,1.816);
 c.door(0,.571,.037,1.262,2.226);
 box(0,.032,1.037,7.167,.538,2.131,ash);
 box(0,3.577,1.036,7.397,.239,2.39,trim);
 h.roof(0,1.036,7.396,2.42,3.815,.693,0x665f56);
 for(let k of [-3.287,-1.363,1.363,3.287])c.column(k,1.912,.558,3.582,.117);
 c.stoop(0,2.094,2.443,.568,2,3.171);
 h.at()
}

// The former Bramwell House footprint is still present in the source
// map and the 2015 grid. The June 2026 view instead opens onto grass.
function northLawns(h,frontage){
 const {at,box,floor,wall,pole,quad,xyz}=h;
 const wood=0xb9a484,blue=0x42668f;
 const d=edge(h,[-474.054,-450.531],[-427.816,-445.302]);
 wall(0,.031,.029,d,1.819,wood,h.boards,d/1.341,1.144);
 box(0,1.801,.019,d,.095,.142,0xd7c09b);
 for(let i=0;i<=15;i++)box(d*(i/15-.5),.024,.057,.116,1.961,.14,0xc8b491);
 at(-460.288,-413.841,-.106);
 floor(0,.027,0,24.997,3.952,0x8c8578,'asphalt',8.243,1.378);
 box(5.948,.021,4.914,18.717,.077,11.283,0x886749,'masonry',2.324);
 // A smaller play area borders the west end of the low brick wing.
 // Its placement and equipment dimensions are estimates.
 for(let k of [-1,1]){
  at(-454.72+k*1.619,-409.273);
  for(let i=0;i<4;i++){
   pole(.894*(i%2?1:-1),.091,.794*(i<2?-1:1),.068,2.218,0xd6ad47,.068,6)
  }
  box(0,.849,0,1.919,.167,1.761,blue);
  if(k>0)h.roof(0,0,2.156,1.899,2.293,.821,blue)
 }
 at();
 box(-454.725,.861,-409.273,1.732,.148,1.082,0xc8a74d);
 quad([-457.258,.969,-409.782],[-457.258,.969,-408.84],
  [-459.477,.127,-408.84],[-459.477,.127,-409.782],0xbc5131);
 // The opposing lot rises under a bank of ivy, leaving the driveway
 // and the narrow sidewalk along US 206 legible.
 const run=edge(h,[-484.891,-376.112],[-496.252,-456.721]);
 for(let j=0;j<12;j++){
  const u=run*(j/12-.5),v=u+run/12;
  const p=(x,z)=>xyz(x,z*.255+.064,-z);
  quad(p(u,0),p(v,0),p(v,5.33),p(u,5.33),0x8b9d62,'grass',1.75,1.27);
  for(let i=0;i<4;i++){
   const [x,,z]=p(u+i*1.643,2.102);
   h.plant(x,z,1.065+.327*cos(i+j),1.186,0x6a8147,6)
  }
 }
 // Low, angled addition at the first house on Hodge Road.
 const home=frontage(h,-512.884,-376.51,-.041);
 home.block(0,0,14.283,9.659,6.117,0xe3dac8,'stucco',2.072);
 home.lateral(0,0,14.283,9.659,6.117,8.412,0xe3d8c8);
 home.ends(0,0,14.283,9.659,3,[.917,3.847]);
 for(let i=-2;i<=2;i++){
  home.window(i*2.722,3.895,1.123,1.512);
  if(i)home.window(i*2.722,.891,1.334,1.773)
 }
 home.door(0,.338,.023,1.413,2.352);
 home.chimney(-5.267,-5.027,7.119,9.356);
 const annex=frontage(h,-500.259,-378.151,.367);
 annex.block(0,0,11.446,7.103,3.28,0xd2c1a1,'stucco',2.076);
 annex.ends(0,0,11.446,7.103,2,[.771]);
 for(let j=-1;j<=1;j++)annex.window(j*3.081,.835,1.911,1.689);
 at()
}

export function bayardGrounds(h,frontage){
 boundaries(h);greenholm(h,frontage);northLawns(h,frontage);
 // The dark crown beside the inn partially conceals the red umbrellas.
 // Keep the central path and the turn at the driveway clear.
 for(let [x,z,H,r] of [[-456.36,-116.874,14.282,.872],
  [-449.637,-49.172,15.731,.654],[-476.852,-299.34,6.628,.738]]){
  h.tree(x,z,H,r);
  h.trunks.push([x,z,H*.018])
 }
 h.at()
}
