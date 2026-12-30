// Civic buildings around Hinds Plaza. The library's corner and upper
// volumes, the housing along the garage and the paving are modeled from
// the public sources in evidence/central-side-streets.md.
import {along} from './nassau-boundaries.js';
import {wigginsLeaves} from './nassau-wiggins.js';
const {cos,sin,PI}=Math;
const steel=0x818980,white=0xf1ecdc,stone=0xdbceb4,glass=0x59766f,iron=0x343835;
export function civicBuildings(g){
 library(g);
 hinds(g);
 garage(g);
 plaza(g)
}

// Burgundy brick wrapped around the piers. Use vertical strips so the
// brick courses turn the corner instead of ending at a flat screen.
function column(g,x,z,r,lowerOnly=false){
 const steps=16;
 // The brick shaft runs almost to grade. A narrower shaft rises
 // from the belt, just inside the projecting metal trim.
 for(const [base,top,radius] of [[.124,7.63,r],[8.15,12.91,r*.895]]){
   if(lowerOnly&&base>8)break;
   const p=(i,y)=>g.xyz(x+radius*cos(2*PI*i/steps),y,z+radius*sin(2*PI*i/steps));
   for(let i=0;i<steps;i++)
     g.quad(p(i,base),p(i+1,base),p(i+1,top),p(i,top),0xf5cbc4,'redbrick',
       2*PI*radius/steps/1.97,(top-base)/2.101);
   g.pole(x,base,z,radius+.013,.058,0xad9285,radius+.009,steps);
   g.pole(x,top-.071,z,radius+.017,.07,0x67726e,radius+.029,steps)
 }
}

function libraryBeam(g,x,y,w){
 g.box(x,y,.282,w,.556,1.147,0xb1b7ae);
 g.box(x,y+.498,.318,w+.021,.12,1.215,0xd7dad1);
 g.box(x,y+.068,.85,w,.054,.038,0x6c706c)
}

// From both 57 and 54 Witherspoon, the solid return carries a projecting
// banner beside the canopy. The inset doors farther east are less clear.
function libraryReturn(g,front){
 const {at,box,wall,text,solids}=g;
 const x=23.713,right=48.662,lip=-202.054;
 const brick=0xf2c3b2,frame=0x494642;
 g.landmarks.libraryReturn=[x,.162,lip];
 g.landmarks.libraryRoofEdge=[x,12.878,lip];
 at(0,front);
 wall((x+right)/2,.061,0,right-x,13.114,brick,'redbrick',12,6.21);
 at(0,lip);
 for(const [a,b] of [[x,32.334],[34.998,35.411],[38.085,38.519],[41.19,right]]){
   box((a+b)/2,0,-.701,b-a,4.17,1.402,brick,'redbrick',2.15);
   solids.push([a,front,b,lip])
 }
 // Three shaded openings along the café walk. Keep the high brick
 // panels and the narrow sill under the paired upstairs windows.
 for(const u of [33.666,36.748,39.854]){
   at(u,front);
   g.entry(0,2.657,3.513,frame,{z:.124,doors:2,flare:.127,panel:.325});
   wall(0,3.49,.04,2.67,.68,frame);
   g.floor(0,.162,1.258,2.36,1.77,0x393b3c)
 }
 at(0,lip);
 for(const [base,top] of [[4.158,8.16],[8.187,12.996]]){
   box((x+right)/2,base,-.704,right-x,top-base,1.408,brick,'redbrick',2.153);
   for(let j=0;j<6;j++){
     const u=27.512+3.485*j;
     const y=base+.929,h=top-base-1.53,w=1.51;
     box(u,y-.112,.064,w+.28,.121,.262,0x987569);
     wall(u,y-.033,.019,w+.197,h+.108,0x694c43);
     wall(u,y,.053,w,h,0xa5b7b9,'lite',1,1,.71);
     for(const k of [-1,0,1])box(u+k*.754,y,.09,.072,h,.109,frame);
     box(u,y+h*.83,.089,w,.073,.095,frame)
   }
 }
 box((x+right)/2,12.878,-.682,right-x+.14,.55,1.697,0xaaa99e);
 box((x+right)/2,13.365,-.651,right-x+.256,.099,1.841,0xc8c8be);
 for(let j=0;j<6;j++){
   const u=32.773+j*1.554;
   box(u,4.106,.153,.185,.104,.316,0x47423b);
   g.pole(u,3.926,.266,.102,.19,0xffe7ac,.073,10)
 }
 // Gray entrance tablet, planter and double-sided hanging signs.
 box(24.603,.158,.051,1.645,3.074,.08,0x666963);
 for(const [i,label] of ['Sands','Library','Building'].entries())
   text(label,24.6,2.55-.276*i,.102,1.104,.254,0x383f3e,'500 92px Arial');
 g.pot(24.779,.583,.444,{tub:0x626c71,foliage:0x668345});
 g.pot(31.783,.478,.368,{tub:0x626c71,foliage:0x658748});
 const u=25.818;
 for(const y of [3.547,4.125,7.311]){
   box(u,y,.876,.079,.079,1.846,frame);
   box(u,y-.068,.069,.169,.198,.14,frame)
 }
 box(u,3.123,.879,.095,.688,1.583,frame);
 box(u,4.15,1.025,.035,3.159,1.286,0xe6dfd2);
 for(const side of [-1,1]){
   at(u,lip+.879,side*PI/2);
   wall(-.317,3.157,.052,.881,.61,0x984239);
   text('JAMMIN’',-.317,3.39,.068,.79,.254,white);
   text('COMMUNITY',-.317,3.193,.068,.792,.175,white);
   text('café',.45,3.203,.069,.562,.508,white,'italic 600 92px Georgia');
   // A simple open-book motif stands in for the changing banner.
   const cx=-.146*side;
   text('princeton',cx,6.759,.036,1.099,.347,0x4f656a,'500 92px Georgia');
   for(const s of [-1,1]){
     const p=(dx,y)=>g.xyz(cx+s*dx,y,.037);
     g.quad(p(.013,5.01),p(.534,5.225),p(.534,6.15),p(.013,5.931),s===1?0x64878b:0x3e5e70);
     for(const y of [5.358,5.52,5.682])g.stroke(cx+s*.125,y,cx+s*.427,y+.122,.052,.023,0xcedbc7)
   }
   wall(cx,4.144,.034,1.284,.443,0x354d5e);
   text('LIBRARY',cx,4.195,.044,1.053,.315,white)
 }
 at();
 g.streetAsset('cafe',28.614,-201.432,0,.731)
}

// North Living Room and the two corner returns. The three wide bays
// share two partial brick piers. A full pier frames the smaller bay
// beside the corner column already on the Witherspoon elevation.
function wigginsLibrary(g,width,lower,upper,east){
 const {box,wall,xyz,trunks,landmarks}=g;
 const frame=0x59696a,reveal=0x334344,sill=0xc29f8d;
 const start=-width/2,end=width/2;
 function glassBay(l,r,n,high=false){
   const w=r-l,u=(l+r)/2;
   wall(u,.033,.041,w,.531,0xacaa9b,'concrete',w/1.96,.265);
   box(u,.51,.081,w,.086,.263,0xbcb7a4);
   wall(u,.589,.083,w,6.977,0xf2faf7,lower,n/8,1,.927);
   box(u,3.587,.122,w,.867,.144,0x406867);
   for(let i=0;i<=n;i++)box(l+i*w/n,.558,.128,.079,high?6.753:7.056,.163,frame);
   for(const y of [1.358,3.191,3.594,4.346,4.748,6.524,7.22])
     box(u,y,.142,w,.066,.148,0x869694);
   if(high){
     box(u,7.313,.108,w,1.21,.186,reveal);
     wall(u,8.518,.085,w,4.38,0xf0f7f7,upper,n/4,1,.876);
     for(let j=0;j<=n;j++)box(l+j*w/n,8.486,.134,.078,4.453,.158,frame);
     for(const y of [8.485,9.232,11.648,12.317])box(u,y,.131,w,.067,.131,steel)
   }else box(u,7.521,.098,w,.143,.273,sill)
 }
 // The thin north-east strip wraps onto Sylvia Beach Way, with three
 // lights before the first solid masonry. Keep the rest of that long
 // service elevation approximate.
 if(east){
   glassBay(end-3.136,end,3,true);
   return
 }
 function sash(x,y,key){
   const w=2.213,h=2.367;
   box(x,y-.088,.039,w+.21,h+.16,.126,reveal);
   wall(x,y,.116,w,h,0xacc4c4,key,.271,1,.891);
   box(x+.317,y,.136,.091,h,.081,frame);
   box(x,y+.664,.142,w,.088,.083,frame);
   box(x,y-.168,.092,w+.413,.107,.298,sill);
   box(x,y+h+.087,.077,w+.286,.163,.272,0xedc0b2,'redbrick',1.815)
 }
 glassBay(start,start+2.094,2,true);
 const centers=[-10.233,-6.206,-1.994,2.369,6.479,10.204];
 for(const [i,u] of centers.entries()){
   sash(u,9.295,upper);
   if(i<2){
     sash(u,1.094,lower);
     sash(u,4.952,lower)
   }
   if(i>=3)landmarks['sandsSash'+i]=xyz(u,10.477,.122)
 }
 const edges=[-3.689,.061,3.682,7.426];
 for(let i=0;i<3;i++)glassBay(edges[i],edges[i+1],4);
 const corner=11.422;
 glassBay(corner,end+.253,4,true);
 for(const [i,u] of [edges[1],edges[2],corner].entries()){
   const z=i===2?.278:.047,r=i===2?.438:.407;
   column(g,u,z,r,i!==2);
   box(u,7.612,z,2*r+.077,.559,2*r+.099,i===2?steel:0xc19b89);
   const p=xyz(u,5.934,z);
   landmarks['sandsPier'+i]=p;
   trunks.push([p[0],p[2],r])
 }
 // Return the pale trim above the charcoal spandrel at the corner.
 libraryBeam(g,(corner+end)/2+.142,12.886,end-corner+.83);
 const sign=10.069;
 box(sign,.222,.143,1.43,3.922,.253,0x818786);
 box(sign,.281,.286,1.32,3.821,.05,0x939996);
 for(const [j,line] of ['SANDS','LIBRARY','BUILDING'].entries())
   g.text(line,sign,3.578-j*.288,.325,.13*line.length,.231,0xeee8d7,'600 92px Georgia');
 // The existing tree samples are already at the north walk. Keep the
 // lower planting against the wall, with gaps at the tablet and piers.
 for(let i=0;i<47;i++){
   const u=start+.389+i*.637;
   if(u>8.696&&u<11.497)continue;
   const v=1.122+.174*sin(2*i),r=.598+.158*sin(4.334*i);
   g.floor(u,.046,v,.73,1.046,0x756249,'grass',.412,.537);
   wigginsLeaves(g,u,v,.398+.121*cos(i*1.334),r,i%2?0x99b77b:0x96a471)
 }
}

