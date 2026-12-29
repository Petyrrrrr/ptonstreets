// Turner, Loomis and Hickory Courts. Follow the registered centerlines,
// inherited walking limit and curb heights. Distances to poles and garden
// edges are visual estimates. See the three pairs for each court.
import {overhead} from './approaches.js';

const {PI,hypot,atan2,sin,cos}=Math;

export function courtsPaths({walk,grass}){
 const lawn=grass.slice(),keep=[];
 function cut(row,x,west){
  const result=[];
  for(let j=0;j<row.length;j++){
   const [u,v]=row[(j+row.length-1)%row.length],[a,b]=row[j];
   if((u-x)*(a-x)<0)result.push([x,v+(b-v)*(x-u)/(a-u)]);
   if(west?a<=x:a>=x)result.push([a,b])
  }
  return result
 }
 function lawnTo(rings,left,right,low,high){
  const [row,...holes]=rings;
  if(holes.length||row.some(([x])=>x<left)||!row.some(([x,z])=>x<right&&z>low&&z<high))return false;
  const west=cut(row,right,true);
  if(west.length<3||west.some(([,z])=>z<low||z>high))return false;
  const east=cut(row,right,false);
  lawn.push([west]);
  if(east.length>2)keep.push([east]);
  return true
 }
 // The one concrete walk on Turner follows the right verge around the
 // bend to the red hydrant. Let the outer north edge and island stay green.
 const turner=([x,z])=>x>240&&x<383&&z>=-1472&&
  (x<256?z< -1456.9:x<288?z<(x-256)*.417-1453.0:x<320?z<=-1440:x<352?z< -1438.4:
  z< -1442||hypot(x-365.5,z+1442.1)<8.2);
 for(const rings of walk){
  if(rings[0].every(turner)||rings[0].every(([x,z])=>hypot(x-599.26,z+1202.16)<7.62)){lawn.push(rings);continue}
  if(lawnTo(rings,585,741.24,-1429,-1397)||lawnTo(rings,583,733.72,-1219,-1186))continue;
  keep.push(rings)
 }
 return {walk:keep,grass:lawn}
}

// Positive d is to the right on entering the court. Both the stem and
// the loop have the same mapped ID, with the stem first.
function stem(roads,id){
 const {path}=roads.find(r=>r.id===id);
 function frame(m,d=0){
  for(let j=1;j<path.length;j++){
   const [x,z]=path[j-1],[a,b]=path[j],u=a-x,v=b-z,r=hypot(u,v);
   if(m<=r||j===path.length-1)return [x+(m*u-d*v)/r,z+(m*v+d*u)/r,atan2(-u,-v)];
   m-=r
  }
 }
 return {point:(m,d)=>frame(m,d).slice(0,2),yaw:m=>frame(m)[2]}
}

function apron(g,{point},m,d,w,end=10.5,walk=false){
 const q=(u,z,y)=>{
  const [x,b]=point(m+u*w*.5,z*d);
  return [x,y,b]
 };
 for(const [a,b,h,k] of [[3.267,3.503,.015,.165],[3.503,walk?3.941:5.334,.165,.163],
  [5.334,end,.162,.043]]){
  g.quad(q(-1,a,h),q(1,a,h),q(1,b,k),q(-1,b,k),0xafa9a1,'asphalt')
 }
}

// One octagon on the existing post. Its gray back is visible from
// Walnut and Terhune. The street blades stay at the mapped intersection.
function stop(g,[x,z,t]){
 g.at(x,z,atan2(-cos(t),-sin(t)));
 g.pole(0,.105,0,.036,2.655,0x526858,.034,7);
 const rim=j=>g.xyz(.394*cos((j+.5)*PI/4),2.38+.394*sin((j+.5)*PI/4),.046);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.38,.046),rim(i+2),rim(i+1),rim(i),0x868e88);
 g.wall(0,1.988,.061,.784,.784,0xfffdf2,'Mount Lucas stop face');
 g.trunks.push([x,z,.064]);g.at()
}

