// The park extends the long westward Nassau view straight past the
// fork. Stockton itself swings south. References in evidence/stockton.md.
import {battleMonument} from './battle-monument.js';
import {stocktonHouses} from './stockton-houses.js';
import {trinityChurch} from './trinity.js';

const {PI,sin,cos,atan2,hypot,abs,min,max}=Math;
const ash=0xbfae98,iron=0x252d2f,trim=0xf1e9d8,slate=0x51565d;

// Join successive widths on the bisector to avoid cracks at the elbow.
// The public opening is a set of rectangles inset from the same strip.
function path(h,points,width,level=.126,tint=0xe3dbcd,draw=true){
 const {quad,walks}=h,r=width/2;
 const edges=points.slice(1).map(([u,v],i)=>{
  const [x,z]=points[i],dx=u-x,dz=v-z,d=hypot(dx,dz);
  return [-dz/d,dx/d,d]
 });
 const knots=points.map(([x,z],i)=>{
  const [a,b]=edges[i-1]||edges[i],[c,d]=edges[i]||edges[i-1];
  const f=r/max(.784,1+a*c+b*d);
  return side=>[x+f*side*(a+c),level,z+f*side*(b+d)]
 });
 for(let j=1;j<points.length-1;j++){
  const [x,z]=points[j],pad=r*.559;
  walks.push([x-pad,z-pad,x+pad,z+pad])
 }
 for(let j=1;j<points.length;j++){
  const [a,b]=points[j-1],[c,d]=points[j],dx=c-a,dz=d-b;
  const along=abs(dx)>abs(dz),length=edges[j-1][2];
  if(draw){
   quad(knots[j-1](-1),knots[j](-1),knots[j](1),knots[j-1](1),
    tint,'concrete',length/1.827,width/1.827)
  }
  const n=max(1,Math.ceil(min(abs(dx),abs(dz))/(r*.475)));
  for(let k=0;k<n;k++){
   const x=a+(k+.5)*dx/n,z=b+(k+.5)*dz/n;
   const middle=r-.177-min(abs(dx),abs(dz))/(2*n);
   const w=along?abs(dx)/(2*n)+.021:middle;
   const h=along?middle:abs(dz)/(2*n)+.021;
   walks.push([x-w,z-h,x+w,z+h])
  }
 }
}

function parkPaths(h){
 // The network supplies the wide buff drive and the meeting point on
 // Bayard Lane. Match its geometry and add the covered walk bounds here.
 path(h,[[-434.002,-3.7],[-542.144,-2.024]],4.641,.034,0xd3bea1,false);
 path(h,[[-434.591,-16.77],[-441.332,-16.562],[-475.249,-15.639],
  [-543.348,-15.499],[-542.261,-2.019],[-542.418,5.465],[-543.744,12.737],
  [-545.841,15.544],[-554.128,19.916],[-556.808,20.726],[-558.568,28.195],
  [-559.829,46.565],[-559.833,48.686]],2.239);
 // The entry loop reaches the crossing on the north curb of Stockton.
 path(h,[[-439.173,-16.617],[-439.454,-7.824],
  [-441.319,-3.035],[-447.266,3.562],[-446.842,5.396]],1.935,.128);
 h.at()
}

function gateway(h){
 const {at,box,pole,shadow,tree,plant,trunks,wall,lamp}=h;
 // Four white bollards frame three walkable gaps across the gravel.
 for(let i=0;i<4;i++){
  const x=-442.527,z=-3.57+(i-1.5)*1.254;
  at(x,z);
  pole(0,.041,0,.102,.913,trim,.101,10);
  pole(0,.944,0,.104,.067,trim,.01,10);
  shadow(0,.039,0,.752,.824);
  trunks.push([x,z,.101])
 }
 // Short seat pads and dark lamps line the shaded approach.
 for(const [i,x] of [-458.27,-473.42,-488.67,-506.23,-522.14].entries()){
  const side=i%2?1:-1,z=-3.7-1.68*(x+434)/108.26;
  at();
  box(x,.012,z+side*3.103,2.488,.133,1.449,ash,'concrete',1.671);
  h.streetAsset('bench',x,z+side*3.103,side>0?PI:0,.761);
  // April 2017 spheres show chairs on both sides of the central walk.
  // Keep the gateway clear and limit the return row to the shaded bays.
  if(i===2||i===3||i===4){
   at();
   box(x,.012,z-side*3.103,2.488,.133,1.449,ash,'concrete',1.671);
   h.streetAsset('bench',x,z-side*3.103,side>0?0:PI,.761)
  }
 }
 for(const [x,z] of [[-443.653,-6.582],[-471.96,.364],[-488.968,-6.492],
  [-509.845,.768],[-527.91,-5.738]]){
  at();
  box(x,0,z,.566,.147,.566,ash,'concrete');
  lamp(x,z)
 }
 // The small bronze at the junction reads as a dark silhouette on a
 // stone plinth. This simple unlettered mass has no portrait detail.
 at(-443.843,-8.019,1.865);
 box(0,0,0,1.22,.07,1.18,0xaba295,'masonry',1.5);
 box(0,.028,0,1.016,.142,.974,ash);
 box(0,.168,0,.712,.981,.712,0xc7bdab,'masonry',1.697);
 box(0,1.142,0,.823,.107,.807,trim);
 wall(0,.594,.371,.421,.195,0x695740);
 for(const [y,r,t,g] of [[1.247,.256,.425,.183],[1.429,.434,.308,.227],[1.654,.275,.342,.293],
   [1.924,.361,.329,.259],[2.179,.33,.179,.137],[2.309,.181,.019,.072]]){
  pole(0,y,0,r,g,0x475a50,t,9)
 }
 trunks.push([-443.843,-8.019,.552]);
 // From the crossing one can look under the elm canopy toward the
 // relief. Keep trunks beside the mapped north walk, clear of the gate.
 for(const [x,z,H] of [[-450.227,-11.011,17.372],[-461.778,-12.612,23.388],
   [-473.083,-12.074,18.24],[-481.552,-12.834,23.645],[-493.566,-12.079,18.672],
   [-501.478,-12.204,17.42],[-511.51,-12.755,22.068],[-522.558,-12.741,21.673],
   [-532.257,-12.371,18.862],[-450.269,3.027,15.132],[-474.976,5.584,17.093],
   [-502.626,6.881,18.253],[-511.838,7.749,17.145]]){
  tree(x,z,H,.883);
  trunks.push([x,z,H*.018])
 }
 for(let i=0;i<12;i++)plant(-447.418-i*.743,-9.661,.745,.884,0x7e925c,6);
 at()
}

