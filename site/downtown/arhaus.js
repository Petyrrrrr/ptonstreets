// Arhaus at the end of Palmer Square South. The existing 9.15 m brick
// riser supplies the image scale. Dimensions below are visual estimates
// from F1484, F1488, F1490, F1496 and R1508 (July 2024).
const {PI,sin,cos}=Math;
const charcoal=0x302f30,iron=0x242424,stone=0xe6d9c3;

// Schematic interiors. Use a separate view for each glazed bay so the
// light fittings and shelves continue across its individual panes.
function showroom(canvas){
 return canvas('Arhaus gallery',1536,512,g=>{
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  function gradient(a,b,c,d,palette){
   const v=g.createLinearGradient(a,b,c,d);
   palette.forEach((color,j)=>v.addColorStop(j/(palette.length-1),color));
   return v
  }
  function oval(x,y,w,h,color){
   g.beginPath();g.ellipse(x,y,w,h,0,0,2*PI);g.fillStyle=color;g.fill()
  }
  for(let i=0;i<3;i++){
   g.save();g.translate(i*512,0);
   rect(0,0,512,512,gradient(0,0,0,512,['#1b1718','#473c35','#726459','#382f29']));
   const x=[303,20,157][i];
   for(let j=0;j<4;j++){
    const y=154+76*j;
    rect(x,y,167,12,'#342820');
    rect(x,y,167,2,'#b9996c');
    for(let n=0;n<5;n++){
     const u=x+12+n*31,h=31+19*cos(n+j*7+i);
     rect(u,y-h,20,h,gradient(u,0,u+19,0,['#4e443e','#aba08e','#6f6359']));
     oval(u+10,y-h,10,3,'#433938')
    }
   }
   for(let dx of [-4,167])rect(x+dx,48,5,350,'#30231c');
   if(i===0){
    for(let j=0;j<3;j++){
     const u=78+84*j;
     rect(u,313,66,144,'#524034');rect(u+4,319,58,102,'#a28f7d')
    }
    rect(31,373,233,12,'#4d3827')
   }else{
    const u=i===1?148:48,y=i===1?364:392;
    oval(u+151,y+76,170,17,'#312a26');
    for(let dx of [23,267])rect(u+dx,y+56,12,26,'#42362c');
    rect(u,y-39,301,102,gradient(0,y-39,0,y+63,['#bdb0a2','#675546','#a79780','#64584f']));
    for(let n=0;n<3;n++){
     const a=u+11+n*94;
     rect(a,y-46,91,53,gradient(a,y-46,a+30,y+4,['#c8baa4','#8f7969','#756657']));
     rect(a,y+9,92,32,gradient(0,y+9,0,y+41,['#b9a990','#cbb99c','#86725e']))
    }
    for(let dx of [0,274])rect(u+dx,y-21,27,83,'#877567');
    const stem=i===1?71:404;
    rect(stem,265,4,168,'#bd9864');oval(stem+2,433,34,6,'#372a20');
    rect(stem-43,229,88,61,gradient(stem-43,0,stem+45,0,['#ab8966','#ffdda0','#b89977']));
    oval(stem+1,290,44,4,'#efcf9b')
   }
   if(i!==2){
    const mid=i===0?311:228;
    rect(mid,0,3,148,'#8e7255');
    oval(mid,144,119,15,'#947554');oval(mid,142,116,12,'#30281f');
    for(let n=0;n<9;n++){
     const u=mid+117*cos(n*2*PI/9),y=122+12*sin(n*2*PI/9);
     rect(u-1,y,3,24,'#bd9b71');
     const halo=g.createRadialGradient(u,y,0,u,y,24);
     halo.addColorStop(0,'#ffdf9277');halo.addColorStop(1,'#ffe39a00');
     rect(u-24,y-24,48,48,halo);oval(u,y-5,2.7,7,'#fffce1')
    }
   }
   rect(0,0,512,512,gradient(0,0,512,80,['#151620a0','#bbc4cc11','#a4b8c522','#13172281']));
   rect(0,0,512,512,gradient(0,0,0,512,['#151319c0','#12111700','#12182011','#1a182291']));
   g.restore()
  }
 })
}

