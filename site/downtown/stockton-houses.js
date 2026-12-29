// South frontage of Stockton beyond the fork. Each façade has its own
// bearing. The public walk follows the road rather than a single datum.
const {PI,sin,cos,atan2,hypot}=Math;
const ivory=0xf5f1e5,stucco=0xc6c1b9,iron=0x303839,shutter=0x2d473f,
 slate=0x545b60,brick=0xd9957a,step=0x99795e;

function kit(h,X,Z,A){
 const {at,xyz,wall,box,pole,solids,rake,quad,floor,sash}=h;
 const C=cos(A),S=sin(A);
 function frame(u=0,f=0,a=0){
  at(X+C*u+S*f,Z-S*u+C*f,A+a)
 }
 function rect(x,f,w,d){
  frame();
  const p=[xyz(x-w/2,0,f),xyz(x+w/2,0,f),xyz(x-w/2,0,f-d),xyz(x+w/2,0,f-d)];
  const xs=p.map(t=>t[0]),zs=p.map(t=>t[2]);
  solids.push([Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)])
 }
 function block(x,f,w,d,y,col,key='stucco'){
  rect(x,f,w,d);
  box(x,.013,f-d/2,w,y,d,col,key,1.487);
  box(x,.039,f-d/2,w+.106,.637,d+.123,0xb9aa95,'masonry',1.665);
  box(x,y-.224,f-d/2,w+.441,.248,d+.484,ivory)
 }
 function sideRoof(f,eave,rise,w,d){
  frame();
  const r=w/2+.338;
  for(let s of [-1,1]){
   const a=f-d/2+s*(d/2+.476);
   const p=(u,y,v)=>xyz(u,y,v);
   quad(p(-r,eave,a),p(r,eave,a),p(r,eave+rise,f-d/2),p(-r,eave+rise,f-d/2),
    slate,h.slates,w/2.032,d/3.284);
   box(0,eave-.069,a,w+.788,.146,.148,ivory)
  }
  for(let s of [-1,1]){
   frame();
   const x=w/2*s;
   const p=(v,y)=>xyz(x,y,v);
   quad(p(f,eave),p(f-d,eave),p(f-d/2,eave+rise),p(f-d/2,eave+rise),stucco,'stucco',d/1.786,rise/1.786);
   frame(x,f-d/2,s*PI/2);
   for(let k of [-1,1])rake(k*(d/2+.467),eave,0,eave+rise,.353,.167,ivory);
   sash(0,eave+.441,.837,1.258,.06,{cols:2,rows:2})
  }
  frame()
 }
 function door(x,f,color){
  box(x,.834,f+.076,2.025,2.751,.214,ivory);
  wall(x,.894,f+.192,1.109,2.183,color);
  for(let k of [-1,1]){
   const u=x+.76*k;
   wall(u,1.066,f+.203,.227,1.973,0x5c6563,'glazing');
   for(let i=1;i<5;i++)wall(u,1.066+i*.397,f+.215,.229,.035,ivory);
   wall(x+k*.241,1.102,f+.204,.374,.651,color);
   wall(x+k*.241,1.855,f+.204,.374,.991,0x3e4544,'glazing')
  }
  wall(x,3.213,f+.195,1.604,.227,0x526165,'lite');
  for(let i=-2;i<=2;i++)wall(x+i*.262,3.209,f+.204,.03,.236,ivory);
  wall(x,.91,f+.205,1.06,.16,0xb5955d);
  box(x+.398,1.791,f+.227,.041,.215,.041,0xbd9d6e);
  for(const s of [-1,1]){
   box(x+s*1.16,2.52,f+.12,.14,.32,.14,iron);
   wall(x+s*1.16,2.58,f+.2,.09,.2,0xffe4a8)
  }
 }
 function column(x,f,y){
  pole(x,.913,f,.126,y-.983,ivory,.099,9);
  box(x,.886,f,.32,.179,.32,ivory);
  box(x,y-.183,f,.373,.184,.373,ivory)
 }
 function stairs(x,f,w=1.689){
  frame();
  for(let i=0;i<4;i++){
   const t=.146+.188*(4-i);
   box(x,t-.19,f+.166+.32*i,w,.19,.326,step);
   box(x,t-.044,f+.193+.32*i,w+.068,.055,.348,0xb08c69)
  }
  for(let k of [-1,1]){
   const u=x+k*(w/2-.04);
   for(let i=0;i<=4;i++){
    box(u,.143+.188*(4-i),f+.02+.292*i,.051,.936,.052,ivory)
   }
   const p=(y,v)=>xyz(u,y,f+v);
   quad(p(1.837,-.089),p(1.933,-.089),p(1.137,1.352),p(1.047,1.352),ivory)
  }
  rect(x,f+1.312,w,1.378)
 }
 function handrail(l,r,f){
  for(let y of [1.022,1.768])box((l+r)/2,y,f,r-l,.063,.074,ivory);
  const n=Math.ceil((r-l)/.151);
  for(let i=0;i<=n;i++)wall(l+(r-l)*i/n,1.022,f+.023,.047,.752,ivory)
 }
 function chimney(x,f,y,top){
  box(x,y,f,.883,top-y,.942,brick,'redbrick',2.156);
  box(x,top-.129,f,1.008,.194,1.103,0xe0b59f,'redbrick',2.19)
 }
 function sideWindows(l,r,f,d,levels,count){
  for(let s of [-1,1]){
   frame(s<0?l:r,f-d/2,s*PI/2);
   for(let j=0;j<count;j++)for(let y of levels){
    const u=d*((j+.5)/count-.5);
    wall(u,y-.076,.068,1.384,1.988,ivory);
    wall(u,y,.089,1.195,1.836,0xd0cebf,'Robeson sash')
   }
  }
  frame()
 }
 frame();
 return {frame,block,rect,door,column,stairs,handrail,chimney,sideRoof,sideWindows}
}

