// Lloyd Terrace at Spruce Circle. The OpenStreetMap outlines separate
// the shorter street fronts and the long two-storey wings facing inward.
// Surveyed roof levels and estimated openings are discussed in NASSAU-EAST.
import {anchor,ivory} from './east-houses.js';
import {hedgeLeaves,tiles} from './east-finishes.js';
import {eastSpruceCircle} from './east-spruce-circle.js';

const {PI}=Math;
const clay=0xe0b298,cream=0xe4d8bd,slate=0x636462;

// The offset between 255 and 257 leaves a short hipped return in the
// long roof facing Harrison. The far end is a brick gable.
function offsetRoof(e,w,depth,y,rise){
 const a=w*.5+.23,b=depth*.5+.21,X=-a+3.682;
 const top=y+rise;
 for(const z of [-b,b]){
  e.face([-a,y,z-b+.21],[a,y,z-b+.21],[a,top,-b+.21],[X,top,-b+.21],slate,tiles,w/3.57,b/1.786);
 }
 const point=(x,z,h)=>[x,h,z-depth/2];
 const peak=point(X,0,top);
 e.face(point(-a,b,y),point(-a,-b,y),peak,peak,slate,tiles,depth/3.57,b/1.786);
 const tip=point(w/2,0,top);
 e.face(point(w/2,depth/2,y),point(w/2,-depth/2,y),tip,tip,clay,'redbrick',depth/2.6,rise/2.6);
 for(const z of [-b,b]){
  e.face(point(a,z,y-.128),point(a,0,top-.128),point(a,0,top),point(a,z,y),ivory);
 }
}

// The local origin is the middle of each block. Turn the shallow gable
// along the longer wall even when a short end faces the street.
function row(h,e,d,insert,frame,u,v,w,depth,y,rise,bays,options={}){
 const build=()=>fronts(h,e,d,insert,frame,u,v,w,depth,y,rise,bays,options);
 if(options.tall)h.level(...frame.point(u,v),build);
 else build();
}

function fronts(h,e,d,insert,frame,u,v,w,depth,y,rise,bays,options){
 const {box,wall}=h;
 const {move}=frame;
 const {hip=false,cross=false,tall=false,entry=true,paint=cream,ends=3,brickEnds=false,lower=false}=options;
 const half=depth/2;
 move(u,v+half);
 // At the Spruce Circle entrance the walk follows the short end.
 // Slice the collision spans across the long wall in that case.
 e.mass(w,depth,y,tall?clay:paint,tall?'redbrick':e.lap,0,2.6,0,options.slice);
 if(cross)e.gable(0,0,w,depth,y-.014,rise,paint,e.lap,slate);
 else if(hip==='left')offsetRoof(e,w,depth,y-.014,rise);
 else if(hip)d.hip(0,0,w,depth,y-.014,rise,slate);
 else e.pitched(0,0,w,depth,y-.014,rise,brickEnds?clay:paint,brickEnds?'redbrick':e.lap,slate,ivory);
 if(!hip||hip==='left')box(0,y-.191,-half,w+.433,.183,depth+.479,ivory);
 box(0,-.179,-half,w+.065,.399,depth+.064,0xb7ac9b,'concrete',2.219);
 const level=tall?y*.5:0;
 // The tall courtyard fronts span up to 1.6 m of relief. Keep the
 // window heads level and let the foundation rise out of the lawn.
 const sill=tall?.991:.691;
 const high=tall?1.271:Math.min(1.491,y-1.031);
 // Separate single openings and pairs. The distribution within the
 // long walls is an estimate, including the positions of entry doors.
 for(const side of [1,-1]){
  move(u,v+half*side,side===1?0:PI);
  if(!tall&&brickEnds){
   const x=w/2;
   // Rotate the plank grain for the vertical siding beside the drive.
   e.face([-x,.133,.012],[-x,y,.012],[x,y,.012],[x,.133,.012],paint,e.lap,y/2.88,w/4.59);
  }
  const pitch=w/bays;
  for(let j=0;j<bays;j++){
   const x=(j-(bays-1)*.5)*pitch;
   const door=entry&&side===1&&((bays<=4&&j===1)||(bays>4&&j%4===1));
   if(door){
    const [X,,Z]=h.xyz(x,0,.04);
    h.level(X,Z,()=>{
     insert(8+(j%3),x,.212,.047,1.028,2.033);
     box(x,-.119,.444,1.63,.334,.884,0xb6afa3,'concrete',1.642);
     box(x,2.261,.307,1.759,.102,.913,ivory);
    });
   }else if(pitch>2.77){
    for(const s of [-1,1])insert(3+(j%2),x+s*.466,sill,.045,.917,high);
    wall(x,sill-.053,.081,1.988,.077,ivory);
   }else{
    insert(3+(j%2),x,sill,.043,1.119,high);
    wall(x,sill-.053,.081,1.242,.077,ivory);
   }
   if(tall)insert(4-j%2,x,level+.546,.037,1.242,1.548);
  }
 }
 for(const side of [-1,1]){
  if(!(ends&(side<0?1:2)))continue;
  move(u+w*side/2,v,side*PI/2);
  if(brickEnds&&!tall)wall(0,.141,.013,depth,y-.149,clay,'redbrick',depth/2.6,(y-.149)/2.6);
  const n=lower?2:Math.max(2,Math.floor(depth/2.883));
  for(let j=0;j<n;j++){
   const x=(j-(n-1)*.5)*depth/n;
   if(lower){
    const [X,,Z]=h.xyz(x,0,.036);
    h.level(X,Z,()=>insert(3+j%2,x,.218,.037,1.201,1.069));
   }else insert(3+j%2,x,sill,.037,1.201,high);
   if(tall)insert(4-j%2,x,level+(lower?.227:.561),.037,1.121,1.471);
  }
  if(!hip&&!cross)wall(0,y+.163,.032,.829,.263,0x5c615b);
 }
}

