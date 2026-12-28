// The service lane at 2 Nassau and the break at Bank Street are separate
// openings. Neither building should extend across its neighbour's drive.
const {PI,sin,cos}=Math;
const white=0xfcfaf0,stone=0xe3ddcd,iron=0x292e2e,smoke=0x45494c,
 slate=0x605e5e,shutter=0x394141,navy=0x142949;

function details({xyz,quad,box,wall,canvas,floor,boards,slates,rake}){
 // Stylised house listings in the two estate offices, without listing text,
 // people, advertisements or third-party photos.
 const cards=canvas('Bayard listings',512,512,c=>{
  c.fillStyle='#3b4346';c.fillRect(0,0,512,512);
  const paint=['#c8b9a4','#985b4b','#dbc8b6','#e0dccd','#988676','#e6dbca'];
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
   const k=3*j+i,x=11+166*i,y=10+166*j;
   c.fillStyle='#c9c5ba';c.fillRect(x,y,156,156);
   c.fillStyle='#849399';c.fillRect(x+7,y+6,142,82);
   c.fillStyle='#677263';c.fillRect(x+7,y+61,142,27);
   c.fillStyle=paint[k%6];c.fillRect(x+39,y+40,75,35);
   c.fillStyle='#484746';c.beginPath();c.moveTo(x+31,y+43);c.lineTo(x+79,y+18);c.lineTo(x+121,y+43);c.fill();
   c.fillRect(x+71,y+57,10,18);
   for(let u of [45,57,88,101])c.fillRect(x+u,y+48,7,10);
   c.fillStyle='#36404c';c.fillRect(x+14,y+99,111,6);
   c.fillStyle='#928d86';
   for(let row=0;row<4;row++)c.fillRect(x+14,y+114+8*row,107+18*sin(row*63+k),3)
  }
 });
 function door(x,y,z,w,h,col,glass='glazing'){
  box(x,y,z+.04,w+.19,h+.09,.095,col);
  const panel=glass==='lite'?0x364141:0xbfbcaa;
  wall(x,y+.35,z+.101,w-.12,h-.48,panel,glass,1,1,.58);
  wall(x,y+.02,z+.113,w-.12,.25,0x514d48);
  box(x+w*.35,y+.83,z+.16,.036,.48,.056,0xc29966,'brass');
  box(x,y,z+.139,w+.26,.059,.34,stone)
 }
 // Horizontal ridge, with gable ends closing the two exposed returns.
 function pitch(width,depth,eave,peak,col=slate){
  const d=depth/2,l=-width/2-.14,r=width/2+.14;
  for(const s of [-1,1]){
   const z=-d+s*(d+.22);
   quad(xyz(l,eave,z),xyz(r,eave,z),xyz(r,peak,-d),xyz(l,peak,-d),col,slates,width/2.72,depth/3.1);
   const u=s*width/2;
   const w=depth/1.45,t=(peak-eave)/1.45;
   quad(xyz(u,eave,-depth),xyz(u,eave,0),xyz(u,peak,-d),xyz(u,peak,-d),
    white,boards,1,1,.93,[0,0,w,0,w/2,t,w/2,t]);
   // Close the horizontal joint and the soffit behind both rakes.
   box(u,eave-.091,-d,.124,.161,depth+.061,white);
   for(const b of [-1,1]){
    const v=-d+b*(d+.219),a=s*(width/2+.122);
    quad(xyz(a,eave,v),xyz(a,peak,-d),xyz(a,peak-.123,-d),xyz(a,eave-.123,v),white)
   }
  }
  box(0,peak-.04,-d,width+.4,.094,.225,smoke);
  box(0,eave-.16,.075,width+.35,.174,.44,white);
  box(0,eave-.255,.033,width+.19,.091,.25,stone)
 }
 function crossGable(x,z,w,d,y,h){
  const l=x-w/2,r=x+w/2,t=y+h;
  const W=w/1.42,H=h/1.42;
  quad(xyz(l,y,z),xyz(r,y,z),xyz(x,t,z),xyz(x,t,z),white,boards,
   1,1,.93,[0,0,W,0,W/2,H,W/2,H]);
  for(const s of [-1,1]){
   const u=x+s*(w/2+.114);
   quad(xyz(u,y,z+.14),xyz(x,t+.108,z+.14),xyz(x,t+.108,z-d),xyz(u,y,z-d),slate,slates,w/3,d/2.4);
   rake(u,y,x,t+.11,z+.15,.201,white);
   rake(u-s*.17,y,x,t-.13,z+.152,.055,stone)
  }
 }
 return {cards,door,pitch,crossGable}
}

