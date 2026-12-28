// Scenery behind the curbs, derived from mapped service/footways,
// off-street parking, parks and playing fields. It streams with the
// adjacent houses and contributes no navigable surface.
import * as T from '../streets/three.js';

const {cos,sin,hypot,max,min,PI,round,ceil,floor}=Math;
const white=0xe7e6d6,metal=0x5e6765;
const pigments=[
 0x344754,0xbbc1c2,0xd9d9d2,0x788389,0x3c3f43,0x516576,0x161d21,
 0xb9b6a5,0x982d2a,0x716f6d,0xd1d5d2,0x8e9198,0x25343d,0xdee0dc
];

// Material, level (m), texture period (m), tint. No overlay appears
// higher than the curb or masks a hand-built narrow walk.
const surfaces={
 lot:['asphalt',.017,11.4,0xb1adaa],drive:['asphalt',.017,10,0xccc9c1],
 pool:['base',.004,1,0x6dadaf],pad:['concrete',.016,2.1,0xd3cabc],
 water:['base',-.049,1,0x57777a],court:['asphalt',.013,12,0x789ba0],
 tennis:['concrete',.015,3.6,0x5f8875],sand:['concrete',.008,2.7,0xd6bd8d],
 turf:['grass',.005,9,0xb4c99c],field:['grass',.005,8,0xc6cb99],
 pavers:['masonry',.019,2.1,0xcba999],path:['concrete',.019,1.82,0xe1d9cb],
 trail:['asphalt',.018,8,0xc2c0bb],dust:['concrete',.016,1.9,0xbdab91],
 park:['grass',-.041,9.3,0xe4ebcb],wood:['grass',-.053,7.6,0xabb58f]
};
export function indexGround(data,home){
 if(!data)return;
 function add(x,z,kind,part){
  const tile=home(x,z);
  (tile.land??={plots:[],bays:[],courts:[],fences:[],background:[]})[kind].push(part)
 }
 for(const [key,polys] of Object.entries(data.patches)){
  for(const poly of polys){
   const [x,z]=poly[0][0];
   add(x,z,'plots',[key,poly])
  }
 }
 for(const bay of data.bays)add(bay[0],bay[1],'bays',bay);
 for(const court of data.courts)add(court[1],court[2],'courts',court);
 for(const [kind,pts] of data.fences)for(let i=1;i<pts.length;i++){
  const [x,z]=pts[i-1],[u,v]=pts[i];
  add((x+u)/2,(z+v)/2,'fences',[kind,x,z,u,v])
 }
 // A low-detail treeline outside the survey limit softens the horizon.
 // Keep it separate from the measured canopy and from map symbols.
 for(let i=1;i<data.rim.length;i++){
  const [x,z]=data.rim[i-1],[u,v]=data.rim[i],len=hypot(u-x,v-z);
  const n=ceil(len/8.4);
  for(let j=0;j<n;j++){
   const dx=(u-x)/len,dz=(v-z)/len,s=sin(i+4.1*j)*3.2+13;
   const a=x+(u-x)*j/n-dz*s,b=z+(v-z)*j/n+dx*s;
   add(a,b,'background',[a,b,dx,dz])
  }
 }
}

function treeline(g,[x,z,dx,dz]){
 const base=g.grade(x,z),a=sin(x+.56*z)*2.3;
 for(let i=0;i<4;i++){
  const r=7+3.1*cos(i*4.7+a),t=i*.631+a;
  const u=dx*cos(t)-dz*sin(t),v=dz*cos(t)+dx*sin(t);
  const h=i===0?3:8.3+2.31*sin(3*a+i),w=i===0?10:8.67;
  const p=(s,k)=>[x+s*u*w,base+h+(k?1:-1)*r,z+s*v*w];
  g.quad(p(-1,0),p(1,0),p(1,1),p(-1,1),i%2?0xafb185:0xabb993,
   'leaves'+i,1,1,[.37,.37,.83,.83])
 }
}

function ground(g,type,poly){
 const [key,y,s,tint]=surfaces[type];
 const [outer,...holes]=poly.map(r=>r.map(([x,z])=>new T.Vector2(x,z)));
 const triangles=T.ShapeUtils.triangulateShape(outer,holes);
 const points=[outer,...holes].flat(),uv=[];
 const vertices=points.map(({x,y:z})=>{
  uv.push(x/s,-z/s);
  return [x,y+g.grade(x,z),z]
 });
 g.draw(key,vertices,uv,tint,1,triangles)
}

