// Two public-school frontages along Walnut Lane. The vertices are from
// the same outlines the map uses. Roof divisions, facade detail and
// landscaping are estimates viewed from the public sidewalks.
import {along} from './nassau-boundaries.js';
import {athleticFields} from './school-fields.js';

const {atan2,hypot,round,PI,min}=Math;
const brick=0xecc7bc,red=0xe2a899,pale=0xe4d8bd,white=0xf0ece2;
const brown=0xdcb396,ink=0x303839,silver=0xb9bfbd,blue=0x365887;
const trim=0x938b79,deep=0x41484a,rust=0xb64630;

// Establish local X left to right when viewed from the street.
// All windows and stone returns then stand on their mapped wall.
function face(g,[x,z],[u,v]){
 g.at((x+u)/2,(z+v)/2,atan2(z-v,u-x));
 return hypot(u-x,v-z)
}

function mass(g,plan,h,color,key='redbrick',holes=[]){
 const {T,quad}=g;
 const rings=[plan,...holes].map(r=>r.map(([x,z])=>new T.Vector2(x,z)));
 const triangles=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1));
 const points=rings.flat().map(q=>[q.x,h,q.y]);
 for(const [i,j,k] of triangles)quad(points[i],points[k],points[j],points[j],0x75736d);
 for(const ring of [plan,...holes]){
  for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length],length=hypot(u-x,v-z);
   if(length<.01)continue;
   const scale=key==='redbrick'?2.429:key==='base'?4:1.965;
   quad([u,0,v],[x,0,z],[x,h,z],[u,h,v],color,key,length/scale,h/scale,.83,null,1);
   // Only the outside walls are solid. The grass courts remain visible.
   const n=Math.ceil(length/4.28);
   for(let j=0;j<n;j++){
    const a=x+(u-x)*j/n,b=z+(v-z)*j/n,c=x+(u-x)*(j+1)/n,d=z+(v-z)*(j+1)/n;
    g.solids.push([Math.min(a,c)-.07,Math.min(b,d)-.07,Math.max(a,c)+.07,Math.max(b,d)+.07])
   }
  }
 }
}

function glazing(g,x,y,w,h,{panes=3,rows=3,edge=silver,accent=false,z=.052}={}){
 const {wall}=g;
 wall(x,y-.061,z-.017,w+.125,h+.122,edge);
 wall(x,y,z,w,h,0x708788,'lite',1,1,.81);
 for(let i=1;i<rows;i++)wall(x,y+i*h/rows-.017,z+.015,w,.036,edge);
 for(let i=1;i<panes;i++)wall(x+w*(i/panes-.5),y,z+.017,i===1&&accent?.094:.046,h,
   i===1&&accent?rust:edge)
}

function windows(g,a,b,count,rows,w,h,options){
 const len=face(g,a,b);
 for(let i=0;i<count;i++){
  const u=len*((i+.5)/count-.5);
  for(const y of rows)glazing(g,u,y,w,h,options)
 }
 return len
}

function pitched(g,w,base,h,color){
 const {xyz,quad,stroke}=g;
 const p=xyz(0,base+h,.03);
 quad(xyz(-w/2,base,.03),xyz(w/2,base,.03),p,p,color,'redbrick',w/2.43,h/2.43);
 for(const s of [-1,1])stroke(s*w/2,base,0,base+h,.069,.134,pale)
}

