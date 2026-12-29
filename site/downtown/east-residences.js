// Homes between Nassau, Spruce and Hamilton. A single atlas supplies the
// smaller casings, storm doors and divided lights along these side streets.
// Individual roof profiles and the location of each face come from east-lots.
// The window and door arrangements are visual estimates. See NASSAU-EAST.md.
import {eastLots} from './east-lots.js';
import {maplePair} from './maple-pair.js';
import {eastContextLots} from './east-context-lots.js';
import {stone,shutterSlats,tiles} from './east-finishes.js';
const {PI,cos,sin,min,max,round,floor}=Math;
const casings='Tree Streets joinery',rail='Tree Streets spindle railing';
const white=0xede8dc,dark=0x363e3f;

// The fitted hipped roofs have a short, steeper slope at each end.
// Keep the ridge on the longer axis, including lots deeper than wide.
function hip(h,w,d,y,rise,cover){
 const a=w/2+.2,b=d/2+.2,top=y+rise;
 const u=w>=d?w/2-.35*d:0,v=d>w?d/2-.35*w:0;
 // Planar coordinates keep the shingle rows straight at each hip.
 function plane(p,q,r,s,half,tip,deep){
  const width=half/3.537,height=Math.hypot(deep,rise)/1.961,t=tip/3.537;
  h.quad(h.xyz(...p),h.xyz(...q),h.xyz(...r),h.xyz(...s),cover,tiles,1,1,1,
   [0,0,2*width,0,width+t,height,width-t,height]);
 }
 for(const side of [-1,1]){
  const z=side*b-d/2,spine=side*v-d/2;
  plane([-a,y,z],[a,y,z],[u,top,spine],[-u,top,spine],a,u,b-v);
  plane([side*a,y,-b-d/2],[side*a,y,b-d/2],[side*u,top,v-d/2],[side*u,top,-v-d/2],b,v,a-u);
 }
}

// The first eight cells are sashes. The last four are glazed entrances,
// paneled doors and storm doors. All are original canvas drawings.
function joinery(h){
 h.canvas(casings,768,768,g=>{
  const W=192,H=256;
  function rect(x,y,w,d,c){g.fillStyle=c;g.fillRect(x,y,w,d)}
  for(let i=0;i<12;i++){
   g.save();g.translate(i%4*W,floor(i/4)*H);
   rect(0,0,W,H,'#e8e4de');rect(6,5,180,246,'#c9c3b6');
   rect(8,7,176,242,'#fffbf4');
   if(i<8){
    rect(14,12,164,233,'#353630');
    const glass=g.createLinearGradient(0,12,0,247);
    glass.addColorStop(0,['#758589','#627477','#687677','#647475'][i%4]);
    glass.addColorStop(.43,'#566260');glass.addColorStop(1,'#302e29');
    rect(17,16,158,225,glass);
    rect(18,17,157,12,'#23293168');
    const drop=[34,118,54,21,161,89,68,0][i];
    if(drop){
     rect(19,18,154,drop,'#978c75a6');
     for(let j=5;j<drop;j+=5)rect(19,18+j,154,2.4,'#eee2c457');
    }
    // Muted tree reflections are less prominent behind lowered shades.
    for(let k=0;k<19;k++){
     const x=24+k*8.1,y=144+27*sin(i*2.73+k*.469)+23*cos(k*1.97);
     g.fillStyle='#252f265d';g.beginPath();g.ellipse(x,y,6,23+k%6*3,.192,0,PI*2);g.fill();
    }
    if(i%3===0)for(const x of [19,146]){
     rect(x,18,27,220,'#e2d7bd59');rect(x+6,18,5,220,'#dacbad7e');
    }
    const cols=[3,3,2,1,1,2,3,3][i],rows=[4,4,2,2,2,4,4,2][i];
    for(let k=1;k<cols;k++)rect(18+k*156/cols-1.9,14,4.2,228,'#e4ddd0');
    for(let k=1;k<rows;k++)rect(15,14+k*228/rows-1,162,k*2===rows?7:3.8,'#ddd8c8');
    rect(3,241,186,6,'#ffffff');
   }else{
    const c=['#424746','#763d32','#363f4f','#cdc3aa'][i-8];
    rect(16,11,160,241,'#302c27');rect(20,15,152,234,c);
    rect(26,20,140,80,'#3c4141');rect(31,24,130,70,i===11?'#9b9c94':'#727d7d');
    for(const x of [73,116])rect(x,21,4,76,'#dedac8');
    rect(29,53,132,4,'#dedac8');
    for(const x of [32,104])for(const y of [108,179]){
     rect(x,y,56,61,'#0000005d');rect(x+4,y+4,48,54,c);
     rect(x+5,y+55,48,2,'#ffffff42');
    }
    rect(72,127,48,6,'#c5ac72');rect(157,151,9,8,'#d6bd89');
    if(i===11)rect(27,38,138,180,'#52534e77');
   }
   g.restore();
  }
 });
 h.canvas(rail,128,128,g=>{
  g.fillStyle='#f1eedf';
  g.fillRect(0,3,128,8);g.fillRect(0,108,128,9);
  for(const x of [12,44,76,108]){
   g.fillRect(x,8,7,105);g.fillRect(x-2,16,11,19);g.fillRect(x-2,87,11,13);
  }
 },'leaf');
 const {quad,xyz}=h;
 return function insert(id,x,y,z,w,height,tint=0xffffff){
  const u=(id%4)/4+.003,v=1-floor(id/4)/3-.003;
  const U=u+.244,V=v-1/3+.006;
  const p=(s,t)=>xyz(x+s*w*.5,y+t*height,z);
  quad(p(-1,0),p(1,0),p(1,1),p(-1,1),tint,casings,1,1,.893,[u,V,U,V,U,v,u,v]);
 };
}

