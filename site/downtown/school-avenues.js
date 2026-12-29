// Hawthorne and Henry run east in separate pieces. Select the surveyed
// segment by X rather than joining the ends through the school grounds.
// Offsets are positive south. Placements follow eye-level views, not a
// survey of individual signs, wires or garden walls.
import {overhead} from './approaches.js';
const {PI,sin,cos,ceil,hypot,atan2}=Math;

function edge(roads,id){
 const road=roads.find(r=>r.id===id);
 const path=road.path[0][0]<road.path.at(-1)[0]?road.path:[...road.path].reverse();
 const leg=x=>Math.max(1,path.findIndex(q=>q[0]>=x));
 function angle(i){
  const [a,b]=path[i-1],[u,v]=path[i];
  return atan2(v-b,u-a)
 }
 function miter(i,d){
  const a=angle(i||1),b=angle(Math.min(i+1,path.length-1));
  const [x,z]=path[i],f=d/(1+cos(a-b));
  return [x-f*(sin(a)+sin(b)),z+f*(cos(a)+cos(b))]
 }
 function at(x,d=0){
  const i=leg(x),a=path[i-1][0],b=path[i][0];
  const t=(x-a)/(b-a),[u,v]=miter(i-1,d),[r,s]=miter(i,d);
  return [u+t*(r-u),v+t*(s-v)]
 }
 function run(a,b,draw){
  for(const [x] of path)if(a<x&&x<b){draw(a,x);a=x}
  draw(a,b)
 }
 return {at,run,yaw:x=>-PI/2-angle(leg(x))}
}

function street(g,p,mark,id){
 const {at,run,yaw}=edge(g.town.network.roads,id);
 function yellow(a,b){
  run(a,b,(x,z)=>{
   for(const d of [-.116,.116])mark(at(x,d),at(z,d),.107,p.yellow)
  })
 }
 function stop(x,side){
  const [a,b]=at(x,3.845*side);
  g.at(a,b,yaw(x)+(side<0?PI:0));
  g.pole(0,.12,0,.036,2.604,0x757d76,.034,7);
  const tip=j=>g.xyz(.423*cos((j+.5)*PI/4),2.346+.423*sin((j+.5)*PI/4),.043);
  for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.346,.043),tip(i+2),tip(i+1),tip(i),0x949b98);
  g.wall(0,1.953,.054,.786,.786,0xfffdf4,'Mount Lucas stop face');
  g.trunks.push([a,b,.064]);g.at()
 }
 function trees(rows){
  for(const [x,d,h] of rows){
   const [a,b]=at(x,d);
   g.tree(a,b,h,.86);g.trunks.push([a,b,h*.017])
  }
 }
 function hedge(a,b,d,h){
  for(let x=a;x<b;x+=1.138)g.plant(...at(x,d),.79*h,h,0x738950,9)
 }
 function boards(a,b,d,h=1.586,iron=false){
  const [x,z]=at(a,d),[u,v]=at(b,d);
  const l=hypot(u-x,v-z),n=ceil(l/2.26),w=l/n;
  g.at(x,z,atan2(z-v,u-x));
  const color=iron?0x302f31:0x968570;
  for(let i=0;i<=n;i++){
   g.box(i*w,-.101,0,.079,h+.158,.079,color);
   if(i===n)break;
   if(iron){
    for(const y of [.122,h-.091])g.box((i+.5)*w,y,0,w,.041,.048,color);
    for(let j=0;j<14;j++)g.box((i+(j+.5)/14)*w,.093,0,.023,h-.091,.024,color)
   }else{
    g.box((i+.5)*w,-.089,0,w,h+.09,.041,i%2?0xaaa193:0xada493);
    for(let j=1;j<12;j++)g.box((i+j/12)*w,-.027,0,.011,h+.026,.044,0x776f61)
   }
  }
  g.at()
 }
 // Existing driveways and front walks keep separate openings through
 // the verge. Preserve the mapped curb and the playable width below.
 function surface(a,b,d,e,key='grass'){
  const tint=key==='grass'?0xe0e5bf:key==='concrete'?0xd5cfc5:0xb9b8b7;
  const uv=key==='grass'?9.45:key==='concrete'?1.75:11;
  run(a,b,(u,v)=>{
   function pt(t,r){const [x,z]=at(t,r);return [x,.163,z]}
   const q=[pt(u,d),pt(u,e),pt(v,e),pt(v,d)];
   g.quad(...q,tint,key,1,1,1,q.flatMap(([x,,z])=>[x/uv,-z/uv]))
  })
 }
 function poles(rows){
  overhead(g,p,rows.map(([x,d,h,t])=>[...at(x,d),h,t]))
 }
 function lamp(x,d){
  const [u,v]=at(x,d),[a,b]=at(x,1.636);
  p.tube([u,6.614,v],[a,7.081,b],.037,0x888686);
  p.tube([u,7.433,v],[a,7.081,b],.022,0x888686);
  g.box(a,7.035,b,.304,.127,.638,0x827f74)
 }
 return {at,yaw,yellow,stop,trees,hedge,boards,surface,poles,lamp}
}

