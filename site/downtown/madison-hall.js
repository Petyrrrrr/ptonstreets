// The long range across from 20 Nassau, the office ramp in its notch
// and the projecting end of the dining hall next to Holder Tower.
const {PI,sin,hypot}=Math;
const door=-253.108,office=-235.013;

function hallGlass({canvas}){
 return canvas('Madison tracery',328,596,(c,w,h)=>{
  const outline=(x,y,r,a,b)=>{
   c.beginPath();c.moveTo(x-r,b);c.lineTo(x-r,y);
   c.bezierCurveTo(x-r,y-a*.53,x-r*.55,y-a*.822,x,y-a);
   c.bezierCurveTo(x+r*.55,y-a*.822,x+r,y-a*.53,x+r,y);
   c.lineTo(x+r,b);c.closePath()
  };
  const stroke=(tone,width)=>{c.strokeStyle=tone;c.lineWidth=width;c.stroke()};
  const surround=(n)=>{
   stroke('#4c4136',n+7);stroke('#ad987c',n+4);stroke('#e4ceb0',n)
  };
  const pane=(x,y,r,a,b)=>{
   outline(x,y,r,a,b);
   c.save();c.clip();
   for(let j=0;j<35;j++){
    for(let i=-1;i<4;i++){
     c.fillStyle=sin(j*11.294+i*2.218+x)>0?'#f0e4bd1c':'#0c171c22';
     c.beginPath();
     const v=x+(i-1.5)*25+(j%2)*12.5,t=j*18;
     c.moveTo(v,t-18);c.lineTo(v+12.5,t);c.lineTo(v,t+18);c.lineTo(v-12.5,t);
     c.closePath();c.fill();stroke('#272525',1.39)
    }
   }
   c.restore();
   outline(x,y,r,a,b);
   surround(5)
  };
  outline(w/2,204,w/2-13,190,h-14);
  const color=c.createLinearGradient(0,16,0,h);
  color.addColorStop(0,'#2e2b27');color.addColorStop(.49,'#5c625c');color.addColorStop(1,'#343331');
  c.fillStyle=color;c.fill();
  for(let k of [-1,1]){
   const x=w/2+k*71;
   for(let j of [-1,1])pane(x+j*34,251,32,57,h-22);
   outline(x,223,68,94,h-21);surround(7);
   c.beginPath();c.arc(x,174,19,0,PI*2);surround(4);
   for(let d of [-1,1]){
    c.beginPath();c.moveTo(x+d*4,212);c.quadraticCurveTo(x+d*8,184,x+d*50,182);
    stroke('#bea581',7)
   }
  }
  // The upper foil and both sub-arches share the central mullion.
  const m=w/2;
  for(let s of [-1,1]){
   c.beginPath();c.moveTo(m,173);
   c.bezierCurveTo(m+s*6,135,m+s*42,127,m+s*68,129);
   c.quadraticCurveTo(m+s*88,130,m+s*119,98);
   surround(6);
   c.beginPath();c.moveTo(m+s*68,129);
   c.quadraticCurveTo(m+s*23,105,m+s*21,46);
   c.lineTo(m,24);surround(5)
  }
  c.beginPath();c.arc(m,94,39,0,PI*2);c.fillStyle='#383934';c.fill();surround(5);
  c.beginPath();
  for(const [x,y,k] of [[0,-16,2],[16,0,-1],[0,16,0],[-16,0,1]]){
   c.arc(m+x,94+y,16,k*PI/2,(k+2)*PI/2)
  }
  c.closePath();c.fillStyle='#535550';c.fill();stroke('#d8c6a6',4);
  c.fillStyle='#bea889';c.fillRect(m-4,134,8,h-151);
  for(let y of [309,409,508]){
   c.fillStyle='#342d23';c.fillRect(18,y,w-36,4);
   c.fillStyle='#998064';c.fillRect(18,y+4,w-36,2)
  }
  outline(w/2,204,w/2-13,190,h-14);surround(15)
 },'cutout')
}

function windowHood({xyz,quad,light,cut,edge},x){
 // Follow the same two cubic curves as the tracery. The three bands
 // cast a shallow reveal at pedestrian height and turn over the glass.
 for(const k of [-1,1]){
  const p=(i,r,f)=>{
   const t=i/8,v=1-t,u=1-1.35*v*t*t-t*t*t;
   const a=1.59*v*v*t+2.466*v*t*t+t*t*t;
   return xyz(x+k*(1.788+r)*u,6.559+(2.287+r)*a,f)
  };
  for(let i=0;i<8;i++){
   const strip=(a,b,z,w,col)=>quad(p(i,a,z),p(i+1,a,z),p(i+1,b,w),p(i,b,w),col);
   strip(-.019,-.019,.113,.264,edge);
   strip(-.019,.104,.264,.332,i%2?cut:light);
   strip(.104,.153,.332,.021,cut)
  }
 }
}

