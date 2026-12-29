// Terhune Road from the Mount Lucas fork to North Harrison. Distances
// start where the two arms join. Positive offsets are to the right going
// east. The surveyed line and walking limits stay in place.
import {overhead} from './approaches.js';
const {PI,cos,sin,hypot,atan2,ceil}=Math;

// Both fronts observed from 170 and 177 in June 2026 have two levels.
// Preserve their footprint axes. The old inferred eaves generated four
// storeys on the south and one opposite. Heights are visual estimates.
export function terhuneRoof({id,roof}){
 if(id===312999458)return [6.49,2.45,...roof.slice(2)];
 if(id===618716271)return [6.68,2.62,...roof.slice(2)];
 return roof
}

function corridor(roads){
 const path=roads.find(r=>r.id===591757884).path;
 const m=[0],dirs=[];
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i],len=hypot(x-u,z-v);
  m.push(m[i-1]+len);
  dirs.push([(u-x)/len,(v-z)/len])
 }
 // Intersect the two offsets at a vertex so a verge has no wedge-shaped
 // gaps, even around the tight bend at Turner.
 const joints=path.map(([x,z],i)=>{
  const [a,b]=dirs[i-1]||dirs[0],[c,d]=dirs[i]||dirs.at(-1);
  const k=1+a*c+b*d;
  return [x,z,-(b+d)/k,(a+c)/k]
 });
 const leg=s=>m.findIndex((t,j)=>j&&t>=s);
 function at(s,d=0){
  const j=leg(s),a=joints[j-1],b=joints[j],f=(s-m[j-1])/(m[j]-m[j-1]);
  return [0,1].map(i=>(1-f)*(a[i]+d*a[i+2])+f*(b[i]+d*b[i+2]))
 }
 function face(s,dir=1){
  const [dx,dz]=dirs[leg(s)-1];
  return atan2(-dir*dx,-dir*dz)
 }
 function run(a,b,draw){
  if(b<=a)return;
  for(const t of m)if(t>a&&t<b){draw(a,t);a=t}
  draw(a,b)
 }
 return {at,face,run}
}

// On the east half lawn reaches the curb beyond Dempsey. Keep the
// crossing landings and the path and drive endpoints from the compiled
// lots. The walks reappear on different sides at different positions.
function verges(g,{run,at}){
 function verge(start,end,side,paths=[],drives=[]){
  function fill(a,b,material='grass'){
   run(a,b,(s,t)=>{
    const pt=(u,d)=>{const [x,z]=at(u,d*side);return [x,.163,z]};
    const q=[pt(s,4.55),pt(t,4.55),pt(t,6.421),pt(s,6.421)];
    if(side>0)q.reverse();
    const size=material==='asphalt'?11:material==='concrete'?1.75:9.45;
    const tint=material==='asphalt'?0xbcbab6:material==='concrete'?0xe1d9cb:0xe0e5bf;
    g.quad(...q,tint,material,1,1,1,
     q.flatMap(([x,,z])=>[x/size,-z/size]))
   })
  }
  const gaps=[...paths.map(s=>[s,.58]),...drives.map(s=>[s,1.302])];
  for(const [s,w] of gaps.sort(([a],[b])=>a-b)){
   fill(start,s-w);
   fill(s-w,s+w,w>1?'asphalt':'concrete');
   start=s+w
  }
  fill(start,end)
 }
 verge(225,327,-1);
 verge(532.3,651.6,-1,[581.08,618.76],[586.81]);
 verge(518.1,648,1,[550.06,581,607.7],[588.07]);
 verge(665.9,829.1,-1,[703.9,725.89,761.04,792.41],[710.1,716.41,780.65]);
 verge(665.9,829.1,1,[729.2,752.08,775.33,791.84],[720.29,758.15,785.73]);
 verge(846.1,881.1,-1,[857.79],[853.31]);
 verge(846.1,934.2,1,[890.02,897.2,918.12],[882.33,902.32,908.63])
}

// Preserve mapped side-street bars and ladders. The unbroken double
// yellow used to run across the junctions, including the all-way stop.
function center(paint,p,mark,{at,run}){
 const lines=paint.lines.filter(([kind,[[x,z]]])=>kind!=='center'||
  ![[121.81,-1419.61],[459.888,-1525.019],[477.412,-1524.471],
    [930.413,-1494.856],[1034.208,-1499.073],[1045.595,-1500.37]].some(([u,v])=>x===u&&z===v));
 for(const [a,b] of [[0,121.8],[130.3,358.24],[380.24,520.45],[528.69,654.45],
  [662.75,830.94],[842.31,935.17]]){
  run(a,b,(s,t)=>{
   for(const d of [-.116,.116])mark(at(s,d),at(t,d),.107,p.yellow)
  })
 }
 return {...paint,lines}
}

