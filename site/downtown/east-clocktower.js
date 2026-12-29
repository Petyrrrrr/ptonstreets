// Clocktower Cabana, Princeton Shopping Center. See shopping-center-green.md.
// The small masonry square and its much wider canopy have different outlines.
// All four faces share the same local sill and the same illustrated clock.
import {anchor} from './east-houses.js';
import {blockFootprint} from './east-footprint.js';

const {PI,sin,cos}=Math;
const cream=0xfffbef,white=0xfffffc,metal=0x22262b,copper=0x9d5d3c;

function clockDial(h){
 return h.canvas('Harrison courtyard dial',512,512,g=>{
  g.fillStyle='#d7d9d4';
  g.fillRect(0,0,512,512);
  g.translate(256,256);
  g.beginPath();
  g.arc(0,0,234,0,2*PI);
  g.fillStyle='#f8f6e8';
  g.fill();
  g.lineWidth=13;
  g.strokeStyle='#40494a';
  g.stroke();
  g.fillStyle='#303b3f';
  for(let i=0;i<60;i++){
   g.fillRect(i%5?-2:-6,-219,i%5?4:12,i%5?11:38);
   g.rotate(PI/30);
  }
  // A static reading like the other architectural clocks in the scene.
  for(const [angle,length,width] of [[-55,126,18],[60,177,12]]){
   g.save();
   g.rotate(angle*PI/180);
   g.fillRect(-width/2,-length,width,length+25);
   g.restore();
  }
  g.beginPath();
  g.arc(0,0,17,0,2*PI);
  g.fill();
 });
}

// Three high points per side, with the low folds returning towards the
// service window. The exterior zigzag remains visible from below.
function awning(h){
 const {xyz,quad,box}=h;
 const outer=3.86,inner=2.04;
 const point=(i,r)=>xyz((i*.5-1)*r,r===inner?3.69:i%2?2.585:3.69,r);
 for(let i=0;i<4;i++){
  const a=point(i,outer),b=point(i+1,outer),c=point(i+1,inner),d=point(i,inner);
  // Divide at the valley, mirroring the fold from one panel to the next.
  if(i%2)quad(a,b,c,d,0x393d42);
  else quad(b,c,d,a,0x292f36);
  const lip=p=>[p[0],p[1]-.071,p[2]];
  quad(lip(a),lip(b),b,a,metal);
  for(let j=0;j<6;j++){
   const t=(j+.5)/6;
   box(((i+t)*.5-1)*outer,a[1]*(1-t)+b[1]*t-.107,outer,.046,.054,.046,0xffdf9f);
  }
 }
 // Slender horizontal struts under the pleats.
 for(const x of [-1.93,1.93])box(x,2.533,2.925,.057,.057,1.87,metal);
}

// A run of open metal stools sits just outside each timber ledge.
function counter(h){
 const {box,wall}=h;
 box(0,.11,2.047,3.99,1.059,.106,cream);
 box(0,.13,2.102,4,.14,.058,0x807e75);
 box(0,1.136,2.279,4.06,.11,.498,copper);
 wall(0,1.25,2.04,3.35,1.178,0x69777e,'arGlass');
 for(let i=0;i<=6;i++){
  const x=(i-3)*.551;
  box(x,1.223,2.067,i%3?.029:.063,1.218,.058,metal);
 }
 for(let i=0;i<=3;i++)box(0,1.232+.397*i,2.066,3.37,.035,.069,metal);
 box(0,2.44,2.049,3.953,.074,.202,white);
 box(0,2.547,2.054,3.976,.066,.154,metal);
 for(const x of [-1.02,-.34,.34,1.02]){
  const frame=0xb8c0b6;
  box(x,.898,2.905,.373,.058,.363,0xe4e4d9);
  for(const side of [-1,1]){
   for(const z of [2.77,3.041])box(x+side*.139,.154,z,.024,z>3?1.094:.748,.024,frame);
   box(x+side*.139,.442,2.905,.022,.022,.29,frame);
  }
  for(const y of [.425,1.115,1.23])box(x,y,3.041,.295,.024,.024,frame);
 }
}

export function clocktower(h,x,z,angle){
 const {box,quad,xyz,wall}=h;
 const m=anchor(h,x,z,angle),dial=clockDial(h);
 blockFootprint(h.solids,[[-2.09,-2.09],[2.09,-2.09],[2.09,2.09],[-2.09,2.09]].map(p=>m.point(...p)),.15);
 h.level(x,z,()=>{
  box(0,-.1,0,4.066,3.837,4.066,cream);
  box(0,3.695,0,4.094,.671,4.094,0x272a2e);
  box(0,4.268,0,4.771,.101,4.771,metal);
  box(0,5.285,0,.18,.121,.18,metal);
  // The upper cage is open all the way around, including below the dial.
  box(0,9.589,0,3.54,.13,3.54,white);
  box(0,9.711,0,3.316,2.585,3.316,0xe1e1d8);
  box(0,12.288,0,3.54,.179,3.54,white);
  box(0,12.463,0,3.864,.115,3.864,cream);
  for(let i=0;i<4;i++){
   const turn=i*PI/2;
   m.move(0,0,turn);
   box(1.979,.087,1.979,.238,3.623,.238,white);
   counter(h);
   awning(h);
   for(let j=-8;j<=8;j++)box(j*.234,3.712,2.054,.065,.568,.068,0x464749);
   quad(xyz(-2.385,4.37,2.385),xyz(2.385,4.37,2.385),
        xyz(.09,5.365,.09),xyz(-.09,5.365,.09),0x42454b);
   box(1.795,3.683,1.795,.174,8.787,.174,white);
   for(const y of [6.69,9.516,12.302])box(0,y,1.796,3.5,.167,.146,white);
   wall(0,9.702,1.666,2.581,2.581,0xffffff,dial);
   // Leave the intervening corners and the area below the canopy open.
   for(const u of [-1.02,-.34,.34,1.02]){
    const p=m.point(cos(turn)*u+sin(turn)*2.905,cos(turn)*2.905-sin(turn)*u);
    h.trunks.push([...p,.233]);
   }
  }
 });
 h.at();
 h.shadow(x,.178,z,9.8,9.8);
}
