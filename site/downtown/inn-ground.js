// Palmer Square East, July 2024 with June 2026 entrance observations. Local +Z faces the viewer. B = west wall,
// R = east wall. Stationing, dimensions and interiors are interpretive.
import {innBrick} from './inn-bridge.js';

export function innGround(g,U){
 const {T,mats,canvas,at,xyz,box,wall,floor,pole,pic,title,quad,plant,shadow,lantern,solids,directory,bay,cornice,interior}=g;
 const {PI,sin,cos}=Math;
 const cream=0xf8f4e9,ash=0xb9b09e,iron=0x292727,walnut=0x573728,brass=0xe4bd75;
 const brick=innBrick(canvas);
 let state=453718;
 const rnd=()=>((state=state*16807%2147483647)/2147483647);
 const rock=canvas('Inn fieldstone',1024,1024,(c,w,h)=>{
  c.fillStyle='#d7cbb6';c.fillRect(0,0,w,h);
  for(let j=0;j<14;j++){
   const y=j*h/14,dy=h/14-5,count=5+Math.floor(rnd()*3),dx=w/count;
   for(let i=-1;i<count;i++){
    let x=(i+.45*(j%2))*dx+2;
    const pts=[[x,y+6],[x+12,y],[x+dx-19,y+1],[x+dx-5,y+10],[x+dx-7,y+dy-8],[x+dx-16,y+dy],[x+7,y+dy-1],[x,y+dy-9]];
    c.fillStyle=['#695b51','#817461','#655b54','#68594c','#7e6860','#766451','#574c46'][Math.floor(rnd()*7)];
    c.beginPath();for(let [a,b]of pts)c.lineTo(a,b);c.closePath();c.fill();
    c.lineWidth=1.1;c.strokeStyle='#938477';c.stroke();
   }
  }
  for(let i=0;i<63406;i++){
   c.fillStyle=i%3?'#19161525':'#dfd9c32f';c.fillRect(w*rnd(),h*rnd(),1+rnd()*9,1+rnd()*6)
  }
 });
 mats.set('Inn glass',new T.MeshStandardMaterial({color:0xbed2d1,vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.183,metalness:.74,roughness:.15,depthWrite:false}));
 mats.set('Inn glow',new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
 // Recessed display interiors. Continuous artwork spans the divided lights.
 // These are hand-drawn interpretations, not photographed interiors.
 function lit(key,w,h,draw,mask=false){
  const name=canvas('Inn '+key,w,h,draw,mask?'leaf':'');
  const map=mats.get(name).map;
  mats.set(name,new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide,alphaTest:mask?.41:0}));
  return name
 }
 function painted(c){
  const rect=(x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x,y,w,h)};
  const path=(pts,t,s=0)=>{
   c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);
   if(s){c.strokeStyle=t;c.lineWidth=s;c.stroke()}
   else{c.closePath();c.fillStyle=t;c.fill()}
  };
  const ellipse=(x,y,w,h,t)=>{c.fillStyle=t;c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fill()};
  const grad=(a,b,d,e,...stops)=>{
   const g=c.createLinearGradient(a,b,d,e);stops.forEach((t,i)=>g.addColorStop(i/(stops.length-1),t));return g
  };
  const glow=(x,y,r,col='#ffc264b7')=>{
   let G=c.createRadialGradient(x,y,1,x,y,r);
   G.addColorStop(0,col);G.addColorStop(1,'#ffbe6100');rect(x-r,y-r,2*r,2*r,G)
  };
  const pendant=(x,y,s)=>{
   rect(x-2,0,4,y,'#2b1f12');glow(x,y,96*s);
   path([[x-36*s,y],[x-19*s,y-35*s],[x+19*s,y-35*s],[x+36*s,y]],'#ab733d');
   ellipse(x,y,37*s,6*s,'#ffeaa9');ellipse(x,y+2,7*s,6*s,'#fff9e7')
  };
  return {rect,path,ellipse,grad,glow,pendant}
 }
 function room(kind){
  const apparel=kind==='apparel',cafe=kind.startsWith('dining'),lobby=kind==='lobby';
  return lit(kind,1024,584,(c,w,h)=>{
   const {rect,path,grad,glow,ellipse,pendant}=painted(c);
   rect(0,0,w,h,grad(0,0,0,h,'#211819','#8a5c36','#4b3324','#675749'));
   rect(0,99,w,302,grad(0,0,w,0,'#312315','#cea975','#ae8564','#372116'));
   rect(0,102,w,17,'#473224');rect(0,118,w,3,'#e0b37f');
   rect(0,357,w,77,'#412b20');rect(0,354,w,6,'#a87b52');
   for(let i=-9;i<10;i++)path([[512+53*i,434],[512+87*i,h]],'#35211b55',2);
   for(const x of [106,310,522,738,913]){glow(x,66,104);ellipse(x,66,16,4,'#fff7cf')}
   // Artwork, panel mouldings and pilasters visible through the lobby.
   for(let x of [95,353,694]){
    rect(x+4,164,181,148,'#412418');rect(x+8,168,173,140,'#dcb878');
    rect(x+14,174,161,128,'#ede3c3');rect(x+26,188,137,99,'#8aa1a1');
    path([[x+26,257],[x+62,216],[x+94,242],[x+115,211],[x+163,227],[x+163,287],[x+26,287]],'#465344');
    rect(x+27,263,135,20,'#849084')
   }
   for(let x of [30,285,576,888]){
    rect(x,90,45,345,grad(x,0,x+45,0,'#392319','#946437','#573322','#2b1b12'));
    rect(x-5,96,55,11,'#c1904e');rect(x-6,406,57,27,'#46301e')
   }
   if(apparel){
    // Dark reflection on the south panes, stepped white case to the north.
    rect(0,0,w,h,grad(0,0,0,h,'#6b6054','#f1e2c8','#beb39e','#786a56'));
    for(let x=0;x<w;x+=185)rect(x,55,3,457,'#92785655');
    rect(0,480,w,35,'#fff4d7');rect(0,512,w,62,'#b9ada0');
    rect(375,84,643,7,'#856637');
    const coat=(x,y,k,shade)=>{
     c.save();c.translate(x,y);c.scale(k,k);
     path([[-62,35],[0,9],[62,35]],'#40372f',4);
     path([[0,9],[0,-8],[9,-18],[7,-29],[1,-33],[-9,-26]],'#433524',3);
     path([[-21,8],[-78,30],[-105,202],[-75,215],[-57,123],[-72,298],[73,298],[56,123],[73,214],[104,202],[77,30],[21,8]],shade);
     path([[-19,9],[-45,45],[-12,93],[1,117],[0,50]],'#fff7da64');
     path([[19,9],[45,45],[12,93],[1,117],[1,50]],'#3e1c193b');
     rect(-2,61,3,236,'#33221691');
     for(let v=129;v<287;v+=37)ellipse(7,v,3,4,'#dbb578');
     path([[-49,183],[-17,196]],'#34272083',5);path([[49,183],[17,196]],'#34272083',5);
     c.restore()
    };
    coat(430,113,.88,'#533826');coat(545,114,1,'#b89f75');coat(712,114,1.13,'#893f31');coat(908,113,1.09,'#304256');
    for(const x of [222,638,917]){glow(x,58,146,'#fff5c6e3');ellipse(x,39,27,6,'#fff8d8')}
    for(let i=0;i<4;i++)rect(402+i*2,462-14*i,123,13,['#c4986b','#ebe2cd','#644235','#eecaa8'][i]);
    rect(0,0,465,h,grad(0,0,463,0,'#18231feb','#4b5351ea','#334048aa','#29434000'))
   }else if(cafe){
    // Wine on the wall at one end of the dining room. No repeat over the doors.
    if(kind!=='dining doors'){
     const start=kind==='dining left'?2:695;
     rect(start,73,320,368,'#251a15');
     for(let r=0;r<4;r++){
      const y=158+r*86;
      rect(start,y,320,7,'#945e34');rect(start,y,320,2,'#d5a269');
      for(let i=0;i<10;i++){
       if(rnd()<.22)continue;
       const x=start+18+i*31,t=['#2b3521','#442b20','#693027'][i%3];
       rect(x-4,y-62,8,21,t);rect(x-10,y-45,20,45,t);
       rect(x-10,y-31,20,18,'#deb886');rect(x-7,y-43,3,37,'#f9e8c247')
      }
     }
    }
    for(let i of [128,480,782]){
     const x=i+(kind==='dining left'?70:0);
     for(const dx of [-110,63]){
      rect(x+dx,325,6,147,'#281d14');rect(x+dx+47,325,6,147,'#281d14');rect(x+dx,333,49,18,'#492c1c')
     }
     rect(x-8,399,16,98,'#32271d');ellipse(x,402,132,20,'#936940');
     ellipse(x,397,132,17,'#fae5c4');rect(x-4,368,9,28,'#8f5229');
     glow(x,368,30);ellipse(x,366,4,7,'#fff7cd');
    }
    pendant(231,228,1.13);pendant(529,187,.92);pendant(837,225,1.15);
    rect(0,0,w,h,'#261e1d6e')
   }else if(lobby){
    rect(125,375,682,112,'#4e291a');rect(117,368,700,17,'#bd9863');
    for(let x=143;x<761;x+=131){rect(x,409,112,64,'#321e1a');rect(x+6,415,100,52,'#633826')}
    for(let x of [245,708]){
     rect(x,315,6,51,'#a57b41');glow(x,291,116);
     path([[x-32,314],[x-19,268],[x+21,268],[x+34,314]],'#ffdda2')
    }
    rect(405,324,108,46,'#261d18');
    rect(510,0,4,122,'#583c1b');
    for(let j=-4;j<=4;j++){
     const u=512+j*31,v=97+31*cos(j*.37);
     path([[512,118],[u,156],[u,v]],'#b08c4e',4);glow(u,v,31);ellipse(u,v,5,11,'#fffada')
    }
    rect(0,0,w,h,'#221b1d66')
   }else{
    // Case facing the garden, with a recessed shelf of stacked bags.
    rect(0,0,w,h,grad(0,0,0,h,'#745c43','#decfb1','#917d5a'));
    for(let x=22;x<1004;x+=243){
     rect(x,0,13,h,'#614931');glow(x+123,57,163,'#fff4d8ec');
     for(let j=0;j<2;j++){
      let y=92+j*239;
      rect(x+12,y+149,232,13,'#ffefd2');rect(x+12,y+162,232,8,'#614633');
      const a=x+35+45*rnd(),shade=['#a0794f','#804530','#344235','#636150'][Math.floor(rnd()*4)];
      c.strokeStyle=shade;c.lineWidth=8;c.beginPath();c.arc(a+57,y+64,38,PI,2*PI);c.stroke();
      path([[a,y+57],[a+115,y+57],[a+132,y+147],[a-17,y+147]],shade);
      rect(a+43,y+81,29,13,'#c89f5e')
     }
    }
   }
   // Soft reflected window lights and a fine highlight along the top.
   rect(0,0,w,h,grad(0,0,0,h,'#1822238e','#a4bac12b','#29343242','#1e1b1c82'));
   for(let x of [88,121,854])path([[x,0],[x+42,0],[x-86,h],[x-128,h]],'#fffdf90d');
   rect(0,0,w,19,'#1517178d')
  })
 }
 const lobby=room('lobby'),dining=room('dining doors');
 function through(key,u,v){return {key,coords:[u,0,v,0,v,1,u,1]}}
 // Layer recess, patterned back wall, glazing, joinery and projecting sill.
 function grid(x,y,w,h,z,n,m,c=cream,back='glazing',t=.047){
  if(typeof back==='string')wall(x,y,z,w,h,0xfff5de,back);
  else quad(xyz(x-w*.5,y,z),xyz(x+w*.5,y,z),xyz(x+w*.5,y+h,z),xyz(x-w*.5,y+h,z),0xfff5ed,back.key,1,1,1,back.coords);
  wall(x,y,z+.071,w,h,0xffffff,'Inn glass');
  for(let i=0;i<=n;i++)box(x+w*(i/n-.5),y-.027,z+.1,i===0||i===n?t*2:t,h+.054,.083,c);
  for(let i=0;i<=m;i++)box(x,y+h*i/m-t/2,z+.1,w,i===0||i===m?t*1.62:t,.081,c);
  box(x,y-.109,z+.105,w+.217,.103,.235,c)
 }
 function screen(x,y,w,h,z,n){
  box(x,y,z,w,h,.084,cream);
  wall(x,y+.063,z+.052,w-.135,h-.127,0x756f63);
  for(let j=1;j<=n;j++)box(x,y+.06+(h-.15)*j/n,z+.084,w-.107,.028,.064,cream);
  for(const a of [-.152,.152])box(x+a*w,y+.042,z+.119,.042,h-.095,.037,cream)
 }
 function door(x,w,z,c,hotel=false){
  box(x,.167,z,w+.224,2.428,.145,cream);
  for(const i of [-1,1]){
   const u=x+i*w/4;
   box(u,.182,z+.096,w/2-.008,2.324,.078,c);
   box(u,.266,z+.149,w/2-.185,.583,.043,0x402921);
   box(u,.304,z+.172,w/2-.26,.503,.035,c);
   const index=(x<0?0:2)+(i<0?0:1);
   grid(u,.999,w/2-.179,1.402,z+.149,hotel?1:2,2,c,hotel?through(lobby,index*.25+.004,index*.25+.246):'display',.026);
   if(hotel){
    // Mortise escutcheons, edges of the recessed panels and kickplates.
    box(u,.2,z+.148,w/2-.082,.053,.024,0xb88d52,'brass');
    for(const d of [-1,1]){
     box(u+d*(w/4-.105),.277,z+.178,.014,.568,.015,0x995743);
     box(u,.559+d*.279,z+.186,w/2-.192,.014,.017,0x904a34)
    }
    box(u,2.398,z+.222,w/2-.087,.038,.041,0x8e513d)
   }
   const k=x+i*.087;
   box(k,.982,z+.19,.094,.416,.056,brass,'brass');
   for(const v of [1.043,1.336])box(k,v,z+.266,.034,.028,.148,brass,'brass');
   pole(k,1.048,z+.333,.023,.315,brass,.022,10);
   if(hotel){
    for(const y of [1.054,1.347]){
     pole(k,y-.017,z+.333,.035,.034,brass,.035,14);
     disk(k,y,z+.314,.048,.048,0xd9a753)
    }
    disk(k,.969,z+.266,.024,.024,0xe5ba62);
    disk(k,.969,z+.269,.01,.009,0x482e23)
   }
  }
  box(x,.156,z+.182,w+.204,.04,.286,ash)
 }
 function plaque(x,y,z,w,h,str){
  box(x,y,z,w,h,.081,iron);
  box(x,y+.026,z+.047,w-.052,h-.052,.018,brass);
  const label=canvas('Inn plaque '+str+' '+w,Math.min(1024,Math.round(341*w/h)),341,(ctx,W,H)=>{
   const {rect,grad,ellipse}=painted(ctx);
   rect(0,0,W,H,grad(0,0,W,H,'#1c1814','#5a4330','#201714'));
   for(const u of [11,W-11])for(const v of [11,H-11])ellipse(u,v,4,4,'#e5bc76');
   ctx.fillStyle='#e6c189';ctx.textAlign='center';ctx.textBaseline='middle';
   const lines=w/h<1?str.split(' '):[str];
   const size=Math.min(H*.49,W*1.37/Math.max(...lines.map(t=>t.length)));
   ctx.font='500 '+size+'px Georgia';
   for(let j=0;j<lines.length;j++)ctx.fillText(lines[j],W/2,H*.52+(j-(lines.length-1)*.5)*size*1.36,W*.89);
   if(H>size*2.52)for(const v of [-1,1])rect(W*.273,H*.5+v*H*.31,W*.454,2,'#bc9d66')
  });
  pic(label,x,y+.039,w-.081,h-.08,z+.064)
 }
 function rafter(x1,y1,x2,y2,z,width,d,c){
  const norm=Math.hypot(y2-y1,x2-x1),u=(y1-y2)*width/norm/2,v=(x2-x1)*width/norm/2;
  const ring=q=>[xyz(x1-u,y1-v,q),xyz(x2-u,y2-v,q),xyz(x2+u,y2+v,q),xyz(x1+u,y1+v,q)];
  const a=ring(z),b=ring(z+d);
  quad(...b,c);for(let i=0;i<4;i++)quad(a[i],a[(i+1)%4],b[(i+1)%4],b[i],c)
 }
 function segment(x,y,r,rise,z,trim,c,slats=false,fan=false){
  for(let j=0;j<30;j++){
   const a=j*PI/30,b=(j+1)*PI/30;
   const X=x+r*cos(a),Y=y+rise*sin(a),A=x+r*cos(b),B=y+rise*sin(b);
   quad(xyz(X,y,z),xyz(X,Y,z),xyz(A,B,z),xyz(A,y,z),slats?0x242225:0x495357,'lite');
   rafter(X,Y,A,B,z,trim,.092,c)
  }
  if(slats)for(let j=1;j<=15;j++){
   const t=j/16;
   box(x,y+rise*t,z+.037,2*r*Math.sqrt(1-t*t),.056,.089,0x68615c)
  }
  else if(!fan)for(let j=-2;j<=2;j++)box(x+r*j/3,y,z+.036,.03,rise*Math.sqrt(1-j*j/9),.062,c)
 }
 // B1561–B1572. Hotel double door under the west gallery, between
 // full-height painted panels with fieldstone frieze, grille and fire inlet.
 at(-71.9,-106.4,PI/2);
 box(0,0,-1.012,11.85,4.094,2.03,0xffffff,brick,2.56);
 solids.push([-73.92,-112.38,-71.9,-100.44]);
 for(let i of [-1,1]){
  const x=3.527*i;
  box(x,.153,.035,3.357,3.61,.108,cream);
  wall(x,3.134,.1,3.338,.427,0xffffff,rock,1.02,.13);
  grid(x,.994,3.066,1.489,.108,6,3,cream,room(i>0?'apparel':'garden'),.035);
  box(x,2.515,.175,3.283,.095,.239,cream);
  box(x,2.609,.186,3.299,.043,.264,0xf5ecdc);
  for(const j of [-1,1])box(x+j*1.58,.884,.176,.073,1.662,.142,cream);
  if(i<0)screen(x,.179,3.352,.725,.203,12);
  else{
   for(let j=-2;j<=2;j++)box(x+j*.621,.243,.116,.051,.618,.048,cream);
   for(let j=0;j<2;j++)box(x,.225+j*.636,.117,3.19,.049,.048,cream);
   disk(x-.294,.511,.201,.151,.151,0x4d3931);
   disk(x-.294,.511,.212,.119,.119,0x902f1e);
   box(x-.295,.484,.231,.273,.063,.072,0xa64623)
  }
  box(i*1.565,.152,.087,.528,3.637,.177,0xffffff,brick,2.56)
 }
 // Deep red divided lights, paired brass pulls and removable holiday wreaths.
 function disk(x,y,z,r,h,c){
  for(let j=0;j<36;j++){
   const p=k=>xyz(x+cos(k*PI/18)*r,y+sin(k*PI/18)*h,z),o=xyz(x,y,z);
   quad(o,p(j),p(j+1),o,c)
  }
 }
 const wreath=lit('evergreen',640,640,(c,w,h)=>{
  c.translate(w/2,h/2);
  const {ellipse,path,grad,glow}=painted(c);
  for(let ring=0;ring<3;ring++){
   c.beginPath();c.arc(0,0,218+ring*13,0,PI*2);c.strokeStyle='#24351f';c.lineWidth=32;c.stroke()
  }
  for(let j=0;j<230;j++){
   c.save();c.rotate(j*2.399);
   c.translate(189+rnd()*68,0);c.rotate((rnd()-.51)*.78);
   const t=54+rnd()*39;
   path([[0,0],[0,t]],'#65472a',1.8);
   for(let i=0;i<23;i++){
    const color=['#1e492d','#315d3b','#779059','#56682e','#2e6038','#87a163','#496b42'][Math.floor(rnd()*7)];
    const y=i*t/23,s=i%2?-1:1,d=17*(1-i/24)+7;
    path([[0,y],[s*d*.73,y+10],[s*d,y+34],[s*d*.32,y+17]],color)
   }
   c.restore()
  }
  for(let j=0;j<55;j++){
   const a=j*2.399,r=193+rnd()*58,x=r*cos(a),y=r*sin(a);
   if(j%2===0){
    ellipse(x,y,11,11,'#9e631a');ellipse(x-1,y-2,9,9,'#efbc4d');ellipse(x-3,y-5,4,4,'#fff1bd');glow(x,y,15)
   }else{
    for(let i of [-1,0,1]){
     const u=x+i*10,v=y+9*cos(i*PI);
     ellipse(u,v,8,8,'#811526');ellipse(u-1,v-2,6,6,'#c3312d');ellipse(u-2,v-4,2,2,'#fda979')
    }
   }
  }
  for(let d of [-1,1]){
   c.save();c.scale(d,1);c.translate(0,-219);
   path([[0,0],[20,39],[39,126],[53,105],[84,117],[46,21]],grad(0,0,67,19,'#641123','#ba212a','#7b1018'));
   path([[0,3],[62,-43],[99,-34],[96,10],[68,38],[27,19]],grad(0,-38,0,34,'#e04538','#ab1522','#6e1324'));
   path([[11,7],[62,-26],[86,-26],[57,-15]],'#f6785444');
   c.restore()
  }
  ellipse(0,-218,22,24,'#a61d29');ellipse(-4,-222,12,16,'#bb2925')
 },true);
 for(const side of [-1,1]){
  const center=.601*side;
  door(center,1.203,.027,0x642e27,true);
  // A two-layer fir garland sits proud of the glass and surrounds an open centre.
  wall(center,1.453,.369,.708,.708,0x828a67,wreath);
  wall(center,1.443,.406,.731,.731,0xffffff,wreath);
  for(let j=0;j<52;j++){
   const a=2*PI*j/52,r=.238+rnd()*.033;
   const pt=(r,t,z)=>xyz(center+r*cos(t),1.809+r*sin(t),z);
   const tr=pt(r-.02,a,.393);
   quad(tr,pt(r+.024,a+.063,.419),pt(r+.063,a+.13,.431),pt(r-.017,a+.101,.426),[0x426035,0x2c4328,0x557046][j%3]);
   if(j%5===1){
    const x=center+r*cos(a),y=1.809+r*sin(a);
    disk(x,y,.441,.011,.011,0xe7b558);
    disk(x-.003,y+.004,.444,.004,.004,0xffeccc)
   }
  }
 }
 box(0,2.581,.068,2.58,1.18,.145,cream);
 box(0,2.636,.251,3.688,.569,.11,0x231e18);
 box(0,2.658,.309,3.653,.528,.026,brass);
 title('N A S S A U   I N N',0,2.678,.332,3.613,.491,'#171716','#d6b876',500,'Georgia');
 plaque(1.412,1.568,.226,.405,.266,'NASSAU INN');
 plaque(1.41,1.232,.226,.401,.246,'10');
 box(1.14,1.222,.213,.105,.201,.086,iron);
 box(1.14,1.251,.264,.071,.071,.022,0xeee0bb,'Inn glow');
 floor(0,.161,.831,2.942,1.482,0x222120);
 shadow(0,.167,.336,4.64,.77);
 // Opposite the hotel. R1563–1568 establish the flanking bays.
 // Door, pilasters and lettering are from the June 2026 panorama.
 at(-56.7,-106.4,-PI/2);
 function decal(str,x,y,z,w,h,ink='#fff7df'){
  const key=canvas('Teresa letters '+str,Math.round(128*w/h),128,(c,W,H)=>{
   c.fillStyle=ink;c.font='600 88px Georgia';c.textBaseline='middle';c.textAlign='center';c.fillText(str,W/2,H*.534,W*.968)
  },'leaf');
  wall(x,y,z,w,h,0xffffff,key)
 }
 box(0,.153,-.41,2.91,3.593,.154,cream);
 box(0,.126,-.096,2.989,.045,.859,ash);
 for(let i of [-1,1]){
  const x=3.52*i;
  box(x,.14,.039,4.127,3.729,.096,0xffffff,brick,2.56);
  box(x,.69,.151,3.58,1.996,.205,cream);
  grid(x,.826,3.318,1.721,.278,4,3,cream,room(i<0?'dining left':'dining right'),.048);
  box(x,2.612,.185,3.779,.241,.383,cream);
  box(x,2.852,.201,3.829,.071,.498,0xded8c7);
  box(x,2.918,.212,3.88,.094,.529,cream);
  const captions=i<0?['INSALATA','PIZZETTE','PASTA','TERESA CAFFÈ']:['TERESA CAFFÈ','VINO','PASTA','PIZZETTE'];
  captions.forEach((s,j)=>decal(s,x+(j-1.5)*.8295,1.605,.371,.72,.165));
  const u=i*.44;
  box(u,.163,-.236,.875,2.361,.153,cream);
  grid(u,.438,.736,1.982,-.151,3,4,cream,through(dining,i<0?.243:.505,i<0?.495:.757),.035);
  box(i*.098,1.083,-.024,.063,.328,.093,brass,'brass');
  for(const v of [1.09,1.38])box(i*.098,v,.051,.041,.023,.109,brass,'brass');
  pole(i*.098,1.085,.106,.018,.312,brass,.018,9);
  grid(i*1.087,.566,.29,1.81,-.194,1,4,cream,through(dining,i<0?.102:.779,i<0?.221:.898),.04);
  box(i*1.387,.145,-.042,.243,2.41,.661,cream);
  for(let k=-2;k<=2;k++)box(i*1.387+.04*k,.456,.284,.019,1.854,.034,0xd0cabb);
  box(i*1.387,.156,-.035,.309,.324,.763,cream);
  box(i*1.387,2.348,-.061,.33,.153,.786,cream);
  box(i*1.387,2.489,-.036,.413,.091,.89,cream)
 }
 decal('23',1.644,1.606,.11,.222,.22,'#181718');
 box(0,2.508,-.061,2.52,.12,.617,cream);
 segment(0,2.575,1.259,.691,-.239,.082,cream,false,true);
 for(let k=0;k<=6;k++){
  const a=k*PI/6;
  rafter(0,2.568,1.26*cos(a),2.575+.697*sin(a),-.163,.041,.068,cream)
 }
 for(let j=0;j<36;j++){
  const h=t=>[1.374*cos(t*PI/36),2.574+.811*sin(t*PI/36)];
  rafter(...h(j),...h(j+1),-.31,.267,.592,cream);
  rafter(...h(j),...h(j+1),.284,.152,.04,0xe0d9cc)
 }
 floor(0,.179,.374,1.899,.876,0x343030);
 // R1549. Arched black display frames and deep canopy beside Arhaus.
 at(-56.7,-94.08,-PI/2);
 box(0,.145,.05,12.684,4.173,.119,0xffffff,brick,2.56);
 for(let i of [-1,1]){
  const x=i<0?-2.714:3.91,w=i<0?1.817:3.441;
  grid(x,.622,w,2.255,.144,i<0?3:5,3,iron,'arGlass',.045);
  segment(x,2.894,w*.5+.023,.594,.228,.115,iron);
  box(x,.478,.303,w+.345,.104,.367,0x443b37);
 }
 door(0,1.86,.107,iron);
 for(const i of [-1,1]){grid(1.139*i,.345,.412,2.232,.136,1,3,iron,'glazing');box(i*1.543,.15,.318,.162,3.095,.614,iron)}
 box(0,2.756,.318,3.226,.555,.654,0x3c3b39);box(0,3.306,.318,3.348,.084,.719,iron);
 for(const i of [-1,1])pole(i*.908,2.725,.391,.079,.04,0xffedbf,.071,8);
 lantern(0,3.437);
 // Coral roundel on the south return. Ground cover at the pavement edge.
 function planter(x,z,w,d){
  box(x,.154,z,w-.084,.412,d-.052,0xf5f2e5);
  box(x,.175,z,w-.033,.056,d,ash);
  box(x,.546,z,w,.093,d,cream);
  box(x,.63,z,w-.074,.018,d-.068,0x5b4b3c);
  for(let j=0;j<w*8;j++){
   const u=x+(rnd()-.5)*(w-.151),v=z+(rnd()-.5)*d*.68;
   for(let k=0;k<8;k++){
    const a=k*2.371+u,r=.147+.119*rnd(),xs=r*cos(a),zs=r*sin(a),Y=.732+rnd()*.348;
    quad(xyz(u,.613,v),xyz(u+xs-zs*.29,Y-.097,v+zs+xs*.29),xyz(u+xs*1.36,Y,v+zs*1.36),xyz(u+xs+zs*.29,Y-.097,v+zs-xs*.29),[0x78934a,0x506938,0x85994d,0x486933][k%4]);
    if(k%3===0)box(u+xs,Y-.041,v+zs,.042,.04,.042,k===6?0xe8ae91:0xfff2e6)
   }
  }
 }
 at(-56.7,-99.058,-PI/2);
 box(0,.147,.313,2.296,3.963,.593,0xffffff,brick,2.56);
 const coral=canvas('Teresa coral roundel',640,640,(c,w,h)=>{
  for(const [rad,col] of [[311,'#913e35'],[299,'#e27762'],[276,'#fdf2d6'],[271,'#e57463']]){
   c.fillStyle=col;c.beginPath();c.arc(320,320,rad,0,2*PI);c.fill()
  }
  c.fillStyle='#fff3dd';c.font='bold 87px Georgia';c.textAlign='center';
  c.fillText("TERESA’S",320,349,512);
  for(const n of [232,421]){c.fillRect(246,n,148,5);c.beginPath();c.arc(319,n,10,0,PI*2);c.fill()}
 },'leaf');
 disk(0,2.187,.638,.797,.797,iron);
 wall(0,1.36,.647,1.654,1.654,0xffffff,coral);
 planter(0,.917,2.239,.45);
 at(-56.7,-96.694,-PI/2);planter(0,.652,2.263,.426);
 // B1530–B1559. The old post office has a dark glass pavilion with a
 // recessed stair landing beyond it. Keep the garden stair inside its site.
 at(-71.9,-84.94,PI/2);
 box(0,.14,.048,19.851,7.373,.128,0xfff9f5,brick,2.56);
 box(0,.14,.129,19.951,1.18,.214,0xaba699,'masonry',1.644);
 for(let x of [3.56,5.78,8.37]){
  if(x===5.78){
   box(x,1.181,.197,1.53,2.879,.101,cream);
   box(x,1.243,.269,1.218,2.692,.089,0xdfdace);
   for(let i=0;i<5;i++)box(x+.226*(i-2),1.315,.323,.185,2.528,.031,cream);
   box(x+.449,2.229,.374,.074,.241,.074,brass,'brass')
  }else grid(x,1.886,1.447,2.19,.198,4,5,cream,'window',.028)
 }
 for(let i=0;i<7;i++)box(5.78,.148,.54+.235*i,2.586,1.081-.155*i,.236,0xaaa395,'masonry',1.63);
 box(5.78,.148,.228,2.63,1.081,.393,ash);
 for(const x of [4.555,7.005]){
  for(let j=0;j<7;j++)pole(x,1.147-.155*j,.56+.235*j,.025,1.018,iron);
  const hand=(y,z)=>xyz(x,y,z);
  quad(hand(2.115,.535),hand(1.193,1.984),hand(1.253,1.984),hand(2.175,.535),iron)
 }
 solids.push([-71.92,-91.994,-69.807,-89.42]);
 const C=-3.56;
 box(C,.147,.337,12.428,.508,.693,0x514e4c);
 for(let i=-4;i<=4;i++){
  const x=C+i*1.37;
  wall(x,.641,.164,1.374,3.916,0xd4c5ae,i%2?'arGlass':'arShop');
  wall(x,.642,.609,1.369,3.914,0xdadfe2,'Inn glass');
  box(x-.686,.631,.548,.057,3.921,.21,iron);
  box(x,3.467,.558,1.37,.056,.187,iron)
 }
 box(C+6.164,.652,.547,.056,3.949,.214,iron);
 box(C,4.543,.384,12.552,.156,.867,iron);
 box(C,4.711,.38,12.697,.078,.946,0x55504c);
 door(C-3.42,1.689,.654,iron);
 plaque(C-3.42,3.029,.731,3.425,.471,'T R I U M P H');
 lantern(C-4.695,2.984);lantern(C-2.144,2.984);
 solids.push([-71.9,-87.68,-71.193,-75.165]);
 directory.push({name:'Triumph Brewing Company',x:-71.12,z:-77.96,nx:1,nz:0,width:12.46});
 at(-71.91,-97.674,PI/2);
 box(0,0,-5.71,5.573,1.624,3.51,0x968879,rock,3);
 for(let i=0;i<11;i++){
  box(0,0,-.129-i*.361,2.168,.264+.133*i,.374,0xcec2b0,'masonry',1.67);
  box(0,.237+.133*i,-.121-i*.361,2.201,.046,.395,ash)
 }
 for(const a of [-1,1]){
  const x=a*1.066;
  for(let j=0;j<=4;j++)pole(x,.227+.331*j,-.147-.881*j,.028,1.044,iron);
  for(const side of [-1,1]){
   const h=(v,z)=>xyz(x+.02*side,v,z);
   quad(h(1.215,-.11),h(2.537,-3.711),h(2.609,-3.711),h(1.287,-.11),iron)
  }
  box(a*1.972,.003,-2.31,1.756,.359,4.968,0x726153);
  for(let j=0;j<10;j++){
   // Plant takes world positions. Transform from the stairs before placing the beds.
   const [u,,v]=xyz(a*1.841,0,-.186-.436*j);
   plant(u,v,.417+j*.143,.793,0x6d8047,9)
  }
 }
 at();box(-80.742,.04,-97.661,6.893,3.945,5.764,0x856e58,rock,3.76);
 for(let j=0;j<9;j++)plant(-77.442,-99.89+j*.634,2.069+rnd(),1.79,0x839555,11);
 // B1569, B1576 and B1581, read with the June 2026 broadside at
 // 28 Palmer Square East. One bowed bay on each side of the porch.
 // Keep the western arcade and its hotel finder entrance independent.
 at(-72.9,-122.196,PI/2);
 // Mix full- and half-height stones in the long fieldstone wall. Use
 // a separate seed so this pass cannot change neighboring windows.
 const courses=canvas('Inn west fieldstone',1024,1024,(c,w,h)=>{
  const {rect,path}=painted(c);
  let seed=2041;
  const sample=()=>((seed=seed*16807%2147483647)/2147483647);
  const colors=['#856957','#877766','#816356','#64544b','#ac9076','#766858','#9b7759','#786561','#b2a38b'];
  rect(0,0,w,h,'#e4d2b7');
  for(let j=0;j<21;j++){
   const row=h/21,n=7+Math.floor(sample()*5);
   let a=2;
   for(let i=1;i<=n;i++){
    const b=i===n?w-2:(i+.55*(sample()-.5))*w/n;
    const split=sample()<.25?2:1;
    for(let k=0;k<split;k++){
     const y=(j+k/split)*row+2,r=y+row/split-4,t=3+sample()*6;
     path([[a,y+t],[a+t,y],[b-2*t,y+2],[b,y+t],[b-3,r-t],[b-t,r],[a+t,r-1],[a+2,r-t]],
      colors[Math.floor(colors.length*sample())]);
     path([[a+t,r-2],[b-t,r-1],[b-4,r-t]],'#4f372a58',3)
    }
    a=b+4
   }
  }
  for(let i=0;i<54000;i++)rect(sample()*w,sample()*h,2+sample()*6,2,i%2?'#fffbe82b':'#311f151b')
 });
 box(.386,.126,.068,20.322,4.153,.185,0xffffff,courses,4.153);
 box(.386,4.24,.145,20.333,.254,.372,ash);
 wall(.386,4.489,.017,20.32,2.143,0xfff5df,brick,7.938,.838);
 for(let j=-2;j<=2;j++){
  const x=j*3.769;
  bay(x,4.917,1.113,1.548,false,4);box(x,4.842,.136,1.36,.098,.281,cream);
  if(j===2)for(let i=1;i<16;i++)wall(x,4.956+i*.096,.157,1.107,.032,cream)
 }
 const service=-7.122,u=-1.581,v=5.407;
 // The narrow twelve-light door has a shallow segmental stone head.
 box(service,.151,.227,1.246,.081,.423,ash);
 box(service,.227,.213,1.131,2.132,.103,cream);
 grid(service,1.456,.795,.795,.277,4,3,cream,'glazing',.032);
 for(let s of [-1,1])for(let [y,h] of [[.46,.331],[1.014,.173]]){
  const x=service+s*.225;
  box(x,y,.273,.33,h,.031,0xb7ad99);
  box(x,y+.016,.288,.30,h-.028,.025,0xf8f4e9)
 }
 pole(service-.467,1.013,.349,.024,.211,iron,.023,8);
 for(const y of [1.018,1.208])box(service-.467,y,.306,.053,.036,.099,iron);
 const voussoir=(i,t,d)=>xyz(service+i*(.57+.127*t),2.36+.084*(1-i*i)+.241*t,d);
 for(let j=0;j<7;j++){
  const a=-1+j*2/7,b=-1+(j+1)*2/7;
  quad(voussoir(a,1,.265),voussoir(b,1,.265),xyz(service+b*.57,2.343,.265),xyz(service+a*.57,2.343,.265),0xd8d1bf);
  quad(voussoir(a+.009,0,.283),voussoir(b-.009,0,.283),voussoir(b-.009,1,.283),voussoir(a+.009,1,.283),j%2?0x675142:0x59493e)
 }
 // Four three-light sashes form a shallow bow. Follow that curve at
 // the sill, the two horizontal rails and the stepped cornice.
 for(const s of [-1,1]){
  const x=u+s*2.775;
  const depth=i=>.645-.049*i*i;
  for(let j=-2;j<2;j++){
   const p=(i,y,d)=>xyz(x+i*.521,y,depth(i)+d);
   const face=(y,h,d,c,k,uv)=>quad(p(j,y,d),p(j+1,y,d),p(j+1,y+h,d),p(j,y+h,d),c,k,1,1,1,uv);
   const slice=through(s<0?lobby:dining,.25*(j+2),.25*(j+3));
   face(.834,1.864,-.083,0x8d7f70,slice.key,slice.coords);
   face(.834,1.864,-.046,0xffffff,'Inn glass');
   for(const [y,h,d] of [[.732,.106,.099],[1.419,.037,.024],[2.062,.037,.024],[2.686,.175,.067],[2.854,.072,.123],[2.922,.038,.174]]){
    face(y,h,d,cream);
    const back=i=>(h>.06||d>.1) ? .152-depth(i) : -.117;
    for(const a of [y,y+h])quad(p(j,a,d),p(j+1,a,d),p(j+1,a,back(j+1)),p(j,a,back(j)),cream);
    for(const i of [j,j+1])if(Math.abs(i)===2){
     quad(p(i,y,d),p(i,y+h,d),p(i,y+h,back(i)),p(i,y,back(i)),cream)
    }
   }
  }
  for(let i=-2;i<=2;i++)box(x+i*.521,.817,depth(i)-.033,Math.abs(i)===2?.099:.048,1.899,.139,cream);
  for(const side of [-1,1]){
   box(x+side*1.044,.736,.306,.103,2.205,.326,cream);
   box(x+side*.455,.491,.357,.103,.239,.377,cream);
   box(x+side*.455,.629,.481,.132,.114,.354,cream)
  }
  if(s>0){
   for(const side of [-1,1]){
    disk(x+side*.247,.417,.217,.14,.14,0x675345);
    disk(x+side*.247,.417,.226,.116,.116,0x2e4041)
   }
  }else{
   // Low frame under the south bay. The two iron covers beyond it
   // are flush with the pavement leading from the brick pier.
   box(x,.396,.749,1.834,.033,.042,iron);
   for(const side of [-1,1]){
    box(x+side*.898,.151,.749,.041,.253,.047,iron);
    box(x+side*.898,.149,1.013,.045,.022,.542,iron)
   }
   box(x,.148,1.261,1.834,.019,.042,iron);
   const grille=canvas('Inn sidewalk grilles',128,128,c=>{
    const {rect}=painted(c);
    rect(0,0,128,128,'#343635');
    for(let i=0;i<128;i+=8){
     rect(i,0,2,128,'#a2a29a');rect(0,i,128,2,'#969895')
    }
   });
   for(const z of [2.094,3.549])floor(x-.423,.154,z,1.497,1.319,0xffffff,grille,2,2)
  }
 }
 // Three stone treads. The door is set back behind two square posts
 // and a curved soffit, visible from beside the exhibition case.
 for(let j=0;j<3;j++){
  const y=.147+.152*j,front=1.237-.249*j,w=2.336-.208*j;
  box(u,y,front/2,w,.124,front,0x665a50);
  box(u,y+.124,front/2,w+.047,.028,front+.048,ash)
 }
 box(u,.602,.193,1.396,2.657,.077,0xece5d9);
 grid(u,1.628,.784,.826,.257,4,4,cream,'glazing',.03);
 segment(u,2.538,.401,.375,.288,.052,cream,false,true);
 for(let j=1;j<6;j++)rafter(u,2.538,u+.396*cos(j*PI/6),2.538+.372*sin(j*PI/6),.317,.027,.034,cream);
 for(let j=0;j<12;j++){
  const p=i=>[u+.198*cos(i*PI/12),2.538+.187*sin(i*PI/12)];
  rafter(...p(j),...p(j+1),.345,.022,.018,cream)
 }
 const eave=x=>3.665-Math.abs(x-u)*.577;
 for(const s of [-1,1]){
  const x=u+s*.228,p=u+s*.815;
  box(x,.803,.251,.317,.615,.045,0xb0a796);
  box(x,.827,.273,.275,.581,.029,cream);
  box(p,.449,.538,.282,2.671,.773,0xf5edde);
  box(p,.589,.581,.296,1.967,.675,cream);
  box(p,.681,.923,.192,1.831,.029,0xe8e1d6);
  box(p,.693,.941,.154,1.806,.02,cream);
  box(p,2.612,.589,.288,.444,.862,0xefe8d8);
  for(const [y,h,w] of [[.447,.122,.314],[2.565,.049,.339],[2.611,.141,.302],[3.022,.064,.375]]){
   box(p,y,.548,w,h,.824,cream)
  }
  rafter(u+s*1.093,3.045,u,3.681,.154,.116,.924,cream);
  rafter(u+s*1.157,3.097,u,3.772,.144,.037,.991,0xfbf9ef);
  const a=p-s*.144,b=p+s*.158;
  quad(xyz(a,3.026,1.021),xyz(b,3.026,1.021),xyz(b,eave(b),1.021),xyz(a,eave(a),1.021),cream);
  for(const t of [a,b])quad(xyz(t,3.026,.154),xyz(t,3.026,1.021),xyz(t,eave(t),1.021),xyz(t,eave(t),.154),cream)
 }
 for(let j=0;j<24;j++){
  const edge=i=>[u+.671*cos(i*PI/24),2.628+.569*sin(i*PI/24)];
  const a=edge(j),b=edge(j+1);
  quad(xyz(...a,.173),xyz(...a,1.021),xyz(...b,1.021),xyz(...b,.173),0xf0ebdc);
  quad(xyz(...a,1.021),xyz(...b,1.021),xyz(b[0],eave(b[0]),1.021),xyz(a[0],eave(a[0]),1.021),cream);
  rafter(...a,...b,1.023,.043,.028,cream)
 }
 pole(u,3.152,.774,.082,.076,iron,.096,12);
 pole(u,3.131,.774,.065,.023,0xffdf9d,.066,12);
 // B1581 and the view south from 27 Palmer Square East put a single
 // shallow, divided case immediately beyond the lantern. The wall
 // illustration and short chalkboard labels are scenery.
 const board=canvas('Inn courtyard directory',1040,592,(c,w,h)=>{
  const {rect,ellipse,path,grad,glow}=painted(c);
  rect(0,0,w,h,grad(0,0,0,h,'#624933','#ead6b0','#c6a47b','#946e4e'));
  rect(0,0,263,h,'#272927');
  c.fillStyle='#eee8d1';c.textAlign='center';
  for(const [str,y,size] of [['VISIT',91,29],['YANKEE',162,45],['DOODLE',213,45],['TAP ROOM',267,44],
    ['MENUS',378,35],['&',421,28],['RESERVATIONS',468,31]]){
   c.font='italic '+size+'px Georgia';c.fillText(str,124,y,176)
  }
  for(const y of [39,312,534]){
   rect(45,y,158,2,'#e6d7b7');
   for(const x of [38,211])ellipse(x,y,5,5,'#e6d7b7')
  }
  c.font='bold 42px Georgia';c.fillStyle='#e6c58d';c.fillText('Yankee Doodle Tap Room',653,68,716);
  // Warm dining room, crossed ceiling beams and a fireplace.
  rect(282,106,757,166,'#ecd8ad');rect(282,287,757,117,'#b28760');
  for(let j=-2;j<=2;j++){
   const x=652+j*204,t=652+j*88;
   path([[x-22,105],[x+22,105],[t+9,276],[t-9,276]],'#564032')
  }
  for(const y of [112,192,260])rect(280,y,760,16,'#503e32');
  for(const x of [364,482,804,925]){
   rect(x-41,297,84,67,'#634836');rect(x-36,302,74,57,'#e2cea8');
   rect(x-29,309,60,43,'#897360')
  }
  for(const x of [412,546,680]){
   rect(x-14,452,28,96,'#503228');ellipse(x,452,72,22,'#795036');ellipse(x,446,74,19,'#c18d59');
   ellipse(x+13,445,21,6,'#e4d9c5')
  }
  rect(787,398,229,121,'#725641');rect(817,417,174,101,'#3e3026');rect(773,389,256,17,'#554031');
  glow(903,485,116);ellipse(903,488,44,17,'#e49841');
  rect(612,109,4,134,'#513828');
  for(let i=-2;i<=2;i++){
   const x=614+42*i,y=262-5*i*i;
   path([[614,252],[x,y],[x,y-16]],'#705333',7);glow(x,y-21,46);ellipse(x,y-21,7,13,'#fff4be')
  }
 });
 const caseWidth=4.209;
 grid(v,.919,caseWidth,2.298,.203,1,1,cream,board,.056);
 box(v-1.031,.898,.307,.128,2.375,.115,cream);
 for(const y of [1.781,2.428])disk(v-1.061,y,.372,.022,.023,brass);
 for(const [y,w,d] of [[.806,4.34,.239],[3.251,4.368,.322],[3.341,4.517,.415]]){
  box(v,y,.151+d/2,w,.098,d,cream)
 }
 lantern(v-2.589,2.631);
 // B1590–B1607. Tall white display surrounds. Current tenant not asserted.
 at(-72.9,-138.489,PI/2);
 for(let i of [-1,1]){
  const x=i*3.118;
  box(x,.149,.05,5.22,6.412,.178,cream);
  grid(x,.596,4.614,1.36,.141,8,2,cream,'display',.039);
  grid(x,2.731,4.483,3.365,.144,4,3,iron,'arGlass');
  for(let a of [-1,1])box(x+2.431*a,.16,.186,.37,6.413,.48,cream);
  box(x,6.169,.176,5.213,.403,.491,cream)
 }
 lantern(0,3.94);
 // Open service alley between the gallery and the terraced shop.
 // The service door is on the return. Keep the mapped walk clear
 // between the gallery and the terraced shop (OSM 1328149124).
 at(-51.71,-112.4,PI);
 box(0,0,.105,4.022,4.251,.204,0xffffff,brick,2.56);
 box(0,.148,.216,1.27,2.349,.116,0x594c3c);
 grid(0,1.223,.952,1.097,.279,3,3,0x403b33,'glazing');
 box(.496,1.092,.327,.122,.183,.064,brass,'brass');
 at();floor(-54.75,.147,-114.436,4.36,4.009,0xd3cbbb,'concrete',3,2);
 // B1648 / R1634 and the west-facing side in R1614. Fill the missing
 // middle storey by Playa and the entrance to jaZams. The two high
 // louvered arches in the next bays rise through this storey.
 at(-56.7,-154,-PI/2);
 for(const x of [-13.565,-10.504,-7.411,-4.284,-1.189,1.917,4.941,7.985]){
  box(x,5.274,.048,1.318,1.931,.122,0x9d8266);
  grid(x,5.383,1.041,1.651,.118,3,5,0xece7d7,'lite',.029);
  box(x,5.204,.103,1.424,.113,.332,ash);
  box(x,7.104,.113,1.394,.091,.237,cream)
 }
 box(-1.716,4.413,.126,29.171,.111,.277,ash);
 box(-1.716,4.537,.131,29.171,.034,.312,cream);
 // The June 2026 broadside at 27 Palmer Square East shows two louvered
 // arches between narrow, square-headed displays. R1575 and R1589 show
 // them from the other end before the scaffolding came down.
 at(-56.7,-137.675,-PI/2);
 const toy=U.toys;
 box(0,.139,.061,42.414,4.296,.141,0xfff3da,brick,2.56);
 box(-13.631,4.221,.136,15.19,.207,.319,ash);
 // Carry the tall brick parapet continuously over the first toy store
 // entrance and date stone. A square step in the old plaster showed here.
 // The plaster building's belt course projects .335 m behind this brick.
 box(7.585,.139,.244,27.224,6.853,.202,0xfff0da,brick,2.56);
 box(7.585,.147,.304,27.224,.247,.123,0xe1d5c1,rock,1.82);
 box(7.585,6.934,.214,27.353,.163,.421,ash);
 box(7.585,7.095,.233,27.398,.123,.493,cream);
 box(7.585,7.201,.249,27.425,.047,.562,iron);
 box(21.146,3.507,-1.122,.089,3.477,2.808,0xffefde,brick,2.56);
 for(let i=0;i<27;i++){
  const span=i%2?.457:.672,y=.15+.258*i;
  box(21.187,y,-span/2+.332,.096,.247,span,0xcfccc1,rock,1.91)
 }
 // Quoins continue around the service return past the pier.
 at(-54.703,-116.456);
 box(0,.167,.027,3.995,4.392,.065,0xffe6cf,brick,2.56);
 pole(-1.837,.148,.176,.051,4.569,0xf2e9dc,.054,8);
 for(let h of [.44,2.53,4.271])pole(-1.837,h,.176,.067,.055,ash,.067,8);
 box(1.139,1.554,.096,.373,.439,.048,cream);
 wall(1.139,1.569,.128,.344,.408,0xffffff,canvas('Service fire panel',96,108,c=>{
  c.fillStyle='#bd5041';c.fillRect(0,0,96,108);c.fillStyle='white';c.fillRect(8,9,80,9);
  for(let i=0;i<4;i++)c.fillRect(13,41+i*11,69,4)
 }));
 at(-56.7,-137.675,-PI/2);
 // A stone edge and date oval flank each end. Foliage obscures the
 // last digit at the northern end, so leave that stone unlettered.
 for(let j=0;j<27;j++){
  const w=j%2?.369:.597;
  for(const d of [-1,1])box(7.585+d*(13.61-w/2),.15+.258*j,.284,w,.25,.211,0xe0d7c3,rock,1.82)
 }
 // One illustrated sheet for the shop. R1575 and the June views show
 // low shelves and stacked balls. The merchandise itself is scenery.
 const cases=lit('toy displays',1536,320,c=>{
  const {rect,grad,path,ellipse,glow}=painted(c);
  const colors=['#be5f46','#478a93','#ecb454','#4a659a','#9db285','#ddd4ae','#754f55'];
  rect(0,0,1536,320,grad(0,0,0,320,'#504a42','#e8e0c7','#c5bda5','#595448'));
  for(let i=0;i<12;i++){
   const x=64+i*128;
   ellipse(x,16,10,3,'#fff0cd');glow(x,26,54,'#fff3dd92')
  }
  for(const [x,y,w] of [[12,191,486],[635,196,260]]){
   rect(x,y,w,8,'#6a5441');rect(x+8,y+8,w-16,54,'#a29a82')
  }
  for(let j=0;j<5;j++)for(let i=0;i<36;i++){
   if(j>1&&i<24)continue;
   const x=i*42.667,y=303-j*53,h=21+(i*47+j*31)%29;
   rect(x,y-h,39,h,colors[(i+2*j)%7]);rect(x+3,y-h+3,33,3,'#ffe7ae');
   ellipse(x+19,y-h*.41,8,h*.19,colors[(3*i+j+4)%7]);
   rect(x,y,43,6,'#544538');rect(x,y,43,2,'#d5bd93')
  }
  // A wooden engine and two wagons on the low shelf.
  rect(47,109,141,54,'#4a659a');rect(57,72,25,37,'#564c44');rect(48,65,43,10,'#a25339');
  rect(114,61,66,97,'#be5f46');rect(124,72,46,36,'#e4cca3');rect(105,51,83,11,'#3d5655');
  rect(31,156,445,12,'#604b35');
  for(const x of [208,353]){
   for(let j=0;j<3;j++)rect(x+9+37*j,89+17*(j%2),34,58,colors[(x+j)%7]);
   rect(x,123,129,39,'#478a93');rect(x,123,129,6,'#ebb65b')
  }
  for(const x of [73,153,237,313,382,458]){
   ellipse(x,171,20,20,'#3d3c38');ellipse(x,171,8,8,'#ecb454')
  }
  for(let j=0;j<4;j++)for(let i=0;i<5-j;i++){
   const x=668+(i+.5*j)*48,y=172-j*41;
   ellipse(x,y,24,24,'#f5ede3');
   for(let k=0;k<6;k++){
    const a=k*PI*.4,r=k?18:0;
    ellipse(x+r*sin(a),y+r*cos(a),k?4:7,k?5:7,k===2?'#c04e3e':'#393d46')
   }
  }
  for(let x=50;x<1536;x+=263)path([[x,0],[x+46,0],[x+119,320],[x+84,320]],'#fff6e61a');
  rect(0,0,1536,320,'#242a363d')
 });
 for(const d of [-1,1]){
  const x=7.585+d*10.466;
  disk(x,5.801,.358,.447,.301,ash);
  disk(x,5.801,.366,.418,.276,0xf0e7d6);
  if(d>0)decal('1985',x,5.644,.379,.647,.317,'#473c37');
  grid(x,.663,2.284,2.573,.365,2,1,iron,through(cases,d<0?.668:.834,d<0?.832:.998),.061);
  box(x,3.236,.381,2.665,.192,.296,ash);
  for(const side of [-1,1])box(x+side*1.209,3.016,.381,.242,.223,.296,ash)
 }
 planter(19.817,.721,.919,.654);
 lantern(7.585,3.449);
 for(const d of [-1,1]){
  const x=7.585+d*4.317;
  for(const s of [-1,1])for(let j=0;j<9;j++){
   const w=j%2?.217:.455;
   box(x+s*(2.717+w/2),.157+j*.306,.321,w,.295,.125,0xd9cfbc,rock,1.81)
  }
  grid(x,1.042,5.349,2.318,.365,3,1,iron,through(cases,d<0?.002:.335,d<0?.332:.665),.083);
  segment(x,3.561,2.714,2.203,.376,.122,iron,true);
  box(x,3.327,.429,5.608,.244,.313,iron);
  // Three gooseneck fixtures above the three panes in R1575.
  for(let j=-1;j<=1;j++){
   at(-56.7,-137.675+x+j*1.783,PI);
   const arm=[[.566,3.394],[.708,3.452],[.83,3.717],[.927,3.784],[1.027,3.75],[1.07,3.61]];
   for(let i=1;i<arm.length;i++)rafter(...arm[i-1],...arm[i],-.018,.036,.036,iron);
   pole(1.07,3.509,0,.135,.123,iron,.047);
   box(1.07,3.504,0,.163,.016,.163,0xffdfb4)
  }
  at(-56.7,-137.675,-PI/2)
 }
 // R1597 shows dark glazed doors and a tall transom, with a light
 // inscription on the black fascia visible from the June approach.
 const center=-12.649;
 for(const s of [-1,1]){
  grid(center+s*4.175,.548,3.78,2.658,.174,3,1,iron,through(cases,s<0?.02:.344,s<0?.321:.662));
  grid(center+s*1.774,.313,.902,2.104,.174,1,1,iron,through(cases,s<0?.67:.856,s<0?.78:.966));
  box(center+s*1.289,.151,.184,.108,2.84,.185,iron)
 }
 grid(center,.327,2.466,2.087,.162,2,1,iron,'glazing',.096);
 box(center,.145,.213,2.504,.199,.126,iron);
 for(const s of [-1,1])box(center+s*.139,1.028,.334,.031,.382,.074,brass,'brass');
 grid(center,2.449,4.427,.463,.186,4,1,iron,'glazing',.078);
 box(center,2.96,.518,4.636,.441,.934,iron);
 decal(toy.name,center,3.016,.995,1.963,.323);
 // R1597/R1614 show a standing-seam canopy above the primary shop door.
 // The single yellow blade hangs between the end window and north arch.
 for(let j=0;j<24;j++){
  const a=-19.429+j*.54,b=a+.537;
  quad(xyz(a,3.997,.147),xyz(b,3.997,.147),xyz(b,3.404,.988),xyz(a,3.404,.988),j%4?0x333231:0x45433f);
  quad(xyz(a,4.017,.147),xyz(a+.021,4.017,.147),xyz(a+.021,3.417,.994),xyz(a,3.417,.994),0x57524e)
 }
 box(-12.948,3.361,.978,12.968,.076,.091,iron);
 {
  const x=-.793;
  box(x,2.991,.951,.128,2.77,1.238,iron);
  const k=canvas('jaZams projecting sign',206,731,(c,w,h)=>{
   c.fillStyle='#f4d781';c.fillRect(0,0,w,h);c.fillStyle='#393850';
   c.textAlign='center';c.font='bold 112px Georgia';
   [...toy.name].forEach((letter,i)=>c.fillText(letter,103,104+119*i))
  });
  for(const d of [-1,1]){
   let u=x+d*.074;
   quad(xyz(u,3.014,.377),xyz(u,3.014,1.537),xyz(u,5.74,1.537),xyz(u,5.74,.377),cream,k,-d,1)
  }
  for(const y of [2.948,5.714])box(x,y,.904,.151,.092,1.473,iron)
 }
 at()
}
