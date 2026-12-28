// Twin recreation buildings and the outdoor court, west of John Street.
// All access in this pass stays on the Paul Robeson Place walk.
const {PI,cos,sin,sqrt}=Math;
const dark=0x37454b,paint=0xf1ebdd,stone=0xbfb4a1,brick=0xc7937b,wood=0x956846;

function court(h,wire){
 const {at,box,quad,xyz,wall,floor,pole,canvas}=h;
 // The outdoor court was added after the height survey. Its mapped area
 // includes the apron. The six goals follow the published court program.
 const surf=canvas('Robeson court',640,400,c=>{
  const w=1024,h=640;
  c.scale(.625,.625);
  const line='#f4ebd7',blue='#356a8a';
  c.fillStyle='#758879';c.fillRect(0,0,w,h);
  c.fillStyle=blue;c.fillRect(76,60,872,520);
  c.lineWidth=3;c.strokeStyle=line;c.strokeRect(76,60,872,520);
  c.beginPath();c.moveTo(512,60);c.lineTo(512,580);c.stroke();
  c.beginPath();c.arc(512,320,62,0,2*PI);c.stroke();
  for(let k of [-1,1]){
   const x=512+k*436;
   c.fillStyle='#768a7f';c.fillRect(x,258,-198*k,124);c.strokeRect(x,258,-198*k,124);
   c.beginPath();c.arc(x-198*k,320,62,0,2*PI);c.stroke();
   const a=k>0?.5*PI:1.5*PI;
   c.beginPath();c.arc(x-60*k,320,202,a,a+PI);c.stroke();
   c.beginPath();
   for(let j of [-1,1]){c.moveTo(x,320+202*j);c.lineTo(x-60*k,320+202*j)}
   c.stroke()
  }
 });
 function hoop(x,z,a){
  at(x,z,a);
  const r=.227;
  box(0,.093,0,.126,3.631,.139,dark);
  box(0,3.566,.672,.116,.142,1.387,dark);
  box(0,2.957,1.371,1.825,1.058,.082,0xe1dfd3);
  for(let s of [-1,1])wall(s*.29,3.116,1.417,.042,.46,dark);
  for(let y of [3.116,3.536])wall(0,y,1.417,.621,.046,dark);
  box(0,3.048,1.514,.107,.061,.213,0x994b2f);
  for(let j=0;j<12;j++){
   const p=(i,y,d=r)=>xyz(sin(i*PI/6)*d,y,1.791+cos(i*PI/6)*d);
   quad(p(j,3.094),p(j+1,3.094),p(j+1,3.123),p(j,3.123),0xcf5e2e);
   quad(p(j,3.091),p(j+.137,3.091),p(j+.468,2.703,.142),p(j+.327,2.703,.142),paint)
  }
 }
 const x=-238.757,z=-356.103,w=30.237,d=18.222;
 at(x,z);
 floor(0,.09,0,w,d,0xffffff,surf);
 for(let j=0;j<4;j++){
  const l=j%2?d:w;
  at(x-sin(j*PI/2)*(j%2?w:d)/2,z-cos(j*PI/2)*(j%2?w:d)/2,j*PI/2);
  wall(0,.111,0,l,3.041,0x252f31,wire,l/.724,4.15);
  wall(0,3.115,0,l,.063,dark);
  for(let i=0;i<Math.ceil(l/2.843);i++)pole(l*(i/Math.ceil(l/2.843)-.5),.051,0,.041,3.177,dark,.041,5)
 }
 for(let s of [-1,1]){
  hoop(x+s*13.795,z,-s*PI/2);
  for(let k of [-1,1])hoop(x+k*7.362,z+s*8.342,s>0?PI:0)
 }
 at();
 // The street-side fence sits several metres in front of the picnic
 // table. Both views from 32 and 34 show the low gate beside the oak.
 const edge=-338.639;
 for(const [a,b] of [[-282.54,-240.647],[-239.313,-216.459]]){
  const n=Math.ceil((b-a)/2.85);
  for(let j=0;j<=n;j++)pole(a+(b-a)*j/n,.011,edge,.031,1.232,dark,.036,5);
  wall((a+b)/2,.042,edge,b-a,1.148,0x2e3935,wire,(b-a)/.724,1.572);
  box((a+b)/2,1.184,edge,b-a,.044,.047,dark)
 }
 at(-239.98,edge);
 for(const s of [-1,1])box(.619*s,.119,0,.042,1.074,.045,dark);
 for(const y of [.118,1.173])box(0,y,0,1.254,.037,.044,dark);
 wall(0,.138,.017,1.227,1.024,dark,wire,1.67,1.411);
 // Triangulated from the trunk centers. Branching and spread are estimates.
 for(const [x,z,height,spread] of [[-257.295,-335.977,18.5,1.37],[-242.234,-336.26,22.33,1.479]]){
  h.tree(x,z,height,spread,0x7d905a);
  h.trunks.push([x,z,height*.018])
 }
 at()
}