function library(g){
 const {at,xyz,box,wall,quad,canvas,solids,trunks,text,addShop}=g;
 const front=-203.274;
 // High-resolution glazing for floors 1-2: crisp sky reflection band above
 // warm reading-room ceilings, linear LED light bars, oak bookshelves and columns.
 const panels=canvas('Library curtain wall',1024,512,c=>{
   const sky=c.createLinearGradient(0,0,0,512);
   sky.addColorStop(0,'#375860');sky.addColorStop(.22,'#6d9291');
   sky.addColorStop(.52,'#3c5654');sky.addColorStop(1,'#243534');
   c.fillStyle=sky;c.fillRect(0,0,1024,512);
   for(let i=0;i<8;i++){
     const x=i*128;
     // Warm interior reading-room backdrop and acoustic ceiling
     c.fillStyle=i%3?'#233938cc':'#2b4543b4';c.fillRect(x+5,86,118,376);
     c.fillStyle='#c5bea452';c.fillRect(x+8,92,112,38);
     // Dual linear architectural light troffers
     c.fillStyle=i%4?'#faf4d8cc':'#f4ecc696';c.fillRect(x+14,104+(i%2)*4,100,5);
     c.fillStyle='#f3ebbf72';c.fillRect(x+22,120,84,3);
     // Mezzanine slab & horizontal handrail
     c.fillStyle='#8ea39cb8';c.fillRect(x+3,246,122,9);
     c.fillStyle='#4f615ee0';c.fillRect(x+3,255,122,10);
     // Interior structural column
     c.fillStyle='#1f3031e6';c.fillRect(x+7,130,9,332);
     // Warm oak bookshelves & colorful book-spine hints
     c.fillStyle='#5c4a3988';c.fillRect(x+20,286,92,168);
     for(let r=0;r<5;r++){
       const sy=302+r*30;
       c.fillStyle='#7860499a';c.fillRect(x+22,sy,88,4);
       for(let b=0;b<10;b++){
         c.fillStyle=['#9b564882','#4d6c7d82','#c9a66782','#5b785f82','#d4cab082'][(i+r+b)%5];
         c.fillRect(x+24+b*8.4,sy-16-(b*3+r)%7,6.4,15+(b*3+r)%7)
       }
     }
     // Warm table reading lamp glow
     if(i%2===1){
       c.fillStyle='#f5e19a99';c.fillRect(x+32,218,46,5);
       c.fillStyle='#d4b87640';c.fillRect(x+26,223,58,20)
     }
   }
   // Subtle exterior glass reflection streaks (angled sky glare)
   for(const x of [-65,180,415,740]){
     c.fillStyle='#d4e6df24';c.beginPath();
     c.moveTo(x,0);c.lineTo(x+188,0);c.lineTo(x+52,512);c.lineTo(x-132,512);
     c.closePath();c.fill()
   }
 });
 // The tall lights above the belt reflect more sky.
 const upperPanels=canvas('Library upper glazing',512,256,c=>{
   const sky=c.createLinearGradient(0,0,0,256);
   sky.addColorStop(0,'#6c929a');sky.addColorStop(.38,'#9cb9ba');
   sky.addColorStop(.72,'#6e8c8b');sky.addColorStop(1,'#4d6666');
   c.fillStyle=sky;c.fillRect(0,0,512,256);
   for(let i=0;i<4;i++){
     const x=i*128;
     c.fillStyle='#e8e2cd55';c.fillRect(x+6,24,116,42);
     c.fillStyle='#fffbe4b0';c.fillRect(x+16,38,96,5);
     c.fillStyle='#455c5d88';c.fillRect(x+6,158,116,86);
     c.fillStyle='#b8c4bc90';c.fillRect(x+6,152,116,6)
   }
   for(const x of [-40,150,340]){
     c.fillStyle='#eef7f42e';c.beginPath();
     c.moveTo(x,0);c.lineTo(x+110,0);c.lineTo(x+28,256);c.lineTo(x-80,256);
     c.closePath();c.fill()
   }
 });
 at();
 // Main roof, higher central mass and the high corner on Witherspoon.
 box(34.282,0,-231.28,28.771,13.179,52.336,0x99766c,'brickwork',2.176);
 box(37.189,13.161,-232.948,19.838,4.429,35.659,0x98978d,'stucco',3.271);
 box(37.189,17.517,-232.948,20.057,.335,35.842,0x727d76);
 box(40.727,17.761,-224.191,3.913,1.216,4.393,steel);
 for(let i=0;i<12;i++)wall(37.151,13.961+.204*i,-215.091,17.773,.087,0x56615e);
 // Sloping western lot line. The north wall runs parallel to Wiggins.
 const p=[[16.799,front],[48.636,front],[49.879,-260.476],[19.912,-257.284]];
 const corner=(i,y)=>[p[i][0],y,p[i][1]];
 quad(corner(0,13.191),corner(1,13.191),corner(2,13.191),corner(3,13.191),0x8a8984);
 for(const j of [1,2]){
   quad(corner(j,.073),corner(j+1,.073),corner(j+1,13.196),corner(j,13.196),0xe1afa0,'redbrick',j===1?26:14,6.15);
   const [a,b]=p[j],[u,v]=p[j+1],w=Math.hypot(u-a,v-b);
   at((a+u)/2,(b+v)/2,Math.atan2(b-v,u-a));
   if(j===1){
     for(let k=0;k<3;k++)g.windowsInRow(-1.657,w-3.314,1.021+k*4.139,2.651,13,5)
   }
   wigginsLibrary(g,w,panels,upperPanels,j===1);
   box(0,13.006,.05,w+.33,.319,.471,stone)
 }
 // Keep collisions along the facade and clear the full plaza in front.
 for(let k=0;k<6;k++)
   solids.push([16.82+k*.517,-212.28-8.998*k,48.857+.196*k,front-8.998*k]);
 // The south elevation turns to brick just after the corner doors.
 // The eight positions visible from 68 Witherspoon establish the axes
 // of the colonnade. Continue the spacing north to Wiggins.
 libraryReturn(g,front);
 at(18.524,-233.782,-PI/2-.0576);
 const axes=[-23.617,-18.248,-12.878,-7.624,-2.553,2.34,7.114,11.672,16.06,20.31,24.461];
 for(let j=0;j<axes.length-1;j++){
   const pitch=axes[j+1]-axes[j],u=axes[j]+pitch/2;
   // The silver belt sits well above the entrance canopy. A fine
   // mullion crosses the tall lower lights partway up the first bay.
   wall(u,.14,.008,pitch+.008,.55,0xbfb8a8,'concrete',2,.35);
   box(u,.627,.066,pitch,.083,.25,0xc6c4b7);
   for(const [y,height,key,shade] of [[.699,6.952,panels,.91],[8.24,4.67,upperPanels,.82]]){
     wall(u,y,.052,pitch+.012,height,0xf1f7f5,key,j%3?.486:-.533,1,shade);
     for(let k=-1;k<=1;k++)
       box(u+k*pitch*.248,y,.119,.073,height,.137,0xa3aea7)
   }
   for(const v of [1.29,3.16,4.41,6.46,7.01,9.04,11.831,12.36])
     box(u,v,.114,pitch,.067,.121,0x909e94);
   if(j===7||j===8){
     const d=j===8?1:-1;
     for(const dy of [0,1.062]){
       g.stroke(u-pitch/2,2.137-d*1.032+dy,u+pitch/2,2.137+d*1.032+dy,.073,.079,0x94a099)
     }
     for(let i=-4;i<=4;i++){
       const t=i*.103;
       wall(u+t*pitch,2.137+d*t*2.064,.085,.027,1.06,0xa7b6ad)
     }
   }
   if(j===9){
     const p=u-.541;
     box(p,1.008,.21,1.72,2.495,.055,0xa3aea8);
     wall(p,1.048,.24,1.617,2.415,0x162321);
     text('FIVE-STAR',p,2.741,.254,1.443,.284,white);
     text('LIBRARY',p,2.381,.254,1.339,.293,white);
     for(let i=0;i<5;i++)wall(p+(i-2)*.237,1.866,.254,.136,.133,0xc7a877);
     g.landmarks.libraryPoster=xyz(p,2.126,.24)
   }
 }
 for(const [j,u] of axes.entries()){
   column(g,u,.271,.441);
   const p=xyz(u,.293,.271);
   trunks.push([p[0],p[2],.441]);
   if(j>=3)g.landmarks['libraryPier'+j]=p
 }
 const mid=(axes[0]+axes.at(-1))/2,span=axes.at(-1)-axes[0];
 for(const y of [7.615,12.886])libraryBeam(g,mid,y,span+.66);
 libraryCorner(g);
 // The planted openings lie between the curb and the western colonnade.
 // Upgrade to granite curb surrounds, slotted cast-iron tree grates and tapered trunks.
 at();
 for(const [i,x,z,h] of [[0,12.581,-228.398,4.067],[1,12.972,-219.714,3.939]]){
   g.floor(x,.155,z,1.62,1.88,0xd2c8b6,'concrete',.8,1);
   g.floor(x,.162,z,1.42,1.66,0x584a3c);
   for(let k=-3;k<=3;k++){
     box(x+k*.19,.166,z,.045,.024,1.62,0x3a3e3c);
     box(x,.166,z+k*.22,1.38,.024,.045,0x3a3e3c)
   }
   g.pole(x,.153,z,.075,2.75,0x605043,.042,8);
   for(const s of [-1,1])g.pole(x+s*.36,.16,z,.018,1.65,0x7d654d,.015,5);
   for(let j=0;j<3;j++){
     const r=[.829,.938,.629][j];
     g.plant(x,z,h-1.94+j*.779,r,0xbacc83,9)
   }
   trunks.push([x,z,.119]);
   g.landmarks['libraryTree'+i]=[x,h,z]
 }
 at(0,-202.163);
 addShop('Princeton Public Library','65 Witherspoon St',20.252,23.512);
 g.directory.at(-1).view=[22.013,-188.613,0,.257];
 at()
}

