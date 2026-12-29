// Near the southern ends of the Tree Streets. The approach offsets are
// distances to the back of the public sidewalk in each house's own frame.
// See the dated views and survey notes in NASSAU-EAST.md.
import {ivory,slate,streetLot} from './east-houses.js';
import {hedgeLeaves,plaster} from './east-finishes.js';
const {PI}=Math;
const white=0xf1efe8,green=0x2d4339;

export function eastPorches(h,e,d,insert){
 pine18(h,e,d,insert);
 pine28(h,e,d,insert);
 pine40(h,e,d,insert);
 maple12(h,e,d,insert);
 maple24(h,e,d,insert);
 chestnut18(h,e,d,insert);
 chestnut19(h,e,d,insert);
 chestnut17(h,e,d,insert);
 h.at();
}

// Closed foundation or open risers, with painted newels and sloping
// handrails. The lowest step starts at the path and the last meets the deck.
function steps(h,e,x,front,width,count,depth,deck,color,open=false){
 const dt=depth/count,rise=(deck-.136)/count;
 for(let j=0;j<count;j++){
  const y=.136+(j+1)*rise,base=open?y-.066:-.162;
  h.box(x,base,front-(j+.5)*dt,width,y-base,dt+.012,color);
 }
 for(const s of [-1,1]){
  const u=x+s*(width/2-.074);
  const point=(i,t,v=0)=>[u+v,.136+(i+1)*rise+t,front-(i+.5)*dt];
  for(const j of [0,count-1]){
   const [a,b,c]=point(j,0);
   h.box(a,b,c,.096,.954,.096,white);
   h.box(a,b+.893,c,.136,.087,.136,ivory);
  }
  for(const t of open?[-rise-.194,.099,.798]:[.099,.798]){
   const height=t<0?.209:.071;
   for(const v of [-.038,.038])e.face(point(0,t,v),point(count-1,t,v),
    point(count-1,t+height,v),point(0,t+height,v),white);
   e.face(point(0,t+height,-.038),point(count-1,t+height,-.038),
    point(count-1,t+height,.038),point(0,t+height,.038),ivory);
  }
  for(let j=.5;j<count-1;j+=.5){
   const [a,b,c]=point(j,.11);
   h.box(a,b,c,.041,.703,.041,white);
  }
 }
}

