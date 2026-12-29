// Three entrances to Princeton Cemetery. See evidence/central-north.md
// for the property outline, public maps and limits of the reconstruction.
import {along} from './nassau-boundaries.js';

const {PI,cos,sin,hypot,round}=Math;
const iron=0x222622,cedar=0x3b5544,limestone=0xcec6af;

export function princetonCemetery(g){
 enclosure(g);
 mainGate(g);
 witherspoonGates(g);
 mausoleum(g);
 plots(g);
 g.at()
}

function mainGate(g){
 const {at,box,pole,wall,text,rails,leaves,trunks,addShop}=g;
 const x=157.5,z=-470.53,a=.1567;
 // The final reach beyond Greenview's bend is a public gate approach.
 // A continuous strip covers the mapped drive. The walk stops short of
 // the threshold and leaves room on either side for the stone markers.
 const path=[[164.45,-443.62],[161.14,-447.52],[157.5,-470.53]];
 g.path(path,5.06,{key:'asphalt',height:.073,scale:6.271,color:0xcbc9bf});
 for(let i=0;i<11;i++){
   const s=-447.11-2.131*i,n=Math.max(s-2.183,-469.684),c=x+.1582*((n+s)/2-z);
   g.walks?.push([c-1.848,n,c+1.848,s])
 }
 g.walks?.push([160.133,-447.524,162.477,-445.812]);
 rails([[150.203,-469.417],[154.688,-470.088]],1.853);
 rails([[160.307,-470.973],[166.57,-472.072]],1.853);
 leaves(x,z,a,2.699,1.974,-1.295);
 at(x,z,a);
 for(const s of [-1,1]){
   const p=s*2.713;
   box(p,-.034,0,.154,2.327,.154,iron);
   box(p,2.253,0,.214,.092,.214,iron);
   pole(p,2.341,0,.108,.154,iron,.009,7);
   const [u,,v]=g.xyz(p,0,0);
   trunks.push([u,v,.172])
 }
 // The church describes a green map box immediately on the left.
 const u=-2.059;
 box(u,-.074,-.998,.117,1.567,.121,cedar);
 box(u,1.018,-.984,.681,.718,.302,cedar);
 box(u,1.168,-.818,.509,.382,.057,0x647263);
 wall(u,1.176,-.783,.457,.347,0xc1baa2);
 for(let j=0;j<4;j++)wall(u,1.208+j*.064,-.774,.337,.009,0x757360);
 box(u,1.723,-.98,.771,.107,.436,0x2d4939);
 text('MAPS',u,1.541,-.805,.469,.158,0xf1e5c8);
 addShop('Princeton Cemetery','29 Greenview Ave',-2.689,2.689);
 g.directory.at(-1).view=[159.274,-459.491,a,.027];
 g.landmarks.cemeteryGate=[x,2.345,z];
 at()
}

function witherspoonGates(g){
 const {at,box,pole,rails,leaves,trunks}=g;
 // Separate the older Witherspoon entrance from the walk at number 187.
 function wrought(x,z,a,half,h,opened){
   leaves(x,z,a,half,h,opened);
   at(x,z,a);
   for(const s of [-1,1]){
     const b=s*half;
     box(b,-.063,0,.133,h+.309,.133,iron);
     box(b,h+.154,0,.174,.086,.174,iron);
     pole(b,h+.235,0,.092,.152,iron,.008,6);
     const [u,,v]=g.xyz(b,0,0);
     trunks.push([u,v,.165])
   }
   at()
 }
 for(const s of [-1,1]){
   const x=17.956-s*.078,z=-352.136+s*2.873;
   pole(x,-.052,z,.404,.332,0x8e877e,.403,10);
   pole(x,.276,z,.362,1.59,0xb1a899,.306,10);
   for(const [y,r,h,t] of [[.295,.422,.133,.39],[1.795,.313,.192,.425],[1.986,.451,.126,.452],
                            [2.104,.436,.152,.22],[2.248,.218,.144,.052]])
     pole(x,y,z,r,h,0xbfb9ac,t,10);
   trunks.push([x,z,.433])
 }
 wrought(17.956,-352.136,-PI/2-.026,2.425,1.781,-1.432);
 wrought(25.162,-583.719,-PI/2-.028,2.344,1.787,0);
 rails([[33.531,-591.578],[25.381,-591.578],[25.229,-586.05]],1.811);
 rails([[25.097,-581.377],[24.921,-575.628],[31.271,-575.628]],1.811);
 for(const side of [-1,1])for(let j=0;j<6;j++){
   const x=27.837+j*3.312;
   g.plant(x,-584.104-.137*(x-27.836)+side*(4.16+.35*cos(j*1.88)),.444,.706,0x769256,4)
 }
 g.landmarks.memorialGate=[25.162,2.007,-583.719]
}

