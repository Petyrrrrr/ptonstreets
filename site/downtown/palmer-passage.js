// A public passage links the central Palmer Square crosswalk, the
// service lane and the garage. The eastern axis stays on the calibrated
// Palmer Square paving. See evidence/west-returns.md for the offset.
const {PI,cos,sin}=Math;
const brick=0xe5b899,cream=0xeaddc9,stone=0xb4aa97,iron=0x282b29,
 bronze=0xaa8c4d,ivory=0xf9f3eb;
const east=-116.55,west=-113.55;

// The poster cases are visible from John Street Alley. Their artwork
// is a new drawing of this passage. The small printed copy is unknown.
function notices({canvas}){
 return canvas('Chambers passage notices',512,384,c=>{
  const ink='#283b39',paper='#eee4cb',blue='#537479',rust='#a4553d';
  const rect=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)};
  const label=(x,y,size,str,tone)=>{
   c.font='bold '+size+'px Georgia';c.fillStyle=tone;
   c.textAlign='center';c.fillText(str,x,y,225)
  };
  const arch=(x,y,r,height,col)=>{
   c.fillStyle=col;c.beginPath();c.moveTo(x-r,y+height);c.lineTo(x-r,y);
   c.arc(x,y,r,PI,2*PI);c.lineTo(x+r,y+height);c.closePath();c.fill()
  };
  rect(0,0,512,384,paper);
  rect(12,12,232,267,rust);
  rect(268,12,232,267,blue);
  // Westbound poster, a pair of nested brick arches and pale sky.
  arch(128,148,89,131,paper);
  arch(128,148,81,131,ink);
  arch(128,181,56,98,rust);
  arch(128,181,45,98,paper);
  arch(128,181,42,98,blue);
  for(let k of [-1,1]){
   const u=128+k*102;
   rect(u-2,64,4,116,ink);
   rect(u-8,174,16,27,paper);
   rect(u-10,173,20,4,ink);
   rect(u-10,200,20,4,ink);
   rect(128+k*26-3,229,6,50,ink)
  }
  // A stylized plan of the connection across John Street Alley.
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
   const x=277+i*55,y=j?173:37;
   rect(x,y,43,85,i%2?'#d5c19c':'#caa486');
   for(let k of [-1,0,1])rect(x+8,y+37+k*21,27,12,j?ink:rust)
  }
  rect(273,142,203,11,paper);
  for(let x of [321,376,431]){
   c.fillStyle=ink;c.beginPath();c.arc(x,148,9,0,2*PI);c.fill();
   c.fillStyle=paper;c.beginPath();c.arc(x,148,5,0,2*PI);c.fill()
  }
  c.fillStyle=paper;c.beginPath();c.moveTo(460,132);c.lineTo(490,147);
  c.lineTo(460,163);c.fill();
  label(128,324,31,'CHAMBERS',ink);label(128,360,32,'W A L K',ink);
  label(384,324,32,'PALMER',ink);label(384,360,33,'SQUARE',ink)
 })
}

