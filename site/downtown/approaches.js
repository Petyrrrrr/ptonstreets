// The first and last intersections on Nassau. Their return lanes and
// equipment are best seen by walking back towards the shops.
const {PI,hypot,atan2}=Math;

function stockton(g,p){
 const {at,quad,lamp}=g;
 const {strip,white,yellow,standard,noParking}=p;
 const line=g.town.network.roads.find(r=>r.id===497753547).path;
 const point=(i,s,h,b)=>{
  const [x,z]=line[i],[u,v]=line[i+1],dx=u-x,dz=v-z,len=hypot(dx,dz);
  return [x+(s*dx+b*dz)/len,h,z+(s*dz-b*dx)/len]
 };
 const flat=(i,s,b)=>{const [x,,z]=point(i,s,0,b);return [x,z]};
 at();
 for(let j=1;j<line.length-1;j++){
  const [x,z]=line[j],[u,v]=line[j+1],len=hypot(u-x,v-z);
  const start=j===1?2.11:0;
  const end=len-(j===line.length-2?2.24:0);
  for(const d of [-1,1]){
   strip(flat(j,start,d*.118),flat(j,end,d*.118),.108,yellow);
   for(let s=start;s<end;s+=5.4){
    const b=Math.min(s+5.4,end);
    const q=(a,w)=>point(j,a,.152,w*d);
    quad(q(s,5.053),q(b,5.053),q(b,6.187),q(s,6.187),0xc5d4a8,'grass',(b-s)/6,.187)
   }
  }
 }
 for(const [j,s,side]of [[2,12,-1],[2,42,1],[3,34,-1],[3,66,1]]){
  lamp(...flat(j,s,side*5.54))
 }
 // Beyond the westbound sightline from the paired Monument Park view.
 const [a,b]=flat(3,15.88,-5.43);
 standard(a,b,-PI/2+.34,noParking);
 for(let k=-4;k<=4;k++)strip(flat(1,-1.288,k*1.056),flat(1,1.288,k*1.056),.528,white,.029);
 for(let k=-5;k<=5;k++){
  const x=-428.55+k*1.03;
  strip([x,-18.71],[x,-16.18],.519,white,.029)
 }
 strip([-446.13,10.119],[-444.414,14.256],.372,white,.027);
 at()
}

export function overhead(g,p,rows){
 const {at,pole,box,trunks}=g;
 const wire=0x292d2d;
 for(let j=0;j<rows.length;j++){
  const [x,z,h,transformer]=rows[j];
  const [u,v,y]=rows[j+1]||rows[j-1];
  at(x,z,-atan2(v-z,u-x));
  pole(0,.078,0,.149,h,0x6d5846,.113,7);
  box(0,h-.269,0,.114,.143,1.66,0x81674d);
  for(const a of [-1,1])pole(0,h-.139,.714*a,.065,.226,0x474e52,.061,5);
  if(transformer){
   const pair=transformer===2;
   box(-.121,h-1.867,0,.302,.082,pair?.968:.584,0x747672);
   for(const z of pair?[-.405,.405]:[.278]){
    pole(-.265,h-2.1,z,.222,.776,0x929a99,.214,8);
    pole(-.265,h-1.342,z,.242,.045,0x727b79,.242,8)
   }
  }
  trunks.push([x,z,.141]);
  if(j===rows.length-1)break;
  at();
  const len=hypot(x-u,z-v);
  for(const [height,offset,r] of [[0,.714,.016],[0,-.714,.016],[-2.48,0,.031],[-2.826,.12,.018]]){
   const q=t=>[x+(u-x)*t+(z-v)*offset/len,h+(y-h)*t+height-.076*len*t*(1-t),
               z+(v-z)*t+(u-x)*offset/len];
   for(let k=0;k<8;k++)p.tube(q(k/8),q((k+1)/8),r,wire,3)
  }
 }
 at()
}

export function approaches(g,p){
 stockton(g,p);
 overhead(g,p,[[1309.38,6.47,10.92],[1331.66,6.65,11.45,true],[1359.11,6.52,11.188],
  [1396.63,6.56,10.94,true],[1435.09,6.59,10.463],[1471.24,6.64,11.03]]);
 g.at()
}
