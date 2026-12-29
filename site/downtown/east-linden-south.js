// Deep south-side setbacks across from Linden. The front of 287 is best
// seen obliquely from 283. See the parcel and roof notes in NASSAU-EAST.
import {anchor,ivory,slate} from './east-houses.js';
import {palisade} from './east-palisade.js';
import {tiles} from './east-finishes.js';

const {PI}=Math;
const shade=0x343d3c,glass=0x687478;

function house277(h,e,d,insert){
 const {box}=h;
 const {mass,gable,lap,face,rearSash}=e;
 const {skirt,entry,porch,stoop}=d;
 const {move}=anchor(h,970.1,28.28,-3.1365);
 const paint=0xe2dfd2,cover=0x5d5956;
 // OSM 489340745. An elevated flat area near 12 m, small peaks on
 // both ends and an asymmetric low roof above the stone steps.
 mass(11.754,13.978,7.531,paint,lap);
 skirt(11.754,13.978,.735,7.414,ivory);
 box(0,7.292,-6.996,12.084,.257,14.273,ivory);
 const low=7.515,top=12.031;
 const caps=[[-1.941,top,-3.912],[2.084,top,-3.912],[2.084,top,-9.577],[-1.941,top,-9.577]];
 const edge=[[-6.107,low,.199],[6.107,low,.199],[6.107,low,-14.166],[-6.107,low,-14.166]];
 for(let i=0;i<4;i++){
  const j=(i+1)%4;
  face(edge[i],edge[j],caps[j],caps[i],cover,tiles,i%2?4.093:3.457,3.002);
 }
 face(...caps,cover,tiles,1.12,2.873);
 const g=-1.596;
 gable(g,.206,5.947,4.673,7.526,4.053,paint,lap,cover,ivory,.142);
 box(g,7.258,.164,6.056,.395,.281,ivory);
 for(const s of [-1,1])rearSash(g+s*.569,8.177,.879,1.263,ivory,.24,2,3,glass);
 gable(3.541,.029,3.414,3.492,7.548,2.645,paint,lap,cover,ivory,.154);
 rearSash(3.538,7.904,.869,1.257,ivory,.056,2,3,glass);
 move(0,-13.965,PI);
 for(const x of [-3.172,2.923]){
  gable(x,.05,2.974,3.733,7.563,2.686,paint,lap,cover,ivory,.145);
  insert(3,x,7.882,.128,.958,1.243);
 }
 move();
 for(const x of [-3.953,-1.591,.897,3.568]){
  rearSash(x,4.619,1.123,1.856,ivory,.037,2,3,glass,shade);
  if(x<2)rearSash(x,1.345,1.144,1.862,ivory,.038,2,3,glass,shade);
 }
 entry(4.186,.872,{w:1.103,lights:.272,glass:true,leaf:0x4c493f});
 for(const s of [-1,1])e.light(4.186+s*1.04,2.54,.11);
 box(3.271,-.148,1.496,5.001,.916,3.064,0xc8bcac,'concrete',1.793);
 porch(.757,5.806,.885,3.081,3.037,[.887,3.121,5.258,5.697],[3.121,5.258],ivory,false);
 stoop(4.186,.875,2.135,.265,4,3.032,0xb3aa96);
 for(const s of [-1,1]){
  move(s*5.877,-6.989,s*PI/2);
  for(let j=0;j<4;j++)for(const y of [1.389,4.667])insert(j%4,(j-1.5)*3.112,y,.052,1.097,1.671);
 }
}

function yard277(h,e,d){
 // Keep the drive and panel fence on the west side by the service station.
 d.path(962.182,9.55,962.435,44.72,2.797,0xb3ac9e,'asphalt',.114);
 d.path(964.887,9.555,965.932,23.909,1.384,0xcdc6b8,'concrete',.13);
 palisade(h,e,[[960.228,11.329],[960.633,38.727]],{height:1.695,color:0xd5b79c});
 h.at();
 const bed=0x839565;
 e.face([966.873,.117,18.112],[971.466,.117,16.361],[973.001,.117,21.388],[967.394,.117,22.212],
  bed,'Clipped hedge',3.293,3.612);
 e.gardenTree(969.351,19.925,10.446,.988,0x748e56);
 e.gardenTree(979.728,12.589,16.909,.889,0x769158);
}

function yard287(h,e,d){
 // A low timber fence screens the west half as seen from Nassau.
 e.pickets(1003.084,1010.817,10.54,.107,1.033,0x62594d);
 // Gravel apron. The entrance and edges under the trees are estimates.
 h.at();
 const gravel=0xbcb3a3;
 e.face([1011.664,.116,9.547],[1015.096,.116,9.548],[1014.901,.116,17.46],[1009.677,.116,17.46],
  gravel,'concrete',2.684,5.242);
 e.face([1003.762,.116,17.46],[1014.901,.116,17.46],[1015.574,.116,25.146],[1002.086,.116,25.146],
  gravel,'concrete',7.391,5.237);
 d.path(1009.989,24.673,1010.938,26.376,1.37,0xd2cbbf,'concrete',.13);
}

