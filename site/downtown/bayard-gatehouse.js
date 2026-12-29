// Western edge of US 206 above the YWCA. The street-facing garden
// walls, evergreens and timber detail follow the 2026 observations.
// See evidence/bayard-lane.md for the less certain layers behind them.
const {PI,sin,cos}=Math;
const trim=0xf7f3e8,slate=0x55585d,shutter=0x28302e,brick=0xd3a184;

// Broad sprays, turned around the trunk in staggered whorls. Long
// downward branches and tapered crowns distinguish the two spruces
// and the line of mature conifers from the background deciduous trees.
export function needles(h){
 const {at,canvas,pole,quad,trunks}=h;
 const spray=canvas('Bayard conifer spray',256,256,c=>{
  const stroke=(x,y,u,v,b,tint)=>{
   c.strokeStyle=tint;c.lineWidth=b;c.beginPath();
   c.moveTo(x,y);c.lineTo(u,v);c.stroke()
  };
  c.lineCap='round';
  stroke(128,0,128,239,6,'#9c8c75');
  for(let i=0;i<24;i++){
   const y=i*9.411+5,r=101*Math.pow((y+37)/222,.441)*(1-y*y/55741);
   for(let s of [-1,1]){
    const x=r*s*(1+.263*sin(i*7.91+s)),t=37+11*sin(i*4.21+s);
    stroke(128,y,128+x,y+t,4.36,'#9d9f8f');
    for(let j=0;j<12;j++){
     const f=j/12,a=128+x*f,b=y+t*f;
     const v=184+43*cos((i*21+j*17)*.73+s);
     const color='rgb('+v+','+(v+15)+','+(v+7)+')';
     stroke(a,b,a+s*(17+8*sin(i*2.533+j*.8)),b+13+13*cos(i*.39+j*5.2),4.7,color);
     stroke(a,b,a+s*7,b+17+7*sin(i*2.53+j),3.1,color)
    }
   }
  }
 },'leaf');
 return function conifer(x,z,height,r,tint,clearTrunk=0){
  at(x,z);
  pole(0,.027,0,height*.012,height*.921,0x5d5343,height*.005,6);
  trunks.push([x,z,height*.012]);
  const phase=x*.879+z*.142;
  // Shift the whorls independently so the large foreground spruces
  // retain lateral gaps when seen level with the lower branches.
  for(let j=0;j<7;j++){
   const a=.121+j*.124,n=[7,8,8,7,6,5,4][j];
   const b=r*(1-.865*(j/6)**1.317);
   for(let k=0;k<n;k++){
    const f=phase+k*2.62+j*1.473;
    const t=phase+j*2.434+(k+.243*sin(f))*2*PI/n,c=cos(t),s=sin(t);
    const p=(r,v,u)=>[x+c*r-s*u,v,z+s*r+c*u];
    const R=b*(1+.206*cos(f*3.72));
    // Mature street pines have higher crowns than the garden spruces.
    const crown=height-clearTrunk;
    const y=clearTrunk+crown*(a+.063*sin(f*2.357+j*.96));
    const top=clearTrunk+crown*(a+.22-j*.014+.031*cos(f*1.723));
    const w=b*(.786+.112*cos(f)),lean=R*.171*sin(f*2.19);
    quad(p(R,y-w*.18,-w+lean),p(R,y+w*.18,w+lean),
     p(.024,top,w*.293),p(.024,top,-w*.293),tint,spray,1,1,.92+.101*sin(f),null,.833)
   }
  }
  at()
 }
}

function steppingWall(h,border,from,to,y,n,red=false){
 const {box,quad,xyz}=h;
 const w=border(h,from,to,-9.184);
 const tint=red?brick:0xeae5d8;
 for(let j=0;j<n;j++){
  const u=w*((j+.5)/n-.5),level=y+.121*Math.min(j,3);
  box(u,.014,0,w/n,level,.287,tint,red?'redbrick':'stucco',2.109);
  box(u,level,.019,w/n+.017,.117,.363,red?0xbdb5a7:trim);
  if(!red)box(u,level-.139,.143,w/n,.105,.057,trim);
  const p=(v,y,f)=>xyz(u+v*w/(2*n),y,f);
  quad(p(-1,level,-.132),p(1,level,-.132),p(1,.044,-3.958),p(-1,.044,-3.958),
   0xbccd9a,'grass',w/(n*3.915),1.011)
 }
 h.at()
}

