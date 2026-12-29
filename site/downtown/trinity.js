// Trinity Church and the lower parish buildings seen across the lawn.
// The 2015 cross section separates the 25 m tower from the roughly
// 40 m slate tip. Other heights here are local silhouette estimates.
const {PI,sin,cos,sqrt}=Math;
const X=-508.416,Z=94.082,A=.223;
const stone=0xb2987e,dark=0x413f38,pale=0xd7c6ab,roof=0x61696e;
const iron=0x282a27;

export function trinityChurch(h){
 const {at,box,xyz,wall,quad,rake,solids,directory}=h;
 function frame(u=0,f=0,a=0){
  at(X+u*cos(A)+f*sin(A),Z-u*sin(A)+f*cos(A),A+a)
 }
 function block(x,z,w,d,t){
  frame();
  box(x,.02,z,w,t,d,stone,'brickwork',2.06);
  const p=[xyz(x-w/2,0,z-d/2),xyz(x+w/2,0,z-d/2),xyz(x+w/2,0,z+d/2),xyz(x-w/2,0,z+d/2)];
  solids.push([Math.min(...p.map(e=>e[0])),Math.min(...p.map(e=>e[2])),
   Math.max(...p.map(e=>e[0])),Math.max(...p.map(e=>e[2]))])
 }
 // A pair of circular arcs meets in a point above the spring line.
 function lancet(u,y,f,w,height,tint=dark,kind=''){
  const r=w/2,rise=Math.min(height*.474,w*.909),base=y+height-rise;
  const R=(r*r+rise*rise)/(2*r);
  const p=(s,j,margin)=>{
   const x=r*(1-(j/5)**2);
   const dy=sqrt(Math.max(0,R*R-(R-r+x)**2));
   return xyz(u+s*x*(1+margin/r),base+dy*(1+margin/rise),f)
  };
  wall(u,y-.117,f-.013,w+.271,base-y+.12,pale);
  wall(u,y,f,w,base-y,tint);
  wall(u,y-.149,f+.041,w+.435,.138,pale);
  for(const k of [-1,1])for(let j=0;j<5;j++){
   const q=i=>xyz(u+k*r*(1-(i/5)**2),base,f);
   quad(p(k,j,0),p(k,j+1,0),q(j+1),q(j),tint);
   quad(p(k,j,0),p(k,j,.143),p(k,j+1,.143),p(k,j+1,0),pale)
  }
  if(kind==='bell'){
   for(let j=0;j<7;j++)wall(u,y+(base-y)*(j+.46)/7,f+.041,w,.052,0x766755)
  }else if(kind==='door'){
   wall(u,y,f+.041,.091,base-y,iron);
   for(let k of [-1,1])for(let t of [.29,.833])wall(u+k*w*.324,y+t*(base-y),f+.026,w*.338,.086,iron)
  }else{
   wall(u,y,f+.036,.053,height-.378,pale);
   for(let t of [.333,.667,1])wall(u,y+t*(base-y),f+.038,w,.042,0x907f6f)
  }
 }
 function gable(u,v,w,d,y,r,angle=0){
  frame(u,v,angle);
  const p=(x,Y,z)=>xyz(x,Y,z);
  for(let s of [-1,1]){
   const a=(w/2+.212)*s,b=(d/2+.228)*s;
   quad(p(-w/2,y-.039,b),p(w/2,y-.039,b),p(0,y+r,b),p(0,y+r,b),stone,'brickwork',w/2.08,r/2.08);
   quad(p(a,y,-d/2-.258),p(a,y,d/2+.258),p(0,y+r,d/2+.258),p(0,y+r,-d/2-.258),
    roof,h.slates,d/2.2,r/1.481);
   for(let k of [-1,1])rake(k*(w/2+.232),y,0,y+r,b+.062*s,.174,pale)
  }
  frame()
 }
 // Nave and western end. The crossing tower interrupts the pitched roof.
 block(-15.348,1.097,23.548,11.511,5.519);
 gable(-15.348,1.097,11.511,23.548,5.541,6.847,PI/2);
 for(let s of [-1,1]){
  frame(-15.348,1.097+s*5.756,s<0?PI:0);
  for(let j=-3;j<=3;j++){
   const u=j*3.241;
   lancet(u,1.364,.096,1.274,3.137,0x3f4746);
   box(u-1.523,.182,.227,.391,5.254,.624,stone,'brickwork',1.84);
   box(u-1.523,3.098,.411,.489,.162,.444,pale)
  }
  box(0,5.334,.122,23.778,.187,.451,pale)
 }
 frame(-27.126,1.097,-PI/2);
 for(let j of [-1,0,1])lancet(j*2.094,1.857,.267,1.739,j===0?7.419:6.143,0x42464b);
 block(-14.87,-6.003,5.323,3.211,4.253);
 gable(-14.87,-6.003,5.323,3.211,4.258,2.263);
 frame(-14.87,-7.622,PI);lancet(0,.242,.297,2.964,4.728,0x654631,'door');
 box(0,0,.48,3.45,.24,.68,pale,'concrete',1.6);
 for(const s of [-1,1]){
  box(s*1.92,2.4,.22,.16,.4,.16,iron);
  box(s*1.92,2.8,.22,.22,.08,.22,iron);
  wall(s*1.92,2.48,.31,.1,.24,0xffe4a8)
 }
 // East chancel, short projections and the chapel toward Stockton.
 block(10.874,-.189,13.378,8.158,9.934);
 gable(10.874,-.189,8.158,13.378,9.956,2.693,PI/2);
 frame(17.563,-.189,PI/2);
 for(let i=-1;i<=1;i++)lancet(i*1.973,2.673,.296,1.663,6.425-Math.abs(i)*.984);
 block(.163,-7.127,6.853,6.267,7.769);
 gable(.163,-7.127,6.854,6.267,7.791,4.641);
 frame(.163,-10.261,PI);
 for(let i=-1;i<=1;i++)lancet(i*1.607,2.348,.306,1.218,5.051-Math.abs(i)*.729);
 block(7.271,-7.163,7.891,6.079,6.465);
 gable(7.271,-7.163,6.079,7.891,6.49,1.721,PI/2);
 frame(7.271,-10.201,PI);
 for(let j of [-1,0,1])lancet(j*2.314,1.842,.129,1.148,3.828);
 block(.72,8.141,9.349,7.727,7.982);
 gable(.72,8.141,9.349,7.727,8.012,4.371);
 // Four sides, two tiers of openings and four subsidiary corner spires.
 const size=8.941,tower=24.677;
 block(0,0,size,size,tower);
 for(let [y,d,t,c] of [[11.072,9.177,.29,pale],[13.58,9.483,.288,stone],
   [18.034,9.284,.246,pale],[23.843,9.562,.278,pale],[24.104,9.612,.532,stone],
   [24.618,9.841,.212,pale]])box(0,y,0,d,t,d,c);
 for(let j=0;j<4;j++){
  const a=j*PI/2;
  frame(size*.5*sin(a),size*.5*cos(a),a);
  for(let k of [-1,1]){
   box(k*3.743,7.014,.144,.641,17.208,.468,stone,'brickwork',2.175);
   lancet(k*1.373,14.124,.068,1.583,3.304,0x404243)
  }
  for(let k of [-1,0,1])lancet(k*1.963,18.675,.097,1.472,4.731,iron,'bell');
  // Steep four-sided spire with a narrow lower skirt and raised hips.
  const p=(u,y,f)=>xyz(u,y,f-size/2);
  quad(p(-4.536,tower,4.536),p(4.536,tower,4.536),p(3.822,26.141,3.822),p(-3.822,26.141,3.822),roof);
  const top=p(0,39.822,0);
  quad(p(-3.822,26.141,3.822),p(3.822,26.141,3.822),top,top,roof,h.slates,4.681,7.362);
  quad(p(-3.845,26.118,3.859),p(-3.764,26.118,3.859),top,top,0x4a5151)
 }
 frame();
 for(let k of [-1,1])for(let s of [-1,1]){
  const a=3.878*k,b=3.878*s;
  box(a,21.238,b,1.12,4.582,1.124,stone,'brickwork',2.11);
  box(a,25.728,b,1.268,.177,1.267,pale);
  const p=i=>xyz(a+.854*sin(i*PI/2+PI/4),25.878,b+.854*cos(i*PI/2+PI/4));
  const top=xyz(a,29.397,b);
  for(let j=0;j<4;j++)quad(p(j),p(j+1),top,top,roof)
 }
 box(0,39.582,0,.098,1.088,.098,iron);
 box(0,40.265,0,.66,.084,.102,iron);
 // Low courts and parish buildings toward Mercer use the larger map
 // breaks. Their interiors and the southern frontage remain background.
 for(let [x,z,w,d,y,r] of [[11.422,11.531,12.432,15.471,6.847,1.773],
    [13.615,21.828,9.869,6.623,7.197,1.227],[24.832,24.677,8.437,12.21,9.427,2.476],
    [28.371,13.904,21.034,6.488,6.969,1.436],[37.921,12.217,12.856,10.987,8.847,2.437]]){
  block(x,z,w,d,y);
  h.roof(x,z,w,d,y,r,roof);
  frame(x,z-d/2,PI);
  const n=Math.round(w/2.957);
  for(let j=0;j<n;j++)for(let t of [1.021,4.111]){
   const u=w*((j+.5)/n-.5);
   wall(u,t,.06,1.431,1.883,pale);
   wall(u,t+.096,.089,1.287,1.682,0xd3cdbe,'Robeson sash')
  }
 }
 // Mercer-facing range crosses the nave’s bearing by about 21 degrees.
 at(-462.579,87.616,.587);
 box(0,.018,0,15.792,5.26,40.37,stone,'brickwork',2.289);
 h.roof(0,0,15.792,40.37,5.28,3.419,roof);
 for(let k of [-1,1]){
  const [x,,z]=xyz(k*7.896,0,0);
  at(x,z,.587+k*PI/2);
  for(let j=-5;j<=5;j++)lancet(j*3.517,.975,.096,1.41,3.096);
  at(-462.579,87.616,.587)
 }
 // A single bounding box around this diagonal wing reached well into
 // 25 Mercer. Keep a tight collision envelope along the actual walls.
 for(let side of [-1,1])for(let j=0;j<6;j++){
  const points=[];
  for(let u of [0,side*7.896])for(let i of [j,j+1])points.push(xyz(u,0,(i-3)*40.37/6));
  const xs=points.map(p=>p[0]),zs=points.map(p=>p[2]);
  solids.push([Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)])
 }
 directory.push({name:'Trinity Church',address:'33 Mercer St',x:X,z:Z,nx:-sin(A),nz:-cos(A),
  width:46.42,view:[-504.376,35.91,3.072,.238]});
 at()
}
