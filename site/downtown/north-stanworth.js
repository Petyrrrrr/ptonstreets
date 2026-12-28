// North Stanworth Drive and its return on Stanworth Lane. Private
// buildings and parking are scenery outside the public sidewalks.
// See evidence/bayard-lane.md for dates, sources and estimates.
import {casement,doors,duplex} from './oak-lane.js';
const {PI,cos,sin}=Math;
const chalk=0xf7f2e8,cream=0xf1e7d4;

// Side rails and low landing for the three visible treads. The front
// doors and the sloped garden paths follow the local terrain.
function handrail(h,u,f,w,base){
 const {box,quad,xyz}=h;
 const ink=0x2e322e;
 for(let k of [-1,1]){
  const a=u+k*(w/2-.071);
  for(let j of [0,1])box(a,j?.204:base-.042,f+j*.824,.043,.949,.044,ink);
  for(let t of [.889,.529]){
   const p=(j,y)=>xyz(a,y+t+(j?.239:base),f+(j?.941:-.064));
   quad(p(0,0),p(1,0),p(1,.048),p(0,.048),ink)
  }
 }
}

function steps(h,g,u,f,w,base,reach){
 g.stoop(u,f,w,base,3,0);
 handrail(h,u,f,w,base);
 const t=f+3*.306;
 h.box(u,.012,t+.153,w,.117,.306,0xcdc3ae,'concrete',1.82);
 if(reach>t+.301){
  const p=(i,y,b)=>h.xyz(u+i*.409*w,y,b);
  h.quad(p(-1,.023,reach),p(1,.023,reach),p(1,.095,t+.291),p(-1,.095,t+.291),
   0xd0c6b0,'concrete',.93,(reach-t)/1.825);
  for(let k of [-1,1]){
   h.quad(p(k,.021,reach),p(k,.012,reach),p(k,.012,t+.292),p(k,.095,t+.292),0xaaa396)
  }
 }
}

// North Stanworth's newer buildings replaced the smaller roofs sampled
// by the 2015 survey. Reuse the later paired gables and dark casements
// seen on both Oak and North Stanworth. Court-facing windows are estimates.
function northCourt(h,frontage){
 const {at,box,boards,privet}=h;
 // The porch spans the paired front doors. The west end steps back
 // nearly two metres across from the end of the parking spaces.
 duplex(h,frontage,-401.078,-755.539,PI+.0177,16.087,8.57,4.924,-.1);
 at(-401.078,-755.539,PI+.0177);
 for(let i of [-1,1])handrail(h,i*1.64,1.653,1.938,.663);
 const last=frontage(h,-413.788,-754.348,PI-.111);
 last.block(0,0,9.626,7.575,6.889,0xeee5d5,boards,1.374);
 last.gable(0,0,9.626,7.575,6.873,9.568,0xeee5d5);
 for(let j of [-1,0,1]){
  casement(h,j*2.649,4.404,0,1.197,1.661);
  if(j===1)doors(h,2.648,0,.553,0x6b5746);
  else for(let s of [-1,1])casement(h,j*2.649+s*.618,1.267,0,.991,1.516)
 }
 for(let i of [-1,1])casement(h,i*.628,7.147,0,.827,1.068);
 box(2.632,.037,.657,2.685,.505,1.338,0xbba994,'masonry',1.741);
 steps(h,last,2.642,1.311,1.928,.539,6.115);
 for(let i of [-1,1])box(2.628+i*1.132,.526,1.11,.153,2.585,.153,chalk);
 lean(h,2.622,0,2.971,1.444,3.268);
 privet(-1.688,.059,.798,5.313,.879,.991);
 last.set(4.814,-3.69,PI/2);
 for(let s of [-1,1])for(let y of [1.277,4.359])casement(h,s*1.634,y,0,1.148,1.558);
 last.set(0,-7.576,PI);
 for(let s of [-1,0,1])for(let y of [1.277,4.359])casement(h,s*2.484,y,0,1.148,1.558);
 at()
}

