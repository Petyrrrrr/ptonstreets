// The other three buildings at the intersection. The southwest and
// northeast houses have separate wings from several periods. Street views
// and historic inventories are itemized in NASSAU-EAST.md.
import {ivory,slate,shutter} from './east-houses.js';
const {PI}=Math;
const pale=0xf2edde,iron=0x303735;

export function eastHarrison(h,e,d){
 westGarden(h,e);
 queensCourt(h,e,d);
 hornor(h,e,d);
 cornerOffice(h,e,d);
 h.at();
}

// A short gate leads into the small parking court behind the hedge.
// Its precise edge is hidden from Nassau. The dark link to the rear
// overlaps the first few metres of service way 853256960.
function westGarden(h,e){
 const {box,wall}=h;
 const {hedge,apron}=e;
 apron(1256.712,1265.685,14.565,27.795,0xa8a4a1,'asphalt',.098);
 apron(1260.223,1261.882,9.553,14.812,0xccc3b6,'concrete',.113);
 hedge(1246.573,1259.955,11.034,1.057,.92);
 hedge(1262.137,1265.136,11.049,.948,.956);
 h.at(1261.052,10.925,PI);
 for(const x of [-.926,.926]){
  box(x,.044,0,.104,1.511,.107,iron);
  box(x,1.524,0,.148,.075,.149,iron);
 }
 for(const y of [.279,1.248,1.403])box(0,y,0,1.853,.048,.047,iron);
 for(let i=0;i<12;i++){
  const u=(i-5.5)*.143;
  wall(u,.235,.03,.027,1.234,iron);
 }
 box(.673,1.063,.041,.213,.069,.062,iron);
 h.at();
 e.gardenTree(1251.776,14.518,18.841,1.11);
}

// 341 Nassau, OSM 489962259. Queens Court. The tall west half has a high
// ridge, three bays and a recessed, arched entrance in the left bay. The
// older, lower eastern volume turns toward South Harrison.
function queensCourt(h,e,d){
 const {at,box,xyz}=h;
 const {mass,pitched,apron,rearSash,sash,dormer}=e;
 const a=PI+.059,color=0xf6f0de;
 apron(1263.471,1289.541,9.54,17.291,0xe4dbcd,'concrete',.121);
 h.level(1275.166,10.729,()=>{
  at(1272.148,12.503,a);
  mass(10.104,12.677,8.931,color,e.painted,0,1.877);
  pitched(0,0,10.104,12.677,8.915,3.066,color,e.painted,slate);
  d.skirt(10.104,12.677,.792,8.827);
  d.cornice(0,8.548,.028,10.278,ivory,21);
  for(const x of [-3.133,0,3.133]){
   sash(x,5.557,1.296,2.104,ivory,.029,3,4,0x53646a,iron,true);
   if(x>-3)sash(x,1.733,1.333,2.337,ivory,.023,3,4,0x516d72,iron,true);
   for(const y of [4.106,7.704])box(x,y,.059,1.538,.159,.128,0xe3d9c5);
  }
  d.entry(-3.133,.866,{w:1.362,lights:.259,fan:.801,leaf:0x232828,height:2.587});
  d.stoop(-3.133,.854,2.568,.748,4,0,0xd6cec1,.304);
  // Flanking brass-accent coach lanterns at Queens Court main arched entry.
  for(const s of [-1,1])e.light(-3.133+s*1.24,2.65,.12,iron);
  box(-3.133,4.176,.246,.266,.308,.14,ivory);
  for(const x of [-2.343,2.344])dormer(x,-1.016,9.164,1.767,1.518,.693,ivory);
  d.chimney(4.898,-6.478,8.403,13.102,.844,1.147,ivory);
  const west=xyz(5.054,0,-6.341);
  at(west[0],west[2],-PI/2+.059);
  for(const x of [-4.099,-1.957,2.217,4.096])for(const y of [1.751,5.604])rearSash(x,y,1.062,2.077,ivory,.018,3,4);
 });
 h.level(1284.359,10.893,()=>{
  at(1282.917,11.853,a);
  mass(11.447,12.938,6.413,pale,e.painted,0,2.074);
  pitched(0,0,11.447,12.938,6.405,3.214,pale,e.painted,slate);
  d.cornice(0,6.101,.005,11.611);
  for(const x of [-4.211,-1.481,1.363,4.131]){
   rearSash(x,4.047,1.089,1.567,ivory,.022,3,4,0x637478,iron);
   if(x!==-1.481)rearSash(x,1.024,1.117,1.917,ivory,.022,3,4,0x637478,iron);
  }
  d.entry(-1.481,.363,{leaf:ivory,w:1.136,fan:.433,glass:true,cap:.358});
  d.stoop(-1.481,.356,1.839,.547,1);
  for(const x of [-4.763,4.763])d.chimney(x,-6.401,7.843,10.978,.779,.916,pale,e.painted);
  const east=xyz(-5.721,0,-6.506);
  at(east[0],east[2],PI/2+.059);
  for(const x of [-3.359,0,3.359]){
   for(const y of [1.144,4.011])rearSash(x,y,1.031,1.54,ivory,.024,3,4,0x69777d,iron);
  }
  for(const x of [-1.991,1.991])rearSash(x,6.657,.782,1.035,ivory,.043,2,2);
  // The return is evident in the elevation grid beyond the Harrison corner.
  at(1286.269,24.517,a);
  mass(6.065,8.17,6.11,pale,e.lap);
  e.gable(0,0,6.065,8.17,6.104,1.966,pale,e.lap,slate);
  at(1289.521,28.559,PI/2+.059);
  for(const x of [-2.379,.261,2.816])for(const y of [1.116,4.034])rearSash(x,y,.946,1.412,ivory,.023,2,3);
 });
 e.hedge(1265.821,1273.318,10.615,.766,.761);
 e.hedge(1276.817,1278.423,10.638,.769,.762);
}