// The gray house directly across the junction is separate from the
// larger house west of the tree. Two bearings constrain the visible
// width and window rhythm. Keep the entrance axis at local u = 0.
function bayardHead(h){
 const {at,xyz,quad,box,wall,boards,sash,privet,slates}=h;
 const X=-416.291,Z=15.957,A=PI+.268,eave=6.451,ridge=8.822;
 const {frame,block,sideWindows,chimney}=kit(h,X,Z,A);
 const l=-7.271,r=6.266,d=7.132,center=(l+r)/2,gray=0xc4c6c4;
 const ink=0x2c3130,black=0x3d4042;
 block(center,0,r-l,d,eave,gray,boards);
 block(.413,-7.064,6.172,5.353,5.487,gray,boards);
 block(-.523,-12.246,5.43,3.954,3.044,0xdbd8d1,boards);
 // Lower room recessed behind the white rails, on the Mercer side.
 block(-9.054,-2.445,3.631,6.702,3.137,gray,boards);
 frame();
 const p=(x,y,f)=>xyz(x,y,f);
 for(let k of [-1,1]){
  const f=-d/2+k*(d/2+.306);
  quad(p(l-.257,eave,f),p(r+.257,eave,f),p(r+.257,ridge,-d/2),p(l-.257,ridge,-d/2),
   black,slates,(r-l)/1.844,2.423);
  box(center,eave-.122,f,r-l+.72,.159,.114,ivory);
  const u=k>0?r:l;
  quad(p(u,eave,0),p(u,eave,-d),p(u,ridge,-d/2),p(u,ridge,-d/2),gray,boards,1,1,1,
   [0,0,4.8,0,2.4,1.6,2.4,1.6]);
  frame(u,-d/2,k*PI/2);
  for(let j of [-1,1])h.rake(j*(d/2+.319),eave,0,ridge,.268,.144,ivory);
  sash(0,6.786,.683,.975,.039,{cols:2,rows:3});
  frame()
 }
 sideWindows(l,r,0,d,[1.319,4.302],3);
 chimney(-6.641,-1.196,6.227,9.984);
 for(let s of [-1,1]){
  const f=-5.793+s*3.654;
  quad(p(-11.129,3.125,f),p(-7.18,3.125,f),p(-7.18,4.113,-5.793),
   p(-11.129,4.113,-5.793),black,slates,2.13,1.919)
 }
 for(let x of [-9.914,-8.231])sash(x,.976,.822,1.475,-2.427,{cols:2,rows:4});
 frame(-10.879,-5.793,-PI/2);
 wall(0,2.994,.038,6.823,.269,ivory);
 quad(xyz(-3.352,3.145,.019),xyz(3.352,3.145,.019),
  xyz(0,4.096,.019),xyz(0,4.096,.019),gray);
 for(let j of [-1,0,1])sash(j*2.032,1.062,.976,1.333,.027,{cols:2,rows:4});
 frame();
 for(let i=0;i<=3;i++)box(-7.115-1.402*i,.037,-.853,.146,1.238,.141,ivory);
 for(let y of [.319,.698,1.058])box(-9.217,y,-.812,4.239,.113,.071,ivory);
 for(let i=0;i<4;i++){
  const u=[-5.268,-2.567,2.528,4.869][i];
  sash(u,1.246,1.096,1.821,.008,{cols:3,rows:4,shutter:ink});
  box(u,.927,.209,1.351,.221,.392,0x616660);
  privet(u,1.096,.222,1.362,.184,.393);
  for(let j=-3;j<=3;j++){
   const x=u+j*.18,y=1.239+.056*cos(i*6.33+j*3.738),f=.319+.068*sin(j);
   const c=[0xd7aec4,0xf3ebdf,0xd36d69][(i+j+4)%3];
   quad(p(x-.069,y,f),p(x,y+.107,f),p(x+.068,y,f),p(x,y-.061,f),c)
  }
 }
 for(let x of [-5.268,-2.567,0,2.528,4.869]){
  sash(x,4.333,1.021,1.626,.008,{cols:3,rows:4,shutter:ink})
 }
 // Slim white pilasters and layered lintel flank a dark paneled door.
 box(0,.629,.068,2.028,3.011,.197,ivory);
 wall(0,.686,.185,1.204,2.391,ink);
 for(let side of [-1,1]){
  const u=side*.884;
  box(u,.701,.189,.29,2.627,.135,ivory);
  for(let y of [.683,3.242])box(u,y,.211,.377,.159,.186,0xf7f4eb);
  for(let y of [.827,1.567,2.317]){
   box(side*.277,y,.203,.438,.551,.041,0x424743)
  }
 }
 box(.446,1.691,.237,.058,.168,.071,0xb99958);
 wall(0,.71,.198,1.16,.16,0xb5955d);
 for(const s of [-1,1]){
  box(s*1.18,2.44,.14,.14,.32,.14,iron);
  wall(s*1.18,2.5,.22,.09,.2,0xffe4a8)
 }
 wall(0,3.191,.178,1.206,.273,iron,'lite');
 for(let j=-2;j<=2;j++)wall(j*.206,3.192,.201,.028,.274,ivory);
 for(let [y,w,t] of [[3.476,2.171,.182],[3.658,2.292,.086],[3.749,2.392,.116]]){
  box(0,y,.123,w,t,.487,ivory)
 }
 box(0,.021,.329,2.112,.655,.683,0x786456);
 for(let i=0;i<3;i++){
  const y=.681-.178*i;
  box(0,.028,.796+i*.285,2.091,y-.031,.296,0x705849);
  box(0,y-.036,.809+i*.285,2.133,.058,.308,0x8e6751)
 }
 const path=(u,end)=>p(u,.139,end?(Z-.003-sin(A)*u-13.31)/-cos(A):1.501);
 quad(path(-.863,false),path(.863,false),path(.863,true),path(-.863,true),
  0xca9b85,'redbrick',1.293,1.303);
 frame(.416,-12.195,PI);
 for(let u of [-1.731,0,1.731])sash(u,3.686,.994,1.366,.079,{cols:2,rows:4});
 frame(-.524,-16.195,PI);
 for(let k of [-1,1])sash(k*1.329,.994,1.036,1.559,.011,{cols:2,rows:4});
 at()
}