// Individual names, dates and burial locations are outside this model.
// Draw original stone silhouettes, then vary the spacing and orientation
// of larger and smaller groups around the actual drives.
function stones(g){
 const size=128;
 return g.canvas('Princeton Cemetery stones',size*8,size*4,c=>{
   let seed=3387;
   const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
   const gray=['#b8b0a1','#9b988e','#c2b399','#c3bbac','#817968','#b0aaa3','#8e7864','#cdcec4'];
   for(let i=0;i<32;i++){
     c.save();c.translate((i%8+.5)*size,Math.floor(i/8)*size+125);
     const h=39+62*rnd(),w=Math.min(31,14+15*rnd()),r=w*(i%4===0?.088:.762);
     c.rotate((rnd()-.5)*.113);
     c.fillStyle=gray[(i*5)%8];
     c.beginPath();c.moveTo(-w,2);c.lineTo(-w,-h+r);
     c.quadraticCurveTo(-w,-h,-w+r,-h);c.lineTo(w-r,-h);
     c.quadraticCurveTo(w,-h,w,-h+r);c.lineTo(w,2);c.closePath();c.fill();
     c.save();c.clip();
     c.fillStyle='#4e483e46';c.fillRect(w-5,-h,6,h);
     c.fillStyle='#ddd8c46b';c.fillRect(-w,-h+1,w*2,4);
     c.fillStyle='#ece6d141';c.fillRect(-w,-h,4,h);
     for(let j=0;j<22;j++){
       c.fillStyle=j%2?'#49382d14':'#f3ebc01c';
       c.fillRect((2*rnd()-1)*w,-h*rnd(),2+7*rnd(),1+5*rnd())
     }
     c.restore();
     if(i%5<3){
       c.fillStyle='#857f73';c.fillRect(-w-5,-9,2*w+10,12);
       c.fillStyle='#ada89a';c.fillRect(-w-6,-11,2*w+12,4)
     }
     c.restore()
   }
 },'cutout')
}

