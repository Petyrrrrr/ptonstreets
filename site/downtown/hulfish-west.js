// The north side of Hulfish opposite the garage. Keep the central
// forecourt open along the angled building line and around to Chambers.
const {PI,sin,cos,atan2,hypot}=Math;
const trim=0xefe8d7,stone=0xcabbab,navy=0x27455b,ink=0x242424,
 slate=0x526760,iron=0x323332,wood=0x886044;
const X=-189.087,Z=-192.591,angle=-.04658,width=58.372;
const shoulder=width*2/14,wings=1.251;

// The garage and the shops follow separate surveyed lines. Measure
// the curb furniture from the street center, independent of both.
const centerLine=x=>-180.61+(x+173.15)*(x< -173.15?.72/56.03:.61/18.15);
export const northCurb=x=>centerLine(x)-4.55;

// A shallow window painting behind the modeled muntins. The bakery
// cases, lights and shelves are illustrative, with no invented menu text.
function bakeryLight({canvas,xyz,box,quad,wall},x,y,z,w,height,cols,rows,left,right){
 const key=canvas('Hulfish pastry window',1280,384,(c,W,H)=>{
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
  const oval=(x,y,w,h,tone,a=0)=>{
   c.beginPath();c.ellipse(x,y,w,h,a,0,2*PI);c.fillStyle=tone;c.fill()
  };
  const light=c.createLinearGradient(0,0,0,H);
  light.addColorStop(0,'#514338');light.addColorStop(.495,'#b39c7f');light.addColorStop(1,'#58463c');
  rect(0,0,W,H,light);
  for(let i=0;i<7;i++){
   const x=i<3?i*138+14:548+(i-3)*176;
   rect(x,67,128,104,'#4c3829');rect(x+5,72,118,94,'#322e26');
   for(let j=0;j<7;j++){
    rect(x+14,85+j*11,55+13*sin(j*7.314+i),2,'#cfbc9b');
    rect(x+98,85+j*11,11,2,'#e4d2ac')
   }
  }
  rect(0,258,501,126,'#674b39');rect(0,250,508,15,'#b49876');
  for(let j=0;j<6;j++){
   const x=12+j*35;
   for(let i=0;i<j%4+1;i++){
    rect(x,233-i*16,29,16,i%2?'#ede6dc':'#d9dbd0');
    rect(x+1,246-i*16,27,4,'#4a6170')
   }
  }
  for(let i=0;i<15;i++){
   const x=304+i*11;
   oval(x,194+13*sin(i*5.77),12,64,'#c48d54',.077*(i-7));
   oval(x+4,189+13*sin(i*5.77),6,51,'#e5b56f',.077*(i-7))
  }
  rect(287,202,187,59,'#79513d');
  for(let i=0;i<7;i++)rect(288,204+i*8,183,3,'#aa825b');
  rect(515,154,734,212,'#423932');
  for(let j=0;j<3;j++){
   const y=225+j*61;
   rect(521,y-49,721,6,'#edd3a4');
   rect(521,y,721,9,'#927151');
   for(let i=0;i<14;i++){
    const x=556+i*49;
    oval(x,y-2,28,5,'#d6ccae');
    if(j===1){
     rect(x-15,y-24,31,21,'#87543d');oval(x,y-25,17,5,'#d8b981');
     oval(x+2,y-29,4,4,'#b53f31')
    }else{
     oval(x,y-9,22,11,j?'#aa6633':'#cd9955',-.15);
     for(let k=-1;k<=1;k++)oval(x+k*9,y-12,2,9,'#e4b479',.51)
    }
   }
  }
  for(const x of [81,361,581,873,1154]){
   rect(x-2,0,4,102,'#29231d');
   const g=c.createRadialGradient(x,101,7,x,101,88);
   g.addColorStop(0,'#ffe4b9c9');g.addColorStop(1,'#ffb76100');
   rect(x-88,13,176,176,g);oval(x,101,25,23,'#ffebc2')
  }
  rect(0,0,W,H,'#63849527');
  for(let x of [57,311,641,1001]){
   c.beginPath();c.moveTo(x,0);c.lineTo(x+117,0);c.lineTo(x+243,H);
   c.lineTo(x+102,H);c.closePath();c.fillStyle='#f9f5dc17';c.fill()
  }
 });
 box(x,y-.061,z-.068,w+.165,height+.138,.153,trim);
 const p=(s,t)=>xyz(x+w*s,y+t*height,z+.025);
 quad(p(-.5,0),p(.5,0),p(.5,1),p(-.5,1),0xfff3e3,key,1,1,.737,
  [left,0,right,0,right,1,left,1]);
 for(let j=1;j<cols;j++)wall(x+w*(j/cols-.5),y,z+.044,.041,height,trim);
 for(let j=1;j<rows;j++)wall(x,y+height*j/rows,z+.047,w,2*j===rows?.087:.041,trim)
}

