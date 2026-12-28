// West side of Palmer Square, from the Tap Room terrace to the south bend.
// Street-level stations 53, 45 and 29. Metric estimates anchored to the existing curbs.
export function westGarden(g){
const {at,xyz,quad,wall,floor,box,pole,shadow,tree,plant,streetAsset,lantern,bay,cornice,arch,sash,solids,trunks,models,canvas,directory,field,shakes,basket,badge,pitchRoof,dormer,chimney,beam,bush,flowers,rand,awn,gable,menu}=g;
const {PI,sin,cos,hypot}=Math,E=PI/2,W=-E;
const white=0xfffdf3,iron=0x242a27,stone=0xbdb5a6,oak=0x865339,green=0x224132,red=0xa5362d;
const L=-151.17,R=-141.42,C=-116.55;
const flat=(x,y,z,w,d,c,k,s)=>floor(x,y,z,w,d,c,k,w/s,d/s);
const pavers=canvas('West crossing',512,512,(c,w,h)=>{
 c.fillStyle='#8d8579';c.fillRect(0,0,w,h);
 for(let i=0;i<16;i++)for(let j=-1;j<8;j++){
   const x=j*64+i%2*32,y=i*32;c.fillStyle='hsl(32,22%,'+(61+rand()*18)+'%)';c.fillRect(x+1,y+1,62,30);
   c.fillStyle='#ffffff33';c.fillRect(x+1,y+1,62,1);
   for(let k=0;k<60;k++){c.fillStyle=rand()<.5?'#3b221b23':'#ffffff33';c.fillRect(x+rand()*62+1,y+rand()*29+1,1.5,1)}
 }
});
at();
// Sweep one connected street section through both curb cuts to the garden.
flat((L+R)/2,.016,(-121.095-75)/2,R-L,46.095,0xb6b6b6,'asphalt',11);
for(const [edge,side,first,end] of [[L,-1,-121.095,-159.22],[R,1,-119.02,-135.02]]){
 const zs=[first,C-2.08,C-1.26,C+1.26,C+2.08,-75];
 function p(z,i){
  const ramp=Math.max(0,Math.min(1,(2.08-Math.abs(z-C))/.82));
  return [i===3?end:edge+side*[0,.175,1.52][i],.146-(i>=2?0:.116*ramp),z]
 }
 for(let j=1;j<zs.length;j++){
  const a=zs[j-1],b=zs[j];
  for(let i=0;i<3;i++){
   const pts=[p(b,i),p(b,i+1),p(a,i+1),p(a,i)];
   if(side<0)pts.reverse();
   quad(...pts,i?0xf4eee4:stone,'concrete',Math.abs(pts[0][0]-pts[1][0])/1.55,(b-a)/1.55,1,pts.flatMap(([x,y,z])=>[x/1.55,-z/1.55]))
  }
  const pts=[p(a,0),p(b,0)];
  quad([edge,0,a],[edge,0,b],pts[1],pts[0],0xbdb6a5,'concrete',Math.abs(b-a),.15)
 }
 for(let z=-119.01;z<-75;z+=1.62)if(Math.abs(z-C)>2.08){
   floor((end+edge)/2,.149,z,Math.abs(end-edge),.014,0xa69c8f);
   floor(edge+.085*side,.151,z,.176,.026,0x8c8379)
 }
 for(let d of [.184,1.721,3.245])for(let [a,b]of [[first,C-2.08],[C+2.08,-75]])floor(edge+side*d,.148,(a+b)/2,.016,b-a,0xb5ac9e);
 for(let s of [-1,1])floor(edge+.09*side,.152,C+s*1.57,.18,.026,0xa39787);
 flat(edge-.128*side,.017,-97.9,.256,45.8,0xa7a19a,'concrete',2.2);
 for(let z of [-113.99,-107.4,-100.81,-94.22,-87.63,-81.04,-75.05]){
  floor(edge-side*.98,.025,z,1.88,.064,0xeee9d8);
  floor(edge-side*1.9,.026,z,.064,.526,0xe2e1d3)
 }
}
flat((L+R)/2,.023,C,R-L,2.47,0xfff6e6,pavers,2.45);
for(let s of [-1,1])floor((L+R)/2,.025,C+s*1.256,R-L,.129,0xf4f0e6);
// Outside of the turn. Arc tangent to the two existing curbs.
const dz=12.55,dx=12.05;
for(let i=0;i<17;i++){
 const point=(j,d)=>[L+dx-(dx+d)*cos(j*E/17),.146,-75+(dz+d)*sin(j*E/17)];
 const a=point(i,0),b=point(i+1,0),e=point(i,.175),f=point(i+1,.175);
 const low=([x,y,z])=>[x,.013,z],west=([x,y,z])=>[-159.22,y,z];
 const slab=(points,col)=>quad(...points,col,'concrete',1,1,1,points.flatMap(([x,y,z])=>[x/1.55,-z/1.55]));
 const tail=([x,y,z])=>[-128.96,y,z];
 quad(...[low(b),tail(low(b)),tail(low(a)),low(a)],0xb2b2b3,'asphalt',1,1,1,[b,tail(b),tail(a),a].flatMap(([x,y,z])=>[x/11,-z/11]));
 quad(low(a),low(b),b,a,0xb4ae9f);slab([e,f,b,a],stone);
 slab([west(f),f,e,west(e)],0xf4eee4);
 if(i%2===0)floor((e[0]-159.22)/2,.15,e[2],e[0]+159.22,.013,0xaba296)
}
flat((-159.22-139.12)/2,.145,-60.8625,20.1,3.175,0xf4eee4,'concrete',1.55);
flat((-139.12-129.4)/2,.145,-60.85,9.72,3.2,0xf4eee4,'concrete',1.55);
box(-134.26,0,-62.37,9.72,.146,.16,stone);
for(let x=-158;x<-129.5;x+=1.5)floor(x,.149,-60.86,.012,3.17,0xa59e94);
// Tubular cycle corrals face the central paved path on both sides.
function corral(x,side){
 at(x,-121.16,E);
 for(let z of [-.37,.37])box(0,.017,z,4.54,.049,.074,0xadb0a6);
 for(let j=-2;j<=2;j++){
  const u=j*.974;
  for(let s of [-1,1]){
   pole(u,.058,.306*s,.026,.641,iron);
   box(u,.049,.306*s,.096,.029,.224,iron)
  }
  at(x,-121.16-u,0);
  for(let k=0;k<12;k++){
   const X=t=>.306*cos(t*PI/12),Y=t=>.692+.216*sin(t*PI/12);
   beam(X(k),Y(k),X(k+1),Y(k+1),.024,-.048,.048,iron)
  }
  at(x,-121.16,E)
 }
 for(let i of [-1,1]){
  at(x,-121.16+i*2.74,i===-1?side*.26:0);
  box(0,.018,0,1.67,.14,.21,0xeeb52a);
  for(let s of [-1,1])pole(s*.586,.155,0,.024,.014,iron)
 }
 at();shadow(x,.029,-121.13,2.13,5.57);
 solids.push([x-.71,-123.98,x+.71,-118.12]);
 for(let s of [-1,1]){
  const z=s>0?-118.78:-123.52;
  pole(x,.027,z,.32,.586,0x57554e,.443,16);pole(x,.566,z,.458,.064,0x474743,.458,16);
  bush(x,z,.76,.433);flowers(x,z,.87,.381,42,[white,0xe4475d,0xca1a47,0xd297ce])
 }
}
corral(L+1.01,-1);corral(R-1.01,1);
for(let [x,z,a] of [[R-1.09,-120.69,E-.11],[R-1.09,-122.43,E+.09],[L+1,-121.77,W+.05]])models.push(['bike',x,.024,z,a,white]);
const bikeSign=canvas('Bike parking • 53',384,488,(c,w,h)=>{
 c.fillStyle='#f4f5e8';c.fillRect(0,0,w,h);c.fillStyle='#176444';c.fillRect(10,10,w-20,h-20);
 c.lineWidth=11;c.strokeStyle=c.fillStyle='white';
 for(const x of [105,276]){c.beginPath();c.arc(x,157,58,0,PI*2);c.stroke()}
 c.beginPath();for(const [x,y]of [[105,157],[158,86],[192,157],[104,156],[158,86],[246,86],[193,157],[156,68],[131,68],[178,68]])c.lineTo(x,y);c.stroke();
 c.beginPath();c.moveTo(276,157);c.lineTo(236,51);c.lineTo(269,51);c.stroke();
 c.textAlign='center';c.font='bold 62px Arial';c.fillText('PARKING',192,305,333);
 c.beginPath();c.moveTo(74,394);c.lineTo(305,394);c.lineTo(250,338);c.moveTo(305,394);c.lineTo(250,450);c.stroke()
});
at(-141.04,-121.45,PI+.41);pole(0,.15,-.061,.034,2.464,0x85857b);
box(0,2.034,0,.48,.615,.04,white);wall(0,2.044,.026,.466,.601,white,bikeSign);
trunks.push([-141.04,-121.45,.129]);
for(const [x,z] of [[-141.04,-125.24],[-151.61,-125.17],[-151.58,-110.27],[-141.03,-107.41],[-151.58,-97.52],[-141.03,-94.22],[-151.58,-84.18],[-141.03,-81.08]]){
 at(x,z,x>-146?W:E);
 pole(0,.15,0,.032,.987,0x64635b);box(0,1,0,.365,.085,.09,iron);
 for(let s of [-1,1]){
  box(.111*s,1.049,0,.186,.27,.139,0x444d4e);pole(.111*s,1.309,0,.12,.09,0x939896,.083);
  box(.111*s,1.165,.076,.146,.095,.038,0x22282b)
 }
 trunks.push([x,z,.159])
}
at();
for(const [z,l,r]of [[-110.2,0x576270,0xf1efe9],[-97.5,0xe8e9e7,0x676b72],[-90.9,0x252733,0x43484b],[-84.34,0xbcc0be,0],[-78.1,0x223d5c,0xe4ded1]]){
 for(let [x,a,col]of [[L+1.06,PI,l],[R-1.004,0,r]])if(col){
  models.push([(x===L+1.06&&z!==-97.5)||z===-110.2?'estate':'sedan',x,.019,z,a,col]);
  shadow(x,.032,z,3.26,6.27);shadow(x,.036,z,2.32,5.58);solids.push([x-.93,z-2.19,x+.93,z+2.19])
 }
}
for(const [x,z]of [[-152.23,-113.08],[-140.57,-113.45],[-140.82,-76.93]])streetAsset('litter',x,z);
for(const [x,z,a]of [[-152.12,-119.44,E],[-140.67,-102.8,W],[-152.18,-88.1,E],[-140.65,-80.22,W]])basket(x,z,a);
// Terrace, upper walk and the lawn. The paths meeting the stairs are aligned with
// the arch across the street, with an open middle and a planted frame.
at(-137.02,-121.16,W-.34);menu(0,0,1.64,true);trunks.push([-137.02,-121.16,.397]);
at();
for(let j=0;j<7;j++){
 const x=-134.866+j*.352,y=.146+(j+1)*.128;
 box(x,-.069,C,.352,y+.069,3.43,0xcfc4b2,'concrete',1.56);
 box(x-.162,y-.059,C,.057,.069,3.45,0xe9e1cf)
}
for(let s of [-1,1]){
 const a=C+1.528*s;
 at();
 for(let i=0;i<=2;i++)pole(-134.97+i*1.148,.266+i*.384,a,.031,.915,iron);
 for(let dy of [0,-.454]){
  beam(-134.98,1.178+dy,-132.65,1.992+dy,a+.024,.044,.047,iron);
  box(-135.13,1.171+dy,a,.334,.044,.047,iron);box(-132.503,1.982+dy,a,.327,.048,.047,iron)
 }
 box(-131.47,0,C+s*2.04,7.11,1.127,.528,0xb4a494,field,2.59);
 box(-131.47,1.124,C+s*2.04,7.21,.109,.616,0xbdb1a0);
 for(let j=0;j<10;j++){
  let x=-135.53+j*.902,z=C+s*(2.445+Math.max(0,4-j)*.328);
  bush(x,z,1.112,.97,0x9cb478);bush(x,z,1.55,.782,0xacc685)
 }
 for(let j=0;j<11;j++){
  const a=j*.127,x=-135.19-2.082*cos(a),z=C+s*(4.89-2.286*sin(a));
  bush(x,z,.58,.48,0xacbd6c,8);flowers(x,z,.743,.42,15,[0xf44439,0xea5364,white])
 }
}
at();box(-130.256,-.074,C,4.61,1.116,3.556,0xeae1cf,'concrete',1.5);
quad([-127.951,1.042,C+1.779],[-114,.128,C+1.779],[-114,.128,C-1.779],[-127.951,1.042,C-1.779],0xe8dfc9,'concrete',9,2.26);
flat(-93.472,.128,C,41.056,3.558,0xeae5d4,'concrete',1.6);
for(const s of [-1,1])for(let i=0;i<55;i++){
 const x=-127.8+i,z=C+s*2.07;
 bush(x,z,.402+Math.max(0,(-114-x)*.067),.631,0x809258,6)
}
flat(-103.98,.076,-94.55,61.9,39.1,0xbfc691,'grass',7,5);
for(let z=-111.72;z<-75.49;z+=.861){
 if([-106,-93,-79].some(c=>Math.abs(c-z)<1.83))continue;
 box(-136.38,.136,z,1.138,.466,.867,0x526738);
 bush(-136.38,z,.551,.551,0x7f955d,9);bush(-136.814,z,.458,.521,0x8c995c,8)
}
for(const [x,z,h]of [[-136.71,-109.5,13.9],[-136.91,-95.98,15.92],[-136.73,-85.87,14.72],[-119.76,-107.1,14.8],[-97.74,-107.93,13.7],[-122.05,-80.47,13.6],[-86.55,-87.03,14.42],[-152.39,-74.41,9.67]]){
 tree(x,z,h,x===-136.91?1.28:1.13);at();
 if(x>-138&&x<-135){
  // Larger flared trunks and lower, wider outer limbs at the lawn.
  pole(x,.07,z,.626,1.054,0x594e3f,.432,13);
  pole(x,1.123,z,.432,3.936,0x625348,.301,13);
  for(let i=0;i<4;i++){
   const a=i*2.4;
   at(x,z,a);beam(0,3.84,3.29,6.22,.072,.18,.172,0x564637);
   bush(3.46,.12,7.08,2.71,0x8b9b6b,11)
  }
  at()
 }
 const y=x<-138?.151:.155;flat(x,y,z,1.58,1.62,0x695244,'concrete',1);
 for(let i of [-1,1])for(let j of [-1,1]){
   pole(x+i*.78,y,z+j*.80,.023,.519,iron);
   if(i===-1)for(let a=0;a<8;a++){
    const pt=k=>.439+.0136*(k-4)**2;
    beam(x-.78+a*.195,pt(a),x-.78+(a+1)*.195,pt(a+1),z+j*.8,.015,.019,iron)
   }
 }
}
for(const z of [-106,-93,-79]){
 at();flat(-134.8,.147,z,4.84,2.85,0xe5decd,pavers,2.08);
 streetAsset('bench',-137.87,z-1.064,W,.71)
}
for(const [x,z,a]of [[-131.9,-109,.3],[-132.21,-100.4,.97],[-131.03,-89.3,.19],[-128.8,-86.1,.24],[-132.61,-78.9,.04],[-116,-101.47,-.4],[-91,-95.6,-.3]]){
 at(x,z,a);
 for(let j=-2;j<=2;j++)box(0,.801,j*.16,1.96,.063,.151,oak);
 for(let s of [-1,1]){
   box(0,.489,.697*s,2.04,.069,.316,0x965f38);
   box(.702*s,.398,0,.116,.103,1.784,oak);
   at(x+cos(a)*s*.702,z-sin(a)*s*.702,a+E);
   for(let d of [-1,1])beam(.64*d,.102,.21*d,.813,.053,.089,.106,0x6f4931);
   at(x,z,a)
 }
 shadow(0,.09,0,3.231,2.339)
}
// Central evergreen, with irregular outer sprays instead of a ring of identical trees.
at();pole(-106,.03,-94,.41,10,0x443a2b,.144);
for(let j=0;j<16;j++){
 const r=4.3-j*.257;
 for(let i=0;i<8;i++){
  const a=i*.7854+j*2.4;plant(-106+r*.636*cos(a),-94+r*.636*sin(a),2+j*.9+rand()*.372,r*.462+.328,j<6?0x4b775b:0x64886e,7)
 }
}
for(let j=0;j<35;j++){
 const a=j*2*PI/35;
 bush(-106+4.45*cos(a),-94+4.45*sin(a),.44,.561,0x879453,7);flowers(-106+4.42*cos(a),-94+4.42*sin(a),.66,.49,12,[red,white])
}
// Low illustrated garden key on a tilted stand beside the crossing.
at(-137.92,-111.06,W-.29);
const mapPanel=canvas('Garden map',512,324,(c,w,h)=>{
 c.fillStyle='#ece3ce';c.fillRect(0,0,w,h);c.fillStyle='#374c34';
 c.font='bold 30px Georgia';c.fillText('PALMER SQUARE',19,42);
 c.fillStyle='#879970';c.fillRect(108,89,244,112);c.fillRect(199,221,67,58);
 for(let j=0;j<13;j++){c.fillStyle=j%3?'#b28c77':'#a98965';c.fillRect(58+j*27,55,22,24);c.fillRect(63+j*27,221,j===5||j===6||j===7?0:21,41)}
 for(let x of [61,367])for(let y=92;y<200;y+=31)c.fillRect(x,y,37,26);
 c.fillStyle='#385534';for(let j=0;j<12;j++)c.fillRect(431,69+j*17,49-9*(j%3),4);
 c.fillRect(41,294,439,3)
});
for(let u of [-.331,.331])box(u,.135,0,.052,.842,.052,iron);
for(let v of [0,.009]){
 const w=.572-v*4,d=.371-v*4;
 const pt=(x,z)=>xyz(x,1.083+v-z*.475,z);
 quad(pt(-w,d),pt(w,d),pt(w,-d),pt(-w,-d),v?white:iron,v?mapPanel:'base')
}
trunks.push([-137.92,-111.06,.4]);
at();for(let i=0;i<9;i++){
 const z=-111.97+i*.375;
 bush(-137.57,z,.49,.413,0xadb66b,9);bush(-137.83,z,.324,.31,0xacc481,7)
}
// Garden notice board and little book box.
at(-137.512,-82.33,W+.06);
const events=canvas('Palmer Square events case',512,612,(c,w,h)=>{
 c.fillStyle='#e4ddc4';c.fillRect(0,0,w,h);c.textAlign='center';
 c.fillStyle='#15352d';c.font='bold 47px Georgia';c.fillText('PALMER SQUARE',256,73,467);
 for(let i=0;i<4;i++){
  const x=i%2*236+26,y=110+Math.floor(i/2)*241;
  c.fillStyle=['#4e7375','#bd643e','#8fa373','#836353'][i];c.fillRect(x,y,218,221);
  c.fillStyle='#faf2e3';c.font='italic 35px Georgia';c.fillText(['Music','Dining','Shopping','The Green'][i],x+109,y+61,186);
  for(let j=0;j<7;j++)c.fillRect(x+24,y+112+j*9,j===6?106:168,3)
 }
});
for(let s of [-1,1])box(s*.571,.15,0,.075,2.22,.112,iron);
box(0,.928,0,1.195,1.385,.151,green);wall(0,.989,.079,1.079,1.249,white,events);box(0,2.301,0,1.365,.118,.37,iron);
trunks.push([-137.512,-82.33,.449]);
at(-137.17,-77.33,W);box(0,.145,0,.146,.967,.149,oak);
box(0,1.099,0,.74,.729,.355,white);box(0,1.17,.179,.618,.596,.028,iron);
for(let i=0;i<9;i++)box((i-4)*.059,1.195,.213,.053,.248+rand()*.164,.094,[red,green,0xd0ac62,0xd7ddcf][i%4]);
gable(0,1.811,.247,.77,.286,green,'base',.486);
// Pitched roofs, a genuine barrel-vaulted passage and the covered gallery.
const west=-154.66,rad=2.11,spring=1.819,h=7.092;
// Light brick above the stone arcade. Deep dormer cheeks and a roof railing
// continue across Dandelion and Lace Silhouettes on either side.
function upper(u,w,count){
 box(u,3.808,-.064,w,h-3.808,.169,0xffe6ac,'brickwork',1.59);
 box(u,3.756,.035,w,.115,.171,0x8d8279);
 box(u,h-.193,.03,w,.214,.418,white);
 for(let j=0;j<count;j++){
  const a=u+w*((j+.5)/count-.5);
  bay(a,4.123,1.198,1.948);
  dormer(a,h-.613,.17,1.196,1.69);
  if(j%2===0){
   box(a,h-.48,.449,.546,.346,.569,0xdddcd3);
   for(let k=-2;k<=2;k++)box(a,h-.339+k*.048,.74,.461,.022,.022,0x726f66)
  }
 }
 for(let side of [-1,1])pole(u+side*(w/2-.1),.146,.138,.056,h-.172,0x534739);
 for(let y of [10.596,11.115])box(u,y,-6.219,w,.047,.056,iron);
 for(let i=0;i<w/.268;i++)box(u+i*.268-w/2,10.57,-6.217,.025,.574,.025,iron)
}
at(west,C,E);
for(const s of [-1,1]){
 box(s*(rad+1.168),0,-6.41,2.336,h,12.82,0xead8c5,field,3.54);
 solids.push([west-12.82,Math.min(C+s*rad,C+s*4.446),west,Math.max(C+s*rad,C+s*4.446)]);
 sash(s*3.391,1.3,.745,1.93,.03,2,4,'display',white);

 lantern(s*2.654,2.93)
}
for(let i=0;i<36;i++){
 const a=i*PI/36,b=(i+1)*PI/36,p=(v,z,r=rad)=>xyz(r*cos(v),spring+r*sin(v),z);
 quad(p(a,0),p(a,-12.82),p(b,-12.82),p(b,0),0x897466,field,4.85,.104);
 quad(p(a,0),p(b,0),xyz(rad*cos(b),h,0),xyz(rad*cos(a),h,0),0xe9cdb9,field,1,1,1,[a,b,b,a].flatMap((v,j)=>[cos(v)*rad/3.54,(j>=2?h:spring+rad*sin(v))/3.54]));
 quad(p(a,.104),p(a,.104,rad+.337),p(b-.005,.104,rad+.337),p(b-.005,.104),i%2===0?0xa89578:0xb1a58e)
}
arch(0,spring,rad,.315,-.13,.083,0x776855);
upper(0,8.89,3);pitchRoof(0,h,-6.41,8.895,13.33,3.57);
flat(0,.154,-6.41,4.22,13.618,0xbab19d,pavers,2.45);
// The barrel continues through the rear wall to John Street Alley.
// The far arch and walkable connection are in palmer-passage.js.
for(let s of [-1,1]){
 at(west-6.4,C+rad*s,s>0?PI:0);
 for(let x of [-4.68,-1.54,1.54,4.68]){
  sash(x,2.246,.359,1.748,.02,3,3,'display',iron);lantern(x+1.317,2.288)
 }
}
for(let [lo,hi,name,face,eave,key,shade] of [
 [-112.104,-106.92,'DANDELION',west,h,field,0xefdfcb],
 [-106.92,-99.86,'LILLY PULITZER',-155.12,6.126,'brickwork',0xf0c2a9],
 [-99.86,-90.09,'HIGHBAR BOUTIQUE',-155.12,6.126,'brickwork',0xecc3a3],
 [-90.09,-84.19,'LE LABO',-155.9,6.62,field,0xd8c6ae],
 [-84.19,-77.85,'the bent spoon',-155.9,6.62,field,0xd8c6ae],
 [-77.85,-68.56,'ROJO’S ROASTERY',-156.74,6.36,'brickwork',0xe2bfa8],
 [-68.56,-59.32,'THOMAS SWEET',-158.63,6.7,shakes,0xd5c2ab]
]){
 const w=hi-lo,mid=(hi+lo)/2,porch=name.startsWith('HIGH'),pink=name.startsWith('LILLY'),coffee=name.startsWith('ROJO'),small=hi<=-77.85&&lo>=-90.09;
 at(face,mid,E);solids.push([face-12.8,lo,face,hi]);directory.push({x:face,z:mid,nx:1,nz:0,name,width:w});
 box(0,0,-6.4,w,eave,12.8,shade,key,key===field?3.16:2.31);
 if(name==='DANDELION'){
  upper(0,w,2);pitchRoof(0,h,-6.41,w+.02,13.33,3.57);chimney(-2.32,-6.08,11.76,.893,0)
 }else cornice(w,eave-.15);
 const n=w>8?3:2;
 if(!porch&&!pink&&name!=='the bent spoon'&&name!=='DANDELION'){
  const pair=name==='LE LABO';
  pitchRoof(pair?-3.17:0,eave,-6.4,w+(pair?6.34:0),13.32,3.88,0xb0aaa4)
 }
 if(!porch&&!pink&&name!=='DANDELION')for(let j=0;j<n;j++){
  const x=w*(j+.5-n/2)/n;
  bay(x,3.833,1.067,1.82,true);
  if(!coffee&&(!porch||j!==1))dormer(x,eave+.39,-.693,1.355,1.557)
 }
 if(coffee){
  chimney(-w*.42,-5.8,eave+4.442,1.036,2);
  gable(0,eave-.04,.073,6.05,2.097,shade,key,5.6)
 }
 if(pink||porch){
  const side=pink?-1:1;
  sash(-side*(w/2-.886),1.043,.263,2.335,.092,2,3,'display',white,true);
  const span=w-2.164;
  sash(.64*side,span,.504,2.039,.125,Math.round(span/.877),3,[g.interior(1,0),'glazing',g.interior(1,1)],white);
  box(.64*side,.152,.175,span+.165,.256,.397,white);
  box(0,2.671,.227,w,.339,.51,0x292323);
  badge(name,0,2.696,.494,3.333,.285,'#231f1d','#f9efdd','italic 84px Georgia');
  if(pink)for(let j=-2;j<=2;j++){
   const u=.64+j*.92;
   box(u,.544,.268,.55,.367,.054,[0xd59fb5,0xea719f,0xcc888b,0x95b8a8,0xd95d85][j+2])
  }
  continue
 }
 const frame=white,door=1.182,display=(w-door-.997)*.5,kind=coffee?0:2;
 for(let s of [-1,1]){
  const x=s*(display+door+.24)*.5;
  box(x,.146,.115,display+.175,.463,.231,white);
  sash(x,display,.582,2.012,.155,display>2.6?4:3,3,[g.interior(kind,1),'display',g.interior(kind,2)],white);
  box(x,.478,.318,display+.218,.118,.449,white);
  wall(x,.598,.304,display,1.976,0xbfcbd6,'west pane');
  box(s*(w/2-.213),.142,.12,.175,2.71,.184,white)
 }
 sash(0,door,.253,2.35,.023,1,4,'glazing',frame,true);
 box(0,2.683,.213,w-.265,.461,.428,white);
 badge(name,0,2.746,.438,Math.min(w-.449,Math.max(2.82,name.length*.262)),.327,'#fffdf3','#262a22',coffee?'italic bold 91px Georgia':'bold 86px Georgia');
 if(small)awn(0,3.078,.06,w-.032,.818,.639,'#2a2b28','');
 if(coffee||name==='THOMAS SWEET')for(let s of [-1,1])lantern(s*(display+door+.24)*.5,2.483);
 if(name==='DANDELION'){
  box(0,2.639,.295,w,.481,.41,0x786764);
  badge('DANDELION',0,2.722,.507,2.87,.329,'#786764','#fff9f0','italic 88px Georgia');
  for(let s of [-1,1]){
   for(let j=0;j<3;j++){
    const x=s*(.976+j*.433);
    box(x,.614,.317,.338,.302,.062,[0x39595c,0xd15878,0x6f8eb4][j])
   }
   box(s*(w*.5-.194),.146,.89,.642,.542,.663,white);
   bush(s*(w*.5-.194),.89,.711,.39,0x88995b);flowers(s*(w*.5-.194),.89,.835,.384,19)
  }
 }
}
// One continuous upper gallery spanning the two shops. Seafoam soffit,
// six bays, three slats and a narrow black fascia instead of a ground porch.
at(-155.12,-98.505,E);
const galleryWidth=16.83;
pitchRoof(0,6.171,-5.537,galleryWidth,14.99,3.937,0x908b89);
box(0,3.181,.036,galleryWidth,2.902,.079,0xf1f0e7);
for(const x of [-6.62,-3.89,-1.11,1.65,4.4,7.13])dormer(x,6.919,.316,1.343,1.664);
for(const y of [2.989,5.968]){
 box(0,y,.884,galleryWidth,.188,1.945,white);
 floor(0,y-.005,.876,galleryWidth,-1.89,0xc4dfd7)
}
for(let i=-3;i<=3;i++){
 const x=i*2.767;
 box(x,3.144,1.681,.166,2.889,.193,white);
 if(i<3){
  bay(x+1.383,3.683,1.344,1.985);
  pole(x+.22,5.117,1.15,.015,.864,iron,.012);
  pole(x+.22,4.972,1.15,.108,.162,0x86513c,.176);
  bush(x+.22,1.15,5.139,.207,0x728a54,7);flowers(x+.22,1.15,5.201,.169,9)
 }
}
for(let y of [3.341,3.669,4.045]){
 box(0,y,1.704,galleryWidth,.151,.09,white);
 for(let i of [-1,1])box(i*8.31,y,.844,.093,.151,1.813,white)
}
for(const x of [-7.654,7.668])chimney(x,-5.61,11.176,1.054,0);
box(0,.179,.221,1.371,2.481,.393,white);
box(0,.19,.433,1.094,2.217,.092,0xb3c7bc);
for(let x of [-.241,.241])for(let y of [.457,1.417])box(x,y,.486,.423,.743,.044,0xa1b6ab);
box(.322,1.132,.532,.042,.186,.049,0x4a4340);
// The shingled north-facing shop and white arched bays close the bend.
at(-150.57,-59.32,PI);
box(0,0,-6.51,16.12,3.71,13.02,0xf4e4d5,field,3.187);
box(0,3.697,-6.51,16.12,3.334,13.02,0xb6aba1,shakes,2.586);
solids.push([-158.63,-59.32,-142.51,-46.3]);
pitchRoof(0,7.031,-6.51,16.28,13.697,3.841);
for(let s of [-1,1])chimney(s*7.26,-6.69,12.1,1.262,3);
for(let i of [-6,-2,2,6])bay(i,4.29,1.336,1.891,true);
for(let i of [-6.1,-2.491,2.491,6.1]){
 box(i,.145,.319,3.032,.598,.645,white);
 sash(i,2.921,.752,1.914,.585,4,4,[g.interior(3,1),'glazing','display'],white);
 box(i,2.708,.328,3.235,.142,.929,white)
}
sash(0,1.298,.239,2.391,.02,2,3,'glazing',red,true);
box(0,2.766,.321,4.839,.396,.81,white);
badge('MIYA TABLE & HOME',0,2.803,.734,4.263,.334,'#fffdf3','#26373b');
directory.push({name:'MIYA TABLE & HOME',x:-150.57,z:-59.32,nx:0,nz:-1,width:16});
for(let s of [-1,1])lantern(2.491*s,2.611);
at(-135.9,-59.25,PI);
for(let s of [-1,1]){
 for(let j of [2.762,5.01]){
  const x=s*j;
  sash(x,1.612,.43,1.956,.027,2,3,[g.interior(1,1),'glazing'],white);
  arch(x,2.408,.819,.135,.048,.229,white,0x404342);
  for(let k=1;k<6;k++)beam(x,2.407,x+.809*cos(k*PI/6),2.413+.809*sin(k*PI/6),.214,.035,.044,white);
  box(x,.276,.123,1.971,.168,.364,white)
 }
 lantern(s*1.556,2.681)
}
sash(0,2.082,.196,2.539,.03,2,2,'glazing',white,true);
box(0,2.741,.165,2.778,.593,.339,white);badge('HERMÈS',0,2.831,.342,2.497,.396,'#fffdf3','#1b1b1a','600 99px Georgia');
at()
}
