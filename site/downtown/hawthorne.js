// A raised front yard on the north side of Hawthorne Avenue. Two views
// from June 2023 distinguish the five concrete risers from the painted
// porch steps. The lawn and retaining edges sit behind the public walk.
const {min,max,sin,cos,PI}=Math;
const limestone=0xaaa296,concrete=0xd5cfc2,iron=0x313837,white=0xfffdf1;

export function hawthorneRoof({quad},{p,beam,plane,h,len,near,roofColor}){
 const half=len/2+.19;
 beam(0,h-.251,0,len+.126,.198,.239,white);
 beam(0,h-.117,.201,2*half,.16,.152,white);
 // Broad shed dormer emerging from the shallow hip.
 beam(0,h+.189,-2.777,2.92,1.203,1.834,white);
 for(const s of [-1,0,1])plane(s*.803,h+.438,-.927,.756,.822,0xffffff,8);
 if(near)beam(0,h+1.343,-1.148,3.073,.121,.36,white);
 quad(p(-1.608,h+1.465,-.716),p(1.608,h+1.465,-.716),
      p(1.608,h+1.703,-3.961),p(-1.608,h+1.703,-3.961),roofColor,'slates',1,1)
}

function mound(u,d){
 // The driveway remains at the local street grade. The lawn slopes
 // down on the east and at the front, with a cut around the stairs.
 const edge=min(1,(u+4.492)/.78,(8.181-u)/3.686,(d+4.884)/4.47);
 const top=1.111-.018*max(0,d-2.812);
 return top*max(0,min(edge,1,(9.086-d)/1.732))
}

export function hawthornePlanting(g,plants,near,seed,canopy,frontGarden){
 const raised={...g,grade:(x,z)=>{
  const a=x-1111.13,b=z+454.79;
  return g.grade(x,z)+mound(.997*a+.077*b,.997*b-.077*a)
 }};
 // Two curb trees bracket the house. Shift off the walking line.
 for(const t of [[1109.493,-446.137,12.192,3.966],[1117.512,-445.814,15.621,4.557],
                 [1125.624,-446.109,13.754,4.115],[1133.662,-450.805,14.29,5.643]]){
  canopy(raised,t,near)
 }
 // Understory on the wooded side lot. Preserve the opening in the trees.
 frontGarden(raised,[...plants,[1116.926,-451.132,2.053,4.48,2],
  [1123.051,-449.125,1.933,2.318,1],[1126.935,-448.981,2.203,3.441,2],
  [1128.769,-453.652,1.963,4.893,2],[1132.083,-447.257,1.831,2.737,1],
  [1135.711,-447.18,2.128,2.916,1]],near,seed)
}

export function hawthorneBank({grade,quad},e,p){
 // Local z increases from the porch to the sidewalk.
 function point(u,d,h=0){
  const a=p(u,0,d);
  a[1]=grade(a[0],a[2])+h;
  return a
 }
 const grass=(u,d)=>point(u,d,mound(u,d)-.023);
 const xs=[-4.492,-3.712,-2.18,-.57,.47,2.051,3.087,4.495,6.21,8.181];
 const zs=[-4.884,-1.86,-.414,1.391,e.toe,4.73,6.291,7.354,8.316,9.086];
 for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){
  const l=xs[i-1],r=xs[i],a=zs[j-1],b=zs[j];
  if(l===.47&&a>=7.354)continue;
  quad(grass(l,a),grass(r,a),grass(r,b),grass(l,b),0xd7cc9d,'grass',(r-l)/7,(b-a)/7,[.87,.918,1,1])
 }
 // Five equal rises up from the raised public paving. A small turn
 // between the two flights accounts for the offset in the frontal view.
 const l=.47,r=2.051,head=7.354,end=8.714;
 const foot=point(1.261,end,.144)[1],y=point(1.261,head,mound(1.261,head)+.05)[1];
 const tread=(end-head)/5,rise=(y-foot)/5;
 const at=(u,d,h)=>{const v=p(u,0,d);v[1]=h;return v};
 quad(at(l,end,foot),at(r,end,foot),point(r,9.1,.152),point(l,9.1,.152),concrete,'concrete',.8,.216);
 const path=i=>{
  const t=i/5,d=e.toe-.08+(head-e.toe+.08)*t,w=.596+.194*t;
  const center=t*1.261,h=(e.foot+.038)*(1-t)+y*t;
  return [at(center-w,d,h),at(center+w,d,h)]
 };
 for(let i=0;i<5;i++){
  const [a,b]=path(i),[c,d]=path(i+1);
  quad(a,b,d,c,concrete,'concrete',.72,.57,[.86,.91,1,1]);
  for(const [m,n] of [[a,c],[b,d]]){
   const below=([x,h,z])=>[x,h-.257,z];
   quad(below(m),below(n),n,m,limestone)
  }
  const top=y-i*rise,start=head+i*tread,stop=start+tread;
  const q=(u,s,b=0)=>at(u,s,top-b);
  quad(q(l,start),q(r,start),q(r,stop),q(l,stop),concrete,'concrete',.8,.21);
  quad(q(l,stop,rise),q(r,stop,rise),q(r,stop),q(l,stop),limestone,'concrete',.81,.12);
  for(const side of [l,r])quad(q(side,start,.49),q(side,stop,.49),q(side,stop),q(side,start),limestone);
 }
 for(const side of [l,r]){
  const u=side+(side===l?-.08:.08);
  for(const offset of [-.081,.081])quad(at(u+offset,head,y-.346),at(u+offset,end,foot-.346),
   at(u+offset,end,foot+.201),at(u+offset,head,y+.2),limestone);
  quad(at(u-.081,head,y+.2),at(u+.081,head,y+.2),at(u+.081,end,foot+.201),at(u-.081,end,foot+.201),concrete)
 }
 function rail(a,b,h,k){
  const q=(d,t,j)=>at(r+.096+.027*cos(PI*j/3),d,t+.027*sin(PI*j/3));
  for(let j=0;j<6;j++)quad(q(a,h,j),q(a,h,j+1),q(b,k,j+1),q(b,k,j),iron)
 }
 rail(head-.213,head,y+1,y+1);rail(head,end,y+1,foot+1);
 rail(end,end+.136,foot+1,foot+1);
 for(const [d,h] of [[head,y],[end,foot]])for(let j=0;j<6;j++){
  const q=(t,j)=>at(r+.096+.025*cos(PI*j/3),d+.025*sin(PI*j/3),h+t);
  quad(q(.141,j),q(.141,j+1),q(1,j+1),q(1,j),iron)
 }
 // Low broken stone edging along the empty lot to the east. Keep an
 // opening where the 2026 photo shows a narrow stair through the ivy.
 for(let j=0;j<18;j++){
  if(j===8||j===9)continue;
  const u=10.88+.813*j,d=8.512-.012*j;
  const h=.663+.081*sin(1.613*j);
  const q=(a,b,t)=>point(u+.4065*a,d+b*.212-.006*a,t?h:-.12);
  quad(q(-1,1,0),q(1,1,0),q(1,1,1),q(-1,1,1),0xac9f8c,'masonry',.616,.409);
  quad(q(-1,-1,1),q(1,-1,1),q(1,1,1),q(-1,1,1),0xb0a79b,'concrete',.381,.228)
  for(const a of [-1,1])quad(q(a,-1,0),q(a,1,0),q(a,1,1),q(a,-1,1),0x908774)
 }
}
