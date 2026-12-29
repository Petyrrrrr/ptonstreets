// Attached garden apartments between Ewing, Franklin and North Harrison.
// Geometry follows four mapped building rings, with individual roof hips
// split at their setbacks. Front doors correspond to mapped entrances or
// address points where visible. The courtyards use simpler inferred bays.
const {PI,cos,sin,max,min,round}=Math;
const brick=0xf5ccb1,trim=0xefeadd,leaf=0x224b3c,stone=0xc8bfb1,iron=0x292e2d,roof=0x515254;
const F=PI,H=PI/2,W=-PI/2;

// The origin and the angle give a local grid parallel to the long house
// walls. Franklin cuts across the grid at a noticeable angle.
function frame(h,u,v,theta){
 const a=.1725+theta,c=cos(.1725),s=sin(.1725);
 const X=1125+u*c+v*s,Z=-602-u*s+v*c;
 const local=(x=0,z=0,t=0)=>h.at(X+x*cos(a)+z*sin(a),Z-x*sin(a)+z*cos(a),a+t);
 local();
 return local;
}

export function eastEwing(h,e,d,insert){
 // Local front center, facing, span, depth, eave, rise, doorway offsets
 // and count. The last flag selects the entrances on a raised lawn.
 const rows=[
  // OSM 496762373 wraps around a western court.
  [-15.894,-50.774,F,17.131,8.604,6.113,2.173,[[4.091,1],[-3.956,2]]],
  [-26.541,-26.038,W,34.116,8.516,6.039,1.974,[[-11.945,2],[-3.666,1],[4.329,2],[11.483,1]]],
  [-13.252,-5.602,0,10.43,9.715,6.171,2.244,[[0,2]]],
  [-2.863,-9.121,0,10.749,10.057,6.127,2.146,[[0,1]]],
  [10.423,-23.994,H,17.439,8.738,6.189,2.065,[[-4.234,1],[4.378,2]]],
  // OSM 496762374 steps twice along Franklin before turning parallel to Harrison.
  [8.279,-44.931,F,20.103,10.174,6.134,2.324,[[-4.948,2],[5.014,1]]],
  [23.441,-41.154,F,10.693,9.62,6.3,2.369,[[0,2]]],
  [37.13,-16.081,H,44.137,8.709,6.197,2.287,[[-13.692,2],[0,2],[13.711,2]]],
  // 496762375 and the short detached return 496762376.
  [-31.732,52.215,W,22.929,9.204,5.961,1.845,[[-5.122,2],[5.532,1]]],
  [-16.54,72.126,0,16.812,9.148,6.045,1.946,[[.063,2]],true],
  [-2.998,74.811,0,11.301,9.644,6.112,2.046,[[-.332,2]],true],
  [-15.392,41.152,F,10.365,10.667,6.082,2.188,[[0,1]]]
 ];
 for(const row of rows)buildRow(h,e,d,insert,...row);
 h.at();
 // A small deciduous tree occupies the open lawn beside the entrance.
 h.tree(1128.417,-522.151,5.356,.864);
 h.at();
 h.shadow(1128.417,.483,-522.151,3.666,3.453);
}

function lengthToWalk(u,v,dir,x){
 // Signed distance to the landward edge of the corresponding sidewalk.
 if(dir===F&&v<0)return v+56.17-.252*(u-x);
 if(dir===H&&u>30)return 51.57+.0437*(v-x)-u;
 if(dir===W)return u+37.26-.01*(v+x);
 if(dir===0&&v>65)return 84.998+.216*(u+x)-v;
 return 3.1;
}

