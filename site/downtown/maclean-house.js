// Yellow Maclean House sits well back from Nassau. Its path passes
// through the low iron fence west of the separate stone gate at x −42.
const {PI,cos,sin,round,hypot}=Math;
const center=-57.784,face=38.407,deck=.842;
const wash=0xf2dfab,ivory=0xfaf4e6,ink=0x26312a,iron=0x212929,roof=0x635f58;

function house({at,box,quad,xyz,pole,wall,rake,fanlight,sash,shell,slates,solids}){
 // Low returns either side of the narrower two-storey brick core.
 shell(center-7.98,center+7.98,face,51.335,7.628,wash,'stucco');
 shell(-65.624,-58.447,51.327,61.77,7.031,wash,'stucco');
 shell(-68.177,-65.758,46.142,51.338,3.89,wash,'stucco');
 const bay=[[-49.832,38.407],[-47.141,40.787],[-47.215,44.58],[-49.829,46.834]];
 for(let i=1;i<4;i++){
  const [a,b]=bay[i-1],[u,v]=bay[i],w=hypot(u-a,v-b);
  const top=[-49.761,4.318,42.615];
  quad([a,4.211,b],[u,4.211,v],top,top,roof);
  at((a+u)/2,(b+v)/2,PI-Math.atan2(v-b,u-a));
  wall(0,.02,0,w+.004,4.214,wash,'stucco',w/2.661,1.566);
  sash(0,1.263,1.178,2.096,.033,{cols:3,rows:6,shutter:ink});
  box(0,3.978,.014,w+.128,.237,.322,ivory)
 }
 solids.push([-49.826,38.407,-47.151,46.841]);
 at(center,face,PI);
 for(const [y,h,w,f] of [[.021,.682,16.178,.136],[.655,.13,16.237,.154],
  [7.251,.159,16.233,.147],[7.464,.081,16.369,.276],[7.564,.174,16.666,.35]]){
  box(0,y,f/2,w,h,f,y<.2?0xb8a38b:ivory)
 }
 for(let i=-2;i<=2;i++){
  const u=i*2.967;
  for(let y of [1.421,4.805]){
   if(!i&&y<2)continue;
   sash(u,y,1.183,1.906,.015,{cols:3,rows:6,shutter:ink,bar:.03,col:ivory,tone:0x454945});
   wall(u,y+2.057,.039,1.522,.161,ivory)
  }
 }
 box(0,deck,.097,1.686,2.31,.217,ivory);
 wall(0,deck+.021,.224,1.324,2.274,ink);
 for(let i of [-1,1])for(let k=0;k<3;k++){
  const x=i*.304,y=1.019+k*.704;
  wall(x,y,.241,.521,.593,0x19211f);
  wall(x,y+.039,.251,.441,.51,0x394439)
 }
 fanlight(0,3.152,.227,.754,.572,ivory,7,0x797e75);
 // The porch is below the second-floor sills. Four freestanding pillars
 // carry its beam. The central gap lines up with the gate and upper dormer.
 box(0,.027,1.356,9.883,deck-.027,2.759,0xc9bca7,'masonry',2.241);
 for(let x of [-4.536,-1.695,1.695,4.536]){
  pole(x,deck,2.374,.163,3.068,ivory,.131,12);
  for(const [y,r,t] of [[deck,.415,.155],[1,.356,.085],[3.686,.36,.081],[3.763,.46,.105]]){
   box(x,y,2.374,r,t,r,ivory)
  }
 }
 for(let [y,t,w,d] of [[3.852,.164,9.981,2.86],[4.003,.085,10.177,2.988],[4.08,.114,10.267,3.069]]){
  box(0,y,d/2,w,t,d,y>4.064?roof:ivory)
 }
 const d=6.713;
 for(let k of [-1,1]){
  const f=-6.421+k*d;
  quad(xyz(-8.211,7.692,f),xyz(8.211,7.692,f),xyz(7.705,10.763,-6.421),xyz(-7.705,10.763,-6.421),roof,slates,6.94,3.487);
  quad(xyz(k*8.011,7.61,.063),xyz(k*8.011,7.61,-12.927),
   xyz(k*7.632,10.763,-6.421),xyz(k*7.632,10.763,-6.421),wash,'stucco',5.3,1.21)
 }
 box(0,10.72,-6.421,15.582,.118,.193,roof);
 for(let x of [-3.806,7.112]){
  box(x,8.736,-7.57,1.128,x<0?3.713:3.581,1.474,0xb88774,'redbrick',1.696);
  box(x,x<0?12.361:12.244,-7.57,1.242,.223,1.617,0x947360)
 }
 // A single small dormer breaks the long roof plane.
 box(0,8.024,-2.992,1.808,1.311,2.751,ivory);
 sash(0,8.281,.946,.903,-1.598,{cols:3,rows:3});
 for(let k of [-1,1]){
  quad(xyz(1.041*k,9.299,-1.421),xyz(0,9.894,-1.421),
   xyz(0,9.894,-5.023),xyz(1.041*k,9.299,-5.023),roof,slates,.54,1.91);
  rake(k*1.091,9.29,0,9.913,-1.398,.106,ivory)
 }
 quad(xyz(-.957,9.281,-1.518),xyz(.957,9.281,-1.518),xyz(0,9.867,-1.518),xyz(0,9.867,-1.518),ivory);
 for(let k of [-1,1]){
  at(center+k*7.98,44.872,k*PI/2);
  for(let j of [-1,1])sash(j*3.199,4.779,1.172,1.891,.029,{cols:3,rows:6,shutter:ink})
 }
 at()
}