function playground(h){
 const {at,quad,xyz,floor,pole,box}=h;
 const blue=0x345e98,yellow=0xc69945,red=0xb93625;
 // A long blue roof and a red slide read behind the basketball goals.
 // The individual platforms are schematic.
 at();
 floor(-239.682,.069,-385.563,31.745,11.884,0x9e7160);
 for(let [x,z,rise] of [[-246.24,-385.261,3.052],[-237.96,-384.296,3.359],[-232.92,-385.695,2.838]]){
  at(x,z);
  for(let s of [-1,1])for(let t of [-1,1])pole(s*1.224,.069,t*1.224,.081,rise,yellow,.081,6);
  box(0,1.219,0,2.596,.209,2.611,blue);

 }
 at();box(-242.095,1.269,-384.835,5.91,.19,1.117,blue);
 for(let j=0;j<8;j++)pole(-242.095+(j-3.5)*.618,1.454,-384.269,.038,.797,paint,.038,6);
 box(-242.095,2.242,-384.27,5.919,.072,.072,yellow);
 quad([-233.79,1.371,-384.417],[-232.457,1.371,-384.417],
  [-230.191,.19,-381.163],[-231.541,.19,-381.163],red);
 // Hipped pavilion behind the court and the long tent west of the goals.
 function pavilion(x,z,w,d,y,r,tint){
  at(x,z);
  const n=Math.ceil(w/4.127);
  for(let s of [-1,1]){
   for(let j=0;j<=n;j++)pole((w-1.1)*(j/n-.5),.064,s*(d/2-.387),.084,y,dark,.084,5);
   const u=s*w/2,f=s*d/2;
   quad(xyz(-w/2,y,f),xyz(w/2,y,f),xyz(w/2-r,y+r,0),xyz(-w/2+r,y+r,0),tint);
   const peak=xyz(u-s*r,y+r,0);
   quad(xyz(u,y,-d/2),xyz(u,y,d/2),peak,peak,tint);
   box(0,y-.338,f,w,.346,.116,tint);
   box(u,y-.338,0,.122,.346,d,tint)
  }
 }
 pavilion(-239.833,-385.445,24.827,9.683,4.181,1.333,blue);
 pavilion(-272.387,-358.911,28.233,8.788,3.032,1.826,0xfcf9f0);
 at(-246.477,-344.487);
 box(0,.817,0,2.435,.074,.824,wood);
 for(let s of [-1,1]){
  box(0,.446,s*.771,2.416,.075,.291,wood);
  box(s*.804,.04,0,.084,.438,1.724,dark);
  box(s*.804,.478,0,.084,.361,.721,dark)
 }
 at()
}