function block(h){
 const {at,xyz,box,wall,floor,quad,solids,walks,shade,sash}=h;
 // The sidewalk on the Chambers side widens into a paved forecourt.
 at();
 floor(-187.941,.149,-190.073,65.182,7.492,0xe6dfd2,'concrete',36.87,4.22);
 floor(-219.318,.148,-204.374,3.966,22.416,0xe5dfd3,'concrete',2.37,12.68);
 walks.push([-220.298,-193.401,-155.498,-186.361],[-220.966,-214.881,-217.648,-193.352]);
 for(let i=0;i<32;i++)floor(-218.98+i*2.032,.151,-189.706,.017,6.148,0xaaa396);
 for(let i=0;i<3;i++)floor(-187.979,.151,-187.459-i*2.032,64.185,.016,0xaaa396);
 // A narrow strip of red pavers continues the pattern beside the
 // original Palmer Square blocks. It bends opposite the alley.
 for(const [a,b] of [[-218.931,-173.15],[-173.15,-155.149]]){
  const p=(x,t)=>[x,.157,northCurb(x)-t];
  quad(p(a,.247),p(b,.247),p(b,.891),p(a,.891),
   0xc8a08c,'redbrick',(b-a)*.891,.759)
 }
 at(X,Z,angle);
 const length=19.493,r=width*.5;
 box(0,.024,-length/2,width,14.277,length,0xe9bfa3,'redbrick',2.376);
 box(0,13.982,-length/2,width+.211,.342,length+.519,trim);
 box(1.672,.031,-23.695,45.228,17.85,9.267,0xccad9e,'brickwork',2.286);
 // Follow the skew with shallow collision spans. The two projecting
 // shop windows are added independently below.
 function register(u,w,f){
  const p=xyz(u-w/2,.153,f),q=xyz(u+w/2,.153,f);
  solids.push([Math.min(p[0],q[0]),Math.min(p[2],q[2])-length,
   Math.max(p[0],q[0]),Math.max(p[2],q[2])])
 }
 for(let j=0;j<16;j++)register(width*((j+.5)/16-.5),width/16,0);
 solids.push([-210.692,-220.398,-164.34,-211.751]);
 // The central upper floors recede around the office gable. The
 // difference between the two street wings is smaller than the
 // uncertainty of a one-metre laser sample.
 const p=(u,y,f)=>xyz(u,y,f);
 for(const k of [-1,1]){
  const u=k*(r+shoulder)/2,w=r-shoulder;
  box(u,3.863,wings/2,w,10.428,wings,0xe9bfa3,'redbrick',2.376);
  box(u,3.821,wings/2,w+.074,.175,wings+.262,trim);
  box(u,14.001,wings/2,w+.156,.31,wings+.476,trim);
  quad(p(u-w/2,14.279,wings+.224),p(u+w/2,14.279,wings+.224),
   p(u+w/2-(k>0?2.317:0),17.856,-2.317),p(u-w/2+(k<0?2.317:0),17.856,-2.317),
   0x74857f,h.slates,w/2.148,2.674);
  for(const d of [shoulder,r]){
   const v=k*d;
   quad(p(v,14.28,.218),p(v,14.28,wings+.228),
    p(v-(d===r?k*2.317:0),17.856,-2.314),p(v-(d===r?k*2.317:0),17.856,-2.314),slate)
  }
 }
 for(const s of [-1,1]){
  const f=s<0?-length:0;
  quad(p(-r,14.279,f+s*.224),p(r,14.279,f+s*.224),p(r-2.317,17.856,f-s*2.317),p(-r+2.317,17.856,f-s*2.317),slate);
  const u=s*r;
  quad(p(u,14.279,.224),p(u,14.279,-length-.224),p(u-s*2.317,17.856,-length+2.317),
       p(u-s*2.317,17.856,-2.317),slate)
 }
 floor(0,17.856,-length/2,width-4.621,length-4.621,0x797975);
 function elevation(w,n,dormer){
  const runs=dormer?
   [[-(r+shoulder)/2,r-shoulder,wings],[0,2*shoulder,0],[(r+shoulder)/2,r-shoulder,wings]]:
   [[0,w,0]];
  for(const [u,span,f] of runs)for(const [y,height,depth] of [
   [4.065,.215,.316],[4.317,.106,.225],[13.717,.216,.289],[14.171,.159,.448]
  ])box(u,y,f+.084,span+.107,height,depth,trim);
  for(let j=0;j<n;j++){
   const u=w*((j+.5)/n-.5);
   const f=dormer&&Math.abs(u)>shoulder?wings:0;
   for(let y of [4.896,8.036,11.221]){
    if(dormer&&y<6&&Math.abs(u)<shoulder)continue;
    const pair=!dormer||j%3!==1;
    const ww=pair?2.184:1.212;
    sash(u,y,ww,1.885,f+.021,{cols:pair?4:2,rows:6,col:trim,shade:(j*.717+y)%1*.397,sill:false});
    wall(u,y+1.983,f+.087,ww+.426,.205,0xe8d5b9);
    wall(u,y-.159,f+.092,ww+.311,.106,trim);
    if(pair)wall(u,y,f+.199,.165,1.887,trim)
   }
   if(j===0||j===n-1||j%2===1)continue;
   box(u,14.489,f-.986,1.939,2.711,2.08,slate);
   box(u,17.043,f-1.009,2.196,.176,2.388,0x647972);
   sash(u,14.952,1.475,1.739,f+.076,{cols:3,rows:4})
  }
 }
 elevation(width,14,true);
 for(const u of [-28.007,-11.989,5.858,25.188]){
  box(u,15.47,-2.415,.981,3.511,1.125,0xddc5b1,'redbrick',2.12);
  box(u,18.907,-2.415,1.269,.229,1.377,stone)
 }
 for(let u of [-28.942,-17.501,-4.368,10.516,28.935]){
  const f=Math.abs(u)>shoulder?wings:0;
  box(u,3.862,f+.132,.117,9.883,.188,iron);
  for(let j=1;j<5;j++)wall(u,1.412+j*2.861,f+.237,.182,.093,0x1d1e1d)
 }
 // Cream-framed paired sash and blue awnings round the Chambers corner.
 for(const s of [-1,1]){
  at(X,Z,angle);
  const [x,,z]=xyz(s*r,.14,-length/2);
  at(x,z,angle+s*PI/2);
  elevation(length,5,false);
  for(let i=-2;i<=2;i++){
   const u=i*3.823;
   if(s>0&&i<0){
    const start=i===-2?.078:.589;
    bakeryLight(h,u,.589,.213,3.046,2.873,5,4,start,start+.368);
    box(u,.451,.165,3.326,.108,.294,stone)
   }else sash(u,.589,3.046,2.873,.086,{cols:4,rows:2,col:trim,tone:0x676860});
   if(s<0)shade(u,2.721,.232,3.391,.891,.84,navy,.217)
  }
 }
 at()
}

