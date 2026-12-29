// Western Nassau Street. Survey bounds, dated observations and limits in
// evidence/bayard.md. Local façades face +Z until rotated with at().
import {bankStreet} from './bank-street.js';
import {twentyNassau} from './twenty-nassau.js';
import {palmerHouse,mercerFork} from './mercer-fork.js';

const {PI,sin,cos}=Math,ivory=0xf6f2e6,putty=0xd8d1c3;

// Shared artwork is original type and linework. One sheet keeps the small
// lettering, including the office directories, out of the draw-call budget.
function lettering({canvas,xyz,quad}){
 const labels=[
  ['sotheby','Sotheby’s','Georgia',500],
  ['callaway','CALLAWAY   HENDERSON','Georgia',500],
  ['nails','PRINCETON  NAILS','Georgia',500],
  ['coldwell','COLDWELL  BANKER','Arial',600],
  ['realty','R E A L T Y','Arial',500],
  ['four','4','Georgia',500],
  ['ten','10','Georgia',500],
  ['twelve','12  NASSAU  STREET','Georgia',500],
  ['gund','Gund','Georgia',500],
  ['invest','INVESTMENT  CORPORATION','Georgia',500],
  ['speed','SPEED','Arial',700],
  ['limit','LIMIT','Arial',700],
  ['fifteen','15','Arial',700],
  ['chase','CHASE','Arial',600],
  ['crepes','Jammin’ Crêpes','Georgia',600],
  ['cake','Pink Little Cake','Georgia',500],
  ['cakeCard','Pink Little Cake','Georgia',500],
  ['barbers','NASSAU  BARBERS','Arial',500],
  ['twenty','TWENTY   NASSAU   STREET','Georgia',500],
  ['greek','GREEK   BITES','Arial',500],
  ['kipos','K I P O S','Georgia',500],
  ['fall','BLOOMING   THIS   FALL','Arial',500],
  ['sakrid','S A K R I D','Arial',500],
  ['hotel','Graduate','"Segoe Script", "Brush Script MT", Georgia, cursive','italic 600'],
  ['hotels','H O T E L S','Arial',500],
  ['guest','GUEST  ARRIVALS','Arial',500],
  ['ajiten','AJITEN','Georgia',600],
  ['eleven','11','Georgia',600],
  ['twentytwo','22','Georgia',500],
  ['princeton','PRINCETON','Georgia',600],
  ['corkscrew','CORKSCREW','Georgia',600],
  ['wine','WINE  SHOP','Georgia',600],
  ['skin','SkinSpirit','Georgia',500],
  ['solid','[solidcore]','Arial',600],
  ['maman','maman','"Segoe Script", "Brush Script MT", Georgia, cursive','italic 600'],
  ['coffee','COFFEE','Arial',500],
  ['pastry','PASTRY','Arial',500],
  ['kitchen','KITCHEN','Arial',500],
  ['officeNo','47','Georgia',500],
  ['exit','EXIT','Arial',600],
  ['parking','P','Arial',600],
  ['psw','29   P S W','Arial',600],
  ['pay','PAY  STATION','Arial',600],
  ['garage','PALMER SQUARE CHAMBERS GARAGE','Georgia',500],
  ['dorothea','DOROTHEA’S  HOUSE','Georgia',500],
  ['article','the','Arial',700],
  ['y','Y','Arial',700],
  ['hall','M O N U M E N T    H A L L','Arial',600],
  ['church','FIRST CHURCH OF CHRIST','Georgia',600],
  ['scientist','SCIENTIST','Georgia',600],
  ['peacock','PEACOCK','Georgia',600],
  ['inn','I N N','Georgia',600],
  ['warby','WARBY  PARKER','Arial',600],
  ['polo','POLO  RALPH  LAUREN','Georgia',500],
  ['museum','PRINCETON UNIVERSITY ART MUSEUM STORE','Georgia',600],
  ['mews','MICHELLE MEWS','Georgia',600],
  ['sixHundred','600','Georgia',600],
  ['baptist','FIRST BAPTIST','Georgia',600]
 ];
 // Pack the longer signs first. Fixed cells keep text metrics, browser
 // font availability and canvas cache hits out of the geometry and bake.
 const width=2048,height=80,rows=[],cells=new Map();
 const span=txt=>Math.min(1004,Math.max(86,txt.length*48));
 for(const [key,txt] of labels.sort((a,b)=>span(b[1])-span(a[1]))){
  const w=span(txt);
  let i=rows.findIndex(x=>x+w+14<=width);
  if(i<0)i=rows.push(0)-1;
  cells.set(key,[i,rows[i]+7,w]);
  rows[i]+=w+14
 }
 // Over an awning an alpha-cut letter can disappear into a handful of
 // specks in a distant view. Paint these cells on the matching cloth or
 // fascia so the mip levels average both colours. Keep the margins and
 // the other labels clear for lettering on metal, glass and mouldings.
 const cloth={
  sotheby:'#142949',nails:'#456551',coldwell:'#244686',chase:'#252327',
  crepes:'#2a2829',warby:'#858381',polo:'#214b3e',cake:'#2a2829',
  princeton:'#242424',corkscrew:'#242424',wine:'#242424',skin:'#254764',
  baptist:'#2b322f',kipos:'#f1e6ce',fall:'#f1e6ce'
 };
 const fascia={
  callaway:'#142949',realty:'#142949',museum:'#625e56',twelve:'#6d6253',
  ten:'#565d59',twenty:'#efe9db',cakeCard:'#e9c2c8',barbers:'#2a2829',
  greek:'#2a2829',sakrid:'#2a2829',dorothea:'#5a4231',gund:'#f2dfbb',
  invest:'#f2dfbb',church:'#293934',scientist:'#293934',maman:'#faf6ee',
  coffee:'#f9f5ec',kitchen:'#f9f5ec',pastry:'#f9f5ec',solid:'#faf6ee'
 };
 const ink={
  gund:'#502e29',invest:'#502e29',
  polo:'#f2dbac',twenty:'#534f47',cakeCard:'#6d3e46',dorothea:'#f7e4b7',
  kipos:'#193c38',fall:'#35524b',maman:'#1d2625',solid:'#242424',
  coffee:'#242424',pastry:'#242424',kitchen:'#242424'
 };
 const sheet=canvas('Nassau western lettering',width,rows.length*height,c=>{
  c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  for(const [key,txt,font,weight] of labels){
   const [i,x,w]=cells.get(key),cx=x+w/2,cy=(i+.51)*height;
   const paint=cloth[key]||fascia[key];
   c.font=weight+' 62px '+font;
   if(paint){
    c.fillStyle=paint;
    c.fillRect(x-3,i*height+6,w+6,height-12);
    c.fillStyle=ink[key]||'#f6f2e6';
    c.strokeStyle=c.fillStyle;
    c.lineWidth=weight===500?1.633:1.094;
    c.strokeText(txt,cx,cy,w-18)
   }else c.fillStyle='#fff';
   c.fillText(txt,cx,cy,w-(paint?18:6))
  }
 },'leaf');
 return function mark(key,x,y,z,w,h,col=ivory){
  const [i,start,span]=cells.get(key);
  const opaque=cloth[key]||fascia[key],inset=opaque?6:0,pad=opaque?.117:0;
  const u=(start+inset)/width,r=(start+span-inset)/width;
  const a=x-w/2,b=x+w/2,t=y+h,v=1-(i+1-pad)/rows.length,k=1-(i+pad)/rows.length;
  quad(xyz(a,y,z),xyz(b,y,z),xyz(b,t,z),xyz(a,t,z),opaque?0xffffff:col,sheet,1,1,
   fascia[key]?.85:1,[u,v,r,v,r,k,u,k])
 }
}

