// Road paint outside the original loop. Nodes and crossing styles are
// mapped in paint.py. Widths, stop setbacks, lane shifts and hatch spacings
// are estimated from the approach views, in model metres.
import {roadside} from './roadside.js';
const {sin,cos,PI,hypot,ceil,round,min,max,abs,atan2}=Math;

export function offset(x,z,t,a=0,b=0){
 return [x+a*cos(t)-b*sin(t),z+a*sin(t)+b*cos(t)]
}
export const bearing=t=>atan2(-cos(t),-sin(t));

// Lay down stripes in short runs. Splitting at the terrain diagonals also
// keeps the paint above the roadway at a sharp change of grade.
function stripe(p){
 return ([x,z],[u,v],w=.11,c=p.white,y=.0225)=>{
  const steps=[0,1];
  for(const [a,b] of [[x,u],[z,v],[x-z,u-v]]){
   for(let j=32*Math.ceil(min(a,b)/32);j<max(a,b);j+=32)steps.push((j-a)/(b-a))
  }
  const pt=t=>[x+(u-x)*t,z+(v-z)*t];
  steps.sort((a,b)=>a-b);
  for(let i=1;i<steps.length;i++)p.strip(pt(steps[i-1]),pt(steps[i]),w,c,y)
 }
}

function lanes(g,p,{lines,bikes,crossings,stops},mark){
 const {white,yellow}=p;
 // On Bayard the spare lane changes hands. A yellow hatched lens precedes
 // the crossing, followed by a central left-turn lane towards Stanworth.
 function bayard(y){
  const D=d=>max(0,min(1,d));
  const at=(lo,hi)=>{const t=D((y-lo)/(hi-lo));return t*t*(3-2*t)};
  const shift=1.53*(1-at(99,158))-1.61*at(251,314)+1.61*at(362,405)+
   1.58*at(376,423)-3.16*at(424,462)+1.58*at(500,538);
  const width=1.57*(at(376,419)-at(420,462)+at(500,538)-at(781,834));
  return [shift,width]
 }
 for(const [type,path] of lines){
  let prev=0;
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],[u,v]=path[i],l=hypot(u-x,v-z),t=atan2(v-z,u-x);
   if(l<.01)continue;
   const at=(a,d)=>offset(x,z,t,a,d);
   if(type==='dash'||type==='white'){
    if(type==='white')mark(path[i-1],path[i],.109);
    else for(let a=-(prev%9);a<l;a+=9){
     if(a+3.1>0)mark(at(max(0,a),0),at(min(l,a+3.1),0),.123)
    }
   }else if(type==='bayard'){
    const n=ceil(l/2.7);
    const line=(m,r,d=0)=>{
     const a=m*l/n,[shift,w]=bayard(-(z+sin(t)*a));
     return at(a,shift+w*r+d)
    };
    for(let j=0;j<n;j++){
     const y=-z-sin(t)*(j+.5)*l/n;
     const [,w]=bayard(y);
     if(w<.12){
      for(const k of [-.118,.118])mark(line(j,0,k),line(j+1,0,k),.108,yellow)
     }else if(y<490){
      for(const side of [-1,1]){
       for(const k of [-.118,.118])mark(line(j,side,k),line(j+1,side,k),.108,yellow)
      }
      if(j%2===0)mark(line(j,-1,.11),line(j+1,1,-.11),.432,yellow,.024)
     }else for(const side of [-1,1]){
      mark(line(j,side),line(j+1,side),.109,yellow);
      if(j%3===0)mark(line(j,side,-side*.246),line(j+1,side,-side*.246),.11,yellow)
     }
     if(y<112||y>299&&y<330||y>464&&y<514){
      const d=y<112?1.85:1.82;
      if(y<62||y>303&&y<319||y>482||j%3===1)
       mark(line(j,0,d*(y<112?-1.8:1.8)),line(j+1,0,d*(y<112?-1.8:1.8)),.123)
     }
    }
   }else for(const side of [-.116,.116])mark(at(0,side),at(l,side),.107,yellow);
   prev+=l
  }
 }
 // From south of Franklin to the divided section of North Harrison.
 const arm=[[1167.68,-695],[1164.93,-718.41],[1159.78,-762.3],[1154.25,-809.48],[1153.44,-816.34]];
 for(let j=1;j<arm.length;j++){
  const [x,z]=arm[j-1],[u,v]=arm[j],len=hypot(u-x,v-z),t=atan2(v-z,u-x);
  const n=ceil(len/3.76);
  const pt=(k,side,d)=>{
   const l=k*len/n,north=-z-sin(t)*l;
   const h=max(0,min(1,(north-695)/24,(748-north)/18))+
           max(0,min(1,(north-787)/29));
   // The two lines keep their spacing when the median closes and
   // both travel directions share the same centerline (side 0).
   return offset(x,z,t,l,side*h*1.05+(side||1)*d)
  };
  for(let i=0;i<n;i++){
   const [x,z]=pt(i+.5,1,0),[u,v]=pt(i+.5,-1,0),split=hypot(x-u,z-v)>.147;
   for(const d of [-.108,.108])for(const s of split?[-1,1]:[0])mark(pt(i,s,d),pt(i+1,s,d),.108,yellow);
   if(split&&i%2===1)mark(pt(i,1,-.12),pt(i+1,-1,.12),.268,yellow,.025)
  }
 }
 for(const [x,z,t,side] of bikes)p.sharrow(x,z,side,bearing(t)+(side===1?0:PI));
 // Two southbound arrows appear in the June 2026 view from 106
 // Witherspoon. The approach widens to allow a left into Wiggins.
 mark([6.46,-276.396],[7.416,-313.468],.117);
 mark([9.139,-276.296],[4.206,-276.426],.389,white,.026);
 for(const z of [-284.599,-300.46])p.turn(7.794-(z+276.4)*.026,z,1,true,PI-.026);
 p.sharrow(29.751,-1006.821,-1,PI-.03);
 // Diagonal paint on the road outside the apparatus bays. The truck
 // apron itself is bare concrete. See 359 Witherspoon, June 2026.
 for(let i=0;i<17;i++){
  const s=1204.217+i*1.293,x=38.51+(s-1174.37)*2.4/61.76;
  mark([x+4.062,-s],[x+1.764,-s+.843],.121)
 }
 // Centers of the Bayard turn pockets after the lane shifts above.
 for(const [x,z,a,only] of [[-434.33,-44.19,-3.008,true],[-439.305,-81.3,-3.008,false],
  [-466.918,-308.4,.121,false],[-490.77,-495.67,.153,true],[-500.027,-551,.183,false],
  [-512.49,-617,-2.954,false],[-222.65,-325.7,3.22,false]]){
  p.turn(x,z,1,only,a)
 }
 // A small number of crosswalks use two parallel lines. All others are
 // marked as broad, thermoplastic bars with a short unpainted gutter.
 for(const [x,z,t,w,style,id] of crossings){
  const at=(d,b)=>offset(x,z,t,d,b);
  const brick=id===10839840655||id===10839840657||id===8942922937;
  if(brick){
   // The two approaches on John and the mouth of Green use red pavers.
   g.at(x,z,-t);
   g.floor(0,.019,0,2.25,w,0xdcae9f,'masonry',1.26,w/1.79);
   g.at()
  }
  if(style||brick)for(const d of [-1.14,1.14])mark(at(d,-w*.5+.1),at(d,w*.5-.1),.212,white,.027);
  else{
   const n=id===103982745?5:max(3,round(w/1.171)),step=(w-.29)/n;
   for(let i=0;i<n;i++){
    const v=(i+.5-n/2)*step;
    mark(at(-1.153,v),at(1.153,v),.491,white,.027)
   }
  }
 }
 for(const [x,z,t,w,single] of stops){
  const at=d=>offset(x,z,t,.152,-d);
  mark(at(.576),at(single?w+.092:w*.5+.277),.368,white,.027)
 }
}

