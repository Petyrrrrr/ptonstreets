// Two raised porches facing the Palmer House wall. The front garden
// steps and the second flights to the porches are separate. There is
// no public shortcut through either lot.
const {PI,sin,cos}=Math;
const chalk=0xf6f3e8,ivory=0xefe8da,iron=0x283333,stone=0xb6a692;
const green=0x304639,slate=0x535862,roof=0x444d53;

function villaGarden(h,frontage){
 const {box,xyz,quad,floor,plant}=h;
 const {set}=frontage;
 const reach=12.834,porch=.268;
 const gate=1.086;
 set();
 const width=18.465;
 const from=-1.521,to=reach-1.48;
 box(0,.042,(to+from)/2,width,.699,to-from,0x958371,'masonry',1.292);
 floor(0,.748,(to+from)/2,width-.01,to-from-.01,0xb4b98f,'grass',3.42,2.169);
 const walk=2.468;
 floor(gate,.769,(to+porch)/2,walk,to-porch+.197,0xcbbda9,'concrete',1.373,5.337);
 for(let j=0;j<4;j++){
  const top=.769-.155*j;
  box(gate,.027,to+.177+j*.357,walk+.172,top-.027,.362,stone,'masonry',1.292);
  box(gate,top-.052,to+.188+j*.357,walk+.249,.062,.366,0xd6ccba)
 }
 // Timber stairs under the villa roof.
 for(let j=0;j<5;j++){
  const top=1.492-.144*j;
  box(gate,.732,porch+.162+j*.322,walk,top-.732,.327,ivory);
  box(gate,top-.034,porch+.172+j*.322,walk+.07,.043,.351,chalk)
 }
 for(const k of [-1,1]){
  const x=gate+k*(walk/2-.041);
  function rail(f,t,d,r,tint){
   for(let j=0;j<=3;j++)box(x,t-r*j/3,f+d*j/3,.051,.827,.052,tint);
   const p=(s,y)=>xyz(x,t-r*s+y,f+d*s);
   quad(p(0,.802),p(1,.802),p(1,.872),p(0,.872),tint)
  }
  rail(to,.77,1.446,.607,iron);
  rail(porch,1.602,1.67,.721,chalk);
  const [a,,b]=xyz(gate+k*3.883,0,to-1.297);
  plant(a,b,2.182,1.863,0x637f45,17);
  plant(a+.15,b+.317,1.486,1.412,0x728552,10)
 }
}

function tenBayard(h,front){
 const {box,wall,quad,xyz,floor,sash,roof:hip}=h;
 const f=front(h,-457.192,-60.624,1.65726);
 const {set,block,ends,window,chimney,rail,door,hedge}=f;
 // The porch and the shallow wrap cover a lower level at the mapped
 // front line. The taller, inset north block has three actual stories.
 block(-2.272,-16.421,6.543,15.939,6.843,0xe2dcd0);
 f.gable(-2.272,-16.421,6.543,15.939,6.843,9.923,0xe2dcd0);
 ends(-2.272,-16.421,6.543,15.939,4,[1.419,4.678]);
 block(5.636,-9.009,9.03,9.141,10.679,ivory);
 hip(5.636,-13.58,9.07,9.173,10.678,1.596,slate);
 ends(5.636,-9.009,9.03,9.141,3,[1.363,4.733,8.068],green);
 for(let y of [1.368,4.756,8.082])for(let u of [5.795,8.686])window(u,y,1.086,1.973,-8.998,green);
 block(-1.059,-1.818,11.594,14.763,9.921,chalk,h.boards,1.463,1.639);
 hip(-1.059,-9.201,11.748,14.826,9.918,3.514,slate);
 ends(-1.059,-1.818,11.594,14.763,4,[2.213,6.341],green);
 chimney(-4.737,-10.119,10.172,14.86,1.048);
 chimney(4.362,-13.804,9.827,14.168,.95);
 // A single dormer and twin narrow upper lights on the left.
 // Extend the cheeks into the main hip at the height of the dormer
 // eaves. The ridge meets the slope farther upslope than the cheeks.
 box(-3.326,10.077,-4.867,2.798,2.162,4.85,ivory);
 f.gable(-3.326,-2.44,2.788,6.05,12.203,12.975,chalk);
 for(let j of [-1,1])window(-3.326+j*.567,10.236,.874,1.671,-2.434);
 set(0,-1.818);
 for(let u of [-4.726,-1.438,2.742]){
  sash(u,6.274,1.281,2.281,.038,{rows:4,shutter:green});
  if(u<0)sash(u,2.177,1.311,2.363,.031,{rows:4,shutter:green})
 }
 door(1.086,1.649,.036,1.392,2.389,0x283532);
 h.fanlight(1.086,4.553,.198,.869,.457,chalk,5);
 for(let j=-6;j<=6;j++){
  const u=j*.91-1.036;
  for(let k of [-1,1])box(u+k*.112,9.321,.163,.097,.563,.427,chalk);
  box(u,9.754,.144,.478,.158,.494,ivory)
 }
 box(-1.044,9.145,.189,11.836,.119,.371,ivory);
 box(-1.07,9.834,.156,12.286,.193,.603,chalk);
 set();
 box(-.181,.054,-.781,13.395,1.584,2.096,ivory,'Bank porch lattice',1.317);
 box(-.181,5.242,-.804,13.738,.206,2.288,chalk);
 box(-.181,5.449,-.842,13.928,.097,2.45,roof);
 for(let u of [-6.461,-2.955,-.384,2.549,6.214]){
  box(u,1.612,.072,.156,3.651,.188,chalk);
  for(let y of [1.638,1.891,4.842,5.096])box(u,y,.072,.247,.122,.257,ivory);
  for(let k of [-1,1]){
   const p=(d,y)=>xyz(u+k*d,y,.106);
   quad(p(.052,4.511),p(.792,5.217),p(.624,5.229),p(.041,4.897),chalk)
  }
 }
 rail(-3.451,.093,1.658,6.123);rail(4.416,.099,1.653,3.658);
 villaGarden(h,f);
 hedge(-6.422,8.572,4.477,1.413,.953);
 hedge(7.162,8.741,4.037,1.493,.99);
 floor(12.439,.051,-7.263,3.289,40.364,0x989491,'asphalt',1.431,15.224);
 h.at()
}

