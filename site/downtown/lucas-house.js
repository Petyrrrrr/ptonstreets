// Mount Lucas Road, west side. June 2026 views in lucas-x-08. The
// six-point OSM ring fixes the small garage setback. Heights, window
// spacing, planting and driveway width are estimates from the two rays.
import {envelope} from './roof.js';
import {entrance,frontSteps} from './entrances.js';
import {frontGarden} from './gardens.js';

const ivory=0xfff7e7,trim=0xfffcf3,steel=0x272c30,slate=0x505359;
const {hypot,min}=Math;

// Only this inferred tree in the front garden crosses the sightline to
// the single sash. The four pines stand nearer the road, south of it.
export function lucasTree([x,z]){
 return x!==696.5||z!==-2109.5
}

export function lucasHouse(g,row,near){
 if(row.id===631606250)return signalHouse(g,row,near);
 const {draw,quad,grade}=g;
 const {plan,roof}=row,[ring]=plan;
 const {site}=entrance(row,grade);
 // Local u increases north from the south corner, d faces the street.
 const [x,z]=ring[4],[a,b]=ring[3],length=hypot(a-x,b-z);
 const c=(a-x)/length,s=(b-z)/length;
 const uv=([X,Z])=>[(X-x)*c+(Z-z)*s,(Z-z)*c-(X-x)*s];
 const p=(u,y,d)=>[x+c*u-s*d,site+y,z+s*u+c*d];
 function face(u,v,y,h,d,color,light=1){
  quad(p(u,y,d),p(v,y,d),p(v,y+h,d),p(u,y+h,d),color,'base',1,1,light)
 }
 function block(u,v,y,h,d,e,color){
  face(u,v,y,h,e,color);
  face(v,u,y,h,d,color);
  for(const [i,l,r] of [[u,d,e],[v,e,d]])
   quad(p(i,y,l),p(i,y,r),p(i,y+h,r),p(i,y+h,l),color);
  quad(p(u,y+h,e),p(v,y+h,e),p(v,y+h,d),p(u,y+h,d),color)
 }
 function cap(points){
  const tex=points.flatMap(([X,,Z])=>{
   const [u,d]=uv([X,Z]);
   return [u/4.56,d/3.65]
  });
  draw('slates',points.map(([X,y,Z])=>[X,site+y,Z]),tex,slate)
 }
 const wall=(left,right,lo,hi,top,shade=1)=>{
  const [u,d]=left,[v,e]=right,w=hypot(u-v,d-e)/1.74;
  draw('siding',[p(u,lo,d),p(v,lo,e),p(v,top,e),p(u,hi,d)],
   [0,lo/1.56,w,lo/1.56,w,top/1.56,0,hi/1.56],ivory,shade)
 };
 // Continue one low ridge across the garage. Only a short porch is
 // recessed under the front eave, within the original roof footprint.
 const eave=2.91,rise=1.99;
 envelope(plan,[eave,rise,'gable',...roof.slice(3)],cap,(A,B,h,k)=>{
  const [u,d]=uv(A),[v,e]=uv(B);
  const front=min(d,e)>-.53;
  const bottom=min(-.22,grade(...A)-site-.18,grade(...B)-site-.18);
  wall([v,e],[u,d],front?2.41:bottom,k,h,front?1:[.62,.62,1,1]);
  // Omit the short inner edge of the garage return from the gutter.
  if(front&&Math.abs(v-u)<.02)return;
  const w=hypot(u-v,d-e),r=front?u:u+.216*(e-d)/w,t=front?v:v+.216*(e-d)/w;
  const f=front?.287:d-.216*(v-u)/w,j=front?.287:e-.216*(v-u)/w;
  const H=front?2.804:h,K=front?2.804:k;
  const q=(a,y,b)=>{const [X,,Z]=p(a,y,b);return [X,y,Z]};
  cap([q(t,K,j),q(r,H,f),q(u,h,d),q(v,k,e)]);
  quad(p(t,K-.14,j),p(r,H-.14,f),p(r,H,f),p(t,K,j),trim);
  quad(p(t,K-.14,j),p(v,k-.14,e),p(u,h-.14,d),p(r,H-.14,f),0xaaa697)
 });
 const [end,garage]=uv(ring[1]),porchL=10.847,porchR=12.924;
 wall([0,0],[porchL,0],-.24,2.41,2.41);
 wall([porchR,garage],[end,garage],-.24,2.41,2.41);
 face(0,porchL,-.235,.535,.012,0xb4b0a5);
 face(porchR,end,-.235,.535,garage+.012,0xb4b0a5);
 for(const [u,d] of [[0,0],[porchL-.132,0],[porchR,garage],[end-.13,garage]])
  face(u,u+.13,.272,2.435,d+.023,trim);
 // A narrow sash and a broad fixed pane between two smaller lights.
 function window(u,width,base,triple){
  const l=u-width/2,r=u+width/2,h=2.42-base;
  const glass=(a,b)=>face(a,b,base+.087,h-.174,.058,0x535f65,[.32,.32,1,1]);
  const sash=(a,b)=>{
   glass(a,b);
   face(a,b,base+h*.46,.06,.07,trim)
  };
  face(l,r,base,h,.043,trim);
  if(triple){
   sash(l+.087,l+.79);sash(r-.79,r-.087);
   glass(l+.872,r-.872)
  }else sash(l+.087,r-.087);
  for(const a of [l-.411,r+.019]){
   face(a,a+.39,base,h,.075,steel);
   if(near)for(let i=1;i<12;i++)face(a+.044,a+.346,base+i*h/12,.024,.081,0x39403e)
  }
  if(near)block(l-.047,r+.047,base-.067,.071,.004,.14,trim)
 }
 window(1.69,1.172,.928,false);
 window(6.84,3.418,.824,true);
 // Pale chimney and slightly wider coping just to the right of centre.
 block(7.52,8.194,4.09,1.377,-4.52,-3.83,0xe4dfce);
 block(7.457,8.258,5.46,.118,-4.58,-3.77,0xc6c4b8);

 // The small porch straddles the step in the mapped frontage. Keep
 // the dark door behind the posts and the garage on the recessed plane.
 wall([porchL,-1.08],[porchR,-1.08],.1,2.43,2.43,.52);
 wall([porchL,0],[porchL,-1.08],.1,2.43,2.43,.73);
 wall([porchR,-1.08],[porchR,garage],.1,2.43,2.43,.65);
 face(11.342,12.496,.279,2.124,-1.055,0xe4dccc);
 face(11.425,12.414,.293,2.012,-1.038,0x263233);
 if(near)face(12.268,12.345,1.187,.078,-1.02,0xd4bc84);
 block(10.735,13.054,-.176,.468,-1.091,1.103,0xc3bcb2);
 block(11.062,12.916,-.135,.315,1.101,1.456,0xcac6bb);
 for(const u of [10.844,12.824])block(u,u+.142,.291,2.149,.774,.922,trim);
 const left=10.573,right=13.214;
 cap([[left,2.58,1.21],[right,2.58,1.21],[right,2.834,.242],[left,2.834,.242]]
  .map(([u,y,d])=>{const [X,,Z]=p(u,y,d);return [X,y,Z]}));
 face(left,right,2.419,.162,1.21,trim);
 for(const u of [left,right])quad(p(u,2.419,1.21),p(u,2.419,.242),p(u,2.834,.242),p(u,2.58,1.21),trim);
 quad(p(left,2.419,1.21),p(left,2.419,-1.08),p(right,2.419,-1.08),p(right,2.419,1.21),0xaaa394);
 face(13.024,15.844,.169,2.243,garage+.026,trim);
 face(13.112,15.757,.169,2.164,garage+.041,0xdcd9ca);
 if(near)for(let i=0;i<4;i++){
  face(13.12,15.751,.173+i*.538,.026,garage+.052,0xa39f92);
  for(let j=0;j<4;j++){
   const u=13.234+j*.638;
   face(u,u+.507,.273+i*.538,.354,garage+.056,0xbeb9aa);
   face(u+.014,u+.495,.285+i*.538,.318,garage+.059,0xe5e1d3)
  }
 }
 driveway(g,p,site);
 if(near){
  const plants=[];
  for(const [u,r,h] of [[.5,.49,.82],[1.5,.59,.624],[2.42,.59,.671],[3.37,.58,.794],
    [5.55,.62,.694],[6.614,.59,.61],[7.73,.56,.7],[8.69,.47,.758],[9.751,.458,.879]]){
   const [X,,Z]=p(u,0,.763);
   plants.push([X,Z,r,h,0])
  }
  frontGarden(g,plants,near,row.id)
 }
}

