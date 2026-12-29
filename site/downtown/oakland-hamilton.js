// Oakland, between Walnut and Ewing, and Hamilton east of Linden.
// Local x is the mapped centerline abscissa. Positive d faces south.
// The axes follow the long straight legs. Sign and fence setbacks,
// stripe lengths and tree spacing are estimates from the dated pairs.
import {overhead} from './approaches.js';
import {hedgeLeaves} from './east-finishes.js';
const {PI,sin,cos,ceil,hypot,atan2}=Math;

function leg(g,id,start){
 const {path}=g.town.network.roads.find(r=>r.id===id);
 const i=path.findIndex(([x])=>x===start);
 const [x,z]=path[i],[u,v]=path[i+1],t=atan2(v-z,u-x);
 const at=(a,d=0)=>[a-d*sin(t),z+(a-x)*(v-z)/(u-x)+d*cos(t)];
 return {at,t,yaw:-PI/2-t}
}

function streetEdge(g,at){
 function trees(rows){
  for(const [a,d,h] of rows){
   const [x,z]=at(a,d);
   g.tree(x,z,h,.866);g.trunks.push([x,z,h*.017]);
   // Beyond the paved verge the base lawn sits at -.08.
   if(Math.abs(d)>5.29)g.pole(x,-.134,z,h*.018,.157,0x504436,h*.0179,7)
  }
 }
 function hedge(a,b,d,h){
  const [x,z]=at(a,d),[u,v]=at(b,d);
  g.at(x,z,atan2(z-v,u-x));
  g.box((b-a)*.5,-.109,0,hypot(u-x,v-z),h+.109,.737,0xd1db9c,hedgeLeaves,1.08);
  g.at();
  for(let i=0,n=ceil((b-a)/.85);i<n;i++){
   g.plant(...at(a+(b-a)*(i+.5)/n,d),.82*h,.565,0x849954,7)
  }
 }
 function fence(a,b,d,h,tint=0x9e907c,pickets=false){
  const [x,z]=at(a,d),[u,v]=at(b,d),length=hypot(u-x,v-z);
  const n=ceil(length/2.187),w=length/n;
  g.at(x,z,atan2(z-v,u-x));
  for(let i=0;i<=n;i++){
   g.box(i*w,-.167,0,.084,h+.245,.084,tint);
   if(i===n)break;
   if(pickets){
    for(const y of [.17,h-.331])g.box((i+.5)*w,y,.03,w-.078,.06,.042,tint);
    for(let j=1;j<14;j++){
     const f=j/14;
     g.box((i+f)*w,.022,-.008,.087,h-.046-.214*4*f*(1-f),.042,tint)
    }
   }else{
    g.box((i+.5)*w,-.117,0,w,h+.121,.052,tint);
    for(let j=1;j<12;j++)g.box((i+j/12)*w,-.038,0,.012,h+.031,.056,0x796e61)
   }
  }
  g.at()
 }
 return {trees,hedge,fence}
}

// The south lawn continues to the curb. Carry the existing individual
// walks and drives through it without changing the curb or walk limits.
function oaklandLawn(g,at){
 function draw(a,b,key){
  const [tint,scale]=key==='grass'?[0xe0e5bf,9.45]:key==='asphalt'?[0xb9b8b7,11]:[0xd5cfc5,1.75];
  function pt(t,r){const [x,z]=at(t,r);return [x,.163,z]}
  const row=[pt(a,3.508),pt(a,5.294),pt(b,5.294),pt(b,3.508)];
  g.quad(...row,tint,key,1,1,1,row.flatMap(([x,,z])=>[x/scale,-z/scale]))
 }
 const walks=[778.136,809.043,824.532,852.602,876.058,899.076,915.121,930.063];
 const drives=[815.719,859.208,869.524,893.46,908.686];
 const breaks=[...walks.map(x=>[x,.56,'concrete']),...drives.map(x=>[x,1.341,'asphalt'])];
 let l=754.47;
 for(const [x,w,k] of breaks.sort((a,b)=>a[0]-b[0])){
  draw(l,x-w,'grass');draw(x-w,x+w,k);l=x+w
 }
 draw(l,977.685,'grass')
}

// Reuse the needle cutout from east-canopy.js. Tiered boughs allow
// glimpses of the yards behind the tall trees along the north fence.
function conifer(g,x,z,height,radius,clearance){
 g.pole(x,-.139,z,.018*height,height+.143,0x72614f,.024,7);
 const n=height>8?8:6;
 for(let i=0;i<n;i++){
  const f=i/n,y=clearance+(height-clearance)*f;
  const width=radius*(1-.72*f*f);
  g.plant(x,z,y+.39,width*.653,0x496e4e,6);
  for(let j=0;j<7;j++){
   const t=2*PI*j/7+2.396*i+.36*g.rnd(),a=cos(t),b=sin(t);
   const w=width*(.78+.33*g.rnd()),rise=(g.rnd()-.64+f*.78)*w*.51;
   const pt=(d,r,h)=>[x+w*(a*d-b*r),y+d*rise+h*w,z+w*(b*d+a*r)];
   for(const [s,l] of [[.286,.058],[.085,.29]]){
    g.quad(pt(0,-s,-l),pt(1,-s,-l),pt(1,s,l),pt(0,s,l),0xcbdbc9,'Pine bough')
   }
  }
 }
 g.plant(x,z,height-.128,radius*.238,0x739776,8)
}

