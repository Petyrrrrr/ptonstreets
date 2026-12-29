// The Residences at Palmer Square wrap the southeast corner of Paul
// Robeson Place and Chambers. Seventeen attached units are shown on the
// municipal condominium map. The brick pattern, stoops and oriel depths
// are estimates from the street, documented in evidence/west-returns.md.
import {westLandmarks} from './west-landmarks.js';
import {promenades} from './palmer-residences.js';

const {PI,sin,cos,atan2,hypot}=Math;
const iron=0x262b2c,ash=0xb8ad9d,ivory=0xf7f3ea,stone=0xe2d4bd,
 brick=0xe0b197,slate=0x4b5256,brass=0xab8c59;

function move(h,a,b){
 h.at((a[0]+b[0])/2,(a[1]+b[1])/2,-atan2(b[1]-a[1],b[0]-a[0]));
 return hypot(b[0]-a[0],b[1]-a[1])
}

function details(h){
 const {xyz,box,quad,wall,canvas,solids,rake,floor}=h;
 // A single neutral sash sheet serves the many divided window lights.
 const glass=canvas('Robeson sash',256,352,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#728286');g.addColorStop(.64,'#475055');g.addColorStop(1,'#494238');
  c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle='#eee6d4';
  for(let j=1;j<4;j++){
   c.fillRect(j*w/4-2,0,4,h);c.fillRect(0,j*h/4-2,w,j===2?8:4)
  }
 });
 function win(u,y,f,w=1.066,height=1.939,arched=false){
  // The case is flush against the wall on the back and below the
  // stone drip on top. Only the front, sides and underside are visible.
  const a=w/2+.079,t=y-.053,z=f+.104;
  wall(u,t,z,2*a,height+.114,ivory);
  for(let s of [-1,1]){
   const p=(j,l)=>xyz(u+s*a,j,l);
   quad(p(t,f-.018),p(t,z),p(t+height+.114,z),p(t+height+.114,f-.018),stone)
  }
  floor(u,t,f+.043,2*a,.123,ash);
  wall(u,y,f+.116,w,height,0xe0dfd9,glass);
  wall(u,y-.158,f+.109,w+.334,.103,stone);
  if(!arched)wall(u,y+height+.094,f+.097,w+.335,.136,stone);
  else{
   // The pale lintel rises just over the rectangular window head.
   const r=w*.5+.162;
   const p=(v,t)=>xyz(u+v*r,y+height+.082+.173*(1-v*v)+t,f+.127);
   for(let j=0;j<8;j++){
    const a=j/4-1,b=a+.249;
    quad(p(a,0),p(b,0),p(b,.159),p(a,.159),stone)
   }
  }
 }
 function rail(u,y,f,w,h=.794){
  for(const t of [0,h-.161,h])wall(u,y+t,f,w,.039,iron);
  const n=Math.floor(w/.133);
  for(let i=0;i<=n;i++)wall(u+w*(i/n-.5),y,f,.027,h,iron)
 }
 // Straight front steps and side rails. Private stoops stop behind the
 // through walking strip, with an independent edge at the lowest tread.
 function steps(u,y,f,w,count,run=.283,center=false){
  const rise=(y-.138)/count;
  for(let i=0;i<count;i++){
   const v=f+(count-i-.5)*run,t=.14+(i+1)*rise;
   h.floor(u,t,v,w,run+.009,stone,'concrete');
   wall(u,t-rise,v+run/2,w,rise,0xc9bead)
  }
  const depth=count*run;
  for(const s of center?[-1,0,1]:[-1,1]){
   const x=u+s*(w/2-.038);
   const p=(t,v)=>xyz(x,t,v);
   for(const t of [.107,.825]){
    const a=y+t,b=.146+rise+t;
    quad(p(a,f+.091),p(a+.041,f+.091),p(b+.041,f+depth-.05),p(b,f+depth-.05),iron)
   }
   for(let i=0;i<count;i++){
    const y=.137+(count-i)*rise,z=f+(i+.5)*run;
    wall(x,y,z,.032,.864,iron);
    quad(p(y,z-.016),p(y,z+.016),p(y+.864,z+.016),p(y+.864,z-.016),iron)
   }
   if(s)quad(p(.138,f),p(y,f),p(.138+rise,f+depth),p(.138,f+depth),ash)
  }
  const a=xyz(u-w/2,.145,f),b=xyz(u+w/2,.145,f),c=xyz(u+w/2,.145,f+depth),d=xyz(u-w/2,.145,f+depth);
  const xs=[a[0],b[0],c[0],d[0]],zs=[a[2],b[2],c[2],d[2]];
  solids.push([Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)])
 }
 function entry(u,y,f,wide=false,tone=iron,flat=false){
  const w=wide?2.14:1.754;
  box(u,y,f+.076,w,2.773,.224,stone);
  box(u,y,f+.122,w-.236,2.674,.202,ivory);
  wall(u,y+.021,f+.243,w-.469,2.283,tone);
  for(const k of [-1,1]){
   wall(u+k*(w-.545)*.253,y+.162,f+.252,(w-.651)*.5,.738,tone===iron?0x373838:0x7b413f);
   wall(u+k*(w-.545)*.253,y+1.017,f+.253,(w-.651)*.5,1.118,0x8b806a,'glazing')
  }
  wall(u,y+2.364,f+.239,w-.395,.227,0x766f5c,'glazing');
  wall(u,y+.04,f+.255,w-.54,.14,brass);
  box(u+.352,y+.978,f+.276,.046,.331,.051,brass);
  for(const s of [-1,1]){
   const lx=u+s*(w*.5+.11);
   box(lx,y+1.92,f+.12,.11,.28,.11,iron);
   wall(lx,y+1.98,f+.185,.07,.16,0xffe4a8)
  }
  const t=y+2.717;
  box(u,t,f+.18,w+.26,.144,.394,ivory);
  if(flat)return;
  const p=(v,h)=>xyz(u+v,h,f+.356);
  quad(p(-w*.543,t+.112),p(w*.543,t+.112),p(0,t+.56),p(0,t+.56),stone);
  for(let s of [-1,1])rake(u+s*w*.583,t+.126,u,t+.602,f+.371,.097,ivory)
 }
 return {glass,win,rail,steps,entry}
}