// The taller front wall of the arts center turns away from the one-storey
// brick section and ends at the two-storey glass connection to the lobby.
function performingArts(g,p){
 const {box,wall,level,text}=g;
 level(706,-758,()=>{
  const join=[672.18,-777.62],cut=[671.58,-762.46];
  mass(g,[cut,p[65],p[66],p[67],p[68]],5.317,brick);
  const w=windows(g,p[67],p[66],7,[.907],2.476,2.58,{rows:2,accent:true});
  box(0,.78,.045,w+.06,.12,.14,pale);
  box(0,3.55,.045,w+.06,.11,.13,pale);
  box(0,5.212,0,w+.123,.149,.193,pale);
  windows(g,[679.496,-724.632],p[67],7,[.955],2.91,2.618,{rows:2,accent:true});
  const returnWidth=face(g,p[66],p[65]);
  glazing(g,0,.71,returnWidth-1.68,3.174,{panes:6});
  mass(g,[cut,join,p[61],p[62],p[63],p[64],p[65]],11.046,0xefe4cd,g.plaster);
  const len=face(g,p[65],p[64]);
  box(0,10.971,0,len+.135,.164,.265,pale);
  for(let i=1;i<9;i++)wall(0,i*1.223,.031,len,.024,0xbcb39f);
  for(let i=1;i<5;i++)wall(len*(i/5-.5),.011,.029,.021,10.99,trim);
  for(const [x,b] of [[-3.92,1.034],[1.188,2.709],[5.787,.77]]){
   for(let i=0;i<22;i++)wall(x,3.009+i*.177,.044,b,.073,0xc6baa6)
  }
  text('PRINCETON HIGH SCHOOL',3.91,9.201,.105,6.982,.546,white);
  text('PERFORMING ARTS CENTER',3.91,8.685,.105,6.982,.483,white);
  for(const x of [1.2,3.91,6.62]){
   box(x,9.94,.24,.06,.06,.44,deep);
   box(x,9.86,.46,.22,.1,.18,deep);
   wall(x,9.84,.48,.16,.06,0xffe4a8)
  }
  g.landmarks.artsCenterFace=g.xyz(3.91,9.203,.069);
  g.addShop('Princeton High School Performing Arts Center','Walnut Ln',-7,7);
  g.directory.at(-1).view=[728.022,-762.825,.987,.12217];
  // Silver theatre fly tower rises behind the long low brick wall.
  g.at(703.621,-751.183,PI/2-.043);
  g.body(13.252,17.614,14.596,0xc2c8c7,g.siding,{scale:1.495});
  box(0,14.493,-8.763,13.463,.218,17.74,pale);
  face(g,p[64],p[63]);
  glazing(g,-1.027,.219,6.369,5.744,{panes:5,rows:4});
  const brickFront=face(g,[702.036,-785.268],[682.14,-784.467]);
  g.body(brickFront,3.647,6.273,brick,'redbrick');
  for(let i=-2;i<=2;i++)glazing(g,i*3.883,.661,2.398,4.177,{rows:3,edge:trim});
 });
 level(673,-793,()=>{
  mass(g,[[629.831,-756.98],p[57],p[58],p[59],p[60],p[61],[680.33,-754.03]],
    10.194,pale,g.plaster);
  const w=face(g,p[59],p[58]);
  for(const s of [-1,1])glazing(g,s*w*.234,6.514,4.366,.732,{panes:2,rows:1,edge:trim});
  face(g,p[60],p[59]);
  glazing(g,.443,.123,5.965,6.85,{panes:5,rows:5});
  box(.44,6.803,.351,7.871,.254,1.497,pale);
  for(const x of [-2.1,.44,2.98])box(x,6.77,.72,.26,.04,.22,0xffe6ad);
  for(const x of [-2.88,3.76]){
   box(x,2.34,.08,.12,.34,.11,deep);
   wall(x,2.4,.145,.08,.22,0xffe4a8)
  }
  windows(g,p[58],p[57],4,[6.36],4.214,.744,{panes:3,rows:1});
  g.at(676.96,-723.82,-.039);
  box(0,0,-8.06,9.192,10.213,16.275,pale,g.plaster,2.605);
  glazing(g,0,.5,7.194,8.071,{panes:5,rows:5,z:.115})
 });
 // Separate short path to the court and the public approach to the lobby.
 g.at();
 g.path([[721.543,-762.028],[715.781,-763.13],[707.611,-765.987]],4.111,
   {color:0xadaaa6,key:'asphalt',scale:9.374,height:.064});
 g.path([[721.681,-791.177],[680.472,-793.617]],6.173,{height:.066});
 g.path([[721.04,-789.61],[716.246,-783.967],[711.542,-771.625]],3.827,{height:.072});
 g.at(715.728,-783.818,-.073);
 for(let i=0;i<6;i++){
  for(const s of [-1,1])g.pole(i*.898,0,s*.358,.036,1.023,deep,.036,5);
  box(i*.898,.978,0,.074,.066,.758,deep)
 }
 g.at()
}