// The tall reading room is nearly square in the roof returns. A short
// eased corner links the two glass faces above the entrance canopies.
function libraryCorner(g){
 const {at,xyz,box,wall,quad,solids,canvas,text}=g;
 const x0=15.569,x1=23.723,s=-202.211,n=-210.394,r=.228;
 const cx=x0+r,cz=s-r,height=16.074;
 const enamel=0x6a7570,blade=0x9db8ae;
 const glazing=canvas('Library reading room',512,768,c=>{
   const tint=c.createLinearGradient(0,0,0,768);
   for(const [y,col] of [[0,'#7a979a'],[.26,'#90a5a6'],[.54,'#455f5e'],[1,'#263337']])tint.addColorStop(y,col);
   c.fillStyle=tint;c.fillRect(0,0,512,768);
   for(const ly of [0,137,391]){
     c.fillStyle='#ded5ba58';c.fillRect(10,ly+12,492,28);
     for(let j=0;j<6;j++){
       const bx=16+82*j;
       c.fillStyle='#fcf5d4c8';c.fillRect(bx+6,ly+22,56,5);
       if(!ly)continue;
       c.fillStyle='#29424175';c.fillRect(bx,ly+44,72,185);
       c.fillStyle='#96aba498';c.fillRect(bx-4,ly+142,80,6);
       c.fillStyle='#6c564270';c.fillRect(bx+8,ly+161,56,56)
     }
   }
   c.fillStyle='#d8ebe424';c.beginPath();
   c.moveTo(-60,0);c.lineTo(175,0);c.lineTo(385,768);c.lineTo(225,768);c.closePath();c.fill()
 });
 solids.push([cx,-210.426,x1,s],[x0,n,cx,cz]);
 function face(x,z,angle,width,lastDoor){
   at(x,z,angle);
   const door=lastDoor?width*.243:-width*.136;
   for(let j=0;j<2;j++){
     const u=(j-.5)*width/2;
     wall(u,.119,0,width/2,height-.119,0xedf8f2,glazing,j?1:-1,1,.84)
   }
   // Both faces terminate inside the shared brick pier. Stop the
   // lower rails at the shaft instead of leaving an exposed cutoff.
   const hand=lastDoor?1:-1;
   for(let i=0;i<=6;i++){
     const u=width*(i/6-.5);
     if((lastDoor&&i===0)||(!lastDoor&&i===6))continue;
     box(u,.112,.065,i%3?.073:.144,height-.112,.166,enamel);
     box(u,height-.28,.104,.093,.561,.11,steel)
   }
   for(const y of [7.615,12.886])libraryBeam(g,0,y,width+.042);
   for(const y of [1.29,3.16,4.41,6.46,7.01,9.04,11.831,12.36,height-.75])
     box(hand*.047,y,.115,width-.094,.065,.098,enamel);
   // The door frame stands forward of the curtain wall below the blade.
   const opening=lastDoor?3.069:3.735;
   g.entry(door,opening,3.021,0x494d50,{z:.213,doors:2,flare:.231,tint:0xb8cbca,panel:.309});
   for(const dx of [-1,1]){
     const x=door+dx*(opening-.27)*.45;
     box(x,2.782,.344,.043,.063,.289,steel);
     g.pole(x,2.605,.473,.048,.104,0xffebbd,.099,10);
     g.pole(x,2.708,.473,.099,.113,0xfef0ce,.052,10)
   }
   // Threshold walk-off mat, illuminated 65 transom backing, and ADA opener post
   for(const k of [-1,1])g.floor(door+k*opening*.236,.162,.858,opening*.459,1.198,0x353937);
   box(door,2.45,.34,.82,.48,.07,0x273835);
   const adaX=door+(lastDoor?-opening/2-.34:opening/2+.36);
   if(lastDoor){
     box(adaX,.14,.52,.11,.96,.11,0x525c59);
     wall(adaX,.82,.58,.085,.085,0x3874ad)
   }
   if(!lastDoor){
     column(g,1.127,.193,.421);
     const p=xyz(1.127,.293,.193);
     g.trunks.push([p[0],p[2],.421]);
     g.landmarks.libraryDoorPier=p;
     g.landmarks.libraryDoorNorth=xyz(door-opening/2,1.661,.28);
     g.landmarks.libraryDoorSouth=xyz(door+opening/2,1.661,.28)
   }
   const widthSign=5.466,center=lastDoor?.537:-.893;
   // Translucent glass skylight canopy deck with crisp aluminum rafters & purlins
   box(center,3.152,1.349,widthSign+.127,.075,2.749,0xa2beb6);
   for(const pz of [.46,1.35,2.24])box(center,3.105,pz,widthSign+.08,.055,.065,0x73817d);
   for(let j=0;j<8;j++){
     const x=center+(j-3.5)*widthSign/7.151;
     box(x,3.098,1.361,.064,.122,2.846,steel);
     box(x,3.218,1.326,.028,.045,2.742,0xcbd5ca)
   }
   // Recessed warm soffit downlights along the entrance canopy underside
   for(let j=0;j<4;j++){
     const lx=center+(j-1.5)*1.28;
     g.floor(lx,3.112,1.42,.18,-.18,0xfff3d4)
   }
   // Signature diagonal stainless-steel suspension tie-rods back to the facade
   for(const rx of [center-widthSign*.36,center,center+widthSign*.36]){
     box(rx,4.28,.16,.14,.18,.14,0x687370);
     box(rx,3.24,2.34,.11,.10,.12,0x687370);
     for(const s of [-.022,.022]){
       quad(xyz(rx+s,3.29,2.34),xyz(rx+s,4.34,.18),xyz(rx+s,4.38,.18),xyz(rx+s,3.33,2.34),0xcbd3ce)
     }
     quad(xyz(rx-.022,3.31,2.34),xyz(rx+.022,3.31,2.34),xyz(rx+.022,4.36,.18),xyz(rx-.022,4.36,.18),0xd9e0dc)
   }
   // Pale green fascia between slim metal rails.
   box(center,3.193,2.647,widthSign,.761,.137,blade);
   box(center,3.925,2.657,widthSign+.12,.072,.22,0x9fb8ae);
   box(center,3.152,2.657,widthSign+.12,.055,.22,0x9fb8ae);
   text('Princeton Public Library',center,3.294,2.737,widthSign-.231,.537,0x33443d,'600 92px Georgia');
   text('65',door,2.496,.405,.627,.389,white);
   // The uppermost steel screen turns along both elevations.
   box(0,height-.154,.084,width+.238,.23,.464,0x5c6762);
   for(let j=0;j<=8;j++){
     const x=width*(j/8-.5);
     box(x,height+.236,.389,.079,.128,2.19,enamel)
   }
   for(const z of [.028,.784,1.443])box(0,height+.245,z,width+.15,.123,.076,0x839088)
 }
 face((cx+x1)/2,s,0,x1-cx,true);
 face(x0,(cz+n)/2,-PI/2,cz-n,false);
 at();
 column(g,x0-.096,s+.096,.381);
 g.landmarks.libraryCornerPier=[x0-.096,.18,s+.096];
 g.landmarks.libraryCornerBelt=[x0-.096,7.615,s+.096];
 g.landmarks.libraryCornerCornice=[x0-.096,12.886,s+.096];
 g.trunks.push([x0-.096,s+.096,.398]);
 box((x0+x1)/2,height-.202,(s+n)/2,x1-x0-.046,.236,s-n-.079,0x6f7a75);
 const segs=12;
 const point=(i,y,extra=0)=>[cx+(r+extra)*cos(PI*.5+PI*i/(segs*2)),y,cz+(r+extra)*sin(PI*.5+PI*i/(segs*2))];
 for(let i=0;i<segs;i++){
   quad(point(i,.103),point(i+1,.103),point(i+1,height),point(i,height),0xdbe8e2,glazing,.095,1,.82);
   for(const [y,d,depth] of [[7.615,.853,.556],[12.886,.853,.556],[height-.154,.316,.23],[height+.245,1.443,.123]]){
     quad(point(i,y,d),point(i+1,y,d),point(i+1,y+depth,d),point(i,y+depth,d),steel);
     quad(point(i,y+depth),point(i+1,y+depth),point(i+1,y+depth,d),point(i,y+depth,d),0xbcc6c1);
     quad(point(i,y),point(i,y,d),point(i+1,y,d),point(i+1,y),steel)
   }
 }
 for(const [x,z,angle,w] of [[x1,(s+n)/2,PI/2,s-n],[(x0+x1)/2,n,PI,x1-x0]]){
   at(x,z,angle);
   wall(0,.113,0,w,height-.114,0xede5d9,glazing,1,1,.73);
   for(let j=0;j<6;j++)box(w*(j/5-.5),.138,.062,.096,height-.128,.11,enamel);
   for(const y of [7.615,12.886])box(0,y,.171,w,.556,.372,steel);
   box(0,height,.118,w+.203,.123,.421,steel)
 }
 at()
}