function buildRow(h,e,d,insert,u,v,dir,w,depth,height,rise,doors,bank=false){
 const local=frame(h,u,v,dir);
 const {wall,box}=h;
 const dist=x=>lengthToWalk(u,v,dir,x);
 const soil=bank?.473:.124,threshold=soil+.548;
 e.mass(w,depth,height,brick,'redbrick');
 d.hip(0,0,w,depth,height,rise,roof);
 wall(0,.048,.033,w,.611,0xafa296,'concrete',w/2,.381);
 wall(0,height-.306,.046,w,.253,trim);
 if(bank)lawn(e,w,dist,soil,doors[0][0],u<-8?-1:1);
 const spacing=w/doors.length;
 for(const [j,[x,count]] of doors.entries()){
  portal(h,e,d,x,count,threshold,dist(x),soil,bank);
  const mid=(j-(doors.length-1)/2)*spacing;
  const span=min(3.376,spacing*.328);
  for(const s of [-1,1]){
   const p=mid+s*span;
   // Air conditioners sit immediately below many, but not all, pairs.
   const ac=bank||j%2===0||s<0;
   const double=spacing>9.614||Math.abs(x-p)>2.568;
   sash(h,insert,p,threshold+.582,1.576,double,ac,j);
   sash(h,insert,p,height-2.109,1.47,double,ac&&s<0,j+1);
  }
  sash(h,insert,x,height-2.112,1.481,false,false,j+2);
  if(spacing>12.12){
   for(const t of [-1,1]){
    const q=mid+t*5.476;
    sash(h,insert,q,threshold+.577,1.568,false,false,j);
    sash(h,insert,q,height-2.117,1.486,false,t>0,j+1);
   }
  }
 }
 // Return walls and parking-court facades have glazed openings and
 // service doors. Omit them on the ends buried in the adjoining wings.
 for(const s of [-1,1]){
  if((dir===H&&u>30&&s>0)||(dir===0&&bank&&s*(u+8)<0))continue;
  local(s*w/2,-depth/2,s*PI/2);
  for(const x0 of [-depth*.21,depth*.21]){
   insert(1,x0,1.245,.037,1.092,1.487);
   insert(2,x0,height-2.188,.041,1.096,1.412);
  }
 }
 local(0,-depth,PI);
 const n=max(3,round(w/2.937));
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5);
  if(i%4===1){
   insert(8,x,.442,.057,1.168,2.298);
   box(x,.057,.343,1.783,.377,.741,stone);
  }else insert(2,x,1.146,.057,1.356,1.629);
  insert(2,x,height-2.232,.057,1.243,1.602);
 }
}

function sash(h,insert,x,y,t,pair,ac,i){
 const n=pair?2:1,w=pair?.988:1.071;
 for(let j=0;j<n;j++)insert(i%2?1:2,x+(j-(n-1)/2)*w,y,.044,w+.025,t);
 h.box(x,y-.082,.099,n*w+.112,.086,.213,trim);
 if(ac){
  const p=x+(pair?.317:0);
  h.box(p,y-.552,.168,.86,.434,.39,0xc5c1b5);
  h.wall(p-.055,y-.491,.384,.652,.317,0x625f54);
  for(let j=0;j<4;j++)h.wall(p-.055,y-.457+j*.081,.399,.65,.026,0xb7b0a4);
 }
}

