// North of Hamilton Avenue. See evidence/NASSAU-EAST.md for the campus
// survey, the height data and the distinction between measured elevations
// and architectural details estimated from the public streets.
import {ivory,slate} from './east-houses.js';
import {choirPines} from './east-canopy.js';
import {palisade} from './east-palisade.js';
const {PI,sin,cos}=Math;
const brick=0xf1ccb5,pale=0xd5c8ad,bronze=0xb19961,iron=0x424541,glass=0x485863;

// Each starting point is the middle of the principal elevation. Local Z
// points out of the building. The first group looks down the long lawn.
function frame(h,x,z,yaw){
 const c=cos(yaw),s=sin(yaw);
 const move=(u=0,v=0,t=0)=>h.at(x+c*u+s*v,z-s*u+c*v,yaw+t);
 move();
 return move;
}

// Keep each ridge level. A door across the slope can meet the pavement
// more than half a metre higher than the principal entrance. Change the
// stairs or the lower glass height while retaining the fixed upper line.
function approach(h,u,v,build){
 const [x,,z]=h.xyz(u,0,v);
 const shift=h.grade(...h.levelAt())-h.grade(x,z);
 h.level(x,z,()=>build(shift));
}

export function eastWestminster(h,e,d,insert){
 originalGroup(h,e,d,insert);
 diningHall(h,e);
 serviceYard(h,e);
 dormitories(h,e,insert);
 eastCampus(h,e,d,insert);
 choirPines(h,e);
 h.at();
}

function originalGroup(h,e,d,insert){
 const {box,pole,wall}=h;
 // The left and right buildings are close in height but differ by over
 // three metres in width. Each entrance has its own circular light.
 for(const [x,z,yaw,w,depth,eave,rise] of [
  [759.16,-494.12,-.0564,20.75,13.33,8.782,3.075],
  [832.02,-490.55,-.0481,24.47,12.82,8.975,3.142]
 ]){
  h.level(x+sin(yaw)*3.371,z+cos(yaw)*3.371,()=>{
   const move=frame(h,x,z,yaw);
   e.mass(w,depth,eave,brick,'redbrick');
   e.pitched(0,0,w,depth,eave,rise,brick,'redbrick');
   for(const s of [-1,1]){
    move(0,s<0?-depth:0,s<0?PI:0);
    wall(0,-.106,.031,w,2.109,0xcdbba9,'concrete',w/2.584,.832);
    wall(0,1.999,.069,w,.164,ivory);
    wall(0,eave-.39,.117,w+.372,.336,ivory);
    for(let j=-3;j<=3;j++){
     const u=j*w/7.438;
     if(j){
      const sill=s>0?.514:.914;
      insert(2,u,sill,.07,1.204,1.532-sill);
      insert(1,u,2.675,.062,1.251,2.184);
      insert(2,u,5.968,.058,1.251,1.987);
      wall(u,2.606,.094,1.392,.122,pale);
     }
     if(j%2===0)dormer(h,e,insert,u,eave-.02,1.26);
    }
    d.entry(0,1.311,{leaf:ivory,w:1.684,height:2.668,lights:.216,cap:.686});
    for(const q of [-1,1])e.light(q*1.32,3.12,.14,iron);
    const count=s>0?7:4;
    approach(h,0,1.257+count*.302,shift=>d.stoop(0,1.311+shift,3.242,1.257,count,0,pale));
    for(let j=0;j<2;j++)e.arc(0,6.743,.048,.677,.127,ivory,glass,9,j?-1:1);
    move(s*w/2,-depth*.5,s*PI/2);
    for(let j=-1;j<=1;j++){
     insert(1,j*3.386,2.57,.052,1.258,2.261);
     insert(3,j*3.386,5.927,.052,1.248,2.045);
    }
    wall(0,1.988,.044,depth,.171,ivory);
    insert(1,0,9.255,.05,1.054,1.368);
   }
  });
 }
 // Williamson Hall. The height survey puts the tower behind the main
 // ridge, north of the projecting three-arched front.
 h.level(795.303,-474.078,()=>{
  const w=31.68,depth=12.498,y=9.417;
  const move=frame(h,795.523,-479.391,-.0415);
  e.mass(w,depth,y,brick,'redbrick');
  e.pitched(0,0,w,depth,y,3.754,brick,'redbrick');
  for(const s of [-1,1]){
   move(0,s<0?-depth:0,s<0?PI:0);
   wall(0,-.088,.04,w,2.047,0xc3b6a3,'concrete',w/2.74,.695);
   wall(0,1.987,.081,w,.184,ivory);
   wall(0,y-.348,.159,w+.434,.263,ivory);
   for(let j=-5;j<=5;j++){
    if(Math.abs(j)<2)continue;
    const u=j*2.823;
    const sill=s>0?.646:1.062;
    insert(3,u,sill,.087,1.29,1.59-sill);
    insert(1,u,2.728,.07,1.329,2.533);
    insert(2,u,6.241,.07,1.329,2.098);
    wall(u,2.646,.093,1.47,.113,pale);
    if(j%2===0)dormer(h,e,insert,u,y,1.24);
   }
   move(s*w/2,-depth/2,s*PI/2);
   for(const u of [-3.531,0,3.531]){
    insert(1,u,2.68,.047,1.417,2.477);
    insert(2,u,6.24,.047,1.38,2.21);
   }
   wall(0,1.991,.051,depth,.182,ivory);
   move();
   for(const v of [-5.047,-7.996])d.chimney(s*14.855,v,11.072,14.992,1.343,.889,brick);
  }
  const z=1.891;
  box(0,-.117,z/2,10.08,y+.248,z+.034,brick,'redbrick',2.486);
  box(0,0,z+.314,10.555,1.441,.859,pale);
  e.stair(0,z+3.426,.12,8,9.694,.34,.165,pale);
  for(const u of [-3.119,0,3.119]){
   wall(u,1.415,z+.053,2.037,2.28,ivory);
   wall(u,1.457,z+.074,1.843,2.202,iron);
   for(const s of [-1,1])insert(8,u+s*.46,1.468,z+.102,.925,2.102);
   e.arc(u,3.621,z+.087,.934,.167,ivory,glass,8);
   insert(2,u,5.557,z+.052,1.487,2.431);
  }
  for(const u of [-4.681,-1.559,1.559,4.681]){
   box(u,1.421,z+.205,.759,.576,.746,pale);
   pole(u,1.981,z+.24,.313,6.489,ivory,.282,8);
   box(u,8.446,z+.207,.747,.273,.724,ivory);
   if(Math.abs(u)<2)e.light(u,3.35,z+.32,iron);
  }
  box(0,8.709,z+.124,10.46,.716,1.047,ivory);
  d.pediment(0,9.476,z+.404,10.873,2.455,ivory,0xddcfb4);
  // The two planes behind the pediment meet the east-west ridge.
  for(const s of [-1,1]){
   e.face([s*5.396,9.529,z+.512],[0,12.016,z+.512],[0,12.016,-4.814],[s*5.396,9.529,-4.814],slate);
  }
  clockTower(h,e);
 });
 chapel(h,e,insert);
}

