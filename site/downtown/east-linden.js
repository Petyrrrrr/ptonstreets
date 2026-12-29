// The five front yards between Maple Street and the west edge of 298.
// See the Linden record for dated directions and limits on foliage and color.
import {anchor,ivory,slate,shutter} from './east-houses.js';
import {tiles} from './east-finishes.js';
const {PI}=Math;

export function linden(h,e,d){
 e.turf(879.081,947.051,-9.547,-43.779);
 e.turf(960.39,1016.886,-9.547,-46.289);
 mapleSide(h,e,d);
 yellow(h,e,d);
 twinChimneys(h,e,d);
 sevenGables(h,e,d);
 house294(h,e,d);
 garages(h,e,d);
 h.at();
}

function mapleSide(h,e,d){
 const {at,box}=h;
 const {apron,lap,shell,pitched,sash,hedge,gardenTree}=e;
 const {skirt,chimney,entry,porch,stoop,path,cedar}=d;
 // 272. The wide lower porch is mostly seen between the high evergreens
 // on the Maple side and the smaller tree at the eastern lot line.
 const white=0xe6e5dc,green=0x354638;
 apron(879.369,882.613,-45.771,-9.548,0xc7bfb4,'asphalt',.103);
 path(894.388,-9.55,894.318,-20.631,1.418);
 h.level(894.318,-20.631,()=>{
  shell(887.914,900.724,-22.254,15.968,7.295,white,lap);
  pitched(0,0,12.81,15.968,7.295,4.109,white,lap,0x666564);
  skirt(12.81,15.968,.721,7.262);
  chimney(2.755,-12.332,7.69,11.138,.788,.824);
  for(const x of [-4.927,-2.461,0,2.461,4.927]){
   sash(x,4.71,1.079,1.668,ivory,0,2,3,0x62747e,green);
   if(x)sash(x,1.224,1.112,1.792,ivory,0,2,3,0x63767c,green);
  }
  entry(0,.883,{leaf:0x485045,lights:.301,glass:true});
  for(const s of [-1,1])e.light(s*1.06,2.54,.12,0x2c3230);
  box(0,-.153,1.268,12.683,.977,2.568,0xa8a59a,'concrete',1.407);
  porch(-6.297,6.297,.878,3.142,2.629,[-6.186,-3.657,-1.209,1.209,3.657,6.186],[-1.209,1.209],ivory,true);
  stoop(0,.858,2.391,.203,4,2.574);
  at(887.917,-30.237,-PI/2);
  for(const x of [-5.726,-2.739,.321,3.238,6.081]){
   for(const y of [1.281,4.724])sash(x,y,1.026,1.504,ivory,.011,2,3);
  }
  sash(.182,8.164,1.07,1.289,ivory,.031,2,2);
  at(900.727,-30.237,PI/2);
  for(const x of [-5.771,-2.683,.229,3.157,6.147]){
   for(const y of [1.272,4.589])e.rearSash(x,y,.986,1.56,ivory,.018,2,3);
  }
  e.rearSash(.131,8.151,1.078,1.271,ivory,.034,2,2);
 });
 for(const [x,z,r,height] of [[884.482,-16.43,1.623,12.051],[883.61,-20.992,2.293,17.374],
   [884.827,-25.202,2.162,18.223],[884.36,-29.391,2.229,16.561]]){
  cedar(x,z,height,r);
 }
 gardenTree(900.203,-16.564,13.847,.789);
 hedge(883.214,893.126,-11.284,1.048,1.074);
 hedge(895.588,900.496,-11.212,1.053,1.022);
}