function portal(h,dir,x,z,d){
 const {at,xyz,wall,floor,box,pole,quad,solids,sash,mark,trunks,plant,shadow}=h;
 const square=dir<0,r=1.832,rise=.729,spring=2.374;
 const width=square?8.871:8.739,face=width/2,pier=face-r;
 const skin=square?0xd5a079:0xefc4a6;
 at(x,z,dir*PI/2);
 // The segmental head uses a shallow ellipse over straight piers. Keep
 // the intrados open all the way through both approaches.
 for(const k of [-1,1]){
  const u=k*(r+pier/2);
  box(u,.053,-d/2,pier,3.989,d,skin,'redbrick',2.192);
  box(u,.134,.031,pier,.387,.084,stone);
  // Cast-stone impost springblocks flanking the segmental arch.
  box(k*(r+.16),spring-.08,.045,.36,.15,.14,stone);
  const x2=x-dir*d;
  solids.push([Math.min(x,x2),z+(k<0?-face:r),Math.max(x,x2),z+(k<0?-r:face)])
 }
 box(0,spring+rise,-d/2,2*r,4.042-spring-rise,d,skin,'redbrick',2.192);
 const p=(a,b,f)=>xyz(cos(a)*(r+b),spring+sin(a)*(rise+b),f);
 for(let j=0;j<28;j++){
  const a=PI*j/28,b=PI*(j+1)/28;
  const hi=(t,f)=>xyz(cos(t)*r,spring+rise,f);
  // The face, rear, soffit and a course of radial soldier bricks with stone crown keystone.
  for(const f of [0,-d])quad(p(a,0,f),p(b,0,f),hi(b,f),hi(a,f),skin,'redbrick',
    (cos(a)-cos(b))*.83,.327);
  quad(p(a,0,.014),p(a,0,-d),p(b,0,-d),p(b,0,.014),0x92745c,'brickwork',d/2.132,.069);
  const key=j===13||j===14;
  quad(p(a,0,.037),p(a,key?.295:.247,.037),p(b,key?.295:.247,.037),p(b,0,.037),key?0xd8cfbe:(j%2?0xaf7154:0xb67d5f));
  quad(p(a,0,.042),p(a,.247,.042),p(a+.005,.247,.042),p(a+.005,0,.042),stone)
 }
 box(0,3.844,.076,width+.072,.176,.259,cream);
 box(0,4.018,.033,width+.102,.076,.227,stone);
 // Pale stone paving with dark joints at the thresholds.
 floor(0,.156,-d/2,2*r,d+.118,0xdad0bd,'concrete',1.71,d/1.566);
 for(let j=-2;j<=2;j++)floor(j*.738,.159,-d/2,.012,d+.107,0x847f75);
 for(let j=0;j<4;j++)floor(0,.16,-d*(j+.5)/4,2*r,.013,0x887d6c);
 // Dim lamps hang above the walking line.
 box(0,2.972,-d*.44,.381,.091,.389,iron);
 box(0,2.916,-d*.44,.289,.074,.297,0xffdda9);
 if(square){
  box(0,4.042,-d/2,width,3.034,d,0xf1e9dd,'stucco',2.318);
  for(let i=-1;i<=1;i++)sash(i*2.724,4.672,1.017,1.714,.019,{cols:2,rows:4,col:ivory});
  // The white service door is beside the arch, outside the passage.
  // The narrow service strip meets the front edge of both piers.
  floor(0,.142,.414,width+.12,.909,0xcdbfac,'concrete',4.964,.579);
  floor(3.143,.16,.242,1.374,.458,stone,'concrete',.913,.32);
  box(3.143,2.50,.06,1.44,.15,.16,stone);
  box(3.143,.154,.029,1.252,2.348,.134,cream);
  wall(3.143,.239,.109,1.089,2.117,ivory);
  // Recessed lower panel, stainless kickplate, divided lite glazing and lever hardware.
  box(3.143,.239,.116,1.02,.21,.025,0x9fa39f);
  box(3.143,.52,.118,.82,.64,.026,0xe5dfd0);
  wall(3.143,.56,.135,.72,.56,ivory);
  box(3.143,1.29,.115,.90,1.02,.032,cream);
  wall(3.143,1.324,.134,.82,.94,0x667478,'glazing');
  wall(3.143,1.324,.142,.82,.94,0x9fb8c0,'west pane');
  box(3.143,1.79,.143,.84,.032,.024,ivory);
  box(3.143,1.324,.143,.032,.95,.024,ivory);
  box(2.74,1.05,.152,.068,.24,.045,bronze);
  box(2.79,1.12,.175,.14,.032,.038,bronze);
  box(2.74,1.21,.155,.048,.048,.038,bronze);
  for(const s of [-1,1]){
   const u=s*.769;
   for(const [y,radius,hgt,c] of [[.145,.127,.097,iron],[.234,.083,.851,iron],
      [.883,.087,.117,ivory],[1.079,.104,.078,iron],[1.154,.091,.062,bronze]]){
    pole(u,y,.531,radius,hgt,c,radius,8)
   }
   pole(u,1.212,.531,.091,.026,bronze,.002,8);
   const a=xyz(u,.145,.531);
   trunks.push([a[0],a[2],.1]);
   shadow(u,.157,.531,.716,.623);
   const pot=s*2.263;
   pole(pot,.153,.492,.281,.569,0x383932,.396,10);
   pole(pot,.671,.492,.419,.076,0x4a4941,.425,10);
   pole(pot,.742,.492,.421,.012,0x513f31,.002,10);
   const b=xyz(pot,.154,.492);
   trunks.push([b[0],b[2],.358]);plant(b[0],b[2],.994,.528,0x819358,9)
  }
 }else{
  box(0,4.046,-d/2,width,3.827,d,skin,'brickwork',2.239);
  for(let i=-1;i<=1;i++){
   const u=2.709*i;
   sash(u,4.741,1.703,2.013,.024,{cols:3,rows:4,col:cream});
   box(u,6.821,.054,2.072,.109,.221,stone)
  }
  box(0,7.689,.045,width+.156,.234,.287,cream);
  const posters=notices(h);
  for(let i of [-1,1]){
   const u=3.034*i;
   box(u,.885,.117,1.299,1.918,.239,iron);
   const p=(dx,y)=>xyz(u+dx,y,.253);
   const l=i<0?.002:.502,r=l+.496;
   quad(p(-.568,.973),p(.568,.973),p(.568,2.699),p(-.568,2.699),ivory,posters,1,1,
    1,[l,0,r,0,r,1,l,1]);
   wall(u,.973,.258,1.136,1.726,0x9fb8c0,'west pane');
   box(u,.87,.165,1.34,.06,.28,0x3a3c39);
   for(let s of [-1,1]){
    box(u+s*.486,2.709,.151,.117,.106,.189,0x454742);
    wall(u+s*.608,1.765,.244,.033,.106,bronze)
   }
  }
  box(0,3.344,.125,2.44,.454,.12,iron);
  box(0,3.368,.154,2.336,.404,.095,0xffcf35);
  mark('pay',0,3.399,.212,2.179,.339,0x2e2d2b)
 }
 at()
}