// Housing above two plaza-facing restaurants screens the west side of
// the parking decks. One narrow wing extends north beside the library.
function hinds(g){
 const {at,xyz,box,wall,quad,pole,solids,entry,display,text,addShop,
        windowsInRow,light,awning,cornice}=g;
 const face=44.789,front=-182.767,red=0xf5d3b8;
 at();
 box(54.82,0,-182.769,18.634,16.521,27.138,red,'redbrick',2.22);
 box(58.174,0,-206.467,10.808,16.634,20.728,red,'redbrick',2.22);
 box(54.003,16.519,-182.698,19.638,.513,27.43,0xa89582);
 solids.push([face,-196.333,64.099,-169.202],[52.77,-216.827,63.582,-196.317]);
 at(face,front,-PI/2);
 // Lower street wall and slightly set-back top floor.
 box(0,3.69,-.408,27.059,9.997,1.016,red,'redbrick',2.177);
 for(let j=0;j<4;j++){
   const z=j===3?-.674:.125,height=4.491+j*3.13;
   windowsInRow(0,26.315,height,1.858,10,j,{z});
   box(.048,height-.214,z+.041,26.278,.142,.196,stone);
   // Plain stone window heads above the sash rows.
   if(j<3)for(let i=0;i<10;i++){
     const wx=(i-4.5)*2.545;
     box(wx,height+1.86,z+.06,1.32,.14,.16,stone)
   }
 }
 cornice(-13.599,13.599,13.573,stone,.412,35);
 for(const u of [-13.394,-7.088,-.031,7.112,13.481]){
   box(u,.13,.067,.614,13.491,.426,red,'redbrick',2.187);
   // Cast-stone pier base, mid-band capital, and warm bronze coach sconce
   box(u,.13,.09,.70,.56,.49,stone);
   box(u,3.62,.10,.70,.22,.50,stone);
   box(u,2.38,.32,.12,.38,.18,iron);
   box(u,2.44,.38,.09,.24,.09,0xffe8ba)
 }
 for(const [name,address,left,right,tint] of [
   ['Witherspoon Grill','57 Witherspoon St',-13.117,5.748,0x323632],
   ['Kristine’s','51 Witherspoon St',5.868,13.181,0x344959]
 ]){
   const u=(left+right)/2,w=right-left;
   display(left,u-1.135,3.297,tint,{glass:'restaurant',panes:Math.max(1,Math.round(w/4)),bottom:.48,rail:2.596});
   display(u+1.135,right,3.297,tint,{glass:'restaurant',panes:Math.max(1,Math.round(w/4)),bottom:.48,rail:2.596});
   g.floor(u,.134,-.211,2.256,.729,0xcda889,'masonry',1.017,.336);
   g.floor(u,3.21,-.21,2.22,-.66,0xf4e3be);
   entry(u,2.27,3.236,tint,{glass:'diner',doors:2,flare:.217,z:-.448});
   // Freestanding wrought-iron menu pedestal stand beside the recessed entrance
   g.pole(u-1.48,.14,.32,.14,.05,iron,.12,8);
   g.pole(u-1.48,.19,.32,.025,1.06,iron,.025,6);
   box(u-1.48,1.22,.32,.46,.56,.07,0x272a28);
   wall(u-1.48,1.27,.36,.38,.46,0xf2e7d0);
   box(u,3.16,.138,w,.62,.285,tint);
   box(u,3.77,.17,w+.06,.075,.36,stone);
   awning(u,w-.2,2.48,name==='Witherspoon Grill'?0x96342f:tint,{rise:.54,reach:1.48,valance:.24});
   // Dark steel awning support arms
   for(const ax of [left+.22,right-.22])
     quad(xyz(ax,2.08,.14),xyz(ax,2.48,1.44),xyz(ax,2.52,1.44),xyz(ax,2.13,.14),iron);
   // The narrower sign sits between a brick pier and the corner tower.
   const narrow=name==='Kristine’s';
   text(name.toUpperCase(),narrow?u-.786:u,3.31,.305,narrow?2.693:6.016,.34,white,'600 92px Georgia');
   addShop(name,address,left,right)
 }
 at(54.716,-169.243);
 for(let j=0;j<4;j++)windowsInRow(0,18.617,4.502+j*3.165,1.853,6,j+2,{z:.092});
 cornice(-9.356,9.356,16.441,stone,.367,22);
 // The short octagonal corner projection appears in plan and in the
 // higher returns above the southern end of the restaurant frontage.
 const x=46.358,z=-170.629,r=2.57;
 at();
 for(let j=0;j<8;j++){
   const a=Math.PI*j/4;
   at(x+r*cos(a),z+r*sin(a),PI/2-a);
   box(0,0,-.438,2.176,17.419,.932,red,'redbrick',2.133);
   for(let k=0;k<5;k++)light(0,.771+k*3.242,1.287,2.188,k,.061);
   for(const by of [3.85,10.35])box(0,by,.04,2.22,.18,.34,stone);
   box(0,17.208,.047,2.252,.332,.432,stone)
 }
 at();pole(x,17.474,z,r+.226,.824,0x69645c,.024,8);
 solids.push([x-2.533,z-1.962,x+2.425,z+2.477]);
 at(52.748,-206.574,-PI/2);
 for(let j=0;j<4;j++)windowsInRow(0,19.568,4.454+3.166*j,1.872,6,j);
 at()
}

function garage(g){
 const {at,box,wall,solids,text,quad,xyz}=g;
 const concrete=0xe2d5bf,brick=0xdeaa8c,shadow=0x424947;
 const l=69.271,r=103.102,z=-148.211;
 at();
 // Ramp elevations follow two opposing runs of the 2015 roof returns.
 // The sloping decks meet the north landing at the same elevation. The
 // front openings, rear parapet and portals have their own level heads.
 const structure=draw=>g.level(84.91,-147.54,draw);
 const ramp=t=>Math.max(0,Math.min(1,(-t-165.837)/32.854));
 const east=t=>12.671+ramp(t)*1.568,west=t=>15.714-ramp(t)*1.475;
 const landing=east(-212.171);
 const padY=12.554,parapet=1.227;
 function slab(a,b,n,s,deck){
   const h=deck(n),k=deck(s),c=0x99988b;
   quad([a,k,s],[b,k,s],[b,h,n],[a,h,n],c);
   for(const x of [a,b])
     quad([x,padY,n],[x,padY,s],[x,k,s],[x,h,n],concrete);
   for(const [t,y] of [[s,k],[n,h]])
     quad([a,padY,t],[b,padY,t],[b,y,t],[a,y,t],concrete)
 }
 structure(()=>{
   box(83.086,0,-181.958,38.028,padY,53.606,concrete,'stucco',3.116);
   box(85.514,0,-210.377,33.172,padY,3.791,concrete,'stucco',3.116);
   box(82.812,0,-214.562,27.754,landing,4.878,concrete);
   box(84.087,2.368,-151.799,29.632,east(z)-2.368,7.136,concrete,'stucco',3.138);
   box(78.629,0,-151.799,18.716,3.932,7.136,brick,'redbrick',2.183);
   for(const [n,s] of [[-208.761,-198.691],[-198.691,-165.837],[-165.837,-155.153]]){
     slab(64.072,84.191,n,s,west);
     slab(84.191,102.1,n,s,east);
     for(const [x,deck] of [[64.057,west],[84.14,west],[102.13,east]]){
       const h=deck(n),k=deck(s);
       quad([x,h-.12,n],[x,k-.12,s],[x,k+parapet,s],[x,h+parapet,n],concrete)
     }
   }
   slab(68.928,102.1,-212.268,-208.761,east);
   box(74.198,west(z)-.113,-155.179,20.223,parapet+.114,.379,stone);
   box(82.832,landing-.112,-216.872,27.837,parapet+.114,.429,stone);
   box(99.337,landing-.091,-212.08,5.733,parapet+.093,.427,stone);
   // The glazed stair enclosure projects past the east wall. Its roof
   // is behind the trees in the street views.
   box(100.976,2.571,-153.596,4.252,14.583,10.06,concrete,'stucco',3.116);
   box(100.976,16.877,-153.596,4.483,.376,10.311,white);
 });
 solids.push([64.016,-208.761,102.1,-155.126],[68.917,-212.27,102.1,-208.735],
             [68.917,-217.06,96.725,-212.227],[l,-155.186,99.456,z],
             [99.456,-155.186,r,-152.752],[102.863,-152.752,r,-148.792]);
 function bays(a,b,y,n,reach=.021){
   const w=(b-a)/n;
   for(let j=0;j<n;j++){
     const u=a+(j+.5)*w;
     wall(u,y,reach,w-.696,1.665,shadow);
     wall(u,y+.219,reach+.014,w-.742,1.078,0x292e2d);
     wall(u,y+.906,reach+.027,w-.84,.076,steel);
     wall(u,y+.219,reach+.032,.127,1.36,steel);
     box(u,y-.171,reach+.068,w-.399,.171,.231,stone)
   }
 }
 garageShops(g,z);
 garageDoors(g,z);
 garageStair(g,z);
 garageScreens(g,structure,z);
 structure(()=>{
   // The open side follows the ramp. At the north end the top deck is
   // roughly a half-storey above its level at the entrance.
   at(102.108,-183.729,PI/2);
   const band=(a,b,y,h,reach,color)=>{
     const end=u=>east(-183.729-u)-east(z)+y;
     const left=end(a),right=end(b);
     quad(xyz(a,left,reach),xyz(b,right,reach),xyz(b,right+h,reach),xyz(a,left+h,reach),color)
   };
   const count=13,step=56.715/count;
   for(let k=0;k<4;k++){
     const y=1.134+k*2.973;
     for(let j=0;j<count;j++){
       const u=-28.348+(j+.5)*step,a=u-(step-.697)/2,b=u+(step-.697)/2;
       band(a,b,y,1.665,.052,shadow);
       band(a+.024,b-.024,y+.219,1.078,.064,0x292e2d);
       band(a+.042,b-.042,y+.906,.076,.074,steel);
       band(u-.063,u+.063,y+.219,1.36,.081,steel);
       band(a-.136,b+.136,y-.171,.171,.089,stone)
     }
     const stops=[-28.456,-17.892,14.962,28.501];
     for(let i=1;i<stops.length;i++)band(stops[i-1],stops[i],y+1.914,.285,.091,0xbeb3a0)
   }
   at(82.878,-217.071,PI);
   for(let k=1;k<4;k++)bays(-13.844,13.834,1.296+3.192*k,7);
   box(0,14.953,.041,27.852,.406,.324,white)
 });
 // North service face seen from the east turn of Sylvia Beach Way,
 // June 2026. Keep the rear deck and footprint, with the door and
 // adjacent louvers on the same datum as the garage above.
 structure(()=>{
   box(0,-.78,.062,27.719,4.916,.18,brick,'redbrick',2.14);
   box(0,3.353,.121,27.808,.442,.194,concrete);
   box(0,-.78,.126,27.726,1.253,.202,concrete);
   // Looking south, the entrance is to the right of the exit.
   for(const [x,entry] of [[5.993,false],[10.873,true]]){
     wall(x,-.186,.248,4.371,3.212,0x22262a);
     box(x,2.856,.287,4.522,.471,.331,0x29282c);
     if(entry){
       text('ENTRANCE',x,2.924,.477,1.795,.314,white,'600 92px Arial');
       box(x,2.442,.327,3.653,.112,.106,0xf9bd26);
       for(const s of [-1,1])box(x+s*1.77,2.551,.323,.026,.34,.029,iron)
     }
     box(x,3.598,.417,1.978,1.063,.701,0x898b87);
     for(let j=0;j<8;j++)wall(x,3.698+.109*j,.778,1.831,.023,0x494d49)
   }
   for(let j=0;j<6;j++){
     const x=2.01-j*2.855;
     wall(x,.447,.232,2.158,2.681,0x383936);
     for(let i=0;i<18;i++)box(x,.524+.142*i,.272,2.122,.066,.102,0x5c625f);
     wall(x,.446,.333,.064,2.674,0x8a8882)
   }
 });
 // A barrier and yellow bollard at the edge of the bay, clear of the
 // narrow traffic lane. Its inner arm does not open a walking route.
 box(8.434,0,.448,.288,1.171,.304,0xdad9cf);
 box(10.305,.884,.448,3.711,.096,.09,white);
 for(let i=0;i<6;i++)box(8.816+i*.566,.876,.45,.139,.108,.095,0x728694);
 g.pole(8.19,.04,.521,.098,1.064,0xefbd37,.095,8);
 at()
}