const steel=0x909594;
function post(g,x,z,angle,h){
 g.at(x,z,angle);
 g.pole(0,-.12,0,.034,h+.12,steel,.032,6);
 g.trunks.push([x,z,.064])
}
// Give the metal back the same depth offset as the decal. Otherwise
// the red face can be seen in reverse, especially at a glancing angle.
function metal(p){
 return p.plate('Terhune metal',4,4,c=>{c.fillStyle='#fff';c.fillRect(0,0,4,4)})
}
function back(g,p,y=2.379){
 const edge=(i,z)=>g.xyz(.419*cos((i+.5)*PI/4),y+.419*sin((i+.5)*PI/4),z);
 for(let i=0;i<8;i++){
  if(i%2===0)g.quad(g.xyz(0,y,.023),edge(i,.023),edge(i+1,.023),edge(i+2,.023),steel,metal(p));
  g.quad(edge(i,.023),edge(i,.046),edge(i+1,.046),edge(i+1,.023),steel)
 }
}
function stop(g,p,x,z,a){
 post(g,x,z,a,2.81);
 back(g,p);
 g.wall(0,1.988,.055,.782,.782,0xfffcf3,p.stopChambers);
 g.at()
}

// The existing concrete island and two arm crossings belong to Lucas.
// Join each yellow edge to the actual island, not the offset road axes.
function fork(g,p,mark,{at}){
 for(const d of [-1,1]){
  const a=[107.99,-1419.2+d*.65],b=[115.46,-1419.398+d*.121];
  mark(a,b,.113,p.yellow);
  mark(b,at(0,d*.116),.113,p.yellow)
 }
 for(let j=0;j<5;j++){
  const x=116.049+.647*j;
  mark([x,-1419.67],[x+.247,-1423.946+.047*j],.17,p.white,.026)
 }
 const split=(c,w,h,ink)=>{
  c.fillStyle=ink;
  for(const sign of [-1,1]){
   c.save();c.translate(w*.5,0);c.scale(sign*w/300,h/300);
   c.beginPath();c.moveTo(-15,278);c.lineTo(-15,198);
   c.bezierCurveTo(-15,110,34,97,70,78);
   for(const q of [[52,34],[136,59],[87,144],[79,106]])c.lineTo(...q);
   c.bezierCurveTo(38,122,15,137,15,199);c.lineTo(15,278);c.closePath();c.fill();c.restore()
  }
 };
 const arrows=p.plate('Terhune fork paint',320,320,(c,w,h)=>split(c,w,h,'white'),true);
 g.at(110.467,-1422.058,1.409);
 g.floor(0,.033,0,3.137,2.726,p.white,arrows);
 g.at();
 const panel=p.plate('Terhune fork',300,300,(c,w,h)=>{
  c.fillStyle='#fffef8';c.fillRect(0,0,w,h);
  c.lineWidth=7;c.strokeStyle='#272826';c.strokeRect(7,7,w-14,h-14);
  split(c,w,h,'#262a2d')
 });
 p.standard(113.55,-1424.91,1.353,panel,.717,.717,1.969);
 p.standard(119.61,-1424.701,1.463,p.noParking,.427,.636,1.923);
 const stripe=p.plate('Terhune island marker',90,245,(c,w,h)=>{
  c.fillStyle='#f4b635';c.fillRect(0,0,w,h);
  c.fillStyle='#252524';
  for(let i=-90;i<h;i+=65){
   c.beginPath();c.moveTo(0,i);c.lineTo(w,i+90);c.lineTo(w,i+121);
   c.lineTo(0,i+31);c.closePath();c.fill()
  }
 });
 p.standard(107.077,-1419.368,1.42,stripe,.312,.85,.679);
 stop(g,p,103.989,-1418.786,1.385)
}

