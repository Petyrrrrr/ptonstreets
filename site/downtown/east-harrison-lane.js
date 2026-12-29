// Northbound side of North Harrison, from the Avalon drive to Terhune.
// See evidence/shopping-center-harrison.md. In the parking frame u grows
// toward the pharmacy and v grows across Harrison. Northbound is -u.
import {anchor,pave} from './east-houses.js';
import {harrisonPost} from './harrison-review.js';

const chalk=0xf8f7eb,green=0x74af46;
const {PI,sin,cos,abs}=Math;

// The curb wanders slightly relative to the shopping center footprint.
// Stationing comes from the three long edges of town.network.curbs.
// Carry the stripe straight across the drain recess at Valley Road.
function edge(u){
 // The curb at the apartments turns twice past the bank. Project the
 // three mapped segments into the existing shopping center frame.
 if(u< -289.855)return 29.575+.00824*(u+289.855);
 if(u< -258.536)return 29.884+.00987*(u+258.536);
 if(u< -178)return 29.87474-.000115*(u+178);
 if(u>142.118)return 30.397-.00610*(u-142.118);
 if(u>7.022)return 29.995+.002975*(u-7.022);
 return 29.995+.00065*(u-7.022);
}

// Paint the stencil once. Long white lines and chevrons are geometry,
// so they follow the street relief and stay sharp at a grazing angle.
function bicycle(h){
 return h.canvas('Harrison cycle stencil',512,256,g=>{
  g.fillStyle=g.strokeStyle='#fffdf4';
  g.beginPath();
  g.moveTo(9,128);g.lineTo(89,71);g.lineTo(89,111);g.lineTo(212,111);
  g.lineTo(212,145);g.lineTo(89,145);g.lineTo(89,185);
  g.closePath();g.fill();
  g.translate(367,128);g.rotate(-PI/2);
  g.lineWidth=11;g.lineJoin='round';g.lineCap='round';
  for(const x of [-65,65]){
   g.beginPath();g.arc(x,28,43,0,PI*2);g.stroke();
  }
  g.beginPath();
  g.moveTo(-65,28);g.lineTo(-35,-31);g.lineTo(50,-31);
  g.lineTo(-9,28);g.lineTo(-65,28);g.moveTo(-9,28);
  g.lineTo(-42,-51);g.moveTo(-59,-51);g.lineTo(-28,-51);
  g.moveTo(65,28);g.lineTo(43,-61);g.lineTo(68,-61);g.stroke();
 },'cutout');
}

function lane(h,m){
 const stencil=bicycle(h);
 m.move();
 // Lift the ink just above the existing drive aprons and road surface.
 const apron=u=>u>=-178&&u< -165||abs(u+132)<13||abs(u+4)<16||
  abs(u-65)<11||abs(u-140)<10||abs(u-225)<7;
 const level=u=>apron(u)?.058:.017;
 function stripe(a,b,v,w,color,y){
  const p=(u,t)=>h.xyz(u,y,edge(u)+t);
  h.quad(p(a,v+w),p(b,v+w),p(b,v),p(a,v),color);
 }
 function stretch(a,b){
  // Flexible posts with a flared rubber foot and two reflector bands.
  for(let u=a;u<b-.01;u+=3.35){
   const r=Math.min(u+3.35,b),y=level((u+r)/2);
   for(const v of [.19,2.06,3.12])stripe(u,r,v,.102,chalk,y);
   if(r-u<1.31)continue;
   h.quad(h.xyz(u,y,edge(u)+2.14),h.xyz(u+.195,y,edge(u)+2.14),
    h.xyz(u+1.279,y,edge(u+1.279)+3.14),h.xyz(u+1.084,y,edge(u+1.084)+3.14),chalk);
   const x=u+.639,z=edge(x)+2.64;
   // At 371, seven clear hatched bays lead up to a short group of
   // posts around the green crossing. See harrison-x-09 and -10.
   if(x< -178&&(x> -253||x< -301))continue;
   // Preserve both ways of reaching the shopping center on foot, even
   // though the long median is continuous in the street photographs.
   if(abs(x-63.1)<4.6||abs(x+172)<3.6||abs(x+152.31)<1.52||
      abs(x+123.61)<1.52||abs(x-181.59)<.96)continue;
   harrisonPost(h,x,z,y);
  }
 }
 // Five driveway openings, each with white end caps on the green bars.
 // The through arrows point to decreasing u. Flexible construction
 // barricades in the survey were temporary and are left out.
 for(const [a,b,n] of [[-290.35,-273.51,16],[-150.71,-125.31,18],[-15.92,-1.53,11],[133.27,145.72,10],[218.9,231.1,9]]){
  const step=(b-a)/n;
  for(let i=0;i<n;i++){
   const u=a+(i+.2)*step,r=u+.56*step;
   stripe(u,r,.19,.184,chalk,.061);
   stripe(u,r,.374,1.61,green,.061);
   stripe(u,r,1.984,.178,chalk,.061);
  }
  for(const [l,r] of [[a-5.52,a],[b,b+5.5]]){
   const border=b< -120?2.61:0;
   const x=(l+r)/2+(r===a?-border:border);
   stripe(x-2.73,x+2.73,.285,1.78,green,.062);
   h.floor(x,.068,edge(x)+1.175,3.06,1.374,0xffffff,stencil);
  }
 }
 for(const [a,b] of [[-335,-290.35],[-273.51,-178],[-178,-150.71],[-125.31,-15.92],[-1.53,133.27],[145.72,218.9]])stretch(a,b);
 for(const u of [-221,-80,-31,40,85,113,173,199]){
  h.floor(u,.042,edge(u)+1.175,3.07,1.386,0xffffff,stencil);
 }
 // Stop area across the vehicle lane before the Valley Road crosswalk.
 for(const u of [-122.16,-118.96])stripe(u,u+.142,3.19,3.2,chalk,.065);
 stripe(-122.018,-118.96,3.19,3.2,green,.065);
 h.floor(-120.45,.073,edge(-120)+4.8,2.45,1.496,0xffffff,stencil);
}

