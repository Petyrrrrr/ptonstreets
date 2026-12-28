// The west frontage between Hulfish Street and Paul Robeson Place.
// Station numbers in the elevations are metres along -Z. The two doors at
// 66 are on different faces of the same building. See evidence/witherspoon.md.
const {PI,sin,cos,hypot,atan2,round}=Math;
const ivory=0xefe8d7,ink=0x2e302f,iron=0x323332,gray=0x807961,
 steel=0x818486,cedar=0x8e5438,ash=0xb4b0a4,white=0xfaf8f2,slate=0x4e5255;
const pair=[-1,1];

function walk(g,l,a,r,b,shade=0xf2f2ed){
 const points=[[l,.157,-a],[r,.157,-a],[r,.157,-b],[l,.157,-b]];
 g.quad(...points,shade,'Witherspoon setts',1,1,1,points.flatMap(([x,,z])=>[x/2.59,-z/2.59]));
 g.walks.push([l,-b,r,-a])
}

// The iron fence follows the two street edges, with an opening at the pay
// station and a second north of the benches. Break collision spans at turns.
function fence(g,x,z,u,v){
 const w=hypot(u-x,v-z),bays=round(w/1.74),step=w/bays;
 g.at(x,z,atan2(z-v,u-x));
 for(let j=0;j<=bays;j++){
  g.box(j*step,.049,0,.071,1.317,.072,ink);
  g.box(j*step,1.352,0,.094,.065,.094,ink);
  if(j===bays)continue;
  for(let i=1;i<11;i++)g.box((j+i/11)*step,.195,0,.022,1.133,.022,ink)
 }
 for(const y of [.337,1.116,1.29])g.box(w/2,y,0,w,.039,.046,ink);
 g.solids.push([Math.min(x,u)-.037,Math.min(z,v)-.037,Math.max(x,u)+.037,Math.max(z,v)+.037])
}

function lot(g){
 const {at,box,wall,floor,models,shadow,text,trunks,walks}=g;
 at();
 // Mapped lot 1337614865. Its short western arm stops behind the building.
 const bay=(l,a,r,b)=>{
  floor((l+r)/2,.017,-(a+b)/2,r-l,b-a,0xc5c2b9,'asphalt',(r-l)/11,(b-a)/11);
  walks.push([l,-b,r,-a])
 };
 bay(-30.02,185.218,-3.807,214.583);
 bay(-39.534,198.552,-30.02,214.583);
 bay(-28.462,182.157,-23.209,185.218);
 // Ramp off the edge of the existing Hulfish paving.
 const ramp=[[-28.447,.149,-185.184],[-23.214,.149,-185.184],[-23.214,.019,-187.05],[-28.447,.019,-187.05]];
 g.quad(...ramp,ash,'concrete',2,.74);
 const colors=[0x222931,0x9b9d99,0xe7e1dc,0x364761,0x767971,0x4b2925];
 function row(u,z,count,d,side,gaps){
  at(u,-z,.0365);
  for(let i=0;i<=count;i++)floor(0,.022,-i*d,4.893,.083,0xebe4ca);
  for(let i=0;i<count;i++){
   if(gaps.includes(i))continue;
   const [x,,v]=g.xyz(.113*cos(i+u),0,-d*(i+.5)),j=(i+round(z))%colors.length;
   const a=(side?1:-1)*PI/2+.0365+.033*cos(i);
   models.push([(i+j)%3?'estate':'sedan',x,.021,v,a,colors[j]]);
   trunks.push([x,v,1.27,a]);
   shadow(0,.029,-(i+.5)*d,6.136,3.04)
  }
 }
 row(-7.406,187.485,8,2.687,false,[0,6]);
 row(-18.775,190.245,5,2.714,true,[]);
 row(-30.335,199.17,3,2.726,false,[]);
 // Rear bays face the restaurant across an aisle. The apron's edge is
 // raised by the wood folding doors.
 for(let i=0;i<=11;i++){
  const x=-7.941-2.713*i;
  at();floor(x,.026,-211.14,.082,4.952,ivory);
  if(i===11||[1,3,7].includes(i))continue;
  const u=x-1.367,angle=(i%3===0?PI:0)+.045*sin(i);
  models.push([i%2?'sedan':'estate',u,.021,-211.095,angle,colors[(i+2)%6]]);
  trunks.push([u,-211.095,1.27,angle]);shadow(u,.031,-211.095,3.16,6.124)
 }
 // Front and side walks. Follow the west curb, which sweeps east.
 walk(g,-22.944,183.108,-.126,186.713);
 walk(g,-4.568,186.713,.228,199.371);
 walk(g,-4.568,199.371,.711,214.58);
 walk(g,-31.444,213.673,-4.568,214.583);
 fence(g,-22.541,-186.669,-9.347,-186.669);
 fence(g,-6.664,-186.669,-4.601,-186.669);
 fence(g,-4.601,-186.669,-4.601,-203.341);
 fence(g,-4.601,-205.725,-4.601,-213.69);
 at(-6.89,-187.113);
 box(0,.059,0,.432,1.378,.452,0x9c9c99);
 box(0,1.323,0,.476,.548,.494,slate);
 wall(0,1.452,.252,.292,.292,0x294f86);
 text('P',0,1.466,.263,.181,.232,white);
 trunks.push([-6.89,-187.113,.312]);
 for(const s of [205.93,209.307]){
  g.streetAsset('bench',-3.669,-s,PI/2,.651)
 }
 g.lamp(-7.02,-183.682);
 g.lamp(-.387,-188.927);
 g.streetAsset('litter',-4.317,-185.917);
 g.streetAsset('litter',-1.541,-191.828);
 at()
}