// Classroom court south of the auditorium. The north-facing wall uses
// horizontal banding and vertical red mullions on a grey panel system.
function classrooms(g,p){
 const {at,box,wall,level,pole}=g;
 const bays={panes:2,rows:3,accent:true};
 level(693,-696,()=>{
  mass(g,p.slice(69,75),12.067,0xc3c8cb,g.siding);
  let w=windows(g,p[72],p[71],5,[2.095,5.975,9.727],1.944,1.667,bays);
  wall(0,.156,.023,w,1.056,trim);
  box(0,11.844,.012,w+.188,.216,.253,deep);
  w=windows(g,p[73],p[72],5,[2.218,6.044,9.744],2.483,1.668,bays);
  box(0,11.844,.012,w+.163,.216,.261,deep);
  wall(0,5.1,.058,3.28,.491,0x8a8885);
  at(686.386,-684.3,-.144);
  for(const s of [-1,1]){
   box(2.132*s,11.961,-1,3.067,1.864,3.741,0x8b9293);
   pole(s*2.132,13.753,-1,.94,.619,trim,.907,10);
   box(s*2.132,14.281,-1,2.16,.146,2.053,deep)
  }
  at(676,-697);
  pole(0,0,0,.224,12.805,silver,.196,8);
  for(let y=1;y<13;y+=1.355)pole(0,y,0,.28,.118,trim,.272,7)
 });
 level(676,-710,()=>{
  const start=[647.8,-734.25],end=[646.29,-684.427];
  mass(g,[start,[672.4,-733.33],p[68],p[69],[671.892,-677.17],end],11.831,brick);
  const w=windows(g,p[69],p[68],6,[.905,4.609,8.287],2.77,2.204,bays);
  for(let i=1;i<6;i++)box((i/6-.5)*w,0,.087,.306,11.941,.356,brown,'redbrick',2.43);
  at(673.255,-722.757,1.53);
  box(0,0,-1.735,5.586,13.462,4.684,brown,'redbrick',2.13);
  at(673.895,-722.783,1.53);
  pitched(g,5.725,13.426,2.819,brown);
  wall(0,12,.141,.629,1.081,white)
 });
 level(687,-667,()=>{
  mass(g,[p[78],[676.462,-673.3],p[74],p[75],p[76],p[77]],5.94,pale,g.plaster);
  face(g,p[77],p[76]);
  for(const i of [-1,1]){
   wall(i*1.581,.056,.053,1.445,2.317,deep);
   wall(i*1.581,2.773,.05,1.655,.376,trim)
  }
  face(g,p[76],p[75]);
  wall(0,0,.029,1.686,2.93,deep);
  at(690.42,-672.413,1.421);
  box(0,0,-2.151,9.235,5.486,4.31,pale,g.plaster,2.36);
  wall(-1.616,0,.04,4.542,3.253,0x858986);
  box(-1.617,3.259,.107,4.97,.218,.346,ink)
 });
 level(677.1,-652.46,()=>{
  const corner=[678.89,-679.042];
  mass(g,[corner,p[78],p[79],p[0],p[1],p[2],p[3],[657.48,-631.733],[659.55,-677.931]],6.155,brick);
  windows(g,p[1],p[0],5,[1.53],2.849,2.427,{panes:3,rows:1,edge:ink});
  windows(g,p[79],p[78],3,[.691],4.461,4.093,{panes:4,rows:2,edge:ink});
  windows(g,p[2],p[1],2,[1.689],2.886,2.657,{rows:1,edge:ink});
  at(665.66,-652.121,1.526);
  g.body(52.941,18.024,9.98,brick,'redbrick');
  for(let i=-4;i<=4;i++)glazing(g,i*5.69,6.827,4.216,2.419,{panes:3,rows:1,edge:ink});
  box(0,9.89,0,53.04,.106,.235,pale);
  at(659.671,-667.025);
  box(0,8.146,0,1.764,4.509,1.567,brick,'redbrick',2.175)
 });
 g.at();
 g.rails([[676.93,-701.81],[715.99,-700.322],[716.72,-716.57],[676.6,-718.626]],1.198,
   {pitch:.134,flat:true});
 g.path([[674.05,-720.767],[720.25,-718.631]],3.922,{height:.073});
 g.path([[676.822,-718.946],[676.65,-700.92],[715.52,-698.241]],2.774,{height:.067});
 for(let i=0;i<44;i++){
  const x=684+((i*18.71)%30),z=-715+(i*7.164)%13.11;
  g.plant(x,z,.249,.506+i%6*.066,i%2?0x9caa61:0x7e9546,4)
 }
}

