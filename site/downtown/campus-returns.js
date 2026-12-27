// The view back across Nassau matters from both short streets. The Madison
// projection uses the north edge of plot 53. Silhouette and tracery are
// estimates from the June 2026 Chambers view. They are background scenery.
export function campusReturns({at,xyz,wall,box,quad,pole,block,tree,plant,arch,sash,canvas,shadow,floor,trunks,streetAsset}){
 const {PI,sin,cos}=Math,trim=0xb3a28c,stone=0xd5ccba;
 function lancet(x,y,r,h,z,door=false){
  const p=(s,t)=>xyz(x+s*r*(1-t*t),y+h+t*r*1.441,z);
  const glass=door?0x44332a:0x444341;
  wall(x,y,z,2*r,h,glass,door?'base':'lite');
  for(let s of [-1,1]){
   box(x+s*(r+.067),y,z-.009,.145,h,.164,trim);
   for(let j=0;j<10;j++){
    const a=p(s,j/10),b=p(s,(j+1)/10);
    quad(a,b,xyz(x,b[1],z),xyz(x,a[1],z),glass);
    const u=t=>xyz(x+s*(r*(1-t*t)+.122),y+h+t*r*1.441+.099,z+.024);
    quad(a,b,u((j+1)/10),u(j/10),trim)
   }
  }
  box(x,y-.112,z,2*r+.398,.142,.287,trim);
  if(door){box(x,y,z+.042,.065,h,.056,0x30251e);return}
  for(let i of [-1,0,1])box(x+r*i*.463,y,z+.041,.069,h+r*(i?.86:1.368),.055,trim);
  for(let j=1;j<4;j++)box(x,y+j*h/4,z+.042,2*r,.059,.062,trim)
 }
 // Flat stretches in the base skyline have clustered mullions and projecting piers.
 at(-245,22.09,PI);
 box(0,.01,-.462,36.97,10.956,.984,stone,'masonry',2.38);
 for(let i=-4;i<=4;i++){
  const x=i*4.096;
  if(i===-1)lancet(x,.42,1.483,3.416,.121,true);
  else lancet(x,1.033,1.24,3.467,.121);
  lancet(x,6.922,.976,2.136,.121);
  box(x-2.016,.1,.125,.496,10.871,.681,stone,'masonry',1.84);
  for(const y of [1.81,6.233,10.387])box(x-2.016,y,.158,.671,.165,.835,trim)
 }
 for(const y of [6.131,10.721])box(0,y,.144,37,.227,.366,trim);
 // North projection and pinnacled roofline.
 block(-222.185,26.235,9.69,10.15,26.364,0xc0b9ae,'masonry');
 for(let i=0;i<4;i++){
  const a=i*PI/2;
  at(-222.185+4.848*sin(a),26.235+5.086*cos(a),a);
  for(let u of [-3,0,3]){
   lancet(u,17.392,.913,6.112,.133);
   lancet(u,11.553,.826,3.583,.113)
  }
  for(let j of [-1,1])for(let y of [1.511,6.75])lancet(j*2.26,y,1.096,3.038,.179);
  for(let u of [-4.407,-1.505,1.505,4.407])box(u,0,.127,.386,26.67,.779,stone,'masonry',2.11);
  for(const y of [5.983,10.972,16.782,25.625,26.357])box(0,y,.176,9.7,.205,.643,trim);
  for(let j=-3;j<=3;j++)box(j*1.256,26.35,.21,.661,.569,.58,stone,'masonry',2);
  pole(4.294,26.23,.028,.648,2.282,trim,.526,8);pole(4.294,28.5,.028,.52,1.577,trim,.035,8)
 }
 at();for(let j=0;j<9;j++)plant(-261+j*4.086,19.91,.941,1.103,0x78914d,9);
 // Church portico and a shaded yard beyond the drive instead of a sky gap.
 at(-105.8,26.462,PI);
 for(let x of [-12.72,12.72]){
  wall(x,2,.13,2.065,5.895,0x59524a,'lite');arch(x,7.905,1.028,.221,.075,.252,0xf4edda,0x656460);
  for(let y of [2.924,3.958,4.992,6.026,7.06])box(x,y,.189,2.111,.078,.096,0xeee6da);
  for(let s of [-1,0,1])box(x+s*.619,2,.191,.088,5.92,.094,0xeee6da)
 }
 for(let x of [-4.21,0,4.21]){
  box(x,1.086,.987,2.31,4.333,.145,0x57564e);
  for(let j of [-1,1])for(let y of [1.378,3.044])box(x+j*.539,y,1.073,.887,1.461,.131,0x746a5c);
  arch(x,5.407,1.153,.236,1.154,1.321,0xebe5d8,0x4a4d4a)
 }
 for(let [x,z,h] of [[-123,24,17.8],[-128,30,19],[-132.77,38,17.9],[-146.8,28.6,15.7],[-128.56,53.28,18.49],[-12,32,19],[17,34,18],[8.5,44,19],[-9,49,22]])tree(x,z,h,1.38);
 at();
 for(let i=0;i<24;i++){
  const x=-153.33+i*1.74;
  plant(x,50.17,1.834,2.94,0x8ea260,7);plant(x,53.27,5.971,4.17,0x7b8b6e,7)
 }

 // Church flank and hotel, viewed in both directions from 2 Chambers.
 // Use leaded diamonds over a mottled glass wash for the tall nave windows.
 const dark=0x333637,cream=0xf0ebe2;
 function member(x,y,u,v,z,w,c){
  const a=(v-y)*w/(2*Math.hypot(u-x,v-y)),b=(x-u)*w/(2*Math.hypot(u-x,v-y));
  quad(xyz(x+a,y+b,z),xyz(u+a,v+b,z),xyz(u-a,v-b,z),xyz(x-a,y-b,z),c)
 }
 const lead=canvas('Chambers purple leaded glass',512,512,(c,w,h)=>{
  c.fillStyle='#4c4853';c.fillRect(0,0,w,h);
  for(let i=-1;i<=16;i++)for(let j=-1;j<17;j++){
    const x=(2*j+i%2)*16,y=32*i;
    c.beginPath();c.moveTo(x,y+31);c.lineTo(x+15,y);c.lineTo(x,y-31);c.lineTo(x-15,y);c.closePath();
    c.fillStyle=['#766987','#8b7895','#686884','#817285','#554f64','#916a67','#6c7589','#77627c'][(4*i*i+3*j+7*i*j+127)&7];c.fill();
    c.lineWidth=2.1;c.strokeStyle='#35333e';c.stroke()
  }
 });
 at(-237.65,-44,-PI/2);
 for(let i=-2;i<=3;i++){
  let u=i*4.218+.611;
  lancet(u,2.367,1.162,5.813,.121);
  wall(u,2.374,.134,2.303,5.79,0xf6e9e9,lead,1.11,2.81);
  box(u,2.133,.174,2.828,.19,.499,trim);
  let v=u-2.013;
  box(v,.073,.304,.551,10.982,.713,0xb4a693,'masonry',1.611);
  for(let y of [.621,2.27,8.198,10.892])box(v,y,.323,.688,.183,.817,trim);
  for(let j of [-1,1]){
   const x=u+j*.603;
   lancet(x,.608,.37,1.015,.113)
  }
 }
 for(let i of [-27.11,-22.317]){
  at(-237.432,i,-PI/2);
  lancet(0,12.52,1.309,4.252,.163);wall(0,12.573,.178,2.602,4.146,0xe1dcd9,lead,1.1,1.84)
 }
 at(-238.197,-58.244,-PI/2);
 box(0,.017,-4.95,7.676,10.66,9.968,0xafa18d,'masonry',2.14);
 quad(xyz(-3.838,10.61,.03),xyz(3.838,10.61,.03),xyz(0,16.32,.03),xyz(0,16.32,.03),0xab9f90,'masonry',3.41,2.5);
 for(let side of [-1,1]){
   quad(xyz(side*4.091,10.459,.43),xyz(0,16.566,.43),xyz(0,16.566,-12),xyz(side*4.091,10.459,-12),0x55575f);
   member(side*4.091,10.46,0,16.56,.431,.225,cream);
   box(side*3.426,0,.2,.595,10.571,.64,stone,'masonry',2.06)
 }
 lancet(0,.222,1.552,2.827,.158,true);lancet(0,6.382,1.846,3.998,.173);
 wall(0,6.395,.192,3.651,3.97,0xe8e3e1,lead,1.42,1.61);
 for(let z of [-31.38,-41.86,-48.58,-54.33])tree(-238.464,z,5.49+sin(z),.856);
 at();
 for(let i=0;i<19;i++)plant(-238.122,-29.15-i*1.39,.728,.841,0x85975e,6);
 pole(-234.91,.173,-15.963,.082,2.48,0x645144,.052,8);
 for(let i=0;i<6;i++)plant(-234.91+.83*sin(i*3.11),-15.963+.65*cos(i*2.38),3.1+.43*sin(i),1.49,0x814658,9);

 // Separate Graduate blade faces read down the avenue, with brackets
 // behind the sign and a narrow brass frame inset into the outer edges.
 const blade=canvas('Graduate projecting blade',152,1920,(c,w,h)=>{
  c.fillStyle='#24272e';c.fillRect(0,0,w,h);
  c.strokeStyle='#d3af78';c.lineWidth=4;c.strokeRect(7,7,w-14,h-14);
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff1d1';c.font='bold 132px Georgia';
  for(let i=0;i<8;i++)c.fillText('GRADUATE'[i],76,132+i*235,116)
 });
 for(let s of [-1,1]){
   at(-250.13,-13.013,s*PI/2);wall(0,4.215,.601,.54,8.099,cream,blade)
 }
 at(-250.13,-13.7);
 for(let y of [4.67,8.165,11.784])box(0,y,.223,.292,.109,.448,dark);

 // White framed fixed glazing next to the hotel entrance, followed by
 // a lower brick wing with a decorative lozenge beneath the coping.
 at(-248.8,-28.3,PI/2);
 for(let x of [-1.664,1.664])sash(x,1.523,.602,1.858,.307,2,2,'glazing',cream);
 for(let i=0;i<5;i++){
  let u=2.6+(i+.5)*2.35;
  sash(u,1.976,.724,2.377,.275,2,3,'glazing',cream);
  box(u,3.203,.328,2.349,.156,.386,cream)
 }
 box(0,3.336,.445,5.434,.182,1.121,cream);
 for(let u of [-2.407,2.407]){
  box(u,.146,.694,.297,3.208,.296,cream);
  for(let y of [.154,3.138])box(u,y,.694,.415,.205,.425,cream)
 }
 for(let [z,l,h,n] of [[-52.872,13.224,6.358,4],[-69.711,20.454,14.742,6]]){
  at(-248.8,z,PI/2);box(0,0,-7.43,l,h,14.86,0xfff2d7,'redbrick',2.39);
  for(let y of [.68,h-.56,h-.16])box(0,y,.089,l,.155,.387,cream);
  for(let j=0;j<n;j++){
    const u=l*((j+.5)/n-.5);
    sash(u,2.53,.874,2.518,.065,3,2,'glazing',cream);
    if(n===4){
      for(let d of [.423,.288])quad(xyz(u-d,4.936,.19-d*.1),xyz(u,4.936+d,.19-d*.1),xyz(u+d,4.936,.19-d*.1),xyz(u,4.936-d,.19-d*.1),d>.3?cream:0x964c3d)
    }else for(let y of [4.438,7.694,10.95])sash(u,1.67,y,2.121,.064,2,3,'lite',cream)
  }
 }
 for(let i of [-3,-2,-1,1,2,3])tree(-243+6.4*i,-85.63-7.38*cos(i*4.32),16.1+sin(i)*2,1.56);
 for(let i of [-236.43,-250.17])tree(i,-62.94,12.77,1.06);
 // The escape ladder and two grated platforms on the exposed ZOË return.
 at(-209,-21.35,-PI/2);
 for(let y of [4.411,7.616]){
   box(.56,y,.77,6.27,.097,1.202,dark);
   for(let v of [.979,.46])box(.56,y+v,1.35,6.27,.041,.064,dark);
   for(let i=0;i<=26;i++)box(-2.521+i*.237,y,1.35,.027,1.004,.037,dark);
   for(let u of [-2.32,.417,3.133])for(let j=0;j<14;j++)box(u,y-.78+j*.057,.282+.08*j,.051,.091,.104,dark)
 }
 for(let [x,u,y] of [[3.064,-1.786,4.411],[-1.786,3.064,7.616]]){
  for(let z of [.516,1.081]){
   member(x,y,u,y+3.205,z,.124,dark);member(x,y+.921,u,y+4.126,z,.065,dark)
  }
  for(let i=0;i<17;i++){
   const t=i/17;box(x+(u-x)*t,y+t*3.205,.835,.282,.053,.623,dark);
   box(x+(u-x)*t,y+t*3.205,1.081,.033,.931,.036,dark)
  }
 }
 at(-211.86,-12.92);
 for(let i=0;i<5;i++){
  box(0,.574,i*.105,2.122,.062,.091,cream);box(0,.709+i*.11,-.044-.018*i,2.122,.094,.051,cream)
 }
 for(let j of [-1,1]){
   box(j*.788,.147,.224,.103,.428,.431,cream);
   trunks.push([-211.86+j*.788,-12.7,.111])
 }
 at(-215.66,-13.85);
 for(let u of [-.824,.824])box(u,.114,0,.118,1.792,.147,dark);
 box(0,.635,0,1.793,1.197,.162,dark);box(0,.705,.096,1.627,1.043,.043,cream);
 box(0,1.236,.119,1.269,.388,.019,0x616e87);
 for(let i=0;i<3;i++)box(0,.838+i*.109,.124,1.184-.11*i,.033,.011,0x505154);
 for(let x of [-215.6,-211,-201.8,-193.49,-151.48,-129.55,-88.1,-34.5,-19.7,9.881])tree(x,14.72+.82*sin(x),16.478+1.64*cos(x*7),1.442);
 at()

 // The Museum Store wraps onto the west drive. Align the pediment to
 // the return in green-drive.js and carry the pitched roof westward.
 at(-129.4,-19.25,PI/2);
 quad(xyz(-6.238,14.85,.001),xyz(6.238,14.85,.001),xyz(0,18.198,.001),xyz(0,18.198,.001),0xf6ddc3,'brickwork',5.81,1.589);
 for(let s of [-1,1]){
   let u=6.463*s;
   quad(xyz(u,14.82,.243),xyz(0,18.328,.243),xyz(0,18.328,-11.69),xyz(u,14.82,-11.69),0x544d47);
   member(u,14.82,0,18.328,.25,.206,cream);
   member(u*.971,14.69,0,18.122,.244,.083,trim)
 }
 arch(0,15.32,1.304,.117,.069,.214,cream,0x575551);
 for(let i=1;i<8;i++)member(0,15.324,1.296*cos(i*PI/8),15.324+1.296*sin(i*PI/8),.192,.052,cream);
 box(0,15.24,.154,3.014,.096,.233,cream);
 at(-133.2,-13);
 for(let side of [-1,1]){
  const x=2.411*side;
  sash(x,2.37,.537,2.246,.303,3,2,'glazing',cream);
  quad(xyz(x-1.364,2.502,1.12),xyz(x+1.364,2.502,1.12),xyz(x+1.364,3.113,.256),xyz(x-1.364,3.113,.256),0xb0a89a);
  box(x,2.214,1.12,2.716,.292,.063,0xbab4a9);
  box(x,2.205,1.126,2.73,.039,.077,cream);
  box(side*3.678,.146,.301,.215,3.547,.43,cream)
 }
 sash(0,1.598,.247,2.587,.369,2,3,'glazing',cream,true);
 box(0,2.952,.407,7.591,.674,.302,cream);
 const museum=canvas('Museum Nassau plaque',1232,147,(c,w,h)=>{
  c.fillStyle='#625e56';c.fillRect(0,0,w,h);
  c.font='600 85px Georgia';c.fillStyle='#fefdf5';c.textAlign='center';c.fillText('MUSEUM STORE',616,104,1172)
 });
 wall(0,3.027,.563,3.856,.466,cream,museum);
 // Stair handrails with returns to the upper landing, across the avenue.
 for(let x of [-114.51,-108.63,-102.97,-97.09]){
  at(x,21.96,-PI/2);
  for(let i=0;i<4;i++)pole(-2.052+i*.719,i*.322,0,.038,1.096,dark);
  for(let k of [1.067,.631]){
   member(-2.291,k-.088,.081,k+1.011,.001,.066,dark);
   for(let j=0;j<32;j++)box(-2.246+j*.076,k-.061+j*.035,0,.114,.049,.065,dark);
   box(.797,k+.994,0,1.49,.069,.073,dark)
  }
  pole(1.499,1.043,0,.038,1.021,dark)
 }
 at();
 // PNC windows sit in deep cut stone reveals. A layered sky reflection
 // occupies the upper panes. The ground-floor panes show lobby fixtures.
 const office=canvas('Nassau bank lobby',384,448,(c,w,h)=>{
   const panel=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
   const glow=c.createLinearGradient(0,0,0,h);
   glow.addColorStop(0,'#323739');glow.addColorStop(.49,'#737068');glow.addColorStop(1,'#2e3437');
   panel(0,0,w,h,glow);panel(0,117,w,141,'#192527');
   for(let j=0;j<4;j++){
    panel(j*121,40,92,6,'#e2d5b7');panel(j*121,126,102,106,'#556062');
    panel(j*121+14,261,72,45,'#23292a');panel(j*121+39,294,14,32,'#26282a')
   }
   panel(0,314,w,122,'#4a3930');panel(0,314,w,9,'#edddbe');
   panel(0,0,w,h,'#38526065');panel(0,84,w,122,'#8db4c336');
   c.fillStyle='#c7d8dc24';c.beginPath();c.moveTo(0,0);c.lineTo(157,0);c.lineTo(294,448);c.lineTo(137,448);c.fill()
 });
 for(let [x,z,a,w,n]of [[-60.5,-14.4,0,22.2,7],[-71.6,-23.9,-PI/2,19,6]]){
   at(x,z,a);
   for(let i=0;i<n;i++)for(let j=0;j<3;j++){
    const u=w*((i+.5)/n-.5);
    wall(u,5.147+3.047*j,.134,1.288,1.753,0x80a6c1,'west pane');
    box(u,5.165+3.047*j,.126,.043,1.733,.059,cream)
   }
   for(let i=0;i<2*n;i++)wall(w*((i+.5)/(2*n)-.5),14.946,-.053,w/(2*n)-.114,2.235,0x9bb6cc,'west pane')
 }
 at(-60.5,-14.4);
 for(let side of [-1,1])for(let i=-2;i<=2;i++){
  const x=side*7.083+i*1.543;
  wall(x,.563,.156,1.476,2.163,cream,office);
  wall(x,.563,.172,1.476,2.163,0x8bb0b6,'west pane')
 }
 // Mechanical poster cabinet and planted curb urn on the approach.
 at(-22.155,-9.826);
 pole(0,.158,0,.316,1.85,dark,.316,12);
 for(let y of [.17,1.891,1.985])pole(0,y,0,.392,.092,dark,.389,12);
 for(let i=0;i<12;i++){
   let a=i*PI/6;
   at(-22.155+.322*sin(a),-9.826+.322*cos(a),a);
   for(let j=0;j<3;j++){
    box(0,.358+j*.49,.001,.156,.47,.006,[0x4b637c,0xcc754f,0x789883,0xe0c677][(i+3*j)%4]);
    for(let k=0;k<3;k++)wall(0,.421+j*.49+k*.037,.007,.128-k*.021,.016,cream)
   }
 }
 trunks.push([-22.155,-9.826,.39]);at();
 pole(-22.155,2.072,-9.826,.386,.145,dark,.013,12);
 streetAsset('litter',-23.495,-9.52,0,.332);
 at();
 for(let [x,z] of [[-20.45,-9.55],[-13.27,-9.043]]){
  pole(x,.145,z,.272,.191,dark,.169);pole(x,.323,z,.151,.36,dark,.091);
  pole(x,.677,z,.129,.398,dark,.501,12);
  plant(x,z,1.101,.517,0x978961,12);trunks.push([x,z,.314]);
  for(let i=0;i<47;i++){
   const u=x+sin(i*6.81)*.428,v=z+cos(i*2.341)*.427;
   pole(u,1.082+.134*sin(i),v,.059,.057,i%3?0xeeede1:0x975ea4,.071,5)
  }
 }

 // Secondary tree line behind the gate and the side street vanishing points.
 for(let [x,z] of [[-35,21.46],[-49,20.7],[-54,24.33],[-60,27.96],[-37,29.21],[14,23.6],[26,30.29],[-23,27.31],[21.34,19.65],[-29.8,26.55]]){
  tree(x,z,16.91+sin(x),1.29);plant(x,z,3.28,4.215,0x74835b,10)
 }
 for(let [x,z] of [[-243,-112],[0,-138]])for(let i=-3;i<=3;i++){
  plant(x+i*3.17,z+sin(i*2.89)*2.1,1.899,3.88,0x7b845d,11);
  plant(x+i*3.07,z-2.88*cos(i),6.976,6.12,0x718255,11)
 }
 at()
}