// Neutral local stone, from varied courses rather than a borrowed image.
function stonework(g){
 return g.canvas('Witherspoon fieldstone',512,512,(c,w,h)=>{
  c.fillStyle='#77695d';c.fillRect(0,0,w,h);
  const colors=['#b49b85','#877f76','#b7b0a0','#c6b5a8','#a88475','#918278','#7c716d'];
  for(let j=0;j<16;j++){
   let x=-32*(j%2);
   for(let i=0;x<w;i++){
    const n=j*31+i*7,d=46+17*(1+sin(n*2.64));
    const y=j*32;
    for(const u of [x,x+w,x-w]){
     c.fillStyle=colors[(i*2+j*5+round(3+3*cos(n)))%colors.length];
     c.beginPath();c.moveTo(u+3,y+5);c.lineTo(u+d-7,y+1.2);
     c.lineTo(u+d-1,y+6);c.lineTo(u+d-3.5,y+29);
     c.lineTo(u+5,y+31);c.lineTo(u+1,y+25);c.closePath();c.fill();
     c.fillStyle='#ffffff2d';c.fillRect(u+5,y+3,d-12,1.6)
    }
    x+=d
   }
  }
 })
}


// The restaurant's six shuttered upper bays face Hulfish. Its side is a
// separate glazed elevation with an off-centre vertical sign above the lane.
function sixtySix(g,key){
 const {at,box,wall,display,entry,text,sash,solids}=g;
 at(0,-214.523);
 const h=7.702,w=24.922,x=-18.956;
 box(x,.017,-6.438,w,h,12.876,0xf5eee0);
 box(x,h,-6.438,w+.105,.215,12.983,ash);
 box(x,h+.172,-7.651,18.42,1.093,6.845,steel);
 g.pitched(-31.425,-6.472,h,8.861,12.87,slate,{end:ivory,endKey:'base',over:.233,key:'masonry'});
 // Mistral dining room and glazed garage-style door leaves.
 for(let i=0;i<6;i++){
  const u=-29.584+i*4.154;
  sash(u,4.986,1.143,1.43,{frame:ivory,rows:2,cols:2,shutters:0x596460,sill:0xd1c6b7});
  display(u-1.794,u+1.792,3.417,cedar,{glass:'restaurant',panes:4,rail:2.662,bottom:.558});
  for(let j=0;j<5;j++){
   const v=u+(j-2)*.871;
   box(v,.167,.186,.081,3.232,.147,0xa06741)
  }
  box(u+1.998,.156,.044,.378,3.316,.682,ivory)
 }
 for(let j=0;j<18;j++)wall(x,3.847+j*.215,.007,w,.011,0xdcd6c8);
 box(x,3.513,.376,w+.424,.21,1.024,0x9d978c);
 box(x,3.722,.344,w+.443,.089,1.147,ash);
 box(-16.95,.165,.113,2.039,3.293,.529,ivory);
 entry(-16.95,1.761,3.296,cedar,{z:.378,glass:'restaurant',flare:.164});
 text('MISTRAL',-16.95,2.81,.448,1.342,.22,ivory);
 g.addShop('Mistral', '66 Witherspoon St',-18.668,-15.14,.476);
 // Left wing behind the parked row, with exposed timber in the gable.
 const end=-35.567;
 box(end,.012,-5.022,8.276,3.633,10.068,0xf8f0e2,key,4.2);
 box(end,.145,.048,6.882,3.219,.173,0x453934);
 display(end-3.231,end+3.231,3.252,0x56473c,{panes:4,glass:'restaurant',bottom:.451,rail:2.64});
 g.quad(g.xyz(end-4.123,3.51,0),g.xyz(end+4.123,3.51,0),g.xyz(end,6.018,0),g.xyz(end,6.018,0),0x6d5e53);
 at(end+4.138,-214.523,PI/2);
 g.pitched(0,10.14,3.534,6.012,8.276,0x5a605b,{key:'masonry',endKey:'base',end:0x6d6256});
 at(0,-214.523);
 for(const d of pair)g.stroke(end,5.872,end+d*3.813,3.577,.114,.174,0x453931);
 box(end,3.612,.118,.164,2.269,.178,0x453931);
 solids.push([-39.709,-224.618,-31.41,-214.51],[-31.435,-227.433,-6.455,-214.52]);
 // Mesh screens confine the mechanical equipment to the back of the roof.
 for(const u of [-22.816,-12.287]){
  box(u,8.281,-3.439,8.023,1.346,3.148,0x8d8c82);
  for(let j=0;j<20;j++)wall(u-3.781+j*.4,8.37,-1.842,.096,1.173,0xa2a599)
 }
 // A pronounced step forward on Witherspoon. The roof grid puts the top
 // of the stone wall by the fourth metre west of the coordinate origin,
 // considerably closer to the road than the first-floor outline.
 at(-4.126,0,PI/2);
 box(223.858,0,-2.121,3.358,9.954,4.43,0xfff4ec,key,3.04);
 box(222.214,.153,.284,.294,9.922,.416,0x706059);
 const side=222.109;
 box(side,1.895,.507,.421,4.288,.184,0x3e4148);
 for(const [i,l] of [...'elements'].entries())text(l,side,5.788-.533*i,.613,.252,.404,white,'600 92px Arial');
 const edge=216.225,right=221.98,mid=(edge+right)/2;
 box(mid,.123,-1.622,5.849,4.515,1.487,0x804934);
 for(let j=0;j<31;j++)wall(edge+.096+.184*j,.362,-.872,.027,3.626,0x583422);
 for(const u of [edge,221.914])box(u,.032,-.474,.201,4.327,1.31,0x754634);
 for(let i=0;i<2;i++)box(220.706,.145,-.183-i*.323,1.695,.092*(1+i),.34,ash);
 display(217.785,219.805,3.582,0x603826,{z:-.793,bottom:.423,panes:2,rail:2.937,glass:'restaurant'});
 box(220.774,.268,-.793,1.32,3.394,.273,0x968d78);
 g.picture(220.774,.424,-.642,.976,2.962,0xb2b2a9,'glazing',9,.65,.035,.81);
 box(220.388,1.246,-.603,.045,.553,.11,steel);
 box(mid-1.03,3.914,-.532,7.395,.296,2.369,0xbdb7aa);
 box(mid-1.03,4.193,-.508,7.449,.112,2.42,slate);
 box(214.849,4.05,-4.718,2.976,.174,10.647,ash);
 box(214.849,4.202,-4.713,3.033,.108,10.692,slate);
 // The glazed box has a low band of alternating blue and green panels.
 const bronze=0xbcb7a4;
 const grid=[216.41,217.22,217.771,219.037,220.106,221.414,221.922];
 box(mid,4.218,-1.813,5.746,4.535,3.416,0x7f8788);
 for(let i=1;i<grid.length;i++){
  const a=grid[i-1],b=grid[i],u=(a+b)*.5;
  wall(u,4.304,.11,b-a,4.577,0xb2c5ca,'base',1,1,.86);
  wall(u,4.41,.126,b-a,.686,[0,0x31547c,0x84959a,0x7b8c94,0x30527b,0x68795e,0x31587a][i]);
  if(i<4)wall(u,5.118,.129,b-a,.346,0x586970);
  for(const y of [4.318,5.071,i>3?6.969:7.415,i>4?7.92:7.833,8.844])box(u,y,.16,b-a,.066,.104,bronze);
  const bottom=i===2?7.46:i===6?4.309:4.304;
  box(a,bottom,.17,.062,i===2?.362:i===6?.817:8.919-bottom,.103,bronze)
 }
 box(216.348,4.275,.157,.228,4.596,.226,bronze);
 box(mid,8.831,-1.746,5.872,.122,3.947,steel);
 solids.push([-6.64,-225.627,-4.006,-222.044],[-6.625,-222.212,-4.842,-215.92]);
 for(const u of [edge,221.914])solids.push([-5.182,-u-.101,-3.948,-u+.101]);
 g.addShop('Elements','66 Witherspoon St',219.762,221.849,-.305);
 at()
}

