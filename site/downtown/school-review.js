// Guyot Avenue and Maple Street. See the dated photographs linked in
// guyot-x-01…04 and maple-x-01…05. Keep the surveyed centerlines, the
// school and stadium geometry and the full walking boundary. The verge
// transitions, parking occupancy, wires and garden edges are estimates.
import {overhead} from './approaches.js';
import {parked} from './nassau-furniture.js';

const {PI,hypot,cos,sin,atan2}=Math;

// Clip a path face at the last visible walk. Keep its corners at the
// junctions, including the curb returns next to existing crossings.
export function schoolPaths({walk,grass}){
 const keep=[],lawn=grass.slice();
 function clip(ps,key,u,sign){
  const row=[];
  for(let i=0;i<ps.length;i++){
   const a=ps[(i+ps.length-1)%ps.length],b=ps[i];
   const m=a[key]-u,n=b[key]-u;
   if(m*n<0){
    const p=a.map((v,j)=>v+(b[j]-v)*m/(m-n));
    p[key]=u;row.push(p)
   }
   if(n*sign>=0)row.push(b)
  }
  return row
 }
 function change([ring,...holes],key,a,b,near){
  if(holes.length||!ring.some(near))return false;
  const middle=clip(clip(ring,key,a,1),key,b,-1);
  if(middle.length<3||!middle.every(near))return false;
  lawn.push([middle]);
  for(const tail of [clip(ring,key,a,-1),clip(ring,key,b,1)])if(tail.length>=3)keep.push([tail]);
  return true
 }
 // South verge at the Carnahan bend, north verge at the track, then
 // both sides beyond the stop lines north of Spruce.
 const west=([x,z])=>x>=39&&x<161&&Math.abs(z+1133.44-(x-43.3)*.031-4.39)<1.43;
 const east=([x,z])=>x>=504&&x<740&&Math.abs(z+1103.28-(x-506.36)*.063+4.435)<1.453;
 const maple=([x,z])=>z< -272&&z> -343&&Math.abs(Math.abs(x-897.91+(z+271.38)*.09839)-4.443)<1.274;
 for(const rings of walk){
  if(change(rings,0,45.91,151.9,west)||change(rings,0,514.97,730.2,east)||
     change(rings,1,-337.8,-274.853,maple))continue;
  keep.push(rings)
 }
 return {walk:keep,grass:lawn}
}

// Each frame follows one way. On Guyot d points south. On Maple use
// m=-z, positive d to the east. Treat the short parking return separately.
function axis(g,id,north=false){
 const {path}=g.town.network.roads.find(r=>r.id===id);
 const rows=north?path.slice(0,6).map(([x,z])=>[-z,x]):path;
 function station(s){
  let i=1;
  while(i<rows.length-1&&s>rows[i][0])i++;
  const [x,z]=rows[i-1],[u,v]=rows[i];
  return [x,z,(v-z)/(u-x)]
 }
 function point(s,d=0){
  const [x,z,k]=station(s),t=z+(s-x)*k+d*hypot(1,k);
  return north?[t,-s]:[s,t]
 }
 const yaw=s=>north?atan2(-station(s)[2],1):atan2(-1,-station(s)[2]);
 return {point,yaw}
}

// New stop legends face drivers on Maple only. Use the existing mapped
// stops on Guyot, but replace their double-sided artwork at those posts.
function stop(g,x,z,t){
 g.at(x,z,t);
 g.pole(0,.098,0,.036,2.655,0x757b76,.035,7);
 const rim=j=>g.xyz(.393*cos((j+.5)*PI/4),2.38+.393*sin((j+.5)*PI/4),.046);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.38,.046),rim(i+2),rim(i+1),rim(i),0x868e88);
 g.wall(0,1.988,.061,.784,.784,0xfffdf2,'Mount Lucas stop face');
 g.trunks.push([x,z,.064]);g.at()
}

