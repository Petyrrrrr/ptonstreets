// The housing at Franklin, the two Avalon blocks, and their entrances.
// The apartment buildings postdate the roof survey. The plan follows
// OSM r13657329 using the long west wall as its local vertical axis.
// See evidence/central-witherspoon.md for dimensions and observations.
import {gable} from './nassau-porches.js';
import {bends,walk} from './nassau-boundaries.js';
const {PI,sin,cos,hypot}=Math;
const pale=0xede2c7,white=0xefe8d9,stone=0xbeae98,metal=0x545b5d;
const blue=0x738796,cream=0xd8c8ab,brick=0xeca784,slate=0x595c63;
const angle=-.04;
const west=-PI/2,east=PI/2,north=PI,south=0;
function position(u,v){
 return [39.92+u*cos(angle)+v*sin(angle),-772.7-u*sin(angle)+v*cos(angle)]
}
function station(g,u,v,a=south){
 g.at(...position(u,v),angle+a)
}

export function avalon(g){
 lowTerrace(g);
 const win=panelGlass(g);
 westBuilding(g,win);
 eastBuilding(g,win);
 mainPath(g);
 corner(g);
 shelter(g,31.602,-767.36,west-.007);
 g.at()
}

// The three lower brick rows fan out around a shared bank south
// of Franklin. The nearest and farthest rows have four doors apiece.
function lowTerrace(g){
 const {at,box,body,pitched,wall,light,xyz}=g;
 for(const [x,z,a,w,d,eave,peak,n] of [
   [50.55,-715.26,PI-.225,30.704,8.181,3.673,5.29,4],
   [79.866,-711.245,PI-.021,16.237,8.052,3.624,5.25,2],
   [109.425,-713.079,PI+.151,30.663,8.168,3.758,5.31,4]
 ]){
   at(x,z,a);
   g.level(x,z,()=>{
     body(w,d,eave,0xd29d7b,'redbrick');
     pitched(-w/2,w/2,eave,peak,d,slate,{end:white,endKey:g.siding,key:'masonry',over:.272});
     box(0,eave-.147,.158,w+.392,.169,.316,white);
     box(0,0,-d/2,w+.068,.46,d+.068,stone,'concrete',2.2);
     for(let c=0;c<Math.max(1,n/2);c++){
       const cx=(c+.5-Math.max(1,n/2)/2)*(w/Math.max(1,n/2));
       box(cx,peak-.28,-d*.52,.52,1.18,.52,0xbe8668,'redbrick',1.9);
       box(cx,peak+.86,-d*.52,.61,.1,.61,stone);
     }
   });
   const span=w/n;
   for(let i=0;i<n;i++){
     const mid=span*(i+.5-n/2),s=i%2?1:-1,door=mid-s*2.276;
     light(door,.434,1.201,2.284,10);
     wall(door+s*.78,2.08,.062,.11,.24,metal);
     wall(door+s*.78,2.14,.076,.08,.12,0xf6e6b8);
     wall(mid+.219*s,1.141,.029,2.596,1.431,white);
     box(mid+.219*s,1.03,.085,2.68,.11,.2,stone);
     box(mid+.219*s,2.62,.075,2.66,.12,.16,stone);
     for(let j=-1;j<=1;j++)light(mid+.219*s+j*.813,1.112,.841,1.512,4);
     light(mid+s*2.852,1.094,1.031,1.568,3);
     box(mid+s*2.852,.99,.08,1.16,.1,.18,stone);
     box(door,2.819,.516,1.834,.126,1.181,white);
     box(door,2.93,.516,1.92,.07,1.24,slate);
     for(const b of [-1,1])box(door+b*.76,2.46,.42,.08,.38,.92,white);
     box(door,.006,.683,1.587,.428,1.381,stone);
     box(door,.006,1.44,1.587,.22,.34,stone);
     const [u,,v]=xyz(door,0,1.329);
     g.path([[u,v],[u-.211,-727.73+(u-35)*.019]],1.083,{height:.043,color:0xd4cbb9});
     for(const step of [-1,1]){
       const [p,,q]=xyz(mid+s*.794+step,0,1.208);
       g.plant(p,q,.528,.751,0x889264,5)
     }
   }
   for(const s of [-1,1]){
     at(x,z,a);
     const [u,,v]=xyz(s*w/2,0,-d/2);
     at(u,v,a+s*PI/2);
     for(const j of [-1,1]){
       light(j*2.131,1.086,1.113,1.551,3);
       box(j*2.131,.98,.078,1.24,.11,.18,stone);
       box(j*2.131,2.65,.065,1.26,.12,.14,stone);
     }
     for(let k=-2;k<=2;k++){
       const [px,,pz]=xyz(k*1.45,0,.72);
       g.plant(px,pz,.44,.52,k%2?0x6d844b:0x7e9255,5);
     }
     g.level(x,z,()=>wall(0,4.041,.045,.638,.417,metal))
   }
   at(x,z,a);
   const [u,,v]=xyz(0,0,-d);
   at(u,v,a+PI);
   g.windowsInRow(0,w,1.024,1.576,3*n,4)
 }
 at()
}