function terrace(g){
 const {at,box,pole,trunks,solids}=g;
 for(let j=0;j<4;j++){
  const x=215.029+2.422*j,c=x+1.15,z=.036;
  at(0,0,PI/2);
  // Folded blue shades and weathering steel planters against the curb.
  box(x,.158,1.158,.487,.058,.582,iron);
  pole(x,.162,1.158,.028,2.42,ink,.038,6);
  pole(x,1.426,1.158,.155,.886,j===3?0x7b9daf:0x439ec8,.106,8);
  pole(x,2.277,1.158,.18,.246,0x62a8c6,.059,7);
  pole(x,1.679,1.158,.161,.036,0x296c85,.161,7);
  trunks.push([1.158,-x,.254]);
  box(c,.895,z,.87,.05,1.816,0xc59e7b);
  box(c,.945,z-.463,.268,.006,.359,0x405569);
  pole(c,.945,z+.195,.029,.148,ink,.063,6);
  for(const d of pair){
   for(const k of pair)box(c+.349*d,.154,z+.713*k,.046,.761,.046,0x784931);
   for(let k=0;k<2;k++){
    const u=c+.655*d,v=z+(k-.5)*.915;
    box(u,.558,v,.412,.067,.449,0xa67154);
    for(const t of pair)box(u+.177*d,.149,v+t*.179,.04,.762,.037,0x855335);
    box(u+.176*d,.848,v,.055,.144,.437,0x996240)
   }
  }
  solids.push([-.864,-c-.813,.963,-c+.813]);
  if(j<3){
   box(c,.152,1.342,1.226,.756,.706,0x985738);
   box(c,.889,1.342,1.242,.041,.715,0x804529);
   for(let k=0;k<8;k++){
    const v=1.342+.117*sin(k),s=c-.497+k*.141;
    g.plant(v,-s,.946,.152,0xa3ad64,4);
    box(s,1.027,v,.05,.043,.051,k%2?white:0xe590a1)
   }
   solids.push([.96,-c-.652,1.698,-c+.652])
  }
 }
 g.lamp(.124,-227.994);
 at()
}