function historic(g,p){
 const {at,box,wall,level}=g;
 // Keep the holes between the classroom ranges. Behind the screen of
 // trees only the two-tier window bays and the raised parapet are secure.
 const rear=[632.674,-642.582],middle=[636.537,-689.687];
 const a=[598.56,-702.57],b=[615.55,-701.52],c=[616.85,-736.52],d=[599.87,-737.55];
 const sash={panes:3,rows:2,edge:pale};
 level(584,-699,()=>{
  mass(g,[p[31],...p.slice(32,46),[628.46,-744.49],middle],9.472,brick,'redbrick',[[a,b,c,d]]);
  for(const [i,j,n] of [[39,38,3],[43,42,4],[38,37,3],[42,41,2],[32,31,3]]){
   const w=windows(g,p[i],p[j],n,[1.329,5.48],3.444,2.806,sash);
   for(const y of [1.055,4.754,8.813])wall(0,y,.093,w,.196,pale);
   box(0,9.402,0,w+.167,.204,.355,pale)
  }
  at(595.485,-683.636,-.06);
  box(0,0,-3.691,6.053,12.62,7.058,red,'redbrick',2.6);
  box(0,11.535,-3.69,6.397,.23,7.327,pale);
  glazing(g,0,5.747,3.61,4.477,sash);
  wall(0,0,.096,3.06,3.61,ink);
  for(const x of [-2.86,2.86])box(x,.222,-.12,.732,12.803,.805,pale)
 });
 level(613,-636,()=>{
  mass(g,[p[10],...p.slice(11,31),[613.6,-649.912],[635.4,-647.338]],10.257,brown);
  for(const [i,j,n] of [[12,11,6],[18,17,2],[24,23,1],[29,28,1]]){
   const w=windows(g,p[i],p[j],n,[1.522,5.565],min(3.284,hypot(p[j][0]-p[i][0],p[j][1]-p[i][1])*.71/n),3.106,sash);
   for(const y of [1.202,4.971,9.073])wall(0,y,.111,w,.148,pale);
   box(0,10.134,0,w+.188,.18,.263,pale);
   for(let k=0;k<n;k++)box(((k+.5)/n-.5)*w,10.261,0,2.166,.386,.352,brown,'redbrick',2.361)
  }
  at(601.07,-625.04,-.057);
  box(0,0,-1.797,3.373,11.165,3.51,brown,'redbrick',2.21);
  box(0,10.873,-1.797,3.78,.24,3.897,pale);
  glazing(g,0,1.446,1.859,7.463,{panes:2,rows:5,edge:pale})
 });
 level(615,-674,()=>{
  mass(g,[p[30],p[31],middle,[659.781,-687.217],[657.89,-635.182],p[3],
    ...p.slice(4,11),rear],9.731,brick,'redbrick',[[[634.16,-653.56],[648.67,-652.85],[649.13,-679.3],[634.63,-680.01]]]);
  windows(g,p[31],p[30],9,[1.418,5.032],3.047,2.814,sash)
 });
 level(602,-751,()=>{
  mass(g,[p[45],...p.slice(46,57),[629.7,-739.855],[604.303,-741.48]],5.216,brick);
  at(614.237,-745.133,-.053);
  g.body(29.776,31.267,9.437,brown,'redbrick');
  windows(g,p[54],p[52],2,[1.155],1.491,2.138,{rows:2});
  at(626.013,-686.138,-.043);
  g.body(23.67,63.859,10.789,brick,'redbrick')
 });
 level(647,-740,()=>{
  mass(g,[[629.675,-690.521],p[56],[663.92,-771.604],[661.21,-689.868]],10.704,brick,
    'redbrick',[[[636.9,-735.72],[635.91,-704.23],[647.42,-703.52],[648.41,-735.01]]])
 });
 // The small building at Houghton Road has a low mobile-classroom
 // profile. The isolated tall return here is from a tree, not a tower.
 level(598,-602,()=>{
  at(597.42,-599.375,-.058);
  g.body(16.771,18.771,3.652,0xd8cdb9,g.siding);
  box(0,3.41,-9.3,17.073,.293,19.095,0x746456);
  for(const s of [-1,1])wall(s*4.721,.994,.043,1.427,1.216,deep)
 });
 g.at()
}