function easternHouse(h){
 const {at,box,floor,sash}=h;
 const {block,door,stairs,column,rect,sideRoof,sideWindows,chimney}=kit(h,-438.346,24.512,PI+.318);
 block(.087,-14.711,12.898,3.719,4.278,0xd7d2c4);
 block(0,-2.353,13.252,12.552,7.973,0xd3cdc3);
 sideRoof(-2.353,7.973,3.077,13.252,12.552);
 for(let j=-2;j<=2;j++)for(let y of [1.464,4.979]){
  if(!j&&y<2)continue;
  const u=j*2.445;
  sash(u,y,1.13,1.959,-2.34,{shutter:0x333b36});
  if(j&&y<2){
   box(u,y-.314,-2.151,1.412,.198,.358,0x68746c);
   const [x,,z]=h.xyz(u,0,-2.095);
   h.plant(x,z,y-.069,.335,0x83a36b,5)
  }
 }
 door(0,-2.35,0x354444);
 box(0,.022,-1.151,3.591,.843,2.441,0xc9bcaa,'concrete',1.614);
 box(0,4.061,-.983,4.228,.272,2.948,ivory);
 box(0,4.316,-1.016,4.306,.128,3.041,slate);
 for(let s of [-1,1])column(s*1.576,-.211,4.099);
 rect(0,.077,3.61,2.441);
 stairs(0,.085);
 floor(0,.092,3.974,1.519,5.413,0xd3cabe,'concrete',1,3.226);
 chimney(5.856,-8.461,9.161,11.925);
 sideWindows(-6.628,6.628,-2.366,12.538,[1.505,5.022],3);
 at()
}

