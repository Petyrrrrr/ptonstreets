// Upper Chambers and the western stretch of Paul Robeson Place. Apart
// from Dorothea’s House these are screened buildings. Preserve their
// silhouettes without implying public access through private grounds.
import {robesonField} from './robeson-field.js';

const {PI,sin,cos,atan2,hypot}=Math;
const trim=0xece5d6,iron=0x273534,slate=0x545759,brick=0xe2a892;
const wood=0x705540;

function fences(h){
 const {at,xyz,box,wall,quad,plant,canvas,solids,boards,pole}=h;
 const wire=canvas('Robeson wire',256,256,c=>{
  c.strokeStyle='#fbfbf7';c.lineWidth=4;
  c.beginPath();
  for(let j=-8;j<9;j++)for(let s of [-1,1]){
   c.moveTo(j*32,0);c.lineTo(j*32+s*256,256)
  }
  c.stroke()
 },'leaf');
 function place(a,b){
  const dx=b[0]-a[0],dz=b[1]-a[1];
  at((a[0]+b[0])/2,(a[1]+b[1])/2,-atan2(dz,dx));
  return hypot(dx,dz)
 }
 // Green chain links beside the white house lead into an older brick
 // wall and ivy. The precise break behind the hedge is hard to see.
 const start=[-236.528,-185.16],hedge=[-234.484,-223.899];
 const ivy=[-233.89,-240.97],turn=[-232.842,-275.75];
 function green(a,b,kind){
  const d=place(a,b),n=Math.ceil(d/2.742);
  if(kind===2){
   box(0,.041,-.076,d,1.478,.282,0xbb9681,'redbrick',2.24);
   box(0,1.51,-.062,d,.091,.312,0xab8977)
  }else{
   wall(0,.192,0,d,.995,0x3b5344,wire,d/.649,1.517);
   box(0,1.162,0,d,.048,.051,0x405444);
   for(let i=0;i<n;i++)box((i/n-.5)*d,.036,0,.059,1.225,.067,0x314337)
  }
  if(!kind)return;
  for(let i=0;i<d;i+=.543){
   const [x,,z]=xyz(i-d/2,0,-.31);
   const r=kind===2?.59+.234*cos(i*.379):.864;
   plant(x,z,kind===2?1.498+.312*sin(i*.237):1.352,r,0x647b4b,6);
   if(!((2*i|0)%4))plant(x+.144,z,.749,.573,0x738952,5)
  }
 }
 green(start,hedge,0);green(hedge,ivy,1);green(ivy,turn,2);
 // OSM 1502491083, pulled back around the inside of the modeled bend
 // and beside the separate approach to US 206 to preserve the sidewalk.
 const timber=[turn,[-232.643,-282.012],[-232.18,-287.002],[-230.78,-294.58],
   [-229.93,-297.774],[-228.447,-303.319],[-228.154,-309.579],[-229.051,-313.383],
   [-230.799,-316.689],[-232.264,-319.294],[-234.383,-320.821],[-236.827,-321.438],
   [-238.512,-321.452],[-247.565,-321.421],[-271.835,-321.396],[-313.549,-321.397],[-384.513,-321.868],
   [-425.319,-323.469],[-458.327,-323.08]];
 for(let j=1;j<timber.length;j++){
  const d=place(timber[j-1],timber[j]),r=d/2,n=Math.ceil(d/2.695);
  const p=(u,y)=>xyz(u,y,0);
  // A lower mixed wall wraps from the final timber post to the bend.
  // Continue boards beyond it on the Chambers leg.
  if(j>=10&&j<=13){
   box(0,.042,-.074,d,.48,.242,0x634d3e);
   box(0,.515,-.077,d,.46,.252,0xb49680,'redbrick',1.668);
   box(0,.963,-.043,d,.081,.302,0xcbac95);
   for(let i=0;i<d;i+=.637){
    const [x,,z]=xyz(i-r,0,-.516);
    plant(x,z,1.264,.699,0x749158,8);
    plant(x+.057,z-.259,1.575,.284,i%2>.82?0xd6bdcb:0xf0e1bc,6)
   }
   continue
  }
  quad(p(-r,.028),p(r,.028),p(r,2.04),p(-r,2.04),0xa48367,boards,1,1,.75,
   [0,0,0,d/1.21,1,d/1.21,1,0]);
  box(0,2.008,0,d,.082,.153,0x896c52);
  for(let k=0;k<n;k++){
   const u=d*(k/n-.5);
   wall(u,.026,.044,.129,2.142,0x785d44);
   if(j>=14&&k%2===0){
    pole(u,2.091,.029,.099,.132,wood,.128,5);
    pole(u,2.218,.029,.128,.164,wood,.013,5)
   }
  }
 }
 // Segment the curved property edge to keep its collision envelope
 // near the fence, including beside the west pedestrian crossing.
 const border=[start,hedge,ivy,...timber];
 for(let j=1;j<border.length;j++){
  const [x,z]=border[j-1],[u,v]=border[j],dx=u-x,dz=v-z;
  const n=Math.ceil(Math.min(Math.abs(dx),Math.abs(dz))/.39)||1;
  for(let k=0;k<n;k++){
   const a=x+k*dx/n,b=z+k*dz/n;
   solids.push([Math.min(a,a+dx/n)-.041,Math.min(b,b+dz/n)-.041,
    Math.max(a,a+dx/n)+.041,Math.max(b,b+dz/n)+.041])
  }
 }
 at();
 return wire
}