// Spring Street. The paired June stations put EXIT west of ENTRY.
// The stair door and its lower ramp are beyond both drive lanes.
function garageShops(g,z){
 const {at,box,display,entry,text,pole,trunks}=g;
 at(0,z);
 const centers=Array.from({length:7},(_,i)=>70.499+2.632*i);
 for(const [i,x] of centers.entries()){
   // The four last awnings and the edge of the preceding one are
   // visible from across the store. Continue their spacing to the west.
   g.level(x,z,()=>{
     if(i===3)entry(x,2.114,3.046,iron,{doors:2,z:.142,flare:.088});
     else{
       display(x-1.054,x+1.054,3.072,iron,{glass:i>4?'office':i%2?'courier':'reading',
               bottom:.439,rail:2.442,panes:2,plinth:stone});
       box(x,0,.081,2.135,.371,.184,stone)
     }
     const h=i<4?2.249:2.249+(i-3)*.076;
     g.awning(x,2.174,h,0x803c43,{rise:3.193-h,valance:.228,reach:.909});
     if(i===2)text('THE OFFICE STORE',x,h+.028,.956,1.823,.158,0xeadfc3,'500 90px Georgia');
     if(i>1)g.landmarks['hinksonCanopy'+i]=g.xyz(x,h,.922);
     if(i===3)text('Hinkson’s',x,h+.019,.952,1.355,.204,0xeadfc3,'italic 600 90px Georgia')
   })
 }
 for(let j=0;j<8;j++){
   const u=69.235+j*2.632;
   box(u,0,.002,.396,3.246,.179,0xc69379,'redbrick',2.196);
   box(u,.119,.093,.476,.371,.244,stone);
   box(u,3.16,.093,.48,.14,.25,stone);
   box(u,2.652,.166,.046,.059,.312,iron);
   pole(u,2.418,.291,.148,.221,0xfff2d1,.069,8);
   pole(u,2.639,.291,.069,.094,iron,.047,7)
 }
 g.addShop('Hinkson’s The Office Store','28 Spring St',72.772,83.952);
 // This is a concrete crossing bollard, separate from the four yellow
 // posts guarding the driveway. Keep a clear line to the shop.
 pole(87.47,.119,.981,.142,.766,0xbeb8a7,.122,9);
 pole(87.47,.885,.981,.122,.05,0xd7d1c0,.06,9);
 trunks.push([87.47,z+.981,.142])
}

function garageDoors(g,z){
 const {at,box,floor,wall,quad,xyz,text,trunks,pole}=g,brick=0xdeaa8c;
 const lanes=[[88.337,92.724,'EXIT'],[93.963,98.246,'ENTRY']];
 at(0,z);
 for(const [x,w] of [[87.975,.722],[93.343,1.237],[98.794,1.082]]){
   box(x,0,-3.654,w,3.807,7.629,brick,'redbrick',2.347);
   box(x,.105,.144,w+.076,.453,.266,stone);
   box(x,3.56,.14,w+.09,.19,.28,stone)
 }
 for(const [a,b,s] of lanes){
   const u=(a+b)/2,w=b-a;
   floor(u,.131,-3.238,w+.109,7.687,0x555650,'asphalt',w*.57,4.023);
   box(u,0,-6.862,w+.079,3.918,.057,0x202322);
   for(const sign of [-1,1]){
     // The dark opening recedes between the brick piers. Side walls
     // catch the daylight only at the first part of the entrance.
     const x=u+sign*(w*.5-.011);
     quad(xyz(x,.135,-.993),xyz(x,.135,-6.816),xyz(x,3.478,-6.816),xyz(x,3.478,-.993),0x48443d);
     wall(u+sign*w*.436,.107,-6.818,.102,2.507,0x626563);
     box(u+sign*w*.283,2.929,-2.476,.126,.067,1.658,0xe8e2c4);
     box(u+sign*w*.283,2.929,-4.92,.126,.067,1.658,0xd4ceae)
   }
   g.level(u,z,()=>{
     box(u,2.787,-.126,w+.17,.453,.557,0x323736);
     box(u,3.228,-.013,w+.279,.072,.813,0x444743);
     text(s,u,2.852,.165,1.199,.331,0xede9d8,'600 92px Arial');
     // Illuminated lane indicator box beside EXIT/ENTRY lettering
     box(u+1.35,2.87,.165,.46,.28,.07,0x222625);
     wall(u+1.35,2.90,.206,.34,.20,s==='ENTRY'?0x48b86a:0xd45248);
     // Overhead yellow clearance bar suspended inside the ENTRY lane
     if(s==='ENTRY'){
       box(u,2.42,-.58,w-.62,.11,.09,0xe6b42e);
       for(const cx of [u-1.35,u+1.35])box(cx,2.53,-.58,.025,.28,.025,iron)
     }
     g.landmarks[s+'SpringL']=xyz(a,3.018,.165);
     g.landmarks[s+'SpringR']=xyz(b,3.018,.165);
     const x=s==='EXIT'?b-.563:a+.563;
     box(x,0,-1.653,.411,1.302,.439,0x929890);
     box(x,.779,-1.402,.34,.394,.106,iron);
     wall(x,.83,-1.345,.26,.22,0x8dbad4);
     box(x,1.143,-1.347,.26,.036,.037,0xd1a046);
     if(s==='EXIT'){
       box(u,1.108,-1.315,w-.942,.087,.089,white);
       for(let i=-3;i<=3;i++)wall(u+.442*i,1.11,-1.265,.206,.084,0xb6423e)
     }
   })
 }
 for(const x of [88.504,92.616,94.113,98.048]){
   pole(x,.113,.379,.088,.896,0xe2a925,.089,8);
   pole(x,.72,.379,.092,.09,0xf4f0e4,.092,8);
   pole(x,.928,.379,.094,.133,0xf5c547,.076,8);
   trunks.push([x,z+.379,.102])
 }
 for(const x of [92.006,94.596]){
   box(x,.13,.239,.329,.051,.329,0x594439);
   pole(x,.18,.239,.139,.468,0xbd5224,.028,7);
   pole(x,.384,.239,.095,.095,0xefdfc3,.072,7);
   trunks.push([x,z+.239,.133])
 }
 g.addShop('Spring Street Garage','24 Spring St',88.337,98.246)
}

