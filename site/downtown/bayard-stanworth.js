// The east side of Bayard changes from three-storey Merwick flats to
// two-storey townhouses and screened porches across Oak Lane. Stanworth
// opened after the 2015 height survey. See evidence/bayard-lane.md.
import {merwick} from './bayard-merwick.js';
import {northStanworth} from './north-stanworth.js';
import {bayardGatehouse} from './bayard-gatehouse.js';
import {oakCorner,oakLane as oakStreet,stanworthGlass} from './oak-lane.js';

const {PI,hypot,atan2}=Math;
const white=0xf6f3e8,warm=0xeae1d0,trim=0xf7f2e5,slate=0x545358,black=0x272e30;
const lane=[[-483.98,-444.89],[-489.57,-487.17],[-494.38,-519.64],[-495.5,-527.3],
 [-508.42,-594.9],[-523.29,-675.64],[-524.11,-680.06]];

// Stay just beyond the back of the 8.76 m roadway and verge. The
// east-west offset must increase slightly on the more oblique stretches.
function point(z,d){
 const i=lane.findIndex(([,b],j)=>j&&z>=b);
 const j=i<0?lane.length-1:i;
 const [x,a]=lane[j-1],[u,b]=lane[j];
 const k=(u-x)/(b-a);
 return x+(z-a)*k+d*hypot(1,k)
}
function border(h,south,north,d){
 const a=point(south,d),b=point(north,d);
 h.at((a+b)/2,(south+north)/2,-atan2(north-south,b-a));
 return hypot(north-south,b-a)
}

function railFence(h,from,to,depth,dark=false){
 const {box}=h;
 const w=border(h,from,to,depth);
 const count=Math.ceil(w/2.739);
 for(let i=0;i<=count;i++)box(w*(i/count-.5),.059,0,.128,1.248,.147,dark?0x614f43:0x897668);
 for(let y of [.429,1.022])box(0,y,.066,w,.139,.097,dark?0x795f49:0xbca686);
 h.at()
}

function stanSash(h,x,y,z,w=1.129,height=1.634,style=0){
 const {wall}=h;
 wall(x,y-.098,z+.035,w+.266,height+.207,trim);
 wall(x,y-.044,z+.053,w+.121,height+.098,black);
 stanworthGlass(h,x,y,z+.068,w,height);
 wall(x,y+height*.483,z+.082,w,.059,black);
 if(style!==2)wall(x,y,z+.089,.041,height,black);
 if(style===1){
  for(const k of [1,3])wall(x,y+k*height/4,z+.09,w,.031,black)
 }
}