// An attic and shallow projecting cornice matter more at this distance
// than individual sash bars. Use the same glazing as the nearby houses.
function greenholm(h){
 const {at,box,wall,glass,boards,shell,roof,quad,xyz,rake}=h;
 function face(w,base,n,levels,shutter,timber=false){
  const d=w/n;
  for(let i=0;i<n;i++){
   const u=d*(i+.5-n/2),ww=Math.min(1.33,d*.412);
   for(let j=0;j<levels;j++){
    const y=.956+j*(base-.536)/levels,t=Math.min(1.765,(base-.893)/levels-.586);
    wall(u,y-.087,.061,ww+.195,t+.174,timber?wood:trim);
    wall(u,y,.084,ww,t,0xe0e0d8,glass);
    if(shutter)for(const k of [-1,1])wall(u+k*(ww*.5+.315),y,.061,.431,t,0x303b36)
   }
   if(timber)wall(u-d/2+.124,.044,.072,.156,base,wood)
  }
  if(timber)wall(0,base/2,.093,w,.187,wood)
 }
 function house(l,r,n,s,base,rise,tint,bays,levels,style='lap'){
  const x=(l+r)/2,z=(n+s)/2,w=r-l,d=s-n;
  const timber=style==='tudor',shutters=style==='federal';
  shell(l,r,n,s,base,tint,style==='stone'?'masonry':timber?'stucco':boards,1.475);
  box(x,base-.178,z,w+.372,.189,d+.409,timber?wood:trim);
  if(style==='stone')roof(x,z,w,d,base,rise,slate);
  else{
   // Side-gable roofs run parallel to the lane.
   for(let k of [-1,1]){
    const e=z+k*(d*.5+.405);
    quad([l-.27,base,e],[r+.27,base,e],[r+.27,base+rise,z],[l-.27,base+rise,z],slate,h.slates,w/2.02,d/3.27);
    at(x+w*.5*k,z,k*PI/2);
    const p=(u,y)=>xyz(u,y,.012);
    quad(p(-d/2,base),p(d/2,base),p(0,base+rise),p(0,base+rise),
     tint,timber?'stucco':boards,d/1.47,rise/1.47);
    for(let s of [-1,1])rake(s*(d/2+.394),base,0,base+rise,.29,.227,timber?wood:trim);
    if(rise>1.99){
     wall(0,base+.22,.09,1.045,1.329,trim);
     wall(0,base+.315,.11,.912,1.115,0xbbc4c2,glass)
    }
    if(timber)for(let i=-3;i<=3;i++)wall(i*1.511,base,.062,.156,rise*(1-Math.abs(i)*3.022/d),wood)
   }
  }
  if(levels>1){
   at();box(x-w*.35,base,z+.38,.88,rise+.814,1.312,brick,'redbrick',2.148)
  }
  for(const [a,b,t,len,count] of [[x,n,PI,w,bays],[x,s,0,w,bays],
    [r,z,PI/2,d,Math.max(2,Math.round(d/3.637))],[l,z,-PI/2,d,Math.max(2,Math.round(d/3.637))]]){
   at(a,b,t);face(len,base,count,levels,shutters,timber)
  }
  at()
 }
 // 8 Greenholm. The central raised attic face occupies only part of the
 // southern roof. Tree returns mask the end closest to Chambers.
 house(-269.33,-242.104,-217.89,-204.841,7.208,3.331,0xf2f0e9,7,2,'federal');
 at(-258.314,-204.841);
 box(0,6.948,-1.849,10.342,2.131,3.712,0xe8e5dd,boards,1.45);
 for(let i=-1;i<=1;i++){
  wall(i*3.268,7.489,.148,1.226,1.092,trim);
  wall(i*3.268,7.536,.168,1.084,.976,0xcbd2cd,glass)
 }
 quad(xyz(-5.278,9.084,.186),xyz(5.278,9.084,.186),xyz(5.278,9.852,-4.787),xyz(-5.278,9.852,-4.787),slate);
 house(-297.627,-284.495,-217.037,-202.838,5.957,3.64,0xe5d8c1,4,2,'tudor');
 house(-351.424,-332.632,-218.373,-201.678,7.154,3.096,0xd8cebb,5,2);
 house(-290.861,-282.433,-199.908,-192.572,4.091,2.517,0xddd2bf,2,1);
 // The opposite row sits behind the two-metre fence. Preserve its
 // linked rear wing and the footprint break by the Lewis School drive.
 house(-262.549,-239.548,-294.068,-278.106,8.226,2.742,0xd9cbaf,6,2,'stone');
 house(-258.236,-239.861,-312.045,-303.47,5.794,2.074,0xd9cbaf,5,2,'stone');
 shell(-250.69,-246.49,-303.67,-293.847,4.336,0xe0c5ab,'masonry');
 house(-298.916,-284.167,-296.46,-283.943,8.219,2.715,0xc7c2b1,4,2);
 house(-361.368,-341.59,-295.372,-281.36,7.131,2.91,0xd5c4ac,5,2,'stone');
 house(-350.05,-342.156,-306.193,-295.286,5.112,2.093,0xe3d4be,2,1,'stone')
}

