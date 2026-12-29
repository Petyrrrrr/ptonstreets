// The 1920s Nassau block and the newer Chambers wing have different
// cornices, heights and window rhythms. See the HPC report and elevation
// schedule in evidence/bayard.md. The Chambers shop details continue in
// campus-returns.js and nassau-edge.js.
const {PI,cos,sin}=Math;
const west=-280,east=-248.8,front=-13.7,back=-31.54;
const width=east-west,depth=front-back,mid=(east+west)/2;
const brick=0xdadbd4,cream=0xefe9db,cap=0xe0dbce,ink=0x2a2829,
 iron=0x282a2b,brass=0xc5a675,copper=0x565d5d;

function hotelRoof({at,xyz,quad,box,wall,sash,pole,solids,shell}){
 const eave=13.872,ridge=16.947;
 // The recessed entry and shop doors have a shared back wall. The wall
 // over them sits flush with the face of the projecting brick piers.
 shell(west,east,back,front-.548,eave,brick,'brickwork');
 at(mid,front);
 box(0,3.797,-.274,width,eave-3.797,.548,brick,'brickwork',2.15);
 solids.push([west,front-.548,east,front+.09]);
 function elevation(w,n,endMargin){
  const y=eave+.059;
  const span=w/2;
  const step=(w-2*endMargin)/(n-1);
  const p=(u,v,f=0)=>xyz(u*(span+.164-v*1.664),y+v*(ridge-y),.164-v*1.664+f);
  quad(p(-1,0),p(1,0),p(1,1),p(-1,1),copper);
  // Thin vertical seams on the copper. Continue to the clipped hip.
  for(let i=0;i<Math.floor((w-.1)/.49);i++){
   const u=.49*i+.33-span;
   const v=Math.min(1,(span+.115-Math.abs(u))/1.664);
   const point=(a,b)=>xyz(u+a,y+(ridge-y)*b,.183-1.664*b);
   quad(point(0,0),point(.029,0),point(.029,v),point(0,v),0x384142)
  }
  for(const [Y,F,H,D,col] of [[13.532,.073,.127,.195,cap],[13.667,.136,.156,.363,cream],[13.838,.113,.106,.592,0x747674]]){
   box(0,Y,F,w+2*F,H,D,col)
  }
  const dentils=Math.round(w/.464);
  for(let j=0;j<dentils;j++){
   box((j+.5-dentils/2)*w/dentils,13.443,.129,.147,.127,.212,cream)
  }
  for(let i=0;i<n;i++){
   const u=(i-(n-1)/2)*step;
   // B1394 and B1395 show the fine bars confined to the upper
   // sash on the two taller rows, above a single broad lower pane.
   for(const [j,h] of [2.019,2.024,1.103].entries()){
    const y=[4.885,8.048,11.658][j],t=(i+j*5)%9;
    wall(u,y-.155,.018,1.412,h+.307,0x74675b);
    sash(u,y,1.096,h,.041,{cols:3,rows:j===2?2:6,col:cream,bar:.022,upperOnly:j!==2,
      tone:[0x4a4f4b,0x445154,0x434746][t%3],shade:[0,.29,.51,0,.09,.44,.2,0,.65][t]});
    box(u,y+h+.077,.076,1.437,.117,.187,0xb09a7d,'brickwork',2.1)
   }
   // One rectangular dormer per bay. The timber cheeks terminate
   // under a shallow cap and disappear into the slope at sill height.
   box(u,14.121,-.615,1.292,2.123,1.259,0x484e4e);
   box(u,16.23,-.616,1.456,.129,1.536,0x555d5e);
   box(u,16.112,.103,1.393,.128,.233,cap);
   sash(u,14.394,.916,1.556,.009,{cols:3,rows:4,col:cream,bar:.024,shade:i%3===2?.277:0})
  }
 }
 at(mid,front);elevation(width,11,1.772);
 at(east,(front+back)/2,PI/2);elevation(depth,5,2.144);
 at(west,(front+back)/2,-PI/2);
 // Only the top of the western party wall rises above 16–18 Nassau.
 quad(xyz(-depth/2-.164,13.931,.164),xyz(depth/2+.164,13.931,.164),
   xyz(depth/2-1.5,ridge,-1.5),xyz(-depth/2+1.5,ridge,-1.5),copper);
 box(0,13.69,.063,depth,.203,.322,cap);
 for(let j=-1;j<=1;j++)sash(j*3.55,11.712,1.037,1.134,0,{rows:2,col:cream});
 at();
 box(mid,ridge-.122,(front+back)/2,width-2.989,.13,depth-2.989,copper);
 for(const z of [-19.875,-26.875]){
  box(east-1.355,15.745,z,.759,2.463,1.023,brick,'brickwork',2.11);
  box(east-1.355,18.12,z,.887,.144,1.152,0xcbad90);
  box(east-1.355,18.254,z,.94,.136,1.194,cap)
 }
 // Narrow rainwater leaders mark the original brick block's corners.
 for(let x of [west+.157,east-.157])pole(x,.225,front+.107,.056,13.532,iron,.061,6)
}