function plots(g){
 const {at,xyz,quad,pole,box}=g;
 const key=stones(g);
 let seed=10397;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 function row(x,z,u,v,gap=2.11,height=1.972,open=false){
   const dx=u-x,dz=v-z,count=Math.max(1,round(hypot(dx,dz)/gap));
   const phase=Math.floor(8*random()),tile=Math.floor(4*random());
   const b=1-(tile+.993)/4,t=1-(tile+.012)/4;
   const p=(i,h)=>[x+dx*i/count,h,z+dz*i/count];
   for(let i=0;i<count;i+=4){
     const j=Math.min(count,i+4);
     const h=height*(.78+.397*random());
     const tint=[0xebe2cd,0xd4cdbf,0xfff5ea,0xe7ded0,0xf5f3ef][Math.floor(random()*5)];
     // Clip generic headstone cards around both gated drives and the
     // raised slab group. Keep later rows on the same seeded sequence.
     let l=i,r=j;
     if(open){
       while(l<r&&p(l,0)[0]<122.19&&p(l+1,0)[0]>105.87)l++;
       while(r>l&&p(r,0)[0]>105.87&&p(r-1,0)[0]<122.19)r--;
       if(r<=l)continue
     }
     const left=(l+phase)/8,right=(r+phase)/8;
     quad(p(l,-.115),p(r,-.115),p(r,h),p(l,h),tint,key,1,1,.781,[left,b,right,b,right,t,left,t])
   }
 }
 // Wiggins frontage and the rows on both sides of the long west drive.
 for(let j=0;j<7;j++){
   const x=22.473+2*random(),u=173.37-j*.557;
   row(x,-281.524-j*3.02,78.32,-286.295-j*3.02,1.969);
   row(83.21,-287.146-j*3.014,u,-297.432-j*3.014,2.184,1.972,j<4)
 }
 for(let j=0;j<7;j++){
   const x=21.337+j*3.296;
   row(x,-305.193,x+1.349,-346.524,1.955);
   row(x+1.693,j<3?-367.08:-357.412,x+4.038,-449.547,2.247)
 }
 for(let j=0;j<9;j++){
   const x=177.83-j*2.981;
   row(x,-318.16,x-8.081,-365.08,2.273);
   if(j<4)row(x-9.87,-379.178,x-20.932,-439.556,2.143)
 }
 for(let j=0;j<6;j++){
   const z=-311.377-j*6.541;
   row(48.947,z,103.815,z+.422,2.11);
   row(109.076,z-5.372,148.595,z-7.553,2.308)
 }
 for(let j=0;j<11;j++){
   const z=-360.025-j*8.387,u=Math.min(125.832,99.919+j*7.83);
   row(49.821,z,u,z-1.833,2.343)
 }
 // Around the gate and the north section, keep the service drives open.
 for(let j=0;j<5;j++){
   const z=-453.139-j*5.917;
   row(85.161,z,124.861,z-2.673,2.361);
   row(165.745,-478.379-j*3.074,201.232,-485.251-j*3.074,1.914)
 }
 for(let j=0;j<5;j++){
   const z=-482.943-j*4.69;
   row(214.578,z,250.117,z-7.43,2.237)
 }
 for(let j=0;j<8;j++){
   const z=-636.143+j*4.713;
   row(83.469,z,94.117,z-1.416,2.282);
   row(108.294,z-3.318,123.592,z-5.362,2.242)
 }
 for(const s of [-1,1])for(let j=0;j<2;j++){
   const x=34.281+j*11.063,z=-585.119-.137*(x-34.281)+s*3.214;
   row(x,z,x+7.3,z-.996,2.49,1.138)
 }
 // Larger standing monuments interrupt the rows. These remain anonymous.
 for(const [x,z,h] of [
   [24.393,-282.896,2.44],[32.238,-290.664,2.253],[48.834,-284.771,3.103],
   [79.98,-286.141,2.997],[81.64,-289.81,2.481],[98.189,-291.458,2.547],
   [96.667,-302.722,2.296],[124.108,-294.931,2.784],
   [21.52,-314.29,2.661],[27.155,-337.57,3.19],[23.122,-347.152,2.375],
   [31.347,-358.37,3.495],[22.35,-378.896,2.108],[28.713,-407.009,2.782],
   [24.155,-427.716,2.341],[20.812,-442.37,1.989],[157.916,-302.055,3.288],
   [168.824,-333.214,2.306],[164.309,-367.016,2.968],[157.104,-388.084,2.47],
   [160.324,-426.767,2.288],[150.411,-449.34,3.723],[165.472,-483.619,2.734],
   [221.14,-483.517,2.817]
 ]){
   const color=random()>.413?limestone:0x97958b;
   at(x,z,.113*random());
   box(0,-.083,0,1.091,.341,.998,0x91887b);
   box(0,.254,0,.767,.544,.688,color);
   box(0,.789,0,.889,.117,.805,0xaba392);
   pole(0,.906,0,.427,h-1.128,color,.228,4);
   pole(0,h-.223,0,.228,.223,color,.006,4)
 }
 at()
}