function garageScreens(g,structure,z){
 const {at,wall,box}=g;
 const louver=g.canvas('Spring perforated aluminum shades',192,192,c=>{
   c.fillStyle='#303432';c.fillRect(0,0,192,192);
   for(let i=0;i<12;i++){
     c.fillStyle='#787b71';c.fillRect(0,i*16,192,7);
     c.fillStyle='#adae9d';c.fillRect(0,i*16,192,3)
   }
   c.fillStyle='#999c8f';
   for(let i=0;i<3;i++)c.fillRect(i*94,0,4,192)
 });
 at(0,z);
 structure(()=>{
   box(84.077,12.583,-.239,29.611,1.159,.436,0xe2d5bf);
   box(69.396,12.543,-3.736,.279,1.196,7.346,0xe2d5bf);
   const vent=(x,y,w,dy)=>{
     wall(x,y+dy,.026,w,2.327-dy,0x353633);
     wall(x,y+dy,.041,w-.163,1.558-dy,0x222522);
     wall(x,y+1.477,.064,w-.053,.824,white,louver);
     wall(x,y+1.019,.082,w,.068,0xa87667);
     wall(x,y+dy,.085,.061,1.464-dy,steel);
     box(x,y+dy-.097,.053,w+.243,.125,.267,stone)
   };
   for(let k=0;k<3;k++){
     const y=3.304+k*3.223;
     for(let j=0;j<11;j++){
       const x=70.499+2.632*j;
       vent(x,y,j>=7?1.651:1.934,k?0:Math.max(0,(84.718-x)*.066))
     }
     box(84.073,y+2.318,.016,29.799,.143,.153,stone)
   }
   box(84.086,13.526,.131,29.934,.362,.435,white);
   for(const x of [87.948,93.326,98.626]){
     box(x,3.123,.054,.891,10.319,.298,stone);
     wall(x,3.187,.212,.713,10.169,0xcecfc8,louver,1,5);
     for(const d of [-.386,0,.386])wall(x+d,3.177,.238,.055,10.189,white)
   }
 });
}

function garageStair(g,z){
 const {at,xyz,quad,wall,box,floor,solids,trunks,text,entry}=g;
 // Keep the public approach open through the two handrails under
 // the projecting concrete landing. The lobby and doors stop the walk.
 const x=101.437,door=-152.752,front=-147.132;
 const left=100.549,right=102.666;
 g.apron(99.378,door,103.122,z,0xc3bdad,'concrete',.149);
 // The gates beside the stair screen the private rear lot. Keep the
 // sidewalk and the short apron in front of them continuous.
 const gate=-150.379;
 g.apron(102.719,-148.254,107.52,-147.569,0xcfc5b3,'concrete',.132);
 g.apron(103.114,gate,107.52,-148.237,0xbbad9a,'concrete',.128);
 floor(105.311,.051,-155.491,4.526,10.246,0x777369,'asphalt',2.136,4.827);
 g.rails([[103.12,gate],[107.457,gate]],1.811,{base:.203,pitch:.143,flat:true,tint:steel});
 solids.push([103.073,gate-.078,107.492,gate+.078]);
 at();
 const point=(u,t,h)=>xyz(u,.153+.158*t+h,front+(door-front)*t);
 quad(point(left,0,0),point(right,0,0),point(right,1,0),point(left,1,0),
      0xd9d4c9,'concrete',.983,2.681);
 for(const u of [left,right]){
   quad(point(u,0,-.014),point(u,1,-.181),point(u,1,.003),point(u,0,.003),0xbcb8a9);
   for(const h of [.482,.916]){
     for(const i of [-1,1])
       quad(point(u+i*.021,0,h-.021),point(u+i*.021,1,h-.021),
            point(u+i*.021,1,h+.021),point(u+i*.021,0,h+.021),iron);
     quad(point(u-.021,0,h+.021),point(u-.021,1,h+.021),point(u+.021,1,h+.021),point(u+.021,0,h+.021),iron)
   }
   for(let k=0;k<=5;k++)box(u,.146,front+(door-front)*k/5,.044,.933+.158*k/5,.044,iron);
   solids.push([u-.023,door,u+.023,front+.021])
 }
 at(x,door);
 box(-.147,0,-1.412,3.668,4.517,2.827,0x706e67,'stucco',1.731);
 // The address belongs below the concrete landing.
 entry(.119,1.935,2.361,steel,{doors:2,z:.096,flare:.094,panel:.537,glass:'glazing',transom:2.072});
 box(.119,2.129,.184,.593,.213,.046,steel);
 text('24',.119,2.137,.222,.398,.196,white);
 at(102.911,-150.628,PI/2);
 box(0,0,-.021,4.238,3.849,.188,0x526565);
 box(0,0,.071,4.291,.402,.085,steel);
 for(let i=0;i<4;i++)g.reflection((i-1.5)*1.008,.346,.096,.966,2.724,0x78969a,.814);
 at();
 g.level(x,z,()=>{
   box(101.26,2.421,-150.468,5.012,.743,4.837,0xd2c5ad,'stucco',3.167);
   box(101.314,3.134,-150.468,5.028,.204,4.942,white);
   // Recessed soffit downlights under the projecting concrete stair landing
   for(const lx of [100.3,102.2])floor(lx,2.416,-149.8,.22,-.22,0xfff0cc);
   g.landmarks.springSlabWest=xyz(98.8,3.338,-147.997);
   g.landmarks.springSlabEast=xyz(103.766,2.421,-148.049);
   box(100.96,3.318,-150.961,4.294,.631,4.669,0xabaab0);
 });
 // A glazed vertical bay on the long wall, wrapping the corner. The
 // exact stair flights cannot be recovered through the reflection.
 g.level(84.91,-147.54,()=>{
   for(const [u,t,a,w,m] of [[102.194,-148.537,0,1.723,2],[103.135,-151.091,PI/2,4.936,5]]){
     at(u,t,a);
     for(let i=0;i<4;i++){
       const b=2.592+3.429*i;
       for(let j=0;j<m;j++)g.reflection(w*((j+.5)/m-.5),b+.028,.081,w/m-.057,3.335,0x728588,.796);
       box(0,b,.115,w,.085,.09,steel);
       box(0,b+1.763,.115,w,.055,.07,steel);
       if(i>0)g.stroke(-w/2,b+.346,w/2,b+1.978,.123,.086,0x697471)
     }
   }
 });
 at(100.463,-147.757);
 g.landmarks.springStairSign=xyz(0,1.391,.055);
 box(0,0,0,.072,1.281,.072,iron);
 box(0,.02,0,.18,.04,.18,iron);
 box(0,1.02,0,1.19,.73,.11,0xc6cfc9);
 box(0,1.037,0,1.139,.695,.12,0x285048);
 for(const [s,y,w,h] of [['SPRING STREET',1.439,.941,.154],['GARAGE',1.174,.767,.217]])
   text(s,0,y,.068,w,h,white);
 trunks.push([100.463,-147.757,.206]);
 at()
}