function lights({at,box}){
 at();
 for(const x of [-164.615,-160.837,-156.315]){
  box(x,3.848,east,.46,.088,.382,iron);
  box(x,3.784,east,.361,.073,.264,0xffe3ac)
 }
}

// Join only the public centerline and the paving under the marked
// portals. The service doors, topiary tubs and closed bays stay outside.
function access(h){
 const {at,box,quad,walks,floor}=h;
 at();
 walks.push([-171.019,east-1.258,-154.379,east+1.258]);
 floor(-170.416,.154,east,1.711,4.362,0xd4ccbc,'concrete',1.09,2.844);
 const v=(x,y,z)=>[x,y,z];
 quad(v(-171.406,.024,east-1.269),v(-171.406,.024,east+1.269),
      v(-171.249,.154,east+1.269),v(-171.249,.154,east-1.269),0xd1c7b2,'concrete',.097,1.697);
 walks.push([-179.849,west-1.172,-175.046,west+1.172]);
 floor(-177.152,.153,west,4.227,3.961,0xe2d9cb,'concrete',2.719,2.591);
 // Extend the bedding beneath the flagstones to both wall bases.
 // Without this, grass shows through at the bend and the covered join.
 floor(-217.113,.144,-115.078,40.941,8.213,0xcdc5b5,'concrete',24.917,4.889);
 floor(-188.118,.146,-114.009,20.273,6.599,0xd3c8b8,'concrete',12.394,4.109);
 // At the far end of the deck the mapped path bears slightly north.
 // Keep the two-metre strip between the garage wings on continuous paving.
 const line=x=>west+(x+178.703)*.078;
 const start=-178.703,end=-197.427;
 const m=18;
 for(let j=0;j<m;j++){
  const a=start+(end-start)*j/m,b=start+(end-start)*(j+1)/m;
  const z=line((a+b)/2);
  walks.push([b,z-1.015,a,z+1.015]);
  const p=(x,t)=>[x,.161,line(x)+t];
  quad(p(a,-1.688),p(a,1.688),p(b,1.688),p(b,-1.688),0xd8cdbb,'concrete',2.137,.701);
  const jnt=(x,t)=>[x,.164,line(x)+t];
  quad(jnt(a,-1.689),jnt(a,1.689),jnt(a-.014,1.689),jnt(a-.014,-1.689),0x938775);
  if(j%4===0){
   box(a,3.083,line(a),.397,.141,.486,iron);
   box(a,3.037,line(a),.311,.062,.372,0xffefc8)
  }
 }
 // Daylight between the garage and the low brick shop. The pavement
 // fans out toward the marked crossing at Chambers Street.
 walks.push([-237.156,-116.074,-197.409,-113.89]);
 walks.push([-236.965,-117.116,-216.938,-113.465]);
 floor(-217.251,.154,-115.207,39.972,2.692,0xd8cdbb,'concrete',24.531,1.781);
 floor(-226.948,.152,-115.272,20.414,3.852,0xe2d9cf,'concrete',13.065,2.454);
 for(let j=0;j<24;j++)floor(-236.327+1.657*j,.158,-115.207,.018,2.602,0x9f9484);
 for(const [x,y,z] of [[-220.463,7.242,-117.453],[-213.816,8.511,-113.169],[-208.548,7.731,-116.628]]){
  h.tree(x,z,y,.729)
 }
 at();
 for(let j=0;j<17;j++){
  const x=-224.81+j*1.309;
  h.plant(x,-118.085+(x+227)*.065,.562,.656,0x729054,6)
 }
 at()
}