function diningHall(g){
 const {at,box,wall,pole,stone,ash,cut,light,edge,scale,slates,quad,xyz,mass,stack,
  gable,lights,pointed,path,stairs,pin}=g;
 const glass=hallGlass(g);
 // The south eave of the hall sits above the north. Carry the common
 // ridge across the two slopes without a gap at the end walls.
 const l=-281.02,r=-236.55,n=22.031,s=32.27,z=28.325,top=16.44;
 mass(l,r,n,s,10.364);
 at();box((l+r)/2,10.353,(s+z)/2,r-l,2.378,s-z,ash,stone,scale);
 for(const [f,y] of [[n-.187,10.39],[s+.181,12.757]]){
  quad([l-.071,y,f],[r+.071,y,f],[r+.071,top,z],[l-.071,top,z],
   0x837e76,slates,(r-l)/2.415,hypot(y-top,z-f)/1.83)
 }
 for(const x of [l,r]){
  quad([x,10.35,n],[x,10.35,s],[x,12.742,s],[x,top,z],ash,stone,4.5,2.58,1,
   [0,0,4.5,0,4.5,1.05,2.763,2.58])
 }
 box((l+r)/2,top-.06,z,r-l+.221,.173,.23,edge);
 for(let x of [-274.04,-257.63])stack(x,32.32,12.16,19.07,1.871,1.563);
 for(let x of [-238.66,-243.527,-262.99])stack(x,23.869,8.79,x===-238.66?14.977:18.443,1.241,1.102);
 at(0,n,PI);
 for(const [a,b,d] of [[.356,.291,.379],[9.456,.107,.316],[10.122,.234,.442]]){
  box(-(l+r)/2,a,.088,r-l,b,d,cut)
 }
 // Individual dressed stones along the string course under the hall
 // windows. Recess the mortar behind their slightly uneven lower edges.
 box(-(l+r)/2,1.467,.08,r-l,.269,.224,0x796956);
 const blocks=45,span=(r-l)/blocks;
 for(let i=0;i<blocks;i++){
  const u=-r+(i+.5)*span;
  box(u,1.471+.007*sin(8*i),.171,span-.014,.251,.205+.012*sin(21*i),
   [0xc9b69c,0xbcae98,0xc1b199,0xcdbba6,0xc7b39a][i%5])
 }
 const openings=[-276.721,-270.852,-264.983,-259.114,-247.104,-241.235];
 for(const [i,x] of openings.entries()){
  const u=-x;
  wall(u,1.843,.113,3.883,7.171,i%2?0xece9df:0xffffff,glass);
  windowHood(g,u);
  box(u,1.862,.142,.088,5.504,.174,cut);
  for(let j of [-1,1]){
   box(u+j*1.86,1.734,.131,.173,4.832,.337,cut);
   box(u+j*1.739,1.823,.171,.061,4.699,.254,edge);
   box(u+j*.862,1.896,.083,.068,4.288,.167,light)
  }
  for(let j=0;j<4;j++){
   const x=u+(j-1.5)*.989;
   box(x,1.697,.175,.975,.167,.422,j%2?light:cut);
   box(x,1.464,.194,.974,.231,.244,j%2?0xb9a388:edge)
  }
  for(let j of [-1,0,1])lights(u+j*.771,.605,.016,.528,.662,1,0,0x817a6b,false)
 }
 // Stepped plinths and course ends at the piers, well clear of the glass.
 for(let x of [-280.611,-273.787,-267.917,-262.048,-256.18,-250.05,-244.169,-236.923]){
  box(-x,.03,.258,.648,9.768,.752,ash,stone,scale);
  for(let [y,w,d] of [[.242,.906,.978],[1.414,.842,.924],[5.367,.792,.884],[9.699,.849,.951]]){
   box(-x,y,.294,w,.179,d,cut)
  }
  box(-x,9.818,.173,.508,.524,.487,ash,stone,scale)
 }
 // Porch on the long north wall. Its gable rises into the slate slope.
 mass(door-2.455,door+2.455,20.537,n+.19,9.826);
 at(door,20.537,PI);
 gable(0,9.8,.004,4.937,13.564,5.86);
 for(let side of [-1,1]){
  box(side*2.191,.08,.139,.481,9.953,.427,ash,stone,scale);
  for(let y of [1.51,5.017,9.759])box(side*2.191,y,.146,.559,.161,.555,cut)
 }
 pointed(0,.961,.103,2.461,4.697,1.302,{door:true,border:.255,color:0x49382b});
 for(let i of [-1,1]){
  box(i*1.486,.871,.201,.18,2.527,.234,light);
  box(i*1.538,3.286,.222,.279,.175,.286,cut)
 }
 box(0,5.053,.169,4.644,.161,.417,cut);
 lights(0,5.463,.011,2.57,2.951,3,.656);
 lights(0,9.58,.022,1.292,1.336,2,0);
 pole(0,13.483,.041,.117,.498,cut,.014,5);
 path(door,15.663,17.16,3.902);
 stairs(door,17.16,18.848,20.535,3.902,5,.157,.96,[-1.326,1.326]);
 at();
 for(let k of [-1,1]){
  const u=door+k*1.728;
  box(u,.117,17.395,.496,.912,.489,ash,stone,scale);
  box(u,1.009,17.395,.553,.139,.574,cut);
  box(u,.16,19.105,.384,.803,2.948,cut)
 }
 pin('Madison Hall','10 University Pl',door,20.537,r-l,door+.217,8.87,.307,['Rockefeller College'])
}