// The two trees at the curb are in planted openings. The larger trees
// in the square stand in pavement on the far side of the entry screens.
function plazaThreshold(g){
 const {at,box,floor,pole,quad,solids,trunks}=g;
 at();
 // Continuous pale paving from the corner doors to Sylvia Beach Way.
 // The brickwork starts south of that aisle. Leave the existing walk
 // rectangles underneath to keep both Spring Street connections.
 // Follow the east curb as it drifts almost three metres between
 // the crossing and Wiggins. Use the same units as the west walk.
 const edges=[[-161.773,8.74,14.224],[-177.78,9.07,14.224],
   [-186.65,9.09,14.224],[-203.064,9.742,15.35],[-209.32,9.986,16.41],
   [-229.17,10.77,17.48],[-257.824,11.92,19.14]];
 // Stop the aisle and its edging at the back of the gray sidewalk.
 const back=z=>{
   const i=edges.findIndex(([v])=>v<=z),[n,,b]=edges[i],[s,,a]=edges[i-1];
   return a+(b-a)*(z-s)/(n-s)
 };
 const aisle=(south,north,y,color,du,dv)=>{
   const bends=edges.map(([z])=>z).filter(z=>z<south&&z>north);
   const cuts=[south,...bends,north],end=49.144;
   for(let i=1;i<cuts.length;i++){
     const s=cuts[i-1],n=cuts[i];
     const p=[[back(s),y,s],[end,y,s],[end,y,n],[back(n),y,n]];
     quad(...p,color,'concrete',1,1,1,p.flatMap(([x,,z])=>[(x-9.992)/du,(south-z)/dv]))
   }
 };
 aisle(-197.146,-203.408,.154,0xe1d9c8,2.1255,2.0464);
 aisle(-197.0145,-197.3015,.156,0xe9dfca,2.447,2.3917);
 for(let i=0;i<11;i++)
   floor(15.956+i*3.026,.157,-199.694,.017,4.741,0x9c9180);
 for(let i=1;i<edges.length;i++){
   const [z,a,b]=edges[i-1],[v,c,d]=edges[i];
   const p=[[a,.155,z],[b,.155,z],[d,.155,v],[c,.155,v]];
   quad(...p,0xe9e9e8,'Witherspoon setts',1,1,1,p.flatMap(([x,,z])=>[x/2.59,-z/2.59]))
 }
 g.lamp(11.803,-209.937);
 for(const [x,z,h] of [[11.419,-192.433,2.398],[11.707,-181.527,5.04]]){
   floor(x,.162,z,1.595,2.694,0x8e7656,'grass',.52,.81);
   g.landmarks[h<3?'plazaCurbNorth':'plazaCurbSouth']=[x,.162,z];
   pole(x,.142,z,h*.011,h*.814,0x6d5842,h*.005,8);
   for(let j=0;j<3;j++)g.plant(x,z,h*(.717+j*.116),h*(j===0?.222:.182),0x94ad69,11);
   for(let j=0;j<13;j++)g.plant(x+.565*sin(j*2.16),z+1.128*cos(j*2.16),
     .264+j%3*.032,.199+j%4*.031,j%2?0x829850:0x647e3b,6);
   trunks.push([x,z,.14])
 }
 // Hinds' clipped hedge runs along the street, behind the granite edge.
 // Widen the opening by the crossing to keep both public routes
 // between Witherspoon and the plaza accessible.
 const x=14.26,n=-186.259,s=-165.97;
 box(x,.141,(n+s)/2,.628,.328,s-n,0x465933);
 for(let j=0;j<60;j++)
   g.plant(x+.078*sin(j*7),n+.275+j*.337,.676+.044*cos(j),.419,j%2?0x677e4b:0x55703b,8);
 solids.push([x-.389,n,x+.389,s]);
 // Low, curved steel panels taper toward the sidewalk. The pierced
 // rosettes are an original illustration of the patterned metalwork.
 const steel=0xaaa699;
 const filigree=g.canvas('Hinds screen',768,256,c=>{
   c.fillStyle='#dfdfdd';c.fillRect(0,0,768,256);
   c.globalCompositeOperation='destination-out';
   for(const [px,py,r] of [[62,199,98],[205,97,76],[382,221,146],[493,34,81],[648,153,108],[753,8,51]]){
     c.save();c.translate(px,py);
     c.beginPath();c.arc(0,0,r*.154,0,PI*2);c.fill();
     for(let j=0;j<12;j++){
       c.rotate(PI/6);
       c.beginPath();c.moveTo(0,r*.228);c.quadraticCurveTo(-.237*r,.596*r,0,.861*r);
       c.quadraticCurveTo(.237*r,.596*r,0,r*.228);c.fill()
     }
     c.restore()
   }
   for(let i=0;i<48;i++)for(let j=0;j<16;j++)
     c.clearRect(i*16,j*16,6.2,6.2)
 },'cutout');
 for(const d of [-1,1]){
   const z=d<0?-195.052:-186.228;
   const point=(t,y,offset=0)=>[15.59+t*3.037,.234+y*(.565+.632*t),z+d*(.695*t*t+offset)];
   for(let j=0;j<10;j++){
     const a=j/10,b=(j+1)/10;
     quad(point(a,0),point(b,0),point(b,1),point(a,1),steel,filigree,1,1,1,[a,0,b,0,b,1,a,1]);
     for(const y of [0,1]){
       quad(point(a,y-.047,.022),point(b,y-.047,.022),point(b,y,.022),point(a,y,.022),steel);
       quad(point(a,y,-.026),point(b,y,-.026),point(b,y,.026),point(a,y,.026),0xcac9bb)
     }
     const [px,,pz]=point(a,.5);
     if(j%2===0)trunks.push([px,pz,.144])
   }
   for(const t of [0,.5,1]){
     const [px,y,pz]=point(t,1);
     pole(px,.14,pz,.043,y-.09,0x827d70,.042,8)
   }
 }
 // Gray litter receptacles beside the gateway and the hanging basket
 // on the slender plaza lamp.
 g.streetAsset('litter',14.972,-186.328,0,.34);
 at();
 pole(17.536,.16,-183.712,.074,5.192,0xe4dfca,.063,9);
 pole(17.536,5.342,-183.712,.096,.176,0xd3d7c5,.61,12);
 pole(17.536,5.512,-183.712,.61,.064,0x9b9d90,.61,12);
 trunks.push([17.536,-183.712,.09]);
 box(17.194,3.336,-183.712,.778,.042,.051,steel);
 pole(16.876,2.37,-183.712,.016,1,steel);
 pole(16.876,2.208,-183.712,.12,.237,0x605444,.381,10);
 g.plant(16.876,-183.712,2.531,.448,0x829752,11);
 for(let j=0;j<17;j++)box(16.876+.344*sin(j*2.41),2.399+.104*sin(j),-183.712+.344*cos(j*2.41),.085,.072,.09,j%2?0xca6a8e:0xf1d5bb);
 at()
}


// Brick and pale stone underfoot. Furniture and tree centers are visual
// estimates. Both the public square and the library approach are walkable.
function plaza(g){
 const {at,box,floor,solids,trunks}=g;
 at();
 g.apron(10.093,-203.312,44.808,-161.512,0xcda889,'masonry',.141);
 g.apron(44.745,-168.778,64.077,-161.409,0xd9cab5,'concrete',.123);
 g.apron(44.616,-203.203,52.828,-196.292,0xd8cbaf,'concrete',.116);
 g.apron(10.984,-229.242,20.416,-203.241,0xe0d4bb,'concrete',.128);
 g.apron(12.036,-258.326,20.416,-229.194,0xe0d4bb,'concrete',.127);
 g.apron(49.151,-256.75,53.664,-217.062,0xcac3b1,'concrete',.097);
 g.apron(64.086,-155.107,69.486,-146.328,0xe0d2bd,'concrete',.121);
 g.apron(69.273,-148.319,103.196,-146.38,0xd6c4ab,'concrete',.12);
 // Perimeter granite edging framing the brick plaza
 at();
 floor(10.30,.147,-182.41,.38,41.2,0xe3d5bc,'concrete',.2,18);
 floor(27.45,.147,-202.98,34.4,.36,0xe3d5bc,'concrete',16,.2);
 floor(27.45,.147,-161.78,34.4,.36,0xe3d5bc,'concrete',16,.2);
 // Clip the angled stone strips to the edge of the brick square.
 for(const a of [.217,PI/2+.217])for(let j=-5;j<=5;j++){
   const x=27.412+j*5.348*sin(a),z=-182.113+j*5.348*cos(a);
   const range=(center,slope,l,r)=>[(l-center)/slope,(r-center)/slope].sort((a,b)=>a-b);
   const [l,r]=range(x,cos(a),10.336,44.569),[n,s]=range(z,-sin(a),-202.857,-161.772);
   const b=Math.max(l,n),e=Math.min(r,s);
   if(e-b<.47)continue;
   at(x,z,a);
   floor((e+b)/2,a<1?.148:.151,0,e-b,.29,0xe3d4b8,'concrete',(e-b)/2.088,.14)
 }
 at();
 plazaThreshold(g);
 // The open pergola on the south side of the central path has cast-stone
 // column pedestals, dark forest-charcoal posts, knee braces, rafters,
 // longitudinal purlins, and climbing wisteria foliage overhead.
 for(const x of [18.121,23.261,28.398,33.663])for(const z of [-166.876,-172.049]){
   box(x,.125,z,.44,.52,.44,stone,'concrete',.6);
   box(x,.645,z,.50,.08,.50,0xe9dec8);
   box(x,.72,z,.23,2.52,.23,0x3d4c41);
   box(x,3.04,z,.31,.12,.31,0x4c5d50);
   // Subtle angled knee-brace brackets along X
   for(const s of [-1,1])box(x+s*.24,2.82,z,.28,.12,.11,0x48584c);
   trunks.push([x,z,.23])
 }
 for(let j=0;j<22;j++)box(17.784+j*.78,3.36,-169.49,.085,.20,6.22,0x5a6354);
 for(const z of [-166.876,-172.049]){
   box(25.889,3.153,z-.13,16.95,.25,.11,0x424d3f);
   box(25.889,3.153,z+.13,16.95,.25,.11,0x424d3f)
 }
 for(const z of [-167.2,-168.35,-169.5,-170.65,-171.8])
   box(25.889,3.56,z,16.82,.06,.065,0x6d7564);
 // Climbing wisteria foliage draping across the pergola roof & end posts
 for(let j=0;j<18;j++){
   const px=18.2+j*.88,pz=-169.45+1.45*sin(j*1.7);
   g.plant(px,pz,3.72+.14*cos(j),.78+.22*sin(j*2.1),j%3?0x5d7d44:0x769454,7)
 }
 for(const [vx,vz] of [[18.12,-166.88],[33.66,-172.05]])
   for(let k=0;k<4;k++)g.plant(vx+.12*sin(k),vz+.12*cos(k),1.4+k*.55,.32,0x5a7942,5);
 // Keep tree openings out of the concrete aisle. Taller trees screen
 // the restaurant terrace, where the 2015 canopy peaks still align.
 for(const [x,z,h] of [[18.521,-194.735,8.851],[29.686,-195.331,7.841],[37.914,-195.17,8.561],
                        [20.144,-180.748,8.659],[33.421,-179.531,8.397],
                        [42.5,-188.5,10.5],[42.5,-179.5,10.4]]){
   at();
   floor(x,.152,z,2.56,2.58,0xd7cab4,'concrete',1.3,1.3);
   floor(x,.158,z,2.16,2.18,0x4c4034);
   for(let k=-4;k<=4;k++){
     box(x+k*.25,.161,z,.05,.02,2.14,0x373c3a);
     box(x,.161,z+k*.25,2.14,.02,.05,0x373c3a)
   }
   floor(x,.164,z,1.12,1.14,0x5e4939);
   for(let j=0;j<10;j++)g.plant(x+.82*sin(j*2.33),z+.82*cos(j*2.33),.25,.24,j%2?0x7b9854:0x9bb56c,5);
   g.tree(x,z,h,.894);
   if(!trunks.some(([u,v])=>u===x&&v===z))trunks.push([x,z,.018*h])
 }
 at();
 // Pergola benches set cleanly inside the pergola bays (facing north into the plaza)
 // plus tree-side benches, bike racks, cafe tables and litter bin.
 for(const [k,x,z,a,r] of [
   ['bike',14.993,-216.555,PI/2,.583],['bike',15.354,-219.784,PI/2,.583],
   ['bench',29.436,-194.125,0,.621],['bench',32.17,-180.524,-PI/2,.621],
   ['bench',20.69,-170.55,PI,.621],['bench',25.83,-170.55,PI,.621],['bench',31.03,-170.55,PI,.621],
   ['cafe',40.153,-174.219,0,.787],['cafe',40.383,-178.472,PI/2,.787],
   ['cafe',40.325,-183.336,0,.787],['cafe',40.558,-188.411,PI/2,.787],
   ['bench',20.925,-186.366,-PI/2,.621]
 ])g.streetAsset(k,x,z,a,r);
 at();
 // Upgraded restaurant terrace umbrellas (navy for Kristine's, crimson for Witherspoon Grill)
 // with cast-iron bases, ribbed canopies and wooden finials.
 for(const [x,z,c1,c2] of [
   [40.153,-174.219,0x2d4860,0x365570],
   [40.383,-178.472,0xb63f36,0xa5322b],
   [40.325,-183.336,0xb63f36,0xa5322b],
   [40.558,-188.411,0xb63f36,0xa5322b]
 ]){
   g.pole(x,.15,z,.24,.09,iron,.20,10);
   g.pole(x,.24,z,.037,2.50,0x493b39,.031,8);
   g.pole(x,2.75,z,.055,.14,0x856343,.015,7);
   const p=(j,r,y)=>[x+r*cos(PI*.25*j),y,z+r*sin(PI*.25*j)];
   for(let j=0;j<8;j++){
     const color=j%2?c1:c2;
     g.quad(p(j,.002,2.764),p(j+1,.002,2.764),p(j+1,1.538,2.173),p(j,1.538,2.173),color);
     g.quad(p(j,1.53,2.181),p(j+1,1.53,2.181),p(j+1,1.53,2.045),p(j,1.53,2.045),color)
   }
 }
 // Floral square patio planters tucked neatly against the restaurant piers (clear of doors & walks)
 for(const pz of [-195.85,-189.65,-176.2,-169.7]){
   at(43.82,pz,-PI/2);
   g.pot(0,0,.36,{base:.145,tub:0x393d3b,foliage:0x668446,square:true,flowers:true})
 }
 at();
 // The clipped hedge and wrought-iron rail stop cleanly at the Spring Street passages.
 for(const [l,r] of [[14.428,29.39],[35.017,43.922],[47.397,60.632]]){
   const x=(l+r)/2,w=r-l,z=-163.046,n=Math.ceil(w/1.585);
   box(x,.139,z,w,.22,1.22,0xceb598,'concrete',1.837);
   box(x,.355,z,w+.06,.065,1.28,0xe3d5bd);
   box(x,.41,z,w-.28,.56,.74,0x3a542d);
   solids.push([l,z-.6,r,z+.6]);
   for(let j=0;j<w/.34;j++)
     g.plant(l+.18+j*.34,z+.09*sin(j*1.7),.84+.05*cos(j),.42,j%2?0x60833c:0x76984d,6);
   for(let j=0;j<=n;j++){
     const px=l+j*w/n;
     box(px,.156,z-.624,.054,1.06,.054,iron);
     if(j===0||j===n)box(px,1.21,z-.624,.085,.085,.085,iron)
   }
   const pickets=Math.ceil(w/.18);
   for(let j=1;j<pickets;j++)box(l+j*w/pickets,.32,z-.624,.018,.83,.018,iron);
   for(const y of [.32,.954,1.154])box(x,y,z-.624,w+.083,.044,.045,iron)
 }
 at()
}