function whiteHouse(h,frontage,border,point,conifer){
 const {box,boards}=h;
 const {set,block,lateral,window,ends,chimney,door,hedge,stoop}=
  frontage(h,-510.57,-471.912,1.712);
 // The low wing is offset to the south and set back by just over 4 m.
 block(-10.912,-4.23,9.564,7.396,3.713,trim);
 lateral(-10.912,-4.23,9.564,7.396,3.713,5.751,trim);
 ends(-10.912,-4.23,9.564,7.396,2,[1.048]);
 for(const i of [-1,0,1])window(-10.938+2.754*i,1.059,1.19,1.804,-4.223);
 block(0,-.014,13.222,8.288,6.23,trim,boards,1.193,.528);
 lateral(0,-.014,13.222,8.288,6.23,9.122,trim);
 ends(0,-.014,13.222,8.288,2,[1.111,3.994]);
 for(let j=-2;j<=2;j++){
  if(j)window(j*2.581,1.048,1.044,1.744,0,shutter);
  window(j*2.581,4.047,1.016,1.637,0,shutter)
 }
 door(0,.532,.012,1.089,2.223,shutter);
 box(0,3.071,.457,2.221,.182,1.033,trim);
 stoop(0,.136,1.856,.528,2,9.071);
 chimney(6.198,-4.067,6.062,9.714,1.183);
 hedge(3.989,.841,4.675,.739,.802);
 set(0,-8.304,PI);
 for(let j=-2;j<=2;j++)for(const y of [1.212,4.162])window(j*2.51,y,1.091,1.58);
 set();
 // An opening for the drive precedes the white retaining wall.
 h.floor(-10.952,.041,5.49,3.711,18.965,0x89837d,'asphalt',.559,2.716);
 steppingWall(h,border,-463.105,-482.813,.729,5);
 const line=[[-464.132,11.767,6.309,1.931,0x78925e],[-470.423,13.875,12.147,3.366,0x749199],
  [-474.688,17.743,8.352,2.43,0x57725a],[-479.588,12.347,6.396,1.766,0xb5b472]];
 for(const [z,d,H,r,tint] of line)conifer(point(z,-d),z,H,r,tint)
}

