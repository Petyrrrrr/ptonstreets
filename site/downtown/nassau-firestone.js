// Firestone Library as seen from the Nassau and Washington sidewalks.
// The raised walk, planted light courts and corner turret belong to the
// 1988 addition. See evidence/central-campus.md for sources and dates.
import {along} from './nassau-boundaries.js';

const {PI,cos,sin,ceil,round}=Math;
const dark=0x272c2c,cap=0xb9ad96,limestone=0xd2c4aa,iron=0x343636;
const brown=0xc7afa0,steel=0x93a6a4;
const wallAt=x=>23+(x-155.81)*.0056;
const walkway=x=>15.565+(x-109.05)*.0064;
// The steps and the relief are not on a common centerline. Two
// headings from the same panorama fix their apparent positions.
const stepX=182.287,panelX=181.624;
// The 2015 roof returns use the same vertical datum as Witherspoon.
// Place all the wings on a common level under the north wall. Here
// the terrace is about 3.41 m below that datum.
const base=3.411;

export function firestone(g){
 terrace(g);
 meadow(g);
 screen(g);
 g.level(227.679,26.816,()=>turret(g));
 g.level(panelX,wallAt(panelX),()=>{
   lightCourts(g);
   readingRooms(g)
 });
 g.at()
}

// Two lines of trees on a slightly raised walk. Keep the low wall clear
// at the west approach, the three steps and the turn onto Washington.
function terrace(g){
 const {at,box,quad,tree,apron,path}=g;
 const height=.619;
 for(const [x,u] of [[102.685,148.911],[148.911,189.315],[189.315,229.115]]){
   apron(x,13.289,u,walkway(x)-.29,0xd3cbbf,'concrete',.098);
   for(let i=0;i<5;i++){
     const a=x+(u-x)*i/5,b=x+(u-x)*(i+1)/5;
     quad([a,.096,walkway(x)-.293],[a,.096,walkway(a)],[b,.096,walkway(b)],[b,.096,walkway(x)-.293],
       0xd3cbbf,'concrete',(b-a)/2.139,.196)
   }
 }
 const breaks=[[104.119,107.656],[110.343,stepX-1.462],[stepX+1.462,223.721]];
 for(const [l,r] of breaks){
   along(g,[[l,walkway(l)],[r,walkway(r)]],(w,last)=>{
     box(0,-.021,0,w+.013,.561,.407,0xb0a69d,g.ashlar,2.676);
     box(0,.527,0,w+.015,.109,.495,cap);
     // Keep the first course of the terrace beneath the stone cap.
     g.floor(0,height-.011,1.352,w+.011,2.441,0xbcb993,'grass',w/4.113,.563);
     if(last)box(w/2-.048,.083,1.267,.106,.524,2.445,cap)
   },5.184)
 }
 at();
 for(const [x,w] of [[109.005,2.692],[stepX,2.924]]){
   const z=walkway(x);
   for(let j=0;j<3;j++){
     const r=(height-.098)/3;
     box(x,.094+r*j,z+.578+.158*j,w,r+.009,1.456-.316*j,0xbdb6a6,'concrete',2.119)
   }
   g.floor(x,height-.013,z+1.915,w,1.487,0xc8bcaa,'concrete',w*.519,.836);
   if(x>120){
     g.landmarks.firestoneSteps=[x,.438,z];
     g.landmarks.firestoneStepLeft=[x+w/2,.439,z-.191];
     g.landmarks.firestoneStepRight=[x-w/2,.439,z-.191]
   }
 }
 path([[104.299,19.051],[108.91,19.09],[223.685,19.691]],2.382,
   {height:.626,color:0xc5b9a7,scale:2.281});
 // Subdivide the lawn and paving so the relief stays local at grade.
 for(let j=0;j<22;j++){
   const x=104.298+j*5.433,w=5.442;
   g.floor(x+w/2,.583,20.39,w,5.514,0xb1b38d,'grass',.788,.825)
 }
 // Return the retaining course at each end and descend to the two
 // perpendicular sidewalks. Keep vertical faces beneath the side path.
 for(const [x,z,s] of [[104.318,19.051,-1],[223.659,19.691,1]]){
   for(const v of [-1.947,1.971])
     box(x,.002,z+v,.169,.596,1.562,0xb4a797,g.ashlar,2.371);
   for(let j=0;j<3;j++){
     const w=1.138-.344*j;
     box(x+s*(w/2-.036),.093+.174*j,z,w,.173,2.368,0xb8ab97,'concrete',2.384)
   }
 }
 // A mature tree screens much of the turret in the June view.
 tree(228.242,22.207,14.619,1.099);
 // Stone flagging set in a darker border at the eastern end.
 for(let j=0;j<3;j++){
   const w=4.929-j*.367,z=16.755+j*2.018;
   g.floor(223.654+w/2,.096,z,w+.079,2.024,0x615f57,'asphalt',.822,.369);
   for(let k=0;k<3;k++)
     g.floor(223.91+(k+.5)*(w-.473)/3,.114,z,(w-.47)/3-.078,1.879,
       k===1?0xa9aaa0:0x949a94,'concrete',.781,1.032)
 }
 // Slender trunks align along and behind the path. The mapped tree at
 // X 117.5 already comes from the neighbourhood point cloud.
 for(let i=0;i<20;i++){
   const x=111.009+i*5.682;
   if(i>=9&&i<=13)g.landmarks['firestoneTree'+i]=[x,1.624,walkway(x)+.899];
   tree(x,walkway(x)+.899,10.691+1.251*cos(3.77*i),.777)
 }
 for(let i=0;i<16;i++){
   const x=109.438+i*7.493;
   if(i===1||i===9||Math.abs(x-panelX)<2.267)continue;
   tree(x,21.651-.007*i,9.536+1.337*sin(i*2.091),.734)
 }
 at()
}

