// Harris Road. The two public ways stop on opposite sides of the tree
// strip. Keep both ends, the existing path scenery and all walk limits.
// See harris-x-01…06. Curb offsets, fence gaps and shoulder widths are
// inferred from the references, not surveyed dimensions.
import {overhead} from './approaches.js';
import {fence,wireMesh} from './east-parks.js';
import {parked} from './nassau-furniture.js';

const {PI,atan2,hypot,cos,sin}=Math;

// m = -z (north), d positive on the house side of the playing field.
function alignment(roads){
 const south=roads.find(r=>r.id===11647885).path;
 const north=roads.find(r=>r.id===312866450).path;
 const basis=m=>{
  const way=m>1127?north:south;
  let i=1;
  while(i+1<way.length&&m> -way[i][1])i++;
  const [x,z]=way[i-1],[u,v]=way[i];
  return [x,-z,(u-x)/(z-v)]
 };
 function point(m,d=0){
  const [x,a,k]=basis(m);
  return [x+(m-a)*k+d*hypot(1,k),-m]
 }
 return {point,yaw:m=>atan2(-basis(m)[2],1)}
}

// Two concrete walks to Henry. Beyond the crossing and around the
// separate northern arm the straight walks become lawn. At the junctions
// a single terrain polygon can include both a corner and a long return.
export function harrisPaths({walk,grass}){
 const keep=[],turf=grass.slice();
 const cut=(ring,m,north)=>{
  const out=[];
  for(let i=0;i<ring.length;i++){
   const [x,z]=ring[(i+ring.length-1)%ring.length],[u,v]=ring[i];
   if((z+m)*(v+m)<0)out.push([x+(u-x)*(-m-z)/(v-z),-m]);
   if(north?v<=-m:v>=-m)out.push(ring[i])
  }
  return out
 };
 for(const rings of walk){
  const [ring]=rings;
  if(rings.length!==1||!ring.every(([x,z])=>x>255&&x<303.1&&z< -927&&z> -1335)){
   keep.push(rings);continue
  }
  // Only split the straight neck of each crossroad, never a ramp.
  const corner=ring.some(([,z])=>z> -930.8||z< -1328.64);
  const neck=corner?cut(cut(ring,930.8,true),1328.64,false):ring;
  const local=([x,z])=>Math.abs(x-(z< -1127?278.24-(z+1144.8)*.03222:269.33-(z+932.28)*.04124))<5.39;
  if(neck.length<3||!neck.every(local)){keep.push(rings);continue}
  turf.push([neck]);
  if(corner){
   for(const pts of [cut(ring,930.8,false),cut(ring,1328.64,true)])if(pts.length>=3)keep.push([pts])
  }
 }
 return {walk:keep,grass:turf}
}