function portal(h,e,d,x,n,y,gap,soil,bank){
 const {wall,box,pole}=h,w=n===2?2.333:1.244;
 box(x,y,.071,w+.255,2.32,.188,trim);
 for(let j=0;j<n;j++){
  const u=x+(j-(n-1)/2)*w/n;
  wall(u,y+.027,.188,w/n-.064,2.203,leaf);
  // Brass kickplate at door base for close-up entry legibility.
  wall(u,y+.045,.206,w/n-.12,.14,0xc2a86b);
  for(const p of [-1,1])for(const [dy,t] of [[.112,.685],[.916,.438]]){
   wall(u+p*.219,y+dy,.214,.334,t,0x19362c);
   wall(u+p*.219,y+dy+.038,.224,.293,t-.086,leaf);
  }
  wall(u,y+1.447,.232,.775,.577,0x65777a,'lite');
  wall(u,y+1.446,.251,.034,.574,leaf);
  wall(u,y+1.715,.251,.784,.04,leaf);
  box(u+(j?-.399:.399),y+.953,.244,.075,.126,.086,0xab9468);
 }
 // Coach lantern flanking each brick apartment entrance surround.
 e.light(x+(n===2?w/2+.36:w/2+.32),y+1.96,.12,iron);
 box(x,y+2.252,.123,w+.469,.176,.323,trim);
 if(n===2){
  d.pediment(x,y+2.462,.259,w+.628,.627,trim,0xd4cec1);
 }else{
  // White half-round hood, with an open underside.
  for(let j=0;j<9;j++){
   const p=(j,z)=>[x+.933*cos(PI*j/9),y+2.443+.585*sin(PI*j/9),z];
   e.face(p(j,.064),p(j+1,.064),p(j+1,1.176),p(j,1.176),trim);
   e.face(p(j,1.178),p(j+1,1.178),[x,y+2.442,1.178],[x,y+2.442,1.178],trim);
  }
 }
 const span=w+.545;
 box(x,.068,.523,span,y-.068,1.046,stone);
 for(let j=0;j<3;j++)box(x,.071,1.169+j*.285,span-.108,y-.071-(j+1)*(y-soil)/3.72,.292,stone);
 for(const s of [-1,1]){
  const x0=x+s*(span/2-.137);
  for(const z of [.224,.907,1.759]){
   pole(x0,z>1?soil+.091:y-.021,z,.033,.913,iron,.033,5);
  }
  box(x0,y+.824,.56,.054,.054,.81,iron);
  e.face([x0,y+.842,.886],[x0,soil+.937,1.795],[x0,soil+1.004,1.795],[x0,y+.902,.886],iron);
 }
 const half=n===2?.966:.815,end=bank?gap-1.515:gap+.043;
 const p=soil+.013;
 e.face([x-half,p,1.692],[x+half,p,1.692],[x+half,p,end],[x-half,p,end],0xefe5d1,'concrete',1,(end-1.692)/1.954);
 if(bank){
  // Two low steps at the outside of the bank before reaching the walk.
  box(x,.079,end+.142,2*half,.397,.313,stone);
  box(x,.081,end+.45,2*half,.224,.319,stone);
  e.face([x-half,.14,end+.57],[x+half,.14,end+.57],[x+half,.14,gap+.051],[x-half,.14,gap+.051],0xe5daca,'concrete');
  for(const s of [-1,1]){
   const px=x+s*(half-.078);
   pole(px,.458,end-.198,.029,.876,iron,.028,5);
   pole(px,.124,end+.786,.029,.881,iron,.029,5);
   e.face([px,1.312,end-.213],[px,.962,end+.803],[px,1.019,end+.803],[px,1.367,end-.213],iron);
  }
 }
}

function lawn(e,w,dist,soil,door,outer){
 // Match the ground texture across the two frontages and the toe of
 // each bank. Subdivide to follow the same neighbourhood grade.
 const left=door-.951,right=door+.951;
 function point(x,low){
  return [x,low?.013:soil,dist(x)-(low?.473:1.604)];
 }
 const limit=w/2;
 e.face([-limit,soil,-.032],[limit,soil,-.032],point(limit,false),point(-limit,false),0xffffff,'grass');
 for(const [x0,x1] of [[-limit,left],[right,limit]]){
  e.face(point(x0,false),point(x1,false),point(x1,true),point(x0,true),0xffffff,'grass');
 }
 // Leave the stair opening clear of the diagonal grade of the bank.
 const z=dist(door)-1.565;
 for(const x of [left,right]){
  const lo=point(x,false),hi=point(x,true);
  e.face([x,.029,z],[x,.027,hi[2]],hi,lo,0x958c79);
 }
 for(const s of [-1,1]){
  // Roll the two outside ends down to the lawn under the trees. A
  // vertical cut would be visible from the houses on the next lots.
  const a=s*limit,b=a+(s===outer?s*1.157:0);
  const end=dist(a)-1.604;
  e.face([b,-.082,0],[b,-.082,end],[a,soil,end],[a,soil,0],0xffffff,'grass');
  e.face([b,-.082,end],point(a,true),point(a,false),point(a,false),0xffffff,'grass');
 }
}
