// State Road, from the Bayard fork toward Ewing Street. Distances along
// the road follow the compiled centreline. Lateral offsets, sign heights
// and stripe spacing are estimates from the June and July 2026 paired views.
import {overhead} from './approaches.js';
const {atan2,hypot,min,max}=Math;

// The outside of each bend is longer than the centreline. Intersect the
// two parallel offsets at the vertex, preserving continuity at the turn.
function alignment(roads){
 const open=roads.filter(r=>r.name==='State Road'&&r.open).sort((a,b)=>b.path[0][1]-a.path[0][1]);
 const path=[open[0].path[0],...open.flatMap(r=>r.path.slice(1))];
 const run=[0],norm=[];
 for(let i=1;i<path.length;i++){
  const x=path[i][0]-path[i-1][0],z=path[i][1]-path[i-1][1],len=hypot(x,z);
  norm.push([-z/len,x/len]);
  run.push(run[i-1]+len)
 }
 const points=path.map(([x,z],i)=>{
  const [u,v]=norm[max(0,i-1)],[a,b]=norm[min(i,norm.length-1)],s=1+u*a+v*b;
  return [x,z,(u+a)/s,(v+b)/s]
 });
 function point(s,d=0){
  let i=1;
  while(i<run.length-1&&run[i]<s)i++;
  const t=(s-run[i-1])/(run[i]-run[i-1]),a=points[i-1],b=points[i];
  return [0,1].map(k=>(1-t)*(a[k]+d*a[k+2])+t*(b[k]+d*b[k+2]))
 }
 function trace(a,b,draw){
  if(a>b)return trace(b,a,(s,t)=>draw(t,s));
  let s=a;
  for(const t of run)if(t>s&&t<b){draw(s,t);s=t}
  draw(s,b)
 }
 return {point,trace}
}

// Replace only the three affected runs. A second layer over the straight
// yellow pair would leave a line through the chevrons and crossing.
function bend(lines,{point,trace},mark,{yellow,white}){
 const paint=(a,b,width,color,y)=>mark(point(...a),point(...b),width,color,y);
 function ramp(a,b,d,e,width,color){
  const edge=s=>[s,d+(e-d)*(s-a)/(b-a)];
  trace(a,b,(s,t)=>paint(edge(s),edge(t),width,color))
 }
 const result=[];
 for(const line of lines){
  const [kind,path]=line, [x,z]=path[0];
  if(kind==='center'&&x===-567.99&&z===-923.91){
   const nodes=[[2.857,-.116,.116],[28,-.116,.116],[44,-2.67,-.44],
    [51,-2.63,-.52],[63,-1.74,-.173],[81,-.116,.116],[118,-.116,.116],
    [157,-1.115,-.883],[163,-1.041,-.809],[188,-.116,.116],[249.623,-.116,.116]];
   for(let i=1;i<nodes.length;i++){
    const [a,l,r]=nodes[i-1],[b,u,v]=nodes[i];
    ramp(a,b,l,u,.115,yellow);
    ramp(a,b,r,v,.115,yellow)
   }
   function side(s,k){
    const i=nodes.findIndex(n=>n[0]>=s),a=nodes[i-1],b=nodes[i];
    return a[k]+(b[k]-a[k])*(s-a[0])/(b[0]-a[0])
   }
   for(let s=33;s<78;s+=3.32)paint([s,side(s,1)+.091],[s+1.47,side(s+1.47,2)-.091],.284,yellow,.024)
  }else if(kind==='white'&&x===-562.578&&z===-924.486){
   // Give the diverging slip lane its own white nose. The mapped
   // grassy island begins just beyond the last short bar.
   const tip=point(174.8,4.071);
   result.push([kind,[...path.slice(0,10),point(161,5.443),tip,point(181.3,5.443),...path.slice(11)]]);
   const outer=[-495.759,-1078.383];
   mark(tip,outer,.137,white);
   mark(outer,[-487.743,-1080.742],.137,white);
   const inner=point(181.3,5.443);
   const mix=(p,t)=>p.map((v,k)=>tip[k]+t*(v-tip[k]));
   for(const t of [.29,.505,.719])mark(mix(inner,t),mix(outer,t),.302,white,.024)
  }else if(kind==='center'&&x===-448.468&&z===-1142.484){
   result.push([kind,[point(262.79),...path.slice(1)]])
  }else result.push(line)
 }
 // North edge of the Mountain Avenue signals. Follow the slight skew
 // of the ladder in the reverse view. End the bars inside both gutters.
 for(let i=-5;i<=5;i++){
  const d=i*.956,s=260.85-.091*d;
  paint([s-1.192,d],[s+1.192,d],.514,white,.029)
 }
 mark([-469.94,-1148.97],[-467.87,-1151.45],.334,white,.028);
 return result
}