function dormer(h,e,insert,x,y,setback){
 const w=1.697,d=3.154,z=-setback,b=y-.033;
 h.box(x,b,z-d/2,w,2.051,d,ivory);
 e.gable(x,z,w,d,b+2.027,.581,ivory,'stucco',slate,ivory,.122);
 insert(1,x,b+.31,z+.047,1.193,1.533);
}

function clockTower(h,e){
 const {wall,pole,box}=h;
 const move=frame(h,796.051,-494.352,-.0422);
 const dial='Williamson dial';
 h.canvas(dial,160,160,g=>{
  g.translate(80,80);
  const disc=(r,c)=>{
   g.beginPath();g.arc(0,0,r,0,2*PI);g.fillStyle=c;g.fill();
  };
  disc(78,'#ffeed6');disc(71,'#26333e');
  g.fillStyle='#ecdaaa';
  for(let j=0;j<12;j++){
   g.fillRect(-2.8,51,5.6,14);g.rotate(PI/6);
  }
  g.rotate(.69);g.fillRect(-3,-57,6,65);
  g.rotate(-1.54);g.fillRect(-4,-36,8,43);
  disc(6,'#f7e5c3');
 },'leaf');
 box(0,0,0,6.284,15.378,5.431,brick,'redbrick',2.473);
 for(const [y,w,d,t] of [[14.991,6.511,5.755,.246],[15.222,6.832,6.129,.307],[15.516,5.21,5.21,4.618],[20.059,5.727,5.727,.353]]){
  box(0,y,0,w,t,d,ivory);
 }
 box(0,20.38,0,3.757,1.753,3.757,ivory);
 for(let j=0;j<4;j++){
  move(0,0,PI*j/2);
  wall(0,16.012,2.643,3.731,3.731,0xffffff,dial);
  for(const s of [-1,1])box(s*2.296,15.61,2.564,.266,4.359,.277,pale);
  wall(0,20.502,1.907,1.733,1.497,0x484744);
  for(let i=0;i<5;i++)wall(0,20.58+.289*i,1.936,1.74,.069,0x908572);
 }
 move();
 box(0,22.136,0,4.264,.244,4.268,ivory);
 for(let j=0;j<6;j++){
  const r=j*PI/12,q=(j+1)*PI/12;
  pole(0,22.374+2.302*sin(r),0,2.326*cos(r),2.302*(sin(q)-sin(r)),bronze,2.326*cos(q),16);
 }
 pole(0,24.664,0,.097,1.614,bronze,.053,6);
 pole(0,24.906,0,.221,.297,bronze,.159,8);
 box(.153,25.752,0,1.197,.065,.088,bronze);
}

