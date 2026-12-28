// The two narrow courts sit between the Nassau buildings and the
// residential stretch of Bank. Vehicle positions illustrate the dated
// views. The public route stays on the street and the two walks.
const {PI,cos,sin,hypot,atan2}=Math;
const chalk=0xf1eadd,rail=0x313634,poleColor=0x75593e;
const theta=Math.atan(15.06/131.1);
const bank=z=>-302.59+(z+45.26)*15.06/131.1;
const xAt=(z,d)=>bank(z)+d/cos(theta);

function car({at,models,trunks,shadow},kind,x,z,a,tone,y=.034){
 at(x,z,a);
 models.push([kind,x,y,z,a,tone]);
 trunks.push([x,z,1.27,a]);
 shadow(0,y+.013,0,3.46,6.064);
 shadow(0,y+.014,0,2.681,5.67)
}

function backCourts(h){
 const {at,xyz,wall,box,pole,quad,boards,sash,solids,trunks}=h;
 const paint=0xd4d1ca,slate=0x6b6b67;
 // The one-storey return ends in a grey service face. The higher white
 // wing behind it and the rear of No. 6 make a stepped edge to the lot.
 at(-311.816,-43.39,PI);
 box(0,.056,.036,14.109,4.564,.091,0xc3c1b8,'stucco',2.348);
 for(const u of [-2.848,.781]){
  box(u,.027,.123,3.354,3.151,.128,slate);
  wall(u,.079,.202,3.196,2.999,paint,boards,1,1.61);
  for(let i=-2;i<=2;i++)wall(u+i*.586,2.355,.221,.486,.354,0x565958,'lite')
 }
 box(4.237,.028,.111,1.315,2.675,.124,paint);
 wall(4.237,.049,.192,1.191,2.568,0x736d62);
 wall(4.237,1.194,.207,.863,1.023,0x656f73,'lite');
 for(const u of [-6.813,6.741])pole(u,.024,.178,.072,4.62,slate);
 box(0,4.496,.121,14.338,.168,.341,slate);
 at(-314.31,-40.45,PI);
 for(const u of [-1.242,1.242])sash(u,4.939,1.051,1.578,.021,{cols:2,rows:4,shade:.444});
 box(0,7.164,.055,6.014,.149,.239,paint);
 at(-321.414,-42.91,PI);
 for(const u of [-1.104,1.104]){
  box(u,1.268,.057,1.418,1.377,.176,0x918a80);
  for(let j=0;j<10;j++)wall(u,1.38+j*.121,.166,1.212,.082,slate)
 }
 const surf=0xaba8a1;
 function pad(a,b,c,d){
  const p=([x,z])=>[x,.031,z];
  quad(p(a),p(b),p(c),p(d),surf,'asphalt',hypot(a[0]-b[0],a[1]-b[1])/9,hypot(b[0]-c[0],b[1]-c[1])/9)
 }
 const sw=[-326.313,-43.392],nw=[-328.555,-63.884];
 pad(sw,[-304.736,-43.392],[xAt(-49,-2.247),-49],[-326.882,-49]);
 pad([-326.882,-49],[xAt(-49,-3.556),-49],[xAt(-65.991,-3.556),-65.991],nw);
 const direction=(a,b)=>{
  const angle=-atan2(b[1]-a[1],b[0]-a[0]);
  at((a[0]+b[0])/2,(a[1]+b[1])/2,angle);
  return hypot(b[0]-a[0],b[1]-a[1])
 };
 // Tan screen at the western limit. White pickets along the house side.
 const end=direction(sw,nw);
 box(0,.062,0,end,1.994,.132,0xad8763,boards,1.18);
 for(let j=0;j<=7;j++)box(end*(j/7-.5),.038,0,.142,2.144,.191,0x9c7753);
 const width=direction(nw,[xAt(-65.991,-3.913),-65.991]);
 for(const y of [.253,.827])wall(0,y,.016,width,.083,chalk);
 const n=Math.ceil(width/.143);
 for(let i=0;i<=n;i++){
  const u=width*(i/n-.5);
  wall(u,.122,.035,.082,.867,chalk);
  const peak=xyz(u,1.058,.035);
  quad(xyz(u-.041,.989,.035),xyz(u+.041,.989,.035),peak,peak,chalk)
 }
 for(let i=0;i<=6;i++)box(width*(i/6-.5),.026,0,.129,1.077,.116,chalk);
 // Nose-in parking on the north side of the lot.
 const colors=[0xbac1c8,0x2d383d,0xebe7e1,0x776358,0xb7b4ae,0x343844,0x6e777a,0xdeddd7];
 for(let j=0;j<8;j++){
  const z=-62.006;
  at(bank(z),z,theta);
  const [a,,b]=xyz(-5.084-j*2.411,0,-.793+.183*sin(j*3.438));
  car(h,j%3?'sedan':'estate',a,b,PI+theta+.026*cos(j*2.863),colors[j])
 }
 car(h,'sedan',-324.792,-53.812,theta-PI/2,0xbebdb9);
 // The rear stair on the east and the two brick piers frame a second
 // driveway. Keep its edge close to the outer face of the sidewalk.
 const limit=z=>[xAt(z,3.559),z];
 pad(limit(-53.154),[-284.323,-53.154],[-284.323,-73.971],limit(-73.971));
 at(-298.464,-53.1,PI);
 wall(0,1.124,.081,1.387,2.483,chalk);
 wall(0,1.153,.092,1.218,2.381,0x4e5755);
 wall(0,2.149,.109,.981,1.201,0x6a736d,'lite');
 for(let j=0;j<6;j++)box(0,.038,1.433-j*.259,1.317,.184*(j+1),.259,0xb6a899);
 for(const k of [-1,1]){
  const p=(f,y)=>xyz(k*.608,y,f);
  quad(p(.083,1.973),p(.083,2.033),p(1.504,1.144),p(1.504,1.084),rail);
  for(const v of [.113,1.484])box(.608*k,.033,v,.054,v<.5?1.967:1.091,.061,rail)
 }
 solids.push([-299.122,-54.662,-297.806,-53.1]);
 for(const z of [-55.567,-61.963]){
  const x=xAt(z,4.102);
  at(x,z,theta);
  box(0,.041,0,.538,1.176,.556,0xd3ac97,'redbrick',1.893);
  box(0,1.209,0,.632,.117,.649,0xd3c2a6);
  trunks.push([x,z,.282])
 }
 function fence(a,b){
  const span=direction(a,b);
  for(let v of [.263,.981,1.073])wall(0,v,.016,span,.042,rail);
  const n=Math.ceil(span/.126);
  for(let i=0;i<n;i++)wall(span*((i+.5)/n-.5),.134,.018,.031,1.017,rail);
  const m=Math.ceil(span/2.243);
  for(let i=0;i<=m;i++)box(span*(i/m-.5),.035,0,.074,1.146,.084,rail)
 }
 const near=z=>[xAt(z,4.087),z];
 fence(near(-54.997),near(-55.55));
 fence(near(-61.964),near(-73.342));
 fence(near(-73.342),[-289.065,-74.67]);
 // A yellow warning board and convex traffic mirror share a pole.
 childWarning(h,xAt(-63.948,-3.936),-63.948);
 at()
}