// Keep the three-by-three mullions readable from the opposite curb.
// Four blind positions give variation without adding facade geometry.
function panelGlass(g){
 const key=g.canvas('Albert Way windows',512,176,c=>{
   const pane=(x,y,w,h,colour)=>{c.fillStyle=colour;c.fillRect(x,y,w,h)};
   for(let i=0;i<4;i++){
     const u=128*i;
     pane(u,0,128,176,'#453f38');
     pane(u+4,4,120,166,'#f9f7ed');
     const glass=c.createLinearGradient(0,11,0,161);
     glass.addColorStop(0,'#3b4a53');glass.addColorStop(.55,'#6c8184');glass.addColorStop(1,'#293438');
     pane(u+11,12,106,150,glass);
     const h=[9,21,69,114][i];
     pane(u+11,11,106,h,'#c2b9ac');
     for(let j=1;j<h;j+=4)pane(u+11,11+j,106,1,'#7d726558');
     for(let j=1;j<3;j++){
       pane(u+9.5+j*35.333,10,3,153,'#e4e4df');
       pane(u+10,11+j*50,108,j===1?6:3,'#eeefe9')
     }
     pane(u+2,168,124,6,'#ded9cf')
   }
 });
 return function opening(x,y,j,z=.052,w=1.497,h=2.031){
   const [a0,,b0]=g.xyz(x,y,z);
   const i=(j+8+Math.floor((1+sin(a0*15.79+b0*6.417+y*1.96))*3))%4;
   const a=(i*128+2)/512,b=a+124/512;
   const p=(s,i)=>g.xyz(x+s*w/2,y+h*i,z);
   g.quad(p(-1,0),p(1,0),p(1,1),p(-1,1),0xffffff,key,1,1,.87,[a,.012,b,.012,b,.988,a,.988])
 }
}

// Origin is the midpoint of the long axis at the front wall. The wings
// share a roof line, but the two projecting street ends have lower eaves.
function block(g,w,d,y,h,{tone=brick,key='redbrick',hip=0,solar=false,cut=0}={}){
 const {body,quad,xyz}=g;
 body(w,d,y,tone,key);
 const r=w/2+.321-cut,l=-r,rear=-d-.298,v=-d/2;
 for(const z of [.298,rear]){
   quad(xyz(l,y,z),xyz(r,y,z),xyz(r-hip,h,v),xyz(l+hip,h,v),slate,'masonry',w/2.79,d/5.58)
 }
 for(const s of [-1,1]){
   const x=s*r;
   quad(xyz(x,y,rear),xyz(x,y,.298),xyz(x-s*hip,h,v),xyz(x-s*hip,h,v),
     hip?slate:blue,hip?'masonry':g.siding,d/(hip?2.79:1.289),(h-y)/(hip?2.79:1.289))
 }
 if(solar){
   const panel=(x,k)=>xyz(x,y+(h-y)*k+.063,.298+(v-.298)*k);
   const n=Math.floor((w-2*hip-2)/2.121);
   for(let j=0;j<n;j++){
     const x=2.121*(j-n/2);
     quad(panel(x,.355),panel(x+2.054,.355),panel(x+2.054,.77),panel(x,.77),0x2d3946)
   }
 }
}