// 488978617. One map polygon includes both the high front hip and a
// lower orthogonal wing. Keep the two shallow risers inside the lot.
function pine18(h,e,d,insert){
 const {move,point,bed,strip}=streetLot(h,e,insert,806.91,-73.11,1.4578,.545,-.01822);
 const pale=0xffe7ae,door=1.659;
 strip(door,2.499,-1.405);
 strip(9.106,1.22,-8.189);
 h.level(...point(door,.231),()=>{
  move(-2.666,-5.396);
  e.mass(6.954,9.92,5.862,pale,plaster);
  h.box(0,5.803,-4.985,7.072,.201,10.124,slate);
  move(3.721,-1.578);
  e.mass(5.847,9.58,5.228,pale,plaster);
  e.gable(0,0,5.847,9.592,5.194,1.162,pale,plaster,slate,ivory,.158);
  // The two camera rays and the earlier roof samples overrun the mapped
  // walk. The wall and meters stop just inside its actual model edge.
  move(4.937,.139);
  // Inset the collision strips to keep their axis-aligned corners behind
  // the oblique wall. The public walk is only 1.8 m wide here.
  e.mass(3.721,6.856,5.574,pale,plaster,0,2.6,.168);
  e.gable(0,0,3.721,6.857,5.558,1.937,pale,plaster,slate,ivory,.189);
  for(const y of [.973,3.667])e.sash(-.071,y,1.067,1.52,white,.014,2,2,0x596764,0x2a4947);
  for(const u of [-1.52,-1.136]){
   h.box(u,-.152,.065,.037,1.369,.039,0x777774);
   h.box(u,1.164,.071,.232,.311,.177,0xa4a399);
   h.wall(u,1.217,.169,.165,.175,0x545454);
  }
  for(const u of [-1.762,1.757])h.box(u,-.127,.044,.081,5.571,.085,white);
  move(6.798,-3.257,PI/2);
  for(const u of [-2.144,.661,2.114])for(const y of [.994,3.623])insert(3,u,y,.044,.953,1.445);
  move(6.645,-8.949,PI/2);
  for(const y of [.887,3.358])insert(3,.206,y,.044,1.027,1.319);
  move(-1.442,-1.321);
  e.mass(8.865,4.237,6.673,pale,plaster);
  d.hip(0,0,8.865,4.237,6.728,1.987,0x555355);
  d.chimney(-3.754,-2.019,6.472,9.697,.679,.661,0xe8bbaa);
  move(-5.871,-3.355,-PI/2);
  for(const u of [-1.235,1.244])for(const y of [1.03,4.642])insert(4,u,y,.059,1.078,1.533);

  move(0,-1.321);
  for(const u of [-4.523,-1.417,door]){
   e.sash(u,4.422,1.171,1.702,ivory,.014,3,4,0x566565,green);
   if(u!==door)e.sash(u,1.008,1.169,1.842,ivory,.014,3,4,0x586964,green);
  }
  d.entry(door,.529,{leaf:0x363a35,glass:true,w:1.107,height:2.371});
  e.light(door-.998,2.283,.112);
  move();
  h.box(-1.461,-.174,-.702,9.141,.694,1.378,pale,plaster);
  h.box(-1.461,.454,-.702,9.166,.079,1.422,ivory);
  h.box(-1.461,3.373,-.72,9.277,.254,1.811,ivory);
  h.box(-1.461,3.624,-.749,9.319,.087,1.769,slate);
  for(const u of [-5.803,-2.691,.313,2.931])e.post(u,.517,-.172,2.876,white,.193,false);
  h.box(-2.789,.502,-.179,6.417,.752,.263,pale,plaster);
  h.box(-2.789,1.249,-.171,6.487,.145,.326,ivory);
  h.box(-5.876,.514,-.719,.246,.749,1.248,pale,plaster);
  h.box(-5.876,1.249,-.719,.311,.145,1.249,ivory);
  e.stair(door,.435,.136,2,2.198,.234,.198,0x958f86);
  for(const u of [-5.553,-4.813,-.321,2.718])e.planter(...point(u,-.487),.259,.531);
 });
 // A short fence on the south side and low beds frame the steps.
 move(-6.294,-2.759,-PI/2);
 h.box(0,.056,-.014,5.813,1.177,.099,0xaba8a2,e.lap,1.402);
 for(const x of [-2.926,0,2.928])h.box(x,-.149,-.064,.116,1.509,.113,ivory);
 move();
 bed(-5.826,.069,.239,12,.301);
 bed(4.719,7.491,.235,6,.363);
 for(const [a,b] of [[7.768,8.549],[8.605,9.607],[9.673,13.28]]){
  h.box((a+b)/2,.083,-.083,b-a,1.286,.096,white);
  e.balusters(a,b,.034,-.023,white,1.536,true);
  for(const y of [.141,1.288])h.box((a+b)/2,y,-.015,b-a,.094,.097,ivory);
 }
 for(const x of [7.751,8.578,9.643,13.291])h.box(x,-.128,-.054,.114,1.794,.141,white);
 h.box(8.804,.991,.051,.218,.059,.07,0x303531);
 e.legend('20',9.104,1.121,.081,.52,.144,null,'#2b2b28');
 bed(10.797,13.071,-1.671,3,.613);
 // The opening in the pale screen leads to a lawn with a pair of chairs.
 // Their orientation and the planting inside the fence are estimates.
 for(const side of [-1,1]){
  move(11.274+side*.792,-3.996,-side*.64);
  h.box(0,.398,0,.684,.069,.569,ivory);
  for(let j=-2;j<=2;j++){
   const a=.128*j;
   e.face([a-.052,.46,-.25],[a+.052,.46,-.25],[a+.052,1.032,-.475],[a-.052,1.032,-.475],white);
  }
  for(const x of [-.293,.293]){
   h.box(x,.594,-.042,.082,.053,.681,white);
   for(const z of [-.208,.214])h.box(x,-.18,z,.044,.79,.041,ivory);
  }
 }
 move();
 for(let j=0;j<15;j++){
  const x=-5.871+.401*j;
  h.plant(...point(x,.241),.392+.137*Math.sin(j*3.84),.058,0xe49d42,3);
 }
}

