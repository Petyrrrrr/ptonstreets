// Ewing Street north of Franklin. Distances in metres from the junction,
// positive offsets to a northbound walker's right. The original pavement,
// centreline, ground height and walking limits stay in place.
import {overhead} from './approaches.js';

function corridor(roads,north=false){
 const road=id=>roads.find(r=>r.id===id).path;
 // Restart at the shared North Harrison node after the two short branches.
 const path=north?[...road(48787153),...road(365779147).slice(1),...road(630413850).slice(1)]
  :[...road(586098993).toReversed(),...road(11648137).toReversed().slice(1)];
 const legs=[];
 let start=0;
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i];
  const len=Math.hypot(u-x,v-z),dx=(u-x)/len,dz=(v-z)/len;
  legs.push({x,z,dx,dz,start,end:start+len});
  start+=len
 }
 function at(s,d){
  const {x,z,dx,dz,start}=legs.find(r=>r.end>=s);
  return [x+(s-start)*dx-d*dz,z+(s-start)*dz+d*dx]
 }
 // Offset both connected legs to the same mitre at each turn. Beyond
 // Harrison there are several tight bends before and after Mount Lucas.
 function edge(s,d){
  if(!north)return at(s,d);
  const i=legs.findIndex(r=>r.end>=s),a=legs[i],t=(s-a.start)/(a.end-a.start);
  function normal(b){
   const k=d/(1+a.dx*b.dx+a.dz*b.dz);
   return [-k*(a.dz+b.dz),k*(a.dx+b.dx)]
  }
  const left=normal(legs[i-1]||a),right=normal(legs[i+1]||a);
  return at(s,0).map((x,j)=>x+left[j]*(1-t)+right[j]*t)
 }
 return {at,edge,legs,north}
}

// June 2026. The walk runs on the east up to the zebra at Guyot,
// then on the west. Keep both ends of each pedestrian crossing and
// every modelled garden path / side drive open across the grass strip.
function margins(g,{edge,legs,north}){
 function strip(a,b,left,right,material,tint,y=.163){
  const vertex=(s,d)=>{const [x,z]=edge(s,d);return [x,y,z]};
  for(const {start,end} of legs){
   const lo=Math.max(a,start),hi=Math.min(b,end);
   if(hi<=lo)continue;
   const corners=[vertex(lo,left),vertex(lo,right),vertex(hi,right),vertex(hi,left)];
   const size=material==='grass'?9.45:material==='asphalt'?10:1.8;
   g.quad(...corners,tint,material,1,1,1,corners.flatMap(([x,,z])=>[x/size,-z/size]))
  }
 }
 function verge(a,b,side,paths,drives){
  const [l,r]=north?(side<0?[-6.43,-4.57]:[4.57,6.43])
   :(side<0?[-5.304,-3.647]:[3.647,5.304]);
  const grass=(lo,hi)=>strip(lo,hi,l,r,'grass',0xe0e5bf);
  const gaps=[...paths.map(s=>[s,.56]),...drives.map(s=>Array.isArray(s)?s:[s,1.34])];
  for(const [s,w] of gaps.sort(([u],[v])=>u-v)){
   grass(a,s-w);
   if(w>1)strip(s-w,s+w,l,r,'asphalt',0xccc9c1);
   else strip(s-w,s+w,l,r,'concrete',0xe1d9cb);
   a=s+w
  }
  grass(a,b)
 }
 if(north){
  // Jun 2026. A single asphalt path through the trees on the east.
  // Leave the drive aprons and the pedestrian ramps at both ends open.
  verge(5.9,280.4,-1,[42.03,97.14,125.9,153.09,186.51,230.19],
   [[65.35,1.9],90.7,150.26,180.75]);
  verge(5.9,280.4,1,[42.42,91.41],[[57.57,2.38],[187.58,2.34]]);
  for(const [a,b] of [[5.9,55.19],[59.95,185.24],[189.92,280.4]])
   strip(a,b,5.21,6.43,'asphalt',0x878786,.168);
  // No through sidewalks after the light. Leave a gap for Laurel.
  verge(308.1,404,-1,[334.31,384.07],[374.43]);
  verge(421,543.7,-1,[465.57,487.69,520.14],[479.65]);
  verge(308.1,543.7,1,[367.95,424.24,471.87],[]);
  return
 }
 // Path abscissae from the generated entrance and drive ends, not a
 // survey of individual lots. The breaks at Henry and Guyot are wider.
 verge(10.2,199,-1,[40.5,185],[]);
 verge(214.8,405.5,-1,[249.3,267.8,283.7,303,321.6,341.6,359.8,378.4],
  [256.03,260.96,277.05,315.84,334.78,366.68]);
 verge(408.8,625.7,1,[438.4,457.8,475.4,499.2,524.5,546.7,567.4,590.3],
  [432.04,479.23,507.57,530.2,552.21,583.7]);
 // From Valley to the split, only the west sidewalk continues. At
 // Hillside the paving reaches the curb. Preserve existing corner aprons.
 for(const [a,b] of [[643.8,728.9],[743.4,830.9]])
  strip(a,b,-5.304,-3.647,'concrete',0xf3eee3);
 verge(643.8,830.9,1,[671.29,685.13,736.57,767.43,782.92,809.66],
  [664.79,723.02,729.365,760.41,801.53]);
 verge(848.35,1193.82,1,[877.51,900.78,929.96,978.28,1002.84,1019.54,1037.99,1055.95,
  1077.13,1091.61,1127.69,1163.5],[884.51,891.96,937.865,987.62,1006.37,1025.7,1044.56,
  1060.56,1084.28,1113.43,1166.19]);
 // Red tactile panel at the west landing of Guyot's crossing.
 strip(406.38,408.04,-4.26,-3.69,'base',0xae6352,.165)
}

