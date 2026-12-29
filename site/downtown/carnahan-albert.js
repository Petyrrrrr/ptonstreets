// June 2026. Map the verge and road markings in local metres north
// (-z), d positive east. Individual drives and footpaths are retained.
// Post locations and the extent of each pavement finish are estimates.
import {overhead} from './approaches.js';
const {PI,hypot,atan}=Math;

function carnahan(g,p,mark){
 const q=7.07/190.45,c=1/hypot(1,q),yaw=-atan(q);
 const at=(s,d=0)=>[153.4+(s-939.56)*q+d*c,-s+d*q*c];
 // Only the west walk is continuous. The concrete on the east lawn
 // is a set of short paths to the curb, separated by asphalt drives.
 function strip(a,b,key){
   const [tint,scale]=key==='grass'?[0xe0e5bf,9.45]:key==='asphalt'?[0xb9b8b7,11]:[0xd5cfc5,1.75];
   function pt(t,r){const [x,z]=at(t,r);return [x,.163,z]}
   const row=[pt(a,3.508),pt(a,5.294),pt(b,5.294),pt(b,3.508)];
   g.quad(...row,tint,key,1,1,1,row.flatMap(([x,,z])=>[x/scale,-z/scale]))
 }
 const paths=[957.847,995.15,1020.069,1041.862,1063.938,1086.219,1107.535];
 const drives=[970.345,986.333,1027.124,1032.22,1076.244,1116.637];
 const breaks=[...paths.map(x=>[x,.56,'concrete']),...drives.map(x=>[x,1.341,'asphalt'])];
 let prev=939.97;
 for(const [x,w,k] of breaks.sort((a,b)=>a[0]-b[0])){
   strip(prev,x-w,'grass');strip(x-w,x+w,k);prev=x+w
 }
 strip(prev,1124.29,'grass');
 // The short pair runs only to the Henry stop. The school approach owns
 // the bars at the far end.
 for(const d of [-.116,.116])mark(at(939.72,d),at(956.26,d),.107,p.yellow);
 const poles=[947.46,980.963,1019.075,1065.311,1119.983];
 overhead(g,p,poles.map((s,i)=>[...at(s,3.83),10.31,i===4?2:i===3]));
 for(const s of poles.slice(-2)){
   g.at(...at(s,3.83),yaw);
   p.tube([-.021,7.703,0],[-1.843,8.289,0],.044,0x918d87,6);
   g.box(-2.026,8.174,0,.483,.134,.256,0x969896)
 }
 g.at();
 // Parking panels seen on edge. Do not infer hours from other blocks.
 const key=p.plate('Carnahan parking',178,264,c=>{
   c.fillStyle='#fafaf2';c.fillRect(0,0,178,264);
   c.strokeStyle='#b23c32';c.lineWidth=4;c.strokeRect(6,6,166,252);
   p.print(c,'NO',89,47,131,47,'#b23c32');
   p.print(c,'PARKING',89,94,155,35,'#b23c32')
 });
 for(const [s,d] of [[950.667,3.83],[974.84,3.83],[992.424,-3.82],[1072.91,-3.82]]){
   p.standard(...at(s,d),yaw+(d>0?PI:0),key,.317,.485,1.896)
 }
 // Low timber rail beside the path north of number 14.
 g.at(...at(991.206,6.236),yaw);
 for(let i=-2;i<=2;i++)g.box(0,-.122,1.379*i,.103,1.125,.103,0x948062);
 for(const y of [.344,.798])g.box(-.052,y,0,.067,.122,5.53,0xab9677);
 g.at();
 for(const [s,d,h] of [[947.81,-3.85,6.68],[964.42,3.876,4.721],[984.24,-3.847,5.15],
  [999.62,3.85,5.256],[1007.72,-3.82,5.426],[1036.88,3.843,4.322],
  [1051.34,-3.85,5.416],[1089.859,3.84,6.244],[1104.84,-3.843,4.69],[1113.941,3.82,5.941]]){
   const [x,z]=at(s,d);
   g.tree(x,z,h,.89);g.trunks.push([x,z,h*.017])
 }
}

// Use the existing five mapped crossing axes, including the west
// leg on Pauline. Keep the separate Franklin zebra at the other end.
const pavers=new Set([9407638453,9407638455,5527086209,9407638470,9407638473]);
function crossings(g,paint){
 for(const [x,z,t,w,,id] of paint.crossings){
   if(!pavers.has(id))continue;
   g.at(x,z,-t);
   g.floor(0,.024,0,2.22,w,0xda9c8a,'masonry',1.24,w/1.79);
   for(const k of [-1,1]){
     g.floor(k*1.192,.026,0,.176,w,0xf9ecd5,'concrete',.091,w*.52);
     g.floor(0,.166,k*(w/2+.384),1.77,.615,0xb35945,'masonry',1,.35)
   }
 }
 g.at()
}

// The Albert elevation looks across the road at the restaurants.
// Pale horizontal concrete strips sit over the open deck. Use the
// same origin, height anchor and floor levels as garage() in nassau-henry.
function garageEdge(g){
 g.at(169.525,-914.365,PI-.03193);
 g.level(156.084,-914.748,()=>{
   for(const [y,h] of [[3.012,1.444],[6.201,1.562]]){
     g.box(61.303,y,-30.023,.065,h,47.53,0xd8cbb5,'concrete',3.7)
   }
 });
 g.at()
}