function oakLane(h,frontage){
 const {at,box,quad,xyz,boards,tree,trunks,roof,floor}=h;
 const face=frontage(h,-485.414,-568.66,-1.377);
 const {set,block,ends,lateral,gable,door,column,rail,hedge}=face;
 const plinth=1.809,eave=8.429,upper=5.682;
 block(0,.018,23.493,8.916,eave,warm,boards,1.344,plinth);
 lateral(0,.018,23.493,8.916,eave,11.216,warm);
 block(-16.844,1.707,10.266,8.599,eave+.025,white,boards,1.344,plinth);
 gable(-16.844,1.707,10.266,8.599,eave+.025,11.641,white);
 ends(-16.844,1.707,10.266,8.599,3,[2.547,5.682]);
 for(let j=-3;j<=3;j++){
  const u=j*3.208;
  stanSash(h,u,upper,.018,1.348,1.664,j%2?1:0);
  if(j!==3)stanSash(h,u,2.553,.018,1.364,1.829,1)
 }
 for(let j=-1;j<=1;j++)for(const y of [2.524,upper])stanSash(h,-16.844+3.037*j,y,1.707,1.289,1.691,1);
 stanSash(h,-16.844,8.625,1.707,.84,1.129,2);
 for(const [u,f,w,n] of [[0,-8.908,23.44,7],[-16.849,-6.943,10.23,3]]){
  set(u,f,PI);
  for(let j=0;j<n;j++)for(const y of [2.58,upper])face.window(w*((j+.5)/n-.5),y,1.19,1.548)
 }
 set();
 // White-columned porch at the Oak Lane end.
 const c=9.254;
 door(c,plinth,.057,1.291,2.189,black);
 box(c,.025,1.13,4.901,plinth-.025,2.26,0xb3a18d,'masonry',1.74);
 box(c,4.749,1.13,5.16,.221,2.36,trim);
 roof(c,1.13,5.16,2.36,4.951,.502,slate);
 for(let i of [-1,1]){
  column(c+i*2.103,2.045,plinth,4.749,.133);
  rail(c+i*1.677,2.139,plinth,.879)
 }
 // The lawn slopes from a raised terrace to a nine-riser stair through
 // a gap in the post and rail fence. These steps are off the public route.
 const stair=1.588,edge=8.915,top=1.733,landing=6.186;
 for(const [a,b] of [[-21.973,stair-1.244],[stair+1.244,11.744]]){
  const p=(u,v,y)=>xyz(u,y,v);
  quad(p(a,edge,.112),p(b,edge,.112),p(b,landing,top),p(a,landing,top),
   0xc4cd98,'grass',(b-a)/3.665,1.381);
  quad(p(a,landing,top),p(b,landing,top),p(b,.016,top),p(a,.016,top),
   0xc4cd98,'grass',(b-a)/3.665,1.912);
  for(const u of [a,b]){
   quad(p(u,landing,top),p(u,edge,.128),p(u,edge,.025),p(u,landing,.025),0x878064,'grass',1,.728);
   quad(p(u,landing,top),p(u,landing,.025),p(u,.014,.025),p(u,.014,top),0x979375,'grass',1.85,.728)
  }
 }
 for(let j=0;j<9;j++){
  const run=(edge-landing)/9,t=.145+(top-.145)*(j+1)/9;
  box(stair,.034,edge-run*(j+.5),2.491,t-.034,run+.003,0xdacfb7,'concrete',1.614)
 }
 floor(stair,top+.01,(landing+2.614)/2,2.493,landing-2.614+.068,0xded4c0,'concrete',1.28,2.114);
 floor(5.467,top+.014,2.581,10.318,1.432,0xded4c0,'concrete',5.917,.809);
 hedge(-7.218,1.325,6.971,2.21,.666);
 hedge(-16.844,2.893,8.766,2.338,.744);
 oakCorner(h,frontage,face);
 const rear=frontage(h,-451.168,-559.364,.194);
 rear.block(0,0,16.849,8.156,6.987,warm);
 rear.lateral(0,0,16.849,8.156,6.987,9.622,warm);
 rear.ends(0,0,16.849,8.156,2,[1.477,4.51]);
 for(let k=-2;k<=2;k++)for(let y of [1.454,4.487]){
  if(y>2||k)rear.window(k*3.29,y,1.18,1.643)
 }
 rear.door(0,.688,.025,1.127,2.331,black);
 rear.stoop(0,.18,1.904,.689,3,3.83);
 at();
 railFence(h,-589.97,-567.129,9.097);
 // Keep the end post behind the widened sidewalk at Oak Lane.
 railFence(h,-564.179,-535.873,9.12);
 for(const [x,z,H] of [[-486.3,-543.81,5.451],[-481.207,-544.714,5.168],
  [-476.157,-545.533,5.726],[-471.076,-546.426,5.253],[-466.107,-547.34,5.686]]){
  tree(x,z,H,.799);trunks.push([x,z,H*.018])
 }
 at()
}