// Weathered board runs behind the lawns south of Henry. Section lengths
// are estimates between the mapped entrances, with a clear return at each.
function fence(g,at,a,b){
 const n=Math.ceil((b-a)/2.34);
 for(let i=0;i<n;i++){
  const s=a+(b-a)*i/n,t=a+(b-a)*(i+1)/n;
  const [x,z]=at(s,-7.48),[u,v]=at(t,-7.48),w=Math.hypot(u-x,v-z);
  g.at(x,z,-Math.atan2(v-z,u-x));
  g.box(w/2,-.09,0,w,1.64,.082,i%4===0?0x8b8275:0x908677);
  g.box(w/2,1.544,0,w,.058,.112,0xaca494);
  g.box(0,-.1,0,.114,1.774,.14,0x766e60);
  for(let j=1;j<13;j++)g.box(w*j/13,.015,0,.013,1.53,.089,0x756c5f)
 }
 g.at()
}

// A live tree projects into the road at each of two flare-outs south
// of Hillside. Keep the marker, lip, tree and its collision together.
// Offsets below are in the local frame of the mapped carriageway.
function roadsideTree(g,p,at,s,d,entry,board,h){
 const vertex=(u,r,y)=>{const [x,z]=at(s+u,r);return [x,y,z]};
 const curve=[[-2.9,3.53],[-1.7,d+.12],[-.9,d-.23],[0,d-.36],
  [2.24,d-.42],[3.52,d-.29],[4.76,d+.09],[5.97,3.53]];
 for(let i=1;i<curve.length;i++){
  const [a,l]=curve[i-1],[b,r]=curve[i];
  const top=(u,v)=>vertex(u,v,.171);
  g.quad(top(a,l+.133),top(a,3.71),top(b,3.71),top(b,r+.133),
   0xe0e5bf,'grass',.12,(b-a)/9.45);
  g.quad(top(a,l),top(a,l+.133),top(b,r+.133),top(b,r),0xc9c2b4);
  g.quad(vertex(a,l,-.06),vertex(b,r,-.06),top(b,r),top(a,l),0xa9a293)
 }
 // Return each generated front path to the new lip upstream of its post.
 const outer=u=>vertex(entry-s+u,5.304,.175);
 const inner=i=>vertex(curve[i][0],curve[i][1]+.133,.175);
 g.quad(inner(1),outer(-.56),outer(.56),inner(2),0xe1d9cb,'concrete',1,1.1);
 const [x,z]=at(s+1.75,d+1.05),radius=.42;
 g.at();
 g.pole(x,.08,z,radius,h*.63,0x5a4c40,.246,10);
 g.trunks.push([x,z,radius]);
 // Local, deterministic branch and leaf groups leave other street seeds alone.
 for(let i=0;i<6;i++){
  const a=i*2.4+s,dx=Math.cos(a),dz=Math.sin(a);
  const base=[x,3.35+.49*i,z],joint=[x+dx*2.53,h*.46+.23*i,z+dz*2.53];
  p.tube(base,joint,.163,0x5d4e41,7);
  p.tube(joint,[x+dx*4.15,h*.714,z+dz*4.15],.096,0x685443,6)
 }
 for(let i=0;i<30;i++){
  const a=i*2.39996+s,r=h*(.1+.133*Math.cos(i*1.38));
  const u=x+Math.cos(a)*r,v=z+Math.sin(a)*r,y=h*(.696+.115*Math.sin(i*.98));
  const dx=Math.cos(i*2.2)*h*.254,dz=Math.sin(i*2.2)*h*.254;
  const corner=(k,t)=>[u+dx*k-.23*dz*t,y+h*.22*t,v+dz*k+.23*dx*t];
  g.quad(corner(-1,-1),corner(1,-1),corner(1,1),corner(-1,1),
   i%2?0x99ad77:0xb3b78a,'leaves'+i%4,1,1,.65)
 }
 p.standard(...at(s,d),.145,board,.328,.911,.547)
}

