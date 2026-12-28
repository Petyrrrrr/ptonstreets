// The campus side of Nassau Street from the east rail of FitzRandolph
// Gate to Moore. See evidence/central-campus.md for fitted dimensions.
import {along} from './nassau-boundaries.js';
import {firestone} from './nassau-firestone.js';
import {aaronBurr} from './nassau-aaron-burr.js';
import {universityHouses} from './nassau-university-houses.js';
import {victorians} from './nassau-victorians.js';
import {arts185} from './nassau-arts.js';
import {nassau195} from './nassau-195.js';

const {PI,cos,sin,hypot}=Math;
const dark=0x262e29,stone=0xc1b099,cap=0xb7a993,cream=0xf1ebe0,slate=0x5c5a58;

export function frontCampus(g){
 entranceWalks(g);
 houses(g);
 chancellor(g);
 firestone(g);
 aaronBurr(g);
 universityHouses(g);
 victorians(g);
 arts185(g);
 nassau195(g);
 g.at()
}

function entranceWalks(g){
 const {at,box,pole,trunks,path,apron,rails,leaves}=g;
 // Join the existing plinth at 17.34 m, tapering toward the mapped
 // edge of Chancellor Way. The gate opposite Dohm is the larger one.
 apron(23.93,13.202,96.218,15.143,0xd6ccbc);
 for(const line of [
   [[24.2,17.34],[36.671,17.34]],
   [[40.789,17.34],[69.415,16.405]],
   [[72.253,16.314],[95.936,15.451]]
 ]){
   along(g,line,w=>{
     box(0,-.071,0,w+.015,.665,.605,0xb1a594,'masonry',1.836);
     box(0,.574,0,w+.011,.128,.651,0xa89a8a)
   },5.448);
   rails(line,2.641,{base:.654,pitch:.195})
 }
 for(const [x,z,r,height] of [[36.671,17.34,.474,2.958],[40.789,17.34,.474,2.958],
      [69.415,16.405,.299,2.319],[72.253,16.314,.299,2.319],[95.936,15.451,.448,2.837]]){
   at(x,z);
   const w=2*r;
   box(0,-.071,0,w+.153,.641,w+.153,cap,'masonry',2.38);
   for(let j=0;j<6;j++)
     box(0,.564+j*(height-.564)/6,0,w,(height-.564)/6-.01,w,j%3?stone:0xd2c4b0);
   for(const y of [.517,height-.309,height])
     box(0,y,0,w+.193,.138,w+.193,0xb6a896);
   box(0,height+.135,0,w+.048,.106,w+.048,0xccc1ad);
   if(r>.4){
     const radius=r*.621;
     pole(0,height+.237,0,.211,.209,cap,.179,8);
     for(let i=0;i<7;i++){
       const t=PI*(i/7-.5),u=t+PI/7;
       pole(0,height+.674+radius*sin(t),0,radius*cos(t),radius*(sin(u)-sin(t)),stone,radius*cos(u),9)
     }
     box(0,1.33,-r-.027,.356,.542,.061,0x524838);
     for(let j=0;j<4;j++)g.wall(0,1.442+j*.076,-r-.061,.222,.019,0xb39865)
   }
   trunks.push([x,z,r*1.22])
 }
 g.landmarks.dohmGate=[38.73,3.872,17.34];
 leaves(38.73,17.34,PI,1.536,2.366,-1.431);
 leaves(70.834,16.36,PI-.033,1.072,2.174,-1.374);
 apron(36.913,15.014,40.578,17.252,0xd7cdb6,'concrete',.097);
 apron(69.553,15.059,72.079,16.183,0xd8cebb,'concrete',.099);
 path([[38.73,17.15],[38.85,28.03],[37.51,70.9],[36.66,90.25]],3.043);
 path([[38.73,17.31],[23.964,49.417]],1.988,{height:.041});
 path([[70.83,16.134],[70.65,35.47]],2.427,{height:.057});
 path([[38.85,28.03],[54.49,35.86],[62.71,35.89],[70.65,35.47],[101.53,35.74]],2.221,{height:.061});
 path([[37.51,70.9],[57.8,71.13],[85.05,71.42],[104.86,71.65]],2.362,{height:.049});
 path([[57.8,71.13],[56.41,90.55]],1.966,{height:.062});
 path([[85.05,71.42],[83.68,91.21]],1.963,{height:.062});
 path([[38.155,50.929],[47.732,51.174]],1.944,{height:.063});
 path([[70.596,35.493],[70.335,51.611],[80.419,51.704]],1.909,{height:.067});
 at()
}