function offices(g){
 const {at,box,wall,quad,xyz,cut,edge,lights,pointed,ridge,path,rail,privet,steps,walks}=g;
 ridge(-236.55,-233.24,25.168,36.248,6.72,8.419);
 ridge(-233.276,-226.973,24.032,36.259,7.375,10.817);
 at(office,25.168,PI);
 pointed(0,.77,.063,1.138,3.536,.823,{door:true,color:0x48342c});
 wall(.886,1.688,.094,.135,.171,0x4b4a40);
 lights(0,4.184,.017,1.497,1.807);
 at(-230.131,24.032,PI);
 lights(0,1.03,.029,4.035,2.126,5);
 for(const u of [-1.073,1.073])lights(u,4.521,.023,1.634,1.862);
 for(let t of [.352,3.798,7.11])box(0,t,.082,6.303,.138,.284,cut);
 // The Nassau office ramp is 1.27 m between rails and rises 1 in 12.
 // Its run and the length of its upper landing are visual estimates.
 const n=16.124,s=23.494,base=.157,t=base+(s-n)/12;
 path(office,15.675,n,1.624,base,0xded5c0,false);
 path(office,s,25.173,1.624,t,0xdcd5cc,false);
 const p=(i,f,y)=>[office+i*.812,y,f];
 for(let k of [-1,1]){
  quad(p(k,n,.012),p(k,n,base),p(k,s,t),p(k,s,.012),edge);
  privet(office+k*1.292,.061,(n+s)/2,.674,.768,s-n+.288);
  rail(office+k*.664,n,s,base,t,24.811)
 }
 for(let i=0;i<5;i++){
  const end=(side,j)=>p(side,n+(s-n)*j/5,base+(t-base)*j/5);
  quad(end(-1,i),end(1,i),end(1,i+1),end(-1,i+1),0xdcd5cc,'concrete',.84,.771)
 }
 walks?.push([office-.507,15.675,office+.507,24.88]);
 steps?.push([office-.83,n-.014,office+.83,25.19,t+.021,.126])
}

// Cloister and Eagle ranges behind the street wall. Their simplest
// silhouettes complete the court without extending the public route.
function rear(g){
 const {at,box,xyz,quad,mass,ridge,lights,solids,ash,stone,scale,slates}=g;
 ridge(-288.42,-281.016,24.031,30.495,7.75,11.7);
 at(-284.736,24.031,PI);
 for(let y of [1.31,4.743])lights(0,y,0,4.834,1.855,6);
 ridge(-266.618,-226.443,40.016,52.929,7.343,11.87);
 mass(-253.911,-236.47,32.109,40.157,7.167);
 ridge(-227.12,-217.544,18.504,94.752,10.06,15.336,true);
 mass(-217.544,-213.175,29.498,53.454,5.453);
 mass(-217.687,-210.778,53.413,60.559,7.144);
 mass(-217.587,-209.027,84.678,93.355,8.565);
 at(-270.635,58.449,-.147);
 box(0,.022,0,11.263,8.617,35.305,ash,stone,scale);
 for(let i of [-1,1]){
  quad(xyz(5.742*i,8.589,-17.743),xyz(5.742*i,8.589,17.743),
   xyz(0,13.762,17.743),xyz(0,13.762,-17.743),0x767572,slates,14.7,3.244);
  const z=i*17.621;
  quad(xyz(-5.624,8.589,z),xyz(5.624,8.589,z),xyz(0,13.762,z),xyz(0,13.762,z),ash,stone,4.8,2.2)
 }
 solids.push([-278.896,41.72,-262.504,76.187]);
 mass(-270.55,-259.906,75.814,79.713,8.216);
 at(-270.635,58.449,-.147-PI/2);
 for(let i=-3;i<=3;i++)for(let y of [1.11,4.8])lights(i*4.671,y,5.65,2.604,2.234,3,.79,0xd8d4c7,false);
 at()
}

export function madisonHall(g){
 rear(g);
 diningHall(g);
 offices(g);
 g.at()
}