function yellow(h,e,d){
 const {at,box}=h;
 const {shell,pitched,lap,sash,railFence,hedge,gardenTree,light}=e;
 const {skirt,cornice,entry,stoop,path,chimney}=d;
 // 274. The upper cornice ends directly past the door. The last two
 // metres at the driveway are a lower wing with a high ribbon of glass.
 const butter=0xffdf84,black=0x262c2b;
 path(921.371,-9.54,922.38,-41.51,3.053,0xb27658,'masonry',.128);
 path(917.117,-9.539,916.231,-21.647,1.407,0xbe8466,'masonry');
 h.level(916.232,-20.024,()=>{
  shell(906.676,919.343,-27.922,6.836,6.624,butter,lap);
  box(0,6.591,-3.443,12.839,.144,6.973,slate);
  shell(917.587,919.511,-24.846,3.311,6.391,butter,lap);
  box(0,6.317,-1.626,2.053,.161,3.516,slate);
  shell(917.579,919.541,-22.379,2.597,4.003,butter,lap);
  box(0,3.984,-1.271,2.124,.146,2.763,ivory);
  sash(.034,3.031,1.569,.613,ivory,.012,3,1,0x657579);
  shell(908.102,917.674,-22.236,8.327,7.208,butter,lap);
  pitched(0,0,9.572,8.327,7.203,1.913,butter,lap,0x565452);
  skirt(9.572,8.327,.579,7.168);
  cornice(0,6.932,0,9.613);
  chimney(-4.182,-4.014,7.494,9.988);
  chimney(4.178,-3.867,7.505,9.863,.662,.674);
  for(const x of [-3.642,-1.31,1.019,3.344]){
   sash(x,4.413,1.135,1.726,ivory,.011,3,4,0x6c7983,black);
   if(x<3)sash(x,1.123,1.154,1.979,ivory,.011,3,4,0x647782,black);
  }
  entry(3.344,.773,{w:1.222,leaf:0x815031,cap:.521,fan:.309});
  stoop(3.344,.761,2.144,1.004,4);
  light(2.317,2.477,.129,black);
  at(908.101,-25.068,-PI/2);
  for(const x of [-1.572,1.216])for(const y of [1.166,4.19])sash(x,y,.945,1.463,ivory,.017,2,3,0x65767e,black);
  box(0,-.137,.039,5.651,.84,.121,0xa6957e);
  at(919.349,-30.589,PI/2);
  for(const x of [-1.316,2.143])for(const y of [1.259,4.089])sash(x,y,.886,1.555,ivory,.008,2,3);
 });
 for(const [a,b] of [[901.614,916.103],[918.202,919.328]]){
  railFence(a,b,-10.39,1.214);
  hedge(a,b,-10.924,.957,.966,0xb56257);
 }
 hedge(908.116,914.764,-21.42,.821,.88);
 gardenTree(904.291,-13.408,7.69,.792);
}