function hall(h){
 const {at,box,wall,floor,quad,shell,sash,mark,directory,solids}=h;
 // The long, low municipal building forms an L with a separate
 // projecting room at the park end. The smaller building behind the
 // north wing is the Suzanne Patterson Center.
 const warm=0xd3a78b;
 for(let [l,r,n,s,height] of [
  [-567.671,-518.328,-44.192,-26.481,5.933],[-531.611,-524.215,-69.453,-44.125,6.01],
  [-524.228,-518.477,-60.398,-44.133,5.718],[-561.784,-555.618,-46.766,-44.125,5.989]
 ]){
  shell(l,r,n,s,height,warm,'brickwork',2.187);
  box((l+r)/2,height-.292,(n+s)/2,r-l+.354,.342,s-n+.377,ash)
 }
 const corners=[[-531.569,-26.702],[-531.485,-20.213],[-530,-18.952],[-528.747,-18.745],
  [-516.192,-20.938],[-514.49,-22.613],[-514.565,-29.187],[-518.527,-29.149],
  [-518.607,-26.982]];
 const p=([x,z],y)=>[x,y,z];
 for(let i=0;i<corners.length;i++){
  const a=corners[i],b=corners[(i+1)%corners.length];
  const length=hypot(a[0]-b[0],a[1]-b[1]);
  quad(p(a,.046),p(b,.046),p(b,6.598),p(a,6.598),warm,'brickwork',length/2.166,3.017);
  quad(p(a,6.598),p(b,6.598),[-522,6.598,-23.042],[-522,6.598,-23.042],slate);
  at((a[0]+b[0])/2,(a[1]+b[1])/2,-atan2(b[1]-a[1],b[0]-a[0]));
  box(0,6.276,.02,length+.094,.356,.227,trim);
  if(i===3)for(let j=-2;j<=2;j++)sash(j*2.356,1.269,1.684,3.987,.021,{cols:2,rows:3,col:iron,sill:false});
 }
 at();
 solids.push([-531.61,-26.73,-514.48,-18.705]);
 floor(-545.276,.098,-21.21,14.162,10.614,0xd6cdbd,'concrete',7.119,5.328);
 // Window spacing and interior panel colors are estimated at the back
 // of the park. The active ground route runs along the tree line.
 at(-549.563,-26.481);
 for(let i=-6;i<=6;i++){
  const u=i*2.613,entry=i===2||i===1;
  const y=entry?.208:1.038;
  box(u,y,.062,2.218,4.061-y,.153,0x463e36);
  if(!entry)box(u,y-.08,.12,2.34,.09,.18,ash);
  wall(u,y+.088,.147,2.076,3.906-y,0x586262,'lite');
  wall(u,y,.167,.075,3.998-y,iron);
  wall(u,3.162,.172,2.206,.084,iron);
  if(entry)for(const s of [-1,1])box(u+s*.14,1.16,.19,.036,.32,.055,0xc4a46c)
 }
 box(4.068,3.968,1.509,7.685,.318,3.232,slate);
 for(const u of [1.85,4.068,6.28])box(u,3.93,1.85,.28,.04,.24,0xffe6ad);
 for(const u of [.92,6.92]){
  box(u,2.46,.14,.14,.34,.12,iron);
  wall(u,2.52,.21,.09,.22,0xffe4a8)
 }
 for(let u of [.62,7.474])box(u,.112,2.903,.186,3.914,.182,iron);
 mark('hall',4.066,3.981,3.138,5.43,.273);
 shell(-557.631,-520.699,-98.731,-77.583,6.448,0xdab194,'brickwork',2.331);
 h.roof(-539.165,-88.157,36.984,21.349,6.448,2.074,slate);
 at(-539.165,-77.583);
 for(let i=-4;i<=4;i++)sash(i*3.913,1.517,2.128,2.237,.069,{cols:3,rows:3,sill:false});
 directory.push({name:'Monument Hall',address:'1 Monument Dr',aliases:['Princeton Borough Hall'],
  x:-545.61,z:-26.372,nx:0,nz:1,width:35.9,view:[-540.745,-15.55,.423,.147]});
 at()
}

export function stockton(h){
 parkPaths(h);gateway(h);battleMonument(h);hall(h);stocktonHouses(h);trinityChurch(h);
 h.at()
}