// Two left-turn pockets straddle Cherry Hill Road. The surveyed crossing
// and signal poles stay where they are. Keep the approaches distinct from
// the crossing's short yellow stub on the far side of the ladder.
function cherryHill(lines,{point,trace},mark,{turn,white,yellow}){
 function line(a,b,left,right,width,color,y=.0225){
  const xy=s=>point(s,left+(right-left)*(s-a)/(b-a));
  trace(a,b,(s,t)=>mark(xy(s),xy(t),width,color,y))
 }
 function turnLane(first,open,junction,arrow){
  const dir=Math.sign(junction-first),d=dir*1.691;
  // At the wide end of the striped island the near yellow pair gives
  // way to the white edge of the turn lane.
  const flare=first+dir*27.96;
  function edge(a,b,u,v){
   for(const delta of [-.116,.116])line(a,b,u+delta,v+delta,.107,yellow)
  }
  for(const side of [-1,1]){
   edge(first,flare,0,side*d);
   edge(flare,open,side*d,side*d)
  }
  edge(open,junction,-d,-d);
  for(let j=0;j<3;j++){
   const a=open+dir*(j*4.1+.291);
   line(a,a+dir*1.957,d,d,.122,white)
  }
  line(open+dir*12.59,junction,d,d,.122,white);
  const gap=s=>max(0,min(1,(s-first)/(flare-first)))*1.691;
  for(let a=first+dir*5.27;(open-a)*dir>2.447;a+=dir*4.128){
   const b=a+dir*2.13;
   mark(point(a,-dir*(gap(a)-.186)),point(b,dir*(gap(b)-.186)),.309,yellow,.024)
  }
  const [x,z]=point(arrow),[u,v]=point(arrow+dir);
  turn(x,z,1,true,atan2(x-u,z-v))
 }
 const kept=[];
 for(const rec of lines){
  const [type,path]=rec,[x,z]=path[0];
  if(type==='center'&&x===-14.45&&z===-1356.24&&path.at(-1)[1]===-1449.07){
   kept.push([type,[...path.slice(0,3),point(842)]]);
   turnLane(842,881.74,920.791,901.94)
  }else if(type==='center'&&x===91.196&&z===-1515.514){
   turnLane(1036.15,981.37,939.275,963.41)
  }else if(type==='center'&&x===130.11&&z===-1578.59){
   kept.push([type,[point(1036.15),...path.slice(1)]])
  }else if(type!=='center'||x!==51.37||z!==-1449.07)kept.push(rec)
 }
 return kept
}

// Between the Mayflower court and Mansgrove Road the west verge is
// grass, even where the generic road section inferred a concrete walk.
// Retain the original polygon and height. Exclude the two side streets.
export function statePaths(paths){
 const walk=[],grass=[];
 function west([x,z]){
  const u=x-171.59,v=z+1646.88;
  const s=.5015*u-.8652*v,d=.8652*u+.5015*v;
  return s>5.1&&s<497.9&&d< -5.04&&d> -9.45
 }
 for(const rings of paths){
  (rings[0].every(west)?grass:walk).push(rings)
 }
 return {walk,grass}
}

// The crossing sits slightly north of the Mansgrove side road. Its
// western landing is about 1.5 m farther north than the eastern one.
function mansgrove(lines,{point,trace},mark,{white}){
 const result=[];
 function length(a,b,d=0){
  const path=[point(a,d)];
  trace(a,b,(_,t)=>path.push(point(t,d)));
  result.push([d?'white':'center',path])
 }
 for(const line of lines){
  const [kind,[[x,z]]]=line;
  if(kind==='center'&&x===382.23&&z===-2010.28){
   length(1513.34,1607.53);
   length(1611.08,1881.68);
   length(1890.16,1976.42)
  }else if(kind==='white'&&x===377.538&&z===-2013.039){
   length(1513.34,1595.53,-5.443);
   length(1603.98,1881.49,-5.443);
   length(1890.14,1980.75,-5.443)
  }else result.push(line)
 }
 const edge=(d,u)=>point(1609.3-.135*d+u,d);
 for(const u of [-1.33,1.33])mark(edge(-5.42,u),edge(5.42,u),.122,white,.027);
 for(let i=-4;i<=4;i++){
  const d=i*1.157;
  mark(edge(d-.153,-1.25),edge(d+.153,1.25),.537,white,.028)
 }
 return result
}