function lewisSchool(h){
 const {at,xyz,shell,box,wall,quad,pole,glass,slates,rake,sash,fanlight}=h;
 const masonry=0xbba996;
 // Thanet Lodge looks across its own lawn and drive. The two low bays
 // and the linked stone blocks follow the recesses in the footprint.
 function wing(l,r,n,s,eave,rise,across=false){
  shell(l,r,n,s,eave,masonry,'masonry',2.082);
  const cx=(l+r)/2,cz=(n+s)/2,w=across?s-n:r-l,d=across?r-l:s-n;
  at(cx,cz,across?PI/2:0);
  const p=(u,y,z)=>xyz(u,y,z);
  // A steep lower slope and a shallow upper slope meet at each knee.
  for(let side of [-1,1]){
   const f=(d/2+.338)*side,m=d*.335*side,t=eave+.629*rise;
   for(let [a,y,b,Y] of [[f,eave,m,t],[m,t,0,eave+rise]]){
    quad(p(-w/2-.311,y,a),p(w/2+.311,y,a),p(w/2+.311,Y,b),p(-w/2-.311,Y,b),
     slate,slates,w/2.23,hypot(Y-y,b-a)/1.963);
    for(let k of [-1,1]){
     const x=k*w/2;
     quad(p(x,eave,a),p(x,eave,b),p(x,Y,b),p(x,y,a),masonry,'masonry',Math.abs(b-a)/2.1,(Y-eave)/2.1)
    }
   }
   box(0,eave-.075,f,w+.686,.218,.164,trim);
   for(let j=-1;j<=1;j++){
    const u=j*w*.294;
    box(u,eave+.141,f-side*.849,1.466,1.759,1.843,0xd8cfbc);
    box(u,eave+1.843,f-side*.932,1.71,.162,2.144,slate);
    wall(u,eave+.264,f+side*.093,1.163,1.388,0xc1bda7,glass)
   }
  }
  for(let [x,z,ang,len] of [[cx,s,0,r-l],[cx,n,PI,r-l],[l,cz,-PI/2,s-n],[r,cz,PI/2,s-n]]){
   at(x,z,ang);
   if(ang===PI&&across)continue;
   const count=Math.round(len/3.074);
   for(let j=0;j<count;j++){
    const u=len*((j+.5)/count-.5);
    for(let y of [1.266,4.271]){
     wall(u,y,.066,1.284,1.911,trim);
     wall(u,y+.129,.091,1.113,1.662,0xf0e1cc,glass)
    }
   }
  }
  // The north face changes from paired attic sash to a large round
  // arch over three lights at the lower gambrel.
  if(across){
   at(cx,n,PI);
   for(let k of [-1,1]){
    const u=k*(r-l)/2;
    for(let j of [0,.206]){
     const t=eave+rise*.629+j;
     rake(u+k*.353,eave+j,u*.67,t,.367,.184,trim);
     rake(u*.67,t,0,eave+rise+j,.367,.184,trim)
    }
    for(let j of [-1,1])sash(u*.514+j*.715,1.283,1.106,1.943,.02,{sill:false})
   }
   if(r< -408){
    for(let u of [-3.774,-1.227,1.227,3.774])sash(u,4.676,1.287,2.14,.022);
    for(let u of [-.814,.814])sash(u,8.358,1.336,1.859,.048,{sill:false});
    box(0,8.145,.138,3.403,.207,.419,trim)
   }else{
    const radius=2.089;
    for(let j=-1;j<=1;j++)sash(j*1.369,4.348,1.194,2.981,.067,{rows:6,sill:false});
    fanlight(0,7.391,.196,radius,2.081,trim,7,0x5a6160);
    box(0,4.094,.141,4.576,.206,.355,trim)
   }
  }
  at()
 }
 wing(-419.954,-408.231,-315.557,-296.448,7.697,4.779,true);
 wing(-409.421,-400.305,-312.292,-294.619,7.418,4.369,true);
 wing(-400.366,-389.378,-303.196,-293.721,7.263,4.157);
 shell(-400.268,-389.354,-309.813,-303.127,6.372,0xd9c0a3,'masonry',2.16);
 for(const [l,r,n,s,cx,cz] of [[-422.678,-419.864,-313.653,-302.146,-422.315,-308.155],
   [-412.427,-399.218,-295.778,-292.146,-404.263,-292.204]]){
  shell(l,r,n,s,4.263,masonry,'masonry');
  for(let i=0;i<24;i++){
   const a=i*PI/12,b=a+PI/12;
   const p=(u,y)=>[cx+2.818*cos(u),y,cz+2.818*sin(u)];
   quad(p(a,.021),p(b,.021),p(b,4.273),p(a,4.273),masonry,'masonry',.347,1.944);
   quad(p(a,4.27),p(b,4.27),[cx,4.79,cz],[cx,4.79,cz],slate)
  }
  pole(cx,4.164,cz,2.899,.176,trim,2.899,24)
 }
 for(let x of [-416.324,-405.307,-396.096]){
  const z=x> -400?-297.333:-304.086;
  box(x,8.118,z,1.139,5.376,1.701,0xcab3a2,'masonry',2.041);
  box(x,13.331,z,1.267,.221,1.813,trim)
 }
}