// 2–4 Nassau. The small street-level office and raised entrance share
// a shell. The stair has its own collision up to the riser at the walk.
function whitePorch(h){
 const {shell,at,box,pole,wall,quad,xyz,shadow,floor,solids,sash,boards,
  shopPin,door,pitch,shade,crossGable,cards,mark,lantern}=h;
 const x=-330.54,z=-15.55,W=13.16,deck=1.383,front=1.84,run=1.99,n=6;
 shell(x-W/2,x+W/2,-31.5,z,9.7,white,boards,1.42);
 shell(x-W/2,x+W/2,-37.25,-31.5,7.72,0xf1e4cd,boards,1.42);
 shell(-333.6,-324,-41.1,-37.25,7.36,0xe1dac5,'stucco');
 at(x,z);pitch(W,15.95,9.68,12.48);
 for(const s of [-1,1]){
  box(3.83*s,.05,.054,5.562,1.61,.133,0xd5c4ae,'stucco');
  box(3.83*s,1.63,.052,5.654,.153,.293,white);
  box(6.462*s,1.74,.047,.232,7.77,.108,white);
  const u=3.82*s;
  box(u,9.684,-2.184,3.165,1.337,3.648,white,boards,1.42);
  crossGable(u,-.36,3.773,7.4,10.979,1.461);
  for(let i=-1;i<=1;i++)sash(u+i*.962,9.886,.843,.978,-.36,{cols:2,rows:3,sill:false});
  box(u,9.743,-.243,3.352,.128,.411,stone);
  for(let i=1;i<=2;i++){
   const u=s*i*2.56;
   sash(u,6.44,1.107,2.016,0,{rows:6,shutter,shade:i===2?.23:0});
   box(u,8.53,.086,1.48,.121,.253,white);
   if(s<0)sash(u,2.355,1.18,2.25,0,{rows:6,shutter});
   else sash(u,3.892,1.168,1.089,0,{rows:3,shutter});
  }
 }
 // The upper bay opens onto a balustrade above the entrance.
 box(0,5.492,.557,3.119,3.633,1.114,white,boards,1.421);
 box(0,9.095,.631,3.325,.171,1.335,stone);
 for(let i=-1;i<=1;i++)sash(i*.94,6.11,.763,2.312,1.115,{cols:2,rows:6});
 for(let i=-10;i<=10;i++)box(i*.174,5.522,1.941,.058,.861,.057,white);
 box(0,6.345,1.941,3.779,.104,.143,white);
 for(const side of [-1,1]){
  const u=side*1.828;
  for(let j=1;j<11;j++)box(u,5.52,j*.183,.055,.851,.055,white);
  box(u,6.345,.97,.137,.106,1.968,white);
  box(u,5.513,1.941,.168,1.026,.166,white);
  box(u,6.476,1.941,.212,.093,.212,stone)
 }
 for(let u of [-5.35,-3.47]){
  sash(u,.36,1.211,.861,.072,{cols:3,rows:2,col:smoke});
 }
 shade(-4.41,1.296,.157,3.872,.845,.378,navy,.149);
 // The landing reaches the top of six treads. Handrails follow the
 // pitch back to the projecting round columns.
 box(0,.14,front/2,3.66,deck-.14,front,0xb7b0a6,'stucco');
 box(0,deck-.12,front/2,3.79,.145,front+.09,white,'concrete',2.18);
 box(0,4.993,.92,4.112,.39,2.206,white);
 box(0,5.347,.944,4.299,.142,2.32,stone);
 box(0,5.474,.938,4.406,.081,2.366,smoke);
 for(let i=0;i<15;i++)box((i-7)*.258,5.22,2.042,.099,.116,.152,stone);
 for(let i=0;i<n;i++){
  const t=(i+1)/n,y=.146+(deck-.146)*t,a=front+run*(1-t);
  box(0,.142,a+run/(2*n),2.464,y-.142,run/n,0xb8b1a6);
  box(0,y-.024,a+run/(2*n),2.52,.048,run/n+.037,white,'concrete',2.18)
 }
 for(const s of [-1,1]){
  const u=s*1.243;
  pole(s*1.56,deck+.114,1.597,.184,4.704-deck,white,.156,12);
  for(const y of [deck,4.815])box(s*1.56,y,1.597,.49,.19,.49,white);
  for(let j=0;j<=14;j++){
   const q=j/14,p=front+q*run,y=deck-(deck-.146)*q;
   const size=j%14===0?.126:.047;
   box(u,y,p,size,.931,size,white)
  }
  const a=d=>xyz(u+d,deck+.93,front),b=d=>xyz(u+d,1.075,front+run);
  for(let d of [-.044,.044]){
   const p=(y,t)=>xyz(u+d,y,t);
   quad(p(deck+.818,front),p(.963,front+run),p(1.072,front+run),p(deck+.927,front),white)
  }
  quad(a(-.044),b(-.044),b(.044),a(.044),white);
  box(u,1.033,front+run,.196,.091,.191,white);
  for(let j=0;j<9;j++)box(s*1.711,deck,.17+j*.16,.053,.855,.055,white);
  box(s*1.711,deck+.836,.817,.11,.103,1.494,white);
  sash(s*.841,deck+.256,.347,1.898,.047,{cols:1,rows:5,sill:false});
  lantern(s*1.192,3.66)
 }
 door(0,deck+.027,.006,1.041,2.91,smoke,'lite');
 sash(0,4.437,1.94,.308,.052,{cols:6,rows:1,sill:false});
 shadow(0,.154,1.91,5.5,5.5);
 // Stop at the actual railings and columns. The entrance is reachable
 // from the sidewalk up to the landing, never through the door.
 for(const s of [-1,1]){
  const u=x+s*1.243,v=x+s*1.571;
  solids.push([v-.245,z,v+.245,z+front],[u-.051,z+front,u+.051,z+front+run])
 }
 h.walks?.push([-336.3,z+.13,-324.04,-13.239]);
 h.steps?.push([x-1.276,z+.084,x+1.276,z+front+run+.05,deck+.135]);

 // Blue right-hand display. The finder targets the office on the walk.
 const u=4.253;
 box(u,.145,.25,4.443,3.201,.5,white);
 for(let v of [3.677,5.399]){
  box(v,.455,.564,1.626,2.267,.144,navy);
  wall(v,.552,.648,1.52,1.995,white,cards)
 }
 door(2.445,.15,.491,.69,2.353,navy);
 const edge=shade(u,2.665,.605,4.523,1.177,.654,navy,.289);
 mark('sotheby',u,2.677,edge,2.083,.256);
 mark('callaway',u,3.394,1.081,3.985,.194);
 box(u,3.345,.56,4.47,.271,1.013,navy);
 mark('four',2.445,2.179,.619,.156,.197);
 shopPin('Callaway Henderson Sotheby’s International Realty','4 Nassau St',x+u,z+.642,4.49);
 solids.push([x+1.975,z,x+6.5,z+.656]);
 at(-337.12,-23.525,-PI/2);
 for(let i=0;i<5;i++)for(let y of [2.376,6.403]){
  const v=(i-2)*3.026;
  sash(v,y,1.07,2.084,0,{rows:6,shutter})
 }
 at();floor(-330.54,.145,-14.525,W,2.05,0xe4decd,'concrete',7.6,1.21)
}