function blade({at,box,wall,canvas}){
 // The sign projects into the street, with the letters reading down
 // either side. Its narrow edge faces the campus.
 const skin=canvas('Graduate projecting blade',192,1440,(c,w,h)=>{
  c.fillStyle='#202d37';c.fillRect(0,0,w,h);
  c.lineWidth=4;c.strokeStyle='#ded3b4';c.strokeRect(7,7,w-14,h-14);
  c.lineWidth=2;c.strokeStyle='#af9164';c.strokeRect(14,14,w-28,h-28);
  c.font='bold 145px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff4da';
  for(let i=0;i<8;i++)c.fillText('GRADUATE'[i],96,112+i*174,134)
 });
 const x=-249.526,z=front+1.025;
 at(x,front);
 for(const y of [4.519,7.937,11.353]){
  box(0,y,.233,.183,.091,.488,iron);
  box(0,y-.085,.081,.269,.236,.159,iron)
 }
 box(0,4.086,1.025,.248,7.785,1.239,0x243136);
 box(0,4.116,1.659,.159,7.735,.036,0x415959);
 for(const y of [4.054,11.852])box(0,y,1.026,.287,.057,1.302,brass);
 for(const s of [-1,1]){
  at(x,z,s*PI/2);
  wall(0,4.111,.141,1.216,7.743,0xffffff,skin)
 }
 at()
}