function chapel(h,e,insert){
 h.level(797.456,-548.256,()=>{
  const w=35.238,d=11.479;
  const move=frame(h,797.18,-542.533,-.047);
  e.mass(w,d,8.779,brick,'redbrick');
  e.pitched(0,0,w,d,8.779,4.976,brick,'redbrick');
  for(const s of [-1,1]){
   move(0,s>0?0:-d,s>0?0:PI);
   h.wall(0,8.336,.131,w+.273,.314,ivory);
   for(let j=-4;j<=4;j++){
    const u=j*3.839;
    if(Math.abs(j)===3){
     approach(h,u,.733,()=>{
      insert(9,u,.448,.073,1.827,2.457);
      h.wall(u,2.91,.079,2.244,.233,ivory);
      e.stair(u,.74,.13,2,2.088,.357,.159,pale);
     });
     insert(2,u,4.352,.044,1.323,2.404);
    }else{
     e.rearSash(u,2.291,1.894,4.111,ivory,.055,3,5,glass);
     e.arc(u,6.375,.066,.881,.098,ivory,glass,8);
    }
   }
   move(s*w/2,-d/2,s*PI/2);
   for(let j=-1;j<=1;j++)insert(2,2.862*j,2.566,.048,1.462,3.828);
   e.arc(0,8.997,.046,1.107,.178,ivory,glass);
  }
 });
}

function ribbon(h,x,y,z,w,t,n,m=1,paint=iron){
 h.wall(x,y-.088,z,w+.153,t+.146,paint);
 h.wall(x,y,z+.019,w,t,0x718796,'glazing',1,1,.813);
 for(let i=1;i<n;i++)h.wall(x+w*(i/n-.5),y,z+.049,.084,t,paint);
 for(let i=1;i<m;i++)h.wall(x,y+t*i/m,z+.051,w,.095,paint);
}