// The two longer sides of the court face Stanworth Lane and the
// footpath through the lawn. Split each roof where the grade changes.
function sideRow(h,frontage,x,z,a,w,d,reach=0){
 const {box,boards}=h;
 const t=6.789;
 for(let k of [-1,1]){
  const offset=k*w/4,X=x+offset*cos(a),Z=z-offset*sin(a);
  const g=frontage(h,X,Z,a);
  h.level(X,Z,()=>{
   g.block(0,0,w/2,d,t,cream,boards,1.379);
   g.lateral(0,0,w/2,d,t,9.248,cream);
   for(let j of [-1,1]){
    const u=j*w*.128;
    g.gable(u,.09,w*.189,4.017,t,8.829,cream);
    for(let b of [-1,1])for(let y of [1.258,4.349]){
     casement(h,u+b*.658,y,.004,1.062,1.604)
    }
    casement(h,u,7.057,.099,.775,.819);
    const e=j*1.217;
    doors(h,e,.018,.527,j<0?0x555754:0x79634c);
    box(e+j*.991,.485,1.061,.164,2.745,.163,chalk)
   }
   box(0,-.071,.547,4.718,.581,1.193,0xb3aa98,'masonry',1.774);
   lean(h,0,0,5.006,1.529,3.197);
   for(let i of [-1,1])h.privet(i*w*.163,.048,.496,w*.154,.73,.921);
   g.set(0,-d,PI);
   for(let i=-2;i<=2;i++)for(let y of [1.302,4.431]){
    g.window(i*w/10,y,1.174,1.598)
   }
   g.set(k*w/4,-d/2,k*PI/2);
   for(let s of [-1,1])for(let y of [1.216,4.372])casement(h,s*1.743,y,0,1.168,1.509)
  });
  g.set();
  for(let j of [-1,1]){
   const e=j*1.217;
   // Compute each garden path against the oblique lane sidewalk.
   const [px,,pz]=h.xyz(e,0,0);
   const lane=-382.134+(pz+763.497)*7.935/66.895;
   steps(h,g,e,1.128,1.742,.512,reach||Math.abs(px-lane)-5.271)
  }
 }
 h.at()
}

function lean(h,u,f,w,d,y){
 const p=(x,z,b=0)=>h.xyz(u+x,y+.439-.439*z/d+b,f+z);
 h.quad(p(-w/2,d),p(w/2,d),p(w/2,0),p(-w/2,0),0x96785f);
 const n=Math.ceil(w/.423);
 for(let j=1;j<n;j++){
  const a=w*(j/n-.5);
  h.quad(p(a-.012,d,.017),p(a+.012,d,.017),p(a+.012,0,.017),p(a-.012,0,.017),0x493f37)
 }
 h.box(u,y-.117,f+d,w,.14,.113,chalk);
 for(let k of [-1,1]){
  const x=k*w/2;
  h.quad(p(x,d),p(x,0),h.xyz(x+u,y-.109,f),h.xyz(x+u,y-.109,f+d),chalk)
 }
}

// The last gable of the western group looks *across* the open walk.
// Center the little attic light over its pair of dark lower openings.
function crossGable(h,frontage){
 const {box,boards}=h;
 const g=frontage(h,-425.207,-757.675,PI/2+.089);
 g.block(0,0,10.682,7.821,6.907,cream,boards,1.347);
 g.lateral(0,0,10.682,7.821,6.888,9.843,cream);
 g.gable(-2.189,.278,6.342,4.457,6.872,10.324,cream);
 casement(h,-2.189,8.553,.289,.919,1.125);
 for(let k of [-1,1]){
  casement(h,-2.243+k*.665,1.314,.006,1.052,1.694);
  casement(h,3.518+k*.662,1.314,.006,1.052,1.694);
  casement(h,3.518+k*.662,4.444,.006,1.052,1.694);
  box(.633+k*1.129,.54,1.278,.168,2.795,.167,chalk)
 }
 casement(h,-2.187,4.444,.006,1.304,1.699);
 doors(h,.633,.014,.576,0x934e36);
 box(.633,.029,.787,2.713,.537,1.608,0xbfb4a2,'masonry',1.736);
 lean(h,.633,0,3.059,1.643,3.358);
 g.stoop(.633,1.575,1.876,.563,3,5.641);
 g.set(5.341,-3.91,PI/2);
 for(let i of [-1,1])for(let y of [1.309,4.352]){
  for(let k of [-1,1])casement(h,i*1.971+k*.663,y,0,1.038,1.664)
 }
 casement(h,0,7.352,.007,1.147,1.196);
 g.set(-5.341,-3.91,-PI/2);
 for(let i of [-1,1])for(let y of [1.317,4.422])casement(h,i*1.817,y,.011,1.161,1.527);
 h.at()
}