function hillsides(g,p,line,mark){
 const {at}=line;
 const board=p.plate('Ewing curb marker',96,272,(c,w,h)=>{
  c.fillStyle='#ffca27';c.fillRect(0,0,w,h);
  c.fillStyle='#262927';
  for(let y=-88;y<h+w;y+=75){
   c.beginPath();c.moveTo(0,y);c.lineTo(w,y-w);
   c.lineTo(w,y-w+37);c.lineTo(0,y+37);c.closePath();c.fill()
  }
 });
 roadsideTree(g,p,at,694.10,3.104,693.84,board,16.32);
 roadsideTree(g,p,at,717.21,2.753,716.51,board,17.35);
 // Behind the west walk, not on it. Positions at 436 and 437 Ewing.
 p.standard(935.523,-1451.796,-2.974,p.speed,.566,.735,2.01);
 const stop=at(646.14,-5.65);
 for(const [x,z] of [[935.523,-1451.796],stop])g.pole(x,-.15,z,.041,.30,0x818780,.04,8);
 // Both short yellow approaches fade before the housing mid-block.
 for(const d of [-.108,.108]){
  mark(at(646.25,d),at(669,d),.111,0xe6bd6a);
  mark(at(795.8,d),at(827.9,d),.108,0xf1be50)
 }
 mark(at(646.25,-3.31),at(646.25,-.1),.363,p.white,.027);
 g.streetAsset('hydrant',...at(823.3,4.68),-1.405,.259);
 g.at();
 g.streetAsset('hydrant',...at(1184.7,-3.89),1.731,.259);
 g.at();
 return [...stop,1.426]
}

export function ewingStreet(g,p,paint,mark){
 const line=corridor(g.town.network.roads),{at}=line;
 margins(g,line);
 fence(g,at,63,121);
 fence(g,at,131,177);
 // Horizontal boards at 520 and 559. Keep both garden paths and
 // the drive opening beside the branch free of fence panels.
 for(const [a,b] of [[1144.5,1158.5],[1170,1178],[1182.5,1185.8],[1187.82,1194.24]]){
  const panels=Math.ceil((b-a)/2.2),w=(b-a)/panels;
  for(let i=0;i<panels;i++){
   const [x,z]=at(a+w*i,-7.12);
   g.at(x,z,1.731);
   g.box(0,-.18,0,.112,1.585,.123,0x68533f);
   for(let j=0;j<8;j++)g.box(w/2,.005+.172*j,0,w,.153,.076,j%2?0x87624a:0x805c46);
   if(i===panels-1)g.box(w,-.18,0,.112,1.585,.123,0x68533f)
  }
 }
 g.at();
 // Western poles and overhead cables in the Franklin, Henry, Guyot and
 // Oakland views. Intermediate spacings and wire heights are estimates.
 const supports=[16,54,94,135,174,218,260,297,327,369,398,427,464,498,536,574,610,
  650.9,687.8,724.7,763.7,801.5,853.9,894.7,935.3,971.8,1012.6,1057.8,1096.5,1137.4,1176.8];
 const poles=supports.map(s=>[...at(s,-5.86),10.4]);
 overhead(g,p,poles);
 // The generic support starts at +.078 for a paved verge. Out here
 // the lawn is at -.08. Seat the timber without moving the cables.
 for(const [x,z] of poles)g.pole(x,-.16,z,.164,.27,0x655140,.154,12);
 // Matched against two road positions each. Fit the second to the
 // curbside verge on the 309 Ewing ray to keep the sidewalk clear.
 p.standard(1032.634,-844.706,-2.963,p.speed,.609,.781,2.04);
 p.standard(1018.673,-983.734,.161,p.speed,.49,.629,2.02);
 // 384 Ewing resolves one worn stripe. Its end and the two signs fall
 // near 618 m from Franklin, south of the existing six-bar crossing.
 mark(at(597,0),at(618,0),.143,0xe8bc63);
 mark(at(618.1,.12),at(618.1,3.28),.366,p.white,.027);
 const valleyStop=hillsides(g,p,line,mark);
 northEwing(g,p,paint,mark);
 return {...paint,stops:[...paint.stops,valleyStop,[...at(618.7,-3.85),-1.721],[...at(617.45,3.85),-1.721]]}
}