function twelve(h){
 const {at,xyz,box,wall,floor,quad,rake,roof,sash,boards,directory}=h;
 const a=PI+.366;
 const {frame,block,rect,column,stairs,door,handrail,sideWindows,chimney}=kit(h,-461.699,35.04,a);
 // The front component of the mapped footprint is a return porch,
 // substantially lower than the hip roof over the three main storeys.
 block(3.491,-16.201,7.982,3.167,5.082,0xd9d7cc,boards);
 block(1.218,-2.212,12.582,14.321,11.306,0xf1ebdb,boards);
 roof(1.218,-9.373,12.587,14.395,11.312,1.509,slate);
 box(1.218,11.113,-9.373,13.366,.208,15.075,ivory);
 for(let j=0;j<43;j++)box(-5.09+j*.297,10.871,-2.096,.165,.278,.376,ivory);
 for(let [u,ground] of [[-3.287,false],[-.152,true]]){
  for(let y of [1.478,4.973,8.408]){
   if(!ground&&y<2)continue;
   sash(u,y,1.321,2.036,-2.203,{shutter})
  }
 }
 door(-3.287,-2.211,0x294336);
 // Canted right-hand bay below the small pediment. The upper window
 // sits closer to the wall than the two lower sash.
 const bay=4.451,span=2.914;
 for(let j=0;j<2;j++){
  frame();
  const v=1.409+3.395*j;
  box(bay,v-.578,-1.761,span,3.412,1.083,ivory,boards,1.471);
  sash(bay,v,1.608,2.106,-1.193,{shutter});
  box(bay,v-.579,-1.657,span+.137,.15,1.274,ivory);
  for(let s of [-1,1]){
   const left=bay+s*span/2,right=bay+s*2.426;
   const p=(u,y,f)=>xyz(u,y,f);
   quad(p(left,v-.569,-1.223),p(right,v-.569,-2.196),p(right,v+2.831,-2.196),
    p(left,v+2.831,-1.223),0xebe6d8,boards,.951,2.292);
   frame((left+right)/2,-1.701,s*.789);
   sash(0,v,.926,2.106,.019,{cols:2,sill:false});
   frame()
  }
 }
 box(bay,7.579,-1.746,3.293,.245,1.451,ivory);
 sash(bay,8.266,1.639,2.259,-2.195,{shutter});
 const p=(u,y,f)=>xyz(bay+u,y,f);
 quad(p(-2.281,11.147,-1.812),p(2.281,11.147,-1.812),p(0,12.32,-1.812),p(0,12.32,-1.812),
  0xe9dfc9,boards,3.172,.857);
 for(let s of [-1,1]){
  const u=s*2.411;
  rake(bay+u,11.144,bay,12.452,-1.784,.187,ivory);
  quad(p(u,11.163,-1.73),p(0,12.463,-1.73),p(0,12.463,-5.4),p(u,11.163,-5.4),slate)
 }
 // Return the raised porch around the eastern corner.
 rect(-2.559,.014,9.965,2.367);
 rect(-6.221,-2.343,2.473,5.549);
 for(const [u,f,w,d] of [[-2.559,-1.146,9.969,2.326],[-6.286,-5.081,2.473,5.551]]){
  box(u,.081,f,w,.811,d,0xaaa597,boards,1.181);
  box(u,.822,f,w+.141,.104,d+.17,ivory);
  box(u,4.036,f,w+.177,.323,d+.174,ivory);
  box(u,4.33,f,w+.272,.132,d+.287,slate)
 }
 for(let u of [-7.344,-4.491,-2.117,.058,2.178])column(u,-.153,4.073);
 for(let f of [-2.361,-5.047,-7.599])column(-7.344,f,4.066);
 handrail(-7.315,-4.494,-.141);handrail(-2.071,2.135,-.141);
 stairs(-3.287,.089,2.117);
 floor(-3.287,.106,4.276,1.844,5.735,0xe2d5bf,'concrete',1.142,3.238);
 for(let [x,z] of [[-2.288,-11.961],[4.812,-8.868]])chimney(x,z,11.133,13.767);
 sideWindows(-5.072,7.509,-2.214,14.307,[1.45,4.929,8.342],4);
 const pos=xyz(-3.287,.14,-1.978);
 directory.push({name:'12 Stockton Street',address:'12 Stockton St',x:pos[0],z:pos[2],
  nx:sin(a),nz:cos(a),width:13.022,view:[-468.86,21.683,-2.718,.214]});
 at()
}

