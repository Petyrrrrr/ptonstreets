// Valley Road, from the right turn onto State Road to the North Harrison
// signals. See valley-x-01…09. The mapped pavement, corner radii, grade,
// building outlines and walk limits stay fixed. Lateral offsets, lettering
// sizes, sign depths and the field equipment are visual estimates.
import {overhead} from './approaches.js';
import {fence,wireMesh} from './east-parks.js';

const {PI,atan2,hypot,cos,sin}=Math;

// All four OSM ways run east. Use their model x coordinates as stations.
// Positive offsets point to the south side. Share both ends at each bend.
function alignment(roads,mark){
 const route=roads.filter(r=>r.name==='Valley Road'&&r.open)
  .sort((a,b)=>a.path[0][0]-b.path[0][0]).flatMap((r,i)=>r.path.slice(i?1:0));
 const index=x=>Math.max(1,route.findIndex(([a])=>a>=x));
 const slope=i=>(route[i][1]-route[i-1][1])/(route[i][0]-route[i-1][0]);
 function at(x,d=0){
  const i=index(x),[a,b]=route[i-1],k=slope(i);
  return [x,b+(x-a)*k+d*hypot(1,k)]
 }
 const yaw=x=>atan2(-1,-slope(index(x)));
 const cuts=(a,b)=>[a,...route.map(q=>q[0]).filter(x=>a<x&&x<b),b];
 function stripe(a,b,left,right=left,w=.108,color){
  const knots=cuts(a,b),point=x=>at(x,left+(right-left)*(x-a)/(b-a));
  for(let i=1;i<knots.length;i++)mark(point(knots[i-1]),point(knots[i]),w,color)
 }
 function yellow(a,b,left=0,right=left){
  for(const d of [-.116,.116])stripe(a,b,left+d,right+d,.107,0xffc243)
 }
 return {at,yaw,cuts,stripe,yellow}
}

// White arrows with a short curved branch. The mirrored left and right
// moves are distinguished from the two combined through-and-turn arrows.
function arrow(g,axis,x,d,right,through=false,reverse=false){
 const key=g.canvas('Valley '+(right?'right':'left')+(through?' and through':''),256,512,c=>{
  c.fillStyle=c.strokeStyle='#fff';
  if(!right){c.translate(256,0);c.scale(-1,1)}
  c.lineWidth=36;
  const u=through?94:54,y=through?278:114;
  c.beginPath();c.moveTo(u,492);c.lineTo(u,y+98);
  c.quadraticCurveTo(u,y,137,y);c.lineTo(178,y);c.stroke();
  c.beginPath();c.moveTo(144,y-80);c.lineTo(248,y);c.lineTo(144,y+80);c.fill();
  if(through){
   c.fillRect(u-18,104,36,296);
   c.beginPath();c.moveTo(u,7);c.lineTo(u-74,158);c.lineTo(u+74,158);c.fill()
  }
 },'leaf');
 g.at(...axis.at(x,d),axis.yaw(x)+(reverse?PI:0));
 g.floor(0,.029,0,1.885,4.132,0xe3e1d7,key);
 g.at()
}