function shops(h){
 const {at,xyz,box,wall,quad,pole,mark,shade,interior,canvas,solids,trunks,directory,plant}=h;
 at(X,Z,angle);
 const pin=(name,address,u,f,width)=>{
  const [x,,z]=xyz(u,.145,f);
  directory.push({name,address:address+' Hulfish St',x,z,nx:sin(angle),nz:cos(angle),width})
 };
 const block=(x,w,f)=>{
  const p=xyz(x-w/2,.145,f),q=xyz(x+w/2,.145,f);
  solids.push([p[0],Math.min(p[2],q[2])-f-.171,q[0],Math.max(p[2],q[2])])
 };
 // The displays turn inward to meet the doors. Keep the tapered
 // vestibules walkable between the short diagonals.
 function reveal(x,y,w,front,back,side,key,tint){
  const p=(a,b,k=.012)=>xyz(x+side*w*a,b,back+(front-back)*a+k);
  const panel=(l,r,b,t,c,m)=>quad(p(l,b,m),p(r,b,m),p(r,t,m),p(l,t,m),c);
  const Y=3.196;
  quad(p(0,y),p(1,y),p(1,Y),p(0,Y),0xe2d7bd,key);
  panel(0,1,.162,y,tint,.025);
  for(let i=0;i<=3;i++)panel(i/3-.019,i/3+.019,y,Y,tint,.027);
  for(let t of [y,1.973,2.571,3.14])panel(0,1,t,t+.055,tint,.035);
  for(let j=0;j<3;j++)block(x+side*w*(j+.5)/3,w/3,back+(front-back)*(j+1)/3)
 }
 const display=canvas('Hulfish shelves',640,384,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#49433e');g.addColorStop(.71,'#69533e');g.addColorStop(1,'#2b211a');
  c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let j=0;j<4;j++)for(let i=0;i<26;i++){
   const x=i*25,y=99+j*83;
   c.fillStyle=['#272a20','#4c2828','#687043','#332925'][(i+5*j)%4];
   c.fillRect(x+4,y-42,14,42);c.fillRect(x+8,y-63,6,22);
   c.fillStyle=['#eeceb7','#cfbd87','#cc8d72','#e7debb'][(i*i+j*7)%4];
   c.fillRect(x+5,y-36,12,19);
   c.fillStyle='#443b30';c.fillRect(x,y,25,8);c.fillStyle='#b28f68';c.fillRect(x,y,25,2)
  }
  c.fillStyle='#72939f38';c.fillRect(0,0,w,h)
 });
 // Two deep display bays frame a pair of recessed doors. The three
 // separate valances remain visible when crossing from the garage.
 const center=-11.076;
 for(let j=-1;j<=1;j++){
  const u=center+j*4.182,depth=j?2.052:.627,w=3.996;
  const y=j?.571:.229,height=3.191-y;
  box(u,.143,depth/2,w,3.501,depth,0x554333);
  wall(u,y,depth+.026,w-.259,height,0xfff1d2,j?display:'glazing');
  for(let k=-3;k<=3;k++)box(u+k*.614,y,depth+.057,k%3?.047:.107,3.191-y,.089,j?0xe6d2ad:0x352f28);
  for(const Y of [y,2.125,2.567,3.124])wall(u,Y,depth+.119,w-.166,.061,j?0xe6d2ad:0x3f332d);
  if(j){
   box(u,.461,depth+.066,w+.177,.134,.294,0x8f7c60);
   const side=(x,f)=>xyz(x,.188,f);
   for(const k of [-1,1]){
    const a=side(u+k*w/2,.207),b=side(u+k*w/2,depth);
    quad(a,b,[b[0],3.241,b[2]],[a[0],3.241,a[2]],0xb7a383,'glazing')
   }
  }else{
   for(let k of [-1,1])box(u+k*.191,1.046,depth+.136,.041,.673,.081,0xc4a778,'brass')
  }
  block(u,w,depth+.081);
  const f=shade(u,2.678,depth+.131,4.111,j?1.115:1.971,.819,ink,.29);
  mark(['princeton','corkscrew','wine'][j+1],u,2.703,f,3.51,.237)
 }
 for(let s of [-1,1])reveal(center+s*1.255,.566,.924,2.079,.769,s,display,0xe6d2ad);
 pin('Princeton Corkscrew Wine Shop',49,center,.817,12.546);
 // A coopered barrel between the display and the main sidewalk.
 const bx=center-4.301,bf=2.916;
 const ring=(j,r,y)=>xyz(bx+r*cos(j*PI/9),y,bf+r*sin(j*PI/9));
 for(let i=0;i<18;i++){
  for(const [a,b,r,t,color] of [[.149,.614,.289,.368,i%2?0x9f693e:wood],[.614,1.124,.368,.285,i%2?0x9f693e:wood],
    [.221,.271,.31,.319,iron],[.496,.541,.357,.363,iron],[.789,.832,.345,.339,iron],[1.016,1.054,.308,.302,iron]]){
   quad(ring(i,r,a),ring(i+1,r,a),ring(i+1,t,b),ring(i,t,b),color)
  }
  quad(ring(i,.292,1.124),ring(i+1,.292,1.124),ring(i,0,1.124),ring(i,0,1.124),wood)
 }
 const barrel=xyz(bx,.146,bf);
 trunks.push([barrel[0],barrel[2],.349]);
 for(const s of [-1,1]){
  const u=center+s*2.36;
  box(u,.157,2.612,.569,.558,.569,trim);box(u,.64,2.612,.625,.124,.625,0xfbf9ef);
  const [x,,z]=xyz(u,0,2.612);
  trunks.push([x,z,.309]);plant(x,z,1.038,.498,0x6c8656,7)
 }
 // The office entrance is a separate address. June Street View shows
 // the timber pair and stepped massing, while the neighboring fitness
 // studio opened in November. See evidence/west-returns.md.
 const rust=0xebbf9f,burgundy=0x713c35,white=0xfaf6ee,brown=0x452d28;
 const core=width/28;
 box(0,3.806,.826,2*shoulder,3.633,1.679,rust,'redbrick',2.222);
 box(0,4.091,1.731,2*shoulder+.129,.221,.291,trim);
 box(0,7.237,1.736,2*shoulder+.142,.248,.306,trim);
 box(0,7.529,.791,2*shoulder+.229,.137,2.047,0x465d58);
 // The low central eave falls at about 7.5 m in the older height grid.
 // The peak of the brick gable is close to 10 m.
 for(let j of [-3,-1,3]){
  const u=j*core;
  h.sash(u,4.875,2.115,1.895,1.711,{cols:4,rows:6,col:trim});
  wall(u,4.877,1.851,.153,1.89,trim);
  box(u,6.907,1.772,2.488,.188,.256,0xd9c3a8)
 }
 box(core,3.736,1.711,5.402,3.758,.844,rust,'redbrick',2.222);
 h.sash(core,4.877,2.936,1.929,2.148,{cols:6,rows:6,col:trim});
 for(let k of [-1,1])wall(core+k*.492,4.887,2.306,.123,1.905,trim);
 box(core,6.936,2.176,3.434,.199,.268,0xe5d1b7);
 box(core,7.296,2.193,5.71,.247,.341,trim);
 const peak=10.115,sill=7.49;
 const p=(u,y,f)=>xyz(core+u,y,f);
 quad(p(-2.703,sill,2.15),p(2.703,sill,2.15),p(0,peak,2.15),p(0,peak,2.15),rust,'redbrick',1,1,.887,
  [0,0,2.489,0,1.2445,1.24,1.2445,1.24]);
 for(let k of [-1,1]){
  quad(p(k*2.913,sill,2.32),p(0,peak+.135,2.32),p(0,peak+.135,-.043),
   p(k*2.913,sill,-.043),0x6a7f73,h.slates,1.71,1.085);
  h.rake(core+k*2.947,sill-.012,core,peak+.14,2.325,.193,trim);
  h.rake(core+k*2.953,sill+.147,core,peak+.299,2.334,.088,slate)
 }
 // A recessed unlettered bay and the pair of tall office doors.
 box(-2.818,.143,.707,3.622,3.692,1.425,burgundy);
 for(let j=0;j<3;j++){
  const u=-4.021+j*1.203;
  wall(u,.539,1.442,1.069,2.616,0x826458,'glazing');
  wall(u,2.414,1.494,1.077,.086,burgundy)
 }
 block(-2.818,3.622,1.446);
 box(core,.143,.056,4.31,3.715,.106,burgundy);
 for(let s of [-1,1]){
  const u=core+s*2.534;
  box(u,.143,1.043,.97,3.736,2.126,rust,'redbrick',2.148);
  box(u,.129,2.123,1.013,.388,.114,stone);
  block(u,1,2.125);
  box(core+s*1.889,.141,1.118,.328,3.427,1.995,burgundy);
  block(core+s*1.889,.326,2.134);
  const door=core+s*.551;
  box(door,.168,.144,1.078,2.644,.122,brown);
  wall(door,.697,.218,.828,1.949,0xc4a787,'glazing');
  wall(door,.286,.232,.842,.321,0x301f1a);
  box(door,.19,.235,.86,.16,.025,0xc4a46a,'brass');
  box(core+s*.128,1.092,.272,.038,.562,.092,0xd1ae77,'brass');
  wall(core+s*1.423,.303,.174,.477,2.401,0xbba489,'glazing');
  // Brass carriage wall sconces flanking the recessed 47 Hulfish timber entry.
  box(core+s*2.18,2.38,2.24,.14,.18,.18,iron);
  box(core+s*2.18,2.48,2.34,.18,.34,.18,0xffe4b3);
  box(core+s*2.18,2.82,2.34,.24,.09,.24,iron)
 }
 wall(core,2.847,.137,3.349,.548,0xa7896c,'glazing');
 for(const k of [-1,0,1])wall(core+k*.84,2.85,.16,.042,.54,trim);
 box(core,.142,.28,3.62,.06,.48,stone);
 box(core,3.412,1.246,5.807,.515,2.104,trim);
 box(core,3.887,2.229,5.989,.166,.259,0xd5c4ae);
 mark('officeNo',core,3.479,2.316,.619,.397,iron);
 h.floor(core,.16,1.148,3.521,2.315,0xcbbaa4,'masonry',2.19,1.387);
 h.shadow(core,.17,1.568,4.827,4.767);

 // The blue awnings turn the Chambers corner. The white frames at
 // 45 and 43 begin on the east side of the office lobby.
 for(const [l,r,name,key,num,col] of [[-28.924,-17.649,'SkinSpirit','skin',53,0x254764],
    [5.337,16.574,'[solidcore]','solid',45,white]]){
  const u=(l+r)/2,w=r-l,bay=w/3;
  const blue=num===53;
  for(let i=-1;i<=1;i++){
   const x=u+i*bay,door=!i;
   const y=door?.224:.609,f=door?.724:1.288;
   box(x,.148,f/2,bay-.02,3.731,f,col);
   if(!door)box(x,.47,f+.06,bay-.06,.12,.22,stone);
   wall(x,y,f+.021,bay-.231,3.259-y,blue?0xdbcdb1:0x798797,
    door||!blue?'glazing':interior(3,i>0?1:0));
   for(const s of [-1,0,1])box(x+s*(bay-.272)/2,y,f+.024,.07,3.283-y,.104,blue?iron:trim);
   box(x,2.634,f+.021,bay-.134,.089,.106,blue?iron:trim);
   if(!door)for(const m of [-1,1])wall(x+m*bay*.24,2.68,f+.06,.032,.56,blue?iron:trim);
   if(!blue&&!door)for(let j of [-1,1]){
    wall(x+j*bay*.236,y,f+.086,.031,3.259-y,trim);
    wall(x,1.889,f+.089,bay-.212,.046,trim)
   }
   if(door){
    box(x+.229,.966,f+.134,.042,.528,.062,0xb19867,'brass');
    box(x,.23,f+.06,bay-.38,.18,.04,0xb89d68,'brass');
    box(x,.145,f+.12,bay-.16,.055,.34,stone)
   }
   if(blue)shade(x,2.837,f+.094,bay-.072,.914,.665,col,.271);
   block(x,bay,f+.107)
  }
  box(u,3.299,.738,w,.542,1.371,col);
  box(u,3.753,1.419,w+.053,.122,.212,blue?0x1f394c:trim);
  mark(key,u,blue?2.849:3.329,blue?1.751:1.437,blue?3.343:3.512,blue?.242:.398,blue?trim:ink);
  pin(name,num,u,.872,w)
 }
 // At the bakery the door is set farther back than the white shop
 // windows. Its angled side lights continue the divided-light fronts.
 const cafe=22.012;
 for(let s of [-1,1]){
  const a=s<0?16.673:24.016,b=s<0?20.008:28.997;
  const u=(a+b)/2,w=b-a,n=s<0?2:3;
  box(u,.147,.719,w,3.69,1.46,white);
  for(let i=0;i<n;i++){
   const x=a+(i+.5)*w/n;
   const j=i+(s<0?0:2);
   bakeryLight(h,x,.616,1.566,w/n-.162,2.531,3,5,j/5,(j+1)/5);
   box(x,.223,1.49,w/n-.184,.257,.066,0xe5e1d8);
   wall(x,.261,1.53,w/n-.297,.182,white)
  }
  box(u,.473,1.508,w+.034,.103,.272,trim);
  block(u,w,1.595);
  reveal(cafe+s*1.068,.594,.949,1.596,.321,s,'glazing',white);
  const x=cafe+s*.519;
  box(x,.166,.111,1.05,3.206,.244,white);
  wall(x,.57,.251,.857,1.957,0xfbf0dd,'glazing');
  wall(x,2.663,.251,.866,.587,0xf1e3c3,'glazing');
  wall(x,.572,.27,.041,1.968,white);
  for(let j=1;j<4;j++)wall(x,.572+j*.48,.271,.862,.044,white);
  box(cafe+s*.125,.973,.295,.034,.399,.058,0xad854d,'brass')
 }
 box(22.851,3.258,.891,12.384,.582,1.681,white);
 box(22.851,3.786,1.741,12.548,.123,.344,trim);
 mark('maman',cafe,3.269,1.748,2.542,.514,0x1d2625);
 pin('maman',43,cafe,.417,10.737);
 h.shadow(cafe,.155,1.247,4.311,3.552);
 at()
}

