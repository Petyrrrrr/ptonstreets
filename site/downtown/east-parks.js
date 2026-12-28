// The open spaces east of Moore Street. Park boundaries and the path
// between the two ends of Spruce Street follow OpenStreetMap. See the
// municipal park descriptions and dated planting guide in NASSAU-EAST.md.
import {ivory} from './east-houses.js';
const {PI,hypot,sin,cos}=Math;
const steel=0x45534a,green=0x3d6c52,mulch=0xbd9864,timber=0xa17c51;

// One metre repeats of diamond wire. Reuse the same material on other
// chain-link fences, with the post color as the vertex tint.
export function wireMesh(h){
 return h.canvas('Fence mesh',256,256,g=>{
  g.lineWidth=2.87;
  g.strokeStyle='#c7c9c7';
  g.beginPath();
  for(let j=-256;j<512;j+=32){
   g.moveTo(j,0);g.lineTo(j+256,256);
   g.moveTo(j,0);g.lineTo(j-256,256);
  }
  g.stroke();
 },'leaf');
}

export function eastParks(h,e){
 pinePark(h,e);
 sigmund(h,e);
 quarry(h,e);
 potts(h,e);
 h.at();
}

// Miter the corners of the paved path. The supported walking area sits
// inside the paving, with overlapping patches across the joins.
function path(h,e,points,tint,k,width=2.35){
 const m=width/2,dirs=[],corners=[];
 for(let j=1;j<points.length;j++){
  const [x,z]=points[j-1],[u,v]=points[j],l=hypot(u-x,v-z);
  dirs.push([(z-v)/l,(u-x)/l]);
  const n=Math.ceil(l/.724);
  for(let i=0;i<=n;i++){
   const a=x+(u-x)*i/n,b=z+(v-z)*i/n,r=.654;
   h.walks?.push([a-r,b-r,a+r,b+r]);
  }
 }
 h.at();
 for(let j=0;j<points.length;j++){
  const [x,z]=points[j],a=dirs[j-1]||dirs[0],b=dirs[j]||dirs.at(-1);
  const t=m/(1+a[0]*b[0]+a[1]*b[1]);
  const dx=t*(a[0]+b[0]),dz=t*(a[1]+b[1]);
  corners.push([[x+dx,.134,z+dz],[x-dx,.134,z-dz]]);
  if(j){
   const [l,r]=corners[j-1],[u,v]=corners[j];
   e.face(l,u,v,r,tint,k,hypot(x-points[j-1][0],z-points[j-1][1])/1.836,width/1.836);
  }
 }
}

export function fence(h,points,height=1.289){
 const {at,wall}=h;
 for(let j=1;j<points.length;j++){
  const [x,z]=points[j-1],[u,v]=points[j],l=hypot(u-x,v-z);
  const n=Math.ceil(l/2.454);
  at(x,z,Math.atan2(z-v,u-x));
  const m=Math.ceil(n/2);
  for(let i=0;i<m;i++){
   const center=l*(i+.5)/m;
   wall(center,.081,0,l/m,height,0x617862,'Fence mesh',l/m,height);
   for(const y of [.201,height-.091])wall(center,y,.012,l/m,.06,steel);
  }
  for(let i=0;i<=n;i++)wall(l*i/n,.051,.021,.091,height+.119,steel);
 }
 h.at();
}

function picnic(h,e,x,z,angle,color=timber){
 const {at,box}=h;
 at(x,z,angle);
 box(0,.771,0,2.103,.084,.779,color);
 for(const s of [-1,1]){
  box(0,.47,s*.712,2.05,.071,.279,color);
  box(s*.643,.394,0,.069,.088,1.6,steel);
  for(const q of [-1,1]){
   const u=s*.642;
   e.face([u,-.126,q*.794],[u,-.126,q*.879],[u,.765,q*.347],[u,.765,q*.263],steel);
  }
 }
}

function sandbox(h,x,z,w,d){
 const {box,floor}=h;
 h.at(x,z);
 floor(0,.159,0,w,d,0xead19b,'concrete',2.313,1.849);
 for(const s of [-1,1]){
  box(s*w/2,.093,0,.204,.247,d+.166,timber);
  box(0,.093,s*d/2,w-.067,.247,.205,timber);
 }
}

