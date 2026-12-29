// Approximate elevations for the two blocks to Wiggins. Methods and
// exceptions are in evidence/central-side-streets.md.
import {centralLots} from './nassau-lots.js';
import {civicBuildings,wigginsBlock} from './nassau-civic.js';
import {wigginsHouse} from './nassau-wiggins.js';
import {springBlocks} from './nassau-spring.js';
import {serviceYards} from './nassau-yards.js';
import {courtPaths} from './nassau-boundaries.js';
import {princetonCemetery} from './nassau-cemetery.js';
import {frontCampus} from './nassau-campus.js';
import {witherspoonNorth} from './nassau-witherspoon-north.js';
import {shirleyCourt} from './nassau-shirley.js';
import {macleanStreet} from './nassau-maclean.js';
import {lytleStreet} from './nassau-lytle.js';
import {leighAvenue} from './nassau-leigh.js';
import {avalon} from './nassau-avalon.js';
import {henryAvenue} from './nassau-henry.js';
import {johnStreet} from './nassau-john.js';
import {communityPark} from './nassau-community-park.js';
import {guyotAvenue} from './nassau-guyot.js';
import {firehouse} from './nassau-firehouse.js';
import {valleyRoad} from './nassau-valley.js';
import {publicSchools} from './public-schools.js';
import {mountLucas} from './nassau-rescue.js';
import {houseDetails,specialLot,attic,gambrel,porch} from './nassau-residential.js';

const {min,max,round,ceil,sin,cos,abs,PI}=Math;
const white=0xeee8d8,cream=0xe7d8c1,grey=0x77736e,black=0x2b2b2a;
const paint=[0xf3ede0,0xd9ceae,0xb4c2c2,0xe5c8a5,0xc6c6b4,0x9caeae,0xe8e2cf,0xc5b5aa,0xefe8df];
const slate=[0x665f5b,0x514d4d,0x746f68,0x5f615c,0x7e756b];
const doors=[0x5e3731,0x35423b,0x48423d,0x794439,0x3e4a55,0x3d493b];

export function sideStreets(g){
 const kit=courtPaths(streetKit(g));
 for(const [street,rows] of Object.entries(centralLots)){
   for(const row of rows){
     if(row[0]===491157267)wigginsBlock(kit,row);
     else if(row[0]===491157343)wigginsHouse(kit,row);
     // The one-storey office behind the retained house was gone by June 2026.
     else if(row[0]!==491157342&&!specialLot(kit,row))house(kit,street,row)
   }
 }
 civicBuildings(kit);
 springBlocks(kit);
 serviceYards(kit);
 princetonCemetery(kit);
 frontCampus(kit);
 witherspoonNorth(kit);
 shirleyCourt(kit);
 macleanStreet(kit);
 lytleStreet(kit);
 leighAvenue(kit);
 avalon(kit);
 henryAvenue(kit);
 johnStreet(kit);
 communityPark(kit);
 guyotAvenue(kit);
 firehouse(kit);
 valleyRoad(kit);
 publicSchools(kit);
 mountLucas(kit);
 g.at()
}