const siding=0xc8baaa,wood=0x50372c,stonework=0xaba6a0,cap=0xd0c9bc;
const porch=3.074,deck=1.629;

// The road falls toward the driveway. Keep the house, square posts
// and projecting upper bay on one datum above the sloping foundation.
function hotel(h,f){
 const {box,wall,quad,xyz,sash}=h;
 const {set,block,ends,chimney,lateral}=f;
 // The long back extension recedes from both corners of the main
 // façade. Its roof turns perpendicular to the original gambrel.
 block(-1.428,-10.669,13.86,8.616,7.808,siding);
 f.gable(-1.433,-10.69,13.838,8.62,7.81,11.987,siding);
 ends(-1.428,-10.669,13.86,8.616,3,[1.854,5.179]);
 block(.078,-19.07,5.934,3.511,7.846,siding);
 f.gable(.078,-19.07,5.934,3.511,7.846,10.667,siding);
 block(-9.11,-6.987,2.284,13.54,4.167,siding);
 block(0,0,15.993,11.618,7.834,siding,h.boards,1.462,1.611);
 lateral(0,0,15.993,11.618,7.831,12.083,siding,10.936,0x666760);
 ends(0,0,15.993,11.618,4,[2.044,5.337]);
 for(let k of [-1,1]){
  chimney(k*1.973,-3.412,10.765,12.91,.849);
  for(let a of [3.537,6.473]){
   const u=k*a;
   sash(u,2.127,1.241,1.817,.014,{cols:3,rows:6,shutter:green});
   sash(u,5.077,1.176,1.991,.018,{cols:3,rows:6,shutter:green})
  }
 }
 // The center dormer is paired. The side dormers each have one light.
 for(let u of [-5.224,0,5.224]){
  const w=u?1.636:3.046;
  box(u,8.031,-.806,w,1.781,2.181,siding,h.boards,1.462);
  box(u,9.716,-.801,w+.205,.101,2.331,chalk);
  box(u,9.812,-.801,w+.302,.103,2.394,roof);
  for(let x of u?[u]:[-.694,.694])sash(x,8.285,1.12,1.333,.284,{rows:4})
 }
 // The two angled cheeks carry narrower sashes. Each projects clear
 // of the porch roof, whose seams stop at the base of this bay.
 const shape=[[-2.319,-.071],[-1.509,2.117],[1.509,2.117],[2.319,-.071]];
 function rim(y,t,lip,tint,key){
  const p=(i,Y)=>xyz(shape[i][0]+(i<2?-lip:lip),Y,shape[i][1]+lip);
  for(let i=0;i<3;i++)quad(p(i,y),p(i+1,y),p(i+1,y+t),p(i,y+t),tint,key,
   (i===1?3.018:2.333)/1.462,t/1.462);
  for(let Y of [y,y+t])quad(p(0,Y),p(1,Y),p(2,Y),p(3,Y),tint)
 }
 rim(4.482,3.197,0,siding,h.boards);
 rim(4.623,.134,.069,chalk);
 rim(7.458,.236,.081,ivory);
 rim(7.689,.12,.147,chalk);
 rim(7.808,.068,.161,roof);
 for(let k of [-1,1]){
  set();
  sash(k*.696,4.974,1.103,2.089,2.12,{rows:6});
  set(1.914*k,1.023,k*Math.atan2(2.188,.81));
  sash(0,4.974,.947,2.089,0,{rows:6})
 }
 set();
 // Recessed entry framed by a pair of pale casings on the dark porch.
 f.door(0,deck,.022,1.667,2.116,wood);
 box(0,-.018,1.498,16.228,deck+.018,3.152,0xb29c83,'Bank porch lattice',1.327);
 box(0,deck-.14,1.537,16.31,.14,porch,wood);
 box(0,4.13,1.557,16.478,.167,3.406,wood);
 const p=(u,v,y=0)=>xyz(u,4.323+.152*(3.464-v)+y,v);
 quad(p(-8.267,3.472),p(8.267,3.472),p(8.267,-.116),p(-8.267,-.116),roof);
 for(let j=-14;j<=14;j++){
  const u=j*.561,v=Math.abs(j)<3?2.105:-.083;
  quad(p(u,3.469),p(u,v),p(u,v,.041),p(u,3.469,.041),iron)
 }
 box(0,4.171,3.354,16.571,.167,.255,wood);
 for(const k of [-1,1]){
  const end=(f,y)=>p(k*8.267,f,y);
  quad(end(3.472,0),end(-.116,0),end(-.116,-.177),end(3.472,-.177),wood);
  for(let i of [1.781,4.714,7.817]){
   const u=i*k;
   box(u,deck,2.803,.249,4.147-deck,.276,wood);
   for(let y of [deck,deck+.24,3.871,4.016])box(u,y,2.803,.326,.123,.347,wood);
   for(let j of [-1,1]){
    h.rake(u,3.483,u+j*.657,4.125,2.846,.087,wood);
    h.rake(u,3.648,u+j*.486,4.125,2.932,.081,wood)
   }
  }
  ironRail(h,k*1.788,k*7.819,2.816,deck,deck,2)
 }
 // A small oval over the entry, lettering on the same atlas as the
 // hanging panel. Omit the fine crest, which is hidden from the walk.
 const oval=(q,z,a)=>xyz(.851*q*cos(a),3.976+.312*q*sin(a),z);
 for(let i=0;i<24;i++){
  const a=i*PI/12,b=a+PI/12;
  quad(oval(0,3.502,a),oval(1,3.502,a),oval(1,3.502,b),oval(0,3.502,b),wood);
  quad(oval(.921,3.512,a),oval(1,3.512,a),oval(1,3.512,b),oval(.921,3.512,b),0xbfa774)
 }
 h.mark('peacock',0,3.988,3.52,1.035,.163,chalk);
 h.mark('inn',0,3.828,3.52,.466,.134,chalk)
}