function swings(h,e,x,z,angle,color){
 const {at,box}=h;
 at(x,z,angle);
 box(0,2.591,0,6.082,.113,.116,color);
 for(const s of [-1,1]){
  for(const sign of [-1,1]){
   const u=s*2.925;
   e.face([u,.114,sign*1.196],[u,.114,sign*1.302],[u,2.667,sign*.054],[u,2.667,0],color);
   e.face([u-.057,.114,sign*1.247],[u+.057,.114,sign*1.247],[u+.057,2.665,sign*.028],[u-.057,2.665,sign*.028],color);
  }
 }
 for(let j=-1;j<=1;j++){
  const u=j*1.728;
  box(u,.546,0,.582,.081,.312,0x353738);
  box(u,.629,-.143,.576,.174,.067,0x353738);
  for(const s of [-1,1])e.face([u+s*.274,.566,0],[u+s*.299,.566,0],[u+s*.487,2.646,0],[u+s*.461,2.646,0],steel);
 }
}

// The play spaces differ in equipment colors and dimensions. Slides,
// sand and swings are modeled as context visible from the public routes.
function playStructure(h,e,x,z,a,quarry=false){
 const {at,box,wall}=h;
 const {face}=e;
 const frame=quarry?0x317eb5:0x365e47,plastic=quarry?0x8cb345:0xe3c58d;
 at(x,z,a);
 const y=quarry?1.947:1.637;
 for(const q of [-1,1]){
  const u=q*1.468;
  box(u,y-.182,0,1.881,.155,1.82,frame);
  for(const s of [-1,1])for(const side of [-1,1])box(u+s*.825,.113,side*.824,.102,y+1.553,.113,frame);
  box(u,y+1.061,.796,1.714,.073,.062,frame);
  wall(u,y,.797,1.638,1.036,plastic,'Garden railings',.804,1);
  box(u,y+1.534,0,1.827,.086,1.838,plastic);
  for(const s of [-1,1]){
   face([u-.998,y+1.554,s*.992],[u+.998,y+1.554,s*.992],[u,y+2.187,0],[u,y+2.187,0],plastic);
   face([u+s*.998,y+1.554,-.992],[u+s*.998,y+1.554,.992],[u,y+2.187,0],[u,y+2.187,0],plastic);
  }
 }
 box(0,y-.147,0,1.277,.126,1.092,frame);
 for(const s of [-1,1]){
  wall(0,y-.003,s*.518,1.135,1.019,frame,'Garden railings',.571,1);
  box(0,y+.997,s*.518,1.173,.067,.067,frame);
 }
 // Short straight slide and the longer curving chute.
 const ramp=(i,s,dy=0)=>{
  const t=i/9;
  return [-2.295-t*3.229,y-.104-(y-.477)*(t*t*(3-2*t))+dy,s*.454];
 };
 const spiral=(i,s,dy=0)=>{
  const t=i/18,theta=-PI*.061+t*PI*1.535,r=1.386+s*.422;
  return [2.625+sin(theta)*r,y-.089-(y-.438)*t+dy,-1.398+cos(theta)*r];
 };
 for(const [curve,n] of [[ramp,9],[spiral,18]])for(let i=0;i<n;i++){
  face(curve(i,-1),curve(i,1),curve(i+1,1),curve(i+1,-1),plastic);
  for(const s of [-1,1])face(curve(i,s),curve(i+1,s),curve(i+1,s,.216),curve(i,s,.217),plastic);
 }
 for(const [curve,i] of [[ramp,5],[ramp,8],[spiral,5],[spiral,10],[spiral,15]]){
  const [u,v,w]=curve(i,0);
  box(u,.069,w,.117,v-.046,.118,frame);
 }
 for(let i=0;i<8;i++)box(-1.479,.136+(y-.248)*i/7,-2.917+.283*i,1.057,.101,.299,frame);
 for(const s of [-1,1]){
  const u=-1.479+s*.48;
  face([u,.077,-3.013],[u,.214,-3.013],[u,y-.089,-.783],[u,y-.252,-.783],frame);
  face([u,.916,-2.914],[u,1.019,-2.914],[u,y+.917,-.875],[u,y+.819,-.875],frame);
  box(u,.121,-2.879,.061,.84,.064,frame);
  box(u,y-.253,-.954,.067,1.161,.073,frame);
 }
}