// Keep the private asphalt inside the lot, with one low step and a
// short return to the porch. Sample across both edges as the yard falls.
function driveway({grade,quad,draw},p,site){
 const at=(t,k)=>{
  const u=(1-t)*(12.858+3.132*k)+t*(12.708+3.19*k);
  const d=-.453+t*(18.063+.032*k);
  const [x,,z]=p(u,0,d),base=grade(x,z);
  const high=base+.034+.107*t**18;
  const y=high+(site+.178-high)*Math.max(0,1-t*11);
  return [x,y,z]
 };
 const low=([x,,z])=>[x,grade(x,z)-.145,z];
 const uv=([x,,z])=>[x/8,-z/8];
 for(let i=0;i<24;i++){
  const a=at(i/24,0),b=at(i/24,1),c=at((i+1)/24,1),d=at((i+1)/24,0);
  const top=[d,c,b,a];
  // Continue the same texture coordinates through each grade strip.
  draw('asphalt',top,top.flatMap(uv),0xb6b5b1);
  for(const [u,v] of [[d,a],[b,c]])quad(low(u),low(v),v,u,0x676863)
 }
 const edge=(u,d)=>{
  const [x,,z]=p(u,0,d);
  return [x,grade(x,z)+.049,z]
 };
 quad(edge(11.147,2.44),edge(12.895,2.44),edge(12.895,1.45),edge(11.147,1.45),0xd4cfc4,'concrete');
}

