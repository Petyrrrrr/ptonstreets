// Nassau Inn, Palmer Square East. Metres. Forward KartaView 1506, 1514,
// 1520, 1538, 1545. Reverse views B1561–1576, R1568 and R1575.
// The original passage had a single 15 m opening. The masonry arc springs
// from two curbside rows of piers. Flat arcades flank the carriageway.
export function innBrick(canvas){
 return canvas('Inn buff brick',1024,1024,(c,w,h)=>{
  let state=42621;
  const rnd=()=>((state=state*16807%2147483647)/2147483647);
  const W=w/12,H=h/36;
  c.fillStyle='#d9ccb6';c.fillRect(0,0,w,h);
  for(let j=0;j<36;j++){
   for(let i=0;i<12;i++){
    const x=(i-(j%2)*.5)*W,y=j*H;
    const m=3.18+rnd(),a=1.75+rnd(),d=Math.floor(rnd()*29-14);
    const col='rgb('+(183+d)+','+(137+d)+','+(101+d*.89)+')';
    for(let edge of (i===0&&j%2?[0,w]:[0])){
     const l=x+edge+a,t=y+a;
     c.fillStyle='#886b50';c.fillRect(l-.7,t-1,W-m+1.4,H-m+1.3);
     c.fillStyle=col;c.fillRect(l,t,W-m,H-m);
     c.fillStyle='#edd5b354';c.fillRect(l,t+H-m-1.33,W-m,1.33);
     c.fillStyle='#fff3d71c';c.fillRect(l+1,t,.85,H-m);
    }
   }
  }
  for(let j=0;j<76842;j++){
   c.fillStyle=j%3?'#4726151a':'#f8efd830';
   c.fillRect(w*rnd(),h*rnd(),.76+3*rnd(),.67+2*rnd())
  }
 })
}