// Seen from both carriageways. Leave the narrow outer walks between
// each sign and the road, even where the real verge is just grass.
function signs(g,p,{point}){
 const {print,plate,face}=p;
 const dark='#202120',paper='#f6f6ed',green='#216048';
 function panel(c,w,h,bg,fg){
  c.fillStyle=bg;c.fillRect(0,0,w,h);
  c.strokeStyle=fg;c.lineWidth=6;c.strokeRect(8,8,w-16,h-16)
 }
 function board([x,z],angle,key,w,h,y,two=false){
  g.at(x,z,angle);
  g.level(x,z,()=>{
   for(const u of two?[-w*.32,w*.32]:[0]){
    g.pole(u,-.22,0,.037,y+h+.16,0x898d8c,.032,7)
   }
   face(key,0,y,.053,w,h,.033)
  });
  g.at()
 }
 const right=plate('State Road arrow',440,220,(c,w,h)=>{
  panel(c,w,h,'#ffc327',dark);
  c.fillStyle=dark;c.beginPath();c.moveTo(41,88);c.lineTo(239,88);
  c.lineTo(201,32);c.lineTo(407,110);c.lineTo(201,188);c.lineTo(239,132);
  c.lineTo(41,132);c.closePath();c.fill()
 });
 board([-574.77,-973.49],.49,right,1.49,.735,1.464);
 board([-573.1,-979.5],.15,right,1.12,.576,1.367);
 const turns=plate('State Road turns',460,236,(c,w,h)=>{
  panel(c,w,h,paper,dark);
  print(c,'ALL TURNS',230,67,398,81,dark);
  print(c,'FROM RIGHT LANE',230,164,402,69,dark)
 });
 board(point(61.69,11.49),-.82,turns,1.55,.811,1.41,true);
 const north=plate('State Road 206 north',330,460,(c,w,h)=>{
  panel(c,w,112,paper,dark);print(c,'NORTH',165,61,269,74,dark);
  c.fillStyle=dark;c.fillRect(0,118,w,342);
  c.fillStyle=paper;c.beginPath();c.moveTo(165,131);
  c.quadraticCurveTo(210,176,277,142);c.lineTo(320,213);
  c.bezierCurveTo(267,293,374,377,165,446);
  c.bezierCurveTo(-44,377,63,293,10,213);c.lineTo(53,142);
  c.quadraticCurveTo(120,176,165,131);c.fill();
  print(c,'206',165,286,244,131,dark)
 });
 board(point(281.5,8.31),-.919,north,.813,1.104,1.86);
 board(point(242.2,10.47),2.55,p.doNotEnter,.77,.77,1.966);
 const advance=plate('Mountain Ave advance',680,288,(c,w,h)=>{
  panel(c,w,h,green,paper);
  print(c,'MOUNTAIN AVE',340,86,598,101);
  print(c,'NEXT RIGHT',340,209,492,91)
 });
 const turn=plate('Mountain Ave turn',680,206,(c,w,h)=>{
  panel(c,w,h,green,paper);
  print(c,'MOUNTAIN AVE',268,106,465,98);
  c.fillStyle=paper;c.fillRect(514,94,89,24);
  c.beginPath();c.moveTo(568,58);c.lineTo(650,106);c.lineTo(568,154);c.lineTo(583,106);c.fill()
 });
 board(point(272.9,-9.3),1.851,turn,2.398,.744,1.65,true);
 board(point(485,-13.44),1.765,advance,3.39,1.415,2.347,true);
 const [x,z]=point(488.2,-12.97);
 g.pole(x,-.25,z,.25,.405,0x282c2a);
 g.lamp(x,z);

 const mph=plate('State Road 35',312,384,(c,w,h)=>{
  panel(c,w,h,paper,dark);
  print(c,'SPEED',156,63,264,74,dark);print(c,'LIMIT',156,139,264,74,dark);
  print(c,'35',156,267,253,182,dark)
 });
 board(point(658.82,-8.22),1.952,mph,.663,.813,2.584);
 board(point(857.2,-8.411),2.427,mph,.663,.813,2.014);
 // Northbound speed boards. The apparently shield-shaped white sign
 // at the first clipped conifers resolves to another 35 on the close view.
 for(const s of [1248,1535.82,1826.28])board(point(s,8.24),-.648,mph,.665,.817,1.936);
 const crossing=plate('Mansgrove crossing',352,496,c=>{
  c.lineJoin='round';c.lineCap='round';
  c.fillStyle='#d3ed33';c.strokeStyle=dark;c.lineWidth=7;
  c.beginPath();
  for(const [x,y] of [[176,7],[345,176],[176,345],[7,176]])c.lineTo(x,y);
  c.closePath();c.fill();c.stroke();
  c.fillRect(48,362,256,125);c.strokeRect(48,362,256,125);
  c.fillStyle=dark;c.beginPath();c.arc(159,88,18,0,Math.PI*2);c.fill();
  c.lineWidth=23;
  for(const chain of [[[111,171],[145,153],[168,125],[202,145],[210,176]],
     [[172,121],[184,183],[207,211],[224,248]],[[184,183],[137,242]]]){
   c.beginPath();for(const [x,y] of chain)c.lineTo(x,y);c.stroke()
  }
  c.beginPath();
  for(const [x,y] of [[103,459],[142,389],[149,415],[231,380],
     [242,403],[160,439],[174,460]])c.lineTo(x,y);
  c.closePath();c.fill()
 },true);
 for(const [s,d,angle] of [[1612.16,-8.22,2.391],[1606.3,8.43,-.726]]){
  const [x,z]=point(s,d);
  g.at(x,z,angle);
  g.level(x,z,()=>{
   g.pole(0,-.22,0,.041,3.53,0x8e918b,.034,7);
   g.wall(0,1.668,.061,1.21,1.705,0xfffffa,crossing)
  })
 }
 // Red panel on the west landing only. No curb or walk height change.
 g.at(...point(1610.18,-6.217),1.0075);
 g.floor(0,.163,0,2.126,.832,0xbe5b41);
 g.at();
 const [sx,sz]=point(658.82,-8.22);
 g.at(sx,sz,1.952);
 // The small white panel is visible. Its wording is unresolved.
 g.level(sx,sz,()=>g.box(0,2.027,.048,.529,.463,.027,0xe2dfd5));
 g.at();
 const skid=plate('State Road slippery',384,384,(c,w,h)=>{
  c.translate(w/2,h/2);c.rotate(Math.PI/4);c.translate(-128,-128);
  panel(c,256,256,'#ffc12e',dark);c.translate(128,128);
  c.rotate(-Math.PI/4);c.translate(-192,-192);
  c.fillStyle=dark;c.beginPath();c.moveTo(120,203);c.lineTo(120,145);
  c.lineTo(146,132);c.lineTo(164,88);c.lineTo(237,88);c.lineTo(248,132);
  c.lineTo(257,145);c.lineTo(257,203);c.closePath();c.fill();
  c.fillStyle='#ffc12e';c.fillRect(173,101,53,31);
  c.strokeStyle=dark;c.lineWidth=14;
  for(const x of [136,233]){
   c.beginPath();c.moveTo(x,194);c.bezierCurveTo(x+76,241,x-67,251,x,296);c.stroke()
  }
 },true);
 const [dx,dz]=point(895.16,8.48);
 g.at(dx,dz,-.735);
 g.level(dx,dz,()=>{
  g.pole(0,-.19,0,.038,3.141,0x868b8b,.034,7);
  g.wall(0,2.069,.046,1.134,1.134,0xfffcf5,skid)
 });
 g.at();
}

