// Hulfish, from the Palmer Square East arcade to the west crosswalk.
// Frame IDs refer to the local July 2024 B/R/F drive. Positions are metric
// estimates. Temporary signs, parked vehicles and planting are illustrative.
export function hulfish(g,{arch,sash}){
 const {at,box,title,wall,floor,quad,xyz,plant,pole,canvas,streetAsset,models,solids,trunks,shadow,bay,line,tree}=g;
 const {PI,sin,cos}=Math;
 const cream=0xeeeade,slate=0x515454,iron=0x302e2b,stone=0xc7bdb0;
 // R1628-R1634. Grated storm inlet a few paces south of the corner,
 // and brick-edged tree wells along the continuation of Palmer East.
 at();
 for(const [x,z] of [[-70.26,-135],[-70.26,-147.15],[-70.26,-167],[-58.84,-129.4],[-58.84,-154.7]]){
  const w=x<-64?1.212:1.086;
  floor(x,.158,z,w,1.627,0x463830);shadow(x,.169,z,w+.44,2.184);
  for(let s of [-1,1]){
   for(let j=-3;j<=3;j++)box(x+s*w/2,.155,z+j*.227,.084,.015,.219,0x81796a);
   box(x,.154,z+s*.802,w,.012,.052,0x81766b)
  }
 }
 box(-59.726,.021,-169.693,.168,.112,1.161,0x443b35);
 floor(-59.974,.013,-169.693,.529,1.109,0x2f2a25);
 for(let i=-8;i<=8;i++)floor(-59.98,.02,-169.693+i*.062,.508,.022,0x7e7264);
 for(let x of [-60.135,-59.838])floor(x,.026,-169.693,.03,1.128,0x675b4d);
 streetAsset('litter',-58.896,-162.27,0,.292);at();
 // Irregular service joints on the concrete sidewalk. R1614 shows
 // a single clear walking line between the play shop and street trees.
 for(let z=-170.56;z<-117.8;z+=1.832){
  line(-58.114,z,2.931,.012,0xa19789,.149);
  line(-70.627,z,4.512,.011,0xaea394,.149)
 }
 for(let side of [-1,1]){
  const x=side===1?-59.566:-68.457;
  for(let z=-173.367;z<-118.08;z+=1.487)
   floor(x,.155,z+.743,.172,1.476,z%2>-.98?0xbab1a4:0xb2a99a)
 }
 // B1711, B1719 and F1686. Plot 78 has a forward-projecting clapboard
 // gable with a recessed door, distinct from the neighboring brick shop.
 const X=-131.446,Z=-173.268,R=2.832,D=4.445;
 at(X,Z,PI);
 for(const s of [-1,1]){
  const x=s*(R+1.844)*.5;
  box(x,.13,-D/2,R-1.844,3.204,D,cream);
  solids.push([X-x-(R-1.844)/2,Z,X-x+(R-1.844)/2,Z+D]);
  box(s*1.898,.164,-.051,.12,3.095,.137,0xf7f2ed);
  box(s*(R-.067),.15,-D/2,.154,6.349,D,cream);
  for(let i=0;i<45;i++)box(s*(R+.012),.217+i*.139,-D/2,.04,.024,D,0xd8d5ca);
  for(let i=0;i<2;i++){
   const z=-1.204-i*2.029;
   at(X+s*(R+.041),Z-z,s*PI/2);
   if(i===0&&s<0){
    const u=-s*.935;
    sash(u,3.184,.576,2.249,.032,4,3,'glazing',cream);
    quad(xyz(u-1.791,3.137,.056),xyz(u+1.791,3.137,.056),xyz(u+1.791,2.718,.786),xyz(u-1.791,2.718,.786),0x29354b);
    box(u,2.49,.764,3.582,.228,.061,0x29354b);
    title('BLUEMERCURY',u,2.507,.804,1.917,.192,'#29354b','#fffdf8',500)
   }
   at(X,Z,PI)
  }
 }
 box(0,.143,-(D+1.489)*.5,2*R,3.164,D-1.489,cream);
 box(0,3.246,-D/2,2*R,3.123,D,cream);
 solids.push([X-R,Z+1.489,X+R,Z+D]);
 floor(0,.148,-.721,3.876,1.702,0xe9ddcb,'concrete',3,2);
 shadow(0,.154,-.617,4.478,2.981);
 for(let i=0;i<45;i++){
  let y=.236+i*.139;
  if(y<3.27)for(let s of [-1,1])box(s*(R+1.844)*.5,y,.008,R-1.844,.021,.031,0xc8c5be);
  else box(0,y,.012,R*2,.025,.027,0xd2cfc6)
 }
 sash(-.541,1.582,.217,2.736,-1.434,2,4,'display',cream,true);
 sash(-1.554,.436,.241,2.71,-1.434,1,4,'glazing',cream);
 sash(.474,.441,.24,2.707,-1.434,1,4,'glazing',cream);
 box(0,3.288,.196,4.109,.043,.433,iron);
 box(0,4.768,.048,1.398,.956,.059,cream);
 for(let i=0;i<11;i++)box(0,4.817+i*.077,.088,1.272,.053,.04,slate);
 for(let end of [-1,1]){
  box(2.737*end,.182,.038,.091,6.237,.143,cream);
  box(2.737*end,6.243,-1.845,.219,.137,4.023,cream)
 }
 box(1.095,.189,-1.432,1.149,2.778,.119,0xdbd6c9);
 box(1.095,.253,-1.35,.962,2.621,.077,cream);
 box(.715,1.253,-1.272,.081,.113,.078,iron);
 for(let s of [-1,1]){
  // The white wing has small diamond-lattice attic lights and
  // a central grille rather than another full sash row.
  const mid=1.74*s;
  sash(mid,1.572,4.819,.809,.049,3,1,'lite',cream);
  for(let j=-1;j<=1;j++)for(let d of [-1,1]){
   const x=mid+j*.524;
   quad(xyz(x-.229*d,4.81,.204),xyz(x-.199*d,4.81,.204),xyz(x+.233*d,5.639,.204),xyz(x+.203*d,5.639,.204),cream)
  }
  quad(xyz(0,6.365,.028),xyz(R*s,6.365,.028),xyz(0,8.665,.028),xyz(0,8.665,.028),cream);
  quad(xyz(0,8.79,.206),xyz((R+.162)*s,6.32,.206),xyz((R+.162)*s,6.32,-5.766),xyz(0,8.79,-5.766),slate);
  quad(xyz(0,8.78,.214),xyz((R+.176)*s,6.32,.214),xyz((R+.176)*s,6.194,.214),xyz(0,8.626,.214),cream)
 }
 for(let i=0;i<16;i++)box(0,6.385+i*.139,.042,5.566-.357*i,.021,.022,0xd2cfc6);
 arch(0,7.051,.396,.082,.074,.157,cream,0x393635);
 for(let i=0;i<5;i++)box(0,7.071+i*.071,.173,.758-.057*i,.018,.036,0xa5a49b);
 box(0,3.23,.063,3.978,.123,.187,cream);
 box(0,3.32,.077,4.111,.069,.224,0xd1cec6);
 // A broad planted setback flanks the gable. Narrower paving leads
 // into the hotel's courtyard, with a short rail beside the stairs.
 at();
 function planting(x,z,w,d){
  box(x,.138,z,w,.063,d,0x564333);
  shadow(x,.164,z,w+.51,d+.36);
  for(let i=0;i<Math.ceil(w/.63);i++){
   let u=x-w/2+.313+i*.61;
   plant(u,z+.123*sin(i*4),.431+.07*sin(i*3.72),.436+.096*cos(i*4),[0x8f9f68,0x627a51,0xb3b869][i%3],10)
  }
 }
 planting(-126.113,-170.458,4.424,2.134);
 for(let x of [-123.89,-125.65,-127.746]){
  pole(x,.145,-170.123,.213,1.234,0x44573e,.571,9);
  plant(x,-170.11,1.21,.648,0x667948,12)
 }
 planting(-136.035,-169.887,3.218,1.259);
 for(let x of [-118.76,-91.31])planting(x,-169.723,3.817,1.208);
 for(let s of [-1,1]){
  let x=-105.19+4.171*s;
  for(let j=0;j<3;j++)pole(x,.162+.144*j,-171.416+.766*j,.027,.91,iron);
  for(let t of [.863,.962])for(let a of [-1,1]){
   let p=(j,k)=>[x+a*.023,t+.252*j+k,-171.527+1.764*j];
   quad(p(0,0),p(1,0),p(1,.043),p(0,.043),iron)
  }
  for(let j=0;j<3;j++)box(x+s*1.64,.446+j*.139,-169.166,2.917,.078,.134,cream);
  for(let j=0;j<12;j++)box(x+s*(.329+j*.239),.429,-169.166,.044,.392,.049,cream)
 }
 streetAsset('litter',-112.16,-174.4,0,.292);at();
 // B1698-B1701. Gates have alternating slats and hinges. The former
 // single beige panel appeared as a blank wall from Hulfish.
 for(let x of [-93.74,-116.61]){
  for(let j=-16;j<=16;j++){
   box(x+j*.249,.183,-169.159,.223,1.972,.058,j%3?cream:0xf8f3e5)
  }
  for(let s of [-1,0,1]){
   box(x+s*4.227,.136,-169.166,.146,2.195,.145,cream);
   box(x+s*4.227,2.341,-169.166,.212,.049,.214,0xf9f6f1)
  }
  for(let d of [-1,1])for(let y of [.545,1.953])box(x+3.934*d,y,-169.222,.463,.065,.043,0x646159)
 }
 // F1637, R1687, R1700. Tree grates, brick edging, meters,
 // striped bays and north-side parking which stops at the garage.
 for(let x of [-120.79,-111.59,-97.3,-74.33,-54.62,-47.86]){
  at(x,-185.181);
  for(let j=-14;j<15;j++)if(Math.abs(j)>5){
   box(.052*j,.155,0,.025,.013,1.148,0x4e4944)
  }else for(let s of [-1,1])box(.052*j,.155,.446*s,.025,.013,.285,0x4e4944);
  for(let s of [-1,1])box(0,.154,.581*s,1.544,.019,.033,iron)
 }
 at();
 for(let x=-154.7;x<-68.1;x+=1.486){
  floor(x,.151,-184.694,1.47,.217,0xb6a69a);
  for(let j=0;j<6;j++)for(let k=0;k<4;k++)
   floor(x-.622+j*.248+k%2*.119,.151,-184.913-k*.202,.241,.192,(j-k)%3?0xb07d64:0x9d705d)
 }
 const parking=canvas('Hulfish parking',220,320,c=>{
  c.fillStyle='#eee8d8';c.fillRect(0,0,220,320);
  c.strokeStyle='#206849';c.lineWidth=6;c.strokeRect(6,6,208,308);
  c.textAlign='center';c.fillStyle=c.strokeStyle;
  c.font='bold 90px Helvetica';c.fillText('P',110,96);
  c.font='bold 34px Helvetica';
  for(const [i,t]of ['METER','PARKING','→'].entries())c.fillText(t,110,164+62*i,198)
 });
 for(let x of [-119.19,-102.86,-86.39,-69.383,-46.32]){
  at(x,-184.977,.53);
  pole(0,.139,0,.028,2.844,0x666659);
  box(0,2.239,.046,.442,.662,.038,slate);
  wall(0,2.242,.073,.434,.655,0xffffff,parking);
  trunks.push([x,-184.977,.056])
 }
 for(let x of [-108.19,-99.62,-81,-72.17]){
  at(x,-184.972);
  pole(0,.142,0,.039,1.072,slate);
  box(0,1.074,0,.389,.088,.104,iron);
  for(let s of [-1,1]){
   box(s*.135,1.112,0,.209,.307,.176,slate);
   pole(s*.135,1.409,0,.122,.112,0x96968b,.056,8);
   box(s*.135,1.252,.093,.146,.077,.026,0x1c2321)
  }
  trunks.push([x,-184.972,.211])
 }
 at();
 for(let i=0;i<=11;i++){
  const x=-139.49+6.325*i;
  line(x,-183.339,.072,2.273,0xdcd7c8,.02);
  line(x,-182.239,.619,.091,0xdcd7c8,.02)
 }
 for(const [i,type,color]of [[0,'sedan',0xdedfdc],[1,'sedan',0xc13c30],[2,'sedan',0x373f44],[4,'estate',0xe4e0d8],[5,'sedan',0x949ca1],[7,'estate',0x323f49],[8,'sedan',0xdbd7cf],[10,'sedan',0x2a3035]]){
  const x=-136.33+6.325*i,z=-183.337;
  models.push([type,x,.015,z,PI/2,color]);
  shadow(x,.03,z,6.38,3.29);shadow(x,.034,z,5.439,2.348);
  solids.push([x-2.289,z-.925,x+2.289,z+.925])
 }
 // F1700 and B1728 show the crossing on the far side of Palmer West.
 for(let j=0;j<7;j++)line(-152.826,-184.104+j*1.329,2.617,.494,0xd8d4c2,.021);
 for(let z of [-180.22,-179.99])line(-171.061,z,32.945,.088,0xddbc65,.023);
 for(let j=0;j<5;j++)line(-146.79+j*1.181,-175.396,.718,.216,0xd3d0bf,.03);
 // Planted setback by Mediterra in R1721. The terrace runs to the
 // north building beyond the limit of the walkable street surface.
 for(const [x,w] of [[-151.377,4.919],[-133.19,5.426]]){
  planting(x,-188.852,w,1.641);
  tree(x,-188.942,10.124,.864);
  at();
  for(let s of [-1,1])box(x,.15,-188.85+.857*s,w+.08,.229,.139,stone)
 }
 for(let i=0;i<11;i++)floor(-142.004,.159,-185.63-.9*i,9.135,.018,0xafa494);
 // A raised threshold parallel to Hulfish, behind the two garden beds.
 for(let j=0;j<3;j++)box(-143.529,.149,-195.173-.331*j,26.875,.109*(j+1),.346,stone);
 streetEnds(g);
 northDetails(g);
 at()
}