export function arhausFront(h){
 const {at,xyz,box,wall,quad,floor,pic,canvas,lantern,streetPot,title,displayBay,canopy,directory,pick}=h;
 const center=6.518;
 at(-56.7,-75.1,-PI/2);
 directory.push({name:'ARHAUS',x:-56.7,z:-75.1+center,nx:-1,nz:0,width:22});
 // F1484: three windows on the same axis as the fanlight and door.
 box(center,4.42,.12,9.153,9.972,.168,0xf2dfc4,'brickwork',2.16);
 for(let j=0;j<3;j++){
  const y=5.335+j*3.191;
  box(center,y+.016,.227,2.341,1.85,.135,0xeee4d5);
  wall(center,y+.071,.303,2.262,1.744,0x322f2d);
  for(let side of [-1,1]){
   const x=center+side*.556;
   wall(x,y+.125,.31,1.044,1.636,side===1&&j===1?0x575557:0xa39e91,'lite');
   if(side<0||j!==1)for(let i=-4;i<=4;i++)wall(x+i*.108,y+.134,.316,.021,1.617,0x918d83,'lite');
   box(x,y+.98,.327,1.059,.034,.046,0x4a4841);
   let u=center+side*1.395;
   box(u,y+.039,.244,.405,1.815,.112,0xece0c9);
   box(u,y+.104,.312,.325,1.685,.037,0xc7bdab);
   for(let i=0;i<18;i++)wall(u,y+.139+i*.093,.339,.311,.031,0xe5daca)
  }
  box(center,y+.097,.318,.064,1.69,.063,stone);
  box(center,y-.672,.231,1.149,.462,.131,0x4c4639);
  for(let i=0;i<6;i++)wall(center,y-.608+i*.06,.302,1.069,.022,0x736956)
 }
 // The studio continues beyond the separate, pedimented display in F1496.
 for(let u of [-10.61,-7.31])displayBay(u,3.18,0x312d29,false,Math.round(u));
 canopy(-9.02,6.61,0x262424,2.567);
 title('A R H A U S    S T U D I O',-9.02,2.581,1.085,3.91,.208,'#262424','#ece5da',500);
 box(-12.53,.16,.12,.27,4.27,.254,0xcdb491,'brickwork',2.15);
 const room=showroom(canvas);
 function display(u,w,n,panel=0){
  box(u,.152,.209,w,2.58,.427,charcoal);
  const pane=(w-.312)/n;
  for(let j=0;j<n;j++){
   const x=u+(j-n/2)*pane;
   const start=(panel+j/n)/3,end=(panel+(j+1)/n)/3;
   quad(xyz(x,.566,.436),xyz(x+pane,.566,.436),xyz(x+pane,2.669,.436),xyz(x,2.669,.436),
    pick([0xffefde,0xeceae5,0xf7f2ed,0xffecd9]),room,1,1,1,[start,0,end,0,end,1,start,1]);
   if(j)box(x,.548,.448,.032,2.091,.048,iron)
  }
  for(let s of [-1,1])box(u+s*(w*.5-.079),.15,.45,.158,2.527,.083,charcoal);
  for(let y of [1.411,2.242])box(u,y,.457,w-.292,.036,.038,iron);
  box(u,.478,.451,w,.078,.13,0x393739);
  box(u,.16,.41,w,.064,.134,iron)
 }
 function shade(u,w){
  const a=u-w/2,b=u+w/2,y=2.64,top=3.526,d=1.159;
  quad(xyz(a,y+.303,d),xyz(b,y+.303,d),xyz(b,top,.072),xyz(a,top,.072),0x262529);
  box(u,y,d,w,.31,.046,0x232225);
  for(let x of [a,b])quad(xyz(x,y,.065),xyz(x,top,.065),xyz(x,y+.305,d),xyz(x,y,d),0x201f22);
  floor(u,y+.016,.607,w,1.089,0x231f1e);
  for(let j=0;j<Math.round(w);j++){
   const x=u+w*((j+.5)/Math.round(w)-.5);
   box(x,y,.784,.142,.033,.103,iron);
   box(x,y-.004,.784,.102,.016,.064,0xffe7c0)
  }
 }
 display(-3.09,3.156,4);
 shade(-3.09,3.383);
 const side=.512;
 box(side,.15,.088,1.46,2.96,.172,charcoal);
 wall(side,.572,.207,.821,1.829,0xbeb4a1,'glazing');
 box(side,.501,.235,.958,.084,.129,0x413f3d);
 for(let s of [-1,1]){
  box(side+.644*s,.15,.216,.172,2.975,.132,charcoal);
  for(let y of [2.444,2.688,3.026])box(side+.644*s,y,.259,.199,.042,.113,iron)
 }
 for(let i=0;i<16;i++){
  const a=i*PI/16,b=a+PI/16;
  const pt=(t,r)=>xyz(side+cos(t)*r,2.54+sin(t)*r,.234);
  quad(pt(a,0),pt(a,.445),pt(b,.445),pt(b,0),0x555552,'lite');
  quad(pt(a,.445),pt(a,.497),pt(b,.497),pt(b,.445),iron);
  if(i>0&&i%4===0)quad(pt(a,0),pt(a,.445),pt(a+.046,.445),pt(a,0),0xad9d82)
 }
 for(let s of [-1,1]){
  quad(xyz(side,3.083,.238),xyz(side+s*.846,3.083,.238),xyz(side,3.638,.238),xyz(side,3.638,.238),charcoal);
  quad(xyz(side+s*.868,3.154,.278),xyz(side,3.744,.278),xyz(side,3.617,.278),xyz(side+s*.868,3.044,.278),iron)
 }
 lantern(-.709,3.213);
 // R1508 resolves the depth at the center. A single recessed door is
 // flanked by two splayed returns under one broad unlettered awning.
 box(center,.15,.034,2.76,2.524,.069,iron);
 box(center,.155,.095,1.099,2.417,.102,charcoal);
 wall(center,.722,.153,.866,1.679,0xe6d2b5,'glazing');
 for(let k=-1;k<=1;k++)box(center+.224*k,.724,.161,.023,1.683,.022,charcoal);
 for(let y of [1.128,1.547,1.966])box(center,y,.161,.888,.031,.022,charcoal);
 for(let s of [-1,1]){
  const a=center+s*.558,b=center+s*1.026;
  box(center+s*.227,.253,.153,.412,.377,.024,0x242323);
  box(center+s*.227,.632,.171,.32,.023,.027,0xcca16b,'brass');
  box(a,.15,.124,.09,2.439,.127,iron);
  const strip=(y,t,col,material,d=0)=>quad(xyz(a,y,.122+d),xyz(b,y,.449+d),xyz(b,t,.449+d),xyz(a,t,.122+d),col,material);
  strip(.148,2.647,charcoal);
  strip(.548,2.447,0xb8a48f,'glazing',.011);
  strip(.475,.543,iron,'base',.049);
  strip(1.99,2.027,iron,'base',.023);
  box(center+s*1.226,.15,.254,.441,2.529,.51,charcoal);
  box(center+s*1.226,.15,.278,.475,.134,.531,iron);
  display(center+s*2.722,2.586,2,s>0?2:1)
 }
 box(center+.476,1.079,.246,.026,.438,.034,0xdaae72,'brass');
 for(let y of [1.093,1.498])box(center+.476,y,.204,.029,.035,.122,0xba9258,'brass');
 floor(center,.156,.307,2.034,.534,0xc4b29a,'concrete',1,.4);
 shade(center,8.299);
 box(center,4.192,.239,7.687,.353,.227,stone);
 const key=canvas('arhaus-script',768,160,(g,w,h)=>{
  g.font='600 126px Helvetica, Arial';g.fillStyle='#332b26';g.textAlign='center';g.textBaseline='middle';
  g.fillText('ARHAUS',w/2,h*.54)
 },'leaf');
 pic(key,center+.018,3.488,3.443,.748,.079,0x93857d);
 pic(key,center,3.521,3.443,.748,.127);
 // F1496 shows the second planter at the studio pier, leaving the
 // pediment and the center of the footway clear.
 streetPot(-57.193,-64.553,true);streetPot(-57.222,-80.291,true);
 serviceLane(h)
}