function porch(h,e,x,w,depth,deck,rise,count,doors,trim){
 const {face}=e;
 const {wall,floor}=h;
 const a=x-w/2,b=x+w/2,f=depth,t=deck+rise;
 floor(x,deck,f/2,w,f,trim);
 wall(x,-.151,f,w,deck+.151,0xb8ac99,stone,w/2.82,deck/2.82);
 for(const l of [a,b])face([l,-.151,0],[l,-.151,f],[l,deck,f],[l,deck,0],0xc4bcae);
 const railRange=(l,r)=>{
  if(r-l>.25)wall((l+r)*.5,deck,f-.064,r-l,.863,trim,rail,max(1,round((r-l)/.74)),1);
 };
 let u=a;
 for(const door of doors){
  railRange(u,door-.676);
  u=door+.676;
 }
 railRange(u,b);
 for(let j=0;j<count;j++){
  const s=a+.092+j*(w-.184)/(count-1);
  if(j>0&&j<count-1&&doors.some(d=>Math.abs(d-s)<.578))continue;
  wall(s,deck,f-.039,.128,rise,trim);
  face([s,deck,f-.179],[s,deck,f],[s,t,f],[s,t,f-.179],trim);
  wall(s,t-.24,f-.01,.21,.141,trim);
 }
 // Lean-to roof, fascia and dark soffit, including the two end returns.
 const tint=0x595959;
 face([a-.111,t,f+.132],[b+.111,t,f+.132],[b+.111,t+.342,-.03],[a-.111,t+.342,-.03],tint,tiles,w/3.6,f/1.8);
 wall(x,t-.175,f+.132,w+.222,.175,trim);
 floor(x,t-.175,(f+.13)/2,w+.222,f+.13,0xc5c1b9);
 for(const l of [a-.11,b+.11])face([l,t-.177,0],[l,t-.177,f+.13],[l,t,f+.13],[l,t+.35,0],trim);
}

function stoop(h,e,x,z,deck,w){
 const a=x-w/2,b=x+w/2,n=max(1,round((deck-.139)/.166));
 for(let i=1;i<=n;i++){
  const y=.139+(deck-.139)*i/n,f=z+(n+1-i)*.263;
  h.wall(x,-.154,f,w,y+.154,0xc8bfb2);
  h.floor(x,y,f-.132,w,.265,0xd7d0c2);
 }
 for(const p of [a,b]){
  e.face([p,-.154,z],[p,-.154,z+n*.263],[p,.17,z+n*.263],[p,deck,z],0xbfb3a6);
  if(n>2){
   e.face([p,.937,z+n*.263],[p,.987,z+n*.263],[p,deck+.794,z],[p,deck+.748,z],dark);
   h.wall(p,.139,z+n*.263,.05,.845,dark);
   h.wall(p,deck,z+.023,.052,.786,dark);
  }
 }
}