function bays(g,win,w,n,{high=4,base=3.706,lap=false,door=-1,tower=false}={}){
 const {wall,floor,light,box}=g,step=w/n;
 const top=base+3.136*(high-1);
 // A wing has level upper sills. Doors and the short stone base meet
 // the local grade separately in each ground-floor bay.
 wall(0,0,.017,w,base,pale,g.plaster,w/2.14,base/2.14);
 if(lap){
   const h=top-base-3.117;
   wall(0,base+3.106,.024,w,h,blue,g.siding,w/1.287,h/1.287);
   wall(0,base+3.036,.052,w,.177,white);
   box(0,base+2.98,.08,w+.04,.07,.12,cream);
 }
 // Horizontal rustication joints across the cast-stone base and cornice trim.
 for(const ry of [1.18,2.36])wall(0,ry,.032,w,.036,0xc9bea7);
 for(const y of [base-.143,top-.182]){
   wall(0,y,.138,w,.222,white);
   floor(0,y,.058,w,.165,cream);
   box(0,y-.055,.075,w+.04,.065,.14,stone);
 }
 const origin=g.levelAt?.();
 for(let i=0;i<n;i++){
   const x=step*(i+.5)-w/2;
   const [u,,v]=g.xyz(x,0,.061);
   const rise=g.grade&&origin?g.grade(...origin)-g.grade(u,v):0;
   const head=base+rise-.221;
   g.level(u,v,()=>{
     wall(x,0,.041,step,.539,stone);
     box(x,.539,.056,step,.075,.09,cream);
     if(i===door){
       const h=Math.max(1.934,Math.min(2.675,head-.476));
       light(x,.193,1.352,h,8,.062);
       wall(x,h+.204,.079,1.688,.163,white);
       box(x,h+.34,.11,1.82,.1,.22,cream);
       for(const s of [-1,1])wall(x+s*.92,h-.38,.08,.11,.22,metal);
     }else{
       const sill=Math.max(.546,Math.min(1.317,.877+rise*.506));
       const wh=Math.max(1.346,Math.min(2.188,head-sill-.099));
       win(x,sill,i,.072,1.556,wh);
       box(x,sill-.09,.09,1.68,.1,.14,stone);
       box(x,sill+wh+.01,.085,1.66,.13,.11,cream);
     }
   });
   for(let j=1;j<high;j++){
     const wy=base+.547+3.136*(j-1);
     win(x,wy,i*3+j);
     box(x,wy-.085,.082,1.62,.09,.12,stone);
     box(x,wy+2.04,.078,1.64,.12,.1,white);
     // Subtle Juliet balcony iron railing on alternating upper center bays.
     if(j===1&&!tower&&n>=7&&(i===Math.floor(n/2)||i===1||i===n-2)){
       box(x,wy-.03,.17,1.58,.04,.04,metal);
       box(x,wy+.62,.17,1.62,.045,.055,metal);
       for(let r=-4;r<=4;r++)wall(x+r*.18,wy-.01,.17,.025,.64,metal);
     }
   }
   if(i%2===1)wall(x-step/2,0,.058,.074,base-.226,stone)
 }
 if(tower)for(const s of [-1,1]){
   wall(s*(w/2-.144),base,.064,.227,top-base,white);
   box(s*(w/2-.144),top-.24,.09,.32,.14,.18,white);
 }
}

