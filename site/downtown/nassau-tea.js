// 80–86 Nassau. One plaster wall spans three addresses. A dark fascia
// belongs to the lower storeys and the two-storey bay belongs to 86.
// Dimensions are visual estimates. See evidence/nassau-middle.md.
const {PI,cos,sin,hypot,atan2}=Math;
const ivory=0xf7f0dd,cream=0xe0d5bd,ash=0x998f80,iron=0x272827,
 metal=0x3f4445,bronze=0xaf8854,black=0x171a1b;
const face=-14.4;

// Draw the recessed lettering and small food cards together. The dishes
// are schematic, with no copied menu, menu text or prices.
function lettering({canvas,quad,xyz}){
 const W=1024,H=512;
 const key=canvas('Nassau tea lettering',W,H,c=>{
  function rect(x,y,w,h,t){c.fillStyle=t;c.fillRect(x,y,w,h)}
  function oval(x,y,w,h,t,r=0){
   c.fillStyle=t;c.beginPath();c.ellipse(x,y,w,h,r,0,2*PI);c.fill()
  }
  const paper='#f9f1dc',red='#b32c29',gold='#f2cf93',charcoal='#212224';
  c.textAlign='center';c.textBaseline='middle';
  function label(x,y,w,h,type,letters,bg,fg){
   rect(x,y,w,h,bg);
   c.fillStyle=fg;c.font=type;c.fillText(letters,x+w*.5,y+h*.54,w*.92)
  }
  label(0,0,480,96,'bold 69px Arial','KUNG FU TEA',paper,red);
  label(480,0,544,96,'bold 65px Arial','NOODLE HOUSE',paper,red);
  label(0,96,768,107,'500 62px Georgia','M TEA • SUSHI • DESSERTS','#181819',gold);
  label(768,96,128,107,'500 84px Georgia','82','#202022',gold);
  label(896,96,128,107,'500 81px Arial','84','#313137',paper);
  label(0,203,330,100,'500 86px Georgia','Ooika',charcoal,paper);
  // The white centre panel reads as a small red disk from Nassau.
  rect(330,203,160,100,paper);oval(410,253,37,37,red);
  rect(400,231,20,43,paper);rect(397,234,26,4,red);rect(411,226,4,20,paper);
  for(let i=0;i<6;i++){
   const x0=170*i,x=x0+85;
   rect(x0,304,170,208,i%3===1?'#e0c292':paper);rect(x0+13,319,144,5,red);
   oval(x+2,401,70,60,'#886543');oval(x,397,71,60,'#ddd1b1');oval(x,396,62,52,'#f8f2e9');
   oval(x,396,54,49,i%2?'#a64d26':'#e0c475');
   for(let k=0;k<48;k++){
    const a=k*2.41,r=6.2*Math.sqrt(k+1);
    oval(x+cos(a)*r,395+sin(a)*r*.88,k%3?8:13,5,
     ['#986028','#e38b39','#f9dea5','#bd5f25','#ffe6b1','#528038'][(k+2*i)%6],a)
   }
   for(let k=0;k<6;k++)oval(x+23*cos(k*2.3+i),383+18*sin(k*2+i),8,4,'#5a883d',k);
   rect(x0+26,466,118,11,charcoal);rect(x0+43,486,84,5,red)
  }
 });
 return (x,y,f,w,h,a,b,d,t)=>{
  const l=(a+4)/W,r=(a+d-4)/W,lo=1-(b+t-4)/H,hi=1-(b+4)/H;
  const p=(s,j)=>xyz(x+w*s/2,y+h*j,f);
  quad(p(-1,0),p(1,0),p(1,1),p(-1,1),0xffffff,key,1,1,1,[l,lo,r,lo,r,hi,l,hi])
 }
}

// The narrow reddish geometric courses appear both in W605 (2020)
// and under the newer tenant signs in the June 2026 view.
function tiles({canvas}){
 return canvas('Tea terra cotta',128,128,c=>{
  c.fillStyle='#492a20';c.fillRect(0,0,128,128);
  c.fillStyle='#82513a';c.fillRect(4,4,120,120);
  c.fillStyle='#46211b';c.fillRect(10,10,108,108);
  for(let i=0;i<4;i++){
   c.save();c.translate(64,64);c.rotate(PI/2*i);
   c.fillStyle='#995f40';c.fillRect(-46,-46,39,11);c.fillRect(-46,-46,11,41);
   c.rotate(PI/4);c.fillStyle='#824c34';c.fillRect(-18,-18,36,36);
   c.fillStyle='#a76945';c.fillRect(-8,-8,16,16);c.restore()
  }
 })
}