// A narrow road with a gravel shoulder west and a grass edge east. Ramp
// the surfaces up over the old curb, retaining the existing support mesh.
function shoulders(g,{point}){
 const pt=(m,d,y)=>{const [x,z]=point(m,d);return [x,y,z]};
 const strip=(m,n,a,b,c,d,y,h,tint,key)=>{
  g.quad(pt(m,a,y),pt(m,b,h),pt(n,d,h),pt(n,c,y),tint,key,Math.abs(a-b)/2,(n-m)/2)
 };
 const gravel='Shopping garden gravel';
 const samples=[[1144.9,2.87,4.51],[1148.2,2.48,5.21],[1158,2.39,5.29],
  [1171,2.287,5.04],[1205,2.341,4.44],[1231,2.284,3.89],[1256,2.362,4.11],
  [1277,2.408,4.83],[1308,2.482,5.28],[1320.7,2.542,4.56],[1327.2,3.373,3.68]];
 for(let j=1;j<samples.length;j++){
  const [a,w,k]=samples[j-1],[b,u,l]=samples[j],steps=Math.ceil((b-a)/4.5);
  const section=i=>{
   const f=i/steps;
   return [a+f*(b-a),w+f*(u-w)+.041*sin((a+(b-a)*f)*.71),k+f*(l-k)]
  };
  for(let i=1;i<=steps;i++){
   const [m,v,c]=section(i-1),[n,r,d]=section(i);
   strip(m,n,-3.47,-v,-3.47,-r,.167,.014,0xc2c3bf,gravel);
   strip(m,n,-c,-3.47,-d,-3.47,.167,.167,0xc2c3bf,gravel);
   strip(m,n,v,3.49,r,3.49,.013,.159,0xdbdbb3,'grass')
  }
 }
 // The dark path already crosses the tree strip. Bridge the two short
 // concrete lips only, keeping the middle outside the public route.
 for(const [m,s] of [[1109.54,1],[1144.8,-1]]){
  const a=m+1.56*s,b=m+3.34*s,c=m+5.309*s;
  const pair=(u,v,lu,lv,y,h)=>{
   g.quad(pt(u,-lu,y),pt(u,lu,y),pt(v,lv,h),pt(v,-lv,h),0x8b8b86,'asphalt',.461,.536)
  };
  pair(a,b,1.46,.999,.021,.169);pair(b,c,.999,.95,.169,.169);
  pair(c,m+6.19*s,.95,.854,.169,.045)
 }
 // Short drive cuts over the grass margin. Keep the nearest section of
 // the lane clear. Private driveways are scenery.
 for(const [m,w,side] of [[956.5,3.255,-1],[1062.45,3.306,1],[1083.13,4.283,-1],
    [1106.78,4.49,-1],[1106.32,3.944,1],[1162.8,3.846,1],[1181.53,3.74,1],[1290.8,3.808,1]]){
  const d=side*(m>1140?2.254:3.2);
  strip(m-w*.5-.42,m+w*.5+.42,d,3.5*side,d,3.5*side,.019,.181,0xa6a69e,'asphalt');
  strip(m-w*.5-.42,m+w*.5+.42,3.5*side,5.31*side,3.5*side,5.31*side,.181,.176,0xaeaea7,'asphalt');
  strip(m-w*.5,m+w*.5,5.31*side,7.277*side,5.31*side,7.277*side,.176,.052,0xaeaea7,'asphalt')
 }
}

// One-sided stop legends on metal octagons. Replace the original two at
// Henry at their measured post coordinates so roadside() skips duplicates.
function stop(g,x,z,t){
 g.at(x,z,t);
 g.pole(0,.098,0,.036,2.655,0x757b76,.035,7);
 const rim=j=>g.xyz(.393*cos((j+.5)*PI/4),2.38+.393*sin((j+.5)*PI/4),.046);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.38,.046),rim(i+2),rim(i+1),rim(i),0x868e88);
 g.wall(0,1.988,.061,.784,.784,0xfffdf2,'Mount Lucas stop face');
 g.trunks.push([x,z,.064]);g.at()
}

function paintHarris(g,p,{point,yaw},paint,mark){
 const crossings=paint.crossings.filter(([x,z,t,w,style,id])=>{
  if(id!==8942963449&&id!==8949928735)return true;
  for(let i=-3;i<=3;i++){
   const d=i*(w-.153)/7;
   const at=a=>[x+a*cos(t)-d*sin(t),z+a*sin(t)+d*cos(t)];
   mark(at(-1.125),at(1.125),.497,p.white,.026)
  }
  return false
 });
 // Franklin and the north approach to Henry have short, faded yellow
 // pairs. Retain the mapped Henry bars and Valley's existing stop line.
 mark(point(733.789,.089),point(733.789,-3.31),.339,p.white,.027);
 for(const [a,b] of [[734.02,746.617],[932.808,942.16]]){
  for(const d of [-.112,.112])mark(point(a,d),point(b,d),.095,0xe2b34c,.027)
 }
 const blvd=g.canvas('Harris BLVD',512,512,c=>{
  c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';
  c.font='bold 464px Arial';c.fillText('BLVD',256,272,461)
 },'leaf');
 p.sharrow(...point(1091.241,-1.675),-1,yaw(1091)+PI);
 g.at(...point(1094.466,-1.675),yaw(1094)+PI);
 g.floor(0,.03,0,1.43,1.929,0xd9d7ca,blvd);
 g.at();
 for(const [x,z,t,,,id] of paint.stops){
  if(id===9405171130||id===9405171131)stop(g,x,z,atan2(-cos(t),-sin(t)))
 }
 stop(g,...point(733.875,-3.819),yaw(734)+PI);
 stop(g,...point(932.701,3.787),yaw(933)+PI);
 stop(g,...point(1328.651,3.842),yaw(1328));
 return {...paint,crossings}
}