function childWarning({at,box,wall,pole,quad,xyz,canvas,trunks},x,z){
 const label=canvas('Bank watch for children',256,256,c=>{
  c.fillStyle='#efbf36';c.fillRect(0,0,256,256);
  c.strokeStyle='#212416';c.lineWidth=5;c.strokeRect(9,9,238,238);
  c.fillStyle='#212416';c.textAlign='center';
  c.font='bold 47px Arial';
  c.fillText('WATCH',128,112,221);
  c.fillText('CHILDREN',128,169,221)
 });
 at(x,z,.572);
 pole(0,.085,0,.042,2.856,0x6b6e61,.038,7);
 box(0,2.289,.035,.716,.737,.064,0x8d8e86);
 wall(0,2.306,.084,.684,.704,0xffffff,label);
 const point=(j,r,f)=>{
  const a=j*PI/10;
  return xyz(r*cos(a),1.826+r*sin(a),f)
 };
 for(let j=0;j<20;j++){
  const a=point(j,.314,.096),b=point(j+1,.314,.096);
  quad(a,point(j,.363,.089),point(j+1,.363,.089),b,0xa65035);
  const mid=point(0,0,.187),tone=j<10?0x9fb2b4:j<13||j>16?0x717867:0x857e77;
  quad(a,b,mid,mid,tone)
 }
 trunks.push([x,z,.057]);at()
}