function mass({at,box,xyz,quad,floor,solids}){
 at();
 solids.push([-49.4,-34.45,-24.7,face]);
 // Leave real recesses behind the thresholds, including the slim
 // separate doorway between the diner windows and number 84.
 box(-37.05,.018,-24.943,24.7,4.077,19.02,iron);
 floor(-37.05,.151,-14.768,24.7,1.414,0xe8d8c5,'concrete',14,.88);
 // The ridge runs parallel to the street with a flat rear addition.
 box(-39.554,4.079,-21.617,19.692,6.172,14.434,0xfff8e8,'stucco',4.25);
 box(-39.554,4.074,-31.642,19.692,3.121,5.616,0xe8decb,'stucco',3.07);
 box(-39.554,7.172,-31.642,19.703,.118,5.625,0x675f56);
 box(-27.204,4.076,-20.828,5.008,6.175,12.856,0xe8decd,'stucco',3.1);
 box(-27.204,4.071,-30.85,5.008,6.472,7.2,0xe6dac6,'stucco',3.1);
 box(-27.204,10.518,-30.85,5.03,.103,7.21,0x57544e);
 for(const [l,r,n,f,h] of [[-49.4,-29.708,-28.835,-14.401,12.796],[-29.708,-24.7,-27.26,-14.397,13.235]]){
  const y=10.25,a=-21.71,b=-19.909;
  quad(xyz(l,y,f),xyz(r,y,f),xyz(r,h,b),xyz(l,h,b),0x605b54);
  quad(xyz(l,h,a),xyz(r,h,a),xyz(r,y,n),xyz(l,y,n),0x504d49);
  floor((l+r)/2,h,(a+b)/2,r-l,b-a,0x6d675d);
  for(const x of [l,r]){
   quad(xyz(x,y,f),xyz(x,y,n),xyz(x,h,a),xyz(x,h,b),0xe1d1bc,'stucco',3.91,1.26)
  }
 }
}