// Beyond the old 102 m boundary, continue the single grey through lane
// to Spring. The raised sidewalk bends east with the frontage.
function setts(g,p,mark){
 const {quad}=g,key='Witherspoon setts';
 const columns=[[-102.21,-4.126,2.081],[-110,-3.67,3.494],[-119,-2.862,5.43],
  [-124,-2.017,6.593],[-130.35,-1.73,7.71],[-133.52,-1.712,8.52]];
 const surface=(a,b,h,tint)=>{
  const [z,l,r]=a,[v,u,w]=b;
  const pts=[[l,h,z],[r,h,z],[w,h,v],[u,h,v]];
  quad(...pts,tint,key,1,1,1,pts.flatMap(([x,,z])=>[x/2.59,-z/2.59]))
 };
 for(let i=1;i<columns.length;i++){
  const a=columns[i-1],b=columns[i];
  surface(a,b,.021,0xe4e5ec);
  const side=(q,d)=>d===1?[q[0],q[2],q[2]+2.14]:[q[0],q[1]-2.12,q[1]];
  for(const d of [-1,1]){
   surface(side(a,d),side(b,d),.151,0xf9f8f1);
   const j=d===1?2:1;
   quad([a[j],0,a[0]],[a[j],.151,a[0]],[b[j],.151,b[0]],[b[j],0,b[0]],0xc4c1b9)
  }
  if(i<4)mark([a[1]+2.446,a[0]],[b[1]+2.446,b[0]],.107,0xd7d7d1,.032)
 }
 g.at()
}

// School curb treatment in the June 2026 views on Walnut and Guyot.
// Limits are approximate. Keep both sides of the zebra crossing open.
function schoolCurbs(p,mark){
 const walnut=(s,d)=>offset(736.7,-1002.49,-1.5347,s,d);
 const guyot=(s,d)=>offset(830.34,-1083.61,s<0?.05546:.05823,s,d);
 mark(walnut(-12,1.96),walnut(32,1.96),.115,p.yellow);
 mark(walnut(-12,3.355),walnut(32,3.355),.124,p.yellow);
 for(let j=-12;j<31;j+=2.1)mark(walnut(j,1.97),walnut(j+1.37,3.34),.129,p.yellow);
 const blue=0x417ead;
 for(const d of [1.152,3.382])mark(guyot(-23.61,d),guyot(-3.56,d),.127,blue);
 for(const j of [-23.61,-17.05,-10.31,-3.56])mark(guyot(j,1.15),guyot(j,3.38),.127,blue);
 mark(guyot(3.7,3.381),guyot(49,3.381),.139,p.yellow)
}

export function roadMarkings(g,p){
 const paint=g.town.neighborhood.paint;
 const mark=stripe(p);
 g.at();
 lanes(g,p,paint,mark);
 schoolCurbs(p,mark);
 setts(g,p,mark);
 roadside(g,p,paint,mark);
 g.at()
}