// Short shop row between the restaurants and the green corner. No speculative
// names in the vacant displays at 72 and 74.
function shops(g){
 const {at,box,wall,display,sash,entry,pole,text,solids,xyz,quad}=g;
 const ochre=0xd5a75f,red=0x81332f,brown=0x634234,sage=0x586656;
 // A full-width dark screen wraps the deep entrance below the ochre band.
 at(-4.414,0,PI/2);
 box(228.983,.012,-7.449,6.835,3.572,13.168,ochre);
 box(228.983,3.057,-.384,6.835,.521,1.051,ochre);
 box(228.983,3.534,-.123,6.977,.151,.81,brown);
 box(228.983,3.397,.141,6.944,.153,.245,0x603c31);
 box(228.636,3.544,-8.734,6.047,3.356,10.631,ivory);
 sash(227.712,4.411,.942,1.369,{frame:white,z:-3.414});
 box(230.539,6.793,-5.125,.679,1.178,.72,0xf7e0d6,'redbrick',2.16);
 for(const [u,w] of [[225.719,.229],[227.135,.117],[230.827,.157],[232.289,.22]]){
  box(u,.151,-.352,w,3.16,.841,ochre)
 }
 entry(228.847,1.918,3.12,brown,{z:-.784,flare:.318,glass:'wine'});
 display(225.824,227.895,3.139,brown,{glass:'wine',panes:2,bottom:.685});
 display(229.81,230.946,3.14,brown,{glass:'wine',panes:1,bottom:.683});
 box(231.58,.151,-.499,1.286,2.938,.152,red);
 wall(231.58,.954,-.418,.99,1.236,0x373632,'lite');
 box(231.985,1.08,-.369,.067,.11,.093,steel);
 for(const u of [231.038,232.148])box(u,.151,-.226,.071,2.932,.518,brown);
 box(228.834,1.607,-.691,.527,.248,.057,0x2f2624);
 text('OPEN',228.834,1.629,-.651,.431,.176,0xff6649);
 box(228.981,2.621,.241,6.831,.664,.063,0x504337);
 for(let j=0;j<58;j++)wall(225.663+j*.116,2.658,.279,.038,.589,0x6a6254);
 text('70',228.845,2.737,.293,.321,.262,ivory);
 g.addShop('A Little Taste of Cuba','70 Witherspoon St',227.918,229.846);
 solids.push([-18.42,-232.46,-4.416,-225.612]);
 // Projecting eaves with paired brackets over the five shuttered windows.
 at(-3.672,0,PI/2);
 box(238.866,.013,-7.861,12.81,3.557,13.484,0xeee4d1);
 box(238.866,3.56,-7.251,12.81,3.505,14.502,0xece3cb);
 box(238.866,6.991,-6.118,13.166,.207,14.106,0x574338);
 box(238.866,7.165,-6.113,13.33,.12,14.249,0x4f4d42);
 g.pitched(232.46,245.271,7.17,8.526,14.497,0x5b5852,{over:.477,ridge:-4.883,end:ivory,key:'masonry'});
 for(let i=0;i<5;i++){
  const u=233.498+2.609*i;
  sash(u,4.213,1.001,1.814,{frame:red,shutters:0x5e695e,blind:[.3,.2,.72,0,.41][i],rows:2,cols:1,sill:ivory})
 }
 for(let j=0;j<6;j++)for(const d of pair){
  const u=232.674+j*2.468+d*.118;
  box(u,6.57,.134,.104,.472,.269,brown);
  box(u,6.821,.397,.11,.201,.815,brown)
 }
 box(238.844,3.414,-.138,12.766,.247,.791,ivory);
 for(let j=0;j<17;j++)wall(238.84,3.68+j*.203,.009,12.73,.011,0xded2b9);
 for(const u of [232.567,237.072,240.304,245.194])box(u,.147,-.276,.171,3.411,.913,sage);
 // Two deep recessed shops flank a separate raised double door.
 const green=0x344339;
 box(238.83,3.269,.269,12.924,.167,.626,sage);
 box(238.83,3.404,.285,13.076,.072,.756,0x495243);
 for(const [x,sign] of [[234.998,-1],[242.605,1]]){
  entry(x,1.415,3.234,sign<0?green:brown,{glass:'vacant',z:-1.069,flare:.03,panel:1.161});
  box(x,.148,-.392,1.434,.484,1.214,0xc1af9b);
  for(let i=0;i<(sign<0?3:2);i++){
   const t=sign<0?3:2;
   box(x,.147,.216+(t-i-.5)*.279,1.551,.482*(i+1)/t,.285,0xb9b2a4)
  }
  for(const d of pair){
   const a=x+d*.695,b=x+d*2.122,u=(a+b)*.5;
   display(Math.min(a,b),Math.max(a,b),3.21,green,{glass:'vacant',panes:1,bottom:1.062,plinth:0xddceb0});
   quad(xyz(a,.158,-1.014),xyz(a,.158,.046),xyz(a,1.131,.046),xyz(a,1.131,-1.014),0xb7a790);
   quad(xyz(a,1.06,-1.014),xyz(a,1.06,.062),xyz(a,3.217,.062),xyz(a,3.217,-1.014),0x554f43,'glazing');
   if(sign<0){
    for(let j=0;j<22;j++)wall(u,1.281+j*.078,.136,1.317,.073,0x785b4c);
    for(let j=0;j<2;j++)pole(a,.176+j*.372,.966-.804*j,.023,.85,ink,.024,6);
    quad(xyz(a,.991,1.124),xyz(a,1.412,.097),xyz(a,1.473,.097),xyz(a,1.047,1.124),iron)
   }
  }
  if(sign>0){
   for(let j=0;j<20;j++){
    const v=(j+.5)/20;
    wall(x+4.182*(v-.5),2.967-.211*sin(v*PI),.167,.213,.223+.21*sin(v*PI),0xd5cbb9)
   }
  }
 }
 for(const u of [237.196,239.901]){
  box(u,.156,-.217,1.079,3.26,.662,ivory);
  box(u,.149,.225,.386,.461,.46,sage);
  box(u,.55,.235,.309,2.642,.387,sage);
  for(let k=0;k<4;k++)wall(u+(k-1.5)*.065,.713,.431,.027,2.392,0x79836e);
  box(u,3.16,.26,.441,.252,.486,sage)
 }
 const c=238.562;
 box(c,.529,-.507,2.124,2.939,.113,brown);
 for(const d of pair){
  const u=c+.468*d;
  box(u,.764,-.424,.91,2.361,.117,red);
  wall(u,1.379,-.355,.626,1.405,0x443936,'lite');
  for(const k of pair)wall(u+.165*k,.869,-.348,.267,.373,0x953e33);
  box(c+.123*d,1.67,-.322,.053,.31,.106,0xd4ae72)
 }
 wall(c,3.019,-.345,1.714,.292,0x49362b);
 for(const d of pair)text(d<0?'72':'74',c+d*.582,3.059,-.327,.254,.174,white);
 for(let i=0;i<3;i++)box(c,.134,1.179-i*.328,2.186,(i+1)*.202,.332,0xb0a69a);
 box(c,.133,.001,2.239,.61,.786,0xb3ab9c);
 for(const d of pair){
  const u=c+d*.979;
  for(let i=0;i<2;i++)pole(u,.26+i*.487,1.184-i*.936,.027,.975,ink,.027,6);
  box(u,1.704,-.018,.054,.071,.665,ink);
  for(const y of [.966,1.186])quad(xyz(u,y,1.322),xyz(u,y+.57,.254),xyz(u,y+.621,.254),xyz(u,y+.051,1.322),ink)
 }
 solids.push([-18.23,-245.28,-3.672,-232.46],[-3.77,-239.693,-2.322,-237.448],
    [-3.75,-235.718,-2.629,-234.217],[-3.753,-243.367,-2.892,-241.839]);
 // A new, abstract color study on the north return. The brushwork and
 // motifs are our own, using the palette and envelope visible from the path.
 at(-3.665,-245.29,PI);
 const panel=g.canvas('Griggs north return',768,320,(ctx,w,h)=>{
  ctx.fillStyle='#4c849e';ctx.fillRect(0,0,w,h);
  const colors=['#274957','#167a79','#abd2be','#abcb85','#00898c','#246485','#558aa1','#cce0ce'];
  for(let i=0;i<18;i++){
   const x=34+i*44,a=sin(i*2.25)*.93,r=41+34*(1+cos(i*2.5));
   ctx.fillStyle=colors[i%8];ctx.beginPath();
   ctx.ellipse(x,h-27-.68*r,26,r,a,0,2*PI);ctx.fill()
  }
  for(let j=0;j<38;j++){
   const u=17+(j*271)%752,v=17+.339*h*(1+sin(j*8.63)),r=6+j%6*3.62;
   ctx.beginPath();ctx.arc(u,v,r,0,2*PI);
   ctx.strokeStyle=colors[(j*3+2)%8];ctx.lineWidth=3+j%9;ctx.stroke()
  }
 });
 wall(7.274,.156,.009,14.468,6.796,white,panel);
 display(.382,2.423,3.163,green,{glass:'vacant',panes:1,bottom:1.063,z:.02});
 for(const x of [1.853,5.282,9.946])sash(x,5.185,.792,1.177,{frame:ivory,rows:2,cols:1});
 at()
}

