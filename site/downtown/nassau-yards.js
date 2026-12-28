// Service yards behind Nassau. The mapped drives and access restrictions
// are independent of the illustrative stalls, cars and overhead cables.
// See evidence/central-side-streets.md and the South Tulane pair.
const {PI,sin,cos}=Math;
const bone=0xe5dcc3,amber=0xdeac4f,asphalt=0xd6d3ca,iron=0x414345;
const paint=[0x37485e,0xdcdedc,0x5a5d5e,0x892e2e,0x1f303c,0xefefeb,0x4a5652,0xb8b5ae];
const bed=.057;

export function yardTools(g){
 const {at,floor,box,trunks,models,shadow}=g;
 function paving(l,n,r,s,y=bed,tint=asphalt){
   at();
   floor((l+r)/2,y,(n+s)/2,r-l,s-n,tint,'asphalt',(r-l)/8.11,(s-n)/8.11)
 }
 function car(x,z,a,index,kind='sedan',y=bed){
   models.push([kind,x,y+.012,z,a,paint[index]]);
   trunks.push([x,z,1.27,a]);
   at(x,z,a);shadow(0,y+.017,0,3.3,6.28);shadow(0,y+.021,0,2.651,5.52)
 }
 // Origin at the middle of the first bay. A positive local z points
 // toward the wheel stops. Empty bays keep both court entrances clear.
 function row(x,z,a,cars,{step=2.667,color=bone,wheel=true,y=bed}={}){
   for(let i=0;i<cars.length;i++){
     const u=x+cos(a)*step*i,v=z-sin(a)*step*i;
     at(u,v,a);
     if(!i)floor(-step/2,y+.009,0,.095,5.125,color);
     floor(step/2,y+.009,0,.095,5.125,color);
     if(wheel)box(0,y+.001,2.068,1.594,.154,.194,0xb7ad96);
     const k=cars[i];
     if(k!==null){
       const turn=k<0?PI:0,index=Math.abs(k);
       car(u+sin(i)*.101,v+.052*cos(i*7),turn+a+.014*sin(i*3),index,index%3?'sedan':'estate',y)
     }
   }
 }
 return {paving,car,row}
}

export function serviceYards(g){
 const {at,floor,box,quad,pole}=g;
 const {paving,row}=yardTools(g);
 // OSM 741654448, the one-way alley joining public streets, and the
 // smaller inbound aisles next to parking area 1188319099. The front
 // and rear portions of Dohm Alley have different access conditions.
 paving(8.13,-93.86,76.13,-81.947);
 paving(76.13,-93.339,113.394,-88.672);
 paving(40.034,-81.947,56.559,-44.295);
 paving(37.818,-58.959,40.034,-38.582);
 paving(56.559,-81.947,75.163,-60.405);
 paving(75.163,-81.947,78.034,-69.015);
 paving(78.034,-71.047,109.343,-69.015);
 paving(75.163,-69.015,77.769,-60.383);
 paving(56.559,-60.405,61.885,-44.286);
 paving(61.885,-60.405,67.948,-45.227);
 paving(63.027,-113.918,87.474,-93.818);
 // The oldest back walls stop slightly short of Spring's newer wings.
 paving(40.427,-106.59,49.321,-93.834,.051);
 row(14.145,-84.985,0,[null,1,-4,null,3],{step:2.732,color:amber});
 row(44.697,-54.158,0,[null,null,5,null]);
 row(45.187,-64.371,0,[2,null,null,null]);
 row(44.997,-74.043,PI,[null],{wheel:false});
 row(55.184,-74.043,PI,[4,null,null],{wheel:false});
 row(44.994,-85.128,0,[null,0,null,null]);
 row(72.052,-63.564,PI/2,[null,null,-4,null,null,null,2,null],{step:2.81});
 row(62.759,-85.302,-PI/2,[null,null,4,null,null,null],{step:2.694});
 // Keep the loading slots under the #17 and PREX rear doors empty.
 at();
 for(const x of [28.771,29.578,36.595,37.458])
   pole(x,bed,-82.563,.094,.998,amber,.096,6);
 for(let i=0;i<6;i++){
   const x=32.904+(i-2.5)*1.116;
   at(x,-85.231,-.421);floor(0,bed+.007,0,.111,4.49,amber)
 }
 at(96.727,-91.244,-PI/2);
 floor(0,bed+.009,.137,.119,2.731,bone);
 for(const s of [-1,1])
   quad(g.xyz(0,bed+.01,-1.621),g.xyz(s*.725,bed+.01,-.764),g.xyz(s*.186,bed+.01,-.812),g.xyz(0,bed+.01,-.763),bone);
 // Parking at the west edge of the one-story shop and customer aisle
 // 819292746. South Tulane bends at both openings into this court.
 paving(117.334,-62.999,135.189,-38.303);
 paving(117.929,-79.789,146.511,-62.999);
 paving(118.669,-91.462,127.95,-79.789);
 paving(141.793,-90.714,146.479,-79.789);
 row(132.165,-41.379,PI/2,[null,2,-1,null,3,null,null,-5],{step:2.647});
 row(120.974,-58.267,-PI/2,[null,4,null,-6,null],{step:2.524,color:amber});
 row(143.438,-66.807,PI/2,[7,null,2,null]);
 row(141.721,-76.869,PI,[null,-4,0,null,null],{step:2.715,wheel:false});
 row(121.434,-87.837,-PI/2,[null,-2,null],{step:2.651});
 at();
 // Concrete edge and timber screen between the lot and Lincoln Court.
 box(134.677,.057,-79.703,14.032,.182,.231,0xa99e8b);
 box(134.677,.227,-79.754,14.036,1.097,.111,0xa79774);
 for(let i=0;i<8;i++)box(127.753+1.971*i,.125,-79.638,.111,1.373,.103,0x685540);
 for(let i=0;i<55;i++)g.wall(127.805+.254*i,.23,-79.683,.011,1.076,0x5e5747);
 loadingDoors(g);
 utilities(g);
 at()
}