// The gable closest to Westcott on the southern row has an open north
// side under its long roof pitch. Its front door is at the opposite end.
// These coordinates share the frame of the footway and fence to the north.
function highPorch(h,frontage){
 const {box,quad,xyz,wall}=h;
 const {set,block,window}=frontage(h,-497.973,-651.094,-1.38);
 const left=9.206,right=18.667,front=4.942,back=-3.717;
 const floor=1.479,low=4.446,high=6.195,peak=10.083,ridge=14.817;
 const cream=0xf4eddc,umber=0x57493c;
 // The front ends in a recessed door. Keep the side porch open below
 // the low eave rather than filling the outline with a solid wall.
 block(15.346,3.941,6.642,3.941-back,low,cream,h.boards,1.347,floor);
 box(14.108,floor,4.427,4.168,low-floor,1.03,cream,h.boards,1.347);
 box(13.936,-.102,.614,9.462,floor+.102,8.664,0xb9ab97,'masonry',1.667);
 box(13.941,floor-.074,.62,9.574,.108,8.753,trim);
 box(13.936,low-.179,.616,9.462,.183,8.666,trim);
 const mix=(a,b,k)=>a+k*(b-a);
 for(const f of [front,back]){
  const p=(u,y)=>xyz(u,y,f);
  // Common board spacing across the two triangular fields.
  const cladding=(a,b,l,r)=>{
   const w=(b-a)/1.347;
   quad(p(a,low),p(b,low),p(b,r),p(a,l),cream,h.boards,1,1,.94,
    [0,0,w,0,w,(r-low)/1.347,0,(l-low)/1.347])
  };
  cladding(left,ridge,low,peak);cladding(ridge,right,peak,high)
 }
 box(right-.052,low-.04,.615,.104,high-low+.049,8.653,cream,h.boards,1.347);
 for(const [e,y] of [[left-.243,low-.225],[right+.244,high-.242]]){
  const p=(u,t,f)=>xyz(u,t,f);
  quad(p(e,y,back-.317),p(ridge,peak,back-.317),p(ridge,peak,front+.321),
   p(e,y,front+.321),0x625850,h.slates,hypot(ridge-e,peak-y)/2.113,4.367);
  h.rake(e,y,ridge,peak,front+.319,.209,umber);
  box(e,y-.171,.611,.135,.191,9.348,trim)
 }
 for(const u of [14.061,15.059])for(const y of [1.906,5.098]){
  wall(u,y-.117,front+.029,1.029,1.927,umber);
  stanworthGlass(h,u,y,front+.049,.878,1.677);
  wall(u,y+.772,front+.061,.88,.063,umber)
 }
 for(const y of [1.791,5.001])box(14.56,y,front+.075,2.193,.084,.159,umber);
 stanSash(h,17.139,5.051,front,.936,1.449,2);
 box(14.535,1.572,front+.043,.507,.102,.051,0x4c4c43);
 box(17.249,floor,4,1.318,2.571,.154,trim);
 wall(17.249,floor+.038,4.091,1.112,2.343,umber);
 stanworthGlass(h,17.249,2.54,4.114,.776,1.043);
 wall(17.249,2.54,4.126,.041,1.043,black);
 wall(17.249,3.053,4.126,.79,.043,black);
 for(const u of [16.284,18.372])box(u,floor,4.783,.191,low-floor,.191,trim);
 for(let j=0;j<5;j++){
  const f=mix(-3.531,4.768,j/4);
  box(9.391,floor,f,.193,low-floor,.193,trim)
 }
 set(12.025,.528,-PI/2);
 for(let i=-1;i<=1;i++)stanSash(h,i*2.297,1.903,0,1.156,1.714,2);
 set(15.375,back,PI);
 for(let i=-1;i<=1;i++)for(let y of [1.917,5.048])window(i*1.987,y,1.004,1.507);
 set();

 // Cap each stair and join the sloping rails to the end posts.
 function stair(u,f,run,w,tone,rail,material){
  const near=1.513,far=.156,n=8;
  for(let i=0;i<n;i++){
   const top=mix(near,far,(i+1)/(n+1));
   box(u,-.11,f+run*(i+.5)/n,w,top+.11,run/n+.003,tone,material,1.422)
  }
  for(const sign of [-1,1]){
   const x=u+sign*(w/2-.042);
   for(let i=0;i<=16;i++){
    const z=f+i*run/16,t=mix(near,far,i/16)+.093;
    const b=mix(near,far,(Math.floor(i/2)+1)/(n+1));
    const size=i%8?.028:.067;
    box(x,b-.086,z,size,t+.816-b+.086,size,rail)
   }
   const q=(i,j,k)=>xyz(x+i*.036,mix(near,far,k)+.884+j*.036,f+run*k);
   for(const a of [-1,1]){
    quad(q(a,-1,0),q(a,-1,1),q(a,1,1),q(a,1,0),rail);
    quad(q(-1,a,0),q(-1,a,1),q(1,a,1),q(1,a,0),rail)
   }
  }
 }
 const door=17.269;
 box(door,-.11,5.478,1.824,1.622,1.136,0xcfbfa6,'concrete',1.463);
 stair(door,6.043,2.789,1.503,0xb7a998,black,'concrete');
 h.floor(door,.151,10.361,1.382,3.093,0xddd2b9,'concrete',.89,1.771);
 set(left,3.581,-PI/2);
 stair(0,0,2.462,1.351,0xbb905f,0x76563c,'base');
 set();
 // The rails continue across the lawn. Leave the gap at the stair foot.
 for(const [a,b,n,start] of [[8.09,16.303,3,1],[18.225,21.907,2,0]]){
  for(let i=start;i<=n;i++)box(mix(a,b,i/n),-.108,9.106,.13,1.308,.14,0x67513e);
  for(const y of [.405,.963])box((a+b)/2,y,9.166,b-a,.127,.093,0x87715a)
 }
 // Half-hidden behind the fence, the two groups grow on the raised bank.
 for(const [u,y] of [[10.21,1.496],[10.987,1.623],[12.081,1.281],[12.889,1.347]]){
  box(u,.258,5.443,.078,y-.258,.084,0x624931);
  const [x,,z]=xyz(u,0,5.443);
  h.plant(x,z,y,.731,0x76904d,7)
 }
 h.at()
}