function storefronts(h){
 const {at,box,wall,quad,xyz,pole,floor,shade,mark,shopPin,interior,counter,lantern,shadow}=h;
 // A sill and a shallow recessed door sit under each original transom.
 // A narrow sign hovers just ahead of the top casing. Retain the taller
 // hanging valances only where they were visible in June 2026.
 function bay(a,b,letter,picture,side=0,reach=.22){
  const w=b-a-.296,x=(a+b)/2;
  at(x,front);
  const dw=side?1.015:0,u=side*(w-dw)/2,v=-side*dw/2;
  const gw=w-dw;
  if(side){
   box(u,.172,-.171,dw,2.458,.081,0x454440);
   box(u,.21,-.12,dw-.10,.16,.035,brass,'brass');
   wall(u,.431,-.117,dw-.158,2.04,0xc9c2b4,'glazing');
   box(u-side*.316,.974,-.056,.03,.442,.052,brass,'brass');
   box(u,.147,-.078,dw,.067,.445,cap);
   for(const s of [-1,1])box(u+s*(dw/2-.045),.163,-.153,.087,2.428,.546,0x3c3734)
  }
  box(v,.162,-.054,gw,.506,.224,0xe4dbca,'stucco');
  box(v,.592,.045,gw+.061,.107,.206,cap);
  wall(v,.698,.027,gw,1.898,0xf0e5d9,picture,1,1,.85);
  wall(0,2.619,.028,w,.475,0x615951,'lite',1,1,.62);
  if(gw>2.712)box(v,.625,.063,.038,1.978,.098,iron);
  for(const s of [-1,1]){
   box(s*w/2,.16,.035,.077,3.155,.124,iron);
   box(s*(w/2+.074),.161,-.248,.104,3.229,.562,brick,'brickwork',2.14)
  }
  box(0,2.538,.064,w,.098,.11,iron);
  box(0,3.068,.057,w,.133,.149,ink);
  box(0,3.173,.081,w+.064,.294,.187,ink);
  box(0,3.434,.132,w+.163,.051,.258,0x433e3d);
  if(reach>.4){
   const f=shade(0,2.622,.16,w+.081,reach,.543,ink,.245);
   mark(letter,0,2.634,f,Math.min(w-.064,2.672),.222)
  }else if(letter){
   mark(letter,0,3.221,.193,Math.min(w-.082,letter==='sakrid'?1.163:2.325),.196)
  }
  shadow(0,.155,.327,w+.71,1.11)
 }
 // Eight glazed openings and the recessed central office door. The
 // brick piers are independent of tenant widths.
 for(let u of [west,-276.251,-272.719,-268.489,-264.737,-262.093,-258.851,-255.52,-252.395,east]){
  at(u,front);
  const w=u===west||u===east?.141:.302;
  const x=u===west?w/2:u===east?-w/2:0;
  box(x,.141,-.235,w,3.707,.613,brick,'brickwork',2.15);
 }
 const address='20 Nassau St';
 bay(west,-276.251,'crepes',counter('Jammin’ Crepes',-1),1,.915);
 bay(-276.251,-272.719,'crepes',counter('Jammin’ Crepes',1),0,.915);
 shopPin('Jammin’ Crepes',address,-276.359,front+.044,7.281);
 // The adjacent bakery occupies the historic gift-shop/cookie-shop
 // location. The older names remain available in the shop search.
 bay(-272.719,-268.489,'cake',counter('the bent spoon',1),1,1.081);
 at(-270.604,front);
 // Mount the pink card flush to the outside of the central glazing bar.
 box(-.507,1.628,.129,1.525,.548,.033,0xe9c2c8);
 mark('cakeCard',-.507,1.735,.157,1.45,.305);
 shopPin('Pink Little Cake',address,-270.604,front+.044,4.23,['MORNING GLORY','MILK & COOKIES']);
 bay(-268.489,-264.737,'barbers',interior(3,2),-1);
 shopPin('NASSAU BARBERS',address,-266.613,front+.044,3.752);
 at(-265.045,front);
 // Spiral barber pole in a metal cradle.
 for(const y of [1.137,2.183]){
  box(0,y,.229,.091,.071,.442,iron);
  pole(0,y-.037,.364,.139,.149,0x868980,.158,8)
 }
 const helix=(i,j)=>xyz(.109*cos((i+j)*PI/5),1.243+.941*j/20,.364+.109*sin((i+j)*PI/5));
 for(let j=0;j<20;j++)for(let i=0;i<10;i++){
  const col=i===1||i===2?0xc84742:i===6||i===7?0x376387:cream;
  quad(helix(i,j),helix(i+1,j),helix(i+1,j+1),helix(i,j+1),col)
 }
 // Light stone surround and the deep portal on the old Nassau axis.
 at(-263.415,front);
 box(0,.147,-.497,2.153,3.415,.092,0x45403b);
 box(0,.20,-.445,2.04,.16,.035,brass,'brass');
 box(0,3.16,-.18,.34,.04,.34,0xffe6b3);
 wall(0,.311,-.425,1.975,2.553,0x746a5c,'glazing');
 box(0,.241,-.383,.073,2.682,.067,brass,'brass');
 box(0,.142,-.106,2.364,.061,.906,cap);
 for(const s of [-1,1]){
  box(s*1.136,.14,-.147,.293,3.367,.768,cream);
  box(s*1.136,.153,-.128,.377,.423,.846,cap);
  box(s*1.136,3.233,-.092,.419,.208,.888,cap);
  box(s*.182,.831,-.333,.035,.572,.054,0xc4ae7b,'brass')
 }
 box(0,3.187,-.098,2.356,.211,.691,cap);
 box(0,3.389,-.069,2.628,.396,.735,cream);
 box(0,3.753,-.067,2.866,.133,.946,cap);
 mark('twenty',0,3.469,.314,2.447,.211,0x534f47);
 shadow(0,.154,.201,3.231,1.599);

 // The June image shows the previous fascia and a future-tense notice.
 // It records a frontage without assigning an opening date.
 bay(-262.093,-258.851,'greek',interior(3,0),-1,.763);
 bay(-258.851,-255.52,'greek',interior(3,1));
 at(-257.186,front);
 box(0,.811,.084,2.438,1.608,.035,0x244d40);
 wall(0,.857,.113,2.347,1.526,0xf1e6ce);
 mark('kipos',0,1.622,.127,1.89,.428,0x193c38);
 mark('fall',0,1.255,.127,2.006,.166,0x35524b);
 shopPin('Greek Bites','20 Nassau St · June 2026 sign',-258.806,front+.055,6.573);
 bay(-255.52,-252.395,'sakrid',counter('SAKRID COFFEE',-1));
 bay(-252.395,east,'sakrid',counter('SAKRID COFFEE',1),1);
 shopPin('SAKRID COFFEE',address,-252.16,front+.044,6.72);
 for(const u of [-276.251,-272.719,-268.489,-264.831,-262.034,-255.52,-252.395]){
  at(u,front);
  lantern(0,2.58)
 }
 at()
}