// Two white car arrows on the outbound lanes just north of Walgreens.
// The second has the opposite turn. The mid-block driveway is two-way.
function direction(h,m,u,v,turn){
 m.move(u,v);
 const y=.072;
 h.floor(0,y,-.64,.25,1.55,chalk);
 h.floor(.31*turn,y,.014,.78,.23,chalk);
 const pts=[[1.18,.024],[.54,-.47],[.54,.515],[1.18,.047]];
 h.quad(...pts.map(([x,z])=>h.xyz(x*turn,y,z)),chalk);
}

function mouths(h,e,m){
 m.move();
 // Older automatic sidewalk polygons run unbroken across curb cuts.
 // Put each crossing on a shallow, flush landing at sidewalk height.
 // At Valley the clear crossing is between the two signal posts.
 for(const [u,span] of [[225.1,10.3],[139.26,10.2],[-8.72,12.5],[-136.68,9.28]]){
  const v=edge(u),a=u-span/2,b=u+span/2;
  pave(e,a,b,v-2.18,v+.04,.156,0xb6b4b1,'asphalt');
  const n=Math.round(span/1.05),gap=span/n;
  for(let j=0;j<n;j++){
   const x=a+(j+.5)*gap;
   if(u===-8.72&&abs(x-u)<1.34)continue;
   h.floor(x,.166,v-1.081,.482,2.137,chalk);
  }
  for(const end of [a-.38,b+.38]){
   h.floor(end,.158,v-.991,.724,1.35,0xd99686);
   for(let x=-1;x<=1;x++)h.floor(end+.17*x,.162,v-.991,.037,1.27,0xde9f91);
  }
 }
 // The two crosswalks at Nomad end at a tapered pedestrian refuge.
 // Its short yellow nose splits into the double center line.
 const c=-8.72;
 const tile=(x,z)=>h.xyz(c+x,.174,z);
 h.quad(tile(-1.21,29.91),tile(1.21,29.91),tile(.24,25.4),tile(-.24,25.4),
  0xe6d7c4,'concrete');
 for(const d of [-1,1]){
  h.floor(c+d*.408,.18,28.82,.549,1.22,0xd99483);
  h.floor(c+d*.12,.061,21.53,.093,7.36,0xffda59);
  h.quad(h.xyz(c+d*.076,.061,25.21),h.xyz(c+d*.169,.061,25.21),
   h.xyz(c+d*.653,.061,27.13),h.xyz(c+d*.551,.061,27.13),0xffda59);
 }
 h.floor(c-3.36,.062,27.26,5.389,.348,chalk);
 h.floor(139.26,.062,21.75,.115,12.26,chalk);
 h.floor(139.26,.062,27.67,10.14,.353,chalk);
 h.floor(-136.68,.062,27.24,9.17,.356,chalk);
 direction(h,m,136.79,24.56,-1);
 direction(h,m,141.78,24.56,1);
 direction(h,m,c-3.24,25.06,-1);
 m.move(c+3.17,24.22,PI);
 // Incoming direction on the south side of the Nomad drive.
 h.floor(0,.072,-.676,.25,1.6,chalk);
 h.quad(...[[-.651,-.09],[-.04,.82],[.04,.82],[.651,-.09]].map(([x,z])=>h.xyz(x,.072,z)),chalk);
}

