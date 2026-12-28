// The two service stations on opposite sides of Murray Place. No overhead
// canopy appears above the islands in the June 2026 views. The bare bays,
// low pump islands and freestanding pole sign leave the roofs visible.
import {ivory,slate} from './east-houses.js';
import {shutterSlats} from './east-finishes.js';
const {PI}=Math;
const silver=0xb5b5af,graphite=0x353836,red=0xb82426,blue=0x1e4271,gold=0xe8bc32;

export function eastStations(h,e){
 garage(h,e,false);
 island(h,e,884.573,14.597,false);
 garage(h,e,true);
 island(h,e,938.616,18.298,true);
 pricePole(h,e);
 // Map labels can be older than the station identity seen on the pumps.
 e.visit('United Gas','271',884.573,14.31,10.355,[881.684,-.474,PI+.193,.077]);
 e.visit('Sunoco','273',938.673,18.107,9.069,[935.71,2.33,PI+.186,.069]);
 h.at();
}

function garage(h,e,sunoco){
 const {at,box,wall}=h;
 const {mass,face,apron,gable,pitched,legend,display,door}=e;
 const x=sunoco?942.555:883.18,z=sunoco?31.827:20.523;
 const a=sunoco?PI-.016:PI+.018;
 const w=sunoco?18.091:15.899,t=sunoco?3.932:3.589;
 const body=sunoco?0xf1ecdf:0xe7b7a2,k=sunoco?'stucco':'redbrick';
 if(sunoco){
  // Plane tapers at the Murray Place sidewalk.
  at();
  face([917.418,.128,9.54],[958.212,.128,9.54],[958.212,.128,42.117],[921.45,.128,42.117],0xe5d9c3,'concrete',13.609,10.859);
 }else{
  apron(871.239,906.703,9.546,32.214,0xe7d9c4,'concrete',.128);
  apron(892.619,906.701,32.177,44.872,0xb6afa7,'asphalt',.107);
 }
 at(x,z,a);
 mass(w,9.517,t,body,k,0,1.986);
 pitched(0,0,w,9.517,t,sunoco?2.174:2.032,body,k,sunoco?0x373d41:slate,ivory);
 box(0,t-.227,.058,w+.21,.184,.303,ivory);
 // The office is at the left end when viewed from the north.
 const office=-w*.5+2.249;
 display(office-.521,.141,.141,2.228,2.623,ivory,0,2,.702);
 door(office+1.217,.149,.043,.938,2.482,ivory,'lite',.728);
 box(office,2.687,.084,3.794,.189,.277,ivory);
 if(sunoco){
  gable(office,.597,4.998,5.728,3.896,1.913,ivory,e.lap,0x383e42,ivory,.189);
  box(office,3.656,.268,5.062,.298,.839,ivory);
  for(const u of [-2.013,2.013])box(office+u,.143,.623,.159,3.524,.162,ivory);
  legend('SUNOCO',office,4.269,.631,1.721,.484,null,'#25437d','bold','Arial');
 }else{
  wall(office,2.946,.093,3.622,.369,ivory);
  legend('UNITED',office,2.971,.11,2.306,.293,null,'#a12329','bold','Arial');
 }
 const step=(w-4.54)/3;
 for(let j=0;j<3;j++){
  const u=4.297-w*.5+step*(j+.5),length=step-.396;
  const hi=t-.632;
  wall(u,.124,.053,length+.166,hi+.135,ivory);
  wall(u,.138,.072,length,hi,0x525756);
  for(let i=0;i<6;i++){
   const b=.187+i*(hi-.053)/6;
   if(i>0&&i<5){
    for(let k=0;k<4;k++)wall(u+(k-1.5)*length*.241,b,.09,length*.224,hi/6-.074,0x647278,'lite');
   }else wall(u,b,.095,length-.109,hi/6-.075,0xd8d7d1);
   wall(u,b-.043,.115,length,.065,ivory);
  }
  for(let i=0;i<5;i++)wall(u+length*.241*(i-2),.139,.121,.053,hi,ivory);
 }
 const cx=sunoco?-4.994:1.507,cy=t+1.914,q=-4.734;
 box(cx,cy-.31,q,1.202,1.069,1.12,ivory);
 wall(cx,cy-.105,q+.574,.886,.718,0x8f9691,shutterSlats);
 box(cx,cy+.659,q,1.397,.157,1.338,ivory);
 for(const s of [-1,1]){
  face([cx-.761,cy+.807,q+s*.736],[cx+.761,cy+.807,q+s*.736],[cx,cy+1.461,q],[cx,cy+1.461,q],slate);
  face([cx+s*.761,cy+.807,q-.736],[cx+s*.761,cy+.807,q+.736],[cx,cy+1.461,q],[cx,cy+1.461,q],slate);
 }
 // Two breaks in the side wall are visible looking up Murray Place.
 at(x+(sunoco?-1:1)*w/2,z+4.738,a+(sunoco?1:-1)*PI/2);
 for(const u of [-2.451,2.118])e.rearSash(u,1.429,1.721,1.371,ivory,.179,3,3);
}

