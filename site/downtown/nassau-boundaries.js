// Street-facing property lines, paths and gateways. All points are in
// local metres on the same X,Z grid as the rectified street network.
const {hypot,ceil,atan2,cos,sin,PI}=Math;

export function along(g,route,fn,spacing=10){
 for(let k=1;k<route.length;k++){
   const [x,z]=route[k-1],[u,v]=route[k],dx=u-x,dz=v-z,len=hypot(dx,dz);
   if(len<.011)continue;
   const n=ceil(len/spacing),angle=atan2(-dz,dx),width=len/n;
   for(let j=0;j<n;j++){
     const a=x+dx*(j+.5)/n,b=z+dz*(j+.5)/n;
     g.at(a,b,angle);
     fn(width,j===n-1&&k===route.length-1)
   }
 }
 g.at()
}

export function courtPaths(g){
 const {xyz,quad}=g;
 function path(route,width,{color=0xded3bd,key='concrete',height=.042,scale=1.972}={}){
   // Miter the inner corners. Avoid a stack of coplanar rectangles at
   // each bend and keep grades local by dividing the longer reaches.
   const joints=[];
   for(let i=0;i<route.length;i++){
     const [x,z]=route[i];
     const tangents=[];
     for(let j=i-1;j<=i;j++){
       if(j<0||j>=route.length-1)continue;
       const dx=route[j+1][0]-route[j][0],dz=route[j+1][1]-route[j][1];
       const len=hypot(dx,dz);
       tangents.push([-dz/len,dx/len])
     }
     const [a,b]=tangents[0],[c,d]=tangents.at(-1);
     const m=.5*width/Math.max(.613,1+a*c+b*d),u=(a+c)*m,v=(b+d)*m;
     joints.push([[x-u,height,z-v],[x+u,height,z+v]])
   }
   let t=0;
   for(let i=1;i<joints.length;i++){
     const L=hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]);
     const n=ceil(L/5.7);
     const p=(s,j)=>{
       const [x,y,z]=joints[i-1][s],[a,,b]=joints[i][s];
       return [x+(a-x)*j/n,y,z+(b-z)*j/n]
     };
     const u=width/scale;
     for(let j=0;j<n;j++){
       const v=t+L/(n*scale);
       quad(p(0,j),p(1,j),p(1,j+1),p(0,j+1),color,key,1,1,1,[0,t,u,t,u,v,0,v]);
       t=v
     }
   }
 }
 // The ashlar changes coursing and hue between elevations, with the
 // same joint spacing across a return. Draw a seamless, staggered bond.
 const ashlar=g.canvas('Local split stone',512,384,c=>{
   let seed=121593;
   const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
   const palette=['#c3bfae','#a9a99e','#939994','#bbb4a2','#837f79','#9a9181','#a49d90','#7d8382'];
   c.fillStyle='#686665';c.fillRect(0,0,512,384);
   let y=0;
   for(const rise of [45,36,48,32,56,46,32,51,38]){
     const n=4+Math.floor(4*rnd()),x0=-36*rnd();
     let x=x0;
     for(let j=0;j<n;j++){
       const right=x0+(j+1)*512/n+(j===n-1?0:22*(rnd()-.5)),w=right-x-2;
       const tint=palette[Math.floor(rnd()*palette.length)],corner=2+5*rnd();
       const flecks=Array.from({length:24},()=>[rnd(),rnd(),rnd(),rnd()]);
       for(const u of [x,x+512]){
         if(u>511)continue;
         c.fillStyle=tint;c.beginPath();
         c.moveTo(u+corner,y+1);c.lineTo(u+w-3,y+1);c.lineTo(u+w,y+4);
         c.lineTo(u+w-1,y+rise-3);c.lineTo(u+4,y+rise-1);
         c.lineTo(u,y+rise-7);c.lineTo(u+1,y+8);c.closePath();c.fill();
         c.fillStyle='#fff5ce40';c.fillRect(u+6,y+1,w-12,1.55);
         c.fillStyle='#302a2253';c.fillRect(u+3,y+rise-3,w-4,2);
         for(const [a,b,d,e] of flecks){
           c.fillStyle=e<.55?'#e0dad029':'#544c4722';
           c.fillRect(u+3+(w-12)*a,y+3+(rise-9)*b,1+d*9,.762+e*2.53)
         }
       }
       x=right
     }
     y+=rise
   }
 });
 const iron=g.canvas('Black iron pickets',256,256,c=>{
   c.fillStyle='#f5f5f5';
   for(let i=0;i<8;i++){
     const x=16+i*32;
     c.fillRect(x-2.891,16,5.782,237);
     c.beginPath();c.moveTo(x,0);c.lineTo(x+7.1,18);
     c.lineTo(x,23);c.lineTo(x-7.1,18);c.closePath();c.fill()
   }
   for(const y of [37,55,231])c.fillRect(0,y,256,6)
 },'leaf');
 function rails(route,height,{base=.06,tint=0x292b28,pitch=.177,flat=false}={}){
   along(g,route,(w,last)=>{
     const n=Math.max(1,Math.round(w/pitch));
     g.wall(0,base,0,w,height-base,tint,iron,n/8,flat?.848:1);
     if(flat)g.floor(0,height+.019,0,w+.012,.078,tint);
     for(const s of last?[-1,1]:[-1]){
       const p=(u,v,y)=>xyz(s*w*.5+u,y,v);
       quad(p(-.044,0,base-.087),p(.044,0,base-.087),p(.044,0,height+.051),p(-.044,0,height+.051),tint);
       quad(p(0,.044,base-.087),p(0,-.044,base-.087),p(0,-.044,height+.051),p(0,.044,height+.051),tint)
     }
   },3.186)
 }
 function pier(x,z,h,r,angle=0){
   g.at(x,z,angle);
   g.box(0,-.077,0,2*r,h+.077,2*r,0xe0d7ca,ashlar,2.941);
   for(const y of [.148,h-.274,h])g.box(0,y,0,2*r+.152,.136,2*r+.152,0xbeb5a6);
   g.box(0,h+.131,0,2*r+.051,.104,2*r+.051,0xb3a898);
   g.pole(0,h+.231,0,r*1.232,.225,0xada294,.047,4);
   g.trunks.push([x,z,r*1.318]);g.at()
 }
 function leaves(x,z,angle,half,height,swing=0){
   for(const s of [-1,1]){
     const a=angle+s*swing,u=x+s*half*cos(angle),v=z-s*half*sin(angle);
     g.at(u,v,a);
     const width=half-.081,n=Math.round(width/.143);
     const color=0x222725;
     for(let j=0;j<=n;j++){
       const t=j/n,p=-s*t*width,y=height+.169*cos((1-t)*PI);
       g.wall(p,.096,0,.041,y-.096,color);
       quad(xyz(p,.096,-.023),xyz(p,.096,.023),xyz(p,y,.023),xyz(p,y,-.023),color);
       quad(xyz(p-.051,y,0),xyz(p+.051,y,0),xyz(p,y+.111,0),xyz(p,y+.111,0),color)
     }
     for(const y of [.264,height-.45,height-.292])
       g.box(-s*width/2,y,0,width,.057,.086,color);
     g.box(-s*width,.103,0,.085,height+.097,.071,color)
   }
   g.at()
 }
 return {...g,path,ashlar,rails,pier,leaves}
}

// Smooth the breaks in garden centerlines, keeping the
// endpoints fixed at the entries, joining paths and building corners.
export function bends(controls){
 const points=[controls[0]];
 for(let i=1;i<controls.length-1;i++){
   const [x,z]=controls[i];
   const f=([u,v])=>[x+(u-x)*.211,z+(v-z)*.211];
   points.push(f(controls[i-1]),f(controls[i+1]))
 }
 points.push(controls.at(-1));
 return points
}

// The walk uses rectangles. Inscribe short, overlapping regions in each
// oblique reach. This leaves a small buffer to the grass at both edges.
export function walk(g,points,w,height,color,key='concrete',scale=2.081){
 g.path(points,w,{height,color,key,scale});
 const margin=.213,r=(w/2-margin)*.656;
 for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],dx=points[i][0]-x,dz=points[i][1]-z;
   const n=ceil(hypot(dx,dz)/(r*1.229));
   for(let k=0;k<n;k++){
     const u=x+dx*(k+.5)/n,v=z+dz*(k+.5)/n;
     g.walks?.push([u-r,v-r,u+r,v+r])
   }
 }
}