// Compact porches keep all posts and stoops inside the short setbacks.
function westernPairs(h,frontage){
 const {box,boards,privet}=h;
 for(const [x,z,w,d,end] of [[-468.148,-764.047,12.137,8.987,4.348],
  [-456.079,-765.117,12.159,8.987,2.816],[-441.606,-764.949,16.664,8.536,2.704]]){
  h.level(x,z,()=>{
   const g=frontage(h,x,z,PI+.0884);
   g.block(0,0,w,d,6.893,cream,boards,1.419);
   for(let k of [-1,1]){
    const u=k*w*.25;
    g.gable(u,.036,w/2,d,6.881,9.628+.219*k,cream);
    for(let y of [1.302,4.454])for(let s of [-1,1]){
     casement(h,u+k*.418+s*.653,y,.01,1.073,1.594)
    }
    casement(h,u,7.356,.04,.874,1.094);
    doors(h,k*1.087,0,.448,k<0?0x9b5d40:0x60584f);
    box(k*1.966,.412,.956,.127,2.766,.124,chalk);
    privet(k*(w*.25+.569),.073,.867,w/2-2.661,.836,1.008)
   }
   box(0,-.016,.537,4.298,.456,1.104,0xb7ab9b,'masonry',1.631);
   lean(h,0,0,4.842,1.238,3.201);
   g.set(0,-d,PI);
   for(let i of [-1.5,-.5,.5,1.5])for(let y of [1.332,4.386]){
    g.window(i*w/4,y,1.157,1.584)
   }
   if(x< -462){
    g.set(w/2,-d/2,PI/2);
    for(let j of [-1,1])for(let y of [1.262,4.428])casement(h,j*1.992,y,0,1.141,1.616)
   }
   g.set();
   for(let k of [-1,1])g.stoop(k*1.087,1.061,1.604,.429,2,end+.12*k)
  })
 }
 h.at()
}

