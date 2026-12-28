// Entry planes for the unsurveyed building stock. The frontage bay and
// space available for the stoop come from tools/survey/entries.py.
// All heights here are metres above the local, continuous ground surface.
import {hawthorneBank} from './hawthorne.js';
const {min,max,hypot,ceil,floor,round,cos,sin,PI}=Math;

export function entrance({entry,plan,front,roof,id},grade){
 if(!entry)return {site:grade(roof[3],roof[4])};
 const [n,depth,width,center,x1,z1]=entry;
 const ring=plan[0],i=front[0];
 const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length];
 const l=hypot(c-a,d-b),dx=(c-a)/l,dz=(d-b)/l;
 const u=(floor((n-1)/2)-(n-1)/2)*l/n;
 const x=(a+c)/2-u*dx,z=(b+d)/2-u*dz;
 const porch=depth>1,hawthorne=id===496762400;
 const floorY=hawthorne?.864:porch?.552:.193;
 const approach=porch?(hawthorne?1.153:.664):0;
 // Use both ends of the porch, including the lowest step. A building's
 // roof and wall tops remain level, even when its back yard slopes away.
 const surface=r=>grade(x+dz*r,z-dx*r);
 const toe=depth+approach;
 // At 254 Hawthorne there is a second flight below a raised lawn.
 const foot=surface(toe)+(hawthorne?1.111:0);
 const site=max(surface(0),surface(depth)-.034,surface(toe)-.083)+(hawthorne?1.111:0);
 const deck=floorY-.02;
 const rise=site+deck-foot-.031;
 const steps=porch?min(7,max(2,round(rise/.176))):1;
 const step=rise/steps;
 return {site,x,z,dx,dz,u,n,depth,width,center,porch,floorY,deck,steps,step,toe,
  x1,z1,hawthorne,foot}
}

// A long quad can dip under a change in grade halfway to the street.
// Trace the lot in short slabs. Each end is sampled across its width.
function path(g,e,p,brick){
 const {grade,quad}=g,{u,x1,z1,toe}=e;
 if(x1===undefined)return;
 const [x,,z]=p(u,0,toe-.086),dx=x1-x,dz=z1-z;
 const length=hypot(dx,dz);
 if(length<.11)return;
 const n=ceil(length/.928),r=dz*.56/length,s=-dx*.56/length;
 const pt=(i,k,h)=>{
  const a=x+dx*i/n+r*k,b=z+dz*i/n+s*k;
  return [a,grade(a,b)+h,b]
 };
 const finish=brick?'masonry':'concrete',cap=brick?0xcba388:0xd5cfc5;
 const high=i=>.032+.109*(i/n)**4;
 for(let i=0;i<n;i++){
  const a=pt(i,1,high(i)),b=pt(i,-1,high(i)),c=pt(i+1,-1,high(i+1)),d=pt(i+1,1,high(i+1));
  quad(a,b,c,d,cap,finish,.583,length/n*.523,[.92,.92,1,1]);
  for(const [left,right,k] of [[a,d,1],[b,c,-1]]){
   quad(pt(i,k,-.128),pt(i+1,k,-.128),right,left,0x898376)
  }
 }
}

function clippedHedge(g,p,u,depth,width,height,tint,lift=0){
 const {grade,quad}=g;
 const [x,,z]=p(u,0,depth),base=grade(x,z)-.105+lift;
 const n=5;
 // Slightly overlapped sprays soften the silhouette of the clipped hedge.
 for(let j=0;j<n;j++){
  const a=PI*(j+.38)/n,dx=cos(a)*width*.61,dz=sin(a)*.727;
  const v=u+sin(2.4*j)*width*.137,b=depth+.178*cos(2.4*j);
  const q=(d,t)=>{
   const r=p(v+dx*d,0,b+dz*d);
   r[1]=base+(t?height*(1+.07*sin(j*3)):.01);
   return r
  };
  quad(q(-1,0),q(1,0),q(1,1),q(-1,1),tint,'leaves'+j%2,1,1,[.32,.32,.86,.86])
 }
}