function wire(g,p,axis,posts){
 overhead(g,p,posts.map(([m,d,h,t])=>[...axis.point(m,d),h,t]));
 g.at()
}

// The inner grass verge continues across the rim at the same elevation.
// Cut the fan at the existing rim vertices so no raised pavement extends
// between trees. The asphalt path of the circle stays at grade.
function island(g,x,z){
 const ring=g.town.network.rims.find(r=>r.every(([u,v])=>hypot(u-x,v-z)<6.44));
 const q=j=>[ring[j][0],.145,ring[j][1]];
 for(let i=1;i<ring.length-1;i+=2){
  g.quad([x,.145,z],q(i-1),q(i),q(i+1),0xd5d5b4,'grass',.719,.459)
 }
}

// Portable goals stand at the mouth of Turner and outside the west
// arc of Hickory. The curbside one on Loomis appears in both 2011 and
// 2023. Positions and colors describe the dated views.
function hoop(g,p,x,z,a,light=false){
 const dark=0x393d42,cream=0xe7e4d7;
 g.at(x,z,a);
 g.box(0,.12,-.395,.725,.139,1.127,dark);
 g.pole(0,.18,0,.065,3.168,dark,.06,7);
 for(const d of [-1,1]){
  p.tube([0,.832,0],[d*.253,.254,-.758],.021,dark,4);
  p.tube([0,3.197,0],[d*.497,3.381,.363],.036,dark,4)
 }
 g.box(0,2.887,.397,1.428,.927,.061,light?0xe1e1dc:0x78868e);
 const outline=(w,h,y,k)=>{
  for(const s of [-1,1]){
   g.box(.5*s*w,y,.432,.056,h,.024,k);
   g.box(0,y+(s+1)*.5*h,.432,w+.051,.052,.024,k)
  }
 };
 outline(1.371,.894,2.902,light?dark:cream);
 outline(.577,.463,3.082,light?dark:cream);
 const q=(j,r,h)=>[r*cos(j*PI/6),h,.713+r*sin(j*PI/6)];
 for(let j=0;j<12;j++){
  p.tube(q(j,.234,3.075),q(j+1,.234,3.075),.019,0xc65739,5);
  p.tube(q(j,.231,3.058),q(j+1,.141,2.689),.008,cream,3);
  p.tube(q(j,.231,3.058),q(j-1,.141,2.689),.008,cream,3)
 }
 g.trunks.push([x,z,.247]);g.at()
}
function rock(g,x,z,r,index){
 const q=(i,y,w)=>[x+cos(i*PI/3+index)*r*w,.156+y*r,z+.743*sin(i*PI/3+index)*w*r];
 const color=[0x8e8276,0xae9e84,0x847e6f][index%3];
 for(let i=0;i<6;i++){
  g.quad(q(i,-.201,.978),q(i,.63,.64),q(i+1,.63,.64),q(i+1,-.201,.978),color);
  if(i%2===0)g.quad(q(i,.63,.64),q(i+1,.63,.64),q(i+2,.63,.64),q(0,.884,0),color)
 }
 g.trunks.push([x,z,r*.71])
}
function sapling(g,x,z,h,wide){
 g.tree(x,z,h,wide,0x8ba574);
 g.trunks.push([x,z,.018*h])
}
function flowers(g,x,z){
 for(let i=0;i<14;i++){
  const a=i*2.39,d=.16+.055*i;
  const X=x+d*cos(a),Z=z+d*sin(a);
  g.plant(X,Z,.419,.347,0x73843d,6);
  g.plant(X,Z,.71,.092,i%3?0xe57332:0xffae44,4)
 }
}
function marking(g,p,paint,mark){
 const replace=new Set([9405139677,8950126229]);
 // The Loomis junction retains the Walnut survey's six bars and stop
 // line. Fit a sign to that line without moving either end of the bar.
 for(const row of paint.stops){
  const [x,z,,,,id]=row;
  if(id===9405139678||id===9405047774||hypot(x-740.7534,z+1400.7542)<.031)stop(g,row)
 }
 for(const [x,z,t,w,,id] of paint.crossings){
  if(!replace.has(id))continue;
  const turner=id===9405139677;
  for(let i=-5;i<=5;i++){
   const d=i*w/11;
   const q=m=>[x+m*cos(t)-d*sin(t),z+m*sin(t)+d*cos(t)];
   const worn=turner&&i>0;
   const start=!turner&&Math.abs(i)===5?.246:1.062;
   mark(q(-1.062),q(start),.359,worn?0xbcb8a8:p.white,.027)
  }
 }
 return {...paint,crossings:paint.crossings.filter(r=>!replace.has(r[5]))}
}