function diningHall(h,e){
 const {box,wall,floor}=h;
 // Scheide's paved service side faces Walnut. The arc of the dining room
 // and recessed glass entrance turn toward the center of the campus.
 const move=frame(h,752.839,-523.261,-.0445);
 const w=20.572,d=33.312;
 h.level(764.207,-545.478,()=>{
  e.mass(w,d,8.394,brick,'redbrick');
  box(-.211,8.263,-17.202,8.639,2.891,22.893,brick,'redbrick',2.615);
  floor(-.21,11.185,-17.204,8.931,23.169,0x575554);
  floor(0,8.417,-d/2,w+.093,d+.105,0x7e746a);
  box(-5.538,0,-2.822,5.178,9.912,5.819,brick,'redbrick',2.674);
  // Upper windows are set back between the brick ends.
  move(-w/2,-d/2,-PI/2);
  for(let j=-1;j<=1;j++){
   const x=j*8.284;
   ribbon(h,x,5.202,.033,6.713,2.152,4);
   wall(x,7.391,.073,6.964,.198,pale);
   if(j<1)ribbon(h,x,1.524,.034,6.715,1.771,4);
  }
  for(let j=0;j<4;j++)box((j-1.5)*8.284,0,.129,1.254,8.619,.298,brick,'redbrick',2.635);
  box(13.995,-.073,.14,4.966,9.027,.533,brick,'redbrick',2.634);
  move(0,-d,PI);
  for(const s of [-1,1]){
   ribbon(h,s*5.319,5.462,.033,6.81,1.901,4);
   approach(h,s*5.067,.062,shift=>wall(s*5.067,.18,.062,2.542,2.785+shift,0x675b54));
  }
  move();
  for(const u of [.25,6.799]){
   ribbon(h,u,1.335,.041,5.223,2.148,4);
   ribbon(h,u,5.158,.033,5.223,2.233,4);
  }
  const x=w/2-.055,z=-9.112,r=7.468;
  const pt=(f,y)=>[x+r*sin(f*PI),y,z+r*cos(f*PI)];
  for(let i=0;i<13;i++){
   const a=i/13,b=(i+1)/13;
   e.face(pt(a,-.121),pt(b,-.121),pt(b,8.102),pt(a,8.102),brick,'redbrick',.693,3.108);
   e.face(pt(a,8.092),pt(b,8.092),pt(b,8.314),pt(a,8.314),pale);
   e.face(pt(a,8.287),pt(b,8.287),[x,8.287,z],[x,8.287,z],0x706558);
  }
  move(w/2,-23.923,PI/2);
  box(5.193,-.132,1.021,3.055,11.029,2.149,brick,'redbrick',2.748);
  box(-.803,3.761,.998,9.241,1.222,2.037,brick,'redbrick',2.693);
  ribbon(h,-1.229,.184,.055,7.946,3.212,7,1);
  const doors=-1.229-7.946/14;
  wall(-1.229,2.437,.116,7.946,.117,iron);
  for(const s of [-1,1])wall(doors+s*.177,1.085,.123,.051,.551,pale);
  ribbon(h,-1.229,5.377,.043,7.946,2.244,7);
 });
 // A break in the left edge retains the surveyed tree at 770.5, −541.5.
 // Join the apron to the long crossing path without paving over its edge.
 const apron=0xe3ded4;
 floor(-.811,.128,2.749,9.4,5.757,apron,'concrete',4,2.948);
 floor(-.153,.128,6.618,8.084,1.981,apron,'concrete',3.434,1.014);
 floor(-1.629,.128,8.458,3.708,1.699,apron,'concrete',1.575,.87);
 box(3.633,.093,3.802,.289,.649,7.722,brick,'redbrick',2.207);
 box(-5.399,.093,2.801,.289,.649,5.72,brick,'redbrick',2.207);
 box(-4.801,.093,5.503,1.068,.649,.289,brick,'redbrick',2.207);
 box(-4.113,.093,6.52,.289,.649,2.287,brick,'redbrick',2.207);
}

function serviceYard(h,e){
 // From Houghton a short fence screens the service equipment between
 // the street and the western driveway. Keep both ends of the lane open.
 palisade(h,e,[[735.226,-553.622],[730.918,-553.671],[730.352,-536.691],[734.851,-536.501]],{height:2.131,color:0xe8ddc8});
 h.at(733.412,-546.406,-.031);
 h.floor(0,.082,0,4.72,12.254,0xc9c2b4,'concrete',2.237,5.66);
 for(const z of [-3.589,2.72]){
  h.box(0,.113,z,2.6,1.776,3.156,0x747771);
  h.box(0,1.85,z,2.781,.149,3.315,0x686866);
  for(const x of [-.567,.519])h.pole(x,1.948,z,.119,.545,0x8a867f,.096,6);
 }
 h.at();
 // Link both parking strips to their mapped entrance lanes.
 e.face([741.792,.067,-463.031],[769.84,.067,-460.972],[769.58,.067,-464.917],[741.492,.067,-467.04],0xa8a69f,'asphalt',2.813,.43);
 e.face([744.617,.073,-569.332],[763.536,.073,-567.954],[763.83,.073,-572.873],[744.832,.073,-574.161],0xa8a69f,'asphalt',1.924,.507);
}