function enclosure(g){
 const {box,rails,plant}=g;
 // The Wiggins verge is wider than the one on Greenview. Preserve that
 // change in width as the boundary turns the two corners.
 const fence={flat:true,pitch:.159,base:.012};
 // Stone retaining course south of the Witherspoon drive near Green.
 along(g,[[17.878,-349.258],[17.178,-330.147],[16.883,-324.341]],w=>{
   box(0,-.051,0,w+.01,.319,.212,0xc0b6a2,g.ashlar,2.434);
   box(0,.266,0,w+.013,.082,.27,0xb6afa1)
 },5.201);
 rails([[17.878,-349.258],[17.178,-330.147],[16.513,-316.577],[15.622,-279.491],
        [17.674,-277.543],[55.552,-280.239],[84.936,-283.364],[98.416,-283.868]],1.325,fence);
 rails([[128.867,-287.068],[138.948,-289.065],[180.404,-294.815],
        [182.023,-296.319],[169.082,-370.942],[157.826,-438.865],[155.893,-444.229],
        [151.892,-458.749],[150.203,-469.417]],1.325,fence);
 rails([[18.041,-354.979],[18.735,-382.297],[19.764,-416.218],
        [20.055,-431.371],[20.59,-453.592],[75.485,-457.623]],1.269,fence);
 rails([[166.57,-472.072],[206.691,-479.874]],1.274,fence);
 // Three lower tree groups in the 2015 returns which fall below
 // the neighbourhood canopy sampling threshold near the street.
 for(const [x,z,h] of [[81.092,-292.471,8.821],[94.715,-285.726,10.37],[111.935,-287.367,5.056]])
   g.tree(x,z,h,.936);
 wigginsGates(g);
 wigginsStones(g);
 for(const [x,z] of [[127.231,-289.681],[127.98,-290.19],[126.28,-289.725],[127.463,-290.069]])
   plant(x,z,.871+.371*sin(x),1.033,0x617947,8)
}

// The two gate openings and the nearer memorial slabs are seen from
// both Sylvia Beach Way and the road at 21 Wiggins. Leave the gates
// closed. There is no public path through the modeled cemetery here.
function wigginsGates(g){
 const {at,xyz,box,pole,wall,quad,stroke,landmarks}=g;
 const a=.1047;
 const line=x=>-284.692-(x-106.257)*Math.tan(a);
 const gate=(name,x,half)=>{
   at(x,line(x),a);
   for(const s of [-1,1]){
     const post=s*half;
     // Broad stone foot, iron shoulder and turned ball finial.
     box(post,-.052,0,.414,.234,.465,0x938f85,'concrete',.973);
     box(post,.161,0,.238,.229,.238,iron);
     pole(post,.384,0,.114,1.239,iron,.095,8);
     for(const [y,r,h,t] of [[.371,.151,.062,.118],[1.39,.113,.073,.112],
        [1.477,.116,.079,.16],[1.553,.161,.062,.119],[1.617,.121,.081,.066],
        [1.695,.071,.064,.12],[1.756,.12,.074,.106],[1.827,.106,.061,.025]])
       pole(post,y,0,r,h,iron,t,8);
     landmarks[name+(s<0?'L':'R')]=xyz(post,1.78,0);
     // Short crossed braces below the lock rail. The top pair of
     // scrolls slopes upward to the spear where the leaves meet.
     const width=half-.154,u=s*(.051+width/2);
     for(const y of [.155,.839,1.257])box(u,y,0,width,.052,.083,iron);
     box(.05*s,.087,0,.059,1.388,.079,iron);
     for(const dir of [-1,1])
       stroke(.088*s,dir<0?.171:.841,s*(half-.141),dir<0?.843:.174,.047,.037,iron);
     box(u,.449,.033,.123,.119,.059,iron);
     for(let i=1;i<11;i++){
       const p=s*(.05+width*i/11);
       wall(p,.141,.009,.031,1.198,iron);
       quad(xyz(p,.141,-.01),xyz(p,.141,.028),xyz(p,1.34,.028),xyz(p,1.34,-.01),iron)
     }
     const tip=(p,y,w,h)=>quad(xyz(p-w,y,.026),xyz(p+w,y,.026),
       xyz(p,y+h,.026),xyz(p,y+h,.026),iron);
     for(let i=0;i<3;i++)tip(s*(.05+width*(2+i*3)/11),1.326,.045,.123);
     let p=s*(half-.19),q=1.31;
     for(let i=0;i<=12;i++){
       const angle=.365+i*.507,r=.173-.009*i;
       const b=s*(.302+r*cos(angle)),c=1.549+r*sin(angle);
       stroke(p,q,b,c,.025,.032,iron);p=b;q=c
     }
     stroke(s*.432,1.652,s*.032,1.395,.033,.032,iron);
     tip(s*.052,1.447,.061,.217)
   }
   if(name==='wigginsWest')landmarks.wigginsGate=xyz(0,1.352,0)
 };
 // Pickets have a narrow return so they stay visible in the raking
 // views from the north walk. The top rail follows the downhill grade.
 function panel(l,r){
   const x=(l+r)/2,w=(r-l)/cos(a),panels=round(w/2.59),bay=w/panels;
   at(x,line(x),a);
   const n=round(w/.156);
   for(let i=1;i<n;i++){
     const u=(i/n-.5)*w;
     wall(u,.061,0,.028,1.257,iron);
     quad(xyz(u,.061,-.014),xyz(u,.061,.014),xyz(u,1.32,.014),xyz(u,1.32,-.014),iron)
   }
   for(let i=0;i<panels;i++){
     const u=(i-panels/2)*bay;
     if(i)box(u,.014,0,.067,1.356,.071,iron);
     for(const y of [.178,1.236,1.304])box(u+bay/2,y,0,bay+.015,.037,.058,iron)
   }
 }
 gate('wigginsWest',107.835,1.586);
 gate('wigginsEast',120.054,1.54);
 panel(98.416,106.257);panel(109.413,118.522);panel(121.586,128.867);
 at(113.437,line(113.437),a);
 box(0,.053,.102,.057,2.177,.053,0x82847e);
 box(0,1.621,.146,.419,.593,.029,0xf4f0e1);
 for(const [word,y] of [['NO',2.013],['PARKING',1.893],['↔',1.746]])
   g.text(word,0,y,.171,word==='PARKING'?.375:.17,.109,0x973a31);
 at()
}

