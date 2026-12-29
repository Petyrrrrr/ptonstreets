// From Ewing into Laurel Circle, west on Hillside and along the two
// separate arms of Pauline Drive. Distances follow mapped centerlines
// in metres, positive offsets to the right. Heights, wire spans, planting
// and marking lengths are estimates from the six side-road reviews.
import {overhead} from './approaches.js';
const {atan2,hypot,PI,cos,sin}=Math;

function axis(path,loop=false){
 const lengths=[0],angles=[];
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i];
  lengths.push(lengths[i-1]+hypot(x-u,z-v));
  angles.push(atan2(x-u,z-v))
 }
 // Miter the offsets at the tight curve so adjacent panels meet.
 const edges=path.map(([x,z],i)=>{
  const a=angles[i-1]??(loop?angles.at(-1):angles[0]);
  const b=angles[i]??(loop?angles[0]:angles.at(-1)),k=1+cos(a-b);
  return [x,z,(cos(a)+cos(b))/k,-(sin(a)+sin(b))/k]
 });
 const index=m=>lengths.findIndex((s,i)=>i&&s>=m);
 function at(m,d=0){
  const i=index(m),a=edges[i-1],b=edges[i];
  const f=(m-lengths[i-1])/(lengths[i]-lengths[i-1]);
  return [0,1].map(j=>(a[j]+a[j+2]*d)*(1-f)+(b[j]+b[j+2]*d)*f)
 }
 function span(lo,hi,draw){
  for(const m of lengths)if(m>lo&&m<hi){draw(lo,m);lo=m}
  if(hi>lo)draw(lo,hi)
 }
 return {at,span,end:lengths.at(-1),yaw:m=>angles[index(m)-1]}
}

// The lawns meet the curb. Chainages for the breaks are taken from
// compiled path and driveway ends, not a measurement of each garden.
function margins(g,stem,ring,hill){
 function verge({at,span},start,end,side,paths,drives){
  function fill(a,b,key='grass'){
   const [y,tint,size]=key==='grass'?[.154,0xe0e5bf,9.45]:
    key==='asphalt'?[.162,0xccc9c1,10]:[.162,0xe1d9cb,1.8];
   span(a,b,(s,t)=>{
    const pt=(m,d)=>{const [x,z]=at(m,side*d);return [x,y,z]};
    const q=[pt(s,3.65),pt(s,5.3),pt(t,5.3),pt(t,3.65)];
    if(side<0)q.reverse();
    g.quad(...q,tint,key,1,1,1,q.flatMap(([x,,z])=>[x/size,-z/size]))
   })
  }
  const gaps=paths.map(m=>[m,.56]).concat(drives.map(m=>Array.isArray(m)?m:[m,1.34]));
  for(const [m,w] of gaps.sort(([a],[b])=>a-b)){
   fill(start,m-w);
   fill(m-w,m+w,w>1?'asphalt':'concrete');
   start=m+w
  }
  fill(start,end)
 }

 verge(stem,6.9,161.16,1,[36.76,57.1,89.97,107.84,141.31],[43.5,95.78,114.25,147.24]);
 verge(stem,6.9,161.76,-1,[62.27,89.07,111.61,137.22],[68.69,95.54,120.88]);
 verge(ring,4.65,ring.end-4.62,-1,[10.48,20.72,39.74,49.86],[]);
 verge(hill,8.57,194.87,-1,[29.97,63.03,92.8,116.95,133.23,172.68],[42.37,71.5,85.72,127.01]);
 verge(hill,8.57,194.87,1,[22.42,43.14,68.07,85.97,102.23,137.3,177.21],
  [36.16,74.33,79.48,143.11,170.54])
}
// Use the existing front-only stop material. Register the posts before
// roadside.js so the generated octagons cannot appear in reverse.
function stop(g,[x,z],angle){
 g.at(x,z,angle);
 g.pole(0,.117,0,.038,2.58,0x757d76,.035,7);
 const rim=i=>g.xyz(.423*cos((i+.5)*PI/4),2.346+.423*sin((i+.5)*PI/4),.043);
 for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.346,.043),rim(i+2),rim(i+1),rim(i),0x949b98);
 g.wall(0,1.953,.053,.786,.786,0xfffdf4,'Mount Lucas stop face');
 g.trunks.push([x,z,.064]);
 g.at()
}
function grate(g,{at,yaw},m,d){
 g.at(...at(m,d),yaw(m));
 g.floor(0,.027,0,.436,.941,0x594942);
 for(let i=-5;i<=5;i++)g.floor(0,.032,i*.078,.356,.043,0x292827);
 g.at()
}