// Stonehill Taylor's east elevation separates three upper floors from
// the high lobby and the dormers. Heights are rounded to the common
// pedestrian grade. The 2015 grid predates this part of the hotel.
function chambers(h){
 const {at,xyz,quad,box,pole,sash,shell,wall,mark,directory,floor,shadow,solids}=h;
 const north=-84.24,door=-58.5,length=back-north;
 const cornice=14.772,ridge=18.315,side=west;
 const masonry=0xd4cab9,steel=0x25282a,glass=0x637273;
 shell(side,east,north,back,cornice,0xebddcd,'redbrick',2.129);
 shell(-284.316,west,north,-47.991,10.512,0xcabfb3,'redbrick',2.129);
 // One fixed elevation, registered directly to the local z axis.
 at(east,(north+back)/2,PI/2);
 const a=length/2;
 for(const [y,d,height,color] of [[5.632,.167,.156,masonry],[5.861,.22,.154,cream],
   [14.237,.165,.153,masonry],[14.443,.231,.228,cream],[14.721,.34,.112,copper]]){
  box(0,y,d/2,length+.067,height,d+.092,color)
 }
 const P=(u,y,f)=>xyz(u,y,f);
 for(let i=0;i<2;i++){
  const f=i?side-east:0,s=i?-1:1;
  quad(P(-a,14.777,f+.177*s),P(a,14.777,f+.177*s),
       P(a-1.726,ridge,f-1.726*s),P(-a+1.726,ridge,f-1.726*s),copper);
  const u=s*a;
  quad(P(u,14.764,.177),P(u,14.764,side-east-.177),P(u-s*1.726,ridge,side-east+1.726),
       P(u-s*1.726,ridge,-1.726),copper)
 }
 floor(0,ridge,(side-east)/2,length-3.41,east-side-3.416,0x696865);
 for(let i=0;i<18;i++){
  const u=(i-8.5)*length/18;
  for(const [j,y] of [6.334,9.336,12.264].entries()){
   sash(u,y,1.124,1.794,.013,{cols:3,rows:8,col:cream,shade:(i*7+j*2)%9*.063});
   wall(u,y+1.877,.053,1.475,.172,0xc3aa8d,'brickwork',.67,.107)
  }
  box(u,14.916,-.612,1.412,2.437,1.361,copper);
  box(u,17.257,-.568,1.632,.123,1.638,0x494e50);
  sash(u,15.313,1.061,1.592,.084,{cols:3,rows:6,shade:i%7*.057});
  for(const k of [-1,1])box(u+k*.88,14.017,.136,.149,.397,.275,masonry)
 }
 // Exposed north return along the driveway and back toward Bank.
 at((east+side)/2,north,PI);
 {
  const width=east-side,n=10;
  for(let i=0;i<n;i++)for(const y of [2.049,6.334,9.336,12.264]){
   const x=width*((i+.5)/n-.5);
   wall(x,y-.077,.014,1.224,1.937,cream);
   wall(x,y,.029,1.106,1.788,0x595a5a,'lite');
   wall(x,y+.828,.042,1.106,.058,cream);
   wall(x,y,.042,.038,1.788,cream)
  }
 }
 at(side,(north+back)/2,-PI/2);
 for(let i=0;i<16;i++)for(const y of [6.334,9.336,12.264]){
  const x=length*((i+.5)/16-.5);
  wall(x,y-.077,.014,1.224,1.937,cream);
  wall(x,y,.036,1.106,1.788,0x62605c,'lite');
  wall(x,y+.841,.052,1.106,.059,cream);
  wall(x,y,.052,.038,1.788,cream)
 }
 // Three high, cream-surrounded casements either side of the marquee.
 // The 2026 view from 11 Chambers shows rolled shades and curtains.
 const drapes=h.canvas('Chambers curtains',512,384,(c,w,height)=>{
  c.fillStyle='#2e3132';c.fillRect(0,0,w,height);
  const v=c.createLinearGradient(0,0,0,height);
  v.addColorStop(0,'#536067');v.addColorStop(.4,'#413c37');v.addColorStop(.92,'#79694d');
  c.fillStyle=v;c.fillRect(0,0,w,height);
  for(const k of [-1,1])for(let i=0;i<80;i++){
   const d=18*Math.cos(i*.19)+133;
   c.fillStyle='rgb('+d+','+(d-3)+','+(d-10)+')';
   c.fillRect(k>0?w-i:i,0,1,height)
  }
  c.fillStyle='#50708530';c.fillRect(0,0,w,height*.46)
 });
 function casement(z,w){
  at(east,z,PI/2);
  const b=w/2;
  box(0,.135,.156,w+.184,.89,.44,0x837f78,'masonry',1.56);
  box(0,.946,.212,w+.251,.181,.498,masonry);
  box(0,1.116,.156,w,4.176,.281,steel);
  wall(0,1.219,.309,w-.176,3.917,0xebe4d4,drapes);
  for(const s of [-1,1]){
   box(s*(b+.017),.961,.189,.258,4.454,.427,cream);
   box(s*(b-.153),1.107,.313,.107,4.04,.097,steel)
  }
  for(let j=-1;j<=1;j++)box(j*(w-.334)/4,1.102,.349,.083,4.028,.127,steel);
  for(const y of [1.193,2.91,4.203,4.484,4.741,5.031])wall(0,y,.419,w-.311,.063,steel);
  box(0,5.161,.353,w-.144,.172,.32,iron);
  box(0,5.312,.177,w+.454,.232,.526,cream);
  shadow(0,.157,.408,w+.578,.981)
 }
 for(const s of [-1,1])for(let j=0;j<3;j++)casement(door+s*(7.789+6.336*j),5.484);
 // A continuous grid of black metal surrounds two doors, narrow sidelights
 // and the transoms. The outer window groups are taller than the doors.
 at(east,door,PI/2);
 const b=4.304,frontFrame=.256;
 box(0,.151,.036,2*b,5.461,.209,steel);
 for(let i=-1;i<=1;i++)wall(i*2.831,.23,.147,2.761,5.162,i===0?0x9b9178:0x817f71,'glazing');
 for(let i=-6;i<=6;i++){
  const u=i*.708;
  box(u,.163,.186,i%4===2||i%4===-2?.136:.07,5.333,.106,steel)
 }
 for(const y of [.269,2.532,2.674,3.218,3.793,4.378,4.937,5.454]){
  box(0,y,.223,2*b,.069,.105,steel)
 }
 for(const k of [-1,1]){
  box(k*(b+.128),.143,.114,.221,5.429,.343,masonry);
  box(k*.877,.16,.226,.096,2.534,.091,steel);
  box(k*.159,.929,.316,.047,.724,.067,brass,'brass');
  for(let j of [1,2])wall(k*(.884+j*.452),.278,frontFrame,.067,2.284,steel);
  box(k*2.815,.156,.176,2.754,.182,.297,0x434140);
  box(k*3.714,1.217,.277,.813,.498,.07,0x282a2c);
  mark('guest',k*3.714,1.368,.326,.769,.177);
  // The stays rise from the edge of the steel frame into the brickwork.
  for(const f of [.017,-.017]){
   const p=(y,v)=>xyz(k*3.574+f,y,v);
   quad(p(5.012,2.056),p(5.051,2.056),p(6.617,.012),p(6.565,.012),steel)
  }
 }
 box(0,.14,.226,3.117,.044,.563,0x96897a);
 box(0,.22,.235,1.72,.17,.035,brass,'brass');
 for(const k of [-1,1]){
  box(k*(b+.13),2.56,.34,.18,.44,.22,steel);
  box(k*(b+.13),2.63,.38,.11,.26,.13,0xffe4ad)
 }
 // The marquee is glazed above a lattice of steel beams. The local
 // lettering evokes the wordmark without importing a logo or image.
 const y=4.817;
 box(0,y+.195,1.077,8.849,.045,2.211,glass,'lite',1.67);
 for(let dl=-2;dl<=2;dl++)box(dl*1.65,y-.01,1.15,.22,.025,.22,0xffe8ba);
 for(let i=-4;i<=4;i++)box(i*1.103,y,1.153,i%2?.099:.152,.247,2.237,steel);
 for(const f of [.548,1.081,1.619,2.196])box(0,y,f,8.941,.226,.091,steel);
 box(0,y-.071,2.233,9.042,.451,.166,steel);
 for(const Y of [y-.073,y+.348])box(0,Y,2.231,9.085,.046,.263,0x1c2023);
 for(let j=-31;j<=31;j++)wall(j*.141,y+.102,2.332,.032,.03,0x8d8b80);
 mark('hotel',0,y+.288,2.327,5.696,1.002);
 mark('hotels',0,y+.009,2.334,2.316,.277);
 shadow(0,.163,1.119,9.783,2.516);
 directory.push({name:'GRADUATE PRINCETON',address:'10 Chambers St',x:east+.267,z:door,nx:1,nz:0,width:8.63});
 // Cover the change of grade where the low garage drive meets the wing.
 at();
 floor(-265.441,.039,-86.309,37.243,4.031,0xa19b8e,'asphalt',18.63,2.01);
 solids.push([east,-83.752,east+.277,-33.07]);
 at()
}

