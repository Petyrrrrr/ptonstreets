// Short commercial blocks on both sides of Witherspoon around the
// offset intersections with Torrey Lane and Shirley Court.
import {gable,returns,porch} from './nassau-porches.js';
import {stairs,balustrade} from './nassau-stoops.js';
const {PI,atan2,hypot}=Math;

const white=0xf5f0e4,cream=0xe7d8b9,iron=0x333835,dark=0x242627;
const green=0x386049,slate=0x616462,stone=0xb1a99c,brick=0xe8a17a;

export function shirleyCourt(g){
 tavern(g);
 torrey(g);
 besideTorrey(g);
 studio(g);
 courtCorner(g);
 hunan(g);
 g.at()
}

// The commercial extension of the former Allen’s Tavern reaches the
// sidewalk, with the gabled roof of the original house visible behind.
function tavern(g){
 const {at,body,box,wall,light,sash,text,solid}=g;
 const x=5.586,z=-474.444,a=PI/2-.028,w=10.544,d=18.708,h=6.977;
 at(x,z,a);
 const color=0xf9f7f0,base=0x9e9f98,red=0xb82e21;
 body(w,d-.631,h,color,g.plaster,{scale:2.373,z:-.631});
 const [b,,r]=g.xyz(0,0,-4.847);
 at(b,r,a);
 g.pitched(-w/2,w/2,h-.084,8.372,6.621,slate,{over:.09,end:white,ridge:-3.291});
 at(x,z,a);
 box(0,3.117,-.291,w,h-3.117,.681,color,g.plaster,2.373);
 box(0,h-.262,.125,w+.136,.198,.459,0xe7e6da);
 box(0,h-.114,.104,w+.247,.162,.713,white);
 for(const u of [-2.801,2.773]){
   box(u,4.278,.118,2.337,1.717,.166,green);
   for(const s of [-1,1])light(u+.513*s,4.381,.977,1.513,3,.231);
   box(u,4.194,.179,2.407,.128,.374,green)
 }
 for(const s of [-1,1]){
   const u=3.427*s;
   box(u,.032,-.327,3.693,3.109,.727,color,g.plaster,2.164);
   box(u,.011,.021,3.694,.733,.161,base,'concrete',2.036);
   box(s*.754,.762,-.571,1.207,2.297,.119,green);
   wall(s*.754,1.411,-.482,1.023,1.315,0x333e39,'lite');
   box(s*.274,1.435,-.441,.043,.247,.071,cream)
 }
 text('150',.758,2.729,-.436,.471,.227,white);
 // Both doors share the recessed landing and one broad flight.
 box(0,.217,-.211,3.263,.544,.868,base,'concrete',1.631);
 for(let i=0;i<3;i++){
   const u=.266+i*.214;
   box(0,.237,u,3.359,.522-i*.166,.227,base,'concrete',1.278);
   box(0,.727-i*.166,u,3.419,.047,.247,0xc8c5bc)
 }
 solid(-w/2,w/2,.072,-.671);
 solid(-1.694,1.694,.812,.01);
 for(const s of [-1,1]){
   const u=s*1.927;
   g.pot(u,.509,.247,{base:.259,tub:white,foliage:0x57773d})

 }
 sash(-3.423,1.226,1.406,1.426,{rows:2,cols:2,z:.078,frame:green,sill:green});
 for(const u of [-4.678,-2.166]){
   wall(u,1.147,.134,.726,1.264,white);
   for(let j=0;j<5;j++)wall(u,1.211+j*.251,.139,.559,.069,j%2?red:green)
 }
 sash(3.369,1.144,2.427,1.565,{rows:3,cols:4,z:.076,frame:green,sill:green});
 box(3.416,2.857,.212,.966,.412,.371,0x979a99);
 for(let j=0;j<6;j++)wall(3.318,2.886+j*.061,.411,.678,.025,0x4a4c49);
 box(-3.421,2.963,.194,3.434,.839,.294,0xfbce2b);
 text('MONEYBAG',-3.421,3.206,.358,2.999,.526,0x226c42,'900 96px Arial');
 for(let j=0;j<3;j++)wall(-4.064+.649*j,3.061,.367,.514,.071,dark);
 box(.073,3.077,.141,3.741,.967,.282,white);
 text('LA MEXICANA',.073,3.586,.297,3.398,.427,red);
 text('GROCERY & PARTY',.073,3.316,.297,3.419,.317,red);
 for(const [y,c] of [[3.149,red],[3.235,green]])wall(.073,y,.299,3.1,.041,c);
 // Gooseneck lamps illuminating the Moneybag and La Mexicana sign boards.
 for(const u of [-4.25,-2.55,-.95,1.08]){
   box(u,4.08,.36,.045,.045,.46,iron);
   g.pole(u,3.93,.56,.13,.11,iron,.035,8);
   g.pole(u,3.89,.56,.08,.03,0xffe4ad,.08,6)
 }
 // Central iron handrail on the shared 3-step entrance.
 g.pole(0,.26,.74,.024,.88,iron,.024,6);
 g.pole(0,.74,.14,.024,.88,iron,.024,6);
 g.quad(g.xyz(0,1.11,.74),g.xyz(0,1.59,.14),g.xyz(0,1.64,.14),g.xyz(0,1.16,.74),iron);
 g.addShop('Moneybag','148 Witherspoon St',-5.017,-1.612,.885);
 g.addShop('La Mexicana Grocery','150 Witherspoon St',-1.481,4.744,.892);
 const [u,,v]=g.xyz(-w/2,0,-d/2);
 at(u,v,a-PI/2);
 g.windowsInRow(0,d,4.241,1.72,5,3);
 at()
}

