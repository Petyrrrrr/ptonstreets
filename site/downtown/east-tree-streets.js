// At the eastern ends of the Tree Streets the visible front is often
// the smaller part of a building. Front elevations replace the simple
// east-lots rows where the street views resolve this distinction.
import {streetLot,ivory,slate} from './east-houses.js';
import {plaster,stone} from './east-finishes.js';
const {PI}=Math;
const black=0x303233,leaf=0x38483e,wood=0x754938;

export function eastTreeStreets(h,e,d,insert){
 sprucePair(h,e,d,insert);
 spruce106(h,e,d,insert);
 linden15(h,e,d,insert);
 harrison40(h,e,d,insert);
 hawthornePair(h,e,d,insert);
 h.at();
}

// 102–104 Spruce. From the center drive the two gable tops sit only a
// little above the shallow main roof. The round arch is on the east side.
function sprucePair(h,e,d,insert){
 const {box,wall}=h;
 const {mass,gable,sash,arc}=e;
 const {move,strip,lights,bed,sides}=streetLot(h,e,insert,865.68,-279.74,.0212,6.165,.04415);
 const buff=0xebd9a7,cream=0xf2eada;
 mass(14.337,12.624,6.665,buff,plaster,3.366);
 box(0,-.097,-6.643,14.218,3.547,11.807,buff,plaster);
 // Keep the right entrance recessed behind two short returns.
 for(const [l,r] of [[-7.154,.192],[2.169,7.157]]){
  box((l+r)/2,-.132,-.409,r-l,3.598,.829,buff,plaster);
  box((l+r)/2,-.071,-.439,r-l,.699,.997,0xc5b9a1,stone,2.29);
 }
 d.hip(0,-.196,14.287,12.441,6.648,1.513);
 gable(4.236,.068,5.641,11.877,6.591,1.366,buff,plaster,0x625c56,cream,.163);
 gable(-2.723,.053,5.152,7.116,6.619,1.273,buff,plaster,0x625c56,cream,.144);
 for(const x of [-5.678,-2.732,.159])lights(x,4.299,1.149,1.741,1);
 // The tall paired opening is crowned by a half-round fan.
 for(const s of [-1,1])sash(4.236+s*.499,4.085,.877,1.611,cream,.054,2,2);
 arc(4.236,5.72,.123,.922,.108,cream,0x657b82,16);
 box(4.236,3.954,.142,2.206,.137,.258,cream);
 for(let j=0;j<4;j++)lights(4.236+(j-1.5)*.679,1.042,.667,1.793,3,0,.096);
 box(4.236,.889,.057,2.923,.157,.396,cream);
 box(4.236,2.849,.063,2.946,.127,.313,cream);
 d.entry(1.164,.763,{z:-.647,leaf:0x424340,w:1.171,lights:.203,glass:true});
 e.light(2.04,2.42,-.56);
 d.stoop(1.164,.76,1.884,.372,4,-.019,0xc4b7a4,.281);
 box(1.164,.113,-.407,1.971,.653,.881,0xcbbea6);
 strip(1.164,1.589,1.398);
 // The second entrance is sheltered by the return of the shallow porch.
 for(const u of [-5.493,-1.061])lights(u,1.243,1.23,1.656,0);
 d.entry(-3.238,.766,{w:1.056,leaf:leaf,glass:true});
 e.light(-2.42,2.42,.11);
 box(-3.994,.047,.863,7.598,.669,1.846,0xc9bea7,stone,2.04);
 d.porch(-7.88,-.236,.764,2.684,1.807,[-7.697,-5.857,-4.337,-2.16,-.413],[-4.31,-2.153],cream);
 d.hip(-4.059,1.811,7.51,3.719,3.581,.637);
 d.stoop(-3.238,.762,1.945,.126,4,1.783,0xcabdaa,.282);
 strip(-3.238,1.455,2.978);
 move(-7.136,-2.48,-PI/2);
 box(0,.073,.374,5.245,.649,.799,0xc7bba4,stone);
 d.porch(-2.593,2.622,.766,2.682,.762,[-2.481,-.127,2.487],null,cream);
 bed(2.498,6.575,1.068,5,.606);
 sides(0,0,14.34,12.624,[1.211,4.294],3);
 // The shared drive stops just before the wider rear wing.
 strip(10.419,3.565,-10.119,true);
}

