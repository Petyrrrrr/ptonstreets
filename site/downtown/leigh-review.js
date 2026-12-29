// Leigh Avenue runs one way from Witherspoon to Bayard. Chainages
// follow its mapped centerline west. Sizes, offsets and utility spans
// are estimates from the paired and side views in leigh-x-01 to 05.
import {overhead} from './approaches.js';
const {PI,hypot,atan2,cos,sin}=Math;

function axis(roads){
 const {path}=roads.find(r=>r.id===11646343);
 const lengths=[0];
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i];
  lengths.push(lengths[i-1]+hypot(u-x,v-z))
 }
 const index=m=>lengths.findIndex(s=>s>=m);
 const angle=i=>atan2(path[i-1][0]-path[i][0],path[i-1][1]-path[i][1]);
 function at(m,d=0){
  const i=index(m),[x,z]=path[i-1],s=m-lengths[i-1],a=angle(i);
  return [x-s*sin(a)+d*cos(a),z-s*cos(a)-d*sin(a)]
 }
 return {at,yaw:m=>angle(index(m))}
}

// Reuse the front-only plate registered by
// lucasMiddle. Registering each support in trunks keeps roadside.js
// from also placing a double-sided stop at the same location.
function stop(g,[x,z],angle){
 g.at(x,z,angle);
 g.pole(0,.117,0,.038,2.58,0x757d76,.035,7);
 const rim=i=>g.xyz(.423*cos((i+.5)*PI/4),2.346+.423*sin((i+.5)*PI/4),.043);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.346,.043),rim(i+2),rim(i+1),rim(i),0x949b98);
 g.wall(0,1.953,.053,.786,.786,0xfffdf4,'Mount Lucas stop face');
 g.trunks.push([x,z,.064]);
 g.at()
}

function bayard(g,p,mark,paint,{at,yaw}){
 // 183 and 186, June 2023. The divider begins in the final approach
 // only. The same turn arrows here and in August 2017 flank it.
 mark(at(545.55),at(564.15),.123,p.white,.026);
 p.turn(...at(558.22,-1.69),-1,true,yaw(558.22));
 g.at(...at(558.22,1.69),yaw(558.22));
 // Reverse the left arrow's texture coordinates, preserving the
 // upward winding, the bearing and legible lettering on both lanes.
 const q=(x,z)=>g.xyz(x,.029,z);
 g.quad(q(-1.07,2.43),q(1.07,2.43),q(1.07,-2.43),q(-1.07,-2.43),
  0xdedbce,'road left',1,1,1,[1,0,0,0,0,1,1,1]);
 g.floor(0,.029,5.07,2.32,3.44,p.white,'road ONLY');
 g.at();
 const turns=p.plate('Leigh turns',384,384,(c,w,h)=>{
  const ink='#252726';
  c.fillStyle='#fffef4';c.fillRect(0,0,w,h);
  c.strokeStyle=ink;c.lineWidth=7;c.strokeRect(10,10,w-20,h-20);
  c.fillStyle=ink;c.fillRect(189,29,6,326);
  for(const d of [-1,1]){
   const x=u=>192+d*u;
   c.beginPath();c.lineWidth=29;
   c.moveTo(x(61),233);c.lineTo(x(61),139);
   c.quadraticCurveTo(x(61),90,x(101),90);c.lineTo(x(116),90);c.stroke();
   c.beginPath();c.moveTo(x(167),90);c.lineTo(x(104),36);
   c.lineTo(x(104),144);c.closePath();c.fill();
   p.print(c,'ONLY',x(95),299,141,62,ink)
  }
 });
 for(const m of [538,560.5])for(const d of [-3.792,3.792]){
  p.standard(...at(m,d),yaw(m),turns,.734,.734,2.018)
 }
 for(const [x,z,t,,,id] of paint.stops){
  if(id===9408355971)stop(g,[x,z],atan2(-cos(t),-sin(t)))
 }
}

function pickets(g,{at}){
 // The view back from 96 shows an opening in the north fence by
 // the glass porch. Leave room for the path of house 1020062805.
 const chalk=0xf0eee4;
 for(const [a,b] of [[410.4,419.27],[421.18,424.17]]){
  const [x,z]=at(a,5.56),[u,v]=at(b,5.56);
  const len=hypot(u-x,v-z),count=Math.round(len/2.21),w=len/count;
  g.at(x,z,atan2(z-v,u-x));
  for(let i=0;i<=count;i++){
   g.box(i*w,-.093,0,.121,1.232,.121,chalk);
   g.box(i*w,1.139,0,.152,.039,.152,chalk);
   if(i===count)break;
   for(const h of [.231,.846])g.box((i+.5)*w,h,0,w-.12,.074,.049,chalk);
   const n=Math.round(w/.172);
   for(let j=1;j<n;j++){
    const t=j/n;
    g.box((i+t)*w,.147,.038,.084,.781+.141*(1-4*t*(1-t)),.035,chalk)
   }
  }
 }
 g.at()
}

export function leighReview(g,p,paint,mark){
 const frame=axis(g.town.network.roads),{at,yaw}=frame;
 g.at();
 // From 32 Leigh and the reverse at 280 John the five bars cross
 // the moving part of the lane, clear of the parking strip.
 for(let i=0;i<5;i++){
  const m=159+i*.685;
  mark(at(m,-3.216),at(m,1.193),.184,p.white,.027)
 }
 // A left arrow beside Witherspoon, no entry looking east across
 // John, and a right arrow opposite Race. The John Street controls
 // on the south sidewalk belong to that street's approach.
 p.standard(...at(9.7,3.792),yaw(9.7)-PI/2,p.oneWay,1.042,.36,2.263);
 for(const [m,d] of [[179.14,3.792],[365,3.792],[367.25,-3.792]]){
  p.standard(...at(m,d),yaw(m)+PI,p.doNotEnter,.697,.697,2.018)
 }
 p.standard(...at(373,-3.792),yaw(373)+PI/2,p.alleyArrow,1.042,.36,2.263);
 for(const m of [109,413])p.standard(...at(m,3.792),yaw(m),p.speed,.642,.79,2.036);
 bayard(g,p,mark,paint,frame);
 pickets(g,frame);
 for(const [m,d] of [[80,-3.792],[207,-3.792],[535,3.792]]){
  g.streetAsset('hydrant',...at(m,d),yaw(m)-Math.sign(d)*PI/2,.227)
 }
 // The pole line stays on the south side through both crossings.
 // The reverse from 186 shows a twin can by the lot entrance.
 const poles=[24,67.7,104,146,173.25,198.8,234,272,313,354,390,427,463,499,536,563];
 overhead(g,p,poles.map(m=>[...at(m,-3.792),10.69,m===536?2:m===313]));
 return paint
}