// The former generic row-house treatment opened windows across what are
// blind brick panels at 15 Wiggins. Keep the door on the eastern end.
export function wigginsBlock(g,[, ,x,z,angle,w,d,h]){
 const {at,xyz,quad,wall,box,body,rails}=g;
 const brick=0xcd9683,brown=0x8f6554,sand=0xd2c09e;
 const shift=(w-1.243)/4;
 at(x,z,angle);
 g.level(x,z,()=>{
   body(w,d,h,brick,'redbrick',{near:true});
 });
 box(0,.03,.055,w+.158,.677,.294,brown,'redbrick',2.1);
 box(0,.707,.056,w+.192,.126,.333,0xb2ac9e);
 for(let j=0;j<4;j++){
   const u=(j-1.5)*shift;
   g.level(x,z,()=>{
     box(u,1.177,.018,3.182,6.764,.067,0x735349,'redbrick',2.165);
     wall(u,1.247,.064,3.017,6.507,j?0xc08c73:brick,'redbrick',1.398,3.015);
     box(u,1.024,.074,3.267,.153,.207,brown);
     wall(u,7.942,.042,3.363,.182,0xab7763);
   });
   if(j){
     // Three basement grilles below the pale string course.
     wall(u,.303,.226,1.192,.308,0x736f63);
     wall(u,.337,.237,1.114,.241,0x262723);
     for(let i=1;i<4;i++)wall(u,.328+.059*i,.251,1.111,.013,0x5b5c54);
     continue
   }
   box(u,.132,.119,1.621,2.928,.214,sand);
   wall(u,.169,.238,1.386,2.904,0x241f1c);
   wall(u,.198,.247,1.138,2.459,0x3c3831);
   box(u+.386,1.12,.263,.046,.396,.067,0xe5c884);
   for(const s of [-1,1]){
     box(u+s*.807,2.704,.182,.186,.462,.354,sand);
     box(u+s*.807,2.953,.223,.296,.212,.452,sand)
   }
   box(u,3.112,.221,2.173,.233,.557,sand);
   quad(xyz(u-1.044,3.346,.373),xyz(u+1.044,3.346,.373),
        xyz(u,3.747,.373),xyz(u,3.747,.373),0xa79b80);
   for(const s of [-1,1])g.stroke(u+s*1.134,3.322,u,3.799,.485,.104,sand);
   g.level(x,z,()=>{
     g.light(u,5.618,1.198,2.066,5,.129);
     box(u,5.479,.151,1.431,.156,.333,sand);
     const p=(i,r,v)=>xyz(u+r*cos(i*PI/8),4.406+r*sin(i*PI/8),v);
     for(let i=0;i<16;i++){
       quad(p(i,.68,.114),p(i+1,.68,.114),p(i+1,.529,.131),p(i,.529,.131),sand);
       quad(p(i,.529,.092),p(i+1,.529,.092),p(0,0,.092),p(0,0,.092),0x8b7664)
     }
   });
   // A short tongue of paving under the public-facing entrance.
   const [a,,b]=xyz(u,0,0);
   g.path([[a,b],[a-.308,b-3.981]],2.341,{height:.094})
 }
 g.level(x,z,()=>{
   for(const [y,t,f,r] of [[h-.982,.223,.222,brown],[h-.76,.241,.321,sand],[h-.53,.12,.401,stone],[h-.166,.17,.217,sand]])
     box(0,y,-d/2,w+f,t,d+f,r);
 });
 for(const s of [-1,1]){
   at(x,z,angle);
   const [a,,b]=xyz(s*w/2,0,-d/2);
   at(a,b,angle+s*PI/2);
   for(let i=0;i<3;i++){
     const u=(i-1)*4.107;
     // Eastern return seen past the pole from Sylvia Beach Way.
     // Keep the higher lights and pale keys on the cornice datum.
     g.level(x,z,()=>{
       wall(u,1.117,.031,3.397,6.817,0x976955,'redbrick',1.49,3.15);
       wall(u,1.192,.059,3.234,6.571,0xb9856b,'redbrick',1.425,3.026);
       if(s>0)return;
       const span=i===1?2.426:1.166;
       box(u,5.269,.102,span+.272,2.491,.135,0x423a32);
       wall(u,5.364,.183,span,2.268,0x374342);
       for(let j=1;j<=3;j++)wall(u,5.364+.567*j,.206,span,.048,0x252b29);
       const n=i===1?6:3;
       for(let j=1;j<n;j++)wall(u+span*(j/n-.5),5.364,.199,.046,2.267,0x222c2c);
       box(u,5.149,.131,span+.483,.175,.367,0xd4c6a9);
       quad(xyz(u-.173,7.639,.221),xyz(u+.173,7.639,.221),
            xyz(u+.277,8.126,.221),xyz(u-.277,8.126,.221),0xd6c8ac)
     })
   }
 }
 at();
 // Only model what can be seen from the public way. The fence turns
 // back from both returns and leaves the main facade clear.
 rails([[95.251,-265.566],[95.36,-260.844],[98.901,-261.019],
   [99.376,-225.104],[65.493,-222.468],[60.348,-263.777]],2.763,{pitch:.135});
 // The street-facing spear tips tilt outward. Fold only the top of
 // the same rail texture so the two courses below it stay vertical.
 for(const section of [[[88.413,-264.883],[95.251,-265.566]],[[60.348,-263.777],[71.281,-264.041]]]){
   along(g,section,w=>{
     const n=Math.round(w/.135)/8;
     const fold=[[.061,0,0],[2.453,0,.884],[2.636,-.053,.948],[2.734,-.206,1]];
     for(let j=1;j<fold.length;j++){
       const [y,z,v]=fold[j-1],[b,c,t]=fold[j];
       quad(xyz(-w/2,y,z),xyz(w/2,y,z),xyz(w/2,b,c),xyz(-w/2,b,c),
         iron,'Black iron pickets',1,1,1,[0,v,n,v,n,t,0,t])
     }
     box(-w/2,.025,0,.093,2.536,.093,iron)
   },3.187)
 }
 const a=[60.348,.027,-263.738],b=[98.892,.027,-260.952],c=[99.375,.027,-225.11],e=[65.518,.027,-222.496];
 quad(a,b,c,e,0xb5afa2,'asphalt',6.513,6.831);
 for(const [a,b,l,r,t] of [[91.27,-252.473,3.122,4.162,2.91],
     [68.231,-248.55,3.732,5.12,2.256],[81.268,-238.643,13.56,8.126,3.763]]){
   box(a,.046,b,l,t,r,0x7a807a);
   box(a,t,b,l+.236,.169,r+.233,0x555b54)
 }
}