// A projecting bay has a window in each cheek, all facing outwards
// from the same floor. Return to the facade frame before the next unit.
function bay(g,x,z,a,u,start,half,depth,levels){
 const {at,xyz,box,wall}=g;
 const t=half*.571;
 for(const [p,v,q,r] of [[-half,0,-t,depth],[-t,depth,t,depth],[t,depth,half,0]]){
   const w=hypot(q-p,r-v),[f,,j]=xyz(u+(p+q)/2,0,(v+r)/2);
   at(f,j,a+atan2(v-r,q-p));
   wall(0,start,.014,w,2.717*levels,white);
   for(let i=0;i<levels;i++){
     const y=start+2.724*i;
     g.light(0,y+.579,w-.175,1.891,3,.052);
     box(0,y+.441,.048,w+.05,.148,.153,cream);
     box(0,y+2.493,.054,w+.065,.163,.181,white)
   }
   at(x,z,a)
 }
}

function torrey(g){
 const {at,box,body,xyz,light,wall}=g;
 const x=4.561,z=-488.518,a=PI/2-.028,w=11.946,h=7.141,d=27.317;
 const tint=0xeae1c6,deck=.529;
 at(x,z,a);
 // Shorten the mapped northern tip a little to clear Torrey’s
 // straightened south sidewalk.
 body(w,8.617,h,tint);
 box(0,.037,-4.244,w+.072,deck-.037,8.634,stone,g.ashlar,2.473);
 for(const s of [-1,1]){
   const u=s*w*.25,[p,,q]=xyz(u,0,0);
   at(p,q,a);
   const half=w/4-.079,peak=s<0?10.148:9.916;
   gable(g,half,h,peak,8.823,tint);
   light(0,h+.387,1.119,1.577,3,.142);
   box(0,h+.286,.151,1.35,.147,.215,white);
   // Deep white timber decks and a central pair of front entrances.
   const top=3.622,reach=1.537;
   box(0,.037,reach/2,half*2,deck-.049,reach+.083,stone);
   box(0,top-.171,reach/2,half*2+.062,.213,reach+.144,white);
   for(const t of [-half+.162,0,half-.162]){
     box(t,deck,reach-.124,.154,top-deck,.156,white);
     box(t,top-.309,reach-.126,.247,.153,.218,white);
     box(t,top,reach-.124,.112,.996,.116,white)
   }
   balustrade(g,-half+.132,half-.132,top,reach-.106,white);
   const door=1.198;
   light(door,deck,1.124,2.357,6,.078);
   light(door,top,1.032,2.189,9,.069);
   light(-1.773,top+.503,1.011,1.692,3);
   light(-.486,top+.503,.996,1.694,3);
   bay(g,p,q,a,-1.17,deck,1.283,.669,1);
   if(s>0)g.text('156',1.198,2.946,.093,.483,.257,dark,'700 96px Georgia');
   stairs(g,door,deck,reach,1.393,2,.611,{landing:.611,rails:false});
   at(x,z,a)
 }
 // Deep rear run, with the stepped return visible up the lane.
 const [u,,v]=xyz(0,0,-8.304);
 at(u,v,a);
 body(10.408,d-7.537,7.087,tint);
 gable(g,5.204,7.05,10.097,d-7.617,tint);
 const [cx,,cz]=xyz(5.204,0,-9.867);
 at(cx,cz,a+PI/2);
 for(const y of [1.118,4.023])g.windowsInRow(0,19.55,y,1.677,7,2);
 for(const t of [-7.036,-.376,6.343]){
   box(t,.043,.549,3.442,6.989,1.143,tint,g.siding,1.328);
   box(t,7.001,.549,3.737,.141,1.301,slate);
   for(const y of [1.121,4.183])for(const s of [-1,1])g.light(t+.709*s,y,.964,1.604,3,1.168)
 }
 at(x,z,a);
 const [r,,s]=xyz(w/2,0,-4.318);
 at(r,s,a+PI/2);
 for(const y of [1.221,4.299])g.windowsInRow(0,8.472,y,1.668,3,3);
 box(0,.231,.081,.147,7.662,.157,0x686761);
 wall(0,7.764,.117,.236,.228,iron);
 at()
}

