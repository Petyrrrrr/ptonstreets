// Green and Palmer Square South. Local July 2024 captures F1449, F1456,
// F1465, B1466, B1483, R1499, B1506, R1508. Dimensions inferred in metres.
export function greenSouth({at,xyz,quad,wall,floor,box,pole,bay,canvas,shadow,roof,tree,plant,lamp,models,solids,trunks}){
 const iron=0x272d2a, limestone=0xe1d9c7, bronze=0x58665a;
 const {sin,cos,PI}=Math;
 // Old post office. The stepped brick section, foundation and basement
 // lights sit in front of the taller hipped block.
 at();
 roof(-82.52,-84.92,21.14,19.95,7.78,2.61,0x817f72);
 at(-82.52,-74.95);
 box(0,.13,.203,20.64,5.18,.423,0xe9d9bf,'brickwork',2.07);
 box(0,.14,.39,20.92,.913,.282,0xaaa699,'stucco',1.4);
 box(0,1.025,.414,20.99,.087,.348,limestone);
 for(let [y,d,h] of [[5.22,.645,.189],[7.087,.173,.102],[7.4,.304,.205],[7.62,.407,.116]])box(0,y,d*.46,21.27,h,d,limestone);
 for(let j=-27;j<=27;j++)box(j*.38,7.198,.128,.123,.224,.214,limestone);
 for(let side of [-1,1]){
  for(let j=0;j<5;j++)box(10.377*side,5.426+.328*j,.079,j%2?.529:.397,.312,.159,limestone);
  box(side*9.496,5.342,.137,.131,1.867,.135,0x79736a);
 }
 for(let j=0;j<6;j++){
  const x=-90.47+3.175*j;
  at(x,-74.528);
  bay(0,1.49,1.129,2.388);
  for(let i=-2;i<=2;i++){
   let a=i*.28,b=i*.343;
   quad(xyz(a-.14,4.066,.072),xyz(a+.14,4.066,.072),xyz(b+.1715,4.37,.072),xyz(b-.1715,4.37,.072),i?0xcbb18b:limestone)
  }
  box(0,6.39,-.326,.386,.471,.214,limestone);
  wall(0,.206,.117,.949,.42,0x3c3f39,'lite');
  for(let k=-1;k<2;k++)box(k*.234,.203,.136,.036,.43,.031,iron);
 }
 // Iron basement guard in B1506. Keep the parallel path clear.
 at();
 for(const [l,r] of [[-91.95,-86.2],[-84.55,-81.23],[-77.32,-72.86]]){
  box((l+r)/2,.147,-73.787,r-l,.197,.143,0xb4aea0);
  floor((l+r)/2,.182,-74.086,r-l,.537,0x55473b);
  for(let k=l+.29;k<r;k+=.505)plant(k,-74.104,.531,.4,0x93a174,7);
  solids.push([l,-74.96,r,-73.88])
 }
 for(let side of [-1,1]){
  at(-79.18+1.245*side,-74.022,PI/2);
  for(let i=-4;i<=4;i++)pole(.142*i,.16,0,.014,1.08,iron,.014,4);
  box(0,1.218,0,1.28,.049,.054,iron);
  for(let k of [-.594,.594])pole(k,.17,0,.037,1.127,iron)
 }
 at();
 for(let i=0;i<4;i++)box(-79.18,.147+.067*i,-74.319+i*.219,2.49,.068,.22,0xb3ad9e);
 solids.push([-80.52,-74.95,-77.85,-73.51]);
 // Cloth on the roof staff, alternating red and ivory stripes across folds.
 pole(-92.68,7.41,-75.136,.047,3.737,limestone,.032);
 for(let j=0;j<13;j++)for(let i=0;i<14;i++){
  const p=(a,b)=>[-92.69+a*.133,11.084-b*.081-.016*a+.034*sin(a*.647),-75.136+.14*sin(a*.835)];
  quad(p(i,j+1),p(i+1,j+1),p(i+1,j),p(i,j),j<7&&i<6?0x394258:j%2?0xf6eee1:0xa44f4b)
 }
 // Wrought iron hoops in front of the Green hedging. Leave openings at
 // both ends and across from the monument.
 for(const side of [-1,1]){
  const x=side<0?-116.098:-100.077;
  for(const [a,n] of [[-52.52,39],[-31.841,23]]){
   at(x,a,-PI/2);
   for(let offset of [.253,.597])box(n*.195,offset,0,n*.39,.021,.025,iron);
   for(let i=0;i<=n;i++){
    const u=i*.39;
    box(u,.149,0,.017,.511,.017,iron);
    if(i%6===0){
     box(u,.14,0,.049,.743,.051,iron);
     pole(u,.866,0,.055,.095,iron,.008,4)
    }
    if(i<n)for(let j=0;j<6;j++){
     const p=(k,r)=>xyz(u+.195-r*cos(k*PI/6),.655+r*sin(k*PI/6),.006);
     quad(p(j,.187),p(j,.204),p(j+1,.204),p(j+1,.187),iron)
    }
   }
  }
 }
 // Low bronze reclining tiger on a raised limestone plinth (B1466).
 at(-108.0875,-34.467,PI*.565);
 for(let [y,w,h,d,c] of [[.154,3.15,.124,1.584,0x9f9c8c],[.278,2.944,.147,1.38,0xb2ac99],[.425,2.78,1.185,1.207,0xbeb69e],[1.61,2.984,.169,1.391,0xd6ccb5],[1.778,2.755,.091,1.194,bronze]])box(0,y,0,w,h,d,c,'stucco',1.29);
 solids.push([-109.179,-36.111,-107.015,-32.818]);
 // Sculpt in the plinth's local coordinates.
 function oval(x,y,z,w,h,d,c=bronze){
  const p=(i,j)=>{const t=i*PI/5,v=(j-3)*PI/6;return xyz(x+w*cos(t)*cos(v),y+h*sin(v),z+d*sin(t)*cos(v))};
  for(let j=0;j<6;j++)for(let i=0;i<10;i++)quad(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j),c)
 }
 oval(.142,2.127,0,.882,.334,.368);oval(.707,2.093,.091,.479,.327,.337);oval(-.553,2.224,0,.384,.478,.343);
 oval(-.729,2.591,.073,.301,.298,.296);
 oval(-.984,2.538,.18,.134,.124,.151,0x687768);
 oval(-1.083,2.575,.206,.062,.053,.074,0x384638);
 for(let side of [-1,1]){
  oval(-.642,2.795,.073+side*.226,.092,.123,.061);
  oval(-.801,1.952,side*.245,.449,.124,.125);
  oval(-1.164,1.91,side*.246,.149,.107,.136,0x798476);
  oval(.567,2.039,side*.293,.346,.224,.172)
 }
 for(let i=0;i<9;i++)oval(.936-i*.092,1.929,.454+.039*sin(i*.72),.099,.063,.058);
 at();
 // Hanging basket planting and tree pits recurring on both curbs.
 function basket(x,z){
  at();pole(x,2.582,z,.183,.232,iron,.395,12);
  plant(x,z,2.874,.428,0xb4c98c,14);
  for(let j=0;j<24;j++){
   const a=j*2.4,dx=cos(a),dz=sin(a),y=2.757+.131*cos(4*a);
   if(j%3===0)plant(x+.333*dx,z+.333*dz,y-.066,.153,0xc3cf94,4);
   at(x+.397*dx,z+.397*dz,a);
   pole(0,y,0,.056,.091,[0xe9cecf,0xfff8ea,0xc85b70][j%3],.033,5)
  }
  at()
 }
 for(let [x,z] of [[-96.57,-71.056],[-83.682,-71.074],[-73.15,-71.06]])lamp(x,z);
 for(let p of [[-96.57,-71.056],[-83.682,-71.074],[-73.15,-71.06],[-100.75,-46],[-100.75,-25],[-59.03,-70.88],[-88.6,-61.82]])basket(...p);
 for(let [x,z,h] of [[-84.38,-61.71,0],[-78.28,-61.71,0],[-87.84,-71.343,6.695],[-80.52,-71.343,7.12],[-75.84,-71.343,8.13]]){
  floor(x,.153,z,2.534,1.113,0x513e32,'grass',1.4,.91);
  if(h)tree(x,z,h,.742);
 }
 // Concrete scoring and inset storm grates on both sides of the street.
 at();
 for(let i=0;i<17;i++){
  floor(-91.49,.148,-21.97-2.231*i,1.947,.012,0xb0a899);
  floor(-127.3,.148,-21.97-2.231*i,4.18,.012,0xb0a899)
 }
 for(let j=0;j<17;j++)for(let [z,d] of [[-72.732,4.339],[-60.695,3.468]]){
  floor(-92.306+1.925*j,.148,z,.016,d,0xb0a899)
 }
 for(let [x,z,s] of [[-93.247,-70.55,1],[-76.02,-62.45,-1],[-88.434,-62.45,-1]]){
  box(x,.037,z+s*.013,1.097,.093,.036,iron);
  box(x,.009,z+s*.239,.962,.014,.421,0x615a50);
  for(let j=-7;j<=7;j++)floor(x+.058*j,.025,z+s*.239,.032,.334,0x2e302e)
 }
 // Stencilled second set of turn arrows on approach to the tee. In the
 // frames worn white stripes border each side of the paver crossing.
 const stripe=canvas('Green worn paint',512,40,(g,w,h)=>{
  g.fillStyle='#ece6cc';g.fillRect(0,0,w,h);
  for(let i=0;i<1200;i++)g.clearRect(i*179.23%w,i*2.812%h,1.2+sin(i),1.6+cos(i))
 },'leaf');

 floor(-96.973,.024,-49.861,.069,11.933,0xa19e90,stripe,1,5);
 for(let j of [-1,1]){
  const x=-96.973+1.084*j;
  floor(x,.025,-43.651,.288,1.58,0xc1bdb4,stripe,1,3);
  for(let i=0;i<8;i++){
   const p=(i,r)=>[x+j*.772*(.854-r*cos(i*PI/16)),.026,-44.441-r*sin(i*PI/16)];
   quad(p(i,.733),p(i,.98),p(i+1,.98),p(i+1,.733),0xd9d6cc,stripe)
  }
  const point=[x+1.138*j,.026,-45.284];
  quad(point,[x+.57*j,.026,-44.725],[x+.57*j,.026,-45.841],point,0xd9d6cc,stripe)
 }
 const noParking=['NO','PARKING','ANY TIME'];
 function plate(x,z,y,w,h,text,angle=0){
  const key=canvas('Green '+text,256,Math.round(256*h/w),(g,n,d)=>{
   const c='#262925',paper='#faf8e9';
   g.fillStyle=paper;g.fillRect(0,0,n,d);g.strokeStyle=c;
   g.fillStyle=c;g.textBaseline='middle';g.textAlign='center';g.lineWidth=4;
   if(text==='yield'){
    g.clearRect(0,0,n,d);
    for(let margin of [1,8,40]){
     g.fillStyle=margin===8?'#a42f22':paper;g.beginPath();
     g.moveTo(margin*1.7,margin);g.lineTo(n-margin*1.7,margin);g.lineTo(n/2,d-2*margin);g.fill()
    }
    g.fillStyle='#852115';g.font='bold 24px Arial';g.fillText('YIELD',n/2,65);return
   }
   if(text==='one way'){
    g.fillRect(3,3,n-6,d-6);g.fillStyle=paper;g.fillRect(14,23,170,d-46);g.beginPath();
    g.moveTo(168,8);g.lineTo(244,d*.5);g.lineTo(168,d-8);g.fill();
    g.font='bold 35px Arial';g.fillStyle=c;g.fillText('ONE WAY',96,d*.52,136);return
   }
   if(text==='truck'){
    g.strokeRect(6,6,244,244);g.fillRect(108,84,96,58);g.fillRect(58,108,47,34);
    for(let a of [79,175]){g.beginPath();g.arc(a,148,13,0,2*PI);g.fill()}
    g.strokeStyle='#a32d21';g.lineWidth=19;g.beginPath();g.arc(128,128,101,0,2*PI);g.moveTo(56,56);g.lineTo(200,200);g.stroke();return
   }
   g.strokeRect(6,6,n-12,d-12);g.fillStyle=text===noParking?'#983127':c;
   g.font='bold '+Math.floor(.71*d/text.length)+'px Arial';
   text.forEach((row,i)=>g.fillText(row,128,d*(i+.53)/text.length,212))
  },'leaf');
  at(x,z,angle);
  if(text!=='yield')box(0,y,.034,w,h,.034,0x81847c);
  wall(0,y,.057,w,h,0xffffff,key);at()
 }
 function mast(x,z,h){
  at();pole(x,.142,z,.034,h-.142,0x555952,.034,6);trunks.push([x,z,.063])
 }
 mast(-99.911,-42.417,2.927);
 plate(-99.911,-42.417,2.442,.596,.596,'truck');
 plate(-99.911,-42.417,1.52,.596,.91,['NO','TRUCKS','CARS','ONLY']);
 plate(-99.911,-42.417,1.245,.357,.263,['←']);
 mast(-94.63,-71.056,2.851);
 plate(-94.63,-71.056,2.497,.992,.354,'one way');
 plate(-94.63,-71.056,1.973,.368,.497,noParking);
 mast(-92.093,-56.364,2.724);
 plate(-92.093,-56.364,1.974,.951,.811,'yield');
 mast(-59.204,-74.31,2.746);
 plate(-59.204,-74.31,2.28,.36,.553,noParking,-PI/2);
 // Opposite curb parking in F1456. Parallel car bounds face east.
 for(let [x,k,c] of [[-100.194,'estate',0x6e716e],[-106.541,'sedan',0xf2f0e9],[-112.888,'sedan',0x273859],[-119.235,'estate',0x644436]]){
  at();models.push([k,x,.011,-69.32,-PI/2,c]);shadow(x,.033,-69.32,6.54,3.13);
  solids.push([x-2.28,-70.33,x+2.28,-68.31]);
  floor(x+3.08,.027,-69.343,.08,2.18,0xf8ede0,stripe)
 }
 mast(-106.29,-62.018,2.689);
 plate(-106.29,-62.018,1.925,.412,.621,noParking,PI);
 mast(-114.526,-60.766,2.641);
 plate(-114.526,-60.766,1.956,.843,.743,'yield',PI/2);
 greenIsland({at,xyz,box,floor,quad,wall,plant,canvas,pole,solids,trunks,tree,models,lamp,shadow})
}