function southStanworth(h,frontage){
 highPorch(h,frontage);
 const {box,roof,xyz,tree,trunks,at}=h;
 const {block,set,lateral,gable,column,door,stoop,rail,window,hedge}=
  frontage(h,-497.14,-627.897,-1.375);
 const entry=.718;
 // The central pair and the lower gable farther south.
 for(const [u,f,w,d,t,tint] of [
  [.987,-1.205,12.657,8.691,6.821,warm],[11.706,1.46,10.178,8.236,6.931,white]]){
  block(u,f,w,d,t,tint,h.boards,1.373,entry);
  if(f>0)gable(u,f,w,d,t,t+2.652,tint);
  else lateral(u,f,w,d,t,t+2.399,tint);
  const n=f>0?3:4;
  for(let i=0;i<n;i++){
   const a=u+w*((i+.5)/n-.5);
   stanSash(h,a,4.383,f,1.174,1.562,1);
   if(f>0?i!==1:i===0||i===3)stanSash(h,a,1.363,f,1.196,1.695,1)
  }
  if(f>0){
   stanSash(h,u,t+.206,f,.806,1.144,2);
   door(u,entry,f,1.146,2.223,black);
   box(u,.045,f+.782,3.214,entry-.043,1.596,0xb5a48c,'masonry',1.568);
   box(u,3.423,f+.803,3.457,.162,1.838,trim);
   roof(u,f+.803,3.449,1.832,3.585,.521,slate);
   for(const k of [-1,1]){
    column(u+k*1.337,f+1.436,entry,3.437,.103);
    rail(u+k*1.176,f+1.472,entry,.456);
    hedge(u+k*3.126,f+.865,1.802,.615,.746)
   }
   stoop(u,f+1.58,1.726,entry,3,8.281+u*.014)
  }else{
   for(const i of [-1,1]){
    const a=u+i*.976;
    door(a,entry,f,1.127,2.176,black);
    box(a,.033,f+.496,1.826,entry-.033,1.002,0xbeb5a5);
    stoop(a,f+.995,1.677,entry,3,8.257+a*.014);
    // Meet the sidewalk above the sloped lawn. Keep the bed between them.
    h.floor(a,.15,7.019,1.372,2.631,0xcdc3ae,'concrete',1.72,1.444)
   }
   box(u,3.413,f+.546,3.993,.207,1.199,trim);
   roof(u,f+.546,3.947,1.213,3.62,.467,slate)
  }
  set(u,f-d,PI);
  for(let i=0;i<3;i++)for(const y of [1.469,4.45])window((i-1)*w*.311,y,1.13,1.557)
 }
 set(16.82,-2.651,PI/2);
 for(let i=-1;i<=1;i++)for(let y of [1.389,4.468])stanSash(h,i*2.471,y,0,1.161,1.579,2)
 // The six young trees stand between the individual approaches.
 set();
 const locations=[[-8.094,7.443],[-2.485,5.271],[1.052,6.297],[4.312,5.752],
  [8.939,5.271],[15.343,5.752]].map(([u,f])=>xyz(u,0,f));
 for(const [i,[x,,z]] of locations.entries()){
  const H=i===0?7.481:i===2?8.127:5.096+.435*(i%3);
  tree(x,z,H,.818);trunks.push([x,z,H*.018])
 }
 at()
}