function cleveland(h,frontage){
 const {box,roof,rake,wall,floor,privet}=h;
 const face=frontage(h,-509.26,-504.727,1.702);
 const {set,block,ends,window,door,hedge}=face;
 const plaster=0xfff2d6;
 // 2 Cleveland Lane, looking west from the corner before Oak. Two sash
 // pairs flank a single projecting upper room over a recessed porch.
 block(-.032,-1.741,16.117,12.685,6.504,plaster,'stucco',2.336,.543);
 for(const s of [-1,1]){
  const u=s*5.54;
  box(u,.024,-.872,5.036,6.466,1.764,plaster,'stucco',2.336);
  box(u,.026,-.853,5.041,.519,1.813,0xc6b397,'masonry',1.571);
  for(const i of [-1,1])for(const y of [1.113,4.037]){
   window(u+i*.677,y,1.055,1.783,.024)
  }
  box(u,3.378,.027,3.463,.113,.181,0xe1d0ba);
  // The two square posts are set back from the upper sill.
  box(s*2.642,.564,.368,.288,2.715,.287,trim);
  for(const y of [.579,3.107])box(s*2.642,y,.368,.407,.175,.401,trim)
 }
 box(0,.022,-.469,6.077,.542,2.567,0xbba68e,'masonry',1.586);
 box(0,.54,-.401,6.362,.103,2.661,0xe8dcc6);
 door(0,.644,-1.727,1.339,2.125,shutter);
 for(const s of [-1,1])window(s*1.936,1.191,1.199,1.776,-1.718);
 face.stoop(0,.93,2.166,.636,3,6.809);
 box(0,3.258,-.505,6.349,3.398,2.493,plaster,'stucco',2.336);
 box(0,3.235,.079,6.467,.193,1.602,trim);
 box(0,3.702,.706,5.833,.142,.317,trim);
 for(const k of [-3,-1,1,3]){
  const u=k*.663;
  if(Math.abs(k)===3)window(u,3.953,1.055,1.822,.744);
  else{
   // Diamond muntins in the two center heads.
   wall(u,3.866,.781,1.216,1.997,trim);
   wall(u,3.955,.802,1.055,1.822,0x5a6262,'lite');
   wall(u,3.954,.812,.037,.912,trim);
   wall(u,4.862,.813,1.06,.065,trim);
   for(const s of [-1,1]){
    rake(u,4.892,u+s*.521,5.333,.819,.046,trim);
    rake(u,5.776,u+s*.521,5.333,.819,.046,trim)
   }
  }
 }
 // The low hip rises toward a cross roof on Cleveland. The two cream
 // stacks sit over isolated 9.8 and 10.8 m returns in the 2015 grid.
 box(0,6.271,.033,16.275,.248,.349,trim);
 box(0,6.399,.403,6.695,.259,1.125,trim);
 roof(0,-7.197,16.413,14.765,6.511,2.648,slate);
 roof(0,-.432,6.454,2.546,6.648,.723,slate);
 for(const [u,f,t] of [[-7.192,-5.237,9.785],[6.047,-3.381,10.837]]){
  box(u,6.412,f,1.089,t-6.412,1.197,plaster,'stucco',2.336);
  box(u,t-.094,f,1.277,.182,1.374,0xdecfb9);
  box(u,t+.078,f,1.181,.091,1.286,trim)
 }
 ends(-.032,-.051,16.117,14.382,4,[1.133,4.028]);
 set();
 for(const s of [-1,1]){
  privet(5.162*s,.021,1.693,6.201,1.644,2.719);
  hedge(5.205*s,3.029,6.172,1.418,.641);
  hedge(5.036*s,3.283,5.934,.697,.773)
 }
 privet(7.519,.021,5.192,1.626,1.816,4.527);
 hedge(7.627,5.981,1.989,1.613,.746);
 hedge(-6.417,1.958,2.338,2.209,1.383);
 floor(0,.121,7.383,1.817,1.413,0xcfc5ad,'concrete',.921,.719);
 block(7.538,-7.221,6.531,8.742,7.158,plaster,'stucco',2.336,.549);
 face.gable(7.538,-7.221,6.531,8.742,7.158,10.716,plaster,'stucco');
 block(-10.184,-4.452,4.331,8.694,3.321,trim,'stucco',2.336,.43);
 roof(-10.184,-8.793,4.331,8.694,3.321,.914,slate);
 set(10.812,-11.61,PI/2);
 door(0,.718,.027,1.353,2.316,shutter);
 box(0,.044,.811,3.776,.675,1.688,0xbfb090,'masonry',1.429);
 box(0,3.514,.807,3.926,.194,1.689,trim);
 for(let s of [-1,1])face.column(s*1.559,1.488,.72,3.522);
 face.stoop(0,1.653,2.182,.709,3,6.822);
 // The opposite house turns its principal gable to Cleveland Lane.
 const home=frontage(h,-535.267,-544.047,.169);
 home.block(2.986,0,12.876,11.174,6.969,0xe5decf);
 home.gable(2.986,0,12.876,11.174,6.969,10.96,0xe5decf);
 home.ends(2.986,0,12.876,11.174,3,[1.221,4.384]);
 home.chimney(3.632,-4.718,8.853,11.497);
 for(let i=-2;i<=2;i++){
  if(i)home.window(2.986+i*2.468,1.214,1.062,1.829,0,shutter);
  home.window(2.986+i*2.468,4.526,1.031,1.742,0,shutter)
 }
 home.window(2.986,7.539,1.128,1.423);
 home.door(2.986,.692,.037,1.175,2.228,shutter);
 box(2.986,.045,.883,3.514,.649,1.784,0xb7ab97);
 box(2.986,3.485,.814,3.713,.216,1.802,trim);
 for(let i of [-1,1])home.column(2.986+i*1.441,1.564,.693,3.517);
 home.stoop(2.986,1.791,2.179,.691,3,12.194);
 home.block(-6.461,-.133,6.04,7.239,3.294,0xe1ddcf);
 home.lateral(-6.461,-.133,6.04,7.239,3.294,4.547,0xe1ddcf);
 for(let i of [-1,1])box(-6.461+i*1.448,.134,-.124,2.512,2.538,.171,trim,h.boards,2.211);
 h.at()
}