// Recessed front doors, stairs and supports stay on one level. Extend
// each side of the foundation separately to follow the lawn below.
export function frontSteps(g,e,{p,beam,plane,doorHeight,casing,wallColor,roofColor,seed}){
 const {quad,grade}=g,{site,depth,deck,porch,u,width,center,step,steps,toe,hawthorne}=e;
 if(depth<=.064)return;
 const m=u+center,baseColor=hawthorne?0x707a73:0xa19a8e;
 const slab=(l,r,start,end,top,tint)=>{
  const pt=(a,d)=>{
   const q=p(a,0,d);
   q[1]=min(site+top-.094,grade(q[0],q[2])-.149);
   return q
  };
  const a=p(l,top,start),b=p(r,top,start),c=p(r,top,end),d=p(l,top,end);
  quad(pt(l,end),pt(r,end),c,d,baseColor,'concrete',(r-l)*.62,.61,[.52,.52,.94,.94]);
  quad(pt(l,start),pt(l,end),d,a,baseColor);
  quad(pt(r,start),pt(r,end),c,b,baseColor);
  quad(a,b,c,d,tint,'concrete',(r-l)*.612,(end-start)*.612)
 };
 slab(m-width/2,m+width/2,0,depth,deck,0xd1c6b3);
 if(hawthorne)hawthorneBank(g,e,p);
 else path(g,e,p,seed%7===1);
 if(!porch)return;
 const top=e.floorY+doorHeight+.148,balustrade=hawthorne||seed%4!==1;
 const ivory=0xf5f1e8,rail=seed%5===2&&!hawthorne?0x3e4743:ivory;
 const edge=hawthorne?.77:min(.841,width*.263),tread=(toe-depth)/(steps-1);
 for(let i=1;i<steps;i++){
  const from=depth+(i-1)*tread;
  const height=deck-i*step;
  slab(u-edge,u+edge,from,from+tread,height,hawthorne?0x627c70:0xc3b9aa);
  plane(u,height-.051,from+tread+.009,edge*2,.043,hawthorne?0x4f5e54:0xddd5c6)
 }
 // The small posts flanking the stairs are kept outside a clear entry.
 const ends=[m-width/2+.147,m+width/2-.147];
 const posts=max(2,ceil(width/3.28)+1);
 for(let k=0;k<posts;k++){
  const t=m+(width-.294)*(k/(posts-1)-.5);
  if(Math.abs(t-u)<.988&&k&&k<posts-1)continue;
  beam(t,deck,depth-.219,.136,top-deck,.139,casing);
  beam(t,deck,depth-.263,.218,.214,.217,ivory);
  beam(t,top-.193,depth-.247,.202,.142,.202,casing)
  if(hawthorne)beam(t+.229*Math.sign(t),deck,depth-.214,.116,top-deck,.137,ivory)
 }
 beam(m,top-.107,0,width+.149,.211,depth+.117,casing);
 plane(m,top+.084,depth+.123,width+.18,.053,roofColor);
 for(const s of [-1,1]){
  const a=m+s*(width+.2)/2;
  quad(p(a,top,depth+.14),p(a,top+(hawthorne?.198:.58),0),p(a,top,0),p(a,top,0),wallColor);
  const side=ends[s===1?1:0],gap=u+s*(edge+.055),span=Math.abs(side-gap);
  if(span<.4)continue;
  if(balustrade){
   const t=(side+gap)/2;
   beam(gap,deck,depth-.179,.092,.922,.102,rail);
   for(const y of [.139,.823])beam(t,deck+y,depth-.173,span,.068,.079,rail);
   const count=ceil(span/.159);
   for(let i=1;i<count;i++)
    plane(gap+(side-gap)*i/count,deck+.18,depth-.119,.038,.667,rail)
  }
  if(span>1.03&&e.x1!==undefined&&(hawthorne||seed%6!==4)){
   const count=max(1,round(span/1.07)),w=(span-.059)/count;
   for(let k=0;k<count;k++)clippedHedge(g,p,gap+s*w*(k+.5),depth+.299,w,
    (hawthorne?1.386:.761+(seed%7)*.111)+.082*sin(seed+4*k),seed%2?0x919d71:0x81986a,
    hawthorne?1.1:0)
  }
 }
 const ridge=hawthorne?.207:.60;
 quad(p(m-width/2-.114,top+.105,depth+.151),p(m+width/2+.114,top+.105,depth+.151),
      p(m+width/2+.114,top+ridge,0),p(m-width/2-.114,top+ridge,0),roofColor,'slates',width/4.5,.45)
}