function oakland(g,p,mark){
 const {at,t,yaw}=leg(g,11640255,753.97),{trees,hedge,fence}=streetEdge(g,at);
 oaklandLawn(g,at);
 // June 2023 at 2 and June 2026 at 99. Nine bars across the two
 // mouths. Keep the original west stop and the open unmarked middle.
 for(const x of [750.05,979.08]){
  for(let j=-4;j<=4;j++){
   mark(at(x-1.085,j*.771),at(x+1.085,j*.771),.386,p.white,.027)
  }
 }
 for(const d of [-.116,.116]){
  mark(at(754.16,d),at(768.24,d),.107,p.yellow);
  mark(at(956.14,d),at(976.43,d),.107,p.yellow)
 }
 mark(at(976.43,-.087),at(976.43,2.952),.364,p.white,.027);
 const [x,z]=at(976.62,3.824);
 g.at(x,z,yaw);
 g.pole(0,.121,0,.037,2.609,0x757d76,.034,7);
 const tip=j=>g.xyz(.423*cos((j+.5)*PI/4),2.346+.423*sin((j+.5)*PI/4),.043);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.346,.043),tip(i+2),tip(i+1),tip(i),0x949b98);
 g.wall(0,1.953,.054,.786,.786,0xfffdf4,'Mount Lucas stop face');
 g.trunks.push([x,z,.064]);g.at();
 const corner=p.notice('Oakland corner',['#ab3435'],['NO','PARKING','HERE TO','CORNER','→']);
 p.standard(...at(765.97,-3.786),yaw+PI,corner,.348,.495,1.822);
 const poles=[760.72,795.82,832.543,869.721,908.618,946.623];
 overhead(g,p,poles.map((a,i)=>[...at(a,-3.831),10.135,i===5]));
 // The pole seen on the lawn side in the eastward view carries
 // short crossing wires. The run along the street stays north.
 const [u,v]=at(834.943,4.321),[a,b]=at(832.543,-3.831);
 g.pole(u,.067,v,.138,9.628,0x77573f,.119,7);g.trunks.push([u,v,.141]);
 for(const h of [7.216,8.016])p.tube([a,h,b],[u,h+.205,v],.021,0x393838,3);
 const [m,n]=at(946.623,-3.831);
 g.at(m,n,-t);
 p.tube([0,7.53,0],[0,8.082,1.894],.049,0x858780,5);
 g.box(0,8.006,2.141,.313,.127,.573,0x909293);
 g.at();
 // Behind the walk on the lower lawn at 43, clear of the drive.
 const [hx,hz]=at(937.2,-5.969);
 g.models.push(['hydrant',hx,-.081,hz,yaw,0xffffff]);
 g.trunks.push([hx,hz,.231]);
 trees([[773.73,4.271,5.8],[782.647,5.668,4.86],[831.597,-5.956,12.448],
  [853.433,-3.791,11.066],[879.553,5.684,10.21],[885.068,5.653,9.911],
  [893.763,-3.821,13.726],[928.95,-6.977,16.431],[941.468,5.301,9.343]]);
 hedge(756.27,766.52,-6.279,1.466);
 fence(767.131,775.012,-6.378,1.588);
 hedge(884.89,891.418,-6.32,1.64);
 hedge(899.87,902.251,-6.443,1.477);
 hedge(910.718,913.899,-6.284,1.192);
 hedge(901.271,907.19,5.954,1.344);
 fence(919.437,928.614,5.639,1.087,0xf6f4e9,true);
 // Conifers stand back from the curb, followed by a low, tight hedge
 // approaching Ewing. Keep the post beside the gap at the crossing.
 for(let i=0;i<5;i++){
  const [a,b]=at(947.492+1.984*i,5.61);
  conifer(g,a,b,4.873+.236*sin(i),1.414,.44)
 }
 hedge(958.32,975.686,4.411,.923)
}

// From 144 the diamond stands just outside the north walk with a B
// plate immediately below. Reuse the existing walking symbol atlas.
function crossing(g,p,{at,yaw}){
 const [x,z]=at(1008.546,-5.123);
 g.at(x,z,yaw+PI);
 g.pole(0,.122,0,.033,2.965,0x536253,.031,7);
 const block=p.plate('Linden crossing B',96,96,c=>{
  c.fillStyle='#f7f5f0';c.fillRect(0,0,96,96);
  c.strokeStyle='#384445';c.lineWidth=4;c.strokeRect(6,6,84,84);
  p.print(c,'B',48,48,64,60,'#323d44')
 });
 p.face(block,0,2.025,.044,.263,.263,.03);
 g.wall(0,2.321,.062,.95,.95,0xfffdf7,'Nassau walking symbol');
 const q=(a,b)=>g.xyz(a,2.796+b,.05);
 g.quad(q(-.464,0),q(0,.464),q(.464,0),q(0,-.464),0x929996);
 g.trunks.push([x,z,.065]);g.at()
}

