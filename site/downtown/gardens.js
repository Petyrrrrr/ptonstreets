// Clipped hedges, low understory and smaller trees beside the clear path
// to a front door. Positions are scenic estimates, see gardens.py.
const {sin,cos,PI}=Math;
const orchard=[0xabb481,0xa8ad6e,0xa4b287,0xc0b480,0xa99777,0xa4a078,0xb9b078];
const hedge=[0x7c915d,0x8d9961,0x9aa678,0x899c73,0x8e9e69];

export function frontGarden({quad,grade},plants,near,seed){
 const tone=hedge[seed%hedge.length];
 for(const [x,z,r,h,kind] of plants){
  if(!near&&kind!==2)continue;
  const a=(x*41+z*71),base=grade(x,z);
  const tree=kind===2,shade=tree&&sin(a*.13)<-.928?0xd37f78:
   kind?orchard[Math.abs(Math.floor(a*31))%orchard.length]:tone;
  const n=near?(tree?8:kind?5:4):2;
  if(near&&tree){
   // A small multi-stem tree, with a dark inner crown starting just
   // above the low shoots. Keep its trunk rooted on the local slope.
   for(let i=0;i<3;i++){
    const t=a+i*PI*2/3,c=cos(t),s=sin(t);
    const p=(j,d)=>[x+c*d*r+s*j*.058,base-.084+h*d*1.83,z+s*d*r-c*j*.058];
    quad(p(-1,0),p(1,0),p(.35,.349),p(-.35,.349),0x5f5145)
   }
  }
  for(let j=0;j<n;j++){
   const b=a+j*2.4,c=cos(b),s=sin(b);
   const w=r*(kind===0?1.13:near?.899:1.15);
   const d=(near?.24:0)*sin(1.713*j)*r;
   const lift=tree?.26:kind?.035:-.14;
   const height=1+.086*cos(j*3.86+a);
   const q=(side,top)=>[x+c*w*side-s*d,base+h*(top?height:lift),z+s*w*side+c*d];
   quad(q(-1,0),q(1,0),q(1,1),q(-1,1),shade,'leaves'+(j%2),1,1,[.36,.36,.97,.97])
  }
  if(near&&kind){
   const w=1.45*r;
   const pt=(a,b)=>[x+a*w,grade(x+a*w,z+b*w)-.056,z+b*w];
   quad(pt(-1,1),pt(1,1),pt(1,-1),pt(-1,-1),0xffffff,'shade')
  }
 }
}
