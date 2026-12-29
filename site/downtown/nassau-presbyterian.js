// Nassau Presbyterian Church, distinct from the stone Gothic church on
// Chambers Street. Two free columns sit between projecting side blocks.
const {PI,sin,cos}=Math;
const center=-102.411,front=23.632,back=51.529,deck=1.089;
const ivory=0xf6efe0,white=0xf5f2ea,cream=0xefe0bf,edge=0xc1b7a4;
const gray=0x716f69,bronze=0x484133;

function column({at,pole,box,quad,xyz},x){
 at(x,23.752,PI);
 for(const [y,r,h,t] of [[deck,.709,.129,.709],[1.199,.694,.124,.581],
   [1.309,.605,.096,.576],[1.39,.544,.114,.516],[8.268,.47,.129,.501],
   [8.387,.539,.117,.53],[8.494,.559,.114,.643]]){
  pole(0,y,0,r,h,ivory,t,20)
 }
 // The flute hollows catch the light at a grazing angle from the square.
 const point=(j,y,r)=>{
  const a=2*PI*j/48,d=r*(j%3?.948:1);
  return xyz(d*cos(a),y,d*sin(a))
 };
 for(let j=0;j<48;j++)quad(point(j,1.463,.54),point(j+1,1.463,.54),
  point(j+1,8.297,.479),point(j,8.297,.479),j%3===1?0xe8e5db:white);
 box(0,8.576,0,1.285,.249,1.017,ivory);
 for(let k of [-1,1]){
  const p=(j,r)=>{
   const a=j*.438;
   return xyz(k*(.56+r*cos(a)),8.561+r*sin(a),.54)
  };
  for(let j=0;j<23;j++){
   const r=.249-j*.009;
   quad(p(j,r),p(j+1,r-.009),p(j+1,r-.043),p(j,r-.034),edge)
  }
 }
 box(0,8.786,0,1.562,.137,1.245,white);
 box(0,8.919,0,1.609,.166,1.321,ivory);
 box(0,9.019,.11,1.74,.074,1.287,white)
}

function paneledDoor(g,width,height){
 const {box,wall}=g;
 box(0,deck+.002,.061,width+.341,height+.261,.179,0xd0cdc1);
 for(let k of [-1,1]){
  const u=k*width*.25;
  wall(u,deck+.062,.162,width*.5-.031,height-.073,white);
  box(k*(width*.5+.157),deck,.147,.143,height+.148,.26,ivory);
  for(let j=0;j<3;j++){
   const y=deck+.186+j*(height-.211)/3;
   wall(u,y,.18,width*.5-.175,(height-.524)/3,edge);
   wall(u,y+.037,.195,width*.5-.265,(height-.759)/3,white)
  }
  box(k*.117,deck+1.029,.229,.032,.275,.081,bronze);
  box(u,deck+.07,.175,width*.46,.15,.025,0xc5a675,'brass')
 }
 box(0,deck+height+.085,.178,width+.529,.178,.304,white);
 box(0,deck+height+.24,.233,width+.642,.123,.374,ivory)
}