// Inclined iron panels with narrow pickets and a continuous top rail.
function ironRail(h,a,b,v,y,t,posts){
 const {box,quad,xyz}=h;
 const n=Math.ceil(Math.abs(b-a)/.136);
 for(let j=0;j<=n;j++){
  const q=j/n;
  box(a+(b-a)*q,y+(t-y)*q+.122,v,.021,.741,.023,iron)
 }
 for(let j=0;j<=posts;j++){
  const q=j/posts;
  box(a+(b-a)*q,y+(t-y)*q,v,.059,.926,.062,iron)
 }
 const p=(u,Y,d)=>xyz(u,Y,v+d);
 for(let r of [.112,.85]){
  for(let k of [-.028,.028])quad(p(a,y+r,k),p(b,t+r,k),p(b,t+r+.051,k),p(a,y+r+.051,k),iron);
  quad(p(a,y+r+.051,-.028),p(b,t+r+.051,-.028),p(b,t+r+.051,.028),p(a,y+r+.051,.028),iron)
 }
}

// Short level return then a sloping walk along the driveway. The
// distant end is screened. Keep the drive clear around the back.
function driveSide(h,f){
 const {box,xyz,quad}=h;
 f.set(7.926,0,PI/2);
 const a=-3.068,b=-.891,c=10.539,d=1.127,last=.121;
 const panel=(l,r,y,t)=>{
  const p=(x,Y,z)=>xyz(x,Y,z);
  quad(p(l,y,0),p(r,t,0),p(r,t,d),p(l,y,d),0x987f6c);
  quad(p(l,y,d),p(r,t,d),p(r,-.017,d),p(l,-.017,d),0x887460,'Bank porch lattice',Math.abs(l-r),1.73);
  ironRail(h,l,r,d-.086,y,t,Math.ceil((r-l)/2.36))
 };
 panel(a,b,deck,deck);
 panel(b,c,deck,last);
 box(a+.061,-.017,d/2,.124,deck+.017,d,wood);
 for(let i=0;i<=5;i++){
  const x=b+(c-b)*i/5,y=deck+(last-deck)*i/5;
  box(x,-.017,d-.051,.17,y+.973,.151,wood);
  box(x,y+.954,d-.051,.218,.073,.217,ivory)
 }
 f.set();
 ironRail(h,7.809,8.98,2.815,deck,deck,1);
 f.set(-8.019,0,-PI/2);
 ironRail(h,.11,2.814,0,deck,deck,1);
 f.set()
}

