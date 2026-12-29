// The first block east of North Harrison. Original details based on the
// June 2026 street view. The ridge and louvers are located by the isolated
// cluster of returns at 13.7 m behind a roof ridge at 9.6 m.
import {ivory,slate} from './east-houses.js';
import {shutterSlats,tiles} from './east-finishes.js';
const {PI,cos,sin}=Math;
const brick=0xeacab5,dark=0x303533,copper=0x60827a;
const start=[1293.137,-102.453,-1.33321];

export function eastFirehouse(h,e){
 const {at,box,wall,xyz,pole}=h;
 const {face,mass,legend,paving}=e;
 // OSM 199287746. Three bays in a shallow brick gable and a lower
 // northern wing. The roof slopes drop continuously to the left.
 at(...start);
 const hall=xyz(5.846,0,0),wing=xyz(-8.777,0,-2.566);
 // The lawn drops by over half a metre toward the service entrance.
 // Keep its threshold local while the three door heads share a datum.
 const hallLevel=[hall[0],hall[2]];
 h.level(...hallLevel,()=>{
  at(hall[0],hall[2],start[2]);
  mass(16.647,19.97,6.387,brick,'redbrick',0,2.345);
  at(wing[0],wing[2],start[2]);
  mass(12.664,17.404,2.739,brick,'redbrick',0,2.345);
  at(...start);
  const roof=[[ -15.395,2.685,-2.567],[-2.46,7.04,-2.567],[-2.46,7.04,0],[5.47,9.664,0],[14.4,6.387,0]];
  for(const j of [0,2,3]){
   const [l,y,z]=roof[j],[r,t]=roof[j+1],b=j===0?2.736:6.382,depth=z+20.161;
   for(const u of [z,-19.977]){
    face([l,b,u],[r,b,u],[r,t,u],[l,y,u],brick,'redbrick',(r-l)/2.395,Math.max(t-b,y-b)/2.395);
   }
   face([l,y,z+.234],[r,t,z+.234],[r,t,-20.171],[l,y,-20.171],slate,tiles,(r-l)/3.384,depth/1.713);
   face([l,y,z+.243],[r,t,z+.243],[r,t-.143,z+.243],[l,y-.143,z+.243],0x808282);
   face([l,y-.143,z],[r,t-.143,z],[r,t-.143,z+.246],[l,y-.143,z+.246],0xbdb6a7);
  }
  face([-2.46,6.378,.008],[-2.46,6.378,-2.582],[-2.46,7.041,-2.582],[-2.46,7.041,.008],brick,'redbrick',1.092,.293);
  face([14.401,6.388,0],[14.401,6.388,-19.962],[14.165,6.251,-19.962],[14.165,6.251,0],0xbab2a0);
  for(const [x,w] of [[.43,4.191],[5.807,4.251],[11.216,4.259]])rollingDoor(h,e,x,w);
  // The small dark fixtures over the doors are identical lamps. The
  // bronze inscription was legible at a narrower field of view.
  legend('1788    H O O K   &   L A D D E R   C O M P A N Y    1957',5.856,6.028,.056,15.342,.579,null,'#3c3224','700','Georgia');
  // Red bay indicator beacons mounted on the brick piers between doors.
  for(const px of [3.12,8.52]){
   box(px,3.62,.12,.14,.24,.14,dark);
   wall(px,3.67,.20,.09,.12,0xd83428);
  }
  for(const x of [3.419,4.474,5.529,6.584,7.639]){
   const n=7-Math.round(Math.abs(x-5.529)*1.395);
   for(let i=0;i<n;i++)wall(x,7.431+i*.139,.034,.179,.085,0x643b2c);
  }
 });
 h.level(wing[0],wing[2],()=>{
  for(const x of [-12.613,-8.727,-4.612]){
   if(x===-8.727){
    wall(x,.223,-2.54,1.359,2.429,0x5b5145);
    wall(x,.233,-2.51,1.206,2.311,ivory);
    wall(x,1.216,-2.501,.949,1.062,0x4b666a,'lite');
    box(x,-.148,-2.202,1.661,.388,.805,0xd4cdbd);
    e.light(x+.96,2.14,-2.42,dark);
   }else e.rearSash(x,1.166,2.312,1.501,ivory,-2.526,3,2);
  }
 });
 h.level(...hallLevel,()=>{
  for(const x of [-15.088,-2.413,14.138]){
   const z=x<-12?-2.374:.198;
   pole(x,-.148,z,.068,x<-12?2.836:6.506,0xb9b8ae,.068,6);
  }
 });
 // Walk and apron meet the public sidewalk along its inner edge.
 paving([-3.694,.129,10.324],[15.024,.129,10.629],[15.024,.129,-.755],[-3.694,.129,-.755],0xd3cbbd,'concrete',9.516,5.755);
 paving([-9.581,.124,10.274],[-7.858,.124,10.292],[-7.858,.124,-2.991],[-9.581,.124,-2.991],0xd7cebf,'concrete',1,7.168);
 paving([-9.042,.122,.113],[-2.873,.122,.113],[-2.873,.122,-1.633],[-9.042,.122,-1.633],0xcec9bd,'concrete',3.316,1);
 // Entry flag, set into the lawn. Leave its slender pole separate from
 // the thicker poles alongside the public footway.
 box(-5.606,.02,6.071,.78,.32,.78,0xcac2b2,'concrete',1.4);
 box(-5.606,.34,6.071,.86,.07,.86,ivory);
 pole(-5.606,.014,6.071,.079,8.42,0xddd7cb,.054,6);
 pole(-5.606,8.4,6.071,.102,.169,0xc4a872,.061,6);
 for(let i=0;i<13;i++){
  const t=8.261-.083*i;
  face([-5.606,t,6.069],[-7.497,t-.357,5.619],[-7.497,t-.444,5.619],[-5.606,t-.084,6.069],i%2?ivory:0xa03d43);
 }
 face([-5.599,8.268,6.079],[-6.424,8.091,5.885],[-6.424,7.526,5.885],[-5.599,7.681,6.079],0x2d4569);
 // The southern return has five bays on two levels in the municipality's
 // older photograph. The full setback makes it visible from the approach.
 h.level(...hallLevel,()=>{
  const south=xyz(14.169,0,-9.987);
  at(south[0],south[2],start[2]+PI/2);
  for(let i=-2;i<=2;i++){
   for(const y of [1.076,3.957])e.rearSash(i*3.686,y,1.451,1.724,ivory,.032,3,4);
  }
  tower(h,e);
 });
 office(h,e);
 approach(h,e);
 at();
}