// 1 Palmer Square East and 1 Palmer Square South. The steps in the
// courtyard put J.Crew above the restaurant on the street elevations.
export function greenShops({at,xyz,box,wall,quad,pole,canvas,title,shadow,canopy,lantern,interior,directory,models,plant,tree,solids}){
 const {sin,cos,PI}=Math, white=0xece4d6,stone=0xcabea7,ink=0x292829;
 // Floor-to-floor windows give way to a lighter set-back glazed crown.
 at();
 box(-72.35,16.86,-48.2,35.89,2.106,21.08,0x939181);
 box(-72.35,18.979,-48.2,37.81,.137,22.896,0xd8d0bc);
 box(-72.35,19.095,-48.2,37.856,.154,22.924,0x474f4c);
 function retailBand(x,w,y,shop,offset){
  const e=w*.5-.237;
  box(x,y,.161,w,3.24,.319,0xd1c5ac);
  box(x,y+.383,.356,2*e+.126,2.594,.087,ink);
  if(shop==='name'){
   const sign=canvas('Upper J.Crew',1024,512,(g,W,H)=>{
    g.fillStyle='#f5f0da';g.fillRect(0,0,W,H);
    g.font='196px Georgia';g.fillStyle='#282d2e';g.textAlign='center';g.fillText('J.CREW',W/2,H*.65,W*.81)
   });
   wall(x,y+.427,.416,2*e,2.506,0xffffff,sign)
  }else{
   for(let j=-1;j<=1;j++){
    let src=shop==='clothes'?interior(1,(j+4+offset)%3):'lite';
    wall(x+2*e*j/3,y+.427,.407,e*.667,2.506,shop?0xfff6eb:0x676b6b,src)
   }
  }
  wall(x,y+.427,.424,2*e,2.506,0x8299a0,'west pane');
  for(let j=-1;j<=1;j++)box(x+j*e*.5,y+.389,.441,.063,2.589,.081,ink);
  box(x,y+2.414,.446,2*e,.055,.062,ink);
  for(let j=0;j<Math.round(w/.184);j++)box(x+(j+.5)*.184-w/2,y+.046,.334,.012,.296,.052,0x90846f)
 }
 for(let [x,z,a,w,n,upper] of [[-90.5,-48.2,-PI/2,21.4,3,4],[-72.35,-58.9,PI,36.3,6,9],[-80.996,-37.5,0,19.008,3,6]]){
  at(x,z,a);
  const side=a===-PI/2;
  for(let i=0;i<n;i++){
   const u=((i+.5)/n-.5)*w;
   retailBand(u,w/n,3.347,side?(i?'clothes':'name'):a===PI&&i>3?'clothes':null,i);
  }
  for(let y of [3.285,6.582])box(0,y,.236,w+.126,.113,.581,stone);
  for(let j=0;j<3;j++){
   let y=7.438+j*3.18;
   for(let i=0;i<upper;i++){
    const X=side?[-7.153,-2.085,1.235,6.636][i]:((i+.5)/upper-.5)*w;
    box(X,y,.016,1.429,2.231,.04,0x403e3b);
    wall(X,y+.061,.043,1.311,2.123,[0x626a6b,0x686661,0x515955,0x495056][(j+2*i)%4],'lite');
    for(let p of [-1,1])box(X+p*.686,y,.039,.057,2.239,.046,0xaca58f);
    box(X,y,.046,1.471,.068,.101,white)
   }
   box(0,y-.344,.015,w,.056,.062,0x917765)
  }
  // Glazed clerestory beneath the oversailing flat roof.
  let k=side?6:Math.round(w/3.49);
  for(let i=0;i<k;i++){
   let X=((i+.5)/k-.5)*w;
   wall(X,16.965,-.116,w/k-.235,1.934,i%3?0x8a9d9f:0x6f8387,'lite');
   box(X,17.64,-.085,w/k-.207,.044,.071,0xb7b3a7);
   box(X,16.951,-.079,.046,1.944,.053,0xb7b3a7);
   box(X-w/k*.5,16.908,-.032,.232,2.08,.297,stone)
  }
  box(0,16.62,.059,w+.274,.416,.363,stone)
 }
 function plaque(x,y,w){
  box(x,y,.146,w,.886,.26,0xb2a27e);
  title('WINBERIE’S',x,y+.065,.284,w-.11,.583,'#30251a','#f2cd87',500,'Georgia');
  title('RESTAURANT  &  BAR',x,y+.031,.285,w-.114,.178,'#30251a','#e3c487',500,'Georgia')
 }
 function menu(x,y){
  box(x,y,.154,.894,.788,.302,0x322a23);
  wall(x,y+.051,.318,.787,.691,0xf5e6d4);
  for(let i=0;i<2;i++)for(let j=0;j<7;j++)box(x+(i-.5)*.36,y+.121+j*.082,.334,.292,j===6?.025:.01,.012,j===6?0x805848:0x958574)
 }
 function window(x,w,door,shade,text){
  const frame=door?0x694735:0x37373a;
  box(x,.146,.045,w,2.669,.108,frame);
  const n=door?2:3;
  for(let i=0;i<n;i++){
   let X=x+(i+.5-n/2)*w/n;
   if(door){
    box(X,.201,.145,w/n-.095,2.548,.104,0x77513c);
    box(X,.324,.211,w/n-.228,.441,.041,0x614031);
    for(let j=0;j<28;j++){
     const q=(s,r)=>xyz(X+.331*r*cos(s*PI/14),1.721+.537*r*sin(s*PI/14),.23);
     quad(q(j,0),q(j,1),q(j+1,1),q(j,0),0x304043,'lite');
     quad(q(j,1),q(j,1.072),q(j+1,1.072),q(j+1,1),0xa88554,'brass')
    }
    box(x+(i-.5)*.276,.932,.252,.044,.491,.066,0xc1a367,'brass');
   }else{
    wall(X,.533,.128,w/n-.019,2.101,0xb9a493,'glazing');
    box(X,.262,.149,w/n-.021,.305,.06,0x303238);
    for(let j=0;j<16;j++)box(X,.66+j*.114,.152,w/n-.026,.024,.034,0x634d3d)
   }
   box(x-w/2+i*w/n,.174,.195,.047,2.607,.093,door?frame:0x928981)
  }
  for(let s of [-1,1])box(x+s*(w/2+.047),.165,.13,.117,2.75,.32,0x57473c);
  box(x,.146,.162,w+.185,.066,.437,stone);
  if(shade){
   canopy(x,w+.621,shade,2.635);
   if(text)title(text,x,2.633,1.092,w+.372,.206,'#232426','#fff0d0',600,'Arial');
  }
 }
 // Exposed brick piers frame the recessed restaurant glazing.
 at(-90.5,-48.2,-PI/2);
 directory.push({name:'J.CREW',x:-90.5,z:-52.43,nx:-1,nz:0,width:21.36});
 box(0,.152,.036,21.39,.372,.09,0x746862);
 window(-7.967,2.32,true,ink,'WINBERIE’S RESTAURANT & BAR');
 menu(-9.944,1.339);
 plaque(-4.79,1.562,2.512);
 for(let u of [-1.173,3.097,7.573]){
  window(u,2.568,false,null);
  box(u,.16,.214,2.897,.613,.42,0x4f4035);
  box(u,.734,.215,3.027,.084,.492,0x997958)
 }
 for(let side of [-1,1])lantern(10.28*side,2.965);
 // Shallow inset joints pick up the separate piers at each opening.
 for(let x of [-6.497,-3.07,1.097,5.24,9.871])box(x,.168,.037,.035,3.106,.082,0x9b816f);
 at(-72.35,-58.9,PI);
 box(0,.153,.041,36.289,.305,.087,0x6d625a);
 for(let [x,w,door,label] of [[-15.378,2.045,true,''],[-10.85,2.615,true,''],[-6.4,2.274,false,''],[-1.8,2.484,false,'WINBERIE’S RESTAURANT & BAR'],[5.47,2.53,false,'WINBERIE’S RESTAURANT & BAR'],[10.01,2.375,false,'CRAFT AMERICAN FARE'],[14.72,2.313,true,'WINBERIE’S']]){
  window(x,w,door,x===-10.85?0x305548:ink,label)
 }
 for(let x of [-4.03,1.07,2.86,7.67,12.32])lantern(x,2.799);
 plaque(1.95,1.575,2.687);
 menu(13.08,1.331);
 box(1.95,.136,.505,3.52,.67,.817,0xf5e1cd,'brickwork',1.93);box(1.95,.77,.515,3.65,.092,.936,white);
 at();
 for(let i=0;i<10;i++)plant(-72.86-i*.316,-59.4,1,.4,0x889e69,10);
 for(let z of [-49.373,-45.103,-40.627])for(let j=-3;j<=3;j++)plant(-90.761,z+j*.383,.899,.342,0x99b178,6);
 // Public steps visible beside the kiosk. The raised landing and its doors
 // are scenery outside the walk corridor.
 box(-79.61,.136,-29.59,16.046,1.294,15.765,0xd7caba,'concrete',2.24);
 for(let i=0;i<8;i++)box(-90.219+i*.338,.146,-34.415,.343,.161*(i+1),5.633,0xd8d0bd,'concrete',2);
 for(let z of [-37.21,-34.43,-31.61]){
  for(let i=0;i<3;i++)pole(-90.23+i*1.308,.206+i*.624,z,.028,.86,ink);
  for(let y of [.669,1.016]){
   quad([-90.23,y,z],[-87.587,y+1.273,z],[-87.587,y+1.333,z],[-90.23,y+.061,z],ink)
  }
 }
 box(-88.97,.153,-27.016,2.956,1.426,9.057,0xb6ae9b,'stucco',1.5);
 box(-88.97,1.561,-27.016,3.124,.138,9.25,0xddd5c5);
 tree(-88.179,-27.576,9.832,.975);
 tree(-82.753,-23.757,10.29,1.087);
 for(let j=0;j<11;j++)plant(-89.54,-23.011-.77*j,1.8,.511,0x8ca264,8);
 models.push(['bench',-86.31,1.436,-27.4,-PI/2,0xffffff]);
 at(-80.996,-37.5);
 box(0,1.411,.044,18.91,1.893,.093,0x28282a);
 for(let j=-6;j<=6;j++){
  wall(j*1.414,1.455,.12,1.379,1.839,0x90887a,j%2?'glazing':interior(1,1));
  box(j*1.414-.68,1.421,.12,.078,1.934,.133,0x292727)
 }
 canopy(-4.803,4.876,ink,2.642);
 at(-87.144,-37.55,-PI/2);
 box(1.146,4.088,0,2.395,.062,.063,ink);
 box(1.22,3.456,0,1.813,.652,.116,ink);
 for(let dir of [1,-1]){
  at(-87.14,-36.33,dir*PI/2);
  title('J.CREW',0,3.496,.072,1.636,.534,'#211e1d','#faf6ed',500,'Georgia')
 }
 at(-71.6,-31.139,-PI/2);title('PNC BANK',0,2.487,.356,3.05,.676,'#21395c','#fff9e6',600,'Arial');
 at()
}