// Repeated bays project over the walkway. The end walls are quieter,
// with a single recessed stair at the door and a dark folded fascia.
function olderWing(g,[a,b,c,d],h=7.84,named=false){
 const {box,wall,level,xyz}=g;
 const w=face(g,a,b),center=xyz(0,0,0);
 level(center[0],center[2],()=>{
  mass(g,[a,b,c,d],h,brown);
  face(g,a,b);
  box(0,h-1,-.053,w+.2,1.113,.276,deep);
  box(0,h+.075,-.056,w+.41,.138,.42,trim);
  for(let i=-2;i<=2;i++){
   box(i*1.482,3.182,.402,.206,h-3.065,1.148,0x947e6b);
   box(i*1.482,2.749,.21,.242,.46,.801,pale);
   if(i!==2)glazing(g,(i+.5)*1.482,3.578,1.292,h-4.106,{rows:2,panes:1,edge:deep,z:.711})
  }
  box(0,h-.754,.572,6.367,.361,1.438,0x718881);
  box(0,3.073,.451,6.176,.297,1.117,pale);
  for(const x of [-1.95,0,1.95])box(x,3.04,.68,.24,.04,.2,0xffe6ad);
  wall(0,0,.052,2.718,3.062,deep);
  for(const x of [-.603,.603])glazing(g,x,.058,1.076,2.34,{panes:1,rows:1,edge:trim,z:.119});
  for(const x of [-.14,.14])box(x,1.02,.16,.036,.28,.055,silver);
  for(const x of [-1.48,0,1.48])box(x,.014,.482,.218,3.273,.592,pale);
  for(const x of [-1.72,1.72]){
   box(x,2.24,.54,.12,.32,.11,deep);
   wall(x,2.3,.605,.08,.2,0xffe4a8)
  }
  for(const x of [-5,6.678]){
   wall(x,1.379,.052,.918,1.142,ink);
   box(x,1.31,.075,1.04,.09,.12,pale);
   box(x,2.53,.075,1.04,.09,.12,pale)
  }
  if(named){
   g.text('PRINCETON MIDDLE SCHOOL',7.213,5.866,.091,7.291,.547,white);
   for(const x of [4.4,7.213,10.02]){
    box(x,6.58,.2,.05,.05,.38,deep);
    box(x,6.51,.39,.2,.09,.16,deep);
    wall(x,6.49,.41,.14,.05,0xffe4a8)
   }
   g.landmarks.middleSchoolName=xyz(7.213,6.146,.091);
   g.addShop('Princeton Middle School','217 Walnut Ln',-4.76,4.76);
   g.directory.at(-1).view=[838.447,-1086.32,2.415,.08727]
  }
  for(const [u,v] of [[b,c],[d,a]]){
   const len=face(g,u,v),count=round(len/2.629);
   box(0,h-.917,0,len+.093,1.056,.298,deep);
   for(let i=0;i<count;i++){
    const x=len*((i+.5)/count-.5);
    for(const y of [.524,3.941])glazing(g,x,y,len/count-.486,2.643,{panes:2,rows:2,edge:trim});
    box(x-len/(2*count),0,.183,.264,h-.809,.594,brown,'redbrick',2.42)
   }
   box(0,3.476,.191,len,.204,.657,pale)
  }
 })
}