function dorothea(h){
 const {at,xyz,quad,box,wall,solids,mark,fanlight,slates,floor,rake}=h;
 const pale=0xf1e8d6,tile=0x9f654f,brickred=0x994e36,base=0xa87865,dark=0x242528;
 const l=-198.984,r=-181.531,n=-362.794,s=-339.777,g=-335.692,k=-191.812;
 const eave=7.611,ridge=11.976,c=(l+r)/2;
 const p=(x,y,z)=>[x,y,z];
 // Main two-storey gable with rough stone basement. Nudge the lower
 // projection clear of the outer edge of the curved John Street path.
 h.shell(l,r,n,s,1.24,base,'masonry',1.529);
 box(c,1.238,(n+s)/2,r-l,eave-1.234,s-n,pale,h.limewash,2.176);
 for(const z of [n,s]){
  quad(p(l,eave-.016,z),p(r,eave-.016,z),p(c,ridge,z),p(c,ridge,z),
   pale,h.limewash,(r-l)/2.176,(ridge-eave)/2.176)
 }
 for(const a of [-1,1]){
  const x=c+a*((r-l)/2+.43);
  quad(p(x,eave,n-.487),p(x,eave,s+.487),p(c,ridge,s+.487),p(c,ridge,n-.487),
   tile,slates,(s-n)/1.777,5.182);
  rake(x,eave,c,ridge,s+.491,.212,0x8c654b);
  box(c+a*(r-l)/2,eave-.278,(n+s)/2,.574,.283,s-n+.895,0xc9af8b)
 }
 // The red projecting surrounds alternate long and short bricks.
 function opening(u,y,w,t){
  wall(u,y-.126,.026,w+.449,t+.287,brickred);
  const rows=12;
  for(let j=0;j<rows;j++){
   const a=j%2?1:-1;
   wall(u+a*(w/2+.246),y+j*t/rows,.035,.237,t/rows-.006,brickred)
  }
  box(u,y-.142,.091,w+.633,.142,.311,0xc89879);
  wall(u,y-.044,.063,w+.127,t+.113,dark);
  // Reflected light and the depth of the opening vary between floors.
  const [x,,z]=xyz(u,y,0),j=Math.round(Math.abs(3*x+4*z+y*11))%7;
  const tones=[0x768587,0x667474,0x818988,0x7d827b,0x728082,0x82887e,0x6a7373];
  wall(u,y,.085,w,t,tones[j],'lite',1,1,.503+.077*(j%3));
  if(j===3||j===4)wall(u,y+t*.846,.092,w,t*.154,0xb4ae9c,'lite',1,1,.924);
  for(let i=-1;i<=1;i++)wall(u+i*w/4,y,.096,i?.031:.053,t,dark);
  for(let i=1;i<6;i++)wall(u,y+t*i/6,.097,w,i===3?.077:.038,dark)
 }
 at(c,s);
 for(let i=-2;i<=2;i++){
  const u=i*3.213;
  if(i>=0)opening(u,1.776,1.268,2.107);
  opening(u,4.886,1.276,2.103)
 }
 for(let [x,a] of [[l,-PI/2],[r,PI/2]]){
  at(x,(n+s)/2,a);
  for(let j=-3;j<=3;j++){
   for(let y of [1.762,4.886])opening(j*3.182,y,1.218,2.106)
  }
 }
 // The back of the hall appears above the fenced lawn farther north on
 // John. A small stone landing supports a second flight going back to
 // the left. Keep both flights on the private side of the fence.
 at(c,n,PI);
 for(let k of [-1,1]){
  const u=k*3.031;
  opening(u,5.003,1.327,1.64);
  fanlight(u,6.648,.114,.667,.384,brickred,3,0x657373);
  rake(k*9.157,eave,0,ridge,.492,.212,0x8c654b)
 }
 box(1.146,10.116,-1.012,.946,2.78,1.262,0xd4c2ab,'brickwork',1.86);
 box(1.146,12.869,-1.012,1.071,.141,1.411,0xbc967c);
 const entry=.399;
 box(entry,1.23,.039,1.561,2.416,.154,pale);
 wall(entry,1.26,.137,1.299,2.31,0x273932);
 wall(entry,2.371,.148,1.014,.952,0x515d5a,'lite');
 box(entry+.464,2.214,.16,.072,.137,.039,0xad9256);
 for(let k of [-1,1]){
  const u=entry+1.047*k;
  quad(xyz(u,3.714,.914),xyz(entry,4.348,.914),xyz(entry,4.348,-.082),
   xyz(u,3.714,-.082),tile,slates,.71,.614);
  rake(u,3.695,entry,4.329,.921,.104,brickred)
 }
 box(entry,.036,.927,2.431,1.121,1.878,base,'masonry',1.505);
 box(entry,1.125,.933,2.526,.124,1.915,0xd8c6ac);
 for(let j=0;j<7;j++){
  const u=-.971-j*.287,t=1.237-j*.174;
  box(u,.034,.817,.292,t-.034,1.379,base,'masonry',1.737);
  box(u,t-.043,.815,.319,.064,1.414,0xcfbba4)
 }
 // Slim steel stringers and a gridded platform at the high opening.
 const hi=-5.534;
 wall(hi,4.33,.051,1.416,2.336,0xf3eee5);
 wall(hi,4.417,.094,1.158,2.173,dark);
 for(let j=0;j<3;j++)wall(hi,4.508+j*.678,.118,.976,.591,0x606b69,'lite');
 for(let k of [-1,1])rake(hi+k*.801,6.612,hi,7.117,.079,.114,0xf3eee5);
 box(hi,4.293,1.169,2.067,.134,2.389,dark);
 box(-.177,1.175,2.021,1.506,.079,.645,dark);
 for(let v of [1.586,2.272]){
  rake(.212,1.179,-4.593,4.364,v,.097,dark);
  rake(.212,2.16,-4.593,5.343,v,.069,dark);
  for(let i=0;i<19;i++)wall(.092-i*.258,1.216+i*.169,v,.038,1.009,dark)
 }
 for(let i=0;i<19;i++){
  const u=.087-i*.252,y=1.307+i*.167;
  floor(u,y,1.923,.278,.71,dark);
  wall(u,y-.063,2.272,.278,.069,dark)
 }
 for(let u of [-6.484,-4.626])box(u,.041,2.284,.084,5.362,.073,dark);
 box(hi,5.332,2.314,1.951,.064,.061,dark);
 for(let j=-5;j<=5;j++)wall(hi+j*.166,4.397,2.318,.042,.981,dark);
 // Continue the ironwork around the exposed end of the high landing
 // and around the short return beside the upper tread.
 for(const [u,z,d] of [[hi-.957,1.176,2.133],[hi+.972,.781,1.413]]){
  box(u,5.327,z,.063,.066,d,dark);
  const count=Math.ceil(d/.176);
  for(let j=0;j<count;j++){
   box(u,4.416,z+d*((j+.5)/count-.5),.038,.929,.041,dark)
  }
 }
 solids.push([c-1.693,n-2.396,c+6.675,n]);
 const top=x=>4.557+(k-x)*.274;
 at();box((l+k)/2,.021,(s+g)/2,k-l,1.223,g-s,base,'masonry',1.525);
 box((l+k)/2,1.243,(s+g)/2,k-l,3.303,g-s,pale,h.limewash,1.673);
 quad(p(l,4.538,g),p(k,4.538,g),p(k,top(k),g),p(l,top(l),g),pale,h.limewash,3.543,.887);
 quad(p(l,4.538,g),p(l,4.538,s),p(l,top(l),s),p(l,top(l),g),pale,h.limewash,1.893,.887);
 const a=l-.272,b=k+.304;
 quad(p(a,top(a),s),p(a,top(a),g+.331),p(b,top(b),g+.331),p(b,top(b),s),tile,slates,2.119,3.822);
 rake(a,top(a),b,top(b),g+.338,.144,wood);
 solids.push([l,s,k,g]);
 at((l+k)/2,g);
 box(0,2.611,.075,3.421,.72,.19,0x5a4231);
 mark('dorothea',0,2.762,.179,3.19,.422,0xf7e4b7);
 at(k,-337.656,PI/2);
 const y=1.228;
 wall(0,y,.056,1.872,2.286,brickred);
 wall(0,y,.079,1.526,2.189,dark);
 fanlight(0,3.411,.091,.841,.717,brickred,3,dark);
 for(let u of [-.359,.359]){
  wall(u,1.402,.104,.591,.739,0x39342f);
  wall(u,2.251,.104,.591,.94,0x5a615d,'lite');
  box(u*.286,2.231,.141,.031,.216,.049,0xbd985e)
 }
 // Six temporary timber treads visible during the June 2026 work.
 box(0,.071,.498,1.997,y-.072,.997,0x7e6653);
 for(let j=0;j<6;j++){
  const t=.135+(6-j)*.182;
  box(0,t-.182,1.106+j*.288,1.884,.182,.291,0xb48958);
  box(0,t-.041,1.116+j*.288,1.95,.048,.314,0xd0a475)
 }
 for(const s of [-1,1]){
  const u=s*.924;
  for(let [z,t] of [[.106,y],[.944,y],[1.603,.888],[2.569,.319]])box(u,t,z,.08,.949,.08,wood);
  for(let dh of [.255,.898]){
   box(u,y+dh,.56,.083,.062,.943,wood);
   const p=(t,z)=>xyz(u,t+dh,z);
   quad(p(y,.96),p(y+.068,.96),p(.382,2.63),p(.314,2.63),wood)
  }
 }
 at();
 solids.push([k,-338.637,k+2.689,-336.678]);
 // The approach runs out to the bend in John Street. Keep the paving
 // under the temporary stair and finish at the back of the walk.
 floor(-188.158,.123,-337.649,2,1.382,0xddc9a7,'concrete',1.581,.954);
 quad(p(-187.158,.123,-338.34),p(-182.64,.141,-335.784),
   p(-184.934,.141,-335.784),p(-187.158,.123,-336.958),
   0xddc9a7,'concrete',2.708,1.031);
 h.directory.push({name:'Dorothea’s House',address:'120 John St',x:c,z:s,nx:0,nz:1,
  width:r-l,view:[-188.921,-327.784,.183,.268]});
 for(const [x,z,radius] of [[-184.995,-338.773,.722],[-181.489,-338.831,.967],[-180.317,-343.134,1.136]]){
  h.plant(x,z,radius*.58,radius,0x779660,8)
 }
}

export function westLandmarks(h){
 const wire=fences(h);
 greenholm(h);lewisSchool(h);dorothea(h);robesonField(h,wire);
 for(const [x,z,height] of [[-243.727,-220.033,18.164],[-179.556,-354.022,17.965]]){
  h.tree(x,z,height,.92);
  h.trunks.push([x,z,height*.018])
 }
 h.at();
 return wire
}