// Original painted grasses and seed heads at the western light well.
// Several slightly curved strips slope upward toward the glazing.
function meadow(g){
 const {at,quad,xyz}=g;
 const stems=g.canvas('Firestone grasses',384,186,c=>{
   let state=62207;
   const rnd=()=>((state=state*16807%2147483647)/2147483647);
   const tones=['#87934c','#6a804b','#7c894a','#a7a863','#94954f','#b3a456','#bac483'];
   for(let j=0;j<352;j++){
     const x=rnd()*438-24,h=38+127*rnd(),s=rnd()*64-32,y=184-h;
     c.strokeStyle=tones[Math.floor(rnd()*tones.length)];c.lineWidth=1+2.699*rnd();
     c.beginPath();c.moveTo(x,187);c.quadraticCurveTo(x+.264*s,187-h*.878,x+s,y);c.stroke();
     if(j%4===0){
       c.strokeStyle='#c5b372';c.lineWidth=1.633;
       c.beginPath();c.moveTo(x+s,y+2);c.lineTo(x+s*1.136,y-16);c.stroke()
     }
   }
 },'cutout');
 at();
 const y=(x,z)=>.539+.0256*(z-22)+.522*sin((x-110)*.076)*sin((z-22)*.081);
 for(let i=0;i<9;i++)for(let j=0;j<5;j++){
   const x=108.046+i*5.34,z=22.911+j*5.845,w=5.342,d=5.852;
   const p=(u,v)=>[u,y(u,v),v];
   quad(p(x,z),p(x,z+d),p(x+w,z+d),p(x+w,z),0xb3b377,'grass',w/6.19,d/6.19);
   // Offset neighboring strips, including the first grassy course by the path.
   for(let k=0;k<2;k++){
     const l=x-.052+.18*sin(i*9+j),r=l+w+.394,v=z+.472+k*2.538+.391*sin(i*3.186-j);
     const a=v+.6*cos(i+j),b=v+.6*cos(i+j+1);
     const h=1.217+.363*sin(i*k+3*j);
     quad([l,y(l,a)-.061,a],[r,y(r,b)-.061,b],[r,y(r,b)+h,b+.189],[l,y(l,a)+h,a+.189],
       0xfff6db,stems,(i%2?1:-1)*1.868,1,.917)
   }
 }
 // West light court. Its long axis and floor are taken from the mapped
 // roof outline. The precise pitch above the planting is approximate.
 const x=134.072,z=56.267,w=16.709,d=8.837;
 g.level(x,z,()=>{
   at(x,z,.0448);
   g.box(0,-.09,0,w,3.389,d,brown,g.ashlar,2.619);
   for(const s of [-1,1]){
     quad(xyz(-w/2,3.286,s*d/2),xyz(w/2,3.286,s*d/2),xyz(w/2,4.839,0),xyz(-w/2,4.839,0),
          0x9badad,'lite',5,.661,.789);
     for(let i=0;i<=13;i++){
       const u=w*(i/13-.5);
       quad(xyz(u-.063,3.328,s*d/2),xyz(u+.063,3.328,s*d/2),
         xyz(u+.063,4.897,0),xyz(u-.063,4.897,0),steel)
     }
     for(let i=1;i<=2;i++){
       const v=s*d/2*i/3;
       g.box(0,4.807-1.546*i/3,v,w,.131,.121,steel)
     }
     const u=s*w/2;
     quad(xyz(u,3.261,-d/2),xyz(u,3.261,d/2),xyz(u,4.837,0),xyz(u,4.837,0),0x697676)
   }
   g.box(0,4.849,0,w+.143,.177,.21,steel);
 });
 at()
}