function wigginsStones(g){
 const {xyz,box,quad,landmarks}=g;
 const w=7.314,d=8.475,x=112.921,z=-288.23,a=.1047;
 g.at(x,z,a);
 // The street falls toward Tulane. A shallow bank rises behind the
 // rail before the darker stone enclosure. Keep the bank on its own
 // ground patch, clear of the sidewalk and the closed gate thresholds.
 const rise=(u,v)=>.379+.027*u-.011*v;
 const point=(u,v,h=0)=>xyz(u,rise(u,v)+h,v);
 const bank=(u,v)=>xyz(u,.006,v);
 const r=w/2;
 quad(point(-r,0),point(r,0),point(r,-d),point(-r,-d),0xacb57d,'grass',2.634,3.014);
 for(const side of [-1,1]){
   const l=side*r,b=side*(r+1.161);
   quad(point(l,0),point(l,-d),bank(b,-d-1.476),bank(b,1.698),0xadb985,'grass',3.451,.54);
   const v=side<0?-d:0,t=side<0?-d-1.476:1.698;
   quad(point(-r,v),point(r,v),bank(r+1.161,t),bank(-r-1.161,t),0xb9bf8e,'grass',2.892,.593)
 }
 // A single metal rail links the capped square stones. No continuous
 // masonry wall, so the tops and sides of the table stones show through.
 function post(u,v){
   const y=rise(u,v);
   box(u,y-.067,v,.358,.774,.353,0x787468,'concrete',.973);
   box(u,y+.692,v,.391,.085,.395,0x908c7f);
   const p=(j,h,t)=>xyz(u+t*cos(j*PI/2+PI/4),h+y,v+t*sin(j*PI/2+PI/4));
   for(let j=0;j<4;j++)
     quad(p(j,.775,.277),p(j+1,.775,.277),p(j+1,.868,.133),p(j,.868,.133),0x958f82);
   g.floor(u,y+.868,v,.189,.189,0x968d81)
 }
 for(const s of [-1,1]){
   const u=r*s,v=s>0?-d:0;
   for(let j=0;j<=3;j++)post(-r+w*j/3,v);
   for(let j=1;j<4;j++)post(u,-d*j/4);
   for(const [p,q] of [[[-r,v],[r,v]],[[u,0],[u,-d]]])
     quad(point(...p,.478),point(...q,.478),point(...q,.538),point(...p,.538),iron)
 }
 landmarks.wigginsStoneL=point(-r,0,.805);
 landmarks.wigginsStoneR=point(r,0,.805);
 // Keep the slabs level individually while the plot drops away east.
 // Only the front pair is clear. Rear spacing and heights are estimates.
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){
   const u=-1.549+j*2.704,v=-1.347-i*1.838;
   const [a,,b]=xyz(u,0,v),y=rise(u,v),h=.601+.041*sin(i*j+2*i);
   g.level(a,b,()=>{
     box(u,y-.136,v,2.131,.252,1.033,0x928c80);
     box(u,y+.101,v,1.995,h-.125,.919,j?0xbeb7a8:0xa7a296,'concrete',2.041);
     box(u,y+h-.039,v,2.079,.071,.986,0x88867d);
     box(u,y+h+.02,v,2.235,.131,1.144,j?0xcfc9bb:0xc3beb1,'concrete',1.798)
   });
   if(!i)landmarks['wigginsSlab'+j]=xyz(u-1.118,y+h+.152,v+.572)
 }
 g.at()
}