function dormers(g,win,u,v,a,atY,centers,style=0){
 for(const x of centers){
   station(g,u+x*cos(a)-.831*sin(a),v-x*sin(a)-.831*cos(a),a);
   g.box(0,atY,-1.627,1.924,1.981,3.262,white,g.siding,1.287);
   win(0,atY+.154,2,.073,1.362,1.606);
   if(style===1){
     const {xyz}=g;
     g.quad(xyz(-1.099,atY+1.964,.253),xyz(1.099,atY+1.964,.253),
       xyz(1.099,atY+2.311,-4.612),xyz(-1.099,atY+2.311,-4.612),slate);
     g.wall(0,atY+1.871,.241,2.207,.127,white)
   }else gable(g,.978,atY+1.972,atY+2.881,4.711,white,white,.054)
 }
}

// A shallow stone arch marks the cut-in between the two projecting arms.
// Piers continue through the first floor and stop at the light stone band.
function front(g,win){
 const {wall,xyz,quad}=g;
 const n=9,step=3.603;
 station(g,8.034,-41.179,west);
 block(g,32.463,22.503,13.114,16.098,{hip:4.313});
 bays(g,win,32.427,n,{lap:true,door:4});
 const arch=(k,r)=>[cos(k*PI/16)*2.261*r,2.646+sin(k*PI/16)*.872*r];
 const p=(k,r,z)=>xyz(...arch(k,r),z);
 wall(0,.157,.134,5.728,3.452,cream);
 wall(0,.162,.155,4.583,2.502,metal);
 for(let k=0;k<16;k++){
   const middle=xyz(0,2.646,.206);
   quad(p(k,1,.205),p(k+1,1,.205),middle,middle,0x495a5b,'lite');
   quad(p(k,1,.222),p(k+1,1,.222),p(k+1,1.218,.222),p(k,1.218,.222),k%3?white:pale)
 }
 for(const s of [-1,1]){
   wall(s*2.513,.096,.223,.514,2.564,white);
   g.box(s*2.517,2.584,.183,.672,.159,.286,stone);
   g.box(s*2.517,1.86,.29,.16,.34,.14,metal);
   wall(s*2.517,1.92,.365,.1,.2,0xf6e6b8);
   g.pot(s*3.15,.15,.65,{base:.12,tub:0x4b4a46,foliage:0x607a44,flowers:true});
   for(const i of [1.283,2.173])wall(s*i,2.599,.232,.066,i===1.283?.762:.286,white)
 }
 g.picture(0,.372,.172,4.394,2.195,0xb1bbb3,'office',3,.753,0,1);
 for(const x of [-2.161,-1.066,0,1.066,2.161])wall(x,.244,.249,.103,2.347,white);
 wall(0,2.533,.244,4.771,.127,white);
 g.box(0,3.62,.24,3.1,.34,.08,metal);
 g.text('AVALON PRINCETON',0,3.68,.29,2.72,.21,white,'600 84px Arial');
 g.addShop('Avalon Princeton','100 Albert Way',-5.862,5.862,.288);
 g.landmarks.avalonArch=xyz(0,3.512,.219);
 // White paired surrounds, two gabled dormers over the central part.
 for(const s of [-1,1])for(const x of [s*1.504*step,s*3.518*step])
   wall(x,3.74,.074,.171,9.304,white);
 dormers(g,win,8.034,-41.179,west,13.278,[-7.221,7.221])
}

