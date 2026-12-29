// Rectified Nassau Street. East is +X and the campus is on the +Z curb.
// Dimensions are in metres. All striping and signs are part of the model.
export function nassauRoad(D,g){
const {T,mats,at,xyz,quad,box,pole,wall,floor,canvas,shadow,models,solids,trunks,tree,streetAsset,plant}=g;
const {PI,sin,cos,hypot,abs}=Math,TAU=2*PI;
const dark=0x272d30,galv=0xa2a5a0,green='#1e5843',linen=0xfffcf5,iron=0x313537;
let seed=7711;
const rand=()=>((seed=seed*16807%2147483647)/2147483647);
const colors=[0x263239,0xa6a6a5,0x344353,0x4a4a4c,0xe1e0d9,0x23262b,0x863124,0xededea,0xe3e1dc];
const yellow=0xffc243,white=0xece9db;
const wear=canvas('traffic paint',512,512,(c,w,h)=>{
 c.fillStyle='#eeeae1';c.fillRect(0,0,w,h);
 for(let i=0;i<14500;i++){
  c.fillStyle=i%6?'#e5ded143':'#37393763';c.fillRect(rand()*w,rand()*h,.7+rand()*4,.73+rand()*2.2);
 }
 for(let i=0;i<88;i++) {c.fillStyle='#71655275';c.fillRect(rand()*w,rand()*h,4+rand()*13,1+rand()*4)}
});
function strip(a,b,w=.108,color=white,y=.023){
 const [x,z]=a,[X,Z]=b,len=hypot(x-X,z-Z);if(len<.001)return;
 const u=(z-Z)*w/(2*len),v=(X-x)*w/(2*len);
 quad([x-u,y,z-v],[X-u,y,Z-v],[X+u,y,Z+v],[x+u,y,z+v],color,wear,len/2.31,w/1.6);
}
function trace(points,w,c,height){
 for(let j=1;j<points.length;j++)strip(points[j-1],points[j],w,c,height)
}
function double(points){
 for(let s of [-1,1])trace(points.map(([x,z])=>[x,z+s*.117]),.104,yellow)
}
function curve(x1,z1,x2,z2,n=18){
 return Array.from({length:n+1},(_,i)=>{const u=i/n;return[x1+(x2-x1)*u,z1+(z2-z1)*u*u*(3-2*u)]});
}
function turn(x,z,dir=1,only=false,bearing=-PI/2*dir){
 const key=canvas('road left',256,512,(c,w,h)=>{
  c.fillStyle='#fff';c.beginPath();c.moveTo(142,9);c.lineTo(142,84);
  c.bezierCurveTo(234,99,239,174,239,272);c.lineTo(239,495);c.lineTo(193,495);c.lineTo(193,275);
  c.bezierCurveTo(193,212,181,175,142,174);c.lineTo(142,247);c.lineTo(12,128);c.closePath();c.fill();
 },'leaf');
 at(x,z,bearing);floor(0,.029,0,2.14,4.86,0xdedbce,key);
 if(only){
  const word=canvas('road ONLY',480,512,(c,w,h)=>{
   c.scale(1,2.69);c.fillStyle='white';c.textAlign='center';c.font='900 162px Helvetica';c.fillText('ONLY',240,147,471)
  },'leaf');floor(0,.029,5.07,2.32,3.44,white,word)
 }
 at()
}
function sharrow(x,z,d,bearing=-PI/2*d){
 const key=canvas('shared lane',384,512,c=>{
  c.strokeStyle='white';c.fillStyle='white';c.lineWidth=17;
  for(let y of [18,98]){
   c.beginPath();c.moveTo(31,y+78);c.lineTo(192,y);c.lineTo(353,y+78);c.stroke()
  }
  for(let u of [87,297]){c.beginPath();c.arc(u,410,66,0,TAU);c.stroke()}
  c.beginPath();c.moveTo(87,410);c.lineTo(186,410);c.lineTo(257,303);c.lineTo(138,303);c.closePath();c.stroke();
  for(const s of [[[297,410],[244,249],[291,249]],[[186,410],[121,257]],[[89,256],[149,256]]]){
   c.beginPath();for(const [a,b] of s)c.lineTo(a,b);c.stroke()
  }
 },'leaf');
 at(x,z,bearing);floor(0,.029,0,1.33,3.46,0xc5c3b8,key);at()
}
at();
// Resurfacing patches, drainage edges and sealant under the striping.
for(let side of [-1,1]){
 for(let i=-303;i<81;i+=1.91){
  if(side<0&&D.approaches.some(a=>abs(a.x-i)<a.opening/2+1.12))continue;
  if(side>0&&(abs(i+80)<4.7||abs(i+138)<4.6))continue;
  floor(i,.016,side*8.31,1.899,.36,0xa49f98,'concrete',1.2,.29);
  strip([i-.949,side*8.119],[i+.949,side*8.119],.045,0x494541,.016)
 }
}
for(let i=0;i<24;i++){
 let x=-287+rand()*305,z=(rand()-.5)*12.4,w=1.29+rand()*2.18,h=.31+rand()*.93;
 floor(x,.013+i*.0001,z,w,h,0x989593,'asphalt',w/9,h/9)
}
for(let start of [-278,-229,-174,-118,-80,-43]){
 let last=[start,-3.98];
 for(let j=0;j<19;j++){
  let p=[last[0]+1.4+rand()*.77,last[1]+rand()*.134-.066];
  strip(last,p,.293+rand()*.181,0x77726b,.018);last=p
 }
}
// The lane between the through lanes opens up at junctions and closes with diagonal paint.
double([[-354,0],[-314.72,0]]);
double(curve(-311.35,0,-296.16,-1.58));
double([[-292.81,-1.58],[-253,-1.58]]);
double([[-233,-1.58],[-218,-1.58],[-184,-1.58]]);
double([[-174,-1.58],[-129.43,-1.58]]);
double([[-122.88,-1.58],[-97,-1.58]]);
double([[-97,-1.58],[-89,-1.58],...curve(-89,-1.58,-77,1.58),...curve(-77,1.58,-61,-1.58),[-11,-1.58]]);
double([[10,.07],[107,.07]]);
for(const [start,end,skew] of D.paintIslands){
 if(start===-103)continue;
 const width=x=>{
  const t=Math.min(1,Math.max(0,Math.min((x-start)/4.54,(end-x)/6.2)));
  return start===-232?t*t*(3-2*t):t
 };
 const border=[];
 for(let i=0;i<=64;i++){
  let x=start+(end-start)*i/64; border.push([x,-1.58+3.19*width(x)])
 }
 double(border);
 for(let x=start+3.24;x<end-1.8;x+=3.17){
  const x1=x-skew*1.03;
  strip([x,-1.43],[x1,-1.71+3.19*width(x1)],.29,yellow,.024)
 }
}
double([...curve(-103,-1.58,-97,1.62),[-77,1.62]]);
for(let x=-99.1;x<-78.7;x+=3.37){
 const u=
  x<-89?-1.58:curve(-89,-1.58,-77,1.58,36)[Math.round((x+89)*3)][1];
 strip([x,u+.122],[x+1.48,1.492],.266,yellow,.026)
}
for(const [a,b,arrow] of D.pockets){
 strip([a,1.648],[b,1.648],.143,white);
 turn(arrow,.298,1,b===-11.1);
}
turn(-278,-.14);turn(-48,.298);
for(let x=14;x<98;x+=8.45)strip([x,3.24],[x+3.61,3.24],.128);
for(const [x,z,d] of [[-261,4.97,1],[-215.8,4.97,1],[-153,4.98,1],[-111,4.65,1],[-45,5.06,1],[-32,-5.09,-1],[-66,-4.93,-1],[-113,-5.072,-1],[-157,-4.91,-1],[-219,-4.97,-1],[-277,-4.97,-1],[26,4.82,1],[48,-4.86,-1]])sharrow(x,z,d);
// Crosswalk bars are aligned with the actual approaches, not the kerb parking rows.
for(const x of D.crossings){
 for(let i=-6;i<=6;i++){
  const z=i*1.301;
  strip([x-1.347,z],[x+1.347,z],.584,white,.026)
 }
}
for(const a of D.approaches){
 if(a.opening<5){
  // Flush service-alley apron, B1415.
  strip([a.x-a.opening/2,-9.82],[a.x+a.opening/2,-9.82],.146,white);
  continue
 }
 // The paired turn lanes on Palmer Square West have their own stop bar.
 if(a.exit)continue;
 if(a.x!==0)for(let i=-3;i<=3;i++){
  const x=a.x+i*a.opening/7.18;strip([x,-11.36],[x,-8.83],.533,white,.028);
 }
 if(a.name==='Chambers St'){
  strip([a.x-3.31,-16.495],[a.x,-16.495],.371,white,.029);
  for(let side of [-1,1])strip([a.x+side*.121,-16.495],[a.x+side*.121,-91.05],.107,yellow,.027);
  strip([a.x-2.301,-19.343],[a.x-2.301,-21.566],1.651,0x7e7a73,.019);
 }
 if(a.signal){
  const x=a.x;
  strip([x-10.88,-1.67],[x-10.88,8.13],.408);strip([x+10.88,-8.13],[x+10.88,-1.46],.408);

 }
}
for(const [a,b,side] of D.parking){
 const n=Math.round((b-a)/6.36),l=(b-a)/n;
 for(let i=0;i<=n;i++){
  const x=a+l*i;
  strip([x,side*6.178],[x,side*7.92],.092);
  strip([x-(i?.52:0),side*6.18],[x+(i<n?.52:0),side*6.18],.09);
  if(i===n||i===2&&a===-171||i===4&&side<0||rand()>.902)continue;
  const u=x+l*.5+(rand()-.5)*.62,z=side*(7.134+rand()*.133);
  const k=a===-171&&i===n-1?'delivery':rand()<.53?'estate':'sedan';
  const yaw=-side*PI/2+(rand()-.5)*.041;
  models.push([k,u,.018,z,yaw,k==='delivery'?0xf3ede7:colors[Math.floor(rand()*colors.length)]]);
  shadow(u,.031,z,6.52,3.49);shadow(u,.032,z,5.8,2.61);trunks.push([u,z,1.27,yaw])
 }
}
// 2 Chambers, June 2026. Curb parking is opposite Sakrid. The row
// continues along the church flank and parking resumes across Nassau.
for(const [i,c] of [0x232631,0x525661,0x292c36,0xf1efe9,0x34484e,0x4a413e].entries()){
 const x=-240.19,z=-25.72-i*6.027;
 models.push([i%3?'estate':'sedan',x,.011,z,0,c]);at();
 solids.push([x-1.004,z-2.45,x+1.004,z+2.45]);
 shadow(x,.025,z,3.24,6.5);shadow(x,.026,z,2.89,5.66);
 strip([-241.31,z+2.994],[-239.04,z+2.994],.094);
 strip([-241.31,z+3.4],[-241.31,z+2.56],.095)
}
for(let [i,x] of [-254.3,-247.95,-241.61,-235.28].entries()){
 models.push([i%2?'estate':'sedan',x,.012,7.096,-PI/2,[0xdcdfe1,0x27303c,0xa8a4a3,0x383a39][i]]);
 strip([x-3.125,6.178],[x-3.125,7.92],.091);
 shadow(x,.031,7.096,6.47,3.28);shadow(x,.032,7.096,5.63,2.64);trunks.push([x,7.096,1.27,-PI/2])
}
const [cx,cz,cl]=D.coach;
models.push(['coach',cx,.01,cz,-PI/2,0xe0ded8]);
solids.push([cx-cl*.5,cz-1.327,cx+cl*.5,cz+1.327]);
for(let i=-1;i<=1;i++)shadow(cx+i*4.14,.037,cz,8.71,4.027);
// Metal tubing with a round section, for mast arms and pole brackets.
function tube(a,b,r,c,n=7){
 const p=new T.Vector3(...a),q=new T.Vector3(...b);
 const t=q.clone().sub(p).normalize(),u=new T.Vector3(abs(t.y)>.8?1:0,abs(t.y)>.8?0:1,0).cross(t).normalize(),v=t.clone().cross(u);
 const ring=(o,i)=>{const j=i*TAU/n;return xyz(...o.clone().addScaledVector(u,r*cos(j)).addScaledVector(v,r*sin(j)).toArray())};
 for(let i=0;i<n;i++)quad(ring(p,i),ring(p,i+1),ring(q,i+1),ring(q,i),c)
}
function print(c,text,x,y,w,h,color='#fff',face='Helvetica',weight='bold'){
 c.fillStyle=color;c.font=weight+' '+h+'px '+face;c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y,w)
}
function plate(key,w,h,fn,cut=false){
 return canvas('Nassau '+key,w,h,(c,W,H)=>fn(c,W,H),cut?'leaf':'')
}
function inset(c,W,H,bg=green,fg='white'){
 c.fillStyle=bg;c.fillRect(0,0,W,H);c.lineWidth=6;c.strokeStyle=fg;
 c.strokeRect(10,10,W-20,H-20)
}
function nameplate(s){
 return plate(s,768,170,(c,w,h)=>{inset(c,w,h);print(c,s,384,91,695,109)})
}
function notice(key,colors,lines){
 return plate(key,282,433,(c,w,h)=>{
  inset(c,w,h,'#f6f5eb',colors[0]);const mid=h/lines.length;
  lines.forEach((line,i)=>print(c,line,w/2,4+mid*(i+.5),w-46,mid*.66,colors[i]||colors[0]))
 })
}
const parking=notice('time parking',['#13543d'],['2 HR','PARKING','8 AM – 8 PM','↔']);
// Chambers, southbound. The lower plate's hours are not legible in the
// source. Retain its shape and lines without inventing a restriction.
const stopChambers=plate('Chambers stop',512,512,c=>{
 function oct(r,col){
  c.beginPath();for(let i=0;i<8;i++)c.lineTo(256+r*cos(PI/8+i*PI/4),256+r*sin(PI/8+i*PI/4));
  c.closePath();c.fillStyle=col;c.fill()
 }
 oct(274,'#b5b7b4');oct(270,'#ba2825');oct(265,'#faf7eb');oct(248,'#ae201f');
 print(c,'STOP',256,270,437,165,'#fffdf4','Helvetica','bold')
},true);
const noLeft=plate('Chambers left',356,356,(c,w,h)=>{
 inset(c,w,h,'#f7f6ee','#272727');
 c.fillStyle='#282827';c.beginPath();c.moveTo(67,149);c.lineTo(160,62);c.lineTo(160,121);
 c.bezierCurveTo(253,121,247,204,247,280);c.lineTo(197,280);c.lineTo(197,198);
 c.quadraticCurveTo(197,168,160,168);c.lineTo(160,230);c.closePath();c.fill();
 c.strokeStyle='#b32b25';c.lineWidth=25;c.beginPath();c.arc(178,178,137,0,TAU);c.stroke();
 c.beginPath();c.moveTo(77,77);c.lineTo(279,279);c.stroke()
});
const timePlate=plate('Chambers schedule',254,103,(c,w,h)=>{
 inset(c,w,h,'#f9f7ef','#252724');c.fillStyle='#797873';
 for(let i=0;i<2;i++)for(let j=0;j<17;j++)c.fillRect(37+11*j,27+29*i,3+(3*j+i)%7,16)
});
at(-247.28,-16.05,PI);
pole(0,.144,0,.042,3.535,0x994132,.041,8);
// A plain galvanized octagonal back, visible from Nassau.
const edgePoint=(i,z)=>xyz(.427*cos(PI/8+i*PI/4),3.206+.427*sin(PI/8+i*PI/4),z);
for(let i=0;i<8;i++){
 quad(xyz(0,3.206,.043),edgePoint(i,.043),edgePoint(i+1,.043),xyz(0,3.206,.043),galv);
 quad(edgePoint(i,.043),edgePoint(i+1,.043),edgePoint(i+1,.061),edgePoint(i,.061),galv);
}
wall(0,2.768,.067,.876,.876,linen,stopChambers);
face(noLeft,0,2.051,.051,.666,.666,.029);face(timePlate,0,1.744,.05,.621,.252,.027);
trunks.push([-247.28,-16.05,.09]);at();
const noParking=notice('red curb',['#a02d28'],['NO','PARKING','ANY TIME','↔']);
const loading=notice('bus zone',['#9f3021','#323b42','#323b42','#9f3021'],['NO PARKING','BUS','STOP','↔']);
const bus=plate('bus',280,371,(c,w,h)=>{
 inset(c,w,h,'#24587c');c.fillStyle='#fff';c.fillRect(56,41,168,153);
 c.fillStyle='#24587c';c.fillRect(69,58,142,77);
 for(let x of [78,202]){c.beginPath();c.arc(x,167,12,0,TAU);c.fill();c.fillStyle='#fff';c.fillRect(x-11,193,22,15);c.fillStyle='#24587c'}
 print(c,'BUS STOP',140,268,225,48);print(c,'NASSAU ST',140,321,188,24)
});
const parkingGuide=plate('public parking',512,380,(c,w,h)=>{
 inset(c,w,h);c.beginPath();c.arc(255,131,92,0,TAU);c.stroke();
 print(c,'P',255,137,128,147);print(c,'←  PARKING',256,295,443,61)
});
const oneWay=plate('one way',512,177,(c,w,h)=>{
 inset(c,w,h,'#222529');c.fillStyle='white';c.beginPath();
 for(let [x,y] of [[27,89],[130,22],[130,42],[471,42],[471,135],[130,135],[130,155]])c.lineTo(x,y);
 c.fill();print(c,'ONE WAY',276,94,316,68,'#222529')
});
const doNotEnter=plate('no entry',360,360,(c,w,h)=>{
 c.fillStyle='#f7f5ed';c.fillRect(0,0,w,h);c.fillStyle='#b62121';c.beginPath();c.arc(180,180,176,0,TAU);c.fill();
 c.fillStyle='white';c.fillRect(29,154,302,52);print(c,'DO NOT',180,103,226,57);print(c,'ENTER',180,255,237,53)
});
const ped=plate('pedestrians',256,700,(c,w,h)=>{
 inset(c,w,h,'#e0f143','#29312c');print(c,'STATE LAW',128,64,202,47,'#252a26');
 c.fillStyle='#bf2820';c.beginPath();for(let i=0;i<8;i++)c.lineTo(128+89*cos((i+.5)*PI/4),192+89*sin((i+.5)*PI/4));c.fill();
 print(c,'STOP',128,198,142,55);print(c,'FOR',128,312,127,50,'#1d2822');
 c.fillStyle='#202520';c.beginPath();c.arc(147,369,23,0,TAU);c.fill();
 c.lineWidth=24;c.lineCap='round';c.strokeStyle='#202520';
 for(const chain of [[[65,444],[94,411],[132,401],[164,439],[194,450]],[[132,406],[113,462],[65,533]],[[115,462],[160,485],[177,532]]]){
  c.beginPath();for(const [x,y]of chain)c.lineTo(x,y);c.stroke()
 }
 print(c,'WITHIN',128,596,178,39,'#172022');print(c,'CROSSWALK',128,644,211,39,'#172022')
});
function face(k,x,y,z,w,h,t=.048,tint=galv){
 box(x,y,z,w,h,t,tint);wall(x,y,z+t*.5+.012,w,h,linen,k)
}
function standard(x,z,angle,key,w=.43,h=.612,y=1.986){
 at(x,z,angle);pole(0,.128,0,.033,y+h+.088,0x838782,.032,8);
 face(key,0,y,.048,w,h,.023);trunks.push([x,z,.075]);at()
}
// Flexible center marker. Leave a person-width path between it and the route.
let [mx,mz]=D.pedestrianMarker;
for(let a of [PI/2,-PI/2]){
 at(mx,mz,a);face(ped,0,.113,.024,.411,1.212,.034,0xbfcf31)
}
at();box(mx,.023,mz,.623,.104,.54,dark);trunks.push([mx,mz,.252]);shadow(mx,.03,mz,1.36,1.16);
standard(-126.21,-9.917,0,doNotEnter,.689,.689,1.964);
standard(-115.56,-9.569,0,doNotEnter,.689,.689,1.947);
standard(-115.49,-11.36,-PI/2,oneWay,.91,.315,2.308);
standard(-89.91,-9.828,-PI/2,oneWay,.99,.344,2.427);
standard(-81.71,9.423,-PI/2,parkingGuide,.98,.732,2.399);
for(let [x,z,k] of [[-133,-9.03,noParking],[-109,9.02,loading],[-96.4,9.14,loading],[-69.2,-9.097,loading],[-86.6,-9.26,bus],[-184.7,-9.07,noParking],[-258.2,9.04,noParking],[-16.4,9.044,noParking],[-12.61,-9.24,noParking],[-75.5,9.12,parking]]){
 standard(x,z,z<0?PI/2:-PI/2,k)
}
// Regulatory panels visible above the south curb in E17, E28 and E31.
const speed=plate('speed 25',312,384,(c,w,h)=>{
 inset(c,w,h,'#fffef4','#252726');
 for(const [label,y,d] of [['SPEED',63,74],['LIMIT',139,74],['25',267,182]])print(c,label,156,y,264,d,'#252726')
});
const mustTurn=plate('turn restriction',336,336,(c,w,h)=>{
 inset(c,w,h,'#fffef4','#252726');
 ['LEFT LANE','MUST','TURN LEFT'].forEach((word,i)=>print(c,word,168,72+i*96,286,62,'#252726'))
});
standard(-241.26,9.18,-PI/2,speed,.642,.79,2.036);
standard(-19.21,9.21,-PI/2,mustTurn,.807,.807,1.961);
standard(-47.46,9.165,-PI/2,mustTurn,.813,.813,1.954);
const mileage=plate('route board',768,336,(c,w,h)=>{
 inset(c,w,h,'#236253');
 ['NEW BRUNSWICK','RAHWAY','NEWARK'].forEach((s,i)=>{
   print(c,s,312,78+i*92,545,60);print(c,['15','27','42'][i],685,78+i*92,89,56)
 })
});
at(-191.04,10.43,-PI/2);face(mileage,0,2.14,0,2.992,1.286);
for(let i of [-1,1])pole(i*.939,.149,-.06,.048,3.242,galv);
trunks.push([-191.04,9.49,.113],[-191.04,11.369,.113]);
for(const [a,b,side]of D.parking){
 const n=Math.round((b-a)/6.36),l=(b-a)/n;
 for(let i=1;i<n;i+=2){
  const x=a+i*l,z=side*8.946;
  if(trunks.some(([u,v])=>abs(u-x)<.7&&abs(v-z)<.72))continue;
  at(x,z,side>0?0:PI);pole(0,.14,0,.036,1.02,0x6a6e68);
  box(0,1.09,0,.304,.087,.121,iron);
  for(let d of [-1,1]){
   const u=d*.113;box(u,1.14,0,.194,.243,.158,0x454a49);
   pole(u,1.38,0,.12,.072,galv,.077);box(u,1.249,.088,.144,.087,.014,0x172327);
   box(u,1.262,.098,.114,.05,.012,0x889d8d)
  }
  trunks.push([x,z,.125]);shadow(0,.152,0,.821,.61);
  if(i===3)standard(x+.54,z,side*-.5*PI,parking,.358,.574)
 }
}
function banner(i){
 return plate('summer '+i,320,700,(c,w,h)=>{
  const shade=c.createLinearGradient(0,0,0,h);
  shade.addColorStop(0,['#469497','#d57c42','#194273'][i]);shade.addColorStop(1,['#e5a146','#297790','#479bb8'][i]);c.fillStyle=shade;c.fillRect(0,0,w,h);
  c.fillStyle='#ffda8d';c.beginPath();c.arc(160,351,108,0,TAU);c.fill();
  c.strokeStyle='#f5e4bf';c.lineWidth=4;
  for(let k=0;k<18;k++){
   const t=k*TAU/18;c.beginPath();c.moveTo(160+114*cos(t),351+114*sin(t));c.lineTo(160+132*cos(t),351+132*sin(t));c.stroke()
  }
  print(c,i===2?'EXPLORE':'SUMMER',160,99,262,52);print(c,i===2?'ART':'LOCAL',160,167,264,73);
  print(c,'P',164,366,159,155,'#bb6339','Georgia');
  print(c,'PRINCETON',160,591,277,47);print(c,'NEW JERSEY',160,638,212,25)
 })
}
function curvedLamp(x,z,idx=0,withBanner=true){
 const side=Math.sign(z),a=side>0?-PI/2:PI/2;
 at(x,z,a);trunks.push([x,z,.184]);shadow(0,.153,0,1.792,1.514);
 for(const [base,r,h,q] of [[.143,.228,.107,.216],[.244,.196,.319,.121],[.554,.127,.644,.101],[1.184,.121,.088,.121],[1.245,.084,6.922,.053],[8.14,.091,.142,.031]])pole(0,base,0,r,h,dark,q,12);
 let p=[0,7.149,0];
 for(let i=1;i<=16;i++){
  let u=i/16,next=[-2.883*u,7.149+.541*(1-cos(PI*u))*.5-.099*sin(2*PI*u),0];
  tube(p,next,.045,dark);p=next
 }
 box(-3.021,7.592,0,.844,.132,.393,galv);box(-3.128,7.532,0,.632,.076,.352,0xffefd3);
 box(-2.921,7.712,0,.561,.061,.302,0x565c5b);
 if(!withBanner){at();return}
 for(let s of [-1,1]){
  const k=side>0?2:idx%2;at(x,z,a+(s<0?PI:0));
  if(x!==-104.25&&x!==-117)wall(-s*.507,4.433,.015,.83,1.921,linen,banner(k));
 }
 at(x,z,a);
 for(let y of [4.41,6.354])box(-.504,y,0,1.018,.033,.042,0x9a9992);
 if(idx%3===0)face(parking,0,2.35,.08,.347,.515,.028)
}
// Mast arms, louvers and pedestrian heads at Witherspoon.
for(let side of [-1,1])for(let [idx,x]of D.lamps[side<0?0:1].entries()){
 curvedLamp(x,side*9.07,idx)
}
mats.set('LED',new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
function head(x,y,z,go,housing=0x333532,lamps=3){
 // The four-section repeaters have a lower turn lens, dark in this phase.
 const extra=(lamps-3)*.426;
 box(x,y,z,.557,1.388+extra,.366,housing);
 box(x,y,z+.17,.582,1.384+extra,.063,0xc58b36);
 box(x,y+.026,z+.201,.512,1.33+extra,.044,0x252825);
 for(let i=0;i<lamps;i++){
  const Y=y+.264+i*.426,active=i===lamps-(go?3:1);
  if(i&&housing!==0x333532)box(x,Y-.228,z,.57,.031,.382,0xb07126);
  const pt=(j,r,d)=>xyz(x+r*cos(TAU*j/14),Y+r*sin(TAU*j/14),z+d);
  for(let j=0;j<14;j++){
   quad(xyz(x,Y,z+.249),pt(j,.186,.249),pt(j+1,.186,.249),xyz(x,Y,z+.249),active?go?0x57ffb2:0xff412c:0x322f2a,active?'LED':'base');
   if(j>=9&&j<12)continue;
   const lip=k=>.35+.095*sin(TAU*k/14);
   quad(pt(j,.184,.225),pt(j+1,.184,.225),pt(j+1,.184,lip(j+1)),pt(j,.184,lip(j)),dark)
  }
 }
}
const hand=plate('hand',180,180,(c,w,h)=>{
 c.fillStyle='#191816';c.fillRect(0,0,w,h);c.fillStyle='#ff8a32';c.fillRect(61,80,83,64);
 for(let i=0;i<4;i++)c.fillRect(62+22*i,29+abs(i-1)*12,15,71);
 c.translate(30,76);c.rotate(-.54);c.fillRect(0,0,18,75)
});
// The John Alley blade is on the west (Madewell) curb and points
// into the side street. W615 and B1415 look back at the same face.
const alleyArrow=plate('right one way',512,177,(c,w,h)=>{
 inset(c,w,h,'#222529');c.fillStyle='white';c.beginPath();
 for(let [x,y] of [[485,89],[382,22],[382,42],[41,42],[41,135],[382,135],[382,155]])c.lineTo(x,y);
 c.fill();print(c,'ONE WAY',236,94,316,68,'#222529')
});
for(const {name,x,opening,signal,exit} of D.approaches){
 if(!signal){
  const alley=name==='John St Alley',chambers=name==='Chambers St';
  const X=alley?-181.018:x+(exit?-1:1)*(opening/2+.921),Z=chambers?-11.442:-9.483;
  for(const d of [1,-1]){
   if(alley){
    at(X,Z,d>0?.135:PI+.135);
    face(nameplate('JOHN STREET ALLEY'),0,2.463,.062,1.52,.235,.025);
    face(d>0?alleyArrow:oneWay,0,1.989,.064,1.065,.373,.032);
   }else{
    at(X,Z,d*PI/2);face(nameplate(name),0,2.753,.062,name.length*.145+.33,.36,.025);
    at(X,Z,d>0?0:PI);face(nameplate('Nassau St'),0,3.134,.062,1.61,.357,.025)
   }
  }
  pole(0,.151,0,.042,alley?2.59:3.517,0x757771);trunks.push([X,Z,.09]);continue
 }
 for(const dir of [-1,1]){
  const X=x+dir*(opening/2+1.74),z=dir*9.411;
  at(X,z,-dir*PI/2);
  pole(0,.119,0,.171,7.79,0x454342,.091,12);pole(0,.139,0,.296,.51,0x545251,.247,12);
  tube([0,6.952,0],[-12.25,6.952,0],.092,iron,9);
  tube([0,7.837,0],[-12.03,6.952,0],.032,dark);
  head(-5.53,5.53,.098,true);head(dir>0?-11.98:-9.56,5.53,.098,true);
  // E31 shows both overhead blades. Keep the panels clear of the
  // adjacent signal hoods even on the arm with the closer second head.
  const signX=dir<0?-7.545:-7.853;
  face(nameplate(name),signX,6.075,.024,3.27,.719);
  at(X,z,dir*PI/2);face(nameplate(name),-signX,6.075,.048,3.27,.719);
  at(X,z,-dir*PI/2);
  for(const dx of [-.81,.81])box(signX+dx,6.781,.028,.043,.19,.124,iron);
  for(const y of [-5.53,dir>0?-11.98:-9.56])box(y,6.885,.057,.211,.169,.182,iron);
  face(hand,0,2.41,.261,.53,.516,.26,dark);
  at(X,z,0);face(nameplate('Nassau St'),0,3.222,.283,1.98,.39);
  if(dir===1){tube([0,6.953,0],[-6.68,6.953,0],.089,iron);head(-5.266,5.533,-.021,false)}
  trunks.push([X,z,.276]);
 }
}
// Glass bus shelters, printed timetables, waiting benches and litter baskets.
mats.set('shelter glass',new T.MeshStandardMaterial({transparent:true,depthWrite:false,opacity:.29,metalness:.59,roughness:.12,color:0x91b4c0,side:T.DoubleSide}));
const schedule=plate('bus schedule',192,336,(c,w,h)=>{
 inset(c,w,h,'#e7e2d4','#272e33');c.fillStyle='#225482';c.fillRect(10,9,172,49);print(c,'PRINCETON',96,35,142,20);
 for(let i=0;i<13;i++){c.fillStyle=i%2?'#9ca4a4':'#6a6f72';c.fillRect(21,80+i*17,150-(i%3)*7,4)}
});
function shelter(x,z,angle){
 at(x,z,angle);
 for(let i of [-1,1]){
  for(let j of [-1,1])box(1.575*i,.146,j*.584,.056,2.487,.071,dark);
  box(1.574*i,.404,0,.034,2.109,1.081,linen,'shelter glass');
  wall(.785*i,.336,-.581,1.521,2.163,linen,'shelter glass');
  box(1.573*i,.294,0,.044,.064,1.17,dark)
 }
 box(0,.163,-.586,.061,2.374,.066,dark);
 box(0,.306,-.592,3.21,.052,.062,dark);
 box(0,2.477,0,3.452,.158,1.486,dark);
 for(let i=0;i<12;i++)box(0,2.618+i*.012,0,3.41-.057*i,.018,1.47-.088*i,iron);
 face(schedule,.842,1.09,-.498,.582,1.06,.042,dark);
 for(let i of [-1,1])box(.804*i,.139,-.12,.063,.476,.29,dark);
 box(0,.573,-.136,2.31,.084,.412,0x554635);box(0,.809,-.355,2.33,.142,.063,iron);
 shadow(0,.153,0,4.462,2.22);
 solids.push([x-1.618,z-.615,x+1.618,z+.615])
}
shelter(...D.shelter,0);
streetAsset('bike',-71.624,-9.537,PI*.45,.62);
streetAsset('litter',-81.137,-9.489);
streetAsset('bench',-103.42,-11.132,0,.54);
streetAsset('bench',-111.15,-11.132,0,.54);
streetAsset('hydrant',-96.61,9.356,0,.269);
for(let [x,z,light] of [[-106.86,-9.53],[...D.shelterLamp,true],[-114.32,-9.66],[-84.655,-10.095]]){
 at(x,z);
 // The planter at the shelter is carried by the globe post.
 const lift=light?.44:0;
 pole(0,.142,0,.214,.187,dark);pole(0,.317,0,.151,.456+lift,iron,.076);
 pole(0,.731+lift,0,.128,.262,dark,.354);pole(0,.974+lift,0,.369,.062,dark);
 if(light){
  shadow(0,.157,0,1.227,1.114);
  pole(0,1.315,0,.074,2.061,dark,.055);
  pole(0,3.328,0,.113,.187,dark,.168);
  for(let j=0;j<8;j++){
   const a=(j/8-.5)*PI,b=((j+1)/8-.5)*PI;
   pole(0,3.806+.312*sin(a),0,.206*cos(a),.312*(sin(b)-sin(a)),0xfff2d7,.206*cos(b),10)
  }
  pole(0,4.079,0,.084,.106,dark,.024)
 }
 plant(x,z,1.134+lift,.443,0x9dae73,13);
 for(let i=0;i<32;i++){
   const r=.21+rand()*.201,a=TAU*rand();
   pole(cos(a)*r,1.103+lift+rand()*.218,sin(a)*r,.056,.064,i%3?0xfff4f2:0xd65e77,.072,6)
 }
 trunks.push([x,z,.261])
}
at();
// A contiguous sidewalk edge, with inset tactile panels and storm drains.
for(let x of D.crossings){
 for(let side of [-1,1]){
  const z=side*8.97;
  floor(x,.151,z,1.866,.724,0xb08561);
  for(let i=-8;i<=8;i++)for(let j=-2;j<=2;j++)floor(x+i*.104,.156,z+j*.125,.045,.048,0xd3a470)
 }
}
// Low flower beds on the edge of Palmer Green.
for(let x of [-101.37,-105.81,-109.76,-113.06]){
 // Reedy border along Palmer Green, above the low bulbs and pale flowers.
 for(let k=0;k<26;k++){
  const X=x+1.375*sin(k*3.2257),Z=-9.315+.445*sin(k*4.118);
  for(let i=0;i<9;i++){
   const u=X+.283*sin(i*2.39),v=Z+.221*cos(i*2.39),y=.55+.211*cos(i+k*11);
   quad([X-.025,.261,Z],[X+.025,.261,Z],[u+.012,y,v],[u-.011,y,v],i%2?0xc5bd7b:0x869054)
  }
 }
 for(let j=0;j<36;j++){
  const x1=x+(rand()-.5)*2.67,z=-8.97-.4*rand(),y=.459+.185*rand();
  const col=j%5===0?0xde8054:0xfff6dd;
  wall(x1,y,z,.069,.062,col);floor(x1,y+.055,z,.115,.112,col)
 }
}
for(let [x,s] of [[-257,1],[-233,-1],[-181,1],[-130,-1],[-98,1],[-75,-1],[-23,1],[-12,-1]]){
 floor(x,.027,8.126*s,.998,.521,0x27292b);
 for(let j=-6;j<=6;j++)floor(x+.071*j,.033,8.126*s,.024,.512,0x736860)
}
// The extensions use the same paint wear, type and traffic hardware.
return {strip,trace,double,curve,turn,sharrow,standard,face,nameplate,notice,plate,print,
 tube,head,hand,parking,ped,alleyArrow,doNotEnter,oneWay,speed,mustTurn,bus,schedule,
 parkingGuide,noParking,stopChambers,loading,banner,curvedLamp,yellow,white,wear,colors}
}