// Keep the view past both ends of the navigation limits intact. From the
// two June 2026 Hulfish panoramas, the eastern backdrop is a banded window
// wall past trees and the western view narrows into a tree-lined street.
// Buildings beyond the crossings are context, based on mapped envelopes.
function streetEnds(g){
 const {at,xyz,box,wall,floor,quad,road,line,curb,tree,plant,lantern,pole,models,shadow,lamp}=g;
 const {PI,sin}=Math,frame=0xe0dacb,bronze=0x423e35,cast=0xc8bbaa;
 const window=(x,y,w,h,n,c=frame)=>{
  box(x,y-.063,.031,w+.116,h+.126,.093,c);
  wall(x,y,.082,w,h,0x485451,'lite',1,1,.79);
  for(let j=1;j<n;j++)box(x+(j/n-.5)*w,y,.094,.047,h,.044,c);
  box(x,y+.597*h,.099,w,.049,.056,c);
  box(x,y-.09,.068,w+.224,.071,.255,c)
 };
 function cap(w,h){
  box(0,h-.24,.076,w+.24,.167,.376,cast);
  box(0,h-.087,.129,w+.39,.119,.495,bronze)
 }
 // The parking frontage lies behind the west crosswalk, well beyond
 // the two calibrated sidewalks. Do not extend player collision there.
 at();
 road(-217.29,-180,50.13,9.116,.005);
 curb(-199.3,-187.534,82.63,5.976);
 curb(-203.41,-172.766,69.282,5.391);
 road(17.9,-179.995,55.147,9.116,.007);
 curb(-20.627,-185.966,27.035,2.833);
 curb(23.676,-189.039,38.542,9.04);
 curb(23.676,-168.22,38.542,14.515);
 // Angled return of the north-side brick commercial block, plot 361.
 box(-189.758,0,-205.4,59.68,12.782,30,0xd19b87,'brickwork',2.65);
 box(-188.634,.02,-188.942,57.27,9.504,3.21,0xdbb09b,'brickwork',2.58);
 floor(-183.89,.153,-188.38,54.05,4.032,0xe4dac9,'concrete',28,2);
 for(let [x,z,yaw,width,n] of [[-188.634,-187.337,0,57.27,14],[-159.872,-198.861,PI/2,22.8,6]]){
  at(x,z,yaw);cap(width,9.524);
  for(let y of [3.662,3.962,6.517])box(0,y,.104,width,.113,.236,y===3.962?0xb2a79e:0xbb967a);
  for(let i=0;i<n;i++){
   const u=width*((i+.5)/n-.5);
   window(u,4.473,2.04,1.519,2,bronze);
   window(u,7.132,1.831,1.441,2,bronze);
   if(i===n-1||i%6===0){
    box(u,.145,.076,2.74,3.358,.089,0x373433);
    window(u,.221,1.759,2.91,2,0x6e6058);
    box(u,3.299,.652,3.44,.142,1.513,bronze);
    lantern(u-1.611,2.796)
   }else window(u,.53,width/n-.28,2.918,4);
   if(i%3===0)box(u-width/n/2,.136,.129,.336,8.96,.284,0xb57d69,'brickwork',2.61)
  }
 }
 at(-189.758,-190.4);cap(59.68,12.76);
 for(let i=-8;i<=8;i++)window(i*3.38,10.1,1.73,1.898,2);
 // A darker setback and glazed bays on the east return make the corner
 // legible even at a severe angle from the middle of Hulfish.
 at(-159.902,-199.6,PI/2);
 for(let i=-2;i<=2;i++)window(i*3.501,10.018,1.799,1.78,2);
 at();
 box(-205.15,0,-125.46,54.89,7.761,92.47,0xd6b79b,'brickwork',2.488);
 box(-173.687,0,-163,7.49,6.624,17.384,0xe2cdb4,'brickwork',2.57);
 at(-201.223,-171.727,PI);
 for(let i=-5;i<=5;i++){
  const u=i*5.485;
  box(u,1.262,.059,5.36,2.476,.083,0x3d3a34);
  box(u,4.751,.063,5.36,1.417,.098,0x48453d);
  box(u+2.711,.145,.203,.505,7.737,.573,0xc3a083);
  box(u,6.163,.096,5.37,.94,.179,0xbca68b);
  if(i%3===0)lantern(u+2.697,3.389)
 }
 at(-173.687,-171.692,PI);
 window(-1.47,.568,3.58,2.164,4);window(1.679,.231,1.962,2.631,2);
 quad(xyz(-3.158,3.56,.06),xyz(2.94,3.56,.06),xyz(2.94,2.841,1.173),xyz(-3.158,2.841,1.173),0x2d4844);
 for(let i of [-1,1])window(i*1.823,4.182,1.817,1.719,2);
 cap(7.49,6.677);
 // Eastern visual terminus. The slab at plot 152 had an unbroken
 // untextured back face. Form windows, corner cores and staggered parapets.
 at(43.02,-185.96,-PI/2);
 box(0,.005,-.01,47.46,16.38,.146,0xe0d3bb,'stucco',2.85);
 for(let i=-7;i<=7;i++){
  const x=i*3.064,core=i%5===2||i===-3;
  if(core)box(x,.066,.13,3.033,16.487,.296,0xb8a388,'brickwork',3.15);
  for(let j=0;j<5;j++){
   if(core)box(x,.699+3.033*j,.294,1.142,2.219,.106,0x777878);
   else window(x,.721+3.06*j,1.877,1.826,2,0xc5bca8)
  }
 }
 for(let i=1;i<6;i++)box(0,.273+3.048*i,.082,47.48,.164,.18,cast);
 cap(47.48,16.322);
 at(62.876,-175.95,-PI/2);
 for(let i=-4;i<=4;i++)for(let j=0;j<4;j++)window(i*3.033,1.246+j*2.91,1.635,1.875,2);
 at();
 box(-21.467,.116,-196.161,24.991,5.201,18.487,0xb7a88f,'brickwork',2.51);
 at(-21.467,-186.882);
 for(let i=-2;i<=2;i++){
  window(i*4.985,.484,4.389,2.996,4,bronze);
  box(i*4.985,3.509,.181,4.66,.527,.519,0x424344)
 }
 cap(24.99,5.289);
 at();
 for(let z of [-180.22,-179.99]){
  line(-210.183,z,44.781,.073,0xc9af6d,.026);
  line(-28.21,z,36.92,.079,0xd7b865,.026)
 }
 const cars=[[-157.89,-183.32],[-165.23,-183.32],[-178.38,-183.32],[-184.6,-183.32],[-191,-183.32],[-46.71,-183.29],[-39.6,-183.29],[-30,-183.29],[-23.3,-183.29]];
 cars.forEach(([x,z],i)=>{
  models.push([i===4?'delivery':i%2?'sedan':'estate',x,.014,z,PI/2,[0xf5efe7,0xc6c2ba,0x332e33,0x866648][i%4]]);
  shadow(x,.027,z,6.133,2.937)
 });
 for(let i=0;i<9;i++){
  tree(-156.6-i*8.223,-185.863-i*.021,10.846+sin(i*1.119)*2.022,1.115);
  if(i>1)tree(-156.7-i*8.721,-173.022,8.376+.4*i,.973)
 }
 for(let i=0;i<7;i++){
  tree(6.375+i*5.337,i%2?-187.088:-171.232,8.149+sin(i*2),1.047);
  plant(29.23+i*1.193,-183.794+i*.641,3.131,2.277,0x899365,8);
  tree(-234+sin(i)*2,-188.108+2.788*i,10.75+2.764*sin(i*2),1.014);
  plant(-234.38,-188.1+2.79*i,2.373,3.487,0x5e7550,9)
 }
 for(let i=0;i<15;i++)plant(-179.417-i*2.53,-172.263,1.08,1.279,0x728459,10);
 for(let x of [-167.214,-195.585,-208.383])lamp(x,-185.123);
 at()
}