function gates({at,box,wall,pole,quad,xyz,rake}){
 // Diamond sections meet the pedestrian entrance without the projecting
 // plinth that continues east of the large ashlar gateposts.
 const y=.256,t=1.246;
 for(const [l,r] of [[-77.647,-58.873],[-55.924,-44.642]]){
  at();
  for(let h of [y,t])box((l+r)/2,h,17.339,r-l,.061,.097,iron);
  const count=round((r-l)/.389),w=(r-l)/count;
  for(let i=0;i<count;i++){
   const x=l+i*w;
   rake(x,y,x+w,t,17.316,.031,iron);
   rake(x,t,x+w,y,17.334,.031,iron)
  }
  for(let i=0;i<=count;i+=5)box(l+i*w,.05,17.339,.069,1.282,.086,iron);
  box(r,.05,17.339,.096,1.331,.115,iron)
 }
 // Twin leaves across Elm Drive. The zebra and driveway apron remain
 // on the public side of this barrier in the main street builder.
 at(-80.261,16.621,PI);
 for(let k of [-1,1]){
  const x=k*1.152;
  box(2.342*k,.026,0,.136,1.436,.157,iron);
  pole(2.342*k,1.451,0,.134,.174,iron,.037,6);
  for(let h of [.264,1.117])box(x,h,0,2.296,.084,.078,iron);
  for(let j=-6;j<=6;j++)wall(x+j*.186,.212,.027,.037,1.089,iron);
  for(let j=0;j<16;j++){
   const p=i=>xyz(x+.215*cos(i*PI/8),.751+.215*sin(i*PI/8),.066);
   quad(p(j),p(j+1),xyz(x,.751,.066),xyz(x,.751,.066),ivory)
  }
 }
 at()
}

function garden({at,box,pole,quad,path,stairs,privet,lamp,pin}){
 const x=-57.534;
 path(x,16.11,34.651,2.255,.314,0xb4a693,false);
 for(let j=1;j<17;j++)box(x,.313,16.111+j*1.066,2.246,.003,.017,0x867765);
 stairs(x,34.643,35.683,35.902,2.491,3,.314,deck,[-1.018,1.018],false);
 // Model the separate entrance ramp behind clipped shrubs. Its location
 // on the west side is inferred. The entrance stays outside the walk.
 const n=27.304,s=35.683,a=deck-(s-n)/16,u=-61.407;
 const point=(k,z,y)=>[u+k*.775,y,z];
 quad(point(-1,n,a),point(1,n,a),point(1,s,deck),point(-1,s,deck),0xb8afa2,'concrete',.793,4.363);
 for(let k of [-1,1]){
  quad(point(k,n,.028),point(k,n,a),point(k,s,deck),point(k,s,.028),0xa29988);
  privet(u+k*1.13,.028,31.436,.694,.847,8.91)
 }
 privet(-53.345,.03,34.134,4.273,.84,.868);
 privet(-69.917,.03,36.394,4.141,1.012,.972);
 lamp(-59.146,19.583);
 pole(-59.146,3.729,19.583,.198,.061,iron,.206,8);
 pin('Maclean House','73 Nassau St',center,face,15.96,-57.28,13.844,.106,['President’s House']);
 at()
}

export function macleanHouse(g){
 house(g);
 gates(g);
 garden(g)
}