function gatehouse(h,frontage,point,border){
 const {at,box,wall,rake,canvas,boards,quad,xyz}=h;
 const timber=0x3d3935;
 // Alternate perpendicular brick pairs, then turn the bond 45 degrees.
 const brickwork=canvas('Bayard gatehouse nogging',256,256,c=>{
  c.fillStyle='#d7baa4';c.fillRect(0,0,256,256);
  c.translate(128,128);c.rotate(PI/4);
  const w=256/(8*Math.SQRT2);
  for(let y=-10;y<=10;y++)for(let i=-10;i<=10;i++){
   const n=(i+y+24)%4;
   if(n%2)continue;
   c.fillStyle=['#ce8464','#b97054','#ca7c5b','#b36d53'][(i+2*y+36)%4];
   c.fillRect(i*w+.84,y*w+.84,w*(n?1:2)-1.68,w*(n?2:1)-1.68)
  }
 });
 const z=-570.132,x=point(z,-11.649);
 const face=frontage(h,x,z,1.756);
 face.block(0,0,2.852,3.919,2.494,0x515358,boards,1.191,.364);
 face.gable(0,.017,2.852,3.919,2.491,4.343,0xffffff,brickwork,0x434341);
 box(0,2.363,.052,3.012,.167,.171,timber);
 box(0,1.06,.097,2.418,.108,.234,0xb5a890);
 for(const i of [-1,0,1]){
  const u=i*.731;
  box(u,1.156,.038,.746,.783,.133,0x827e72);
  wall(u,1.213,.115,.633,.635,0x364448,'lite');
  box(i*.551,2.463,.079,.122,i?1.17:1.742,.136,timber)
 }
 for(const s of [-1,1]){
  rake(s*1.576,2.478,0,4.354,.212,.123,timber);
  for(let i=0;i<9;i++){
   const x=t=>s*(.513+.711*t),y=t=>2.516+.717*(1-t)**1.639;
   rake(x(i/9),y(i/9),x((i+1)/9),y((i+1)/9),.187,.111,timber)
  }
 }
 // The mapped main house sits far behind the gate. The street view
 // resolves the small foreground structure. Its rear garden is hidden.
 const house=frontage(h,-543.684,-577.117,1.65);
 house.block(0,.007,6.315,20.056,6.515,0xded4c1);
 house.gable(0,.007,6.315,20.056,6.515,8.922,0xded4c1);
 house.ends(0,.007,6.315,20.056,5,[1.233,4.287]);
 for(let i of [-1,1])for(let y of [1.189,4.177])house.window(i*1.501,y,1.189,1.552);
 house.block(-5.39,-2.782,4.469,6.301,6.412,0xe5dbcc);
 house.lateral(-5.39,-2.782,4.469,6.301,6.412,8.043,0xe5dbcc);
 for(let y of [1.212,4.233])house.window(-5.302,y,1.046,1.586,-2.759);
 steppingWall(h,border,-563.752,-575.76,.41,4,true);
 steppingWall(h,border,-579.839,-585.806,.518,2,true);
 // Taller wood fence above the ivy bank, south of the low brick line.
 const run=border(h,-535.55,-563.57,-9.257);
 const n=Math.ceil(run/2.381);
 for(let j=0;j<n;j++){
  const a=run*(j/n-.5),b=a+run/n;
  const p=(u,f,y)=>xyz(u,y,f);
  quad(p(a,0,.102),p(b,0,.102),p(b,-2.646,1.526),p(a,-2.646,1.526),
   0x829853,'grass',1.111,1.139);
  box((a+b)/2,1.311,-2.657,b-a,1.627,.154,0xb89d7f,boards,1.571);
  box(a,1.393,-2.568,.126,1.658,.148,0x927558);
  const [x,,z]=xyz((a+b)/2,0,-1.629);
  h.plant(x,z,1.032,1.241,0x678450,7)
 }
 at()
}

