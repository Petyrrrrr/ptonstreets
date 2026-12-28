// The east side of Bayard changes from three-storey Merwick flats to
// two-storey townhouses and screened porches across Oak Lane. Stanworth
// opened after the 2015 height survey. See evidence/bayard-lane.md.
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

function merwick(h,frontage){
 const {box,wall,roof,boards}=h;
 const {set,block,lateral,window,column,rail,door,stoop,hedge}=
  frontage(h,-468,-488.143,-1.403);
 const top=9.667,base=1.116;
 // The returning wing has its own transverse ridge. Two parallel crests
 // run down the long wing, with a shallow valley between them.
 // The north eave descends to the lower Oak Lane return. The west
 // end still has three floors. A long ridge sits over the two pergolas.
 block(-12.001,2.198,11.991,25.056,7.556,white,boards,1.362,base);
 const a=-17.995,b=-6.006,peak=-10.264,H=13.612;
 const {quad,xyz,rake}=h;
 const slope=(side,y)=>{
  const u=side<peak?side-.241:side+.241;
  quad(xyz(u,y,2.499),xyz(peak,H,2.499),xyz(peak,H,-23.112),xyz(u,y,-23.112),
   slate,h.slates,4.285,12.043);
  rake(u,y,peak,H,2.506,.217,trim)
 };
 slope(a,7.557);
 slope(b,top);
 for(const f of [2.198,-22.858]){
  const t=(u,y)=>xyz(u,y,f),w=1.362;
  quad(t(a,7.556),t(b,7.556),t(b,top),t(peak,H),white,boards,1,1,1,
   [0,0,(b-a)/w,0,(b-a)/w,(top-7.556)/w,(peak-a)/w,(H-7.556)/w])
 }
 quad(xyz(b,7.556,2.198),xyz(b,7.556,-22.858),xyz(b,top,-22.858),xyz(b,top,2.198),
  white,boards,18.39,(top-7.556)/1.362);
 box(a-.13,7.433,-10.333,.285,.172,25.581,trim);
 box(b+.126,top-.131,-10.333,.285,.172,25.581,trim);
 block(.398,.098,12.821,19.421,top-.027,white,boards,1.362,base);
 block(10.834,1.106,8.09,21.296,top,white,boards,1.362,base);
 block(17.438,.351,5.133,14.803,top-.033,white,boards,1.362,base);
 lateral(7.03,1.128,26.154,11.643,top,13.516,white);
 lateral(4.432,-9.558,20.931,10.639,top,12.737,white);
 const ys=[1.521,4.485,7.457];
 for(const [u,f,n,w] of [[-12.001,2.198,4,11.847],[.388,.098,5,12.818],
  [10.834,1.106,3,7.836],[17.438,.351,2,4.941]]){
  for(let j=0;j<n;j++){
   const a=u+w*((j+.5)/n-.5);
   for(let y of ys){
    if(y===ys[0]&&Math.abs(a)<1.317)continue;
    // The third level tapers into the slope above the Oak Lane eave.
    if(u< -10&&!j&&y===ys[2])window(a+.624,7.711,1.057,1.047,f);
    else window(a,y,1.143,1.63,f,black)
   }
  }
  for(const s of [-1,1])wall(u+s*(w/2-.117),base,f+.032,.143,(u< -10&&s<0?7.556:top)-base,trim)
 }
 for(let k of [-1,1])window(-11.418+k*.816,10.107,.911,1.289,2.201);
 set(20.029,-7.047,PI/2);
 for(let y of ys)for(let j=-2;j<=2;j++)window(j*2.96,y,1.133,1.642,0,black);
 // The Oak elevation is lower, with pairs of French doors beneath the
 // white trellises. Three roof projections show in the 1 m returns.
 set(-18.021,-10.343,-PI/2);
 for(const u of [-10.647,-7.19,-4.891,-1.726,1.726,4.891,7.19,10.647]){
  window(u,4.424,1.283,1.771);
  if(Math.abs(u)<3||Math.abs(u)>9)window(u,1.181,1.247,1.925)
 }
 for(const s of [-1,1])for(const side of [-1,1]){
  const u=6.038*s+side*.664;
  box(u,.198,.078,1.29,2.606,.151,trim);
  wall(u,.446,.164,1.136,2.234,0xe8e4dc,'Robeson sash');
  box(u-side*.491,1.126,.193,.041,.291,.046,black)
 }
 for(const u of [-5.197,0,5.197]){
  const central=!u,w=central?3.539:2.948,top=central?11.646:11.433;
  const crest=central?12.991:12.561,front=-1.38;
  box(u,8.432,front-2.311,w,top-8.432,4.622,white,boards,1.362);
  const cap=xyz(u,crest,front+.013);
  quad(xyz(u-w/2,top,front+.013),xyz(u+w/2,top,front+.013),cap,cap,white,boards,1,1,.97,
   [0,0,w/1.362,0,w/2.724,(crest-top)/1.362,w/2.724,(crest-top)/1.362]);
  for(const s of [-1,1]){
   const x=u+s*(w/2+.149);
   quad(xyz(x,top,front+.263),xyz(u,crest,front+.263),
    xyz(u,crest,-7.691),xyz(x,top,-7.691),slate,h.slates,1.142,2.957);
   rake(x,top,u,crest,front+.276,.158,trim);
   window(u+s*.617,9.481,1.016,1.626,front)
  }
 }
 set();
 for(const [u,f,w,n] of [[-12,-22.864,11.68,4],[.391,-19.344,12.819,5],
  [10.831,-20.226,7.913,3],[17.398,-14.477,4.891,2]]){
  set(u,f,PI);
  for(let y of ys)for(let j=0;j<n;j++){
   const a=w*((j+.5)/n-.5);
   if(u< -10&&j===n-1&&y===ys[2])window(a-.576,7.711,1.057,1.047);
   else window(a,y,1.131,1.608)
  }
 }
 set();
 const u=.388;
 door(u,base,.116,1.413,2.322,black);
 box(u,.033,1.202,4.599,base-.034,2.21,0xa38d73,'masonry',1.712);
 box(u,3.987,1.272,4.878,.219,2.418,trim);
 roof(u,1.267,4.844,2.428,4.205,.571,slate);
 for(let k of [-1,1]){
  column(u+k*2.058,2.138,base,4.009,.163);
  rail(u+k*1.752,2.199,base,.836);
  hedge(u+k*5.644,2.06,4.927,.768,.836)
 }
 stoop(u,2.307,2.682,base,5,12.721);
 for(const [i,w,f] of [[-12.161,9.282,3.303],[10.414,6.574,2.221],[17.764,3.219,1.707]]){
  hedge(i,f,w,.656,.814)
 }
 // A white trellis on the Oak side and the old oak beyond the rail
 // screen the north return. Short lines of 3.1 m returns lie against
 // the wall in 2015. The spacing of rafters is an estimate.
 set(-18.021,-10.343,-PI/2);
 for(const u of [-6.038,6.038]){
  h.floor(u,.168,1.424,4.833,2.947,0xc8baa2,'concrete',2.671,1.652);
  for(const s of [-1,1])box(u+s*2.095,.151,2.624,.211,2.715,.214,trim);
  for(const f of [.237,2.622])box(u,2.766,f,4.669,.208,.245,trim);
  for(let j=-4;j<=4;j++)box(u+j*.543,2.951,1.431,.124,.197,3.074,trim);
  h.privet(u,0,3.667,5.207,.923,1.028)
 }
 // Return the fascia from the middle wing to the leading gable.
 set();
 box(.398,9.394,.312,12.811,.269,.581,trim);
 box(17.459,9.345,.771,5.134,.298,.982,trim);
 h.tree(-482.83,-511.112,20.887,1.169);
 h.trunks.push([-482.83,-511.112,.376]);
 // Leave a gap in the rails opposite the entrance walk.
 railFence(h,-518.497,-487.456,9.155,true);
 railFence(h,-483.814,-452.141,9.155,true);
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

function southStanworth(h,frontage){
 const {box,roof,xyz,tree,trunks,at}=h;
 const {block,set,lateral,gable,column,door,stoop,rail,window,hedge}=
  frontage(h,-497.14,-627.897,-1.375);
 const entry=.718;
 // The outer two rows project either side of paired dark doors.
 for(const [u,f,w,d,t,tint] of [[-8.998,1.337,9.458,8.676,6.886,white],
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
    stoop(a,f+.995,1.677,entry,3,8.257+a*.014)
   }
   box(u,3.413,f+.546,3.993,.207,1.199,trim);
   roof(u,f+.546,3.947,1.213,3.62,.467,slate)
  }
  set(u,f-d,PI);
  for(let i=0;i<3;i++)for(const y of [1.469,4.45])window((i-1)*w*.311,y,1.13,1.557)
 }
 for(const [u,d,k] of [[-13.739,-3.043,-1],[16.82,-2.651,1]]){
  set(u,d,k*PI/2);
  for(let i=-1;i<=1;i++)for(let y of [1.389,4.468])stanSash(h,i*2.471,y,0,1.161,1.579,2)
 }
 // The six young trees stand between the individual approaches.
 set();
 const locations=[-12.569,-6.599,-2.485,4.312,8.939,15.343].map((u,i)=>xyz(u,0,5.271+.481*(i%2)));
 for(const [i,[x,,z]] of locations.entries()){
  const H=5.096+.435*(i%3);
  tree(x,z,H,.818);trunks.push([x,z,H*.018])
 }
 at()
}

