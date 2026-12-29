import {campusReturns} from './campus-returns.js';
import {witherspoon} from './witherspoon.js';
import {greenDrive} from './green-drive.js';
import {johnStreet} from './john-street.js';
import {westGarden} from './west-garden.js';
// Metric geometry. Positive local depth points out of the shop, toward the street.
export function palmerWest({Z,U},g){
const {at,xyz,quad,wall,floor,box,pole,block,canvas,shadow,tree,plant,lamp,streetAsset,lantern,bay,cornice,arch,sash,register,hotelWindows,interior,counter,solids,trunks,models,mats,T}=g;
const {sin,cos,PI,hypot}=Math,W=-PI/2,E=PI/2,TAU=2*PI;
const ivory=0xf6f2e9,cocoa=0x53352c,bronze=0x4a372f,wood=0x322724,ebony=0x242623,cream=0xeadfca,brick=0xe3c3b1,gilt=0xefa958;
const mid=u=>(u.span[0]+u.span[1])/2,span=u=>u.span[1]-u.span[0];
let seed=20653;function rand(){return (seed=seed*16807%2147483647)/2147483647}
const choice=a=>a[Math.floor(rand()*a.length)];
const choc=U.lindt,origin=mid(choc),lx=choc.edge;
const home=()=>at(lx,origin,W);
const windowMat=new T.MeshStandardMaterial({color:0x7896a5,metalness:.83,roughness:.08,transparent:true,opacity:.34,side:T.DoubleSide,envMapIntensity:1.71,depthWrite:false});
mats.set('west pane',windowMat);
function illuminated(key,mult){
 const m=mats.get(key),texture=m.map;
 mats.set(key,new T.MeshStandardMaterial({map:texture,vertexColors:true,side:T.DoubleSide,emissiveMap:texture,emissive:0xffddb2,emissiveIntensity:mult,roughness:.51}))
}
function badge(text,x,y,z,w,h,bg,ink,face='600 82px Georgia'){
 const k=canvas('west '+text+bg+ink,1024,124,(c,W,H)=>{
  c.fillStyle=bg;c.fillRect(0,0,W,H);c.font=face;c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';c.fillText(text,W*.5,64,W*.965);
 });
 wall(x,y,z,w,h,ivory,k)
}
const shakes=canvas('cedar shakes',1024,1024,(c,w,h)=>{
 c.fillStyle='#332f2a';c.fillRect(0,0,w,h);
 for(let j=0;j<22;j++){
  const y=h*j/22;
  for(let i=-1;i<13;i++){
   let x=(i+(j%2)*.5)*w/13,normal=36+rand()*18;
  c.fillStyle='hsl('+(25+rand()*16)+',10%,'+normal+'%)';c.fillRect(x,y,w/13-1,h/22-2);
   for(let k=0;k<64;k++){
    c.fillStyle=rand()<.5?'#ffeed41c':'#29201822';
    c.fillRect(x+rand()*w/13,y+rand()*h/44,1.2,h/44*rand())
   }
   c.fillStyle='#17140742';c.fillRect(x,y,w/13,6);
   c.fillStyle='#f9e5ce46';c.fillRect(x,y+h/22-5,w/13,2)
  }
 }
});
const field=canvas('coursed stone',1024,512,(c,w,h)=>{
 c.fillStyle='#c7b8a0';c.fillRect(0,0,w,h);
 for(let i=0;i<8;i++){
  let x=0,y=i*64;
  while(x<w){
   let d=Math.min(w-x,69+rand()*113);if(w-x-d<47)d=w-x;
   const color=choice(['#87786a','#978876','#6e615a','#815d50','#967f69','#604a43','#816f62','#9a8875','#746559']);
   c.beginPath();c.moveTo(x+2,y+10);c.lineTo(x+11,y+3);c.lineTo(x+d-11,y+2);c.lineTo(x+d-2,y+14);c.lineTo(x+d-6,y+56);c.lineTo(x+d-17,y+61);c.lineTo(x+6,y+59);c.closePath();c.fillStyle=color;c.fill();
   for(let k=0;k<106;k++){c.fillStyle=rand()<.56?'#2b211a28':'#fffce72b';c.fillRect(x+10+rand()*(d-21),y+6+rand()*48,rand()*7,rand()*4)}
   x+=d
  }
 }
});
function beam(x,y,X,Y,z,t,d,c){
 let len=hypot(X-x,Y-y),u=(y-Y)*t/len,v=(X-x)*t/len;
 for(const a of [z,z-d])quad(xyz(x,y,a),xyz(X,Y,a),xyz(X+u,Y+v,a),xyz(x+u,y+v,a),c);
 for(let q of [0,1])quad(xyz(x+u*q,y+v*q,z),xyz(X+u*q,Y+v*q,z),xyz(X+u*q,Y+v*q,z-d),xyz(x+u*q,y+v*q,z-d),c)
}
function pitchRoof(x,y,z,w,d,h,c=0xa0978a){
 for(const i of [-1,1]){
  const a=z+i*d*.5,b=x-w/2,e=x+w/2;
  quad(xyz(b,y,a),xyz(e,y,a),xyz(e,y+h,z),xyz(b,y+h,z),c,shakes,w/3.3,hypot(d*.5,h)/3.25);
  box(x,y-.142,a,w+.12,.16,.119,0xaba392);
  box(x,y-.057,a+.065*i,w+.11,.076,.087,0x514c44);
  const edge=x+i*(w/2-.08);
  quad(xyz(edge,y-.15,z-d/2),xyz(edge,y-.15,z+d/2),xyz(edge,y+h,z),xyz(edge,y+h,z),0xdcc1ad,'brickwork',d/2,h/2.4);
 }
 box(x,y+h-.044,z,w,.106,.17,0x6f675b)
}
function gable(x,y,z,w,h,cl,mat='brickwork',depth=3.78){
 const a=x-w/2,b=x+w/2;
 // Two slopes with a shared peak. Keep masonry courses horizontal through the apex.
 const tick=mat==='brickwork'?1.49:2.85;
 const u=w/tick,v=h/tick,peak=xyz(x,y+h,z);
 quad(xyz(a,y,z),xyz(b,y,z),peak,peak,cl,mat,u,v,1,[0,0,u,0,u*.5,v,u*.5,v]);
 for(const i of [-1,1]){
  const t=x+i*(w*.5+.087);
  quad(xyz(t,y-.055,z+.086),xyz(t,y-.055,z-depth),xyz(x,y+h,z-depth),xyz(x,y+h,z+.086),0x878179,shakes,depth/3.9,w/5.1);
  beam(Math.min(t,x),i<0?y-.04:y+h,Math.max(t,x),i<0?y+h:y-.04,z+.111,.089,.188,ivory)
 }
 return peak
}
function dormer(x,y,z,w=1.52,h=1.65){
 box(x,y,z-1.7,w,h,3.4,ivory);
 sash(x,w-.25,y+.071,h-.24,z,1,4,'lite',ivory);
 gable(x,y+h,z+.076,w+.132,.578,ivory,'base',3.65);
 box(x,y+h-.117,z+.102,w+.279,.113,.248,ivory)
}
function chimney(x,z,y,w=1.39,pots=3){
 box(x,1,z,w,y-1,.927,0xc2ada0,'brickwork',2.31);
 for(const Y of [y-.621,y-.152])box(x,Y,z,w+.092,.122,1.051,0xb8a69a);
 box(x,y-.039,z,w+.127,.13,1.083,0xd8cfbf);
 for(let j=0;j<pots;j++){
  let u=x+(j-(pots-1)/2)*.331;
  pole(u,y,z,.137,.671,0xae7862,.115,12);pole(u,y+.63,z,.148,.098,0x705448,.117,12)
 }
 return xyz(x,y+.728,z)
}
function awn(x,y,z,w,reach,rise,cloth,sign,ink='#fff5de',font='italic 600 99px Georgia'){
 let color=parseInt(cloth.slice(1),16);
 quad(xyz(x-w/2,y+.253,z+reach),xyz(x+w/2,y+.253,z+reach),xyz(x+w/2,y+rise,z),xyz(x-w/2,y+rise,z),color);
 for(const dx of [-w/2,w/2]){
  quad(xyz(x+dx,y+.253,z+reach),xyz(x+dx,y+rise,z),xyz(x+dx,y+.216,z),xyz(x+dx,y+.216,z),color)
 }
 for(let i=1;i<4;i++){
  const a=x-w/2+i*w/4;
  quad(xyz(a,y+.264,z+reach),xyz(a+.016,y+.264,z+reach),xyz(a+.016,y+rise+.01,z),xyz(a,y+rise+.01,z),color+0x101010);
 }
 box(x,y,z+reach,w,.258,.048,color);
 if(sign)badge(sign,x,y+.005,z+reach+.031,w*.919,.249,cloth,ink,font)
 return xyz(x,y+.13,z+reach+.031)
}
function bush(x,z,y,r,tint=0x9bb476,n=19){
 const [a,,b]=xyz(x,0,z);
 plant(a,b,y,r,tint,n)
}
function flowers(x,z,y,r,N=20,colors=[0xe66868,0xf6d1da,0xfffaf1,0xa257b2]){
 for(let i=0;i<N;i++){
  let t=i*2.4,j=r*Math.sqrt(rand()),dx=j*sin(t),dz=j*cos(t),a=.031+rand()*.036;
  pole(x+dx,y+rand()*.104,z+dz,a,.055,choice(colors),a*.7,5)
 }
}
function pot(x,z,y=.15){
 box(x,y,z,.585,.489,.585,ivory);box(x,y+.417,z,.651,.103,.651,ivory);
 for(let j=-3;j<=3;j++)box(x+j*.074,y+.052,z+.294,.016,.329,.012,0xd1cdbd);
 bush(x,z,y+.543,.415,0xaaba77);flowers(x,z,y+.649,.349,38);
 shadow(x,.164,z,1.29,1.01)
}
function garden(x,y,z,w,d,count){
 box(x,y,z,w,.084,d,0x584532);
 for(let i=0;i<count;i++){
  let a=x+w*((i+.5)/count-.5),t=.451+.23*rand();
  bush(a,z,y+t*.725,t,choice([0xb4c085,0x93ac7b,0x8ea46c,0x79945d]),19);
  flowers(a,z+d*.404,y+.137,.132,8,[0xb4454c,0xdc5559,0xf8cbcc])
 }
}
// The inn steps down toward the lane. One shallow wing, a passage, a low entry and the garden.
const {bounds:[L,N,R,S]}=Z.westInn;
at((L+R)/2,S,0);hotelWindows(R-L,1.34,2,1);
at((L+R)/2,N,PI);hotelWindows(R-L,1.34,2,1);
at(L,(N+S)*.5,W);hotelWindows(S-N,1.39,2,15);cornice(S-N,6.69);
home();
box(-1.31,.03,-9.68,15.84,4.2,6.96,brick,'brickwork',2.66);
pitchRoof(-1.38,4.2,-8.99,16.67,8.93,1.06,0xfff2da);
g.landmarks.gable=gable(-1.86,4.04,-3.661,3.648,1.792,0xf3d9c6,'brickwork',5.45);
chimney(-3.23,-5.31,5.936,.563,0);
box(-1.86,3.723,-5.547,3.627,.353,3.69,brick,'brickwork',1.52);
gable(10.812,5.39,-9.04,7.26,3.34,0x94755e,shakes,3.34);
g.landmarks.dormer=gable(8.68,5.193,-7.739,5.784,2.557,0xb08770,shakes,4.23);
sash(8.68,.886,5.797,1.172,-7.728,1,5,'lite',ivory);
chimney(7.794,-9.92,8.407,1.354,0);
box(4.436,7.06,-18.504,8.142,3.051,3.72,0xe8c8a5,'brickwork',1.83);
for(let x of [3.52,7.68])sash(x,.584,7.377,.78,-16.631,1,3,'lite',ivory);
sash(3.586,.624,8.927,.665,-16.631,1,3,'lite',ivory);
box(4.436,8.332,-18.504,8.411,.35,4.022,0x89a796);
box(7.332,9.781,-18.496,2.412,.406,3.524,0xe2c19c,'brickwork',2.89);
// Custom chocolate displays behind transparent glazing. The central entry projects from the bays.
const port=choc.porticoEnd;
box(0,.142,-4.51,span(choc),3.267,5.35,0x573329);
solids.push([lx+1.06,choc.span[0],-124.4,choc.span[1]]);
solids.push([lx-.471,origin-1.846,lx+1.12,origin+1.846]);
for(const sign of [-1,1]){
 const center=origin+sign*3.59;
 solids.push([lx-1.12,center-2.26,lx+1.18,center+2.26]);
}
solids.push([lx-1.315,origin+8.165,lx+.51,origin+21.534]);
trunks.push([lx+.54,origin+port-.199,.24]);
box(0,.14,-1.649,3.16,2.999,1.183,wood);
for(const side of [-1,1])box(1.303*side,.22,-.61,.554,2.663,1.509,wood);
box(0,.24,-.669,2.18,.111,1.27,0x453833);
box(0,2.804,-.631,2.35,.175,1.4,0x452f20);
box(0,.157,-.002,3.466,.177,1.56,brick,'brickwork',2.32);
g.landmarks.step=xyz(0,.334,.778);
floor(0,.342,.195,2.474,1.01,0x3a332d);
for(let i of [-1,1]){
 const u=i*3.659;
 box(u,.151,-1.201,4.35,.527,1.37,0xcb987f,'brickwork',2.24);
 box(u,.64,-1.237,4.423,.079,1.447,0x9a6b51);
 const key=canvas('Lindt interior '+i,768,448,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#271c15');grad.addColorStop(.4,'#865738');grad.addColorStop(1,'#25150b');c.fillStyle=grad;c.fillRect(0,0,w,h);
  for(let j=0;j<4;j++){
   let y=109+j*76;c.fillStyle='#d2a36d';c.fillRect(0,y+56,w,6);c.fillStyle='#302314';c.fillRect(0,y+62,w,11);
   for(let k=0;k<24;k++){
    let x=1+k*32;c.fillStyle=['#9e2d2b','#e6b770','#8c4c38','#ece0be','#395070'][(Math.floor(k/4)+j+(i>0?2:0))%5];
    c.fillRect(x,y,28,56);c.fillStyle='#f8d799';c.fillRect(x,y+7,27,5);c.fillStyle='#542f1e';c.beginPath();c.arc(x+14,y+32,9,0,TAU);c.fill()
   }
  }
  for(let j=0;j<5;j++){
   let x=58+j*158,rg=c.createRadialGradient(x,42,1,x,42,66);rg.addColorStop(0,'#fff0aa');rg.addColorStop(1,'#e5913100');c.fillStyle=rg;c.fillRect(x-66,0,132,109)
  }
 });
 illuminated(key,.225);
 wall(u,.695,-1.806,4.168,2.23,0xffffff,key);
 for(let q=0;q<3;q++){
  const cx=u+(q-1)*1.318;
  box(cx,.715,-1.373,1.217,.195,.483,q===1?0x8c2320:cocoa);
  for(let j=-3;j<4;j++){
   pole(cx+.153*j,.899,-1.354,.085,.143,[0xb1372b,gilt,0xd8b485][(j+3+q)%3],.068,7)
  }
 }
 for(let j=-2;j<=2;j++)box(u+j*1.047,.68,-1.04,.058,2.271,.126,bronze);
 box(u,1.433,-1.038,4.19,.063,.129,wood);box(u,2.51,-1.033,4.19,.073,.115,wood);
 wall(u,.678,-1.026,4.19,2.24,ivory,'west pane');
 box(u+i*2.127,.146,-1.31,.159,2.941,.993,wood);
 const art=canvas('chocolate poster '+i,384,450,(c,w,h)=>{
  const b=i===1?'#dccca8':'#5c3022';c.fillStyle=b;c.fillRect(0,0,w,h);
  c.fillStyle=i===1?'#6a4027':'#e1b673';c.font='italic 48px Georgia';c.textAlign='center';c.fillText('Lindt',192,79);
  for(let j=0;j<5;j++){
   let x=77+j%3*110,y=251+Math.floor(j/3)*116;
   let rg=c.createRadialGradient(x-21,y-29,6,x,y,72);
   rg.addColorStop(0,'#ffe6ac');rg.addColorStop(.24,'#bc7247');rg.addColorStop(.73,'#68301e');rg.addColorStop(1,'#321c13');
   c.fillStyle=rg;c.beginPath();c.arc(x,y,70,0,TAU);c.fill()
  }
 });illuminated(art,.21);
 wall(u+.26*i,1.053,-1.123,1.367,1.477,ivory,art);
 const valance=awn(u,2.034,-1.149,4.07,.964,.861,'#936854','LINDT CHOCOLATE SHOP');
 if(i===1)g.landmarks.awn=valance;
}
const inside=canvas('chocolatier entry',512,768,(c,w,h)=>{
 let b=c.createRadialGradient(226,313,32,216,356,391);
 b.addColorStop(0,'#9e6539');b.addColorStop(.4,'#3f271e');b.addColorStop(1,'#100e0d');c.fillStyle=b;c.fillRect(0,0,w,h);
 for(let i=0;i<103;i++){
  let t=i*2.399,r=Math.sqrt(i)*5.46;c.fillStyle=i%3?'#ffcd6d':'#fff5d1';c.beginPath();c.arc(283+r*cos(t),176+1.22*r*sin(t),4,0,TAU);c.fill()
 }
 for(let j=0;j<3;j++){c.fillStyle='#5b3926';c.fillRect(31,385+j*64,460,14);
  for(let k=0;k<13;k++){c.fillStyle=['#f2b767','#914e2b','#863733','#b37d39'][(k+3*j)%4];c.fillRect(33+35*k,353+j*64,31,31)}
 }
});illuminated(inside,.507);
wall(0,.369,-1.031,2.22,2.454,0xa38371,inside);
box(0,.376,-.777,1.823,.498,.447,0x693621);
box(0,.871,-.781,1.894,.047,.482,0xcca161);
for(let i=-4;i<=4;i++){
 for(let j=0;j<2;j++){
  const x=i*.187,z=-.68-j*.172;
  box(x,.921,z,.173,.112,.159,[0xb4864b,0x932d27,0x915323][(i+4+j)%3]);
  box(x-.02,.921,z,.035,.116,.165,gilt);
 }
}
for(let i=0;i<3;i++){
 const x=(i-1)*.618;
 pole(x,2.588,-.495,.009,.228,bronze);pole(x,2.532,-.495,.073,.062,gilt,.038,9);
}
for(const i of [-1,1]){
 box(i*.979,.346,.116,.099,2.446,.184,0x291e16);
 box(i*.502,.621,.053,1.001,.046,.064,bronze);
 box(i*.507,2.315,.064,.98,.042,.057,bronze)
}
box(.846,1.219,.104,.041,.263,.111,gilt,'brass');
wall(0,.391,.018,2.22,2.454,ivory,'west pane');
for(let i of [-1,1]){
 box(i*.51,.375,.024,.981,.259,.103,bronze);box(i*1.006,.362,.05,.119,2.586,.174,wood);
 box(i*.072,1.15,.159,.033,.369,.066,gilt,'brass');
 box(i*1.337,.193,.142,.43,2.777,.476,wood);
 for(let j=0;j<14;j++){
  bush(i*1.297,.278,.331+.199*j,.357+.046*rand(),choice([0xb4ba6f,0x81a255,0x759447]),14);
  bush(i*1.302,.451,.329+.199*j,.279,0x94a95b,7)
 }
 pot(i*1.51,.893)
}
box(0,.359,.042,.059,2.52,.111,wood);
box(0,2.77,.05,2.28,.117,.197,bronze);
g.landmarks.entrance=xyz(0,2.826,.05);
box(0,.337,.051,2.179,.042,.153,gilt,'brass');
// Broad copper-clad beam and the curved canopy over the central bay.
const start=-6.154,full=port-start,offset=(start+port)*.5;
box(offset,2.975,-2.27,full,.786,4.03,cocoa);
for(let j=0;j<24;j++){
 const x=start+(j+.5)*full/24;
 box(x,3.087,-.244,full/24-.027,.503,.067,choice([0x634639,0x66473b,0x624539]));
}
for(let y of [2.955,3.611,3.726])box(offset,y,-.252,full+.05,.093,.218,y===3.726?0x867d66:bronze);
box(port-.199,.143,-.54,.29,2.993,.31,wood);
box(port-.199,.143,-.54,.397,.121,.397,ebony);
g.landmarks.rightPost=xyz(port-.199,.143,-.54);
for(let i=0;i<7;i++)box(port-.064,3.075,-.55-i*.556,.202,.518,.527,0x64483c);
function cap(x){return choc.archHeight-.099*(x+.19)**2}
g.landmarks.canopy=xyz(-.19,cap(-.19),.67);
for(let j=0;j<40;j++){
 let x=(j/40-.5)*choc.canopy,r=x+choc.canopy/40;
 quad(xyz(x,cap(x),.67),xyz(r,cap(r),.67),xyz(r,cap(r),-.452),xyz(x,cap(x),-.452),0x534335);
 quad(xyz(x,cap(x)-.083,.67),xyz(r,cap(r)-.083,.67),xyz(r,cap(r),.67),xyz(x,cap(x),.67),0x77614e);
 quad(xyz(x,cap(x)-.119,.653),xyz(r,cap(r)-.119,.653),xyz(r,cap(r)-.083,.653),xyz(x,cap(x)-.083,.653),0x211a17);
 quad(xyz(x,2.839,.45),xyz(r,2.839,.45),xyz(r,cap(r)-.055,.45),xyz(x,cap(x)-.055,.45),0x4d3329)
}
const logo=canvas('Lindt gold lettering',1200,286,(c,w,h)=>{
 const grad=c.createLinearGradient(0,0,0,h);
 grad.addColorStop(0,'#e0b26f');grad.addColorStop(.51,'#ffe3a6');grad.addColorStop(1,'#c08840');
 c.fillStyle=grad;c.font='bold 238px "Snell Roundhand", "Apple Chancery", "URW Chancery L", cursive';c.textAlign='center';c.textBaseline='middle';
 c.fillText('Lindt',537,153,838);
 c.strokeStyle='#e7ba71';c.lineWidth=7;c.beginPath();c.moveTo(184,232);c.bezierCurveTo(376,221,426,278,842,205);c.stroke();
 c.translate(1022,144);
 for(let i=0;i<8;i++){c.rotate(PI/4);c.beginPath();c.moveTo(0,-9);c.bezierCurveTo(-58,-97,59,-81,0,-9);c.fill()}
},'leaf');
wall(-.082,2.877,.465,2.15,.54,ivory,logo);
// Shingled roof visible behind the parapet, then the inn cross-gable and three-pot chimney.
pitchRoof(3.997,3.694,-4.93,10.611,7.62,1.467,0xfff7e8);
gable(4.327,4.428,-3.04,1.063,.421,0x7a7a73,'base',1.431);
for(let i=0;i<5;i++)box(4.327,4.451+.069*i,-3.022,.91-.171*i,.021,.031,0xb2b3ae);
const [cx,cz,cy]=U.tap.chimney,stack=cz-origin,depth=lx-cx;
box(stack,.121,depth-3.287,8.1,5.37,6.32,brick,'brickwork',2.48);
gable(stack,5.493,depth-.11,8.111,1.92,0xf4d9c4,'brickwork',6.03);
g.landmarks.chimney=chimney(stack,depth,cy-.766,1.43);
for(let i of [-1,1]){
 const u=stack+i*2.17;
 sash(u,1.116,3.498,1.312,depth-.108,1,5,'glazing',ivory);
 for(let j of [-1,1])box(u+j*.838,3.418,depth+.029,.441,1.476,.192,0x334330)
}
box(stack,3.053,depth-.058,8.11,.083,.191,stone());
// The entrance sits between the end of the shop and the terrace masonry.
// Bring its face ahead of the adjoining wing so both jambs clear the walls.
box(7.173,.14,-8.46,2.817,4.183,5.463,brick,'brickwork',1.79);
sash(7.177,2.176,.23,2.525,-5.722,2,3,'display',ebony,true);
awn(7.29,2.652,-5.746,2.123,1.251,.657,'#42342b','YANKEE DOODLE TAP ROOM');
for(let i=0;i<3;i++){
 box(5.812,.139,-2.074-i*1.751,.43,.733,1.782,0xc79477,'brickwork',2.366);
 bush(5.812,-2.074-i*1.751,.943,.57);flowers(5.812,-2.074-i*1.751,1.04,.479,19)
}
for(let j=0;j<3;j++){
 at(lx+1.84,origin+span(choc)*.5,0);
 sash(1.921+j*1.446,1.33,1.025,1.768,.04,1,2,j%2?'glazing':'display',wood)
}
home();box(5.69,.146,-5.18,.229,2.917,.209,bronze);
for(const s of [-1,1]){
 garden(s*3.83,.153,.385,3.94,1.44,7);
 for(let i=0;i<4;i++)bush(s*(2.37+i*.881),.265,.621,.729,0x9cb575,19)
}
function stone(){return 0xa69988}
function fieldWall(x,z,w,d,h,cap=true){
 box(x,.124,z,w,h,d,0xffefdb,field,2.12);
 if(cap)box(x,h+.123,z,w+.122,.112,d+.112,stone())
}
function urn(x,z,y){
 pole(x,y,z,.12,.142,0xb3a797,.237,12);pole(x,y+.122,z,.222,.225,0xcac8be,.34,12);
 pole(x,y+.329,z,.354,.055,0xe0ded3,.352,12);bush(x,z,y+.408,.346);flowers(x,z,y+.501,.317,21)
}
function menu(x,z,scale=1,light=false){
 let w=.593*Math.min(1.058,scale);
 for(let j of [-1,1])box(x+j*w*.5,.15,z,.036,.998*scale,.042,light?ivory:ebony);
 box(x,.26,z,w,.817*scale,.05,light?ivory:ebony);
 const k=canvas('pastry '+light,240,372,(c,w,h)=>{
  c.fillStyle=light?'#eee6d1':'#fff8e8';c.fillRect(0,0,w,h);
  c.fillStyle='#73392a';c.textAlign='center';c.font='italic bold 34px Georgia';c.fillText(light?'Tap Room':'Lindt',120,58);
  c.font='15px Georgia';
  c.fillText(light?'NASSAU INN':'C H O C O L A T E',120,88);
  for(let i=0;i<3;i++)c.fillRect(37+i%2*15,112+i*11,165-i%2*30,2);
  c.fillStyle=light?'#463025':'#6e3929';c.fillRect(0,171,w,200);
  for(let i=0;i<6;i++){
   const x=41+i%3*78,y=218+Math.floor(i/3)*78;
   let shade=c.createRadialGradient(x-9,y-19,4,x,y,35);
   shade.addColorStop(0,'#ffedbd');shade.addColorStop(.32,i%2?'#ad693c':'#edb663');shade.addColorStop(1,'#461f11');
   c.fillStyle=shade;c.beginPath();c.arc(x,y,35,0,TAU);c.fill()
  }
 });
 wall(x,.302,z+.031,w-.058,.733*scale,ivory,k);
 for(let j of [-1,1])box(x+j*w*.5,.155,z-.246,.041,.981*scale,.05,light?ivory:ebony);
 box(x,.246+.81*scale,z-.123,w,.053,.296,light?ivory:ebony)
}
menu(-.592,.621,1.833);
menu(8.823,1.513,1.199,true);
floor(6.65,.149,-3.039,14.611,11.552,0xede1cf,'concrete',11,9);
floor(18.86,.149,-2.771,12.11,15.28,0xf5ecde,'concrete',8,11);
fieldWall(14.52,-.213,12.18,.423,.958);
fieldWall(15.729,-5.862,14.352,.663,2.291);
fieldWall(21.86,-2.938,.531,6.181,1.55);
fieldWall(23.388,-2.31,2.81,.575,1.14);
for(let i=0;i<6;i++){
 const x=8.586+i*2.394;
 fieldWall(x,-.198,.603,.614,1.136);
 if(i<5)urn(x,-.198,1.361);
}
for(let i=0;i<19;i++){
 let u=8.76+i*.76;
 bush(u,-5.806,2.761,.56,0x87a467,12);flowers(u,-5.455,2.757,.26,21,[ivory,0xffeeee,0xeca68d]);
 box(u,2.53,-6.1,.039,1.054,.04,ebony)
}
box(15.59,3.501,-6.1,13.89,.056,.055,ebony);
for(let i=0;i<3;i++){
 garden(10.451+i*4.194,.154,.681,4.136,1.36,6);
 for(let j=0;j<5;j++)bush(8.671+i*4.161+j*.85,.756,.622,.657,0x8eab78,12)
}
for(let i=0;i<4;i++)for(let j=0;j<2;j++){
 const x=10.558+i*2.696,z=-1.588-j*2.408;
 models.push(['cafe',lx-z,.152,origin+x,W,0xc7ab87]);
 shadow(x,.16,z,2.461,1.32);
 if(j){
  pole(x+.81,.149,z-.396,.023,2.667,bronze);
  pole(x+.81,1.241,z-.396,.194,1.562,0x30303c,.05,8);
  pole(x+.81,1.495,z-.396,.177,.049,0x937a65,.178,8)
 }
}
for(let i=0;i<6;i++)bush(17.88+i*1.142,-6.798,2.001,1.672,0x729360);
for(let [x,z,h]of [[-127.71,-125.83,11.12],[-132.95,-122.35,10.61],[-131.66,-112.84,8.73],[-129.59,-145.58,9.83],[-134.03,-150.77,11.86]])tree(x,z,h,.893);
at();solids.push([-137.84,-135.98,-129,-123.01]);
// Two floors over an arched through passage north of Lindt.
const u=U.blue,front=u.edge,edge=mid(u),[p0,p1]=u.passage,bridge=(p0+p1)*.5;
at(front,edge,W);
box(0,0,-6.99,span(u),5.887,13.984,0xe4b49c,'brickwork',2.61);
pitchRoof(0,5.88,-6.89,span(u)+.18,13.96,2.424,0xb7b4a5);
solids.push([front,u.span[0],-124.51,p0]);
for(let j=-2;j<=2;j++)bay(2.73*j,3.736,1.106,1.524);
cornice(span(u),5.603);
for(let j of [-1,1]){
 let x=j*4.012;
 sash(x,4.748,.553,2.282,.047,4,3,[interior(2,0),'glazing',interior(2,1)],ivory);
 awn(x,2.431,.046,5.047,.805,.706,'#29354b','BLUEMERCURY','#fdfdf8','500 84px Helvetica')
}
sash(0,2.448,.211,2.611,.042,2,3,'display',ivory,true);
lantern(-1.452,2.623);lantern(1.452,2.623);
at((front-124.45)/2,u.span[0],PI);
for(let j=-1;j<=1;j++){
 let x=4.244*j;sash(x,3.727,.44,2.321,.033,3,3,'glazing');
 awn(x,2.373,.16,3.83,.792,.689,'#29354b','BLUEMERCURY');bay(x,3.65,1.206,1.49)
}
cornice(13.95,5.55);
at(-136.51,bridge,W);
const pw=p1-p0;
box(0,3.144,-5.937,pw,2.711,11.91,0xe1b398,'brickwork',2.62);
for(let j of [-1,1]){
 let x=j*(pw/2-.255);
 box(x,.132,-5.938,.506,3.019,11.892,0xe6b89f,'brickwork',2.71);
 box(x,.132,.042,.54,.44,.14,stone());
 box(x,2.14,.048,.56,.14,.16,stone());
 bay(j*.989,3.714,.981,1.428);lantern(j*1.884,3.11)
}
for(let i=0;i<28;i++){
 const X=k=>(k/28-.5)*(pw-1),Y=k=>2.21+.727*(1-(X(k)/1.774)**2);
 quad(xyz(X(i),Y(i),.031),xyz(X(i+1),Y(i+1),.031),xyz(X(i+1),3.18,.031),xyz(X(i),3.18,.031),0xe7bb9d,'brickwork',.055,.356);
 quad(xyz(X(i),Y(i),.031),xyz(X(i+1),Y(i+1),.031),xyz(X(i+1),Y(i+1),-10.99),xyz(X(i),Y(i),-10.99),0x806050);
 // Projecting radial soldier-brick voussoirs and central stone keystone on the Bluemercury arch.
 const a0=X(i),y0=Y(i),a1=X(i+1),y1=Y(i+1),xm=(a0+a1)*.5,nx=xm/2.4,ny=1,nl=hypot(nx,ny),ex=.22*nx/nl,ey=.22*ny/nl;
 const isKey=i===13||i===14;
 quad(xyz(a0,y0,.054),xyz(a1,y1,.054),xyz(a1+ex,y1+ey,.054),xyz(a0+ex,y0+ey,.054),isKey?0xd8cfc0:(i%2?0xb87659:0xc48768));
 quad(xyz(a0,y0,.058),xyz(a0+.012,y0,.058),xyz(a0+.012+ex,y0+ey,.058),xyz(a0+ex,y0+ey,.058),0xcfc6b5)
}
for(const ld of [-2.2,-5.6,-9.0]){
 box(0,2.92,ld,.34,.05,.34,ebony);
 box(0,2.89,ld,.24,.04,.24,0xffe6b8)
}
at(-124.71,bridge,W);sash(0,2.727,.251,2.866,.026,2,3,'display',wood,true);
box(0,.24,.065,2.74,.19,.05,gilt,'brass');
for(const ks of [-.14,.14])box(ks,1.18,.085,.032,.28,.045,gilt,'brass');
for(let i of [-1,1]){
 at(-132.41,bridge+i*1.73,i<0?0:PI);
 for(let u of [-2.22,0,2.22])sash(u,1.911,.316,1.899,.027,2,3,'display',ivory,true)
}
at(-136.51,bridge,W);floor(0,.157,-4.611,pw+1,15.27,0xb9afa2,'concrete',4,12);
pitchRoof(0,5.926,-5.843,pw+.081,11.953,2.522,0xded5bf);cornice(pw,5.61);
at(-136.5,p1+.012,0);
gable(4.231,5.91,.101,8.362,2.606,0xf4d7bf,'brickwork',3.66);
// The large tree beside the Bluemercury vault sits in a planted strip.
at();tree(-139.82,-155.913,14.89,1.221);lamp(-141.23,-162.4);at();
pole(-139.82,.119,-155.913,.53,1.27,0x554d3e,.364,13);
pole(-139.82,1.389,-155.913,.364,3.465,0x615141,.273,13);
for(let k=0;k<7;k++){
 const a=k*2.39;at(-139.82,-155.913,a);
 beam(0,3.382+k*.192,3.216,6.45+k*.5,.101,.188,.182,0x524534);
 bush(3.121,-.15,7.253+k*.591,2.35,0x87975e,10)
}
at();box(-139.75,.153,-157.214,1.68,.067,5.376,0x604b35);
for(let k=0;k<10;k++)bush(-139.72,-159.59+k*.491,.416,.558,0x8e9b69,9);
for(let k of [-1,1])box(-139.75+k*.881,.153,-157.214,.116,.101,5.38,0xb1a694);