function blueHouse(h,frontage,point,conifer){
 const {box,wall,roof,rake,boards}=h;
 const {block,set,ends,column,door,stoop,window,hedge,chimney}=
  frontage(h,-535.216,-596.481,1.757);
 const tint=0x3a4a59;
 block(0,0,13.274,14.968,6.809,tint,boards,1.132,.861);
 roof(0,-7.484,13.417,15.217,6.805,3.431,0x655c54);
 ends(0,0,13.274,14.968,4,[1.228,4.343]);
 chimney(4.727,-6.626,7.453,10.947);
 for(const j of [-2,-1,0,1,2]){
  const u=j*2.494;
  if(j)window(u,1.379,1.079,1.822);
  window(u,4.356,1.079,1.685)
 }
 set(0,-14.99,PI);
 for(let j=-2;j<=2;j++)for(let y of [1.339,4.347])window(j*2.498,y,1.114,1.661);
 set();
 box(0,6.877,-3.003,4.343,1.976,4.528,tint,boards,1.231);
 box(0,8.815,-3.035,4.603,.207,4.808,trim);
 box(0,9.002,-3.035,4.711,.126,4.904,slate);
 for(let i=-1;i<=1;i++)window(i*1.241,7.188,.911,1.252,-.733);
 door(0,.942,.018,1.394,2.369,0x243139);
 box(0,.025,1.159,6.312,.927,2.333,0xb69a80,'masonry',1.427);
 box(0,3.974,1.165,6.471,.206,2.551,trim);
 for(const k of [-1,1]){
  for(let i of [-1,1])column(k*2.647+i*.241,2.089,.945,4.012,.161);
  hedge(k*4.788,1.485,3.417,.977,1.041)
 }
 const a=3.312,b=4.178,t=5.836;
 const peak=h.xyz(0,t,2.492);
 h.quad(h.xyz(-a,b,2.492),h.xyz(a,b,2.492),peak,peak,0x343735);
 for(const k of [-1,1]){
  const p=(u,y,f)=>h.xyz(u,y,f);
  h.quad(p(k*a,b,2.669),p(k*a,b,-.036),p(0,t,-.036),p(0,t,2.669),slate,h.slates,1.27,1.52);
  rake(k*a,b,0,t,2.699,.161,trim);
  rake(k*1.948,b,.034*k,t-.157,2.592,.078,trim)
 }
 wall(0,b,2.589,.085,t-b,trim);
 stoop(0,2.317,2.529,.941,4,17.201);
 for(const [z,d,H,r,tint] of [[-588.844,14.586,11.997,3.268,0x526e51],
  [-591.84,19.467,9.422,2.675,0x7a939a],[-600.457,13.978,13.779,3.129,0x4c6f68]]){
  conifer(point(z,-d),z,H,r,tint)
 }
}

