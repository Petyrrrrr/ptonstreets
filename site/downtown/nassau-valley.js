// Facing each other across Witherspoon, the old school and the later
// municipal complex share an entrance axis. The satellite wings follow
// their own grid. See the measurements in evidence/central-witherspoon.md.
import {walk} from './nassau-boundaries.js';
import {walkup,gable} from './nassau-porches.js';
import {shelter} from './nassau-avalon.js';
import {acorn} from './nassau-john.js';
import {flag} from './nassau-henry.js';
import {parkBin} from './nassau-firehouse.js';

const {PI,cos,sin}=Math;
const brick=0xe6af92,red=0xde9c83,sand=0xc6b9a2,cream=0xe2d5b9;
const iron=0x272e32,bronze=0x4c4941,white=0xede8da,gray=0x706c69;
const glazing='Apparatus bay glazing';

export function valleyRoad(g){
 const level=g.level||((x,z,fn)=>fn());
 level(69.48,-1274.22,()=>valleySchool(g));
 level(29.108,-1275.733,()=>witherspoonHall(g));
 frontage(g);
 g.at()
}

function grid(g,x,z,a){
 const C=cos(a),S=sin(a);
 return (u=0,v=0,delta=0)=>g.at(x+C*u+S*v,z-S*u+C*v,a+delta)
}

// Recessed bands, end walls and the two storeys of grouped windows
// facing Valley Road. The rear additions step down toward the firehall.
function wingWindows(g,num,span,rows,{n=4,height=2.114,tone=0xc6c1ae}={}){
 const w=Math.min(1.591,.754*span/(n*num));
 for(const y of rows){
   for(let j=0;j<num;j++){
     const x=((j+.5)/num-.5)*span;
     g.wall(x,y-.087,.026,n*w+.244,height+.162,tone);
     g.box(x,y-.13,.09,n*w+.32,.11,.2,sand);
     g.box(x,y+height+.06,.06,n*w+.28,.13,.14,cream);
     for(let i=0;i<n;i++)g.light(x+(i-(n-1)/2)*w,y,w,height,2,.061)
   }
 }
}

function valleySchool(g){
 const {xyz,at,wall,box,body}=g;
 const set=grid(g,69.537,-1274.109,-PI/2-.069);
 // OSM 1207030277, split at the courtyards and roof breaks.
 set(-1.093);
 body(56.554,18.936,8.22,red,'redbrick');
 set(-1.429,.074);
 body(14.742,37.905,8.614,red,'redbrick');
 schoolGable(g);
 set(-24.249,-18.413);
 body(10.631,10.214,8.508,brick,'redbrick');
 // The later classroom wing is about a metre lower than the frontal
 // elevation. Its upper and lower courses share one level datum.
 (g.level||((x,z,fn)=>fn()))(109.3,-1305.7,()=>classroomWing(g,set));
 set(-2.684,-67.57);
 body(33.289,13.671,4.78,brick,'redbrick');
 set(27.276,-61.194);
 body(27.097,20.063,5.537,brick,'redbrick');
 set(45.953,-63.908);
 body(10.341,17.283,5.397,brick,'redbrick');
 set(15.829,-81.25,PI);
 wingWindows(g,9,68.41,[1.614],{height:1.733,n:3});
 set(51.079,-72.594,PI/2);
 wingWindows(g,2,16.89,[1.437]);
 // End returns of the older school face the bus stop and firehouse.
 set(-29.373,-14.078,-PI/2);
 wingWindows(g,4,27.811,[1.114,4.656],{n:3,height:2.359});
 wall(0,7.906,.026,28.127,.19,sand);
 set(27.184,-9.364,PI/2);
 wingWindows(g,3,18.443,[1.117,4.666],{n:3,height:2.376});
 wall(0,7.903,.038,18.904,.201,sand);
 schoolFront(g,set);
 set();
 g.landmarks.valleyPeak=xyz(-.108,12.237,.341);
 g.addShop('Valley Road School','25 Valley Rd',-8.796,5.921,.317);
 g.directory.at(-1).view=[43.861,-1275.339,-PI/2,.117];
 at()
}