for(const key of ['blue','lindt','tap'])register(U[key],U[key].edge);
// Opposite storefronts. The posts and gallery actually project over the sidewalk.
for(const [id,tint]of [['p131',0xe5c9ae],['p132',0xe3bba1],['p133',0xf4e6cb],['p134',0xecc1a1],['northCorner',0xe7ad94]]){
 let {bounds:[l,n,r,s],height:h}=Z[id],w=s-n,d=r-l;
 at(r,(n+s)/2,E);
 box(0,0,-d/2,w,h,d,tint,id==='p133'?'base':'brickwork',2.661);
 solids.push([l,n,r,s]);
 cornice(w,h-.271);
 if(id!=='northCorner')pitchRoof(0,h+.011,-d/2,w+.053,d+.47,id==='p132'?3.628:3.964,0x8f887d);
 if(id==='p131'||id==='northCorner'){
  if(id==='p131'){
   // Continue the stone base and pale upper storey over Lace Silhouettes.
   box(0,0,.011,w,3.762,.044,0xead8c5,field,3.54);
   box(0,3.759,.013,w,3.331,.051,0xffe6ac,'brickwork',1.59);
   box(0,3.761,.071,w,.112,.181,0x948579);
   for(let x of [-1.21,1.21]){
    bay(x,4.128,1.19,1.938);
    dormer(x,h-.604,.174,1.204,1.676)
   }
   chimney(2.019,-6.11,11.66,1.046,0);
   continue
  }
  const count=6;
  for(let i=0;i<count;i++)for(let j=0;j<2;j++){
   let x=(i+.5-count/2)*w/count;
   bay(x,3.712+j*2.624,1.097,1.776);
   if(!j)for(let v of [-1,1]){
    box(x+.843*v,3.68,.147,.44,1.861,.11,ivory);
    for(let sl=0;sl<5;sl++)wall(x+.843*v,3.84+sl*.34,.208,.34,.025,0xd4cec0)
   }
  }
  if(id==='northCorner'){
   // Ground-floor dark coursed fieldstone wrapping NIC+ZOE and Hulfish corner (F1700),
   // stone water-table belt, central pediment, roof balustrade and twin chimney stacks.
   box(w*.245,0,.014,w*.51,3.46,.032,0x8e8378,field,2.45);
   box(w*.245,3.43,.068,w*.516,.115,.168,stone());
   gable(0,h-.141,.138,5.31,1.32,0xe9bba1,'brickwork',2.536);
   for(let x of [-5.96,-.308,5.96])pole(x,.145,.089,.048,h-.142,0x453b33);
   for(let j=0;j<37;j++)box(-w/2+.26+j*(w-.52)/36,h,.019,.081,.536,.128,ivory);
   box(0,h+.51,.013,w,.079,.183,ivory);
   chimney(4.3,-4.35,11.05,1.17,2);chimney(-4.3,-4.35,11.05,1.17,2);
   at((l+r)/2,n,PI);hotelWindows(d,3.742,2,5);cornice(d,h-.327);
   // Fieldstone base, water-table belt and 2nd-floor white louvered shutters on Hulfish return (F1700).
   box(0,0,.014,d+.04,3.46,.032,0x8e8378,field,2.45);
   box(0,3.43,.068,d+.08,.115,.168,stone());
   for(let i=0;i<5;i++){
    const wx=(i+.5-2.5)*d/5;
    for(const v of [-1,1]){
     box(wx+v*.79,3.71,.115,.41,1.84,.085,ivory);
     for(let sl=0;sl<5;sl++)wall(wx+v*.79,3.87+sl*.34,.164,.31,.024,0xd4cec0)
    }
   }
   for(let j=-1;j<=1;j++){
    const gx=j*4.259;
    box(gx,.15,.046,3.74,.45,.13,ivory);
    box(gx,.56,.065,3.79,.06,.16,stone());
    sash(gx,3.648,.585,2.324,.029,3,3,interior(1,j+1),ivory);
    box(gx,2.89,.095,3.86,.34,.22,ivory);
    box(gx,3.22,.125,3.96,.08,.28,ivory)
   }
   // NE corner white planter and black-and-white ONE WAY sign (F1700).
   pot(-d/2-.36,.36,.15);
   at(r+.42,n-.52,E);
   pole(0,.15,0,.022,2.42,ebony);
   box(0,2.08,.02,.74,.27,.035,ebony);
   badge('← ONE WAY',0,2.105,.042,.70,.22,'#1e2120','#f7f5ef','700 72px Helvetica')
  }
 }else if(id==='p132'){
  box(0,2.781,.827,w,.247,1.873,ivory);
  box(0,5.553,.829,w,.27,1.899,ivory);
  box(0,5.46,.86,w+.06,.09,1.96,0xede7da);
  floor(0,5.549,.873,w,-1.814,0xc7e3db);
  for(let i=-3;i<=3;i++){
   let x=i*(w-.192)/6;
   box(x,2.966,1.616,.139,2.762,.164,ivory);
   box(x,3.01,1.616,.21,.16,.22,ivory);
   box(x,5.41,1.616,.22,.14,.23,ivory);
   if(i<3)bay(x+1.132,3.221,1.087,1.968)
  }
  for(let y of [3.219,3.579,3.939])box(0,y,1.59,w,.142,.087,ivory);
  box(0,4.075,1.59,w+.05,.046,.135,0xede7da);
  for(let i of [-1,1]){
   for(let y of [3.219,3.579,3.939])box(i*(w/2-.1),y,.783,.107,.142,1.611,ivory);
   box(i*(w/2-.1),4.075,.783,.14,.046,1.66,0xede7da)
  }
  quad(xyz(-w/2,5.806,1.809),xyz(w/2,5.806,1.809),xyz(w/2,h+2.918,-5.337),xyz(-w/2,h+2.918,-5.337),0x998575,shakes,w/3.517,2.081)
 }else{
  const count=id==='p133'?4:3;
  for(let i=0;i<count;i++)bay((i+.5-count*.5)*w/count,3.782,1.175,1.618,id==='p134'?0x33404a:0x404342);
  for(let j of [-1,1])dormer(j*w*.24,h+.532,-.934,1.39,1.622);
  box(w/2-.064,.162,.101,.089,h-.267,.106,0x57473e)
 }
}
for(const id of ['lace','olsson','optic','g','row','bar','john','nic']){
 let u=U[id],w=span(u),isPorch=id==='olsson'||id==='optic',reverse=id==='olsson'||id==='g',dir=reverse?-1:1;
 register(u,u.edge);at(u.edge,mid(u),E);
 const recess=(id==='bar'||id==='row'||id==='optic')?1.761:isPorch?.959:.205;
 const x=dir*recess*.5,b=w-recess-.532,a=Math.min(1.326,b*.36);
 const m=dir*(b-a)*.5+x;
 box(x,.145,.039,b,.582,.185,ivory);
 box(x,.685,.068,b+.04,.052,.21,stone());
 sash(x-dir*a/2,b-a-.11,.71,1.751,.089,b-a>3.51?4:3,3,[interior(u.use,0),id==='olsson'?counter('THOMAS SWEET',1,'display'):'glazing',interior(u.use,2)],ivory);
 sash(m,a-.101,.261,2.185,.015,1,4,'display',ivory,true);
 box(m,.145,.055,a+.04,.12,.14,stone());
 box(m,.27,.055,a-.14,.18,.045,gilt,'brass');
 box(m+dir*.34,1.08,.075,.032,.24,.045,gilt,'brass');
 box(x,2.496,.149,b+.231,.321,.296,isPorch?0x332925:ivory);
 if(!isPorch)box(x,2.814,.198,b+.348,.097,.415,ivory);
 const len=Math.min(b-.061,Math.max(3.2,u.name.length*.245));
 const face={row:'bold 104px Georgia',bar:'bold 108px Georgia',john:'700 98px Helvetica',g:'600 100px Georgia',nic:'700 98px Helvetica'}[id]||'italic bold 102px Georgia';
 badge(u.name,x,2.52,.321,len,.276,isPorch?'#2d2420':'#f6f2e9',isPorch?'#fff5de':'#14181a',face);
 if(recess>1.6){
  const v=-dir*(w/2-recess*.5);
  box(v,.145,.16,1.52,.11,.32,stone());
  box(v,.169,.07,1.455,2.209,.155,ivory);
  box(v,.16,.169,1.228,2.174,.087,0x203732);
  box(v,.21,.22,1.16,.16,.04,gilt,'brass');
  for(let j of [-1,1])for(let y of [.42,1.22])box(v+j*.289,y,.225,.484,.70,.055,0x2b3e38);
  arch(v,2.32,.616,.106,.152,.259,ivory,0x202527);
  box(v,2.88,.21,.20,.26,.14,stone());
  for(let t of [.754,2.388])beam(v,2.321,v+cos(t)*.616,2.321+sin(t)*.616,.213,.037,.06,ivory);
  box(v+.451,.981,.299,.048,.205,.054,gilt,'brass')
 }
 if(['optic','john','row','bar'].includes(id))pot(-w/2+.424,.695);
 if(id==='john'||id==='bar'){
  box(x,2.896,.206,b+.4,.081,.444,0xede8dd);
  for(let s of [-1,1])box(x+s*(b/2-.042),.16,.184,.215,2.46,.208,ivory);
  if(id==='john'){
   pot(w/2-.527,.845);
   for(let s of [-1,1]){
    const ax=s*(w/2-.56);
    pole(ax,.547,.85,.031,1.328,0x614d37);
    for(let j=0;j<3;j++)bush(ax,.86,.719+.336*j,.441-j*.04,0x839659,9)
   }
   at(u.edge+1.035,mid(u)+w/2-.11,E+.261);
   box(0,.206,0,.616,.875,.094,0x252824);wall(0,.257,.055,.533,.74,0x353735);
   badge('JOHNNY WAS',0,.823,.063,.504,.127,'#363836','#fff5e3');
   for(let i=0;i<4;i++)box(0,.488+.059*i,.065,.26+(i%2)*.113,.012,.013,0xdad7cf);
   for(let s of [-1,1])box(s*.288,.145,0,.035,.99,.112,0xc5b59a)
  }
 }
}
// Street section, parking, double meters and hanging baskets.
function basket(x,z,angle){
 at(x,z,angle);
 shadow(0,.171,0,1.55,1.55);trunks.push([x,z,.23]);
 if(!g.landmarks.lamp)g.landmarks.lamp=xyz(0,4.14,0);
 for(const [y,r,h,t]of [[.15,.234,.135,.202],[.285,.206,.148,.133],[.433,.135,.581,.105],[.975,.143,.118,.084],[1.09,.071,2.661,.056],[3.75,.111,.129,.143],[3.879,.146,.069,.152],[4.314,.37,.05,.37],[4.361,.366,.285,.092],[4.628,.108,.088,.049],[4.716,.052,.116,.01]])
  pole(0,y,0,r,h,ebony,t,y>3.81?4:10);
 pole(0,3.861,0,.049,.545,bronze);pole(0,4.015,0,.044,.153,0xffedc9,.053);
 for(let i=0;i<4;i++){
  const a=i*PI/2,b=(i+1)*PI/2;
  const pt=(r,y,t)=>xyz(r*cos(t),y,r*sin(t));
  quad(pt(.145,3.938,a),pt(.145,3.938,b),pt(.346,4.314,b),pt(.346,4.314,a),0xcde3f6,'west pane');
  for(let q of [0,PI/2]){
   const p=(r,y,s)=>xyz(r*cos(a)+s*cos(q),y,r*sin(a)+s*sin(q));
   quad(p(.144,3.937,-.017),p(.144,3.937,.017),p(.357,4.316,.017),p(.357,4.316,-.017),ebony);
  }
 }
 box(0,3.222,0,1.119,.041,.048,ebony);
 for(let i of [-1,1]){
  const v=i*.492;
  for(const sign of [-1,1])beam(v,3.356,v+sign*.227,2.886,.033,.013,.016,ebony);
  pole(v,2.28,0,.158,.319,0x574137,.286,12);
  bush(v,0,2.619,.405);flowers(v,0,2.685,.392,49,i<0?[0xaa4680,0xe85e61,0xac72dd]:[ivory,0xfdf9ff,0xe67992])
 }
}
basket(-139.40,-135.29,W);basket(-152.57,-151.28,E);basket(-152.58,-130.12,E);basket(-140.47,-124.11,W);
for(let [x,z]of [[-141.22,-134.49],[-141.49,-152.61],[-151.77,-138.41],[-151.83,-161.67]]){
 at(x,z,W);
 pole(0,.152,0,.028,.993,0x655e56);box(0,1.01,0,.369,.073,.091,ebony);
 for(let i of [-1,1]){
  box(i*.113,1.02,0,.175,.276,.143,0x4c4e4e);pole(i*.113,1.279,0,.127,.118,0x8b8d8b,.069,8);
  box(i*.113,1.193,.076,.123,.076,.035,0x222d32)
 }
 trunks.push([x,z,.21])
}
at(-141.241,-143.839,W);pole(0,.151,0,.016,2.987,0x705544);pole(0,3.113,0,.107,.047,0x9b9a8d,.011);
trunks.push([-141.241,-143.839,.085]);
at();
for(let z=-171;z<-120.8;z+=1.51){
 for(let x of [-138.63,-153.966])floor(x,.154,z,5.58,.013,0xa6a092);
}
for(let i=0;i<3;i++)floor(-141.25+i*1.56,.155,-146, .014,50.7,0xaba496);
// Small square pavers by the brick threshold.
for(let i=0;i<3;i++)floor(-138.22-i*.326,.158,origin,.018,3.87,0x958d7f);
for(let i=-6;i<=6;i++)floor(-138.55,.159,origin+i*.312,1.02,.015,0x999182);
for(let z=-168.6;z<-121.2;z+=5.75){
 for(let x of [-142.41,-150.14])floor(x,.022,z,1.78,.061,0xe6e2cf)
}
for(let [x,z,angle,color,type] of [
 [-142.41,-139.41,PI,0x302f37,'sedan'],[-142.41,-147.11,PI,0x385e86,'sedan'],[-142.41,-129.784,PI,0x2e2e2c,'estate'],[-142.41,-154.47,PI,0xeeefed,'sedan'],
 [-150.318,-128.88,0,0xebe8e4,'estate'],[-150.211,-141.49,0,0xac3432,'sedan'],[-150.262,-152.63,0,0x493d3c,'sedan'],[-150.281,-159.14,0,0xebe6de,'estate'],[-150.341,-166.26,0,0x354158,'sedan']
]){
 models.push([type,x,.012,z,angle+PI,color]);shadow(x,.035,z,3.38,6.64);shadow(x,.036,z,2.32,5.64);
 solids.push([x-.894,z-2.191,x+.894,z+2.191]);
}
for(let i of [-1,1])tree(-153.521,-166.732+2.284*i,9.67,.819);
campusReturns(g);
johnStreet({...g,beam,field,badge,awn,flowers,bush,chimney,pitchRoof,dormer});
witherspoon({...g,beam,badge,flowers});
greenDrive({...g,beam,badge,awn,basket,gable,pitchRoof,chimney,dormer});
westGarden({...g,field,shakes,basket,badge,pitchRoof,dormer,chimney,beam,bush,flowers,rand,awn,gable,menu});
}