function stripes(g,p,paint,mark,{west,track,end,maple}){
 const count=new Map([[13436473135,8],[8950179480,7],[8950179481,7]]);
 const crossings=paint.crossings.filter(([x,z,t,w,style,id])=>{
  if(!count.has(id))return true;
  const n=count.get(id);
  for(let j=0;j<n;j++){
   const d=(j-(n-1)*.5)*(w-.153)/n;
   const at=m=>[x+m*cos(t)-d*sin(t),z+m*sin(t)+d*cos(t)];
   mark(at(-1.157),at(1.157),.479,p.white,.027)
  }
  return false
 });
 // The second crossing at the bend is on Carnahan. Leave its walk
 // open to the corner. The near ladder in the 27 Guyot view has 8 bars.
 for(let i=0;i<8;i++){
  const d=(i-3.5)*.856;
  const at=m=>[160.236+.99931*d+.0371*m,-1123.697+.0371*d-.99931*m];
  mark(at(-1.143),at(1.143),.47,p.white,.027)
 }
 for(const [x,z,t,,,id] of paint.stops){
  if([13753470126,9405171139,9405171137,9405039481].includes(id))stop(g,x,z,atan2(-cos(t),-sin(t)))
 }
 // Retain the through lane on Spruce. The two white stop lines on
 // Maple each end just inside the arriving half of the street.
 for(const [m,s] of [[257.43,1],[274.17,-1]]){
  stop(g,...maple.point(m,s*3.826),maple.yaw(m)+(s<0?PI:0));
  mark(maple.point(m,-.067*s),maple.point(m,3.326*s),.338,p.white,.027)
 }
 for(const [frame,a,b] of [[west,46.832,61.13],[track,518.752,530.8],[track,718.41,729.488],
  [end,975.816,990.679],[maple,13.04,26.188],[maple,246.54,257.19],[maple,274.441,289.667]]){
  for(const d of [-.108,.108])mark(frame.point(a,d),frame.point(b,d),.094,0xdeb74c,.026)
 }
 // The four inscriptions are on the opposite lane from the stop bars.
 const key=g.canvas('Guyot BLVD',512,512,c=>{
  c.fillStyle='white';c.textAlign='center';c.textBaseline='middle';
  c.font='bold 467px Arial';c.fillText('BLVD',256,268,466)
 },'leaf');
 for(const [frame,x,s] of [[west,71.24,1],[track,527.292,1],[track,718.9,-1],[end,977.641,-1]]){
  const d=s*1.659,t=frame.yaw(x)+(s<0?PI:0);
  p.sharrow(...frame.point(x,d),s,t);
  g.at(...frame.point(x-s*3.204,d),t);
  g.floor(0,.03,0,1.41,1.921,0xd5d2c6,key);g.at()
 }
 return {...paint,crossings}
}

function poles(g,p,frame,locations,d,transformer){
 overhead(g,p,locations.map((x,i)=>[...frame.point(x,d),9.225+.356*cos(i*3.37),i===transformer]));
 g.at()
}

function trees(g,frame,rows){
 g.at();
 for(const [m,d,h,spread=.815] of rows){
  const [x,z]=frame.point(m,d);
  g.tree(x,z,h,spread,0x7e9b66);
  if(Math.abs(d)<5.25)g.trunks.push([x,z,.018*h])
 }
 g.at()
}

function rail(g,a,b,h=1.598,lattice=false){
 const [x,z]=a,[u,v]=b,len=hypot(x-u,z-v),n=Math.ceil(len/2.207),w=len/n;
 g.at(x,z,atan2(z-v,u-x));
 for(let i=0;i<n;i++){
  g.box((i+.5)*w,.033,0,w,h,.083,lattice?0xe8e1cd:0x938073);
  g.box(i*w,.031,0,.119,h+.106,.139,lattice?0xf6efdd:0x766657);
  if(lattice){
   g.wall((i+.5)*w,h,.012,w,.284,0xf3efdb,'Fence mesh',w,.29);
   g.box((i+.5)*w,h+.285,.012,w,.066,.081,0xf2ecd7);
   g.box(i*w,h,0,.112,.332,.112,0xefe9d7)
  }else for(let j=1;j<9;j++)g.box((i+j/9)*w,.078,0,.014,h-.078,.093,0x685d53)
 }
 g.at()
}