// The two strips of public walk continue through the parking cuts
// at road level. All parked vehicles stay behind their outer edge.
// Stall counts, vehicle positions and the ends of the hedge are estimates.
function northParking(h){
 const {at,box,floor,models,trunks,shadow,quad,xyz}=h;
 const az=-Math.atan2(2.16,80.18);
 const zAt=(x,b)=>-773.46-(x+463.24)*Math.tan(az)+b/cos(az);
 // Match the two lowered verges in the street network.
 for(const [l,r,side] of [[-441,-387.35,-1],[-427.94,-394.45,1]]){
  const x=(l+r)/2;
  at(x,zAt(x,4.408*side),az);
  floor(0,.018,0,r-l+.073,1.857,0x898885,'asphalt',(r-l)/6.17,.301)
 }
 function row(x,north,count,cars){
  const ang=north?PI+az:az,z=zAt(x,north?-5.321:5.321);
  const pitch=2.678,w=count*pitch;
  at(x,z,ang);
  floor(0,.024,2.623,w+.128,5.397,0x898885,'asphalt',w/6.17,.874);
  box(0,.021,5.265,w+.112,.148,.133,0xc8c0af);
  for(let j=0;j<=count;j++){
   const u=(j-count/2)*pitch;
   floor(u,.034,2.312,.088,5.411,0xe4e2d9);
   if(j>0)box(u-pitch/2,.026,4.676,1.729,.107,.164,0xb9b4a8)
  }
  for(const [i,type,tone] of cars){
   const u=(i+.5-count/2)*pitch,v=2.766;
   const a=x+u*cos(ang)+v*sin(ang),b=z-u*sin(ang)+v*cos(ang);
   const yaw=ang+(i%2?PI:0);
   models.push([type,a,.029,b,yaw,tone]);
   trunks.push([a,b,1.27,yaw]);
   at(a,b,yaw);
   shadow(0,.037,0,3.286,5.488)
  }
 }
 row(-406.523,false,9,[[3,'sedan',0x43514f],[6,'estate',0xccc5b7]]);
 // Just west of the grass triangle the last space turns parallel.
 at(-424.868,zAt(-424.868,5.321),az);
 floor(0,.024,1.107,6.223,2.278,0x898885,'asphalt',1.314,.49);
 floor(0,.034,2.141,6.176,.078,0xeee8db);
 for(let s of [-1,1])floor(3.019*s,.034,1.685,.083,.882,0xeee8db);
 quad(xyz(3.109,.022,-.016),xyz(6.353,.022,-.016),
  xyz(6.353,.022,2.227),xyz(6.353,.022,2.227),0x898885,'asphalt');
 row(-430.117,true,8,[[2,'estate',0x565e69],[5,'sedan',0x7b413c]]);
 row(-402.133,true,11,[[1,'sedan',0xbcb9ab],[4,'sedan',0x828a86],[9,'estate',0xd1c8b5]]);
 // A raised grass island separates the two groups on the north.
 at(-418.16,zAt(-418.16,-5.321),PI+az);
 floor(0,.163,2.622,2.391,5.067,0xb4c98a,'grass',.594,1.286);
 box(0,.022,.083,2.523,.151,.139,0xc5baa2);
 for(let k of [-1,1])box(k*1.205,.022,2.642,.133,.151,5.233,0xc5baa2);
 // Timber lattice behind the tapered screen at the eastern end.
 at(-403.796,-784.064,az);
 for(let i=0;i<=4;i++)box((i-2)*1.994,.034,0,.138,2.425,.143,0xb89b79);
 for(let y of [.179,1.981,2.318])box(0,y,0,8.089,.086,.15,0xb59a75);
 for(let i=-12;i<=12;i++){
  for(let k of [-1,1]){
   const u=i*.299;
   quad(xyz(u,1.985,.004),xyz(u+.047,1.985,.004),
    xyz(u+k*.289+.047,2.369,.004),xyz(u+k*.289,2.369,.004),0xc9b492)
  }
 }
 at(-418.16,-783.591,az);
 // Raised foliage cards break up the silhouette of the dense evergreen row.
 h.privet(4.472,.061,.079,54.191,1.707,.773);
 for(let i=-19;i<=26;i++){
  const u=i*1.136+.072*sin(i),r=.708+.091*cos(i*2.163);
  const y=2.334+.193*sin(i*1.538)+.267*cos(i*.877)-(i>=12&&i<=16?.578:0);
  const col=[0xaabf91,0xa2b789,0xb6c793][(i+21)%3];
  const p=(k,t,s)=>xyz(u+r*cos(k*PI/3)*s,t,.078+r*sin(k*PI/3)*s);
  for(let k=0;k<6;k++){
   quad(p(k,.187,1),p(k+1,.187,1),p(k+1,y,.307),p(k,y,.307),
    col,'Green boxwood',.482,2.047,.59,null,.967);
   quad(p(k,y,.307),p(k+1,y,.307),p(k,y+.183,0),p(k,y+.183,0),col)
  }
  for(let j=0;j<3;j++){
   const k=j+sin(i*1.992);
   const top=y+.372+.11*cos(i*2.41+j);
   quad(p(k,y-1.14,.931),p(k+3,y-1.14,.931),p(k+3,top,.633),p(k,top,.633),
    col,'leaves'+(j+i+20)%4,1,1,.583,null,.866)
  }
 }
 at()
}