function northWing(h,frontage){
 const {box}=h;
 const face=frontage(h,-497.973,-651.094,-1.38);
 const {set,block,lateral,gable,window,door,ends}=face;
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
 // Viewed from 110 Bayard, the end gable is blank behind a pale
 // timber screen. The taller pair of doorways stands to its right.
 const yellow=0xf7ebc8,plinth=1.464,eave=7.629;
 block(-.087,-1.323,9.364,5.331,eave,yellow,h.boards,1.32,plinth);
 gable(-.087,1.166,9.364,7.824,eave,11.503,yellow);
 for(const s of [-1,1]){
  set(-.087+4.704*s,-3.89,s*PI/2);
  for(const y of [2.046,5.169])for(const k of [-1,1])stanSash(h,k*1.282,y,0,1.113,1.596,2)
 }
 set();
 // The upper floor projects in front of two grey doors and the porch.
 box(-.087,4.393,-.102,9.364,eave-4.392,2.535,yellow,h.boards,1.32);
 box(-.087,7.422,1.181,9.592,.208,.331,trim);
 box(-.087,4.369,1.071,9.468,.201,.426,trim);
 box(-.087,.063,-.028,9.347,plinth-.063,2.617,0xb09e88,'masonry',1.66);
 box(-.087,plinth-.048,.001,9.561,.075,2.746,trim);
 for(let k of [-1,1]){
  door(-.087+k*.919,plinth+.015,-1.309,1.111,2.173,0x737e84);
  stanSash(h,-.087+k*3.057,1.987,-1.307,1.227,1.794,1);
  for(let i of [1.172,3.071])stanSash(h,-.087+k*i,5.106,1.17,1.197,1.639,1);
  for(let i of [1.547,4.329]){
   box(-.087+k*i,plinth,1.018,.181,2.956,.181,trim);
   box(-.087+k*i,plinth,1.018,.241,.521,.229,trim)
  }
  face.rail(-.087+k*2.945,1.006,plinth+.032,2.838);
  box(-.087+k*1.598,.094,2.377,.214,1.417,2.281,0xbaa890,'masonry',1.619);
  box(-.087+k*1.598,1.483,2.377,.278,.093,2.368,trim)
 }
 const band=(u,y,f)=>h.xyz(u-.087,y,f),apron=3.447,edge=11.664;
 for(let i=0;i<7;i++){
  const cap=plinth-(i+1)*.142;
  box(-.087,.032,1.309+(i+.5)*.306,3.014,cap-.032,.311,0xe1d6c2,'concrete',1.564)
 }
 for(const [a,b,t,key] of [[-13.931,-1.326,0xb9c782,'grass'],
  [-1.326,1.326,0xe0d6c5,'concrete'],[1.326,5.017,0xb9c782,'grass']]){
  const path=key==='concrete',y=path?.355:.341;
  h.quad(band(a,.129,edge),band(b,.129,edge),
   band(b,y,apron),band(a,y,apron),t,key,(b-a)/3.817,2.38);
  if(!path)h.quad(band(a,y,apron),band(b,y,apron),band(b,y,-.116),band(a,y,-.116),
   t,key,(b-a)/3.817,.945)
 }
 // Return three privacy panels to the end of the porch.
 for(let i=0;i<4;i++){
  const u=-4.766-i*1.518;
  box(u,.192,1.131,.147,2.099,.142,0xa78868);
  if(i<3){
   box(u-.76,.373,1.123,1.466,1.824,.083,0xd9b58f,h.boards,1.681);
   for(let j=1;j<9;j++)h.wall(u-j*.169,.381,1.179,.011,1.819,0x9b7b59)
  }
 }
 const saplings=[-13.656,-9.177,-4.442,2.998,7.475].map((u,i)=>band(u,0,8.512+i%2*.249));
 for(const [i,[x,,z]] of saplings.entries()){
  const height=5.227+.284*(i%4);
  h.tree(x,z,height,.787);
  h.trunks.push([x,z,height*.018])
 }
 railFence(h,-641.275,-647.379,9.102);
 railFence(h,-650.401,-666.434,9.102);
 h.at()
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
 oakLane(h,frontage);
 southStanworth(h,frontage);
 northWing(h,frontage);
 southCrossing(h);
 oakStreet(h,frontage);
 northStanworth(h,frontage);
 bayardGatehouse(h,frontage,point,border);
 h.at()
}