function frontage(g){
 // 967417130, bending toward the controlled crossing at Valley Road.
 const tone=0xd8d1c2;
 walk(g,[[30.92,-1255.17],[35.95,-1292.71],[47.45,-1332.55],
   [51.27,-1335.69],[53.756,-1335.581]],1.945,.074,tone);
 // The bus stop pole is on the road verge. The shelter sits behind it.
 const x=67.377,z=-1329.238,a=-PI/2-.287;
 shelter(g,x,z,a);
 g.at(x,z,a);
 g.landmarks.valleyBusNorth=g.xyz(-1.761,2.658,0);
 g.landmarks.valleyBusSouth=g.xyz(1.761,2.658,0);
 g.at();
 g.path([[63.374,-1330.51],[67.608,-1329.354]],2.212,{color:tone,height:.083});
 g.path([[50.381,-1274.883],[65.054,-1274.357]],4.841,{height:.101,color:0xd9c7ab});
 g.at(124.024,-1329.857,PI+.064);
 for(const s of [-1,1])g.box(s*1.679,.021,0,.143,1.941,.146,white);
 g.box(0,.542,0,3.129,1.318,.116,0x43594e);
 g.landmarks.valleyLawnSign=g.xyz(0,1.089,0);
 g.at(61.32,-1272.036,-PI/2-.069);
 g.pole(0,.034,0,.083,10.837,white,.047,7);
 flag(g,[0,.095,0],[0,10.898,0],[1.892,-.809,.565],.113);
 g.landmarks.valleyFlag=g.xyz(0,10.975,0);
 acorn(g,51.349,-1256.13);
 // The registered apron stops at the first stair. The slab extends
 // under the riser to keep the approach flush across the walk.
 g.path([[27.879,-1275.699],[33.672,-1275.547],[38.89,-1275.322]],
    6.349,{height:.096,color:0xd2c7b4});
 g.walks?.push([29.696,-1278.27,38.59,-1273.137]);
 parkBin(g,34.963,-1273.358);
 g.landmarks.hallBin=[34.963,.041,-1273.358];
 g.path([[5.423,-1240.873],[6.374,-1264.484],[6.987,-1276.2]],2.186,
    {height:.061,color:0xd1c7b4});
 for(const [x,z,h,w] of [[57.8,-1281.34,16.5,.846],[58.31,-1267.62,14.5,.846],
                           [20.571,-1271.203,13.73,.94],[20.421,-1280.81,13.16,.917],
                           [11.752,-1271.367,13.42,1.123],[11.992,-1281.25,12.721,1.161]])
   g.tree(x,z,h,w);
 // The lower branches veil the classroom windows beside the central
 // gable. Leave a clear opening to either side of the entrance arch.
 for(const [x,z,s] of [[57.8,-1281.34,-1],[58.31,-1267.62,1]]){
   const dye=0x584838;
   g.quad([x,3.275,z],[x,3.543,z],[x-.192,6.456,z+s*4.542],[x-.192,6.377,z+s*4.542],dye);
   g.plant(x-.251,z+s*3.227,6.421,3.281,0xa7a27c,11);
   g.plant(x+.38,z-s*1.186,6.933,2.481,0x91a075,8)
 }
 g.at()
}

function schoolDoor(g,w,apex,threshold){
 const {xyz,quad,wall,stroke,box}=g;
 const h=w*.745,head=apex-h,r=w/2;
 const rise=t=>head+h*t;
 const side=t=>r*Math.pow(1-t*t,.815);
 wall(0,threshold,.117,w,head-threshold+.029,iron);
 for(let i=0;i<8;i++){
   const y=rise(i/8),b=rise((i+1)/8),a=side(i/8),t=side((i+1)/8);
   quad(xyz(-a,y,.107),xyz(a,y,.107),xyz(t,b,.107),xyz(-t,b,.107),iron);
   for(const s of [-1,1])stroke(s*(a+.137),y-.019,s*(t+.073),b+.054,.153,.282,sand)
 }
 for(const s of [-1,1]){
   box(s*(r+.14),threshold,.107,.294,head-threshold+.063,.192,sand);
   wall(s*r*.425,threshold+.041,.141,w*.388,head-threshold-.142,bronze);
   wall(s*r*.425,threshold+.64,.173,w*.314,head-threshold-.834,0x9eaaa7,glazing);
   wall(s*.153,threshold+.893,.237,.055,.451,0xd0c6ab)
 }
 box(0,apex-.017,.114,.345,.303,.191,cream);
 wall(0,head-.041,.183,w,.105,bronze)
}