// Most short paths meet the sidewalk squarely. At oblique lots the inner
// edge of the walk is at a different distance from each side of the door.
// Distances below are measured along the local +Z axis from the front wall,
// including a small overlap underneath the public pavement. Each pair gives
// the two edges of one entrance path. No additional walk areas are created.
const approaches=new Map([
 [488515346,[[9.765,10.225]]],
 [488903274,[[13.152,14.178]]],
 [488899389,[[3.537,3.184],[2.685,2.332]]],[488899395,[[7.726,7.854]]],
 [489332910,[[11.117,10.982]]],
 [488899388,[[10.207,10.348]]],[488513511,[[.779,.653]]],
 [488513512,[[1.302,1.143],[.987,.827]]],[488903253,[[15.573,15.275]]],
 [488978605,[[4.174,4.263]]],[489613000,[[3.892,3.832]]],
 [488515336,[[8.271,8.371]]],[488515344,[[10.284,10.169]]],
 [488513496,[[3.492,3.404]]],[488980886,[[6.536,6.421]]]
]);

function approach(e,id,walk,index,x,start){
 const [l,r]=approaches.get(id)?.[index]??[walk+.327,walk+.327];
 const a=x-.63,b=x+.63,y=.105;
 const length=max(l,r)-start;
 if(length<=.016)return;
 e.face([a,y,start],[b,y,start],[b,y,r],[a,y,l],0xd4c7b8,'concrete',1,length/1.312);
 // Bury the exposed edges in the lawn. Keep the seams at the same
 // grade samples as the horizontal surface.
 const n=Math.ceil(length/5.67);
 for(const [u,end] of [[a,l],[b,r]])for(let j=0;j<n;j++){
  const p=start+j*(end-start)/n,q=start+(j+1)*(end-start)/n;
  e.face([u,-.144,p],[u,-.144,q],[u,y,q],[u,y,p],0xb0a595);
 }
}

// Pairs of colors for the body and shutters. The lighter siding and painted
// timber are common on the Tree Streets. Unobserved colors are illustrative.
const paint=[
 [0xebebe3,0x293030],[0xd4d2c9,0x344047],[0xe1d3b8,0x443d36],
 [0xc2ccce,0x324553],[0xc9c9c1,0x583d36],[0xc0b6a8,0x525242],
 [0xe6dbb5,0x414e47],[0x9cacae,0x38444a],[0xd8d9cd,0x354038],
 [0xc7d0cb,0x414743],[0xd8dbda,0x3f4944],[0xece5d7,0x444348]
];
const facades=new Map([
 // Confirmed silhouettes and approximate colors from the first blocks.
 [488513480,{color:0,porch:true,shutters:true}],
 [488513481,{color:0,porch:true,shutters:true}],
 [488978584,{color:6,bays:3,shutters:true,shade:0x717778,porch:true}],
 [488978615,{color:6,bays:3,shutters:true}],
 [488980876,{plaster:0xffd4c7,bays:2,shutters:false}],
 [488903267,{color:0,bays:7,porch:false,shutters:false}],
 [488903268,{color:1,bays:5,porch:false,shutters:true}],
 [489612998,{color:3,bays:6,porch:false,shutters:false}],
 [489340744,{color:0,bays:3,porch:false,shutters:true,door:9}],
 [489962261,{color:10,bays:3,porch:false,shutters:true,shade:0x783e35,door:9,entrance:2}],
 [489962260,{color:7,bays:3,porch:false,shutters:true,door:8}],
 [1021158392,{color:0,bays:3,porch:true,shutters:false}],
 [1021158393,{color:6,bays:3,porch:false,shutters:false}],
 [488513513,{bays:4}],
 [488513512,{bays:4}]
]);