// Reuse the tile renderer's fine diamond mesh and post spacing. These
// runs end short of the park paths at the curve and the traffic island.
export function stateGround(data){
 if(!data)return data;
 const field=[[-553.116,-982.186],[-551.13,-988.709],[-544.335,-1003.194],[-537.734,-1013.189],
  [-527.396,-1030.311],[-519.882,-1044.473],[-515.635,-1051.253],[-507.96,-1062.542],[-504.555,-1067.483]];
 const park=[[-422.578,-1149.963],[-417.351,-1152.914],[-399.007,-1160.446],[-368.009,-1173.644],
  [-341.862,-1183.661],[-311.053,-1195.486],[-289.585,-1203.997],[-268.19,-1212.439]];
 return {...data,fences:[...data.fences,['fence',field],['fence',park]]}
}

// The creek crossing is on the mapped west path, behind the highway
// rail. The deck follows the angled park path. The observed
// truss span is about five metres. The ditch profile is unresolved.
function creek(g){
 const x=-37.681,z=-1359.433,wood=0x765137,cap=0xa27c55;
 g.at(x,z,1.15429);
 g.level(x,z,()=>{
  g.box(0,-.085,0,4.954,.193,2.568,wood);
  for(let i=-11;i<=11;i++)g.box(.214*i,.108,0,.208,.036,2.568,0x926d4b);
  for(const d of [-1.273,1.273]){
   for(const y of [.238,1.193])g.box(0,y,d,5.072,.116,.147,cap);
   for(let i=-2;i<=2;i++)g.box(i*1.238,-.09,d,.137,1.464,.138,wood);
   for(let j=-2;j<2;j++)for(const k of [-1,1]){
    const a=j*1.238,b=a+1.238;
    const pt=(t,h)=>g.xyz(t,.765+k*.684*(t-a-.619)+h,d+k*.042);
    g.quad(pt(a,-.066),pt(b,-.066),pt(b,.066),pt(a,.066),k===1?0x936c49:wood)
   }
  }
 });
 g.at()
}