// The June 2026 pair at 672 Ewing has no shoulder stripes. Both resume
// around 692 and stop at the State Road bar. Clip the mapped paint
// without changing the input, the width of the carriageway or other ways.
export function ewingPaint(paint){
 const lines=paint.lines.map(row=>{
  const [type,path]=row,[[x,z]]=path;
  const shorten=([u,v],[a,b],distance)=>{
   const t=distance/Math.hypot(a-u,b-v);
   return [u+(a-u)*t,v+(b-v)*t]
  };
  if(type==='white'&&((x===801.21&&z===-2235.341)||(x===807.709&&z===-2240.401))){
   const end=path.at(-1);
   return [type,[shorten(end,path.at(-2),20.25),end]]
  }
  if((x===659.99&&z===-2386.86)||(x===657.732&&z===-2383.416)||(x===662.248&&z===-2390.304))
   return [type,[path[0],shorten(path[1],path[0],8.3)]];
  return row
 });
 // On the right going back to Mount Lucas, behind the Laurel junction.
 const blades=paint.blades.map(row=>row[7]===440197292
  ?[...row.slice(0,6),[[728.391,-2324.265,-1,-1]],row[7]]:row);
 return {...paint,lines,blades}
}

function turnLanes(at,p,mark){
 // The light at Mount Lucas has a bar just before each Ewing crossing.
 mark(at(282.5,.12),at(282.5,4.11),.362,p.white,.027);
 mark(at(306.8,-4.11),at(306.8,-.1),.362,p.white,.027);
 mark(at(544,.12),at(544,4.14),.36,p.white,.027);
 mark(at(515,2.12),at(544,2.12),.102,p.white,.026);
 // Two worn, opposed arrows on the approach. Keep both heads within
 // their own lane and the existing double yellow on the left.
 for(const k of [-1,1]){
  const a=2.12+k*.98,point=(s,r)=>at(s,a+k*r);
  const ink=0xe8e2cd;
  mark(point(532,-.21),point(535.2,-.21),.184,ink,.026);
  mark(point(535.14,-.21),point(535.64,.03),.18,ink,.026);
  mark(point(535.61,.01),point(535.61,.53),.178,ink,.026);
  for(const i of [-1,1])mark(point(535.61+.63*i,.22),point(535.61,.62),.163,ink,.026)
 }
}