function pinePark(h,e){
 const {at,streetAsset}=h;
 at();
 // David Bradford Park, OSM 128817019. The short lawn is visible over
 // the sidewalk. A low table and a bench keep the scale of the small lot.
 e.face([828.61,.074,-168.51],[845.08,.074,-166.87],[846.05,.074,-182.05],[829.55,.074,-183.73],0xedf0d7,'grass',3.258,3.036);
 fence(h,[[828.631,-168.676],[844.902,-167.182],[845.603,-181.821],[829.773,-183.373]]);
 e.apron(830.633,835.433,-178.087,-174.248,0xc9b9a1,'concrete',.114);
 streetAsset('bench',833.828,-176.44,-PI/2,.61);
 picnic(h,e,837.469,-171.718,.043);
 h.at();
}

function sigmund(h,e){
 const {at,floor,box,pole,plant,streetAsset}=h;
 const {face}=e;
 at();
 // OSM 351959636. A narrow garden extends east along Hamilton, with
 // the fenced play area widening on the Chestnut side of the park.
 face([719.644,.061,-333.391],[772.467,.061,-332.757],[773.896,.061,-349.958],[723.11,.061,-359.14],0xecf2db,'grass',10.621,4.873);
 face([732.344,.063,-319.126],[770.993,.063,-318.713],[772.534,.063,-332.731],[734.207,.063,-333.272],0xeef2da,'grass',7.712,2.826);
 face([772.808,.072,-341.126],[835.942,.072,-342.53],[835.727,.072,-348.84],[774.024,.072,-349.881],0xeff2dd,'grass',12.587,1.366);
 path(h,e,[[719.059,-358.977],[738.393,-355.179],[755.907,-350.551],[773.35,-346.112],[829.261,-345.535],[829.296,-352.357]],0xc18d6e,'masonry');
 fence(h,[[722.946,-348.911],[723.943,-355.981],[745.212,-351.473],[767.523,-345.623],[771.544,-343.011],[770.368,-319.463],
  [733.116,-319.86],[734.626,-331.592],[720.485,-333.704],[722.676,-346.442]]);
 // Two raised garden beds and dogwoods flank the long brick path.
 for(const [l,r,z] of [[781.621,795.242,-348.997],[800.791,819.412,-348.197]]){
  at((l+r)/2,z);
  box(0,.041,0,r-l,.361,1.989,0xb99171,'masonry',1.432);
  floor(0,.411,0,r-l-.214,1.708,0x856649);
  for(let j=0;j<r-l-1;j+=1.172){
   const x=l+.66+j;
   plant(x,z+.152*sin(j*2.617),.684,.577,j%4<1?0xaecc8c:0x6f924a,5);
  }
 }
 for(const [x,z,y] of [[777.344,-348.741,5.647],[797.568,-348.611,5.496],[822.558,-348.031,5.082]])h.tree(x,z,y,.527);
 at();
 e.apron(731.052,761.461,-344.212,-333.691,mulch,'concrete',.098);
 e.apron(739.338,768.57,-333.698,-323.493,mulch,'concrete',.099);
 for(const [x,z,w] of [[746.222,-344.218,30.511],[746.222,-333.691,30.511],[753.971,-323.509,29.259]])box(x,.072,z,w,.145,.163,timber);
 // The drinking fountain is mapped independently, west of the play area.
 pole(728.45,.102,-338.97,.14,.88,0x486859,.147,7);
 pole(728.45,.949,-338.97,.272,.118,0x9bafac,.244,8);
 streetAsset('bench',727.598,-349.313,.379,.61);
 streetAsset('bench',738.822,-347.849,.14,.61);
 picnic(h,e,726.657,-341.412,.08,green);
 picnic(h,e,766.152,-339.937,.232,0x995541);
 sandbox(h,735.729,-339.052,5.534,4.871);
 swings(h,e,753.396,-328.496,.15,green);
 playStructure(h,e,752.063,-339.431,.018);
 // Wooden posts and the second set of overhead rungs face the swings.
 at(763.061,-333.887,.163);
 for(const s of [-1,1]){
  for(const u of [-2.071,2.071])box(u,.096,s*.56,.145,2.242,.153,timber);
  box(0,2.218,s*.563,4.349,.149,.179,timber);
 }
 for(let j=-5;j<=5;j++)box(j*.404,2.233,0,.053,.058,1.116,green);
 at();
}