// 6–10 Nassau. The low connector, dormers, gabled centre and tall end
// chimneys are all visible from the west approach (B1390 and W627).
function whiteGable(h){
 const {shell,at,xyz,quad,box,wall,pole,floor,solids,sash,boards,slates,fanlight,
   mark,shopPin,door,pitch,shade,crossGable,cards,interior}=h;
 const x=-310.44,z=-15.21,W=16.86,d=16.52;
 const sage=0x456551,pewter=0x68716c,blue=0x244686;
 shell(-323.96,-318.87,-32.37,-13.68,4.272,0xe0dace,'stucco');
 shell(-323.96,-318.87,-42.91,-32.37,3.457,0xc8bdaa,'stucco');
 shell(-318.87,-302.798,z-d,z,7.934,white,boards,1.43);
 shell(-318.87,-304.763,-43.39,z-d,4.613,0xebe1cf,'stucco');
 shell(-317.22,-311.4,-40.45,z-d,7.218,0xe1dacd,boards,1.43);
 at(x,z);
 box(0,.024,.805,W,3.976,1.61,pewter);
 solids.push([x-W/2,z,x+W/2,z+1.61]);
 box(0,3.864,.903,W+.16,.238,1.822,0x50574f);
 box(0,4.083,.868,W+.294,.139,1.818,0xd6d1c3);
 box(0,4.212,.792,W+.409,.074,1.986,0x737878);
 for(const s of [-1,1]){
  box(8.281*s,4.226,.063,.261,3.564,.14,white);
  for(const i of [1,2])sash(s*3.178*i,4.808,1.052,2.176,.01,{shutter,rows:6,shade:i===2?.15:.05});
 }
 sash(0,4.808,1.106,2.176,.01,{shutter,rows:6});
 pitch(W,d,7.941,12.403,0x69686a);
 crossGable(.413,.035,6.062,5.896,7.891,4.208);
 for(const s of [-1,1]){
  const u=.413+s*.56;
  sash(u,8.458,.779,1.064,.05,{cols:2,rows:3,sill:false});
  fanlight(u,9.611,.191,.395,.4);
  box(u,8.358,.15,1.117,.087,.325,white);
  const a=s*5.034;
  // Half-round hoods with a distinct side return into the slope.
  box(a,8.025,-1.756,1.478,1.765,2.798,white,boards,1.257);
  sash(a,8.374,.932,1.113,-.357,{rows:3});
  fanlight(a,9.556,-.204,.479,.517);
  for(let j=0;j<12;j++){
   const p=(i,b,r)=>xyz(a+r*cos(i*PI/12),9.694+.725*r*sin(i*PI/12),b);
   quad(p(j,-.118,.836),p(j+1,-.118,.836),p(j+1,-3.13,.836),p(j,-3.13,.836),0x6e7370);
   quad(p(j,-.111,.728),p(j,-.111,.854),p(j+1,-.111,.854),p(j+1,-.111,.728),white);
   quad(p(j,-.314,.728),p(j+1,-.314,.728),p(j+1,-.314,0),p(j,-.314,0),stone)
  }
  const c=s*6.943;
  box(c,8,-5.232,.904,s>0?6.24:5.384,1.082,0xd5a78c,'redbrick',2.07);
  box(c,s>0?14.113:13.257,-5.232,1.068,.24,1.246,0xb59279,'brickwork',2.07)
 }
 // Window listings at Coldwell Banker. The eastern shop window is
 // draped in the dated reference. No business name is assumed there.
 const a=-4.828,b=4.738;
 for(const u of [a,b]){
  const w=6.56;
  box(u,.147,1.68,w,3.572,.146,0xbcbcb3);
  for(let i=-1;i<=1;i++){
   const t=u+2.073*i;
   const isDoor=i===(u<0?1:-1);
   if(!isDoor){
    wall(t,.643,1.761,1.986,2.178,u<0?white:0xb5bdc1,u<0?cards:'lite');
    if(u>0)for(let j=0;j<12;j++){
     wall(t+(j-5.5)*.146,.686,1.78,.134,2.104,j%3===0?0xbfbbb7:0xd1cfc6)
    }
    box(t,.558,1.778,1.84,.113,.235,stone)
   }else{
    door(t,.157,1.79,1.058,2.401,pewter);
    for(const s of [-1,1])wall(t+s*.759,.527,1.792,.209,1.99,0x817e72,'glazing')
   }
   wall(t,2.87,1.765,1.808,.507,0x616764,'lite')
  }
  for(const s of [-1,1]){
   box(u+s*3.282,.147,1.776,.189,3.518,.372,pewter);
   box(u+s*3.291,.175,1.795,.248,.284,.421,0x9a9389)
  }
  box(u,3.455,1.758,w,.273,.352,0x7c7e77)
 }
 const edge=shade(a,2.733,1.818,6.696,1.022,.643,blue,.304);
 mark('coldwell',a,2.761,edge,4.156,.242);
 box(a,3.453,1.941,6.574,.337,.128,navy);
 mark('realty',a,3.528,2.014,2.215,.218);
 for(const s of [-1,1]){
  box(s*1.024,.174,1.856,.242,2.827,.416,0x4f534f);
  box(s*1.024,2.979,1.881,.378,.177,.49,pewter)
 }
 door(0,.148,1.638,1.446,2.411,0x363934,'lite');
 fanlight(0,2.609,1.802,.687,.364,0x8a887f);
 box(0,3.152,1.814,2.615,.239,.574,0x565d59);
 box(0,3.376,1.843,2.839,.11,.672,0x989983);
 mark('ten',0,3.165,2.113,.3,.203);
 shopPin('Coldwell Banker Realty','10 Nassau St',x+a,z+1.75,6.696);
 whiteReturn(h);
 // Single-storey nail shop in the shallower part of the same lot.
 at(-321.415,-13.68);
 box(0,.151,.041,4.998,3.692,.145,pewter);
 for(let i=0;i<2;i++){
  const u=(i-.5)*1.625-.648;
  wall(u,.465,.123,1.547,2.308,0xe0dcd4,interior(2,i?0:2));
  box(u,.385,.164,1.656,.11,.261,stone);
  wall(u,2.803,.124,1.562,.468,0x51574f,'lite')
 }
 door(1.617,.146,.134,1.144,2.485,pewter);
 const f=shade(0,2.651,.179,4.938,1.036,.612,sage,.308);
 mark('nails',0,2.673,f,3.254,.244);
 for(let [y,t,w,c] of [[3.525,.336,4.997,sage],[3.863,.133,5.112,pewter],[4.179,.186,5.172,stone]]){
  box(0,y,.121,w,t,.39,c)
 }
 box(0,4.346,-.077,4.958,.44,.321,0xaaa796);
 box(0,4.742,-.077,5.104,.097,.5,0x515b57);
 shopPin('Princeton Nails','6 Nassau St',-321.415,-13.46,5.09);
 at();floor(-313.652,.144,-13.549,20.6,.098,0xe8dfd2,'concrete',12,.1)
}

