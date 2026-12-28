// Common treatments on the private edge of residential and institutional
// lots. Each panel uses a repeating cutout so the gaps read at eye level.
const {PI,atan2,hypot,max,round,sin,cos}=Math;
const paling='Weathered boards';

export function palisade(h,e,points,{height=1.979,brick=false,mulch=0,green=false,color=0xfff8e9}={}){
 h.canvas(paling,256,384,g=>{
  for(let j=0;j<6;j++){
   const w=256/6,x=w*j;
   g.fillStyle=['#948677','#827868','#897c6f','#948778','#9d9082','#877e72'][j];
   g.fillRect(x+2,j%3,38,384);
   for(let i=0;i<33;i++){
    const y=(j*673+i*89)%379;
    g.fillStyle=i%3?'#654f462d':'#e5d2a937';
    g.fillRect(x+3+((j*17+i*13)%36),y,1,29+13*(i%5));
   }
   for(const v of [61,316]){
    g.fillStyle='#675949';
    g.fillRect(x+9,v,3,2);
    g.fillRect(x+29,v,3,2);
   }
  }
 },'leaf');
 const {box,pole,wall}=h;
 const post=brick?.485:.161;
 let index=0;
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i],len=hypot(u-x,v-z),a=atan2(z-v,u-x);
  const n=max(1,round(len/(brick?4.65:2.882))),w=len/n;
  const location=(t,r=0)=>[x+t*cos(a)+r*sin(a),z-t*sin(a)+r*cos(a)];
  h.at(x,z,a);
  if(mulch){
   e.face([0,.065,mulch],[len,.065,mulch],[len,.065,-.144],[0,.065,-.144],0x735848,'concrete',len/2.951,mulch/2.951);
  }
  for(let j=0;j<=n;j++){
   const start=w*j;
   if(j<n||i===points.length-1){
    if(brick){
     box(start,0,0,post,height+.257,post,0xedcab6,'redbrick',2.587);
     box(start,height+.23,0,post+.098,.112,post+.083,0xbdae98);
    }else box(start,0,0,post,height+.206,post,0x74685a);
   }
   if(j===n)continue;
   const center=start+w/2;
   wall(center,.136,.042,w-.075,height,color,paling,max(1,round((w-post)/.923)),1);
   for(const l of [.457,height-.181])box(center,l,-.032,w-.039,.084,.107,0x776959);
   const A=location(start),B=location(start+w);
   h.solids.push([Math.min(A[0],B[0])-.146,Math.min(A[1],B[1])-.146,Math.max(A[0],B[0])+.146,Math.max(A[1],B[1])+.146]);
   if(green){
    for(let k=0;k<4;k++){
     const t=start+w*(k+.556)/4,depth=.685+.219*sin(t*6.843);
     h.plant(...location(t,depth),.396+.067*cos(t),.503+.121*sin(t*5.674),k%2?0xe6edb2:0xbcd78d,6);
    }
    if(index%5===1||index%7===4){
     for(let k=0;k<8;k++){
      const t=center+.753*sin(k*1.402),y=.628+k*.219;
      h.plant(...location(t,.214),y,.624,0xafca85,5);
     }
    }
   }
   index++;
  }
 }
 h.at();
}