// One local sheet for the small plates. The other faces use the common
// stop octagon and street blades. Heights and offsets are visual estimates.
function northSigns(g,p,at,paint){
 const keys=['slow','hidden','crossroad','side','outlet','school','601','only'];
 const signs=p.plate('Upper Ewing Street',1024,512,c=>{
  const ink='#22272a',yellow='#ffc62e';
  for(const [i,key] of keys.entries()){
   c.save();c.translate((i%4)*256,Math.floor(i/4)*256);
   const rect=(x,y,w,h,tint=ink)=>{c.fillStyle=tint;c.fillRect(x,y,w,h)};
   const label=(text,y,h,w=195,tint=ink)=>p.print(c,text,128,y,w,h,tint,'Arial');
   if(i<=4){
    c.save();c.translate(128,128);c.rotate(Math.PI/4);
    for(const [r,color] of [[87,yellow],[83,ink],[78,yellow]])rect(-r,-r,2*r,2*r,color);
    c.restore()
   }else{
    rect(1,1,254,254,'#f9f7ea');c.lineWidth=4;c.strokeStyle=ink;c.strokeRect(6,6,244,244)
   }
   if(key==='slow')label('SLOW',134,53,160);
   if(key==='hidden'){
    label('CAUTION',96,25,127);label('HIDDEN',129,31,150);label('DRIVEWAYS',161,25,138)
   }
   if(key==='crossroad'||key==='side'){
    rect(116,51,24,154);rect(key==='side'?132:61,101,key==='side'?63:134,24)
   }
   if(key==='outlet'){label('NO',104,46);label('OUTLET',151,39,144)}
   if(key==='school'){
    rect(8,8,240,43,'#efd636');label('SCHOOL',31,39);
    label('SPEED LIMIT',76,30);label('25',137,98);
    label('WHEN CHILDREN',201,27);label('ARE PRESENT',230,26)
   }
   if(key==='601'){rect(1,1,254,254,'#242725');label('601',133,158,180,'#faf8e9')}
   if(key==='only'){
    for(const k of [-1,1]){
     c.save();c.translate(128+53*k,0);c.scale(k,1);
     c.beginPath();c.moveTo(-24,155);c.lineTo(-24,105);
     c.quadraticCurveTo(-24,72,6,72);c.lineTo(24,72);
     c.strokeStyle=ink;c.lineWidth=19;c.stroke();
     c.beginPath();c.moveTo(7,31);c.lineTo(49,72);c.lineTo(7,113);
     c.closePath();c.fillStyle=ink;c.fill();c.restore();
     p.print(c,'ONLY',128+53*k,200,94,49,ink,'Arial')
    }
   }
   c.restore()
  }
 },true);
 const angle=s=>{
  const [x,z]=at(s,0),[u,v]=at(s+.01,0);
  return Math.atan2(x-u,z-v)
 };
 const post=id=>paint.blades.find(row=>row[7]===id)[6][0];
 function panel(key,s,d,w,h,y,id){
  const [x,z]=id?post(id):at(s,d),i=keys.indexOf(key);
  const u=(i%4*256+1)/1024,v=1-(Math.floor(i/4)*256+1)/512;
  g.at(x,z,angle(s)+(d<0?Math.PI:0));
  if(!id){
   g.pole(0,.126,0,.033,y+h-.03,0x838782,.032,8);
   g.trunks.push([x,z,.075])
  }
  const pt=(r,t,offset=.064)=>g.xyz(w*r/2,y+h*t,offset);
  if(i<=4)g.quad(pt(0,.02,.04),pt(1,.5,.04),pt(0,.98,.04),pt(-1,.5,.04),0x929690);
  else g.box(0,y,.043,w,h,.021,0x8e948f);
  const b=v-254/512,r=u+254/1024;
  g.quad(pt(-1,0),pt(1,0),pt(1,1),pt(-1,1),0xfffdf6,signs,1,1,1,[u,b,r,b,r,v,u,v]);
  g.at()
 }
 panel('school',14,-5.15,.642,1.12,1.666);
 panel('slow',78,4.89,1.032,1.032,1.682);
 panel('601',181.5,4.883,.652,.357,.38);
 panel('hidden',251,-5.35,1.085,1.085,1.657);
 panel('crossroad',355,-5.53,1.02,1.02,1.66);
 panel('outlet',421.5,-1,.851,.851,1.492,440197292);
 panel('side',478,-5.26,.989,.989,1.7);
 panel('only',517.2,5.23,1.132,.855,1.895);
 // Reuse the State street blade post. A second support at the same
 // position would suppress the directory in roadside.js.
 const [x,z]=post(440197295);
 g.at(x,z,angle(544));
 const rim=j=>g.xyz(.39*Math.cos((j+.5)*Math.PI/4),2.011+.39*Math.sin((j+.5)*Math.PI/4),.042);
 for(let j=0;j<8;j+=2)g.quad(g.xyz(0,2.011,.042),rim(j),rim(j+1),rim(j+2),0x8f948e);
 g.wall(0,1.615,.054,.792,.792,0xfffcf3,p.stopChambers);
 g.at()
}

// The verge and path approach the open grass by the signals. North of
// the light a continuous belt of trees screens the houses behind it.
// Keep the added stems off the walk and break at existing garden paths.
function woodland(g,p,at){
 for(const [start,end] of [[9,37],[69,89],[98,129],[194,239],[316,364],[372,420],[428,468],[476,535]]){
  for(let s=start;s<end;s+=4.8+1.6*Math.cos(s*4)){
   const [x,z]=at(s,12.37+2.54*Math.sin(s*31)),h=9.26+3.23*Math.cos(8*s);
   g.pole(x,-.18,z,.168,h*.65,0x5a5048,.097,7);
   for(let i=0;i<3;i++){
    const a=2.4*i+s,t=[x+Math.sin(a)*1.86,h*.61,z+Math.cos(a)*1.86];
    p.tube([x,h*.25,z],t,.077,0x62574c,5)
   }
   for(let j=0;j<12;j++){
    const a=s+2.4*j,r=2.03+Math.cos(a)*.8;
    const u=x+Math.sin(a)*r,v=z+Math.cos(a)*r;
    const y=j<4?1.48:h*(.53+.21*Math.sin(j*1.7));
    const w=j<4?1.97:h*.353,dx=Math.sin(a*.86)*w,dz=Math.cos(a*.86)*w;
    const point=(k,t)=>[u+dx*k-.27*dz*t,y+w*t,v+dz*k+.27*dx*t];
    g.quad(point(-1,-1),point(1,-1),point(1,1),point(-1,1),
     j<4?0x828d57:j%2?0x95a874:0xb0b884,'leaves'+j%4,1,1,.71)
   }
  }
 }
}