function westBuilding(g,win){
 for(const [l,z,span,yaw] of [[0,-11.874,23.744,south],[-.307,-70.644,23.443,north]]){
   // The lower projecting ends share their floor lines with the wing
   // behind. The two wings have separate foundations on the hill.
   const datum=yaw===south?[9.94,-10.25]:[36.738,-69.38];
   g.level(...position(...datum),()=>{
     const base=z+span/2,tip=z-span/2;
     // The coursed ends project forward, leaving a lower band of
     // blue siding facing the street. Dormers alternate in silhouette.
     station(g,l,z,west);
     block(g,span,10.997,10.006,13.136,{tone:blue,key:g.siding,hip:3.2,cut:5.947});
     bays(g,win,span,7,{high:3});
     for(const side of [-1,1]){
       const v=z+side*(span/2-2.915);
       station(g,l-.248,v,west);
       block(g,5.883,7.223,13.11,14.826,{tone:side<0?brick:pale,
         key:side<0?'redbrick':g.plaster,hip:2.798});
       bays(g,win,5.883,2,{tower:true});
       for(const end of [-1,1]){
         station(g,l+3.339,v+end*2.9415,end===1?south:north);
         if(end===side)bays(g,win,7.211,2);
         else for(const s of [-1,1])win(s*1.543,10.491,side+end+2)
       }
     }
     dormers(g,win,l,z,west,10.193,[-3.394,0,3.394],yaw===north?1:0);
     const start=l+10.997,w=48.349-start;
     station(g,start+w/2,base);
     block(g,w,span,13.113,16.077,{hip:5.977,solar:true});
     for(const dir of [south,north]){
       station(g,start+w/2,dir===south?base:tip,dir);
       bays(g,win,w,11,{lap:dir!==yaw,door:dir===yaw?6:-1})
     }
     // Continue the tower returns toward the longer wings.
     for(const dir of [south,north]){
       station(g,l+8.984,dir===south?base:tip,dir);
       bays(g,win,4.016,1,{high:3})
     }
     station(g,48.349,z,east);
     bays(g,win,span,7,{door:4,lap:true});
     dormers(g,win,start+w/2,yaw===south?base:tip,yaw,13.253,[-10.177,0,10.177],1)
   });
 }
 g.level(...position(8.034,-41.179),()=>{
   front(g,win);
   for(const [v1,v2] of [[-20.839,-24.947],[-57.409,-61.684]]){
     station(g,21.914,v1);
     g.body(21.249,v1-v2,11.714,brick,'redbrick');
     g.box(0,11.481,(v2-v1)/2,21.621,.271,v1-v2+.143,slate)
   }
   station(g,30.537,-41.179,east);
   bays(g,win,32.428,10,{lap:true,door:5})
 });
}

function eastBuilding(g,win){
 // Preserve the courtyard, the open end of the western wing on
 // Albert Way, and the bridge above it. Use simpler perimeter bays
 // on the longer block between Albert Way and Pauline Drive.
 const l=63.946,r=150.73,w=r-l,mid=(l+r)/2;
 for(const [base,tip,isSouth] of [[-2.871,-25.723,true],[-60.416,-82.497,false]]){
   g.level(...position(mid,(base+tip)/2),()=>{
     station(g,mid,base);
     block(g,w,base-tip,13.105,16.097,{hip:7,solar:true});
     station(g,mid,isSouth?tip:base,isSouth?north:south);
     bays(g,win,42.84,12,{lap:true});
     const count=7;
     for(let j=0;j<count;j++){
       const i=j-(count-1)/2;
       station(g,mid+w*i/count,isSouth?base:tip,isSouth?south:north);
       bays(g,win,w/count,4,{lap:Math.abs(i)===2,door:i===0||Math.abs(i)===3?2:-1})
     }
     for(const side of [-1,1]){
       station(g,side<0?l:r,(base+tip)/2,side<0?west:east);
       bays(g,win,base-tip,7,{lap:side===1});
     }
     dormers(g,win,mid,isSouth?base:tip,isSouth?south:north,13.256,
             [-31.109,-18.693,18.693,31.109],1)
   });
 }
 for(const side of [-1,1]){
   const u=side<0?l:r;
   g.level(...position(u,-43.07),()=>{
     station(g,u,-43.07,side<0?west:east);
     block(g,34.685,21.728,13.105,16.112,{tone:blue,key:g.siding,hip:3.427});
     bays(g,win,34.684,10,{door:5});
     station(g,u-side*21.728,-43.07,side<0?east:west);
     bays(g,win,34.684,10,{door:4})
   });
 }
 albertBridge(g)
}