// Two houses seen between the gates and the library. Their long roofs
// run back from Nassau. The shallow entrance porches face the lawn.
function houses(g){
 const {at,box,wall,xyz,quad,pole,body,light,stroke,windowsInRow}=g;
 const painted=g.canvas('Henry House painted brick',192,144,c=>{
   c.fillStyle='#fffcf1';c.fillRect(0,0,192,144);
   c.fillStyle='#ccc5ad';
   for(let j=0;j<12;j++){
     c.fillRect(0,j*12,192,1);
     for(let i=0;i<6;i++)c.fillRect(32*i+(j%2)*16,j*12,1,12)
   }
 });
 function house(x,z,w,d,a,h,ridge,tone,henry){
   const half=w/2,key=henry?painted:g.siding;
   at(x,z,a);
   body(w,d,h,tone,key);
   box(0,-.03,-d/2,w+.071,.818,d+.084,0xc0ae98,g.ashlar,3.04);
   const extension=henry?1.848:2.471;
   for(const s of [-1,1]){
     const e=(half+.259)*s;
     quad(xyz(e,h,.277),xyz(0,ridge,.277),xyz(0,ridge,-d-.264),xyz(e,h,-d-.264),slate,'masonry',w/3.618,d/2.486);
     for(const v of [.261,-d-.206])
       stroke(e,h-.062,0,ridge+.046,v,.181,cream);
     box(half*s,h-.222,-d/2,.611,.261,d+.281,cream);
     for(const v of [0,-d])box((half-.157)*s,.814,v,.212,h-.834,.189,cream)
   }
   for(const v of [.012,-d-.012]){
     quad(xyz(-half,h,v),xyz(half,h,v),xyz(0,ridge,v),xyz(0,ridge,v),tone,key,w/1.817,(ridge-h)/1.782);
     box(0,h-.164,v,w+.279,.176,.368,cream);
     if(v>0)for(let i=0;i<2;i++){
       const y=1.286+3.616*i;
       windowsInRow(0,w,y,2.344,henry?3:4,0,{z:v+.059,shutter:dark,inset:.567});
       for(const side of [-1,1])box((half-.147)*side,y,v+.017,.208,2.344,.137,cream)
     }
   }
   for(const s of [-1,1])light(s*.81,h+.281,.816,1.239,2,.046);
   const [backX,,backZ]=xyz(0,0,-d);
   at(backX,backZ,a+PI);
   for(let i=0;i<2;i++)
     windowsInRow(0,w,1.286+3.616*i,2.344,henry?3:4,0,{shutter:dark,inset:.567});
   at(x,z,a);
   if(henry){
     for(const u of [-3.138,3.919])for(const v of [-2.422,-d+2.697]){
       box(u,h+.556,v,.78,12.715-h-.556,1.054,0xf1ce83,'brickwork',1.987);
       box(u,12.642,v,.998,.161,1.198,0x9a674a)
     }
   }
   const q=xyz(half,0,-d/2),r=xyz(-half,0,-d/2);
   at(q[0],q[2],a+PI/2);
   for(let level=0;level<2;level++){
     const y=1.273+3.645*level;
     if(!henry)windowsInRow(0,d,y,2.333,5,level,{shutter:dark,skip:level?[]:[2]});
     else for(const u of level?[-7.271,-4.57,-2.027,1.772,5.632]:[-7.271,-4.57,1.772,5.632])light(u,y,1.279,2.333,level,.074,dark)
   }
   if(henry){
     const [u,,v]=xyz(-2.027,0,0);
     at(u,v,a+PI/2)
   }
   light(0,.851,1.426,2.873,9,.127);
   for(let j=0;j<5;j++)box(0,.031,extension+.26+.291*(4-j),3.037,.158+.151*j,.319,0xc9bca8);
   box(0,.017,extension/2,3.697,.788,extension+.253,0xb9ad9c,g.ashlar,2.768);
   for(const s of [-1,1]){
     box(s*1.467,.807,extension-.038,.369,.257,.369,cream);
     if(henry)pole(s*1.467,1.055,extension-.038,.148,2.999,cream,.133,8);
     else box(s*1.467,1.055,extension-.038,.261,2.999,.261,cream)
   }
   box(0,4.011,extension/2,3.931,.338,extension+.381,cream);
   box(0,4.333,extension/2,4.011,.121,extension+.486,slate);
   at(r[0],r[2],a-PI/2);
   if(!henry){
     box(0,.013,.896,14.742,8.312,2.177,0xf4edde,g.siding,1.327);
     box(0,8.286,.987,15.094,.239,2.388,cream)
   }
   for(let i=0;i<2;i++)
     windowsInRow(0,d-(henry?0:6.319),1.286+i*3.645,2.328,5,i,{z:henry?.051:2.04,shutter:dark});
   at()
 }
 house(54.782,44.216,12.472,17.978,PI-.032,8.118,11.292,0xffe898,true);
 house(87.833,40.953,14.674,21.967,PI-.01,8.139,10.809,0xfffaf0,false)
}