function trim({at,xyz,quad,wall,floor,box,canvas,solids,directory}){
 const boards=canvas('Bayard clapboard',32,256,(c,w)=>{
  for(let j=0;j<8;j++){
   const y=j*32,g=c.createLinearGradient(0,y,0,y+32);
   g.addColorStop(0,'#afafaf');g.addColorStop(.1,'#dedede');
   g.addColorStop(.74,'#f9f9f9');g.addColorStop(.97,'#fff');g.addColorStop(1,'#808080');
   c.fillStyle=g;c.fillRect(0,y,w,32)
  }
 });
 const slates=canvas('Bayard slates',512,384,c=>{
  for(let j=0;j<8;j++){
   for(let i=-1;i<8;i++){
    const x=i*64+(j%2)*32,y=j*48,v=Math.round(198+22*sin((i+8)%8*8+j*17));
    c.fillStyle='rgb('+v+','+v+','+(v+2)+')';c.fillRect(x,y,64,48);
    c.fillStyle='#30313c66';c.fillRect(x,y,64,3);c.fillRect(x,y,1,48);
    c.fillStyle='#ffffff33';c.fillRect(x,y+45,64,3)
   }
  }
 });
 // Light painted stucco on John and Green. The warm mottled plaster
 // used under older unpainted walls was too dark in both street views.
 const limewash=canvas('John Street limewash',96,96,(g,w,h)=>{
  const tones=['#e6e6e4','#eeeeeb','#f4f4f1','#fafaf7'];
  g.fillStyle='#f1f1ee';g.fillRect(0,0,w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(x*47+y*163+(x*y+13*x+y*y)*17)%137;
   if(i%3)continue;
   g.fillStyle=tones[i%4];g.fillRect(x,y,1,1)
  }
 });
 const louver=canvas('Bayard louvers',128,384,(c,w,h)=>{
  c.fillStyle='#f0f0f0';c.fillRect(0,0,w,h);
  for(let y=12;y<h-12;y+=9){
   c.fillStyle='#555';c.fillRect(12,y,w-24,9);
   c.fillStyle='#c1c1c1';c.fillRect(13,y+2,w-26,6)
  }
  c.fillStyle='#eee';c.fillRect(4,185,w-8,14)
 });
 function shopPin(name,address,x,z,width,aliases){
  const d={name,address,x,z,nx:0,nz:1,width};
  if(aliases)d.aliases=aliases;
  directory.push(d)
 }
 function shell(l,r,back,front,h,col,key='brickwork',scale=2.15){
  at();box((l+r)/2,0,(back+front)/2,r-l,h,front-back,col,key,scale);
  solids.push([l,back,r,front])
 }
 // The outer casing and sill project from the wall. A single plane per
 // glazing bar is enough inside the shadow of the casing.
 function sash(x,y,w,h,z=0,options={}){
  const {cols=3,rows=4,col=ivory,tone=0x455156,shutter=0,
    sill=true,bar=.024,shade=0,key='lite',depth=.115,upperOnly=false}=options;
  box(x,y-.065,z+depth/2,w+.153,h+.145,depth,col);
  const f=z+depth;
  wall(x,y,f+.009,w,h,tone,key,1,1,.57);
  if(shade)wall(x,y+h*(1-shade),f+.014,w,h*shade,0xb7b4a9,'lite',1,1,.8);
  const start=upperOnly?.5:0;
  for(let i=1;i<cols;i++)wall(x+w*(i/cols-.5),y+start*h,f+.022,bar,h*(1-start),col);
  for(let j=Math.max(1,Math.ceil(start*rows));j<rows;j++)wall(x,y+h*j/rows,f+.027,w,2*j===rows?bar*2:bar,col);
  if(sill)box(x,y-.14,z+.118,w+.36,.11,.37,putty);
  if(shutter){
   const d=Math.min(.48,w*.48);
   for(const s of [-1,1]){
    const u=x+s*(w/2+d/2+.101);
    box(u,y-.064,z+.063,d,h+.128,.128,shutter);
    wall(u,y-.039,z+.137,d-.035,h+.078,shutter,louver)
   }
  }
 }
 // Straight stone or timber strip following a rake, in the façade plane.
 function rake(a,y,b,t,z,size,col){
  const len=Math.hypot(b-a,t-y),u=(t-y)*size/(2*len),v=(b-a)*size/(2*len);
  quad(xyz(a+u,y-v,z),xyz(b+u,t-v,z),xyz(b-u,t+v,z),xyz(a-u,y+v,z),col);
 }
 function fanlight(x,y,z,r,rise,frame=ivory,spokes=3,glass=0x394547){
  const pt=(t,a)=>xyz(x+cos(t)*a,y+sin(t)*rise*a/r,z);
  for(let i=0;i<16;i++){
   const a=PI*i/16,b=PI*(i+1)/16;
   quad(pt(a,0),pt(a,r),pt(b,r),pt(b,0),glass,'lite');
   quad(pt(a,r),pt(a,r+.092),pt(b,r+.092),pt(b,r),frame)
  }
  for(let i=1;i<=spokes;i++){
   const t=i*PI/(spokes+1);
   rake(x,y,x+r*cos(t),y+rise*sin(t),z+.008,.035,frame)
  }
  box(x,y-.056,z-.054,2*r+.18,.075,.147,frame)
 }
 // Folded cloth with a hanging valance and two closed ends.
 function shade(x,y,z,w,d,rise,col,valance=.257){
  const l=x-w/2,r=x+w/2,f=z+d,b=y+valance,t=b+rise;
  quad(xyz(l,b,f),xyz(r,b,f),xyz(r,t,z),xyz(l,t,z),col);
  for(const u of [l,r])quad(xyz(u,y,z),xyz(u,y,f),xyz(u,b,f),xyz(u,t,z),col);
  wall(x,y,f,w,valance,col);
  floor(x,y+.008,f-.022,w,.044,col);
  return f+.012
 }
 // A dense hedge core keeps daylight from showing through the clipped
 // garden borders. Share the ground-cover material from green-south.js.
 function privet(x,y,z,w,h,d){
  const key='Green boxwood',bevel=Math.min(.169,d*.22,h*.22);
  const top=y+h,a=w/2,b=d/2;
  const p=(i,j,v,k=0)=>xyz(x+i*(a-k),v,z+j*(b-k));
  for(const [i,j] of [[-1,1],[1,1],[1,-1],[-1,-1]]){
   const span=(i===j?d:w)/1.743;
   quad(p(i,j,y),p(j,-i,y),p(j,-i,top-bevel),p(i,j,top-bevel),
    0xb5c493,key,span,(h-bevel)/.865,.42,null,.779);
   quad(p(i,j,top-bevel),p(j,-i,top-bevel),p(j,-i,top,bevel),p(i,j,top,bevel),
    0xc5d295,key,span,bevel/.719,.733,null,1)
  }
  floor(x,top,z,w-2*bevel,d-2*bevel,0xc6d5a1,key,w/1.763,d/.87)
 }
 return {boards,slates,limewash,shopPin,shell,sash,rake,fanlight,shade,privet}
}