function quarry(h,e){
 const {at,streetAsset}=h;
 const {face}=e;
 at();
 // Maggie's Playground (OSM node 1422507876) is just south of Spruce.
 // The larger lawn runs on from the playground toward the old quarry.
 face([1067.653,.059,-183.377],[1145.882,.059,-175.219],[1152.821,.059,-246.088],[1062.976,.059,-246.956],0xe7efd2,'grass',16.641,14.17);
 face([1062.802,.061,-246.934],[1091.026,.061,-246.621],[1088.356,.061,-260.459],[1062.647,.061,-260.532],0xe9efd2,'grass',5.261,2.66);
 face([1090.835,.063,-246.611],[1164.501,.063,-246.046],[1164.688,.063,-259.472],[1109.156,.063,-250.431],0xe4edcc,'grass',12.264,1.866);
 path(h,e,[[1102.111,-254.451],[1108.22,-252.94],[1115.84,-253.76],[1120.51,-256.88],[1177.904,-264.869]],0xc7bdae,'concrete',2.471);
 e.apron(1065.748,1088.667,-259.621,-241.079,mulch,'concrete',.101);
 fence(h,[[1074.292,-259.934],[1064.471,-259.934],[1064.471,-240.617],[1090.33,-240.617],[1090.174,-259.971],[1076.678,-259.936]],1.326);
 // A dark stone wall returns along the western boundary of the play area.
 for(let j=0;j<2;j++){
  h.box(1066.916+4.872*j,.04,-260.091,4.897,.672,.471,0x726f65,'Coursed granite',2.761);
  h.box(1066.916+4.872*j,.696,-260.091,4.899,.119,.523,0x8f8b81);
 }
 for(let j=0;j<4;j++)h.box(1064.41,.057,-257.679+4.818*j,.459,.702,4.837,0x736e65,'Coursed granite',2.687);
 swings(h,e,1069.644,-245.926,.247,0x357497);
 playStructure(h,e,1079.46,-253.471,-.135,true);
 sandbox(h,1085.791,-245.703,4.463,3.918);
 streetAsset('bench',1070.711,-257.742,.063,.62);
 streetAsset('bench',1087.103,-254.15,-PI/2,.62);
 streetAsset('bench',1101.674,-250.431,.012,.621);
 picnic(h,e,1096.439,-245.637,.131);
 picnic(h,e,1120.873,-250.017,.644);
 halfCourt(h,e,1137.817,-282.583,.057);
 at();
}

// OSM 351959080. This open space lies beyond the Harrison houses, visible
// in gaps between them. Keep it as background. The court, swings and play
// structures use the small isolated clusters in the 2015 height survey.
function potts(h,e){
 h.at();
 e.apron(1273.658,1281.045,-536.692,-525.214,mulch,'concrete',.093);
 e.apron(1284.612,1298.207,-530.661,-520.978,0xd1ab7a,'concrete',.098);
 swings(h,e,1277.168,-530.579,-1.427,green);
 playStructure(h,e,1291.634,-524.213,.122);
 picnic(h,e,1277.154,-541.549,.166);
 picnic(h,e,1302.429,-552.737,.391);
 halfCourt(h,e,1284.594,-556.446,-1.3128);
}

// The orientation within each clearing and the markings are estimates.
function halfCourt(h,e,x,z,angle){
 const {at,floor,box,pole,wall}=h;
 const {face}=e;
 const line=0xece8db;
 at(x,z,angle);
 face([-8.216,.098,7.813],[8.216,.098,7.813],[8.216,.098,-7.813],[-8.216,.098,-7.813],0x868d7f,'asphalt',1.652,1.557);
 for(const s of [-1,1]){
  floor(s*7.495,.122,0,.069,14.011,line);
  floor(0,.122,7.031*s,15.03,.069,line);
  floor(s*2.487,.122,-4.016,.066,5.977,line);
 }
 floor(0,.123,-1.015,5.039,.064,line);
 for(const [z,r] of [[-1.015,1.81],[-5.511,6.249]])for(let j=0;j<24;j++){
  const p=(i,t)=>[(r+t)*cos(i*PI/24),.123,z+(r+t)*sin(i*PI/24)];
  face(p(j,0),p(j,.067),p(j+1,.067),p(j+1,0),line);
 }
 pole(0,.071,-7.431,.109,3.519,steel,.083,8);
 box(0,3.447,-6.613,.091,.097,1.653,steel);
 box(0,3.052,-5.814,1.803,1.116,.094,ivory);
 wall(0,3.214,-5.757,.714,.551,0x94402c);
 wall(0,3.268,-5.743,.624,.438,ivory);
 for(let i=0;i<12;i++){
  const q=(j,r)=>[r*cos(j*PI/6),3.161,-5.521+r*sin(j*PI/6)];
  face(q(i,.246),q(i,.212),q(i+1,.212),q(i+1,.246),0xbb5633);
 }
}