function sixteen(h){
 const {at,box,floor,sash,rake,quad,xyz}=h;
 const {block,rect,sideRoof,column,stairs,door,chimney,sideWindows}=kit(h,-485.051,43.152,PI+.373);
 block(-3.927,-13.814,5.193,6.547,7.138,stucco);
 block(0,-.017,12.738,13.864,7.794,stucco);
 sideRoof(0,7.793,3.647,12.74,13.824);
 for(let j of [-1,0,1]){
  sash(j*3.996,4.763,1.431,2.183,.018);
  if(j)sash(j*3.996,1.503,1.431,2.172,.018)
 }
 door(0,0,0x793c35);
 rect(0,1.944,3.58,1.985);
 box(0,.109,.938,3.574,.781,1.966,step);
 box(0,3.914,.87,3.857,.246,2.164,ivory);
 for(let s of [-1,1]){
  column(s*1.477,1.527,3.948);
  chimney(s*5.696,-6.087,8.983,12.603);
  const p=(u,y,f)=>xyz(u,y,f);
  quad(p(s*2.017,4.127,2.121),p(0,4.766,2.121),p(0,4.766,-.169),p(s*2.017,4.127,-.169),slate);
  rake(s*2.017,4.127,0,4.766,2.164,.136,ivory)
 }
 const t=xyz(0,4.761,2.093);
 quad(xyz(-2,4.116,2.093),xyz(2,4.116,2.093),t,t,ivory);
 stairs(0,1.935,2.094);
 floor(0,.089,4.438,1.908,2.568,0xd2c9b9,'concrete',1,1.517);
 sideWindows(-6.369,6.369,-.009,13.875,[1.46,4.78],4);
 at()
}

function paving(h){
 const {at,xyz,quad,floor,box,wall,solids}=h;
 const road=[[-444.03,11.12],[-449.06,13.66],[-491.42,31.14],[-566.35,56.7]];
 const stone=[0xb3babe,0xb1b0ae,0xafb2b5,0xa3abaf,0xb6b7b8,0xb8bdbb];
 // Bluestone flags on the return past the church drive. Inset from
 // today's grass strip, clear of the crossing and the southern curb.
 for(let j=1;j<road.length;j++){
  const [x,z]=road[j-1],[u,v]=road[j],dx=u-x,dz=v-z,d=hypot(dx,dz);
  const along=(s,k)=>[x+dx*s/d+dz*k/d,.162,z+dz*s/d-dx*k/d];
  for(let row=0;row<2;row++){
   const f=6.232+row*.792;
   let s=(j===1?2.374+row*.224:.079);
   const end=j===3?46.782:d-(j===1?.258:.117);
   for(let i=0;s<end;i++){
    const t=Math.min(end,s+1.236+.339*sin(i*3.737+row*.967));
    if(t>s+.022)quad(along(s,f),along(t-.012,f),along(t-.012,f+.778),along(s,f+.778),
      stone[(i+3*row)%stone.length],'concrete',(t-s)*.627,.495);
    s=t
   }
  }
 }
 // Front edge of the church property interrupted by the gravel gates.
 for(const [a,b] of [[[-493.333,41.842],[-495.196,42.398]],
   [[-497.353,42.991],[-531.746,54.912]],[[-534.756,55.912],[-552.712,62.145]]]){
  const d=hypot(a[0]-b[0],a[1]-b[1]);
  at((a[0]+b[0])/2,(a[1]+b[1])/2,-atan2(b[1]-a[1],b[0]-a[0]));
  const n=Math.ceil(d/2.483);
  for(let k=0;k<=n;k++){
   const u=-d/2+k*d/n;
   box(u,.083,0,.103,1.271,.102,iron);
   box(u,1.321,0,.147,.103,.15,iron);
   if(k===n)continue;
   for(let j=1;j<15;j++)wall(u+d*j/(15*n),.173,0,.034,1.069,iron);
   const p=xyz(u,.144,0),q=xyz(u+d/n,.144,0);
   solids.push([Math.min(p[0],q[0])-.046,Math.min(p[2],q[2])-.046,
    Math.max(p[0],q[0])+.046,Math.max(p[2],q[2])+.046])
  }
  for(let y of [.217,.995,1.188])box(0,y,0,d,.048,.069,iron)
 }
 // Gravel drive between the 3-storey house and the gray stucco one.
 at(-470.682,38.482,.367);
 floor(0,.045,6.076,4.303,25.686,0xc9c1ad,'concrete',2.811,13.347);
 at()
}

export function stocktonHouses(h){
 bayardHead(h);easternHouse(h);twelve(h);sixteen(h);paving(h);h.at()
}