function middleSchool(g,get){
 const {at,box,level,wall,path}=g;
 const p=get(490232385);
 // The largely single-storey connector wraps the central classroom block.
 level(837,-1009,()=>{
  mass(g,p,4.196,brown);
  at(829.137,-974.318,-.065);
  g.body(31.768,49.04,7.912,brick,'redbrick');
  at(868.53,-994.86,-.065);
  g.body(34.896,31.488,7.657,brick,'redbrick');
  windows(g,p[7],p[6],17,[.445],2.666,2.602,{panes:2,edge:trim});
  const w=face(g,p[7],p[6]);
  box(0,3.386,.25,w+.06,1.063,.65,deep);
  box(0,4.36,.338,w+.17,.133,.834,pale);
  windows(g,p[6],p[5],10,[.666],2.761,2.539,{edge:trim});
  at(844.081,-925.101,-.063);
  g.body(26.041,26.379,7.944,brown,'redbrick');
  box(0,7.385,0,26.18,.69,.21,deep);
  windows(g,p[2],p[1],5,[.956,4.427],3.23,2.367,{edge:trim})
 });
 level(838,-1074,()=>{
  mass(g,[p[9],p[10],p[11],p[12],p[13],[835.894,-1025.119]],8.948,red);
  for(const [a,b] of [[p[10],p[9]],[p[9],p[8]],[p[11],p[10]]]){
   const w=face(g,a,b),n=round(w/5.892);
   for(let i=0;i<n;i++){
    const x=w*((i+.5)/n-.5);
    glazing(g,x,4.455,w/n-.263,3.358,{panes:7,rows:4,edge:pale});
    box(x-w/(2*n),4.368,.12,.167,4.491,.368,rust)
   }
   box(0,4.251,0,w+.027,.166,.387,pale);
   box(0,8.742,.301,w+.992,.493,1.47,pale)
  }
 });
 const north=get(490232388);
 olderWing(g,[north[1],north[0],north[3],north[2]],7.913,true);
 const side=get(490232387);
 olderWing(g,[side[0],side[3],side[2],side[1]]);
 const gym=get(490232386);
 level(760.5,-944,()=>{
  mass(g,gym,7.573,0xba8d7b,g.plaster);
  face(g,gym[0],gym[3]);
  box(4.091,0,.051,18.726,7.943,.227,0xc4ad7c,g.plaster,2.031);
  box(.933,.071,.226,9.177,8.912,.437,0xe0dcca);
  wall(-1.873,.112,.537,6.44,2.682,deep);
  for(const x of [-3.679,-2.501]){
   wall(x,.15,.588,1.126,2.119,rust);
   wall(x,.996,.599,.88,1.104,0x454f50,'lite');
   box(x+(x<-3?.41:-.41),.96,.625,.038,.24,.052,silver)
  }
  box(-3.09,2.78,.82,3.42,.11,.62,deep);
  for(const x of [-4.52,-1.66]){
   box(x,2.16,.58,.12,.3,.1,deep);
   wall(x,2.22,.64,.08,.18,0xffe4a8)
  }
  glazing(g,5.166,4.201,8.817,3.438,{panes:7,rows:6,z:.557,edge:pale});
  box(5.078,0,.337,8.965,9.304,.319,0xdfded0);
  box(6.164,.024,.652,1.306,9.926,.449,0x827c75);
  for(let i=0;i<12;i++)wall(-9.26,.362+i*.611,.028,8.204,.031,trim);
  windows(g,gym[3],gym[2],11,[4.717],3.471,2.128,{edge:pale})
 });
 at();
 path([[834.357,-1079.856],[832.968,-1030.21]],4.831,{height:.073});
 path([[818.537,-1080.311],[819.619,-1063.807]],3.14,{height:.076});
 for(const r of [-1,1]){
  const route=[[818.537+r*1.41,-1080.311],[819.619+r*1.411,-1063.807]];
  along(g,route,w=>{
   box(0,1.018,0,w+.054,.059,.069,blue);
   box(-w/2,.036,0,.066,1.016,.067,blue)
  },2.21)
 }
 path([[741.158,-935.77],[757.251,-934.697],[757.514,-945.576],[760.73,-945.361]],2.17,{height:.058});
 path([[743.546,-974.6],[766.2,-975.607]],1.956,{height:.049});
 path([[743.687,-1016.35],[782.973,-1014.681],[804.096,-1014.946]],3.578,{height:.046});
 path([[757.16,-1015.311],[754.14,-974.88]],2.136,{height:.048});
 for(const [x,z] of [[751,-968],[792,-1009],[758,-1030],[797,-1054],[807,-1071],[830,-1071]]){
  at(x,z,-.066);
  box(0,0,0,.477,.542,.528,0x465637);
  g.plant(x,z,.937,1.097,0x65773e,10)
 }
 at()
}