function houses(h){
 const {at,xyz,box,wall,quad,win,rail,steps,entry,rake,solids}=h;
 // The arms behind the street houses enclose three narrower courts.
 // Individual roof heights follow the local strips in the 2015 grid,
 // which separates the taller inland wings from the townhouses.
 for(const [x,z,y,w,d] of [[-189.253,-254.07,16.74,15.815,46.17],[-165.491,-254.39,16.296,14.737,46.445],
   [-145.632,-255.873,12.312,11.501,37.529]]){
  at(x,z);
  box(0,.044,0,w,y,d,0xc7a588,'brickwork',2.215);
  box(0,y-.275,0,w+.264,.273,d+.238,stone);
  solids.push([x-w/2,z-d/2,x+w/2,z+d/2]);
  at(x,z+d/2);
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)win((i-1.5)*w/4,1.158+j*(y-.716)/4,.021,1.363,1.784)
 }

 function row(a,b,n,west=false,start=0){
  const length=move(h,a,b),pitch=length/n,depth=west?12.328:10.846;
  const p=xyz(-length/2,.144,0),q=xyz(length/2,.144,0);
  const r=xyz(-length/2,.144,-depth),s=xyz(length/2,.144,-depth);
  const xs=[p[0],q[0],r[0],s[0]],zs=[p[2],q[2],r[2],s[2]];
  solids.push([Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]);
  for(let j=start;j<n;j++){
   move(h,a,b);
   const u=(j+.5-n/2)*pitch,alt=j%2,side=(alt?-1:1)*(west?-1:1);
   const roof=west?(j===n-1?13.057:11.88):11.719+.144*(j%3);
   const face=j%3===1?-.273:.019;
   box(u,.028,-depth/2+face,pitch,roof,depth,alt?0xe0ba9d:brick,'redbrick',2.183);
   box(u,.068,face+.017,pitch,.751,.19,ash,'masonry',1.533);
   box(u,.818,face+.097,pitch,.158,.273,stone);
   for(const [y,d,col] of [[roof-.428,.228,stone],[roof-.172,.361,ivory],[roof+.017,.441,slate]]){
    box(u,y,face+.066,pitch,.142,d,col)
   }
   const door=u+side*pitch*.271,ground=1.011;
   entry(door,ground,face);
   steps(door,ground,face+.221,1.878,5);
   if(west){
    const bay=u-side*pitch*.171;
    for(const k of [-1,1])win(bay+k*.87,1.501,face+.013,1.166,1.854);
    // A two-storey cream oriel projects above the first pair of windows.
    const r=1.997,b=1.33,reach=1.009;
    for(const s of [-1,1]){
     const a=bay+s*r,c=bay+s*b;
     const p=(u,y,f)=>xyz(u,y,f+face);
     quad(p(a,4.101,.002),p(c,4.101,reach),p(c,10.746,reach),p(a,10.746,.002),ivory);
     for(let y of [4.73,7.996]){
      quad(p(a-.073*s,y,.112),p(c+.069*s,y,.923),p(c+.069*s,y+2.006,.923),
       p(a-.073*s,y+2.006,.112),0x6b706a,'lite');
      quad(p(a-.073*s,y+.979,.122),p(c+.069*s,y+.979,.933),p(c+.069*s,y+1.041,.933),
       p(a-.073*s,y+1.041,.122),ivory)
     }
    }
    box(bay,4.092,face+.504,b*2,6.621,1.022,ivory);
    for(let y of [4.096,7.138,10.571])box(bay,y,face+.481,3.218,.151,1.249,stone);
    for(let y of [4.736,8.008]){
     for(let k of [-1,1])win(bay+k*.607,y,face+1.027,1.04,1.989);
     win(door,y-.113,face+.021,1.102,2.373);
     rail(door,y-.046,face+.334,1.524);
     box(door,y-.104,face+.161,1.664,.138,.474,stone)
    }
   }else{
    const x=u-side*pitch*.177;
    for(let y of [1.558,4.839,8.154]){
     for(const k of [-1,1])win(x+k*.536,y,face+.018,.889,1.931,j%3===0);
     if(y>3)win(door,y,face+.018,1.053,1.941);
     if(y>3&&j%3===2)rail(door,y,face+.229,1.46,.742)
    }
   }
   if((j+1)%3===0||j===0){
    const width=pitch+.298,base=roof-.123,top=base+1.721;
    const point=(x,y,f)=>xyz(x,y,face+f);
    quad(point(u-width/2,base,.368),point(u+width/2,base,.368),point(u,top,.368),point(u,top,.368),
     brick,'redbrick',width/2.186,.863);
    for(const k of [-1,1]){
     const x=u+k*width*.5;
     rake(x,base,u,top,face+.391,.163,stone);
     quad(point(x,base,.411),point(u,top,.411),point(u,top,-3.421),point(x,base,-3.421),slate)
    }
   }
  }
 }
 // Positive façade X points south along Chambers and west along Robeson.
 row([-214.48,-277.232],[-215.922,-231.711],6,true);
 // Finish at the east turret’s tangent. Extending to its axis would
 // put a curved sash through the west entrance and its stone head.
 row([-180.676,-287.241],[-204.226,-288.598],5);
 // The end beside Esther Plaza is a projecting angular bay, built
 // together with its companion across the entry in palmer-residences.js.
 row([-138.417,-281.533],[-171.644,-285.736],6,false,1);
 at()
}