// Only the road-facing fence spans are known. Break the runs for the
// mapped house paths, driveways and side streets. No gates are inferred.
function woodland(g,p,{point},panels,steel){
 panels([point(1561,-8.36),point(1589,-8.36)],2.24,steel);
 const picket=g.canvas('State pointed boards',64,384,c=>{
  c.fillStyle='#fffcf3';c.beginPath();c.moveTo(5,384);
  c.lineTo(5,24);c.lineTo(32,2);c.lineTo(59,24);c.lineTo(59,384);
  c.closePath();c.fill();c.fillStyle='#c9c0ae';c.fillRect(5,26,4,358)
 },'cutout');
 const boards=g.canvas('State wood panels',256,384,c=>{
  for(let j=0;j<8;j++){
   c.fillStyle=['#fffef9','#edebe4','#f6f2e9'][j%3];c.fillRect(j*32,0,32,384);
   c.fillStyle='#958b80';c.fillRect(j*32,0,2,384)
  }
 });
 const weathered=0x958e7c,vinyl=0xe9e4d9,cedar=0xb78a5c;
 function run(a,b,d,tint,h=1.76,tips=false){
  panels([point(a,d),point(b,d)],2.47,(w,last)=>{
   for(const u of last?[-w/2,w/2]:[-w/2])g.box(u,-.17,0,.117,h+.173,.113,tint);
   g.wall(0,-.134,0,w+.009,h+.134,tint,tips?picket:boards,
    tips?Math.round(w/.162):Math.round(w/.158)/8);
   if(tips){
    for(const y of [.323,h-.335])g.box(0,y,Math.sign(d)*.051,w,.093,.061,tint)
   }else{
    for(const y of [.116,h-.062])g.box(0,y,0,w,.084,.088,tint)
   }
  })
 }
 run(1271,1464,16.24,weathered);
 run(1395,1451,-13.14,weathered);
 run(1611.48,1656,9.27,0x9e4939,1.64,true);
 run(1656,1691,9.27,weathered,1.61,true);
 run(1613.17,1650.12,-9.36,weathered);
 run(1653.91,1680.8,-9.36,vinyl);
 run(1684.64,1711.43,-9.4,weathered);
 run(1716.15,1737.48,-9.43,weathered);
 run(1701.4,1721.85,9.71,weathered);
 run(1726.41,1752.26,9.71,weathered);
 run(1801.47,1819.1,9.42,vinyl);
 run(1823.77,1827.21,9.42,vinyl);
 run(1832.31,1841.39,9.42,vinyl);
 run(1814.48,1838.43,-9.29,weathered);
 run(1849.62,1877.46,-9.29,weathered);
 run(1893.24,1934,-9.36,weathered);
 run(1934,1952,-9.36,0x685648);
 run(1952,1966.62,-9.36,cedar);
 run(1971.43,1979.25,-9.36,0x695646);
 // Soft background under the inferred canopy. The photograph shows
 // a wooded bank rather than clear views to the housing behind it.
 function thicket(a,b,d){
  for(let s=a;s<b;s+=3.378){
   const drift=1.07*Math.cos(s*.343);
   const [x,z]=point(s,d+drift);
   g.plant(x,z,1.37+.42*Math.sin(s),2.58+.48*drift,0x82916d,10);
   if(Math.cos(s)>.36)g.plant(x,z,3.137,2.199,0x728762,7)
  }
 }
 thicket(1109,1451,-13.26);
 thicket(1219,1378,12.67);
 thicket(1381,1469,13.62);
 thicket(1502,1559,-13.06);
 thicket(1615,1648,-12.53);
 // Five clipped evergreens by the pale fence and a low hedge farther north.
 function evergreen(s,h,d){
  const [x,z]=point(s,d);
  g.pole(x,-.17,z,.089,h*.821,0x524f3a,.047);
  for(let j=0;j<4;j++)g.plant(x,z,(.171+.213*j)*h,1.272-.104*j,0x617b54,12)
 }
 for(let j=0;j<5;j++)evergreen(1832.89+j*1.895,3.86,11.399);
 for(let j=0;j<7;j++)evergreen(1892.27+j*2.143,2.59,10.733);
 for(let s=1940;s<1963;s+=1.251)g.plant(...point(s,9.604),.789,1.018,0x6b8958,10);

 // The west wire runs are visible from both directions. Pole spacing
 // between the positive sightings is approximate. Avoid the junctions.
 function span(samples){
  const row=samples.map(([s,d=-8.71])=>{
   const [x,z]=point(s,d);
   g.pole(x,-.198,z,.152,.309,0x6d5846,.149,7);
   return [x,z,10.517]
  });
  overhead(g,p,row)
 }
 span([[1108],[1152],[1197],[1241],[1285],[1326],[1368],[1409],
   [1458.98,-8.328],[1501],[1543]]);
 span([[1698],[1736],[1773],[1818],[1854],[1899.15,-8.246],[1936],[1974],[1972,8.467]]);
 // A red hydrant just before the clearing west of the road.
 g.at(...point(1454.45,-8.722),1.04);
 g.pole(0,-.181,0,.133,.886,0x9d3730,.148);
 g.pole(0,.688,0,.187,.085,0xc34636);
 g.pole(0,.773,0,.147,.107,0xb84238,.069);
 g.pole(0,.876,0,.042,.046,0x90342b);
 g.box(0,.49,0,.458,.148,.138,0xb34236);
 g.at()
}

