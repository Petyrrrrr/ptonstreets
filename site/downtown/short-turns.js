// Photo-based estimates on the existing curbs. See the lincoln-x,
// spring-x and chambers-x records for the dates and limits of the views.
import {hedgeLeaves} from './east-finishes.js';
const {PI,sin,cos}=Math;
const white=0xf6f3e9;
function lincoln(g,p,mark){
 // The narrow yellow edge follows the brick stoops west of #11.
 mark([123.652,-97.885],[140.144,-98.229],.121,p.yellow,.028);
 p.standard(139.026,-105.598,1.019,p.noParking,.337,.47,1.602);
 // Weathered side boards, open toward the road.
 for(const x of [137.241,141.51]){
   for(const a of [-.636,.636])g.box(x,-.06,-108.618+a,.097,1.881,.105,0xb89776);
   for(let j=0;j<9;j++)g.box(x,.134,-109.196+j*.143,.054,1.506,.132,0x9a8269)
 }
 for(const x of [138.37,140.43]){
   g.box(x,-.097,-108.65,1.696,1.313,1.153,0x435749);
   g.box(x,1.212,-108.65,1.75,.114,1.199,0x313c38)
 }
}

function spring(g,p,mark){
 const x=220.43,z=-138.364;
 g.at(x,z,-PI/2+.01873);
 g.pole(0,.088,0,.039,2.697,0x777974,.036,7);
 const point=i=>g.xyz(.397*cos((i+.5)*PI/4),2.323+.397*sin((i+.5)*PI/4),.039);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.323,.039),point(i),point(i+1),point(i+2),0x919691);
 g.wall(0,1.925,.051,.796,.796,white,p.stopChambers);
 g.trunks.push([x,z,.066]);g.at();
 mark([220.989,-143.212],[221.07,-139.016],.393,p.white,.028);
 // Short white corners at the ends of the south parking bays.
 const edge=x=>-141.89-(x-141.58)*.01873;
 for(let i=0;i<5;i++){
   const u=181.057+i*6.61;
   for(const d of [.036,6.521]){
     const x=u+d,t=edge(x)+2.264;
     mark([x,t],[x,t+.673],.093);
     mark([x,t],[x+(d<1?.644:-.644),t],.093)
   }
 }
 p.standard(214.274,edge(214.274)+4.901,-1.533,p.parking,.355,.519,1.926);
 g.at(194.602,edge(194.602)+6.87,.018728);
 g.box(0,-.166,0,12.812,1.719,.829,0xc4ce95,hedgeLeaves,1.04);
 g.at();
 for(let j=0;j<27;j++){
   const x=188.401+j*.477;
   g.plant(x,edge(x)+6.87,1.544,.482,0x73804a,7)
 }
 g.at()
}
function chambers(g,p){
 const yieldSign=p.plate('Bayard slip yield',260,230,c=>{
   for(const [s,col] of [[1,'#ebe8d9'],[.945,'#bf352b'],[.66,'#fffdf3']]){
     c.beginPath();c.moveTo(130-129*s,77-75*s);c.lineTo(130+129*s,77-75*s);
     c.lineTo(130,77+151*s);c.closePath();c.fillStyle=col;c.fill()
   }
   p.print(c,'YIELD',130,74,110,38,'#af2c22')
 },true);
 const x=-222.653,z=-315.314;
 g.at(x,z,-2.688);
 g.pole(0,.105,0,.037,2.673,0x757672,.036,7);
 const tip=(u,y)=>g.xyz(u,1.938+y,.042);
 g.quad(tip(-.413,.722),tip(.413,.722),tip(0,0),tip(0,0),0x9c9d96);
 g.wall(0,1.933,.054,.836,.738,white,yieldSign);
 g.trunks.push([x,z,.065]);g.at();
}

export function shortTurns(g,p,paint,mark){
 lincoln(g,p,mark);
 spring(g,p,mark);
 chambers(g,p);
 return paint
}