function westGuyot(g,p,{point,yaw}){
 // The sharp-right plate and 10 MPH plaque face approaching traffic at
 // the wooden fence. A grass bank, never a second walk, sits behind them.
 const arrow=p.plate('Guyot sharp right',256,256,c=>{
  c.fillStyle='#eab235';c.strokeStyle='#2f2d23';c.lineWidth=5;
  c.beginPath();c.moveTo(128,5);c.lineTo(251,128);c.lineTo(128,251);c.lineTo(5,128);
  c.closePath();c.fill();c.stroke();
  c.fillStyle='#242724';c.fillRect(84,102,26,83);c.fillRect(94,102,68,25);
  c.beginPath();c.moveTo(146,72);c.lineTo(201,116);c.lineTo(146,158);c.fill()
 },true);
 const speed=p.plate('Guyot bend speed',220,220,c=>{
  c.fillStyle='#eab235';c.fillRect(0,0,220,220);c.strokeStyle='#2e2c25';c.lineWidth=6;c.strokeRect(5,5,210,210);
  p.print(c,'10',110,82,161,124,'#2b2922');p.print(c,'M P H',110,176,157,41,'#2b2922')
 });
 const [x,z]=point(106.11,3.896);
 g.at(x,z,yaw(106));g.pole(0,.096,0,.035,2.477,0x6b706b,.034,7);
 g.wall(0,1.782,.046,1.046,1.046,0xfffcf5,arrow);
 const d=(x,y)=>g.xyz(x,2.306+y,.031);
 g.quad(d(-.5,0),d(0,.5),d(.5,0),d(0,-.5),0x92978e);
 p.face(speed,0,1.269,.066,.48,.47,.035);
 g.trunks.push([x,z,.061]);g.at();
 rail(g,point(90.45,6.205),point(119.78,6.205),1.547);
 poles(g,p,{point},[48.47,78.765,115.8,155.67],3.847,3);
 p.standard(...point(145.06,3.827),yaw(145),p.noParking,.307,.461,2.02);
 g.streetAsset('hydrant',...point(48.65,4.313),yaw(48),.198);
 trees(g,{point},[[95.44,-5.73,14.2],[129.55,-5.79,13.9],[161.44,-6.392,10.43],[169.11,-3.254,14.2]]);
 for(const [a,b] of [[71.15,81.69],[95.42,112.17],[137.13,150.87]]){
  for(let x=a;x<b;x+=1.21)g.plant(...point(x,-5.891),.479,.739,0x70944a,6)
 }
 // Indicate the parking entrance and the low split rail across the
 // corner in the trees. The bus fleet and cars can move.
 const q=(m,l,y)=>{const [x,z]=point(m,l);return [x,y,z]};
 g.quad(q(80.58,-5.32,.155),q(95.39,-5.32,.155),q(98.76,-13.305,.069),q(79.61,-13.305,.069),
  0xb5b3ad,'asphalt',1.39,1);
 g.at(164.774,-1136.92,-.505);
 for(const x of [0,2.01,4.02])g.box(x,0,0,.127,1.117,.128,0x8b7e68);
 for(const h of [.329,.813])g.box(2.01,h,0,4.026,.088,.089,0x918469);
 g.at()
}