function rollingDoor(h,e,x,w){
 const {wall,box}=h,{face}=e;
 const r=w/2+.193;
 wall(x,-.151,.056,w+.359,4.66,0x623a2e);
 wall(x,-.123,.08,w+.023,4.573,0x242728);
 wall(x,.357,.092,w-.075,4.071,0xf2eee7);
 for(let i=0;i<10;i++)wall(x,.406+i*.429,.098,w-.118,.025,0xc9c6be);
 for(const s of [-1,1]){
  box(x+s*(r+.014),-.131,.104,.156,4.62,.208,0xe8b29c,'redbrick',1.978);
  wall(x+s*(w/2-.063),-.095,.112,.089,4.53,0xe1ddd4);
 }
 const head=(a,R,z)=>[x+R*cos(a),4.477+R*.297*sin(a),z];
 for(let i=0;i<14;i++){
  const a=PI*i/14,b=a+PI/14;
  face([x,4.453,.06],head(a,r,.06),head(b,r,.06),[x,4.453,.06],0xb87057,'redbrick',.31,.37);
  face(head(a,r,.174),head(a,r+.298,.174),head(b,r+.298,.174),head(b,r,.174),i%2?0xa5513b:0xb66d4d);
 }
 box(x,4.394,.119,w+.247,.102,.134,0xd4cabc);
 wall(x,2.153,.113,w-.166,.733,0x293339);
 for(let j=0;j<5;j++){
  const u=x+w*(j-2)*.184;
  wall(u,2.218,.124,w*.164,.601,0x5a686b,'lite');
  wall(u,2.701,.142,w*.162,.029,0x929b97);
 }
 box(x,5.369,.147,.233,.231,.314,dark);
 box(x,5.301,.323,.469,.156,.235,dark);
 wall(x,5.319,.45,.413,.089,0xf1e5be);
}

function tower(h,e){
 const {at,wall,xyz,pole,box}=h,{face}=e;
 at(...start);
 const u=5.465,v=-10.223;
 box(u,8.891,v,2.131,3.252,2.094,ivory);
 box(u,10.098,v,2.234,.189,2.19,ivory);
 box(u,11.971,v,2.352,.204,2.329,ivory);
 const p=xyz(u,0,v);
 for(let i=0;i<4;i++){
  at(p[0],p[2],start[2]+i*PI/2);
  wall(0,10.427,1.084,1.702,1.372,0x858477,shutterSlats,1,2);
  wall(0,10.436,1.092,.087,1.373,ivory);
  face([-1.334,12.16,1.334],[1.334,12.16,1.334],[.516,12.838,.516],[-.516,12.838,.516],copper);
  face([-.517,12.837,.517],[.517,12.837,.517],[.034,14.162,.034],[-.034,14.162,.034],copper);
 }
 pole(0,14.121,0,.049,.472,0x7f9b8b,.02,6);
}

