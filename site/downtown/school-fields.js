// The long "building" west of Walnut Lane is the stadium. Its shape in
// the secondary data traces the stands and part of the running track.
// Use the separate field and bleacher outlines instead. See the June
// views and the school district's replacement notice in the survey.
import {along} from './nassau-boundaries.js';
const {PI,sin,cos}=Math;
const metal=0x3d4646,blue=0x23487e,white=0xe9e6dc,ochre=0xe3b143;

function fencing(g,route,height,screen=false){
 along(g,route,(w,last)=>{
  const {wall,floor,xyz,quad}=g;
  wall(0,.071,0,w,height-.081,metal,'Fence mesh',w,height);
  if(screen)wall(0,.335,.031,w,height-.721,blue);
  for(const y of [.096,height/2,height]){
   wall(0,y-.022,.023,w,.04,metal);
   if(y===height)floor(0,height+.014,0,w,.045,metal)
  }
  for(const i of last?[-1,1]:[-1]){
   const x=i*w*.5;
   wall(x,0,.038,.056,height+.047,metal);
   quad(xyz(x,0,-.016),xyz(x,0,.044),xyz(x,height+.042,.044),xyz(x,height+.042,-.016),metal)
  }
 },2.977)
}

function stands(g){
 const {at,level,box,wall}=g;
 // OSM 1019730469. The replacement seen in 2026 is set back behind
 // blue skirting. The exact riser count and press box depth are unknown.
 level(571,-1001.4,()=>{
  at(573.62,-1000.5,PI/2-.043);
  const w=69.164;
  for(let i=0;i<11;i++){
   const z=-i*.673,h=.47+i*.347;
   box(0,h,z,w,.111,.691,i===0?blue:0xa9adb0);
   wall(0,h-.318,z+.327,w,.325,i%4?0x93989b:blue)
  }
  box(0,0,-2.911,w,1.104,6.477,blue);
  for(let j=-5;j<=5;j++){
   box(j*6.884,.048,-6.842,.155,4.815,.155,metal);
   if(j%2===0)box(j*6.884,.113,-4.72,.113,2.838,.154,metal)
  }
  for(const s of [-1,1])box(s*w/2,0,-3.01,.074,1.771,6.591,blue);
  box(0,4.801,-6.849,w,.088,.086,metal);
  box(0,2.306,-7.212,10.796,4.719,2.934,white);
  wall(0,5.511,-5.726,10.207,1.164,0x323f45);
  for(let j=-4;j<=4;j++)wall(j*1.207,5.46,-5.706,.084,1.313,white);
  box(0,6.991,-7.205,11.362,.279,3.541,0xbfc1c1);
  g.landmarks.stadiumPress=g.xyz(0,7.149,-7.205)
 });
 at()
}

function runningTrack(g){
 const {at,xyz,quad,box,pole}=g;
 // Use the same bearing as the painted football lines. Leave the
 // perimeter curves concentric and divide at changes of terrain.
 at(620.645,-997.57,-.0362);
 const arc=(i,r,y)=>{
  const j=(i+64)%64,side=j<32?1:-1;
  const k=j%32;
  if(k<16){
   const a=PI*k/16;
   return xyz(side*r*cos(a),y,side*(42.86+r*sin(a)))
  }
  return xyz(-side*r,y,side*42.86*(1-(k-16)/8))
 };
 function band(lo,hi,y,c,key='base'){
  for(let i=0;i<64;i++)quad(arc(i,lo,y),arc(i,hi,y),arc(i+1,hi,y),arc(i+1,lo,y),c,key,1.161,.854)
 }
 band(36.161,44.743,.048,0xbd6650,'asphalt');
 for(let i=0;i<=7;i++)band(36.16+1.214*i,36.242+1.214*i,.057,0xe6dac9);
 // Uprights above the two short ends of the turf.
 for(const s of [-1,1]){
  const d=54.76*s;
  pole(0,0,d,.122,3.152,ochre,.105,7);
  box(0,3.049,d,7.288,.112,.099,ochre);
  for(const x of [-3.592,3.592])pole(x,3.069,d,.052,4.562,ochre,.046,6)
 }
 at()
}

export function athleticFields(g){
 stands(g);
 runningTrack(g);
 fencing(g,[[565.94,-1087.918],[667.217,-1080.36],[729.794,-1077.262],[722.607,-861.37]],1.932);
 fencing(g,[[722.607,-861.37],[721.955,-837.782],[684.193,-838.73]],1.93);
 fencing(g,[[681.822,-860.99],[680.426,-825.631],[631.782,-828.478]],3.226,true);
 fencing(g,[[665.401,-899.698],[663.633,-866.791],[628.574,-868.265]],3.174,true);
 fencing(g,[[745.314,-822.416],[748.446,-918.46],[810.991,-914.742]],1.676);
 // Low planting beside the path. Leave windows onto the fields.
 for(const [x,z] of [[723.626,-944.998],[723.224,-937.011],[725.742,-1008.98],[727.361,-1046.408],[754.744,-939.008]]){
  g.at(x,z);
  g.pole(0,0,0,.053,2.62,0x625036,.019,5);
  g.plant(x,z,2.293,.883,0x718550,9)
 }
 g.at()
}