function trackGuyot(g,p,mark,track,end){
 const {point,yaw}=track;
 // Preserve the actual field fence from school-fields.js. Build on its
 // alignment at the existing drive, including the low masonry base east
 // of the gate. Avoid drawing a parallel fence along the curb.
 const onFence=x=>[x,x<667.217?-1087.918+(x-565.94)*.074626:-1080.36+(x-667.217)*.049509];
 const warning=p.plate('Guyot field gate',384,282,c=>{
  c.fillStyle='#f4f3eb';c.fillRect(0,0,384,282);c.lineWidth=7;c.strokeStyle='#8e3834';c.strokeRect(8,8,368,266);
  for(const [i,s] of ['EMERGENCY','VEHICLES','ONLY'].entries())p.print(c,s,192,58+82*i,333,53,'#963c34')
 });
 const school=p.plate('Guyot district sign',240,336,c=>{
  c.fillStyle='#f6f6ed';c.fillRect(0,0,240,336);c.fillStyle='#295285';c.fillRect(0,0,240,88);
  p.print(c,'PRINCETON',120,25,201,32,'white');p.print(c,'PUBLIC SCHOOLS',120,61,201,28,'white');
  for(const [i,s] of ['CLOSED TO THE PUBLIC','DURING SCHOOL HOURS','NO DOGS ALLOWED','NO MOTOR VEHICLES'].entries())
   p.print(c,s,120,117+i*51,218,19,'#2a3d64')
 });
 for(let x=671.49;x<724.9;x+=2.64){
  const w=Math.min(724.9-x,2.64),h=.447+.136*sin((x-671.49)*.061);
  g.at(...onFence(x+w*.5),-.04947);
  g.box(0,-.042,0,w+.015,h,.341,0x816655,'Witherspoon fieldstone',2.063);
  g.box(0,h-.05,0,w+.019,.094,.362,0x948676)
 }
 for(const x of [664.78,667.934,671.331]){
  g.at(...onFence(x));g.pole(0,.048,0,.064,2.104,0x454844,.061,7)
 }
 g.at(...onFence(666.222),PI-.0745);p.face(warning,0,.981,.093,.831,.608,.041);
 for(const x of [671.976,672.568]){
  g.at(...onFence(x),PI-.0494);p.face(school,0,.687,.114,.534,.757,.051)
 }
 g.at();
 const a=point(664.75,5.21),b=point(671.395,5.21);
 const drive=([x,z],h)=>[x,h,z];
 g.quad(drive(a,.158),drive(b,.158),drive(onFence(671.33),.096),drive(onFence(664.78),.096),0xafaea7,'asphalt',1,1);
 mark(point(659.991,3.379),point(671.679,3.38),.121,p.yellow,.038);
 rail(g,point(524.05,-5.86),point(559.71,-5.84),1.647);
 rail(g,end.point(964.65,5.91),end.point(986.7,5.91),1.585);
 rail(g,end.point(964.65,5.91),end.point(964.65,14.725),1.585);
 poles(g,p,track,[524.77,552.52,589.73,626.47,657.54,691.75,722.57],3.821,4);
 poles(g,p,end,[919.1,950.82,985.64],-3.913,0);
 for(const [x,d] of [[545.112,3.91],[560.28,-3.804],[584.78,3.887],[689.594,3.946],[719.477,3.888]]){
  p.standard(...point(x,d),yaw(x)+(d<0?PI:0),p.noParking,.303,.467,2.029)
 }
 // Accessibility symbol on the east approach. Additional wording cannot
 // be read with confidence from the opposite lane.
 const access=p.plate('Guyot accessible',256,288,c=>{
  c.fillStyle='#21518e';c.fillRect(0,0,256,288);c.strokeStyle='#fff';c.lineWidth=5;c.strokeRect(6,6,244,275);
  c.strokeStyle='#fff';c.lineWidth=13;c.beginPath();c.arc(110,164,62,.34,4.257);c.stroke();
  c.beginPath();c.moveTo(100,81);c.lineTo(111,144);c.lineTo(169,144);c.lineTo(203,191);c.stroke();
  c.beginPath();c.arc(96,56,15,0,2*PI);c.fillStyle='#fff';c.fill()
 });
 p.standard(...point(684.674,3.831),yaw(685),access,.338,.421,2.03);
 trees(g,track,[[533.6,-6.46,15.43],[571.392,-5.85,4.19,.556],[578.01,-6.17,4.95,.633],
  [585.524,3.825,3.6,.621],[595.77,3.877,4.126,.61],[609.44,3.918,4.4,.58],[637.183,3.898,3.68,.614],
  [656.295,3.866,4.177,.598],[680.204,3.896,4.645,.604],[695.817,3.942,4.384,.577],[713.694,3.874,4.213,.585]]);
 trees(g,end,[[928,-3.799,13.62],[945.78,-5.853,14.32],[977.49,6.134,10.35]]);
 // A small yellow return below the red door on the gym wall.
 mark(end.point(913.361,3.37),end.point(922.553,3.37),.111,p.yellow,.037);
 g.at()
}

