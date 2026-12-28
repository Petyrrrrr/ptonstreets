// Two distinct public spaces flank Mercer Street. The Garden Club’s
// flower-market pavilion is east of the fork. The 1925 memorial exedra
// is west of it. The enclosed Palmer House grounds are background.
import {needles} from './bayard-gatehouse.js';
const {PI,cos,sin,hypot,atan2}=Math;
const cream=0xf0ebdc,stone=0xd9cfbd,metal=0x2a2e2e,brick=0xead2bf;
const angle=(p,q)=>-atan2(q[1]-p[1],q[0]-p[0]);

function drive({at,floor},points){
 for(let i=1;i<points.length;i++){
  const p=points[i-1],q=points[i];
  at((p[0]+q[0])/2,(p[1]+q[1])/2,angle(p,q));
  const w=hypot(q[0]-p[0],q[1]-p[1]);
  floor(0,.063+.002*(i%2),0,w+.573,3.528,0xb4ae9d,'concrete',w/2.9,1.217)
 }
 at()
}

// The aligned brick wall turns diagonally across the old drive before
// returning along Bayard. Keep the piers on the estate side of the walk.
function gardenWall({at,xyz,box,wall,quad,pole,solids,plant,shadow}){
 function pier(x,y,capW=.512){
  box(x,.036,0,capW-.073,y-.073,capW-.073,brick,'redbrick',2.11);
  box(x,y-.071,0,capW,.119,capW,0xd3b7a0,'brickwork',2.03);
  box(x,y+.048,0,capW-.041,.052,capW-.041,0xc8977c)
 }
 function panel(p,q,n,height){
  const len=hypot(q[0]-p[0],q[1]-p[1]);
  at(p[0],p[1],angle(p,q));
  const w=len/n;
  // Break the long collision line into short spans so the wall does
  // not claim the outside of the bend.
  for(let i=0;i<n;i++){
   const u=(i+.5)*w;
   box(u,.025,0,w,height-.087,.263,i%3===2?0xe3bfaa:brick,'redbrick',2.07);
   box(u,height-.093,0,w,.14,.332,0xd6ad97,'brickwork',2.03);
   box(u,height+.036,0,w,.042,.314,0xc99277);
   pier(i*w,height+.078);
   const [x,,z]=xyz(i*w,0,0),[a,,b]=xyz((i+1)*w,0,0);
   const cuts=Math.max(1,Math.ceil(Math.min(Math.abs(a-x),Math.abs(b-z))/.347));
   const dx=(a-x)/cuts,dz=(b-z)/cuts;
   for(let j=0;j<cuts;j++){
    const q=x+j*dx,g=z+j*dz;
    solids.push([Math.min(q,q+dx)-.147,Math.min(g,g+dz)-.147,
     Math.max(q,q+dx)+.147,Math.max(g,g+dz)+.147])
   }
  }
  pier(len,height+.078)
 }
 panel([-414.42,-13.773],[-341.018,-13.773],9,1.413);
 // Follow the bend of the 12 m roadway here. A single line between
 // the old gate and the last pier cuts into the sidewalk at the elbow.
 panel([-420.389,-21.47],[-424.132,-37.23],2,1.491);
 panel([-424.132,-37.23],[-442.12,-173.211],16,1.569);
 const left=[-419.66,-19.73],right=[-416.485,-16.347];
 panel([-420.389,-21.47],left,1,1.481);
 panel(right,[-414.42,-13.773],1,1.431);
 const w=hypot(left[0]-right[0],left[1]-right[1]);
 at((left[0]+right[0])/2,(left[1]+right[1])/2,angle(left,right));
 for(const s of [-1,1]){
  const u=s*w/2;
  pier(u,2.23,.752);
  box(u,2.318,0,.732,.07,.734,stone);
  pole(u,2.379,0,.229,.179,0xb6a18b,.132,8);
  box(u,2.531,0,.319,.047,.321,stone);
  const a=w/2-.299;
  for(let j=0;j<13;j++){
   const v=(j+.5)*a/13;
   const t=1.863+.319*cos(v*PI/(2*a));
   box(s*v,.183,0,.032,t-.183,.038,metal);
   pole(s*v,t,0,.045,.091,metal,.003,4)
  }
  for(const y of [.293,.509,1.627,1.79])box(s*a/2,y,0,a,.047,.068,metal);
  box(s*.04,.14,0,.067,2.013,.094,metal)
 }
 box(0,.969,.043,.263,.183,.041,0x73624c,'brass');
 // A raised apron of setts marks the earlier approach to the gate.
 quad(xyz(-2.048,.153,3.411),xyz(2.045,.153,3.411),xyz(2.045,.153,.121),xyz(-2.048,.153,.121),0xd6d3cb,'masonry',1.88,1.529);
 for(let i=0;i<6;i++){
  const [x,,z]=xyz(i*w/6-w/2,0,0),[a,,b]=xyz((i+1)*w/6-w/2,0,0);
  solids.push([x-.082,z-.082,a+.082,b+.082])
 }
 // Lower brick plinth and iron rail on the return by the service lane.
 at(-341.591,-23.816,-1.514);
 box(0,.013,0,20.095,.731,.324,brick,'redbrick',2.12);
 box(0,.741,0,20.153,.086,.418,stone);
 for(let i=0;i<98;i++)wall(i*.204-9.895,.829,.017,.036,.917,metal);
 for(let y of [.876,1.629])box(0,y,0,20.082,.068,.084,metal);
 for(let i=-2;i<=2;i++)pier(i*4.893,1.76,.479);
 solids.push([-342.302,-33.974,-340.826,-13.667]);
 at();
 // Loose ivy on the coping breaks up the regular pier rhythm.
 for(let [x,r] of [[-408,1.342],[-401,.815],[-399,.613],[-391,1.16],[-382.7,.711],[-379.6,.822],[-357,.731],[-346.4,1.08]]){
  plant(x,-14.557,1.617,Math.min(.866,r),0x748c51,10);
  plant(x+.313,-13.65,1.364,Math.min(.327,r*.42),0x647947,5);
  // A shallow drape leaves the full width of the walk below the ivy.
  // The broader, taller clumps grow behind the wall.
  const n=Math.round(3*r);
  for(let i=-n;i<=n;i++){
   const u=i/n,base=1.542-(1-u*u)*(.476+.226*sin(i*2.3+x));
   const l=x+.967*r*u-.278,v=-13.576+.049*cos(x+i);
   quad([l,base,v],[l+.519,base,v+.049],[l+.467,1.78,v-.123],[l-.043,1.773,v-.131],
    i%2?0x708851:0x8d9f62,'leaves'+((i+n)%4),1,1,.539)
  }
  shadow(x,.154,-13.156,2.317*r,1.22)
 }
}

