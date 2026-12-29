// The Bayard frontage of the Merwick flats. Local u grows south and f
// towards US 206. See evidence/merwick.md for the two sets of sightlines.
import {stanworthGlass} from './oak-lane.js';

const {PI,sin,cos}=Math;
const white=0xf6f3e8,trim=0xfffdf4,slate=0x595654,brown=0x514946,black=0x302d2a;
const base=.968,ys=[1.267,4.351,7.373],landing=.211;

function sash(h,u,y,f,n=1,w=.853,t=1.693){
 const {box,wall}=h,step=w+.139,width=step*n+.043;
 // The dark casing surrounds the group. The opening between adjacent
 // lights is a shared mullion.
 box(u,y-.089,f+.047,width,t+.179,.113,brown);
 for(let i=0;i<n;i++){
  const x=u+step*(i-(n-1)/2);
  stanworthGlass(h,x,y,f+.111,w,t);
  wall(x,y+t*.492,f+.128,w,.057,black);
  wall(x,y,f+.126,.027,t,black);
  for(const k of [.25,.75])wall(x,y+t*k,f+.124,w,.02,black)
 }
 box(u,y-.114,f+.078,width+.086,.079,.195,brown);
 box(u,y+t+.058,f+.074,width+.079,.048,.157,brown)
}

function lantern({wall,box},u,f){
 box(u,1.807,f+.081,.099,.268,.183,black);
 box(u,1.711,f+.189,.196,.331,.197,black);
 wall(u,1.752,f+.296,.142,.247,0xffdf9e);
 wall(u,1.752,f+.299,.016,.247,brown);
 box(u,2.051,f+.194,.24,.052,.236,black)
}

function lights(h,u,f,n=3){
 const {wall,box}=h,w=.878,width=n*w+.143,y=landing;
 box(u,y-.032,f+.063,width,2.465,.164,brown);
 box(u,y+2.385,f+.096,width+.117,.089,.204,brown);
 for(let j=0;j<n;j++){
  const a=u+(j-(n-1)/2)*w;
  wall(a,y+.197,f+.157,.692,2.055,trim);
  wall(a,y+.245,f+.164,.598,1.963,0x53646a,'lite');
  for(let i=1;i<6;i++)wall(a,y+.245+i*1.963/6,f+.177,.598,.024,trim);
  wall(a,y+.245,f+.179,.023,1.963,trim)
 }
}

function pergola(h,posts,f,depth,count){
 const {box,quad,xyz}=h,left=posts[0],right=posts.at(-1);
 const u=(left+right)/2,w=right-left+.645,b=f+depth;
 for(const x of posts){
  box(x,landing,b,.273,2.676,.273,trim);
  box(x,landing,b,.349,.163,.349,trim);
  box(x,2.767,b,.353,.139,.353,trim)
 }
 for(const z of [f+.116,b])box(u,2.905,z,w,.236,.235,trim);
 // Evenly spaced tails with a step under the projecting tip. Leave
 // daylight between the rafters.
 for(let i=0;i<count;i++){
  const x=u+w*(i/(count-1)-.5),tip=b+.401;
  box(x,3.141,f+depth/2+.063,.087,.196,depth+.134,trim);
  const p=(s,y,z)=>xyz(x+s*.0435,y,z);
  for(const s of [-1,1])quad(p(s,3.141,b+.126),p(s,3.337,b+.126),
   p(s,3.337,tip),p(s,3.279,tip),trim);
  quad(p(-1,3.141,b+.126),p(1,3.141,b+.126),p(1,3.279,tip),p(-1,3.279,tip),trim);
  quad(p(-1,3.279,tip),p(1,3.279,tip),p(1,3.337,tip),p(-1,3.337,tip),trim);
  h.floor(x,3.337,b+.267,.087,.268,trim)
 }
}

function patio(h,u,f,w,d){
 h.box(u,-.017,f+d/2,w,landing+.017,d,0xc1b4a2,'masonry',1.573);
 h.floor(u,landing+.004,f+d/2,w-.043,d-.043,0xdfd8cd,'concrete',w/1.8,d/1.8);
 h.box(u,landing-.058,f+d-.019,w,.062,.056,0x625646)
}