function house287(h,e,d,insert){
 // OSM 489340743 has one rectangular footprint. Follow the stepped
 // street edge common to the 287A and 287B parcel outlines instead.
 const {mass,lap,rearSash,sash}=e;
 const {box}=h;
 const {move}=anchor(h,1009.147,27.903,-3.122);
 const paint=0xdddfd9,cover=0x5f6060,trim=0xf1eee6;
 const main=6.899,front=6.734;
 mass(front,9.093,main,paint,lap);
 d.skirt(front,9.093,.591,6.819,trim);
 e.gable(0,0,front,9.131,main,3.745,paint,lap,cover,trim,.222);
 box(0,main-.116,.081,front+.201,.176,.213,trim);
 // Center arched attic sash and two smaller flanking lights.
 sash(0,7.191,1.092,1.247,trim,.024,2,3,glass);
 e.arc(0,8.454,.056,.497,.086,trim,glass,12,1.182);
 for(const s of [-1,1]){
  rearSash(s*.997,7.193,.458,1.012,trim,.041,1,2,glass);
  rearSash(s*1.722,4.277,1.185,1.857,trim,.035,2,3,glass,shade);
 }
 sash(1.727,1.134,1.251,1.83,trim,.014,2,3,glass,shade);
 d.entry(-1.715,.627,{leaf:0x3d4943,lights:.272,glass:true});
 for(const s of [-1,1])e.light(-1.715+s*1.02,2.3,.11);
 d.stoop(-1.715,.631,1.948,.877,3,.026);
 // The ridge turns across the back of the house. Match the deeper
 // return, then let the smaller side gable project toward number 283.
 move(1.833,-4.962);
 mass(10.916,8.435,6.861,paint,lap);
 e.pitched(0,0,10.916,8.435,6.861,3.338,paint,lap,cover,trim);
 move(5.322,1.719);
 mass(4.047,7.168,6.888,paint,lap);
 d.skirt(4.047,7.168,.593,6.858,trim);
 box(0,6.755,-3.542,4.373,.161,7.426,trim);
 box(0,6.911,-3.542,4.455,.113,7.519,slate);
 d.bay(0,-.061,.537,3.874,2.913,.483,paint,trim,4);
 box(0,-.118,.197,3.83,.657,.495,0xc6bdac,'concrete',1.917);
 rearSash(0,4.118,2.651,1.999,trim,.046,4,3,glass);
 move(7.346,-2.474,PI/2);
 e.gable(0,.09,4.679,4.483,6.966,2.54,paint,lap,cover,trim,.161);
 rearSash(0,7.178,1.026,1.151,trim,.127,2,3,glass);
 for(const x of [-2.933,-.563,1.783]){
  rearSash(x,4.128,1.052,1.857,trim,.055,2,3,glass);
  rearSash(x,1.165,1.052,1.793,trim,.055,2,3,glass);
 }
 move(7.291,-9.179,PI/2);
 for(const x of [-2.428,.012,2.488])for(const y of [1.16,4.263])insert(4,x,y,.039,1.074,1.689);
 // The eastern one-storey room sits well below the attic roof.
 move(-5.238,-.526);
 mass(3.862,8.767,3.492,paint,lap);
 box(0,3.354,-4.387,4.051,.159,8.934,trim);
 e.face([-2.073,3.517,.119],[-2.073,3.517,-8.905],[1.974,4.229,-8.905],[1.974,4.229,.119],
  cover,tiles,2.713,2.137);
 for(const z of [0,-8.763]){
  const tip=[1.972,4.229,z];
  e.face([-2.032,3.493,z],[1.972,3.493,z],tip,tip,paint,lap,1.637,.287);
 }
 rearSash(0,1.127,2.139,1.438,trim,.024,4,2,glass);
 move(-7.169,-4.913,-PI/2);
 for(const x of [-2.621,0,2.649])insert(4,x,1.126,.032,1.289,1.523);
 move(-3.367,-2.518,-PI/2);
 for(const x of [-1.31,1.311])insert(3,x,4.459,.047,1.035,1.423);
}

export function eastLindenSouth(h,e,d,insert){
 h.level(965.932,23.909,()=>house277(h,e,d,insert));
 yard277(h,e,d);
 h.level(1010.938,26.376,()=>house287(h,e,d,insert));
 yard287(h,e,d);
 h.at();
}