function besideTorrey(g){
 const {at,body,box,light}=g;
 const x=1.816,z=-505.968,a=PI/2-.041,w=5.915,d=10.224,h=6.114,deck=.867;
 at(x,z,a);
 body(w,d,h,0xede2c8);
 box(0,.037,-d/2,w+.058,deck-.038,d+.071,stone,g.ashlar,2.718);
 gable(g,w/2,h,7.935,d+.124,0xede2c8);
 returns(g,x,z,a,w,d,h,{base:deck});
 for(const t of [-1.934,-.812,1.433])light(t,4.007,.977,1.652,3);
 for(const t of [-1.934,-.812])light(t,1.422,.962,1.531,3);
 light(1.363,deck,1.076,2.189,9);
 porch(g,{half:2.863,top:3.292,deck,d:1.668,step:1.374,width:1.682,
   posts:[-2.722,.19,2.739],brackets:true});
 stairs(g,1.374,deck,1.668,1.682,5,1.429,{landing:3.003,rail:white});
 g.tree(5.796,-504.72,8.79,.727);
 at()
}

function studio(g){
 const {at,body,box,solid,display,entry}=g;
 const x=5.948,z=-513.182,a=PI/2-.042,w=8.131,d=30.357,h=3.859;
 g.apron(5.39,-517.11,8.583,-509.261,0xc8bbaa,'concrete',.098);
 at(x,z,a);
 body(w,d-.586,h,0xaf8c70,'redbrick',{scale:2.116,z:-.586});
 for(const s of [-1,1]){
   const u=2.334*s;
   box(s*(w/2-.133),.007,-.188,.339,h+.069,.899,0xa07665,'redbrick',2.31);
   display(u-1.512,u+1.512,3.011,0x4b5153,{bottom:.407,
      z:-.144,panes:3,rail:2.513,glass:'salon',tint:0xaaa9a4,plinth:0x967567});
   box(u,.031,-.156,3.14,.432,.283,0x775544,'redbrick',2.157)
 }
 entry(0,1.988,3.011,0x515353,{doors:2,flare:.136,z:-.188});
 box(0,2.962,-.097,w-.424,.784,.427,0x403635);
 g.text('STUDIO ONE60',0,3.19,.135,4.1,.34,white,'600 94px Arial');
 for(const u of [-2.4,0,2.4]){
   box(u,3.72,.32,.045,.045,.44,iron);
   g.pole(u,3.57,.52,.13,.1,iron,.035,8);
   g.pole(u,3.53,.52,.08,.03,0xffe4ad,.08,6)
 }
 // Flanking dark salon planters recessed near the front piers.
 for(const s of [-1,1]){
   box(s*1.12,.06,.02,.38,.52,.36,dark);
   const [px,,pz]=g.xyz(s*1.12,0,.02);
   g.plant(px,pz,.72,.26,0x5d7c44,5)
 }
 box(0,h-.184,-.137,w+.047,.185,.882,0x504643);
 solid(-w/2,w/2,.123,-.719);
 g.addShop('Studio ONE60','160 Witherspoon St',-3.803,3.803,.079);
 at()
}