function dormitories(h,e,insert){
 const {box,wall,floor}=h;
 // Three rows rise on the long elevation, including the practice rooms
 // under the two residential floors. Keep the glazed stairs continuous.
 const w=49.987,d=12.748;
 const move=frame(h,753.548,-628.973,-PI/2-.031);
 h.level(759.919,-628.774,()=>{
  e.mass(w,d,10.269,brick,'redbrick');
  floor(0,10.314,-d/2,w+.258,d+.241,slate);
  for(const s of [-1,1]){
   move(0,s>0?0:-d,s>0?0:PI);
   wall(0,10.125,.081,w+.215,.172,pale);
   for(let i=0;i<14;i++){
    const u=(i-6.5)*3.434;
    if(i===1||i===12){
     box(u,-.134,.347,3.289,11.221,.788,brick,'redbrick',2.618);
     ribbon(h,u,2.854,.786,2.129,7.596,3,5,pale);
     approach(h,u,.786,shift=>ribbon(h,u,.265,.782,2.085,2.348+shift,2));
    }else{
     wall(u,1.061,.036,2.211,8.145,pale);
     // The west path ends just north of center, between the two
     // glazed stairs. The precise door construction is an estimate.
     const westDoor=s>0&&i===6;
     if(westDoor)approach(h,u,.108,shift=>{
      ribbon(h,u,.177,.089,2.085,2.513+shift,2,1,iron);
      wall(u,2.351+shift,.154,2.112,.091,iron);
      for(const t of [-1,1])wall(u+t*.164,1.067,.161,.041,.461,pale);
     });
     for(let j=westDoor?1:0;j<3;j++)ribbon(h,u,1.043+j*3.312,.071,2.055,1.552,3);
    }
   }
   move(s*w/2,-d/2,s*PI/2);
   for(const u of [-3.488,3.488])for(let j=0;j<3;j++){
    insert(2,u,.833+3.361*j,.051,1.062,1.692);
   }
   wall(0,10.097,.061,d+.148,.192,pale);
  }
 });
 move();
 floor(-2.103,.123,.752,3.296,1.647,0xe7dfcf,'concrete',1.75,.866);
 // Dayton, Ithaca and Princeton project to alternate sides of the
 // one-storey link. These are three blocks in a single mapped outline.
 for(const [x,z,w,d,a] of [
  [788.344,-668.787,17.54,20.417,-.047],
  [814.004,-686.481,23.414,11.294,-.052],
  [838.77,-665.541,17.901,20.586,-.047]
 ]){
  h.level(x-sin(a)*d/2,z-cos(a)*d/2,()=>{
   const local=frame(h,x,z,a);
   e.mass(w,d,6.619,brick,'redbrick');
   floor(0,6.679,-d/2,w+.354,d+.349,0x7a7268);
   for(let i=0;i<4;i++){
    const span=i&1?d:w;
    local(i%2?(i===1?w/2:-w/2):0,i%2?-d/2:i===0?0:-d,i*PI/2);
    wall(0,6.429,.093,span+.193,.217,pale);
    for(let j=-2;j<=2;j++){
     const u=j*span*.183;
     if(j){
      wall(u,1.107,.044,2.512,4.828,pale);
      for(const y of [1.241,4.337])ribbon(h,u,y,.067,2.291,1.495,3);
     }else{
      box(0,-.141,.735,3.718,7.13,1.665,brick,'redbrick',2.372);
      approach(h,0,1.609,shift=>ribbon(h,0,.291,1.609,2.586,2.492+shift,3));
      ribbon(h,0,3.449,1.609,2.586,2.577,3,2,pale);
      wall(0,2.995,1.683,3.766,.198,pale);
     }
    }
   }
  });
 }
 h.level(813.51,-682.74,()=>{
  frame(h,813.51,-682.74,-.047);
  box(0,-.133,-2.394,32.459,3.18,4.816,pale,'stucco',2.671);
  floor(0,3.106,-2.391,32.671,5.349,slate);
  ribbon(h,0,.84,.039,31.825,1.728,25);
 });
}