function island(h,e,x,z,sunoco){
 const {at,box,pole,wall}=h;
 const {face,legend}=e;
 const body=sunoco?blue:red,secondary=sunoco?gold:ivory;
 at(x,z,PI);
 box(0,.086,0,9.489,.228,1.57,0xbfb8a8,'concrete',1.612);
 box(0,.207,.798,9.431,.068,.038,sunoco?gold:0xe8ddd0);
 // Attendant kiosk between the two dispensers.
 box(0,.316,0,1.511,2.177,1.411,silver);
 box(0,2.41,0,1.691,.259,1.604,0xdcdcd6);
 box(0,2.602,0,1.749,.07,1.654,body);
 wall(0,1.307,.722,1.306,.961,0x54686d,'lite');
 wall(0,1.309,.735,.046,.967,silver);
 for(const s of [-1,1]){
  const u=s*3.182;
  box(u,.318,0,1.068,.906,.629,body);
  box(u,1.204,0,1.06,.758,.607,graphite);
  box(u,1.93,0,1.276,.476,.773,body);
  box(u,1.952,.371,1.298,.086,.059,secondary);
  for(const g of [-1,1]){
   wall(u,1.564,.316*g,.583,.283,0xb4bcb3);
   for(let i=0;i<3;i++)wall(u+(i-1)*.192,1.337,.318*g,.167,.098,secondary);
  }
  legend(sunoco?'SUNOCO':'UNITED',u,2.091,.401,.969,.243,null,sunoco?'#ffdb54':'#fff8ed','bold','Arial');
  for(const b of [-1,1]){
   const origin=u+b*.547;
   box(origin,.321,0,.07,2.122,.736,sunoco?graphite:silver);
   const point=(j,r)=>[origin+b*r*(1-j*j*.334),1.378+j*.739,.069];
   for(let j=-1;j<.99;j+=.5)face(point(j,.211),point(j,.17),point(j+.5,.17),point(j+.5,.211),graphite);
   box(u+b*.602,1.143,.062,.082,.37,.191,graphite);
  }
  pole(s*4.456,.107,.03,.08,.917,secondary,.079,7);
  pole(s*2.051,.137,.237,.067,.718,silver,.067,7);
 }
}

// Sunoco's diamond is legible looking down the road from either end.
// The board is blank below it to avoid inventing fuel prices.
function pricePole(h,e){
 const {at,box,pole,wall}=h;
 const {face,legend}=e;
 const x=941.703,z=10.866;
 at(x,z,PI/2);
 pole(0,.101,0,.093,5.247,0x626963,.093,8);
 box(0,2.862,0,1.606,1.114,.242,blue);
 for(const a of [PI/2,-PI/2]){
  at(x,z,a);
  wall(0,3.014,.129,1.34,.768,0x2b3339);
  face([-1.348,4.912,.14],[0,4.101,.14],[1.348,4.912,.14],[0,5.741,.14],gold);
  face([-.878,4.288,.151],[.779,5.731,.151],[.874,5.648,.151],[-.783,4.196,.151],red);
  face([-.856,4.154,.159],[-.872,4.567,.159],[-.396,4.297,.159],[-.396,4.297,.159],red);
  face([.856,5.821,.159],[.872,5.41,.159],[.396,5.68,.159],[.396,5.68,.159],red);
  legend('SUNOCO',0,4.707,.171,2.021,.41,'#f0ca34','#244580','bold','Arial');
 }
}