// Six visible stone risers at each end of the terrace. Rail posts sit
// on treads, with a short level return at each end of the sloped bar.
function flight(h,v,top,bottom,width,run){
 const {box,quad,xyz}=h;
 const rise=(top-bottom)/6;
 for(let j=0;j<6;j++){
  const y=top-rise*j,z=v+(j+.5)*run;
  box(0,bottom-.036,z,width,y-bottom+.019,run+.006,stonework,'masonry',1.224);
  box(0,y-.053,z+.013,width+.068,.053,run+.041,cap)
 }
 for(let k of [-1,1]){
  const u=k*(width/2-.106);
  for(let i of [0,2,5])box(u,top-i*rise-.014,v+(.5+i)*run,.048,.898,.05,iron);
  const p=(q,d,r)=>xyz(u+d,top+.853-q*rise+r,v+(.5+q)*run);
  for(let d of [-.034,.034])quad(p(0,d,0),p(5,d,0),p(5,d,.059),p(0,d,.059),iron);
  quad(p(0,-.034,.059),p(5,-.034,.059),p(5,.034,.059),p(0,.034,.059),iron);
  for(let i of [0,5])box(u,top+.853-i*rise,v+(i?5.933:.067)*run,.068,.059,run,iron)
 }
}

function gardenLight(h,u,v){
 const {pole,box}=h;
 pole(u,-.013,v,.146,.396,iron,.11);
 pole(u,.383,v,.091,1.666,iron,.054);
 for(let y of [.388,1.949])pole(u,y,v,.103,.083,iron,.088);
 pole(u,2.006,v,.081,.169,iron,.158,6);
 pole(u,2.172,v,.141,.43,0xffedba,.214,6);
 pole(u,2.589,v,.261,.066,iron,.256,6);
 pole(u,2.648,v,.248,.162,iron,.049,6);
 pole(u,2.81,v,.064,.078,iron,.02,6);
 for(let i=0;i<6;i++){
  const a=PI*i/3;
  box(u+.166*cos(a),2.164,v+.166*sin(a),.024,.449,.024,iron)
 }
}

function flower(h,u,y,v,i){
 const {quad,xyz}=h;
 const tint=[0xf4aaa2,0xf0d2c2,0xd95362,0xf9e1d0,0xf68185][i%5];
 const r=.055+.017*cos(i*7);
 const q=(x,a,z)=>xyz(u+r*x,y+r*a,v+r*z);
 quad(q(-1,.25,0),q(0,-.8,.4),q(1,.36,0),q(.34,.76,-.18),tint);
 quad(q(.07,.92,-1),q(.32,-.59,-.2),q(-.23,-.18,1),q(-.17,.78,.6),tint)
}

