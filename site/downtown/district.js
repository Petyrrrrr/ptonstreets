import {hulfish} from './hulfish.js';
import {innNorth} from './inn-north.js';
import {innGround} from './inn-ground.js';
import {palmerWest} from './palmer-west.js';
// Surveyed frontages. Rectified metric coordinates stay independent of the rendering library.
export function district({zones:Z,unitsById:U},g){
const {at,xyz,quad,wall,floor,box,pole,block,roof,pic,title,canvas,shadow,curb,road,line,sign,tree,plant,lamp,streetAsset,lantern,shop,canopy,displayBay,facade,bay,cornice,counter,interior,solids,trunks,directory,models}=g;
const {PI,cos,sin,hypot}=Math, tau=PI*2,ivory=0xf5f3eb,black=0x242528,stone=0xcebea8,brick=0xffe0ac;
const width=u=>u.span[1]-u.span[0],mid=u=>(u.span[0]+u.span[1])/2;
function shell(zone,c=brick){
 const {bounds:[l,n,r,s],height:h}=zone;
 block((l+r)/2,(n+s)/2,r-l,s-n,h,c);
}
function register(u,edge){
 const [nx,nz]={E:[1,0],W:[-1,0],N:[0,-1],S:[0,1]}[u.face];
 directory.push({name:u.name,x:nx?edge:mid(u),z:nz?edge:mid(u),nx,nz,width:width(u),address:u.address,view:u.view});
}
function script(str,x,y,z,w,h,background='#1e1e21',ink='#fffdf3',face='italic 600 84px Georgia'){
 const k=canvas('sign '+str+background,1792,128,(c,W,H)=>{
   c.fillStyle=background;c.fillRect(0,0,W,H);c.fillStyle=ink;c.font=face;c.textAlign='center';c.textBaseline='middle';c.fillText(str,W/2,H*.54,W*.966)
 });
 pic(k,x,y,w,h,z);
}
// Swept masonry or painted millwork. The two faces of an arch have a reveal between them.
function arch(x,y,r,t,z0,z1,c,fill=0){
 const p=(a,d,z)=>xyz(x+d*cos(a),y+d*sin(a),z);
 for(let i=0;i<36;i++){
  const a=PI*i/36,b=PI*(i+1)/36;
  if(fill)quad(xyz(x+r*cos(b),y-.008,z0),xyz(x+r*cos(a),y-.008,z0),p(a,r,z0),p(b,r,z0),fill,"inset");
  quad(p(a,r,z1),p(a,r+t,z1),p(b,r+t,z1),p(b,r,z1),c);
  for(const d of [r,r+t])quad(p(a,d,z0),p(a,d,z1),p(b,d,z1),p(b,d,z0),c);
 }
}
function sash(x,w,y,h,z,n,rows,key='glazing',frame=ivory,door=false){
 box(x,y-.065,z+.044,w+.13,h+.125,.105,frame);
 for(let i=0;i<n;i++){
  let d=w/n,u=x+(i-(n-1)*.5)*d;
  wall(u,y,z+.105,d-.055,h,key==='lite'?0x545d60:0xdce1db,Array.isArray(key)?key[i%key.length]:key,1,1,.73);
  for(let j=1;j<rows;j++)box(u,y+j*h/rows,z+.128,d,.038,.052,frame);
  if(d>.87)box(u,y,z+.123,.042,h,.056,frame);
  if(door){
   let a=u+(i===0?1:-1)*(d*.5-.117);
   box(a,1.07,z+.19,.037,.27,.064,0xb4a271,'brass');
   box(u,y,z+.149,d,.17,.075,frame)
  }
 }
 for(let j=0;j<=n;j++)box(x+(j/n-.5)*w,y-.036,z+.15,j===0||j===n?.121:.09,h+.09,.105,frame);
 box(x,y+h,z+.134,w+.174,.097,.154,frame);
 box(x,y-.091,z+.138,w+.257,.114,.22,frame);
}
function hotelWindows(w,start,floors,count){
 for(let j=0;j<floors;j++)for(let i=0;i<count;i++){
  const x=(i+.5-count/2)*w/count,y=start+j*3.16;
  bay(x,y,1.07,1.8);
  box(x,y-.11,.126,1.49,.122,.29,stone)
 }
}
function apron(x,w,base,name){
 canopy(x,w,0x292a2d,base);
 box(x,base-.101,1.053,w,.318,.06,black);
 if(name)script(name,x,base-.082,1.104,w-.035,.273)
}
const cafe=U.soup,{bounds:[west,n,east,s],height:high}=Z.inn;
const [left,right,recess,lintel]=cafe.porch,L=east-west,D=s-n;
const cafeKeys=[counter('PRINCETON SOUP & SANDWICH CO.',-1,'glazing'),'glazing',counter('PRINCETON SOUP & SANDWICH CO.',1,'glazing')];
// Remove material where the porch runs into the building, including from the collision hull.
at(east,n,PI);
function wing(a,b,depth){
 box((a+b)/2,0,-(D+depth)/2,b-a,lintel,D-depth,brick,'brickwork',2.68);
 solids.push([east-b,n+depth,east-a,s]);
}
wing(0,left,0);wing(left,right,recess);wing(right,L,0);
box(L/2,lintel,-D/2,L,high-lintel,D,brick,'brickwork',2.68);
box(L/2,high,-D/2,L+.45,.24,D+.45,stone);
for(let [x,w] of cafe.arches){
 const base=3.88;
 box(x,.15,.056,w,.61,.145,ivory);box(x,.18,.154,w+.085,.15,.206,stone);
 sash(x,w-.43,.73,2.65,.024,3,3,cafeKeys);
 box(x,3.43,.084,w-.088,.434,.164,ivory);
 for(let [y,d] of [[3.46,.24],[3.65,.19],[3.78,.304]])box(x,y,d*.5,w+.029,.116,d,ivory);
 arch(x,base,w/2-.212,.152,.057,.232,ivory,0xe3e2dc);
 arch(x,base,w/2-.238,.052,.073,.147,0xceccc6);
 arch(x,base,w/2-.075,.068,.072,.274,ivory);
}
const shopName='PRINCETON SOUP & SANDWICH COMPANY';
apron(cafe.arches[0][0],4.954,2.942,shopName);
for(const u of [5.918,10.59]){
 box(u,.171,.024,.116,3.095,.089,stone);
 box(u,3.273,.048,.182,.192,.158,ivory)
}
for(const u of [.376,15.889]){
 box(u,1.341,.083,.058,4.706,.088,0x74675a);
 box(u,5.54,.194,.307,.184,.392,0xc9c4b6);
 box(u,5.581,.395,.227,.103,.031,black)
}
const center=(left+right)/2;
box(center,.142,-recess/2,right-left,.024,recess+.18,0xbeb4a7);
box(center,.17,-recess+.066,right-left-.034,3.18,.162,0xe0dcd0);
sash(center-.45,2.39,.238,2.54,-recess+.162,2,4,['display','glazing'],ivory,true);
box(center+1.12,1.27,-recess+.177,.52,.95,.06,black);
title('30',center+1.12,1.52,-recess+.213,.48,.26,'#242528','#faf2dc',500,'Georgia');
for(const x of [left+.053,right-.053])box(x,.155,-recess+.37,.11,3.166,.64,ivory);
box(center,3.27,-recess/2,right-left,.057,recess,0xcec5b8);
for(const j of [-1,1]){
 box(center+j*.991,3.224,-recess*.5,.208,.052,.208,black);
 box(center+j*.991,3.214,-recess*.5,.155,.017,.155,0xffebc7)
}
lantern(center,3.57);
box(L/2,6.588,.126,L+.18,.24,.303,0xd7c9b3);
box(L/2,6.814,.122,L+.2,.087,.347,ivory);
at((east+west)/2,n,PI);hotelWindows(L,7.53,4,5);cornice(L,high-.36,stone);
// Eastern side on Palmer Square East. Black industrial transoms above the shopfronts.
at(east,n+D/2,PI/2);
box(0,6.59,.128,D,.259,.31,stone);hotelWindows(D,7.53,4,19);cornice(D,high-.36,stone);
const [a,b]=cafe.returnZ;
at(east,(a+b)/2,PI/2);
box(0,.161,.044,b-a-.84,6.3,.12,ivory);
sash(0,10.02,3.75,2.39,.116,5,2,'lite',0x393733);
sash(-2.19,5.63,.63,2.41,.134,4,3,cafeKeys);
sash(2.13,2.44,.25,2.765,.134,2,4,'display',ivory,true);
sash(4.26,1.427,.63,2.41,.134,1,3,'glazing');
apron(2.61,5.32,2.88,shopName);apron(-2.72,5.03,2.88,'');
register(cafe,n);
const frame=U.frame;
at(east,mid(frame),PI/2);
box(0,.145,.03,12.8,6.374,.11,ivory);
sash(0,11.76,3.84,2.26,.082,6,2,'lite',black);
sash(0,2.53,.25,2.704,.094,2,3,'display',black,true);
for(const i of [-1,1]){
 const key=canvas('frame studio '+i,600,800,(c,w,h)=>{
  c.fillStyle='#715b4e';c.fillRect(0,0,w,h);c.fillStyle='#a89783';c.fillRect(0,0,w,617);
  for(let k=0;k<5;k++){
   let x=[35,310,30,195,401][k],y=[109,50,424,449,352][k],a=[240,258,142,162,169][k],b=[268,262,146,128,221][k];
   c.fillStyle='#342b21';c.fillRect(x+6,y+6,a,b);
   c.fillStyle=k%2?'#79624d':'#242420';c.fillRect(x,y,a,b);
   c.fillStyle='#ecddc5';c.fillRect(x+8,y+8,a-16,b-16);
   c.fillStyle=['#647580','#b36a47','#465949','#78704c','#aa8547'][(k+1+i)%5];c.fillRect(x+27,y+27,a-54,b-54);
   c.fillStyle='#ebc58c';c.beginPath();c.arc(x+.55*a,y+.48*b,.138*a,0,PI*2);c.fill()
  }
  c.fillStyle='#392d27';c.fillRect(0,615,600,12)
 });
 sash(i*3.64,4.31,.553,2.417,.094,3,2,[key,'glazing',key],black)
}
title('F R A M E B R I D G E',0,3.109,.123,6.2,.59,'#f1efe6','#232323',500);
register(frame,east);
directory.push({name:U.hotel.name,x:-71.9,z:-106.4,nx:1,nz:0,width:11.96,address:U.hotel.address,view:U.hotel.view||[-65.03,-106.4,PI/2,.057]});
at((east+west)/2,s);hotelWindows(L,1,6,5);
// U-shaped court. From Hulfish, white gates screen the side terraces.
shell(Z.court,0xeacda9);
for(const wing of [Z.courtNorth,Z.courtUpper]){
 const {bounds:[l,n,r,s],height:h}=wing,b=Z.court.height;
 box((l+r)/2,b,(n+s)/2,r-l,h-b,s-n,0xebd1b2,'brickwork',2.15);
 box((l+r)/2,h-.12,(n+s)/2,r-l+.28,.17,s-n+.28,0xdfd9c5);
 box((l+r)/2,h+.05,(n+s)/2,r-l+.33,.09,s-n+.33,0x768075);
}
shell(Z.westInn,0xe4c29c);
for(const [x,t] of [[west,-PI/2],[-121.4,PI/2]]){
 at(x,-156.98,t);
 for(let j=-1;j<=1;j++){
  let a=j*8.57;
  if(x===west){
   // Recessed hotel court. The light balcony fronts are solid below the dark glazing.
   box(a,.14,.138,4.92,6.275,.349,ivory);
   sash(a,4.381,.71,5.116,.27,4,5,'glazing',black);
   box(a,2.33,1.031,4.627,.146,2.124,stone);
   box(a,2.443,2.01,4.629,1.132,.141,ivory);
   box(a,3.575,2.011,4.734,.078,.203,stone);
   box(a,6.346,.365,5.07,.153,.863,stone);
   for(let t of [-1,1]){
    box(a+t*2.24,2.443,1.165,.141,1.132,1.677,ivory);
    box(a+t*2.24,3.575,1.165,.173,.078,1.677,stone);
    box(a+t*1.653,2.274,1.6,.236,.056,.236,0xffe0bc)
   }
   continue
  }
  box(a,.1,.22,7.36,6.44,.53,ivory);sash(a,6.61,.71,5.3,.412,4,5,'glazing',black);
  box(a,2.41,.826,7.28,.98,1.67,ivory);
  box(a,3.38,1.59,7.31,.076,.067,black);
  for(let k=-16;k<=16;k++)box(a+k*.212,3.39,1.59,.032,.636,.032,black);
  box(a,4,1.59,7.23,.062,.057,black);
 }
 hotelWindows(26.37,7.31,x===west?4:0,8);
}
at(-105.3,-143,PI);
for(let i=-4;i<=4;i++){bay(i*3.34,1.16,1.75,2.38,true);bay(i*3.34,4.55,1.61,2.03)}
cornice(31.5,7.1);at(-103.31,-143.02,PI);hotelWindows(27.8,7.824,1,8);cornice(28.26,9.86);
at(-105.3,-121);hotelWindows(31.4,4.88,1,10);cornice(31.45,7.19);at(-94.2,-121);hotelWindows(10,7.95,1,3);
for(let j of [-1,0,1]){at(-105.3+j*10.38,-121);shop(10.33,'',5,3)}
at();floor(-105.31,.046,-156.9,31.92,27.65,0x92b678,'grass',4,4);
for(const x of [-93.74,-116.61]){
 box(x,.132,-169.05,8.94,2.08,.123,ivory);
 for(let j=-18;j<=18;j++)box(x+j*.237,.17,-169.14,.035,2,.057,0xabaaa0);
 for(let i of [-1,1])box(x+i*4.31,.14,-169.09,.221,2.29,.244,ivory);
 box(x,2.19,-169.08,8.9,.118,.189,ivory);
}
for(let i=0;i<5;i++)box(-105.19,.04+i*.064,-171.4+i*.34,13,.146,.41,stone);
for(let i of [-1,1]){
 at();box(-105.28+i*7.78,.134,-169.887,6.31,.516,1.496,stone);box(-105.28+i*7.78,.617,-169.887,6.39,.077,1.55,ivory);for(let j=0;j<6;j++)plant(-105.28+i*(5+j),-169.9,.978,.82,0x729652,12);
 tree(-105.25+i*8,-165.72,10.3);
}
at(-105.2,-156.685);box(0,.046,0,10.22,.394,27.29,stone);floor(0,.444,0,10.22,27.29,0xf2e8d6,'concrete',6,13);
// Opposite corner. The brick arches are open below the spring line.
const playa=U.playa,[ex,en,er,es]=Z.east.bounds,[aw,ad,ah]=playa.arcade,ew=er-ex;
at();
// Setback at the doorway north of the gallery (R1568–R1572).
for(const [x,z1,z2]of [[ex,en+ad,-116.45],[-52.69,-116.45,-112.4],[ex,-112.4,-107.86],[-56.19,-107.86,-104.94],[ex,-104.94,es]]){
 box((x+er)/2,0,(z1+z2)/2,er-x,ah,z2-z1,0xf5daba,'brickwork',2.61);
 solids.push([x,z1,er,z2])
}
box((ex+aw+er)/2,0,en+ad/2,ew-aw,ah,ad,0xf5daba,'brickwork',2.61);
// The roof over the arcade turns a full storey below the hotel eave.
const seam=-152.46,loft=11.37;
box((ex+er)/2,ah,(seam+es)/2,ew,14.53-ah,es-seam,0xf5daba,'brickwork',2.61);
box((ex+er)/2,14.46,(seam+es)/2,ew+.27,.21,es-seam+.36,stone);
box((ex+er)/2,ah,(en+seam)/2,ew,loft-ah,seam-en,0xf4d0b7,'brickwork',2.61);
solids.push([ex+aw,en,er,en+ad]);
for(let [x,z]of [[ex+.27,en+.27],[ex+aw-.27,en+.27],[ex+.27,en+ad-.27]]){
 box(x,.12,z,.54,3.98,.54,0xffebcd,'brickwork',2.43);box(x,.15,z,.64,.26,.64,stone);
 trunks.push([x,z,.46])
}
function arcade(w){
 let r=(w-1.08)/2;
 for(let i=0;i<36;i++){
  let a=PI*i/36,b=PI*(i+1)/36;
  const x=v=>cos(v)*r,y=v=>2.36+1.86*sin(v);
  for(const z of [0,-.54])quad(xyz(x(b),y(b),z),xyz(x(a),y(a),z),xyz(x(a),ah,z),xyz(x(b),ah,z),brick,'brickwork',.106,.77);
  quad(xyz(x(a),y(a),0),xyz(x(b),y(b),0),xyz(x(b),y(b),-.54),xyz(x(a),y(a),-.54),0xad825f);
 }
 for(const sign of [-1,1])box(sign*(w/2-.27),3.78,-.27,.54,.9,.54,brick,'brickwork',2.41);
 box(0,ah-.133,.047,w+.1,.198,.321,stone);
}
at(ex+aw/2,en,PI);arcade(aw);
quad(xyz(-aw*.55,ah,.085),xyz(aw*.55,ah,.085),xyz(0,ah+1.51,.085),xyz(0,ah+1.51,.085),0x4a4642);
for(let i of [-1,1])quad(xyz(i*aw*.55,ah,.166),xyz(0,ah+1.51,.166),xyz(0,ah+1.66,.166),xyz(i*aw*.55,ah+.158,.166),ivory);
sash(0,3.91,.25,2.99,-ad,4,4,'display',ivory,true);
at(ex,en+ad/2,-PI/2);arcade(ad);sash(0,3.47,.68,2.53,-aw,3,3,'glazing');
// B1648, R1628 and R1634 show the two meeting arches, deep eaves on
// the little gable and the bench underneath. Finish the inside of each return.
for(const [x,z,angle,w] of [[ex+aw/2,en,PI,aw],[ex,en+ad/2,-PI/2,ad]]){
 at(x,z,angle);
 for(let i=0;i<37;i++){
  const r=(w-1.08)/2;
  const p=(offset,t)=>xyz((r+offset)*cos(t),2.36+(1.86+offset)*sin(t),.011);
  const a=PI*(i+.03)/37,b=PI*(i+.965)/37;
  quad(p(0,a),p(0,b),p(.185,b),p(.185,a),[0xb38565,0xbb8b6d,0xb98264][i%3])
 }
 for(let side of [-1,1])for(let j=0;j<3;j++)
  box(side*(w/2-.269),4.343+j*.073,-.17,.62+.12*j,.075,.711+.077*j,ivory)
}
at(ex+aw/2,en,PI);
for(let side of [-1,1]){
 const edge=side*aw*.55;
 quad(xyz(edge,ah+.151,.166),xyz(0,ah+1.66,.166),xyz(0,ah+1.66,-.069),xyz(edge,ah+.151,-.069),0x58534d);
 box(side*(aw/2-.271),.157,-.106,.587,.116,.296,stone)
}
box(0,4.53,-ad/2,aw-1.077,.149,ad-.99,0xd5ccb9);
box(0,4.495,-ad/2,.453,.041,.453,black);
box(0,4.471,-ad/2,.391,.028,.391,0xffedc8);
shadow(0,.176,-ad/2,aw+.5,ad+1.5);
for(const [x,z,rot,w]of [[(er+ex+aw)/2,en,PI,ew-aw],[ex,(en+ad+playa.returnZ[1])/2,-PI/2,playa.returnZ[1]-en-ad]]){
 at(x,z,rot);
 box(0,.17,.037,w-.91,3.976,.147,ivory);box(0,.156,.071,w-.81,.519,.198,stone);
 box(0,3.377,.126,w-.956,.079,.173,0xdedac9);
 box(0,4.069,.126,w-.699,.141,.27,ivory);box(0,4.23,.115,w-.668,.053,.298,stone);
 for(let a of [-1,1])box(a*(w/2-.539),.681,.107,.207,3.446,.231,ivory);
 sash(0,w-1.46,.84,2.42,.111,Math.round(w/.912),3,[counter(playa.name,-1,'display'),'glazing',counter(playa.name,1,'display')]);
 title(playa.name,0,3.492,.126,4.46,.536,'#f3f0e6','#191a1a',700);
 lantern(-w/2+.33,3.52);
}
at((ex+er)/2,en,PI);hotelWindows(ew,8.84,1,5);for(let i=-2;i<=0;i++)bay(i*3.16,5.68,1.07,1.8);
cornice(ew,loft-.26,ivory);
// 80 Hulfish. A standing-seam cross gable, white rake and semicircular
// fan vent break the silhouette over the low portico (B1650 and June 2026).
function ventGable(w,rise,depth){
 const x=w/2,top=loft+rise,base=loft+.34;
 const f=(X,Y,Z)=>xyz(X,Y,Z);
 for(let z of [.028,-depth])quad(f(-x,loft,z),f(x,loft,z),f(0,top,z),f(0,top,z),0xf2cdb0,'brickwork',w/2.61,rise/2.61,1,[0,0,w/2.61,0,x/2.61,rise/2.61,x/2.61,rise/2.61]);
 const metal=0x565c59;
 for(let side of [-1,1]){
  const foot=side*(x+.233),h=loft-rise*.233/x;
  const plane=(a,b,l,r,y,c)=>quad(f(a,y+top-Math.abs(a)*rise/x,l),f(b,y+top-Math.abs(b)*rise/x,l),f(b,y+top-Math.abs(b)*rise/x,r),f(a,y+top-Math.abs(a)*rise/x,r),c);
  plane(0,foot,.231,-depth-.027,.001,metal);
  for(let j=.17;j> -depth;j-=.404){
   plane(0,foot,j,j-.041,.044,0x818786);
   plane(0,foot,j-.041,j-.087,.005,0x3a4140)
  }
  for(let [z,y,t,c] of [[.119,.097,.135,ivory],[.195,.039,.073,0xdfdfdb],[.24,.016,.054,metal]]){
   quad(f(0,top-y,z),f(foot,h-y,z),f(foot,h-y-t,z),f(0,top-y-t,z),c);
   quad(f(0,top-y-t,z),f(foot,h-y-t,z),f(foot,h-y-t,0),f(0,top-y-t,0),c)
  }
  box(foot-side*.104,h-.083,(.223-depth)/2,.227,.093,depth+.223,0xe5e3da)
 }
 const r=rise*.395;
 arch(0,base,r,.131,.061,.204,ivory,0x5d6060);
 for(let h=.063;h<r;h+=.074)box(0,base+h,.093,2*Math.sqrt(r*r-h*h),.031,.021,0xcac9be);
 box(0,base-.092,.133,2*r+.45,.133,.197,ivory);
 for(let i of [-1,0,1])box(i*r*.456,base,.119,.042,r*(i?.891:1),.049,ivory)
}
at(ex,(en+seam)/2,-PI/2);cornice(seam-en,loft-.232,ivory);
ventGable(seam-en,3.814,ew);
at((ex+er)/2,en,PI);ventGable(8.729,2.785,6.821);
for(let i of [-1,1]){
 box(i*(ew/2-.198),4.742,.117,.108,6.414,.119,0x655c4e);
 for(let h of [5.836,8.733,10.711])box(i*(ew/2-.198),h,.124,.162,.054,.131,0x8a7f6f)
}
register(playa,en);
innGround(g,U);
directory.push({name:U.toys.name,x:ex,z:-150.324,nx:-1,nz:0,width:width(U.toys),address:U.toys.address});
register(U.teresa,ex);
// The north storefronts share a covered parking structure. The garage is a deep slot.
shell(Z.alo);shell(Z.halo,0xc9a883);shell(Z.terrace,0xeac398);
innNorth(Z.garage,g,U.ref,sash);
for(const [id,zone]of [['alo',Z.alo],['rhone',Z.garage],['ref',Z.garage],['brandy',Z.garage],['pub',Z.halo],['cake',Z.halo],['med',Z.terrace]]){
 const u=U[id],z=zone.bounds[3],w=width(u);
 at(mid(u),z);
 if(id==='alo'){
  // The brick base turns the corner at the garden. A shuttered plaster
  // storey and braced balcony sit above it on the Hulfish side.
  for(const [x,f,a,width] of [[mid(u),z,0,w],[zone.bounds[0],z-7.172,-PI/2,14.322]]){
   at(x,f,a);
   box(0,4.09,.039,width,7.357,.145,0xeee1c9,'stucco',3.056);
   box(0,3.924,.049,width,.169,.171,0xb1856a);
   cornice(width,7.472,ivory);cornice(width,11.21,ivory);
   at(x+.151*sin(a),f+.151*cos(a),a);
   for(let i=-2;i<=2;i++){
    const q=i*width/5;
    bay(q,4.884,1.421,1.479,true);
    bay(q,8.427,1.224,1.776);
    if(i===-1||i===2){
     box(q,7.849,.689,2.577,.146,1.497,0xb8aa91);
     box(q,8.829,1.374,2.548,.079,.088,ivory);
     for(let k=-8;k<=8;k++)box(q+k*.151,7.89,1.368,.041,.969,.036,ivory);
     for(let s of [-1,1]){
      const x0=q+s*1.19;
      box(x0,7.961,1.369,.101,1.076,.104,ivory);
      box(x0,8.829,.693,.055,.089,1.416,ivory);
      quad(xyz(x0,7.779,1.29),xyz(x0,7.779,1.43),xyz(x0,6.649,.013),xyz(x0,6.772,.013),ivory)
     }
    }
   }
   if(a)for(let i=-1;i<=1;i++){
    sash(i*4.321,3.669,.644,2.499,.074,3,2,'glazing',ivory);
    canopy(i*4.321,3.871,0x252224,3.023)
   }
  }
  at(mid(u),z)
 }else if(zone!==Z.garage){hotelWindows(w,4.75,2,Math.round(w/3.15));cornice(w,zone.height-.39)}
 register(u,z);
 if(id==='ref')continue;
 const count=w>13?3:1;
 for(let j=0;j<count;j++){
  const x=(j-(count-1)/2)*w/count,r=w/count;
  let dark=zone===Z.halo;
  box(x,.17,.04,r-.66,3.36,.094,dark?0x24201f:stone);
  sash(x,r-1.07,j===(count-1)/2?.25:.691,j===(count-1)/2?2.67:2.23,.105,Math.round((r-1.1)/1.55),2,[dark?counter(u.name,1,'display'):interior(u.use,j%3),'glazing',dark?counter(u.name,-1,'display'):interior(u.use,(j+1)%3)],dark?0x40332a:ivory,j===(count-1)/2);
  let cloth=({med:0x7f3327,brandy:0x293465,rhone:0x343536,cake:0x702e34})[id]||0x252522;
  canopy(x,r-.52,cloth,2.977);
  if(j===(count-1)/2){
   let len=Math.min(r-.94,u.name.length*.369+1.22);
   box(x,2.884,1.057,r-.52,.173,.061,cloth);
   title(u.name,x,2.898,1.096,Math.min(len,Math.max(1.12,u.name.length*.221)),.305,'#'+cloth.toString(16),'#fff9ed',600)
  }
  if(zone!==Z.garage)for(let t of [-1,1])box(x+t*(r/2-.138),.132,.14,.27,3.792,.329,brick,'brickwork',2.66);
  if(id==='alo'&&j!==1)title('alo',x,2.893,1.104,.655,.261,'#252522','#fff9ed',600);
  if(id==='brandy'&&j===2)lantern(x-r/2,3.554)
 }
 lantern(-w/2+.19,3.01);
}
palmerWest({Z,U}, {...g,arch,sash,register,hotelWindows});
// Sidewalk, radius and drain at the café. Leave a continuous passage behind the furniture.
at();
function paving(l,n,r,s,y=.146){
 floor((l+r)/2,y,(n+s)/2,r-l,s-n,0xf2eee5,'concrete',(r-l)/1.49,(s-n)/1.49);
}
curb(-70.65,(-73.25-95.2)/2,4.59,95.2-73.25);curb(-70.65,(-116.5-173.371)/2,4.59,173.371-116.5);
curb(-104.987,-173.019,69.123,4.86);
// Close the asphalt below the radiused corner and shallow curb returns.
road(-69.497,-174.369,2.633,2.412,.00431);
road(-145.67,-175.389,13.01,.239,.0057);
road(-46,-175.445,29,.174,.0045);
curb(-106.095,-185.697,81.29,2.306);curb(-32.855,-185.697,56.39,2.306);
paving(-130,-189.05,-105.63,-186.845);
paving(-130.03,-205,-123.92,-188.99,.1455);
paving(-106.82,-203,-105.594,-188.619,.1465);
paving(-50.04,-197.51,-49.701,-186.84);
paving(-49.81,-186.98,-33.68,-186.846);
paving(-89.24,-170.63,-72.899,-170.58);
paving(-121.44,-170.597,-89.19,-168.88);
paving(-139.55,-170.606,-121.327,-168.43);
paving(-40.93,-171.08,-8.54,-170.83);
paving(-57.6,-170.75,-40.87,-170.341);

for(let x=-124;x<-34;x+=1.67)if(x< -65.45||x> -61.05)line(x,-185.652,.013,2.158,0xaba498,.151);
for(let x of [-120.79,-111.59,-97.3,-74.33,-54.62,-47.86]){
 floor(x,.155,-185.181,1.56,1.161,0x443931);
}
paving(-158,-197,-129.98,-184.549,.148);
box(-152.36,0,-184.897,11.368,.144,.718,stone);
paving(-130.09,-188.6,-123.971,-184.549,.148);
curb(-46,-173.071,27.32,4.76);
paving(ex,en-.1,ex+aw+.1,en+ad+.33,.155);
curb(-154.09,-148.27,5.84,54.35);
curb(-138.25,-146.9,6.34,55.76);
curb(-130.54,-171.97,18.24,6.9);
curb(-160.86,-174.39,17.83,2.12);
road(-145.18,-148,10.93,54.92,.007);road(-148,-122.4,6.45,105.7,.008);
paving(-141.42,-175.42,-139.08,-119.02,.148);road(-150.61,-147.21,1.14,54.92,.0124);
const cx=-70.425,cz=-173.375,radius=2.071;
for(let i=0;i<20;i++){
 const pt=(t,r,y)=>[cx+r*cos(t),y,cz+r*sin(t)],a=-PI*i/40,b=a-PI/40;
 const cp=t=>[cos(t)*radius/1.49,sin(t)*radius/1.49];
 quad(pt(a,0,.145),pt(a,radius,.145),pt(b,radius,.145),pt(b,0,.145),0xf7efe3,'concrete',1,1,1,[0,0,...cp(a),...cp(b),0,0]);
 quad(pt(a,radius,.145),pt(a,radius,0),pt(b,radius,0),pt(b,radius,.145),0xb1a594);
 quad(pt(a,radius-.19,.151),pt(a,radius,.151),pt(b,radius,.151),pt(b,radius-.19,.151),i%4?0xc6bdae:0xb3a999)
}
for(let i=-139;i<-70.6;i+=1.65){
 box(i+.82,.14,-175.36,1.636,.027,.197,0xc5bbab);
 line(i,-173.038,.014,4.732,0x9e9589,.149)
}
for(let x of [-72.1,-70.97,-69.38]){
 line(x,-82.88,.012,24.59,0xaaa398,.149);
 line(x,-144.82,.012,56.46,0xaaa398,.149)
}
for(let z of [-172.1,-173.741])line(-104.62,z,68.29,.012,0xafa697,.15);
// Faded stripes stop before the eastern crossing.
for(let z of [-180.22,-179.99])for(let i=0;i<53;i++)
 line(-146.627+i*1.443,z,1.425,.075,i%5?0xc3a971:0xae965b,.025);
at(-68.805,-175.017,-.696);
box(0,.012,0,1.3,.035,.661,0x493e36);
for(let i=-10;i<=10;i++)box(i*.058,.045,0,.018,.015,.623,0x857667);
for(let z of [-.31,-.15,0,.15,.31])box(0,.046,z,1.24,.019,.019,0x897a6c);
lamp(...cafe.lamp);sign(-71.119,-174.42,PI,'Hulfish St','#10644c',1.24,2.604);
at(-68.92,-172.05,PI);
pole(0,.14,0,.04,2.585,0x77766e);box(0,2.02,0,.811,.811,.051,ivory);
const wrong=canvas('do-not-enter',384,384,(c,w,h)=>{
 c.fillStyle='#bd3935';c.beginPath();c.arc(192,192,184,0,tau);c.fill();
 c.fillStyle='white';c.fillRect(49,166,286,52);c.textAlign='center';c.font='600 46px Helvetica';c.fillText('DO NOT',192,139);c.fillText('ENTER',192,279)
},'leaf');pic(wrong,0,2.024,.811,.811,.034);
at(-59.07,-172.361,PI);pole(0,.14,0,.04,2.439,0x77766e);box(0,2.072,0,.779,.779,.048,ivory);pic(wrong,0,2.077,.768,.768,.032);
trunks.push([-59.07,-172.361,.049],[-68.92,-172.05,.049]);
streetAsset('litter',-68.996,-170.37);
streetAsset('bench',-52.26,-168.71,PI/2,.69);
for(let [x,z,a] of [[-76.01,-171.731,0],[-82.04,-170.031,.16],[-71.959,-169.7,PI/2],[-71.959,-165.7,PI/2],[-71.959,-162.71,PI/2],[-139,-192.16,0],[-145,-192.16,0],[-139,-189.21,0],[-142,-189.21,0],[-145,-189.21,0]]){
 streetAsset('cafe',x,z,a,.84);at(x,z,a);
 for(let j of [-1,1]){
  box(j*.776,.61,0,.427,.045,.43,0xc45942);
  pole(.21*j,.961,.073*j,.044,.139,ivory,.06,12);
  pole(.21*j,1.096,.073*j,.067,.02,black,.063,12)
 }
}
at();
for(let i=0;i<7;i++)line(-59.449,-184.1+1.322*i,2.473,.484,0xe3decc,.024);
at();floor(-83.36,.166,-174.326,4.13,1.395,0x493c32);
for(const [x,z] of cafe.trees){
 tree(x,z,11.5,.85);pole(x,.16,z,.254,4.4,0x8b775e,.183,14);
 for(let j=0;j<65;j++){
  let t=j*2.4,y=.27+j*.063,r=.263-.016*y;
  const bark=(a,h)=>[x+cos(t+a)*(r-h*.016),y+h,z+sin(t+a)*(r-h*.016)];
  quad(bark(-.34,0),bark(.31,.063),bark(.23,.213),bark(-.26,.134),j%3?0x9b8a70:0x594e40)
 }
}
at();const bx=-79.351,bz=-174.448;
pole(bx,.151,bz,.362,.674,0xb59472,.509,20);pole(bx,.811,bz,.545,.106,0xd2ac83,.523,20);
shadow(bx,.172,bz,1.88,1.26);plant(bx,bz,1.227,.684,0x87a273,28);trunks.push([bx,bz,.473]);
for(let x of [-86.7,-87.91]){
 at(x,-174.653);
 for(let j of [-1,1]){pole(.305*j,.148,0,.037,.648,black);box(.305*j,.15,0,.187,.036,.168,0x877662)}
 arch(0,.786,.268,.071,-.03,.034,black);trunks.push([x,-174.653,.339])
}
function festoon([x,y,z],[u,v,w],sag,count){
 const p=t=>[x+(u-x)*t,y+(v-y)*t-4*sag*t*(1-t),z+(w-z)*t];
 for(let i=0;i<count;i++){
  let a=p(i/count),b=p((i+1)/count);
  quad(a,b,[b[0],b[1]+.023,b[2]],[a[0],a[1]+.023,a[2]],0x211f1c);
  if(!i)continue;
  pole(a[0],a[1]-.093,a[2],.031,.098,black);
  pole(a[0],a[1]-.174,a[2],.041,.088,0xffedc7,.023);
  pole(a[0],a[1]-.201,a[2],.012,.028,0xffedc7,.041)
 }
}
at();
festoon([-69.2,3.64,-166],[-70.31,3.77,-174.53],.52,11);
festoon([-70.31,3.77,-174.53],[-73.8,3.73,-171.32],.283,5);
festoon([-73.8,3.73,-171.32],[-81.19,3.93,-171.37],.526,9);
festoon([-81.19,3.93,-171.37],[-88.68,3.719,-174.66],.462,9);
for(const x of [-88.68,-102.8,-117.5,-136.3,-51.6])lamp(x,-174.66);
for(let x of [-120.79,-111.59,-97.3,-74.33,-54.62,-47.86])tree(x,-185.17,8.8,.79);
for(let x of [-95.54,-114.03,-125.43,-48.01])tree(x,-174.25,10.51,.82);


for(let x of [-117.27,-90.69,-71.48,-37.41])lamp(x,-185.23);
at();
hulfish(g,{arch,sash});
at();
// Low brick commercial building continuing toward Witherspoon, observed in B1654.
block(-24.15,-158.977,33.45,24.043,4.555,0xc59879);
for(let j=-2;j<=2;j++){
 at(-24.15+j*6.67,-171.006,PI);
 sash(-1.07,3.772,.62,2.415,.017,3,3,interior(j+2>3?0:j+2,(j+2)%3),black);
 sash(2.016,1.87,.24,2.83,.017,2,3,'display',black,true);
 box(0,3.3,.107,6.36,.651,.249,0x35312f);
 cornice(6.68,4.11,stone);
 lantern(-3.044,2.91)
}
at();curb(-20.435,-173.177,23.76,4.591);
for(let x of [-30,-21.1,-12.4]){tree(x,-174.34,9.37,.86);lamp(x-2.37,-174.29)}
// Stone portals and tracery for the church on Chambers. The recessed base is masonry.
function gothic(x,w,y){
 box(x,.14,.193,w+.64,y+.041,.427,0x978777,'masonry',1.426);
 box(x,.29,.414,w,y,.077,0x362c29);
 for(let j=0;j<10;j++)box(x-w*.45+w*j/10,.32,.479,w*.095,y-.092,.046,0x654237);
 box(x,.29,.528,.076,y,.055,0x392c26);
 for(let i of [-1,1]){
  box(x+i*(w/2+.118),.14,.45,.24,y+.213,.264,stone);box(x+i*.146,1.331,.548,.034,.321,.047,0xe2be7c);
  for(let h of [.677,2.24])box(x+i*w*.31,h,.508,w*.369,.091,.063,black)
 }
 arch(x,y+.29,w/2,.241,.416,.583,stone,0x453d33);
}
at(-223.7,-18.27);gothic(-.03,3.16,2.72);
for(let x of [-9,-5,5,9]){
 box(x,.1,.244,2.88,1.89,.452,0x988874,'masonry',1.65);
 for(let j of [-1,1])box(x+j*.62,1.582,.42,.126,8.18,.147,0xa8a597);
 for(let i=0;i<8;i++)box(x,1.82+i*.945,.42,2.57,.065,.117,0x9f907e);
 box(x,1.546,.41,2.96,.196,.407,stone);
}
for(let x of [-7,-3.36,3.31,7.14,11.4,13.3])box(x,.09,.341,.587,10.4,.93,0xc7baa3,'masonry',1.65);
at(-234,-18.25);gothic(0,3.31,2.976);
at(-237.66,-24.78,-PI/2);gothic(1.38,2.36,2.73);
for(let x of [-5.29,-2.31,4.94]){box(x,.14,.306,.688,10.34,.958,0xa19985,'masonry',1.66);bay(x+1.12,1.23,1.23,3.32)}
at(-157.55,23,PI);gothic(0,3.56,2.82);
for(let x of [-3.44,3.44])box(x,.121,.369,.75,19.92,.914,0xc4b399,'masonry',1.88);
at(-69.42,-35.27,-PI/2);sash(0,3.54,.684,3,.061,3,3,"glazing",black);
for(let i=0;i<4;i++)bay(0,4.4+3.4*i,1.89,2.51);
at(10.2,-23.1,-PI/2);
for(let x of [-6.71,-3.33,0,3.33,6.71]){
 sash(x,2.71,.58,2.71,.08,2,2,'display',black);
 for(let j=0;j<2;j++)bay(x,4.88+j*3.43,1.26,1.91,true);
}
cornice(17,3.84);cornice(17,12.21);
}