// The public walk stops at the sidewalk. Keep this 5.1 m break between
// the existing walls open. The bollards and right-hand utility steps
// are visible from F1484 through F1490. Rear depths are approximate.
function serviceLane({at,xyz,box,wall,quad,pole,floor,shadow,windowBay}){
 at();
 // The gray crossing runs diagonally through the corner (December 2021
 // east and F1488). Lower the two curb lips at the street, returning to
 // the original 145 mm sidewalk on both sides and beneath the porch.
 const a=[-62.95,.145,-62.45],b=[-62.23,.145,-62.45],c=[-61.74,.019,-62.45];
 const d=[-59.652,.019,-62.45],e=[-59.652,.019,-64.23],f=[-59.652,.145,-64.939],g=[-59.652,.145,-65.64];
 const near=[-58.149,.145,-63.964],far=[-58.149,.145,-59.604];
 const p=[-55.89,.145,-63.964],q=[-55.89,.145,-59.604];
 const i=[-55.89,.145,-65.64],j=[-55.89,.145,-58.58],k=[-62.95,.145,-58.58];
 function slab(v,w,x,y,color=0xf7efe3){
  quad(v,w,x,y,color,'concrete',1,1,1,[v,w,x,y].flatMap(([X,,Z])=>[X/1.77,Z/-1.77]))
 }
 slab(k,far,b,a);slab(k,j,q,far);slab(far,c,b,b,0xccc6b9);
 slab(far,near,d,c,0xbfbcb4);slab(d,near,e,e,0xbfbcb4);slab(q,p,near,far,0xbfbcb4);
 slab(near,f,e,e,0xd2cbbd);slab(near,p,i,g);slab(near,g,f,f);
 for(let [s,t] of [[a,b],[b,c],[c,d],[d,e],[e,f],[f,g]]){
  const foot=([x,,z])=>[x,0,z];
  quad(foot(s),foot(t),t,s,0xc9c3b7)
 }
 floor(-40.397,.019,-61.433,29.846,5.149,0x999b9a,'asphalt',3.88,.821);
 floor(-55.423,.145,-61.514,.934,4.939,0xbfbcb4,'concrete',.6,3);
 quad([-54.956,.145,-59.017],[-53.377,.022,-59.017],[-53.377,.022,-63.986],[-54.956,.145,-63.986],0xbfbcb4,'concrete',1,3);
 // Plain tan return beside the projecting red brick. The sash bays
 // repeat only behind the change of wall finish toward the rear.
 at(-56.7,-64);
 box(3.95,.003,-.044,7.898,14.527,.135,0xcfbd9d,'stucco',2.5);
 for(let x of [8.932,11.813,14.693])for(let j=0;j<3;j++)windowBay(x,5.21+j*3.18,1.38,1.74,0xe4decf,2,j===1);
 box(2.811,.131,.082,.081,14.342,.1,0xdad2bb);
 for(let y of [.434,2.436,6.722,10.756])box(2.811,y,.082,.12,.035,.129,0x938879);
 box(3.462,1.908,.051,.327,.539,.054,0xd2c9ad);
 for(let j=0;j<5;j++)wall(3.462,2.023+j*.062,.084,.244,j===4?.038:.016,0x9a785f);
 for(let [x,y,z] of [[.249,.145,.489],[1.433,.145,.693],[3.461,.02,.578]]){
  pole(x,y,z,.091,1.329,0xe8ab48,.091,10);
  pole(x,y+1.329,z,.091,.031,0xf5cf81,.071,10);
  pole(x,y+1.36,z,.071,.016,0xf5cf81,.002,10)
 }
 // Opposite brick wall. Metal screens, exhaust stacks, service meters
 // and a loading stair stand beyond the restaurant's glazed side doors.
 at(-54.2,-58.9,PI);
 box(-7.991,.006,-2.478,16.03,4.226,4.949,0xefe1cf,'brickwork',2.29);
 box(-7.984,4.169,-2.472,16.06,.154,5.113,0xafa692);
 for(let n=0;n<8;n++)box(-2.66-n*1.338,4.198,.061,.036,1.239,.038,iron);
 for(let n=0;n<7;n++)box(-7.344,4.34+n*.173,.043,9.438,.086,.053,0x3f3a36);
 for(let x of [-3.6,-4.26,-6.297]){
  pole(x,4.205,-.596,.229,1.416,0x9c988e);
  pole(x,5.508,-.596,.271,.123,0xc9c2b3)
 }
 for(let x of [-.769,-2.476,-3.577,-9.721,-13.117]){
  pole(x,.057,.095,.042,4.221,0x918b7f);
  for(let y of [.394,1.458,3.112])box(x,y,.085,.121,.031,.143,0x5d5953)
 }
 box(-4.053,3.517,.131,8.02,.056,.077,0x91897a);
 for(let x of [-2.128,-2.67,-3.199]){
  box(x,.667,.152,.377,.64,.281,0x827f75);
  box(x,.813,.314,.209,.209,.063,0x9e9c91);
  box(x,.073,.097,.069,1.513,.145,0x706962)
 }
 for(let x of [-1.011,-4.487]){
  box(x,2.29,.046,.761,.613,.087,0x49443f);
  for(let n=0;n<8;n++)box(x,2.339+n*.071,.094,.695,.036,.063,0xa8a392)
 }
 box(-6.345,.673,.072,1.669,2.361,.154,0x898276);
 wall(-6.345,.744,.166,1.488,2.164,0x33322f);
 box(-5.824,1.543,.213,.164,.044,.065,0xb1aa99);
 box(-6.367,.719,.693,2.097,.093,1.296,0x69645a);
 for(let n=0;n<4;n++)box(-4.226-n*.316,.158+n*.173,.809,.351,.049,1.111,0x918c80);
 for(let z of [.303,1.315]){
  for(let [x,y] of [[-4.126,.154],[-5.312,.796],[-7.383,.796]])pole(x,.024,z,.028,.899+y,0x47413b);
  box(-6.347,1.661,z,2.136,.048,.053,0x524a41);
  for(let y of [0,.915])quad(xyz(-4.126,.12+y,z),xyz(-5.355,.754+y,z),xyz(-5.355,.801+y,z),xyz(-4.126,.167+y,z),0x4b433a)
 }
 // The opposite building is already drawn in witherspoon-west.js
 // through x=-34.52 at y=10.10. Clad its exposed back, letting the
 // lower shed sit in front. Do not stack another building inside it.
 at(-34.608,-61.433,-PI/2);
 box(-.509,.006,-.061,6.314,10.095,.119,0x8a9698,'stucco',2.726);
 box(-.509,10.075,0,6.395,.108,.29,0xb9bdaf);
 box(-1.044,3.182,.391,.728,9.652,.845,0xbfb5a6,'stucco',2.278);
 box(-1.044,12.819,.391,.842,.075,.961,0x847d6e);
 box(-1.044,12.877,.391,.351,.155,.337,0x6d6761);
 for(let x of [-2.206,1.317]){
  for(let y of [5.155,8.029]){
   box(x,y,.047,.927,1.576,.107,stone);
   wall(x,y+.099,.111,.749,1.39,0x787a72,'lite');
   box(x,y+.733,.131,.806,.051,.087,stone)
  }
 }
 pole(2.243,.025,.119,.053,10.074,0x434843);
 box(-2.747,.006,3.39,1.344,4.856,6.892,0x81847e,'stucco',2.4);
 // Short iron landing and descending rail visible behind the lean-to.
 box(1.07,5.068,.594,1.762,.082,1.159,0x41413c);
 for(let i=0;i<=5;i++)pole(.24+i*.337,5.07,1.117,.021,.893,0x42423d);
 box(1.087,5.931,1.117,1.772,.045,.041,0x46443f);
 for(let i=0;i<6;i++)box(.1-i*.274,4.914-i*.161,.594,.276,.04,1.126,0x363934);
 quad(xyz(-1.482,4.928,1.119),xyz(.232,5.925,1.119),xyz(.232,5.974,1.119),xyz(-1.482,4.977,1.119),iron);
 for(let [x,height,reach] of [[-2.11,4.905,6.996],[.183,2.984,5.117]]){
  const a=x-1.659,b=x+1.659;
  quad(xyz(a,height,reach),xyz(b,height-.51,reach),xyz(b,height-.51,0),xyz(a,height,0),0x585955);
  quad(xyz(a,height,reach),xyz(b,height-.51,reach),xyz(b,height-.417,reach),xyz(a,height+.093,reach),0xbdb9ae);
  box(b-.049,.022,reach-.075,.099,height-.471,.103,0x898881)
 }
 for(let j=0;j<2;j++){
  const y=3.734+j*.243;
  quad(xyz(-2.46,y,7.707),xyz(2.45,y-.26,8.941),xyz(2.45,y-.231,8.941),xyz(-2.46,y+.029,7.707),0x7c766a)
 }
 // The 2024 container is representative. Temporary construction
 // fencing, portable toilet and plastic barricades are omitted.
 const x=.694,z=9.241;
 shadow(x,.034,z,3.923,5.62);
 box(x,.113,z,2.003,1.953,3.757,0x342f30);
 box(x,2.011,z-.186,1.614,.729,3.188,0x3c3534);
 for(let s of [-1,1]){
  const a=x+s*1.001,b=x+s*.796;
  quad(xyz(a,2.031,z+1.853),xyz(b,2.736,z+1.451),xyz(b,2.736,z-1.772),xyz(a,2.031,z-1.772),0x3c3534);
  box(a,.184,z+1.858,.101,1.899,.115,iron)
 }
 quad(xyz(x-1.001,2.031,z+1.853),xyz(x+1.001,2.031,z+1.853),xyz(x+.796,2.736,z+1.451),xyz(x-.796,2.736,z+1.451),0x40383a);
 for(let y of [.448,1.082,1.916])box(x,y,z+1.89,2.069,.081,.102,iron);
 wall(x,2.452,z+1.641,.727,.109,0xe8dfc5);
 for(let [dx,y] of [[-.424,1.494],[.069,1.372],[.37,1.604],[.089,.793]])wall(x+dx,y,z+1.888,.131,.061,0xb4ae9c);
 at()
}