function schoolFront(g,set){
 const {box,wall,xyz}=g;
 set(-1.11);
 wall(0,0,.094,56.511,.942,sand);
 wall(0,7.873,.072,56.513,.204,cream);
 const deck=1.632;
 for(const s of [-1,1]){
   set(s*14.456);
   wingWindows(g,2,13.28,[1.023,4.559],{height:2.579});
   set(s*21.081,.241);
   box(0,0,-.186,4.181,8.028,.562,brick,'redbrick',2.161);
   schoolDoor(g,2.231,5.592,1.007);
   g.light(0,6.071,1.472,1.536,1,.134);
   box(0,0,.603,3.537,1.004,1.283,sand);
   // The same raised floor sits about 1.7 m above the north lawn
   // and 0.74 m above the south lawn on the graded site. Infer the
   // lower flights at their own footings, independent of the gable.
   const [height,n,run]=s<0?[1.714,9,3.519]:[.74,4,1.868];
   const [u,,v]=xyz(0,0,1.247+run);
   g.level(u,v,()=>{
     box(0,0,1.247+run/2,3.503,.166,run,sand);
     walkup(g,0,height,1.247,3.51,n,run,{rail:iron})
   });
   if(s>0)g.landmarks.valleySecond=xyz(0,5.607,.195)
 }
 set(0,.109);
 schoolDoor(g,3.746,6.836,deck);
 for(const s of [-1,1]){
   box(s*2.32,deck+1.95,.16,.14,.32,.16,iron);
   wall(s*2.32,deck+2.0,.25,.08,.2,0xffe4ad)
 }
 g.landmarks.valleyArch=xyz(0,6.906,.149);
 box(0,0,1.134,7.994,deck-.007,2.321,sand);
 walkup(g,0,deck,2.263,4.991,9,2.882,{rail:iron});
 // The pale rail descends south toward the smaller arch.
 const y=x=>deck-(x-3.937)*.097;
 const {quad}=g;
 for(const v of [.671,2.251]){
   const point=(u,t)=>xyz(u,y(u)+t,v);
   quad(point(3.949,-deck),point(19.18,-deck),point(19.18,0),point(3.949,0),sand);
   for(const j of [.489,.959])
     quad(point(3.949,j-.039),point(19.18,j-.039),point(19.18,j+.039),point(3.949,j+.039),white);
   for(let i=0;i<=10;i++){
     const x=3.953+i*1.518;
     wall(x,y(x),v,.084,1.002,white)
   }
 }
 quad(xyz(3.948,deck,.666),xyz(19.183,y(19.183),.666),
      xyz(19.183,y(19.183),2.267),xyz(3.948,deck,2.267),sand);
 for(const s of [-1,1]){
   set(s*4.783,.113);
   wingWindows(g,1,4.713,[1.047,4.629],{n:3,height:2.437})
 }

 set()
}