function stateEnd(g,p,mark,axis){
 const {at,yaw,stripe,yellow}=axis;
 // In 2017 the site across the street was under construction. The newer
 // June 2026 pair shows the striped nose and mandatory right turn at 206.
 yellow(-10.1,9.72);
 yellow(9.72,30.1,0,-1.36);
 yellow(30.1,52.4,-1.36);
 stripe(-8.71,4.3,-1.586,-.19,.127,p.yellow);
 for(let i=0;i<5;i++){
  const x=-8.46+i*2.34;
  mark(at(x,.156),at(x+1.136,-1.361+.24*i),.271,p.white,.026)
 }
 for(const [x,d] of [[-8.37,.476],[-5.61,.476],[-2.76,.476],[.14,.476],[-7,-1.263],[-2.38,-.762]]){
  const [a,b]=at(x,d);
  g.at(a,b);g.pole(0,.013,0,.119,.067,0x383731,.079);
  g.pole(0,.08,0,.042,.848,0xffc331,.038,8);
  for(const y of [.594,.772])g.pole(0,y,0,.044,.082,0xeae5cf,.043,8);
  g.trunks.push([a,b,.051])
 }
 arrow(g,axis,6.38,-2.03,true,false,true);
 g.at(...at(11.21,-2.114),yaw(11.21)+PI);
 g.floor(0,.031,0,2.074,3.085,0xebe9e2,'road ONLY');
 g.at();
 const only=p.plate('Valley turn only',200,245,c=>{
  c.fillStyle='#f9f8ee';c.fillRect(0,0,200,245);
  c.strokeStyle=c.fillStyle='#202324';c.lineWidth=5;c.strokeRect(5,5,190,235);
  c.lineWidth=21;c.beginPath();c.moveTo(53,148);c.lineTo(53,105);
  c.quadraticCurveTo(53,60,106,60);c.lineTo(132,60);c.stroke();
  c.beginPath();c.moveTo(112,20);c.lineTo(176,60);c.lineTo(112,100);c.fill();
  p.print(c,'ONLY',100,192,163,52,'#202324')
 });
 p.standard(...at(4.932,-4.763),yaw(5)+PI,only,.529,.664,1.977);
 // The rescue bays face a through/left lane and a separate right lane.
 stripe(27.39,52.456,1.51);
 for(const x of [35.8,47.32]){
  arrow(g,axis,x,.081,false,true);
  arrow(g,axis,x,2.938,true)
 }
 mark(at(52.53,-1.44),at(52.53,4.144),.345,p.white,.028)
}

function schoolField(g,p,mark,axis){
 const {at,yaw,stripe,yellow}=axis;
 // The entrance interrupts the parking stripe and yellow paint. The
 // striped sidewalk crosses its mouth south of the main carriageway.
 yellow(73.083,153.94);
 yellow(166.35,277.21);
 yellow(291.7,447.743);
 stripe(76.25,292.44,-3.015);
 stripe(76.25,153.94,2.854);
 stripe(166.35,277.21,2.854);
 for(const x of [165.25,224.1])p.sharrow(...at(x,1.793),1,yaw(x));
 for(const x of [197.4,263.65])p.sharrow(...at(x,-1.524),-1,yaw(x)+PI);
 const face=(x,d,y)=>{const [a,b]=at(x,d);return [a,y,b]};
 g.quad(face(156.49,14.24,.071),face(163.54,14.24,.071),
  face(163.54,6.402,.145),face(156.49,6.402,.145),0xb9b8b4,'asphalt',1,1);
 g.quad(face(156.49,6.409,.158),face(163.54,6.409,.158),
  face(163.54,4.436,.158),face(156.49,4.436,.158),0xb9b8b4,'asphalt',1,1);
 for(let i=0;i<6;i++)mark(at(157.12+1.15*i,4.56),at(157.12+1.15*i,6.338),.496,p.white,.170);
 // A low diamond fence follows the south walk. The taller baseball
 // screen sits farther back. Both benches, two bleacher rows and the
 // bin are on the field side in the oblique view at 42 Valley.
 wireMesh(g);
 fence(g,[at(170.8,7.38),at(213.17,7.38)],1.128);
 fence(g,[at(214.72,7.38),at(279.05,7.38),at(279.05,21.55)],1.128);
 fence(g,[at(243.28,11.87),at(256.78,11.87),at(263.42,16.98)],1.748);
 const steel=0x778381;
 for(const [x,d,h,back] of [[239.8,8.73,.634,false],[239.8,9.51,.364,false],[246.94,8.54,.435,true]]){
  g.at(...at(x,d),yaw(x)+PI/2);
  g.box(0,h,0,4.891,.073,.381,steel);
  if(back)g.box(0,h+.179,-.128,4.891,.217,.062,0x929899);
  for(const u of [-1.95,0,1.95]){
   g.box(u,-.064,-.093,.092,h+(back?.411:.08),.078,0x4d5659);
   g.box(u,.039,0,.087,.06,.49,steel)
  }
 }
 g.at(...at(243.52,8.93));g.pole(0,.01,0,.287,.747,0x414941,.305,12);
 g.pole(0,.73,0,.322,.084,0x303c38,.331,12);
 g.at();
 g.streetAsset('hydrant',...at(277.68,4.786),yaw(277),.235);g.at();
 const bike=p.plate('Valley bike restriction',256,352,c=>{
  c.fillStyle='#fcf8eb';c.fillRect(0,0,256,352);
  c.strokeStyle='#a5372c';c.lineWidth=6;c.strokeRect(8,8,240,336);
  p.print(c,'P',128,94,128,126,'#232b2b');
  c.lineWidth=12;c.beginPath();c.arc(128,94,72,0,PI*2);c.stroke();
  c.beginPath();c.moveTo(76,42);c.lineTo(180,146);c.stroke();
  p.print(c,'BIKE',128,218,201,62,'#a5372c');
  p.print(c,'LANE',128,293,201,62,'#a5372c')
 });
 p.standard(...at(254.965,-4.743),yaw(255)+PI,bike,.35,.495,1.979);
 const dead=p.plate('Valley dead end',256,256,c=>{
  c.fillStyle='#f4b937';c.strokeStyle='#25282a';c.lineWidth=5;
  c.beginPath();c.moveTo(128,6);c.lineTo(250,128);c.lineTo(128,250);
  c.lineTo(6,128);c.closePath();c.fill();c.stroke();
  for(const [word,y] of [['DEAD',108],['END',151]])p.print(c,word,128,y,122,37,'#212322')
 },true);
 warning(g,axis,279.21,7.055,dead,.879,1.802,.15);
 // White bar facing traffic emerging from Harris. Keep its zebra.
 mark([284.43,-1328.751],[287.43,-1328.653],.331,p.white,.028);
 g.at()
}