// Chancellor Green's octagonal reading room rises above the two wings.
// Pointed window heads and an eight-sided lantern break up the silhouette.
function chancellor(g){
 const {at,xyz,quad,wall,box,stroke}=g;
 const warm=0xb78e75,red=0x945948,fawn=0xc7ae89;
 function segment(x,z,px,pz,y,h){
   const mid=.5*(x+px),b=.5*(z+pz),w=hypot(px-x,pz-z),a=Math.atan2(z-pz,px-x);
   at(mid,b,a);
   wall(0,y,.026,w,h-y,warm,g.ashlar,w/3.41,(h-y)/3.11);
   box(0,h-.369,.087,w+.08,.23,.396,red);
   box(0,3.963,.122,w+.061,.283,.346,fawn);
   for(let i=-1;i<=1;i++){
     const u=i*2.181;
     wall(u,1.214,.066,1.187,2.331,0x364044);
     g.arch(u,3.471,.177,.604,red,{rise:.416,width:.13,steps:6});
     wall(u,4.934,.088,1.723,4.178,0x394747);
     for(const s of [-1,1]){
       const t=u+s*.861;
       stroke(t,9.076,u,10.564,.118,.184,fawn);
       wall(t,4.882,.123,.183,4.253,fawn)
     }
     quad(xyz(u-.869,9.053,.085),xyz(u+.869,9.053,.085),xyz(u,10.52,.085),xyz(u,10.52,.085),0x394747);
     wall(u,4.884,.136,.067,5.558,fawn);
     for(let k=0;k<4;k++)wall(u,5.188+k*.911,.143,1.771,.05,red)
   }
   for(const side of [-1,1])box(side*(w/2-.311),.031,.113,.517,h,.716,warm,g.ashlar,3.29)
 }
 const X=69.911,Z=95.712;
 function ring(i,y,r){const a=(i+.5)*PI/4;return [X+cos(a)*r,y,Z+sin(a)*r]}
 for(let i=0;i<8;i++){
   const [x,,z]=ring(i,0,11.715),[u,,v]=ring(i+1,0,11.715);
   segment(u,v,x,z,0,11.868);
   for(const [y,r,h,s,color] of [[11.743,12.031,15.749,6.079,slate],[15.701,6.103,17.312,6.038,0x334345],
        [17.25,6.391,20.077,.397,0x566460]]){
     quad(ring(i,y,r),ring(i+1,y,r),ring(i+1,h,s),ring(i,h,s),color)
   }
 }
 at();g.pole(X,20.034,Z,.451,.726,fawn,.053,8);
 for(const x of [49.952,90.173]){
   at(x,96.166,PI);
   box(0,0,0,7.95,6.77,12.21,warm,g.ashlar,3.139);
   for(const s of [-1,1])box(3.89*s,.1,0,.263,7.016,10.423,red);
   at(x,90.051,PI);
   g.pitched(-3.976,3.976,6.723,9.627,12.334,slate,{ridge:-6.089,over:.147,end:warm});
   g.windowsInRow(0,7.828,1.271,3.771,3,3);
   box(0,6.521,.114,8.151,.396,.338,red)
 }
 at();
 for(const x of [56.491,83.444])box(x,.012,96.163,6.921,5.394,5.99,warm,g.ashlar,3.784);
 g.solids.push([45.94,88.264,94.203,103.472])
}
