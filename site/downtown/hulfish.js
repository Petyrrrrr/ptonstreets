import {northCurb} from './hulfish-west.js';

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
 // Central attic louver grille with crisp white surround and pale slats (F1686).
 box(0,4.73,.058,1.52,1.03,.082,0xf6f3eb);
 box(0,4.775,.074,1.32,.93,.06,0x494b4a);
 for(let i=0;i<11;i++)box(0,4.812+i*.078,.098,1.26,.042,.042,0xdad7cd);
 for(let end of [-1,1]){
  box(2.737*end,.182,.038,.091,6.237,.143,cream);
  box(2.737*end,6.243,-1.845,.219,.137,4.023,cream)
 }
 // East-corner white rainwater downspout and shoe into mulch bed (B1711).
 box(-2.87,.22,-.04,.095,6.08,.095,0xf4f1e8);
 box(-2.87,.16,.14,.105,.12,.38,0xf4f1e8);
 // Recessed porch threshold step and A-frame chalkboard inside porch (F1686).
 box(0,.148,-1.39,3.72,.062,.24,stone);
 box(1.095,.189,-1.432,1.149,2.778,.119,0xdbd6c9);
 box(1.095,.253,-1.35,.962,2.621,.077,cream);
 box(1.095,.24,-1.305,.86,.18,.025,0xb99b62,'brass');
 box(.715,1.253,-1.272,.081,.113,.078,iron);
 for(let d of [-1,1])quad(xyz(1.24,.18,-.62+d*.14),xyz(1.68,.18,-.62+d*.14),xyz(1.68,.92,-.62),xyz(1.24,.92,-.62),0x252627);
 quad(xyz(1.29,.29,-.49),xyz(1.63,.29,-.49),xyz(1.63,.86,-.605),xyz(1.29,.86,-.605),0x303335);
 for(let s of [-1,1]){
  // The white wing has flush diamond-lattice attic lights and
  // a central grille rather than another full sash row (F1686).
  const mid=1.74*s;
  sash(mid,1.572,4.819,.809,.049,3,1,'lite',cream);
  for(let j=-1;j<=1;j++)for(let d of [-1,1]){
   const x=mid+j*.524;
   quad(xyz(x-.229*d,4.82,.064),xyz(x-.202*d,4.82,.064),xyz(x+.23*d,5.622,.064),xyz(x+.203*d,5.622,.064),cream)
  }
  quad(xyz(0,6.365,.028),xyz(R*s,6.365,.028),xyz(0,8.665,.028),xyz(0,8.665,.028),cream);
  quad(xyz(0,8.79,.206),xyz((R+.162)*s,6.32,.206),xyz((R+.162)*s,6.32,-5.766),xyz(0,8.79,-5.766),slate);
  quad(xyz(0,8.78,.214),xyz((R+.176)*s,6.32,.214),xyz((R+.176)*s,6.194,.214),xyz(0,8.626,.214),cream)
 }
 for(let i=0;i<16;i++)box(0,6.385+i*.139,.042,5.566-.357*i,.021,.022,0xd2cfc6);
 arch(0,7.051,.396,.082,.074,.157,cream,0x393635);
 for(let i=0;i<5;i++)box(0,7.071+i*.071,.173,.758-.057*i,.018,.036,0xdad7cd);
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
 // Decorative gray garden boulder and NO PARKING sign at curb (B1711).
 pole(-128.02,.15,-171.22,.34,.42,0x8b8780,.26,7);
 const noPark=canvas('Hulfish no parking',160,220,c=>{
  c.fillStyle='#f3efe6';c.fillRect(0,0,160,220);
  c.strokeStyle='#a82b27';c.lineWidth=7;c.strokeRect(8,8,144,204);
  c.textAlign='center';c.fillStyle='#a82b27';
  c.font='bold 42px Helvetica';c.fillText('NO',80,62);
  c.font='bold 27px Helvetica';c.fillText('PARKING',80,118);
  c.font='bold 24px Helvetica';c.fillText('ANYTIME',80,170)
 });
 at(-126.75,-174.55,PI);
 pole(0,.14,0,.026,2.52,iron);
 box(0,1.98,.03,.36,.50,.03,slate);
 wall(0,1.98,.05,.34,.48,0xffffff,noPark);
 trunks.push([-126.75,-174.55,.055]);
 at();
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
 // B1691, B1698-B1701. Gates have alternating slats, hinges and yellow
 // guard bollards by the latch posts.
 for(let x of [-93.74,-116.61]){
  for(let j=-16;j<=16;j++){
   box(x+j*.249,.183,-169.159,.223,1.972,.058,j%3?cream:0xf8f3e5)
  }
  for(let s of [-1,0,1]){
   box(x+s*4.227,.136,-169.166,.146,2.195,.145,cream);
   box(x+s*4.227,2.341,-169.166,.212,.049,.214,0xf9f6f1)
  }
  for(let d of [-1,1])for(let y of [.545,1.953])box(x+3.934*d,y,-169.222,.463,.065,.043,0x646159);
  pole(x,.14,-169.36,.075,1.12,0xd8b434,.075,8);
  pole(x,1.25,-169.36,.076,.05,0xe5c445,.03,8);
  box(x,.14,-169.16,8.52,.045,.11,0x736c61)
 }
 // B1688. Dark inverted-U bike hoop on the south walk beside the Soup & Sandwich porch.
 at(-78.95,-174.12);
 for(const s of [-1,1])pole(s*.28,.14,0,.025,.66,iron,.025,6);
 for(let j=0;j<8;j++){
  const a=j*PI/8,b=(j+1)*PI/8;
  quad(xyz(.28*cos(a),.8+.28*sin(a),-.022),xyz(.28*cos(b),.8+.28*sin(b),-.022),
   xyz(.28*cos(b),.8+.28*sin(b),.022),xyz(.28*cos(a),.8+.28*sin(a),.022),iron);
  quad(xyz(.25*cos(a),.8+.25*sin(a),.022),xyz(.28*cos(a),.8+.28*sin(a),.022),
   xyz(.28*cos(b),.8+.28*sin(b),.022),xyz(.25*cos(b),.8+.25*sin(b),.022),iron)
 }
 trunks.push([-78.95,-174.12,.32]);
 at();
 // F1637, R1687, R1700. Tree grates with circular trunk collars, brick edging,
 // meters, striped bays and north-side parking which stops at the garage.
 for(let x of [-120.79,-111.59,-97.3,-74.33,-54.62,-47.86]){
  at(x,-185.181);
  for(let j=-14;j<15;j++)if(Math.abs(j)>5){
   box(.052*j,.155,0,.025,.013,1.148,0x4e4944)
  }else for(let s of [-1,1])box(.052*j,.155,.446*s,.025,.013,.285,0x4e4944);
  for(let s of [-1,1])box(0,.154,.581*s,1.544,.019,.033,iron);
  for(let k=0;k<12;k++){
   const a=k*PI/6,b=(k+1)*PI/6;
   quad(xyz(.31*cos(a),.162,.31*sin(a)),xyz(.36*cos(a),.162,.36*sin(a)),
    xyz(.36*cos(b),.162,.36*sin(b)),xyz(.31*cos(b),.162,.31*sin(b)),iron)
  }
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
 // Hulfish west of the crossing follows the bend in hulfish-west.js.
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
 // Collision now follows the commercial frontage beyond the crosswalk.
 at();
 // The extended network now joins the sidewalks at both ends.
 // The north side of plot 361 has a deeper forecourt and angled
 // frontage. Its shop returns and the garage portal are in hulfish-west.js.
 // The garage continues around to Chambers and John Street Alley in
 // west-returns.js. Its Hulfish edge is oblique. The old square end
 // projected well into the service lane and onto the Chambers turn.
 const dx=44.19,dz=2.89,span=Math.hypot(dx,dz);
 const place=u=>at(-176.51-u*dx/span,-171.59-u*dz/span,PI-Math.atan2(dz,dx));
 const shop=6.61;
 place(span/2);
 box(0,.014,-.74,span,7.744,1.48,0xd6b79b,'brickwork',2.488);
 // Leave a 10.74 m opening for the gabled exit near x = −203.
 // Model recessed deck bays with concrete spandrel coping, horizontal steel
 // safety rails, interior columns and subtle ceiling light strips (Jun 2026).
 for(const [a,b,n] of [[shop,20.877,3],[31.617,span,2]])for(let i=0;i<n;i++){
  const pitch=(b-a)/n,openW=pitch-.58;
  place(a+pitch*(i+.5));
  // Lower and upper recessed garage openings with safety bars and deck slabs.
  for(const [y0,h,bars] of [[1.26,2.46,3],[4.74,1.44,2]]){
   wall(0,y0,.018,openW,h,0x272624);
   // Subtle recessed ceiling light bar and structural concrete soffit inside bay.
   wall(0,y0+h-.24,.025,openW*.52,.075,0xcbc4ae);
   box(0,y0+h-.08,.11,openW+.12,.14,.28,0xb8a894);
   // Beveled concrete sill coping along each parking level spandrel.
   box(0,y0-.12,.16,openW+.24,.15,.36,cast);
   box(0,y0-.25,.10,openW+.14,.14,.22,0xac9982);
   // Horizontal galvanized steel safety rails and vertical stanchions.
   for(let r=1;r<=bars;r++){
    box(0,y0+h*r/(bars+1),.12,openW,.035,.04,0x676b69)
   }
   for(const s of [-1,0,1])box(s*openW*.33,y0,.11,.045,h,.045,0x525553)
  }
  // Brick pier with cast-stone plinth base, intermediate band and upper capital.
  box(pitch/2-.172,.145,.203,.54,7.737,.573,0xc3a083,'brickwork',2.48);
  box(pitch/2-.172,.14,.225,.62,.52,.64,cast);
  box(pitch/2-.172,3.62,.23,.62,.16,.64,cast);
  box(pitch/2-.172,6.12,.24,.64,.22,.66,cast);
  // Continuous concrete spandrel frieze and parapet cap.
  box(0,6.163,.096,pitch-.148,.94,.179,0xbca68b);
  box(0,7.52,.13,pitch,.24,.44,cast);
  if(i===0)lantern(pitch/2-.172,3.389)
 }
 place(shop/2);
 box(0,.021,-.062,shop,6.624,.172,0xe2cdb4,'brickwork',2.57);
 window(-1.31,.568,3.338,2.164,4);window(1.689,.231,1.962,2.631,2);
 quad(xyz(-3.158,3.56,.06),xyz(2.94,3.56,.06),xyz(2.94,2.841,1.173),xyz(-3.158,2.841,1.173),0x2d4844);
 for(let i of [-1,1])window(i*1.639,4.182,1.817,1.719,2);
 cap(shop,6.677);
 // The north corner opens into the Griggs lot. Keep the view into it
 // clear from both Hulfish and the opposite walk on Witherspoon.
 at();
 for(let z of [-180.22,-179.99]){
  line(-28.21,z,36.92,.079,0xd7b865,.026)
 }
 const cars=[-157.89,-165.23,-178.38,-184.6,-191].map(x=>[x,northCurb(x)+1.192]);
 // Leave the mapped driveway into the Griggs lot clear.
 cars.push([-46.71,-183.29],[-39.6,-183.29],[-32.86,-183.29],[-19.78,-183.29]);
 cars.forEach(([x,z],i)=>{
  const slope=x< -155?northCurb(x+.5)-northCurb(x-.5):0;
  models.push([i===4?'delivery':i%2?'sedan':'estate',x,.014,z,PI/2-Math.atan(slope),[0xf5efe7,0xc6c2ba,0x332e33,0x866648][i%4]]);
  shadow(x,.027,z,6.133,2.937);
  if(x< -155||x> -35.14){
   const half=i===4?2.695:2.289;
   const depth=.925+half*slope;
   g.solids.push([x-half,z-depth,x+half,z+depth])
  }
 });
 for(let i=0;i<9;i++){
  tree(i===5?-193.463:-156.6-i*8.223,-185.863-i*.021,10.846+sin(i*1.119)*2.022,1.115);
  if(i>1)tree(i===5?-197.547:i===6?-207.842:-164.073-i*7.383,-174.298-.326*(i-2),8.376+.4*i,.973)
 }
 for(let i=0;i<7;i++){
  // Continue the canopy behind the northern Bank Street walk. The
  // former leafy backdrop ran straight across the Chambers junction.
  const x=-306.9+i*8.992;
  tree(x,i?-186.231+.437*sin(i):-196.4,10.75+2.764*sin(i*2),1.014);
  plant(x-.284,-188.359+.671*sin(i),1.459,1.815,0x6b825a,9)
 }
 for(let i=0;i<15;i++){
  const x=i<8?-184.077-i*1.94:-207.051-(i-8)*2.057;
  plant(x,-172.91+.065*(x+184.077),.836,.741,0x728459,10)
 }
 // The three western lamps and baskets share one curb line in hulfish-west.js.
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