function flats(h,{set,block,lateral,window}){
 const {box,wall,boards}=h,top=9.667;
 // The returning wing has its own transverse ridge. Two parallel crests
 // run down the long wing, with a shallow valley between them.
 // The north eave descends to the lower Oak Lane return. The west
 // end still has three floors. A long ridge sits over the two pergolas.
 block(-12.001,2.198,11.991,25.056,7.129,white,boards,1.362,base);
 // Keep the horizontal belt below the upper-floor sills.
 box(-12.001,7.128,-10.33,11.991,.429,25.056,white,boards,1.362);
 const a=-17.995,b=-6.006,peak=-10.264,H=13.612;
 const {quad,xyz,rake}=h;
 const slope=(side,y)=>{
  const u=side<peak?side-.241:side+.241;
  quad(xyz(u,y,2.499),xyz(peak,H,2.499),xyz(peak,H,-23.112),xyz(u,y,-23.112),
   slate,h.slates,4.285,12.043);
  rake(u,y,peak,H,2.506,.217,trim)
 };
 slope(a,7.557);
 slope(b,top);
 for(const f of [2.198,-22.858]){
  const t=(u,y)=>xyz(u,y,f),w=1.362;
  quad(t(a,7.556),t(b,7.556),t(b,top),t(peak,H),white,boards,1,1,1,
   [0,0,(b-a)/w,0,(b-a)/w,(top-7.556)/w,(peak-a)/w,(H-7.556)/w])
 }
 quad(xyz(b,7.556,2.198),xyz(b,7.556,-22.858),xyz(b,top,-22.858),xyz(b,top,2.198),
  white,boards,18.39,(top-7.556)/1.362);
 box(a-.13,7.433,-10.333,.285,.172,25.581,trim);
 box(b+.126,top-.131,-10.333,.285,.172,25.581,trim);
 block(.398,.098,12.821,19.421,top-.027,white,boards,1.362,base);
 block(10.834,1.106,8.09,21.296,top,white,boards,1.362,base);
 block(17.438,.351,5.133,14.803,top-.033,white,boards,1.362,base);
 lateral(7.03,1.128,26.154,11.643,top,13.516,white);
 lateral(4.432,-9.558,20.931,10.639,top,12.737,white);
 // Shorten the outer upper sash to clear the low end of the rake.
 for(const [u,f,groups] of [
  [-12,2.198,[[-15.782,1],[-11.883,2],[-8.207,1]]],
  [.388,.098,[[-5.049,1],[-2.009,3],[1.534,3],[5.059,1]]],
  [10.834,1.106,[[8.423,1],[10.882,2],[13.407,1]]],
  [17.438,.351,[[16.039,1],[18.511,1]]]
 ]){
  for(const [x,n] of groups)for(const y of ys){
   if(y===ys[0]&&u===.388&&x!==-5.049)continue;
   if(y===ys[2]&&x===-15.782)sash(h,-15.738,7.447,f,1,.787,1.078);
   else sash(h,x,y,f,n)
  }
 }
 for(const [x,f,end] of [[-17.891,2.198,7.56],[-6.124,2.198],[-5.862,.098],[6.649,.098],
  [6.912,1.106],[14.751,1.106],[14.989,.351],[19.889,.351]]){
  wall(x,base,f+.032,.143,(end||top)-base,trim)
 }
 sash(h,-10.717,10.486,2.198,1,.803,1.257);
 box(-10.68,10.048,2.255,7.431,.146,.183,trim);
 for(const x of [-14.127,-10.68,-7.233])box(x,9.817,2.307,.119,.258,.217,trim);
 // Twin sets of three full-height lights under a single open arbor.
 patio(h,.667,.096,10.417,3.553);
 pergola(h,[-4.013,-.111,3.741],.098,2.843,18);
 for(const u of [-2.009,1.534]){
  lights(h,u,.098);
  for(const k of [-1,1])lantern(h,u+k*1.579,.098)
 }
 lights(h,5.059,.098,1);
 lantern(h,5.819,.098);
 box(5.366,1.167,.29,.059,.226,.062,0xc7aa78);
 // The south wall faces the YMCA. The lateral ridge above it is
 // offset west of the wall center and carries one narrow attic sash.
 set(20.029,-7.047,PI/2);
 for(let y of ys)for(const [u,n] of [[-5.696,1],[-2.568,2],[1.023,1],[4.951,2]])sash(h,u,y,0,n);
 sash(h,-2.356,10.545,.026,1,.8,1.191);
 box(-2.356,10.089,.093,9.77,.151,.171,trim);
 for(const u of [-6.632,-2.356,1.921])box(u,9.869,.146,.117,.24,.188,trim);
 // Lower Oak elevation. Preserve the three dormers over the two
 // separate trellises. The ground-floor bay by Bayard is blank.
 set(-18.021,-10.343,-PI/2);
 for(const u of [-10.647,-7.19,-4.891,-1.726,1.726,4.891,7.19,10.647]){
  sash(h,u,4.424,0,1,.921,1.771);
  if(Math.abs(u)<3||u< -9)sash(h,u,1.181,0,1,.949,1.831)
 }
 for(const u of [-6.038,6.038]){
  lights(h,u,0);
  patio(h,u,0,4.833,2.947);
  pergola(h,[u-2.095,u+2.095],0,2.566,11);
  for(const s of [-1,1]){
   lantern(h,u+s*1.604,0);
   // Only the raised Oak terraces have side rails.
   const x=u+s*2.089;
   for(const y of [.303,1.127])box(x,y,1.313,.064,.052,2.537,black);
   for(let j=0;j<15;j++)box(x,.338,.145+j*.159,.023,.804,.023,black)
  }
 }
 for(const u of [-5.197,0,5.197]){
  const central=!u,w=central?3.539:2.948,top=central?11.646:11.433;
  const crest=central?12.991:12.561,front=-1.38;
  box(u,8.432,front-2.311,w,top-8.432,4.622,white,boards,1.362);
  const cap=xyz(u,crest,front+.013);
  quad(xyz(u-w/2,top,front+.013),xyz(u+w/2,top,front+.013),cap,cap,white,boards,1,1,.97,
   [0,0,w/1.362,0,w/2.724,(crest-top)/1.362,w/2.724,(crest-top)/1.362]);
  for(const s of [-1,1]){
   const x=u+s*(w/2+.149);
   quad(xyz(x,top,front+.263),xyz(u,crest,front+.263),
    xyz(u,crest,-7.691),xyz(x,top,-7.691),slate,h.slates,1.142,2.957);
   rake(x,top,u,crest,front+.276,.158,trim);
  }
  sash(h,u,9.481,front,2,.931,1.626)
 }
 // The rear remains an estimate beyond the fixed viewing stations.
 for(const [u,f,w,n] of [[-12,-22.864,11.68,4],[.391,-19.344,12.819,5],
  [10.831,-20.226,7.913,3],[17.398,-14.477,4.891,2]]){
  set(u,f,PI);
  for(let y of ys)for(let j=0;j<n;j++){
   const a=w*((j+.5)/n-.5);
   if(u< -10&&j===n-1&&y===ys[2])window(a-.576,7.711,1.057,1.047);
   else window(a,y,1.131,1.608)
  }
 }
 set();
 // Close the soffit across the two setbacks below the long eave.
 box(.398,9.427,.74,12.799,.226,1.289,trim);
 box(17.459,9.385,.84,5.107,.247,1.092,trim)
}