// William E. Stone's former bank at 12 Nassau. The 2015 returns resolve
// the projecting stepped front above the ridge, with a separate roof
// farther up Bank Street. The raised reliefs are simplified in stone.
function dutchBank(h){
 const {at,xyz,quad,wall,box,floor,shadow,pole,sash,fanlight,shell,slates,door,
  shade,mark,solids}=h;
 const x=-291.21,z=-15.452,W=9.48,d=16.49;
 const warm=0xefd8be,sand=0xe7d4b8,brick=0xe7c0a3,bronze=0x6d6253;
 shell(-295.95,-286.47,z-d,z,9.697,brick,'redbrick',2.08);
 shell(-295.95,-290.27,-48.247,z-d,11.911,0xe8cab4,'brickwork');
 shell(-290.27,-286.47,-48.247,z-d,8.618,0xc8afa1,'brickwork');
 shell(-295.95,-290.25,-53.1,-48.247,8.41,0xd2c6b1,'brickwork');
 at(x,z);
 // Main roof continues back to the flat-roofed office return.
 for(const s of [-1,1]){
  const u=s*(W/2+.08);
  quad(xyz(u,9.68,-.009),xyz(0,15.139,-.009),xyz(0,15.139,-d),xyz(u,9.68,-d),0x61666a,slates,2.4,7.9)
 }
 box(0,15.062,-d/2,.242,.162,d,0x524d48);
 quad(xyz(-W/2,9.673,-d),xyz(W/2,9.673,-d),xyz(0,15.128,-d),xyz(0,15.128,-d),brick,'redbrick',4.56,2.62);
 const steps=[
  [9.697,10.298,8.923],[10.298,11.684,7.816],[11.684,13.149,5.762],
  [13.149,14.66,3.907],[14.66,16.275,2.087]
 ];
 for(const [y,t,w] of steps){
  box(0,y,-.124,w,t-y,.372,brick,'redbrick',2.08);
  box(0,t-.158,-.083,w+.211,.166,.482,sand);
  box(0,t-.22,-.098,w+.069,.072,.414,warm);
  for(const s of [-1,1]){
   box(s*(w/2-.147),y,.109,.295,t-y-.096,.131,0xf4c5a6,'redbrick',2.01);
   box(s*(w/2-.148),y+.08,.138,.324,.164,.156,stone)
  }
 }
 // Copper-capped pedestal and finial at the top of the stair-step.
 box(0,16.259,-.066,.74,.321,.602,sand);
 box(0,16.562,-.066,.864,.184,.757,stone);
 pole(0,16.742,-.066,.342,.422,bronze,.117,8);
 pole(0,17.149,-.066,.124,.73,bronze,.008,8);
 // Punched sash and segmental heads above the two deep projecting bays.
 for(let i=0;i<3;i++){
  const u=(i-1)*2.883;
  sash(u,6.342,1.637,1.966,.158,{cols:3,rows:4,col:0x766b5e,tone:0x424744});
  fanlight(u,8.42,.329,.836,.61,sand,3);
  box(u,6.188,.249,2.022,.144,.438,stone);
  for(const s of [-1,1])box(u+s*.966,6.315,.188,.144,2.12,.227,0xd6c29c)
 }
 for(const s of [-1,1]){
  const u=s*.945;
  sash(u,10.263,1.095,2.136,.173,{cols:2,rows:4,col:0x766f5e});
  box(u,12.467,.201,1.572,.212,.313,stone);
  box(u,12.673,.232,1.716,.079,.378,sand);
  for(let j=0;j<3;j++)for(const side of [-1,1])box(u+.667*side,10.457+j*.735,.231,.237,.183,.206,stone);
 }
 // A ring of masonry surrounds a recessed medallion.
 for(let j=0;j<24;j++){
  const p=(i,r,b)=>xyz(r*cos(i*PI/12),13.782+r*sin(i*PI/12),b);
  quad(p(j,0,.224),p(j,.535,.224),p(j+1,.535,.224),p(j+1,0,.224),0x907963);
  quad(p(j,.521,.279),p(j,.711,.279),p(j+1,.711,.279),p(j+1,.521,.279),j%3?stone:sand);
  quad(p(j,.524,.22),p(j,.524,.278),p(j+1,.524,.278),p(j+1,.524,.22),0x947f69)
 }
 // The lighter bands return around the corner. Eight raised bosses convey
 // the surviving carvings without inventing portraits or lettering.
 const bands=[[1.137,.213],[2.297,.148],[3.469,.183],[4.631,.135],[5.724,.313],[6.11,.125],[7.25,.134],[8.372,.151],[9.379,.227]];
 box(0,.033,.047,W,.956,.12,0xac9c85,'stucco');
 for(let [y,t] of bands)box(0,y,.065,W+.08,t,.184,sand);
 for(let u of [-4.314,-1.441,1.441,4.314]){
  box(u,.94,.057,.437,8.415,.17,0xe7bea2,'redbrick',2.14);
  for(let [y,t] of bands)box(u,y,.131,.479,t,.181,sand);
  for(let y of [5.284,8.892]){
   box(u,y,.187,.446,.369,.231,warm);
   pole(u,y+.038,.372,.094,.243,sand,.154,6);
   box(u,y+.354,.228,.514,.106,.378,stone)
  }
 }
 // Projecting grilles, with an open iron railing over the two areaways.
 for(const u of [-2.883,0]){
  box(u,1.229,.236,2.221,3.48,.362,bronze);
  wall(u,1.353,.432,1.988,3.216,0x4e5550,'lite',1,1,.51);
  for(let i=-4;i<=4;i++)box(u+i*.221,1.347,.468,.033,3.219,.055,iron);
  for(let v of [1.362,2.284,3.864,4.501])box(u,v,.476,2.061,.05,.054,iron);
  box(u,1.067,.312,2.413,.21,.659,stone);
  box(u,4.71,.277,2.453,.183,.644,sand);
  box(u,4.881,.226,2.554,.084,.74,stone);
  wall(u,.343,.151,1.984,.547,smoke,'lite');
  floor(u,.154,.657,2.583,1.121,0x383630);
  for(let i=-7;i<=7;i++)box(u+i*.172,.155,1.213,.03,1.131,.029,iron);
  for(const y of [.311,1.141,1.271])box(u,y,1.213,2.491,.037,.063,iron);
  for(const s of [-1,1]){
   box(u+s*1.218,.148,1.208,.068,1.215,.068,iron);
   box(u+s*1.218,1.27,.647,.068,.048,1.13,iron);
   for(let i=1;i<7;i++)box(u+s*1.218,.149,.099+i*.158,.023,1.116,.023,iron)
  }
 }
 solids.push([x-4.181,z,x+1.282,z+1.254]);
 // The right door has a striped canopy and pale surround.
 const entry=2.851;
 box(entry,.342,.163,2.548,3.447,.344,sand);
 door(entry,.537,.369,1.885,2.729,smoke,'lite');
 box(entry,.529,.522,.065,2.731,.073,stone);
 for(let j=0;j<3;j++){
  box(entry,.145,.491+j*.347,2.455,.405-.135*j,.466,0xc1b39d)
 }
 for(const s of [-1,1]){
  box(entry+s*1.142,.509,.311,.319,3.097,.302,stone);
  box(entry+s*1.142,3.555,.328,.497,.161,.387,warm)
 }
 const edge=shade(entry,3.222,.455,2.905,1.297,.419,0x433937,.282);
 for(let i=-8;i<=8;i++)wall(entry+i*.164,3.238,edge,.076,.249,stone);
 box(entry,3.979,.254,2.884,.383,.529,bronze);
 mark('twelve',entry,4.022,.529,2.479,.243);
 solids.push([x+1.61,z,x+4.12,z+1.409]);
 shadow(0,.154,1.078,11.5,4.294);

 // Bank Street is narrow. Set all return trim close to the wall.
 at(x-W/2,-21.226,-PI/2);
 for(const [y,t] of bands)box(0,y,.052,11.548,t,.126,sand);
 for(let u of [-4.212,-1.418,1.418,4.212]){
  for(let y of [1.357,6.31]){
   sash(u,y,1.46,y<2?2.969:2.058,.142,{cols:3,rows:4,col:bronze});
   box(u,y-.156,.147,1.899,.165,.312,stone)
  }
  fanlight(u,8.427,.303,.748,.539,sand,3)
 }
 investmentSign(h);
 officeReturn(h);
}