// The front block and lower rear wings follow the mapped OSM outline.
// The porch is difficult to see in summer. Its return is approximate.
function guestHouse({at,wall,box,pole,shell,sash,roof,fanlight,slates,xyz,quad}){
 const x=-388.2,z=-56.47;
 shell(-395.38,-381.02,-69.81,z,9.385,0xf2e5cc,'stucco');
 shell(-398.38,-376.78,-76.54,-69.81,7.643,0xe3d8c8,'stucco');
 shell(-395.35,-389.91,-82.19,-76.54,4.191,0xdbd5c7,'stucco');
 shell(-389.91,-376.78,-89.632,-76.54,6.358,0xe6dac7,'stucco');
 at();roof(-383.345,-83.086,13.13,13.092,6.359,2.314,0x675e57);
 at(x,z);
 box(0,9.143,-6.52,14.88,.35,13.953,cream);
 box(0,9.459,-6.52,15.123,.153,14.199,0x858277);
 for(const s of [-1,1]){
  const f=-6.52+s*7.116;
  quad(xyz(-7.592,9.561,f),xyz(7.592,9.561,f),xyz(7.592,12.884,-6.52),xyz(-7.592,12.884,-6.52),0x5a605f,slates,6.2,3.71);
  quad(xyz(s*7.171,9.583,-13.34),xyz(s*7.171,9.583,0),xyz(s*7.171,12.879,-6.52),xyz(s*7.171,12.879,-6.52),0xe1dccd,'stucco',5.25,1.58);
  for(let v of [-4.164,-9.105]){
   box(6.668*s,9.563,v,.829,3.81,1.092,brick,'brickwork',2.11);
   box(6.668*s,13.271,v,.981,.186,1.281,stone)
  }
  for(let y of [1.74,5.927])for(let i of [1,2]){
   sash(s*2.839*i,y,1.309,2.362,.021,{rows:6,shutter:0x333f38})
  }
 }
 sash(0,5.923,1.43,2.372,.034,{rows:6});
 box(0,1.019,.098,1.635,3.425,.276,0x453934);
 fanlight(0,4.417,.259,.794,.422);
 box(0,.021,1.516,6.383,1.136,3.081,0xc4b6a2);
 box(0,5.028,1.561,6.683,.394,3.342,cream);
 box(0,5.395,1.566,6.877,.145,3.483,0x858985);
 for(let u of [-2.833,-1.663,1.663,2.833]){
  pole(u,1.198,2.712,.217,3.807,cream,.179,10);
  for(let y of [1.134,4.819])box(u,y,2.712,.573,.219,.573,cream)
 }
 for(let j=0;j<6;j++)box(0,.029,3.201+.304*j,3.222,1.034-j*.165,.352,stone);
 at(-395.38,-63.143,-PI/2);
 for(let u of [-4.792,-1.638,1.638,4.792])for(let y of [1.73,5.929])sash(u,y,1.143,2.181,.01,{rows:6,shutter:0x373d39});
 at()
}