function hydrant(g,{at,yaw},m,d){
 const [x,z]=at(m,d),red=0xab3327;
 g.at(x,z,yaw(m)-PI/2);
 g.pole(0,.116,0,.124,.088,red,.124,9);
 g.pole(0,.202,0,.098,.474,red,.099,9);
 g.pole(0,.67,0,.134,.046,0xe7e5d7,.134,9);
 g.pole(0,.716,0,.114,.111,0xe7e5d7,.044,9);
 g.box(0,.477,0,.334,.079,.078,red);
 g.box(0,.447,.079,.135,.123,.107,red);
 g.trunks.push([x,z,.157]);
 g.at()
}

// The central lawn already has one tree. Add the two lower crowns
// around it and close the bare concrete inner ring with groundcover.
function circle(g,p,stem,ring){
 const cx=622.45,cz=-2189.68;
 ring.span(0,ring.end,(a,b)=>{
  const point=(m,d)=>{const [x,z]=ring.at(m,d);return [x,.16,z]};
  const l=point(a,3.91),r=point(b,3.91);
  g.quad(point(a,5.36),point(b,5.36),r,l,0xcbdaae,'grass',1,1);
  g.quad(l,r,point(b,3.65),point(a,3.65),0xa69886,'masonry',1,.22)
 });
 for(const [dx,dz,h,tint] of [[-.67,2.24,4.91,0x7e433b],[-2.08,-1.19,5.26,0x8e9f4c]]){
  g.tree(cx+dx,cz+dz,h,.97,tint);
  g.trunks.push([cx+dx,cz+dz,.018*h])
 }
 for(let k=0;k<4;k++){
  const r=k*1.374,n=1+7*k;
  for(let i=0;i<n;i++){
   const a=2*PI*i/n+k;
   g.plant(cx+r*cos(a),cz+r*sin(a),k===3?.69:.924+.155*sin(4*a),.93,
    [0x8f924e,0x657547,0x69834b,0x78914d][i%4],9)
  }
 }
 // 207 Laurel Circle. The stop has a dark shrub behind it and
 // faces the unpainted approach. Keep Ewing's existing outlet sign.
 stop(g,stem.at(7.63,-3.942),stem.yaw(7.63)+PI);
 hydrant(g,stem,10.31,4.18);
 grate(g,stem,144.05,3.19);
 overhead(g,p,[[14.26],[49.83],[82.68],[118.16],[154.91,true]].map(
  ([m,can])=>[...stem.at(m,-4.195),10.97,can]))
}

function hillside(g,p,mark,hill){
 const {at,yaw}=hill;
 // The mapped zebra belongs at Ewing. Walnut supplies its westbound
 // bar and the zebra across Loomis. Both yellow pairs end well before
 // the middle of the block in the June 2026 views from 2 and 47.
 for(const d of [-.116,.116]){
  mark(at(8.77,d),at(24.62,d),.107,p.yellow);
  mark(at(179.38,d),at(194.37,d),.107,p.yellow)
 }
 mark(at(8.52,-.046),at(8.52,-3.246),.363,p.white,.027);
 stop(g,at(8.59,-3.876),yaw(8.59)+PI);
 stop(g,at(194.45,3.82),yaw(194.45));
 g.at(...at(6.14,-3.99),yaw(6.14));
 g.floor(0,.165,0,.513,1.71,0xa25c47,'concrete',.513,1.71);
 g.at();
 hydrant(g,hill,161.24,4.179);
 // The low open fence runs opposite the hydrant. Keep the break in
 // front of the generated entrance path by the west end.
 for(const [start,end] of [[149.54,171.69],[173.65,184.18]]){
  const n=Math.ceil((end-start)/2.67),w=(end-start)/n;
  for(let i=0;i<n;i++){
   g.at(...at(start+w*i,-5.97),yaw(start));
   g.box(0,-.077,0,.116,1.43,.114,0x79624b);
   for(const h of [.325,1.063])g.box(-.036,h,-w/2,.066,.088,w,0x6e5641);
   for(let j=1;j<=17;j++)g.box(.02,-.042,-w*j/18,.05,1.3,.093,j%3?0x80694f:0x75604c)
  }
 }
 g.at();
 overhead(g,p,[13.59,48.49,83.02,121.04,148.52,187.49].map(m=>[...at(m,-4.21),10.41]));
 const [x,z]=at(121.04,-4.21),[u,v]=at(121.04,-2.14);
 p.tube([x,7.16,z],[u,7.52,v],.038,0x979b97,6);
 g.at(u,v,yaw(121.04));
 g.box(0,7.423,0,.641,.115,.29,0x979b97);
 g.box(0,7.412,0,.54,.031,.243,0xf5f0df);
 g.at()
}

