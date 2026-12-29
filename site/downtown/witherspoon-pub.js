// 28 Witherspoon Street, seen from the street and from the Palmer Square
// passage. Local +X runs north on Witherspoon and east on the return.
// The paired observations and limits are in evidence/witherspoon.md.
const {PI,hypot,atan2,sin,cos}=Math;
const white=0xf7f3e9,cream=0xece3cf,iron=0x2c3030,grey=0x807f78,slate=0x465258;
const both=[-1,1],serif='bold 87px Georgia';
const front=-7.619,side=-114.1,siding='Painted side street siding';

// No. 28. Keep the canted sashes, head and sill on a common plan.
// Four separate rectangular bays used to leave holes at the shoulders.
function pubBay({at,box,quad,xyz,wall,reflection},x){
 const edges=[[-1.673,.005],[-.99,.612],[0,.612],[.99,.612],[1.673,.005]];
 const pt=(i,y)=>xyz(x+edges[i][0],y,edges[i][1]);
 for(const y of [4.132,6.756]){
  quad(pt(0,y),pt(1,y),pt(3,y),pt(4,y),y>6?slate:white)
 }
 for(let i=0;i<4;i++){
  const [a,b]=edges[i],[c,d]=edges[i+1],w=hypot(c-a,d-b);
  const [u,,z]=xyz(x+(a+c)/2,0,(b+d)/2);
  at(u,z,PI/2-atan2(d-b,c-a));
  box(0,4.137,-.05,w+.021,2.601,.133,white);
  reflection(0,4.384,.042,w-.128,1.992,0x485453,.617);
  wall(0,5.362,.069,w-.127,.053,white);
  box(0,4.129,.031,w+.102,.146,.219,white);
  box(0,6.598,.059,w+.129,.137,.262,0x773733);
  box(0,6.731,.057,w+.112,.047,.258,slate);
  at(front,0,PI/2)
 }
}

export function witherspoonPub(g){
 const {at,box,wall,quad,xyz,sash,display,cornice,text,floor,pitched}=g;
 const blue=0x607e94,bay=119.543,red=0x772f32;
 // The alley corner projects to z=-114.1 from both Witherspoon stations.
 // Limit the gable to the visible front section. The rear stays flat.
 at(front,0,PI/2);
 box(119.432,0,-9.177,10.664,7.153,18.354,blue,siding,1.408);
 box(119.432,7.128,-9.177,10.664,.069,18.354,grey);
 g.solids.push([-25.973,-124.764,front,side]);
 pitched(-side,124.764,7.197,7.963,4.566,slate,{ridge:-2.22,over:.168,end:blue,endKey:siding});
 for(const x of [114.177,124.687])box(x,.132,.028,.16,7.027,.105,white);
 for(const x of [116.309,122.653]){
  // Three lights in each transom over a single large pane.
  display(x-1.635,x+1.635,3.142,white,{bottom:.697,panes:3,rail:2.565,glass:'restaurant'});
  for(let j=-1;j<=1;j++){
   const u=x+j*1.059;
   for(const s of both)wall(u+s*.176,2.616,.124,.027,.456,white);
   box(u,.214,.128,.962,.354,.047,0xd9d7cd);
   wall(u,.241,.155,.884,.286,white)
  }
  box(x,3.116,.102,3.384,.087,.208,white);
  pubBay(g,x)
 }
 sash(bay,4.344,1.014,1.974,{rows:4,cols:3,frame:white});
 cornice(114.094,124.762,6.984,white,.355);
 box(119.432,3.636,.141,10.672,.337,.432,white);
 box(119.432,3.947,.18,10.685,.089,.528,white);
 for(let i=0;i<10;i++)floor(114.59+i*1.071,3.631,.247,.095,-.111,0xffe8be);

 // Single honey-coloured leaf under a panelled frieze. The small central
 // curves distinguish this projecting sign from the straight cornice.
 box(bay,.139,.082,1.495,3.131,.228,white);
 box(bay,.172,.192,1.097,2.43,.103,0x775038);
 box(bay,.208,.229,1.002,2.33,.061,0xc48e57);
 for(const [y,h] of [[.342,.717],[1.269,1.154]])box(bay,y,.261,.824,h,.027,0xdba86b);
 box(bay,1.094,.301,1.023,.115,.099,0x915e37);
 box(bay+.382,1.106,.371,.073,.11,.075,iron);
 box(bay,2.616,.218,1.603,.114,.316,cream);
 for(const d of both){
  wall(bay+d*.335,2.817,.201,.583,.352,0xc7c5b9);
  wall(bay+d*.335,2.848,.208,.525,.291,white);
  box(bay+d*1.032,2.159,.138,.123,.353,.177,iron);
  wall(bay+d*1.032,2.212,.231,.08,.219,0xffe8ba)
 }
 box(bay,3.264,.217,2.884,.338,.269,red);
 for(let j=0;j<12;j++){
  const edge=(i,d)=>xyz(bay+(i-6)*.225,3.431+d*(.155+.159*sin(i*PI/12)**4),.363);
  quad(edge(j,-1),edge(j+1,-1),edge(j+1,1),edge(j,1),red)
 }
 text('The Alchemist & Barrister',bay,3.337,.378,2.695,.235,cream,serif);
 text('RESTAURANT',bay,3.151,.381,.846,.155,cream);
 g.addShop('The Alchemist & Barrister','28 Witherspoon St',114.423,124.663);
 // Sight down the open mouth of the alley, clear of the bin and lamp.
 g.directory.at(-1).view=[.096,-113.742,1.019,.174];
 pubReturn(g,red)
}