function verges(g,p,road){
 const {point}=road;
 // Short panels follow the grade of the bend instead of levelling the
 // entire rail at one end. The west arm stays open through both returns.
 function panels(path,pitch,draw){
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],[a,b]=path[i],len=hypot(a-x,b-z);
   const count=Math.ceil(len/pitch),step=len/count;
   for(let j=0;j<count;j++){
    const t=(j+.5)/count;
    g.at(x+(a-x)*t,z+(b-z)*t,atan2(z-b,a-x));
    draw(step,i===path.length-1&&j===count-1)
   }
  }
  g.at()
 }
 function steel(w,last){
  for(const u of last?[-w/2,w/2]:[-w/2])g.box(u,-.19,-.105,.148,.957,.136,0x716b5e);
  g.box(0,.439,0,w+.012,.309,.053,0x979892);
  for(const y of [.46,.641])g.box(0,y,.043,w+.012,.089,.064,0xc8c7bc)
 }
 panels([point(219,-8.26),point(227,-8.26),point(242,-8.21),[-466.69,-1137.34],
   [-466.57,-1139.28],[-467.39,-1141.2],[-472.81,-1145.58]],2.28,steel);
 panels([point(272,-8.31),point(293,-8.35),point(318,-8.41)],2.28,steel);
 panels([point(732,-8.289),point(747.866,-8.273),point(760,-8.303)],2.21,steel);
 panels([point(738,-9.018),point(747.844,-9.02)],2.65,w=>{
  g.box(0,-.187,0,w+.009,.891,.411,0xaaa89e,'concrete');
  g.box(0,.701,0,w+.02,.097,.472,0xc9c6ba)
 });
 creek(g);
 woodland(g,p,road,panels,steel);
 // The model path at house 1021144074 crosses the line of the
 // pickets. Preserve its 1.12 m width without suggesting a gate.
 function pickets(w,last){
  for(const x of last?[-w/2,w/2]:[-w/2])g.box(x,-.16,0,.109,1.739,.109,0x806147);
  for(const y of [.36,1.017])g.box(0,y,.042,w,.105,.054,0x99795d);
  const n=Math.ceil(w/.17);
  for(let j=0;j<n;j++)g.box(-w/2+(j+.5)*w/n,-.084,.093,w/n-.036,1.409,.049,0xad8d68)
 }
 panels([point(108,-9.52),point(129,-9.76),point(147,-9.58),point(163.48,-9.66)],2.58,pickets);
 panels([point(165.55,-9.67),point(174,-9.69)],2.58,pickets);
 for(let s=61;s<173;s+=3.437){
  const [x,z]=point(Math.abs(s-164.47)<2?160.779:s,-11.33+Math.sin(s*.415));
  g.plant(x,z,1.331+.277*Math.sin(s),2.03,0x879e72,7)
 }
 for(const [s,d,h,w] of [[389,14.9,17.8,1.42],[411,14.3,17.9,.752],[425,14,17.15,.65],
    [434,16.1,18.7,.66],[447,14.6,17.45,.68],[458,12.4,16.9,.72]]){
  const [x,z]=point(s,d);
  g.pole(x,-.218,z,.018*h,.238,0x504436);
  g.tree(x,z,h,w,0x758865)
 }
}

// Only paint and roadside scenery are replaced. The mapped carriageway
// widths, grade, curbs, footprint data and walking boundary stay intact.
export function stateReview(g,p,paint,mark){
 const road=alignment(g.town.network.roads);
 signs(g,p,road);
 verges(g,p,road);
 g.at();
 const lines=bend(paint.lines,road,mark,p);
 return {...paint,lines:mansgrove(cherryHill(lines,road,mark,p),road,mark,p)}
}

// The mapped park footprint is a roof supported on isolated posts.
// Keep the existing roof axis and footprint, including in distant tiles.
// Post spacing, shallow pitches and picnic benches are visual estimates.
export function stateShelter({grade,quad},row,near){
 const [,,,x,z,a,L,B]=row.roof,c=Math.cos(a),s=Math.sin(a),base=grade(x,z);
 const pt=(u,y,v)=>[x+c*u-s*v,y+base,z+s*u+c*v];
 function beam(u,y,v,w,h,d,color){
  const box=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[u+i*w/2,v+j*d/2]);
  const ring=t=>box.map(([r,k])=>pt(r,t,k));
  const lo=ring(y),hi=ring(y+h);
  for(let i=0;i<4;i++){
   const j=(i+1)%4;
   quad(lo[j],lo[i],hi[i],hi[j],color)
  }
  quad(...hi.reverse(),color)
 }
 const fascia=0xd2c29e,frame=0x675643,peak=3.88,eave=2.91;
 for(const side of [-1,1]){
  const u=L*side,v=B*side;
  quad(pt(-u,eave,v),pt(u,eave,v),pt(u,peak,0),pt(-u,peak,0),0x897660,'slates',6.2,1.2);
  quad(pt(-u,eave-.17,v),pt(u,eave-.17,v),pt(u,eave,v),pt(-u,eave,v),fascia);
  for(const j of [-1,1]){
   const k=B*j;
   quad(pt(u,eave-.17,k),pt(u,eave,k),pt(u,peak,0),pt(u,peak-.17,0),fascia)
  }
  for(let i=-3;i<=3;i++)beam(i*(L-.74)/3,-.49,v*.848,.17,eave+.49,.17,frame)
 }
 if(!near)return;
 for(const u of [-9.1,-3,3,9.1]){
  beam(u,1.01,0,2.2,.079,.8,0x795540);
  for(const j of [-1,1]){
   beam(u,.67,.69*j,2.2,.079,.316,0x735138);
   beam(u+j*.766,-.37,0,.11,1.38,.59,0x514a40)
  }
 }
}