function mausoleum(g){
 const {at,box,wall,xyz,quad,stroke,plant}=g;
 const granite=0xb1aca4,border=0xaaa59b;
 // A low ridge along the west drive. The 2015 returns reach 5.3 m at
 // the peak and 4.4 m at the east edge. The pines obscure the other side.
 const x=25.359,z=-357.513;
 at(x,z,-.031);
 for(let j=0;j<5;j++){
   const w=6.288-.135*j,d=7.073-.137*j,h=.689;
   box(0,.014+j*.697,-3.488,w,h,d,j%2?granite:0xb7b4ae);
   for(const s of [-1,1]){
     box(s*w/2,.015+j*.697,-3.488,.031,.024,d,0x7c786e);
     box(s*(w/2-.051),.041+j*.697,-3.488,.237,h-.068,d+.095,border)
   }
 }
 for(const [y,w,h,d] of [[-.059,6.673,.376,7.314],[3.414,6.021,.268,6.972],
                         [3.658,6.241,.388,7.163],[4.031,6.507,.216,7.38]])
   box(0,y,-3.488,w,h,d,y>4?0xc0bcb5:border);
 // Ridge runs away from the gable. The door faces the entry drive.
 for(const s of [-1,1]){
   quad(xyz(s*3.328,4.227,.247),xyz(0,5.316,.247),xyz(0,5.316,-7.183),
        xyz(s*3.328,4.227,-7.183),0x888985);
   stroke(s*3.319,4.232,0,5.321,.262,.16,0xc9c4ba);
   box(s*1.094,.283,.193,.307,2.795,.452,0xb6b2a8)
 }
 for(const v of [.205,-7.14])quad(xyz(-3.346,4.238,v),xyz(3.346,4.238,v),xyz(0,5.304,v),xyz(0,5.304,v),granite);
 box(0,3.079,.183,2.45,.214,.421,0x9b978d);
 wall(0,.296,.148,1.742,2.804,0x464842);
 for(let i=0;i<9;i++)wall(-.746+.187*i,.471,.171,.057,2.473,0x6f6f61);
 g.landmarks.cemeteryPediment=xyz(0,5.321,.262);
 at();
 for(let j=0;j<12;j++){
   const x=19.429+.351*sin(j*2.184);
   plant(x,-356.139-.799*j,.518,.722+.18*cos(j*2.162),0x5e7747,5)
 }
}