// 488978614. The stepped rear outline in plan does not divide the
// five-bay front. The ridge is set far enough back to hide at eye level.
function pine40(h,e,d,insert){
 const {move,point,strip}=streetLot(h,e,insert,812.62,-135.86,1.492,.794,.01595);
 const door=2.813,navy=0x2d3847;
 strip(door,2.293,-1.209);
 h.level(...point(door,.331),()=>{
  move(4.989,-5.31);
  e.mass(5.032,5.257,5.597,white,e.lap);
  d.hip(0,0,5.025,5.236,5.634,1.687);
  d.chimney(1.586,-1.515,5.624,9.298,.597,.724);
  move(door,-1.187);
  e.mass(9.565,4.793,6.695,white,e.lap);
  e.pitched(0,0,9.565,4.793,6.688,.981,white,e.lap,slate,ivory);
  d.skirt(9.565,4.793,.818,6.578,white);
  h.box(0,6.528,.026,9.715,.23,.217,white);
  for(let i=-2;i<=2;i++){
   const u=i*1.889;
   e.sash(u,4.724,.912,1.543,white,.017,3,4,0x485454,navy);
   if(i)e.sash(u,1.717,.919,1.697,white,.017,3,4,0x485454,navy);
  }
  d.entry(0,1.031,{leaf:ivory,glass:true,w:1.074,height:2.084});
  for(const s of [-1,1])e.light(s*.94,2.62,.11);
  h.wall(0,3.125,.214,1.187,.318,white);
  for(const j of [-1.5,-.5,.5,1.5])h.wall(j*.293,3.151,.228,.262,.259,0x444f54,'lite');
  h.box(0,3.446,.133,1.783,.107,.346,white);
  for(const s of [-1,1]){
   move(door+s*4.782,-3.728,s*PI/2);
   for(const j of [-1,1])for(const y of [1.731,4.697])insert(1,j*1.332,y,.039,.992,1.608);
  }
  move();
  h.box(door,-.125,-.879,2.385,1.153,.681,0xbdb3a5);
  steps(h,e,door,.746,2.343,5,1.297,1.03,0xd6d3c8,true);
 });
 for(const s of [-1,1]){
  const u=door+2.964*s;
  h.box(u,.027,-.143,3.415,1.313,.798,0xaabd89,hedgeLeaves,.987);
  for(let j=-2;j<=2;j++)h.plant(...point(u+j*.671,-.211),1.044,.449,0x76934a,6);
 }
}