export function griggs(g){
 const key=stonework(g);
 lot(g);
 sixtySix(g,key);
 terrace(g);
 walk(g,-6.721,214.58,1.31,218.5);
 walk(g,-6.721,218.5,1.66,229.2);
 walk(g,-6.218,229.2,2.028,245.6);
 shops(g);
 // Continue the paving around the return, separating the tan strip
 // against the wall from the darker path through the planted corner.
 walk(g,-3.743,245.6,2.429,257.78);
 walk(g,-19.598,245.323,-3.743,247.731,0xe4ccad);
 g.floor(-11.833,.116,-248.912,15.6,2.395,0xbebbb1,'asphalt',1.452,.211);
 g.walks.push([-19.59,-250.089,-4.045,-247.731]);
 walk(g,-4.067,247.731,-3.743,250.321);
 walk(g,-1.872,257.78,2.64,260.941);
 g.floor(.764,.151,-261.658,3.762,1.902,0xe5ddd2,'concrete',2.16,1.085);
 g.walks.push([-1.1,-262.59,2.637,-260.833]);
 g.streetAsset('bench',-7.85,-251.02,0,.723);
 g.streetAsset('hydrant',-.15,-260.971);
 g.lamp(-1.923,-255.625);
 g.at();
 for(const [a,b] of [[-11.244,-252.632],[-6.196,-252.536],[-5.819,-255.912],[-4.637,-258.659]]){
  g.box(a,.013,b,2.853,.619,1.167,0x455528);
  for(let k=0;k<11;k++)g.plant(a+1.209*sin(2.14*k),b+.382*cos(k*3.65),.606,.335,0x99a859,3)
 }
 g.at()
}