// Beige low office on the south side of the lot. The longer wall and
// the drop to a strip of lower roof are supported by the elevation grid.
function office(h,e){
 const {at,box,wall}=h;
 const {mass,face}=e;
 at(1298.727,-62.051,-1.34774);
 const p=h.xyz(-2.582,0,.051);
 h.level(p[0],p[2],()=>{
  mass(24.278,11.519,3.984,0xdbceb2,e.buff);
  box(1.032,3.706,-7.724,19.416,1.782,7.494,0xd1c3a3,'stucco',2.885);
  box(1.044,5.409,-7.728,19.722,.147,7.717,0x697476);
  box(0,3.864,-5.754,24.488,.211,12.026,0x6b7271);
  for(let i=-4;i<=4;i++){
   const x=i*2.582;
   if(i===-1){
    e.door(x,.186,.109,1.173,2.412,dark);
    box(x,-.087,.154,1.524,.256,.456,0xc7beac);
    box(x,2.68,.44,1.76,.1,.78,dark);
    e.light(x+.88,2.14,.14,dark);
   }
   else{
    wall(x,1.037,.044,1.958,1.579,0x465859,'lite');
    wall(x,1.056,.059,.072,1.581,ivory);
    wall(x,1.926,.06,1.964,.045,ivory);
    box(x,.96,.08,2.08,.09,.16,0xcbc3b2);
   }
  }
 });
 e.paving([-3.361,.12,.017],[-1.739,.12,.017],[-1.739,.12,5.764],[-3.361,.12,5.747],0xddd3be,'concrete',.894,3.273);
}

// Looking north beside the hall, a low wall and curb bend toward the flag.
// Across Harrison a gable and an opening in the hedge break the shrub bank.
function approach(h,e){
 const {at,wall,box,plant,xyz}=h;
 const {face,mass}=e;
 at(...start);
 e.paving([-16.458,.102,10.205],[-9.341,.102,10.276],[-9.341,.102,-2.665],[-16.458,.102,-2.665],0xb1aba4,'asphalt',.741,1.353);
 // The survey canopy peak lies on the mapped driveway. Its trunk belongs
 // on the grass beside the drive, back from the public pavement. Leave the
 // second tree behind the parking strip to the neighborhood canopy layer.
 const tree=xyz(22.272,0,5.281);
 e.paving([18.704,.093,1.098],[24.411,.093,1.393],[24.96,.093,-6.978],[19.145,.093,-7.267],0xa9a5a1,'asphalt',.593,.838);
 for(let i=0;i<3;i++)box(19.255+i*.15,.087,-.404-i*2.75,.162,.153,1.629,0xbfbab2);
 const parked=xyz(21.765,0,-4.07);
 h.models.push(['sedan',parked[0],.099,parked[2],start[2],0xccd0d7]);
 e.gardenTree(tree[0],tree[2],12.663,.994,0x78975a);
 at(...start);
 for(const [x,w,z,d] of [[-5.982,4.19,9.468,.389],[-9.649,.389,6.467,5.477]]){
  box(x,.061,z,w,.316,d,0xdabda5,'redbrick',1.791);
  box(x,.364,z,w+.097,.093,d+.09,0xd6cfc2);
 }
 // The grid shows a second, lower roof between 24 and 32. Placement of
 // the two garage bays and the precise depth of the drive are estimates.
 const a=1.7981;
 at(1247.092,-114.799,a);
 h.level(1247.092,-114.799,()=>{
  mass(5.892,5.738,2.652,0xe7e4d8,e.lap);
  e.gable(0,0,5.892,5.738,2.642,1.517,0xe7e4d8,e.lap);
  for(const x of [-1.367,1.367]){
   wall(x,-.115,.048,2.464,2.516,0xf2f1e8);
   for(let i=0;i<4;i++)wall(x+(i-1.5)*.534,1.828,.056,.481,.312,0x627072,'lite');
  }
 });
 e.paving([-2.667,.097,0],[2.667,.097,0],[1.86,.097,19.206],[-1.937,.097,19.206],0xaba59d,'asphalt',.475,2.017);
 at(1251.61,-130.97,1.7732);
 for(const [l,r] of [[-10.121,-1.372],[1.379,9.489]]){
  const n=Math.ceil((r-l)/1.345);
  box((l+r)/2,.039,8.416,r-l,1.428,1.346,0xbfcf96,'Clipped hedge',1.316);
  for(let j=0;j<n;j++){
   const [x,,z]=xyz(l+(j+.5)*(r-l)/n,0,8.398),t=.13*Math.sin(x*1.997);
   plant(x,z,1.145+t,1.048,0x6a834e,6);
   plant(x-.206,z,1.589+t,.816,0x718951,4);
  }
 }
 for(let i=0;i<3;i++){
  const w=2.222-i*.086,y=.182+.112*i,z=10.211-i*.321;
  h.floor(0,y,z,w,.335,0xcfc8be);
  wall(0,.091,z+.164,w,y-.091,0xbdb4a2);
 }
 face([-1.052,.404,9.414],[1.052,.404,9.414],[.685,.131,5.269],[-.685,.131,5.269],0xc8c2b1,'concrete',1,2.441);
 for(const s of [-1,1]){
  const a=1.048*s,b=2.224*s;
  face([a,.404,9.433],[b,.222,9.341],[b,.086,5.195],[s*.674,.127,5.195],0xb6c38f,'grass');
  face([a,.401,9.412],[a,.143,10.401],[b,.071,10.413],[b,.22,9.327],0xb6c38f,'grass');
  face([a,.401,9.412],[1.11*s,.181,10.372],[1.11*s,.091,10.372],[a,.091,9.412],0xb6b0a2);
 }
}