// 488980897. A dark drive along the north lot line and the offset entrance
// distinguish this square stucco house from its clapboard neighbors.
function maple24(h,e,d,insert){
 const {move,point,strip,bed,sides}=streetLot(h,e,insert,867.83,-92.48,1.4167,6.064,-.0498);
 const x=.395,door=2.589,pale=0xf2d69b,oxblood=0x873d36;
 strip(6.822,3.134,-13.533,true);
 strip(door,1.309,-.315);
 h.level(...point(door,.811),()=>{
  move(-.179,-11.591);
  e.mass(8.292,4.945,3.419,pale,plaster);
  e.gable(.009,0,8.288,4.953,3.385,1.704,pale,plaster,slate,ivory);
  sides(-.181,-11.595,8.292,4.941,[1.108],1);
  move(x,-2.229);
  e.mass(8.518,9.819,6.535,pale,plaster);
  d.hip(0,0,8.599,9.877,6.634,2.348,0x4b4947);
  d.chimney(-3.884,-2.715,6.511,9.247,.759,.938,ivory,plaster);
  for(const s of [-1,1]){
   move(x+s*4.261,-7.134,s*PI/2);
   for(const u of [-3.374,-.761,3.071])for(const y of [1.286,4.327])insert(1,u,y,.047,1.044,1.46);
  }
  move(0,-2.229);
  for(const u of [-1.847,2.537])e.sash(u,4.397,1.263,1.709,ivory,.015,3,4,0x48555b,oxblood);
  for(const s of [-1,1]){
   e.sash(-1.728+s*.632,1.379,1.144,1.572,ivory,.014,3,4,0x65726c);
   h.box(-1.728+s*1.502,1.318,.106,.402,1.722,.065,oxblood);
  }
  d.entry(door,.834,{w:1.128,glass:true,leaf:0x3b3532,lights:.297});
  e.light(door+1.193,2.551,.133);
  move();
  h.box(x,-.162,-.951,8.62,.996,2.637,pale,plaster);
  h.box(x,.729,-.957,8.686,.105,2.718,ivory);
  d.hip(x,.388,8.697,3.164,3.629,.821,slate);
  for(const u of [-3.606,.133,4.375]){
   h.box(u,.804,.055,.472,2.767,.479,pale,plaster);
   h.box(u,3.342,.052,.568,.169,.578,ivory);
   h.box(u,.804,.052,.531,.221,.556,pale);
  }
  e.stair(door,1.54,.14,4,1.888,.304,.174,0xb5b0ab);
  for(const s of [-1,1]){
   const a=door+s*1.133;
   h.box(a,-.146,.923,.38,1.045,1.303,pale,plaster);
   h.box(a,.894,.941,.446,.107,1.373,ivory);
   h.pole(a,.992,1.297,.118,.276,0xa04330,.209,7);
   h.pole(a,1.221,1.297,.223,.058,0xb95a40,.223,7);
   h.plant(...point(a,1.297),1.411,.241,0x658649,6);
  }
  h.box(-1.725,.818,.017,3.795,.498,.261,pale,plaster);
  h.box(-1.725,1.313,.017,3.853,.095,.323,ivory);
 });
 move();
 // Short joints divide the flags on the walk without a separate material.
 for(let j=0;j<7;j++)h.floor(door,.154,1.971+j*.596,1.289,.024,0x8b8276);
 bed(-3.493,1.278,1.172,7,.648);
 for(const u of [-4.977,4.671]){
  h.box(u,.052,2.638,.701,1.208,6.124,0xb5c58a,hedgeLeaves,.993);
  for(let j=0;j<10;j++)h.plant(...point(u,-.155+j*.626),1.062,.413,0x76934a,5);
 }
}