function corner(h){
 const {at,xyz,quad,box,floor,entry,steps,win,solids}=h;
 const towers=[[-212.241,-278.912,2.814],[-205.563,-285.886,2.912]];
 for(const [j,[x,z,r]] of towers.entries()){
  // Short curved bays flank the angled entrance. Texture coordinates
  // advance around the full circumference to keep the courses aligned.
  const n=32;
  for(let i=0;i<n;i++){
   const p=(s,y,d)=>[x+sin(2*PI*s/n)*d,y,z+cos(2*PI*s/n)*d];
   for(const [a,b,d,c] of [[.056,.891,r+.037,ash],[.891,11.644,r,brick],[11.306,11.523,r+.126,stone],[11.534,11.798,r+.248,ivory]]){
    quad(p(i,a,d),p(i+1,a,d),p(i+1,b,d),p(i,b,d),c,c===brick?'redbrick':'base',1,1,.917,
     [i*.264,0,(i+1)*.264,0,(i+1)*.264,(b-a)/2.182,i*.264,(b-a)/2.182])
   }
   quad(p(i,11.798,r+.248),p(i+1,11.798,r+.248),[x,11.798,z],[x,11.798,z],slate)
  }
  const angles=j?[-1.95,-2.637,-3.324]:[-1.423,-2.115,-2.807,-3.499];
  for(const a of angles){
   at(x+r*sin(a),z+r*cos(a),a);
   for(let y of [1.442,4.788,8.133])win(0,y,.022,1.113,2.103,true)
  }
  solids.push([x-r,z-r,x+r,z+r])
 }
 const angle=-2.337;
 at(-208.919,-282.386,angle);
 box(0,.039,-4.333,9.766,11.462,8.143,brick,'redbrick',2.195);
 box(0,4.205,-.107,4.616,7.212,.541,stone);
 box(0,11.296,-.069,4.871,.228,.663,ivory);
 for(const y of [5.066,8.276])for(const k of [-1,1])win(k*.684,y,.204,1.196,2.076);
 entry(0,.962,-.226,true);steps(0,.962,.014,2.513,5);
 floor(0,.148,3.343,3.294,6.912,0xe2d6c4,'concrete',1.641,3.457);
 at()
}