function tables({at,box,pole,quad,xyz,streetAsset,floor,shadow,trunks}){
 // The paired umbrellas and curb furniture leave a route between them.
 for(const [x,z] of [[-278.457,-11.797],[-274.613,-11.866]]){
  streetAsset('cafe',x,z,0,.747);
  pole(0,.146,0,.037,2.569,0x634f3c,.027,7);
  const p=(i,r,y)=>xyz(r*cos(i*PI/4),y,r*sin(i*PI/4));
  for(let i=0;i<8;i++){
   quad(p(i,1.018,2.192),p(i+1,1.018,2.192),p(i+1,.093,2.627),p(i,.093,2.627),i%2?0xe6d8bc:0xeee3cd);
   quad(p(i,1.018,2.074),p(i+1,1.018,2.074),p(i+1,1.018,2.192),p(i,1.018,2.192),0xd4c6a8)
  }
  pole(0,2.599,0,.116,.094,0x876c50,.069,8);
  shadow(0,.156,0,2.782,2.644)
 }
 streetAsset('cafe',-253.07,-11.804,0,.747);
 streetAsset('bench',-267.97,-9.358,0,.704);
 streetAsset('bike',-265.345,-9.299,PI*.483,.599);
 // Wave rack behind the bicycle in B1395.
 at(-265.123,-9.514);
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.395;
  const p=(j,r)=>xyz(x+r*cos(j*PI/10),.828+r*sin(j*PI/10),0);
  for(let j=0;j<10;j++)quad(p(j,.171),p(j,.205),p(j+1,.205),p(j+1,.171),iron);
  box(x-.188,.194,0,.035,.646,.035,iron)
 }
 box(.779,.194,0,.035,.646,.035,iron);
 trunks.push([-264.469,-9.514,.233]);
 for(const x of [-264.83,-261.92])trunks.push([x,-11.86,.436]);
 at()
}

export function twentyNassau(h){
 hotelRoof(h);
 blade(h);
 storefronts(h);
 chambers(h);
 tables(h)
}