// 488513483. A single deep eave caps the paired doors and four upper
// windows. White lattice is visible under both halves of the porch.
function chestnut18(h,e,d,insert){
 const {move,point,strip}=streetLot(h,e,insert,686.79,-111.04,1.4641,1.605,-.01628);
 const flax=0xede1c2,grey=0xa9a9a4,mid=.403;
 strip(mid,2.716,-.248);
 h.level(...point(mid,1.039),()=>{
  move(mid,-1.816);
  e.mass(9.258,14.944,6.791,flax,e.lap);
  // Two roof levels meet near the mapped break behind the facade.
  h.box(0,6.713,-9.735,9.415,.232,10.552,slate);
  e.pitched(0,0,9.285,8.737,6.786,.89,flax,e.lap,slate,white);
  h.box(0,6.484,.094,9.428,.246,.217,white);
  h.box(0,6.702,.118,9.715,.154,.443,white);
  for(let j=-6;j<=6;j++)h.box(j*.732,6.369,.106,.107,.205,.221,ivory);
  for(const s of [-1,1]){
   for(const offset of [1.183,3.472])e.sash(s*offset,4.577,1.033,1.481,white,.009,3,4,0x626d6c,grey);
   for(const offset of [2.135,3.748])e.sash(s*offset,1.672,.841,1.741,white,.009,3,4,0x626d6c,grey);
   const u=s*.693;
   d.entry(u,1.128,{w:.883,height:2.031,leaf:0x873b2c});
   h.wall(u,3.232,.189,1.031,.32,white);
   for(let j=-1;j<=1;j++)h.wall(u+j*.339,3.266,.211,.307,.259,0x4f6366,'lite');
  }
  for(const s of [-1,1]){
   move(mid+s*4.628,-9.264,s*PI/2);
   for(const u of [-5.894,-2.734,1.431,5.172])for(const y of [1.668,4.613])insert(3,u,y,.049,.96,1.437);
  }
  move();
  h.box(mid,-.141,-.992,9.226,1.265,1.702,0x726858);
  h.wall(mid,.014,-.116,9.218,1.081,white,'Chestnut lattice',7.733,.937);
  h.box(mid,1.015,-.991,9.375,.121,1.842,white);
  h.box(mid,3.813,-.934,9.438,.174,2.126,white);
  h.box(mid,3.966,-.953,9.483,.081,2.217,slate);
  for(const u of [-4.428,-2.881,-1.285,1.285,4.428]){
   h.pole(mid+u,1.109,-.317,.118,2.709,white,.103,8);
   for(const y of [1.118,3.668])h.box(mid+u,y,-.317,.333,.161,.331,white);
  }
  for(const s of [-1,1])e.balusters(mid+s*2.882-1.575,mid+s*2.882+1.575,1.13,-.316,white);
  steps(h,e,mid,1.438,2.481,6,1.568,1.128,0xa7a69f);
 });
 // Two slender trunks share the verge immediately south of the steps.
 // Preserve the observed azimuth at the camera but move each tree ~0.4m
 // toward the curb to keep the center of the public walk continuous.
 for(const [x,z] of [[689.221,-104.591],[689.019,-102.355]]){
  h.at(x,z,-.09);
  h.floor(0,.164,0,.636,1.389,0x725844);
  h.pole(0,.028,0,.109,3.653,0x54453b,.065,7);
  h.trunks.push([x,z,.109]);
  for(const s of [-1,1]){
   e.face([-.067,1.844,0],[.067,1.844,0],[s*.81+.021,3.169,0],[s*.81-.021,3.169,0],0x4d4433);
   h.plant(x+.698*s,z-.282,3.24,.972,0x605447,9);
  }
  h.plant(x-.103,z+.235,3.588,1.442,0x705452,17);
  h.plant(x-.58,z-.456,2.869,1.128,0x687344,11);
  h.shadow(0,.173,0,1.656,1.629);
 }
 h.at();
}

// Four small modules on the upper part of a side-facing roof. The frame
// follows the same pitch as the plane underneath.
function roofPanels(e,x,depth,eaves,rise){
 const at=(a,t,h)=>[x+a,eaves+h+t*rise/(depth/2),-t];
 for(let j=0;j<4;j++){
  const a=-2.281+j*1.148,b=a+1.102,n=depth*.426,s=n-1.791;
  e.face(at(a,s,.058),at(b,s,.058),at(b,n,.058),at(a,n,.058),0x969b9e);
  e.face(at(a+.034,s+.041,.066),at(b-.034,s+.041,.066),at(b-.034,n-.041,.066),at(a+.034,n-.041,.066),0x283746);
  for(const t of [.333,.667]){
   const z=s+t*(n-s);
   e.face(at(a,z,.069),at(b,z,.069),at(b,z+.014,.069),at(a,z+.014,.069),0x6d7a82);
  }
 }
}