// The houses above the evergreens are the rear walls on Leigh Avenue.
// Ridge directions follow the earlier height profiles. The distant
// windows and the junction between the two cream roofs are estimates.
function beyondHedge(h,frontage){
 const {at,wall,boards}=h;
 function rear(x,z,a,w,d,e,t,tint){
  const g=frontage(h,x,z,a);
  g.block(0,0,w,d,e,tint,boards);
  g.gable(0,.015,w,d,e-.014,t,tint);
  g.ends(0,0,w,d,3,[1.128,4.162]);
  for(let i of [-1,1]){
   for(let y of [1.178,4.086])g.window(i*w*.222,y,1.073,1.641)
  }
  return g
 }
 h.level(-434.28,-799.48,()=>{
  const g=rear(-434.28,-799.48,-.0152,9.798,14.933,6.291,9.472,0xeee7d8);
  wall(0,7.06,.062,1.169,1.203,chalk);
  wall(0,7.135,.081,.982,1.041,0x635f55);
  for(let j=1;j<=6;j++)wall(0,7.121+j*.147,.093,.991,.057,0xcdc1a7);
  g.window(1.047,4.038,1.031,1.67);
  const wing=frontage(h,-422.6,-800.263,-.13);
  wing.block(0,0,14.223,11.963,5.771,0xece7da,boards);
  wing.lateral(0,0,14.223,11.963,5.748,8.763,0xece7da);
  for(let k=-2;k<=2;k++)for(let y of [1.051,3.922])wing.window(k*2.671,y,1.124,1.456)
 });
 h.level(-409.68,-799.474,()=>{
  const g=rear(-409.68,-799.474,-.062,6.293,11.874,5.998,7.818,0xcedcca);
  g.window(0,6.177,.831,.878);
  g.chimney(2.033,-3.912,5.73,8.285,.584)
 });
 h.level(-390.121,-797.029,()=>{
  const g=rear(-390.121,-797.029,-.028,8.428,15.378,6.681,9.097,0x689a93);
  g.window(0,6.888,1.146,1.246)
 });
 h.level(-376.353,-800.902,()=>{
  const g=frontage(h,-376.353,-800.902,-.0365);
  const w=11.834,d=11.881,tint=0xd19a71;
  g.block(0,0,w,d,6.472,tint,boards);
  g.lateral(0,0,w,d,6.454,10.139,tint);
  g.gable(-2.367,.109,7.162,6.291,6.466,9.855,tint);
  g.window(-2.367,7.073,.983,1.277,.108);
  g.ends(0,0,w,d,3,[1.15,4.14]);
  for(let i of [-1,0,1])for(let y of [1.146,4.138])g.window(i*3.634,y,1.13,1.715)
 });
 at()
}

// Across Stanworth Lane, a second court bends behind two broader gables.
// The September 2019 approach sees the western peak above the paired doors.
function eastCourt(h,frontage){
 const {at,box,boards,privet}=h;
 const x=-357.713,z=-758.552,w=26.817,d=8.292;
 const g=frontage(h,x,z,PI+.146);
 h.level(x,z,()=>{
  g.block(0,0,w,d,6.938,cream,boards,1.371);
  for(let k of [-1,1]){
   const u=k*w*.25;
   g.gable(u,.012,w/2,d,6.908,10.371,cream,boards,0x55545b);
   casement(h,u,7.653,.029,.955,1.372);
   for(let s of [-1,1]){
    for(let b of [-1,1])for(let y of [1.279,4.355]){
     casement(h,u+s*4.367+b*.674,y,.006,1.059,1.643)
    }
    const e=u+s*1.287;
    casement(h,e,4.363,.008,1.107,1.636);
    doors(h,e,0,.556,k*s>0?0x8a6e5e:0x434844);
    box(e+s*.953,.511,1.293,.149,2.73,.149,chalk);
    privet(u+s*4.521,.036,.799,3.552,.896,1.113)
   }
   box(u,-.046,.711,4.983,.594,1.483,0xbcb19f,'masonry',1.715);
   box(u,.537,1.293,.174,2.719,.174,chalk);
   lean(h,u,.026,5.407,1.681,3.248)
  }
  g.ends(0,0,w,d,2,[1.277,4.471]);
  g.set(0,-d,PI);
  for(let j=0;j<8;j++)for(let y of [1.304,4.437])g.window((j-3.5)*3.146,y,1.144,1.662)
 });
 g.set();
 for(let k of [-1,1])for(let s of [-1,1]){
  const e=k*w*.25+s*1.287;
  const [ax,,az]=h.xyz(e,0,0);
  const path=-763.438+(ax+378.128)*1.072/48.898;
  steps(h,g,e,1.434,1.826,.537,az-path)
 }
 sideRow(h,frontage,-369.294,-733.066,-PI/2+.1805,32.157,8.115);
 const end=frontage(h,-353.36,-716.524,.152);
 end.block(0,0,10.203,8.075,6.834,cream,boards,1.374);
 end.gable(0,0,10.203,8.075,6.818,9.794,cream);
 for(let j of [-1,1]){
  for(let b of [-1,1])for(let y of [1.273,4.407]){
   casement(h,j*2.962+b*.637,y,0,1.007,1.641)
  }
 }
 casement(h,0,7.223,0,.898,1.116);
 doors(h,0,0,.479,0x46534f);
 box(0,.039,.539,2.37,.428,1.091,0xbcac9b,'masonry',1.764);
 lean(h,0,0,2.816,1.301,3.123);
 end.stoop(0,1.061,1.906,.461,2,4.563);
 end.ends(0,0,10.203,8.075,2,[1.282,4.351]);
 at()
}