function witherspoonHall(g){
 const {box,wall,body,xyz}=g;
 const set=grid(g,.236,-1276.57,PI/2-.041);
 // The long high wing is perpendicular to the main entrance.
 // Its southern eave faces the steps across the courtyard.
 set(22.469,28.206);
 body(19.017,50.584,12.037,brick,'redbrick');
 gable(g,9.532,11.964,16.867,50.64,brick,cream,.103,'redbrick');
 wall(0,11.783,.161,19.175,.193,cream);
 wingWindows(g,3,17.609,[1.441,5.024,8.759],{n:2,height:2.024});
 for(const s of [-1,1]){
   set(22.469+s*9.514,2.91,s*PI/2);
   box(0,11.692,.053,50.756,.316,.312,sand);
   wall(0,4.548,.043,50.49,.128,cream);
   wingWindows(g,8,49.648,[1.508,5.018,8.675],{n:3,height:1.943})
 }
 set(17.033,-20.237);
 body(9.362,8.506,11.748,brick,'redbrick');
 set(-12.782,-2.365);
 body(29.222,19.751,6.529,brick,'redbrick');
 wingWindows(g,4,27.682,[1.342],{height:2.706,n:3});
 set(-27.402,-12.24,-PI/2);
 wingWindows(g,3,19.201,[1.181],{height:2.637,n:3});
 set(1.735,-7.791);
 body(22.471,16.797,10.215,brick,'redbrick');
 g.pitched(-11.241,11.241,10.209,12.222,16.817,gray,
   {end:brick,endKey:'redbrick',over:.178,key:'masonry'});
 set(-5.483,-23.52,PI);
 wingWindows(g,5,39.2,[1.372,4.206],{n:3,height:1.997});
 set(-1.413);
 body(16.055,8.869,8.826,brick,'redbrick');
 box(0,8.596,.061,16.354,.314,.262,sand);
 set();
 const sill=1.719;
 for(let i=-2;i<=2;i++){
   const x=i*2.451;
   wall(x,sill,.089,2.183,6.157,bronze);
   wall(x,sill+.093,.124,2.024,5.929,0xdcdeda,glazing);
   for(const j of [-1,0,1])wall(x+j*.512,sill+.074,.156,.054,6.04,bronze);
   for(let k=1;k<=6;k++)wall(x,sill+k*.863,.169,2.032,.073,bronze)
 }
 for(let j=0;j<6;j++)box((j-2.5)*2.451,sill,.136,.345,6.354,.364,red,'redbrick',2.073);
 wall(0,sill,.183,2.117,2.272,bronze);
 for(const s of [-1,1]){
   wall(.511*s,sill+.089,.209,.959,2.136,0x989d9d,glazing);
   wall(.122*s,sill+.896,.226,.055,.659,sand)
 }
 box(0,3.981,.611,2.942,.136,1.422,cream);
 g.text('400 WITHERSPOON',0,4.16,1.34,2.1,.18,bronze,'600 84px Arial');
 g.landmarks.hallFront=xyz(0,sill,.283);
 g.addShop('Witherspoon Hall','400 Witherspoon St',-5.765,5.765,.236);
 g.directory.at(-1).view=[40.998,-1275.427,PI/2,.079];
 hallCorner(g,set);
 hallCourt(g,set)
}

function hallCorner(g,set){
 const {xyz,box,wall,quad}=g;
 set(20.177,30.358);
 g.body(4.301,2.356,10.387,brick,'redbrick');
 box(0,10.163,-1.113,4.631,.289,2.559,cream);
 g.windowsInRow(0,4.139,5.171,2.432,2,2);
 const N=16,r=3.019;
 const p=(i,y,d=r)=>xyz(d*cos(i*2*PI/N),y,d*sin(i*2*PI/N));
 set(14.511,29.391);
 for(let i=0;i<N;i++){
   const [x,,z]=p(i+.5,0);
   const a=(i+.5)*2*PI/N;
   const face=PI/2-a;
   const [u,,v]=xyz(0,11.738,0);
   quad(p(i,0),p(i+1,0),p(i+1,9.889),p(i,9.889),brick,'redbrick',.52,4.456);
   quad(p(i,9.889,3.127),p(i+1,9.889,3.127),[u,11.738,v],[u,11.738,v],gray);
   g.at(x,z,PI/2-.041+face);
   if(i<10||i===15){
     wall(0,9.554,.028,1.216,.258,sand);
     if(i%2)for(const y of [1.956,5.972])g.light(0,y,.972,2.081,0,.086)
   }
   set(14.511,29.391)
 }
 g.landmarks.hallCurve=xyz(0,9.669,r)
}