// 38, 89 and 146 Terhune all show the yellow diamond with a red
// octagon over a separate yellow plate. The lettering on the roadway
// belongs to the two approaches to Jefferson.
function warnings(g,p,{at,face},paint){
 const dark='#292826',yellow='#edb33b';
 const warn=p.plate('Terhune advance stop',288,288,c=>{
  c.fillStyle=yellow;c.strokeStyle=dark;c.lineWidth=5;
  c.beginPath();for(const [x,y] of [[5,144],[144,5],[283,144],[144,283]])c.lineTo(x,y);
  c.closePath();c.fill();c.stroke();
  c.fillStyle='#ac2822';c.beginPath();
  for(let i=0;i<8;i++)c.lineTo(144+58*cos(PI*(i+.5)/4),174+58*sin(PI*(i+.5)/4));
  c.closePath();c.fill();
  c.fillStyle=dark;c.beginPath();c.moveTo(96,78);c.lineTo(144,31);c.lineTo(192,78);
  c.closePath();c.fill();c.fillRect(130,75,28,27)
 },true);
 const outlet=p.plate('Terhune no outlet',288,288,c=>{
  c.fillStyle=yellow;c.strokeStyle=dark;c.lineWidth=5;
  c.beginPath();for(const [x,y] of [[5,144],[144,5],[283,144],[144,283]])c.lineTo(x,y);
  c.closePath();c.fill();c.stroke();
  p.print(c,'NO',144,112,88,48,dark);p.print(c,'OUTLET',144,171,187,44,dark)
 },true);
 function diamond(x,z,a,texture,y,w){
  post(g,x,z,a,y+w*.55);
  const pt=(u,v)=>g.xyz(u*w,y+v*w,.025);
  g.quad(pt(-.49,0),pt(0,-.49),pt(.49,0),pt(0,.49),steel,metal(p));
  g.wall(0,y-w/2,.057,w,w,0xffffef,texture)
 }
 diamond(242.34,-1473.808,-1.36,outlet,2.081,.896);
 g.at();
 const tab=p.plate('Terhune advance tab',240,177,(c,w,h)=>{
  c.fillStyle=yellow;c.fillRect(0,0,w,h);c.strokeStyle=dark;c.lineWidth=5;
  c.strokeRect(6,6,w-12,h-12);
  p.print(c,'STOP',120,53,166,63,dark);p.print(c,'AHEAD',120,128,202,62,dark)
 });
 for(const [s,d,dir] of [[89.87,-4.806,-1],[89.32,4.796,-1],[316.72,-4.893,1],
   [318.79,4.834,1],[428.3,-4.824,-1],[429.07,4.803,-1]]){
  diamond(...at(s,d),face(s,dir),warn,2.487,1.042);
  p.face(tab,0,1.479,.043,.573,.429,.027)
 }
 const words=['STOP','AHEAD'].map(text=>p.plate('Terhune '+text,440,326,c=>{
  c.scale(1,2.32);p.print(c,text,220,72,428,165,'white','Helvetica','900')
 },true));
 for(const [s,t,dir] of [[316.04,321.02,1],[429.54,424.56,-1]]){
  for(const [i,m] of [s,t].entries()){
   g.at(...at(m,dir*2.081),face(m,dir));
   g.floor(0,.031,0,i?2.59:2.211,2.331,p.white,words[i])
  }
 }
 // The existing street signs face the correct way on the near side of
 // each approach. Add the second sign at the opposite curb and the tabs.
 const all=p.plate('Terhune all way',288,110,(c,w,h)=>{
  c.fillStyle='#a52623';c.fillRect(0,0,w,h);
  c.strokeStyle='#faf8ed';c.lineWidth=5;c.strokeRect(7,6,w-14,h-12);
  p.print(c,'ALL WAY',144,59,232,60,'#fffcec')
 });
 for(const id of [13753943242,13753943243]){
  const [x,z,t]=paint.stops.find(row=>row[5]===id);
  const a=atan2(-cos(t),-sin(t)),u=x+9.5*sin(t),v=z-9.5*cos(t);
  g.at(x,z,a);back(g,p);
  stop(g,p,u,v,a);
  for(const [X,Z] of [[x,z],[u,v]]){
   g.at(X,Z,a);p.face(all,0,1.744,.049,.521,.201,.028)
  }
 }
 // Back the four side-facing signs added in jefferson-north.js at
 // 1225.26 and 1243.81. Their two centerline stations and 3.9 m
 // lateral offsets are independent of the Terhune road bearings.
 for(const [x,z,a] of [[464.77448,-1516.16261,-.034886],[465.44068,-1534.70063,3.10481]]){
  for(const d of [-3.9,3.9]){
   g.at(x+d*cos(a),z-d*sin(a),a);
   back(g,p,2.36)
  }
 }
 g.at()
}