function twinChimneys(h,e,d){
 const {at,box,floor}=h;
 const {face,lap,sash,shell,gable,gardenTree,hedge}=e;
 const {path,chimney,entry,bay,skirt,cornice,stoop}=d;
 const white=0xe9e8df;
 path(937.44,-9.54,937.468,-22.428,1.433,0xd7cdc0);
 path(945.636,-9.54,946.726,-42.793,2.986,0xbdbbb8,'asphalt',.115);
 // 276. A clipped hipped roof has a broad flat top, a small street gable
 // and two conspicuous stacks. Leave the projecting glazed room proud of
 // the main siding, visible obliquely from Linden Lane.
 h.level(937.474,-20.488,()=>{
  shell(926.789,939.91,-22.851,12.244,6.846,white,lap);
  skirt(13.121,12.244,.647,6.777);
  cornice(0,6.597,0,13.201);
  const bottom=[[-6.733,.19],[6.733,.19],[6.733,-12.43],[-6.733,-12.43]];
  const top=[[-3.585,-3.38],[3.735,-3.38],[3.735,-9.277],[-3.585,-9.277]];
  const p=(v,y)=>[v[0],y,v[1]];
  for(let i=0;i<4;i++){
   const j=(i+1)%4;
   face(p(bottom[i],6.814),p(bottom[j],6.814),p(top[j],10.301),p(top[i],10.301),slate,tiles,3.636,2.697);
  }
  floor(.075,10.299,-6.328,7.32,5.898,0x646564);
  chimney(-.519,-4.661,8.788,13.324,1.005,.816,0xeab799);
  chimney(-5.229,-.741,5.848,10.989,.837,.827,0xefbb9d);
  chimney(5.199,-.668,5.831,11.213,.862,.827,0xf1c4a5);
  box(.095,6.543,-1.367,3.497,1.725,3.104,white,lap,2.452);
  gable(.095,.191,3.498,3.094,8.253,1.57,white,lap,slate,ivory,.107);
  sash(.111,6.994,.747,1.062,ivory,.198,2,3);
  for(const x of [-4.939,-1.996,.954,3.894])sash(x,4.572,1.11,1.478,ivory,.013,3,4,0x61757c,shutter);
  for(const x of [-4.94,-1.992])sash(x,1.186,1.138,1.57,ivory,.011,3,4,0x73808c,shutter);
  bay(-2.877,.023,.734,6.543,3.144,1.813,white,ivory,6);
  bay(-2.878,.028,3.934,6.543,2.901,1.786,white,ivory,6);
  box(-2.881,-.153,.931,6.577,.943,1.838,0xbcb3a7,'concrete',1.578);
  sash(1.611,1.222,1.195,1.657,ivory,.018,3,4,0x75838d,shutter);
  entry(4.128,.735,{w:1.126,leaf:0x3c423c,lights:.263,glass:true});
  stoop(4.128,.731,2.316,1.147,4);
  // The glazed addition faces the lane as well as the drive. It ends
  // short of the rear eave and has its own shallow projecting cornice.
  at(939.915,-27.386,PI/2);
  bay(0,.021,.726,9.586,3.171,2.694,white,ivory,8);
  bay(0,.022,3.934,9.586,2.826,2.672,white,ivory,8);
  box(0,-.149,1.373,9.643,.903,2.77,0xc8c1b3,'concrete',1.927);
  cornice(0,6.603,2.683,9.661);
  for(const y of [1.153,4.534])sash(6.173,y,1.073,1.559,ivory,.01,2,3,0x75838d,shutter);
  at(926.784,-28.976,-PI/2);
  for(const x of [-4.397,-1.512,1.739,4.353]){
   for(const y of [1.207,4.47])e.rearSash(x,y,1.059,1.624,ivory,.019,2,3,0x6e7982,shutter);
  }
  cornice(0,6.603,0,12.292);
 });
 for(const [a,b] of [[927.054,935.941],[939.139,940.388]])hedge(a,b,-20.249,.783,.937);
 gardenTree(942.097,-14.125,21.287,.975);
 gardenTree(926.569,-16.858,16.657,.917);
}