// June 2026 from 100 and 201 Albert Way. Retain the mapped reach across
// the street. Two rows of paired lights sit between white panel strips.
// The tree crowns hide some outer bays. Heights and rail spacing are
// estimates, with the underside kept level on the rising street.
function albertBridge(g){
 const {xyz,quad,wall,box}=g;
 const u=56.174,v=-71.797,bottom=5.531,w=15.817,half=2.141;
 const trim=0xf5f4eb,base=0xdfdfd7,cap=12.146;
 const joints=[-7.779,-3.132,-.699,1.733,4.166,7.779];
 g.level(...position(u,v),()=>{
   station(g,u,v);
   box(0,bottom,0,w,cap-bottom,half*2,base);
   box(0,bottom,0,w+.025,.216,half*2+.205,trim);
   box(0,cap-.09,0,w+.052,.202,half*2+.453,trim);
   box(0,cap+.102,0,w+.075,.084,half*2+.589,0xbbbbb2);
   // The road center is about half a metre east of the bridge center.
   // Seat the four supports on the narrow planted strips on either
   // side of the lane. Only the feet take up walking space.
   for(const x of [joints[1],joints[4]])for(const side of [-1,1]){
     const z=side*1.706;
     box(x,-.494,z,.921,1.212,.921,pale,g.plaster,1.419);
     box(x,.681,z,.978,.094,.978,cream);
     box(x,.768,z,.781,bottom-.756,.781,brick,'redbrick',1.972);
     for(const y of [1.12,4.164,4.417])box(x,y,z,.862,.142,.862,brick,'redbrick',1.972);
     box(x,bottom-.146,z,.896,.149,.896,brick,'redbrick',1.972);
     g.solid(x-.485,x+.485,z+.485,z-.485);
     for(const hand of [-1,1]){
       const q=(d,y,s)=>xyz(x+hand*d,y,z+s*.113);
       for(const s of [-1,1])quad(q(.329,4.611,s),q(1.113,bottom,s),
         q(1.283,bottom,s),q(.329,4.412,s),trim);
       quad(q(.329,4.412,1),q(1.283,bottom,1),q(1.283,bottom,-1),q(.329,4.412,-1),trim);
       box(x+hand*.869,bottom-.143,z,1.107,.142,.258,trim)
     }
   }
   for(const s of [-1,1]){
     station(g,u,v+s*half,s===1?south:north);
     for(const x of joints.slice(1,-1)){
       const width=(x===joints[1]||x===joints[4]) ? .35 : .197;
       box(s*x,bottom+.034,.095,width,cap-bottom-.078,.214,trim);
       wall(s*x,bottom+.351,.206,width*.63,cap-bottom-.771,0xe7e6df)
     }
     for(let j=0;j<5;j++){
       const x=s*(joints[j]+joints[j+1])/2;
       const opening=Math.min(2.358,joints[j+1]-joints[j]-.444);
       for(const y of [6.531,9.613]){
         box(x,y-.094,.054,opening+.17,1.951,.123,trim);
         wall(x,y,.126,opening,1.766,0x788d91,'lite');
         for(let i=-2;i<=2;i++){
           wall(x+opening*i/6,y,.142,i===0?.071:.018,1.766,trim)
         }
         for(const t of [1,2,3])wall(x,y+t*.441,.146,opening,.021,trim);
         wall(x,y-.686,.025,opening,.484,0xc8c9c2);
         wall(x,y-.658,.033,opening-.104,.413,0xeeeee8)
       }
     }
     for(const y of [6.347,8.457,9.439,11.517])box(0,y,.055,w,.082,.192,trim)
   }
 })
}