function upper(g){
 const {at,box,wall,quad,xyz}=g;
 at(0,face);
 function sash(x,y,w,h,n,tint,shade){
  wall(x,y-.046,.008,w+.148,h+.135,0x625849);
  box(x,y-.025,.038,w+.095,h+.081,.081,cream);
  const pane=(w-.052)/n;
  for(let i=0;i<n;i++){
   const u=x+(i+.5-n/2)*pane;
   wall(u,y+.034,.085,pane-.068,h-.074,tint,'lite');
   wall(u,y+.041,.09,pane-.077,h-.085,0x92a7b4,'west pane');
   if(shade)wall(u,y+h*(1-shade),.102,pane-.072,h*shade-.039,0xa7a69a,'lite');
   box(u,y+h*(n===1?.448:.72),.113,pane-.05,.049,.062,ivory);
   if(n===1)box(u,y+.035,.11,.034,h-.07,.044,ivory)
  }
  box(x,y-.131,.09,w+.291,.126,.308,cream);
  box(x,y+h+.047,.055,w+.221,.099,.183,ivory)
 }
 // Three broad openings support the closely spaced tall windows above.
 for(const [x,w] of [[-44.784,4.979],[-38.22,4.561],[-32.111,3.935]]){
  sash(x,4.295,w,1.962,3,0x39474d,.207)
 }
 for(let i=0;i<8;i++){
  sash(-46.997+i*2.301,7.173,1.127,1.787,1,0x3c4647,[.16,0,.27,.135][i%4])
 }
 const x=-39.551;
 for(const [y,d,h,col] of [[9.614,.149,.108,cream],[9.724,.244,.132,ivory],[10.076,.505,.188,ivory],[10.265,.604,.135,cream],[10.4,.643,.091,ivory]]){
  box(x,y,d*.5-.023,19.704,h,d,col)
 }
 for(let j=0;j<35;j++)box(x+(j-17)*.561,9.833,.225,.173,.255,.419,ivory);
 // The M Tea bay is three faced. Canted sides return to the two
 // full-height jambs. Its cap is darker than the little gable above.
 const cx=-27.181;
 const edges=[[-1.944,.01],[-1.191,.803],[1.191,.803],[1.944,.01]];
 for(let i=0;i<3;i++){
  const [a,u]=edges[i],[b,v]=edges[i+1],len=hypot(b-a,v-u),w=len+.013;
  at(cx+(a+b)/2,face+(u+v)/2,-atan2(v-u,b-a));
  box(0,3.922,-.052,w,6.275,.106,0xece0c9);
  for(const y of [4.247,7.314]){
   for(const [j,n] of i===1?[[-1,2],[1,2]]:[[0,1]]){
    const s=j*w/4,ww=w/n-.141;
    wall(s,y,.016,ww,2.272,metal);
    wall(s,y+.074,.023,ww-.111,2.146,0x485659,'lite');
    wall(s,y+.077,.027,ww-.123,2.139,0x8198a2,'west pane');
    for(const dy of [.818,1.613])box(s,y+dy,.042,ww,.052,.078,cream);
    wall(s,y+.047,.049,.035,2.182,cream)
   }
  }
  for(const y of [4.051,6.652,7.108,9.703])box(0,y,.038,w+.075,.131,.152,ivory);
  box(0,9.991,.037,w+.14,.176,.214,0x53483c);
  box(-w*.5,3.992,.021,.099,5.995,.154,cream)
 }
 at(cx,face);
 for(const y of [3.916,10.163]){
  quad(xyz(-1.95,y,0),xyz(-1.205,y,.817),xyz(1.205,y,.817),xyz(1.95,y,0),0x8e7c66)
 }
 const top=11.62;
 quad(xyz(-1.71,10.133,.771),xyz(1.71,10.133,.771),xyz(0,top,.771),xyz(0,top,.771),ivory);
 for(const d of [-1,1]){
  const e=1.813*d;
  quad(xyz(e,10.159,.895),xyz(0,top+.137,.895),xyz(0,top+.24,-2.53),xyz(e,10.159,-2.53),0x514944);
  quad(xyz(e,10.061,.904),xyz(0,top+.04,.904),xyz(0,top+.154,.904),xyz(e,10.188,.904),cream)
 }
 box(0,10.139,.736,3.62,.106,.381,ivory)
}

// The matcha bar opened after the June 2026 drive. The bench and
// tables belong inside the display glazing. The initial arrangement
// is described in the October account, the exact offsets are estimates.
function matcha({wall,box,pole,quad,xyz}){
 const x=-31.041,w=2.342;
 wall(x,.164,-1.024,w,2.719,0xb6ad9e);
 for(const s of [-1,1])box(x+s*(w-.061)*.5,.152,-.443,.071,2.694,1.104,black);
 box(x,.169,-.461,w,.156,1.076,black);
 box(x,2.769,-.472,w,.111,1.103,black);
 wall(x,.312,.061,w-.066,2.523,0xa1b5bd,'west pane');
 box(x,.544,-.747,2.197,.086,.429,0xb07a4c);
 for(const u of [-.925,.925])box(x+u,.301,-.769,.076,.259,.392,0x775640);
 for(let i=-1;i<=1;i++){
  const u=x+i*.691;
  pole(u,.31,-.297,.109,.041,iron,.064,6);
  pole(u,.346,-.297,.024,.456,black,.029,6);
  pole(u,.798,-.297,.251,.044,black,.251,10);
  const p=j=>xyz(u+.251*cos(j*PI/5),.842,-.297+.251*sin(j*PI/5));
  for(let j=1;j<9;j++)quad(p(0),p(j+1),p(j),p(j),iron)
 }
}