// Curl the retaining wall back toward the bottom steps. The entire
// coping and its planting sit behind the independent western sidewalk.
function borders(h,k,landing){
 const {box,quad,xyz,pole,plant}=h;
 const center=3.264,r=2.093,end=k===1?6.847:7.861;
 const base=10.017,top=landing+.047;
 const pt=(i,q,y)=>{
  const a=i*PI/24;
  return xyz(k*(center-(r+q)*cos(a)),y,base+(r+q)*sin(a))
 };
 // Preserve the original inn’s 436 leaf quads across these beds and
 // the hedge by the drive to keep seeded planting stable farther north.
 const pos=(u,v,y,R,col,n)=>{
  const [x,,z]=xyz(u,0,v);
  plant(x,z,y,R,col,n)
 };
 function roses(u,v,i){
  const y=top+.118+.048*sin(1.831*i);
  pos(u,v,y,.345,0xb0c183,5);
  for(let j=0;j<4;j++){
   const a=i*4+j;
   flower(h,u+.149*cos(a*2),y+.167+.087*sin(a*5),v+.167*sin(a*2),a)
  }
 }
 for(let i=0;i<12;i++){
  const j=i+1;
  for(let q of [0,-.554])quad(pt(i,q,-.022),pt(j,q,-.022),pt(j,q,top-.075),pt(i,q,top-.075),
   stonework,'masonry',.218,.95);
  for(let q of [.042,-.593])quad(pt(i,q,top-.095),pt(j,q,top-.095),pt(j,q,top),pt(i,q,top),cap);
  quad(pt(i,.042,top),pt(j,.042,top),pt(j,-.593,top),pt(i,-.593,top),cap);
  const hub=xyz(k*center,landing-.074,base);
  quad(hub,pt(i,-.554,landing-.074),pt(j,-.554,landing-.074),hub,0xa5b281,'grass');
  const a=(i+.5)*PI/24;
  roses(k*(center-(r-.269)*cos(a)),base+(r-.269)*sin(a),i)
 }
 const w=end-center,u=k*(center+w/2);
 box(u,-.016,base+1.022,w,landing-.022,2.046,stonework,'masonry',1.312);
 box(u,top-.093,base+1.816,w+.036,.093,.631,cap);
 for(let j=0;j<10;j++)roses(k*(center+w*(j+.5)/10),base+1.827,j+12);
 for(let j=0;j<4;j++)pos(k*(2.749+(end-2.749)*j/4),11.043,landing+.233,.654,0x879761,7);
 for(let j=0;j<2;j++)pos(k*1.819,6.345+j*1.682,landing+.236,.484,0x7f9a61,8);
 // Urns flank the path clear of the handrails.
 for(let v of [5.174,9.636]){
  const x=k*1.766;
  box(x,landing-.082,v,.53,.18,.533,iron);
  pole(x,landing+.093,v,.207,.167,iron,.104);
  pole(x,landing+.253,v,.105,.302,iron,.376,10);
  pole(x,landing+.544,v,.404,.097,iron,.383,10);
  pos(x,v,landing+.757,.448,0xb4cb85,9);
  for(let j=0;j<7;j++)flower(h,x+.215*cos(j),landing+.96+.07*cos(7*j),v+.21*sin(j),j)
 }
 gardenLight(h,k*1.856,11.979);
 for(let j=0;j<3;j++){
  if(k===1){
   const x=4.223+.654*sin(j*2.37),z=8.68+.613*cos(j*2.37);
   pos(x,z,landing+3.294-.451*j,1.097,0x9aaf72,8);
   for(let i=0;i<9;i++)flower(h,x+.531*cos(i),landing+3.312-.441*j+.423*sin(i),z+.496,i)
  }else pos(-2.843-j*.631,9.437,landing+.311,.593,0x829857,8)
 }
 if(k===1){
  pole(4.236,landing-.121,8.68,.115,2.994,0x64503e,.054);
  for(let j of [-1,1])h.rake(4.236,landing+1.282,4.236+j*.764,landing+2.664,8.695,.092,0x64503e)
 }
 // A pair of planters below the outer brackets.
 pos(k*3.326,2.864,landing+3.122,.379,0x9db875,8);
 pole(k*3.326,landing+2.83,2.864,.139,.204,wood,.273);
 pole(k*3.326,landing+3.023,2.864,.016,.472,iron,.016,4)
}