function sevenGables(h,e,d){
 const {at,box,wall}=h;
 const {face,gable,sash,shell,lap,post,balusters,gardenTree,hedge}=e;
 const {chimney,entry,stoop,bay,path,skirt,cedar}=d;
 const pale=0xeee3bf,teal=0x365e55,slate=0x526064;
 // The historic house at 280 sits back from both streets. Its many gables
 // overlap, with green-painted trim repeated on the west sunroom and the
 // smaller entrance canopy under the two tall front peaks.
 path(991.659,-9.542,992.378,-43.211,3.197,0xaca29c,'asphalt',.104);
 path(990.568,-15.338,982.584,-19.26,1.322,0xc49c78,'masonry');
 path(982.584,-19.26,982.794,-24.073,1.329,0xc49c78,'masonry');
 h.level(982.757,-21.538,()=>{
  shell(974.183,989.077,-25.824,11.02,6.728,pale,lap);
  skirt(14.894,11.02,.937,6.663,teal);
  e.pitched(0,0,14.894,11.02,6.728,4.027,pale,lap,slate,teal);
  chimney(4.981,-4.794,8.216,12.219,.801,.887);
  // Each front mass has its own eave and roof. The gable trim is narrow
  // enough to read as wood framing from the sidewalk.
  function wing(x,z,w,eave,rise,base=1.067){
   box(x,-.169,z-2.176,w,eave+.169,4.387,pale,lap,2.478);
   gable(x,z+.019,w,5.986,eave,rise,pale,lap,slate,teal,.229);
   box(x,eave-.107,z+.051,w+.103,.169,.225,teal);
   for(const s of [-1,1]){
    const u=x+s*(w/2-.078);
    box(u,base,z+.057,.171,eave-base,.146,teal);
    const a=x+s*w*.281;
    face([a,eave,z+.047],[a+s*.141,eave,z+.047],[x+s*.112,eave+rise*.674,z+.047],[x,eave+rise*.674,z+.047],teal);
   }
   box(x,eave+.022,z+.052,.124,rise-.021,.098,teal);
   sash(x,eave+.361,.844,1.207,teal,z+.184,2,3,0x70858c);
  }
  wing(-4.237,1.088,6.324,6.892,3.503);
  wing(4.866,.483,5.163,7.068,3.582);
  for(const x of [-5.418,-3.129])sash(x,4.579,1.044,1.514,teal,1.112,2,3);
  for(const x of [4.206,5.498]){
   sash(x,1.508,1.094,1.758,teal,.518,2,3);
   sash(x,4.491,1.076,1.623,teal,.518,2,3);
  }
  // Shallow projecting glass porch on the west half.
  bay(-4.166,1.119,.962,6.632,2.985,2.356,teal,teal,7);
  box(-4.16,-.185,2.22,6.671,1.158,2.467,0xbdb2a1,'concrete',1.634);
  box(-4.138,3.987,2.293,6.985,.127,2.61,teal);
  sash(.611,4.633,1.255,1.548,teal,.004,2,3);
  entry(1.129,1.027,{w:1.107,leaf:0x565040,lights:.253,trim:teal,glass:true});
  for(const s of [-1,1])e.light(1.129+s*1.05,2.62,.12,0x2a3330);
  box(1.128,-.174,1.39,3.273,1.207,2.811,0xc2b397,'concrete',1.342);
  stoop(1.129,1.033,2.233,.134,5,2.797);
  for(const x of [-.326,2.583])post(x,1.038,2.549,2.857,teal,.202);
  gable(1.129,2.798,3.249,3.398,3.824,1.192,pale,lap,slate,teal,.197);
  box(1.129,3.692,2.765,3.568,.177,.352,teal);
  for(const x of [.626,1.132,1.637])wall(x,3.843,2.876,.077,.646,teal);
  // The side gable and tall strip of sash windows show through the trees
  // when approaching along Linden Lane.
  at(974.177,-31.334,-PI/2);
  for(const x of [-3.813,-1.29,1.223,3.697])for(const y of [1.359,4.349])sash(x,y,1.044,1.633,teal,.024,2,3);
  sash(.157,7.221,1.316,1.531,teal,.036,2,3);
  box(0,6.601,.048,11.245,.133,.192,teal);
  shell(978.68,985.397,-36.641,4.028,3.614,pale,lap);
  gable(0,0,6.717,4.028,3.614,2.209,pale,lap,slate,teal);
 });
 // White pickets on the west, clipped hedges following the drive east.
 at(961.071,-24.962,-PI/2);
 balusters(-14.266,14.261,.128,0,ivory,1.203,true);
 for(let j=0;j<12;j++)post(-14.231+2.588*j,.115,-.067,1.309,ivory,.115,false);
 e.pickets(961.037,967.919,-10.71);
 hedge(968.09,989.951,-10.839,.998,1.108);
 at();
 for(let j=0;j<5;j++)hedge(989.297+j*.057,990.198+j*.057,-11.725-j*.708,1.021,1.026);
 for(let j=0;j<8;j++)hedge(989.338+j*.055,990.239+j*.055,-17.758-j*.713,1.097,1.105);
 gardenTree(965.238,-24.87,20.721,1.037);
 gardenTree(976.88,-18.454,22.179,.942);
 gardenTree(990.577,-38.683,19.607,.954);
 cedar(973.308,-21.224,6.196,1.286);
}