// Brown blades at the turn. Keep the two faces readable independently.
function junction(h){
 const {at,pole,box,wall,canvas,trunks,xyz,quad}=h;
 const iron=0x333937,x=-388.144,z=-764.18;
 const panels=canvas('Stanworth direction plates',256,112,c=>{
  c.fillStyle='#62432e';c.fillRect(0,0,256,112);
  c.fillStyle=c.strokeStyle='#f8f2d8';
  c.lineWidth=1.625;c.font='600 33px Arial';
  c.textAlign='center';c.textBaseline='middle';
  for(const [i,label] of ['N Stanworth Dr','Stanworth Ln'].entries()){
   c.strokeRect(4,56*i+4,248,48);
   c.fillText(label,128,56*i+29,231)
  }
 });
 at(x,z);
 pole(0,.019,0,.046,2.865,0x767871,undefined,8);
 trunks.push([x,z,.054]);
 for(let i of [0,1]){
  const a=i?-1.45273:-.02693,w=i?1.856:2.107,y=2.231+i*.347;
  at(x,z,a);
  box(0,y,0,w,.328,.056,0x534537);
  for(let k of [0,1]){
   at(x,z,a+k*PI);
   const p=(s,t)=>xyz(s*w/2,y+.328*t,.034),v=(1-i)/2;
   quad(p(-1,0),p(1,0),p(1,1),p(-1,1),chalk,panels,1,1,1,
    [0,v,1,v,1,v+.5,0,v+.5])
  }
 }
 at(-387.752,-760.763,.118);
 trunks.push([-387.752,-760.763,.088]);
 pole(0,.017,0,.083,3.813,iron,.052,8);
 box(0,3.719,0,.23,.177,.238,iron);
 box(0,3.893,0,.318,.117,.319,0xe7e1bf);
 box(0,4.008,0,.586,.097,.587,iron);
 at(-371.517,-760.275,-1.453);
 trunks.push([-371.517,-760.275,.14]);
 box(0,.017,0,.063,1.351,.074,iron);
 box(0,.879,.072,.374,.435,.179,0x29553d);
 box(0,1.306,.086,.406,.063,.218,0x244033);
 wall(0,1.018,.168,.239,.069,0x202f28);
 wall(0,1.158,.168,.285,.101,0xe4e2c4);
 at()
}

export function northStanworth(h,frontage){
 northCourt(h,frontage);
 sideRow(h,frontage,-388.29,-732.499,PI/2+.064,31.591,8.539);
 sideRow(h,frontage,-408.626,-713.928,-.054,28.447,8.538,3.187);
 westernPairs(h,frontage);
 crossGable(h,frontage);
 eastCourt(h,frontage);
 northParking(h);
 beyondHedge(h,frontage);
 junction(h)
}