function grove({at,tree,plant,shadow,pole,quad,trunks}){
 // LiDAR gives the extent of a crown more reliably than the position
 // of its trunk. Keep the old service slot and the main walk clear.
 for(const [x,z,height,spread] of [
  [-337.74,-18.912,18.6,1.058],[-346.142,-29.755,24.6,1.216],
  [-352.545,-20.51,20.2,1.047],[-363.663,-17.141,12.12,1.073],
  [-377.476,-21.665,24.4,1.09],[-389.945,-18.439,15.3,1.117],
  [-397.267,-17.856,14.6,1.168],[-410.489,-18.311,19.33,.719],
  [-417.226,-32.859,18.4,1.38],[-399.054,-41.178,22.2,1.309],
  [-370.22,-45.281,22.21,1.12],[-350.019,-42.931,18.78,1.245],
  [-417.813,-53.851,13.7,1.11],[-423.289,-73.182,14.21,.97],
  [-426.186,-86.543,24.7,1.103]
 ]){
  tree(x,z,height,spread);
  trunks.push([x,z,.018*height]);
  const r=height*spread*.34;
  shadow(x,.057,z,r*1.623,r*1.374);
  if(z> -27){
   plant(x+r*.46,z+r*.29,height*.651,.635*r,0x91a478,10);
   plant(x-r*.64,z-r*.15,height*.696,.473*r,0x758553,7)
  }
 }
 // Taper the dark evergreen immediately inside the old drive.
 at();
 const x=-413.706,z=-16.258;
 pole(x,.041,z,.258,18.626,0x4e4137,.027,7);
 for(let i=0;i<8;i++){
  const r=2.452-i*.296,y=4.078+i*1.88;
  plant(x,z,y,r,0x5a745f,10);
  for(let j=0;j<6;j++){
   const t=(j+i*.412)*PI/3,dx=cos(t)*r,dz=sin(t)*r;
   quad([x-dx,y-1.364,z-dz],[x+dx,y-1.364,z+dz],[x+.35*dx,y+2.739,z+.35*dz],[x-.35*dx,y+2.739,z-.35*dz],0x577664,'leaves2',1,1,.62)
  }
 }
 for(let i=0;i<19;i++){
  plant(-412.328+i*3.873,-16.174-.552*sin(i),1.293,1.412+.428*sin(i*1.14),0x849853,9)
 }
 at()
}

