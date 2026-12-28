// The wall and slates share existing surfaces. New leadwork is drawn in
// the builder so that the openings can change size independently of the wall.
const {PI,sin,sqrt,hypot}=Math;
const stone='coursed stone',ash=0xd2d8d8,cut=0xccbaa1,light=0xe1d2b9,edge=0xb09d82;
const slate=0x807e79,scale=2.376;

export function collegeStone(g){
 const {at,box,wall,quad,xyz,canvas,rake,solids,slates}=g;
 const lead=canvas('Holder diamond panes',112,224,(c,w,h)=>{
  const wash=c.createLinearGradient(0,0,0,h);
  wash.addColorStop(0,'#858f8f');wash.addColorStop(.53,'#4e5958');wash.addColorStop(1,'#363837');
  c.fillStyle=wash;c.fillRect(0,0,w,h);
  for(let i=-1;i<4;i++)for(let j=-1;j<10;j++){
   const u=32*i+(j%2)*16+16,v=j*25;
   c.fillStyle=sin(i*6.78+j*4.22)<0?'#edf2de12':'#161e2441';
   c.strokeStyle='#302e2a';c.lineWidth=2.53;
   c.beginPath();c.moveTo(u,v-25);c.lineTo(u+16,v);c.lineTo(u,v+25);c.lineTo(u-16,v);
   c.closePath();c.fill();c.stroke()
  }
  c.strokeStyle='#252422';c.lineWidth=5;c.strokeRect(1,1,w-2,h-2)
 });
 function mass(l,r,n,s,h,y=.018,tint=ash){
  at();
  box((l+r)/2,y,(n+s)/2,r-l,h-y,s-n,tint,stone,scale);
  if(y<.3)solids.push([l,n,r,s])
 }
 // True gable ends with a continuous slate ridge. With a cross gable
 // the apex runs back into the campus, perpendicular to Nassau.
 function pitched(l,r,n,s,y,t,cross=false,tint=ash){
  const w=cross?s-n:r-l,d=cross?r-l:s-n,half=d/2;
  at((l+r)/2,(n+s)/2,cross?-PI/2:0);
  for(let i of [-1,1]){
   const x=i*w/2,f=i*(half+.143);
   quad(xyz(-w/2-.096,y,f),xyz(w/2+.096,y,f),xyz(w/2+.096,t,0),xyz(-w/2-.096,t,0),
    slate,slates,w/2.32,hypot(half,t-y)/1.71);
   box(0,y-.161,f,w+.214,.171,.158,0x675f56);
   const uv=half/scale;
   quad(xyz(x,y-.003,-half),xyz(x,y-.003,half),xyz(x,t,0),xyz(x,t,0),tint,stone,1,1,1,
    [0,0,uv*2,0,uv,(t-y)/scale,uv,(t-y)/scale])
  }
  box(0,t-.011,0,w+.204,.087,.228,0x6f6b61);
  at()
 }
 function ridge(l,r,n,s,y,t,cross=false){
  mass(l,r,n,s,y);
  pitched(l,r,n,s,y,t,cross)
 }
 function gable(x,y,f,w,t,d){
  const a=w/2,v=a/scale,h=(t-y)/scale;
  quad(xyz(x-a,y,f),xyz(x+a,y,f),xyz(x,t,f),xyz(x,t,f),ash,stone,1,1,1,[0,0,2*v,0,v,h,v,h]);
  for(let i of [-1,1]){
   const u=x+i*(a+.087);
   quad(xyz(u,y-.098,f+.099),xyz(x,t,f+.099),xyz(x,t,f-d),xyz(u,y-.098,f-d),slate,slates,hypot(a,t-y)/1.89,d/2.32);
   rake(u,y-.101,x,t,f+.13,.168,cut);
   rake(u,y-.143,x,t-.073,f+.141,.042,edge)
  }
 }
 function stack(x,z,y,t,w=.916,d=1.023){
  at();box(x,y,z,w,t-y,d,ash,stone,scale);
  for(const [a,b,c] of [[.627,.088,.066],[.367,.126,.141],[.144,.169,.209]]){
   box(x,t-a,z,w+c,b,d+c,cut)
  }
 }
 // A recess under a stone drip hood. Only the thick sill projects the
 // full depth. Use two planes and a side reveal per interior mullion.
 function lights(x,y,f,w,h,n=2,transom=.704,tone=0xdad9cf,detail=true){
  const z=f+.141;
  wall(x,y-.106,f+.027,w+.252,h+.215,cut);
  const step=w/n;
  for(let j=0;j<n;j++){
   const u=x+step*(j+.5)-w/2;
   wall(u,y,f+.034,step-.084,h,tone,lead,1,1,.619)
  }
  if(!detail)return;
  for(let j=0;j<=n;j++){
   const u=x+w*(j/n-.5),width=j===0||j===n?.112:.085;
   wall(u,y,z,width,h,light);
   for(let s of [-1,1]){
    const p=(v,a)=>xyz(u+s*width/2,v,a);
    quad(p(y,f+.022),p(y,z),p(y+h,z),p(y+h,f+.022),edge)
   }
  }
  if(transom){
   wall(x,y+h*transom-.041,z+.009,w+.113,.106,light);
   wall(x,y+h*transom-.071,z+.009,w+.113,.03,edge)
  }
  box(x,y-.176,f+.113,w+.368,.168,.287,cut);
  box(x,y+h+.011,f+.094,w+.316,.134,.238,light);
  wall(x,y+h-.05,f+.043,w+.147,.063,edge)
 }
 // Intersect two circular arcs that are tangent to the side jambs.
 // The arch can fill an opening or recede over a real passage.
 function pointed(x,y,f,w,t,rise,options={}){
  const {color=0x41352d,border=.168,tone=cut,depth=0,soffit=0x726858,
   paned=false,door=false}=options;
  const r=w/2,base=t-rise,R=(r*r+rise*rise)/(2*r),h=base-y;
  const a=8;
  const pt=(s,j,q,z)=>{
   const dx=r*(1-(j/a)**2),dy=sqrt(Math.max(0,R*R-(R-r+dx)**2));
   return xyz(x+s*dx*(1+q/r),base+dy*(1+q/rise),z)
  };
  if(!depth)wall(x,y,f,w,h,color,paned?lead:'base',paned?2:1,1,.76);
  for(let s of [-1,1]){
   box(x+s*(r+border/2),y,f+.044,border,h,.197,tone);
   for(let j=0;j<a;j++){
    const u=pt(s,j,0,f),v=pt(s,j+1,0,f);
    if(depth){
     const cap=p=>[p[0],t+.063,p[2]];
     // Keep the course heights continuous across the arch segments.
     const tex=(k,p)=>[(r+s*r*(1-(k/a)**2))/scale,p[1]/scale];
     quad(u,v,cap(v),cap(u),ash,stone,1,1,1,
      [...tex(j,u),...tex(j+1,v),...tex(j+1,cap(v)),...tex(j,cap(u))]);
     quad(u,v,pt(s,j+1,0,f-depth),pt(s,j,0,f-depth),soffit)
    }else{
     const along=p=>[p[0],base,p[2]];
     quad(u,v,along(v),along(u),color)
    }
    const a0=pt(s,j,0,f+.142),a1=pt(s,j+1,0,f+.142);
    quad(u,v,a1,a0,edge);
    quad(a0,a1,pt(s,j+1,border,f+.142),pt(s,j,border,f+.142),j%3?tone:light)
   }
  }
  if(door){
   for(let i=-4;i<=4;i++)wall(x+i*w/10,y,f+.012,.022,h-.026,0x2d241e);
   for(let i of [-1,1]){
    for(let k of [.241,.821]){
     wall(x+i*w*.366,y+k*h,f+.026,w*.263,.063,0x282826);
     wall(x+i*w*.224,y+k*h-.034,f+.029,.092,.126,0x34332d)
    }
    box(x+i*.118,y+.884,f+.046,.064,.29,.092,0x987d56)
   }
   box(x,y,f+.026,.047,h+rise-.094,.052,0x30251c)
  }else if(paned){
   wall(x,y,f+.018,.074,h+rise-.235,light);
   for(let k of [.43,.817])wall(x,y+h*k,f+.021,w,.065,cut)
  }
 }
 return {...g,stone,ash,cut,light,edge,slate,scale,lead,mass,pitched,ridge,gable,stack,lights,pointed}
}