function chase(h){
 const {at,xyz,quad,box,wall,shell,sash,solids,shopPin,door,shade,mark}=h;
 const x=-283.235,z=-15.282,W=6.47;
 shell(-286.47,-280,-47.991,z,11.054,0xead8c4,'brickwork');
 at(x,z);
 box(0,10.961,-.184,W+.054,.823,.498,0xe2cdb8,'brickwork',2.11);
 box(0,11.756,-.103,W+.073,.14,.628,0xc5b69e);
 for(let i of [-1,0,1]){
  const u=i*1.976;
  for(let y of [4.375,7.77]){
   sash(u,y,1.422,2.322,.016,{cols:4,rows:4,bar:.031,shade:y>7&&(i===0||i===1)?.573:.084});
   box(u,y+2.372,.107,1.671,.125,.236,stone)
  }
 }
 box(0,.147,.629,W-.029,3.692,1.273,0xedeadd,'stucco');
 solids.push([x-W/2,z,x+W/2,z+1.327]);
 for(const s of [-1,1]){
  const u=s*1.985;
  sash(u,.598,1.674,2.213,1.271,{cols:3,rows:3,col:stone,key:'glazing',tone:0xc1c5ca});
  box(s*2.988,.152,1.348,.3,3.613,.39,stone)
 }
 door(0,.146,1.282,1.613,2.617,0x7d8482);
 box(0,.216,1.429,.052,2.492,.081,0x999894);
 box(0,3.724,1.119,W+.103,.227,1.186,stone);
 const edge=shade(0,2.766,1.412,5.776,1.125,.444,0x252327,.418);
 mark('chase',-.184,2.778,edge,1.953,.395);
 for(let i=0;i<8;i++){
  const pt=(j,r)=>xyz(.877+r*cos((j+.5)*PI/4),2.974+r*sin((j+.5)*PI/4),edge);
  quad(pt(i,.073),pt(i,.152),pt(i+1,.152),pt(i+1,.073),white)
 }
 shopPin('CHASE','16 Nassau St',x,z+1.407,W)
}