// The return of the low shop changes to the taller garage. Keep the
// long, blind walls legible at eye level with a low stone course,
// a narrow shadow under the coping and soft light under the bridge.
function returns(h){
 const {at,xyz,wall,box}=h;
 const north=[[-228.916,-118.82],[-178.937,-115.539]];
 const south=[[-179.064,-111.122],[-205.163,-111.296]];
 const shop=[[-205.576,-112.383],[-233.674,-112.383]];
 for(let [p,q,n,top] of [[...north,12,7.728],[...south,6,7.728],[...shop,7,4.799]]){
  const dx=q[0]-p[0],dz=q[1]-p[1],w=Math.hypot(dx,dz);
  at((p[0]+q[0])/2,(p[1]+q[1])/2,-Math.atan2(dz,dx));
  box(0,.127,.036,w,.397,.096,0xb2a797,'masonry',1.811);
  box(0,.507,.061,w,.083,.149,stone);
  box(0,top-.308,.064,w,.166,.221,0xe1d7c6);
  box(0,top-.114,.083,w,.127,.283,0x656560);
  for(let j=0;j<n;j++){
   const u=w*((j+.5)/n-.5);
   const [x]=xyz(u,0,0),covered=x> -197.547&&top>6;
   // Drain covers and shallow brick piers stop short of the walk.
   const t=covered?3.21:top-.305;
   if(!covered&&j%3===1){
    box(u,.171,.093,.093,t-.178,.138,0x4c4b42);
    for(let y of [.722,2.916])wall(u,y,.176,.167,.073,iron);
    box(u,.174,.143,.122,.219,.269,iron)
   }else if(covered){
    box(u,.533,.048,.354,t-.564,.153,0xc3ac95,'brickwork',2.184);
    box(u,2.963,.083,.421,.139,.231,stone)
   }
   for(let k=0;k<3;k++)wall(u+(k-1)*w/(3*n),.159,.092,.016,.342,0x8f8473)
  }
  if(top>6){
   box(0,3.113,.062,w,.141,.166,0xb6aba1);
   for(let j=0;j<n;j++)wall(w*(j/n-.5),3.356,.021,.03,4.023,0x967c64)
  }
 }
 // The bridge now reaches the wall along its full skew. Wrap its
 // visible western edge with the same coping as the two flanks.
 const a=[-197.41,-116.808],b=[-197.632,-111.211];
 const d=Math.hypot(b[0]-a[0],b[1]-a[1]);
 at((a[0]+b[0])/2,(a[1]+b[1])/2,-Math.atan2(b[1]-a[1],b[0]-a[0]));
 for(let [y,t,f,col] of [[3.207,.289,.228,stone],[3.488,.104,.15,cream],
   [7.407,.145,.217,cream],[7.616,.133,.274,iron]])box(0,y,.068,d,t,f,col);
 for(let s of [-1,1]){
  const u=s*(d/2-.244);
  box(u,3.561,.084,.338,3.852,.149,0xc3ab95,'brickwork',2.186);
  box(u,7.19,.107,.441,.214,.218,stone)
 }
 // Beneath the garage the ceiling descends to about three metres.
 // These narrow fixtures indicate the change without a blind panel.
 at();
 for(let j=0;j<4;j++){
  const x=-181.228-j*4.191,z=-115.539+(x+178.937)*.06564;
  box(x,2.587,z+.129,.668,.282,.187,iron);
  box(x,2.615,z+.237,.589,.146,.043,0xffe0b2)
 }
}