export function palmerHouse(h){
 h.at();
 h.quad([-416.175,.046,-13.805],[-341.22,.046,-13.805],[-345.458,.046,-93.052],[-431.871,.046,-93.052],0xb1bc86,'grass',12.655,13.519);
 drive(h,[[-418.073,-18.038],[-417.45,-23.85],[-401.55,-36.83],[-395,-42.55],[-390.08,-45.32],[-385.45,-46.57],[-379.95,-46.37],[-373.75,-45.08],[-367.98,-42.51],[-364.57,-41.11],[-359.49,-40.4],[-356.19,-40.97],[-352.24,-44.11],[-349.46,-50.22],[-348.91,-55.52],[-349.68,-64.06],[-352.78,-73.76],[-355.96,-78.04],[-360.22,-81.72],[-364.86,-79.77],[-369.23,-76.34],[-372.74,-70.56],[-374.73,-63.62],[-374.64,-57.81],[-374.24,-51.32],[-373.75,-45.08]]);
 guestHouse(h);
 gardenWall(h);
 grove(h)
}

function shrub({at,plant,shadow,pole,trunks},x,z,r){
 at();
 pole(x,.12,z,.063,.546,0x574537,.043,6);
 plant(x,z,.374+r*.714,r,0x829453,14);
 plant(x,z,.417+r*.733,r*.775,0x728b49,6);
 shadow(x,.165,z,r*2.914,r*2.916);
 trunks.push([x,z,r*.754])
}

function flags({at,xyz,box,quad,canvas,pole,trunks},a,b){
 const flag=canvas('Mercer flag',384,208,c=>{
  for(let j=0;j<13;j++){
   c.fillStyle=j%2?'#f5f3e6':'#ad3444';c.fillRect(0,j*16,384,16)
  }
  c.fillStyle='#2c4463';c.fillRect(0,0,154,112);
  c.fillStyle='#fff4e5';
  for(let j=0;j<9;j++)for(let i=0;i<6-j%2;i++){
   const x=12.87+25.64*i+12.87*(j%2),y=11.21*(j+1);
   c.beginPath();
   for(let k=0;k<10;k++){
    const r=k%2?1.945:4.367,t=k*PI/5-PI/2;
    c.lineTo(x+cos(t)*r,y+sin(t)*r)
   }
   c.fill()
  }
 });
 for(const [x,z] of [a,b]){
  at(x,z);
  box(0,.048,0,.531,.329,.531,stone);
  pole(0,.366,0,.148,.4,0x8e918b,.081,8);
  pole(0,.728,0,.079,7.897,0xd8d6cd,.042,8);
  pole(0,8.62,0,.077,.116,0xd5ba74,.042,8);
  trunks.push([x,z,.271])
 }
 // One flag is resolved on the south pole. The other pole's halyard
 // remains visible without guessing its flag.
 at(a[0],a[1],1.99);
 for(let j=0;j<16;j++){
  const u=j/16,v=(j+1)/16;
  const p=(t,y)=>xyz(.046+1.984*t,8.446-.367*t-.184*sin(t*PI)-y,.162*t*sin(t*PI*3+y*.761));
  quad(p(u,1.071),p(v,1.071),p(v,0),p(u,0),0xffffff,flag,1,1,1,[u,0,v,0,v,1,u,1])
 }
 at(b[0],b[1]);
 pole(.084,.738,0,.009,7.844,0x7e7664,.009,4);
 at()
}