function tallScreen(h,frontage,border,point,conifer){
 const {at,box,canvas,wall,privet}=h;
 const back=frontage(h,-561.488,-615.59,1.691);
 back.block(0,0,17.038,9.218,6.211,0xe2dbce);
 back.lateral(0,0,17.038,9.218,6.211,8.756,0xe2dbce);
 back.ends(0,0,17.038,9.218,3,[1.039,3.982]);
 for(let i=-3;i<=3;i++){
  if(i)back.window(i*2.385,1.013,1.017,1.728);
  back.window(i*2.385,3.977,1.017,1.516)
 }
 back.door(0,.742,.014,1.189,2.249);
 back.stoop(0,.219,1.745,.747,3,3.881);
 for(const [u,w,d] of [[-5.689,5.684,2.677],[5.764,5.581,5.009]]){
  back.block(u,-9.173,w,d,5.711,0xddd5c6);
  back.gable(u,-9.173,w,d,5.711,7.674,0xddd5c6)
 }
 const home=frontage(h,-550.26,-653.463,1.663);
 home.block(0,0,10.784,8.62,6.442,0xe8e3d5);
 home.lateral(0,0,10.784,8.62,6.442,8.689,0xe8e3d5);
 home.ends(0,0,10.784,8.62,2,[1.054,4.172]);
 for(let j=-1;j<=1;j++){
  if(j)home.window(j*3.865,1.196,1.294,1.683,0,shutter);
  home.window(j*3.865,4.038,1.294,1.634,0,shutter)
 }
 home.door(0,.691,.039,1.254,2.308);
 home.stoop(0,.223,1.763,.697,3,4.189);
 for(let [a,b,y] of [[-586.114,-594.007,1.979],[-596.814,-609.562,2.013],
  [-610.431,-619.208,1.617],[-625.163,-640.828,1.636],[-641.198,-661.204,1.651]]){
  const width=border(h,a,b,-9.643);
  privet(0,.027,0,width,y,1.314)
 }
 for(let i=0;i<15;i++){
  const z=-604.985-4.291*i;
  if(i===4)continue;
  const x=point(z,-12.849-2.761*(i%2));
  conifer(x,z,13.174+4.138*sin(1.946*i),2.913+.751*cos(i*2.193),[0x4c6854,0x455c4c,0x5f7456][i%3])
 }
 const oval=canvas('Bayard address oval',192,112,c=>{
  c.fillStyle='#333735';c.beginPath();c.ellipse(96,56,95,54,0,0,2*PI);c.fill();
  c.strokeStyle='#d8cbaf';c.lineWidth=3;
  c.beginPath();c.ellipse(96,56,87,47,0,0,2*PI);c.stroke();
  c.fillStyle='#ede5ca';c.font='bold 55px Georgia';c.textAlign='center';c.fillText('104',96,75)
 },'leaf');
 const z=-619.961,x=point(z,-9.534);
 at(x,z,1.326);
 box(0,.028,0,.117,1.328,.114,shutter);
 wall(0,1.034,.098,.658,.394,0xffffff,oval);
 const drive=frontage(h,point(-622.73,-9.161),-622.73,1.754);
 drive.set();
 // Bridge the raised grass verge to the curb at the mouth of the drive.
 const p=(s,y,f)=>h.xyz(s*2.1165,y,f);
 h.floor(0,.041,-17.799,4.233,32.937,0x948b7f,'asphalt',.581,3.752);
 h.quad(p(-1,.041,-1.33),p(1,.041,-1.33),p(1,.164,.358),p(-1,.164,.358),
  0x948b7f,'asphalt',.581,.204);
 for(const s of [-1,1])h.quad(p(s,.02,-1.33),p(s,.02,.358),p(s,.164,.358),p(s,.041,-1.33),0x807974);
 h.floor(0,.164,1.743,4.233,2.774,0x948b7f,'asphalt',.581,.338);
 at()
}

export function bayardGatehouse(h,frontage,point,border){
 const conifer=needles(h);
 whiteHouse(h,frontage,border,point,conifer);
 cleveland(h,frontage);
 gatehouse(h,frontage,point,border);
 blueHouse(h,frontage,point,conifer);
 tallScreen(h,frontage,border,point,conifer);
 h.at()
}