// Small, opposing arrows. At the October 2019 Franklin view the outer
// shoulders and the metal cover sit just above the nearest two points.
// In June 2026 another pair is visible beyond the light at Witherspoon.
function arrows(g,p,{at,yaw},m){
 for(const side of [-1,1]){
  g.at(...at(m,side*1.537),yaw(m)+(side>0?0:PI));
  g.floor(0,.028,.606,.267,1.302,p.white,'traffic paint');
  const pt=(x,z)=>g.xyz(x,.028,z);
  g.quad(pt(-.475,-.045),pt(.475,-.045),pt(.014,-1.207),pt(-.014,-1.207),
   p.white,'traffic paint')
 }
 g.at()
}

function pauline(g,p,paint,north,west){
 arrows(g,p,north,53.05);
 arrows(g,p,west,55.27);
 for(const [x,z,t,,,id] of paint.stops){
  if(id===9407638487||id===9408355941)stop(g,[x,z],atan2(-cos(t),-sin(t)))
 }
 for(const d of [-3.19,3.19])grate(g,north,68.77,d);
 grate(g,west,11.79,-3.19);
 hydrant(g,north,113.72,4.054);
 // On the approach to the garage the pale west walk sits
 // against a low brick plinth with a black metal rail. The opposite
 // planting takes the place of the generic second walk. Preserve the
 // single existing entrance across this bed.
 for(let m=30;m<110;m+=2.47){
  g.at(...north.at(m,-5.586),north.yaw(m));
  g.box(0,-.095,-1.235,.299,.508,2.47,0xb47959,'redbrick',.25,.47);
  g.box(0,.413,-1.235,.342,.069,2.47,0xc6b399);
  for(const y of [.514,1.369])g.box(0,y,-1.235,.05,.054,2.47,0x343330);
  g.box(0,.482,0,.062,.963,.065,0x282930);
  for(let i=1;i<16;i++)g.box(0,.485,-2.47*i/16,.025,.914,.023,0x313232)
 }
 g.at();
 for(const [a,b] of [[12.31,74.79],[76.18,109.21]]){
  north.span(a,b,(s,t)=>{
   const pt=(m,d)=>{const [x,z]=north.at(m,d);return [x,.155,z]};
   g.quad(pt(s,3.65),pt(s,5.3),pt(t,5.3),pt(t,3.65),0x665645,'grass',.29,(t-s)/5)
  });
  for(let s=a+.65;s<b-.57;s+=.91){
   const [x,z]=north.at(s,5.38);
   for(const h of [.49,1.11])g.plant(x,z,h,.684,0x688043,7)
  }
 }
 const [x,z]=west.at(39.66,-4.018);
 g.at(x,z,west.yaw(39.66));
 g.box(0,.146,0,.462,.127,.462,0xac9c86);
 g.box(0,.273,0,.173,3.573,.173,0xb9956c);
 g.box(0,3.77,0,.29,.123,.289,0x413e36);
 g.pole(0,3.893,0,.155,.527,0xe1d3ab,.252,6);
 g.pole(0,4.42,0,.314,.204,0x474740,.043,6);
 g.trunks.push([x,z,.155]);
 g.at()
}

export function sideReview(g,p,paint,mark){
 const roads=g.town.network.roads;
 const route=id=>axis(roads.find(row=>row.id===id).path);
 const parts=roads.filter(row=>row.id===11641942);
 const closed=({path})=>path[0][0]===path.at(-1)[0]&&path[0][1]===path.at(-1)[1];
 const ring=axis(parts.find(closed).path,true);
 const stem=axis([...parts.find(row=>!closed(row)).path].reverse()),hill=route(11642597);
 g.at();
 margins(g,stem,ring,hill);
 circle(g,p,stem,ring);
 hillside(g,p,mark,hill);
 pauline(g,p,paint,route(564445046),route(576194495));
 return paint
}