function signs(g,p,{point,yaw}){
 const arrow=p.plate('Harris bicycle wayfinding',340,180,c=>{
  c.fillStyle='#227058';c.fillRect(0,0,340,180);
  c.lineWidth=6;c.strokeStyle='#f4f5ed';c.strokeRect(7,7,326,166);
  for(const x of [59,161]){c.beginPath();c.arc(x,109,29,0,2*PI);c.stroke()}
  for(const pts of [[[59,109],[110,109],[142,67],[91,66],[59,109]],
     [[110,109],[83,52]],[[69,52],[96,52]],[[161,109],[133,42],[158,42]]]){
   c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);c.stroke()
  }
  c.lineWidth=13;c.beginPath();c.moveTo(214,92);c.lineTo(302,92);
  c.moveTo(268,57);c.lineTo(303,92);c.lineTo(268,127);c.stroke()
 });
 p.standard(...point(1324.2,3.771),yaw(1324),arrow,.718,.381,1.998);
 // The diamond stands on the east lawn above Henry. Reuse the artwork
 // that roadside() supplies for the other no-outlet signs.
 const [x,z]=point(930.712,4.14);
 g.at(x,z,yaw(931));
 g.pole(0,.078,0,.039,2.51,0x456255,.036,7);
 g.wall(0,1.873,.053,.973,.973,0xffffff,'Nassau no outlet');
 const q=(a,b)=>g.xyz(a,2.36+b,.044);
 g.quad(q(-.469,0),q(0,.469),q(.469,0),q(0,-.469),0x92948e);
 g.trunks.push([x,z,.06]);
 // A reflector and small green cycle plate flank each end of the path.
 // The northern plate is visible under the diamond from 115 Harris.
 for(const [m,side] of [[1114.2,1],[1140.2,-1]]){
  const [x,z]=point(m,-1.568);
  g.at(x,z,yaw(m)+(side<0?PI:0));
  g.pole(0,.065,0,.034,1.668,0x636961,.029,8);
  const q=(a,b)=>g.xyz(a,1.503+b,.051);
  g.quad(q(-.348,0),q(0,.348),q(.348,0),q(0,-.348),0xd89918);
  for(const i of [-1,0,1])for(const j of [-1,0,1]){
   g.wall(i*.106,1.465+j*.106,.059,.075,.075,0xffe791)
  }
  if(side<0){
   g.box(0,.711,.049,.433,.38,.041,0x1a644c);
   g.wall(0,.744,.075,.383,.312,0x26825d);
   for(const d of [-.077,.077]){
    for(let i=0;i<8;i++){
     const a=PI*i/4;
     g.wall(d+.046*cos(a),.87+.046*sin(a),.077,.027,.026,0xeeeedd)
    }
   }
   g.wall(0,.911,.078,.172,.027,0xe6e6da)
  }
  g.trunks.push([x,z,.066])
 }
 // The fine print is unreadable in the moving view. Keep just the panel
 // colors and a two-hour legend where the larger type is visible.
 const parking=p.plate('Harris restriction',202,339,c=>{
  c.fillStyle='#f6f6ef';c.fillRect(0,0,202,339);
  for(const [a,col] of [[8,'#af4643'],[165,'#367258']]){
   c.strokeStyle=col;c.lineWidth=5;c.strokeRect(7,a,188,153);
   for(const y of [82,106,129]){c.fillStyle=col;c.fillRect(32,y+a,137,8)}
   p.print(c,a===8?'NO':'2 HR',101,a+47,138,43,col)
  }
 });
 for(const m of [764.24,862.42,957.43,1081.17]){
  p.standard(...point(m,3.876),yaw(m)-.243,parking,.338,.564,1.812)
 }
 g.streetAsset('hydrant',...point(730.938,-3.93),yaw(731),.213);
 g.streetAsset('hydrant',...point(917.352,-3.908),yaw(917),.213);
 g.at()
}