// Both the crossroad warning and the Harris dead-end plaque have a
// galvanized back. The symbol faces approaching traffic only.
function warning(g,{at,yaw},x,d,key,w,h,rotation=0){
 const [u,v]=at(x,d),angle=yaw(x)+rotation;
 g.at(u,v,angle);
 g.pole(0,.108,0,.035,h+w*.66,0x797e79,.031,8);
 g.wall(0,h,.057,w,w,0xffffff,key);
 const diamond=(a,b)=>g.xyz(a*w,h+(.5+b)*w,.041);
 g.quad(diamond(-.48,0),diamond(0,.48),diamond(.48,0),diamond(0,-.48),0x939895);
 g.trunks.push([u,v,.055]);
 g.at()
}

function advance(g,p,axis){
 const cross=p.plate('Valley crossroad',256,256,c=>{
  c.fillStyle='#e7ae31';c.strokeStyle='#292827';c.lineWidth=6;
  c.beginPath();c.moveTo(128,6);c.lineTo(250,128);c.lineTo(128,250);
  c.lineTo(6,128);c.closePath();c.fill();c.stroke();
  c.fillStyle='#222526';c.fillRect(114,48,28,160);c.fillRect(59,114,138,28)
 },true);
 // Timber supports change sides at Harris. Use two separate runs,
 // ending the first at the pole with the bicycle parking plaque.
 const {at,yaw}=axis;
 const line=(positions,d)=>overhead(g,p,positions.map(x=>[...at(x,d),9.38+.32*sin(x*.82)]));
 line([137.1,172.3,214.4,254.18],-4.756);
 line([290.65,323.7,357.8,392.3,428.6,469.53,504.57,539.1,577.85,618.3,
       660.8,701.75,754.31,801.95,838.72,873.94,900.44,934.82,957.64,994.26,1033.2],4.754);
 for(const [x,d] of [[684.75,4.766],[796.44,-4.766],[938.52,4.77],[988.35,-4.766]]){
  warning(g,axis,x,d,cross,.939,1.967,d<0?PI:0)
 }
 p.standard(...at(800.5,4.745),yaw(800),p.speed,.567,.705,2.034);
 const noBike='Nassau Valley bike restriction';
 for(const [x,d] of [[425.64,4.772],[486.35,-4.772],[952.26,4.772]]){
  p.standard(...at(x,d),yaw(x)+(d<0?PI:0),noBike,.339,.486,1.923)
 }
 // The Nassau walking and school signs are registered by roadside.js.
 for(const [x,d,school] of [[447.72,4.789],[469.16,-4.789],[739.15,4.72,true],
                          [757.79,-4.737,true],[957.121,4.763]]){
  const [u,v]=at(x,d),angle=yaw(x)+(d<0?PI:0);
  g.at(u,v,angle);
  g.pole(0,.119,0,.036,3.03,0x777d73,.029,7);
  if(school){
   g.wall(0,1.951,.061,.899,1.318,0xfffdf4,'Nassau school arrow');
   const pt=(a,b)=>g.xyz(a,2.396+b,.05);
   g.quad(pt(-.414,0),pt(-.414,.471),pt(.414,.471),pt(.414,0),0x8f9695);
   g.quad(pt(-.414,.471),pt(0,.841),pt(.414,.471),pt(.414,.471),0x8f9695);
   g.box(0,1.967,-.035,.676,.304,.052,0x8f9695)
  }else{
   p.face('Nassau crossing direction',0,1.986,.051,.637,.315,.033);
   g.wall(0,2.324,.061,.969,.969,0xfffff7,'Nassau walking symbol');
   const pt=(a,b)=>g.xyz(a,2.809+b,.045);
   g.quad(pt(-.477,0),pt(0,.477),pt(.477,0),pt(0,-.477),0x949894)
  }
  g.trunks.push([u,v,.061])
 }
 g.at()
}