function northWing(h,frontage){
 const {box}=h;
 const face=frontage(h,-497.973,-651.094,-1.38);
 const {set,block,lateral,gable,window,ends}=face;
 // Follow the mapped elbows of the rear wings. The shorter roofs and
 // return elevations are inferred from the adjoining townhouse type.
 for(const [u,f,w,d] of [[-4.826,-6.236,8.632,23.693],[4.902,-29.891,19.372,7.909],
  [21.224,-31.106,12.024,8.967],[30.983,-35.948,8.076,20.109],[29.343,-55.073,8.458,10.322]]){
  block(u,f,w,d,6.937,warm);
  if(w>d)lateral(u,f,w,d,6.937,9.648,warm);
  else gable(u,f,w,d,6.937,9.473,warm);
  ends(u,f,w,d,Math.max(2,Math.floor(d/3.621)),[1.389,4.421]);
  if(u>0)for(let i=-1;i<=1;i++)for(const y of [1.377,4.48])window(u+i*w*.297,y,1.187,1.547,f);
  set(u,f-d,PI);
  for(let i=-1;i<=1;i++)for(let y of [1.377,4.417])window(i*w*.287,y,1.087,1.671)
 }
 // The two screens follow different elbows of way 1020038625.
 // The taller paired entrance beyond the trees belongs to the next row.
 const cream=0xf3ecda,stain=0x705747;
 const center=-.096,width=9.334,eave=6.328;
 block(center,.006,width,6.675,eave,cream,h.boards,1.343,.427);
 gable(center,.006,width,6.675,eave,9.183,cream,h.boards,0x615a58);
 for(const s of [-1,1]){
  const u=center+s*3.021;
  h.wall(u,4.007,.046,1.183,2.015,stain);
  stanworthGlass(h,u,4.137,.071,.941,1.736);
  h.wall(u,4.931,.087,.959,.064,stain);
  h.wall(u,4.946,.089,.036,.953,stain);
  box(u,5.995,.091,1.337,.089,.201,stain);
  box(u,3.977,.083,1.244,.093,.179,stain)
 }
 for(const s of [-1,1]){
  set(center+width*s/2,-3.351,s*PI/2);
  // The lower north return, seen from the court path, is mostly blank.
  for(const y of s<0?[4.104]:[1.056,4.104]){
   for(const k of [-1,1])stanSash(h,k*1.293,y,0,1.017,1.638,2)
  }
 }
 set();
 // One dark entry and a low standing-seam roof wrapping the south corner.
 const copper=0xb38d79,post=0xf3f0e3;
 box(2.975,.333,.037,1.443,2.59,.172,trim);
 h.wall(2.975,.397,.142,1.16,2.407,0x403632);
 stanworthGlass(h,2.975,.643,.161,.912,1.963);
 h.wall(2.975,1.372,.177,.951,.073,stain);
 box(3.759,1.559,.141,.086,.199,.059,stain);
 box(3.724,-.097,.738,3.79,.475,1.616,0xc7baa7,'concrete',1.4);
 box(3.724,.356,.759,3.89,.075,1.674,trim);
 box(3.722,2.915,.631,4.04,.205,1.943,post);
 for(const [u,f] of [[1.964,1.339],[3.862,1.339],[5.451,1.339],[5.451,-.133]]){
  box(u,.402,f,.207,2.534,.207,post);
  for(const y of [.424,2.775])box(u,y,f,.281,.161,.281,trim)
 }
 h.roof(3.722,.631,4.04,1.943,3.119,.551,copper);
 for(let j=-3;j<=3;j++){
  const x=3.722+j*.462;
  const seam=(side,f,y)=>h.xyz(x+side*.018,y,f);
  h.quad(seam(-1,1.81,3.129),seam(1,1.81,3.129),
   seam(1,.631,3.684),seam(-1,.631,3.684),0x846357)
 }
 westcottLawn(h,face);
 h.at()
}