// June 2026, both directions at 54 and 80 Hulfish. Black cast-iron lanterns
// have suspended planting and the route shields face eastbound observers.
function northDetails(g){
 const {at,box,pole,quad,xyz,plant,shadow,canvas,wall,trunks,streetAsset,floor,tree}=g;
 const {PI,sin,cos}=Math,metal=0x373333,white=0xe9e6da;
 // Planters are tied to the lamp shafts, never to the eye-level signs.
 for(const [x,z] of [[-70.31,-174.53],[-88.68,-174.66],[-117.5,-174.66],[-136.3,-174.66],[-117.27,-185.23],[-90.69,-185.23],[-71.48,-185.23]]){
  at(x,z,PI*.5);
  box(0,3.206,0,1.026,.034,.044,metal);
  for(const d of [-1,1]){
   const u=d*.454;
   for(const s of [-1,1])quad(xyz(u,3.258,-.008),xyz(u+.018,3.258,-.008),xyz(u+s*.189+.018,2.797,0),xyz(u+s*.189,2.797,0),metal);
   pole(u,2.436,0,.135,.32,0x5b4838,.279,10);
   plant(x,z-u,2.744,.344,0x718349,9);
   for(let n=0;n<39;n++){
    const t=n*2.4,r=.337*Math.sqrt(n/39);
    const color=[0xf9eee1,0xfdffed,0xfff8ef,0xb94f59,0xa868a3][(n+3)%5];
    box(u+r*cos(t),2.881-r*.367+.084*sin(3*t),r*sin(t),.066,.057,.069,color)
   }
  }
 }
 at(-148.235,-185.066,PI/2);
 const shield=canvas('Hulfish route shields',320,694,c=>{
  c.fillStyle='#201f22';c.fillRect(0,0,320,694);
  c.textAlign='center';c.font='bold 131px Helvetica';
  for(const [i,name] of ['206','1'].entries()){
   const y=i*272;
   c.fillStyle='#f3f1e8';c.beginPath();
   for(const [u,v] of [[15,45],[73,9],[160,31],[247,9],[305,45],[291,106],[291,182],[160,246],[29,182],[29,106]])c.lineTo(u,v+y);
   c.closePath();c.fill();c.fillStyle='#171819';c.fillText(name,160,y+168,248)
  }
  c.fillStyle='#f1eee7';c.fillRect(8,551,304,135);
  c.fillStyle='#18171a';c.beginPath();c.moveTo(152,562);c.lineTo(221,618);c.lineTo(185,618);c.lineTo(185,665);c.lineTo(129,665);c.lineTo(129,618);c.lineTo(94,618);c.fill()
 });
 pole(0,.14,0,.029,3.346,0x74716a);
 box(0,1.916,.037,.678,1.477,.049,0x676458);
 wall(0,1.919,.064,.676,1.467,0xffffff,shield);
 trunks.push([-148.235,-185.066,.072]);
 for(let j=0;j<2;j++){
  const u=-77.41-j*11.253;
  at();pole(u,.142,-185.141,.297,.544,0xb28c69,.424,14);
  pole(u,.656,-185.141,.461,.082,0xb28c69,.461,14);
  pole(u,.706,-185.141,.037,2.058,0x554034,.021);
  for(let k=0;k<5;k++)plant(u,-185.141,1.128+k*.391,.445-.031*k,0x759359,8);
  trunks.push([u,-185.141,.41])
 }
 // Wider tree canopies behind the crossing and a low green at the plaza.
 at();
 floor(-141.66,.154,-192.99,20.138,3.684,0x9ebb83,'grass',5,1);
 for(let j=0;j<2;j++){
  const x=-138.837-6.167*j;
  floor(x,.162,-191.577,3.317,3.315,0xf2e6d6,'concrete',2,2)
 }
 for(let x of [-149.39,-134.588]){
  for(let i=-3;i<=3;i++)plant(x+i*.685,-193.276,.676,.779,0x677741,11)
 }
 for(let [x,z] of [[-156.95,-190.44],[-127.636,-191.447],[-91.991,-164.669],[-19.567,-186.199]])tree(x,z,12.642,1.12);
 // Match the street’s tall, pale-barked plane trees.
 for(let [x,z] of [[-120.79,-185.17],[-111.59,-185.17],[-97.3,-185.17],[-74.33,-185.17],[-54.62,-185.17],[-47.86,-185.17]]){
  at();pole(x,.14,z,.247,4.428,0xa99e88,.159,10);
  for(let i=0;i<57;i++){
   const t=i*2.399,r=.249-i*.00147,y=.18+.073*i;
   const p=(u,v)=>[x+(r-v*.017)*cos(t+u),y+v,z+(r-v*.017)*sin(t+u)];
   quad(p(-.216,0),p(.394,.057),p(.31,.23),p(-.27,.169),[0x938975,0x686151,0xb8b3a7,0x8f8677][i%4])
  }
  plant(x,z,7.379,3.327,0x80976b,17)
 }
 at()
}