// Dense layered foliage screens the houses on Mercer. The view from
// Nassau separates a tall ragged evergreen from two rounded crowns.
// Use fixed branch positions so this planting does not change the
// random sequence of the street trees farther east.
function memorialGarden(h){
 const {at,pole,trunks,quad,shadow}=h;
 at();
 const fir=needles(h);
 fir(-399.578,21.855,27.046,5.424,0x6e906f);
 at();
 function crown(x,z,y,r,t,tint,count){
  const phase=x*2.936+z*.753;
  for(let i=0;i<count;i++){
   const a=phase+i*2.39996,c=cos(a),s=sin(a);
   const b=2*(i+.5)/count-1,w=Math.sqrt(1-b*b);
   const R=r*w*(.566+.161*sin(a*1.583));
   const X=x+R*c,Z=z+R*s,Y=y+b*t*.57;
   const tangent=phase+i*1.123,rad=r*(.693+.113*cos(i*4.138));
   const dx=cos(tangent)*rad,dz=sin(tangent)*rad,dy=t*(.633+.119*sin(i*1.817));
   const p=(k,v)=>[X+k*dx-c*v*r*.083,Y+v*dy,Z+k*dz-s*v*r*.083];
   quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),tint,'leaves'+i%4,1,1,.584+.074*b,null,.917)
  }
 }
 // Fill the evergreen's core, allowing the ends of the sprays to
 // extend beyond it. Lower branches sit over the rear planting beds.
 for(let i=0;i<6;i++){
  crown(-399.578,21.855,4.031+i*3.699,4.327-.571*i,3.247,
   i%2?0x698065:0x617056,12)
 }
 const tree=(x,z,y,r,t,tint)=>{
  pole(x,0,z,.166,y+.412,0x584a3c,.062,7);
  trunks.push([x,z,.186]);
  crown(x,z,y,r,t,tint,31)
 };
 tree(-383.61,28.43,8.263,3.803,3.476,0xa6a774);
 tree(-387.35,27.34,3.567,2.193,1.715,0x839858);
 tree(-389.036,28.437,6.102,3.217,2.638,0x879661);
 tree(-377.716,26.81,5.531,3.333,2.84,0x90a15d);
 for(let i=0;i<8;i++){
  const x=-376.863-i*2.456,z=27.226+.771*sin(i*.826);
  crown(x,z,2.106+.463*sin(i*1.858),1.997,1.95,i%2?0x83965c:0x809155,16)
 }
 // The ray from the traffic island looks between the low shrubs and
 // the upper crowns. Overlap the two layers on the private side of
 // the garden so the distant roof does not show through the seat.
 for(const [x,z,y,r,t,c] of [
  [-384.754,28.726,4.217,2.336,2.047,0x809655],
  [-386.972,27.306,4.083,2.148,2.276,0x88945d],
  [-390.477,27.083,4.497,2.321,2.706,0x849662],
  [-394.616,27.471,4.477,2.464,2.797,0x768855],
  [-397.812,25.281,4.176,2.376,2.323,0x607847],
  [-400.561,22.351,2.389,2.413,1.933,0x6f8a47],
  [-401.479,18.916,2.776,2.129,2.428,0x7a8b58]
 ])crown(x,z,y,r,t,c,17);
 shadow(-388.291,.057,24.047,10.029,3.444);
 // A broader crown behind the smaller public street tree, clear of
 // the house on the corner and the sightline through the intersection.
 pole(-404.16,6.114,12.374,.113,7.889,0x504436,.047,6);
 crown(-405.144,13.312,13.831,4.026,5.424,0xa0ac75,30);
 at()
}