// Return the rails to the mapped footway. Its streamed concrete patch
// is at +.019. The darker skin follows that centerline to the rear fork.
// No added walk polygon or new entrance into the private courtyard.
function westcottLawn(h,face){
 const {box,quad,xyz}=h;
 const path=f=>-19.39+.0144*f;
 const turf=0xc7d098;
 const edge=u=>11.696+.00862*u;
 const point=(u,f,y)=>xyz(u,y,f);
 const surface=(a,b,f,g,top,bottom)=>{
  quad(point(a,f,top),point(b,f,top),point(b,g,bottom),point(a,g,bottom),
   turf,'grass',(b-a)/4.638,(f-g)/4.638)
 };
 // Feather the low rise into the front edge of the existing sidewalk.
 for(const [a,b] of [[-28.56,-17.42],[-17.42,8.187]]){
  quad(point(a,edge(a)+.021,.139),point(b,edge(b)+.021,.139),
   point(b,8.3,.091),point(a,8.3,.091),turf,'grass',(b-a)/4.638,.79);
  surface(a,b,8.3,4.094,.091,.078);
  surface(a,b,4.094,-6.46,.078,.067);
  surface(a,b,-6.46,-10.11,.067,-.084)
 }
 // A low swale wraps the steps. The hill is tallest against the porch,
 // tapering out before the three paths so the walks remain exposed.
 const rise=[[8.187,0],[10.218,.71],[15.363,.75],[16.487,0],[18.074,0],
  [19.222,.402],[21.681,.326],[22.119,0],[26.024,0],[27.137,.349],[30.24,0]];
 for(let j=1;j<rise.length;j++){
  const left=rise[j-1],right=rise[j];
  const levels=[[11.877,.134,0],[8.3,.091,.218],[5.074,.079,1],[4.094,.078,0],[-1.54,-.09,0]];
  const corner=([u,extra],[v,y,gain])=>point(u,v,y+gain*extra);
  for(let k=1;k<levels.length;k++){
   const f=levels[k-1],g=levels[k];
   quad(corner(left,f),corner(right,f),corner(right,g),corner(left,g),
    turf,'grass',(right[0]-left[0])/4.638,(f[0]-g[0])/4.638)
  }
 }
 // The paired approaches share a planting strip between the paths.
 h.floor(23.963,.129,9.842,.453,2.393,0x755948,'grass',.372,1.887);
 for(const [f,g,y,t] of [[11.574,8.3,.149,.111],[8.3,4.094,.111,.096],
  [4.094,-6.46,.096,.089],[-6.46,-10.11,.089,.066],[-10.11,-43.77,.066,.06]]){
  const v=(s,d,h)=>point(path(d)+s*.671,d,h);
  quad(v(-1,f,y),v(1,f,y),v(1,g,t),v(-1,g,t),0x93918c,'asphalt',.284,(f-g)/4.714)
 }
 // Each pair of privacy panels has a center post, three rails and
 // alternating pickets on opposite faces. Stagger both runs in depth.
 for(const [a,b,f] of [[-13.192,-9.082,-6.193],[-8.821,-4.726,.049]]){
  const span=(b-a)/2;
  for(let j=0;j<3;j++){
   const u=a+span*j;
   box(u,-.104,f,.123,2.261,.141,0xb58858);
   box(u,2.148,f,.151,.057,.163,0xe0b47c)
  }
  for(const y of [.344,1.169,1.911])box((a+b)/2,y,f,b-a,.115,.076,0x9d7649);
  for(let j=0;j<2;j++)for(let i=0;i<21;i++){
   const u=a+span*j+.152+i*(span-.304)/20;
   const front=i%2===0;
   box(u,.169,f+(front?.059:-.059),.141,1.917,.046,front?0xd3a369:0xad8151)
  }
 }
 const dark=0x67513e,rail=0x87715a;
 for(const [a,b,n] of [[-28.019,-20.392,3],[-17.843,8.09,9]]){
  for(let j=0;j<=n;j++)box(a+j*(b-a)/n,-.094,9.106,.131,1.294,.143,dark);
  for(const y of [.405,.963])box((a+b)/2,y,9.166,b-a,.127,.093,rail)
 }
 const trees=[[-30.268,9.594,6.431],[-21.948,10.251,6.642],[-12.023,10.627,7.123],
  [-3.748,10.809,5.827],[5.856,10.711,7.714]];
 for(const [u,f,height] of trees){
  const [x,,z]=xyz(u,0,f);
  h.tree(x,z,height,.712);
  h.trunks.push([x,z,height*.018]);
  face.set()
 }
}

function southCrossing({at,xyz,quad,floor}){
 // Way 1342267389. The crossing follows the slight bend in the east
 // walk rather than running at right angles to South Stanworth Drive.
 at(-499.762,-597.222,.161);
 for(let i=-4;i<=4;i++)floor(0,.024,i*.714,2.349,.34,0xf3efe1);
 for(const s of [-1,1]){
  const p=(u,v,y)=>xyz(u,y,s*v);
  quad(p(-1.257,2.919,.026),p(1.257,2.919,.026),p(1.257,3.544,.164),p(-1.257,3.544,.164),
   0xd6c9b1,'concrete',1.541,.449);
  floor(0,.163,s*4.087,2.516,1.113,0xd6c9b1,'concrete',1.541,.664)
 }
 at()
}

export function bayardStanworth(h,frontage){
 merwick(h,frontage);
 // Separate breaks opposite the central pergola and the southern path.
 railFence(h,-518.497,-487.456,9.155,true);
 railFence(h,-483.814,-460.227,9.155,true);
 railFence(h,-457.644,-452.141,9.155,true);
 oakLane(h,frontage);
 southStanworth(h,frontage);
 northWing(h,frontage);
 southCrossing(h);
 oakStreet(h,frontage);
 northStanworth(h,frontage);
 bayardGatehouse(h,frontage,point,border);
 h.at()
}