function hawthorne(g,p,mark){
 const west=street(g,p,mark,11641596),east=street(g,p,mark,11641597);
 // Six short pairs at the ends of the blocks. Keep the six mapped
 // crossings and the unstriped middle of each block.
 for(const [a,b] of [[384.19,399.78],[456.79,473.82],[494.98,514.93],[691.76,709.79]]){
  west.yellow(a,b)
 }
 west.stop(384.31,-1);west.stop(473.74,1);west.stop(709.69,1);
 east.yellow(1004.66,1022.83);east.yellow(1189.34,1205.82);
 east.stop(1004.743,-1);east.stop(1205.69,1);
 // 5 Hawthorne. The garage drives face the curb. The concrete path
 // remains on the south side, behind a broad lawn and parking signs.
 for(const [a,b] of [[409.1,415.61],[422.559,430.821],[441.442,455.44]])west.surface(a,b,-7.152,-3.51);
 west.surface(415.61,422.559,-7.152,-3.51,'asphalt');
 west.surface(430.821,437.529,-7.152,-3.51,'asphalt');
 west.boards(408.61,415.27,-7.419,1.29);
 west.boards(436.81,446.82,7.434,1.043);
 const green='#3d795a';
 // The post has two green and white plates. Only reproduce the
 // legible header. The hours are too small to distinguish.
 const parking=p.plate('Hawthorne parking',222,312,c=>{
  c.fillStyle='#faf9ee';c.fillRect(0,0,222,312);
  c.strokeStyle=green;c.lineWidth=5;c.strokeRect(6,6,210,300);
  p.print(c,'PARKING',111,66,198,44,green);
  c.fillStyle='#81a18c';
  for(let i=0;i<4;i++)c.fillRect(34,121+i*41,152,9)
 });
 for(const x of [432.61,554.48]){
  const [a,b]=west.at(x,4.123);
  g.at(a,b,west.yaw(x));
  g.pole(0,.104,0,.034,2.572,0x385949,.032,6);
  for(const y of [1.486,2.042])p.face(parking,0,y,.042,.369,.543,.025);
  g.trunks.push([a,b,.063]);g.at()
 }
 west.trees([[394.4,-4.935,13.3],[407.46,-5.14,16.6],[409.16,4.361,10.8],[438.87,4.548,12.25],
  [448.85,-5.042,15.9],[457.87,4.619,14.03],[469.03,-4.901,13.85],
  [502.73,-4.99,14.16],[523.88,-4.475,13.49],[540.32,4.912,11.91],[556.17,-4.575,14.83],
  [584.95,-4.232,11.29],[610.06,4.717,10.96],[622.47,-5.277,7.294],[647.638,-4.573,9.152],
  [637.87,4.415,8.87],[666.75,-5.025,5.569],[682.95,-4.569,12.41],[695.49,-4.517,14.07]]);
 west.hedge(426.82,443.22,8.17,1.18);
 west.poles([[508.46,3.996,10.11],[551.38,3.937,10.22],[582.414,4.036,10.36],
  [615.896,4.035,10.318],[638.8,4.016,10.42],[670.94,3.968,10.35],[697.48,3.924,10.722,1]]);
 // The two eastern views are fifteen years apart. Keep the existing
 // raised garden at 254 and the older awnings. Stop short of the
 // driveway to the east of the stone wall.
 east.trees([[1017.87,-3.926,13.57],[1032.68,3.826,12.323],[1056.963,-3.866,12.76],
  [1061.72,3.914,11.8],[1078.16,-3.84,9.71],[1164.913,3.889,5.413],[1170.16,-3.847,8.88],
  [1183.864,3.864,14.8],[1195.213,3.872,14.55]]);
 east.poles([[1016.82,3.874,10.02],[1057.116,3.876,10.41],[1092.936,3.93,10.24],
  [1125.486,3.843,10.161],[1144.813,3.884,10.05],[1181.62,3.876,10.51,1]]);
 east.lamp(1144.813,3.884);
 east.hedge(1053.3,1065.69,6.71,1.3);
 east.boards(1159.71,1173.37,5.675,1.062,true);
 east.boards(1160.38,1175.42,-6.408);
 east.hedge(1168.18,1181.281,-6.617,1.48);
 g.streetAsset('hydrant',...east.at(1205.48,-3.891),east.yaw(1205),.238);g.at()
}