function memorial(h){
 const {at,xyz,quad,floor,box,pole,plant,tree,trunks,walks,steps}=h;
 const x=-384.326,z=19.129,mid=PI-.416;
 const radius=4.043,cap=0xede7d9,light=0xf2eadb;
 at();
 floor(-385.893,.052,19.794,22.848,12.588,0xa1b074,'grass',4.09,2.29);
 walks?.push([-396.775,13.22,-374.694,24.939]);
 const az=PI/2+.416;
 at(x,z,az);
 floor(0,.15,3.277,9.568,12.941,0xdbc8b2,'masonry',4.109,5.564);
 floor(0,.152,1.027,6.521,11.776,0xddc9b0,'masonry',2.83,5.111);
 const plan=(u,t)=>{const [a,,b]=xyz(u,0,t);return [a,b]};
 const poles=[plan(-4.917,1.578),plan(4.917,1.578)];
 const beds=[];
 for(const s of [-1,1]){
  box(s*2.238,.118,6.809,1.139,.097,3.287,0x584635);
  for(let j=0;j<3;j++)beds.push(plan(2.238*s,5.741+j*1.065));
  for(let j=0;j<12;j++){
   const u=s*(1.705+.054*sin(13*j)),v=5.351+j*.257;
   pole(u,.214,v,.087,.148,0x627a3e,.108,5);
   const color=[0xe6ddd0,0xb04c49,0x8e91aa][j%3];
   pole(u,.36,v,.048,.078,color,.069,5);
   // Two angled petals also close the tops seen from the steps.
   const petal=(a,b,r)=>xyz(u+r*cos(a),.446+b,v+r*sin(a));
   for(let t of [j,j+PI/2]){
    quad(petal(t,.043,.105),petal(t+PI/2,0,.074),
     petal(t+PI,.035,.105),petal(t+3*PI/2,0,.074),color)
   }
  }
 }
 for(const [u,v] of beds)shrub(h,u,v,.662);
 flags(h,...poles);

 at(x,z);
 const p=(r,t,y)=>xyz(r*cos(t),y,r*sin(t));
 // Three broad concentric treads and a flush bronze medallion. The
 // documented 68-inch diameter sets the scale of the inner circle.
 const turns=48;
 for(let j=0;j<turns;j++){
  const a=j*PI*2/turns,b=(j+1)*PI*2/turns;
  for(const [ri,ro,y,t,col] of [[4.884,5.276,.052,.238,0xe5dacf],[4.496,4.884,.238,.329,0xe9dfd2],[0,4.496,.329,.419,light]]){
   const uv=(r,u)=>[r*cos(u)/3.38,r*sin(u)/3.38];
   quad(p(ro,a,t),p(ri,a,t),p(ri,b,t),p(ro,b,t),col,'concrete',1,1,1,
    [...uv(ro,a),...uv(ri,a),...uv(ri,b),...uv(ro,b)]);
   quad(p(ro,b,y),p(ro,a,y),p(ro,a,t),p(ro,b,t),stone)
  }
  for(const [r,t,c] of [[0,.714,0x65563c],[.714,.751,0x956f40],[.751,.864,0x655c42]]){
   quad(p(t,a,.428),p(r,a,.428),p(r,b,.428),p(t,b,.428),c,'brass')
  }
 }
 steps?.push([x-5.299,z-5.299,x+5.299,z+5.299,.443]);
 // A curved seat with a low back and small raised scrolls at both ends.
 for(let j=0;j<28;j++){
  const a=mid+PI*(j/28-.5),b=mid+PI*((j+1)/28-.5);
  for(const [l,r,y,t,col] of [[3.458,4.303,.42,.787,cap],[3.387,4.333,.787,.911,light],[3.929,4.328,.911,1.496,cap],[3.888,4.38,1.496,1.592,light]]){
   quad(p(l,a,y),p(l,b,y),p(l,b,t),p(l,a,t),col);
   quad(p(r,b,y),p(r,a,y),p(r,a,t),p(r,b,t),col);
   quad(p(r,a,t),p(l,a,t),p(l,b,t),p(r,b,t),col)
  }
  if(j%2===0)trunks.push([x+3.911*cos(b),z+3.911*sin(b),.488])
 }
 for(let s of [-1,1]){
  const t=mid+s*PI/2;
  const u=x+radius*cos(t),v=z+radius*sin(t);
  at(u,v,PI/2-t);
  box(0,.42,-.167,.526,.481,.929,stone);
  box(0,.89,-.211,.484,.572,.943,cap);
  box(0,1.444,-.214,.549,.068,1.073,light);
  for(let j=0;j<12;j++){
   const point=(i,b)=>xyz(b,1.488+.234*sin(i*PI/12),.044+.241*cos(i*PI/12));
   quad(point(j,-.247),point(j,.247),point(j+1,.247),point(j+1,-.247),light)
  }
  trunks.push([u,v,.553])
 }
 at();
 for(let i=0;i<19;i++){
  const a=mid+PI*(i/18-.5),u=x+5.594*cos(a),v=z+5.594*sin(a);
  // At both ends the hedge tapers down beside the path. Keep the
  // upper leafy planes behind the curb even when viewed from the seat.
  const r=i===0||i===18?.694:.932+.077*cos(i*7.8);
  plant(u,v,.163+.897*r,r,0x647648,12);
  trunks.push([u,v,r*.958])
 }
 for(const [u,v,hgt,r] of [[-396.866,20.12,10.6,1.225],[-402.337,23.951,15.378,1.073],[-404.16,12.374,10.972,.974],[-425.279,18.812,22.977,1.173],[-392.17,28.691,12.14,1.116],[-380.74,31.397,8.477,.971]]){
  tree(u,v,hgt,r);
  trunks.push([u,v,.018*hgt])
 }
 at()
}