function shops(g){
 const {at,box,wall,quad,xyz,interior,counter,directory}=g;
 const sign=lettering(g),tile=tiles(g),q=(a,b,c,d,col)=>quad(xyz(...a),xyz(...b),xyz(...c),xyz(...d),col);
 at(0,face);
 function address(x,width,name,n,aliases){
  directory.push({name,x,z:face,nx:0,nz:1,width,address:n+' Nassau St',...(aliases&&{aliases})})
 }
 function panel(l,r,key,base,c,cap=2.866){
  const x=(l+r)/2,w=r-l;
  box(x,.157,-.085,w,cap-.147,.255,c);
  wall(x,base,.052,w-.075,cap-base-.064,0xf1e9d8,key);
  wall(x,base,.061,w-.081,cap-base-.064,0xa1b5bd,'west pane');
  box(x,base-.09,.068,w,.088,.204,c);
  box(x,cap-.071,.067,w,.087,.192,c);
  for(const a of [l,r])box(a,.171,.069,.07,cap-.176,.171,c)
 }
 function door(x,w,c,key='glazing',depth=.442,dbl=false){
  const t=2.865,ht=2.365,n=dbl?2:1,b=-depth;
  // Recessed glass and splayed inner reveals. Sills follow the
  // continuous concrete apron in front of the building.
  for(const d of [-1,1]){
   const a=x+d*w/2,back=a-d*.076;
   q([a,.155,.079],[back,.155,b],[back,t,b],[a,t,.079],c);
   box(a,.16,.045,.085,t-.16,.165,c);
   box(back,.16,b,.08,t-.16,.09,c)
  }
  box(x,.153,b-.04,w-.15,t-.14,.076,c);
  wall(x,ht+.05,b+.012,w-.207,t-ht-.107,0x515d62,'lite');
  box(x,ht-.026,b+.036,w-.152,.091,.107,c);
  for(let i=0;i<n;i++){
   const size=(w-.22)/n,u=x+(i+.5-n/2)*size;
   wall(u,.319,b+.008,size-.048,ht-.39,0x72797a,key);
   wall(u,.321,b+.016,size-.058,ht-.396,0xb8c2c4,'west pane');
   const a=u+(i?-1:1)*(size*.5-.142);
   box(a,1.014,b+.137,.036,.538,.033,bronze,'brass');
   for(const y of [1.045,1.484])box(a,y,b+.082,.031,.037,.126,bronze,'brass');
   box(u,.20,b+.042,size-.06,.16,.035,bronze,'brass')
  }
  box(x,.153,b*.46,w,.045,-b+.243,ash);
  box(x,t-.009,b*.42,w,.071,-b+.277,c)
 }
 const red=0x553129;
 // A narrow filler at the existing 76 Nassau party line. Tree cover
 // masks this seam in June. Keep it part of the wall, with no label.
 box(-48.743,.024,-.441,1.314,4.144,1.091,0xe7ddc5,'stucco',2.19);
 for(const [x,w] of [[-48.011,.244],[-41.569,.479],[-34.589,.422],[-29.777,.205]]){
  box(x,.149,-.186,w,3.951,.813,iron);
  box(x,.182,.225,w+.129,.386,.115,black);
  box(x,3.455,.237,w+.137,.174,.115,metal);
  wall(x,.576,.228,w-.081,2.869,red,tile,1,9);
  for(const d of [-1,1])box(x+d*(w-.053)/2,.541,.237,.043,2.894,.092,black)
 }
 const x=-38.957,w=18.346;
 box(x,3.53,-.241,w,.551,.921,red);
 wall(x,3.588,.229,w,.409,0xffe9ca,tile,45,1);
 box(x,3.534,.189,w,.072,.325,0x6f4130);
 box(x,3.997,.191,w,.079,.291,0x956247);
 box(-39.552,4.079,.086,19.692,.108,.381,ivory);
 // Kung Fu Tea and Noodle House. White sign inserts behind dark rails.
 address(-44.89,5.996,'KUNG FU TEA',80);
 box(-44.854,2.799,-.181,6.083,.732,.63,iron);
 for(const [u,width,a,b] of [[-46.535,2.482,0,480],[-44.828,.837,330,160],[-43.132,2.473,480,544]]){
  const disk=b===160;
  sign(u,2.884,.141,width,.512,a,disk?203:0,b,disk?100:96)
 }
 for(const lx of [-46.7,-43.0,-39.5,-36.4,-31.4,-28.3,-26.0]){
  box(lx,3.49,.28,.045,.045,.36,iron);
  box(lx,3.42,.44,.15,.08,.15,iron);
  box(lx,3.40,.44,.11,.025,.11,0xffe4ad)
 }
 door(-44.831,1.381,iron);
 for(const [l,r,j] of [[-47.898,-45.521,-1],[-44.14,-41.828,1]]){
  panel(l,r,counter('KUNG FU TEA',j,interior(0,1)),.574,iron);
  box((l+r)/2,.179,.092,r-l,.279,.119,0x654538);
  box((l+r)/2,2.41,.081,r-l,.061,.127,metal)
 }
 // 82 Nassau occupies the old centre display, with a dark unlettered
 // fascia, a small gold number and six food cards in the glass.
 address(-37.951,6.478,'The Nassau Diner',82);
 box(-38.073,2.787,-.139,6.528,.737,.527,0x232325);
 for(let i=0;i<10;i++)wall(-41.011+i*.653,2.893,.131,.012,.579,metal);
 sign(-37.951,2.927,.144,.436,.399,768,96,128,107);
 door(-37.951,1.938,iron,'glazing',.473,true);
 for(const [l,r,j] of [[-41.328,-38.92,-1],[-36.982,-34.8,1]]){
  const u=(l+r)/2,w=r-l;
  panel(l,r,counter('Jammin’ Crepes',j,interior(0,0)),.507,black);
  box(u,2.327,.086,w,.071,.119,metal);
  for(let i=0;i<3;i++)sign(u+(i-1)*w*.302,.889,.109,w*.291,1.035,(i+(j<0?0:3))*170,304,170,208);
  wall(u,.22,.057,w-.119,.162,0x323030);
  box(u,.397,.134,w,.078,.216,iron)
 }
 // The narrow door remains independent of the October 2026 matcha
 // shop. Its quiet fascia and interior are estimates after the refit.
 door(-33.877,.997,black,'glazing',.286);
 box(-33.876,2.852,-.115,1.033,.684,.521,black);
 box(-31.645,2.86,-.178,3.585,.669,.591,metal);
 box(-30.696,2.855,.123,1.545,.674,.069,iron);
 sign(-30.721,2.973,.169,1.242,.374,0,203,330,100);
 sign(-32.831,2.987,.134,.263,.219,896,96,128,107);
 address(-32.798,3.497,'Ooika',84,['PROOF']);
 door(-32.798,1.144,metal);
 matcha(g);
 // 86 keeps its own steel surrounds and separate dark gold-lettered sign.
 address(-27.375,4.965,'MTea',86);
 for(const u of [-29.583,-24.814])box(u,.148,-.148,.222,3.836,.883,metal);
 box(-27.178,2.786,-.191,4.747,1.16,.845,metal);
 box(-27.181,2.941,.239,4.491,.811,.094,black);
 sign(-27.181,3.018,.296,4.121,.608,0,96,768,107);
 door(-27.375,1.443,metal);
 panel(-29.46,-28.097,counter('MTea',-1,interior(0,1)),.469,metal);
 panel(-26.653,-24.931,counter('MTea',1,interior(0,1)),.469,metal)
}