// A single sheet of sash windows and doors. Keep these inexpensive enough
// for more than a hundred visible elevations, including most side returns.
function streetKit(g){
 const {xyz,quad,wall,box,canvas,solids}=g;
 // A light sand finish for painted stucco. The heavier aged material
 // gives even newly painted houses a brown cast in a frontal view.
 const plaster=canvas('Limewashed stucco',192,192,c=>{
   c.fillStyle='#fcfbf8';c.fillRect(0,0,192,192);
   let seed=301574;
   const rand=()=>((seed=seed*16807%2147483647)/2147483647);
   for(let j=0;j<8217;j++){
     c.fillStyle=j%2?'#827b6c15':'#afaaa516';
     c.fillRect(rand()*192,rand()*192,.29+rand()*2.75,.18+rand()*1.81)
   }
 });
 const paleBrick=canvas('Pale painted brick',384,384,c=>{
   c.fillStyle='#a59e93';c.fillRect(0,0,384,384);
   const palette=['#f8f6f1','#f3eee3','#eeeade','#faf7f0','#e7e0d6','#f7f5ef'];
   for(let j=0;j<24;j++)for(let i=-1;i<8;i++){
     const x=i*48+(j%2)*24,y=j*16;
     c.fillStyle=palette[(i*13+j*5+i*i+j*j+113)%6];
     c.fillRect(x+1,y+1,46.6,14.6);
     c.fillStyle='#9688723d';c.fillRect(x+1,y+13.5,46.6,1.8)
   }
 });
 const siding=canvas('Painted side street siding',128,128,c=>{
   for(let i=0;i<8;i++){
     const y=i*16;
     c.fillStyle='#f6f7f6';c.fillRect(0,y,128,16);
     c.fillStyle='#e5e3db';c.fillRect(0,y+1,128,2);
     c.fillStyle='#c0beba';c.fillRect(0,y,128,1);
     c.fillStyle='#fffdf4';c.fillRect(0,y+13,128,2)
   }
 });
 const windows=canvas('Side street sash',768,864,c=>{
   const rect=(x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x,y,w,h)};
   for(let i=0;i<18;i++){
     c.save();c.translate((i%6)*128,Math.floor(i/6)*288);
     const trim=i%6===5?'#3b3d40':'#f2ede0';
     rect(0,0,128,288,'#4c4338');
     rect(6,7,116,273,trim);
     const glass=c.createLinearGradient(0,16,0,255);
     glass.addColorStop(0,i%2?'#475452':'#4f595a');
     glass.addColorStop(.167,i>=12?'#738989':'#627777');
     glass.addColorStop(.49,i%2?'#657171':'#768687');
     glass.addColorStop(.53,'#4f5d5e');glass.addColorStop(1,i<12?'#303536':'#434948');
     rect(14,16,100,252,glass);
     // A second row of sash reuses the same muntins with different
     // blind heights. A faint reflection breaks up the lower glazing.
     c.fillStyle=i%2?'#c0d0d31e':'#1f262a39';
     c.beginPath();c.moveTo(14,101);c.lineTo(114,54+i%7*8);
     c.lineTo(114,127);c.lineTo(14,183+i%4*17);c.closePath();c.fill();
     for(let j=0;j<7;j++){
       const h=20+((i+39)*(j+5)*97)%51;
       rect(14+j*14.29,268-h,14.29,h,j%2?'#252c2637':'#19292230')
     }
     const blind=(i>=12?[85,129,14,32,157,118]:[0,17,62,120,0,37])[i%6];
     rect(14,16,100,blind,'#bdb29c');
     for(let j=1;j<blind;j+=6)rect(14,16+j,100,1,'#928a7d');
     const cols=[3,3,2,1,2,1][i%6],rows=[6,4,4,2,2,2][i%6];
     for(let j=1;j<cols;j++)rect(14+j*100/cols-1.4,16,2.75,252,trim);
     for(let j=1;j<rows;j++)rect(14,16+j*252/rows-1.6,100,j*2===rows?6:2.87,trim);
     if(i>5&&i<12){
       rect(14,155,100,114,'#47453e');
       for(let j=0;j<2;j++){
         rect(23+j*43,165,38,94,'#252c2a');rect(26+j*43,168,32,88,'#535851')
       }
       rect(101,152,5,23,'#deb265')
     }
     rect(6,279,116,3,'#bba889');c.restore()
   }
 });
 function light(x,y,w,h,j,z=.044,shutter=0){
   const [u,,v0]=xyz(x,y,z);
   const i=j%12+(j%12<6&&sin(u*6.972+v0*5.73+y*4.939)>.081?12:0);
   const a=(i%6*128+2)/768,b=a+124/768,t=1-(Math.floor(i/6)*288+2)/864,v=t-284/864;
   const p=(s,k)=>xyz(x+s*w/2,y+h*k,z);
   quad(p(-1,0),p(1,0),p(1,1),p(-1,1),0xffffff,windows,1,1,.86,[a,v,b,v,b,t,a,t]);
   if(shutter)for(const s of [-1,1])wall(x+s*w*.695,y,z-.009,w*.346,h,shutter)
 }
 function windowsInRow(x,width,y,h,num,i,{z=.047,shutter=0,inset=.43,skip=[]}={}){
   const w=width-2*inset;
   for(let j=0;j<num;j++){
     if(skip.includes(j))continue;
     const u=x+w*((j+.5)/num-.5);
     light(u,y,min(w/num*.531,h*.612),h,i%6,z,shutter)
   }
 }
 // The player collides with rectangles. Subdivide a sloping wall near
 // the public pavement to avoid extending the collision into its walk.
 function solid(a,b,f,n,cut=1){
   for(let i=0;i<cut;i++){
     const u=a+(b-a)*i/cut,v=a+(b-a)*(i+1)/cut;
     const p=[xyz(u,0,f),xyz(v,0,f),xyz(u,0,n),xyz(v,0,n)];
     const xs=p.map(q=>q[0]),zs=p.map(q=>q[2]);
     solids.push([min(...xs),min(...zs),max(...xs),max(...zs)])
   }
 }
 function body(w,d,h,col,key=siding,{z=0,y=0,scale,near=false}={}){
   box(0,y,z-d/2,w,h-y,d,col,key,scale||(key===siding?1.287:2.236));
   if(y===0)solid(-w/2,w/2,z,z-d,near?ceil(w/4):1)
 }
 function apron(l,n,r,s,color=0xe6d8c6,key='concrete',height=.108){
   g.at();
   g.floor((l+r)/2,height,(n+s)/2,r-l,s-n,color,key,(r-l)/2.072,(s-n)/2.072);
   g.walks?.push([l,n,r,s])
 }
 return {...g,siding,plaster,paleBrick,light,windowsInRow,solid,body,apron}
}