function field(g,{point,yaw}){
 wireMesh(g);
 // Tie to Valley's existing corner return, just inside the grounds.
 fence(g,[[279.05,-1315.8128],point(1308,-6.275),point(1281,-7.54),
  point(1252,-8.471),point(1224,-8.78),point(1181,-8.63),point(1152,-8.771)],1.092);
 // Low silver seating faces into the field. Keep the sightline open to
 // the brick school across the lawn at 135 Harris.
 for(const [m,d,rows] of [[1301,-7.682,2],[1291,-8.535,2]]){
  g.at(...point(m,d),yaw(m)-PI/2);
  for(let i=0;i<rows;i++){
   const h=.639-i*.271;
   g.box(0,h,i*.836,4.26,.072,.381,0xa7aaa3);
   g.box(0,h+.153,i*.836-.171,4.26,.216,.062,0x858e89);
   for(const x of [-1.712,-.587,.587,1.712]){
    g.box(x,.03,i*.836,.086,h,.163,0x606362)
   }
  }
 }
 for(const [m,d] of [[1158,-6.558],[1206,-7.001],[1252.9,-5.762],[1277,-6.01]]){
  g.at();g.tree(...point(m,d),4.33+.417*sin(m),.652,0x8da146)
 }
 // A white fence and hedge face the field at the north end.
 const [u,v]=point(1297.8,5.662);
 g.at(u,v,yaw(1297)+PI/2);
 for(const y of [.328,.754])g.box(8.35,y,0,16.7,.073,.094,0xd9d6c5);
 for(let i=0;i<=91;i++){
  const post=i%13===0;
  g.box(i*16.7/91,post?.034:.117,0,post?.136:.107,post?1.121:.861,post?.128:.053,0xf0eee1)
 }
 g.at();
 for(let m=1298;m<=1315;m+=1.122)g.plant(...point(m,6.24),.684,.759,0x5d7b41,6);
 // Approximate fieldstones and two mailboxes facing the shoulder.
 for(const m of [1316.4,1318.13,1319.02,1321.51,1323.24]){
  g.at(...point(m,3.984),m*.792);
  g.pole(0,.115,0,.234,.251+.066*cos(m),0x948d79,.167,6);
  g.trunks.push([...point(m,3.984),.206])
 }
 for(const m of [1166.35,1192.42,1296.9]){
  g.at(...point(m,3.794),yaw(m)-PI/2);
  g.box(0,.13,0,.103,.979,.103,0x938374);
  g.box(0,1.054,.083,.272,.246,.434,0x464d4a);
  g.box(-.144,1.183,.072,.018,.045,.232,0xb44431);
  g.trunks.push([...point(m,3.794),.108])
 }
 g.at()
}

function verges(g,p,{point,yaw}){
 const poles=[735.26,762.98,794.75,829.84,864.02,901.71,940.79,973.74,1009.67,1041.9,
  1076.72,1102.29,1149.255,1176.39,1211.46,1245.21,1277.18,1307.71,1326.67];
 overhead(g,p,poles.map((m,i)=>[...point(m,3.895),9.025+.294*cos(m*.52),i===6||i===17]));
 g.at();
 for(const [m,d,h,w] of [[746.631,3.892,11.27,.84],[759.76,-3.912,12.27,.878],
  [775.46,3.942,14.12,.796],[801.5,-3.889,12.65,.838],[827.3,3.946,11.72,.834],
  [846,-3.94,11.71,.859],[875.78,-3.949,11.29,.849],[908.66,3.911,14.22,.862],
  [1091,-4.411,15.62,.966],[1117.3,-4.44,14.73,.845],[1121.42,3.428,11.49,.93],
  [1131.08,-3.875,12.87,.946],[1136.2,4.77,10.3,.816],[1296,-6.117,16.83,.887]]){
  g.tree(...point(m,d),h,w,0x809c63);
  if(m<1110)g.trunks.push([...point(m,d),h*.018])
 }
 for(const [a,b,d] of [[743.1,754.4,5.89],[930.72,949.1,-5.756],
  [1053,1076.24,-5.807],[1113.5,1138.6,-4.66],[1116.3,1137.2,4.83]]){
  for(let m=a;m<b;m+=1.29)g.plant(...point(m,d),.63+.28*cos(m),.961,0x668740,7)
 }
 // Occupancy is illustrative. Leave the unmarked narrow lane north of
 // the path free of the vehicles seen during the 2026 works.
 for(const m of [770.24,781.87,837.73,848.6,1088.07,1096.51]){
  parked(g,p,...point(m,2.37),yaw(m));g.at()
 }
}

export function harrisReview(g,p,paint,mark){
 const axis=alignment(g.town.network.roads);
 g.at();
 shoulders(g,axis);
 const result=paintHarris(g,p,axis,paint,mark);
 signs(g,p,axis);
 field(g,axis);
 verges(g,p,axis);
 g.at();
 return result
}