function utilities({at,box,pole,wall,quad,rake,trunks}){
 // Tight bundles of wires follow the west curb. The individual spans
 // and drops are schematic. Only the curved lamp at the bend is modeled.
 const line=[-48.526,-66.372,-91.392,-122.021,-148.952,-175.491]
  .map(z=>[xAt(z,-3.952),z]);
 for(const [i,[x,z]] of line.entries()){
  at(x,z,theta);
  pole(0,.044,0,.156,9.812,poleColor,.098,8);
  box(0,8.89,0,1.383,.133,.154,poleColor);
  for(const k of [-1,1])box(k*.567,9.009,0,.103,.181,.081,rail);
  for(let y of [5.471,5.649,7.656])box(.089,y,0,.127,.073,.27,rail);
  trunks.push([x,z,.149]);
  if(i===line.length-1){
   box(0,2.268,.176,.608,.615,.039,0xe1b630);
   for(let j=0;j<8;j++){
    const u=j/8,v=(j+1)/8;
    const y=t=>6.829+1.176*(1-(1-t)**2);
    rake(2.124*u,y(u),2.124*v,y(v),.157,.073,0x8b9392)
   }
   rake(.034,6.289,1.132,7.713,.147,.046,0x858d8b);
   box(2.242,7.848,.128,.731,.216,.317,0x878e87);
   box(2.279,7.779,.128,.526,.083,.362,0xe5e1cc)
  }
  const [a,b]=i?line[i-1]:[-304.797,-43.153];
  for(const [d,y,r] of [[.561,9.131,.016],[-.561,9.131,.016],[.115,7.69,.021],
   [.116,5.68,.042],[.116,5.502,.029]]){
   if(!i&&y>6)continue;
   const p=(t,h)=>[a+(x-a)*t+d,(i?y:3.947+t*(y-3.947))-.317*4*t*(1-t)+h,b+(z-b)*t];
   for(let j=0;j<8;j++){
    const l=j/8,u=(j+1)/8;
    quad(p(l,-r),p(u,-r),p(u,r),p(l,r),rail)
   }
  }
 }
 // The red fence closes the northward view beyond the corner.
 at(-315.41,-185.092,-.006);
 box(0,.023,0,29.467,1.841,.139,0x9a5748);
 for(let i=0;i<=12;i++)box((i-6)*2.45,.072,.068,.149,1.953,.157,0x834b40);
 for(let i=0;i<126;i++)wall((i-62.5)*.232,.097,.084,.033,1.748,0x743f33);
 at()
}

export function bankDetails(h){
 backCourts(h);utilities(h);
 // Tree crowns in the older height survey lie over the breaks between
 // porches. Leave the narrow walks, stairs, and camera positions clear.
 for(const [z,d,height] of [[-85.661,4.108,10.044],
  [-94.127,-4.164,11.894],[-120.912,-4.129,11.081],[-134.795,-4.021,14.601],
  [-146.401,4.189,6.051]]){
  h.tree(xAt(z,d),z,height,.762)
 }
 for(const [x,z,height] of [[-323.687,-186.884,15.428],[-316.949,-187.227,16.451],
  [-310.334,-187.994,13.28]])h.tree(x,z,height,.944);
 // Bank is one-way, with curb parking on the east. Use oriented vehicle
 // obstacles to keep the middle of the lane and both sidewalks open.
 for(const [z,kind,tone] of [[-91.441,'sedan',0xc4c0b7],[-99.699,'sedan',0x414746],
  [-129.588,'estate',0xd8d7d4],[-142.413,'sedan',0x365366],[-147.988,'sedan',0xe3dfda]]){
  car(h,kind,xAt(z,1.361),z,PI+theta,tone,.016)
 }
 h.at()
}