// Limestone piers and dark metalwork repeat the rhythm of the campus
// fence west of Chancellor Way. The low base continues under the relief.
function screen(g){
 const {at,xyz,quad,box,wall}=g;
 const a=PI-.0056,height=3.579;
 for(const [x,z] of [[155.81,panelX-2.849],[panelX+2.849,221.891]]){
   const n=round((z-x)/4.487),pitch=(z-x)/n;
   for(let j=0;j<n;j++){
     const u=x+(j+.5)*pitch;
     at(u,wallAt(u),a);
     box(0,.071,-.229,pitch+.016,.857,.511,brown,g.ashlar,2.942);
     box(0,.907,-.171,pitch+.071,.141,.592,cap);
     box(0,height-.183,-.189,pitch+.066,.183,.624,cap);
     // Recessed dark grille and the edge of the stone-faced light court.
     wall(0,1.041,-.162,pitch-.117,1.209,0x4a504c,'lite',1,1,.641);
     wall(0,2.214,-.168,pitch-.117,1.202,0x7d918b,'lite',1,1,.827);
     const count=ceil((pitch-.516)/.166);
     for(let i=0;i<count;i++)
       wall((pitch-.531)*((i+.5)/count-.5),1.054,.01,.041,1.193,dark);
     for(const y of [1.229,2.081,2.196])wall(0,y,.029,pitch-.336,.052,iron);
     for(const s of j===n-1?[-1,1]:[1]){
       const t=s*pitch/2;
       box(t,.214,-.037,.666,height-.176,.658,0xa49380,g.ashlar,2.597);
       box(t,.464,.013,.796,.338,.736,cap);
       box(t,height-.13,.013,.837,.254,.804,limestone)
     }
   }
 }
 const z=wallAt(panelX);
 at(panelX,z,a);
 box(0,.081,-.241,5.721,.851,.553,brown,g.ashlar,2.849);
 box(0,.902,-.108,5.794,.148,.716,cap);
 box(0,1.036,-.247,5.679,2.493,.487,brown,g.ashlar,2.884);
 box(0,3.423,-.189,5.752,.158,.624,cap);
 wall(0,2.196,.029,5.624,1.139,0x6b7c75,'lite',1,1,.817);
 // The tablet and slender fixed windows occupy only the lower tier.
 for(const s of [-1,1]){
   box(s*1.392,.982,.102,.281,2.349,.526,limestone);
   box(s*1.392,3.121,.126,.391,.178,.591,cap);
   wall(s*1.044,1.064,.193,.389,1.141,dark);
   wall(s*1.044,1.126,.195,.291,1.002,0x445352,'lite');
   box(s*.821,1.042,.147,.072,1.216,.321,limestone);
   wall(s*1.986,1.051,.069,.845,1.186,0x414c49,'lite',1,1,.633);
   for(let j=0;j<6;j++)wall(s*(1.628+.141*j),1.052,.102,.027,1.177,iron);
   for(const y of [1.172,2.087])wall(s*1.981,y,.108,.822,.044,iron)
 }
 box(0,1.063,.146,1.586,1.182,.422,limestone);
 wall(0,1.117,.367,1.473,1.06,0x958367);
 wall(0,1.159,.374,1.397,.978,0xb49d84);
 box(0,2.203,.161,2.665,.097,.415,limestone);
 box(0,3.244,.133,3.023,.327,.508,limestone);
 box(0,3.553,.134,3.195,.181,.684,cap);
 for(const [r,v,tint] of [[.169,.411,0x927b5d],[.137,.417,limestone],[.062,.422,cap]]){
   const p=t=>xyz(r*cos(t),3.413+r*sin(t),v);
   for(let i=0;i<5;i++)quad(xyz(0,3.413,v),p(i*.4*PI),p(i*.4*PI+.2*PI),p((i+1)*.4*PI),tint)
 }
 g.landmarks.firestonePlaque=xyz(0,1.643,.374);
 g.landmarks.firestoneTabletLeft=xyz(-.793,2.219,.358);
 g.landmarks.firestoneTabletRight=xyz(.793,1.078,.358);
 // The raised path crosses in front of a bench alongside the wall.
 at(175.932,21.55,a);
 for(const s of [-1,1]){
   box(s*.639,.603,.039,.082,.474,.502,dark);
   box(s*.641,.643,-.179,.091,.913,.103,iron);
   box(s*.686,1.284,.019,.064,.078,.459,iron)
 }
 for(let j=0;j<4;j++){
   box(0,1.037,.211-j*.121,1.679,.062,.109,iron);
   wall(0,1.187+j*.104,-.174,1.679,.092,dark)
 }
 g.landmarks.firestoneBench=xyz(0,1.231,0);
 at();
 for(const [x1,z1,x2,z2] of [[155.812,23.006,155.788,27.33],[155.782,27.33,167.734,27.398],
     [167.734,27.398,167.61,33.718],[221.887,23.369,221.849,26.037],[221.831,26.039,224.118,26.031]]){
   // Each return meets the cap at the front of the reading court.
   const sill=x1<180?155.81:221.891;
   g.level(sill,wallAt(sill),()=>along(g,[[x1,z1],[x2,z2]],w=>{
     box(0,0,0,w+.033,3.322,.463,brown,g.ashlar,2.872);
     box(0,3.288,0,w+.044,.188,.602,cap)
   }))
 }
}