// 344 Nassau, OSM 1021158389. The Joseph Hornor House projects toward
// the sidewalk between a white kitchen wing and the later east extension.
function hornor(h,e,d){
 const {at,box,wall}=h;
 const {mass,pitched,apron,rearSash}=e;
 const chalk=0xf1efe6;
 apron(1305.246,1328.629,-21.816,-9.549,0xdad0be,'concrete',.128);
 h.level(1310.923,-9.912,()=>{
  at(1313.17,-12.124);
  mass(7.414,9.334,6.843,chalk,e.painted,0,1.997);
  pitched(0,0,7.414,9.334,6.825,3.043,chalk,e.painted,slate);
  d.cornice(0,6.482,.042,7.524);
  d.chimney(3.393,-4.568,6.823,10.566,.649,.924,chalk);
  for(const x of [-2.301,.133,2.449])rearSash(x,4.436,1.103,1.616,ivory,.037,3,5,0x55696d,shutter);
  // The bay shown in the 1980s nomination no longer projects in the
  // June 2026 view. The newer pair of sash sits flush with the masonry.
  for(const x of [.133,2.449])rearSash(x,1.277,1.157,1.925,ivory,.032,3,4,0x536972,shutter);
  d.entry(-2.247,1.093,{leaf:0x223f34,w:1.119,glass:true});
  d.stoop(-2.247,1.083,2.119,.682,6,0,0xc9c4b9,.274);
  e.light(-3.177,2.573,.141,iron);
 });
 h.level(1308.227,-14.729,()=>{
  at(1307.004,-15.523);
  mass(4.923,6.241,6.264,chalk,e.lap,0,2.525,.099);
  pitched(0,0,4.923,6.241,6.247,1.886,chalk,e.lap,slate);
  d.chimney(-2.159,-2.965,6.331,9.114,.631,.819,chalk);
  for(const x of [-1.161,1.223]){
   rearSash(x,4.114,1.019,1.44,ivory,.031,2,2,0x6d7a7c,shutter);
   if(x<0)rearSash(x,1.122,1.116,1.774,ivory,.025,3,5,0x697579,shutter);
  }
  d.entry(1.223,.312,{leaf:0x593c2d,w:.981,height:2.084});
  d.stoop(1.223,.307,1.622,.523,1);
  // Small shuttered openings survive on the west gable of the former wing.
  at(1304.534,-18.644,-PI/2);
  for(const x of [-1.827,1.799]){
   wall(x,2.288,.041,.627,.861,iron);
   for(const y of [2.439,2.908])wall(x,y,.063,.67,.059,0x4d514b);
  }
  for(const x of [-1.305,1.076])rearSash(x,4.373,.846,1.224,ivory,.044,2,2);
 });
 h.level(1318.318,-15.337,()=>{
  at(1318.318,-15.571);
  mass(2.898,5.634,6.477,chalk,e.lap);
  box(0,6.422,-2.805,3.095,.126,5.827,slate);
  for(const y of [.317,3.423])e.door(0,y,.069,1.118,2.356,0x283d34);
  box(0,-.141,.247,1.619,.452,.657,0xcfc6b4);
  box(0,3.196,.828,2.996,.229,1.761,ivory);
  e.balusters(-1.459,1.459,3.423,1.556,iron,.927);
  for(const s of [-1,1]){
   box(s*.915,3.817,.743,.497,.062,.491,iron);
   wall(s*.915,3.833,.545,.494,.485,iron);
   for(const x of [-.191,.191])wall(s*.915+x,3.423,.906,.036,.416,iron);
   e.face([s*1.464,3.433,.021],[s*1.464,3.433,1.558],[s*1.464,4.373,1.558],[s*1.464,4.373,.021],iron,'Garden railings',.543,1);
  }
  at(1324.029,-14.022);
  mass(8.599,7.178,6.317,chalk,e.lap);
  pitched(0,0,8.599,7.178,6.314,1.865,chalk,e.lap,slate);
  for(const x of [-2.964,-.19,2.718]){
   for(const y of [1.083,3.957])rearSash(x,y,1.122,1.611,ivory,.032,3,4,0x576970,shutter);
  }
 });
 h.level(1303.494,-23.267,()=>{
  at(1314.297,-21.064);
  mass(19.364,4.417,6.891,chalk,e.lap);
  box(0,6.809,-2.212,19.649,.151,4.743,slate);
  at(1304.612,-23.267,-PI/2);
  d.entry(0,.768,{leaf:0x43504a,glass:true,w:1.018});
  d.stoop(0,.756,1.868,.373,4,0,0xd2cbbe,.239);
 });
 // Tall corner deciduous tree and a dense magnolia beyond the balcony.
 for(const [x,z,height,width] of [[1306.697,-12.495,13.704,1.014],[1325.371,-11.771,8.214,1.289]]){
  apron(x-1.364,x+1.364,z-1.126,z+1.126,0x958465,'grass',.139);
  e.gardenTree(x,z,height,width);
 }
 for(const [u,y,v] of [[-1.527,3.093,.107],[1.168,3.866,-.111],[.823,5.074,.219]]){
  h.plant(1325.371+u,-11.77+v,y,1.387,0x516d4d,10);
 }
}