// 488978588. The small garage is a visual estimate at the far end of the
// drive. The aerial outline only defines the house and its stepped back.
function chestnut19(h,e,d,insert){
 const {move,point,strip,bed}=streetLot(h,e,insert,703.18,-112.49,-1.6795,3.989,-.0183);
 const x=-.812,door=-3.568,stair=-4.109;
 strip(5.448,2.998,-20.432,true);
 strip(stair,1.528,-.116);
 h.level(...point(stair,.758),()=>{
  move(-.636,-8.071);
  e.mass(7.508,11.418,5.849,white,e.lap);
  e.gable(0,0,7.512,6.629,5.807,1.794,white,e.lap,slate,ivory);
  h.box(0,5.746,-8.961,7.813,.195,5.178,slate);
  move(x,-1.558);
  e.mass(8.548,7.552,6.681,white,e.lap);
  e.pitched(0,0,8.546,7.562,6.641,2.074,white,e.lap,slate,ivory);
  roofPanels(e,-.612,7.562,6.641,2.074);
  d.chimney(3.334,-3.596,6.483,8.872,.588,.724);
  for(const s of [-1,1]){
   move(x+s*4.27,-5.324,s*PI/2);
   for(const j of [-1,1])for(const y of [1.429,4.469])insert(1,j*2.052,y,.057,.967,1.527);
   move(-.636+s*3.754,-14.292,s*PI/2);
   for(const j of [-3.207,.244,3.567])for(const y of [1.293,3.992])insert(2,j,y,.049,.875,1.444);
  }
  move(0,-1.558);
  for(const u of [door,-.835,2.012]){
   e.sash(u,4.419,1.071,1.589,white,.014,3,4,0x5b696e,0x282a29);
   if(u!==door)e.sash(u,1.502,1.103,1.725,white,.019,3,4,0x626d6b,0x282a29);
  }
  d.entry(door,.879,{leaf:0x84312c,w:1.066,glass:true,lights:.185});
  move();
  h.box(x,-.169,-.516,8.514,1.063,2.156,0x857766);
  h.wall(x,.049,.586,8.516,.728,ivory,'Chestnut lattice',7.184,.719);
  h.box(x,.786,-.496,8.578,.113,2.223,ivory);
  d.hip(x,.572,8.511,2.842,3.729,.679,slate);
  for(const u of [-4.926,-3.216,-1.083,.991,3.267]){
   e.post(u,.879,.349,2.718,white,.163,true);
   for(const s of [-1,1]){
    e.face([u,3.016,.426],[u+s*.483,3.581,.426],[u+s*.551,3.581,.426],[u,2.912,.426],white);
    h.box(u+s*.242,3.367,.342,.081,.207,.105,ivory);
   }
  }
  e.balusters(-3.207,3.268,.891,.348,white);
  e.stair(stair,1.937,.138,5,1.567,.279,.152,0x777777);
 });
 bed(-2.956,3.348,1.176,8,.525);
 h.level(...point(5.096,-19.122),()=>{
  move(5.096,-19.717);
  e.mass(3.763,5.022,2.587,white,e.lap);
  e.gable(0,0,3.765,5.023,2.574,1.004,white,e.lap,slate,ivory);
  h.box(0,-.156,.044,3.089,.367,.237,0xb3a998);
  h.wall(0,.202,.029,2.983,2.042,0xe9e6df);
  for(let i=1;i<=4;i++)h.wall(0,.118+i*.45,.056,2.961,.027,0xb8b7b1);
  for(let j=-1;j<=1;j++)h.wall(j*.849,1.797,.074,.746,.263,0x687173,'lite');
 });
}