// The canopy turns beside the first outside tables. The old corner
// tree at x = −156.95 is east of the outer pier line.
function gallery(h){
 const {at,xyz,box,floor,wall,mark,trunks,walks,pole,shadow}=h;
 const white=0xf9f5ec;
 at(X,Z,angle);
 const west=26.642,east=30.987,front=3.284,rear=-5.984;
 const edge=(west+east)/2,turn=(front+rear)/2;
 const d=front-rear;
 for(let [u,f] of [[west,front],[east,front],[east,-1.289],[east,rear]]){
  box(u,.144,f,.599,3.527,.626,0xe4b895,'redbrick',2.171);
  box(u,.119,f,.662,.423,.685,stone);
  box(u,3.353,f,.673,.291,.691,trim);
  const [x,,z]=xyz(u,0,f);
  trunks.push([x,z,.422])
 }
 box(edge,3.589,turn,east-west+.74,.541,d+.764,0xeabda0,'redbrick',2.128);
 box(edge,4.096,turn,east-west+.862,.182,d+.855,trim);
 box(edge,4.283,turn,east-west+.933,.074,d+.926,0x6b7a6f);
 // Pale flags continue under the short return. Keep the walk inside
 // this canopy clear between the piers and the eastern windows.
 floor(30.193,.158,turn,2.455,d+.727,0xe5d9c6,'masonry',1.54,6.127);
 for(let f of [1.171,-3.617]){
  box(30.19,3.529,f,.293,.069,.301,ink);
  box(30.19,3.479,f,.227,.057,.241,0xffe0b3)
 }
 const [x,,z]=xyz(width/2,.146,0);
 at(x,z,angle+PI/2);
 box(3.392,3.152,.237,6.931,.46,.305,white);
 for(let i=0;i<3;i++){
  mark(['coffee','pastry','kitchen'][i],1.114+i*2.273,3.215,.404,1.817,.329,ink)
 }
 // Narrow side flags terminate at the last pier. The service area
 // beyond that point remains outside the walk.
 at();
 floor(-158.226,.148,-195.059,2.832,3.641,0xe3d8c8,'concrete',1.78,2.216);
 walks.push([-159.258,-196.671,-157.358,-193.283]);
 // Two small cafe tables past the corner. Each pair of chairs faces
 // the table.
 for(let [u,f] of [[-156.404,-188.308],[-156.257,-192.334]]){
  at(u,f,.242);
  pole(0,.151,0,.243,.062,iron,.166,8);
  pole(0,.201,0,.044,.674,iron,.038,7);
  pole(0,.849,0,.381,.065,trim,.381,14);
  pole(0,.914,0,.38,.006,white,.001,14);
  shadow(0,.162,0,1.798,2.026);
  for(let s of [-1,1]){
   const v=s*.621;
   box(0,.561,v,.451,.059,.409,white);
   for(let k of [-1,1]){
    box(k*.192,.142,v+s*.172,.033,.929,.032,white);
    box(k*.192,.142,v-s*.168,.033,.439,.032,white)
   }
   for(let j=0;j<4;j++)wall(0,.744+j*.094,v+s*.175,.407,.054,white);
   const [x,,z]=xyz(0,0,v);
   trunks.push([x,z,.302])
  }
  trunks.push([u,f,.357])
 }
 at()
}