// The estate verge gives way to diagonally scored concrete at the
// commercial frontage. Keep the shared curb returns and drive aprons.
function westernWalk({at,xyz,quad,box,pole,floor,wall,shadow,canvas,trunks}){
 at();
 floor(-379.187,.152,-9.873,73.218,2.136,0xc5c99c,'grass',15.9,.464);
 for(const z of [-8.794,-10.952])floor(-379.187,.153,z,73.218,.032,0x887c68);
 for(const [l,r] of [[-335.24,-303.33],[-296.02,-288]]){
  const n=-13.498,s=-8.744;
  floor((l+r)/2,.151,(n+s)/2,r-l,s-n,0xebe6dd,'concrete',(r-l)/1.75,(s-n)/1.75);
  for(const sign of [-1,1])for(let x=l-(s-n);x<=r;x+=2.317){
   const a=Math.max(l,x),b=Math.min(r,x+s-n);
   if(b-a<.03)continue;
   const p=(u,d)=>[u,.153,(sign<0?s:n)+sign*(u-x)+d];
   quad(p(a,-.011),p(b,-.011),p(b,.011),p(a,.011),0xacaaa3)
  }
 }

 // Two established trees along the Palmer block and one by Mercer.
 // Keep the shallow rim and dirt inset consistent with 2–10 Nassau.
 for(const [x,z] of [[-149.98,-9.9],[-135,-9.9],[-404.16,12.374]]){
  floor(x,.155,z,2.46,1.242,0x6e5948,'concrete',1.64,.863);
  for(const side of [-1,1]){
   box(x+side*1.218,.154,z,.043,.042,1.226,0xada49b);
   box(x,.154,z+side*.604,2.432,.042,.039,0xada49b)
  }
 }

 // The arrow, shield and information panel share one original drawing.
 const slate='#202322',cream='#fcfcf5';
 const faces=canvas('Nassau Bayard signs',288,768,c=>{
  const w=384;
  c.scale(.75,.75);
  const panel=(y,h,bg,ink)=>{
   c.fillStyle=bg;c.fillRect(0,y,w,h);
   c.strokeStyle=ink;c.lineWidth=6;c.strokeRect(10,y+10,w-20,h-20);
   c.fillStyle=ink
  };
  const txt=(s,y,size)=>{
   c.font='bold '+size+'px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(s,w/2,y,w-57)
  };
  panel(0,165,cream,slate);txt('NORTH',86,98);
  c.fillStyle=slate;c.fillRect(0,172,w,384);c.fillStyle=cream;c.beginPath();
  for(let k of [1,-1]){
   // Follow the upper and lower scallops on either side.
   const u=x=>192+k*x;
   c.moveTo(192,191);c.quadraticCurveTo(u(58),229,u(138),198);
   c.lineTo(u(174),259);c.bezierCurveTo(u(128),315,u(195),350,u(151),438);
   c.quadraticCurveTo(u(131),485,192,535);c.closePath()
  }
  c.fill();c.fillStyle=slate;txt('206',368,149);
  panel(563,194,cream,slate);c.beginPath();
  for(const [x,y] of [[47,640],[223,640],[223,594],[337,660],[223,726],[223,680],[47,680]])c.lineTo(x,y);
  c.fill();
  panel(764,260,'#22537b',cream);txt('PRINCETON',829,58);txt('INFO',941,111)
 });
 const post=(x,z,a,h)=>{
  at(x,z,a);pole(0,.134,0,.04,h,0x838681,.039,7);
  trunks.push([x,z,.071]);shadow(0,.157,0,.813,.784)
 };
 const face=(y,w,h,t,b)=>{
  box(0,y,.052,w,h,.03,0x8f928d);
  const p=(u,v)=>xyz(u,v,.076),a=w/2;
  const low=1-(b-2)/1024,high=1-(t+2)/1024;
  quad(p(-a,y),p(a,y),p(a,y+h),p(-a,y+h),0xffffff,faces,1,1,1,
   [.005,low,.995,low,.995,high,.005,high])
 };
 post(-398.5,-9.36,PI/2,3.458);
 face(2.056,.761,.383,563,757);
 face(2.467,.761,.761,172,556);
 face(3.259,.761,.328,0,165);
 post(-380.57,-9.44,.599,2.661);
 face(2.114,.902,.611,764,1024);
 // Reuse the regulation plate from nassau.js. B1390–91 show the east
 // plate fixed to the acorn lamp beside the Chase frontage.
 for(let i=0;i<2;i++){
  if(i)at(-285.34,-9.24,PI/2);
  else post(-394.6,-9.18,PI/2,2.788);
  const y=i?2.559:2.058;
  box(0,y,.081,.812,.812,.031,0x8f928d);
  wall(0,y,.104,.812,.812,0xffffff,'Nassau turn restriction')
 }
 at()
}

export function westernKit(h){
 return {...h,...trim(h),mark:lettering(h)}
}

export function bayard(h){
 const kit=westernKit(h);
 palmerHouse(kit);
 bankStreet(kit);
 twentyNassau(kit);
 mercerFork(kit);
 westernWalk(kit);
 h.at()
}