// All six metal seats use the same arm height and open slats. The pair
// at the west end curves to face into the small court.
function seat({at,xyz,quad,box,trunks,shadow},x,z,a,w,curve=0){
 at(x,z,a);
 const p=(u,y,t)=>xyz(u,y,t+curve*u*u);
 const n=curve?8:1;
 for(let j=0;j<n;j++){
  const l=(j/n-.5)*w,r=((j+1)/n-.5)*w;
  for(let i=0;i<7;i++){
   const v=.232-.071*i,y=.642-.041*sin(i*PI/6);
   quad(p(l,y,v),p(r,y,v),p(r,y,v-.053),p(l,y,v-.053),metal)
  }
  for(let i=0;i<6;i++){
   const y=.679+i*.074,v=-.218-.018*i;
   quad(p(l,y,v),p(r,y,v),p(r,y+.053,v-.009),p(l,y+.053,v-.009),metal)
  }
 }
 for(const s of [-1,1]){
  const u=s*(w/2-.118),v=curve*u*u;
  for(const d of [-.169,.17])box(u,.15,v+d,.048,.667,.044,metal);
  box(u,.544,v,.059,.06,.561,metal);
  box(u,.815,v,.047,.048,.503,metal);
  const aa=p(u-.019,.515,-.184),bb=p(u+.019,.515,-.184);
  quad(aa,bb,p(u+.019,1.13,-.344),p(u-.019,1.13,-.344),metal);
  const [X,,Z]=xyz(u*.755,0,v);
  trunks.push([X,Z,.364])
 }
 shadow(0,.162,0,w+.829,1.496)
}

function flowerMarket(h){
 const {at,floor,box,pole,shadow,plant,tree,solids,walks}=h;
 // The pergola is much nearer the road than 4 Mercer. The return
 // grid places its horizontal beams around 3.4 m over the ground.
 at();
 floor(-331.441,.152,11.126,37.324,4.748,0xf4ead9,'masonry',17.418,2.215);
 floor(-333.177,.152,14.879,25.884,2.758,0xf4ead9,'masonry',12.075,1.287);
 walks?.push([-345.993,13.206,-320.406,16.073]);
 const west=-339.352,z=10.487,step=2.293;
 for(let j=0;j<5;j++){
  const x=west+j*step;
  at(x,z);
  box(0,.046,0,.595,3.048,.586,0xf3ceb7,'redbrick',2.076);
  box(0,.094,0,.674,.279,.668,0xdebaa7,'brickwork',2.16);
  box(0,3.056,0,.688,.143,.687,stone);
  box(0,3.187,0,.379,.174,1.187,0x454037);
  solids.push([x-.318,z-.315,x+.318,z+.315]);
  for(const side of [-1,1])box(side*.251,3.302,0,.114,.113,1.487,0x403f36);
  shadow(0,.165,0,1.435,1.847);
  if(j<4)seat(h,x+step/2,z+.413,0,1.693);
 }
 at(west+2*step,z);
 for(const u of [-.35,.35])box(0,3.142,u,10.603,.243,.132,0x353731);
 for(let i=-9;i<=9;i++)box(i*.536,3.328,0,.083,.104,1.497,0x404037);
 const lampX=west+4*step;
 at(lampX,z);
 box(0,3.398,0,.398,.091,.392,metal);
 box(0,3.477,0,.284,.393,.278,0xe1d4ac);
 for(const s of [-1,1])for(const t of [-1,1])box(s*.158,3.446,.155*t,.028,.468,.029,metal);
 box(0,3.875,0,.446,.058,.434,metal);
 pole(0,3.906,0,.303,.18,metal,.046,4);
 pole(0,4.086,0,.049,.083,metal,.032,6);
 at();
 for(let j=0;j<14;j++){
  const u=west-.571+j*.699,r=.474+(13-j)*.031;
  plant(u,z+.082,3.628+.174*sin(j),r,0x78934d,9);
  if(j<6)plant(u,z-.396,3.03+.217*sin(j),r*.586,0x9ca75f,5)
 }
 for(let i=0;i<7;i++)plant(west-.335,z+.213,.614+i*.407,.486,0x829750,5);
 for(let j=0;j<2;j++)seat(h,-343.654,10.918+j*2.578,PI/2,2.105,.239);
 for(let j=0;j<5;j++)shrub(h,-344.766,10.285+1.069*j,.664);
 for(let j=0;j<3;j++)shrub(h,-319.685,10.317+1.071*j,.584);
 // Two trees sit beyond the open eastern end.
 tree(-326.64,12.218,11.842,.863);
 tree(-324.042,15.514,15.763,.847);
 h.trunks.push([-326.64,12.218,.224]);
 at()
}