function curbside(h){
 const {at,xyz,wall,pole,box,quad,shadow,trunks,plant,streetAsset}=h;
 // Stop short of the western zebra. The second reach changes
 // bearing slightly where the service lane meets Hulfish.
 for(const [a,b] of [[-217.447,-173.15],[-173.15,-154.611]]){
  const p=(u,d)=>[u,.026,centerLine(u)+d];
  for(const t of [-.111,.111])quad(p(a,t+.041),p(b,t+.041),p(b,t-.041),p(a,t-.041),0xd4b95d)
 }
 // White end marks on the six-meter curb bays. Leave the space
 // opposite John Street Alley clear.
 for(const x of [-194.261,-187.747,-181.542,-175.471,-168.474,-162.072,-155.081]){
  const z=northCurb(x)+1.176;
  at(x,z);
  h.floor(0,.029,0,.08,2.087,0xddd8c6);
  h.floor(0,.029,1.021,.623,.088,0xddd8c6)
 }
 // Use the same shield artwork as Palmer Square West. From John
 // Street Alley and the car exit the arrow points left to Chambers.
 for(let x of [-197.074,-169.592]){
  const z=northCurb(x)-.459;
  at(x,z);
  pole(0,.147,0,.033,3.328,0x75796f,.032,7);
  box(0,1.916,.034,.678,1.462,.046,0x787971);
  const p=(u,y)=>xyz(u,y,.065);
  const v=1-542/694;
  quad(p(-.337,2.238),p(.337,2.238),p(.337,3.37),p(-.337,3.37),
   0xffffff,'Hulfish route shields',1,1,1,[0,v,1,v,1,1,0,1]);
  wall(0,1.933,.069,.653,.291,0xf9f7ef);
  wall(.038,2.039,.076,.345,.079,ink);
  const a=(u,y)=>xyz(u,y,.079);
  quad(a(-.232,2.079),a(-.077,1.955),a(-.077,2.201),a(-.077,2.201),ink);
  trunks.push([x,z,.079])
 }
 for(let x of [-205.07,-187.474,-175.712,-161.474]){
  const z=northCurb(x)-.481;
  at(x,z);
  pole(0,.143,0,.041,1.088,0x4a5350,.033,7);
  box(0,1.125,0,.412,.093,.114,iron);
  for(let s of [-1,1]){
   const u=s*.135;
   box(u,1.149,0,.207,.305,.177,0x545c57);
   pole(u,1.395,0,.134,.096,0xa63c33,.116,8);
   pole(u,1.483,0,.117,.041,0xb4493b,.002,8);
   for(let d of [-1,1])wall(u,1.249,d*.097,.139,.073,0x171817)
  }
  shadow(0,.163,0,1.078,.729);
  trunks.push([x,z,.228])
 }
 for(const x of [-200.836,-184.193]){
  streetAsset('bench',x,northCurb(x)-1.475,PI,.741)
 }
 streetAsset('bike',-194.889,northCurb(-194.889)-1.57,PI-.121,.627);
 // Cast-iron tree grates under the West Hulfish north curb trees, matching Hulfish East.
 for(let i=0;i<9;i++){
  const tx=i===5?-193.463:-156.6-i*8.223,tz=-185.863-i*.021;
  if(tx<-217)continue;
  at(tx,tz);
  for(let j=-12;j<=12;j++)if(Math.abs(j)>4){
   box(.052*j,.156,0,.024,.013,1.12,0x494540)
  }else for(let s of [-1,1])box(.052*j,.156,.43*s,.024,.013,.27,0x494540);
  for(let s of [-1,1])box(0,.155,.57*s,1.34,.018,.032,iron);
  for(let k=0;k<12;k++){
   const a=k*PI/6,b=(k+1)*PI/6;
   quad(xyz(.29*cos(a),.162,.29*sin(a)),xyz(.34*cos(a),.162,.34*sin(a)),
    xyz(.34*cos(b),.162,.34*sin(b)),xyz(.29*cos(b),.162,.29*sin(b)),iron)
  }
 }
 // Paired red sleeves sit at the curb. Above them, hanging baskets
 // continue the planters on the original Palmer Square lamps.
 for(const x of [-171.182,-195.585,-208.383]){
  const z=northCurb(x)-.439;
  h.lamp(x,z);
  at(x,z);
  box(0,3.203,0,1.108,.051,.053,iron);
  for(let s of [-1,1]){
   const u=s*.497;
   for(let j of [-1,1]){
    const line=(a,y)=>xyz(u+a,y,.021);
    quad(line(0,3.183),line(.016,3.183),line(j*.238+.016,2.712),line(j*.238,2.712),iron)
   }
   pole(u,2.453,0,.127,.268,0x664837,.251,9);
   plant(x+u,z,2.769,.358,0x829348,8);
   for(let k=0;k<18;k++){
    const t=k*2.412,r=.336*Math.sqrt(k/18);
    const col=[0xe2d5ca,0xba514b,0xfae4d2,0xc0688e][k%4];
    const head=(i,q=.041)=>{
     const a=i*PI/3,x=r*cos(t),z=r*sin(t),height=2.867-r*.375+.052*sin(3*t);
     return xyz(u+x+q*cos(a)*sin(t),height+q*sin(a),z-q*cos(a)*cos(t))
    };
    quad(head(0),head(1,.046),head(2),head(3,.046),col);
    quad(head(3,.046),head(4),head(5,.046),head(0),col)
   }
  }
 }
 // A tall tapered topiary marks the transition to the white shop.
 at(X,Z,angle);
 for(let u of [-3.918,5.716]){
  const v=2.47;
  pole(u,.154,v,.244,.556,0xc5a07e,.383,10);
  pole(u,.656,v,.395,.091,0xdeba99,.398,10);
  pole(u,.696,v,.034,1.958,0x524032,.015,6);
  const [x,,z]=xyz(u,0,v);
  for(let i=0;i<6;i++)plant(x,z,1.087+.306*i,.396-.043*i,0x738e50,7);
  shadow(u,.163,v,1.471,1.692);
  trunks.push([x,z,.401])
 }
 at()
}