function residential(g,axis){
 const {at,yaw}=axis;
 // Three horizontal rails along the damp garden beside 187 Valley.
 // Leave the pavement west of the blue house open.
 for(const [a,b,d] of [[766.38,781.63,-7.39],[781.63,791.72,-7.39]]){
  const n=Math.ceil((b-a)/2.637),width=(b-a)/n;
  for(let i=0;i<=n;i++){
   const x=a+i*width;
   g.at(...at(x,d),yaw(x)+PI/2);
   if(i<n||b>782)g.box(0,-.085,0,.129,1.31,.122,0xa77c4f);
   if(i<n)for(const h of [.231,.614,1.012])g.box(width*.5,h,0,width+.013,.086,.083,0xb48a53)
  }
 }
 // Clipped hedge by the red-brick ranch. Its depth and the crown
 // spacing are approximate. Keep the drive and both corner cuts clear.
 g.at();
 for(const [a,b,d] of [[755.11,777.14,7.02],[802.59,815.74,7.11],[286.24,300.5,-7.33]]){
  for(let x=a;x<b;x+=1.28)g.plant(...at(x,d),.889,.966,0x7b925a,8)
 }
 // Mature shade behind the walk and a grove opposite the Harrison
 // approach. Keep the speed sign and school diamond clear of foliage.
 for(const [x,d,h] of [[214,-7.01,13],[256.17,-7.012,13.81],[269.6,-7.018,13.6],
  [365,-7.32,11.9],[413,-7.2,12.43],[555.49,-7.45,12.78],[672.3,-7.35,13.47],
  [698,-7.21,14.7],[690.4,7.27,12.23],[786.7,-6.811,13.2],[820.38,7.14,14.21],[853.12,-7.31,13],
  [1028.6,-10.561,11.4],[1036.7,-8.415,10.9],[1044.6,-11.24,12.4],[1052,-8.35,11.4]]){
  g.tree(...at(x,d),h,.876,0x88a06d)
 }
 g.at()
}