// The pale office at 343–345 turns a continuous dark red cap and a sign
// around the southeast corner. It is background beyond the street limits.
function cornerOffice(h,e,d){
 const {at,box,wall}=h;
 const {mass,apron,legend}=e;
 const red=0x9c3437,color=0xede3c9;
 apron(1307.617,1330.339,9.547,31.067,0xd5c9b9,'concrete',.127);
 h.level(1319.24,11.541,()=>{
  at(1319.241,11.482,PI+.033);
  mass(15.639,16.533,6.87,color,e.lap);
  d.hip(0,0,15.639,16.533,6.843,1.241);
  const west=h.xyz(7.82,0,-8.269);
  for(const [x,z,a,w] of [[1319.241,11.482,PI+.033,15.639],[west[0],west[2],-PI/2+.033,16.533]]){
   at(x,z,a);
   box(0,-.124,.03,w+.065,.672,.169,0xd3cbbb);
   for(const u of [-5.671,-2.864,.074,2.987,5.807]){
    box(u,4.431,.032,1.883,1.589,.118,red);
    for(const i of [-.436,.436])e.rearSash(u+i,4.575,.716,1.314,ivory,.092,1,2);
    if(u===.074)continue;
    wall(u,.673,.073,2.446,1.867,0x647575,'lite');
    for(const i of [-1.212,0,1.212])wall(u+i,.635,.087,.072,2.028,ivory);
    box(u,.614,.07,2.577,.106,.19,ivory);
   }
   const p=h.xyz(.058,0,.17);
   h.level(p[0],p[2],()=>e.door(.058,.198,.098,1.445,2.326,red,'lite',.816));
   for(const s of [-1,1])e.light(.058+s*1.04,2.08,.12,iron);
   box(0,2.627,.382,w+1.517,.16,.962,red);
   h.awning(0,2.499,w+1.544,'',red,'',.916);
   box(0,3.461,.049,w+.082,.731,.126,color);
   legend('RE/MAX  OF  PRINCETON',0,3.553,.131,7.286,.559,null,'#262b2b','bold','Arial');
  }
 });
 h.at();
}