// The first three poles, brick retaining wall and garage are already
// in roadside.js and nassau-henry.js. Join the span to the last pole
// instead of adding a second transformer at the vehicle entrance.
function henry(g,p,mark){
 const w=street(g,p,mark,11641321),e=street(g,p,mark,11641322);
 const dark=0x363637;
 // 32 Henry faces across a ladder immediately west of Carnahan Place.
 // Its side-road crossing and stop are mapped separately.
 for(let j=0;j<8;j++){
  const d=(j-3.5)*.85;
  mark(w.at(144.21,d),w.at(146.436,d),.456,p.white,.027)
 }
 g.streetAsset('hydrant',...w.at(152.281,3.858),w.yaw(152),.237);g.at();
 // Short yellow curb at the parking entrance, under the transformer.
 mark(w.at(110.467,3.378),w.at(114.718,3.378),.124,p.yellow);
 w.hedge(87.65,92.115,-6.28,2.051);
 w.hedge(96.09,98.43,-6.17,1.923);
 const poles=[[172.19,3.808,9.87],[207.474,3.79,10.118],[238.338,3.8,10.18],
  [262.34,3.804,10.081],[288.92,3.826,10.091],[325.294,3.791,10.611],
  [360.089,3.806,10.264],[400.696,3.812,10.597],[439.521,3.832,10.351],
  [458.729,3.844,10.222],[481.93,3.791,10.15]];
 w.poles(poles);
 const [x,z]=w.at(172.19,3.808);
 for(const [drop,offset] of [[0,.714],[0,-.714],[2.48,0],[2.826,.12]]){
  const q=t=>[147.181+(x-147.181)*t,9.731+.139*t-drop-1.715*t*(1-t),-925.55+(z+925.55)*t+offset];
  for(let i=0;i<7;i++)p.tube(q(i/7),q((i+1)/7),drop?.023:.016,dark,3)
 }
 w.lamp(172.19,3.808);
 const [a,b]=w.at(206.6,-3.814),[u,v]=w.at(207.474,3.79);
 g.pole(a,.076,b,.14,9.941,0x75583e,.127,7);g.trunks.push([a,b,.142]);
 for(const h of [8.077,9.126])p.tube([a,h,b],[u,h+.245,v],.024,dark,3);
 const [c,d]=w.at(458.729,3.844);
 g.box(c,4.693,d-.203,.58,.969,.376,0x898782);
 // North of the roadway the footpath ends. Respect the openings in the
 // planting, especially the drives at the Harris and Jefferson corners.
 for(const [l,r] of [[159.54,196.798],[197.918,219.432],[220.552,227.119],[232.016,260.7],
                     [276.78,300.91],[302.03,311.294],[315.357,353.356],[354.476,366.41],
                     [370.182,378.211],[434.816,467.661]]){
  w.surface(l,r,-5.277,-3.508)
 }
 // Match the four 1.12 m front walks, including the small crossfall
 // correction from each recorded endpoint to its centerline station.
 for(const x of [197.358,219.992,301.47,353.916])w.surface(x-.56,x+.56,-5.277,-3.508,'concrete');
 for(const [l,r] of [[227.119,232.016],[311.294,315.357],[366.41,370.182]]){
  w.surface(l,r,-5.277,-3.508,'asphalt')
 }
 w.boards(315.89,338.71,-5.872);
 w.boards(338.79,349.239,6.893,1.591);
 w.hedge(340.327,346.544,6.323,1.084);
 w.hedge(360.948,374.19,6.851,1.537);
 w.boards(419.516,462.804,-6.471);
 w.hedge(395.916,410.324,6.636,1.532);
 w.hedge(453.073,468.639,7.018,2.431);
 for(const x of [422.2,425.512,428.69,431.52]){
  const [a,b]=w.at(x,-7.787);
  g.pole(a,-.099,b,.122,2.566,dark,.1,6);
  for(let j=0;j<3;j++)g.pole(a,.324+j*.974,b,1.184-j*.195,2.369,0x506447,.144,7)
 }
 w.trees([[99.649,-3.867,14.336],[130.81,3.866,12.945],[159.643,-6.957,14.27],
  [172.963,-4.158,12.074],[187.825,4.013,12.73],[222.612,3.916,11.93],
  [249.682,4.002,12.23],[326.889,-3.978,10.315],[362.41,-3.976,11.784],
  [429.296,3.861,8.472],[464.163,3.862,12.493]]);
 // The white stop lines are from the mapped signs. Do not draw over
 // the crossing or add a continuous centerline through Jefferson.
 w.yellow(396.79,413.85);w.yellow(470.11,486.963);

 // The detached block runs east from Linden to Ewing. The later
 // Linden pass supplies the western zebra. Ewing has only a stop bar.
 e.surface(1004.167,1005.287,3.507,5.294,'concrete');
 e.surface(1009.493,1010.613,-5.294,-3.507,'concrete');
 for(const [start,end] of [[991.148,1004.167],[1005.287,1008.014],[1011.87,1024.73]]){
  e.surface(start,end,3.507,5.294)
 }
 for(const [start,end] of [[991.148,1009.493],[1010.613,1015.737],[1019.413,1024.73]]){
  e.surface(start,end,-5.294,-3.507)
 }
 for(const [l,r,s] of [[1008.014,1011.87,1],[1015.737,1019.413,-1]]){
  e.surface(l,r,s*3.507,s*5.294,'asphalt')
 }
 e.boards(991.932,1008.37,-5.694);
 e.boards(1012.82,1025.46,5.796);
 e.trees([[996.029,4.047,6.351]]);
 const [x1,z1]=e.at(1012.617,-6.083);
 g.pole(x1,.004,z1,.183,5.79,0x6b5946,.109,6);
 for(let j=0;j<4;j++)g.pole(x1,1.011+j*2.228,z1,2.223-.333*j,4.13,0x3c5549,.099,8);
 g.streetAsset('hydrant',...e.at(993.3,-3.891),e.yaw(993),.236);
 g.at()
}

export function schoolAvenues(g,p,mark){
 g.at();
 hawthorne(g,p,mark);
 henry(g,p,mark);
 g.at()
}