function house(g,street,[id,number,x,z,theta,w,d,h,peak,type,gap]){
 const {at,xyz,quad,box,wall,floor,pole,body,siding,solid,light,windowsInRow,stroke}=g;
 const seed=(id*379)%1069;
 const formal=id===491157328,flat=type==='f';
 const multi=h>8.717?3:h>5.532?2:1;
 const look=houseDetails[id]||{},lift=look.lift||0;
 const masonry=flat||formal||id===491157330||seed%8===3;
 const tone=look.tone||(masonry?0xe7caac:paint[seed%paint.length]);
 const key=look.brick?'redbrick':look.tone?siding:masonry?'brickwork':siding;
 const trim=look.tone||seed%4?white:cream,door=doors[seed%doors.length],roof=slate[seed%slate.length];
 const half=w/2,over=min(.19,.052*w),step=(h-.578-lift)/multi;
 const count=max(2,min(7,round(w/(formal?2.449:3.257))));
 const f=(u,y,v)=>xyz(u,y,v);
 // Keep the foundation, eaves and ridge on one datum even on
 // the lots that fall steeply away from Park Place and Wiggins.
 at(x,z,theta);
 box(0,.07,.023,w,.49,.133,0x9d9786,'masonry',2.026);
 g.level(x,z,()=>{
   body(w,d,h,tone,key,{near:gap<1.5});
   box(0,h-.219,.061,w+.145,.203,.306,trim);
   for(const s of [-1,1])box(s*(half-.067),0,.033,.134,h-.055,.114,trim);
   if(!flat){
     const left=-half-over,right=half+over,back=-d-over;
     if(type==='g'){
       for(const s of [-1,1]){
         quad(f(s*right,h,over),f(0,peak,over),f(0,peak,back),f(s*right,h,back),roof,'masonry',w*.249,d*.45);
         stroke(s*right,h-.053,0,peak+.028,over+.011,.136,trim)
       }
       for(const v of [0,-d])
         quad(f(-half,h,v),f(half,h,v),f(0,peak,v),f(0,peak,v),tone,key,w/1.6,(peak-h)/1.6);
       if(peak-h>1.595){
         const u=peak-h;
         light(0,h+.282,min(.917,.183*w),min(1.231,u*.483),seed%3,.051)
       }
     }else if(type==='b'){
       gambrel(g,w,d,h,peak,roof,tone)
     }else if(type==='s'){
       g.pitched(-half,half,h,peak,d,roof,{key:'masonry',over,end:tone})
     }else{
       const hip=min(w,d)*.386,r=half-hip;
       quad(f(left,h,over),f(right,h,over),f(r,peak,-d/2),f(-r,peak,-d/2),roof,'masonry',w*.47,d*.25);
       quad(f(right,h,back),f(left,h,back),f(-r,peak,-d/2),f(r,peak,-d/2),roof,'masonry',w*.47,d*.25);
       for(const s of [-1,1])quad(f(s*right,h,over),f(s*right,h,back),f(s*r,peak,-d/2),f(s*r,peak,-d/2),roof,'masonry',d*.47,w*.25)
     }
     if(seed%5<2&&h>5.5){
       const u=half*.381*(seed%2?1:-1),v=type==='g'?-d*.604:-d*.49;
       box(u,h+.253,v,.589,peak-h+.477,.819,0xc89678,'redbrick',1.952);
       box(u,peak+.683,v,.72,.163,.963,0x986951)
     }
   }
 });
 const frontChar=look.shutter||(look.tone?0:seed%3===1?door:0);
 const double=number.includes(';')&&count>2;
 const primary=double?Math.floor((count-2)/2):seed%3===1?0:count%2===1?Math.floor(count/2):count-1;
 const doorsAt=double?[primary,primary+1]:[primary];
 const centers=doorsAt.map(j=>(w-.871)*((j+.5)/count-.5));
 function storey(i){
   const y=.99+lift+i*step,height=min(1.958,step*.62);
   windowsInRow(0,w,y,height,count,(seed+i)%5,{shutter:frontChar,skip:i?[]:doorsAt});
   for(const s of [-1,1]){
     const [px,,pz]=f(s*half,0,-d/2);
     at(px,pz,theta+s*PI/2);
     windowsInRow(0,d,y,height,max(2,min(5,round(d/3.836))),seed+i,{inset:.873});
     at(x,z,theta)
   }
   const [px,,pz]=f(0,0,-d);
   at(px,pz,theta+PI);windowsInRow(0,w,y,height,count,seed+i);
   at(x,z,theta)
 }
 storey(0);
 const recess=min(2.147,gap-.351),mx=(centers[0]+centers.at(-1))/2;
 const covered=recess>1.241&&(look.balustrade||look.enclosed||seed%6!==1)&&!flat;
 const front=covered?recess*.906:0;
 function entrance(){
   for(const u of centers){
     box(u,.344+lift,.083,1.296,2.389,.205,door);
     light(u,.417+lift,1.116,2.188,6+seed%6,.201);
     box(u,2.739+lift,.123,1.584,.116,.358,trim)
   }
 }
 g.level(x,z,()=>{
   for(let i=1;i<multi;i++)storey(i);
   attic(g,look,w,h,peak,d);
   if(covered)entrance()
 });
 if(!covered)entrance();
 if(gap>.683){
   floor(mx,.071,(gap+.39)/2,1.299,gap+.531,0xd7cbb7,'concrete',.713,gap/2);
   const width=centers.at(-1)-centers[0]+1.594;
   if(!covered)for(let j=0;j<2;j++){
     const length=min(gap-.106,1.221-.349*j);
     box(mx,.071,length/2,width,.142+.14*j,length,stonePaint)
   }
   // Keep the small step in front of the porch. The two taller
   // stairways are drawn with their own rails in porch().
   if(covered&&!lift){
     const [px,,pz]=f(mx,0,front+.318);
     const rise=.288-.071+(g.grade?g.grade(x,z)-g.grade(px,pz):0);
     const n=min(3,Math.floor((gap-front)/.312),ceil(rise/.187)-1);
     g.level(px,pz,()=>{
       for(let j=0;j<n;j++)
         box(mx,0,front+.31*(j+.5),width,.071+rise*(n-j)/(n+1),.317,stonePaint)
     })
   }
 }
 g.level(x,z,()=>{
   if(covered){
     const span=look.balustrade||look.enclosed||double||seed%4<2?w-.577:min(w-.331,max(2.681,centers.at(-1)-centers[0]+1.916));
     const center=min(half-span/2-.119,max(-half+span/2+.119,mx));
     const y=lift?lift+2.928:min(step-.054,2.991);
     box(center,0,front/2,span,.288+lift,front,0xbcb2a2);
     box(center,y,front/2,span+.184,.176,front+.239,trim);
     quad(f(center-span/2-.226,y+.169,front+.214),f(center+span/2+.226,y+.169,front+.214),f(center+span/2+.226,y+.624,0),f(center-span/2-.226,y+.624,0),roof);
     const posts=max(2,ceil(span/(formal?2.316:3.012))+1);
     for(let j=0;j<posts;j++){
       const u=center+(span-.191)*(j/(posts-1)-.5);
       if(centers.some(v=>abs(u-v)<.583))continue;
       if(formal)pole(u,.287,front-.101,.141,y-.286,trim,.113,9);
       else box(u,.276+lift,front-.101,.132,y-.271-lift,.132,trim)
     }
     porch(g,{centers,center,span,front,base:.288+lift,look,y})
   }
 });

 at()
}
const stonePaint=0xb3a599;