function wings(h){
 const {at,box,shell,wall,quad,mark,directory}=h;
 // 2015 return profiles step from the lower east wing through a tall
 // rectangular hall to an arched volume right beside Paul Robeson Place.
 for(const [l,r,n,s,y] of [
  [-375.476,-365.945,-397.526,-373.281,5.466],[-365.957,-335.193,-397.212,-372.861,9.441],
  [-335.294,-324.044,-396.965,-379.916,5.904],[-335.357,-329.414,-379.922,-358.445,5.935],
  [-375.293,-372.708,-373.334,-348.244,4.348],[-372.775,-335.335,-373.019,-358.445,7.192]
 ]){
  shell(l,r,n,s,y,brick,'redbrick',2.166);
  box((l+r)/2,y-.067,(n+s)/2,r-l+.238,.213,s-n+.274,stone)
 }
 const l=-372.647,r=-341.538,f=-346.554,b=-360.542,x=(l+r)/2;
 const rise=4.808,base=3.192,span=r-x,R=(span*span+rise*rise)/(2*rise);
 function y(u){return base+rise-R+sqrt(R*R-u*u)}
 shell(l,r,b,f,base,brick,'redbrick',2.176);
 for(let i=0;i<32;i++){
  const u=span*(i/16-1),v=u+span/16;
  for(const z of [f,b]){
   quad([x+u,base-.013,z],[x+v,base-.013,z],[x+v,y(v),z],[x+u,y(u),z],
    z===f?0x2d3436:brick,z===f?'lite':'redbrick',.355,1,.711)
  }
  const p=(s,t,z)=>[x+s,y(s)+t,z];
  quad(p(u,.028,f+.29),p(v,.028,f+.29),p(v,.028,b),p(u,.028,b),0x9f988b);
  quad(p(u,.075,f+.29),p(v,.075,f+.29),p(v,-.206,f+.29),p(u,-.206,f+.29),stone)
 }
 // The spring line is a continuous band of nearly black glass.
 box(x,base-.065,f+.177,r-l,.152,.438,0x343436);
 for(let j=1;j<32;j++){
  const u=span*(j/16-1);
  box(x+u,base,f+.072,.076,y(u)-base,.202,0x181d1e)
 }
 mark('article',x+1.432,5.258,f+.243,1.669,.764);
 mark('y',x+3.339,4.288,f+.244,2.534,2.201);
 function windows(x,z,w,n,a=0){
  at(x,z,a);
  for(let i=0;i<n;i++){
   const u=w*((i+.5)/n-.5),length=w/n-.41;
   wall(u,.974,.041,length+.194,1.879,stone);
   wall(u,1.061,.067,length,1.702,0x536264,'lite');
   for(let s of [-1,0,1])wall(u+s*length/4,1.061,.077,.052,1.702,dark);
   wall(u,2.159,.081,length,.053,dark)
  }
  at()
 }
 windows(-335.431,-358.445,10.618,3);
 windows(-329.414,-368.486,19.877,6,PI/2);
 // The low western building was renovated for YWCA care programs in
 // 2020. These footprints span the older survey and the new projection.
 for(const [l,r,n,s,y] of [
  [-455.275,-434.613,-398.961,-384.58,4.128],[-455.054,-443.49,-384.691,-370.297,4.09],
  [-452.937,-425.918,-378.953,-363.682,4.126],[-426.882,-388.277,-376.799,-361.316,4.203],
  [-426.781,-415.517,-361.46,-350.638,4.788]
 ]){
  shell(l,r,n,s,y,0xdea58b,'redbrick',2.241);
  box((l+r)/2,y-.332,(n+s)/2,r-l+.415,.346,s-n+.399,0x364042)
 }
 windows(-439.916,-363.682,24.964,7);

 windows(-402.418,-361.316,26.589,8);
 windows(-388.277,-369.088,14.487,4,PI/2);
 // The finder views both street elevations from the public pavement.
 directory.push({name:'Princeton YMCA',address:'59 Paul Robeson Pl #1',x,z:f,
  nx:0,nz:1,width:r-l,view:[-356.382,-328.62,.036,.083]});
 directory.push({name:'YWCA Burke Foundation Early Childhood Center',
  address:'59 Paul Robeson Pl',x:-401.664,z:-360.211,nx:0,nz:1,width:24.331,
  aliases:['YWCA Princeton','YWCA Central New Jersey'],view:[-409.999,-327.547,-.181,.069]});
 at()
}