function vertical(g,x,z,y,h,r,color){
 const base=y+g.grade(x,z);
 const p=(a,t)=>[x+r*cos(a),base+t,z+r*sin(a)];
 for(let i=0;i<4;i++){
  const a=i*PI/2,b=a+PI/2;
  g.quad(p(a,0),p(b,0),p(b,h),p(a,h),color)
 }
}

function enclosure(g,wall,x,z,u,v,near,height){
 const dx=u-x,dz=v-z,len=hypot(dx,dz);
 if(len<.05)return;
 const posts=ceil(len/(near?2.69:6));
 for(let i=0;i<posts;i++){
  const point=(j,y)=>{
   const a=x+dx*j/posts,b=z+dz*j/posts;
   return [a,g.grade(a,b)+y,b]
  };
  const a=point(i,0),b=point(i+1,0);
  if(near&&!wall)vertical(g,a[0],a[2],0,height+.033,.042,0x34433e);
  g.quad(a,b,point(i+1,height),point(i,height),wall?0xb9aca1:0x707976,
         wall?'brickwork':'chain mesh',len/posts/1.53,height/1.53)
 }
}

// Distant parking remains inexpensive. A shared paint layer holds bodies,
// windshields and tires without issuing a draw call for every parking bay.
function traffic(g,[x,z,angle,gap,side],near){
 const c=cos(angle),s=sin(angle);
 const pin=(a,b)=>[x+c*a-s*b,z+s*a+c*b];
 const hash=(u,v)=>{const n=sin(u*37.117+v*18.771)*74471.87;return n-floor(n)};
 if(near&&gap)for(const u of [-gap*.48,gap*.48]){
  const a=pin(u,-2.44),b=pin(u,2.44);
  g.strip(...a,...b,.062,.032,white)
 }
 if(hash(x,z)>(gap?.563:.315))return;
 const body=pigments[floor(hash(z+6,x)*pigments.length)];
 const dark=0x1d2428,glass=0x33434e;
 const heading=hash(x+41,z)<.28?side:-side;
 const tall=hash(x+96,z)>.57;
 const w=.831+hash(z,x)*.1,l=1.94+hash(z-2,x)*.269;
 const belt=tall?1.04:.888,top=tall?1.764:1.456;
 const p=(a,y,b)=>{
  const [u,v]=pin(a*heading,b*heading);
  return [u,g.grade(u,v)+y,v]
 };
 const face=g.quad;
 const band=(u,h,d,r,k,b,col)=>face(p(-u,h,d),p(u,h,d),p(r,k,b),p(-r,k,b),col);
 const tail=tall?-l+.28:-l+.974,back=tall?-l+.087:-l+.424;
 const fore=l-.886,roof=fore-.716,t=.803*w;
 for(const side of [-1,1]){
  const a=w*side,b=t*side;
  face(p(a,.247,-l),p(a,.247,l),p(a,belt,l),p(a,belt,-l),body,'base',1,1,[.54,.54,1,1]);
  face(p(a,belt,back),p(a,belt,fore),p(b,top,roof),p(b,top,tail),glass);
  const d=side*l;
  band(w,.245,d,w,belt,d,body);
  band(w,belt,d,w,belt,side<0?back:fore,body);
  if(!near)continue;
  face(p(a*1.004,belt,-.173),p(a*1.004,belt,-.084),
    p(b*1.005,top,-.084),p(b*1.005,top,-.173),dark);
  for(const dir of [-1,1]){
   const lamp=side>0?0xe0e2d8:0x9f3029;
   face(p(dir*w*.556,belt-.228,d*1.005),p(dir*w*.918,belt-.228,d*1.005),
     p(dir*w*.918,belt-.073,d*1.005),p(dir*w*.556,belt-.073,d*1.005),lamp);
   const v=(j,r,off)=>p(a*off,.331+r*sin(j*PI/4),dir*l*.636+r*cos(j*PI/4));
   for(let j=0;j<8;j++){
    face(v(j,.314,1.02),v(j+1,.314,1.02),v(j+1,.314,.809),v(j,.314,.809),dark);
    face(v(j,.314,1.02),v(j+1,.314,1.02),v(j+1,.16,1.023),v(j,.16,1.023),dark)
   }
   face(v(1,.195,1.024),v(3,.195,1.024),v(5,.195,1.024),v(7,.195,1.024),0x838684)
  }
 }
 band(w,belt,back,t,top,tail,glass);
 band(w,belt,fore,t,top,roof,glass);
 band(t,top,tail,t,top,roof,body);
 face(p(-1.417,.035,2.83),p(1.417,.035,2.83),p(1.417,.035,-2.83),p(-1.417,.035,-2.83),0xffffff,'shade')
}