// The chairs are arranged to leave a clear approach to each glazed
// door. Their number and rotation, like the cards, can change daily.
function seating({at,box,pole,shadow,quad,xyz,trunks}){
 for(const [x,z] of [[-46.72,-12.651],[-40.18,-12.687],[-35.981,-12.634]]){
  at(x,z);
  shadow(0,.157,0,1.936,1.27);
  trunks.push([x,z,.337]);
  pole(0,.15,0,.188,.057,iron,.108);
  pole(0,.192,0,.044,.685,iron,.044,6);
  pole(0,.845,0,.336,.053,iron,.336,12);
  for(let i=0;i<12;i++){
   const p=a=>xyz(.336*cos(a*PI/6),.898,.336*sin(a*PI/6));
   const o=xyz(0,.898,0);
   quad(o,p(i+1),p(i),o,metal)
  }
  for(const d of [-1,1]){
   const u=x+d*.626;
   trunks.push([u,z,.295]);at(u,z,-d*PI/2);
   for(const s of [-1,1]){
    pole(s*.176,.147,-.191,.019,.883,black,.019,4);
    pole(s*.176,.147,.181,.019,.466,black,.019,4)
   }
   for(let i=0;i<4;i++)box(0,.571,.155-.1*i,.421,.042,.083,iron);
   for(let i=0;i<3;i++)box(0,.819+.08*i,-.193,.41,.06,.034,metal)
  }
 }
 at()
}

export function nassauTea(g){
 g.level(-37.951,face,()=>{
  mass(g);
  upper(g);
  shops(g)
 });
 seating(g)
}