// Dec 2021 eastbound view from Palmer Square South, checked against
// F1482. The two chimney stacks and the half-round attic window dominate
// the silhouette. The hotel wing falls away in two green roof slopes.
export function arhausRoof({at,xyz,box,wall,quad,pole,canvas,shadow,windowBay,models,solids,tree,plant,floor}){
 const {PI,sin,cos,hypot}=Math,ivory=0xe9e0cc,metal=0x48473d,brick=0xf2dfc4;
 at(-56.7,-75.1,-PI/2);
 const cx=6.518,face=.556;
 function masonry(l,r,y,L,R,Y,depth=face){
  quad(xyz(l,y,depth),xyz(r,y,depth),xyz(R,Y,depth),xyz(L,Y,depth),brick,'brickwork',1,1,1,[l/2.16,y/2.16,r/2.16,y/2.16,R/2.16,Y/2.16,L/2.16,Y/2.16])
 }
 masonry(cx-4.576,cx+4.576,13.679,cx-4.576,cx+4.576,14.673);
 masonry(cx-4.576,cx+4.576,14.673,cx-2.644,cx+2.644,17.421);
 box(cx,14.491,-3.648,5.285,2.916,8.067,brick,'brickwork',2.16);
 box(cx,17.404,.424,5.331,.126,.412,metal);
 for(let side of [-1,1]){
  let x=cx+side*1.923;
  box(x,16.978,-.384,1.465,1.976,1.977,brick,'brickwork',2.16);
  box(x,18.918,-.384,1.577,.145,2.063,0xbfa589);
  for(let [y,dist,h] of [[14.409,4.327,.315],[14.598,4.285,.132]]){
   box(cx+side*dist,y,.516,.763,h,.245,y>14.5?metal:ivory)
  }
  const a=cx+4.576*side,b=cx+2.644*side;
  for(let offset of [0,.143]){
   const p=(x,y,d)=>xyz(x+side*offset,y,d);
   quad(p(a,14.673,.633),p(b,17.421,.633),p(b,17.421,-7.711),p(a,14.673,-7.711),offset?0x696b67:0x767369)
  }
  quad(xyz(a,14.673,.641),xyz(a+side*.143,14.673,.641),xyz(b+side*.143,17.421,.641),xyz(b,17.421,.641),ivory)
 }
 const center=15.164;
 for(let j=0;j<32;j++){
  const p=(i,r,z)=>xyz(cx+r*cos(i*PI/32),center+r*sin(i*PI/32),z);
  quad(p(j,0,.574),p(j,1.436,.574),p(j+1,1.436,.574),p(j+1,0,.574),0x778287,'lite');
  quad(p(j,1.433,.579),p(j,1.489,.579),p(j+1,1.489,.579),p(j+1,1.433,.579),ivory);
  quad(p(j,1.483,.589),p(j,1.604,.589),p(j+1,1.604,.589),p(j+1,1.483,.589),0x53463b)
 }
 box(cx,15.031,.584,3.247,.132,.258,0xc8bca0);
 box(cx,15.793,.595,2.553,.047,.044,0xc9c1ae);
 for(let j=-3;j<=3;j++)box(cx+j*.354,15.176,.59,.033,.617,.049,0xd2ceba);
 box(cx,14.452,.602,.986,.426,.109,metal);
 // Beige wing and narrow, paired vertical windows either side of the joint.
 for(let [left,right,top,rise,cols] of [[-6.15,1.937,13.769,3.863,2],[-19.92,-6.15,12.486,3.669,4]]){
  const c=(left+right)/2,w=right-left;
  box(c,4.343,.24,w,top-4.343,.285,0xd3bfa3,'stucco',2.22);
  box(c,top-.121,.408,w+.18,.193,.394,0xd8d2bd);
  box(c,top+.056,.481,w+.149,.096,.394,metal);
  for(let i=0;i<cols;i++){
   const x=left+(i+.5)*w/cols;
   for(let j=0;j<3;j++){
    let y=4.952+j*(top-4.392)/3,ht=(top-4.4)/3*.569;
    box(x,y,.42,1.244,ht+.122,.106,ivory);
    wall(x,y+.057,.488,1.107,ht,0x525856,'lite');
    box(x,y+ht*.438,.509,1.109,.042,.047,ivory);
    box(x,y-.393,.408,1.057,.189,.083,0xab9e83)
   }
   // Pitched dormer boxes, flashing and glazing.
   const Y=top+.605,X=1.274;
   box(x,Y,-.771,X,1.739,2.311,0xcfbda1);
   wall(x,Y+.159,.395,.999,1.391,0x536066,'lite');
   box(x,Y+.759,.415,1.047,.049,.065,ivory);
   box(x,Y+.039,.411,1.304,.091,.123,metal);
   const peak=xyz(x,Y+2.326,.432);
   quad(xyz(x-.678,Y+1.696,.432),xyz(x+.678,Y+1.696,.432),peak,peak,ivory);
   for(let s of [-1,1]){
    const u=x+.706*s;
    quad(xyz(u,Y+1.663,.47),xyz(x,Y+2.344,.47),xyz(x,Y+2.344,-1.931),xyz(u,Y+1.663,-1.931),0x65806d)
   }
  }
  for(let i=0,n=Math.round(w/.314);i<n;i++){
   const X=left+i*w/n,u=X+w/n;
   quad(xyz(X,top+.138,.493),xyz(u,top+.138,.493),xyz(u,top+rise,-2.344),xyz(X,top+rise,-2.344),[0x688976,0x6d907c,0x728f79,0x678471][i%4]);
   quad(xyz(X,top+.138,.512),xyz(X+.026,top+.138,.512),xyz(X+.026,top+rise,-2.322),xyz(X,top+rise,-2.322),0x425d52)
  }
  box(c,top+rise-.038,-7.572,w,.148,10.571,0x4a6256);
  for(let d of [left+.017,right-.017])quad(xyz(d,top,.483),xyz(d,top+rise,-2.344),xyz(d,top+rise,-12.84),xyz(d,top,-12.84),0x6a7d69);
  box(c,14.412,-7.716,w,Math.max(.02,top+rise-14.4),9.821,0x7b8476)
 }
 // Service alley beside the storefront. Only the mouth is clearly visible.
 // Recess the delivery bay behind a concrete apron at sidewalk grade.
 at();
 floor(-40.397,.019,-61.433,29.846,5.149,0xb3b2ac,'asphalt',3.88,.821);
 floor(-56.083,.152,-61.514,2.281,4.939,0xd7cfc1,'concrete',1,3);
 quad([-54.956,.152,-59.017],[-53.377,.022,-59.017],[-53.377,.022,-63.986],[-54.956,.152,-63.986],0xd3ccb9,'concrete',1,3);
 box(-46.209,.006,-56.421,16.03,5.139,4.949,0xeee0c5,'brickwork',2.29);
 box(-37.406,.006,-67.218,7.031,7.789,6.437,0xccc6ac,'stucco',2.7);
 box(-31.377,.006,-61.101,5.508,6.757,12.23,0xbab5ab,'stucco',2.3);
 box(-38.53,4.683,-62.441,.724,4.004,.65,0xbda28e,'brickwork',2.5);
 for(let [x,z,a] of [[-48.324,-64,0],[-47.628,-58.896,PI],[-34.133,-61.097,-PI/2]]){
  at(x,z,a);
  box(.76,.108,.084,2.753,3.207,.178,0x47493e);
  for(let i=0;i<18;i++)box(.76,.176+i*.161,.177,2.538,.146,.051,0x666967);
  box(-1.56,.143,.081,1.236,2.381,.173,0x595f56);
  box(-1.136,1.195,.195,.196,.079,.068,0xc9b891);
  for(let j of [-3.085,2.997])pole(j,0,.133,.069,4.72,0x675d50);
  box(.687,3.36,.38,3.173,.126,.866,0x413f3b)
 }
 at();
 for(let x of [-56.05,-54.47,-42.087,-40.836])pole(x,.046,-63.16,.079,1.148,0xe5b24c);
 box(-55.249,.066,-63.371,1.193,1.873,.732,0x657850);
 box(-55.249,1.912,-63.371,1.253,.162,.796,0x7b8e68);
 models.push(['sedan',-39.77,.032,-61.206,-PI/2,0xdbdde0]);
 shadow(-39.77,.046,-61.206,6.727,3.345);
 at()
}