// Decorative side drives are fitted between the mapped street margin
// and house walls. Reuse the car mesh, without parking lot stripes.
export function sideDrive(g,[plots,[x,z,u,v]],near){
 for(const rings of plots)ground(g,'drive',rings);
 if(near){
  const dx=u-x,dz=v-z,len=hypot(dx,dz),t=1-min(.5,3.5/len);
  traffic(g,[x+dx*t,z+dz*t,Math.atan2(-dx,dz),0,1],true)
 }
}

function field(g,[sport,x,z,t,a,b],near){
 const c=cos(t),s=sin(t);
 const xy=(u,v)=>[x+u*c-v*s,z+u*s+v*c];
 const line=(u,v,k,m,w=.107,color=white)=>{
  const length=hypot(u-k,v-m),n=ceil(length/4);
  let last=xy(u,v);
  for(let i=1;i<=n;i++){
   const next=xy(u+(k-u)*i/n,v+(m-v)*i/n);
   g.strip(...last,...next,w,.041,color);last=next
  }
 };
 const stamp=(u,y,v)=>{
  const [m,n]=xy(u,v);
  return [m,y+g.grade(m,n),n]
 };
 const circle=(u,v,r,color=white)=>{
  for(let i=0;i<24;i++){
   const p=j=>[u+r*cos(j*PI/12),v+r*sin(j*PI/12)];
   line(...p(i),...p(i+1),.11,color)
  }
 };
 if(sport==='baseball'){
  // The footprint gives the edge of this field but not its orientation
  // relative to home plate. Keep the grass, without inventing a diamond.
  return
 }
 const tennis=sport==='tennis',basket=sport==='basketball';
 const length=tennis?min(11.887,a-.3):a-.53,width=tennis?min(5.487,b-.3):b-.53;
 for(const d of [-1,1]){
  line(d*length,-width,d*length,width);
  line(-length,d*width,length,d*width);
  if(tennis){
   line(-length,d*width*.75,length,d*width*.75);
   line(d*length*.54,-width*.75,d*length*.54,width*.75);
   vertical(g,...xy(0,d*(width+.402)),0,1.08,.046,metal)
  }else if(basket){
   const u=d*(length-1.11);
   circle(d*(length-5.34),0,1.736);
   for(const w of [-1.838,1.838])line(d*length,w,d*(length-5.34),w);
   line(d*(length-5.34),-1.84,d*(length-5.34),1.84);
   vertical(g,...xy(d*(length+.381),0),0,3.473,.084,metal);
   g.quad(stamp(u,2.886,-.922),stamp(u,2.886,.922),stamp(u,4.038,.922),stamp(u,4.038,-.922),white);
   if(near)g.quad(stamp(u,3.05,-.23),stamp(u,3.05,.23),stamp(u-d*.479,3.05,.23),stamp(u-d*.479,3.05,-.23),0xa35a35)
  }else if(sport==='soccer'){
   const r=min(width*.68,16),off=length*.66;
   for(const w of [-r,r])line(d*length,w,d*off,w);
   line(d*off,-r,d*off,r);
   for(const v of [-3.66,3.66])vertical(g,...xy(d*length,v),0,2.45,.064,white);
   g.quad(stamp(d*length,2.34,-3.66),stamp(d*length,2.34,3.66),
     stamp(d*length,2.46,3.66),stamp(d*length,2.46,-3.66),white)
  }
 }
 if(tennis){
  line(-length*.54,0,length*.54,0);
  enclosure(g,false,...xy(0,-width-.4),...xy(0,width+.4),false,.985);
  g.quad(stamp(0,.937,-width-.4),stamp(0,.937,width+.4),stamp(0,1.023,width+.4),stamp(0,1.023,-width-.4),white)
 }else{
  line(0,-width,0,width);
  if(sport==='american_football'){
   for(let i=-11;i<=11;i++)if(i)line(i*length/12,-width,i*length/12,width)
  }else circle(0,0,basket?1.723:min(9.15,width*.35))
 }
}

export function landscape(g,data,near){
 if(!data)return;
 for(const row of data.background)treeline(g,row);
 for(const [type,rings] of data.plots)ground(g,type,rings);
 for(const row of data.bays)traffic(g,row,near);
 for(const row of data.courts)field(g,row,near);
 for(const [kind,x,z,u,v] of data.fences)enclosure(g,kind==='wall',x,z,u,v,near,kind==='wall'?1.065:1.612)
}