function exitSign(h,m){
 const key=h.canvas('Harrison one-way exit',256,256,g=>{
  g.fillStyle='#fffdf6';g.fillRect(0,0,256,256);
  g.fillStyle='#ba302a';g.beginPath();g.arc(128,128,123,0,2*PI);g.fill();
  g.fillStyle='#fffefa';g.fillRect(29,111,198,33);
  g.textAlign='center';g.font='bold 34px Arial';
  g.fillText('DO NOT',128,91,183);g.fillText('ENTER',128,197,149);
 });
 m.move(145.41,26.81,-.15);
 h.pole(0,.045,0,.033,2.36,0x63594e,.033,7);
 h.box(0,1.726,0,.763,.763,.061,0x9b9b95);
 h.wall(0,1.73,.036,.754,.754,0xffffff,key);
 h.trunks.push([...m.point(145.41,26.81),.048]);
}

// A single low panel faces the intersection. The side seen from the
// south is plain, with the printed name on the north side of the frame.
function monument(h,m,sc){
 const u=-116.24,v=23.38,angle=-.796;
 m.move(u,v,angle);
 h.box(0,-.043,0,5.74,.235,.766,0xb9b7ad,'concrete',1.74);
 for(const x of [-1.85,1.85])h.box(x,.18,0,.137,.214,.272,0x46423e);
 h.box(0,.31,0,5.474,1.386,.25,0x2f3331);
 h.box(0,.39,-.124,5.32,1.24,.022,0xedece3);
 sc.sign('301|PRINCETON SHOPPING CENTER',0,.388,.136,5.32,1.236,'#f7f5ec','#292d29','700','Georgia');
 for(let i=-6;i<=6;i++){
  const [x,z]=m.point(u+i*.44*cos(angle),v-i*.44*sin(angle));
  h.solids.push([x-.271,z-.271,x+.271,z+.271]);
 }
}

function verge(h,e,m){
 m.move();
 // The old islands were on the carriageway. Put the shade trees and
 // low planting on the parking side of the uninterrupted east walk.
 for(const [a,b] of [[-180,-142.45],[-131.78,-15.48],[-2.33,133.91],[144.69,165.3]]){
  pave(e,a,b,26.946,28.71,.097,0xbed09a,'grass');
 }
 // Follow the south edge of each opening. The walk at the pharmacy
 // is on the Walgreens side. The path by the 301 sign turns into
 // the lot along the signal, clear of the sign and island trees.
 for(const [a,b,n] of [[-131.78,-112,19.57],[-112,-51,23.24],
  [-2.33,8.17,18.91],[8.17,54.73,23.28],[54.73,77.23,23.11],
  [77.23,124.32,23.28],[124.32,133.91,20.46],[144.69,164.1,16.82]]){
  pave(e,a,b,n,27,.103,0xb0c58c,'grass');
 }
 pave(e,-122.44,-120.7,13.48,29.28,.139,0xe4d8c9,'concrete');
 pave(e,146.42,148.14,2.36,29.52,.138,0xe4d8c9,'concrete');
 // Both approaches from the street jump cross the grass between trees.
 // Keep its walking mask and cover the old median cut with lawn.
 pave(e,55.58,74.12,37.96,43.56,.146,0xc4d8af,'grass');
 // At the north path, the walk crosses a short lawn toward PNC.
 // Overlap the angled PNC lawn at the north end of the parking deck.
 pave(e,-181.52,-178,21.76,28.51,.099,0xb9ce9e,'grass');
 pave(e,-178,-166,24.23,28.51,.099,0xb9ce9e,'grass');
 for(const u of [-158,-148.5,-102,-88,-73,-55,-39,-23,15,36,81,102,121]){
  const [x,z]=m.point(u,27.725);
  h.tree(x,z,7.6+1.55*sin(u*2.3),.86,0x7a9659);
  h.trunks.push([x,z,.18]);
  for(const sign of [-1,1])h.plant(...m.point(u+sign*3.48,27.67),.493,.619,sign<0?0x718e55:0x82965a,6);
 }
 // Paired bearings from the central driveway place two young trees
 // just inside the lawn. Trees near the street jump frame both paths.
 for(const [u,v,height] of [[-124.39,25.26,9.8],[-1.25,22.03,5.33],[7.04,22.1,5.74],
  [53.84,25.27,10.93],[60.09,25.03,11.62],[68.52,25.25,10.32],[129.8,25.66,8.48],
  [149.88,22.18,8.54],[158.12,23.34,9.6]]){
  const [x,z]=m.point(u,v);
  h.tree(x,z,height,height<7?.61:1.06,0x78945e);
  h.trunks.push([x,z,height<7?.087:.189]);
 }
 for(const u of [-115.12,-111.64,-108.61,9.39,126.77,150.12]){
  h.plant(...m.point(u,27.8),.469,.618,0x6e8650,7);
 }
}

export function harrisonFrontage(h,e,sc,X,Z,angle){
 const m=anchor(h,X,Z,angle);
 lane(h,m);
 mouths(h,e,m);
 exitSign(h,m);
 monument(h,m,sc);
 verge(h,e,m);
 h.at();
}
