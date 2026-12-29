// Evelyn Place and Richard Court. Existing street alignments, mouth
// crossings and access limits are unchanged. See the two pairs for each
// road. The fittings and colors are visual estimates from the dated views.
import {hedgeLeaves} from './east-finishes.js';

const {PI,sin,cos,hypot}=Math;

export function placesPaths({walk,grass}){
 const keep=[],lawn=grass.slice();
 for(const rings of walk){
  // One walk leads north along Evelyn's west edge. On Richard the
  // interior of the turn is a single planted divider.
  const east=([x,z])=>x>1192.72&&x<1197.34&&z>=-76.01&&z<=-10.5;
  const inside=([x,z])=>x>594.21&&x<604.12&&z>=-576&&z<=-546.61;
  if(rings[0].every(east)||rings[0].every(inside))lawn.push(rings);
  else keep.push(rings)
 }
 return {walk:keep,grass:lawn}
}

function bollard(g,x,z,h=.866){
 const dark=0x2f3130;
 g.at(x,z);
 g.pole(0,.121,0,.105,h,dark,.092,10);
 g.pole(0,h+.114,0,.093,.129,0xe7e8d5,.091,10);
 g.pole(0,h+.243,0,.101,.084,dark,.072,10);
 g.trunks.push([x,z,.101]);g.at()
}

function evelyn(g,p,mark){
 const point=(z,d=0)=>[1191.87+(z+11.6)*.035806+d,z];
 for(const d of [-.126,.126])mark(point(-24.79,d),point(-13.007,d),.092,p.yellow);
 mark(point(-12.824,-3.291),point(-12.824,.201),.325);
 // Face the outbound driver. Keep the existing Nassau crossing bars.
 const [x,z]=point(-12.936,-3.864);
 g.at(x,z,PI+.032);
 g.pole(0,.105,0,.036,2.655,0x526858,.034,7);
 const rim=j=>g.xyz(.394*cos((j+.5)*PI/4),2.38+.394*sin((j+.5)*PI/4),.046);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.38,.046),rim(i+2),rim(i+1),rim(i),0x868e88);
 g.wall(0,1.988,.061,.784,.784,0xfffdf2,'Mount Lucas stop face');
 g.trunks.push([x,z,.064]);g.at();
 for(const [a,b,h] of [[-41.46,-31.18,1.536],[-56.334,-46.184,1.967],[-74.944,-63.047,2.146]]){
  g.at(...point((a+b)/2,6.56),.035792);
  g.box(0,-.101,0,1.325,h+.149,b-a,0x8b9e66,hedgeLeaves,1.212);
  g.at();
  for(let k=a+.628;k<b;k+=1.082)g.plant(...point(k,6.075),h-.12,.461,0x73854e,4)
 }
 // The two trunks in the circle and the long northern hedge are already
 // modeled. Keep them clear of the pale apron at the point.
 g.streetAsset('hydrant',...point(-70.775,4.593),-.342,.198);g.at();
 g.quad([1188.15,.024,-80.168],[1190.978,.024,-80.173],
  [1189.842,.023,-78.593],[1189.142,.023,-78.593],0xe4d2b8,'masonry',1.542,1.027);
 for(const z of [-43.712,-22.196]){
  const [X,Z]=point(z,5.138);
  g.at(X,Z,.035792);
  g.floor(1.476,.167,0,6.462,3.774,0xccaa92,'masonry',3.543,2.09)
 }
 g.at()
}

function richard(g){
 // Short walls at Houghton flank the two entrances outside the through
 // walk. Black rail along the center is visible in the June 2026 view.
 for(const [x,z,width] of [[584.182,-575.62,4.878],[599.387,-575.16,5.926],[614.479,-574.153,3.701]]){
  g.at(x,z,-.05874);
  g.box(0,.028,0,width,.728,.386,0xae7561,'masonry',1.485);
  g.box(0,.756,0,width+.068,.068,.432,0xd6c4aa);
  for(const d of [-1,1]){
   g.box(d*width/2,.009,0,.52,1.239,.512,0xdbcfb5,'masonry',1.2);
   g.box(d*width/2,1.248,0,.594,.115,.582,0xe4daca)
  }
  if(width>5){
   for(let j=-16;j<=16;j++)g.box(j*.158,.814,0,.032,.512,.032,0x323131);
   g.box(0,1.252,0,5.316,.043,.051,0x323131)
  }
 }
 g.at(591.416,-573.281,-.0272);
 g.floor(0,.024,0,6.713,.299,0x4a4744);
 for(let i=-39;i<=39;i++)g.floor(i*.084,.029,0,.019,.272,0x96968e);
 // Dark timber facing traces both long edges of the planted divider.
 g.at(598.8,-562.54,-.0462);
 for(let i=0;i<3;i++){
  const y=.071+.116*i;
  for(const d of [-1,1])g.box(d*2.811,y,0,.155,.109,23.417,0x685342);
  g.box(0,y,11.647,5.586,.108,.153,0x765743)
 }
 g.at();
 for(let i=0;i<12;i++){
  const x=599.311-i*.104,z=-572.8+2.1*i;
  for(const d of [-1,1])g.plant(x+d*1.913,z,.757+.23*(i%3),1.261,i%2?0x748348:0x617542,8)
 }
 for(const [x,z,h] of [[599.65,-570.152,8.767],[597.91,-562.451,9.864],[598.633,-553.511,7.412]]){
  g.tree(x,z,h,.947,0x577745);g.trunks.push([x,z,.165])
 }
 for(const [x,z] of [[595.566,-571.959],[602.534,-565.547],[595.375,-554.416],
  [600.172,-548.323],[586.462,-571.027],[611.673,-549.566]])bollard(g,x,z);
 // Red inset pavers at the turn and along the outer approaches.
 const road=g.town.network.roads.find(r=>r.id===11644084);
 const corners=road.path.slice(2,7);
 const pairs=corners.map(([x,z],i)=>{
  const [a,b]=road.path[i+1],[u,v]=road.path[i+3],l=hypot(a-u,b-v);
  return [-2.935,2.935].map(d=>[x+d*(b-v)/l,.024,z+d*(u-a)/l])
 });
 for(let j=1;j<pairs.length;j++){
  const [a,b]=pairs[j-1],[c,d]=pairs[j];
  g.quad(a,b,d,c,0xc58e7b,'masonry',3.454,3.295)
 }
 for(const [x,z,a,n] of [[586.878,-562.926,-.0278,24.754],[611.371,-562.312,-.06063,23.616]]){
  g.at(x,z,a);g.floor(0,.161,0,1.363,n,0xcda18b,'masonry',.812,n/1.66)
 }
 g.at()
}