function turner(g,p,axis){
 const {point}=axis;
 for(const [m,d,w] of [[36.2,1,4.3],[55.91,-1,4.05],[80.1,1,4.98],
  [82,-1,3.45],[96.26,1,3.71],[123.903,-1,4.39],[133,1,4.781]]){
  apron(g,axis,m,d,w,8.83,d>0)
 }
 wire(g,p,axis,[[17.31,3.796,9.37],[46.22,3.778,9.632],[75.445,3.775,10.269,1],
  [112.38,3.809,9.722],[148.315,11.148,9.84]]);
 for(let m=24.66;m<34.75;m+=1.062)g.plant(...point(m,5.816),.682,.878,0x657e4c,7);
 sapling(g,...point(18.64,5.993),4.51,.868);
 island(g,365.47,-1442.14);
 // Mature tree at 363.5,-1441.5 retained. Second, smaller crown nearer
 // the opposite rim. The original concrete ring is now lawn.
 sapling(g,369.437,-1442.196,8.66,.844);
 hoop(g,p,359.376,-1438.892,-1.844);
 g.streetAsset('hydrant',380.436,-1442.802,-.92,.195);g.at();
 // Post opposite the ball goal and streetlight behind the island.
 for(const [x,z] of [[380.223,-1444.095],[358.617,-1456.673]]){
  g.at(x,z);g.pole(0,.115,0,.132,9.614,0x74614d,.088,7);
  g.trunks.push([x,z,.125]);g.at()
 }
 p.tube([358.617,8.014,-1456.673],[359.016,8.57,-1454.63],.051,0x999b93,5);
 g.box(359.016,8.481,-1454.63,.287,.129,.734,0xb0b5b0)
}

function loomis(g,p,axis){
 const {point,yaw}=axis;
 // Even in the earlier opposite view the wire runs on the south side
 // and crosses at the transformer near the hoop.
 wire(g,p,axis,[[31.16,-4.676,10.16],[55.724,-4.683,10.204],[81.987,-4.297,10.724,1]]);
 for(const [m,d,w] of [[26.12,-1,4.18],[37.23,1,3.624],[42.73,-1,4.892],[75.916,1,4.335],
  [76.91,-1,4.711],[92.563,1,4.17],[103.62,-1,4.06]])apron(g,axis,m,d,w);
 for(const [m,d] of [[9.328,4.579],[86.441,4.596]])g.streetAsset('hydrant',...point(m,d),yaw(m),.204);
 g.at();hoop(g,p,...point(91.074,3.992),-.049,true);
 island(g,601.625,-1412.96);
 // Looking east from 100 Loomis: four trunks on the grassy center,
 // stones guarding its west end and a timber support toward the road.
 for(const [x,z,h] of [[597.667,-1411.34,15.54],[600.547,-1415.148,16.74],[602.799,-1412.342,12.428]]){
  sapling(g,x,z,h,.636)
 }
 for(const [i,degrees] of [132,147,158,173,181,193,214,227].entries()){
  const a=degrees*PI/180;
  rock(g,601.62+6.513*cos(a),-1413+6.503*sin(a),.359+.07*(i%3),i)
 }
 g.at(605.983,-1413.197);g.pole(0,.075,0,.114,9.34,0x78654c,.093,8);
 g.trunks.push([605.983,-1413.197,.126]);g.at();
 // Four cut rounds stand together on the far shoulder, not the island.
 for(let i=0;i<4;i++){
  const x=586.097+.37*i,z=-1407.86+.666*i,h=.424+.068*cos(i*2.71);
  g.at(x,z);g.pole(0,.068,0,.241,h,0x785137,.236,9);
  g.pole(0,h+.06,0,.229,.027,0xcdaa82,.222,9);
  g.trunks.push([x,z,.235]);g.at()
 }
 for(let m=117;m<=129;m+=1.69)for(const d of [-6.95,7.181])g.plant(...point(m,d),1.181,1.528,0x66814c,5)
}