// 106 Spruce. The enclosed porch and the wider low rear addition had
// previously hidden the high, narrow front gable when read as one block.
function spruce106(h,e,d,insert){
 const {box}=h;
 const {mass,gable,lap,hedge}=e;
 const paint=0xd9c7a9,roof=0x625c55;
 const {move,strip,lights,sides}=streetLot(h,e,insert,882.808,-277.34,-.0049,4.156,.01778);
 move(0,-2.188);
 mass(6.773,12.118,6.451,paint,lap);
 gable(0,.015,6.773,12.118,6.434,2.451,paint,lap,roof,ivory,.203);
 for(const x of [-1.391,1.373])lights(x,4.37,1.051,1.572,5);
 lights(.02,6.759,.751,.978,2);
 sides(0,-2.188,6.773,12.118,[1.194,4.37],3);
 move(.193,-13.239);
 mass(11.428,6.829,4.073,paint,lap);
 e.pitched(0,-.016,11.428,6.829,4.057,1.614,paint,lap,roof);
 sides(.193,-13.239,11.428,6.829,[1.222],2);
 move();
 mass(6.733,2.288,3.108,paint,lap);
 box(0,-.128,-1.074,6.82,.823,2.279,0xc0b6a7,stone,2.312);
 d.hip(0,.037,6.867,4.441,3.129,.882,roof);
 lights(-2.086,1.106,1.089,1.694,5);
 lights(.048,1.106,1.089,1.694,5);
 d.entry(2.131,.698,{w:.998,leaf:0x48524c,glass:true});
 e.light(1.36,2.38,.11);
 d.stoop(2.131,.696,1.639,.758,3,0,0xd0c4b1,.284);
 strip(2.131,1.283,1.554);
 for(const s of [-1,1]){
  move(s*3.368,-1.121,s*PI/2);
  lights(0,1.122,.953,1.629,5);
 }
 hedge(879.671,883.978,-273.953,.932,.768);
 hedge(885.928,887.667,-273.774,.884,.753);
}

// 15 Linden. The high ridge follows the northern part of the outline.
// A lower flat wing turns along the southern and rear edges.
function linden15(h,e,d,insert){
 const {box,pole}=h;
 const {mass,gable,lap,balusters}=e;
 const {move,strip,lights,sides,bed}=streetLot(h,e,insert,969.15,-62.88,-1.7048,6.742,-.04527);
 const paint=0xd3d5d3,gray=0x565859;
 move(-2.093,0);
 mass(8.423,12.223,7.258,paint,lap);
 gable(0,.019,8.423,12.223,7.241,3.636,paint,lap,gray);
 d.skirt(8.423,12.223,.886,7.213);
 lights(-2.428,5.153,1.162,1.61,1,black);
 lights(.696,5.153,1.162,1.61,6,black);
 lights(.664,1.592,1.153,1.871,6,black);
 lights(.013,7.806,.977,1.27,2);
 d.entry(-3.282,.978,{leaf:0x485048,glass:true,w:1.086,lights:.138});
 e.light(-2.36,2.62,.11);
 sides(-2.093,0,8.423,12.223,[1.536,5.058],3);
 move(4.031,-.374);
 mass(3.913,11.795,3.798,paint,lap);
 box(0,3.662,-5.818,4.092,.195,11.899,ivory);
 box(0,3.817,-5.818,4.125,.117,11.92,gray);
 lights(-.712,1.352,1.114,1.636,1);
 lights(.729,1.352,1.114,1.636,1);
 sides(4.031,-.374,3.913,11.795,[1.413],3);
 move(-.029,-12.08);
 mass(11.928,3.949,3.781,paint,lap);
 box(0,3.742,-2.013,12.063,.172,4.055,gray);
 sides(-.029,-12.08,11.928,3.949,[1.369],1);
 // Round white supports, dark handrails and five risers to a left door.
 move();
 box(-2.797,.02,1.161,7.023,.953,2.494,0xc4b7a6,stone,2.176);
 box(-2.797,.891,1.182,7.112,.137,2.495,wood);
 d.hip(-2.797,2.432,7.096,4.94,3.711,.837,0x555556);
 for(const x of [-6.198,-4.221,.477]){
  pole(x,.981,2.359,.157,2.641,ivory,.137,9);
  for(const y of [1.014,3.463])box(x,y,2.361,.417,.173,.414,ivory);
 }
 balusters(-4.24,.506,1.014,2.372,wood,.815);
 for(const u of [-6.189,.479]){
  move(u,1.171,PI/2);
  balusters(-1.173,1.174,1.017,0,wood,.828);
 }
 move();
 d.stoop(-5.216,1.013,1.922,.117,5,2.379,0xb7a596,.283);
 strip(-5.216,1.477,3.862);
 strip(7.519,2.861,-13.377,true);
 bed(-3.88,.837,3.119,5,.629);
 e.gardenTree(963.831,-66.31,15.054,1.069,0x84945a);
}