// OSM 488903264 is one irregular footprint. Its low front and narrower
// connector meet a much taller wing about fifteen metres back.
function southernRows(h,e,d,insert){
 const south=anchor(h,1220.685,-188.378,1.6946);
 row(h,e,d,insert,south,2.891,13.954,13.741,11.354,2.632,1.049,5,{hip:true,entry:false});
 row(h,e,d,insert,south,-4.376,7.693,10.596,7.396,2.419,.954,4,{entry:false,ends:1});
 const rear=anchor(h,...south.point(-4.383,-7.526),1.6946+PI/2);
 row(h,e,d,insert,rear,0,0,24.452,10.551,5.129,1.191,9,{tall:true});
 const north=anchor(h,1230.305,-207.46,1.703);
 row(h,e,d,insert,north,0,0,12.276,9.553,2.591,1.032,4,{entry:false});
 // A short, low hedge on the rise behind the public walk. Keep the
 // accessible route to the bus shelter separate from these gardens.
 for(const [a,b] of [[-5.984,-2.938],[-1.277,5.646]]){
  const mid=(a+b)/2;
  north.move(mid,8.424);
  h.box(0,.104,0,b-a,.588,.715,0xa7b388,hedgeLeaves,1.236);
  const n=Math.ceil((b-a)/.817);
  for(let j=0;j<n;j++){
   const [x,z]=north.point(a+(j+.5)*(b-a)/n,8.383);
   h.plant(x,z,.463,.518,0x668548,5);
  }
 }
 e.gardenTree(1238.37,-214.2,15.928,.921,0x719050);
}

function courtyard(h,e,d,insert){
 // Mapped wings 488903260–263 surround the inner garden.
 const rows=[
  [1182.84,-230.945,3.0241,14.594,7.836,3.591,1.339,5,false,true],
  [1178.465,-213.53,1.4424,16.851,10.083,5.163,1.318,6,true],
  [1176.495,-192.34,1.4514,19.602,9.752,5.102,1.477,7,true],
  [1193.22,-181.845,-3.00828,12.096,9.647,2.393,1.077,4,false]
 ];
 for(const [x,z,angle,w,depth,y,rise,bays,tall,cross] of rows){
  const base=anchor(h,x,z,angle);
  row(h,e,d,insert,base,0,0,w,depth,y,rise,bays,{tall,cross});
 }
}