// The sign is legible on the middle and south end of the north wing.
// Other tenant panels are left unlettered.
export function stateLabels(paintMap){
 paintMap('Mayflower Cleaners',512,c=>{
  c.fillStyle='#fffdf1';c.fillRect(0,0,512,512);c.scale(1,7.8);
  c.textAlign='center';c.textBaseline='middle';c.font='bold 54px Helvetica';
  c.fillStyle='#883125';c.fillText('MAYFLOWER',136,35,247);
  c.fillStyle='#26365c';c.fillText('CLEANERS',384,35,224)
 })
}

// The measured shop roof is behind two taller street fascias. Keep the
// footprint's central cutout and allow the grade to rise into the court.
export function stateShops({row,i,h,p,quad,draw,beam,plane,len,near,grade,site}){
 const id=row.id;
 if(id===642343231){
  beam(0,h-1.056,.036,len,.941,.061,0xe2dfd5)
 }
 if(id!==642343233||i>4)return false;
 const left=i===4,right=i===0,face=left||right;
 const end=len/2,ivory=0xf3ebd8,teal=0x124f46,black=0x303432;
 const top=left?6.39:right?6.035:h+.347;
 const glass=face?3.36:4.35;
 const yAt=(u,d=0)=>{const [x,,z]=p(u,0,d);return grade(x,z)-site};
 const patch=(u,y,d,w,t,key)=>quad(p(u-w/2,y,d),p(u+w/2,y,d),
   p(u+w/2,y+t,d),p(u-w/2,y+t,d),0xffffff,key);
 // Upper fascia and very thin projecting cap. Continue the return
 // awnings on the two short sides of the court.
 const base=face?4.277:4.784;
 beam(0,base,.009,len,top-base,.124,ivory);
 plane(0,h,-.001,len,top-h,0xb8b1a4);
 beam(0,top,.001,len+.041,.094,.16,0xccc7b9);
 const front=face?1.427:.881;
 quad(p(-end,glass,front),p(end,glass,front),p(end,base,.091),p(-end,base,.091),teal);
 beam(0,glass-.207,front-.016,len,.213,.028,0x0b443d);
 for(const u of [-end,end]){
  quad(p(u,glass-.207,.09),p(u,glass-.207,front),p(u,glass,front),p(u,base,.09),teal)
 }
 if(face){
  for(const fraction of [-.316,0,.316]){
   const u=fraction*len,w=len*.268,y=base+(top-base)*.244;
   beam(u,y,.135,w,1.024,.038,0xf7f3e9);
   if(left&&fraction>=0)patch(u,y+.063,.188,w-.13,.888,'Mayflower Cleaners')
  }
 }
 if(near&&face){
  for(let k=0;k<12;k++){
   const u=((k+.5)/12-.5)*len;
   beam(u,top-.09,.115,.059,.057,.58,black);
   beam(u,top-.214,.59,.238,.13,.141,black)
  }
  for(let k=0;k<11;k++){
   const u=(k/11-.453)*len;
   beam(u,yAt(u,1.824)-.12,1.765,.141,.928,.14,0xf5f2e9)
  }
 }
 const count=Math.max(5,Math.round(len/2.82)),w=len/count;
 for(let j=0;j<count;j++){
  const u=(j+.5-count/2)*w,y=yAt(u)+.087;
  beam(u,y-.084,.027,w-.104,.09,.09,0x353739);
  plane(u,y,.073,w-.13,glass-y-.216,0xe9e7db,24+(j%8))
 }
 if(i===2)clockCourt(p,quad,draw,yAt,near);
 return true
}