// The round stair rising from the underground addition at Washington.
function turret(g){
 const {at,quad,pole}=g;
 const x=227.679,z=26.816,n=20;
 const p=(j,y,r)=>[x+cos(j*2*PI/n)*r,y,z+sin(j*2*PI/n)*r];
 function ring(y,r,h,t,color,key){
   for(let j=0;j<n;j++)
     quad(p(j,y,r),p(j+1,y,r),p(j+1,y+h,t),p(j,y+h,t),color,key,r*.133,h/2.617)
 }
 at();
 ring(-.045,3.578,3.487,3.578,0x978d80,g.ashlar);
 ring(3.428,3.73,.202,3.73,cap);
 ring(3.605,3.38,2.531,3.385,limestone);
 for(let j=0;j<n;j++){
   const a=j+.192,b=j+.808;
   quad(p(a,3.861,3.447),p(b,3.861,3.447),p(b,5.781,3.447),p(a,5.781,3.447),0x445853,'lite');
   for(const y of [4.398,5.111])
     quad(p(a,y,3.469),p(b,y,3.469),p(b,y+.068,3.469),p(a,y+.068,3.469),steel);
   const [u,,v]=p(j,3.577,3.416);
   pole(u,3.53,v,.164,2.637,cap,.158,5)
 }
 ring(6.057,3.581,.216,3.581,cap);
 ring(6.264,3.623,.143,3.612,limestone);
 pole(x,6.367,z,3.521,.368,0x5c746f,2.88,n);
 pole(x,6.731,z,2.889,.489,0x91a6a0,.041,n);
 g.landmarks.firestoneTurret=[x,6.407,z];
 at(x,z-3.583,PI);
 g.addShop('Firestone Library','1 Washington Rd',-3.573,3.573);
 g.directory.at(-1).view=[242.68,12.19,2.34,.119];
 at();
 // Minor jogs between the rounded corner and the later landscaped roof.
 along(g,[[227.921,30.072],[227.964,32.232],[230.322,32.314],[232.842,45.387],
         [232.079,53.746],[211.294,52.718]],w=>{
   g.box(0,-.023,0,w+.024,3.922,.564,brown,g.ashlar,2.777);
   g.box(0,3.883,0,w+.052,.181,.675,cap)
 },5.971)
}