function court(h){
 const {at,xyz,quad,floor,wall,box,steps,solids}=h;
 const a=[-171.642,-285.736],b=[-180.676,-287.241];
 const w=move(h,a,b),r=w/2;
 // The main stair and the adjacent vehicle entrance sit below a lower
 // roof. Keep both openings distinct from the public sidewalk.
 box(0,4.447,-4.424,w,3.964,8.848,brick,'redbrick',2.156);
 box(0,8.173,.076,w+.153,.221,.289,stone);
 box(0,.062,-8.287,w,4.46,.341,0x3e413e);
 for(const [u,span,top] of [[1.891,4.597,3.74],[-2.546,3.177,3.279]]){
  const rad=span/2,rise=.704;
  const f=(t,y,z)=>xyz(u+rad*cos(t),y+rise*sin(t),z);
  for(let i=0;i<18;i++){
   const a=PI*i/18,b=PI*(i+1)/18;
   const p=t=>xyz(u+rad*cos(t),4.447,0);
   quad(f(a,top,0),f(b,top,0),p(b),p(a),brick,'redbrick',.093,.328);
   quad(f(a,top,0),f(a,top,-8.646),f(b,top,-8.646),f(b,top,0),0x916a50,'brickwork',3.97,.17);
   quad(f(a,top,.032),f(b,top,.032),f(b,top+.225,.032),f(a,top+.225,.032),
    i%2?0xb78065:0x96583f)
  }
 }
 for(const k of [-r+.194,-.694,r-.186])box(k,.018,-4.221,.456,4.569,8.442,brick,'redbrick',2.181);
 floor(-2.546,.043,-4.187,3.251,8.4,0x8a8279,'asphalt',1.183,2.91);
 floor(1.891,1.884,-6.142,4.421,4.398,stone,'concrete',2.144,2.218);
 steps(1.891,1.879,-4.067,4.443,11,.331,true);
 for(let i=-2;i<=2;i++)h.win(i*1.719,5.568,.038,.956,1.618);
 solids.push([-180.683,-287.232,-171.611,-277.764]);
 at()
}