export function innBridge(g){
 const {T,mats,at,xyz,quad,wall,floor,box,pole,canvas,shadow,solids,landmarks}=g;
 const {abs,sin,cos,PI,sqrt}=Math;
 const x0=-64,z0=-106.4,south=z0+6,north=z0-6;
 const half=4.43,pierWidth=.76,side=half+pierWidth/2,base=.148;
 const spring=3.692,crown=4.543,rise=crown-spring;
 const radius=(half*half+rise*rise)/(2*rise);
 const head=x=>crown-radius+sqrt(radius*radius-x*x);
 const cornice=5.46,lampY=3.216,west=7.9,east=7.3;
 const masonry=innBrick(canvas),paint=0xe5d8b9,ivory=0xf8f5e9;
 const black=0x2b2926,steel=0x514c41,copper=0x675344;
 const light='Inn lanterns',glass='Inn lantern panes',sash='Inn sash glass';
 mats.set(light,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
 mats.set(glass,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.18,metalness:.32,color:0xf3e7c6,transparent:true,opacity:.30,depthWrite:false}));
 mats.set(sash,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,metalness:.35,roughness:.217}));
 const l=landmarks.inn={};
 for(let sign of [-1,1]){
  const prefix=sign<0?'left':'right';
  l[prefix+'Foot']=[x0+sign*half,base,south];
  l[prefix+'Spring']=[x0+sign*half,spring,south];
  l[prefix+'Lamp']=[x0+sign*side,lampY,south+.32];
 }
 l.crown=[x0,crown,south];l.cornice=[x0,cornice,south];

 // Trapezoidal glass cases, frames, roofs, crown finials and mounting arms.
 function lamp(x,y,z){
  const pt=(size,a,b,h)=>xyz(x+a*size,h,z+b*size);
  const bottom=y-.198,top=y+.153,r=.091,R=.164,cap=y+.312;
  function bar(a,b){
   const L=h=>r+(R-r)*(h-bottom)/(top-bottom);
   const p=(h,u,v)=>xyz(x+a*L(h)+u,h,z+b*L(h)+v);
   for(const m of [-1,1]){
    quad(p(bottom,-.012,m*.012),p(bottom,.012,m*.012),p(top,.012,m*.012),p(top,-.012,m*.012),black);
    quad(p(bottom,m*.012,-.012),p(bottom,m*.012,.012),p(top,m*.012,.012),p(top,m*.012,-.012),steel)
   }
  }
  for(const a of [-1,1])for(const b of [-1,1]){
   const u=-b,v=a;
   quad(pt(r,a,b,bottom),pt(r,u,v,bottom),pt(R,u,v,top),pt(R,a,b,top),ivory,glass);
   quad(pt(R+.011,a,b,top+.017),pt(R+.011,u,v,top+.017),pt(.036,u,v,cap),pt(.036,a,b,cap),a===1?steel:black);
   bar(a,b)
  }
  box(x,bottom-.022,z,r*2+.029,.035,r*2+.029,black);
  box(x,top-.009,z,2*R+.052,.034,2*R+.052,black);
  box(x,cap-.019,z,.103,.035,.103,copper);
  pole(x,cap,z,.027,.092,black,.013,7);
  pole(x,cap+.055,z,.06,.019,steel,.049,8);
  pole(x,bottom-.087,z,.032,.088,black,.063);
  pole(x,bottom-.125,z,.036,.041,copper,.023);
  for(let s of [-1,1]){
   box(x+.043*s,bottom,z,.018,.121,.022,black);
   box(x+.043*s,bottom+.103,z,.038,.128,.038,0xffe9b6,light);
  }
  {
   box(x,bottom-.227,.04,.105,.354,.083,black);
   box(x,bottom-.095,.168,.042,.044,.307,black);
   pole(x,bottom-.185,z,.023,.094,copper,.033,6)
  }
 }
 // Six-sided drops beneath the plaster gallery. The center west fitting
 // hangs closer to the ceiling to leave the entrance lettering visible.
 function pendant(x,y,z){
  const low=y-.183,high=y+.143,cap=y+.274;
  const p=(i,r,Y)=>xyz(x+r*cos(i*PI/3),Y,z+r*sin(i*PI/3));
  for(let i=0;i<6;i++){
   quad(p(i,.096,low),p(i+1,.096,low),p(i+1,.179,high),p(i,.179,high),i%2?0xffda89:0xffedbf,light,1,1,.69);
   quad(p(i,.211,high+.014),p(i+1,.211,high+.014),p(i+1,.038,cap),p(i,.038,cap),i%2?0x5d4934:0x392d27);
   for(let s of [-1,1])quad(p(i+s*.102,.106,low-.007),p(i,.113,low-.007),p(i,.198,high+.009),p(i+s*.06,.193,high+.009),black)
  }
  for(let [Y,r,h,t] of [[low-.031,.087,.041,.122],[low-.073,.038,.041,.085],[low-.116,.013,.046,.044],[high-.01,.197,.034,.21],[cap,.058,.032,.075],[cap+.032,.033,.04,.028]])
   pole(x,Y,z,r,h,steel,t,6);
  // Oval chain links alternate on perpendicular planes.
  const chain=spring-cap-.067,n=Math.round(chain/.054);
  if(n<4)pole(x,cap+.067,z,.012,chain,black,.012,6);
  else for(let j=0;j<n;j++){
   const pt=(a,k)=>xyz(x+(j%2?.002:k*.018*cos(a)),cap+.067+chain/n*(j+.5+k*.74*sin(a)),z+(j%2?k*.018*cos(a):.002));
   for(let t=0;t<10;t++){
    const a=t*PI/5,b=a+PI/5;
    quad(pt(a,1),pt(b,1),pt(b,.59),pt(a,.59),t>2&&t<6?steel:black)
   }
  }
  pole(x,spring-.061,z,.05,.062,steel,.117,12);
  floor(x,spring-.004,z,1.78,-1.79,0xffdd9c,wash)
 }
 // Barely raised bronze plaque visible to the left of the south opening.
 const plate=canvas('Inn bronze plaque',256,316,(c,w,h)=>{
  c.fillStyle='#332b26';c.fillRect(0,0,w,h);c.strokeStyle='#a38961';
  c.lineWidth=5;c.strokeRect(7,7,w-14,h-14);
  c.textAlign='center';c.fillStyle='#bea36e';c.font='bold 23px Georgia';
  c.fillText('NASSAU INN',128,71);
  c.font='17px Georgia';c.fillText('PALMER SQUARE',128,103);
  // Only the plaque outline is legible. Short strokes stand in for fine print.
  for(let j=0;j<11;j++){
   const l=j%5===4?65:90+j%3*2;
   c.fillStyle='#927b58';c.fillRect(128-l,141+j*10,2*l,2)
  }
 });
 const soffit=canvas('Inn painted soffit',512,512,(c,w,h)=>{
  c.fillStyle='#fff9ee';c.fillRect(0,0,w,h);
  for(let i=1;i<5700;i++){
   c.fillStyle=i%2?'#fff6e30a':'#705f4707';
   c.fillRect((i*71.763)%w,(i*57.34)%h,5+i%13,4+i%11)
  }
 });
 // Plaster picks up the square lamps without adding real-time point lights.
 const wash=canvas('Inn diffuse lamp spill',192,192,(c,w,h)=>{
  const tint=c.createRadialGradient(96,96,0,96,96,95);
  tint.addColorStop(0,'#ffedc074');tint.addColorStop(.24,'#ffefbc3d');
  tint.addColorStop(.55,'#ffdf941a');tint.addColorStop(1,'#ffdf9400');
  c.fillStyle=tint;c.fillRect(0,0,w,h)
 },'shade');
 const plaster=mats.get(soffit);
 plaster.emissive.setHex(0x100a08);
 const wine=0x682e2a;
 // Arc spans the carriageway only. The ceiling is gently darkened at depth.
 at(x0,z0);
 const n=132,point=(j,y,z)=>xyz(-half+2*half*j/n,y,z);
 for(let j=0;j<n;j++){
  const a=-half+2*half*j/n,b=-half+2*half*(j+1)/n;
  const A=head(a),B=head(b);
  for(const [near,far,tint] of [[-6,-5.383,wine],[-5.383,-3.71,0xbeb6ae],[-3.71,3.71,0xa6a099],[3.71,5.383,0xbeb6ae],[5.383,6,wine]]){
   const e=far<=-5.383||near>=5.383?.0:.051;
   quad(point(j,A+e,near),point(j+1,B+e,near),point(j+1,B+e,far),point(j,A+e,far),tint,soffit,.032,(far-near)*.45)
  }
  for(let depth of [-1.976,1.976]){
   quad(point(j,A+.05,depth-.013),point(j+1,B+.05,depth-.013),point(j+1,B+.05,depth+.013),point(j,A+.05,depth+.013),0x9f9383)
  }
  for(let s of [-1,1]){
   const z=s*5.383;
   quad(point(j,A,z),point(j+1,B,z),point(j+1,B+.051,z),point(j,A+.051,z),0x502320)
  }
 }
 // Narrow center conduit, three pairs of ceiling lights and a dome fitting.
 box(0,crown+.023,0,.031,.024,11.23,0x81766b);
 for(let d of [-3.982,0,3.982])for(let x of [-2.015,2.015]){
  const y=head(x);
  box(x,y-.063,d,.235,.168,.282,0xae9e85);
  box(x,y-.095,d,.195,.039,.213,0xf0ddbb);
  box(x,y-.107,d,.173,.022,.188,0xffe4a1,light);
  box(x,y-.113,d,.128,.013,.143,0xfff5d6,light);
  for(let j=0;j<32;j++){
   const a=x-1.3+2.6*j/32,b=a+2.6/32;
   const P=(u,s)=>xyz(u,head(u)+.042,d+s*1.30);
   const s=j/32,t=s+1/32;
   quad(P(a,-1),P(b,-1),P(b,1),P(a,1),0xffe6b3,wash,1,1,1,[s,0,t,0,t,1,s,1]);
  }
 }
 pole(0,crown-.046,0,.148,.078,steel,.16,14);
 pole(0,crown-.092,0,.103,.054,black,.145,14);
 box(0,crown-.096,0,.097,.012,.097,0xe0cea8);

 const pierZ=[5.47,1.84,-1.84,-5.47];
 for(let sideSign of [-1,1]){
  const x=side*sideSign,edge=sideSign<0?-west:east;
  const span=abs(edge)-half,center=(edge+half*sideSign)/2;
  box(center,spring,0,span,.7,11.97,0xd8cabf,soffit,2.4);
  box(sideSign*(half+.013),spring-.033,0,.036,.148,11.967,0xa19584);
  for(let [j,z] of pierZ.entries()){
   const outside=j===0||j===3;
   const d=outside?1.06:.917;
   box(x,.114,z,pierWidth,spring-.112,d,0xffe9db,masonry,2.56);
   // Stepped corner reveals and projecting returns on the outside piers.
   if(outside){
    const az=z>0?1:-1,q=x+sideSign*.33;
    box(q,.149,z+az*(d/2+.017),.098,3.598,.038,0xfff4d9,masonry,2.56);
    box(q-sideSign*.074,.149,z+az*(d/2+.004),.043,3.602,.011,0xc9a788,masonry,2.56);
    box(q-sideSign*.137,.149,z+az*(d/2+.014),.084,3.602,.031,0xffefd5,masonry,2.56)
   }
   solids.push([x0+x-pierWidth/2,z0+z-d/2,x0+x+pierWidth/2,z0+z+d/2]);
   // A cast iron downpipe and clamps rise in the middle bay on the west.
   if(j===2&&sideSign<0){
    pole(x+.142,.147,z-.49,.049,3.61,0x584939,.049,10);
    for(let y of [.41,1.81,3.48])pole(x+.142,y,z-.49,.059,.037,black,.059,10)
   }
   shadow(x,.165,z,2.123,2.391);
   shadow(x,.166,z,1.376,1.776);
   if(outside)box(edge-sideSign*.215,.145,z*1.04,.43,3.623,.621,0xffffff,masonry,2.56);
  }
  for(let z of [-1.84,1.84]){
   box(center,spring-.018,z,span,.023,.033,0xb1a28c);
   for(let d of [-1,1])box(center,spring-.024,z+.042*d,span,.027,.027,0xfaf3de)
  }
  for(let s of [-1,1])box(center,spring-.057,s*5.745,span,.068,.51,wine);
  for(let z of [-3.652,0,3.652]){
   pendant(sideSign<0?-6.204:6.105,z===0?(sideSign<0?3.218:3.219):2.827,z)
  }
  shadow((x+edge)/2,.154,0,5.533,18.662)
 }
 shadow(0,.019,0,17.6,20.4);shadow(0,.02,0,11.03,15.4);
 // Continuous upper body, with narrow rebates at the four window bays.
 const body=(east-west)/2,width=east+west;
 box(body,4.608,0,width,.878,11.92,0xdbc0ab,masonry,2.56);
 box(body,5.472,0,width,8.997,11.816,paint,'stucco',2.78);
 box(body,14.427,0,width+.15,.191,12.001,ivory);
 box(body,14.602,0,width+.392,.137,12.253,0x56554d);
 box(body,14.724,0,width+.179,.338,12.021,0x7b7767);
 for(let dir of [1,-1]){
  at(x0,z0+dir*6,dir===1?0:PI);
  const edgeL=dir===1?-west:-east,edgeR=dir===1?east:west;
  const left=-half,right=half;
  // Horizontal mortar lines continue across the shoulders above the arch.
  function face(x,y,b,Y){
   const coords=[x/2.56,y/2.56,b/2.56,Y/2.56,b/2.56,cornice/2.56,x/2.56,cornice/2.56];
   quad(xyz(x,y,0),xyz(b,Y,0),xyz(b,cornice,0),xyz(x,cornice,0),0xffffff,masonry,1,1,1,coords);
  }
  face(edgeL,spring,left,spring);face(right,spring,edgeR,spring);
  const soldierColors=[0xb48c72,0xb58f75,0xb78c69,0xa9846b,0xbc947d,0xb18868,0xb98461,0xba9579];
  // Individually oriented soldier bricks. The exposed fan follows the radius.
  function brick(a,b,A,B,slopeA,slopeB,j){
   const d=.361;
   const P=(x,h,k,t,z)=>xyz(x+k*t,h+t,z);
   const F=(u,v,z)=>P(a+u*(b-a),A+(B-A)*u,slopeA+(slopeB-slopeA)*u,v,z);
   quad(F(0,0,.005),F(1,0,.005),F(1,d,.005),F(0,d,.005),0xc7b698);
   const c=soldierColors[(j*17+Math.floor(j/7))%soldierColors.length];
   const depth=.013+.0025*(j%3);
   quad(F(.056,.008,depth),F(.944,.008,depth),F(.944,d-.006,depth),F(.056,d-.006,depth),c,'base',1,1,.91);
   quad(F(.056,.008,.005),F(.944,.008,.005),F(.944,.008,depth),F(.056,.008,depth),0x8b6853);
   quad(F(.944,.008,depth),F(.944,.008,.005),F(.944,d-.006,.005),F(.944,d-.006,depth),0x85634b)
  }
  for(let j=0;j<n;j++){
   const a=left+half*2*j/n,b=left+half*2*(j+1)/n;
   face(a,head(a),b,head(b));brick(a,b,head(a),head(b),a/radius,b/radius,j)
  }
  for(let s of [-1,1]){
   const edge=s<0?edgeL:edgeR,span=abs(edge)-half,center=(edge+s*half)/2;
   box(center,spring-.024,-.195,span,.024,.39,wine);
   const count=Math.round((span-.122)/.067),w=(span-.122)/count;
   for(let j=0;j<count;j++){
    const a=(s<0?edge:half+.122)+w*j;
    brick(a,a+w,spring,spring,0,0,j)
   }
   box(center,4.473,.011,span*.659,.065,.048,0xb59272);
   lamp(s*side,lampY,.32);
   const X=edge-s*.247;
   box(X,.21,.046,.093,3.472,.104,0xe2d8bc);
   box(X,3.68,.06,.093,.143,.139,0xcec4ab);
   box(X,3.799,.092,.093,1.643,.091,0xe2d8bc);
   for(let h of [.711,2.511,4.133])box(X,h,.084,.111,.046,.127,0xb8b097)
  }
  if(dir===-1){
   for(let sign of [-1,1]){
    const x=-side+sign*.065;
    pole(x,.154,.103,.041,1.189,0xb3765d,.041,12);
    pole(x,1.307,.103,.052,.062,0x85625b,.052,12);
    for(let h of [.288,.968])box(x,h,.103,.096,.044,.114,0x4f4842)
   }
  }
  if(dir===1){
   box(-side,1.382,.045,.401,.423,.079,0x514234);
   wall(-side,1.385,.094,.37,.419,ivory,plate);
   box(-side,1.803,.053,.136,.046,.091,copper);
   box(-half+.18,spring-.232,-.408,.35,.073,.122,ivory);
   pole(-half+.316,spring-.324,-.409,.102,.123,ivory,.101,12);
   pole(-half+.316,spring-.426,-.409,.031,.103,0x343333,.097,12);
  }
  // The photographed upper bridge is panelled plaster with plain double
  // hung windows and intake grilles. No shutters on either elevation.
  const center=body*dir;
  box(center,cornice,.033,width+.049,.162,.207,0xd6cbb4);
  box(center,cornice+.128,.101,width+.077,.081,.178,0x45443d);
  box(center,cornice+.209,.083,width+.098,.025,.256,0x858276);
  for(let y of [7.64,10.795,13.934]){
   box(center,y,-.079,width,.023,.056,0xccbea8)
  }
  for(let v of [-6.85,-2.27,.063,2.331,6.719]){
   const x=v*dir;
   box(x,5.579,-.029,.092,8.944,.153,0xefe1c3);
   box(x-.048,5.607,-.049,.019,8.734,.11,0xccc0a7)
  }
  for(let i=0;i<4;i++)for(let level=0;level<3;level++){
   const x=[-4.765,-1.455,1.822,5.135][i]*dir;
   const y=6.436+3.132*level;
   box(x,y-.561,-.027,.927,.369,.142,0xc9b897);
   for(let q=0;q<9;q++)box(x,y-.538+q*.036,.056,.875,.019,.043,0xe2d5b3);
   box(x,y-.029,-.045,.963,1.423,.113,ivory);
   wall(x,y+.029,.019,.865,1.297,level%2===i%2?0x8e978d:0x7c857e,sash);
   wall(x,y+.087,.024,.806,.413+((i+level)%4)*.163,0x777e73,sash);
   box(x,y+.661,.025,.904,.034,.029,0xceccc0);
   for(let s of [-1,1])box(x+s*.459,y-.006,.022,.047,1.396,.058,ivory);
   box(x,y-.049,.015,.99,.055,.143,ivory)
  }
 }
 at()
}