function portal(h){
 const {at,box,wall,quad,xyz,solids,rake,lantern,mark,shadow}=h;
 const span=hypot(44.19,2.89),t=26.247;
 const x=-176.51-t*44.19/span,z=-171.59-t*2.89/span;
 at(x,z,PI-atan2(2.89,44.19));
 // Low clipped shrubs sit in a bed along the oblique deck wall.
 // Leave both lanterns and the retracting barrier in a clear opening.
 for(const [a,b] of [[7.123,21.627],[30.072,43.416]]){
  const u=(a+b)/2-t;
  h.floor(u,.153,.782,b-a+.177,.981,0x6d5441,'masonry',(b-a)/1.946,.653);
  h.privet(u,.115,.777,b-a,.602,.773)
 }
 for(const k of [-1,1]){
  const u=k*4.546;
  for(const [y,ht] of [[1.262,2.476],[4.751,1.417]])wall(u,y,.119,1.473,ht,0x393632);
  box(k*5.149,.153,.192,.353,7.552,.547,0xc19b7e);
  box(k*2.944,.113,.719,1.287,5.419,1.581,0xd3b39e,'redbrick',2.35);
  box(k*2.944,.142,1.388,1.324,.468,.293,stone);
  const pos=xyz(0,0,1.288);
  at(pos[0],pos[2],PI-atan2(2.89,44.19));
  lantern(k*2.875,2.784);
  at(x,z,PI-atan2(2.89,44.19))
 }
 const p=(u,y,f)=>xyz(u,y,f);
 box(0,3.551,.705,7.185,2.689,1.585,0xe5c4a8,'redbrick',2.35);
 box(0,3.474,1.332,7.414,.227,.486,trim);
 // Keep the apron continuous through the curb. The garage interior is
 // closed to the walk, with a dim lane painting behind the real barrier.
 const exit=h.canvas('Hulfish garage lane',448,320,(c,w,h)=>{
  const bg=c.createLinearGradient(0,0,0,h);
  bg.addColorStop(0,'#746d63');bg.addColorStop(.48,'#242828');bg.addColorStop(1,'#4b4945');
  c.fillStyle=bg;c.fillRect(0,0,w,h);
  for(let i=4;i>=0;i--){
   const z=1/(1+i*.663);
   const l=224-z*187,r=224+z*187;
   c.fillStyle='#353638';c.fillRect(l,160-z*136,z*373,z*17);
   c.fillStyle='#77726a';c.fillRect(l,160-z*126,19*z,238*z);
   c.fillRect(r-19*z,160-z*126,19*z,238*z);
   c.fillStyle='#e3dfce';c.fillRect(224-54*z,160-z*119,108*z,z*8)
  }
  for(const s of [-1,1]){
   c.beginPath();c.moveTo(224+s*138,320);c.lineTo(224+s*144,320);
   c.lineTo(224+s*22,187);c.closePath();c.fillStyle='#bab4a5';c.fill()
  }
 });
 wall(0,.144,.109,4.621,3.397,0xe2dcd2,exit);
 const f=u=>3.152-.0525*u;
 quad(p(-2.314,.156,.074),p(2.314,.156,.074),p(2.314,.156,f(2.314)),p(-2.314,.156,f(-2.314)),
  0xb9b29d,'concrete',2.947,1.882);
 quad(p(-2.314,.156,f(-2.314)),p(2.314,.156,f(2.314)),p(2.648,.024,f(2.648)+.757),
  p(-2.648,.024,f(-2.648)+.757),0xb4a998,'concrete',2.947,.481);
 // Beveled curb-cut flares and painted exit lane arrow on the concrete apron.
 for(const s of [-1,1]){
  quad(p(s*2.314,.156,f(s*2.314)),p(s*2.648,.024,f(s*2.648)+.757),
   p(s*2.82,.156,f(s*2.82)),p(s*2.314,.156,f(s*2.314)),0xc9bfad)
 }
 quad(p(-.11,.163,1.25),p(.11,.163,1.25),p(.11,.163,2.35),p(-.11,.163,2.35),0xeae5d8);
 quad(p(-.32,.163,2.35),p(.32,.163,2.35),p(0,.163,2.85),p(0,.163,2.85),0xeae5d8);
 // Split horizontal coping cleanly around the 3-pane gable window with sill & header trim.
 for(const s of [-1,1])box(s*2.36,6.083,1.426,2.82,.236,.399,trim);
 quad(p(-3.624,6.281,1.506),p(3.624,6.281,1.506),p(0,8.908,1.506),p(0,8.908,1.506),
  0xe8c0a2,'redbrick',1,1,.884,[0,0,3.311,0,1.6555,1.481,1.6555,1.481]);
 for(let s of [-1,1]){
  const a=s*3.913;
  quad(p(a,6.171,1.741),p(0,9.128,1.741),p(0,9.128,-4.126),p(a,6.171,-4.126),slate);
  rake(a,6.173,0,9.128,1.744,.213,trim);
  rake(a,6.289,0,9.244,1.749,.093,slate)
 }
 box(0,5.247,1.531,1.805,2.302,.178,trim);
 box(0,5.12,1.57,2.04,.14,.32,stone);
 box(0,7.55,1.56,2.02,.15,.28,stone);
 wall(0,5.353,1.637,1.581,2.091,0x53616a,'lite');
 for(const s of [-1,1])wall(s*.263,5.353,1.651,.053,2.091,trim);
 for(const y of [6.04,6.74])wall(0,y,1.659,1.632,.048,trim);
 // Framed red EXIT cabinet with top light hood.
 box(0,3.84,1.565,1.54,.59,.11,iron);
 box(0,3.872,1.586,1.427,.527,.093,0x973b34);
 box(0,4.43,1.64,1.46,.055,.22,iron);
 mark('exit',0,3.915,1.651,1.245,.381);
 box(1.877,.154,.858,.392,1.035,.564,0x807c6b);
 // Yellow guard bollards protecting the masonry jambs at the barrier.
 for(const s of [-1,1]){
  h.pole(s*2.18,.15,1.42,.08,1.02,0xdcb635,.08,8);
  h.pole(s*2.18,1.16,1.42,.082,.05,0x2a2a28,.04,8)
 }
 box(0,.972,.894,3.978,.149,.079,0xf7f2e9);
 for(let i=-4;i<=4;i++)wall(i*.444,.978,.953,.226,.132,0xaf3835);
 shadow(0,.158,1.284,7.648,1.314);
 solids.push([x-3.728,z-1.725,x+3.728,z+.377]);
 at()
}

export function hulfishWest(h){
 block(h);shops(h);gallery(h);curbside(h);portal(h)
}
