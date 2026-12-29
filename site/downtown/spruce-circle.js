// June 2023, Spruce Circle. The ordinary crossing walk on Harrison
// stays open. All parking and steps beyond the loop are scenery only.
const {hypot,sin,cos,PI}=Math;

export function spruceCircleReview(g,p,paint,mark){
 const x=1191.957,z=-262.978;
 const loop=g.town.network.curbs.find(r=>r.every(([a,b])=>hypot(a-x,b-z)<8));
 // The earlier yellow line already follows the polygonal curb. Add
 // short radial bars to the outer hairline, following the same vertices.
 const edge=([a,b],d)=>{
  const l=hypot(a-x,b-z);return [a+d*(a-x)/l,b+d*(b-z)/l]
 };
 const gold=0xe3b544;
 for(let i=1;i<loop.length;i++){
  const A=loop[i-1],B=loop[i],len=hypot(A[0]-B[0],A[1]-B[1]);
  const reach=1.332;
  mark(edge(A,reach),edge(B,reach),.089,gold,.031);
  if(len<.763)continue;
  const n=Math.ceil(len/1.176);
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,Q=[A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])];
   mark(edge(Q,.292),edge(Q,reach),.089,gold,.031)
  }
 }
 // A pale pad and a small red plate around the existing lamp pole.
 const q=i=>[x+4.092*cos(i*PI/16),.194,z+4.092*sin(i*PI/16)];
 for(let i=0;i<32;i+=2)g.quad([x,.194,z],q(i),q(i+1),q(i+2),0xd3c4ad,'concrete');
 g.at(x-.722,z+.154,-.816);
 g.box(0,.973,.158,.338,.374,.043,0x964b3a);
 for(const y of [1.084,1.141,1.214])g.box(0,y,.184,.23,.021,.021,0xf6e4d1);
 // The parked cars in the source are temporary. White stall lines flank
 // the ochre, curbed strip in front of a bench and five shallow steps.
 g.at(1186.716,-247.824,-.06);
 for(const [l,r] of [[-8.722,-2.782],[2.771,11.426]]){
  const n=l<0?2:3;
  g.floor((l+r)/2,.123,.11,r-l,5.252,0x9f9a96,'asphalt',1,.55);
  for(let i=0;i<=n;i++)g.floor(l+(r-l)*i/n,.136,.11,.102,5.224,0xece9dd);
  g.box((l+r)/2,-.039,2.767,r-l,.283,.138,0xbcb4a4)
 }
 g.floor(0,.132,.075,5.472,5.482,0xba936f,'concrete',2.138,1.626);
 for(const x of [-2.733,2.733])g.box(x,.077,.08,.146,.217,5.421,0xccbfaa);
 g.box(0,.044,-2.619,5.521,.234,.139,0xccbfaa);
 const iron=0x31363b;
 for(const d of [-.803,.803])g.box(d,.081,2.552,.071,.913,.075,iron);
 g.box(0,.529,2.532,1.945,.094,.453,0x68503d);
 for(let i=0;i<3;i++)g.box(0,.674+i*.119,2.719,1.945,.096,.055,0x735944);
 for(let i=0;i<5;i++){
  const y=.168+i*.139;
  g.box(4.203,.028,2.913+.296*i,1.897,y,.298,0xbfb4a2);
  for(const dx of [-1,1])g.box(4.203+dx*.912,y+.806,2.913+.296*i,.041,.045,.339,iron)
 }
 for(const t of [0,4])for(const d of [-1,1])
  g.box(4.203+d*.912,.125,2.913+.296*t,.044,.91+.139*t,.044,iron);
 g.at();
 // Low shrubs mark the throat of the entrance at Harrison.
 for(const d of [-1,1])for(let j=0;j<5;j++){
  const a=1229.19+j*.828;
  g.plant(a,-269.58-j*.111+d*5.625,.579,.765,0x62814c,7)
 }
 g.at();
 return paint
}