function loadingDoors(g){
 const {at,wall,box,pole,light}=g;
 at(125.705,-38.383,PI);
 box(0,.16,.066,18.882,.371,.166,0x7e7468);
 for(const x of [-6.971,-.941,8.355]){
   light(x,.167,1.163,2.384,11);
   box(x,2.749,.379,1.478,.119,.993,iron)
 }
 // A service door and metal flashing break up the long brick returns.
 at(135.112,-50.676,-PI/2);
 for(const x of [-10.827,7.451]){
   box(x,.074,.037,1.331,2.519,.139,0xb4afa9);
   wall(x,.133,.119,1.175,2.297,0x5e6061);
   box(x,2.692,.289,1.806,.116,.682,iron);
   for(const s of [-1,1])pole(x+s*.943,.069,.588,.068,.903,amber,.066,6)
 }
 for(const x of [-9.312,5.94]){
   pole(x,.039,.179,.073,6.998,0x706f65,.073,6);
   box(x,.583,.173,.239,.547,.285,0x77766e)
 }
 g.level(135.112,-50.676,()=>box(-.098,7.051,.085,24.996,.148,.235,0x685b53));
 at(146.432,-78.316,-PI/2);
 for(const x of [-11.227,11.924]){
   pole(x,.031,.147,.082,13.944,0x66635b,.078,6);
   wall(x+.635,3.915,.098,1.226,.842,iron);
   for(let y=4;y<4.732;y+=.114)wall(x+.635,y,.127,1.168,.041,0x9a968c)
 }
 at()
}

function utilities(g){
 const {at,pole,box,quad,trunks}=g;
 const poles=[[117.749,-44.183,9.106],[118.558,-68.719,9.284],[119.773,-92.169,9.618]];
 function cable([x,z,y],[u,v,h],sag,w){
   const p=(j,a,b)=>{
     const f=j/7;
     return [x+(u-x)*f+a*w,y+(h-y)*f-4*sag*f*(1-f)+b*w,z+(v-z)*f]
   };
   for(let i=0;i<7;i++){
     quad(p(i,0,-1),p(i+1,0,-1),p(i+1,0,1),p(i,0,1),0x302f2d);
     quad(p(i,-1,0),p(i+1,-1,0),p(i+1,1,0),p(i,1,0),0x363432)
   }
 }
 for(const [i,p] of poles.entries()){
   const [x,z,y]=p;
   at(x,z);
   pole(0,.028,0,.159,y,0x5c4935,.114,8);
   trunks.push([x,z,.177]);
   box(0,y-.517,0,1.742,.127,.161,0x685237);
   for(const u of [-.691,.691]){
     pole(u,y-.447,0,.062,.278,iron,.074,5);
     if(i)cable([x+u,z,y-.175],[poles[i-1][0]+u,poles[i-1][1],poles[i-1][2]-.175],.682,.018)
   }
   if(i)cable([x,z,y-2.647],[poles[i-1][0],poles[i-1][1],poles[i-1][2]-2.647],.499,.031);
   if(i===1){
     pole(.33,y-1.786,0,.255,1.141,0x838880,.242,8);
     pole(.33,y-.689,0,.281,.093,iron,.28,8);
     cable([x,z,y-2.071],[134.871,-60.012,5.203],.603,.026)
   }
 }
 at()
}