function eastCampus(h,e,d,insert){
 const {box,wall,floor}=h;
 // Talbott Library. Projecting piers screen the deeply glazed reading
 // room. The low ground-floor openings imply a half-sunken lower level.
 h.level(844.228,-582.63,()=>{
  const turn=frame(h,844.228,-582.63,-.0411);
  const w=34.112,depth=32.196;
  e.mass(w,depth,6.998,brick,'redbrick');
  floor(0,7.061,-depth/2,w+.259,depth+.242,0x847569);
  for(let i=0;i<4;i++){
   const span=i%2?depth:w;
   turn(i%2?(i===1?w/2:-w/2):0,i%2?-depth/2:i===0?0:-depth,i*PI/2);
   for(let j=0;j<5;j++){
    const x=(j-2)*span/5;
    if(!i&&j===2)ribbon(h,x,.183,.057,5.233,4.517,5,3);
    else ribbon(h,x,2.134,.052,4.861,3.572,4,2);
    box(x-span/10+.693,0,.521,1.457,7.238,1.322,brick,'redbrick',2.724);
   }
   wall(0,6.779,.572,span+.185,.178,pale);
  }
 });
 // The Cullen Center and Annis Playhouse share a mapped outline. The
 // survey distinguishes the lower barrel roof and two gabled wings.
 h.level(858.909,-539.144,()=>{
  frame(h,858.909,-539.144,-.037);
  e.mass(39.388,12.311,4.778,brick,'redbrick');
  const barrel=a=>[4.687+2.269*sin(a),-6.138+6.45*cos(a)];
  for(let i=0;i<10;i++){
   const [y,z]=barrel(PI*i/10),[Y,Z]=barrel(PI*(i+1)/10);
   e.face([-19.983,y,z],[19.983,y,z],[19.983,Y,Z],[-19.983,Y,Z],slate);
   for(const x of [-19.693,19.693]){
    e.face([x,4.764,z],[x,4.764,Z],[x,Y,Z],[x,y,z],brick,'redbrick',.477,1);
   }
  }
  for(const x of [-13.144,-5.955,6.112,13.644])ribbon(h,x,1.114,.041,4.339,2.474,3);
 });
 // Tall performance space and its glass return on the east.
 h.level(890.012,-500.184,()=>{
  frame(h,890.012,-500.184,-.031);
  e.mass(22.658,25.534,8.343,brick,'redbrick');
  e.gable(0,0,22.658,25.534,8.343,6.035,brick,'redbrick',slate,ivory,.425);
  d.pediment(0,8.368,.243,23.12,5.966,pale,0xe4d0b4);
  for(let i=-3;i<=3;i++)ribbon(h,i*2.978,1.45,.057,1.587,5.925,2,4,pale);
  frame(h,901.766,-512.607,PI/2-.031);
  ribbon(h,0,.138,.058,24.071,7.715,12,3,pale);
  for(let i=-2;i<=2;i++)box(i*5.193,.031,.117,.561,8.301,.587,pale);
 });
 h.level(875.024,-487.111,()=>{
  frame(h,875.024,-487.111,-.056);
  e.mass(29.745,13.534,4.831,brick,'redbrick');
  e.pitched(0,0,29.745,13.534,4.831,3.654,brick,'redbrick');
  for(let i=-4;i<=4;i++)ribbon(h,i*3.08,.811,.046,2.034,3.29,2,2,pale);
 });
 frame(h,884.782,-524.944,-.008);
 e.mass(12.257,16.869,4.665,brick,'redbrick');
 e.gable(0,0,12.257,16.869,4.665,3.427,brick,'redbrick');
 // The former dean's house stands alone on the diagonal near Hamilton.
 const home=frame(h,905.727,-427.638,-1.036);
 e.mass(22.657,11.411,5.763,0xeae6dc,e.lap);
 e.pitched(0,0,22.657,11.411,5.763,3.14,0xeeeae1,e.lap);
 for(const s of [-1,1]){
  home(0,s>0?0:-11.411,s>0?0:PI);
  for(let i=-3;i<=3;i++){
   if(i!==0)insert(3,i*3.108,.987,.031,1.57,1.722);
   else insert(9,0,.246,.033,1.442,2.344);
   insert(4,i*3.108,3.55,.031,1.374,1.634);
   for(const t of [-1,1]){
    if(i)wall(i*3.108+t*1.014,.986,.034,.431,1.72,0x222b2e);
    wall(i*3.108+t*.918,3.554,.034,.423,1.622,0x222b2e);
   }
  }
  home(s*11.32,-5.706,s*PI/2);
  for(const x of [-2.533,2.533])for(const y of [.968,3.639])insert(2,x,y,.044,1.273,1.517);
 }
 // These three low utility buildings are easily overestimated when the
 // height raster catches the adjacent tree crowns.
 for(const [x,z,w,d,a,eave,rise,garage] of [
  [931.311,-513.037,27.516,21.439,-.045,3.456,1.366,false],
  [908.426,-568.283,19.223,7.227,-.048,3.161,.363,false],
  [900.665,-591.81,20.127,11.494,-1.592,3.918,1.943,true]
 ]){
  frame(h,x,z,a);
  e.mass(w,d,eave,0xe9e6df,e.lap);
  e.pitched(0,0,w,d,eave,rise,ivory,e.lap);
  if(garage){
   wall(-4.696,.058,.041,5.977,3.627,0xb4b8b8);
   for(const y of [.711,1.469,2.226,2.984])wall(-4.696,y,.062,5.967,.044,0x837f7b);
   for(const x of [2.643,7.882])insert(10,x,.166,.064,1.31,2.357);
  }else{
   for(let j=-3;j<=3;j++)insert(j?3:9,j*w*.139,j?.787:.198,.061,j?1.48:1.279,j?1.579:2.327);
  }
 }
}