// The October 2019 view at 188 shows a left lane beside the shared
// through / right lane. In June 2026 the sign remains in the same
// relative position beyond the tree line. The truck hides the words.
function splitSign(g,p,{at,yaw}){
 const plate=p.plate('Hamilton lane split',320,288,c=>{
  c.fillStyle='#faf9ed';c.fillRect(0,0,320,288);
  c.strokeStyle=c.fillStyle='#252c30';c.lineWidth=6;c.strokeRect(7,7,306,274);
  c.lineWidth=16;
  for(const [x,s] of [[104,-1],[216,1]]){
   c.beginPath();c.moveTo(x,185);c.lineTo(x,138);c.quadraticCurveTo(x,96,x+s*43,96);c.stroke();
   c.beginPath();c.moveTo(x+s*71,96);c.lineTo(x+s*24,61);c.lineTo(x+s*24,131);c.fill()
  }
  c.fillRect(208,58,16,127);
  c.beginPath();c.moveTo(216,23);c.lineTo(181,70);c.lineTo(251,70);c.fill();
  c.lineWidth=5;c.beginPath();c.moveTo(158,18);c.lineTo(158,270);c.stroke();
  p.print(c,'ONLY',81,225,115,46,'#252c30')
 });
 p.standard(...at(1205.602,5.25),yaw,plate,.832,.748,2.097)
}

function hamilton(g,p,paint,mark){
 const frame=leg(g,11641224,996.87),{at,yaw}=frame;
 const {trees,fence,hedge}=streetEdge(g,at);
 // Fit the three lanes inside the surveyed width. Move the pair
 // north, keep the original Linden end and stop before the zebra.
 const lane=1.526;
 for(const d of [-.116,.116]){
  mark(at(998.756,d),at(1144.616,d),.107,p.yellow);
  mark(at(1144.616,d),at(1165.89,d-lane),.107,p.yellow);
  mark(at(1165.89,d-lane),at(1209.092,d-lane),.107,p.yellow)
 }
 mark(at(1165.89,lane),at(1211.185,lane),.113);
 mark(at(1209.092,-lane),at(1209.092,lane),.358,p.white,.027);
 p.turn(...at(1182.713),1,false,yaw);
 p.turn(...at(1203.742),1,true,yaw);
 // At 175 a bicycle stencil is still eastbound before the divider,
 // at 188 another faces west next to the turn arrow across the stripe.
 p.sharrow(...at(1157.81,2.93),1,yaw);
 p.sharrow(...at(1205.11,-3.012),-1,yaw+PI);
 crossing(g,p,frame);splitSign(g,p,frame);
 // Keep the original poles, drive cuts, curb and cable run. The board
 // fence screens the rear lawns north of the street. Seen through the
 // opening at 175, the pale panel is set back behind older boards.
 fence(1033.51,1045.79,-7.662,1.377,0x9b907e);
 fence(1051.44,1068.246,-7.63,1.153);
 hedge(1055.151,1066.62,-7.335,.853);
 fence(1105.65,1126.83,-7.724,1.561);
 fence(1126.83,1136.099,-7.724,1.576,0xbaa181);
 fence(1140.839,1154.693,-7.811,1.384);
 fence(1142.031,1152.95,-9.016,1.861,0xd8d4c5);
 fence(1166.432,1195.56,-7.917,1.752,0xc0a282);
 hedge(1030.713,1038.41,7.898,.837);
 hedge(1046.676,1058.36,-8.21,1.762);
 hedge(1135.95,1141.248,8.11,.749);
 trees([[1037.86,-7.632,14.19],[1058.81,-8.353,15.13],[1070.29,-8.041,17.735],
  [1080.711,5.014,11.484],[1101.116,-7.894,16.323],[1124.84,-7.31,14.541],
  [1144.364,-7.409,12.938],[1148.836,5.254,12.725],[1154.711,5.166,9.673],
  [1164.415,-7.547,11.296],[1177.872,5.331,13.044],[1198.096,5.334,16.152]]);
 for(const a of [1113.616,1127.321,1169.284,1174.848,1181.951,1188.433]){
  const [x,z]=at(a,-7.456);
  conifer(g,x,z,13.164+.76*sin(a),3.792,3.416);
  g.trunks.push([x,z,.234])
 }
 // Only these two centerline records and the final pair of cycle
 // stencils occupy the pocket. Keep every other survey entry intact.
 const lines=paint.lines.filter(([type,[[x,z]]])=>type!=='center'||
  !(x===998.756&&z===-384.718||x===1215.759&&z===-370.732));
 const bikes=paint.bikes.filter(([x,z])=>!(x===1186.526&&z===-371.487||x===1184.241&&z===-375.521));
 return {lines,bikes}
}

export function oaklandHamilton(g,p,paint,mark){
 g.at();
 oakland(g,p,mark);
 const {lines,bikes}=hamilton(g,p,paint,mark);
 const crossings=paint.crossings.filter(c=>c[5]!==8950126227&&c[5]!==8949756569);
 g.at();
 return {...paint,crossings,lines,bikes}
}