// A shallow bend south takes the walk around mapped outbuilding
// 1020038638, ending in the existing paving on Stanworth Lane.
function path({quad,xyz},line,r){
 const p=([u,f],s,y=.117)=>xyz(u+s*r,y,f);
 for(let i=1;i<line.length;i++){
  const a=line[i-1],b=line[i],depth=a[1]-b[1];
  quad(p(a,-1),p(a,1),p(b,1),p(b,-1),0xd8d1c4,'concrete',1.129,depth/1.8);
  const n=Math.ceil(depth/2.126),point=j=>[a[0]+(b[0]-a[0])*j/n,a[1]-j*depth/n];
  for(let j=0;j<n;j++){
   const c=point(j),next=point(j+1),d=[c[0],c[1]-.019];
   quad(p(c,-1,.12),p(c,1,.12),p(d,1,.12),p(d,-1,.12),0x988e7c);
   // Grade the turf up to the slab. Match the ground UVs in build.js.
   for(const s of [-1,1]){
    const edge=([u,f])=>xyz(u+s*(r+.831),-.095,f);
    quad(p(c,s,-.089),p(next,s,-.089),p(next,s),p(c,s),0xb9b3a9);
    const bank=[p(c,s,.093),p(next,s,.093),edge(next),edge(c)];
    quad(...bank,0xffffff,'grass',1,1,1,bank.flatMap(([x,,z])=>[
     (.919*x+.394*z)/10.5,(.394*x-.919*z)/10.5
    ]))
   }
  }
 }
}