// A shallow fork in the front walk frames the freestanding steel work.
// The interlocking curves are an original approximation of its silhouette.
function mainPath(g){
 const {at,quad,xyz,box}=g;
 const path=0xe3dbcc,x=37.828,z=-812.926;
 for(const side of [-1,1]){
   walk(g,bends([[29.378,-813.121],[32.184,-813.078],[35.249,z+side*3.128],
     [39.546,z+side*3.549],[44.613,-813.179],[48.229,-813.464]]),2.564,
     side<0?.118:.084,path)
 }
 g.apron(45.488,-816.177,49.566,-810.937,0xd0c8b6,'concrete',.138);
 for(const side of [-1,1]){
   g.path(bends([[41.741,z+side*1.928],[43.192,z+side*5.276],
     [39.291,z+side*8.47],[33.503,z+side*11.761],[side===1?29.163:31.327,z+side*13.96]]),
     1.693,{height:.056,color:path});
   for(let i=0;i<5;i++)g.plant(47.835,i*1.618*side-813.438+side*5.713,.57,.981,0x98a475,6)
 }
 // Foundation planting beds and ornamental shrubs along the street-facing wings.
 for(const [z0,z1] of [[-793.5,-773.5],[-853.0,-833.5]]){
   at();
   g.floor(38.15,.035,(z0+z1)/2,2.15,z1-z0,0x5f5140);
   const steps=Math.round((z1-z0)/1.35);
   for(let i=0;i<=steps;i++){
     const pz=z0+(z1-z0)*i/steps;
     g.plant(38.25+.18*sin(i*2.1),pz,.54+.12*cos(i*1.7),.66,i%3?0x5d7a42:0x7c9253,6);
     if(i%3===1)g.plant(37.42,pz,.34,.32,i%2?0x8ea263:0xd8c89e,4);
   }
 }
 // Low architectural walkway bollards flanking the sculpture forecourt.
 for(const [bx,bz] of [[33.4,-807.5],[33.4,-818.4],[43.8,-807.6],[43.8,-818.3]]){
   at(bx,bz);
   box(0,.02,0,.18,.84,.18,0x313638);
   box(0,.78,0,.19,.1,.19,0xf4e4ba);
   box(0,.88,0,.21,.05,.21,0x313638);
 }
 at(x,z,west-.014);
 box(0,.012,0,2.892,.233,1.364,stone);
 g.solid(-1.309,1.31,.681,-.681);
 const light=0xdce0dc,shade=0x808a8d;
 // Two facets per exposed run keep a light edge on the tubing.
 function segment(a,b,r){
   const [x,y,z]=a,[u,v,w]=b,len=hypot(u-x,v-y);
   const dx=r*(y-v)/len,dy=r*(u-x)/len;
   const p=(s)=>xyz(x+dx*s,y+dy*s,z+(s?0:r));
   const q=(s)=>xyz(u+dx*s,v+dy*s,w+(s?0:r));
   for(const s of [-1,1])quad(p(0),p(s),q(s),q(0),dy*s>=0?light:shade);
   quad(p(-1),p(1),q(1),q(-1),0xb8c0be)
 }
 for(const s of [-1,1])segment([s*1.002,.234,-s*.196],[s*.211,3.384,s*.112],.105);
 for(let j=0;j<3;j++){
   const a=(j-1)*.791,F=sin(a),C=cos(a),u=(j-1)*.517;
   const point=(t)=>{
     const dx=1.49*cos(t),dy=.762*sin(t);
     return [u+dx*C-dy*F,3.926+dx*F+dy*C,.529*sin(t*2+a)-.316*j+.241]
   };
   for(let i=0;i<18;i++)segment(point(i*PI/9),point((i+1)*PI/9),.092)
 }
 g.landmarks.avalonSteel=xyz(0,3.914,.042);
 at()
}