// The north edge of the Green has three distinct curb lines. A short
// asphalt turn separates the lawn and a narrow pedestrian refuge.
function greenIsland({at,xyz,box,floor,quad,wall,plant,canvas,pole,solids,trunks,tree,models,lamp,shadow}){
 const X=-108.0875,w=17.425,r=3.179,n=-53.212,iron=0x313531;
 at();
 // Curved lawn head and two semicircular ends of the island. Common UVs
 // keep the concrete course continuous through each fan.
 function cap(x,z,r,a,h,color,mat){
  let pieces=Math.round(12*a/Math.PI);
  let uv=(ang,rad)=>[rad*Math.cos(ang)/1.62,rad*Math.sin(ang)/1.62];
  for(let i=0;i<pieces;i++){
   const t=h+i*a/pieces,v=t+a/pieces;
   const p=(q,b=0,y=.145)=>[x+(r-b)*Math.cos(q),y,z+(r-b)*Math.sin(q)];
   quad([x,.145,z],p(t),p(v),[x,.145,z],color,mat,1,1,1,[0,0,...uv(t,r),...uv(v,r),0,0]);
   quad(p(t,0,.004),p(v,0,.004),p(v),p(t),0xbaafa4);
   quad(p(t,0,.153),p(v,0,.153),p(v,.164,.153),p(t,.164,.153),i%3===0?0xd6cdbc:0xcdc2b2);
   quad(p(t,.164,.153),p(v,.164,.153),p(v,.185,.153),p(t,.185,.153),0x9c9082)
  }
 }
 const turf=0xb3be88,earth=0x56493b;
 floor(X,.0069,-57.843,w+.018,9.364,0xa6a5a5,'asphalt',1.58,.842);
 box(X,.001,n-r/2,w-2*r,.137,r,0xb5aba0);
 floor(X,.145,n-r/2,w-2*r,r,earth,'grass',6.39,2.1);
 floor(X,.153,n-r+.085,w-2*r,.17,0xc8bead);
 floor(X,.149,-35.665,w-.284,35.057,earth,'grass',4,7);
 floor(X,.151,-36.493,w-2.466,34.119,turf,'grass',2.4,5.1);
 for(let s of [-1,1]){
  cap(X+s*(w/2-r),n,r,Math.PI/2,s<0?Math.PI:1.5*Math.PI,earth,'grass');
  cap(X+s*(w/2-1.15),-61.3,1.15,Math.PI,s<0?Math.PI*.5:-Math.PI*.5,0xede4d6,'concrete');
  floor(X+s*(w/2-.082),.151,-36.092,.164,34.24,0xc6bcad);
  for(let j=0;j<26;j++)floor(X+s*(w/2-.082),.153,-19.28-j*1.344,.163,.019,0x8d8070)
 }
 box(X,0,-61.30,w-2.3,.142,2.3,0xb6ada1);
 floor(X,.145,-61.30,w-2.3,2.3,0xede4d6,'concrete',9,1.33);
 for(let s of [-1,1]){
  floor(X,.152,-61.30+1.064*s,w-2.3,.172,0xcebfac);
  floor(X,.152,-61.30+.971*s,w-2.3,.016,0x948b7c);
  for(let j=-3;j<=3;j++){
   let a=X+j*1.94;
   quad([a-.983*s,.151,-62.262],[a+.983*s,.151,-60.338],[a+.983*s+.013,.151,-60.338],[a-.983*s+.013,.151,-62.262],0x928981)
  }
 }
 const pavers=canvas('Green setts',512,512,(g,w,h)=>{
  g.fillStyle='#81786b';g.fillRect(0,0,w,h);
  for(let i=-1;i<8;i++)for(let j=0;j<16;j++){
   g.fillStyle=['#b4a798','#b6a999','#a7998d','#beb19e','#afa593'][(111+i*i*13+j*17+i*j)%5];
   g.fillRect(64*i+32*(j%2)+1,32*j+1,62.1,29.93)
  }
 });
 floor(X,.158,-36.724,1.348,39.01,0xe5dcd0,pavers,.98,27);
 for(let z of [-37.164,-31.88])floor(X,.159,z,3.623,.853,0xddd4c9,pavers,2.6,.59);
 const paint=0xdddbcc;
 for(let [x,z,width,d] of [[-121,-61.286,8.4,2.155],[-95.9225,-61.286,6.905,2.155],[-93.27,-66.5,2.287,8.1]]){
  floor(x,.016,z,width,d,0xbdb7ae,pavers,width/1.429,d/1.429);
  for(let s of [-1,1]){
   if(d<width)floor(x,.026,z+s*d*.5,width,.083,paint,'Green worn paint',4,1);
   else floor(x+s*width*.5,.026,z,.083,d,paint,'Green worn paint',1,4)
  }
 }
 // Irregular clipped foliage over a dark mulch strip, low enough to keep
 // the public footpath, tiger and lawn visible from a walking camera.
 const leaves=canvas('Green boxwood',512,256,(g,w,h)=>{
  let seed=86773;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  g.fillStyle='#344426';g.fillRect(0,0,w,h);
  for(let k=0;k<9700;k++){
   const x=rand()*w,y=rand()*h;
   g.fillStyle='hsl('+(72+rand()*28)+','+(24+rand()*39)+'%,'+(13+rand()*28)+'%)';
   g.beginPath();g.ellipse(x,y,1.3+rand()*3.6,1.4+rand()*4.4,6.28*rand(),0,6.284);g.fill()
  }
 });
 function hedge(x,z,angle,length,height,width){
  at(x,z,angle);
  const D=width*.5,H=height+.146,K=Math.min(D*.234,.135);
  for(let s of [-1,1]){
   let a=length*s*.5;
   wall(0,.15,D*s,length,height-K,0xb2bc83,leaves,length/1.71,height/.859,.48);
   quad(xyz(-length*.5,H-K,D*s),xyz(length*.5,H-K,D*s),xyz(length*.5,H,(D-K)*s),xyz(-length*.5,H,(D-K)*s),0xb3ce80,leaves,length/1.71,.164);
   quad(xyz(a,.149,D),xyz(a,.149,-D),xyz(a,H,-D),xyz(a,H,D),0xa9b477,leaves,width/1.67,height/.85);
  }
  floor(0,H,0,length,width-2*K,0xc9dd98,leaves,length/1.61,width/.81);at()
 }
 for(let side of [-1,1]){
  const x=X+side*7.369;
  for(let [z,len,height] of [[-21.77,6.67,.584],[-28.535,5.816,.462],[-41.485,7.41,.631],[-49.139,6.82,.832]]){
   hedge(x,z,Math.PI/2,len,height,.886);
   for(let i=0;i<Math.floor(len*1.55);i++)plant(x+side*.351,z+len*.5-i*.643,.382,.204,0x8fac70,4)
  }
  hedge(X+side*3.372,-55.246,0,5.194,.586,1.106);
  for(let j=0;j<6;j++){
   const t=(j+.5)*Math.PI/12;
   const xx=X+side*(5.534+1.845*Math.cos(t)),zz=n-2.036*Math.sin(t);
   hedge(xx,zz,side*(Math.PI/2-t),.665,.633,.896);
   trunks.push([xx,zz,.419])
  }
  solids.push(side===1?[X+.791,-55.768,X+5.948,-54.81]:[X-5.948,-55.768,X-.791,-54.81]);
  for(let z of [-37.367,-32.121]){
   for(let i=0;i<6;i++)plant(X+side*(1.581+.58*i),z,.535,.462,0x8fa15e,8)
  }
  for(let z of [-20.17,-40.246,-47.713,-53.737])plant(X+6.04*side,z,.43,.649,0x92a16d,7)
 }
 tree(-111.844,-21.35,13.588,1.145);
 tree(-104.076,-47.39,12.727,1.19);
 tree(-113.789,-44.4,13.725,1.267);
 tree(-102.793,-17.24,12.822,1.245);
 at();
 for(let x of [-113.861,-126.554]){
  models.push(['bench',x,.15,-74.019,0,0xe0b580]);
  shadow(x,.169,-74.019,2.78,1.325);
  solids.push([x-.943,-74.295,x+.943,-73.796]);
 }
 lamp(-115.743,-71.117);
 for(let z of [-36.715,-47.233])floor(-92.144,.152,z,.628,1.516,0x695341,'grass',1,1);
 floor(-64.67,.153,-61.78,2.462,1.108,0x5c4f42,'grass',1,.6);
 at()
}