function rear(h){
 const {at,box,wall,floor,quad,xyz,mark,solids,plant}=h;
 // The Chambers side of the Hulfish office block ends at a service gate,
 // just before the first raised residential stoop. Keep the curb clear.
 at(-216.662,-217.242,-1.534);
 box(0,.033,-4.454,9.87,5.324,8.908,0xdbb39a,'redbrick',2.237);
 box(0,5.238,.078,10.197,.25,.434,stone);
 // The rate board ends at u = −2.912. Keep the first sill clear.
 for(const u of [-1.841,.614,3.069])h.win(u,1.543,.076,1.353,1.914);
 box(-3.843,1.687,.237,1.862,1.027,.103,0xeeeadd);
 mark('parking',-3.484,2.067,.302,.641,.523,0x2d6645);
 // Left arrow and a separate rate panel. The small prices are unreadable.
 const p=(u,y)=>xyz(u,y,.317),green=0x2d6645;
 wall(-4.103,2.286,.317,.584,.104,green);
 quad(p(-4.586,2.339),p(-4.334,2.125),p(-4.334,2.549),p(-4.334,2.549),green);
 for(let j=0;j<3;j++)wall(-3.845,1.778+j*.082,.318,1.482,.023,iron);
 at();
 solids.push([-216.989,-222.363,-207.391,-212.335]);
 floor(-214.632,.113,-226.473,9.628,9.431,0x9b978b,'asphalt',4.68,4.731);
 box(-219.473,.135,-226.524,.16,.147,7.433,0xdaba49);
 // Green skip, hinged dark top and a short section of slatted gate.
 box(-217.068,.132,-223.944,1.744,1.284,2.778,0x38634c);
 for(let s of [-1,1])box(-217.068,1.405,-223.944+s*.684,1.802,.121,1.347,iron);
 for(let i=0;i<6;i++)box(-217.957,.186,-225.194+i*.487,.063,1.238,.062,0x204632);
 solids.push([-218.001,-225.346,-216.138,-222.494]);
 at(-216.508,-228.832,-1.538);
 for(let j=0;j<17;j++)wall((j-8)*.208,.259,0,.178,1.861,0x545547);
 for(let y of [.27,2.01])box(0,y,.042,3.703,.097,.088,iron);
 for(let j of [-1,0,1])box(j*1.806,.112,.042,.106,2.163,.104,iron);
 solids.push([-216.759,-230.774,-216.336,-226.917]);
 at();
 for(let i=0;i<5;i++)plant(-217.688,-227.081-i*.792,.698,.647,0x7f9655,6)
}

function frontage(h){
 const {at,tree,plant,streetAsset,box,floor}=h;
 streetAsset('hydrant',-220.507,-230.716,0,.229);
 streetAsset('hydrant',-180.902,-292.944,0,.228);
 // The generous front setbacks separate short raised stoops from
 // roadside trees. Position them behind the public path, off the treads.
 at();
 for(let j=0;j<6;j++){
  const z=-235.21-j*7.547;
  const x=-215.835+j*.226;
  floor(x-1.591,.09,z,3.183,7.541,0xb9c19a,'grass',1.876,4.097);
  floor(x-1.531,.113,z+(j%2?-1:1)*2.011,3.078,2.022,0xddd5c7,'concrete',1.975,1.259)
 }
 for(const [x,z,height] of [[-217.338,-240.7,8.772],[-217.294,-254.751,9.641],
   [-216.145,-270.474,9.521],[-214.461,-289.021,7.735],[-201.282,-290.343,9.487],
   [-184.192,-290.131,8.701],[-164.235,-289.889,8.135],[-148.087,-287.523,8.982]]){
  tree(x,z,height,.82);
  // Beyond the older town bound the shared tree() draws only the mesh.
  h.trunks.push([x,z,height*.018]);h.shadow(x,.153,z,1.48,1.48);
  for(let j=0;j<4;j++)plant(x+.552*sin(j*1.561),z+.552*cos(j*1.561),.721,.625,0x819557,6)
 }
 at()
}

export function robesonPlace(h){
 const kit={...h,...details(h),face:(a,b)=>move(h,a,b)};
 houses(kit);corner(kit);court(kit);rear(kit);frontage(kit);
 const wire=westLandmarks(kit);
 promenades(kit,wire);
 h.at()
}
