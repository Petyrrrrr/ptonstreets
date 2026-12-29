// The small constrictions along Jefferson Road are absent from the
// seven-metre street centerlines. Use the same local tangent as the road.
// The extent and verge details below are visual estimates, in metres.
// See jefferson-x-01…06 for the opposing and oblique references.
const {PI,sin,cos}=Math;
const sides=[-1,1];
const spot=(x,z,a,u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v];

// [center x, center z, rotation, south and north half-lengths, directions
// with visible boards]. Ends stop short of the existing transverse paint.
const necks=[
 [383.8143,-392.5823, .113151,5,7,[1,-1]],
 [375.3569,-481.1602, .058102,1.9,4,[1]],
 [374.6046,-504.1429, .015791,2,6,[-1]],
 [375.9270,-591.1135,-.029544,5,6,[1,-1]],
 [379.9986,-726.0519,-.036445,3,6,[-1]]
];

export function jeffersonApproaches(g,p,school){
 // The bands descend toward the open lane on both approaches. Reverse
 // the UVs on the west plate instead of turning the sign away from traffic.
 const stripe=p.plate('Jefferson object marker',96,288,(ctx,w,h)=>{
  ctx.fillStyle='#ffbf2e';ctx.fillRect(0,0,w,h);
  ctx.strokeStyle='#242525';ctx.lineWidth=37;
  for(let j=0;j<=h+w;j+=82){
   ctx.beginPath();ctx.moveTo(0,j);ctx.lineTo(w,j-w);ctx.stroke()
  }
 });
 for(const [x,z,a,south,north,directions] of necks){
  for(const side of sides){
   g.at(x,z,a);
   // Sidewalk, curb and road keep their established heights. The raised
   // verge returns to the original curb in two short diagonal faces.
   const point=(r,h,v)=>g.xyz(side*r,h,v);
   const panel=(a,b,c,d,...style)=>side>0?g.quad(a,b,c,d,...style):g.quad(b,a,d,c,...style);
   const run=[[south,3.493],[south-1.19,2.78],[1-north,2.78],[-north,3.493]];
   for(let i=1;i<run.length;i++){
    const [u,l]=run[i-1],[v,r]=run[i];
    const pt=(a,h=0.146)=>point(l+a,h,u),qt=(a,h=0.146)=>point(r+a,h,v);
    panel(pt(0,-.017),pt(0),qt(0),qt(0,-.017),0xb7b5a8);
    panel(pt(0),pt(.153,.159),qt(.153,.159),qt(0),0xe4ddce,'concrete',.12,(u-v)/1.8);
    panel(pt(.153,.159),point(3.694,.159,u),point(3.694,.159,v),qt(.153,.159),0xc6d5ab,'grass',.15,(u-v)/5)
   }
   for(const d of directions){
    const [u,v]=spot(x,z,a,3.121*side,d>0?south-1.42:1.42-north);
    g.at(u,v,a+(d>0?0:PI));
    g.pole(0,.145,0,.027,1.299,0x42493f,.026,6);
    g.box(0,.511,.036,.327,.943,.029,0x9a9d95);
    const pt=(i,j)=>g.xyz(.162*i,.516+.933*j,.055);
    const l=side*d===1?0:1,r=1-l;
    g.quad(pt(-1,0),pt(1,0),pt(1,1),pt(-1,1),0xffffff,stripe,1,1,1,[l,0,r,0,r,1,l,1]);
    g.trunks.push([u,v,.06])
   }
  }
 }
 // Sidewalk approaches from Hawthorne (June 2026) and Franklin (June
 // 2023). The shared symbol has no supplementary arrow on these poles.
 const face=school('Jefferson school',null);
 for(const [x,z,a] of [[378.438,-502.91,.016],[376.27,-723.26,PI-.0364]]){
  g.at(x,z,a);
  g.pole(0,.137,0,.033,2.82,0xb3bf4f,.032,8);
  const pt=(u,v)=>g.xyz(u,2.055+v,.035);
  const corners=[[-.411,0],[.411,0],[.411,.487],[0,.838],[-.411,.487]];
  // The opaque back is cut to the same five sides as the warning face.
  for(const [a,b,c] of [[0,1,2],[0,2,4],[4,2,3]]){
   g.quad(pt(...corners[c]),pt(...corners[b]),pt(...corners[a]),pt(...corners[a]),0x949b94)
  }
  g.wall(0,2.047,.042,.878,.878,0xfffee9,face);
  g.trunks.push([x,z,.052])
 }
 // The 138 west-verge sign faces north. The panel before the leaning
 // pole north of Henry faces south. The two poles are independent.
 p.standard(381.485,-869.82,PI-.036445,p.speed,.557,.715,2.016);
 p.standard(391.549,-943.23,-.031806,p.speed,.557,.715,1.996);
 g.at()
}
