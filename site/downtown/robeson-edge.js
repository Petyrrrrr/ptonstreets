// Paul Robeson Place between the First Baptist Church lot and the
// approach to Witherspoon Street. The street curves at Michelle Mews.
const {PI,atan2,cos,sin}=Math;
const iron=0x292f31,metal=0x4a5450,green=0x325348;
const road=[[-169.69,-298.32],[-138.29,-295.99],[-76.63,-291.4],
 [-63.7,-288.73],[-51.17,-284.44],[-40.94,-279.56]];

// Keep the offsets normal to the 10 m road, including on the curve.
// Positive offsets are on the side of the apartment row.
function offset(x,d){
 const j=road.findIndex(p=>p[0]>x);
 const [a,b]=road[j-1],[u,v]=road[j];
 const r=atan2(v-b,u-a);
 return [x,b+(v-b)*(x-a)/(u-a)+d/cos(r),-r]
}

function curb(g){
 const {at,box,wall,shadow,pole,trunks,streetAsset}=g;
 for(const [u,s] of [[-143.834,1],[-135.004,-1],[-132.764,1],[-115.374,-1],
   [-109.527,1],[-92.195,-1],[-90.831,1],[-73.506,1],[-71.749,-1]]){
  const [x,z,a]=offset(u,5.391*s);
  at(x,z,a);
  pole(0,.137,0,.037,1.048,metal,.032,6);
  box(0,1.087,0,.424,.093,.113,iron);
  for(let k of [-1,1]){
   const v=k*.119;
   box(v,1.169,0,.191,.258,.178,metal);
   pole(v,1.425,0,.129,.094,metal,.074,8);
   for(let j of [-1,1])wall(v,1.234,j*.094,.138,.084,iron)
  }
  shadow(0,.156,0,.817,.681);
  trunks.push([x,z,.231])
 }
 // Black standards and white globes in the same row as the Chambers
 // lights. A globe replaces the faceted lantern here.
 const globes=[[-222.073,-204.197],[-220.741,-225.632],[-220.182,-246.179],
  [-219.411,-265.449],[-219.024,-281.668],[-205.743,-296.123],[-187.915,-296.476]];
 for(const u of [-163.947,-141.532,-123.416,-107.693,-96.278,-83.692,-65.323,-55.844]){
  globes.push(offset(u,5.427))
 }
 for(const [x,z] of globes){
  at(x,z);
  for(const [b,r,h,q] of [[.14,.227,.137,.221],[.267,.212,.721,.138],[.974,.154,.181,.069],
   [1.127,.07,2.691,.05],[3.797,.099,.247,.174]]){
   pole(0,b,0,r,h,iron,q,7)
  }
  for(let i=0;i<5;i++){
   const a=(i/5-.5)*PI,b=((i+1)/5-.5)*PI;
   pole(0,4.263+.283*sin(a),0,.283*cos(a),.283*(sin(b)-sin(a)),0xfff4da,.283*cos(b),8)
  }
  shadow(0,.156,0,1.438,1.218);
  trunks.push([x,z,.225])
 }
 const [x,z]=offset(-70.565,5.469);
 streetAsset('hydrant',x,z,0,.226)
}

function gable(g){
 const {at,box,wall,xyz,quad,slates,boards,solids,rake}=g;
 const w=6.437,d=6.871,white=0xe9e9dc;
 at(-135.455,-305.633,-.0695);
 box(0,.036,-d/2,w,2.926,d,white,boards,1.463);
 box(4.817,.028,-3.406,3.064,2.512,4.972,0xd6d3c1,boards,1.416);
 box(4.817,2.511,-3.406,3.226,.162,5.129,0x625e56);
 for(const f of [0,-d])quad(xyz(-w/2,2.946,f),xyz(w/2,2.946,f),
  xyz(0,4.66,f),xyz(0,4.66,f),white,boards,1,1,1,[0,0,4,0,2,1.302,2,1.302]);
 for(const k of [-1,1]){
  const x=k*(w/2+.21);
  quad(xyz(x,2.918,.218),xyz(0,4.722,.218),xyz(0,4.722,-d-.218),
   xyz(x,2.918,-d-.218),0x71746e,slates,1.846,3.171);
  rake(x,2.905,0,4.718,.235,.164,white)
 }
 wall(0,3.519,.021,.557,.368,0xcccabc,'Bayard louvers');
 solids.push([-141.62,-312.731,-131.889,-305.359]);
 at()
}

function lots(g,wire){
 const {at,wall,box,face,solids,quad,privet,xyz}=g;
 const segment=(l,r,depth=7.907)=>{
  const [a,b]=offset(l,-depth),[c,d]=offset(r,-depth);
  const w=face([a,b],[c,d]);
  wall(0,.131,0,w,1.655,green,wire,w/.694,2.384);
  box(0,1.769,0,w,.056,.051,green);
  const n=Math.ceil(w/2.671);
  for(let i=0;i<=n;i++)box((i/n-.5)*w,.041,0,.068,1.836,.06,green);
  // Split long diagonal edges. A single rectangular hull would reach
  // into the public sidewalk at the inside of the turn.
  for(let i=0;i<n;i++){
   const p=xyz((i/n-.5)*w,0,0),q=xyz(((i+1)/n-.5)*w,0,0);
   solids.push([p[0]-.04,p[2]-.04,q[0]+.04,q[2]+.04])
  }
 };
 segment(-142.522,-138.29);
 segment(-138.29,-76.63);
 segment(-76.63,-65.103);
 segment(-63.119,-54.293,8.327);
 // Three low steps between the returns of the chain link.
 const [x,z,a]=offset(-64.249,-7.864);
 at(x,z,a);
 for(let i=0;i<3;i++)box(0,.027,.633-.332*i,1.869,.141*(i+1),.336,0xd5cbb6);
 box(0,.053,-8.072,1.331,.364,15.991,0xe2dbcd,'concrete',1.916);
 // Dark privacy panels by a little outbuilding are visible behind the
 // open fence. Avoid making the whole row opaque.
 at(-92.094,-301.031,-.074);
 box(0,.036,-.04,7.348,1.899,.112,0x9d9e95);
 for(let j=-3;j<=3;j++)box(j*1.191,.019,.042,.072,2.038,.085,0x80867e);
 // A screen of narrow evergreens backed by larger, mapped trees.
 for(let i=0;i<14;i++){
  const [x,z]=offset(-88.08+i*1.448,-9.384);
  const height=2.876+.559*sin(i*4.23);
  at(x,z);
  for(let j=0;j<3;j++){
   const c=cos(j*PI/3),s=sin(j*PI/3);
   const p=(r,h)=>xyz(r*c,h,r*s);
   quad(p(-1.318,-.346),p(1.318,-.346),p(.746,height),p(-.746,height),
    j%2?0x607741:0x6c813e,'leaves'+(i%4))
  }
 }
 // A clipped base leaves no gap between the soil and lower foliage.
 for(const [l,r] of [[-89.24,-76.63],[-76.63,-67.996]]){
  const w=face(offset(l,-9.478),offset(r,-9.478));
  privet(0,.033,.176,w,.936,1.234)
 }
 at(-63.1,-299.376,-.289);
 privet(5.161,.029,-1.032,7.292,1.302,2.254);
 at()
}

export function robesonEdge(g,wire){
 curb(g);gable(g);lots(g,wire);
 g.at()
}
