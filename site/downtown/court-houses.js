// Fixed OSM plans, estimated split levels. The Turner portico and drive
// face the same direction as the last straight section. On Hickory the
// pair of roofs is visible from the west and north arcs of the circle.
// See turner-x-02, turner-x-03, hickory-x-03 (June 2026).
import {envelope} from './roof.js';
import {entrance} from './entrances.js';
import {frontGarden} from './gardens.js';

const {hypot,cos,sin,PI}=Math;
const trim=0xf7f3e7,ink=0x302d31,glass=0x4a565c,brick=0x9b6d58;

// One inferred tree from the neighboring lot was planted on the
// approach to the Turner garages. Its crown belongs left of the portico.
export function courtGarden(row){
 const [drive,plants]=row.garden;
 const adjusted=plants.map(p=>p[0]===385.064&&p[1]===-1431.166?[385.064,-1435.766,1.334,3.821,2]:p);
 return {...row,garden:[drive,adjusted]}
}

export function courtHouse(g,row,near){
 const {quad,draw,grade}=g,blue=row.id===312999432;
 const ring=row.plan[0],i=row.front[0];
 const [x,z]=ring[i+1],[u,v]=ring[i],len=hypot(x-u,z-v);
 const c=(u-x)/len,s=(v-z)/len,{site}=entrance(row,grade);
 const color=blue?0x405974:0xf2dfc4;
 const uv=([X,Z])=>[(X-x)*c+(Z-z)*s,(Z-z)*c-(X-x)*s];
 const pt=(a,y,d)=>[x+a*c-d*s,site+y,z+a*s+d*c];
 const foot=(a,d,k=.038)=>{
  const [X,,Z]=pt(a,0,d);
  return [X,grade(X,Z)+k,Z]
 };
 const front=(a,b,y,h,d,col,key='base')=>quad(pt(a,y,d),pt(b,y,d),
  pt(b,y+h,d),pt(a,y+h,d),col,key,(b-a)/1.92,h/1.72);
 function block(a,b,y,h,d,e,col){
  front(a,b,y,h,e,col);front(b,a,y,h,d,col);
  for(const X of [a,b])quad(pt(X,y,d),pt(X,y,e),pt(X,y+h,e),pt(X,y+h,d),col);
  quad(pt(a,y+h,e),pt(b,y+h,e),pt(b,y+h,d),pt(a,y+h,d),col)
 }
 function shell(plan,h,rise,depth){
  // Use a common roof axis. At the split, interpolate on the plan edges
  // themselves so no exterior corner moves.
  const [a,,b]=pt(0,0,-depth);
  envelope([plan],[h,rise,'gable',a,b,Math.atan2(s,c),len,depth],points=>{
   const tex=points.flatMap(([X,,Z])=>uv([X,Z]).map(q=>q/3.72));
   draw('slates',points.map(([X,y,Z])=>[X,site+y,Z]),tex,blue?0x4f5153:0x615e59)
  },(A,B,y,k)=>{
   const [a,b]=uv(A),[m,n]=uv(B),w=hypot(a-m,b-n);
   const lo=Math.min(-.21,grade(...A)-site-.17,grade(...B)-site-.17);
   draw('siding',[pt(m,lo,n),pt(a,lo,b),pt(a,y,b),pt(m,k,n)],
    [0,lo/1.635,w/2,lo/1.635,w/2,y/1.635,0,k/1.635],color,[.64,.64,1,1]);
   const d=(b-n)*.099/w,f=(m-a)*.099/w;
   quad(pt(m+d,k-.126,n+f),pt(a+d,y-.126,b+f),
    pt(a+d,y,b+f),pt(m+d,k,n+f),trim);
   quad(pt(m+d,k,n+f),pt(a+d,y,b+f),pt(a,y,b),pt(m,k,n),trim)
  })
 }
 function window(a,b,y,h,d,n,shutters=false){
  front(a,b,y,h,d,trim);
  const w=(b-a-.079)/n;
  for(let j=0;j<n;j++){
   const t=a+.08+j*w,k=t+w-.079;
   front(t,k,y+.074,h-.148,d+.013,glass);
   if(near){
    front(t,k,y+.482*h,.047,d+.019,trim);
    front(t+.481*(k-t),t+.512*(k-t),y+.066,h-.136,d+.024,trim);
    front(t,k,y+.746*h,.018,d+.023,trim)
   }
  }
  if(shutters)for(const x of [a-.388,b+.024])front(x,x+.364,y,h,d+.014,ink)
 }
 function steps(a,b,y,d,count){
  const end=d+.342*count,ground=foot((a+b)/2,end)[1]-site;
  for(let j=0;j<count;j++){
   const h=y-(y-ground)*j/count;
   block(a,b,ground-.209,h-ground+.209,d+j*.342,d+j*.342+.346,brick);
   block(a-.024,b+.024,h-.046,.048,d+j*.342,d+j*.342+.365,0xd0aa8d)
  }
 }
 // Join the private drives to the outer arcs of the two loops. Split
 // both surfaces into short strips following the sloping terrain.
 function drive(A,B,C,D,lip){
  function at([a,b],[u,v],j){
   const t=j/8;
   return foot(a+t*(u-a),b+t*(v-b),.043+.018*t+(j===8?lip:0))
  }
  for(let j=0;j<8;j++){
   quad(at(A,C,j),at(B,D,j),at(B,D,j+1),at(A,C,j+1),0x938e87,'asphalt',2,.53)
  }
 }
 const plants=[];
 function shrub(u,d,h,r){
  const [a,,b]=pt(u,0,d);plants.push([a,b,r,h,0])
 }
 if(blue){
  const along=(A,B)=>A.map((x,j)=>x+.417*(B[j]-x));
  const [A,B,C,D]=ring,M=along(A,B),N=along(D,C);
  shell([A,M,N,D],3.515,1.877,5.348);
  shell([M,B,C,N],4.967,1.992,5.348);
  front(0,len,-.216,.827,.009,0xccc8bc);
  window(.449,3.203,1.47,1.526,.04,3);
  window(5.78,7.989,3.245,1.439,.039,2);
  window(9.391,11.562,3.245,1.439,.039,2);
  for(const a of [5.78,9.391])window(a,a+2.171,.868,1.069,.039,2);
  front(3.732,4.803,.892,2.36,.034,trim);
  front(3.839,4.705,.913,2.271,.054,0xa23c30);
  if(near)front(3.938,4.594,2.782,.274,.087,glass);
  steps(3.552,4.976,.878,.023,5);
  // Two separate arrays follow the front pitch, with distinct borders.
  for(const [a,b,h,r,n] of [[.72,5.036,3.515,1.877,4],[5.41,11.434,4.967,1.992,3]]){
   const q=(x,z,lift)=>pt(x,h+z*r/5.348+lift,-z);
   const shell=(u,v,m,n,k,col)=>quad(q(u,m,k),q(v,m,k),q(v,n,k),q(u,n,k),col);
   shell(a,b,.57,4.517,.093,0x252932);
   for(let j=0;j<n;j++)for(let i=0;i<2;i++){
    const w=(b-a)/n;
    shell(a+w*j+.028,a+w*(j+1)-.028,.601+1.964*i,2.514+1.964*i,.111,0x445163)
   }
  }
  for(const [x,h] of [[.45,.69],[1.26,.511],[2.15,.824],[2.86,.532],[5.577,1.54],
   [6.624,.644],[7.202,.866],[8.41,2.03]])shrub(x,.789,h,.699);
  // Path across the lawn and a drive on the high bay's right.
  quad(foot(4.26,1.707,.077),foot(9.891,1.707,.077),foot(9.891,2.443,.073),foot(4.26,2.443,.073),0xc6b89f);
  drive([9.721,.05],[15.367,.05],[10.579,12.406],[14.874,14.266],.114);
  quad(foot(10.579,12.308,.169),foot(14.874,14.161,.169),foot(13.73,15.666,.165),foot(9.968,14.097,.165),0x938e87,'asphalt',2,.81);
  for(let j=0;j<7;j++)shrub(16.31-j*.071,1.31+j*1.249,1.54,1.136)
 }else{
  shell(ring,5.361,1.712,4.989);
  const [Q,R]=uv(ring[3]),[end]=uv(ring[2]);
  front(.029,7.408,-.289,2.833,.022,brick,'brickwork');
  front(Q,end,-.31,2.859,R+.054,brick,'brickwork');
  front(Q,end,2.429,.143,R+.06,trim);
  window(1.282,4.394,3.336,1.411,.046,4,true);
  window(1.979,3.963,.693,1.352,.051,2,true);
  for(const l of [8.511,11.95])window(l,l+1.879,3.588,1.347,R+.082,2,true);
  front(5.131,6.846,1.153,2.349,.049,trim);
  front(5.399,6.613,1.153,2.206,.073,ink);
  for(const a of [5.204,6.682])front(a,a+.099,1.54,1.778,.088,glass);
  for(const a of [7.971,11.313]){
   front(a-.091,a+2.989,.066,2.34,R+.082,trim);
   front(a,a+2.897,.081,2.223,R+.105,ink);
   for(const [x,y] of [[a,a+.416],[a+2.897,a+2.481]])
    quad(pt(x,1.881,R+.126),pt(x,2.31,R+.126),pt(y,2.31,R+.126),pt(x,1.881,R+.126),trim)
  }
  // White, two-storey porch with cut-back corners at each garage.
  for(const x of [.144,2.45,4.718,7.237]){
   block(x-.113,x+.113,-.228,5.472,1.329,1.558,trim);
   block(x-.156,x+.156,5.019,.163,1.278,1.609,trim)
  }
  block(-.075,7.53,5.11,.217,.021,1.65,trim);
  const peak=3.734;
  quad(pt(-.096,5.298,1.638),pt(7.549,5.298,1.638),pt(peak,6.964,1.638),pt(peak,6.964,1.638),color,'siding',3,1);
  for(const a of [-.147,7.601]){
   quad(pt(a,5.312,1.716),pt(peak,6.998,1.716),pt(peak,6.998,-4.32),pt(a,5.312,-.081),0x676365,'slates',1.426,1.244);
   quad(pt(a,5.224,1.719),pt(peak,6.921,1.719),pt(peak,7.031,1.719),pt(a,5.334,1.719),trim)
  }
  const disk=(angle,r,d)=>pt(peak+r*cos(angle),6.164+r*sin(angle),d);
  for(const [r,d,c] of [[.313,1.659,trim],[.239,1.687,glass]])for(let j=0;j<16;j+=2){
   const q=i=>disk(i*PI/8,r,d);
   quad(pt(peak,6.164,d),q(j),q(j+1),q(j+2),c)
  }
  steps(4.921,6.993,1.151,.019,7);
  quad(foot(5.243,2.365,.086),foot(6.604,2.365,.086),foot(7.817,5.887,.086),foot(6.318,6.29,.086),0xb7957b,'brickwork',1,2);
  drive([7.729,R+.118],[14.646,R+.118],[2.449,13.951],[6.145,17.193],.113);
  quad(foot(.827,14.71,.169),foot(4.643,18.07,.169),foot(5.051,17.683,.162),foot(1.235,14.329,.162),0x938e87,'asphalt',2,.391);
  for(const l of [.518,1.357,2.041,3.11,4.18,7.236])shrub(l,2.03,.94,.681)
 }
 frontGarden(g,plants,near,row.id)
}