// The shelter has a shallow peaked roof supported by four black posts.
// Keep the bench and the illustrated stop panel beyond the through walk.
export function shelter(g,x,z,a){
 const {xyz,at,quad,box,wall,floor}=g;
 const iron=0x242927;
 at(x,z,a);
 floor(0,.127,0,4.311,2.694,0xdacdb5,'concrete',1.921,1.264);
 g.solid(-1.581,1.581,.547,-.547,3);
 for(const s of [-1,1]){
   for(const side of [-1,1])box(s*1.56,.127,.567*side,.074,2.352,.084,iron);
   const panel=(v,y)=>xyz(s*1.557,y,v);
   quad(panel(-.543,.357),panel(.538,.357),panel(.538,2.429),panel(-.543,2.429),
     0xd4e1dd,'shelter glass');
   wall(s*.783,.357,-.561,1.526,2.038,0xd4e1dd,'shelter glass');
   box(s*1.56,.282,0,.079,.091,1.142,iron);
   box(s*.87,.129,-.079,.079,.481,.414,iron);
   const roof=(u,v)=>xyz(u,2.846-.412*Math.abs(v),v*s);
   quad(roof(-1.784,.884),roof(1.784,.884),roof(1.784,0),roof(-1.784,0),0xb6bdbc);
   for(let i=-3;i<=3;i++){
     const q=i*.583;
     quad(roof(q-.041,.908),roof(q+.041,.908),xyz(q+.041,2.873,0),
          xyz(q-.041,2.873,0),iron)
   }
   const k=s*1.744;
   quad(xyz(k,2.412,-.892),xyz(k,2.412,.892),xyz(k,2.841,0),xyz(k,2.841,0),iron)
 }
 box(0,.129,-.551,.084,2.354,.068,iron);
 box(0,.292,-.554,3.165,.087,.099,iron);
 box(0,2.371,0,3.591,.159,1.826,iron);
 box(0,2.791,0,3.623,.079,.097,iron);
 box(0,.584,-.091,2.303,.084,.431,iron);
 for(let i=0;i<4;i++)wall(0,.741+i*.092,-.311,2.281,.073,iron);
 wall(.855,1.193,-.525,.567,.943,white,'Nassau bus schedule');
 at()
}

// Pergola beside the Franklin sidewalk and the curved path into the park.
function corner(g){
 const {at,xyz,quad,box}=g;
 at(38.867,-747.313,-.047);
 g.floor(0,.047,0,7.712,5.372,0xdab58c,'brickwork',3.321,2.386);
 const black=0x383a35;
 for(const s of [-1,1]){
   for(const r of [-1,1]){
     box(s*2.911,.053,1.794*r,.567,.892,.567,brick,'redbrick',2.121);
     box(s*2.911,.895,1.794*r,.701,.137,.691,stone);
     box(s*2.911,.974,1.794*r,.179,1.719,.177,black)
   }
   box(0,2.644,1.797*s,6.594,.177,.181,black)
 }
 for(let i=-3;i<=3;i++){
   const x=i*1.037;
   for(let j=-4;j<4;j++){
     const p=(k,d,h)=>xyz(x+d,3.561-k*k*.048+h,.558*k);
     quad(p(j,-.08,0),p(j+1,-.08,0),p(j+1,.08,0),p(j,.08,0),black);
     quad(p(j,0,-.129),p(j+1,0,-.129),p(j+1,0,.073),p(j,0,.073),black)
   }
 }
 for(const s of [-1,1]){
   box(s*.761,.062,0,.106,.741,1.026,black);
   box(0,.462,s*.719,2.197,.087,.347,0xac7952)
 }
 box(0,.798,0,2.276,.077,.812,0xb78562);
 // Low stone-edged garden beds framing the pergola brick patio.
 for(const s of [-1,1]){
   box(s*4.35,.04,0,.95,.28,5.15,stone);
   g.floor(s*4.35,.325,0,.74,4.9,0x594a3b);
   for(let k=-2;k<=2;k++){
     const [px,,pz]=xyz(s*4.35,0,k*1.02);
     g.plant(px,pz,.54,.44,k%2?0x668247:0x829958,5);
     if(k%2===0)g.plant(px,pz,.76,.22,0xe8c77b,4);
   }
 }
 at();
 // Park litter bin and bench along the edge of the Franklin corner lawn.
 g.streetAsset('litter',34.8,-744.9,0,.32);
 // Bend south of the measured trunk at 30.5,−747.5, meeting the
 // continuous footway at the west edge of the grass.
 g.path(bends([[28.719,-745.593],[31.441,-745.584],[34.142,-747.22],[35.337,-747.206]]),
   1.853,{height:.058});
 g.path([[41.557,-746.563],[47.627,-744.603],[49.77,-740.39]],1.847,{height:.055})
}