function house294(h,e,d){
 const {box}=h;
 const {mass,lap,sash,gardenTree,hedge}=e;
 const {skirt,chimney,entry,porch,stoop,path}=d;
 const paint=0xb8bfc1,cream=0xede9de;
 // The front here angles slightly toward the bend. The roof profile and
 // projecting first-floor porch are better constrained than the paint.
 path(997.836,-9.544,1000.36,-45.642,3.317,0xb2aaa2,'asphalt',.112);
 path(1006.363,-9.55,1006.698,-22.994,1.341,0xbda28e,'masonry');
 h.level(1005.88,-21.736,()=>{
  const {move}=anchor(h,1007.497,-25.651,-.115);
  move(-1.543,-13.081);
  mass(6.441,4.228,4.238,paint,lap);
  e.gable(0,0,6.441,4.228,4.238,1.173,paint,lap,slate,cream);
  move();
  mass(9.817,13.262,7.493,paint,lap);
  skirt(9.817,13.262,.772,7.426,cream);
  d.hip(0,0,9.871,13.264,7.483,3.241,0x545354);
  chimney(-.817,-5.742,8.621,12.773,.767,.779);
  // The sharply foreshortened upper bay is easiest to see from the west.
  // Its narrow flanking lights and half round sit over two sash windows.
  const g=-2.233;
  box(g,7.328,-1.931,5.092,.401,4.326,paint,lap,2.47);
  e.gable(g,.213,5.092,5.628,7.701,3.593,paint,lap,slate,cream,.166);
  box(g,7.319,.257,5.205,.173,.145,cream);
  sash(g,8.034,1.024,1.097,cream,.257,2,2);
  e.arc(g,9.114,.296,.452,.071,cream,0x4f5c62,10,1.252);
  for(const s of [-1,1])sash(g+s*.929,8.034,.411,.836,cream,.252,1,2);
  for(const x of [-3.496,-1.157,1.189,3.506]){
   sash(x,4.547,1.127,1.793,cream,.021,2,3,0x647179,shutter);
   if(x!==-1.157)sash(x,1.276,1.119,1.898,cream,.021,2,3);
  }
  entry(-1.157,.891,{w:1.105,leaf:0x594336,lights:.247,glass:true});
  box(0,-.147,1.359,9.769,1.001,2.745,0xafaa9e,'concrete',1.773);
  porch(-4.894,4.892,.894,3.249,2.721,[-4.747,-2.335,.007,2.363,4.734],[-2.335,.007],cream,true);
  stoop(-1.158,.883,2.314,.138,4,2.728);
  move(-4.908,-6.631,-PI/2);
  for(const x of [-4.718,-1.543,1.716,4.768])for(const y of [1.473,4.571])sash(x,y,1.024,1.537,cream);
 });
 hedge(1001.661,1005.141,-22.711,1.094,1.007);
 hedge(1008.218,1011.055,-21.564,1.116,1.197);
 gardenTree(1008.404,-13.614,21.817,.961);
 gardenTree(1003.196,-18.553,7.017,1.147,0x994638);
 gardenTree(1015.447,-26.771,12.384,.747);
}

// Use the lower returns on the two service buildings west of Linden and
// the ridge visible along the drive east of the corner. Door counts and
// colors below the trees are approximate.
function garages(h,e,d){
 const {at,box,wall}=h;
 for(const [x,z,yaw,w,depth,y,rise,bays,tint] of [
  [921.958,-50.611,.042,7.574,7.988,2.559,1.739,2,0xf4d88b],
  [935.464,-49.041,-.124,12.349,6.892,2.397,1.647,3,0xe4e3df],
  [991.296,-42.929,.022,7.186,7.677,2.606,2.078,2,0xf2e9c9]
 ]){
  at(x,z,yaw);
  e.mass(w,depth,y,tint,e.lap);
  if(x<980)e.pitched(0,0,w,depth,y,rise,tint,e.lap,slate);
  else e.gable(0,0,w,depth,y,rise,tint,e.lap,slate);
  for(let i=0;i<bays;i++){
   const u=w*((i+.5)/bays-.5),m=Math.min(3.053,w/bays-.487);
   wall(u,.117,.023,m+.135,2.152,0x524f46);
   wall(u,.147,.043,m,2.078,ivory);
   for(let j=-2;j<=2;j++)wall(u+j*m*.192,1.837,.063,m*.167,.253,0x526264);
   for(const y of [.621,1.139,1.637])wall(u,y,.052,m,.029,0xb6b3ab);
  }
  box(0,2.289,.017,w+.131,.131,.151,ivory);
 }
 d.path(922.369,-41.382,922.184,-50.831,3.542,0xb87965,'masonry',.118);
 e.apron(918.109,925.713,-51.396,-46.79,0xba8269,'masonry',.124);
 d.path(946.723,-42.284,939.775,-46.191,4.133,0xb5aea6,'asphalt',.105);
 e.apron(929.214,943.026,-50.314,-43.914,0xb5aea6,'asphalt',.119);
 e.apron(987.617,994.961,-43.516,-40.109,0xaaa39c,'asphalt',.117);
}