// The former Town Topics building is set back beyond the public pavilion.
// The red-brick front sits at a slight angle. A chamfer carries the door,
// one upper sash and its own dormer.
function mercerHouse({at,xyz,quad,box,wall,sash,fanlight,rake,slates,solids}){
 const outer=[[-6.18,0],[4.362,0],[6.18,-1.823],[6.18,-17.714],[-6.18,-17.714]];
 const inner=[[-4.94,-1.24],[3.853,-1.24],[4.94,-2.332],[4.94,-16.474],[-4.94,-16.474]];
 const X=-341.785,Z=29.855,A=PI+.153;
 const eave=8.63,ridge=12.249;
 const gray=0x686a6e,dark=0x45362a;
 for(let i=0;i<5;i++){
  const a=outer[i],b=outer[(i+1)%5],c=inner[i],d=inner[(i+1)%5];
  const w=hypot(a[0]-b[0],a[1]-b[1]);
  at(X,Z,A);
  const p=([x,z],y)=>xyz(x,y,z);
  quad(p(a,eave),p(b,eave),p(d,ridge),p(c,ridge),gray,slates,w/2.298,2.21);
  quad(p(c,ridge),p(d,ridge),xyz(0,ridge+.534,-8),xyz(0,ridge+.534,-8),0x585e63);
  const [x,,z]=xyz((a[0]+b[0])/2,0,(a[1]+b[1])/2);
  at(x,z,A+angle(a,b));
  wall(0,.01,0,w,eave,0xf3d4c3,'redbrick',w/2.185,eave/2.185,.71);
  box(0,.053,.037,w,.532,.105,0xac9e8c);
  for(let [y,t,u] of [[4.114,.144,.094],[8.15,.202,.123],[8.331,.201,.179],[8.517,.132,.236]]){
   box(0,y,u,w+.088,t,u*2,cream)
  }
  const bays=[4,1,6,3,4][i];
  for(let j=0;j<bays;j++){
   const u=w*((j+.5)/bays-.5);
   if(i===1){
    box(0,.19,.089,1.663,2.783,.21,dark);
    for(const sign of [-1,1]){
     wall(sign*.379,.971,.202,.613,1.737,0x404946,'lite');
     box(sign*.079,1.237,.254,.034,.421,.045,0xcba675,'brass')
    }
    fanlight(0,2.964,.237,.802,.719,dark,5)
   }else{
    sash(u,.914,i===0?1.692:1.211,2.564,.028,{cols:2,rows:3,col:0xb4ab9a,shade:.318})
   }
   sash(u,4.963,1.171,2.043,.037,{cols:2,rows:4,col:cream});
   fanlight(u,7.097,.194,.609,.584,cream,3);
  }
  if(i===3)continue;
  const n=[3,1,4,0,3][i];
  for(let j=0;j<n;j++){
   const u=w*((j+.5)/n-.5);
   box(u,8.937,-.644,1.511,1.855,1.364,gray);
   sash(u,9.024,1.014,1.566,.044,{cols:2,rows:4,col:cream});
   quad(xyz(u-.815,10.764,.062),xyz(u+.815,10.764,.062),xyz(u,11.323,.062),xyz(u,11.323,.062),gray);
   for(const sign of [-1,1]){
    const t=u+sign*.891;
    quad(xyz(t,10.718,.193),xyz(u,11.358,.193),xyz(u,11.358,-1.31),xyz(t,10.718,-1.31),0x51565b);
    rake(t,10.718,u,11.358,.197,.104,cream)
   }
  }
 }
 at(X,Z,A);
 box(2.45,0,-21.435,7.412,9.321,7.482,0xecd5be,'brickwork',2.19);
 box(2.45,9.243,-21.435,7.622,.229,7.589,0x797973);
 solids.push([-347.911,28.899,-332.65,47.02],[-343.673,47.02,-336.647,54.679]);
 at()
}

export function mercerFork(h){
 memorial(h);
 memorialGarden(h);
 flowerMarket(h);
 mercerHouse(h)
}