// The west storefront return is flush with the asphalt. Only the bank
// side has a raised walk here. Follow both straight reaches of the bend.
const bankAxis=z=>z>=-27?-299.67:z>=-45.26?-299.67+(z+27)*2.92/18.26:-302.59+(z+45.26)*15.06/131.1;

function returnWall(h,side,n,s,back,height,col){
 const {at,quad,box,solids}=h;
 const edge=z=>bankAxis(z)+(side>0?-2.34:3.698);
 // A smooth cool finish on the west distinguishes it from the more
 // strongly mottled tan return across the street.
 const finish=side>0?'base':'stucco';
 const a=edge(n),b=edge(s),length=Math.hypot(s-n,b-a);
 const panel=(x,z,y)=>[x,y,z];
 // Close the narrow gap between the rectangular core and the angled wall.
 for(const [x,z] of [[a,n],[b,s]]){
  quad(panel(back,z,0),panel(x,z,0),panel(x,z,height),panel(back,z,height),col,finish)
 }
 quad([back,height,s],[b,height,s],[a,height,n],[back,height,n],0x8f8c86);
 // On the eastern sidewalk, a coarse rectangle near the two bends
 // can pinch the middle of the narrow walk after the player margin.
 const count=Math.max(1,Math.ceil(Math.abs(b-a)/(side>0?.32:.049)));
 for(let i=0;i<count;i++){
  const z=n+(s-n)*i/count,q=n+(s-n)*(i+1)/count;
  solids.push([Math.min(back,edge(z),edge(q)),z,Math.max(back,edge(z),edge(q)),q])
 }
 at((a+b)/2,(n+s)/2,side*PI/2+Math.atan2(b-a,s-n));
 box(0,.003,-.055,length,height,.11,col,finish,2.21);
 box(0,height-.113,.035,length,.142,.191,stone);
 return length
}