function lightCourts(g){
 const {at,box,wall,quad}=g;
 at();
 // A square light court to the west, then two lower skylights in
 // the grass. The absolute elevations of these roof planes stay
 // consistent even as grade falls towards Washington Road.
 const terrace=base-.887,top=base+1.094;
 box(161.679,0,39.454,10.837,top,11.574,brown,g.ashlar,2.797);
 box(161.679,top-.086,39.454,11.192,.173,11.877,cap);
 g.floor(161.629,top+.097,39.394,10.659,11.313,0xb0ac86,'grass',1.532,1.594);
 const east=[[224.314,26.072],[230.336,32.305],[232.816,45.382],[232.014,53.697]];
 for(let i=1;i<east.length;i++){
   const [x,n]=east[i-1],[u,s]=east[i];
   quad([167.529,terrace,n],[167.529,terrace,s],[u,terrace,s],[x,terrace,n],
     0x9aaf89,'grass',1,1,1,[24,n/6.732,24,s/6.732,u/6.981,s/6.732,x/6.981,n/6.732])
 }
 for(const z of [26.072,53.691]){
   const end=z<30?224.314:232.014;
   quad([167.529,0,z],[end,0,z],[end,terrace,z],[167.529,terrace,z],brown,g.ashlar,19.548,1.194)
 }
 quad([167.529,0,26.072],[167.529,0,53.691],[167.529,terrace,53.691],
      [167.529,terrace,26.072],brown,g.ashlar,10.014,1.383);
 const light=(x,z,r,h,ridge)=>{
   box(x,h-.293,z,r*2,.314,r*2,0x82786b);
   const p=(a,b,t=0)=>[x+r*a,h+t,z+r*b];
   for(let i=0;i<4;i++){
     const u=i===1||i===2?1:-1,v=i<2?-1:1;
     const a=p(u,v),b=i%2?p(u,-v):p(-u,v);
     quad(a,b,p(0,0,ridge),p(0,0,ridge),0x839797,'lite');
     for(let j=0;j<5;j++){
       const q=t=>[a[0]+(b[0]-a[0])*t,h+.042,a[2]+(b[2]-a[2])*t];
       quad(q(j*.2-.007),q(j*.2+.007),p(.007,.006,ridge+.039),p(-.007,-.006,ridge+.039),steel)
     }
   }
 };
 light(161.944,40.031,3.179,top+.314,2.026);
 for(const x of [181.984,209.597])light(x,40.216,2.469,terrace+.171,1.619);
 // Glazed barrel vault in front of the taller stone wings.
 const a=167.534,b=211.213,v=56.312;
 box((a+b)/2,0,v,b-a,base+.698,6.482,brown,g.ashlar,2.571);
 const arch=(x,t)=>[x,base+.684+1.018*sin(t*PI),v-3.27*cos(t*PI)];
 for(let j=0;j<7;j++){
   const t=j/7,u=(j+1)/7;
   quad(arch(a,t),arch(b,t),arch(b,u),arch(a,u),0x849b9a,'lite',5.531,.49);
   for(let k=0;k<=12;k++){
     const x=a+(b-a)*k/12;
     const q=(r,t)=>{const [x,y,z]=arch(r,t);return [x,y+.056,z-.054*cos(t*PI)]};
     quad(q(x-.069,t),q(x+.069,t),q(x+.069,u),q(x-.069,u),limestone)
   }
 }
 for(let j=0;j<16;j++)wall(a+1.306+j*2.732,terrace+.173,v-3.256,1.898,1.271,0x586866,'lite')
}