function eastEnd(g,p,axis,mark){
 const {at,yaw,yellow,stripe}=axis;
 // 246 Valley shows the last two dashes crossing Ewing. The east arm
 // has a shared westbound lane and a separate eastbound left pocket.
 for(const d of [-3.015,3.015]){
  for(let x=961.84;x<972.7;x+=2.59)stripe(x,x+.916,d,d,.122)
 }
 yellow(973.92,983.46);
 yellow(983.46,1016.34,0,-1.394);
 yellow(1016.34,1063.51,-1.394);
 stripe(1049.6,1063.49,1.493);
 mark(at(1063.67,-1.521),at(1063.67,4.168),.369,p.white,.029);
 p.sharrow(...at(1054.6,-2.91),-1,yaw(1054)+PI);
 p.turn(...at(1044.66,.022),1,false,yaw(1044));
 p.turn(...at(1059.16,.022),1,true,yaw(1059));
 for(const x of [1049.23,1059.34])arrow(g,axis,x,2.93,true,true);
 // The shopping center apron extends across both carriageways at 45 mm.
 // Keep the white caps and green bars above it, as on the east arm.
 for(let i=0;i<14;i++){
  const d=(i-6.5)*.621;
  for(const end of [-.738,.738])mark(at(1069.44+end,d-.169),at(1069.44+end,d+.169),.099,p.white,.065);
  mark(at(1068.75,d),at(1070.13,d),.333,0x75b256,.061)
 }
 g.at()
}

// Preserve cross-street records. Only redirect the known Valley
// centerline arms. Only three Valley crossings need
// different bar counts on the fixed-width pavement.
export function valleyReview(g,p,paint,mark){
 const axis=alignment(g.town.network.roads,mark);
 const {at,yaw,stripe}=axis;
 const lines=paint.lines.filter(([key,path])=>{
  if(key!=='center')return true;
  const [[x,z]]=path;
  if(x===-14.45&&z===-1356.24)return path.at(-1)[0]!==52.902;
  return ![[73.083,-1345.623],[451.503,-1322.312],[743.396,-1303.592],
   [962.215,-1290.813],[1016.34,-1289.61]].some(([a,b])=>x===a&&z===b)
 });
 const counts=new Map([[8949756611,10],[8949756580,11],[8949756604,14]]);
 const crossings=paint.crossings.filter(([x,z,t,w,style,id])=>{
  if(!counts.has(id))return true;
  const n=counts.get(id),step=(w-.202)/n;
  for(let i=0;i<n;i++){
   const d=(i-(n-1)/2)*step;
   const point=u=>[x+cos(t)*u-sin(t)*d,z+sin(t)*u+cos(t)*d];
   mark(point(-1.128),point(1.128),.497*step,p.white,id===8949756604?.061:.027)
  }
  return false
 });
 stateEnd(g,p,mark,axis);
 schoolField(g,p,mark,axis);
 // The north edge is continuous opposite Harris. Leave the south
 // parking bay and the shared lane west of that corner unmarked by
 // cycle arrows. The separate bicycle lanes stop at each zebra.
 for(const d of [-3.015,3.015]){
  for(const [a,b] of [[292.44,448.49],[468.54,740.39],[756.72,959.14]])stripe(a,b,d)
 }
 for(const [x,d] of [[297.1,3.726],[430.77,-3.756],[762.4,3.73],[918.88,3.756]]){
  g.at(...at(x,d),yaw(x)+(d<0?PI/2:-PI/2));
  g.floor(0,.033,0,3.023,1.11,0xfffffb,'Harrison cycle stencil')
 }
 g.at();
 advance(g,p,axis);
 residential(g,axis);
 eastEnd(g,p,axis,mark);
 return {...paint,lines,crossings}
}
