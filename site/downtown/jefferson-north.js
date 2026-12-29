// Street details between the school bend and US 206. The paired photographs
// and the displaced views in jefferson-x-07…15 support the order and side.
// Along-road offsets, sign sizes, fence lengths and heights are estimates.
import {overhead} from './approaches.js';
const {PI,cos,sin,hypot,atan2}=Math;

// Station 1559.52 is the mapped junction with Mount Lucas. Positive offsets
// run toward a northbound walker's right. Use each actual centerline segment.
function axis(roads){
 const part=id=>roads.find(r=>r.id===id).path;
 const one=part(11644642),path=[...one,...part(11645360).slice(1)];
 const d=[0];
 for(let i=1;i<path.length;i++)d.push(d[i-1]+hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
 const zero=d[one.length-1]-1559.52431;
 return (m,off=0)=>{
  const i=d.findIndex(r=>r>=m+zero),[x,z]=path[i-1],[u,v]=path[i];
  const a=atan2(x-u,z-v),t=m+zero-d[i-1];
  return [x-t*sin(a)+off*cos(a),z-t*cos(a)-off*sin(a),a]
 }
}

// The yellow pair bends around the grass triangle and breaks into short
// dashes at Red Hill. It ends at the nose of the refuge on the State end.
export function jeffersonLine(path,mark,p){
 if(path[0][0]!==477.35||path[0][1]!==-1850.19||path.at(-1)[0]!==382.23)return false;
 const [,first,[x,z],...tail]=path;
 const run=[first,[478.922,-1904.09]];
 for(let i=1;i<=12;i++){
  const t=i/12,r=1-t;
  run.push([x-.358*r*r-10.31*t*t,z+12.26*r*r-5.373*t*t])
 }
 run.push(...tail.slice(0,-1));
 for(let i=1;i<run.length;i++){
  if(i>=8&&i<=13&&i%2===0)continue;
  const [a,b]=run[i-1],[c,d]=run[i],l=hypot(c-a,d-b);
  for(const u of [-.116,.116]){
   const dx=(b-d)*u/l,dz=(c-a)*u/l;
   mark([a+dx,b+dz],[c+dx,d+dz],.107,p.yellow)
  }
 }
 return true
}

export function jeffersonNorth(g,p,mark,school,walking,arrow){
 const frame=axis(g.town.network.roads);
 const at=(m,offset=0)=>frame(m,offset).slice(0,2);
 const line=(a,b,offset,w=.109,color=p.white)=>mark(at(a,offset),at(b,offset),w,color,.027);
 const bar=(d,a,b,w=.36)=>mark(at(d,a),at(d,b),w,p.white,.028);
 const post=(m,u,h=2.78,turn=0,base=.14)=>{
  const [x,z,a]=frame(m,u);
  g.at(x,z,a+turn);
  g.pole(0,base,0,.033,h-base,0x555d54,.031,8);
  g.trunks.push([x,z,.06])
 };
 const stop=(m,u,turn,tag)=>{
  post(m,u,2.74,turn);
  const rim=j=>g.xyz(.386*cos((j+.5)*PI/4),2.36+.386*sin((j+.5)*PI/4),.044);
  for(let j=0;j<8;j+=2)g.quad(g.xyz(0,2.36,.044),rim(j+2),rim(j+1),rim(j),0x969c99);
  g.wall(0,1.968,.052,.784,.784,0xffffff,p.stopChambers);
  if(tag)p.face(tag,0,1.715,.043,.56,.219,.029)
 };
 // The near crossing at 191 is on the bend, with seven staggered bars.
 for(let j=-3;j<=3;j++)line(807.1,809.16,j*.955,.514);
 const chevron=p.plate('Jefferson chevron',192,260,c=>{
  c.fillStyle='#f4bf38';c.fillRect(0,0,192,260);c.fillStyle='#252526';
  c.beginPath();for(const [x,y] of [[9,4],[102,4],[183,130],[102,256],[9,256],[89,130]])c.lineTo(x,y);
  c.closePath();c.fill()
 });
 for(const m of [817.7,825.9,833.9]){
  const [x,z]=at(m,-3.891);
  p.standard(x,z,-.19,chevron,.504,.667,1.137)
 }
 post(808.64,-3.85,2.81,.129);
 g.wall(0,1.942,.06,.879,.879,0xfffee9,school('Jefferson bend',null));
 p.standard(...at(777.85,-3.88),PI-.036,p.speed,.558,.716,1.993);
 g.streetAsset('hydrant',...at(790,-3.86),PI/2,.24);
 // 236 shows the red rim from the approach. 246 sees the plain back.
 const yieldPlate=p.plate('Jefferson yield',260,230,c=>{
  for(const [s,col] of [[1,'#ebe8d9'],[.945,'#bf352b'],[.66,'#fffdf3']]){
   c.beginPath();c.moveTo(130-129*s,77-75*s);c.lineTo(130+129*s,77-75*s);
   c.lineTo(130,77+151*s);c.closePath();c.fillStyle=col;c.fill()
  }
  p.print(c,'YIELD',130,74,110,38,'#af2c22')
 },true);
 const yieldAt=(m,u,a)=>{
  post(m,u,2.667,a);
  const tri=(x,y)=>g.xyz(x,1.94+y,.035);
  g.quad(tri(-.41,.723),tri(.41,.723),tri(0,0),tri(0,0),0x999b97);
  g.wall(0,1.933,.055,.838,.741,0xffffff,yieldPlate)
 };
 yieldAt(898,3.855,0);

 // The warning sequence repeats on both Terhune approaches. The legends
 // face approaching traffic, not the direction of the underlying polyline.
 const black='#252323',gold='#ebaf37';
 const warn=p.plate('Jefferson stop warning',300,300,c=>{
  c.fillStyle=gold;c.strokeStyle=black;c.lineWidth=5;c.beginPath();
  for(const [x,y] of [[150,6],[294,150],[150,294],[6,150]])c.lineTo(x,y);
  c.closePath();c.fill();c.stroke();
  c.beginPath();c.fillStyle='#ae211c';
  for(let i=0;i<8;i++)c.lineTo(150+62*cos(PI/8+i*PI/4),178+62*sin(PI/8+i*PI/4));
  c.closePath();c.fill();c.strokeStyle='#f2d497';c.lineWidth=3;c.stroke();
  c.fillStyle=black;c.fillRect(138,70,24,31);c.beginPath();c.moveTo(103,75);c.lineTo(150,30);c.lineTo(197,75);c.fill()
 },true);
 const plaque=p.plate('Jefferson stop plaque',212,165,c=>{
  c.fillStyle=gold;c.fillRect(0,0,212,165);c.strokeStyle=black;c.lineWidth=7;c.strokeRect(6,6,200,153);
  p.print(c,'STOP',106,50,149,59,black);p.print(c,'AHEAD',106,115,171,60,black)
 });
 const allWay=p.plate('Jefferson all way',280,110,c=>{
  c.fillStyle='#ab2822';c.fillRect(0,0,280,110);c.strokeStyle='#faf6e9';c.lineWidth=5;c.strokeRect(7,7,266,96);
  p.print(c,'ALL WAY',140,58,230,58,'#fffbe9')
 });
 const words=['STOP','AHEAD'].map(s=>p.plate('Jefferson '+s,512,300,c=>{
  p.print(c,s,256,159,490,373,'#fffef4')
 },true));
 for(const [m,dir,edges] of [[979,1,[1]],[1081,-1,[-1]],[1188,1,[-1,1]],[1273,-1,[-1,1]]]){
  const r=dir>0?0:PI;
  for(const side of edges){
   post(m,3.90*side,2.942,r);
   p.face(plaque,0,1.793,.045,.56,.421,.024);
   const pt=(x,y)=>g.xyz(x,2.789+y,.042);
   g.quad(pt(-.475,0),pt(0,.475),pt(.475,0),pt(0,-.475),0x979b94);
   g.wall(0,2.293,.063,.991,.991,0xffffff,warn)
  }
  for(const [i,word] of words.entries()){
   const [x,z,a]=frame(m+(i?-.8:-4.8)*dir,1.69*dir);
   g.at(x,z,a+r);g.floor(0,.029,0,i?2.49:2.17,2.04,0xede9d6,word)
  }
 }
 // Valley has paired yellow approach lines and short transverse bars.
 // Terhune is the all-way stop, where no yellow line was visible.
 for(const d of [1,-1]){
  const near=d>0?1021.05:1042.81,turn=d>0?0:PI;
  for(const u of [-.121,.121])line(near,near-d*16.5,u,.103,p.yellow);
  bar(near,.12*d,3.14*d);
  for(let j=0;j<5;j++)bar(near-d*(16.5+j*.661),.27*d,3.16*d,.179);
  for(const side of [-1,1]){
   stop(near+d*.69,3.92*side,turn);
   stop(d>0?1225.26:1243.81,3.90*side,turn,allWay)
  }
  bar(d>0?1224.92:1244.12,.11*d,3.22*d)
 }
 g.streetAsset('hydrant',...at(1022.62,3.931),-PI/2,.226);
 g.streetAsset('hydrant',...at(1242.41,-4.465),PI/2,.245);

 // Leave gaps for curb returns, paths and service drives. The slatted
 // timber is seen from 321 and 323. The split rail is south of 453.
 function run(from,to,u,height,rail=false){
  const n=Math.ceil((to-from)/2.16),span=(to-from)/n;
  for(let j=0;j<=n;j++){
   const [x,z,a]=frame(from+j*span,u);
   g.at(x,z,a);
   g.box(0,-.139,0,.113,height+.18,.116,rail?0x82735a:0xb29878);
   if(j===n)break;
   if(rail){
    for(const h of [.35,.774])g.box(0,h,-span/2,.086,.123,span,0x73634d)
   }else{
    g.box(0,-.122,-span/2,.076,height+.10,span,0xc6ac88);
    for(let k=0;k<9;k++)g.box(-.041,-.09,-span*(k+.5)/9,.013,height+.043,.014,0x937f69);
    g.box(0,height-.075,-span/2,.12,.075,span,0xdbc49a)
   }
  }
 }
 run(1198.7,1225.4,8.73,1.698);
 run(1326.2,1346.5,-7.01,1.04,true);
 g.at();
 for(let j=0;j<15;j++)g.plant(...at(1326.6+1.34*j,-6.479),.36+.19*g.rnd(),.47,0x859760,6);

 // The rectangular solar panel shares the timber pole at 432.
 const supports=[822,861,925,983,1024,1086,1150,1212,1247,1301,1351,1411,1461,1514.35];
 const poles=supports.map(m=>[...at(m,m<940?5.92:5.88),10.31]);
 overhead(g,p,poles);
 g.at();
 for(const [x,z] of poles)g.pole(x,-.16,z,.164,.273,0x66553e,.154,10);
 g.at(...at(1514.35,5.88),-.248);
 g.box(0,4.31,.171,1.451,.52,.073,0xd1d2c8);
 for(let i=0;i<6;i++)for(let j=0;j<2;j++)g.box((i-2.5)*.23,4.343+j*.228,.213,.222,.215,.011,0x364453);
 p.standard(...at(1510,3.898),-.042,p.noParking,.36,.502,1.982);

 // Low planting opposite the open triangle. Keep the existing taller
 // trunks and leave the crossing, drive and adjacent paths unobstructed.
 for(let j=0;j<18;j++)g.plant(...at(1577+1.72*j,-7.64),.84+.42*g.rnd(),1.18,0x68814e,9);
 for(const [x,z] of [[487.62,-1879.82],[488.38,-1894.63]]){
  g.tree(x,z,4.23,.716);
  g.pole(x,-.145,z,.082,.22,0x4d4337,.073,7);
  g.trunks.push([x,z,.087])
 }

 // Laurel Road's two crossings meet at the green pedestrian marker.
 // The transverse stop line is across Laurel only.
 const along=(x,z,a,u,t)=>[x+cos(a)*u+sin(a)*t,z-sin(a)*u+cos(a)*t];
 const laurel=(u,t)=>along(423.18,-1934.77,-.635,u,t);
 for(let j=-3;j<=3;j++)mark(laurel(.951*j,-1.112),laurel(.951*j,1.112),.499,p.white,.027);
 mark(laurel(.102,2),laurel(3.26,2),.354,p.white,.027);
 for(const u of [-.114,.114])mark(laurel(u,2),laurel(u,24.8),.109,p.yellow);
 for(let j=-4;j<=4;j++)line(1674.04+j*.125,1676.06+j*.125,j*.931,.528);
 p.standard(...laurel(-3.824,5.68),PI-.635,p.speed,.543,.739,2.027);
 const corner=laurel(4.288,2.24);
 g.at(...corner,2.56);g.pole(0,.129,0,.034,2.85,0x5d604e,.032,7);
 p.face(arrow,0,1.894,.051,.643,.315,.034);
 g.wall(0,2.246,.058,.98,.98,0xffffff,walking);
 g.trunks.push([...corner,.058]);
 // A small island splits the final approach. The sign post stands
 // just left of the centerline to leave the existing through route clear.
 const outline=[[1752.6,-.38],[1753.2,-.714],[1758.9,-1.237],[1759.42,-.94],
  [1759.5,1.37],[1759.18,1.54],[1756.23,.643],[1753.14,-.03]];
 const pt=([m,u],h)=>{const [x,z]=at(m,u);return [x,h,z]};
 const hub=pt([1756.6,.03],.146);
 for(let i=0;i<outline.length;i++){
  const a=outline[i],b=outline[(i+1)%outline.length];
  g.quad(hub,pt(b,.146),pt(a,.146),hub,0xe2dcc7);
  g.quad(pt(a,.006),pt(a,.146),pt(b,.146),pt(b,.006),0xc7c2ae)
 }
 const keep=p.plate('Jefferson keep right',238,389,c=>{
  c.fillStyle='#f8f7ee';c.fillRect(0,0,238,389);c.strokeStyle=black;c.lineWidth=5;
  c.strokeRect(4,4,230,222);c.strokeRect(4,230,230,155);
  c.fillStyle=black;c.fillRect(132,85,22,100);c.fillRect(85,85,63,21);
  c.beginPath();c.moveTo(49,94);c.lineTo(95,55);c.lineTo(95,135);c.fill();
  c.strokeStyle='#b42f2b';c.lineWidth=16;c.beginPath();c.arc(119,115,91,0,PI*2);c.stroke();
  c.beginPath();c.moveTo(57,52);c.lineTo(180,179);c.stroke();
  p.print(c,'KEEP',119,275,193,65,black);p.print(c,'RIGHT',119,347,201,67,black)
 });
 p.standard(...at(1754.55,-.463),.972,keep,.536,.883,1.57);
 bar(1757.89,1.186,4.115);
 stop(1757.15,4.95,0);
 g.at()
}