function readingRooms(g){
 const {at,box,wall}=g;
 const glazing=g.canvas('Firestone steel sash',256,332,c=>{
   const sky=c.createLinearGradient(0,0,0,329);
   sky.addColorStop(0,'#343b3e');sky.addColorStop(.571,'#657072');sky.addColorStop(1,'#30352e');
   c.fillStyle='#dcccb2';c.fillRect(0,0,256,332);
   c.fillStyle='#312c27';c.fillRect(7,9,242,314);
   c.fillStyle=sky;c.fillRect(11,13,234,306);
   for(let i=0;i<4;i++){
     const x=11+58.75*i;
     c.fillStyle=i%2?'#c9d6d11f':'#11213033';c.fillRect(x,13,54,304);
     if(i===1||i===3){
       c.fillStyle='#cabd9c';c.fillRect(x,13,54,i===1?29:68)
     }
     c.fillStyle='#2c302f';c.fillRect(x+26,14,3,304)
   }
   for(let i=1;i<8;i++){
     c.fillStyle='#212624';c.fillRect(10,11+38*i,235,i===4?7:3)
   }
   for(let i=1;i<4;i++){
     c.fillStyle='#c7b89c';c.fillRect(5+59*i,11,i===2?9:6,307)
   }
   c.fillRect(7,164,240,7)
 });
 // The roof varies in steps. The parapets follow level shelves in the
 // 2015 returns. Keeping them on one datum prevents the high windows
 // from sloping with the falling ground behind the street wall.
 function wing(l,n,r,s,top,tiers,angleFaces=''){
   const x=(l+r)/2,z=(n+s)/2,w=r-l,d=s-n,h=base+top;
   at();
   box(x,-.131,z,w,h+.119,d,0xd0bba0,g.ashlar,3.041);
   box(x,h-.261,z,w+.364,.257,d+.347,cap);
   for(const [side,u,v,a,len] of [['n',x,n,PI,w],['w',l,z,-PI/2,d],['e',r,z,PI/2,d],['s',x,s,0,w]]){
     if(!angleFaces.includes(side))continue;
     at(u,v,a);
     const usable=len-.627,count=Math.max(1,round(usable/4.379)),step=usable/count;
     const row=(h-1.886)/tiers;
     for(let i=0;i<count;i++){
       const t=(i+.5-count/2)*step;
       for(let j=0;j<tiers;j++){
         const v=1.285+j*row,r=row*.738;
         wall(t,v,.101,step*.678,r,0xeff2e7,glazing,1,1,.807);
         wall(t,v-.129,.141,step*.788,.177,limestone);
         wall(t,v+r,.142,step*.761,.144,limestone)
       }
     }
     for(let i=0;i<=count;i++){
       const t=(i-count/2)*step;
       box(t,0,.116,.393,h-.135,.486,0xcdb99c,g.ashlar,2.786);
       box(t,h-.482,.133,.592,.449,.611,limestone)
     }
     box(0,h-.959,.071,len,.142,.342,cap)
   }
   at()
 }
 // Low rooms flanking the reading hall. A shallow projecting bay
 // interrupts the long east wall seen from Washington Road.
 wing(121.571,66.08,149.43,88.232,3.157,1,'nw');
 wing(121.311,88.167,149.439,106.173,11.642,2,'nws');
 wing(149.381,57.706,167.09,114.595,15.596,3,'nwse');
 wing(167.076,59.173,194.311,75.334,7.323,2,'n');
 wing(194.286,59.203,228.715,86.704,3.182,2,'ne');
 wing(228.686,75.207,232.951,83.162,3.127,2,'ne');
 wing(167.071,75.276,212.501,100.281,15.552,3,'ne');
 wing(167.042,100.226,186.204,109.738,15.558,3,'s');
 wing(186.143,100.173,215.721,115.312,7.771,2,'s');
 wing(212.419,86.624,228.088,108.431,7.749,2,'es');
 wing(170.227,109.658,186.688,131.192,11.032,2,'s');
 wing(186.621,115.263,200.058,131.192,7.65,2,'es');
 // Two separate raised blocks occupy parts of the shared upper roof.
 // Their sides are far behind the eaves in the Nassau view.
 function upper(l,n,r,s,top){
   const bottom=base+15.209,x=(l+r)/2,z=(n+s)/2,w=r-l,d=s-n;
   box(x,bottom,z,w,top-15.209,d,brown,g.ashlar,2.719);
   box(x,base+top-.219,z,w+.272,.221,d+.246,limestone);
   for(let j=0;j<3;j++){
     const u=x+(j-1)*w*.278;
     box(u,bottom+.758,n-.051,1.865,1.839,.171,0x756e64);
     for(let i=0;i<11;i++)wall(u,bottom+.828+i*.146,n-.15,1.829,.066,0x434847)
   }
 }
 upper(157.995,77.964,173.475,114.28,19.086);
 upper(194.179,78.168,206.643,92.62,18.723);
 // A narrow stone tower stands behind the western stack wing.
 wing(165.816,105.691,174.552,117.227,30.073,5,'nwe');
 for(const x of [166.047,174.336])for(const z of [105.938,116.938]){
   box(x,base+18.791,z,.986,13.318,.988,brown,g.ashlar,3.086);
   box(x,base+32.048,z,1.187,.33,1.184,limestone);
   g.pole(x,base+32.334,z,.724,1.679,cap,.067,4)
 }
 g.landmarks.firestoneTower=[166.047,base+34.013,105.938];
 g.solids.push([121.318,66.292,149.291,106.189],[149.414,57.682,167.528,114.575],
   [167.598,59.395,228.439,107.904],[228.686,75.207,232.951,83.162])
}