function temple(g){
 const {at,box,xyz,quad,wall,shell,solids,rake,sash}=g;
 // The portico is a real recess. Leave the center of the north wall open.
 shell(center-10.295,center+10.295,27.646,back,9.077,cream,'stucco');
 for(let k of [-1,1]){
  const x=center+k*7.503;
  shell(x-2.794,x+2.794,front,27.65,9.085,cream,'stucco');
  at(x,front,PI);
  box(0,.024,.034,5.645,deck-.024,.413,edge);
  for(let i of [-1,1]){
   const u=i*2.136;
   box(u,deck,.127,.949,7.728,.358,ivory);
   for(let [y,w,h,d] of [[1.072,1.193,.131,.55],[1.202,1.115,.168,.48],
    [8.321,1.055,.191,.479],[8.507,1.083,.256,.499],[8.756,1.267,.307,.552]]){
    box(u,y,.154,w,h,d,white)
   }
  }
  column(g,center+k*1.749);
  solids.push([center+k*1.749-.5,23.252,center+k*1.749+.5,24.252]);
  // Narrow side entrances face one another across the recessed porch.
  at(center+k*4.703,25.833,-k*PI/2);
  paneledDoor(g,1.683,2.843);
  for(let s of [-1,1])rake(s*1.168,4.268,0,4.738,.26,.131,white)
 }
 at(center,27.646,PI);
 paneledDoor(g,2.596,3.339);
 box(0,5.042,.142,3.579,.128,.371,ivory);
 // Hanging bronze portico lanterns suspended inside the recessed temple porch.
 for(const lx of [-2.45,2.45]){
  g.pole(lx,7.62,1.65,.022,1.38,bronze,.022,6);
  box(lx,7.22,1.65,.34,.44,.34,bronze);
  box(lx,7.28,1.65,.24,.30,.24,0xffe4ad)
 }
 // The tall divided windows wrap down the flanks, largely behind trees.
 for(let k of [-1,1]){
  at(center+k*10.299,(front+back)/2,k*PI/2);
  box(0,.018,.029,back-front,1.013,.284,edge);
  for(let j=0;j<6;j++){
   const u=(j-2.5)*4.471;
   sash(u,2.236,1.953,5.72,.014,{cols:2,rows:6,col:white,tone:0x555650,bar:.064});
   box(u,2.139,.184,.13,5.916,.134,ivory)
  }
 }
 // A low metal gable projects past the tall cornice. Straight seams
 // lead back from the timber verge, parallel to the roof slope.
 at(center,front,PI);
 const d=back-front;
 box(0,9.027,-d/2,20.937,1.732,d+.891,cream,'stucco',2.48);
 for(const [y,t,e] of [[9.057,.121,.334],[9.297,.17,.371],[10.308,.121,.491],
   [10.529,.137,.602],[10.698,.223,.716]]){
  box(0,y,-d/2,20.736+e,t,d+e+.525,ivory)
 }
 for(let f of [.51,-d-.423]){
  quad(xyz(-10.495,10.848,f),xyz(10.495,10.848,f),
   xyz(0,13.624,f),xyz(0,13.624,f),cream,'stucco',1,1,1,
   [0,0,8.046,0,4.023,1.08,4.023,1.08])
 }
 for(let k of [-1,1]){
  const a=k*10.848;
  quad(xyz(a,10.959,.796),xyz(a,10.959,-d-.719),xyz(0,13.797,-d-.719),xyz(0,13.797,.796),gray);
  for(let j=0;j<42;j++)rake(a,10.971,0,13.808,.665-j*.713,.059,0x847f76);
  rake(a,10.869,0,13.695,.805,.29,ivory);
  rake(a,10.674,0,13.482,.683,.115,0xd8cdb6);
  rake(a,11.018,0,13.841,.812,.073,0x898274)
 }
 // Preserve a deep shadow line beneath the entablature.
 wall(0,10.352,.575,21.151,.079,0xb9ab96);
 for(let j=-22;j<=22;j++)wall(j*.456,10.455,.584,.18,.148,ivory)
}