// From 301 Mount Lucas, June 2026. The mapped T has its long side against the
// street. The north end of the narrow wing is a gable, not the long wall.
// Keep the original garden behind it and the existing drive along the road.
function signalHouse(g,row,near){
 const {quad,grade,draw}=g,ring=row.plan[0];
 const entry=entrance(row,grade),{site}=entry;
 const eave=2.88,peak=4.227,clad=0x664737,brown=0x7e6756;
 const point=([x,z],y)=>[x,site+y,z];
 const mid=([x,z],[u,v])=>[(x+u)/2,(z+v)/2];
 const length=([x,z],[u,v])=>hypot(x-u,z-v);
 // Rotate the siding texture a quarter turn. Match the vertical courses
 // through the gable instead of pinching them at the top.
 function boards(A,B,h,k){
  const l=length(A,B)/1.89,lo=min(-.21,grade(...A)-site-.14,grade(...B)-site-.14);
  draw('siding',[point(B,lo),point(A,lo),point(A,h),point(B,k)],
   [lo,0,lo,l,h,l,k,0],clad,[.59,.59,1,1])
 }
 for(const [i,A] of ring.entries()){
  const B=ring[(i+1)%ring.length];
  if(i===0||i===3||i===5){
   boards(A,mid(A,B),eave,peak);
   boards(mid(A,B),B,peak,eave)
  }else boards(A,B,eave,eave)
 }
 // Each end is an ordered pair across a gable. The long roof ends at
 // the ridge of the cross wing. No wall crosses the inside of the plan.
 function roof(A,B,C,D){
  const first=mid(A,B),last=mid(C,D);
  const l=length(first,last),dx=(last[0]-first[0])/l,dz=(last[1]-first[1])/l;
  const corner=([x,z],extra)=>[x+dx*extra,z+dz*extra];
  const side=(P,M,t)=>{
   const f=.262/length(P,M);
   return corner([P[0]+f*(P[0]-M[0]),P[1]+f*(P[1]-M[1])],t)
  };
  const U=corner(first,-.235),V=corner(last,.235);
  for(const [start,end] of [[A,C],[B,D]]){
   const a=side(start,first,-.235),b=side(end,last,.235);
   const y=eave-(peak-eave)*.262/length(start,first);
   let q=[point(a,y),point(b,y),point(V,peak),point(U,peak)];
   const [p,r,s]=q;
   if((r[2]-p[2])*(s[0]-p[0])<(r[0]-p[0])*(s[2]-p[2]))q=q.reverse();
   draw('slates',q,q.flatMap(([x,,z])=>[(x*dx+z*dz)/4.8,(z*dx-x*dz)/3.88]),brown);
   quad(point(a,y-.131),point(b,y-.131),point(b,y),point(a,y),0x4a3428);
   quad(point(a,y-.131),point(start,eave-.101),point(end,eave-.101),point(b,y-.131),0x4b372b);
   for(const [P,Q] of [[a,U],[b,V]]){
    quad(point(P,y-.115),point(Q,peak-.115),point(Q,peak),point(P,y),0x4c372c)
   }
  }
 }
 const extend=([x,z])=>[x+(ring[5][0]-ring[6][0])/2,z+(ring[5][1]-ring[6][1])/2];
 roof(ring[0],ring[1],extend(ring[7]),extend(ring[2]));
 roof(ring[6],ring[5],ring[3],ring[4]);
 for(const i of [0,3,6,7]){
  const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length],w=hypot(u-x,v-z);
  const c=(u-x)/w,s=(v-z)/w;
  const p=(a,y,d)=>[x+c*a+s*d,site+y,z+s*a-c*d];
  function panel(a,y,d,width,height,color){
   const l=a-width/2,r=a+width/2;
   quad(p(r,y,d),p(l,y,d),p(l,y+height,d),p(r,y+height,d),color)
  }
  function sash(a,y,width,h,double=false){
   panel(a,y,.047,width,h,trim);
   const inset=width-.176;
   panel(a,y+.084,.061,inset,h-.167,0x374548);
   if(double)panel(a,y+.058,.074,.093,h-.109,trim);
   panel(a,y+h*.484,.076,inset,.044,trim);
   if(near)panel(a,y-.038,.09,width+.079,.062,trim)
  }
  if(i===7){
   sash(w-.996,1.224,1.641,1.355,true);
   for(const a of [6.035,3.418,1.663])sash(a,1.479,.79,1.073)
  }
  if(i===0)sash(5.91,1.723,.589,.664);
  if(i===6){
   // The dark street entry is tucked under a shallow porch where the
   // two wings meet, separate from the estimated rear garden path.
   panel(1.694,.441,.029,1.764,2.106,0x352923);
   panel(1.733,.449,.063,1.048,2.021,0x202322);
   panel(1.723,1.393,.078,.679,.811,0x41474a);
   quad(p(.398,2.666,0),p(2.695,2.666,0),p(2.695,2.464,1.12),p(.398,2.464,1.12),brown);
   panel(1.546,2.356,1.12,2.297,.115,0x44342a);
   quad(p(.401,.409,1.258),p(2.692,.409,1.258),p(2.692,.409,0),p(.401,.409,0),0xb8ac98);
   panel(1.547,-.125,1.258,2.291,.534,0x857d71);
   for(const a of [.537,2.519])panel(a,.407,.972,.093,2.02,0x523d30)
  }
  if(i===3){
   // Keep the existing rear steps, path and planting at their old
   // coordinates. The helper measures horizontally from the wall centre.
   const facade=(a,y,d)=>p(w/2-a,y,d);
   const plane=(a,y,d,width,h,color)=>panel(w/2-a,y,d,width,h,color);
   const beam=(a,y,d,width,h,r,color)=>{
    plane(a,y,d+r,width,h,color);
    for(const t of [a-width/2,a+width/2])
     quad(facade(t,y,d),facade(t,y+h,d),facade(t,y+h,d+r),facade(t,y,d+r),color)
   };
   plane(entry.u,entry.floorY,.045,1.063,2.02,0x392c25);
   if(near)frontSteps(g,entry,{p:facade,beam,plane,doorHeight:2.02,casing:trim,wallColor:clad,roofColor:brown,seed:row.id})
  }
 }
 frontGarden(g,row.garden[1],near,row.id)
}