// South end facing the passage. The two pairs of red French doors and
// menu are in the first gable. The short railing starts farther west.
function pubReturn(g,red){
 const {at,box,wall,xyz,quad,display,sash,stroke,pole,floor}=g;
 at(front,side);
 stroke(-4.725,7.194,-2.22,7.971,.114,.123,white);
 stroke(-2.22,7.971,.169,7.194,.114,.123,white);
 box(-.059,.133,.037,.182,7.019,.105,white);
 box(-3.935,3.457,.16,7.924,.28,.44,white);
 box(-3.935,3.701,.202,7.978,.085,.552,white);
 for(let i=0;i<8;i++)floor(-.435-i*1.017,3.453,.229,.094,-.097,0xffe8be);
 for(const x of [-1.64,-3.132]){
  display(x-.748,x+.748,2.563,red,{panes:4,bottom:.372,rail:0,rows:5,glass:'restaurant',tint:0x959493});
  box(x,.16,.122,.163,2.367,.091,red);
  for(const d of both){
   box(x+d*.049,1.048,.218,.029,.345,.029,iron);
   for(const y of [1.057,1.349])box(x+d*.049,y,.18,.031,.038,.081,iron)
  }
 }
 box(-2.382,2.557,.103,3.081,.125,.273,white);
 box(-.481,.912,.091,.611,.912,.167,iron);
 wall(-.481,.955,.181,.538,.818,cream);
 for(let j=0;j<16;j++)wall(-.481,1.021+.044*j,.186,j%5?.394:.255,j%5?.008:.023,grey);

 // Black swan-neck lamps. The arms turn back out over the door heads.
 for(const x of [-.476,-2.381,-4.103]){
  box(x,2.857,.074,.142,.259,.154,iron);
  const p=(i,d)=>xyz(x+d,2.966+.184*sin(i*PI/7),.121+.407*i/7);
  for(let i=0;i<7;i++)quad(p(i,-.021),p(i+1,-.021),p(i+1,.021),p(i,.021),iron);
  pole(x,2.821,.527,.137,.165,iron,.029,8);
  const light=(i,r)=>xyz(x+r*cos(i*PI/4),2.821,.527+r*sin(i*PI/4));
  for(let i=0;i<8;i++){
   quad(light(i,.137),light(i+1,.137),light(i+1,.096),light(i,.096),iron);
   quad(light(i,.096),light(i+1,.096),light(0,0),light(0,0),0xffedcd)
  }
 }
 for(let i=0;i<5;i++)sash(-16.949+2.494*i,4.36,1.076,1.493,{cols:2,rows:2});
 box(-6.025,3.733,.217,3.529,.146,.468,white);
 for(let i=0;i<8;i++)box(-6.025,3.923+i*.122,.427,3.538,.091,.069,slate);
 for(let i=0;i<4;i++)box(-4.267-1.172*i,3.869,.384,.084,1.063,.113,iron);
 box(-6.025,4.911,.412,3.593,.069,.125,iron);
 box(-4.443,3.239,.518,.038,.046,1.026,iron);
 quad(xyz(-4.443,3.236,.343),xyz(-4.443,3.236,1.01),xyz(-4.478,2.385,.989),xyz(-4.49,2.442,.338),0xd47531);
 // In the older view the wall under the railing reads as a narrow
 // dark horizontal band, followed by clear panels and a short awning.
 box(-6.12,.152,.062,3.273,2.625,.138,iron,siding,.648);
 box(-6.12,2.775,.118,3.365,.126,.243,slate);
 display(-10.627,-8.097,2.733,slate,{bottom:.283,panes:1,rail:0,glass:'restaurant',tint:0x87898a});
 g.awning(-9.362,2.823,2.723,white,{rise:.463,reach:.866,valance:.139});
 for(const d of both){
  const arm=(z,y)=>xyz(-9.362+1.321*d,y,z);
  quad(arm(.03,2.298),arm(.836,2.786),arm(.836,2.841),arm(.03,2.354),iron)
 }
 alleyTables(g);
 at()
}

function alleyTables({box,pole,trunks}){
 // Chairs sit either side of each small table, parallel to the wall.
 // Use round collision margins here, as on the café terrace at Olives.
 for(const x of [-5.202,-6.964,-8.726]){
  const z=.494;
  box(x,.861,z,.536,.047,.526,iron);
  pole(x,.163,z,.037,.71,iron);
  pole(x,.157,z,.182,.051,iron,.055);
  trunks.push([front+x,side+z,.346]);
  for(const d of both){
   const u=x+d*.567;
   box(u,.562,z,.353,.044,.385,iron);
   for(const s of both){
    for(const a of both)pole(u+s*.149,.151,z+a*.157,.018,s===d?.921:.429,iron,.018,5);
    box(u+d*.147,.857+.094*s,z,.032,.074,.352,iron)
   }
   trunks.push([front+u,side+z,.246])
  }
 }
}