// 488978587. The visible three-sided bay continues into an octagonal
// roof, with the porch stopping just short of its first pane.
function chestnut17(h,e,d,insert){
 const {move,point,strip,bed}=streetLot(h,e,insert,702.82,-100.41,-1.6784,4.719,-.01727);
 const mid=-.616,door=-3.472;
 strip(door,1.788,-.334);
 h.level(...point(door,1.683),()=>{
  move(-.144,-8.316);
  e.mass(8.045,7.987,5.698,white,e.lap);
  e.gable(0,0,8.046,7.992,5.673,1.103,white,e.lap,slate,white);
  move(mid,-1.682);
  e.mass(8.524,7.529,6.589,white,e.lap);
  h.box(0,-.144,-3.741,8.631,1.178,7.576,green,e.lap);
  e.pitched(0,0,8.514,7.529,6.551,1.637,white,e.lap,slate,ivory);
  roofPanels(e,-1.329,7.529,6.551,1.637);
  for(const s of [-1,1]){
   move(mid+s*4.256,-5.431,s*PI/2);
   for(const u of [-1.644,1.513])for(const y of [1.503,4.337])insert(7,u,y,.056,1.011,1.499);
   move(-.144+s*4.018,-12.68,s*PI/2);
   for(const u of [-1.957,1.982])for(const y of [1.159,3.834])insert(0,u,y,.046,.992,1.362);
  }
  move(0,-1.682);
  for(const x of [door,-.714]){
   e.sash(x,4.604,1.108,1.557,white,.029,3,4,0x576361,green);
   if(x!==door)e.sash(x,1.662,1.163,1.774,white,.029,3,4,0x576361,green);
  }
  d.entry(door,1.179,{w:1.081,glass:true,leaf:green,lights:.167});
  move();
  // Build the conical roof from a regular octagon. The wall returns
  // close behind the angled panes where the cone meets the main roof.
  const x=2.04,z=-1.328,r=1.499,theta=PI/4;
  const corner=(i,w,y)=>[x+w*Math.sin((i-.5)*theta),y,z+w*Math.cos((i-.5)*theta)];
  for(let j=0;j<8;j++){
   const a=corner(j,r+.173,6.848),b=corner(j+1,r+.173,6.848);
   e.face(a,b,[x,8.967,z],[x,8.967,z],j%2?0x46484b:0x515155);
   e.face(corner(j,r+.173,6.718),corner(j+1,r+.173,6.718),b,a,ivory);
  }
  for(let j=-2;j<=2;j++){
   const angle=j*theta;
   move(x+Math.sin(angle)*r*Math.cos(theta/2),z+Math.cos(angle)*r*Math.cos(theta/2),angle);
   const width=2*r*Math.sin(theta/2);
   h.wall(0,-.128,.001,width+.023,1.208,green,e.lap);
   h.wall(0,1.056,.002,width+.019,5.751,white,'Charlton scallops',width/1.464,3.726);
   if(Math.abs(j)>1)continue;
   for(const y of [1.489,4.432]){
    h.wall(0,y-.117,.017,.986,2.064,green);
    e.sash(0,y,.797,1.794,ivory,.028,2,3);
   }
   h.box(0,3.701,-.029,width+.078,.154,.213,green);
  }
  move();
  h.box(-2.109,-.124,-.502,5.462,1.312,2.382,green,e.lap);
  h.wall(-2.109,.072,.706,5.472,1.012,green,'Chestnut lattice',4.418,.912);
  h.box(-2.109,1.094,-.449,5.541,.116,2.374,white);
  d.hip(-2.109,.695,5.476,3.305,3.983,.726,slate);
  for(const u of [-4.569,-2.365,.395]){
   e.post(u,1.162,.53,2.699,ivory,.186,true);
   for(const s of [-1,1]){
    e.face([u,3.239,.614],[u+s*.437,3.816,.614],[u+s*.553,3.816,.614],[u,3.145,.614],white);
    for(let j=1;j<=3;j++)h.box(u+s*j*.107,3.307+j*.113,.583,.039,.484-j*.106,.097,white);
   }
  }
  e.balusters(-2.341,.521,1.186,.551,white);
  e.legend('17',-4.569,3.271,.643,.43,.119,null,'#313332');
  e.stair(door,2.396,.14,6,1.91,.279,.176,0x908982);
 });
 bed(.813,3.726,1.068,4,.961);
 bed(-2.149,.082,1.406,3,.766);
}

// 488978619. The high cornice conceals a short pitched roof over the
// main rooms. The rear wing steps down toward the alley.
function pine28(h,e,d,insert){
 const {point,move,strip}=streetLot(h,e,insert,809.84,-101.79,1.4819,.34,.0059);
 const x=.614;
 strip(-6.291,3.104,-12.241,true);
 strip(x,2.106,-.465);
 h.level(...point(x,.059),()=>{
  move(1.758,-5.137);
  e.mass(6.171,8.285,5.131,white,e.lap);
  h.box(0,5.104,-4.151,6.464,.219,8.421,slate);
  move(x,-1.047);
  e.mass(10.105,4.796,6.447,white,e.lap);
  e.pitched(0,0,10.081,4.781,6.424,.817,white,e.lap,slate,ivory);
  for(const u of [-4.598,4.598])d.chimney(u,-2.21,6.396,8.505,.642,.711,0xab8171);
  for(const u of [-3.984,-2.022,0,2.022,3.984]){
   e.sash(u,4.204,1.009,1.618,ivory,.014,3,4,0x4f6066);
   if(u)e.sash(u,1.423,1.018,1.682,ivory,.014,3,4,0x526366);
  }
  d.cornice(0,6.137,.104,10.304,ivory,15);
  h.box(0,6.378,.147,10.621,.15,.414,white);
  d.entry(0,.842,{leaf:0x676b68,w:1.118,lights:.198,glass:true,height:2.291});
  d.pediment(0,3.393,.215,2.288,.572,ivory,white);
  d.stoop(0,.84,2.009,.364,4,0,0xd6cfc1,.237);
  for(const s of [-1,1]){
   move(x+s*5.054,-3.378,s*PI/2);
   for(const u of [-.967,1.011])for(const y of [1.357,4.159])insert(3,u,y,.052,.906,1.429);
   move(1.758+s*3.082,-9.317,s*PI/2);
   for(const u of [-2.7,0,2.73])for(const y of [.866,3.382])insert(2,u,y,.052,.871,1.328);
  }
 });
 move();
 for(const s of [-1,1]){
  const u=x+s*3.079;
  h.box(u,.016,-.284,3.716,1.047,.685,0xa2bd88,hedgeLeaves,1.276);
  for(let j=-3;j<=3;j++)h.plant(...point(u+j*.516,-.278),.924,.355,0x7b964d,6);
 }
}

