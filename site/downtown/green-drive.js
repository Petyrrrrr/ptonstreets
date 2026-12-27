// 7 Palmer Square West, June 2026. Face east across the one-way drive.
// Frontages, rooflines and turn arrows are proportional estimates from the panorama.
export function greenDrive(g){
const {at,xyz,quad,box,wall,floor,pole,bay,cornice,sash,arch,lantern,interior,canvas,shadow,solids,trunks,models,directory,badge,awn,beam,gable,pitchRoof,chimney,dormer,basket}=g;
const {PI,cos,sin}=Math,edge=-129.4,cream=0xfcf8ed,brick=0xdeb9a6,iron=0x252826;
function frontage(name,s,n,h,tone){
 const width=s-n,z=(n+s)/2;
 at(edge,z,PI/2);box(0,0,-6.499,width,h,12.998,tone,'brickwork',2.25);
 solids.push([edge-13,n,edge,s]);cornice(width,h-.167);
 directory.push({name,x:edge,z,nx:1,nz:0,width});
 return width
}
function showcase(x,w,y,h,columns=3,project=.21){
 box(x,.146,project/2,w+.167,y-.146,project,cream);
 sash(x,w,y,h,project-.035,columns,2,[interior(1,0),'glazing',interior(1,2)],cream);
 wall(x,y+.027,project+.113,w,h-.067,0xa6bcc6,'west pane');
 box(x,y-.086,project,w+.17,.083,.254,cream)
}
// Side return of the Museum Store on Nassau, with the round-headed doorway.
at(edge,-19.25,PI/2);
for(let j=0;j<3;j++)for(let i of [-4.32,-1.84,1.84,4.32]){
 const y=4.58+j*3.38;
 bay(i,y,1.155,1.882);
 if(!j)for(let side of [-1,1]){
  let u=i+.913*side;
  box(u,y,.101,.5,2.01,.109,cream);
  for(let k=0;k<12;k++)box(u,y+.108+k*.148,.164,.409,.028,.029,0xd1d2ca)
 }
 if(j>0&&i===1.84){
  box(i,y+.05,.316,.644,.387,.412,0xe8e7e0);
  for(let k=0;k<6;k++)box(i,y+.114+k*.046,.526,.568,.018,.018,0x837f77)
 }
}
cornice(12.51,3.932);cornice(12.51,14.74);
showcase(-1.61,7.46,.536,2.32,6,.32);
box(-1.61,2.936,.246,7.874,.477,.498,cream);
badge('PRINCETON UNIVERSITY ART MUSEUM STORE',-1.61,3.024,.504,7.198,.282,'#625e56','#fcfcf5','600 86px Georgia');
sash(4.02,1.564,.282,2.18,.05,2,3,'glazing',cream,true);arch(4.02,2.483,.829,.194,.036,.276,cream,0x2a3030);
for(let i=1;i<=3;i++)beam(4.02,2.48,4.02+.818*cos(i*PI/4),2.48+.818*sin(i*PI/4),.203,.037,.072,cream);
// Fanlight surrounds a painted panel door, not a second display.
box(4.02,.194,.182,1.169,2.234,.115,0x22272a);
for(let x of [3.755,4.285])for(let y of [.339,1.012,1.701]){
 box(x,y,.24,.435,.568,.036,0x41403c);
 box(x,y+.028,.26,.399,.511,.039,0x272624)
}
box(4.456,1.168,.29,.043,.243,.04,0xccac6e,'brass');
lantern(2.7,2.52);
// Low white clapboard, two half dormers and black shutters.
let w=frontage('VERONICA BEARD',-25.5,-32.51,6.46,cream);
for(let i=0;i<32;i++)box(0,.181+i*.193,.042,w,.183,.087,cream);
pitchRoof(0,6.398,-6.5,w,13.392,5.357,0x85827e);
for(let i of [-1,1]){
 dormer(i*1.786,6.782,-.61,1.237,1.338);
 bay(i*2.048,3.771,1.014,1.844,true);
 showcase(i*1.945,2.481,.432,2.278,3)
}
bay(0,3.771,1.016,1.844);sash(0,1.245,.228,2.48,.016,1,3,'glazing',cream,true);
box(0,2.889,.196,w,.482,.37,cream);badge('VERONICA BEARD',0,2.948,.397,4.541,.345,'#fcf8ed','#202426','italic bold 99px Georgia');
// Faherty’s paired windows and pediment, four dormers over five red-shuttered bays.
w=frontage('FAHERTY',-32.51,-46.48,10.15,brick);
box(0,3.659,.02,w-.38,6.438,.057,0xe7c9a3,'stucco',2.7);
pitchRoof(0,10.17,-6.5,w,13.41,3.783);
for(let j=0;j<2;j++)for(let i=-2;i<=2;i++){
 const x=2.577*i,y=4.07+j*3.033;
 bay(x,y,1.179,1.81,0x98554a);
 if((j+i)%3===0){
  box(x+.085,y+.06,.321,.664,.447,.428,0xdad9ce);
  for(let k=0;k<6;k++)box(x+.085,y+.138+.043*k,.539,.549,.021,.022,0x736c5d)
 }
}
for(let i=-17;i<=17;i++)box(i*.39,9.838,.232,.163,.203,.216,cream);
for(let i of [-1,1]){
 for(let j=0;j<14;j++)box(i*(w/2-.156),3.531+j*.451,.065,j%2?.337:.51,.444,.12,brick,'brickwork',2.25);
 chimney(i*5.919,-5.186,14.073,1.006,1);
 for(let j of [1.559,4.726]){
  dormer(i*j,10.526,-.499,1.439,1.715);
  arch(i*j,11.803,.52,.063,-.414,-.283,cream,0x55575a)
 }
 const x=i*4.116;
 showcase(x,4.65,.493,2.412,4,.273);
 box(x,2.939,.161,4.978,.165,.507,cream);
 awn(x,2.461,.324,4.793,1.242,.558,'#496990','FAHERTY','#fdf6de','italic bold 87px Georgia');
 for(let j=-10;j<=10;j++){
  const a=x+j*.226;
  for(let k=0;k<5;k++){
   const p=i=>xyz(a+.111*cos(i*PI/5),2.464-.07*sin(i*PI/5),1.587);
   quad(p(k),p(k+1),xyz(a-.111,2.464,1.587),xyz(a+.111,2.464,1.587),0x496990)
  }
 }
 lantern(i*1.117,2.328);
 box(.714*i,.155,.162,.156,2.488,.317,cream)
}
box(0,.161,.061,1.336,2.393,.124,0x82463b);
for(let i of [-1,1])for(let y of [.431,1.452])box(i*.304,y,.152,.506,.794,.079,0x935146);
box(.478,1.118,.239,.053,.167,.056,0xdaa963,'brass');
arch(0,2.45,.615,.13,.03,.277,cream,0xf8f4ec);
gable(0,2.774,.31,2.029,.736,cream,'base',.407);
// White shop windows wrap the brick corner at Palmer Square South.
w=frontage('HERMÈS',-46.48,-59.25,11.57,0xe3c4a7);
// Three shuttered bays turn the corner. A fourth storey, recessed
// behind the gutter, is visible in both 7 Palmer West and 1 Palmer South.
for(let j of [0,1])for(let i=0;i<7;i++){
 let x=-5.303+i*1.776,y=4.596+j*3.236;
 bay(x,y,.989,1.81);
 if(j?i>=4:i<4)for(let side of [-1,1]){
  const u=x+side*.718;
  box(u,y,.103,.316,1.93,.116,0x283432);
  for(let k=0;k<13;k++)box(u,y+.094+k*.137,.168,.262,.033,.033,0x1d2221);
 }
 if((j===1&&i===2)||(!j&&i===0)){
  box(x,y+.023,.301,.569,.416,.32,0xe2e1d9);
  for(let k=0;k<5;k++)box(x,y+.088+k*.052,.472,.486,.021,.021,0x726f66)
 }
}
box(1.146,.156,.129,.104,11.359,.134,0x4a403a);
for(let y of [3.516,6.985])box(0,y,.047,w,.093,.145,0x957b67);
box(0,11.588,-6.505,w+.01,.129,13.167,0x4f4943);
box(3.057,11.641,-6.274,6.266,2.364,9.921,0xf6f1e8,'stucco',1.764);
box(3.057,13.91,-6.274,6.861,.206,10.529,0x514f47);
box(3.057,13.837,-6.274,6.673,.092,10.463,cream);
chimney(2.182,-8.239,14.861,1.236,0);
for(let i=0;i<2;i++)sash(1.478+i*2.991,.939,11.962,1.585,-1.293,1,4,'lite',cream);
for(let i=0;i<3;i++){
 at(edge-6.275,-59.064,PI);
 sash((i-1)*2.873,.939,11.962,1.585,.026,1,4,'lite',cream)
}
at(edge,-52.865,PI/2);
for(let [x,d] of [[-3.52,4.944],[2.509,3.2]]){
 showcase(x,d,.538,2.228,x<0?4:3,.36);
 box(x,2.83,.335,d+.151,.263,.695,cream)
}
sash(-.065,1.412,.241,2.531,.058,2,3,'glazing',cream,true);
gable(-.065,2.911,.904,2.211,.724,cream,'base',.994);
box(-.065,2.73,.375,2.28,.276,1.188,cream);badge('HERMÈS',-.065,2.76,.979,1.777,.225,'#fcf8ed','#22241f');
// Short quarter-round window by the Palmer Square South corner.
sash(5.122,1.343,.481,1.736,.08,2,2,'glazing',cream);
arch(5.122,2.294,.702,.131,.08,.276,cream,0x3c4242);
for(let i=1;i<=3;i++)beam(5.122,2.29,5.122+.697*cos(i*PI/4),2.29+.697*sin(i*PI/4),.212,.031,.057,cream);
box(5.122,.147,.13,1.57,.278,.306,cream);
// Two outbound turn lanes share the curb with a short row of parallel stalls.
const ink=0xf3eee1;
const only=canvas('Drive ONLY',512,512,c=>{
 c.fillStyle='#fff';c.font='900 171px Helvetica';c.textAlign='center';c.scale(1,2.94);c.fillText('ONLY',256,148,484)
},'leaf');
at();
floor(-120.06,.02,-19.49,.118,12.97,ink);
for(let z of [-9.119,-11.139,-12.95])floor(-121,.024,z,8.315,z===-12.95?.347:.128,ink);
for(let s of [-1,1]){
 const x=-120.06+s*1.567;
 at(x,-19.715,PI);floor(0,.026,0,2.125,2.826,ink,only);
 at();
 for(let z of [-26.337,-17.938]){
  floor(x,.025,z+.812,.238,1.67,ink);
  for(let i=0;i<12;i++){
   const p=(k,r)=>[x+s*(.887-r*cos(k*PI/24)),.025,z+1.619+r*sin(k*PI/24)];
   quad(p(i,.767),p(i,.999),p(i+1,.999),p(i+1,.767),ink)
  }
  const tip=[x+s*1.527,.025,z+2.51];
  quad(tip,[x+s*.685,.025,z+1.99],[x+s*.685,.025,z+3.028],tip,ink)
 }
}
for(let j=0;j<=6;j++){
 const z=-58.541+j*6.4;
 floor(-124.178,.019,z,1.942,.073,ink);floor(-123.21,.019,z,.065,.531,ink);
 if(j>=6)continue;
 const t=z+3.2;
 models.push([j===0||j===2||j===5?'estate':'sedan',-124.137,.007,t,PI,[0xeeeeef,0xb4babe,0x6997a1,0xf5f7ef,0xfafcfb,0x252728][j]]);
 solids.push([-125.021,t-2.156,-123.253,t+2.156]);
 shadow(-124.137,.033,t,3.161,6.201);shadow(-124.137,.035,t,2.341,5.531)
}
const sign=canvas('Green lane signs',384,768,(c,w,h)=>{
 c.fillStyle='#fcfaf1';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle='#252a2a';c.lineWidth=7;
 c.strokeRect(9,9,366,365);c.strokeRect(9,394,366,365);
 c.font='bold 61px Arial';c.textAlign='center';
 for(let [s,y]of [['LEFT LANE',106],['MUST',218],['TURN LEFT',332]])c.fillText(s,192,y,302);
 for(let d of [-1,1]){
  const x=192+82*d;
  c.fillText('ONLY',x,721,138);c.lineWidth=27;c.beginPath();c.moveTo(x,609);c.quadraticCurveTo(x,538,x+45*d,502);c.stroke();
  c.beginPath();c.moveTo(x+72*d,445);c.lineTo(x+66*d,553);c.lineTo(x-28*d,478);c.fill()
 }
});
at(-116.328,-28.933,PI-.068);pole(0,.147,-.063,.038,2.531,iron);box(0,1.371,0,.686,1.371,.036,0x98968e);wall(0,1.375,.025,.678,1.356,0xffffff,sign);
trunks.push([-116.328,-28.933,.093]);
const halt=canvas('Green stop',256,256,c=>{
 for(const [col,r]of [['#fdf7e9',134],['#a72a22',127]]){
  c.fillStyle=col;c.beginPath();
  for(let i=0;i<8;i++){let a=(i+.5)*PI/4;c.lineTo(128+r*cos(a),128+r*sin(a))}
  c.closePath();c.fill()
 }
 c.fillStyle='#fff';c.font='bold 75px Helvetica';c.textAlign='center';c.fillText('STOP',128,156,207)
},'leaf');
for(let x of [-126.21,-115.56]){at(x,-9.93,PI);wall(0,1.97,.103,.736,.736,0xffffff,halt)}
for(let z of [-48.72,-23.75])basket(-116.22,z,PI/2);
at()
}