function chambersMouth(h){
 const {at,xyz,quad,box,wall,pole,floor,solids,lantern,mark,sash,rake,shadow}=h;
 // Exit canopy and payment machine at the outer end of the footpath.
 const cx=-231.582,z=-121.599;
 at(cx,z,-PI/2);
 box(0,.067,-1.403,5.619,7.684,2.864,0xe9b899,'redbrick',2.157);
 solids.push([cx-.042,z-2.811,cx+2.849,z+2.811]);
 box(0,7.579,.025,5.726,.247,.341,cream);
 for(let j of [-1,1])sash(j*1.251,4.507,1.21,2.014,.113,{cols:2,rows:4});
 wall(.022,.164,.046,3.723,2.966,0x514940,'lite');
 box(.022,3.002,.321,4.199,.203,.784,iron);
 const a=xyz(-2.124,3.051,1.509),b=xyz(2.124,3.051,1.509);
 quad(a,b,xyz(2.124,3.747,.088),xyz(-2.124,3.747,.088),iron);
 wall(0,2.736,1.509,4.248,.334,iron);
 box(-.272,2.307,1.491,2.443,.417,.066,0xf8ce34);
 mark('pay',-.272,2.359,1.539,2.324,.312,iron);
 for(const s of [-1,1]){
  box(s*1.339,.143,.517,.706,1.789,.826,0x6c6e68);
  box(s*1.339,1.89,.535,.74,.11,.88,0xf8ce34);
  wall(s*1.339,1.022,.942,.542,.637,iron);
  wall(s*1.339,1.275,.951,.314,.241,0x95b1a4);
  box(s*1.339,1.08,.948,.22,.14,.025,0xc2c6c4);
  box(s*1.339+.16,1.12,.951,.09,.04,.028,0x36443e);
  box(s*1.339-.14,.92,.948,.16,.07,.025,0x222524)
 }
 shadow(0,.164,1.026,5.42,2.183);
 at();
 floor(-233.688,.149,-120.46,6.598,7.607,0xeee1cc,'concrete',4.191,4.91);
 h.walks.push([-237.003,-123.928,-233.413,-116.71]);

 // Side-by-side car lanes sit in a separate red gable. They are for
 // orientation, with a physical boundary inside the recessed entrance.
 const g=-233.131,v=-129.828;
 at(g,v,-PI/2);
 box(0,3.616,-.756,10.976,2.328,1.661,brick,'redbrick',2.148);
 box(0,5.772,.104,11.204,.231,.39,cream);
 wall(0,.028,-1.074,10.517,3.746,0x272828);
 box(0,3.34,-.65,9.6,.07,.24,0xffe8ba);
 box(0,3.485,-.026,10.756,.264,1.739,stone);
 for(const k of [-1,0,1]){
  const u=k*4.941,w=k?1.076:.693;
  box(u,.053,-.827,w,3.576,1.774,brick,'redbrick',2.294);
  box(u,.09,-.006,w+.057,.534,.261,stone);
  if(k)lantern(u,2.467)
 }
 for(const s of [-1,1]){
  const u=s*2.367;
  box(u,3.047,-.367,3.711,.154,.19,0xffce47);
  for(let st=-3;st<=3;st++)wall(u+st*.48,3.05,-.266,.16,.145,iron);
  box(u,.908,-.226,3.671,.116,.093,ivory);
  box(u+s*1.738,.077,-.366,.364,1.108,.481,0x5f6864);
  for(let j=-3;j<=3;j++)wall(u+j*.454,.909,-.158,.214,.112,0xa43f39)
 }
 const p=(u,y,f)=>xyz(u,y,f);
 quad(p(-5.503,5.958,.08),p(5.503,5.958,.08),p(0,9.432,.08),p(0,9.432,.08),
  brick,'redbrick',4.631,1.494);
 for(const k of [-1,1]){
  const u=k*5.862;
  quad(p(u,5.858,.336),p(0,9.605,.336),p(0,9.605,-3.91),p(u,5.858,-3.91),0x58625d);
  rake(u,5.858,0,9.605,.354,.194,cream)
 }
 sash(0,6.296,2.81,1.723,.026,{cols:3,rows:3});
 box(0,4.047,.143,9.294,.978,.184,0x315140);
 mark('garage',0,4.224,.256,8.945,.613);
 // Green parking blade visible on approach from Nassau.
 box(4.872,4.636,1.058,.093,.113,2.256,iron);
 for(const s of [-1,1]){
  at(g-1.597,v+4.872,s<0?PI:0);
  box(0,3.288,.022,1.046,1.247,.079,0x26604b);
  wall(0,3.365,.072,.891,1.105,0x297054);
  mark('parking',0,3.459,.088,.879,.838)
 }
 at();
 floor(-234.421,.044,v,6.281,11.419,0x9c9485,'asphalt',2.418,4.231);
 solids.push([g-.172,v-5.428,g+1.581,v+5.428])
}

export function palmerPassage(h){
 portal(h,-1,-170.084,east,2.627);
 portal(h,1,-177.477,west,1.963);
 lights(h);
 access(h);
 returns(h);
 chambersMouth(h);
 h.at()
}