function mapleFronts(g,p,mark,frame){
 const {point,yaw}=frame;
 // Mark off the east parking edge, leaving gaps at driveways. The two
 // June pairs show long rows of cars and an empty hatched area just
 // north of 34 Maple. Parking itself varies by day.
 for(const [a,b,n,occupied] of [[33.54,46.86,2,[0,1]],[57.2,76.8,3,[0,1,2]],
  [81.6,107.64,4,[1,2,3]],[112.7,139.92,4,[0,1,3]],[143.26,149.73,1,[0]],
  [154.91,161.66,1,[0]],[170.53,191.996,3,[0,2]],[198.43,219.11,3,[0,1,2]],
  [232.36,246.091,2,[0]]]){
  const w=(b-a)/n;
  for(let j=0;j<=n;j++){
   const m=a+j*w;
   mark(point(m,1.496),point(m,3.326),.083);
   mark(point(m-(j?.45:0),1.496),point(m+(j===n?0:.45),1.496),.083);
   if(occupied.includes(j)){
    parked(g,p,...point(m+w*.5,2.387),yaw(m));g.at()
   }
  }
 }
 mark(point(149.73,1.496),point(154.91,1.496),.082);
 for(const a of [149.79,151.044,152.31,153.497])mark(point(a,1.501),point(a+1.323,3.33),.088);
 p.standard(...point(125.71,-3.843),yaw(126)+PI,p.speed,.593,.756,1.968);
 p.standard(...point(284.554,-3.851),yaw(284)+PI,p.noParking,.359,.494,2.002);
 p.standard(...point(301.363,3.832),yaw(301),p.noParking,.359,.494,2.003);
 // Existing house porches, projecting turret and steps are retained.
 // Short stone returns flank the stairs and driveway openings.
 for(const [a,b,d,h] of [[114.65,128.33,-5.722,.372],[127.62,136.45,5.763,.433],
   [147.62,162.36,5.856,.442],[166.93,174.715,5.801,.381]]){
  const [x,z]=point(a,d),[u,v]=point(b,d),len=hypot(x-u,z-v);
  g.at(x,z,atan2(z-v,u-x));
  g.box(len/2,.026,0,len,h,.312,0x867360,'Witherspoon fieldstone',1.317);
  g.box(len/2,h+.014,0,len,.058,.343,0xa69b87)
 }
 // The timber utility run and short fence by Nassau are on the west.
 rail(g,point(40.31,-5.59),point(51.91,-5.61),1.747);
 poles(g,p,frame,[39.36,68.78,102.42,137.246,167.97,195.55,222.93,255.937,291.3,332.725],-3.862,8);
 trees(g,frame,[[36.1,3.857,14.01],[47.61,-5.477,18.71],[63.25,3.952,16.12],[83.17,3.806,11.81],
  [99.614,-5.721,14.53],[112.994,4.042,15.5],[121.57,-5.722,17.225],[137.464,3.917,13.71],
  [150.28,-5.681,16.994],[157.191,3.864,18.441],[171.749,-5.763,14.957],
  [179.146,3.841,15.79],[207.69,3.985,14.881],[228.83,-3.902,12.53],
  [243.37,-3.9,9.253],[281.05,-5.753,13.71],[298.41,6.271,13.65],[318.34,6.172,13.951],
  [335.98,4.67,13.212],[338.47,-5.622,13.061]]);
 for(const [a,b,d,h] of [[52.1,67.6,5.772,.661],[72.32,85.62,-5.785,.719],[117.42,128.274,-6.002,.862],
  [146.5,154.677,6.088,.756],[229.4,247.31,-5.819,1.018],[281.4,293.82,-5.818,.782],
  [303.7,321.192,-6.979,.906]]){
  for(let m=a;m<b;m+=1.138)g.plant(...point(m,d),h,.737,0x6b8946,6)
 }
 // North of Spruce the walks give way to lawn. Fit short aprons to the
 // drive cuts, including the two separate openings south of 71.
 for(const [m,w,s] of [[306.817,3.984,1],[313.23,3.873,1],[318.45,4.74,-1],[330.931,3.659,1]]){
  const q=(j,d,y)=>{const [x,z]=point(m+w*.5*j,d*s);return [x,y,z]};
  g.quad(q(-1,3.244,.017),q(1,3.244,.017),q(1,3.497,.164),q(-1,3.497,.164),0xa39f98,'asphalt');
  g.quad(q(-1,3.497,.164),q(1,3.497,.164),q(1,5.327,.163),q(-1,5.327,.163),0xaeada4,'asphalt');
  g.quad(q(-1,5.327,.163),q(1,5.327,.163),q(1,8.754,.043),q(-1,8.754,.043),0xb4aea5,'asphalt');
  if(m===313.23||m===330.931){
   g.quad(q(-1,8.754,.043),q(1,8.754,.043),q(1,18.31,.043),q(-1,18.31,.043),0xb4aea5,'asphalt')
  }
 }
 g.at()
}