function whiteReturn(h){
 const {at,box,wall,pole,sash}=h;
 const lilac=0xddd9e0,trim=0x969893;
 returnWall(h,1,-27,-15.21,-302.798,7.934,lilac);
 for(let j=-1;j<=1;j++){
  const u=3.39*j;
  sash(u,4.782,1.077,2.135,.008,{rows:6,shutter});
  sash(u,.854,1.888,2.117,.019,{cols:2,rows:2,col:trim,shade:.357})
 }
 box(0,3.669,.066,11.899,.155,.216,trim);
 pole(-5.573,.142,.096,.069,7.686,smoke);
 for(let i=0;i<3;i++)wall(0,3.919+.062*i,.091,11.916,.036,iron);
 returnWall(h,1,-31.73,-27,-302.798,7.934,lilac);
 sash(-.33,4.793,1.067,2.157,.007,{rows:6,shutter});
 sash(-.93,1.09,1.191,1.842,.018,{cols:2,rows:3,col:trim});
 for(let i=0;i<3;i++)wall(0,3.919+.062*i,.091,4.81,.036,iron);
 pole(1.616,.073,.099,.069,7.762,smoke);
 const w=returnWall(h,1,-43.39,-31.73,-304.763,4.613,lilac);
 for(let i=-1;i<2;i++){
  const u=i*3.48;
  box(u,1.034,.022,1.819,2.149,.101,trim);
  sash(u,1.157,1.531,1.886,.083,{cols:3,rows:4,shade:i===0?.355:.09})
 }
 for(let i=0;i<2;i++)wall(0,3.919+.062*i,.089,w,.035,iron);
 box(0,4.239,.113,w+.112,.15,.379,white);
 pole(-w/2+.251,.09,.146,.073,4.374,smoke);
 at()
}

function investmentSign({at,box,pole,wall,mark,rake,trunks}){
 // The hanging sign is read along Bank Street. Its Nassau address and
 // business identity are corroborated separately in the source notes.
 const z=-24.578,x=-296.707;
 at(x,z);
 for(let j=0;j<16;j++){
  const a=j/16,b=(j+1)/16;
  rake(.782-1.535*a,3.633+.368*sin(a*PI),.782-1.535*b,3.633+.368*sin(b*PI),.017,.046,iron)
 }
 box(0,3.583,0,1.544,.061,.083,iron);
 box(.684,3.194,0,.091,.677,.096,iron);
 for(const u of [-.468,.468])pole(u,3.29,0,.023,.308,iron,.023,6);
 box(0,2.594,0,1.252,.75,.094,0x272d2c);
 for(let a of [0,PI]){
  at(x,z,a);
  for(let y of [2.64,3.294])wall(0,y,.057,1.164,.014,0xc6b495);
  mark('gund',0,2.859,.064,.877,.349);
  mark('invest',0,2.688,.064,1.127,.143)
 }
 // Open railing at the sunken light well. Narrow blockers keep the
 // remaining pavement between the grating and curb usable.
 at(-295.95,-23.579,-PI/2);
 box(0,.129,.293,5.061,.139,.594,0x494845);
 for(let i=-15;i<=15;i++)box(i*.161,.267,.569,.023,.879,.03,iron);
 for(let y of [.341,1.116])box(0,y,.569,4.989,.057,.061,iron);
 for(let d of [-1,1]){
  box(2.47*d,1.116,.285,.052,.057,.579,iron);
  box(2.47*d,.263,.563,.081,.971,.081,iron)
 }
 for(let i=-5;i<=5;i++)trunks.push([-296.519,-23.579+.496*i,.056]);
 at()
}