function northEwing(g,p,paint,mark){
 const line=corridor(g.town.network.roads,true),{at}=line;
 margins(g,line);
 turnLanes(at,p,mark);
 northSigns(g,p,at,paint);
 // Estimate intermediate supports from the west wire run, leaving
 // the driveway cuts, crossings and Laurel mouth clear.
 const poles=[17,54,86,120,162,204,238,270,315,351,392,432,468,508,537]
  .map(s=>[...at(s,-6.98),10.45]);
 overhead(g,p,poles);
 for(const [x,z] of poles)g.pole(x,-.16,z,.164,.27,0x655140,.154,12);
 // The short field fence faces the footpath at 570.
 for(let s=9;s<37;s+=2.8){
  const [x,z]=at(s,8.3),[u,v]=at(s+2.8,8.3);
  g.at(x,z,-Math.atan2(v-z,u-x));
  g.pole(0,-.18,0,.045,1.58,0x424a46,.042,6);
  for(const y of [.31,1.33])g.box(1.4,y,0,2.8,.045,.04,0x444b42)
 }
 g.at();
 const hydrant=at(183,4.894);
 g.streetAsset('hydrant',...hydrant,.12,.259);
 // The 610 view shows a silver bonnet over the red body. Fit the
 // cap around this instance only, using the shared prop's .147 datum.
 g.at(...hydrant,.12);
 g.pole(0,.771,0,.16,.137,0xb6bbb8,.154,16);
 g.pole(0,.908,0,.154,.08,0xc6c9c5,.11,16);
 g.pole(0,.988,0,.11,.033,0xd2d5d1,.062,16);
 g.at();
 // Grate at the south end of the 601 drive.
 g.at(...at(183,4.18),.114);
 g.box(0,.012,0,.419,.018,.685,0x5e625f);
 for(let i=-4;i<=4;i++)g.box(0,.031,i*.07,.342,.005,.034,0x292d2e);
 // The white signs are visible at 616 but the restrictions are unreadable.
 for(const s of [243,263]){
  const [x,z]=at(s,4.872);
  g.at(x,z,.272);g.pole(0,.115,0,.034,2.372,0x878d88,.032,7);
  g.box(0,1.908,0,.344,.51,.031,0xd8d8ce);
  for(let i=0;i<3;i++)g.box(0,2.295-.077*i,.018,.241,.009,.008,0x878f87);
  g.trunks.push([x,z,.069])
 }
 // Low gray block wall along the west verge before the traffic light.
 for(let s=236;s<264;s+=2){
  const [x,z]=at(s,-7.37),[u,v]=at(s+2,-7.37);
  const w=Math.hypot(x-u,z-v);
  g.at(x,z,-Math.atan2(v-z,u-x));
  g.box(w/2,-.151,0,w,.947,.294,0x8c8b84);
  g.box(w/2,.791,0,w,.095,.336,0xaeaca2);
  for(let j=1;j<4;j++)g.box(w/2,.196*j,0,w,.019,.299,0x797973)
 }
 g.at();
 for(const [a,b] of [[314,331],[337,370],[378,381],[387,403]])fence(g,at,a,b);
 for(let s=339;s<370;s+=3.1){
  g.at(...at(s,-6.8),.66);
  g.box(0,-.155,0,.15,.906,.164,0x887662)
 }
 for(const s of [32,164,493]){
  const [x,z]=at(s,-5.23);
  g.at(x,z,s>460?.926:.142);
  g.box(0,.128,0,.107,.981,.103,0x877563);
  g.box(.093,1.087,0,.476,.214,.186,s===493?0xe9e7dc:0x4c504a);
  g.trunks.push([x,z,.105])
 }
 g.at();
 woodland(g,p,at)
}