// The long building on the north edge of the return was blank to
// Maple. Dress its existing rear extension, without changing the mass
// or its separate public frontage on the opposite street.
function courtPorches(g){
 const pale=0xe4dfd0,frame=0x526471,pane=0x394750;
 g.level(929.991,-369.86,()=>{
  g.at(929.387,-354.809,.022692);
  g.wall(0,.013,.117,22.333,6.317,0xd9d6c7,'stucco',8.486,2.641);
  for(let i=-1;i<=1;i++){
   const x=i*7.385;
   const eave=6.323;
   const a=(u,y)=>g.xyz(x+u,y,.189);
   g.quad(a(-3.665,eave),a(3.665,eave),a(0,8.355),a(0,8.355),i?0xc4c5c1:0x738691);
   for(const side of [-1,1]){
    g.quad(a(3.667*side,eave),a(0,8.354),a(0,8.527),a(3.667*side,eave+.178),pale);
    for(const y of [1.011,3.978]){
     g.wall(x+side*1.669,y,.212,1.311,1.651,pale);
     g.wall(x+side*1.669,y+.081,.223,1.173,1.484,pane);
     g.wall(x+side*1.669,y+.779,.237,1.134,.067,pale)
    }
   }
   g.wall(x,.317,.212,1.113,2.194,frame);
   g.wall(x,.602,.227,.833,1.664,pane);
   g.box(x,.027,.843,5.489,.263,1.673,0xb5ada0);
   g.box(x,3.161,.843,5.666,.212,1.728,pale);
   for(const u of [-2.544,0,2.544]){
    g.box(x+u,.219,1.542,.118,4.286,.119,frame);
    g.box(x+u,3.351,1.542,.102,1.151,.107,pale)
   }
   g.box(x,4.432,1.54,5.304,.079,.103,frame);
   // Crisscross wood lattice at the upper railing.
   for(let j=0;j<26;j++){
    const a=x-2.585+j*.199;
    for(const side of [-1,1]){
     const pt=(u,y)=>g.xyz(a+side*y*.462+u,3.414+y,1.603);
     if(Math.abs(a-x+side*.453)<2.573)
      g.quad(pt(0,0),pt(.049,0),pt(.049,.976),pt(0,.976),pale)
    }
   }
  }
 });
 g.at()
}