function officeReturn(h){
 const {at,box,wall,pole,mark,sash,rake,solids,trunks}=h;
 const paint=0xdcccb3,casing=0x756c60;
 const side=returnWall(h,-1,-31.942,-27,-295.95,9.697,paint);
 for(let i of [-1,1]){
  sash(i*1.104,1.245,1.517,2.883,.006,{cols:2,rows:3,col:casing});
  sash(i*1.104,6.378,1.253,1.841,.004,{cols:2,rows:4,col:casing})
 }
 box(0,5.113,.067,side,.197,.239,stone);
 const w=returnWall(h,-1,-45.26,-31.942,-295.95,11.911,paint);
 // Seven dark windows in a long shallow projection with a high transom.
 box(0,.831,.094,w-.368,2.641,.191,casing);
 for(let i=-3;i<=3;i++){
  const u=i*(w-.472)/7;
  wall(u,.991,.206,(w-.472)/7-.109,2.347,0x394548,'lite',1,1,.74);
  wall(u,2.82,.224,(w-.472)/7-.091,.044,0x968e7f);
  for(let y of [4.785,8.359])sash(u,y,1.059,1.878,.011,{cols:2,rows:4,col:stone,shade:i===2?.58:.15})
 }
 for(let y of [.778,3.393])box(0,y,.111,w-.289,.142,.305,stone);
 for(let u of [-w/2+.129,w/2-.176])pole(u,.103,.096,.066,11.686,0x938675);
 returnWall(h,-1,-48.247,-45.26,-295.95,11.911,paint);
 for(let y of [1.172,4.75,8.42])sash(0,y,.919,1.883,.029,{cols:2,rows:4});
 returnWall(h,-1,-53.1,-48.247,-295.95,8.41,paint);
 for(let y of [1.364,4.721])for(let i of [-1,1])sash(i*1.205,y,1.016,1.661,.013,{shade:.43});
 // The driveway plate is seen down the block in June 2026 and in
 // profile near the first of the low brick piers in August 2019.
 const z=-55.994,x=bankAxis(z)+3.872;
 at(x,z,.132);
 pole(0,.147,0,.036,2.764,0x7d807b,.034,7);
 box(0,2.037,.054,.591,.798,.03,iron);
 wall(0,2.052,.082,.557,.761,white);
 mark('speed',0,2.636,.091,.496,.148,iron);
 mark('limit',0,2.486,.091,.455,.143,iron);
 mark('fifteen',0,2.112,.091,.47,.327,iron);
 trunks.push([x,z,.062]);
 // Light tan rear wall and black steel stair visible in the 2019 view.
 at(-293.957,-53.1,PI);
 for(let u of [-3,-.587,1.802])for(let y of [1.117,4.746])sash(u,y,1.102,1.912,.015,{rows:6,cols:3});
 box(0,4.023,1.118,6.59,.137,1.783,iron);
 for(const u of [-3.143,3.143])for(const v of [.433,1.911])box(u,.087,v,.118,4.977,.091,iron);
 for(let i=-10;i<=10;i++)box(i*.311,4.128,1.921,.036,.917,.039,iron);
 box(0,5.044,1.921,6.466,.068,.073,iron);
 for(let j=0;j<20;j++){
  const u=-2.989+j*.299,y=.318+j*.194;
  box(u,y,2.479,.336,.058,.941,iron);
  if(j%2===0)box(u,y,2.925,.035,.926,.047,iron)
 }
 for(let f of [2.049,2.932]){
  rake(-3.151,.191,2.867,4.131,f,.149,iron);
  rake(-3.079,1.123,2.841,5.021,f,.059,iron)
 }
 solids.push([-297.304,-56.052,-290.632,-53.1]);
 at()
}

export function bankStreet(h){
 const kit={...h,...details(h)};
 whitePorch(kit);
 whiteGable(kit);
 dutchBank(kit);
 chase(kit);
 h.at();
 // Fill the setback behind the new walk only. The older Chambers deck
 // already covers the area east of the seam at x = −288.
 h.floor(-291.975,.145,-14.477,7.95,1.954,0xe8dfd2,'concrete',4.58,1.127);
 h.walks?.push([-295.95,-14.741,-288,-13.213])
}