export function placesReview(g,p,paint,mark){
 g.at();evelyn(g,p,mark);richard(g);g.at();
 return paint
}

// Both garage rows retain the original party walls and plan corners.
// The end caps, garage widths and upper tier depths are estimated from
// the two August 2011 views and Houghton's June 2026 west entrance.
const rowIds=new Set([494046625,494046627,1019743650,1019743651,1019743652,
 1019743653,1019743654,1019743655,1019743656,1019743657]);

export function richardHouse(g,row,near){
 if(!rowIds.has(row.id))return false;
 const {draw,grade,quad}=g;
 const ring=row.plan[0],i=row.front[0];
 const [x,z]=ring[i+1],[u,v]=ring[i],len=hypot(x-u,z-v);
 const c=(u-x)/len,s=(v-z)/len,site=grade(x,z)+.137;
 const pt=(a,y,d)=>[x+a*c-d*s,site+y,z+a*s+d*c];
 const front=(a,b,y,h,d,col)=>quad(pt(a,y,d),pt(b,y,d),pt(b,y+h,d),pt(a,y+h,d),col);
 const gray=row.id%2?0x64625e:0x696967,ink=0x3e3a38,frame=0xeee8dc;
 const top=8.635;
 for(let j=0;j<4;j++){
  const [a,b]=ring[j],[r,t]=ring[(j+1)%4],w=hypot(a-r,b-t);
  draw('siding',[[r,site-.815,t],[a,site-.815,b],[a,site+top,b],[r,site+top,t]],
   [0,0,0,w/1.522,4.47,w/1.522,4.47,0],gray)
 }
 quad(...ring.map(([X,Z])=>[X,site+top,Z]),ink);
 front(0,len,top-.156,.16,.028,ink);
 const door=len*.679;
 front(.186,door,-.136,2.552,.016,ink);
 front(.248,door-.064,-.119,2.427,.022,0x8a8781);
 if(near)for(let j=1;j<=4;j++)front(.252,door-.07,.442*j,.026,.032,0x645f59);
 front(door+.047,len-.123,-.069,2.644,.024,0x393430);
 front(door+.287,len-.316,.025,2.158,.034,row.id%3?0x68463e:0x86473e);
 front(door+.398,len-.427,1.177,.89,.048,0x3b4342);
 // Projecting sloped hood and fascia over the garage and entrance.
 quad(pt(.022,2.588,.831),pt(len-.022,2.588,.831),pt(len-.022,3.19,0),pt(.022,3.19,0),ink);
 front(.022,len-.022,2.46,.138,.833,0x514942);
 quad(pt(.022,2.46,.831),pt(len-.022,2.46,.831),pt(len-.022,2.46,0),pt(.022,2.46,0),ink);
 for(const y of [3.622,6.589]){
  const a=y<6?.115:.525,b=y<6?.663:.937;
  front(a*len-.129,b*len+.129,y-.14,1.788,.049,ink);
  front(a*len,b*len,y,1.487,.067,frame);
  for(let k=0;k<3;k++){
   const l=(a+k*(b-a)/3)*len+.062,h=l+(b-a)*len/3-.124;
   front(l,h,y+.075,1.337,.08,0x445052);
   if(near)front(l,h,y+.825,.044,.091,frame)
  }
  if(y<6)front(.791*len,.906*len,y,1.45,.046,0x514f4b)
 }
 // Extend each apron from the doors across the inherited verge.
 const drive=(a,d,h)=>{
  const [X,,Z]=pt(a,0,d);
  return [X,grade(X,Z)+h,Z]
 };
 for(const [a,b,h,k] of [[0,4.514,.162,.18],[4.514,6.416,.18,.178],[6.416,6.842,.178,.041]]){
  quad(drive(.12,a,h),drive(door,a,h),drive(door,b,k),drive(.12,b,k),0x938f8c,'asphalt',1,.8)
 }
 return true
}

// Two inferred trunks landed in front of the newly identified garage
// doors. Move just these to the gaps between the private aprons. Preserve
// canopy sizes, the original evidence and all other placements.
export function richardTree(row){
 const [x,z,h,r]=row;
 if(x!==612.5)return row;
 if(z===-559.5)return [613.086,-557.34,h,r];
 if(z===-547.5)return [613.159,-549.919,h,r];
 return row
}