function chapel(g){
 const {at,box,wall,quad,xyz,shell,sash,path,stairs,privet}=g;
 shell(-127.584,-112.731,29.452,55.836,7.879,0xebddc4,'stucco');
 shell(-127.576,-114.262,27.651,29.526,7.87,0xeee1c7,'stucco');
 shell(-119.941,-86.581,51.562,74.273,8.373,0xf4e6cc,'stucco');
 shell(-123.885,-119.86,55.801,60.205,7.412,0xe6d8be,'stucco');
 at();
 box(-120.931,7.733,41.818,13.828,.206,28.419,ivory);
 box(-103.258,8.288,62.896,33.709,.223,22.997,edge);
 const corner=[[-122.718,27.666],[-120.819,26.745],[-119.308,26.879],[-117.735,27.668]];
 for(let j=1;j<4;j++){
  const [x,z]=corner[j-1],[u,v]=corner[j],w=Math.hypot(x-u,z-v);
  const a=[x,7.879,z],b=[u,7.879,v],apex=[-120.076,8.081,28.117];
  quad(a,b,apex,apex,gray);
  at((x+u)/2,(z+v)/2,PI-Math.atan2(v-z,u-x));
  wall(0,.026,0,w,7.853,0xf3e7ca,'stucco',w/2.47,3.188);
  sash(0,4.861,w-.311,2.074,.018,{cols:2,rows:3});
  box(0,4.494,.074,w+.038,.163,.233,ivory);
  sash(0,1.677,w-.311,2.463,.018,{cols:2,rows:4});
  box(0,7.548,.056,w+.073,.224,.294,ivory)
 }
 at(-115.968,27.651,PI);
 sash(0,4.855,1.767,2.074,.031,{cols:3,rows:3});
 box(0,4.496,.081,3.509,.163,.233,ivory);
 privet(-.412,.113,1.367,2.836,1.633,1.353);
 at(-113.497,29.452,PI);
 box(0,deck,.112,1.396,2.81,.249,0xbcb7a9);
 wall(0,deck+.051,.249,1.082,2.602,white);
 for(let j of [-1,1])for(let y of [1.261,2.504]){
  wall(.257*j,y,.255,.409,.956,edge);
  wall(.257*j,y+.028,.274,.364,.907,white)
 }
 box(0,3.805,.197,1.441,.236,.439,ivory);
 box(.853,3.123,.238,.212,.412,.331,bronze);
 wall(.853,3.184,.407,.173,.283,0xffdea1);
 at(-125.129,27.651,PI);
 for(let y of [1.757,5.087])sash(0,y,2.019,1.943,.025,{cols:4,rows:4});
 at(-127.61,41.708,-PI/2);
 for(let j=-3;j<=3;j++)for(let y of [1.828,5.127]){
  sash(j*3.933,y,1.282,1.843,0,{cols:2,rows:3,sill:false})
 }
 path(-113.497,15.6,24.233,1.744);
 stairs(-113.497,24.233,26.086,29.457,1.533,5,.157,deck,[-.679,.679])
}

function yard(g){
 const {at,box,wall,xyz,quad,canvas,floor,path,stairs,privet,pin}=g;
 const name='Nassau Presbyterian Church';
 // W609 places the white notice at the western driveway. The small
 // freestanding plate in the east lawn has no legible schedule.
 const letters=canvas('Nassau church announcement',288,128,(c,w)=>{
  c.fillStyle='#f8f5ed';c.fillRect(0,0,w,128);c.fillStyle='#3d4441';c.textAlign='center';
  c.font='bold 21px Georgia';c.fillText('NASSAU',w/2,43,193);
  c.font='bold 22px Georgia';c.fillText('PRESBYTERIAN',w/2,72,267);
  c.font='18px Georgia';c.fillText('C H U R C H',w/2,103,223)
 });
 at(-118.336,16.812,PI-.248);
 for(let i of [-1,1])box(i*.996,.037,0,.089,1.438,.106,white);
 box(0,.412,0,2.062,.953,.133,white);
 wall(0,.43,.072,1.939,.862,0xffffff,letters);
 quad(xyz(-1.034,1.353,.062),xyz(1.034,1.353,.062),xyz(0,1.588,.062),xyz(0,1.588,.062),white);
 at(-94.452,17.746,PI);
 box(0,.026,0,.113,.751,.113,bronze);
 box(0,.721,0,1.215,.685,.098,0xc4ad86);
 wall(0,.804,.061,1.085,.494,0xc7bda8,letters);
 at();
 // Flush flags between the walk and five broad steps. An unbroken slab
 // below the joints provides continuous support in the public forecourt.
 const n=15.68,s=21.087,w=9.623;
 path(center,n,s,w,.151,0x8c887e);
 const a=w/8,b=(s-n)/5;
 for(let i=0;i<8;i++)for(let j=0;j<5;j++){
  const x=center+(i-3.5)*a,z=n+(j+.5)*b;
  floor(x,.156,z,a-.011,b-.011,0xeae8e3,'concrete',.623,.535);
  quad([x,.16,z+b*.493],[x+a*.493,.16,z],[x,.16,z-b*.493],[x-a*.493,.16,z],
    0xb7b9b6,'concrete',.459,.457)
 }
 stairs(center,s,22.942,27.646,9.396,5,.159,deck,[-4.051,-1.505,1.505,4.051],true,.068);
 for(const x of [center-6.892,center+6.892])privet(x,.068,21.901,2.93,.942,.924);
 privet(-88.632,.061,20.124,5.646,.853,1.093);
 pin(name,'61 Nassau St',center,front,20.591,center-.052,9.836,.276)
}

export function nassauChurch(g){
 temple(g);
 chapel(g);
 yard(g);
 g.at()
}