// 40–42 North Harrison. Both halves of the long ridge show through a
// dense pair of trees. Keep the dormer distinct from the north wing.
function harrison40(h,e,d,insert){
 const {mass,lap}=e;
 const {move,point,strip,lights,sides,bed}=streetLot(h,e,insert,1239.89,-156.19,1.7972,17.234,.0185);
 const wall=0xdcd8cf;
 h.level(...point(-.081,1.749),()=>{
  mass(12.558,13.471,7.16,wall,lap);
  e.pitched(0,0,12.558,13.471,7.133,3.628,wall,lap,slate);
  e.dormer(-1.382,-1.329,7.677,1.596,1.54,.649,ivory);
  d.skirt(12.558,13.471,.624,7.017);
  for(const x of [-4.86,-2.429,0,2.429,4.86]){
   lights(x,4.378,1.094,1.681,0,black);
   if(x===0||Math.abs(x)>3)lights(x,1.147,1.114,1.706,6,black);
   else d.entry(x,.665,{w:1.035,leaf:0x434443,glass:true});
  }
  // The two entrances share a sill on a lawn that slopes across the
  // front. The northern stoop has one extra riser and a lower first step.
  d.stoop(-2.429,.668,1.681,.872,2,0,0xe2dace,.302,.299);
  d.stoop(2.429,.668,1.681,.872,4,0,0xe2dace,.302,-.047);
 });
 strip(-2.429,1.169,1.419);
 strip(2.429,1.169,2.013);
 bed(-6.119,-3.661,.92,3,.638);
 bed(-1.187,1.187,1.031,3,.747);
 bed(3.594,6.056,1.018,3,.713);
 h.level(...point(-.081,1.749),()=>{
  sides(0,0,12.558,13.471,[1.239,4.437],4);
  move(8.428,-3.153);
  mass(4.592,10.311,7.263,wall,lap);
  e.pitched(0,0,4.592,10.311,7.247,2.811,wall,lap,slate);
  for(const x of [-1.084,1.084])for(const y of [1.282,4.484])lights(x,y,1.149,1.647,1);
  sides(8.428,-3.153,4.592,10.311,[1.262,4.433],3);
 });
 strip(-8.716,3.117,-13.409,true);
 strip(12.743,3.158,-14.484,true);
 // The tall trees on the lawn screen much of this elevation from the road.
 e.gardenTree(1250.402,-153.061,14.903,1.19);
 e.gardenTree(1247.752,-168.482,13.336,1.214);
 for(const [x,z] of [[1250.402,-153.061],[1247.752,-168.482]]){
  const s=x>1249?-1:1;
  for(const [u,v] of [[.93,4.293],[-.544,1.98]]){
   h.quad([x-.113,3.161,z],[x+.113,3.161,z],[x+u*s+.067,5.502,z+v*s],
    [x+u*s-.067,5.502,z+v*s],0x514438);
  }
  h.plant(x+.588*s,z+2.866*s,5.571,2.762,0x869853,9);
  h.plant(x+.891*s,z+4.292*s,5.261,2.044,0x94a764,9);
  h.plant(x-.483*s,z+1.973*s,4.461,2.263,0x70874f,9);
 }
}

// The awnings are visible in the older Hawthorne view. Their stripes and
// lengths are estimates. Use one continuous roof for a plain yellow awning.
function cloth(e,x,y,z,w,striped=false){
 const n=striped?13:1;
 const color=striped?0x384849:0xe9bc5e;
 const edge=i=>x-w*.5+w*i/n;
 const at=(u,v)=>[u,y-v*.691,z+v];
 for(let j=0;j<n;j++){
  const a=edge(j),b=edge(j+1),tint=striped&&j%2?0xede3cf:color;
  e.face(at(a,.017),at(b,.017),at(b,.817),at(a,.817),tint);
  e.face(at(a,.817),at(b,.817),[b,y-.755,z+.817],[a,y-.755,z+.817],tint);
 }
 for(const u of [edge(0),edge(n)]){
  e.face(at(u,.017),at(u,.817),[u,y-.735,z+.817],[u,y-.684,z+.017],color);
 }
}