// 488980899. The lower roof over the porch continues across the screened
// section to the south. The dormer stands forward of the taller hip.
function maple12(h,e,d,insert){
 const {move,point,bed}=streetLot(h,e,insert,858.38,-54.79,1.435,11.541,-.03157);
 const x=1.151,black=0x2f3030;
 d.path(...point(x,.839),...point(1.642,11.565),1.399,0xbb8a74,'masonry',.122);
 h.level(...point(x,1.1),()=>{
  move(.955,-12.289);
  e.mass(9.568,4.617,6.327,white,e.lap);
  d.hip(0,0,9.576,4.656,6.301,1.677,slate);
  move(x,-2.058);
  e.mass(9.598,10.821,7.089,white,e.lap);
  d.hip(0,0,9.599,10.812,7.184,3.779,0x484a49);
  for(const u of [-3.193,0,3.193]){
   e.sash(u,4.657,1.171,1.727,white,.016,3,4,0x536565,black);
   if(u)e.sash(u,1.641,1.155,1.709,white,.016,3,4,0x5b696d,black);
  }
  d.entry(0,1.018,{leaf:0x694631,w:1.089,lights:.294,glass:true,height:2.307});
  for(const s of [-1,1]){
   move(x+s*4.795,-7.451,s*PI/2);
   for(const u of [-3.712,-.646,3.744])for(const y of [1.482,4.413]){
    if(s<0&&u<0&&y<2)continue;
    insert(4,u,y,.054,1.039,1.648);
   }
  }
  move(x,-2.836);
  h.box(0,6.862,-1.968,3.786,2.807,3.942,white,e.lap);
  e.sash(0,7.963,1.387,1.342,white,.023,2,3,0x394949,black);
  d.hip(0,0,3.847,4.014,9.739,.749,slate);
  move(-5.801,.056);
  e.mass(4.489,6.756,3.554,white,e.lap);
  e.sash(0,1.273,4.063,2.026,white,.014,4,2,0x394441);
  for(const s of [-1,1]){
   move(-5.801+2.249*s,-3.311,s*PI/2);
   const w=s>0?1.753:5.758;
   e.sash(s>0?-2.231:0,1.283,w,2.006,white,.018,s>0?2:6,2,0x354441);
  }
  move();
  h.box(x,-.146,-1.013,9.588,1.123,2.144,0xa39683,'masonry',1.865);
  // Place the porch at the same line as the enclosed wing.
  move(0,-2.058);
  d.porch(x-4.702,x+4.696,1.017,2.639,2.133,[-3.438,-.182,2.467,5.692],[x-1.328,x+1.328],ivory,true);
  d.stoop(x,1.013,2.381,.167,5,2.121,0x9d9993,.304);
  move();
  d.hip(-1.013,.089,14.078,3.297,3.798,.547,slate);
 });
 bed(-7.571,-.367,.982,7,.771);
 bed(2.674,5.624,.834,4,.681);
 for(const x0 of [-.539,3.023]){
  move();
  h.box(x0,.043,5.999,.496,.866,5.712,0xb0c18d,hedgeLeaves,1.143);
  for(let j=0;j<9;j++)h.plant(...point(x0,3.481+.612*j),.716,.338,0x70934c,5);
 }
}
