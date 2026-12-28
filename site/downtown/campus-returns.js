// North-side return walls seen from the campus walks. The buildings on
// the south side of Nassau have their own elevations in west-campus.js.
export function campusReturns({at,xyz,wall,box,quad,pole,tree,plant,arch,canvas,shadow,floor,solids,trunks,streetAsset}){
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
 // Leave a gap at the arched door and the ramp beside Madison Hall.
 at();for(let j=0;j<9;j++)plant(-278.23+j*2.532,19.18,.941,1.103,0x78914d,9);
 for(let [x,z,h] of [[-125.1,20.34,17.8],[-130.8,31.2,19],[-132.77,38,17.9],[-146.8,28.6,15.7],[-130.3,53.28,18.49],[-12,32,19],[17,34,18],[8.5,44,19],[-9,49,22]])tree(x,z,h,1.38);
 at();
 for(let i=0;i<24;i++){
  const x=-150.98+i*.41;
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
 // The June 2026 eastward view opposite the hotel separates a low
 // gridded arch from the smaller pair of timber doors to its left.
 solids.push([-238.231,-62.082,-228.264,-54.406]);
 lancet(-2.145,.244,.782,2.117,.172,true);
 for(let j of [-1,1]){
  box(-2.145+j*.369,.396,.194,.534,.771,.069,0x67483a);
  box(-2.145+j*.369,1.307,.194,.534,.839,.069,0x67483a)
 }
 lancet(.561,.651,1.281,1.729,.158);
 for(let i of [-1,0,1]){
  const h=i?2.886:4.127,r=i?.566:1.057,x=i*1.939;
  lancet(x,5.619,r,h,.175);
  wall(x,5.632,.192,r*2-.045,h-.019,0xe8e3e1,lead,r*1.016,h/2.254)
 }
 // Blind roundel in the stone gable below the coping.
 const p=(r,t,f)=>xyz(r*cos(t),12.618+r*sin(t),f);
 for(let i=0;i<28;i++){
  const a=i*PI/14,b=(i+1)*PI/14;
  quad(p(.708,a,.131),p(.708,b,.131),p(0,b,.131),p(0,a,.131),0x817462);
  quad(p(.708,a,.183),p(.914,a,.183),p(.914,b,.183),p(.708,b,.183),trim)
 }
 // Lower rear wing and narrow entrance before the raised stone office.
 at(-235.379,-65.748,-PI/2);
 box(0,.104,-13.363,7.501,6.461,26.726,0xafa18d,'masonry',2.15);
 solids.push([-235.379,-69.499,-208.653,-61.997]);
 box(0,6.372,.119,7.619,.179,.334,stone);
 for(let s of [-1,1]){
  const u=s*1.107;
  wall(u,3.368,.038,1.083,1.667,cream);
  wall(u,3.447,.057,.935,1.531,0x635e52,'lite');
  wall(u,4.208,.067,.951,.062,cream);
  box(u,3.284,.068,1.183,.131,.242,trim)
 }
 box(0,.128,.021,1.813,2.771,.174,trim);
 wall(0,.19,.121,1.542,2.454,0x524137,'glazing');
 box(0,.19,.132,.061,2.458,.061,0x382d24);
 box(-1.683,.135,.068,.198,5.954,.309,stone);
 for(let z of [-31.38,-41.86,-48.58,-54.33])tree(-238.464,z,5.49+sin(z),.856);
 at();
 for(let i=0;i<19;i++)plant(-238.122,-29.15-i*1.39,.728,.841,0x85975e,6);
 pole(-234.91,.173,-15.963,.082,2.48,0x645144,.052,8);
 for(let i=0;i<6;i++)plant(-234.91+.83*sin(i*3.11),-15.963+.65*cos(i*2.38),3.1+.43*sin(i),1.49,0x814658,9);

 // The Chambers lobby is farther north, opposite the gabled transept.
 // Its canopy, high casements and guest floors are in twenty-nassau.js.
 // The former screen crossed the lane and put trunks inside the new
 // Chambers buildings. Retain the tree count beside the open lots.
 for(const [x,z,h,w] of [
  [-280.48,-88.186,14.45,1.032],[-288.712,-91.29,12.71,1.141],
  [-249.362,-85.799,7.46,.718],[-236.99,-100.773,8.39,.774],
  [-236.206,-80.009,6.228,.721],[-218.714,-83.82,8.747,.874],
  [-238.378,-63.17,6.417,.723],[-247.585,-82.597,7.4,.699]
 ])tree(x,z,h,w);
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
 // The tall crowns stand to either side of the portico and the gates.
 for(const [x,z,w,h] of [[-210.639,13.27,.539,13.735],[-152.45,16.38,.75],[-131.35,22.91,1.14],
   [-110.88,13.28,1.07],[-62.33,20.16,1.22],[-86.7,24.58,.853],[-39.45,15.65,.914]]){
  tree(x,z,h??(16.478+1.64*cos(x*7)),w)
 }
 for(let x of [-34.5,-19.7,9.881])tree(x,14.72+.82*sin(x),16.478+1.64*cos(x*7),1.442);
 at()

 // The Museum Store wraps onto the west drive. Align the pediment to
 // the return in green-drive.js and carry the pitched roof westward.
 at(-129.4,-19.25,PI/2);
 quad(xyz(-6.238,14.85,.001),xyz(6.238,14.85,.001),xyz(0,18.198,.001),xyz(0,18.198,.001),0xf6ddc3,'brickwork',5.81,1.589);
 // W609–10 and the higher oblique view from the Green show the
 // chimneys joined above the ridge. Keep the fanlight in front of the
 // brickwork and end the white rake where it meets each outside stack.
 for(let s of [-1,1]){
   const u=6.463*s,t=3.563*s;
   // The eaves follow Nassau's angled frontage to the party wall.
   const end=s<0?u+.816:u;
   quad(xyz(u,14.82,.243),xyz(t,16.394,.243),xyz(t,16.394,-17.81),xyz(end,14.82,-17.81),0x544d47);
   quad(xyz(t,16.394,-.088),xyz(0,18.328,-.088),xyz(0,18.328,-17.81),xyz(t,16.394,-17.81),0x544d47);
   member(u,14.82,t,16.394,.25,.206,cream);
   member(u*.971,14.69,t,16.174,.244,.083,trim)
 }
 const stack=0xe2bba5;
 box(0,16.252,-.548,7.186,2.412,1.167,stack,'brickwork',2.15);
 for(let s of [-1,1]){
   const u=2.434*s;
   box(u,18.657,-.546,2.318,1.753,1.169,stack,'brickwork',2.15);
   box(u,20.38,-.55,2.398,.112,1.266,0xaf907b,'redbrick',2.15);
   box(u,20.478,-.55,2.454,.072,1.299,0x9b8d7d)
 }
 arch(0,15.32,1.304,.117,.069,.214,cream,0x575551);
 for(let i=1;i<8;i++)member(0,15.324,1.296*cos(i*PI/8),15.324+1.296*sin(i*PI/8),.192,.052,cream);
 box(0,15.24,.154,3.014,.096,.233,cream);
 // The narrow Nassau display is in palmer-front.js. The wider display
 // and arched entry continue along the drive in green-drive.js.
 at();
 // The green roof is visible above the glass band from the pedestrian
 // crossing (E24 and F1415). The older shallow hip hid behind its cornice.
 // The high band begins about three metres in from the western eaves in
 // the 2015 survey. Exact panel spacing remains a visual estimate.
 for(let j=0;j<4;j++){
  at(-60.5,-23.9,j*PI/2);
  const w=j%2?20.216:23.416,d=j%2?11.708:10.108,run=2.901;
  const point=(t,k,y=0)=>xyz((w-2*run*k)*(t-.5),17.483+k*2.267+y,d-run*k);
  quad(point(0,0),point(1,0),point(1,1),point(0,1),0x7e9e8e);
  const n=Math.floor(w/.721);
  for(let i=1;i<n;i++){
   const a=(i-.031)/n,b=(i+.031)/n;
   quad(point(a,0,.012),point(b,0,.012),point(b,1,.012),point(a,1,.012),0x627e72)
  }
  box(0,17.497,d+.007,w+.102,.081,.112,0x535d53);
  box(0,19.671,d-run+.01,w-2*run+.192,.107,.118,0x5f8277)
 }
 at();
 floor(-60.5,19.741,-23.9,17.724,14.524,0x87988d);
 // The clerestory, both returns and the lobby glazing are in nassau-pnc.js.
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
 for(let [x,z] of [[-35,21.46],[-49,20.7],[-66.64,24.33],[-70.99,27.96],[-37,29.21],[14,23.6],[26,30.29],[-23,27.31],[21.34,19.65],[-29.8,26.55]]){
  tree(x,z,16.91+sin(x),1.29);plant(x,z,3.28,4.215,0x74835b,10)
 }
 // Shift the western foliage behind the Bank Street gardens and
 // keep the Chambers through lanes clear beyond the old boundary.
 for(let i=-3;i<=3;i++){
  plant(-288.96+1.038*i,-145.242+3.23*i,1.572,1.811,0x7b845d,11);
  plant(-288.94+1.039*i,-145.242+3.26*i,6.946,4.721,0x718255,11)
 }
 at()
}