function spruceCircle(h,e,d,insert){
 // 488903254–259. The wing back from Harrison has a two-storey
 // section facing the court and a lower roof at the far end.
 const wing=anchor(h,1187.85,-305.075,1.49942);
 row(h,e,d,insert,wing,-3.644,0,24.327,9.974,5.053,1.419,9,{tall:true,brickEnds:true,lower:true,ends:1});
 row(h,e,d,insert,wing,12.203,0,7.428,9.867,2.408,1.133,3,{entry:false,ends:2,brickEnds:true});
 const rows=[
  [1208.725,-317.22,-.01332,14.921,9.605,2.579,1.199,5,{brickEnds:true}],
  [1216.636,-295.881,1.7181,14.841,10.033,2.549,1.119,5,{ends:2,brickEnds:true,hip:'left'}],
  [1216.081,-281.452,1.69532,14.846,9.993,2.583,1.183,5,{ends:1,brickEnds:true,slice:'side'}],
  [1223.565,-253.33,1.69034,14.282,10.682,2.478,1.231,5,{brickEnds:true}],
  [1217.53,-231.495,.1256,21.993,15.803,2.566,1.513,7]
 ];
 for(const [x,z,angle,w,depth,y,rise,bays,options] of rows){
  const base=anchor(h,x,z,angle);
  row(h,e,d,insert,base,0,0,w,depth,y,rise,bays,options);
 }
}

// Representative garden walks between the mapped blocks. Keep them
// outside the public walking area. The link to the park is in east-parks.
function gardenWalks(h,d){
 const walk=(a,b,width=1.192,y=.112)=>d.path(...a,...b,width,0xd3cdc0,'concrete',y);
 // The long path back between the brick end and the low front wings.
 walk([1227.697,-307.6],[1196.934,-307.673],1.528);
 walk([1205.643,-312.237],[1205.573,-307.373],1.291,.124);
 walk([1197.294,-308.217],[1196.533,-296.911],1.329,.122);
 for(const [x,z] of [[1193.259,-297.269],[1194.021,-308.12]])walk([x,z],[1197.346,z+.281],1.232,.129);
 walk([1222.318,-293.789],[1229.991,-294.697]);
 walk([1221.518,-279.083],[1232.692,-280.213]);
 walk([1229.295,-251.19],[1238.004,-252.496]);
 walk([1205.781,-307.693],[1204.846,-271.36],1.572,.116);
 // The southern court connects to the landing behind the public bus
 // shelter. Turn inside the hedge and keep clear of the ramp handrail.
 walk([1232.173,-214.77],[1222.943,-213.617],1.527,.123);
 walk([1212.18,-222.482],[1212.934,-213.337],1.193,.126);
 walk([1224.788,-224.151],[1225.553,-213.691],1.197,.128);
 walk([1223.353,-214.021],[1219.931,-193.712],1.423,.108);
 walk([1220.843,-189.921],[1220.3,-194.36],1.204,.124);
 walk([1210.252,-188.622],[1209.852,-193.465],1.204,.124);
 walk([1220.605,-193.928],[1184.936,-191.446],1.301,.116);
 walk([1193.921,-187.557],[1193.503,-192.291],1.183,.123);
 walk([1223.404,-213.687],[1188.125,-213.235],1.412,.115);
 walk([1184.613,-184.871],[1189.064,-222.493],1.422,.128);
 for(const [x,z] of [[1181.091,-186.152],[1182.454,-197.168],[1183.167,-208.528],[1184.716,-219.808]]){
  walk([x,z],[x+4.475,z+.537],1.186,.115);
 }
 walk([1188.728,-222.15],[1190.397,-222.263],1.294,.119);
 walk([1190.039,-222.071],[1194.283,-238.882],1.269,.112);
 walk([1186.416,-234.893],[1186.723,-237.729],1.192,.121);
 walk([1186.122,-237.414],[1194.242,-238.504],1.269,.119);
 walk([1193.779,-238.265],[1198.187,-248.679],1.311,.123);
 // Trimmed beds on either side of the low entrance canopies.
 for(const [x,z,t] of [[1222.741,-296.614,1.7181],[1222.209,-282.171,1.6953],[1229.847,-253.91,1.69]]){
  const frame=anchor(h,x,z,t);
  for(const [l,r] of [[-6.436,-4.008],[-1.697,6.528]]){
   const mid=(l+r)/2,n=Math.ceil((r-l)/1.136);
   h.box(mid,-.053,.014,r-l,.687,.733,0x94a86f,hedgeLeaves,1.45);
   for(let i=0;i<n;i++){
    const [u,v]=frame.point(l+(r-l)*(i+.5)/n,.042);
    h.plant(u,v,.465,.518,0x668346,4);
   }
  }
 }
}

export function eastLloyd(h,e,d,insert){
 southernRows(h,e,d,insert);
 courtyard(h,e,d,insert);
 spruceCircle(h,e,d,insert);
 gardenWalks(h,d);
 eastSpruceCircle(h,e,d);
 h.at();
}