// The two sightlines at the crossing put the pair of gray garage
// doors on Shirley Court itself, beyond the shorter cream return.
function courtCorner(g){
 const {at,xyz,body,box,wall,light}=g;
 const x=21.831,z=-482.084,a=-PI/2-.022,w=9.187,d=6.253,h=9.688;
 const color=0xf8e7ca,glass=0x465458;
 at(x,z,a);
 body(w,d,h,color,g.paleBrick,{scale:1.989,near:true});
 box(0,h-.157,-d/2,w+.167,.208,d+.179,0xc2b7a4);
 box(0,.027,.067,w+.128,.512,.193,stone,g.ashlar,2.081);
 box(2.834,.088,.204,2.256,9.097,.511,dark);
 wall(2.834,.224,.473,2.031,8.821,glass,'lite');
 for(const y of [1.539,3.329,4.805,6.311,7.931])wall(2.834,y,.507,2.065,.073,iron);
 wall(2.834,.212,.513,.063,8.851,iron);
 for(let i=0;i<3;i++){
   const y=.869+i*2.837;
   for(const t of [-2.77,.083]){
     box(t,y,.077,2.291,2.046,.168,iron);
     for(const s of [-1,1])light(t+.513*s,y+.106,.986,1.847,5,.185)
   }
 }
 g.landmarks.shirleyCorner=xyz(-w/2,1.631,0);
 const [u,,v]=xyz(-w/2,0,-d/2);
 at(u,v,a-PI/2);
 for(const y of [1.006,3.813,6.644])g.windowsInRow(0,d,y,1.719,2,5);
 at(x,z,a);
 const [p,,q]=xyz(-w/2+.369,0,-d-3.371);
 at(p,q,a-PI/2);
 const red=0xe6a783;
 body(6.852,9.346,6.867,red,'redbrick');
 g.landmarks.shirleyGarageEast=xyz(-2.849,1.531,.147);
 g.landmarks.shirleyGarageWest=xyz(2.849,1.531,.147);
 box(0,6.711,-4.586,7.031,.226,9.561,iron);
 for(const s of [-1,1]){
   const t=1.549*s;
   box(t,.047,.045,2.784,2.942,.167,dark);
   wall(t,.129,.147,2.589,2.723,0x9b9d9a);
   for(let j=0;j<8;j++)wall(t,.449+j*.338,.153,2.567,.023,0x6e726e);
   light(t-.561,3.992,1.041,1.829,5,.091);
   light(t+.561,3.992,1.041,1.829,5,.091)
 }
 for(const y of [6.979,7.792])box(0,y,-.168,6.775,.066,.077,iron);
 for(let i=0;i<=30;i++)wall((i-15)*.223,6.971,-.145,.043,.872,iron);
 const [r,,s]=xyz(0,0,.093);
 at();
 g.path([[r,s],[r-.046,s-2.556]],6.413,{height:.073,color:0xb5b1a9,key:'asphalt',scale:4.961});
 g.apron(20.117,-486.739,21.995,-477.529,0xd3cabc,'concrete',.095)
}