function hickory(g,p,axis,mark){
 const {point,yaw}=axis;
 // Only Hickory has a yellow approach at the three mouths.
 for(const d of [-.116,.116])mark(point(10.073,d),point(24.78,d),.112,p.yellow);
 for(const d of [-4.293,4.153])p.standard(...point(23.795,d),yaw(23)+(d<0?PI:0),p.noParking,.363,.538,1.983);
 wire(g,p,axis,[[23.17,5.82,9.53],[54.063,4.635,9.988],[84.829,4.458,10.882,1],
  [116.248,4.65,10.68],[144.944,2.39,10.364]]);
 for(const [m,d,w] of [[28.863,-1,3.844],[34.097,1,4.221],[51.735,-1,4.249],[78.464,1,4.519],
  [82.456,-1,4.302],[111.82,1,4.357]])apron(g,axis,m,d,w,9.539);
 for(const m of [44.932,84.829])flowers(g,...point(m,4.61));
 g.streetAsset('hydrant',...point(65.192,4.478),yaw(65),.195);g.at();
 for(let m=91.25;m<113;m+=1.744)g.plant(...point(m,-6.75),1.312,1.79,0x617d4c,8);
 island(g,599.312,-1202.124);
 // In 2026 the old tree has three young neighbors. Pale stone edging,
 // individual boulders and two yellow guy guards distinguish this loop.
 const rim=g.town.network.curbs.find(r=>r.every(([x,z])=>hypot(x-599.31,z+1202.12)<7.61));
 for(let i=1;i<rim.length;i++){
  const ends=[rim[i-1],rim[i]];
  const lens=ends.map(([x,z])=>hypot(x-599.31,z+1202.12));
  const q=(j,d)=>[599.31+(ends[j][0]-599.31)*(1-d/lens[j]),.16,-1202.12+(ends[j][1]+1202.12)*(1-d/lens[j])];
  g.quad(q(0,0),q(1,0),q(1,.314),q(0,.314),0xc5c8bc,'masonry',.72,.142)
 }
 for(const [i,degrees] of [113,176,218,281,328,37].entries()){
  const a=degrees*PI/180;
  rock(g,599.32+5.926*cos(a),-1202.11+5.876*sin(a),.493+.12*sin(i*7),i)
 }
 for(const [x,z,h] of [[595.78,-1204.217,4.787],[600.821,-1201.272,4.452],[604.31,-1202.19,4.876]]){
  sapling(g,x,z,h,.603)
 }
 const [x,z]=point(144.944,2.39);
 for(const dx of [0,.353]){
  p.tube([x,8.184-dx,z],[596.434+dx,.168,-1202.469],.028,0xdabc45,5)
 }
 p.tube([x,7.961,z],[x+2.177,8.656,z+.064],.054,0x969997,5);
 g.box(x+2.264,8.58,z+.056,.674,.135,.26,0xb2b5b3);
 hoop(g,p,584.866,-1201.331,1.284)
}

export function courtsReview(g,p,paint,mark){
 const {roads}=g.town.network;
 const updated=marking(g,p,paint,mark);
 turner(g,p,stem(roads,11641042));
 loomis(g,p,stem(roads,11647047));
 hickory(g,p,stem(roads,312867461),mark);
 g.at();
 return updated
}