function approaches(g){
 const {box,at,path,plant}=g;
 // Parallel rows and a central aisle in the Houghton lot. Estimated
 // stalls follow the line of the service road. Leave the drive mouths free.
 at(647.117,-607.243,-.068);
 g.floor(0,.052,0,77.765,31.717,0x959391,'asphalt',8.024,3.137);
 g.floor(46.93,.056,-19.592,20.715,69.289,0x999690,'asphalt',2.154,6.332);
 for(let i=0;i<26;i++)for(const z of [-9.563,2.721,8.588])
  g.floor(-36.113+i*2.834,.061,z,.096,5.128,white);
 for(let i=0;i<15;i++)for(const x of [40.511,54.305])
  g.floor(x,.069,-9.238-i*2.765,5.024,.099,white);
 at();
 path([[706.4,-698.58],[704.9,-663.6],[724.4,-662.84]],5.461,
    {key:'asphalt',scale:9.57,height:.062,color:0x999798});
 path([[577.521,-614.514],[590.487,-613.521]],5.426,
    {key:'asphalt',scale:9.733,height:.043,color:0x999999});
 // Two rows of arborvitae frame the opening by the parking drive.
 for(const [origin,n] of [[583.11,6],[608.47,13],[642.82,11],[660.92,14]]){
  for(let i=0;i<n;i++){
   const x=origin+1.373*i,z=-593.604+(x-589)*.075,h=3.839+((i*5)%13)*.091;
   at(x,z);
   g.pole(0,0,0,.091,h*.751,0x584838,.066,4);
   for(let j=0;j<3;j++){
    // Keep the opaque core inside the clusters of needles.
    g.pole(0,.19+j*h*.208,0,.626-j*.108,h*(.39-j*.029),i%2?0x485a36:0x405231,.117,6);
    plant(x,z,h*(.246+j*.253),1.254-j*.137,i%2?0x788859:0x6e7b4b,9)
   }
  }
 }
 at();
 mooreExit(g);
 at(576.212,-690.003,-PI/2);
 g.addShop('Princeton High School','151 Moore St',-6.381,6.381);
 g.directory.at(-1).view=[494.08,-704.655,-1.969,.066];
 at()
}

// The asphalt exit crosses the sidewalk, then narrows to the mapped
// drive. The two posts and arrows share the street sign atlas in roadside.
function mooreExit(g){
 const {quad,floor}=g;
 const surface=(h,tint,key,a,b,c,d,u,v)=>{
  const pt=([x,z])=>[x,h,z];
  quad(pt(a),pt(b),pt(c),pt(d),tint,key,u,v)
 };
 surface(.033,0xbdbbb9,'asphalt',[500.41,-701.114],[504.18,-700.817],
  [504.18,-707.544],[500.41,-707.919],.343,.616);
 surface(.033,0xbdbbb9,'asphalt',[504.18,-700.817],[513.43,-699.78],
  [513.43,-703.235],[504.18,-707.544],.841,.471);
 // The path in the June 2026 side view connects to the back of
 // the public walk, about four metres west of the first map vertex.
 quad([500.137,.149,-708.581],[506.14,.029,-707.916],
  [505.93,.029,-709.451],[499.931,.149,-710.221],0xe8dfcd,'concrete',2.81,.89);
 for(let i=0;i<5;i++)floor(500.897,.047,-706.78+1.211*i,1.984,.557,white);
 floor(503.444,.047,-704.371,.443,6.347,white);
 for(const [x,z,a]of [[500.048,-708.752,-.311],[500.724,-700.547,-.009]]){
  g.at(x,z,a);floor(0,.151,0,1.854,.622,0xae8563,'concrete',1.3,.53)
 }
 g.at();
 // Yellow curbs start on the far side of the tactile panels.
 for(const [x,z,w,a] of [[503.35,-707.743,3.848,-.102],[508.692,-706.025,7.82,-.438],
                          [503.114,-700.799,2.125,-.089],[504.486,-700.649,.783,-.28]]){
  g.at(x,z,a);
  g.box(0,0,0,w,.126,.146,0xe0ab44)
 }
 g.at()
}

export function publicSchools(g){
 const get=id=>g.town.neighborhood.detailed.find(r=>r[0]===id)[1];
 const p=get('r7201592');
 performingArts(g,p);
 classrooms(g,p);
 historic(g,p);
 approaches(g);
 middleSchool(g,get);
 athleticFields(g);
 g.at()
}