export function eastResidences(h,e){
 const insert=joinery(h);
 const {at,wall,box,floor:slab}=h;
 const {mass,face}=e;
 for(const lot of [...eastLots,...eastContextLots]){
  const [id,X,Z,angle,w,d,y,rise,form,gap,walk,mode,wing]=lot;
  if(id===488899399){maplePair(h,e,lot);continue}
  const note=facades.get(id)||{};
  const wide=mode===2,publicBuilding=mode===3;
  const k=(Math.imul(id,2654435761)+round(w*100+d*8))>>>0;
  const [tint,pairedShade]=paint[note.color??(k%paint.length)];
  const shade=note.shade??pairedShade;
  const brick=publicBuilding||wide&&y>5&&w>14;
  const color=note.plaster||(brick?0xf7d8c6:tint),key=note.plaster?'stucco':brick?'redbrick':e.lap;
  const cover=[0x5d5c58,0x616263,0x58565a,0x62615f,0x62564b][k%5];
  const layers=y<4.803?1:y>8.614?3:2;
  const level=(y-.248)/layers;
  const rearHeight=min(1.597,level*.549);
  const opening=(k>>3)&7;
  const sills=note.shutters??(w>5.95&&!publicBuilding&&(!wide&&(k%4)!==2));
  const paired=mode===1&&w>6.2;
  const count=note.bays??max(2,paired?4:round((w-.313)/(wide?3.124:2.647)));
  const pitch=(w-.24)/count,ww=min(1.239,pitch*.569),wh=min(1.84,level*.596);
  const bay=j=>pitch*(j-(count-1)*.5);
  const index=paired?[1,count-2]:[note.entrance??(count%2&&w>6.6?floor(count/2):(k%2?0:count-1))];
  const doors=index.map(bay);
  const setBack=max(0,gap-.427);
  // Reserve a shallow threshold at doors opening directly onto the walk.
  // Duplexes share a level, even where the walk falls past both sills.
  const target=.14+min(.531,max(0,setBack-.25)*.416);
  const steps=target>.173?max(1,round((target-.139)/.166)):0;
  const deck=max(.224,target);
  const porchDeck=note.porch??(!wide&&setBack>1.313&&w>5.717&&k%3!==0);
  const depth=min(2.06,max(0,setBack-(steps?.837:0)));
  const landing=porchDeck&&depth>.48?depth:steps?min(.76,depth):0;
  const threshold=mode===4?0:landing+.263*steps;
  const center=mode===4?0:(doors[0]+doors.at(-1))/2;
  const sillX=X+cos(angle)*center+sin(angle)*threshold;
  const sillZ=Z-sin(angle)*center+cos(angle)*threshold;
  const front=()=>at(X,Z,angle);
  function lean(x,z,width,depth,t){
   const a=X+cos(angle)*x+sin(angle)*z,b=Z-sin(angle)*x+cos(angle)*z;
   at(a,b,angle);
   mass(width,depth,t,color,key,0,2.43,.264);
   slab(0,t+.018,-depth*.5,width+.19,depth+.19,cover,tiles,width/3.5,depth/1.756);
   wall(0,t-.149,.081,width+.178,.175,white);
   if(z>-.23&&width>1.76){
    const n=max(1,round(width/2.633)),m=t>4.851?2:1;
    for(let j=0;j<n;j++)for(let u=0;u<m;u++){
     insert((opening+j+u)%8,(j-(n-1)*.5)*width/n,1.064+u*t/m,.035,min(1.02,width/n*.54),min(1.56,t/m*.534));
    }
   }
   if(depth>3.49)for(const s of [-1,1]){
    if(s*x+width/2<w/2-.033&&z-depth> -d-.55)continue;
    const px=s*width*.5,pz=-depth*.5;
    at(a+px*cos(angle)+pz*sin(angle),b-px*sin(angle)+pz*cos(angle),angle+s*PI/2);
    const n=max(1,round(depth/3.585)),m=t>4.781?2:1;
    for(let j=0;j<n;j++)for(let k=0;k<m;k++){
     insert((j+k+opening)%8,(j-(n-1)*.5)*depth/n,1.077+t*k/m,.016,1.069,min(1.432,t/m*.47));
    }
   }
  }
  h.level(sillX,sillZ,()=>{
   if(wing)lean(...wing);
   front();
   // Keep long, angled wall bounds behind the sidewalk. The walker's
   // .62 m collision margin still leaves an offset from each wall.
   mass(w,d,y,color,key,0,2.43,.321);
   if(form===1)e.gable(0,0,w,d,y,rise,color,key,cover,white,.149);
   if(form===2)e.pitched(0,0,w,d,y,rise,color,key,cover,white);
   if(form===3)hip(h,w,d,y,rise,cover);
   if(form===0)slab(0,y+.019,-d/2,w+.276,d+.276,cover);
   wall(0,y-.204,.041,w+.053,.195,white);
   if(form===1&&rise>1.61){
    const win=min(.959,rise*.271);
    insert(2,0,y+.224,.029,win,win*1.243);
   }
   if(!wide&&rise>1.547&&k%5!==0){
    const x=form===2?w*.366:0,z=form===2?-d*.5:-d*.726;
    const tall=y+rise+min(1.788,.467+w*.059);
    box(x,y+.26,z,.571,tall-y-.26,.679,0xe6b79a,'redbrick',2.1);
    slab(x,tall+.02,z,.716,.821,0xb19e83);
   }
   // Keep steps and canopy behind the edge of the public pavement.
   if(mode===4){
    wall(0,.162,.034,w*.693,y*.797,0x9f9c8f);
    for(const u of [-.22,0,.22])insert(4,u*w,y*.524,.046,w*.188,.48);
    return;
   }
   wall(0,.031,.015,w,.39,0xc6bfb2,stone,w/2.73,.144);
   if(porchDeck&&depth>.48){
    const width=min(w-.16,max(w*.842,2*max(...doors.map(Math.abs))+1.611));
    porch(h,e,0,width,depth,deck,min(2.36,level-.358),max(3,round(width/2.584)+1),doors,white);
   }else if(steps){
    for(const u of doors){
     h.floor(u,deck,landing/2,1.519,landing,0xcbc4b9);
     wall(u,-.137,landing,1.519,deck+.137,0xc3bdb2);
     for(const v of [u-.759,u+.759])face([v,-.136,0],[v,-.136,landing],[v,deck,landing],[v,deck,0],0xbaa999);
    }
   }
   for(let j=0;j<count;j++){
    const x=bay(j);
    if(wing&&wing[1]>.161&&Math.abs(wing[0]-x)<wing[2]/2)continue;
    for(let l=0;l<layers;l++){
     const b=l*level+max(.989,(level-wh)*.65);
     if(!l&&index.includes(j)){
      insert(note.door??(8+(k&3)),x,deck,.058,min(1.334,pitch*.728),min(2.34,level-.223));
      if(steps)stoop(h,e,x,landing,deck,min(1.458,pitch*.84));
      else box(x,-.094,.066,min(1.428,pitch*.802),deck+.094,.148,0xccc4b5);
     }else{
      insert((opening+l+j)%8,x,b,.038,ww,wh);
      wall(x,b-.075,.067,ww+.101,.092,white);
      if(sills&&ww<pitch*.691&&pitch>1.932)for(const s of [-1,1]){
       const sw=min(.395,(pitch-ww)*.404);
       wall(x+s*(ww/2+sw*.5+.029),b,.049,sw,wh,shade,shutterSlats,1,2);
      }
     }
    }
   }
   // Turn the window rows onto each side. Only the public-facing wall
   // carries the porch, projecting sills and shutters.
   for(const s of [-1,1]){
    const x=s*w*.5,z=-d*.5;
    at(X+x*cos(angle)+z*sin(angle),Z-x*sin(angle)+z*cos(angle),angle+s*PI/2);
    const n=max(1,round((d-.446)/3.535));
    for(let j=0;j<n;j++)for(let u=0;u<layers;u++){
     const x=(j-(n-1)*.5)*d/n;
     if(wing&&s*wing[0]>w/2&&-s*x-d/2<wing[1]&&-s*x-d/2>wing[1]-wing[3])continue;
     insert((opening+j+u+1)%8,x,u*level+1.123,.026,min(1.136,d/n*.552),rearHeight);
    }
    if(form===2&&rise>1.77)insert(1,0,y+.24,.029,.682,.935);
   }
   // Some rear elevations are visible across the open park lawns and
   // parking courts. A secondary wing can cover part of the main back wall.
   const n=max(1,round(w/4.115));
   at(X-d*sin(angle),Z-d*cos(angle),angle+PI);
   for(let j=0;j<n;j++){
    const x=(j-(n-1)*.5)*w/n;
    if(wing&&wing[1]-wing[3]<-d+.087&&Math.abs(wing[0]+x)<wing[2]*.5+.603)continue;
    for(let u=0;u<layers;u++)insert((opening+u+j+4)%8,x,u*level+1.017,.027,min(1.029,w/n*.518),rearHeight);
   }
  });
  // Let each concrete approach follow the terrain up to the first riser.
  if(walk>.37&&mode!==4){
   front();
   for(const [j,x] of doors.entries()){
    if(wing&&wing[1]>.161&&Math.abs(wing[0]-x)<wing[2]/2)continue;
    approach(e,id,walk,j,x,max(0,threshold-.064));
   }
  }
 }
 at();
 return insert;
}