function hunan(g){
 const {at,body,box,wall,light,text,xyz}=g;
 const x=21.746,z=-500.357,a=-PI/2-.019,w=6.671,d=11.712,h=7.422;
 g.apron(20.511,-513.54,22.219,-496.937,0xd5caba,'concrete',.093);
 at(x,z,a);
 body(w,d,h,brick,'redbrick',{scale:2.187,near:true});
 gable(g,w/2,h,9.974,d+.109,brick,white,.069,'redbrick');
 light(0,h+.176,.973,1.382,3,.133);
 for(const s of [-1,1]){
   const u=s*1.521;
   light(u,4.495,1.207,1.971,3,.091);
   box(u,4.408,.113,1.407,.146,.241,stone);
   box(u,6.476,.062,1.402,.164,.179,cream);
   const t=s*1.931;
   g.display(t-1.139,t+1.139,3.139,dark,{bottom:.644,panes:2,
     z:.067,rail:2.454,glass:s<0?'restaurant':'diner',tint:0xb9bfb8,plinth:0x714c38})
 }
 box(0,.124,.024,1.371,3.016,.21,dark);
 g.picture(0,.497,.148,1.071,1.888,0xc1c6bc,'restaurant',0,.64);
 box(.456,.964,.211,.053,.573,.082,0xa79568);
 wall(0,2.508,.137,1.109,.491,0x4e5852,'lite');
 for(const s of [-1,1]){
   box(s*.82,1.96,.12,.12,.26,.14,dark);
   wall(s*.82,2.0,.20,.07,.16,0xffe4ad)
 }
 const fabric=0x396a49;
 g.awning(0,6.494,2.774,fabric,{reach:1.074,rise:.931,valance:.407});
 text('HUNAN RESTAURANT',-.187,2.813,1.102,4.868,.318,white,'600 96px Arial');
 text('157',2.917,2.833,1.102,.463,.257,white);
 g.addShop('Hunan Chinese Restaurant','157 Witherspoon St',-3.126,3.126,.284);
 g.landmarks.hunan=xyz(0,2.972,1.095);
 g.landmarks.hunanNorth=xyz(-w/2,1.663,.017);
 g.landmarks.hunanSouth=xyz(w/2,1.663,.017);
 const [u,,v]=xyz(w/2,0,-d/2);
 at(u,v,a+PI/2);
 for(const y of [1.123,4.624])g.windowsInRow(0,d,y,1.794,4,3);
 // Lower brick base along the sand-colored twin gables.
 const xx=21.89,zz=-508.6,width=9.783,depth=6.723;
 at(xx,zz,a);
 body(width,depth,7.116,0xe6d2ae);
 box(0,.032,.01,width+.085,.733,.153,brick,'redbrick',2.119);
 box(0,.741,.049,width+.061,2.615,.161,0xe5dac5,g.plaster,2.177);
 for(const s of [-1,1]){
   const t=width*s/4;
   for(const j of [-1,1])light(t+.981*j,4.294,1.042,1.823,3);
   box(t,1.029,.104,2.801,1.944,.173,white);
   for(let j=0;j<3;j++)for(let i=0;i<2;i++)
     wall(t+(j-1)*.858,1.179+i*.824,.214,.788,.754,0x596562,'lite');
   const [q,,r]=xyz(t,0,0);
   at(q,r,a);
   gable(g,width/4-.083,7.116,9.811,depth+.137,0xe6d2ae);
   light(0,7.626,.913,1.314,2,.117);
   at(xx,zz,a)
 }
 at()
}