function hallCourt(g,set){
 const {xyz,box,pole,quad}=g;
 const rail=0x6e716e,tone=0xc4bdac;
 set();
 // Broad upper terrace, landing and two separate flights. The short
 // path from the west sidewalk reaches the bottom of the lower flight.
 box(0,0,11.374,15.592,1.711,22.772,0xc1ab91,'brickwork',2.139);
 box(0,1.686,11.423,15.67,.047,22.799,tone,'concrete',3.387);
 box(.183,0,25.564,8.373,.925,2.492,tone,'concrete',2.198);
 quad(xyz(-3.91,.933,26.758),xyz(4.293,.933,26.758),
      xyz(4.293,1.193,24.353),xyz(-3.91,1.193,24.353),tone);
 walkup(g,.203,1.738,22.765,7.967,3,1.611,{tone,tread:sand,base:1.193,rail});
 walkup(g,.312,.924,26.706,7.09,5,1.572,{tone,tread:sand,rail});
 g.landmarks.hallLowerSouth=xyz(-3.233,.077,28.278);
 g.landmarks.hallLowerNorth=xyz(3.857,.077,28.278);
 g.landmarks.hallUpperSouth=xyz(-3.776,1.198,24.376);
 g.landmarks.hallUpperNorth=xyz(4.186,1.198,24.376);
 for(const s of [-1,1]){
   const z=15.412+s*1.406,x=s*5.384;
   pole(x,1.718,z,.064,2.799,bronze,.044,6);
   pole(x,2.484,z,.884,.072,sand,.899,8);
   const pt=(i,h)=>xyz(x+1.923*cos(i*PI/4),h,z+1.923*sin(i*PI/4));
   for(let i=0;i<8;i++){
     quad(pt(i,3.976),pt(i+1,3.976),xyz(x,4.475,z),xyz(x,4.475,z),i%2?0x365948:0x36553f);
     quad(pt(i,3.792),pt(i+1,3.792),pt(i+1,3.991),pt(i,3.991),0x325446)
   }
   box(s*7.814,1.678,11.733,.29,.671,21.672,sand);
   box(s*7.801,2.337,11.745,.35,.082,21.795,cream)
 }
 for(const s of [-1,1]){
   box(5.97*s,2.071,8.67,.82,.16,4.071,sand);
   for(const t of [-1,1])box(s*5.97,1.739,8.67+1.433*t,.57,.342,.316,sand)
 }
 g.at()
}

// The ridge is close to the center of the mapped rear wing, while
// its street gable is centered on the arch. The offset is estimated
// from the school entrance and flagpole in the two June angles.
function schoolGable(g){
 const {xyz,quad,wall}=g;
 const h=8.581,H=12.237,R=1.321;
 for(const s of [-1,1]){
   const x=7.434*s;
   quad(xyz(x,h,.389),xyz(R,H,.389),xyz(0,H,-37.901),xyz(x,h,-37.901),
     gray,'masonry',3.35,18.257);
   g.stroke(x,h,R,H,.406,.144,sand)
 }
 for(const [v,r] of [[.192,R],[-37.884,0]])
   quad(xyz(-7.39,h,v),xyz(7.39,h,v),xyz(r,H,v),xyz(r,H,v),red,'redbrick',6.431,1.619);
 wall(R,9.231,.242,8.822,.155,cream);
 wall(R,9.758,.251,1.452,1.254,sand);
 wall(R,9.851,.272,1.243,1.078,iron);
 for(let j=0;j<7;j++)wall(R,9.92+j*.151,.297,1.196,.036,0x66635b);
 g.pole(R,12.245,-.191,.025,1.314,bronze,.019,5);
 g.landmarks.valleyLouvre=xyz(R,10.374,.281)
}

function classroomWing(g,set){
 const {box,wall,body,xyz}=g;
 set(-29.136,-28.216);
 body(20.151,53.053,9.299,brick,'redbrick');
 set(-39.21,-54.742,-PI/2);
 box(0,9.163,.031,53.061,.196,.271,0xd9cbb5);
 wall(0,.028,.037,53.041,.889,sand);
 const groups=[-22.168,-15.211,-8.245,-1.286,5.673,14.927,21.891];
 for(const x of groups){
   for(const y of [1.316,5.425]){
     wall(x,y,.079,6.233,2.593,white);
     wall(x,y+.092,.112,6.016,2.417,0xc2d0d2,glazing);
     for(let j=1;j<5;j++)wall(x+(j-2.5)*1.233,y+.063,.141,.071,2.446,white);
     wall(x,y+1.266,.159,6.097,.079,white)
   }
   box(x-3.34,.015,.058,.573,9.183,.253,red,'redbrick',2.327)
 }
 g.landmarks.valleyNorthEnd=xyz(-26.499,9.261,.148);
 g.landmarks.valleyNorthCorner=xyz(26.489,9.261,.148);
 set(-29.119,-28.183);
 for(const y of [1.468,5.826])g.light(-5.773,y,1.668,2.492,2);
 set(-29.116,-81.25,PI);
 wingWindows(g,3,19.674,[1.278,5.293],{height:2.597})
}