// Timber behind the footway, with short changes of colour and profile.
// The rail is low enough to see the garden beyond it. The taller light
// return east of Walnut has solid panels, not an open picket pattern.
function gardens(g,{at}){
 function fence(a,b,d,h,c,style='board'){
  const n=ceil((b-a)/2.35),step=(b-a)/n;
  for(let j=0;j<n;j++){
   const [x,z]=at(a+j*step,d),[u,v]=at(a+(j+1)*step,d),w=hypot(u-x,v-z);
   g.at(x,z,atan2(z-v,u-x));
   g.box(0,-.132,0,.122,h+.207,.126,c);
   if(j+1===n)g.box(w,-.132,0,.122,h+.207,.126,c);
   if(style==='rail'||style==='picket'){
    for(const y of style==='rail'?[.19,.51,.83]:[.19,.671])g.box(w/2,y,0,w,.08,.074,c);
    if(style==='rail')continue;
    for(let i=0;i<12;i++){
     const center=(i+.5)*w/12;
     g.box(center,-.082,.062,.113,h+.079,.058,c);
     const top=(a,b)=>g.xyz(center+a,h+b,.093);
     g.quad(top(-.057,-.004),top(.057,-.004),top(0,.13),top(0,.13),c)
    }
   }else{
    g.box(w/2,-.104,0,w,h+.084,.079,c);
    g.box(w/2,h-.062,0,w,.077,.121,c);
    const count=style==='board'?12:3;
    for(let i=1;i<count;i++)g.box(i*w/count,.012,0,.019,h-.066,.092,c)
   }
  }
  g.at()
 }
 fence(4,24,-8.417,1.62,0x907f70);
 fence(92,114,8.7,1.62,0x887462);
 fence(195.4,228.8,8.37,.942,0x765740,'rail');
 fence(235.5,250.27,8.99,1.5,0xbc936b);
 fence(250.27,264.3,8.99,1.5,0x7e6655);
 fence(672,704,8.13,1.528,0xf1f0e9,'panel');
 fence(861.1,878.8,8.134,.909,0xd7d7bf,'picket');
 fence(864,880,-8.641,1.63,0x847564);

 // The north edge of the bend at 80 to 98 is much more enclosed than
 // the generic canopy suggests. Keep the foliage behind the curb.
 for(const [a,b,d,h] of [[5,26,-8.62,1.78],[227,326,-8.664,1.82],
   [304,334,8.16,1.1],[469,479,-8.57,.63],[740,757,-8.233,2.18],
   [895,907,-7.817,.719],[912,928,-7.88,.718]]){
  for(let s=a;s<b;s+=1.738){
   const y=h*(.86+.22*g.rnd());
   g.plant(...at(s,d),y,y*.58+.83,0x758959,8);
   if(h>1.5)g.plant(...at(s,d),.612,1.33,0x6c8653,6)
  }
 }
}

// Coordinates on the north verge include the supports by 38, 80, 98,
// 146, 163, 170 and 201. Intermediate spans and wire heights are estimates.
function equipment(g,p,{at,face}){
 const rows=[19,58.8,88.72,139.78,181.27,214.61,255.78,292.62,318.67,
  353.91,396.12,434.5,458.3,496.34,532.1,570.45,611.1,649.7,686.68,
  726.95,772.29,809.53,846.07,884.68];
 const poles=rows.map(s=>[...at(s,-4.789),10.483,s===88.72||s===318.67]);
 overhead(g,p,poles);
 // The support at Dempsey has a simple projecting streetlight arm.
 const [x,z]=at(532.1,-4.789),[u,v]=at(532.1,-1.243);
 p.tube([x,7.152,z],[u,7.371,v],.046,steel,6);
 p.tube([x,7.706,z],[u,7.371,v],.024,steel,5);
 g.box(u,7.264,v,.335,.144,.844,steel);
 g.box(u,7.251,v,.263,.052,.581,0xe2e0cd);
 for(const [s,d,dir] of [[210,-4.8,-1],[704.84,4.76,1],[909.88,-4.763,-1]]){
  p.standard(...at(s,d),face(s,dir),p.speed,.574,.728,1.978)
 }
 const [a,b]=at(97.3,6.906);
 g.streetAsset('hydrant',a,b,2.368,.246);
 g.at();
 g.pole(a,-.161,b,.217,.322,0x777168);
 g.streetAsset('hydrant',...at(652.02,-6.284),-.018,.236);
 g.at()
}

export function terhuneReview(g,p,paint,mark){
 const line=corridor(g.town.network.roads);
 g.at();
 const next=center(paint,p,mark,line);
 verges(g,line);
 fork(g,p,mark,line);
 warnings(g,p,line,paint);
 gardens(g,line);
 equipment(g,p,line);
 g.at();
 return next
}