function earlyLearning(h){
 const {at,box,quad,wall,xyz,floor,pole,canvas}=h;
 // Screen panels set out from the old brick wall admit light through
 // the staggered openings. Keep the broad face beside the lawn blank.
 const screen=canvas('Robeson brick screen',256,256,c=>{
  for(let j=0;j<8;j++)for(let k=-1;k<4;k++){
   const x=k*64+(j%2)*32,y=j*32;
   c.fillStyle=(k+j)%3?'#a5573c':'#9e573e';c.fillRect(x,y,64,32);
   c.fillStyle='#c18e76';c.fillRect(x,y,64,3);c.fillRect(x,y,3,32);
   if(j%2)c.clearRect(x+4,y+4,28,28)
  }
 },'leaf');
 at(-405.681,-359.115);
 box(0,3.277,-.832,19.563,.336,2.608,dark);
 for(let i=-2;i<=2;i++){
  const u=i*3.786;
  wall(u,.086,0,3.758,3.244,0xf8ddd3,screen,3.628,3.624);
  box(u-1.851,.08,.037,.181,3.227,.233,brick,'redbrick',2.104)
 }
 at(-392.516,-361.227);
 floor(0,.074,4.959,8.133,10.272,0xd3cdba,'concrete',4,5);
 // The short white barrel canopy shades the eastern entrance.
 const n=24;
 for(let j=0;j<n;j++){
  const p=(k,t,z)=>xyz(4.018*cos(k*PI/n),3.002+.944*sin(k*PI/n)+t,z);
  quad(p(j,0,0),p(j+1,0,0),p(j+1,0,7.349),p(j,0,7.349),paint);
  quad(p(j,0,7.349),p(j+1,0,7.349),p(j+1,-.31,7.349),p(j,-.31,7.349),0xfaf8ee)
 }
 for(let k of [-1,1]){
  for(let z of [1.034,6.776])pole(k*3.872,.093,z,.081,2.986,stone,.081,6);
  wall(k*.661,.181,.067,1.247,2.639,0x424e50,'lite');
  box(k*.213,.912,.082,.073,.839,.113,stone)
 }
 // Poster colors are suggested by the photo. No campaign copy is legible.
 for(let j=0;j<3;j++){
  const u=-4.57+j*1.147;
  wall(u,.803,2.247,1.056,1.685,[0xf68c38,0xe6bf34,0x477e97][j]);
  for(let k=0;k<3;k++)wall(u,1.798+k*.133,2.263,.833-k*.057,.069,paint)
 }
 at()
}

function forecourt(h){
 const {at,quad,floor,plant,tree,trunks}=h;
 const gravel=0xe5dac0;
 // A narrow gravel line crosses the lawn toward the driveway to the west.
 const line=[[-358.683,-336.108],[-360.985,-339.446],[-365.251,-341.094],
  [-373.022,-341.772],[-381.867,-344.288]];
 for(let i=1;i<line.length;i++){
  const [a,b]=line[i-1],[c,d]=line[i];
  const len=Math.hypot(c-a,d-b);
  at((a+c)/2,(b+d)/2,-Math.atan2(d-b,c-a));
  floor(0,.052,0,len+.454,1.548,gravel,'concrete',len/1.28,1.282)
 }
 at();
 for(let i=0;i<22;i++){
  const x=-371.056+i*1.276,z=-344.79+.457*cos(i*.593);
  plant(x,z,.719+.177*sin(i*1.716),.819,0x7a914e,7);
  if(i%3)plant(x+.124,z+.716,.444,.313,0xddbd80,4)
 }
 for(const [x,z,height] of [[-369.719,-339.348,12.841],[-345.948,-340.282,12.603],[-424.393,-342.224,14.189]]){
  tree(x,z,height,.97);trunks.push([x,z,height*.018])
 }
}

function overhead(h){
 const {at,pole,box,quad,trunks}=h;
 // Street wires run along the fenced side. Follow the road sweep with
 // shallow sags rather than stretching a flat line over the junctions.
 const poles=[[-454.094,-325.421],[-424.692,-325.44],[-394.11,-324.043],[-363.691,-323.774],
  [-333.875,-323.605],[-303.429,-323.532],[-273.744,-323.524],[-244.481,-323.537]];
 for(const [i,[x,z]] of poles.entries()){
  at(x,z);
  pole(0,.071,0,.17,10.349,0x71573f,.113,7);
  box(0,9.73,0,.136,.176,1.903,0x8b6844);
  for(let s of [-1,1])box(0,9.91,s*.804,.103,.227,.094,dark);
  trunks.push([x,z,.163]);
  if(!i)continue;
  const [a,b]=poles[i-1];
  for(let [y,d,r] of [[10.093,-.804,.014],[10.093,.804,.014],[7.861,.13,.033],[6.952,.147,.025]]){
   const p=(t,u)=>[a+(x-a)*t,y-.43*4*t*(1-t)+u,b+(z-b)*t+d];
   for(let k=0;k<8;k++)quad(p(k/8,-r),p((k+1)/8,-r),p((k+1)/8,r),p(k/8,r),0x2e3434)
  }
 }
 at()
}

export function robesonField(h,wire){
 wings(h);earlyLearning(h);forecourt(h);court(h,wire);playground(h);overhead(h);h.at()
}