// The inner wall of the U faces the street. Work outward from its
// centre so the entrance, paving, planters and clock share one axis.
function clockCourt(from,quad,draw,height,near){
 // The clock is slightly south of the centre of the mapped back wall.
 const p=(u,y,d)=>from(u+.699,y,d),yAt=(u,d)=>height(u+.699,d);
 const dark=0x282b2a,cap=0x3f4340,span=4.352,entry=20.119;
 function bar(u,y,d,w,t,b,color){
  const a=u-w/2,c=u+w/2,l=d-b/2,r=d+b/2;
  const A=p(a,y,l),B=p(c,y,l),C=p(c,y,r),D=p(a,y,r);
  const E=p(a,y+t,l),F=p(c,y+t,l),G=p(c,y+t,r),H=p(a,y+t,r);
  quad(D,C,G,H,color);quad(B,A,E,F,color);
  quad(A,D,H,E,color);quad(C,B,F,G,color);
  quad(E,H,G,F,color);quad(A,B,C,D,color)
 }
 for(const z of [entry,entry-.847]){
  for(const u of [-span,span])bar(u,-.28,z,.238,6.56,.24,dark);
  bar(0,5.617,z,2*span+.322,.596,.203,dark);
  bar(0,6.216,z,2*span+.434,.115,.272,cap)
 }
 for(const u of [-span,span])bar(u,5.617,entry-.43,.24,.596,.841,dark);
 bar(0,4.959,entry,.068,.673,.075,dark);
 // A cream face and a thin metal rim, seen under the black entrance beam.
 const pt=(a,r,d)=>p(Math.cos(a)*r,4.595+Math.sin(a)*r,entry+d);
 const slices=near?24:12;
 for(let i=0;i<slices;i++){
  const a=2*Math.PI*i/slices,b=a+2*Math.PI/slices;
  quad(pt(a,.361,.042),pt(b,.361,.042),pt(b,.437,.042),pt(a,.437,.042),dark);
  quad(pt(a,.361,.042),pt(b,.361,.042),pt(b,0,.042),pt(a,0,.042),0xffefc4)
 }
 function hand(a,r0,r1,w){
  const dx=Math.cos(a),dy=Math.sin(a);
  const face=(r,t)=>p(r*dx-t*dy,4.595+r*dy+t*dx,entry+.064);
  quad(face(r0,-w),face(r1,-w),face(r1,w),face(r0,w),dark)
 }
 for(let i=0;i<12;i++)hand(i*Math.PI/6,.284,.352,.012);
 // Decorative hands. No particular time is inferred from the photo.
 hand(.436,-.032,.262,.02);
 hand(2.339,-.04,.186,.025);
 if(near){
  for(const u of [-1,1]){
   for(const y of [1.447,1.739])bar(2.868*u,y,entry,2.777,.051,.048,dark);
   for(let j=0;j<15;j++)bar(u*(1.59+.179*j),-.295,entry,.035,2.034,.037,dark);
   for(const z of [5,9.18,13.36,17.54]){
    const floor=yAt(u*2.314,z);
    bar(u*2.314,floor-.51,z,.847,.891,3.801,0x946c54);
    bar(u*2.314,floor+.377,z,.698,.283,3.658,0x647448)
   }
  }
 }
 // The west edge follows the two adjacent pieces of State Road sidewalk.
 // A narrow cream walk fronts the stores. The darker apron is flush with
 // the gate and rises to meet the existing sidewalk without covering it.
 const edge=u=>25.943-.00448*u+.0331*max(0,u-26.61);
 function surface(u,d){
  const apron=.037+.103*max(0,1-(edge(u)-d)/1.41);
  return p(u,yAt(u,d)+apron,d)
 }
 function paving(a,b,sidewalk,finish,tint){
  const span=b-a,n=Math.ceil(span/.92);
  const line=(u,t)=>surface(u,sidewalk(u,t));
  for(let i=0;i<n;i++){
   const u=a+i*span/n,v=a+(i+1)*span/n;
   const depth=sidewalk(u,1)-sidewalk(u,0),m=Math.ceil(depth/.87);
   const step=finish==='concrete'?1.89:9.9;
   for(let j=0;j<m;j++){
    const t=j/m,r=(j+1)/m;
    const points=[line(u,t),line(v,t),line(v,r),line(u,r)];
    draw(finish,points,points.flatMap(([x,,z])=>[x/step,-z/step]),tint)
   }
  }
 }
 for(const [a,b,front] of [[-41,-8.23,20.39],[6.84,38.88,20.64]]){
  paving(a,b,(_,t)=>front+1.87*t,'concrete',0xf0e8d4);
  paving(a,b,(u,t)=>front+1.87+(edge(u)-front-1.87)*t,'asphalt',0xb4b3ae)
 }
 // One continuous surface, with separate colours where the centre walk
 // meets the apron. Coplanar overlays flicker at the slope change.
 const court=(u,t)=>t*edge(u);
 paving(-8.23,-1.394,court,'asphalt',0xaaa69e);
 paving(-1.394,1.394,court,'base',0x964f39);
 paving(1.394,6.84,court,'asphalt',0xaaa69e);
 const threshold=yAt(0,.204);
 bar(0,threshold-.117,.134,2.248,2.211,.154,dark);
 for(const u of [-.54,.54]){
  bar(u,threshold,.215,1.017,1.934,.037,0x415455);
  bar(u*.29,threshold+.652,.256,.034,.652,.041,0xc4c2b9)
 }
}

// The two inferred saplings here stand inside the canopy and under
// the court clock in the projected July views.
export function stateTree([x,z]){
 return !(x===197.5&&z===-1663.5||x===210.5&&z===-1691.5)
}