function hawthornePair(h,e,d,insert){
 const {box}=h;
 const {mass,lap,balusters,face}=e;
 {
  // 246. A low rear wing accounts for much of the outline. The upper
  // hip sits above the street end, with a small dormer facing Hawthorne.
  const {move,strip,lights,bed,sides}=streetLot(h,e,insert,1051.045,-460.68,-.046,11.083,.01912);
  const tan=0xdac8a6,roof=0x5a5651;
  mass(8.496,9.343,6.985,tan,lap);
  d.skirt(8.496,9.343,.847,6.786);
  d.hip(0,0,8.496,9.343,6.94,2.494,roof);
  e.dormer(0,-.935,7.302,1.764,1.067,.549,tan);
  for(const x of [-2.571,0,2.571]){
   lights(x,4.323,1.231,1.642,0);
   if(x){
    lights(x,1.365,1.275,1.769,5);
    cloth(e,x,6.149,.046,1.765);
   }
  }
  d.entry(0,.919,{w:1.101,leaf:wood,glass:true,lights:.271});
  for(const s of [-1,1])e.light(s*1.04,2.58,.11);
  box(0,.014,1.117,8.484,.831,2.273,0xc7bba5,stone,1.897);
  d.porch(-4.26,4.26,.914,2.577,2.254,[-4.113,-1.166,1.166,4.113],[-1.144,1.144],ivory,true);
  d.hip(0,2.318,8.484,4.484,3.608,.697,roof);
  d.stoop(0,.91,2.079,.207,5,2.187);
  // Short staff and flag on the west post.
  face([-4.161,2.367,2.197],[-4.089,2.367,2.197],[-4.183,3.805,3.999],[-4.248,3.805,3.999],ivory);
  for(let i=0;i<13;i++){
   const y=3.763-i*.06;
   face([-4.21,y,3.983],[-3.167,y-.235,3.633],[-3.167,y-.298,3.633],[-4.21,y-.063,3.983],i%2?ivory:0xb05148);
  }
  face([-4.211,3.76,3.997],[-3.724,3.651,3.833],[-3.724,3.233,3.833],[-4.211,3.344,3.997],0x354969);
  strip(0,1.552,3.715);
  strip(6.664,3.193,-14.744,true);
  bed(-4.039,-1.364,3.138,4,.586);
  bed(1.254,4.016,3.147,4,.638);
  sides(0,0,8.496,9.343,[1.312,4.261],3);
  move(-.263,-9.211);
  mass(7.975,6.864,3.592,tan,lap);
  e.gable(0,.083,7.975,6.864,3.574,1.002,tan,lap,roof);
  sides(-.263,-9.211,7.975,6.864,[1.176],2);
 }
 {
  // 248. The posts are red brick piers below a light upper section.
  const {strip,lights,bed,sides}=streetLot(h,e,insert,1065.875,-458.175,-.033,9.552,.03213);
  const gray=0xd4d9d6,brick=0xeab69d;
  mass(9.774,10.175,7.078,gray,lap);
  d.skirt(9.774,10.175,.845,6.875);
  d.hip(0,0,9.774,10.175,7.04,2.799,slate);
  for(const x of [-2.274,2.274]){
   for(const u of [x-.596,x+.596]){
    lights(u,4.41,1.117,1.642,1);
    lights(u,1.298,1.117,1.841,1);
   }
   cloth(e,x,6.214,.046,2.794,true);
  }
  d.entry(.035,.847,{leaf:leaf,w:1.054,lights:.213,glass:true});
  box(0,.043,1.007,9.858,.771,2.09,brick,'redbrick',1.912);
  box(0,.793,1.049,9.914,.103,2.173,ivory);
  for(const x of [-4.664,-1.229,1.229,4.664]){
   box(x,.805,1.872,.477,1.017,.494,brick,'redbrick',1.938);
   box(x,1.778,1.872,.557,.136,.571,ivory);
   e.post(x,1.89,1.872,1.614,ivory,.211,false);
  }
  for(const s of [-1,1])balusters(s<0?-4.531:1.399,s<0?-1.399:4.531,.88,1.852,ivory,.827);
  d.hip(0,2.112,9.921,4.168,3.568,.723,0x535754);
  d.stoop(.035,.874,2.194,.233,4,2.102);
  strip(.035,1.623,3.489);
  bed(-4.632,-1.342,2.851,4,.656);
  bed(1.362,4.723,2.804,4,.657);
  sides(0,0,9.774,10.175,[1.289,4.403],3);
 }
}