// Two red umbrellas on the raised south patio. The pale one shades a
// host stand down beside the service lane, outside the garden.
function umbrella(h,u,v,y,tint,host=false){
 const {box,pole}=h;
 const r=host?1.331:1.484;
 pole(u,y-.017,v,.043,2.743,wood,.035,7);
 pole(u,y+2.24,v,r,.578,tint,.044,8);
 pole(u,y+2.132,v,r,.117,tint,r,8);
 box(u,y+2.788,v,.094,.094,.091,wood);
 for(let j=0;j<8;j++){
  const a=PI*j/4;
  pole(u+r*cos(a),y+2.124,v+r*sin(a),.014,.131,ivory,.014,4)
 }
 if(host){
  box(u,y-.054,v,.537,1.113,.573,wood);
  box(u,y+1.054,v,.75,.093,.747,iron)
 }else{
  pole(u,y,v,.143,.689,iron,.079,7);
  box(u,y+.668,v,1.049,.074,1.051,0xa2856c)
 }
}

function terrace(h,f,high){
 const {box,floor,quad,xyz}=h;
 const low=.162,landing=(high+low)/2;
 // Leave a break for the short garden connection on the drive side.
 function slab(l,r,a,b){
  const u=(l+r)/2,v=(a+b)/2;
  box(u,-.018,v,r-l,landing-.046,b-a,stonework,'masonry',1.292);
  floor(u,landing-.019,v,r-l,b-a,0xc8b79e,'concrete',(r-l)/1.823,(b-a)/1.823)
 }
 slab(-7.861,3.521,2.994,10.017);
 slab(3.521,6.847,2.994,6.203);
 slab(3.521,6.847,7.884,10.017);
 floor(0,landing,6.54,2.551,6.961,0xe3d7c6,'concrete',1.373,3.681);
 for(let i=0;i<7;i++)floor(0,landing+.004,5.302+i*.713,2.539,.015,0x998a79);
 flight(h,porch,high,landing,2.237,.326);
 flight(h,10.009,landing,low,2.217,.317);
 for(let k of [-1,1])borders(h,k,landing);
 umbrella(h,-6.066,5.153,landing-.018,0xb72f29);
 umbrella(h,-3.693,7.618,landing-.018,0xc03a30);
 const p=(u,y,v)=>xyz(u,y,v);
 quad(p(3.515,landing-.02,6.202),p(3.515,landing-.02,7.886),
  p(6.324,.708,7.886),p(6.324,.708,6.202),0xd9c9b4,'concrete',.971,1.478);
 for(let i=0;i<3;i++)box(6.49+.334*i,-.013,7.044,.337,.722-i*.192,1.688,cap,'concrete',1.326);
 f.set()
}

// Keep the two roadside signs on one sheet. Opaque backgrounds carry
// the thin cream lettering when the banner is viewed along the lane.
function bayardSigns({canvas,quad,xyz}){
 const key=canvas('Bayard Lane signs',1024,1024,c=>{
  c.fillStyle='#85523a';c.fillRect(0,0,512,1024);
  for(let j=0;j<190;j++){
   c.fillStyle=j%2?'#f5d8b310':'#241d1611';
   c.fillRect(19+283*cos(j*.43),j*5.39,329,1.9)
  }
  c.strokeStyle='#d9b88d';c.lineWidth=4;c.strokeRect(19,44,474,936);
  // Small, original fan ornament in place of the crest.
  c.strokeStyle='#f2dcaa';c.lineWidth=5;
  for(let j=-2;j<=2;j++){
   c.beginPath();
   c.ellipse(256+33*j,231+9*j*j,15,43,-.372*j,0,2*PI);c.stroke()
  }
  c.fillStyle='#f3dec2';c.fillRect(177,343,158,4);c.fillRect(96,651,320,4);
  c.fillStyle='#fff4d9';c.textAlign='center';
  c.font='bold 83px Georgia';c.fillText('PEACOCK',256,476,422);
  c.font='bold 76px Georgia';c.fillText('I N N',256,576,327);
  c.font='bold 35px Georgia';c.fillText('RESTAURANT & BAR',256,749,383);
  c.fillText('BOUTIQUE HOTEL',256,807,365);
  c.save();c.translate(512,0);c.scale(2,2);
  c.fillStyle='#f4f3e9';c.fillRect(0,0,256,320);
  c.fillStyle='#2c578c';c.beginPath();c.arc(128,97,82,0,2*PI);c.fill();
  c.fillStyle='#fff';c.font='bold 143px Arial';c.fillText('P',128,149);
  c.fillStyle='#222725';c.fillRect(0,191,256,56);
  c.beginPath();c.moveTo(25,284);c.lineTo(69,256);c.lineTo(69,311);c.closePath();c.fill();
  c.fillRect(66,277,151,14);
  c.fillStyle='#fff';c.font='bold 28px Arial';c.fillText('PARKING GARAGE',128,229,235);
  c.restore()
 });
 return (y,v,w,t,garage=false)=>{
  const x=garage?.506:.006,r=x+.488,b=garage?.38:.005;
  const pt=(u,Y)=>xyz(u*w,Y,v);
  quad(pt(-.5,y),pt(.5,y),pt(.5,y+t),pt(-.5,y+t),0xffffff,key,1,1,1,[x,b,r,b,r,.994,x,.994])
 }
}