function albert(g,p,mark){
 const yaw=-atan(.03624),at=(s,d=0)=>[98.56+(s-817.46)*.03624+d,-s+.03624*d];
 // A flush lane of pale concrete with brick transverse bands
 // through the shared court. Band spacing is approximate.
 g.at(...at(811.497),yaw);
 g.floor(0,.021,0,6.995,37.12,0xe6ddce,'concrete',3.938,20.91);
 for(const d of [-1,1])g.floor(d*4.405,.163,0,1.777,37.12,0xd5a18a,'masonry',1,20.74);
 for(const [s,w] of [[793.782,1.634],[798.122,.617],[803.472,1.619],[808.048,.631],
    [813.571,1.697],[818.368,.618],[823.817,1.656],[828.782,.626]]){
   g.floor(0,.024,811.497-s,6.995,w,0xd29f8e,'masonry',3.92,w/1.79)
 }
 g.at();
 // Short parking dividers give way to yellow edges inside the brick
 // piers, opening back out by the two gravel beds.
 for(const d of [-1,1]){
   const bend=[[854.711,3.397],[850.826,3.392],[848.793,3.003],[847.86,2.91],
    [836.955,2.91],[835.973,3.126],[834.531,3.412],[830.114,3.412]];
   for(let j=1;j<bend.length;j++){
     const pt=([s,l])=>at(s,d*l);
     mark(pt(bend[j-1]),pt(bend[j]),.14,p.yellow,.029)
   }
   for(const s of [850.007,854.613])mark(at(s,d*2.05),at(s,d*3.409),.109,p.white,.028)
 }
 mark(at(830.109,3.412),at(793,3.412),.125,p.yellow,.029);
 // Arrows face Franklin in both approaches.
 const arrow=p.plate('Albert arrow',184,328,c=>{
   c.fillStyle='white';c.beginPath();
   for(const [x,y] of [[92,0],[184,163],[121,132],[121,325],[63,325],[63,132],[0,163]])c.lineTo(x,y);
   c.fill()
 },true);
 for(const s of [832.42,771.232,752.53]){
   g.at(...at(s),yaw+PI);g.floor(0,.03,0,1.184,2.523,p.white,arrow)
 }
 // Accessible bay east of the road and yellow hatching opposite.
 const access=p.plate('Albert accessible space',212,212,c=>{
   c.fillStyle='#2561a5';c.fillRect(0,0,212,212);
   c.fillStyle='white';c.beginPath();c.arc(85,36,15,0,2*PI);c.fill();
   c.strokeStyle='white';c.lineWidth=12;c.beginPath();c.arc(83,132,46,.38,1.47*PI);c.stroke();
   c.beginPath();c.moveTo(85,51);c.lineTo(96,111);c.lineTo(141,111);c.lineTo(163,154);c.lineTo(184,148);c.stroke();
   c.beginPath();c.moveTo(93,83);c.lineTo(132,83);c.stroke()
 });
 g.at(...at(780.296,2.549),yaw+PI);
 g.floor(0,.027,0,1.236,1.236,0xffffff,access);
 g.at();
 for(const d of [-3.41,-2.553])mark(at(784.525,d),at(775.294,d),.114,p.yellow);
 for(let i=0;i<9;i++)mark(at(775.36+i,-3.41),at(776.14+i,-2.553),.094,p.yellow,.027);
 for(const s of [777.348,783.287])mark(at(s,1.733),at(s,3.406),.111,0x417bb7);
 mark(at(777.348,1.733),at(783.287,1.733),.111,0x417bb7);
 const ten=p.plate('Albert speed',244,310,c=>{
   c.fillStyle='#faf8ed';c.fillRect(0,0,244,310);
   c.strokeStyle='#252827';c.lineWidth=6;c.strokeRect(6,6,232,298);
   for(const [word,y,h] of [['SPEED',58,56],['LIMIT',118,54],['10',219,145]])p.print(c,word,122,y,211,h,'#252827')
 });
 p.standard(...at(771.911,-3.791),yaw+PI,ten,.578,.73,1.816);
 const parking=p.plate('Albert garage parking',244,310,c=>{
   c.fillStyle='#194579';c.fillRect(0,0,244,310);
   p.print(c,'P',122,107,191,174,'white');
   p.print(c,'←',122,242,204,82,'white')
 });
 p.standard(...at(860.148,3.85),yaw,parking,.468,.593,1.813);
 for(const s of [795.63,797.48,800.76,804.33,809.34,813.92])for(const side of [-1,1]){
   const [x,z]=at(s,side*3.791);
   g.pole(x,.131,z,.091,.924,0x303030,.086,8);
   g.pole(x,.966,z,.096,.045,0x565452,.096,8);
   g.trunks.push([x,z,.092])
 }
 // Planting beds on both approaches to the span, clear of the
 // yellow edges and sidewalks. Leave both openings to the plaza.
 for(const side of [-1,1])for(const s of [836.012,847.882]){
   g.at(...at(s,side*3.615),yaw);
   g.box(0,.034,0,.871,.233,2.723,0xaca293,g.ashlar,.847);
   g.floor(0,.272,0,.771,2.617,0xc9beaa,'concrete',.36,1.7);
   g.at();
   for(let i=-2;i<=2;i++){
     const [x,z]=at(s+i*.476,side*3.628);
     g.plant(x,z,.664,.368,0x708353,6);
     g.plant(x,z,.794,.214,0x927db1,4)
   }
   g.trunks.push([...at(s,side*3.807),.226])
 }
 garageEdge(g)
}

export function carnahanAlbert(g,p,paint,mark){
 carnahan(g,p,mark);
 crossings(g,paint);
 albert(g,p,mark);
 return {...paint,crossings:paint.crossings.filter(c=>!pavers.has(c[5]))}
}