function mapleCourt(g,p){
 const t=.08027;
 const q=(x,d,y)=>[x,y,-347.25+(x-911.75)*.080439+d];
 // Perpendicular spaces on the south. Draw the apron out to the tree
 // line, but leave the playable bend and the north footpath clear.
 for(const [a,b,h,k] of [[1.736,3.47,.019,.166],[3.47,5.332,.166,.166],[5.332,7.61,.166,.072]]){
  const at=(x,d,y)=>q(x,d,y);
  g.quad(at(913.4,a,h),at(940.13,a,h),at(940.13,b,k),at(913.4,b,k),0xafaead,'asphalt',3.61,.814);
  for(let i=0;i<=10;i++){
   const x=914.45+2.505*i;
   g.quad(at(x-.042,a,h+.012),at(x+.042,a,h+.012),at(x+.042,b,k+.012),at(x-.042,b,k+.012),0xe7e5d8,'traffic paint')
  }
 }
 // Two illustrative cars, parked outside the travel lane. Match the
 // extra height of the apron rather than sinking them into the old rim.
 for(const x of [918.206,935.742]){
  const [u,,v]=q(x,4.437,0);
  g.models.push(['sedan',u,.156,v,-t,x<920?0x53606e:0x3d4344]);
  g.trunks.push([u,v,1.27,-t]);
  g.at(u,v,-t);g.shadow(0,.184,0,2.854,5.014)
 }
 // Lattice return fence, clipped planting, two black lanterns, low
 // gray storage shed and wheelie bins visible from 115 Maple.
 rail(g,[944.861,-353.41],[944.452,-336.765],1.637,true);
 g.at();
 for(const z of [-352.2,-351.1,-349.46,-347.55,-343.211,-342.114,-340.036])g.plant(943.874,z,.717,.716,0x698443,7);
 for(const [x,z] of [[916.533,-352.605],[940.676,-338.097],[908.54,-352.811]]){
  g.at(x,z);
  g.pole(0,.024,0,.044,2.242,0x363934,.041,7);
  g.pole(0,2.167,0,.127,.312,0xe8e4d4,.189,5);
  g.pole(0,2.476,0,.232,.213,0x424445,.03,5)
 }
 g.at(936.492,-336.314,PI-.08);
 g.box(0,.042,-.723,1.807,1.888,1.446,0xb6b0a2);
 for(const s of [-1,1]){
  g.wall(s*.391,.089,.015,.75,1.757,0xc7c2b5);
  g.wall(s*.076,1.054,.038,.039,.132,0x4d514f);
  g.quad(g.xyz(-1.024*s,1.92,.126),g.xyz(0,2.409,.126),g.xyz(0,2.409,-1.657),g.xyz(-1.024*s,1.92,-1.657),0x575753)
 }
 g.quad(g.xyz(-.891,1.893,0),g.xyz(.89,1.893,0),g.xyz(0,2.386,0),g.xyz(0,2.386,0),0xc2bcac);
 for(const u of [.0,.716,1.431]){
  g.box(1.488+u,.055,-.392,.598,.893,.632,u?0x343e47:0x283954);
  g.box(1.488+u,.942,-.391,.663,.072,.689,0x25313a)
 }
 g.at();
 for(const [x,z,h] of [[906.64,-352.31,12.37],[913.52,-337.166,13.539],[923.73,-336.39,11.25],
   [932.83,-336.283,13.142],[940.461,-335.445,15.588]]){
  g.tree(x,z,h,.846,0x839860)
 }
 for(let x=918;x<942;x+=1.63)g.plant(x,-352.831+(x-919)*.017,.5,.757,0x728b52,7);
 courtPorches(g)
}

export function schoolReview(g,p,paint,mark){
 const west=axis(g,11640781),track=axis(g,11640780),end=axis(g,586098994);
 const maple=axis(g,11642839,true);
 g.at();
 const result=stripes(g,p,paint,mark,{west,track,end,maple});
 westGuyot(g,p,west);
 trackGuyot(g,p,mark,track,end);
 mapleFronts(g,p,mark,maple);
 mapleCourt(g,p);
 g.at();
 return result
}