// Short, weathered timber rails on the north side of the drive. Stop
// where the visible length disappears into the Mann–Osborn hedge.
function driveFence(h,f){
 const {box,xyz,plant}=h;
 f.set(14.338,10.136,PI/2+.022);
 for(let u of [-1.928,0,1.928]){
  box(u,-.063,0,.111,1.008,.127,0xaea89c);
  box(u,.937,0,.126,.041,.136,0xc8c1b2)
 }
 for(let y of [.371,.751])box(0,y,-.074,3.951,.103,.066,0xbeb6a7);
 for(let j=0;j<4;j++){
  const [x,,z]=xyz(-1.129+j*.874,0,1.082);
  plant(x,z,.84-.091*sin(j),.779,0x87a05b,7)
 }
 f.set()
}

// The sign is on the roadside verge. The drive already crosses the
// sidewalk on a light apron before the darker pavement beyond it.
function verge(h,f){
 const {box,pole,xyz,trunks,floor}=h;
 f.set();
 const post=5.739,sign=bayardSigns(h);
 function stem(u,v,r){
  const [x,,z]=xyz(u,0,v);
  trunks.push([x,z,r])
 }
 floor(post,.163,15.394,1.073,1.607,0xe1c69b,'concrete',.552,.766);
 box(post,.142,15.435,.169,3.225,.177,wood);
 box(post,3.011,14.998,.082,.093,1.421,iron);
 pole(post,3.36,15.435,.152,.155,0xbc9c60,.041,6);
 for(let k of [-1,1])box(post,2.698,14.866+k*.293,.027,.319,.038,iron);
 box(post,1.138,14.866,.079,1.588,.882,0x654134);
 stem(post,15.435,.11);
 stem(post,14.747,.17);
 for(let k of [-1,1]){
  f.set(post,14.866,k*PI/2);
  sign(1.151,.051,.863,1.56)
 }
 // Southbound view towards the blue garage sign by the church.
 f.set(-8.932,15.721,PI/2);
 pole(0,.144,0,.042,2.996,0x868683,.041,7);
 stem(0,0,.065);
 box(0,2.119,.057,.88,1.067,.048,0xa9a8a2);
 sign(2.129,.085,.867,1.045,true);
 f.set()
}

function veranda(h,front){
 const f=front(h,-467.332,-120.795,1.66944);
 // Set the raised building and the lower entrance to their own local
 // grades. Share the landing height so the last riser meets the porch.
 const house=[-462.356,-121.287],stair=[-455.49,-121.967];
 h.level(...house,()=>{
  hotel(h,f);
  driveSide(h,f)
 });
 h.level(...stair,()=>terrace(h,f,deck+h.grade(...house)-h.grade(...stair)));
 // Follow the grade between the steps and the edge of the asphalt.
 h.box(8.136,-.013,5.911,2.596,.13,4.034,0xc9bba5,'concrete',1.514);
 const [x,,z]=h.xyz(7.712,0,5.364);
 h.level(x,z,()=>umbrella(h,7.712,5.364,.117,ivory,true));
 h.floor(0,.162,12.414,4.007,1.097,0xd7cbb8,'concrete',1.862,.574);
 driveFence(h,f);
 verge(h,f);
 h.directory.push({name:'The Peacock Inn',address:'20 Bayard Ln',
  aliases:['The Perch at Peacock Inn'],x:-467.332,z:-120.795,
  nx:sin(1.66944),nz:cos(1.66944),width:15.993,
  view:[-449.356,-122.571,1.669,.141]});
 h.at()
}

export function bayardInn(h,frontage){
 tenBayard(h,frontage);veranda(h,frontage)
}