// Keep the planting variation local. The two Bayard views locate the
// foot of this tree much more closely than the height of its crown.
function verge(h,u,f){
 const {quad,xyz,pole}=h;
 const [x,,z]=xyz(u,0,f);
 h.trunks.push([x,z,.197]);
 pole(u,.122,f,.197,9.338,0x635849,.071,9);
 for(let i=0;i<6;i++){
  const a=i*2.39996,dx=cos(a),dz=sin(a),r=2.726+.427*sin(i*8);
  const foot=3.372+i*.627,top=8.173+i*.713;
  for(const angle of [a,a+PI/2]){
   const branch=(s,t)=>xyz(u+t*r*dx+s*cos(angle)*(.115-.07*t),
    foot+(top-foot)*t,f+t*r*dz+s*sin(angle)*(.115-.07*t));
   quad(branch(-1,0),branch(1,0),branch(1,1),branch(-1,1),0x574e43)
  }
  for(let j=0;j<5;j++){
   const m=2.39996*j+a,w=2.421+.361*sin(i+j*3),k=1.537+j*.36;
   const leaf=(s,t)=>xyz(u+k*dx+w*s*cos(m)-t*.747*sin(m),
    top+.815+.536*j+t*w,f+k*dz+w*s*sin(m)+t*.747*cos(m));
   quad(leaf(-1,-1),leaf(1,-1),leaf(1,1),leaf(-1,1),
    i%3?0xaeba84:0x9aaa75,'leaves'+((i+j)%4),1,1,.504)
  }
 }
}

export function merwick(h,frontage){
 const face=frontage(h,-468,-488.143,-1.403);
 // The natural grade rises ~1.35 m along this building. Hold the ridge
 // and windows level, let the stone skirt absorb the changing exposure.
 h.level(-468,-488.143,()=>flats(h,face));
 const {set,hedge}=face;
 set();
 path(h,[[.356,12.924],[.207,3.597]],1.046);
 path(h,[[27.382,13.929],[27.401,2.414],[27.748,-.492],[28.946,-3.339],
  [29.725,-6.047],[29.911,-9.051],[29.911,-26.673]],.925);
 for(const [u,w,f,t,r] of [
  [-2.636,3.179,4.119,.641,.583],[3.029,3.179,4.119,.641,.583],
  [-12.161,9.282,3.303,.788,.814],[10.414,6.574,2.221,.717,.814],
  [17.764,3.219,1.707,.676,.814]
 ]){
  hedge(u,f,w,t,r);
  h.privet(u,0,f,w,t+.132,.862)
 }
 verge(h,17.201,15.749);
 set(-18.021,-10.343,-PI/2);
 for(const u of [-6.038,6.038])h.privet(u,0,3.667,5.207,1.137,1.028);
 h.tree(-482.83,-511.112,20.887,1.169);
 h.trunks.push([-482.83,-511.112,.376]);
 h.at()
}
